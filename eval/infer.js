// Inferred topic (reco/infer.js) against a baseline engine, on synthetic
// worlds where captions are good, vague or missing. Run:
//   node eval/infer.js [baseline reco folder]
// With no folder the baseline is this engine with inferred topic off.
// Arms:
//   base      the baseline engine, Super Like searches only;
//   off       this engine with inferred topic off (bio-only damping, no social terms);
//   rank      this engine: creator / community topic in the ranking;
//   rank+comm the same, plus searches for related communities;
//   visual p  rank+comm with suggested visual tags at accuracy p (one
//             thumbnail, or 3 frames voted), the extension prototype's input;
//   comments  rank+comm, Learn from comments: the viewer opens the comments
//             of 30% of served clips (6 comments, half name the clip's topic
//             once among filler) and replies to 20% of the clips they like
//             (60% of replies name the topic). Only what was opened is used;
//   replies / others  the same, your replies only / other people's comments only.
// Reports per world: relevant clips that entered the pool (all / weak
// caption), relevant share served, weak-caption relevant clips served, and
// off-topic clips served from look-alike sources (mixed creators, a matching
// bio, a community with one good clip).
const path = require('path');
const NEW = require('../reco/index.js');
const BASE = require.main === module && process.argv[2] ? require(path.resolve(process.argv[2], 'index.js')) : null;

const TOPICS = {
  restore: 'carburetor rebuild rust vintage frame chrome tank polish barn honda garage project bolts welding paint',
  cooking: 'recipe pasta garlic onion sauce oven bake dinner kitchen chef butter curry noodles dough grill',
  football: 'football goal striker penalty league match keeper tackle stadium derby assist pitch',
  cats: 'cat kitten meow purr whiskers litter pet nap paws feline tabby',
  gaming: 'gameplay boss level speedrun controller console stream clutch ranked headshot',
  travel: 'travel beach mountain hike sunset flight hotel island road trip views backpacking',
};
// What a picture classifier would say: generic, not the caption's words.
const VISUAL = {
  restore: ['motorcycle', 'engine', 'garage', 'wrench'],
  cooking: ['food', 'kitchen', 'pan', 'plate'],
  football: ['football', 'stadium', 'grass', 'crowd'],
  cats: ['cat', 'sofa', 'pet', 'fur'],
  gaming: ['screen', 'monitor', 'controller', 'desk'],
  travel: ['beach', 'mountain', 'sky', 'road'],
};
const FILLER = 'wow insane look amazing best ever crazy moment today watch this'.split(' ');
const EMOJI = ['🔥', '😂', '👀', '💯', '😍', ''];
const LIKE = 'restore';
const NOW = 1_764_600_000_000;

function rng(seed) { let s = seed >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32); }
const pick = (r, a) => a[Math.floor(r() * a.length)];

// world: share of good / vague / no captions, mixed creators, decoy community.
const WORLDS = {
  'good captions': { good: 1, vague: 0, none: 0 },
  'vague captions': { good: 0.3, vague: 0.7, none: 0 },
  'no captions': { good: 0.4, vague: 0, none: 0.6 },
  'mixed-topic creators': { good: 0.4, vague: 0.3, none: 0.3, mixed: true },
  'communities, off-topic posts': { good: 0.4, vague: 0.3, none: 0.3, decoyCommunity: true },
};

function makeWorld(cfg, seed) {
  const r = rng(seed);
  const topics = Object.keys(TOPICS);
  const creators = [];
  for (const t of topics) for (let i = 0; i < 6; i++) creators.push({ id: `${t}_${i}`, mix: [[t, 0.9]], bio: TOPICS[t].split(' ').slice(0, 3).join(' ') });
  // two creators whose bio says restoration but who post about cats
  for (let i = 0; i < 2; i++) creators.push({ id: `bio_${i}`, mix: [['cats', 1]], bio: TOPICS.restore.split(' ').slice(0, 4).join(' '), decoy: 'bio' });
  if (cfg.mixed) for (let i = 0; i < 6; i++) creators.push({ id: `mixed_${i}`, mix: [['cooking', 0.85], [LIKE, 0.15]], bio: 'food and bikes', decoy: 'mixed' });
  const posts = [];
  for (let k = 0; k < 4000; k++) {
    const c = pick(r, creators);
    let topic = c.mix[0][0];
    if (c.mix.length > 1 && r() < c.mix[1][1]) topic = c.mix[1][0];
    else if (c.mix[0][1] < 1 && r() > c.mix[0][1]) topic = pick(r, topics);
    const x = r();
    const cls = x < cfg.good ? 'good' : x < cfg.good + cfg.vague ? 'vague' : 'none';
    const vocab = TOPICS[topic].split(' ');
    let text = '';
    if (cls === 'good') text = Array.from({ length: 4 + Math.floor(r() * 5) }, () => (r() < 0.8 ? pick(r, vocab) : pick(r, FILLER))).join(' ');
    else if (cls === 'vague') text = Array.from({ length: 1 + Math.floor(r() * 2) }, () => (r() < 0.25 ? pick(r, vocab) : pick(r, FILLER))).join(' ');
    else text = pick(r, EMOJI);
    // communities: garage (restoration), kitchen; with the decoy, "local" is
    // mostly football with a few restoration clips
    let community = '';
    const y = r();
    if (topic === LIKE && y < 0.3) community = 'garage';
    else if (topic === 'cooking' && y < 0.3) community = 'kitchen';
    else if (cfg.decoyCommunity && topic === 'football' && y < 0.5) community = 'local';
    else if (cfg.decoyCommunity && topic === LIKE && y < 0.4) community = 'local';
    posts.push({
      id: String(100000 + k), creator: c.id, text, hashtags: cls === 'good' && r() < 0.3 ? [topic] : [], bio: c.bio, community,
      lang: 'en', createdAt: NOW - Math.floor(r() * 72) * 36e5, topic, cls, decoy: c.decoy || (community === 'local' && topic !== LIKE ? 'community' : ''),
      vis: Array.from({ length: 3 }, () => (r() < 1 ? [r(), pick(r, topics)] : null)), // per frame: [draw, wrong topic]
    });
  }
  return posts;
}

