// Tailored feed: one score per candidate. Pure.
//   score = 1.0 match(session) + 1.0 match(recent) - 0.8 match(disliked)
//         + 0.5 creator + fresh x freshness + 0.05 X's own rank + 0.1 (quality - 0.5)
//         + 0.15 buzz (engagement per hour) + 0.1 you follow the creator
//         - 0.5 len x band distance (only matters when no clip of your lengths is left)
//         + creator topic + community topic (inferred, below)
// fresh = 0.6 x (1 - age): the Age preference (0 fresh .. 1 any time), 0.3 by default.
// bands: the Clip length choice, a bitmask over BANDS (0 = any length).
// The last band is "and over": alone it means 10 min and more; with shorter
// bands it also lets in every clip longer than the longest one picked
// (expandBands). Clips outside the chosen bands are left out (fitsLength);
// when none of the chosen length is left, the nearest bands come first.
// match(L) = (L . x) / (|L| + SHRINK): cosine similarity times a confidence
// |L| / (|L| + SHRINK) that grows with the evidence behind L. One Super Like
// on an identical post gives 0.5; a lone weak signal (0.1) gives ~0.09, not a
// full-strength topic. Hidden creators get -Infinity and are never shown.
//
// A clip with nothing written (no caption words, hashtags or mentions)
// matches at half its strength: only its creator's bio and its form speak.
//
// Inferred topic (infer.js), for clips whose caption says little. Three
// scores are kept apart:
//   direct    = the clip's own match (the first two terms above);
//   creator   = the same match on the mean of the creator's other clips;
//   community = the same on the mean of the community's other clips.
// Each inferred score only adds what the clip's own match lacks, so a word
// or hashtag that already matched is not counted again:
//   creator   = min(0.3, conf x max(0, match - direct))
//   community = min(0.1, 0.5 x conf x max(0, match - max(direct, creator match)))
// Nothing is inferred for a clip that matches a Less topic, or from a group
// whose clips lean towards one; hidden creators stay hidden.
const XVSRank = (() => {
  const F = typeof XVSFeatures !== 'undefined' ? XVSFeatures : require('./features.js');
  const P = typeof XVSProfile !== 'undefined' ? XVSProfile : require('./profile.js');
  const I = typeof XVSInfer !== 'undefined' ? XVSInfer : require('./infer.js');
  const WEIGHTS = {
    liked: 1, recent: 1, disliked: 0.8, creator: 0.5, fresh: 0.6, prior: 0.05, quality: 0.1, buzz: 0.15, follows: 0.1, len: 0.5, shrink: 1,
    creatorTopic: 1, creatorCap: 0.3, communityTopic: 0.5, communityCap: 0.1, unsaid: 0.5,
  };
  const PREFS = { age: 0.5, bands: 0 };
  const HOUR = 36e5;

  const norm = (a) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * a[i]; return Math.sqrt(s); };

  // 1 under 6 hours old, then halves every 24 hours.
  const freshness = (age) => (age <= 6 * HOUR ? 1 : 0.5 ** ((age - 6 * HOUR) / (24 * HOUR)));
  // Clip length bands (ms, upper bounds): under 30 s, 30-60 s, 1-3 min,
  // 3-10 min, and over (10 min and more: X allows hours-long videos).
  const BANDS = [3e4, 6e4, 18e4, 6e5, Infinity];
  const OVER = 1 << (BANDS.length - 1);
  const bandOf = (dur) => BANDS.findIndex((b) => dur < b);
  // "and over" with shorter bands: every band above the longest one picked.
  const expandBands = (bands) => {
    bands |= 0;
    if (!(bands & OVER) || !(bands & (OVER - 1))) return bands;
    const top = 31 - Math.clz32(bands & (OVER - 1));
    return bands | (((1 << BANDS.length) - 1) & ~((2 << top) - 1));
  };
  // In a chosen band, or of unknown length (kept: X didn't say).
  const fitsLength = (dur, bands) => !bands || !(dur > 0) || !!(expandBands(bands) & (1 << bandOf(dur)));
  // Bands between a clip and the nearest chosen band (0 inside; 0 unknown).
  const bandDistance = (dur, bands) => {
    if (!bands || !(dur > 0)) return 0;
    bands = expandBands(bands);
    const b = bandOf(dur);
    let d = Infinity;
    for (let i = 0; i < BANDS.length; i++) if (bands & (1 << i)) d = Math.min(d, Math.abs(i - b));
    return d;
  };
  // 0 in a chosen band; -1 per band away, at most -2.
  const lengthFit = (dur, bands) => -Math.min(2, bandDistance(dur, bands)) || 0;
  // The clips to serve for a length choice: the chosen lengths; when none is
  // left, only the nearest length that has clips (never "any length").
  // Returns { recs, nearest } (nearest: true when it fell back).
  function byLength(recs, bands) {
    if (!bands) return { recs, nearest: false };
    const known = recs.filter((r) => r.dur > 0);
    const fit = known.filter((r) => fitsLength(r.dur, bands));
    if (fit.length || !known.length) return { recs: fit.length ? fit : recs, nearest: !fit.length && recs.length > 0 };
    const d = Math.min(...known.map((r) => bandDistance(r.dur, bands)));
    return { recs: known.filter((r) => bandDistance(r.dur, bands) === d), nearest: true };
  }
  // 1 for X's first pick of a page, falling to 0 at the end; 0 for cached posts.
  const prior = (xRank, pageSize) => (Number.isFinite(xRank) && pageSize > 1 ? 1 - Math.min(xRank, pageSize - 1) / (pageSize - 1) : 0);

  // Precompute what does not depend on the candidate.
  // groups: infer.build() over the pool (optional; none = no inferred topic).
  function context(profile, corpus, now, pageSize, weights = WEIGHTS, prefs = PREFS, groups = null) {
    const v = P.view(profile);
    const w = { ...WEIGHTS, ...weights };
    const pr = { ...PREFS, ...prefs };
    w.fresh *= 1 - Math.max(0, Math.min(1, pr.age));
    w.bands = pr.bands | 0;
    const layers = [v.liked, v.recent, v.disliked];
    const nLiked = norm(v.liked);
    const dots = groups ? I.prepare(groups, layers, nLiked) : null;
    return { profile, v, corpus, now, pageSize, w, groups, dots, layers, nLiked, nRecent: norm(v.recent), nDisliked: norm(v.disliked) };
  }

  // A group's topic match on the same scale as the clip's own (0 when unsure).
  function groupMatch(ctx, g, rec, min) {
    const m = I.mean(ctx.groups, ctx.dots, g, rec, ctx.layers, min);
    if (!m) return 0;
    const w = ctx.w;
    const liked = ctx.nLiked ? m.liked / (ctx.nLiked + w.shrink) : 0;
    const recent = ctx.nRecent ? m.recent / (ctx.nRecent + w.shrink) : 0;
    const disliked = ctx.nDisliked ? m.disliked / (ctx.nDisliked + w.shrink) : 0;
    if (disliked > 0 && disliked >= liked / 2) return 0; // the group leans to a Less topic
    return m.conf * (w.liked * liked + w.recent * recent);
  }

  // total: blended score; session: the same with the session layer standing
  // in for recent intent (used for slots kept for earlier interests).
  function score(ctx, rec) {
    const p = ctx.profile;
    if (p.hidden.has(rec.creator)) return { total: -Infinity, session: -Infinity, liked: 0, recent: 0, disliked: 0, sim: 0, direct: 0, creatorTopic: 0, communityTopic: 0 };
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
    // A clip that says nothing itself matches only through the creator's bio
    // and its form: what the creator usually posts, not what this clip is.
    const said = rec.said === false ? w.unsaid : 1;
    const liked = ctx.nLiked ? (said * dl) / (ctx.nLiked + w.shrink) : 0;
    const recent = ctx.nRecent ? (said * dr) / (ctx.nRecent + w.shrink) : 0;
    const disliked = ctx.nDisliked ? dd / (ctx.nDisliked + w.shrink) : 0;
    const base = -w.disliked * disliked
      + w.creator * (ctx.v.creators.get(rec.creator) || 0)
      + w.fresh * freshness(ctx.now - rec.createdAt)
      + w.prior * prior(rec.xRank, ctx.pageSize)
      + (w.quality || 0) * ((rec.quality ?? 0.5) - 0.5) // sharper video, a small lift
      + (w.buzz || 0) * (rec.buzz || 0)
      + (w.follows || 0) * (rec.follows ? 1 : 0)
      + w.len * lengthFit(rec.dur, w.bands);
    const direct = w.liked * liked + w.recent * recent;
    let creatorTopic = 0;
    let communityTopic = 0;
    if (ctx.groups && !(disliked > 0)) { // a Less topic match: nothing inferred
      const cm = groupMatch(ctx, ctx.groups.creators.get(rec.creator), rec, I.OPTS.minCreator);
      creatorTopic = Math.min(w.creatorCap, w.creatorTopic * Math.max(0, cm - direct));
      if (rec.community) {
        const mm = groupMatch(ctx, ctx.groups.communities.get(rec.community), rec, I.OPTS.minCommunity);
        communityTopic = Math.min(w.communityCap, w.communityTopic * Math.max(0, mm - Math.max(direct, cm)));
      }
    }
    const inferred = creatorTopic + communityTopic;
    return {
      total: base + direct + inferred,
      session: base + (w.liked + w.recent) * liked + inferred,
      liked, recent, disliked, direct, creatorTopic, communityTopic,
      sim: ctx.nLiked ? dl / ctx.nLiked : 0, // plain cosine, for diagnostics
    };
  }

  return { WEIGHTS, PREFS, BANDS, OVER, bandOf, expandBands, freshness, fitsLength, bandDistance, lengthFit, byLength, prior, context, groupMatch, score };
})();
if (typeof module !== 'undefined') module.exports = XVSRank;
