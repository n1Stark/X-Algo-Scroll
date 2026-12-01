// JSON-lines bridge so the Python evaluation drives the real JS engine.
// One request per line on stdin, one response per line on stdout.
const readline = require('readline');
const E = require('../reco/index.js');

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
    const { order, explore, cold } = E.compose.compose({
      candidates: recs(m.candidates), recent: recs(m.recent || []), shown: new Set((m.shown || []).map(String)),
      profile: st.profile, corpus: st.corpus, now: m.now, pageSize: m.pageSize, slots: m.slots, opts: st.opts, weights: st.weights,
    });
    return { order: order.map((r) => r.id), explore, cold };
  },
  feedback(m) {
    E.profile.feedback(st.profile, st.recs.get(String(m.id)), m.kind, st.corpus, m.now);
    return {};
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
