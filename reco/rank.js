// Tailored feed: one score per candidate. Pure.
//   score = 1.0 cos(liked, x) - 0.8 cos(disliked, x) + 0.5 creator
//         + 0.2 freshness + 0.1 X's own rank
// Hidden creators get -Infinity and are never shown.
const XVSRank = (() => {
  const F = typeof XVSFeatures !== 'undefined' ? XVSFeatures : require('./features.js');
  const WEIGHTS = { liked: 2, disliked: 0.8, creator: 0.5, fresh: 0.15, prior: 0.05, quality: 0.1 };
  const HOUR = 36e5;

  const norm = (a) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * a[i]; return Math.sqrt(s); };

  // 1 under 6 hours old, then halves every 48 hours.
  const freshness = (age) => (age <= 6 * HOUR ? 1 : 0.5 ** ((age - 6 * HOUR) / (48 * HOUR)));
  // 1 for X's first pick of a page, falling to 0 at the end; 0 for cached posts.
  const prior = (xRank, pageSize) => (Number.isFinite(xRank) && pageSize > 1 ? 1 - Math.min(xRank, pageSize - 1) / (pageSize - 1) : 0);

  // Precompute what does not depend on the candidate.
  function context(profile, corpus, now, pageSize, weights = WEIGHTS) {
    return { profile, corpus, now, pageSize, w: weights, nLiked: norm(profile.liked), nDisliked: norm(profile.disliked) };
  }

  function score(ctx, rec) {
    const p = ctx.profile;
    if (p.hidden.has(rec.creator)) return { total: -Infinity, liked: 0, disliked: 0 };
    const v = F.vector(rec, ctx.corpus);
    let dl = 0;
    let dd = 0;
    for (let i = 0; i < v.length; i++) {
      dl += p.liked[rec.slots[i]] * v[i];
      dd += p.disliked[rec.slots[i]] * v[i];
    }
    const liked = ctx.nLiked ? dl / ctx.nLiked : 0;
    const disliked = ctx.nDisliked ? dd / ctx.nDisliked : 0;
    const w = ctx.w;
    const total = w.liked * liked - w.disliked * disliked
      + w.creator * (p.creators.get(rec.creator) || 0)
      + w.fresh * freshness(ctx.now - rec.createdAt)
      + w.prior * prior(rec.xRank, ctx.pageSize)
      + (w.quality || 0) * ((rec.quality ?? 0.5) - 0.5); // sharper video, a small lift
    return { total, liked, disliked };
  }

  return { WEIGHTS, freshness, prior, context, score };
})();
if (typeof module !== 'undefined') module.exports = XVSRank;
