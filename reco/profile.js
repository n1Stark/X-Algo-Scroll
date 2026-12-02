// Tailored feed: what you like in this session, as a ledger of posts. Pure.
//
// Each post you reacted to has one entry with one bounded value, so several
// actions on the same post are one piece of evidence, not several:
//   - Super Like = +1 and Less (topic) = -1: explicit, they win over the rest;
//   - passive signals (like, bookmark, repost, watched) combine with
//     diminishing returns and stop at PASSIVE_CAP;
//   - a reply you wrote counts like a repost; curiosity (comments opened,
//     profile visited) adds at most CURIOUS_CAP;
//   - a quick skip is a small minus, only when nothing positive was seen.
// Two layers are rebuilt from the ledger:
//   session = every entry at its value; recent = the same, halved for every
//   RECENT_HALF newer posts, so recent intent leads without erasing the rest.
// Nothing fades globally per signal, and taking a Super Like back removes the
// post's entry exactly. Topics and creators are kept apart: "less of this
// creator" never touches the topic vectors.
const XVSProfile = (() => {
  const F = typeof XVSFeatures !== 'undefined' ? XVSFeatures : require('./features.js');
  const RECENT_HALF = 4; // posts
  const PASSIVE_CAP = 0.5; // a Super Like is 1
  const CURIOUS_CAP = 0.1;
  const CREATOR_PASSIVE_CAP = 0.15;
  const STACK_SHARE = 0.35; // extra actions on one post reinforce the strongest signal
  const MAX_POSTS = 200;
  // kind: [class, topic amount, creator delta]
  const EFFECT = {
    more: ['explicit', 1, 0.3],
    'less-topic': ['explicit', -1, -0.2],
    like: ['passive', 0.35, 0.1],
    'like-plus': ['passive', 0.05, 0],
    bookmark: ['passive', 0.5, 0.15],
    repost: ['passive', 0.6, 0.2],
    reply: ['passive', 0.6, 0.25],
    watched: ['passive', 0.1, 0.03], // scaled by clip length (watch.js)
    skip: ['passive', -0.1, -0.02],
    comments: ['curious', 0.1, 0],
    profile: ['curious', 0.05, 0.1],
  };

  function create() {
    return {
      posts: new Map(), // post id -> { creator, slots, vals, ev: {kind: scale}, explicit, seq, words }
      hidden: new Set(), // creators marked "less" (saved by the app)
      muted: new Set(), // slots switched off (tags removed in the Taste box)
      seq: 0,
      feedbacks: 0, // entries with a Super Like / Less
      likes: 0, // entries with passive evidence only
      _view: null,
    };
  }

  // One post's value: { topic in [-1, 1], creator }.
  function value(e) {
    if (e.explicit === 'more') return { topic: 1, creator: 0.3 };
    if (e.explicit === 'less-topic') return { topic: -1, creator: -0.2 };
    let miss = 1;
    let curious = 0;
    let cr = 0;
    let strongestTopic = 0;
    let strongestCreator = 0;
    let neg = 0;
    let negCr = 0;
    for (const k in e.ev) {
      if (k === 'like-plus') continue;
      const [cls, t, c] = EFFECT[k];
      const s = e.ev[k];
      if (cls === 'curious') { curious += t * s; cr += c * s; } else if (t > 0) { miss *= 1 - t * s; cr += c * s; } else { neg += t * s; negCr += c * s; }
      if (t > 0) {
        strongestTopic = Math.max(strongestTopic, cls === 'curious' ? Math.min(CURIOUS_CAP, t * s) : t * s);
        strongestCreator = Math.max(strongestCreator, c * s);
      }
    }
    // Like + counts as a like (also without a like on X: it is private) plus a little more.
    const boost = e.ev['like-plus'] || 0;
    const likeFloor = boost ? EFFECT.like[1] : 0;
    if (boost && !e.ev.like) {
      const creatorLike = EFFECT.like[2] * boost;
      cr += creatorLike;
      strongestCreator = Math.max(strongestCreator, creatorLike);
    }
    const topicBase = Math.min(PASSIVE_CAP, Math.max(likeFloor, strongestTopic));
    const combinedTopic = Math.min(PASSIVE_CAP, Math.max(likeFloor, 1 - miss + Math.min(CURIOUS_CAP, curious)));
    const pos = topicBase + STACK_SHARE * Math.max(0, combinedTopic - topicBase) + EFFECT['like-plus'][1] * boost;
    const creatorBase = Math.min(CREATOR_PASSIVE_CAP, strongestCreator);
    const creator = creatorBase + STACK_SHARE * (Math.min(CREATOR_PASSIVE_CAP, cr) - creatorBase);
    if (pos > 0) return { topic: pos, creator };
    return { topic: neg, creator: negCr };
  }

  function recount(p) {
    p.feedbacks = 0;
    p.likes = 0;
    for (const e of p.posts.values()) { if (e.explicit) p.feedbacks++; else p.likes++; }
    p._view = null;
  }

  // rec: engine record; kind: EFFECT key, 'more-undo' or 'less-creator'.
  // opts.scale: strength (watch evidence); opts.words: readable tags for the Taste box;
  // opts.saved / opts.seed: a typed tag (seed = put back at start, as the oldest entry).
  function feedback(p, rec, kind, corpus, opts = {}) {
    if (kind === 'less-creator') {
      p.hidden.add(rec.creator);
      p._view = null;
      return;
    }
    if (kind === 'more-undo') {
      const e = p.posts.get(rec.id);
      if (e?.explicit === 'more') {
        e.explicit = null;
        delete e.ev.more;
        if (!Object.keys(e.ev).length) p.posts.delete(rec.id);
      }
      recount(p);
      return;
    }
    const effect = Object.hasOwn(EFFECT, kind) ? EFFECT[kind] : null;
    if (!effect) throw new Error(`unknown feedback: ${kind}`);
    let e = p.posts.get(rec.id);
    if (!e) {
      const v = F.vector(rec, corpus);
      e = { creator: rec.creator, slots: Int32Array.from(rec.slots), vals: Float32Array.from(v), ev: {}, explicit: null, seq: 0, words: opts.words || [] };
      p.posts.set(rec.id, e);
    }
    const scale = Math.max(0, Math.min(1, opts.scale ?? 1));
    e.ev[kind] = Math.max(e.ev[kind] || 0, scale); // the same action twice is still one
    if (effect[0] === 'explicit') e.explicit = kind;
    if (opts.words?.length && !e.words.length) e.words = opts.words;
    if (opts.saved) e.saved = true; // a typed Taste tag: kept by the app across sessions
    e.seq = opts.seed ? 0 : ++p.seq; // newest evidence leads the recent layer; re-seeded tags start oldest
    if (p.posts.size > MAX_POSTS) {
      const drop = [...p.posts].filter(([, x]) => !x.saved).sort((a, b) => a[1].seq - b[1].seq)[0];
      if (drop) p.posts.delete(drop[0]);
    }
    recount(p);
  }

  // A post's terms changed (comments or your reply arrived): its evidence
  // keeps its strength and uses the new terms.
  function refresh(p, rec, corpus) {
    const e = p.posts.get(rec.id);
    if (!e) return;
    const v = F.vector(rec, corpus);
    e.slots = Int32Array.from(rec.slots);
    e.vals = Float32Array.from(v);
    p._view = null;
  }

  // Forget one post's evidence entirely (exact undo).
  function remove(p, id) { p.posts.delete(id); recount(p); }
  const unhide = (p, creator) => { p.hidden.delete(creator); p._view = null; };
  function mute(p, slots) { for (const s of slots) p.muted.add(s); p._view = null; }
  function unmute(p, slots) { for (const s of slots) p.muted.delete(s); p._view = null; }

  // The layers, rebuilt when the ledger changes.
  function view(p) {
    if (p._view) return p._view;
    const liked = new Float32Array(F.DIM);
    const recent = new Float32Array(F.DIM);
    const disliked = new Float32Array(F.DIM);
    const creators = new Map();
    let mass = 0;
    const order = [...p.posts.values()].sort((a, b) => b.seq - a.seq);
    order.forEach((e, age) => {
      const { topic, creator } = value(e);
      if (creator && e.creator) creators.set(e.creator, Math.max(-1, Math.min(1, (creators.get(e.creator) || 0) + creator)));
      if (!topic) return;
      const arr = topic > 0 ? liked : disliked;
      const w = Math.abs(topic);
      const r = topic > 0 ? w * 0.5 ** (age / RECENT_HALF) : 0;
      for (let i = 0; i < e.slots.length; i++) {
        const s = e.slots[i];
        if (p.muted.has(s)) continue;
        arr[s] += w * e.vals[i];
        if (r) recent[s] += r * e.vals[i];
      }
      if (topic > 0) mass += w;
    });
    // Manual topic levels set the positive match strength at ranking time.
    for (const [slot, level] of p.levels || []) {
      liked[slot] = level / 5;
      recent[slot] = level / 5;
    }
    // ... and the strength of Less words (same 1-10 scale).
    for (const [slot, level] of p.lessLevels || []) disliked[slot] = level / 5;
    for (const c of p.hidden) creators.set(c, -1);
    p._view = { liked, recent, disliked, creators, mass };
    return p._view;
  }

  // Taste tags from the ledger: word -> [weight, posts that taught it].
  function tags(p) {
    const out = new Map();
    for (const e of p.posts.values()) {
      const { topic } = value(e);
      if (topic <= 0) continue;
      for (const w of e.words) { const t = out.get(w) || [0, 0]; out.set(w, [t[0] + topic, t[1] + (e.saved ? 99 : 1)]); }
    }
    return out;
  }

  const r5 = (x) => +x.toFixed(4);
  // Plain JSON for session storage. Hidden creators are saved by the app.
  function toJSON(p) {
    return {
      v: 2,
      seq: p.seq,
      posts: [...p.posts].filter(([, e]) => !e.saved).map(([id, e]) => [id, e.creator, [...e.slots], [...e.vals].map(r5), e.ev, e.explicit, e.seq, e.words]),
      muted: [...p.muted],
    };
  }
  function fromJSON(j) {
    const p = create();
    if (j?.v !== 2 || !Array.isArray(j.posts)) return p;
    p.seq = +j.seq || 0;
    for (const row of j.posts) {
      if (!Array.isArray(row)) continue;
      const [id, creator, slots, vals, ev, explicit, seq, words] = row;
      if (!Array.isArray(slots) || !Array.isArray(vals) || slots.length !== vals.length) continue;
      if (slots.some((s) => !(s >= 0 && s < F.DIM))) continue;
      const clean = {};
      for (const k of Object.keys(ev || {})) if (Object.hasOwn(EFFECT, k)) clean[k] = Math.max(0, Math.min(1, +ev[k] || 0));
      p.posts.set(String(id), {
        creator: String(creator ?? ''), slots: Int32Array.from(slots), vals: Float32Array.from(vals, (x) => +x || 0), ev: clean,
        explicit: explicit === 'more' || explicit === 'less-topic' ? explicit : null, seq: +seq || 0,
        words: Array.isArray(words) ? words.map(String).slice(0, 6) : [],
      });
    }
    for (const s of j.muted || []) if (s >= 0 && s < F.DIM) p.muted.add(s | 0);
    recount(p);
    return p;
  }

  return { RECENT_HALF, PASSIVE_CAP, CURIOUS_CAP, EFFECT, create, value, feedback, refresh, remove, unhide, mute, unmute, view, tags, toJSON, fromJSON };
})();
if (typeof module !== 'undefined') module.exports = XVSProfile;