// Suggested visual tags at accuracy p: one thumbnail, or several frames voted.
function visualTags(post, p, frames, r) {
  const votes = new Map();
  for (let f = 0; f < frames; f++) {
    const [draw, wrong] = post.vis[f];
    const t = draw < p ? post.topic : wrong;
    const label = VISUAL[t][Math.floor(r() * VISUAL[t].length)];
    votes.set(label, (votes.get(label) || 0) + 1);
  }
  return [...votes].map(([w, n]) => [w, n / frames]);
}

// X search stand-in: recent posts with any of the words, 20 per query.
const wordsOf = new Map();
function search(E, archive, words) {
  const set = new Set(words);
  const ws = (p) => { const k = p.text; if (!wordsOf.has(k)) wordsOf.set(k, NEW.features.words(k)); return wordsOf.get(k); };
  return archive.filter((p) => ws(p).some((w) => set.has(w))).sort((a, b) => b.createdAt - a.createdAt).slice(0, 20);
}

function run(E, world, seed, arm) {
  const r = rng(seed * 7 + 3);
  const vr = rng(seed * 11 + 5);
  const F = E.features;
  const infer = arm.infer && E.infer;
  const corpus = F.corpus();
  const pool = new Map(); // id -> { rec, post }
  const shown = new Set();
  const recent = [];
  const profile = E.profile.create();
  const enter = new Map(); // id -> how it entered (page / search / community)
  const searched = new Set();
  const add = (post, how) => {
    const had = pool.get(post.id);
    if (had) { pool.delete(post.id); pool.set(post.id, had); return; } // seen again: newest (as the userscript)
    const p = arm.visual ? { ...post, visual: visualTags(post, arm.visual, arm.frames || 1, vr) } : post;
    const rec = F.extract(p);
    F.addToCorpus(corpus, rec);
    pool.set(post.id, { rec, post });
    if (!enter.has(post.id)) enter.set(post.id, how);
    if (pool.size > 300) pool.delete(pool.keys().next().value);
  };
  const archive = world;
  const byId = new Map(world.map((p) => [p.id, p]));
  const order = [...world].sort(() => r() - 0.5);
  const served = [];
  let feedbacks = 0;
  const cr = rng(seed * 13 + 7);
  // Learn from comments: new terms for a clip being watched (as the userscript)
  const enrich = (rec, post, extra) => {
    const n = F.extract({ ...post, ...extra });
    Object.assign(rec, { slots: n.slots, tf: n.tf, _vecN: -1 });
  };
  const comments = (post) => Array.from({ length: 6 }, () => [cr() < 0.5 ? pick(cr, TOPICS[post.topic].split(' ')) : '', pick(cr, FILLER), pick(cr, FILLER), pick(cr, EMOJI)].join(' '));
  for (let page = 0; page < 12; page++) {
    const xPage = order.slice(page * 12, page * 12 + 12);
    for (const p of order.slice(2000 + page * 24, 2000 + page * 24 + 24)) add(p, 'page'); // seen elsewhere on X
    for (const p of xPage) add(p, 'page');
    for (const it of pool.values()) it.rec.xRank = Infinity;
    xPage.forEach((p, i) => { pool.get(p.id).rec.xRank = i; });
    const recs = [...pool.values()].map((it) => it.rec);
    const groups = infer ? E.infer.build(recs, corpus, profile.hidden) : null;
    const out = E.compose.compose({
      candidates: recs.filter((x) => !shown.has(x.id)), recent, shown, profile, corpus, now: NOW + page * 6e5, pageSize: 12, slots: 12, offset: served.length,
      ...(groups && { groups }), ...(arm.weights && { weights: arm.weights }),
    });
    for (const rec of out.order) {
      const post = byId.get(rec.id);
      shown.add(rec.id);
      recent.push(rec);
      served.push({ post, feedbacks, how: enter.get(rec.id) });
      const extra = {};
      if (arm.comments && arm.comments !== 'reply' && cr() < 0.3) { extra.comments = comments(post); enrich(rec, post, extra); }
      if (arm.comments && arm.comments !== 'others' && post.topic === LIKE && cr() < 0.6 * 0.2) { extra.reply = `${cr() < 0.6 ? pick(cr, TOPICS[LIKE].split(' ')) : ''} ${pick(cr, FILLER)} ${pick(cr, EMOJI)}`; enrich(rec, post, extra); }
      // the viewer reacts to what the clip is, whatever its caption says
      if (post.topic === LIKE) {
        const x = r();
        if (x < 0.4) {
          E.profile.feedback(profile, rec, 'more', corpus, {});
          feedbacks++;
          const words = F.words(post.text).filter(Boolean);
          const q = [...new Set([...(post.hashtags || []), ...words])].slice(0, 3);
          if (q.length) for (const p of search(E, archive, q)) add(p, 'search');
        } else if (x < 0.6) E.profile.feedback(profile, rec, 'like', corpus, {});
      }
    }
    recent.splice(0, Math.max(0, recent.length - 20));
    // related communities as a candidate source
    if (arm.community && groups) {
      const ctx = E.rank.context(profile, corpus, NOW, 12, undefined, undefined, groups);
      for (const [id] of E.infer.related(groups, ctx.dots).slice(0, 1)) {
        if (searched.has(id)) continue;
        const texts = [...pool.values()].filter((it) => it.rec.community === id).map((it) => it.post.text);
        const q = E.infer.queryWords(texts, ctx.v.liked);
        if (!q.length) continue;
        searched.add(id);
        for (const p of search(E, archive, q)) add(p, 'community');
      }
    }
  }
  const everIn = [...enter.keys()].map((id) => byId.get(id));
  const rel = (p) => p.topic === LIKE;
  const warm = served.slice(24);
  return {
    poolRel: everIn.filter(rel).length,
    poolRelWeak: everIn.filter((p) => rel(p) && p.cls !== 'good').length,
    fromCommunity: everIn.filter((p) => rel(p) && enter.get(p.id) === 'community').length,
    servedRel: warm.filter((s) => rel(s.post)).length / Math.max(1, warm.length),
    servedRelWeak: warm.filter((s) => rel(s.post) && s.post.cls !== 'good').length,
    servedFromCommunity: warm.filter((s) => rel(s.post) && s.how === 'community').length,
    decoys: warm.filter((s) => !rel(s.post) && s.post.decoy).length,
    n: warm.length,
  };
}

