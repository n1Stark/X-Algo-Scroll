// Tailored feed: one score per candidate. Pure.
//   score = 1.0 match(session) + 1.0 match(recent) - 0.8 match(disliked)
//         + 0.5 creator + fresh x freshness + 0.05 X's own rank + 0.1 (quality - 0.5)
//         + 0.15 buzz (engagement per hour) + 0.1 you follow the creator
//         + 1.0 len x clip length fit (heavy: a length choice outweighs most extras)
//         + creator topic + community topic (inferred, below)
// fresh = 0.6 x (1 - age): the Age preference (0 fresh .. 1 any time), 0.3 by default.
// len: the clip length preference (-1 short .. 0 any .. 1 long). At -1 / 1
// fitsLength() also leaves the other length out (see there).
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
    liked: 1, recent: 1, disliked: 0.8, creator: 0.5, fresh: 0.6, prior: 0.05, quality: 0.1, buzz: 0.15, follows: 0.1, len: 1, shrink: 1,
    creatorTopic: 1, creatorCap: 0.3, communityTopic: 0.5, communityCap: 0.1, unsaid: 0.5,
  };
  const PREFS = { age: 0.5, len: 0 };
  const HOUR = 36e5;

  const norm = (a) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * a[i]; return Math.sqrt(s); };

  // 1 under 6 hours old, then halves every 24 hours.
  const freshness = (age) => (age <= 6 * HOUR ? 1 : 0.5 ** ((age - 6 * HOUR) / (24 * HOUR)));
  // -1 for a clip under 15 s .. 1 for 3 min and more (0 at about 50 s); 0 unknown.
  const lengthOf = (dur) => (dur > 0 ? Math.max(-1, Math.min(1, Math.log2(dur / 5e4) / 1.8)) : 0);
  // "Short clips only" (len -1) leaves out clips over 90 s; "Long clips only"
  // (len 1) leaves out clips under 30 s. Unknown length stays; in between
  // (-0.5 .. 0.5) nothing is left out, only reordered.
  const LEN_CUT = { short: 9e4, long: 3e4 };
  const fitsLength = (dur, len) => !(dur > 0) || (len <= -1 ? dur <= LEN_CUT.short : len >= 1 ? dur >= LEN_CUT.long : true);
  // 1 for X's first pick of a page, falling to 0 at the end; 0 for cached posts.
  const prior = (xRank, pageSize) => (Number.isFinite(xRank) && pageSize > 1 ? 1 - Math.min(xRank, pageSize - 1) / (pageSize - 1) : 0);

  // Precompute what does not depend on the candidate.
  // groups: infer.build() over the pool (optional; none = no inferred topic).
  function context(profile, corpus, now, pageSize, weights = WEIGHTS, prefs = PREFS, groups = null) {
    const v = P.view(profile);
    const w = { ...WEIGHTS, ...weights };
    const pr = { ...PREFS, ...prefs };
    w.fresh *= 1 - Math.max(0, Math.min(1, pr.age));
    w.lenPref = Math.max(-1, Math.min(1, pr.len)) * w.len;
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
      + (w.lenPref || 0) * lengthOf(rec.dur);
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

  return { WEIGHTS, PREFS, LEN_CUT, freshness, lengthOf, fitsLength, prior, context, groupMatch, score };
})();
if (typeof module !== 'undefined') module.exports = XVSRank;
