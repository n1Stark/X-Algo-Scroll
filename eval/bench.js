// Runtime and memory of the engine. Runs in Node (node eval/bench.js) and,
// unchanged, in a browser page after the reco/*.js files (see bench-browser.js).
function xvsBench(E) {
  const words = ('motorcycle restoration rebuild carburetor rust vintage frame paint chrome engine recipe cooking pasta garlic onion sauce oven '
    + 'football goal striker penalty league basketball dunk court cat kitten dog puppy travel beach mountain gaming boss guitar riff '
    + 'workout gym squat phone laptop unboxing review watch insane amazing').split(' ');
  let seed = 1;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const post = (i) => ({
    id: String(i), creator: `c${Math.floor(rnd() * 200)}`, lang: 'en', createdAt: 1e12 - rnd() * 6e8, xRank: i < 12 ? i : Infinity, // one X page, the rest cached
    text: Array.from({ length: Math.floor(rnd() * 14) }, () => words[Math.floor(rnd() * words.length)]).join(' '),
    hashtags: rnd() < 0.11 ? ['restoration'] : [],
  });
  const pct = (a, q) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(q * s.length))]; };
  const now = () => performance.now();
  const out = {};

  const corpus = E.features.corpus();
  const t1 = [];
  const recs = [];
  for (let i = 0; i < 2000; i++) {
    const p = post(i);
    const a = now();
    const r = E.features.extract(p);
    E.features.addToCorpus(corpus, r);
    t1.push(now() - a);
    recs.push(r);
  }
  out.extractMs = { p50: pct(t1, 0.5), p95: pct(t1, 0.95) };

  const profile = E.profile.create();
  for (let i = 0; i < 40; i++) E.profile.feedback(profile, recs[i * 7], i % 5 ? 'more' : 'less-topic', corpus, 1e12);
  const cands = recs.slice(0, 1000);
  const t2 = [];
  for (let k = 0; k < 100; k++) {
    for (const r of cands) r._vecN = -1; // no warm vector cache: worst case
    const a = now();
    E.compose.compose({ candidates: cands, recent: recs.slice(1000, 1020), profile, corpus, now: 1e12, pageSize: 12, slots: 12 });
    t2.push(now() - a);
  }
  out.compose1000Ms = { p50: pct(t2, 0.5), p95: pct(t2, 0.95) };
  out.profileBytes = JSON.stringify(E.profile.toJSON(profile)).length;
  out.recordBytesApprox = Math.round(recs.reduce((s, r) => s + r.slots.length * 8 + 120, 0) / recs.length);
  return out;
}
if (typeof module !== 'undefined') {
  module.exports = xvsBench;
  if (require.main === module) {
    global.gc?.();
    const before = process.memoryUsage().heapUsed;
    const res = xvsBench(require('../reco/index.js'));
    global.gc?.();
    res.heapGrowthMB = +((process.memoryUsage().heapUsed - before) / 1048576).toFixed(2);
    console.log(JSON.stringify(res, (k, v) => (typeof v === 'number' ? +v.toFixed(3) : v), 1));
  }
}