module.exports = { WORLDS, makeWorld, run };
if (require.main === module) main();

function main() {
  const SEEDS = [1, 2, 3, 4, 5, 6, 7, 8];
  const ARMS = [
    { name: 'base', engine: BASE || NEW, infer: false },
    { name: 'off', engine: NEW, infer: false },
    { name: 'rank', engine: NEW, infer: true },
    { name: 'rank+comm', engine: NEW, infer: true, community: true },
    { name: 'visual .6', engine: NEW, infer: true, community: true, visual: 0.6 },
    { name: 'visual .8', engine: NEW, infer: true, community: true, visual: 0.8 },
    { name: '3 frames .6', engine: NEW, infer: true, community: true, visual: 0.6, frames: 3 },
    { name: 'comments', engine: NEW, infer: true, community: true, comments: true },
    { name: 'replies', engine: NEW, infer: true, community: true, comments: 'reply' },
    { name: 'others', engine: NEW, infer: true, community: true, comments: 'others' },
  ];
  const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
  const results = {};
  console.log(`baseline: ${BASE ? path.resolve(process.argv[2]) : 'this engine, inferred topic off'}; ${SEEDS.length} seeds, 144 slots, warm = slots 25-144`);
  console.log('arm          pool rel (weak) [via comm] | served rel share | weak rel served | via comm served | look-alikes served');
  for (const [name, cfg] of Object.entries(WORLDS)) {
    console.log(`\n${name}`);
    results[name] = {};
    for (const arm of ARMS) {
      if (arm.name === 'off' && !BASE) continue;
      const rows = SEEDS.map((s) => run(arm.engine, makeWorld(cfg, s), s, arm));
      const m = Object.fromEntries(Object.keys(rows[0]).map((k) => [k, mean(rows.map((x) => x[k]))]));
      results[name][arm.name] = m;
      console.log(`${arm.name.padEnd(12)} ${m.poolRel.toFixed(0).padStart(4)} (${m.poolRelWeak.toFixed(0).padStart(3)}) [${m.fromCommunity.toFixed(1).padStart(4)}] | ${m.servedRel.toFixed(3).padStart(16)} | ${m.servedRelWeak.toFixed(1).padStart(15)} | ${m.servedFromCommunity.toFixed(1).padStart(15)} | ${m.decoys.toFixed(1).padStart(18)}`);
    }
  }
  if (process.env.JSON_OUT) require('fs').writeFileSync(process.env.JSON_OUT, JSON.stringify(results, null, 1));
}
