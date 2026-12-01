// JSON-lines bridge so the Python evaluation drives the real JS engine.
// One request per line on stdin, one response per line on stdout.
// Optional argument: another engine's reco/ folder (eval/compare.py runs
// 1.0.37's engine through the same bridge).
const readline = require('readline');
const path = require('path');
const E = require(path.resolve(process.argv[2] || path.join(__dirname, '..', 'reco'), 'index.js'));
const NEW = typeof E.profile.view === 'function'; // 1.0.38+: session ledger, opts instead of time

let st;
function reset(cfg = {}) {
  st = { profile: E.profile.create(), corpus: E.features.corpus(), recs: new Map(), weights: { ...E.rank.WEIGHTS, ...(cfg.weights || {}) }, opts: { ...E.compose.OPTS, ...(cfg.opts || {}) } };
}
reset();
const recs = (ids) => ids.map((id) => st.recs.get(String(id))).filter(Boolean);

const ops = {
  reset: (m) => (reset(m), {}),
  add(m) {
    for (const p of m.posts) {
      const r = E.features.extract(p);
      st.recs.set(r.id, r);
      E.features.addToCorpus(st.corpus, r);
    }
    return { n: st.recs.size };
  },
  // a new X page: set X's rank on its posts, clear it on the rest
  page(m) {
    const ids = new Set(m.ids.map(String));
    for (const r of st.recs.values()) if (!ids.has(r.id)) r.xRank = Infinity;
    m.ids.forEach((id, i) => { st.recs.get(String(id)).xRank = i; });
    return {};
  },
  compose(m) {
    const t0 = process.hrtime.bigint();
    const { order, explore, cold } = E.compose.compose({
      candidates: recs(m.candidates), recent: recs(m.recent || []), shown: new Set((m.shown || []).map(String)),
      profile: st.profile, corpus: st.corpus, now: m.now, pageSize: m.pageSize, slots: m.slots, opts: st.opts, weights: st.weights,
    });
    return { order: order.map((r) => r.id), explore, cold, ms: Number(process.hrtime.bigint() - t0) / 1e6 };
  },
  feedback(m) {
    const rec = st.recs.get(String(m.id));
    if (NEW) E.profile.feedback(st.profile, rec, m.kind, st.corpus, { scale: m.scale ?? 1 });
    else E.profile.feedback(st.profile, rec, m.kind, st.corpus, m.now);
    return {};
  },
  // Score parts: topic match and total.
  parts(m) {
    const ctx = E.rank.context(st.profile, st.corpus, m.now, m.pageSize || 12, st.weights);
    return { parts: Object.fromEntries(recs(m.ids).map((r) => { const s = E.rank.score(ctx, r); return [r.id, { liked: s.liked, total: s.total }]; })) };
  },
  // How a viewing trace is judged: 1.0.38 reco/watch.js, or the 1.0.37 rule
  // (highest position >= 90% or a loop = watched; highest < 2 s on a clip > 5 s = skip;
  // nothing judged on viewer exit).
  judge(m) {
    const { dur, segs, how = 'swipe' } = m;
    const tick = 250;
    let now = 0;
    let ct = 0;
    const W = E.watch;
    const s = W ? W.start('v') : null;
    const old = { last: 0, max: 0, loops: 0 };
    const sample = (x) => {
      if (W) W.step(s, { now, ct, dur, rate: 1, ready: true, visible: true, ...x });
      if (ct < old.last - 1 && old.last > dur * 0.8) old.loops++;
      old.last = ct;
      old.max = Math.max(old.max, ct);
    };
    sample({});
    for (const g of segs) {
      if (g.jumpTo != null) { if (W && g.user) W.userSeek(s, ct, g.jumpTo); ct = g.jumpTo; now += tick; sample({ seeking: true }); continue; }
      const rate = g.rate ?? 1;
      for (let t = 0; t < g.secs * 1000; t += tick) {
        if (!g.paused && !g.stalled) { ct += (tick / 1000) * rate; if (ct >= dur) ct -= dur; }
        now += tick;
        sample({ rate, paused: !!g.paused, ready: !g.stalled, hidden: !!g.hidden });
      }
    }
    if (W) { const j = W.judge(s, how); return { kind: j?.kind ?? null, scale: j?.scale ?? 0 }; }
    if (how === 'exit') return { kind: null, scale: 0 };
    const kind = old.loops || old.max >= dur * 0.9 ? 'watched' : old.max < 2 && dur > 5 ? 'skip' : null;
    return { kind, scale: kind ? 1 : 0 };
  },
  score(m) {
    const ctx = E.rank.context(st.profile, st.corpus, m.now, m.pageSize || 12, st.weights);
    return { scores: Object.fromEntries(recs(m.ids).map((r) => [r.id, E.rank.score(ctx, r).total])) };
  },
  roundtrip() {
    const a = JSON.stringify(E.profile.toJSON(st.profile));
    const b = JSON.stringify(E.profile.toJSON(E.profile.fromJSON(JSON.parse(a))));
    return { same: a === b, bytes: a.length };
  },
};

const rl = readline.createInterface({ input: process.stdin });
rl.on('line', (line) => {
  let out;
  try {
    const m = JSON.parse(line);
    out = { ok: true, ...ops[m.op](m) };
  } catch (e) {
    out = { ok: false, error: String(e.stack || e) };
  }
  process.stdout.write(JSON.stringify(out) + '\n');
});
