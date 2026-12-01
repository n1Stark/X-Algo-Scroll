// Tailored feed: what you like, from explicit feedback. Pure.
// Topics and creators are kept apart: "less of this creator" never touches
// the topic vectors, so the topic keeps its score for other creators.
const XVSProfile = (() => {
  const F = typeof XVSFeatures !== 'undefined' ? XVSFeatures : require('./features.js');
  const HALF_LIFE = 864e5; // 1 day: today's taste leads
  const STEP_FADE = 0.97; // and every new signal pushes older ones back a little (half after ~23)
  // kind: [topic vector, topic weight, creator delta]
  const EFFECT = {
    more: ['liked', 1, 0.3],
    'more-undo': ['liked', -1, -0.3], // a More taken back
    bookmark: ['liked', 0.5, 0.15],
    repost: ['liked', 0.6, 0.2],
    comments: ['liked', 0.2, 0.05], // read or opened its comments
    profile: ['liked', 0.15, 0.25], // opened the creator's profile from the clip
    watched: ['liked', 0.1, 0.03], // watched to the end or replayed
    skip: ['disliked', 0.1, -0.02], // swiped away within 2 s
    like: ['liked', 0.35, 0.1], // a deliberate but light "more"
    'less-topic': ['disliked', 1, -0.2],
    'less-creator': [null, 0, 0], // hides the creator, below
  };

  function create() {
    return {
      liked: new Float32Array(F.DIM),
      disliked: new Float32Array(F.DIM),
      creators: new Map(), // creator -> weight in [-1, 1]
      hidden: new Set(), // creators marked "less"
      feedbacks: 0, // more / less presses
      likes: 0, // other signals: likes, bookmarks, reposts, watched, skipped
      updatedAt: 0,
    };
  }

  // Fade everything by the time passed since the last change.
  function decay(p, now) {
    if (p.updatedAt && now > p.updatedAt) {
      const k = 0.5 ** ((now - p.updatedAt) / HALF_LIFE);
      for (let i = 0; i < F.DIM; i++) { p.liked[i] *= k; p.disliked[i] *= k; }
      for (const [c, w] of p.creators) p.creators.set(c, w * k);
    }
    p.updatedAt = Math.max(p.updatedAt, now);
  }

  const WEAK = new Set(['like', 'bookmark', 'repost', 'comments', 'profile', 'watched', 'skip']); // not More / Less presses
  function fade(p, k) {
    for (let i = 0; i < F.DIM; i++) { p.liked[i] *= k; p.disliked[i] *= k; }
    for (const [c, w] of p.creators) if (!p.hidden.has(c)) p.creators.set(c, w * k);
  }

  function feedback(p, rec, kind, corpus, now = Date.now()) {
    const effect = EFFECT[kind];
    if (!effect) throw new Error(`unknown feedback: ${kind}`);
    decay(p, now);
    if (kind !== 'more-undo') fade(p, STEP_FADE);
    const [target, weight, creatorDelta] = effect;
    if (target) {
      const v = F.vector(rec, corpus);
      const arr = p[target];
      for (let i = 0; i < v.length; i++) arr[rec.slots[i]] += weight * v[i];
    }
    if (kind === 'less-creator') {
      p.hidden.add(rec.creator);
      p.creators.set(rec.creator, -1);
    } else if (rec.creator) {
      const w = (p.creators.get(rec.creator) || 0) + creatorDelta;
      p.creators.set(rec.creator, Math.max(-1, Math.min(1, w)));
    }
    if (WEAK.has(kind)) p.likes++;
    else if (kind === 'more-undo') p.feedbacks = Math.max(0, p.feedbacks - 1);
    else p.feedbacks++;
  }

  const unhide = (p, creator) => { p.hidden.delete(creator); p.creators.delete(creator); };

  // Plain JSON for storage: only non-zero slots.
  function toJSON(p) {
    const sparse = (a) => { const o = []; a.forEach((w, i) => { if (Math.abs(w) > 1e-6) o.push(i, +w.toFixed(5)); }); return o; };
    return { v: 1, liked: sparse(p.liked), disliked: sparse(p.disliked), creators: [...p.creators], hidden: [...p.hidden], feedbacks: p.feedbacks, likes: p.likes, updatedAt: p.updatedAt };
  }
  function fromJSON(j) {
    const p = create();
    if (j?.v !== 1) return p;
    const fill = (a, o) => { for (let i = 0; i + 1 < (o || []).length; i += 2) if (o[i] >= 0 && o[i] < F.DIM) a[o[i]] = +o[i + 1] || 0; };
    fill(p.liked, j.liked);
    fill(p.disliked, j.disliked);
    for (const [c, w] of j.creators || []) p.creators.set(String(c), Math.max(-1, Math.min(1, +w || 0)));
    for (const c of j.hidden || []) p.hidden.add(String(c));
    p.feedbacks = +j.feedbacks || 0;
    p.likes = +j.likes || 0;
    p.updatedAt = +j.updatedAt || 0;
    return p;
  }

  return { HALF_LIFE, STEP_FADE, create, decay, feedback, unhide, toJSON, fromJSON };
})();
if (typeof module !== 'undefined') module.exports = XVSProfile;
