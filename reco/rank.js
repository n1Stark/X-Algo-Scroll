// Tailored feed: one score per candidate. Pure.
//   score = 1.0 match(session) + 1.0 match(recent) - 0.8 match(disliked)
//         + 0.5 creator + fresh x freshness + 0.05 X's own rank + 0.1 (quality - 0.5)
//         + 0.15 buzz (engagement per hour) + 0.1 you follow the creator
//         + 0.25 len x clip length fit
// fresh = 0.6 x (1 - age): the Age preference (0 fresh .. 1 any time), 0.3 by default.
// len: the clip length preference (-1 short .. 0 any .. 1 long).
// match(L) = (L . x) / (|L| + SHRINK): cosine similarity times a confidence
// |L| / (|L| + SHRINK) that grows with the evidence behind L. One Super Like
// on an identical post gives 0.5; a lone weak signal (0.1) gives ~0.09, not a
// full-strength topic. Hidden creators get -Infinity and are never shown.
const XVSRank = (() => {
  const F = typeof XVSFeatures !== 'undefined' ? XVSFeatures : require('./features.js');
  const P = typeof XVSProfile !== 'undefined' ? XVSProfile : require('./profile.js');
  const WEIGHTS = { liked: 1, recent: 1, disliked: 0.8, creator: 0.5, fresh: 0.6, prior: 0.05, quality: 0.1, buzz: 0.15, follows: 0.1, len: 0.25, shrink: 1 };
  const PREFS = { age: 0.5, len: 0 };
  const HOUR = 36e5;

  const norm = (a) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * a[i]; return Math.sqrt(s); };

  // 1 under 6 hours old, then halves every 24 hours.
  const freshness = (age) => (age <= 6 * HOUR ? 1 : 0.5 ** ((age - 6 * HOUR) / (24 * HOUR)));
  // -1 for a clip under 15 s .. 1 for 3 min and more (0 at about 50 s); 0 unknown.
  const lengthOf = (dur) => (dur > 0 ? Math.max(-1, Math.min(1, Math.log2(dur / 5e4) / 1.8)) : 0);
  // 1 for X's first pick of a page, falling to 0 at the end; 0 for cached posts.
  const prior = (xRank, pageSize) => (Number.isFinite(xRank) && pageSize > 1 ? 1 - Math.min(xRank, pageSize - 1) / (pageSize - 1) : 0);

  // Precompute what does not depend on the candidate.
  function context(profile, corpus, now, pageSize, weights = WEIGHTS, prefs = PREFS) {
    const v = P.view(profile);
    const w = { ...WEIGHTS, ...weights };
    const pr = { ...PREFS, ...prefs };
    w.fresh *= 1 - Math.max(0, Math.min(1, pr.age));
    w.lenPref = Math.max(-1, Math.min(1, pr.len)) * w.len;
    return { profile, v, corpus, now, pageSize, w, nLiked: norm(v.liked), nRecent: norm(v.recent), nDisliked: norm(v.disliked) };
  }

  // total: blended score; session: the same with the session layer standing
  // in for recent intent (used for slots kept for earlier interests).
  function score(ctx, rec) {
    const p = ctx.profile;
    if (p.hidden.has(rec.creator)) return { total: -Infinity, session: -Infinity, liked: 0, recent: 0, disliked: 0, sim: 0 };
    const v = F.vector(rec, ctx.corpus);
    const L = ctx.v.liked;
    const R = ctx.v.recent;
    const D = ctx.v.disliked;
    let dl = 0;
    let dr = 0;
    let dd = 0;
    for (let i = 0; i < v.length; i++) {
      const s = rec.slots[i];
      dl += L[s] * v[i];
      dr += R[s] * v[i];
      dd += D[s] * v[i];
    }
    const w = ctx.w;
    const liked = ctx.nLiked ? dl / (ctx.nLiked + w.shrink) : 0;
    const recent = ctx.nRecent ? dr / (ctx.nRecent + w.shrink) : 0;
    const disliked = ctx.nDisliked ? dd / (ctx.nDisliked + w.shrink) : 0;
    const base = -w.disliked * disliked
      + w.creator * (ctx.v.creators.get(rec.creator) || 0)
      + w.fresh * freshness(ctx.now - rec.createdAt)
      + w.prior * prior(rec.xRank, ctx.pageSize)
      + (w.quality || 0) * ((rec.quality ?? 0.5) - 0.5) // sharper video, a small lift
      + (w.buzz || 0) * (rec.buzz || 0)
      + (w.follows || 0) * (rec.follows ? 1 : 0)
      + (w.lenPref || 0) * lengthOf(rec.dur);
    return {
      total: base + w.liked * liked + w.recent * recent,
      session: base + (w.liked + w.recent) * liked,
      liked, recent, disliked,
      sim: ctx.nLiked ? dl / ctx.nLiked : 0, // plain cosine, for diagnostics
    };
  }

  return { WEIGHTS, PREFS, freshness, lengthOf, prior, context, score };
})();
if (typeof module !== 'undefined') module.exports = XVSRank;
