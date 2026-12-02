// Tailored feed: what a clip is probably about when its caption says little,
// from the other clips around it. Pure: no X, no DOM, no network.
//
// Two groups, built from the posts in the pool (what the clips themselves
// say: words, hashtags, mentions; never the bio, form or social context):
//   creator   = the creator's other clips;
//   community = the other clips posted in the same X Community.
// A group's topic is the mean of its clips' content vectors, leaving the
// scored clip out, so it grows with the share of clips about your topic. At
// least two clips must be about it (cosine >= onTopic with what you like):
// one good clip among unrelated ones gives nothing, a mixed creator gives
// little, and a bio alone gives nothing (it is not content).
// Confidence n / (n + K) grows with the clips seen.
// rank.js turns these into two capped scores, kept apart from the clip's own
// topic match (see there).
const XVSInfer = (() => {
  const F = typeof XVSFeatures !== 'undefined' ? XVSFeatures : require('./features.js');
  const OPTS = { minCreator: 2, minCommunity: 3, k: 2, agree: 2, onTopic: 0.1 };

  // recs: pool records; hidden: creators you hid (left out of community topics).
  function build(recs, corpus, hidden = new Set()) {
    const creators = new Map();
    const communities = new Map();
    const put = (map, key, r, v) => {
      let g = map.get(key);
      if (!g) map.set(key, (g = { sum: new Map(), n: 0, ids: new Set(), recs: [] }));
      for (let i = 0; i < v.length; i++) g.sum.set(r.cslots[i], (g.sum.get(r.cslots[i]) || 0) + v[i]);
      g.n++;
      g.ids.add(r.id);
      g.recs.push(r);
    };
    for (const r of recs) {
      if (!r.cslots?.length) continue; // nothing written: says nothing about its group
      const v = F.vector(r, corpus, 'c');
      if (r.creator) put(creators, r.creator, r, v);
      if (r.community && !hidden.has(r.creator)) put(communities, r.community, r, v);
    }
    return { corpus, creators, communities };
  }

  // Per context: each group's dot with your liked / recent / disliked layers,
  // and which of its clips are about what you like.
  function prepare(groups, layers, nLiked) {
    const dots = new Map();
    dots.hit = new Set();
    for (const map of [groups.creators, groups.communities]) {
      for (const g of map.values()) {
        const d = [0, 0, 0, 0]; // liked, recent, disliked, clips on your topic
        for (const [s, x] of g.sum) { d[0] += layers[0][s] * x; d[1] += layers[1][s] * x; d[2] += layers[2][s] * x; }
        if (nLiked) {
          for (const r of g.recs) {
            const v = F.vector(r, groups.corpus, 'c');
            let dot = 0;
            for (let i = 0; i < v.length; i++) dot += layers[0][r.cslots[i]] * v[i];
            if (dot / nLiked >= OPTS.onTopic) { d[3]++; dots.hit.add(r.id); }
          }
        }
        dots.set(g, d);
      }
    }
    return dots;
  }

  // A group's mean dot with each layer, without rec. null under min clips.
  function mean(groups, dots, g, rec, layers, min) {
    if (!g) return null;
    const own = g.ids.has(rec.id);
    const n = g.n - (own ? 1 : 0);
    if (n < min) return null;
    const d = dots.get(g).slice();
    const agree = d[3] - (own && dots.hit.has(rec.id) ? 1 : 0);
    if (agree < OPTS.agree) return null;
    if (own) {
      const v = F.vector(rec, groups.corpus, 'c');
      for (let i = 0; i < v.length; i++) for (let j = 0; j < 3; j++) d[j] -= layers[j][rec.cslots[i]] * v[i];
    }
    return { liked: d[0] / n, recent: d[1] / n, disliked: d[2] / n, conf: n / (n + OPTS.k), n, agree };
  }

  // Related communities: their topic matches what you like. Returns
  // [[id, match]] best first (match: the liked layer's mean dot, 0..1).
  function related(groups, dots, min = 0.05) {
    const out = [];
    for (const [id, g] of groups.communities) {
      const [l, , dis, agree] = dots.get(g);
      if (g.n < OPTS.minCommunity || agree < OPTS.agree) continue;
      const m = (l / g.n) * (g.n / (g.n + OPTS.k));
      if (m >= min && dis < l / 2) out.push([id, m]);
    }
    return out.sort((a, b) => b[1] - a[1]);
  }

  // Search words for a related community: words that several of its clips
  // share, led by the ones you like. Only when at least one is a word you
  // like, so the search stays on your topic, not the whole community's.
  function queryWords(texts, liked, n = 3, exclude = new Set()) {
    const count = new Map();
    for (const t of texts) for (const w of new Set(F.words(t).filter(Boolean))) if (!exclude.has(w)) count.set(w, (count.get(w) || 0) + 1);
    const slot = (w) => F.hash(w) & (F.DIM - 1);
    const scored = [...count].filter(([, c]) => c >= 2).map(([w, c]) => [w, c * (1 + 4 * Math.max(0, liked[slot(w)])), liked[slot(w)] > 0]);
    scored.sort((a, b) => b[1] - a[1]);
    return scored.slice(0, n).filter((x) => x[2]).map((x) => x[0]);
  }

  return { OPTS, build, prepare, mean, related, queryWords };
})();
if (typeof module !== 'undefined') module.exports = XVSInfer;
