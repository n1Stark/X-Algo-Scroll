// Tailored feed: post -> feature record. Pure: no X, no DOM, no network.
//
// Input post (built by the X adapter):
//   { id, creator, text, hashtags: [], lang, createdAt (ms), xRank,
//     bio (creator's profile text, optional), mentions: [] (optional),
//     form: { dur (ms), w, h } (optional, the video's length and size),
//     follows (you follow the creator), community (id of the X Community it
//     was posted in), likes / reposts / replies / views (counts, optional),
//     visual: [[word, confidence 0..1]] (optional, suggested tags from the
//     video's own picture; the extension's prototype, never your Taste tags),
//     reply: your own reply's text (optional), comments: [text] (optional,
//     other people's replies already loaded on the page) }
// Output record:
//   { id, creator, community, lang, createdAt, xRank, quality, buzz, follows, dur,
//     slots: Int32Array, tf: Float32Array,      every term (what the clip says, bio, form)
//     cslots: Int32Array, ctf: Float32Array,   what the clip itself says (reco/infer.js)
//     said }                                   false: nothing written (no words, hashtags, mentions)
// Social context (follows, community) is not a term: it is scored on its own
// (rank.js, infer.js), so it is never counted twice.
// Terms are hashed into DIM slots (feature hashing), so any language works
// with no dictionary. Weights become TF-IDF at scoring time (see vector()).
const XVSFeatures = (() => {
  const DIM = 4096; // power of two
  const HASHTAG_WEIGHT = 2;
  const BIO_WEIGHT = 0.25;
  const BIO_WEIGHT_NO_CAPTION = 0.6;
  const FORM_WEIGHT = 0.3;
  const VISUAL_WEIGHT = 0.5; // a suggested tag is weaker than a written word
  // Comments as topic clues (Learn from comments). Your own reply's words are
  // about the clip: REPLY_WEIGHT each. Other people's comments are noisy: only
  // for a clip whose caption says little (< 3 words), only words two or more
  // comments share, the top COMMENT_TOP, at most COMMENT_WEIGHT each.
  const REPLY_WEIGHT = 0.6;
  const COMMENT_WEIGHT = 0.3;
  const COMMENT_TOP = 6;
  // Quality from the video's short side: sd < 720 <= hd < 1080 <= fhd.
  const quality = (f) => { const s = Math.min(f.w, f.h); return s >= 1080 ? 'fhd' : s >= 720 ? 'hd' : 'sd'; };
  const QUALITY_SCORE = { fhd: 1, hd: 0.7, sd: 0.2 };
  const STOP = new Set(('the and for you are with this that from have was were will just what when your they them their then than there here into over about out not but all can get got our its has had how who why too very more most some any one two new now via amp lol omg '
    + 'los las del por con para una que como pero mas este esta esto').split(' '));
  const SHORT_OK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Thai}]/u;
  const segmenter = typeof Intl?.Segmenter === 'function' ? new Intl.Segmenter(undefined, { granularity: 'word' }) : null;

  // FNV-1a, 32 bit.
  function hash(s) {
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return h >>> 0;
  }
  const slotOf = (term) => hash(term) & (DIM - 1);

  function words(text) {
    const clean = String(text || '').normalize('NFKC').toLowerCase()
      .replace(/https?:\/\/\S+/g, ' ')
      .replace(/[@#][\p{L}\p{N}_]+/gu, ' ');
    const raw = segmenter
      ? Array.from(segmenter.segment(clean)).filter((s) => s.isWordLike).map((s) => s.segment)
      : clean.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    const out = [];
    for (let w of raw) {
      if (/^\p{N}+$/u.test(w) || STOP.has(w)) { out.push(null); continue; }
      if (w.length < (SHORT_OK.test(w) ? 2 : 3)) { out.push(null); continue; }
      if (w.length > 4 && w.endsWith('s') && !w.endsWith('ss')) w = w.slice(0, -1); // plural
      out.push(w);
    }
    return out; // null marks a break, so pairs never span a dropped word
  }

  // What the clip itself says, with counts: words, adjacent word pairs,
  // hashtags, @mentions, suggested visual tags.
  function content(post) {
    const tf = new Map();
    const add = (t, n = 1) => tf.set(t, (tf.get(t) || 0) + n);
    const ws = words(post.text);
    for (let i = 0; i < ws.length; i++) {
      if (!ws[i]) continue;
      add(ws[i]);
      if (ws[i + 1]) add(`${ws[i]} ${ws[i + 1]}`);
    }
    const tags = new Set((post.hashtags || []).map((h) => String(h).toLowerCase()));
    for (const m of String(post.text || '').matchAll(/#([\p{L}\p{N}_]+)/gu)) tags.add(m[1].toLowerCase());
    for (const t of tags) add(`#${t}`, HASHTAG_WEIGHT);
    // @accounts named in the post: often the topic (a team, a show, a brand)
    for (const m of new Set((post.mentions || []).map((h) => String(h).toLowerCase()))) add(`@${m}`);
    for (const [w, conf] of post.visual || []) {
      const v = words(w).filter(Boolean)[0];
      if (v && conf > 0) add(v, VISUAL_WEIGHT * Math.min(1, conf));
    }
    return tf;
  }

  // Every term: the clip's content, the creator's bio, the video's form.
  function terms(post) {
    const tf = content(post);
    const add = (t, n = 1) => tf.set(t, (tf.get(t) || 0) + n);
    const ws = words(post.text);
    // The creator's bio says what they usually post: light, single words,
    // stronger when the caption says little.
    const bioWeight = ws.filter(Boolean).length < 3 ? BIO_WEIGHT_NO_CAPTION : BIO_WEIGHT;
    for (const w of new Set(words(post.bio).filter(Boolean))) add(w, bioWeight);
    for (const w of new Set(words(post.reply).filter(Boolean))) add(w, REPLY_WEIGHT);
    if (post.comments?.length && ws.filter(Boolean).length < 3) {
      const n = new Map();
      for (const c of post.comments) for (const w of new Set(words(c).filter(Boolean))) n.set(w, (n.get(w) || 0) + 1);
      [...n].filter(([, k]) => k >= 2).sort((a, b) => b[1] - a[1]).slice(0, COMMENT_TOP)
        .forEach(([w, k]) => add(w, COMMENT_WEIGHT * Math.min(1, k / 3)));
    }
    // The video's form, as light tokens: what you like is learned like a topic.
    const f = post.form;
    if (f?.dur > 0) add(`~len:${f.dur < 15e3 ? 'short' : f.dur < 60e3 ? 'mid' : f.dur < 180e3 ? 'long' : 'xlong'}`, FORM_WEIGHT);
    if (f?.w > 0 && f?.h > 0) {
      const r = f.w / f.h;
      add(`~shape:${r < 0.8 ? 'tall' : r <= 1.25 ? 'square' : 'wide'}`, FORM_WEIGHT);
      add(`~q:${quality(f)}`, FORM_WEIGHT);
    }
    return tf;
  }

  // How fast a post is gathering likes, reposts and replies, 0..1:
  // engagement per hour since posting, log-scaled (about 1 at 2,000 an hour).
  function buzz(post, now) {
    const n = (+post.likes || 0) + 2 * (+post.reposts || 0) + 3 * (+post.replies || 0);
    if (!(n > 0) || !post.createdAt) return 0;
    const hours = Math.max(0.5, ((now ?? Date.now()) - post.createdAt) / 36e5);
    return Math.min(1, Math.log10(1 + n / hours) / 3.3);
  }

  function hashed(tf) {
    const bySlot = new Map();
    for (const [t, n] of tf) {
      const s = slotOf(t);
      bySlot.set(s, (bySlot.get(s) || 0) + n);
    }
    const slots = Int32Array.from([...bySlot.keys()].sort((a, b) => a - b));
    return [slots, Float32Array.from(slots, (s) => bySlot.get(s))];
  }

  function extract(post) {
    const [slots, tf] = hashed(terms(post));
    const [cslots, ctf] = hashed(content(post));
    const said = content({ ...post, visual: null }).size > 0; // written: caption words, hashtags, mentions
    return {
      id: String(post.id),
      creator: String(post.creator ?? ''),
      community: post.community ? String(post.community) : '',
      lang: post.lang || '',
      createdAt: +post.createdAt || 0,
      xRank: Number.isFinite(post.xRank) ? post.xRank : Infinity,
      quality: post.form?.w > 0 && post.form?.h > 0 ? QUALITY_SCORE[quality(post.form)] : 0.5, // 0..1, unknown = 0.5
      buzz: buzz(post),
      follows: !!post.follows,
      dur: +post.form?.dur || 0,
      slots,
      tf,
      cslots,
      ctf,
      said,
    };
  }

  // Document frequencies for IDF, over every post seen.
  function corpus() {
    return { n: 0, df: new Uint32Array(DIM) };
  }
  function addToCorpus(c, rec) {
    c.n++;
    for (const s of rec.slots) c.df[s]++;
  }

  // TF-IDF weights, L2-normalised, cached on the record per corpus size.
  // part 'c': the content terms only (cslots / ctf).
  function vector(rec, c, part) {
    const key = part === 'c' ? '_cvec' : '_vec';
    if (rec[`${key}N`] === c.n) return rec[key];
    const slots = part === 'c' ? rec.cslots || [] : rec.slots;
    const tfs = part === 'c' ? rec.ctf : rec.tf;
    const v = new Float32Array(slots.length);
    let norm = 0;
    for (let i = 0; i < v.length; i++) {
      const idf = Math.log((c.n + 1) / (c.df[slots[i]] + 1)) + 1;
      const tf = tfs[i];
      v[i] = (tf >= 1 ? 1 + Math.log(tf) : tf) * idf; // light terms (bio) stay below 1
      norm += v[i] * v[i];
    }
    norm = Math.sqrt(norm) || 1;
    for (let i = 0; i < v.length; i++) v[i] /= norm;
    rec[key] = v;
    rec[`${key}N`] = c.n;
    return v;
  }

  // Cosine between two records (both vectors are unit length).
  function similarity(a, b, c) {
    const va = vector(a, c);
    const vb = vector(b, c);
    let i = 0;
    let j = 0;
    let dot = 0;
    while (i < a.slots.length && j < b.slots.length) {
      if (a.slots[i] === b.slots[j]) dot += va[i++] * vb[j++];
      else if (a.slots[i] < b.slots[j]) i++;
      else j++;
    }
    return dot;
  }

  return { DIM, hash, words, content, terms, buzz, extract, corpus, addToCorpus, vector, similarity };
})();
if (typeof module !== 'undefined') module.exports = XVSFeatures;
