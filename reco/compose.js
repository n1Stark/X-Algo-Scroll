// Tailored feed: choose the next slots from scored candidates. Pure.
// Greedy, slot by slot:
//  - best score after a variety penalty (similarity to the last 3 picks),
//  - at most 1 post per creator in any 5 slots and 2 in any 20,
//  - every 6th slot is X's own next pick (native order, discovery), so new
//    topics still appear,
//  - every 6th slot, offset by 3, ranks by the whole session's interests
//    without the recent-intent layer, so earlier interests keep a seat,
//  - nothing already shown; only the best 200 candidates are considered.
// With no feedback or likes yet, it keeps X's order and only applies the creator caps.
const XVSCompose = (() => {
  const F = typeof XVSFeatures !== 'undefined' ? XVSFeatures : require('./features.js');
  const R = typeof XVSRank !== 'undefined' ? XVSRank : require('./rank.js');
  const OPTS = { variety: 0.2, varietyWindow: 3, capShort: [5, 1], capLong: [20, 2], exploreEvery: 6, sessionEvery: 6, sessionAt: 3, top: 200 };

  // Per-creator counts in the last n-1 picks, so a new pick keeps the cap for any n slots.
  function counts(picks, n) {
    const m = new Map();
    for (const r of picks.slice(-(n - 1))) m.set(r.creator, (m.get(r.creator) || 0) + 1);
    return m;
  }

  // candidates: records (new page + cache); returns { order: [rec], explore: [bool], cold }
  function compose({ candidates, recent = [], shown = new Set(), profile, corpus, now, pageSize, slots, opts = OPTS, weights, prefs, groups = null, offset = 0 }) {
    const ctx = R.context(profile, corpus, now, pageSize, weights, prefs, groups);
    const cold = profile.feedbacks === 0 && !profile.likes;
    let cand = candidates.filter((r) => !shown.has(r.id) && !profile.hidden.has(r.creator));
    if (cold) cand = cand.filter((r) => Number.isFinite(r.xRank)); // X's own page only
    const scored = cand.map((r) => (cold ? null : R.score(ctx, r)));
    let score = cand.map((r, i) => (cold ? -r.xRank : scored[i].total));
    let wide = cand.map((r, i) => (cold ? -r.xRank : scored[i].session));
    // Only the best TOP by either score (plus X's own page, for explore slots)
    // can win a slot; cutting the rest keeps the slot loop cheap for a big cache.
    if (cand.length > opts.top) {
      const set = new Set([...cand.keys()].sort((a, b) => score[b] - score[a]).slice(0, opts.top));
      for (const i of [...cand.keys()].sort((a, b) => wide[b] - wide[a]).slice(0, opts.top >> 2)) set.add(i);
      cand.forEach((r, i) => { if (Number.isFinite(r.xRank)) set.add(i); });
      const idx = [...set];
      cand = idx.map((i) => cand[i]);
      score = idx.map((i) => score[i]);
      wide = idx.map((i) => wide[i]);
    }
    const m = cand.length;
    const alive = new Uint8Array(m).fill(1);
    const byX = [...cand.keys()].filter((i) => Number.isFinite(cand[i].xRank)).sort((a, b) => cand[a].xRank - cand[b].xRank);
    // Similarity of each candidate to the last few picks, newest last.
    const win = Math.max(0, opts.varietyWindow | 0);
    const sims = Array.from({ length: win }, () => new Float64Array(m));
    const useVariety = !cold && opts.variety > 0 && win > 0;
    const remember = (q) => {
      sims.push(sims.shift());
      const row = sims[win - 1];
      for (let i = 0; i < m; i++) row[i] = alive[i] ? F.similarity(cand[i], q, corpus) : 0;
    };
    const picks = recent.slice(-20);
    if (useVariety) for (const q of picks.slice(-win)) remember(q);
    const order = [];
    const explore = [];
    const n = Math.min(slots, m);
    for (let k = 0; k < n; k++) {
      const short = counts(picks, opts.capShort[0]);
      const long = counts(picks, opts.capLong[0]);
      const fits = (i) => (short.get(cand[i].creator) || 0) < opts.capShort[1] && (long.get(cand[i].creator) || 0) < opts.capLong[1];
      let anyFits = false;
      for (let i = 0; i < m && !anyFits; i++) anyFits = alive[i] && fits(i);
      const ok = (i) => alive[i] && (!anyFits || fits(i)); // caps give way only when nothing fits
      const isExplore = !cold && (offset + k + 1) % opts.exploreEvery === 0; // offset: slots filled on earlier pages
      const sessionSlot = !cold && opts.sessionEvery > 0 && (offset + k + 1) % opts.sessionEvery === opts.sessionAt % opts.sessionEvery;
      const sc = sessionSlot ? wide : score;
      let pick = isExplore ? byX.find(ok) ?? -1 : -1;
      const explored = pick >= 0;
      if (pick < 0) {
        let best = -Infinity;
        for (let i = 0; i < m; i++) {
          if (!ok(i)) continue;
          let s = sc[i];
          if (useVariety) {
            let mx = 0;
            for (let w = 0; w < win; w++) if (sims[w][i] > mx) mx = sims[w][i];
            s -= opts.variety * mx;
          }
          if (s > best || pick < 0) { best = s; pick = i; }
        }
      }
      alive[pick] = 0;
      picks.push(cand[pick]);
      order.push(cand[pick]);
      explore.push(explored);
      if (useVariety) remember(cand[pick]);
    }
    return { order, explore, cold };
  }

  return { OPTS, compose };
})();
if (typeof module !== 'undefined') module.exports = XVSCompose;
