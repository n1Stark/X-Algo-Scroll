// Discovery request patterns: 1.0.37's search logic (copied below) vs
// reco/discover.js, on one scripted session. Synthetic: no network.
//   node eval/discover_sim.js
// Session: Super Likes on topics A (0 min), B (4 min), C (8 min); a feed page
// every 30 s for 40 min; X answers 429 from minute 20 to 30 (no reset header).
const D = require('../reco/discover.js');

const MIN = 6e4;
const limited = (t) => t >= 20 * MIN && t < 30 * MIN;

function old() {
  // 1.0.37 xSearch.forTopic / refill, minus the network
  const s = { busy: false, last: -Infinity, done: new Map(), topic: null };
  const log = [];
  const forTopic = (query, cursor, now) => {
    if (!query || s.busy || now - s.last < 15e3) return;
    if (!cursor && now - (s.done.get(query) ?? -Infinity) < 6e5) return;
    s.last = now;
    if (!cursor) { s.done.set(query, now); s.topic = { query, cursor: null, at: now }; }
    const ok = !limited(now);
    log.push({ t: now, query, page: !!cursor, ok });
    if (ok && s.topic?.query === query) s.topic.cursor = `${query}:${log.length}`;
  };
  const refill = (now) => {
    const t = s.topic;
    if (t?.cursor && now - t.at < 18e5 && now - s.last > 6e4) forTopic(t.query, t.cursor, now);
  };
  return { more: (q, now) => forTopic(q, null, now), page: refill, log };
}

function next() {
  const d = D.create();
  const log = [];
  const run = (job, now) => {
    if (!job) return;
    const ok = !limited(now);
    log.push({ t: now, query: job.query, page: !!job.cursor, ok });
    D.done(d, job, ok ? { ok: true, cursor: `${job.query}:${log.length}`, found: 5 } : { ok: false, status: 429 }, now);
  };
  return { more: (q, now) => run(D.add(d, { query: q, owner: q }, now), now), page: (now) => run(D.next(d, now), now), log };
}

function session(eng) {
  const likes = { 0: 'A', [4 * MIN]: 'B', [8 * MIN]: 'C' };
  for (let t = 0; t <= 40 * MIN; t += 15e3) {
    if (likes[t]) eng.more(likes[t], t + 1);
    if (t % 30e3 === 0) eng.page(t + 2);
  }
  const L = eng.log;
  const refills = L.filter((r) => r.page && r.ok);
  const perTopic = Object.fromEntries(['A', 'B', 'C'].map((q) => [q, refills.filter((r) => r.query === q).length]));
  let peak = 0;
  for (const r of L) peak = Math.max(peak, L.filter((x) => x.t >= r.t && x.t < r.t + 5 * MIN).length);
  return {
    requests: L.length,
    during429: L.filter((r) => limited(r.t)).length,
    refillsPerTopic: perTopic,
    peakPer5min: peak,
    gaps15s: L.every((r, i) => i === 0 || r.t - L[i - 1].t >= 15e3),
  };
}

const a = session(old());
const b = session(next());
console.log(`${'measure'.padEnd(34)}${'1.0.37'.padStart(16)}${'1.0.38'.padStart(16)}`);
for (const k of Object.keys(a)) console.log(`${k.padEnd(34)}${JSON.stringify(a[k]).padStart(16)}${JSON.stringify(b[k]).padStart(16)}`);
