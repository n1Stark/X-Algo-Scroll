// Unit checks for the engine: node --test eval/test.js
const test = require('node:test');
const assert = require('node:assert');
const E = require('../reco/index.js');
const F = E.features;

test('words: drops URLs, @handles, stop words, numbers; keeps pairs apart across drops', () => {
  assert.deepStrictEqual(F.words('Rebuilding the carburetors https://t.co/x @bob 750 old Honda'),
    ['rebuilding', null, 'carburetor', null, 'old', 'honda']);
});
test('terms: word pairs and hashtags (x2), case folded', () => {
  const t = F.terms({ text: 'Motorcycle restoration #Restoration', hashtags: ['restoration'] });
  assert.strictEqual(t.get('motorcycle restoration'), 1);
  assert.strictEqual(t.get('#restoration'), 2);
});
test('words: Arabic, Hindi and Chinese are kept', () => {
  assert.ok(F.words('ترميم الدراجة النارية').filter(Boolean).length >= 2);
  assert.ok(F.words('मसाला प्याज').filter(Boolean).length === 2);
  assert.ok(F.words('摩托车修复').filter(Boolean).length >= 1);
});
test('empty or emoji-only caption gives an empty vector, not an error', () => {
  const c = F.corpus();
  const r = F.extract({ id: 1, creator: 'a', text: '🔥🔥' });
  F.addToCorpus(c, r);
  assert.strictEqual(F.vector(r, c).length, 0);
});

function setup() {
  const c = F.corpus();
  const mk = (id, text, creator, xRank) => { const r = F.extract({ id, creator, text, createdAt: 0, xRank }); F.addToCorpus(c, r); return r; };
  return { c, mk };
}
test('less-creator hides the creator only; the topic keeps its score', () => {
  const { c, mk } = setup();
  const a = mk('a', 'carburetor rebuild vintage tank', 'restorer1');
  const b = mk('b', 'carburetor rebuild rust frame', 'restorer2');
  const p = E.profile.create();
  E.profile.feedback(p, a, 'more', c, 1);
  const before = E.rank.score(E.rank.context(p, c, 1, 12), b).total;
  E.profile.feedback(p, a, 'less-creator', c, 1);
  const ctx = E.rank.context(p, c, 1, 12);
  assert.ok(Math.abs(E.rank.score(ctx, b).total - before) < 1e-6); // hiding a creator leaves topics alone
  assert.strictEqual(E.rank.score(ctx, a).total, -Infinity);
});
test('cold start keeps X order and set; never returns shown or hidden', () => {
  const { c, mk } = setup();
  const page = [0, 1, 2, 3].map((i) => mk(`p${i}`, 'guitar riff solo', `c${i}`, i));
  const p = E.profile.create();
  const o = E.compose.compose({ candidates: page, profile: p, corpus: c, now: 0, pageSize: 4, slots: 4, shown: new Set(['p1']) });
  assert.deepStrictEqual(o.order.map((r) => r.id), ['p0', 'p2', 'p3']);
  assert.strictEqual(o.cold, true);
});
test('profile JSON: round trip, and bad input gives an empty profile', () => {
  const { c, mk } = setup();
  const p = E.profile.create();
  E.profile.feedback(p, mk('a', 'dunk court hoop', 'x'), 'more', c, 5);
  const j = E.profile.toJSON(p);
  assert.deepStrictEqual(E.profile.toJSON(E.profile.fromJSON(JSON.parse(JSON.stringify(j)))), j);
  assert.strictEqual(E.profile.fromJSON({ v: 2, posts: [['a', 'x', [999999], [1], {}, null, 1, []]] }).posts.size, 0);
  assert.strictEqual(E.profile.fromJSON({ v: 1, liked: [5, 3] }).posts.size, 0); // 1.0.37 lasting profile is not loaded
  assert.strictEqual(E.profile.fromJSON('junk').feedbacks, 0);
});
test('unknown feedback kind throws', () => {
  const { c, mk } = setup();
  assert.throws(() => E.profile.feedback(E.profile.create(), mk('a', 'x y z', 'q'), 'love', c, 0));
});

test('bio and mentions: a caption-less clip matches by its creator bio, lighter than a caption', () => {
  const F = require('../reco/features.js');
  const c = F.corpus();
  const liked = F.extract({ id: 'a', creator: 'x', text: 'volcano lava eruption footage' });
  const bare = F.extract({ id: 'b', creator: 'y', text: '🔥', bio: 'volcano chaser, lava and eruption footage' });
  const none = F.extract({ id: 'c', creator: 'z', text: '🔥', bio: 'pasta and bread recipes' });
  const tagged = F.extract({ id: 'd', creator: 'w', text: 'great save', mentions: ['ChelseaFC'] });
  const tagged2 = F.extract({ id: 'e', creator: 'v', text: 'what a goal', mentions: ['chelseafc'] });
  for (const r of [liked, bare, none, tagged, tagged2]) F.addToCorpus(c, r);
  assert.ok(F.similarity(liked, bare, c) > 0.3);
  assert.equal(F.similarity(liked, none, c), 0);
  assert.ok(F.similarity(tagged, tagged2, c) > 0.2);
  const captioned = F.extract({ id: 'f', creator: 'u', text: 'cooking pasta tonight', bio: 'volcano chaser' });
  F.addToCorpus(c, captioned);
  assert.ok(F.similarity(liked, captioned, c) < F.similarity(liked, bare, c));
});

test('form: same length/shape/quality is a little closer; sharper video ranks a little higher', () => {
  const F = require('../reco/features.js');
  const R = require('../reco/rank.js');
  const P = require('../reco/profile.js');
  const c = F.corpus();
  const tall = { dur: 20e3, w: 1080, h: 1920 };
  const wide = { dur: 400e3, w: 640, h: 360 };
  const liked = F.extract({ id: 'a', creator: 'x', text: 'volcano lava eruption', form: tall });
  const same = F.extract({ id: 'b', creator: 'y', text: 'volcano lava flow', form: tall });
  const other = F.extract({ id: 'c', creator: 'z', text: 'volcano lava flow', form: wide });
  for (const r of [liked, same, other]) F.addToCorpus(c, r);
  assert.ok(F.similarity(liked, same, c) > F.similarity(liked, other, c));
  assert.ok(F.similarity(liked, same, c) - F.similarity(liked, other, c) < 0.1); // form only nudges, topic dominates
  assert.equal(same.quality, 1);
  assert.equal(other.quality, 0.2);
  const p = P.create();
  P.feedback(p, liked, 'more', c, 1);
  const ctx = R.context(p, c, 2, 12);
  assert.ok(R.score(ctx, same).total > R.score(ctx, other).total);
});


// ----- 1.0.38 stabilization: watch evidence, session layers, discovery -----
const W = E.watch;
// Play a clip through the sampler: segments of { secs (wall), rate, ...flags, jumpTo }
function play(dur, segs, tick = 250) {
  const s = W.start('v');
  let now = 0;
  let ct = 0;
  W.step(s, { now, ct, dur, rate: 1, ready: true, visible: true });
  for (const g of segs) {
    if (g.jumpTo != null) { ct = g.jumpTo; W.step(s, { now: now += tick, ct, dur, rate: 1, ready: true, visible: true, seeking: g.seeking }); continue; }
    if (g.userSeek != null) { W.userSeek(s, ct, g.userSeek); ct = g.userSeek; W.step(s, { now: now += tick, ct, dur, rate: 1, ready: true, visible: true, seeking: true }); continue; }
    const rate = g.rate ?? 1;
    for (let t = 0; t < g.secs * 1000; t += tick) {
      const advances = !g.paused && !g.stalled;
      if (advances) { ct += (tick / 1000) * rate; if (ct >= dur) { ct -= dur; } }
      W.step(s, { now: now += tick, ct, dur, rate, paused: !!g.paused, ready: g.ready ?? true, hidden: !!g.hidden, visible: g.visible ?? true });
    }
  }
  return s;
}
test('watch: seeking near the end without watching is not "watched"', () => {
  const s = play(30, [{ secs: 0.5 }, { jumpTo: 29, seeking: true }, { secs: 0.5 }]);
  assert.ok(s.q < 2);
  assert.strictEqual(W.judge(s, 'swipe'), null); // played under 1 s: unknown
  const t = play(30, [{ secs: 1.2 }, { jumpTo: 28, seeking: true }, { secs: 0.5 }]);
  assert.ok(t.q >= 1 && t.q < 2);
  assert.strictEqual(W.judge(t, 'swipe'), null); // sought around then left: not a quick skip either
});
test('watch: a jump forward without a seeking flag is still dropped', () => {
  const s = play(30, [{ secs: 2 }, { jumpTo: 28 }, { secs: 1 }]);
  assert.ok(s.q < 3.5, `q ${s.q}`);
  assert.strictEqual(W.judge(s, 'swipe'), null);
});
test('watch: paused, hidden tab and buffering time count nothing', () => {
  assert.ok(play(30, [{ secs: 20, paused: true }]).q === 0);
  assert.ok(play(30, [{ secs: 20, hidden: true }]).q === 0);
  assert.ok(play(30, [{ secs: 20, ready: false }]).q === 0);
  assert.ok(play(30, [{ secs: 20, visible: false }]).q === 0);
  assert.ok(play(30, [{ secs: 20, stalled: true }]).q === 0);
  const mixed = play(30, [{ secs: 10 }, { secs: 30, paused: true }, { secs: 10, hidden: true }, { secs: 5 }]);
  assert.ok(Math.abs(mixed.q - 15) < 0.6, `q ${mixed.q}`);
  assert.strictEqual(W.judge(mixed), null); // half watched: neutral
});
test('watch: playback speed counts media time; 2x covers a clip in half the wall time', () => {
  const s = play(20, [{ secs: 9.6, rate: 2 }]);
  assert.ok(s.q >= 18.5 && s.q <= 19.5, `q ${s.q}`);
  assert.strictEqual(W.judge(s).kind, 'watched');
});
test('watch: automatic loops add no replay; deliberate replay counts', () => {
  const looped = play(10, [{ secs: 35 }]); // 3.5 passes, X loops by itself
  assert.ok(looped.loops >= 3);
  const j = W.judge(looped);
  assert.strictEqual(j.kind, 'watched');
  assert.strictEqual(looped.replayAt, null);
  const partial = play(30, [{ secs: 20 }, { userSeek: 0 }, { secs: 5 }]); // 2/3, then back to the start with our controls
  assert.strictEqual(W.judge(partial).kind, 'watched');
  const noIntent = play(30, [{ secs: 20 }, { jumpTo: 0, seeking: true }, { secs: 5 }]); // unknown origin
  assert.strictEqual(W.judge(noIntent), null);
});
test('watch: short versus long clips', () => {
  const short = W.judge(play(5, [{ secs: 5 }]));
  const mid = W.judge(play(40, [{ secs: 40 }]));
  assert.strictEqual(short.kind, 'watched');
  assert.ok(short.scale <= 0.3 && mid.scale === 1);
  assert.strictEqual(W.judge(play(300, [{ secs: 160 }])).kind, 'watched'); // half of a long clip
  assert.strictEqual(W.judge(play(300, [{ secs: 90 }])), null);
});
test('watch: leaving before playback is unknown; a quick swipe after playing is a small minus; exit is never a minus', () => {
  assert.strictEqual(W.judge(play(30, [{ secs: 0.5 }]), 'swipe'), null);
  assert.strictEqual(W.judge(play(30, [{ secs: 10, ready: false }]), 'swipe'), null); // never buffered
  assert.strictEqual(W.judge(play(30, [{ secs: 1.5 }]), 'swipe').kind, 'skip');
  assert.strictEqual(W.judge(play(30, [{ secs: 1.5 }]), 'exit'), null);
  assert.strictEqual(W.judge(play(5, [{ secs: 1.5 }]), 'swipe'), null); // short clip
});

function world() {
  const c = F.corpus();
  const recs = {};
  const mk = (id, text, creator) => { const r = F.extract({ id, creator, text, createdAt: 0 }); F.addToCorpus(c, r); recs[id] = r; return r; };
  for (let i = 0; i < 8; i++) {
    mk(`a${i}`, `volcano lava eruption crater magma ${['ash', 'flow', 'plume', 'vent'][i % 4]}`, `va${i}`);
    mk(`b${i}`, `guitar riff solo chords amp ${['pedal', 'strings', 'blues', 'metal'][i % 4]}`, `gb${i}`);
    mk(`c${i}`, `pasta garlic sauce oven dinner ${['bake', 'chef', 'curry', 'dough'][i % 4]}`, `cc${i}`);
  }
  return { c, recs, mk };
}
const P = E.profile;
const R = E.rank;
const match = (p, c, rec) => R.score(R.context(p, c, 0, 12), rec);
test('stacked actions on one post are one bounded piece of evidence; Super Like outweighs them', () => {
  const { c, recs } = world();
  const p = P.create();
  for (const k of ['like', 'bookmark', 'repost', 'comments', 'profile', 'watched', 'like']) P.feedback(p, recs.a0, k, c);
  assert.strictEqual(p.posts.size, 1);
  assert.ok(P.value(p.posts.get('a0')).topic <= P.PASSIVE_CAP + 1e-9);
  const q = P.create();
  P.feedback(q, recs.a0, 'more', c);
  assert.ok(match(q, c, recs.a1).liked > match(p, c, recs.a1).liked);
  assert.ok(P.value(p.posts.get('a0')).creator <= 0.15 + 1e-9);
});
test('secondary actions add only part of their earlier same-clip weight', () => {
  const p = P.create();
  const { c, recs } = world();
  const rec = recs.a0;
  P.feedback(p, rec, 'like', c);
  assert.equal(P.value(p.posts.get(rec.id)).topic, 0.35);
  P.feedback(p, rec, 'watched', c);
  const stacked = P.value(p.posts.get(rec.id));
  assert.ok(Math.abs(stacked.topic - (0.35 + (0.65 * 0.1 * 0.35))) < 1e-8);
  assert.ok(Math.abs(stacked.creator - (0.1 + 0.03 * 0.35)) < 1e-8);
  P.feedback(p, rec, 'like-plus', c);
  assert.ok(Math.abs(P.value(p.posts.get(rec.id)).topic - stacked.topic - 0.05) < 1e-8);
});
test('duplicate observations count once', () => {
  const { c, recs } = world();
  const one = P.create();
  P.feedback(one, recs.a0, 'watched', c, { scale: 1 });
  const two = P.create();
  P.feedback(two, recs.a0, 'watched', c, { scale: 1 });
  P.feedback(two, recs.a0, 'watched', c, { scale: 1 });
  assert.deepStrictEqual(P.view(one).liked, P.view(two).liked);
});
test('weak evidence stays weak: one "watched" is far below one Super Like (no full-strength cosine)', () => {
  const { c, recs } = world();
  const weak = P.create();
  P.feedback(weak, recs.a0, 'watched', c, { scale: 1 });
  const strong = P.create();
  P.feedback(strong, recs.a0, 'more', c);
  const w = match(weak, c, recs.a0);
  const s = match(strong, c, recs.a0);
  assert.ok(w.sim > 0.99 && s.sim > 0.99); // same direction...
  assert.ok(w.liked < 0.1 && s.liked >= 0.49, `${w.liked} ${s.liked}`); // ...very different confidence
  const curious = P.create();
  P.feedback(curious, recs.a0, 'comments', c);
  P.feedback(curious, recs.a0, 'profile', c);
  assert.ok(match(curious, c, recs.a0).liked < 0.1); // curiosity is tightly bounded (1.0.47: cap 0.1)
});
test('undo after other evidence removes the remaining contribution exactly, with no opposite preference', () => {
  const { c, recs } = world();
  const ref = P.create();
  const p = P.create();
  P.feedback(p, recs.a0, 'more', c);
  for (let i = 0; i < 8; i++) for (const q of [p, ref]) { P.feedback(q, recs[`b${i}`], 'like', c); P.feedback(q, recs[`c${i}`], 'watched', c, { scale: 0.5 }); }
  P.feedback(p, recs.a0, 'more-undo', c);
  assert.deepStrictEqual([...P.view(p).liked], [...P.view(ref).liked]);
  assert.deepStrictEqual([...P.view(p).recent], [...P.view(ref).recent]);
  assert.ok(P.view(p).disliked.every((x) => x === 0));
  assert.ok(match(p, c, recs.a1).total >= match(ref, c, recs.a1).total - 1e-9);
  assert.ok(!p.posts.has('a0'));
  const kept = P.create(); // a like on the same post survives taking the Super Like back
  P.feedback(kept, recs.a0, 'like', c);
  P.feedback(kept, recs.a0, 'more', c);
  P.feedback(kept, recs.a0, 'more-undo', c);
  assert.strictEqual(P.value(kept.posts.get('a0')).topic, 0.35);
});
test('many actions on one post do not erase unrelated interests', () => {
  const { c, recs } = world();
  const p = P.create();
  P.feedback(p, recs.a0, 'more', c);
  const before = match(p, c, recs.a1).liked;
  for (const k of ['like', 'bookmark', 'repost', 'comments', 'profile']) P.feedback(p, recs.b0, k, c);
  const after = match(p, c, recs.a1).liked;
  assert.ok(after > before * 0.85, `${before} -> ${after}`); // only the norm grows by the bounded B evidence
});
test('changing interests: recent intent leads, earlier interests stay in the session layer and keep slots', () => {
  const { c, recs } = world();
  const p = P.create();
  for (let i = 0; i < 4; i++) P.feedback(p, recs[`a${i}`], 'more', c);
  for (let i = 0; i < 4; i++) P.feedback(p, recs[`b${i}`], 'more', c);
  const a = match(p, c, recs.a5);
  const b = match(p, c, recs.b5);
  assert.ok(b.recent > a.recent * 1.5, `recent a ${a.recent} b ${b.recent}`);
  assert.ok(Math.abs(a.liked - b.liked) < 0.05); // the session holds both
  const cands = [4, 5, 6, 7].flatMap((i) => [recs[`a${i}`], recs[`b${i}`], recs[`c${i}`]]);
  const { order } = E.compose.compose({ candidates: cands, profile: p, corpus: c, now: 0, pageSize: 12, slots: 6 });
  const ids = order.map((r) => r.id[0]);
  assert.ok(ids.includes('a') && ids.includes('b'), ids.join(''));
});
test('session JSON keeps the ledger; typed tags are not in it (saved by the app)', () => {
  const { c, recs } = world();
  const p = P.create();
  P.feedback(p, recs.a0, 'like', c, { words: ['volcano'] });
  P.feedback(p, F.extract({ id: 'tag:guitar', creator: '', text: 'guitar', hashtags: ['guitar'] }), 'more', c, { saved: true, seed: true, words: ['guitar'] });
  const j = JSON.parse(JSON.stringify(P.toJSON(p)));
  const back = P.fromJSON(j);
  assert.deepStrictEqual([...back.posts.keys()], ['a0']);
  const ref = P.view((() => { const q = P.create(); P.feedback(q, recs.a0, 'like', c); return q; })()).liked;
  assert.ok(P.view(back).liked.every((x, i) => Math.abs(x - ref[i]) < 1e-4)); // stored to 4 decimals
  assert.strictEqual(P.tags(p).get('guitar')[1], 99);
});

const D = E.discover;
test('discover: rate limiting blocks further searches until the reset time', () => {
  const d = D.create();
  const job = D.add(d, { query: 'q1', owner: 'p1' }, 0);
  assert.ok(job);
  D.done(d, job, { ok: false, status: 429, retryAfter: 0 }, 1000);
  assert.ok(d.blockedUntil >= 1000 + 9e5);
  assert.strictEqual(D.add(d, { query: 'q2', owner: 'p2' }, 60e3), null); // queued, not sent
  assert.strictEqual(D.next(d, 5e5), null);
  const later = D.next(d, d.blockedUntil + 1);
  assert.strictEqual(later.query, 'q2');
});
test('discover: errors back off 1, 2, 4 min; success resets; refused query is retired', () => {
  const d = D.create();
  let job = D.add(d, { query: 'q', owner: 'p' }, 0);
  D.done(d, job, { ok: false, status: 503 }, 0);
  assert.strictEqual(d.blockedUntil, 6e4);
  job = D.next(d, 6e4);
  D.done(d, job, { ok: false, status: 0 }, 6e4);
  assert.strictEqual(d.blockedUntil, 6e4 + 12e4);
  job = D.next(d, 18e4);
  D.done(d, job, { ok: true, cursor: 'c1', found: 3 }, 18e4);
  assert.strictEqual(d.errors, 0);
  const j2 = D.add(d, { query: 'bad', owner: 'x' }, 3e5);
  D.done(d, j2, { ok: false, status: 400 }, 3e5);
  assert.ok(j2.entry.retired);
});
test('discover: stale results are discarded and the running request cancelled when support is taken back', () => {
  const d = D.create();
  const job = D.add(d, { query: 'q', owner: 'p' }, 0);
  const cancel = D.remove(d, 'p');
  assert.strictEqual(cancel, job);
  D.done(d, job, { ok: true, cursor: 'c', found: 5 }, 10);
  assert.strictEqual(d.stats.stale, 1);
  assert.strictEqual(d.queue.length, 0);
});
test('discover: refills rotate across supported queries, not only the latest; limits hold', () => {
  const d = D.create();
  let t = 0;
  for (const q of ['old', 'mid', 'new']) {
    const j = D.add(d, { query: q, owner: q }, t);
    D.done(d, j, { ok: true, cursor: `${q}-1`, found: 4 }, t);
    t += 20e3;
  }
  assert.strictEqual(D.add(d, { query: 'new', owner: 'again' }, t), null); // same words: no new request
  const ran = [];
  for (let k = 0; k < 6; k++) {
    t += 61e3;
    const j = D.next(d, t);
    ran.push(j.query);
    D.done(d, j, { ok: true, cursor: `${j.query}-${k + 2}`, found: 2 }, t);
  }
  assert.deepStrictEqual(new Set(ran), new Set(['old', 'mid', 'new']));
  assert.strictEqual(D.next(d, t + 30e3), null); // once a minute
  assert.strictEqual(d.stats.sent, 9);
  for (let i = 0; i < 6; i++) D.add(d, { query: `x${i}`, owner: `o${i}` }, t + 1e6 + i);
  assert.ok(d.queue.length <= D.OPTS.size);
});
test('discover: a query whose pages bring nothing new is retired (scarcity, not more requests)', () => {
  const d = D.create();
  let j = D.add(d, { query: 'rare', owner: 'p' }, 0);
  D.done(d, j, { ok: true, cursor: 'c1', found: 0 }, 0);
  j = D.next(d, 61e3);
  D.done(d, j, { ok: true, cursor: 'c2', found: 0 }, 61e3);
  assert.strictEqual(D.next(d, 200e3), null);
});


test('discover: server waits longer than two hours are never shortened', () => {
  const d = D.create();
  const job = D.add(d, { query: 'wait', owner: 'p' }, 0);
  D.done(d, job, { ok: false, status: 429, retryAfter: 3 * 36e5 }, 0);
  assert.strictEqual(d.blockedUntil, 3 * 36e5);
  assert.strictEqual(D.next(d, 2 * 36e5 + 1), null);
});

test('Like + adds 0.05 once and stays distinct from Super Like', () => {
  const p = P.create();
  const { c, recs } = world();
  const rec = recs.a0;
  P.feedback(p, rec, 'like', c);
  const base = P.value(p.posts.get(rec.id)).topic;
  P.feedback(p, rec, 'like-plus', c);
  P.feedback(p, rec, 'like-plus', c);
  const entry = p.posts.get(rec.id);
  assert.ok(Math.abs(P.value(entry).topic - base - 0.05) < 1e-8);
  assert.strictEqual(entry.explicit, null);
});

test('Like + without a like on X counts as a private like and a little more', () => {
  const { c, recs } = world();
  const liked = P.create();
  P.feedback(liked, recs.a0, 'like', c);
  P.feedback(liked, recs.a0, 'like-plus', c);
  const plain = P.create();
  P.feedback(plain, recs.a0, 'like-plus', c);
  assert.deepStrictEqual(P.value(plain.posts.get(recs.a0.id)), P.value(liked.posts.get(recs.a0.id)));
  assert.ok(P.value(plain.posts.get(recs.a0.id)).topic > 0.35);
});

test('removing a search invalidates its running result without removing other queries', () => {
  const d = D.create();
  const job = D.add(d, { query: 'remove', owner: 'a' }, 0);
  D.add(d, { query: 'keep', owner: 'a' }, 1);
  assert.strictEqual(D.removeQuery(d, 'remove'), job);
  assert.strictEqual(D.current(d, job), false);
  assert.deepStrictEqual(d.queue.map(entry => entry.query), ['keep']);
});

// 1.0.47: discovery signals and the Filter preferences
test('a reply you wrote counts like a repost; opening comments stays small', () => {
  const { c, recs } = world();
  const reply = P.create();
  P.feedback(reply, recs.a0, 'reply', c);
  const repost = P.create();
  P.feedback(repost, recs.a0, 'repost', c);
  const opened = P.create();
  P.feedback(opened, recs.a0, 'comments', c);
  const lr = match(reply, c, recs.a0).liked;
  assert.ok(Math.abs(lr - match(repost, c, recs.a0).liked) < 1e-9);
  assert.ok(match(opened, c, recs.a0).liked < lr / 3);
});
test('buzz: engagement per hour, 0..1, fresh and busy beats old and busy', () => {
  const now = Date.parse('2026-12-02T12:00:00Z');
  const fresh = F.buzz({ likes: 500, reposts: 50, replies: 20, createdAt: now - 36e5 }, now);
  const old = F.buzz({ likes: 500, reposts: 50, replies: 20, createdAt: now - 30 * 864e5 }, now);
  assert.ok(fresh > old && fresh <= 1 && old >= 0, `${fresh} ${old}`);
  assert.strictEqual(F.buzz({ createdAt: now }, now), 0);
});
test('social context is scored on its own, never as a term (no double counting)', () => {
  const a = F.terms({ text: 'x', follows: true, community: '123' });
  assert.ok(![...a.keys()].some((t) => t.startsWith('~follows') || t.startsWith('~community')));
  const r = F.extract({ id: 1, text: 'carburetor rebuild', bio: 'vintage bikes', community: '123', follows: true });
  assert.strictEqual(r.community, '123');
  assert.ok(r.follows);
  assert.ok(r.cslots.length < r.slots.length, 'bio stays out of the content vector');
});

// Inferred topic: a liked topic, creators and communities with weak captions.
function inferWorld() {
  const c = F.corpus();
  const recs = [];
  const mk = (id, text, creator, community = '', extra = {}) => {
    const r = F.extract({ id, creator, text, community, createdAt: 0, ...extra });
    F.addToCorpus(c, r);
    recs.push(r);
    return r;
  };
  const liked = mk('l', 'carburetor rebuild vintage tank chrome', 'seed');
  // a restorer: three clips about restoration, one with no caption
  mk('r1', 'carburetor rebuild rust', 'restorer'); mk('r2', 'vintage tank chrome polish', 'restorer'); mk('r3', 'rebuild carburetor frame', 'restorer');
  const quiet = mk('r4', '🔥', 'restorer');
  // a mixed creator: one restoration clip among four about cooking
  mk('m1', 'carburetor rebuild', 'mixed'); mk('m2', 'pasta garlic sauce', 'mixed'); mk('m3', 'onion curry oven', 'mixed'); mk('m4', 'dough bake butter', 'mixed');
  const mixedQuiet = mk('m5', '😂', 'mixed');
  // a bio that says restoration, posts about cats
  mk('b1', 'kitten nap', 'bio', '', { bio: 'carburetor rebuild vintage' }); mk('b2', 'cat purr', 'bio', '', { bio: 'carburetor rebuild vintage' });
  const bioQuiet = mk('b3', '👀', 'bio', '', { bio: 'carburetor rebuild vintage' });
  // a community mostly about restoration, and one about football with one good clip
  ['c1', 'c2', 'c3'].forEach((id, i) => mk(id, ['chrome tank polish', 'rust carburetor', 'vintage frame rebuild'][i], `u${id}`, 'garage'));
  const commQuiet = mk('c4', '💯', 'uc4', 'garage');
  mk('f0', 'carburetor rebuild vintage', 'uf0', 'football');
  ['f1', 'f2', 'f3', 'f4'].forEach((id, i) => mk(id, ['goal striker penalty', 'league match keeper', 'derby assist pitch', 'stadium tackle team'][i], `u${id}`, 'football'));
  const footQuiet = mk('f5', '🔥🔥', 'uf5', 'football');
  const p = P.create();
  P.feedback(p, liked, 'more', c);
  return { c, recs, p, quiet, mixedQuiet, bioQuiet, commQuiet, footQuiet };
}
test('inferred topic: several on-topic clips by a creator lift their captionless clip; a bio or one post does not', () => {
  const R = E.rank;
  const w = inferWorld();
  const ctx = R.context(w.p, w.c, 0, 12, undefined, undefined, E.infer.build(w.recs, w.c));
  const s = (r) => R.score(ctx, r);
  assert.ok(s(w.quiet).creatorTopic > 0.1, `focused ${s(w.quiet).creatorTopic}`);
  assert.ok(s(w.mixedQuiet).creatorTopic < s(w.quiet).creatorTopic / 3, `mixed ${s(w.mixedQuiet).creatorTopic}`);
  assert.strictEqual(s(w.bioQuiet).creatorTopic, 0, 'a matching bio alone infers nothing');
  assert.ok(s(w.quiet).creatorTopic <= R.WEIGHTS.creatorCap);
});
test('inferred topic: a community counts only when many of its clips match, never one good clip', () => {
  const R = E.rank;
  const w = inferWorld();
  const groups = E.infer.build(w.recs, w.c);
  const ctx = R.context(w.p, w.c, 0, 12, undefined, undefined, groups);
  assert.ok(R.score(ctx, w.commQuiet).communityTopic > 0.02);
  assert.ok(R.score(ctx, w.footQuiet).communityTopic < R.score(ctx, w.commQuiet).communityTopic / 3);
  assert.ok(R.score(ctx, w.commQuiet).communityTopic <= R.WEIGHTS.communityCap);
  const rel = E.infer.related(groups, ctx.dots).map(([id]) => id);
  assert.strictEqual(rel[0], 'garage');
});
test('inferred topic: adds only what the caption lacks (no double counting)', () => {
  const R = E.rank;
  const w = inferWorld();
  const ctx = R.context(w.p, w.c, 0, 12, undefined, undefined, E.infer.build(w.recs, w.c));
  const good = w.recs.find((r) => r.id === 'r2'); // its caption already matches
  const g = R.score(ctx, good);
  assert.ok(g.direct > 0.3 && g.creatorTopic < 0.05, `${g.direct} ${g.creatorTopic}`);
});
test('inferred topic: Less topics, hidden creators and no groups stay authoritative', () => {
  const R = E.rank;
  const w = inferWorld();
  const groups = E.infer.build(w.recs, w.c);
  // a Less on the same topic: nothing is inferred
  const q = P.create();
  P.feedback(q, w.recs[0], 'more', w.c);
  P.feedback(q, w.recs.find((r) => r.id === 'r1'), 'less-topic', w.c);
  const sq = R.score(R.context(q, w.c, 0, 12, undefined, undefined, groups), w.quiet);
  assert.strictEqual(sq.creatorTopic, 0);
  // hidden: still never shown
  P.feedback(w.p, w.quiet, 'less-creator', w.c);
  assert.strictEqual(R.score(R.context(w.p, w.c, 0, 12, undefined, undefined, groups), w.quiet).total, -Infinity);
  // without groups the score is as before
  const p2 = P.create();
  P.feedback(p2, w.recs[0], 'more', w.c);
  assert.strictEqual(R.score(R.context(p2, w.c, 0, 12), w.quiet).creatorTopic, 0);
});
test('visual tags: suggestions in the content vector, lighter than a written word, never Taste words', () => {
  const t = F.content({ text: '', visual: [['motorcycle', 0.9]] });
  assert.ok(t.get('motorcycle') > 0 && t.get('motorcycle') < 1);
  assert.ok(!F.content({ text: '', visual: [['motorcycle', 0]] }).size);
});
test('related community search words: shared by several clips and led by words you like', () => {
  const c = F.corpus();
  const liked = new Float32Array(F.DIM);
  liked[F.hash('carburetor') & (F.DIM - 1)] = 0.5;
  const words = E.infer.queryWords(['carburetor rebuild', 'old carburetor', 'pasta night', 'pasta garlic'], liked);
  assert.deepStrictEqual(words, ['carburetor']);
  assert.deepStrictEqual(E.infer.queryWords(['pasta night', 'pasta garlic'], liked), []);
  void c;
});
test('Filter preferences: Age moves freshness, Length bands order clips outside them', () => {
  const R = E.rank;
  const { c, recs } = world();
  const p = P.create();
  P.feedback(p, recs.a0, 'more', c);
  const now = Date.now();
  const base = { ...recs.b0, createdAt: now - 3600e3, xRank: Infinity };
  const s = (prefs, rec) => R.score(R.context(p, c, now, 12, undefined, prefs), rec).total;
  const old = { ...base, createdAt: now - 20 * 864e5 };
  assert.ok(s({ age: 0 }, base) - s({ age: 0 }, old) > s({ age: 1 }, base) - s({ age: 1 }, old));
  assert.ok(Math.abs(s({ age: 1 }, base) - s({ age: 1 }, old)) < 1e-9);
  const short = { ...base, dur: 8e3 };
  const long = { ...base, dur: 240e3 };
  assert.ok(s({ bands: 0b1 }, short) > s({ bands: 0b1 }, long)); // under 30 s
  assert.ok(s({ bands: 0b1000 }, long) > s({ bands: 0b1000 }, short)); // 3-10 min
  assert.ok(Math.abs(s({ bands: 0 }, short) - s({ bands: 0 }, long)) < 1e-9);
});
test('Less words take a 1-10 strength like More tags', () => {
  const c = F.corpus();
  const spam = F.extract({ id: 'tag:spam', creator: '', text: 'spam', hashtags: ['spam'] });
  const clip = F.extract({ id: 'x', creator: 'a', text: 'spam giveaway now' });
  F.addToCorpus(c, spam); F.addToCorpus(c, clip);
  const p = P.create();
  P.feedback(p, spam, 'less-topic', c, { saved: true });
  const at = (level) => { p.lessLevels = new Map(level ? [...spam.slots].map((s) => [s, level]) : []); p._view = null; return E.rank.score(E.rank.context(p, c, 0, 12), clip).disliked; };
  assert.ok(at(10) > at(5) && at(5) > at(1) && at(1) > 0, `${at(1)} ${at(5)} ${at(10)}`);
});

test('Clip length bands: chosen lengths only, unknown kept, nearest band first when none fit', () => {
  const { fitsLength, lengthFit, bandOf } = E.rank;
  assert.deepStrictEqual([10e3, 45e3, 120e3, 300e3, 900e3, 3600e3].map(bandOf), [0, 1, 2, 3, 4, 5]);
  const mid = 0b001100; // 1-3 min and 3-10 min
  assert.deepStrictEqual([10e3, 45e3, 120e3, 300e3, 900e3, 3600e3, 0].map((d) => fitsLength(d, mid)), [false, false, true, true, false, false, true]);
  assert.ok([10e3, 3600e3].every((d) => fitsLength(d, 0))); // any
  assert.deepStrictEqual([10e3, 45e3, 120e3, 900e3, 3600e3, 0].map((d) => lengthFit(d, mid)), [-2, -1, 0, -1, -2, 0]);
  const c = E.features.corpus();
  const p = E.profile.create();
  const rec = (id, dur) => E.features.extract({ id, creator: id, text: 'restoring an old motorcycle engine', form: { dur } }, c);
  const ctx = E.rank.context(p, c, 1, 12, undefined, { bands: 0b100000, age: 1 }); // 30 min +
  assert.ok(E.rank.score(ctx, rec('a', 900e3)).total > E.rank.score(ctx, rec('b', 10e3)).total); // nearer first
});

test('Learn from comments: your reply always counts; others only for weak captions, shared words, capped', () => {
  const F = E.features;
  const slot = (w) => F.hash(w) & (F.DIM - 1);
  const tfOf = (rec, w) => { const i = rec.slots.indexOf(slot(w)); return i < 0 ? 0 : rec.tf[i]; };
  const weak = { id: '1', creator: 'a', text: 'wow 🔥' };
  const bare = { ...weak, text: '🔥' };
  const comments = ['that carburetor though', 'clean carburetor job', 'carburetor rebuild goals', 'first', 'rebuild it again'];
  const r = F.extract({ ...weak, comments, reply: 'love this chrome tank' });
  assert.ok(tfOf(r, 'carburetor') > 0 && tfOf(r, 'carburetor') <= 0.3 + 1e-6); // three comments share it
  assert.ok(tfOf(r, 'rebuild') > 0 && tfOf(r, 'rebuild') < tfOf(r, 'carburetor')); // two share it: lighter
  assert.strictEqual(tfOf(r, 'first'), 0); // one comment: ignored
  assert.ok(Math.abs(tfOf(r, 'chrome') - 0.6) < 1e-6 && Math.abs(tfOf(r, 'tank') - 0.6) < 1e-6); // your reply
  assert.strictEqual(F.extract({ ...bare, comments, reply: 'chrome tank' }).said, false); // comments never make a clip "said"
  assert.deepStrictEqual([...r.cslots], [...F.extract(weak).cslots]); // nor its content (no inference from comments)
  const good = F.extract({ ...weak, text: 'carburetor rebuild on a vintage honda', comments: ['cats are great', 'cats cats', 'my cats'] });
  assert.strictEqual(tfOf(good, 'cat'), 0); // a clear caption: other people's comments are left out
  // evidence already recorded moves to the new terms, keeping its strength
  const c = F.corpus();
  const p = E.profile.create();
  const rec = F.extract(weak);
  F.addToCorpus(c, rec);
  E.profile.feedback(p, rec, 'like', c);
  const before = E.profile.value(p.posts.get('1'));
  Object.assign(rec, { slots: r.slots, tf: r.tf, _vecN: -1 });
  E.profile.refresh(p, rec, c);
  assert.ok(E.profile.view(p).liked[slot('carburetor')] > 0);
  assert.deepStrictEqual(E.profile.value(p.posts.get('1')), before);
});

test('Clip length runs out: the nearest length that has clips, never any length', () => {
  const { byLength } = E.rank;
  const r = (id, dur) => ({ id, dur });
  const pool = [r('a', 10e3), r('b', 45e3), r('c', 400e3), r('d', 1200e3), r('e', 0)];
  assert.deepStrictEqual(byLength(pool, 0).recs, pool); // any
  const long = byLength(pool, 0b100000); // 30+ min: none left -> 10-30 min only
  assert.deepStrictEqual([long.recs.map((x) => x.id), long.nearest], [['d'], true]);
  const after = byLength(pool.filter((x) => x.id !== 'd'), 0b100000); // then 3-10 min only
  assert.deepStrictEqual(after.recs.map((x) => x.id), ['c']);
  const ok = byLength([...pool, r('f', 4000e3)], 0b100000);
  assert.deepStrictEqual([ok.recs.map((x) => x.id), ok.nearest], [['f'], false]);
  assert.deepStrictEqual(byLength([r('e', 0)], 0b1).recs.map((x) => x.id), ['e']); // no lengths known at all: kept
});

// 1.0.90: auto search tags follow the taste meter; strong tags hold longer
test('discover: auto search tags fill from the strongest, hold by strength, swap only for a clearly stronger tag', () => {
  const R = D.ROTATE;
  let r = D.rotate([], [['a', 1], ['b', 0.5], ['c', 0.2], ['d', 0.1]], 0);
  assert.deepStrictEqual(r.set.map((t) => t.w), ['a', 'b', 'c']);
  assert.ok(r.changed);
  // a close rival never swaps in; a clearly stronger one waits for the hold
  r = D.rotate(r.set, [['a', 1], ['b', 0.5], ['d', 0.22], ['c', 0.2]], R.holdMax + 1);
  assert.deepStrictEqual(r.set.map((t) => t.w), ['a', 'b', 'c']);
  assert.ok(!r.changed, 'a rival less than 1.25x stronger never swaps in');
  r = D.rotate(r.set, [['a', 1], ['d', 0.6], ['b', 0.5], ['c', 0.2]], 1000);
  assert.ok(!r.changed, 'within its hold the weakest tag stays');
  const weakHold = R.holdMin + (R.holdMax - R.holdMin) * 0.2; // c at 0.2 of the top
  r = D.rotate(r.set, [['a', 1], ['d', 0.6], ['b', 0.5], ['c', 0.2]], weakHold - 1);
  assert.ok(!r.changed);
  r = D.rotate(r.set, [['a', 1], ['d', 0.6], ['b', 0.5], ['c', 0.2]], weakHold + 1);
  assert.deepStrictEqual(r.set.map((t) => t.w), ['a', 'd', 'b']);
  // the strong tag holds longer than a weak one under the same challenger
  const strong = [{ w: 'a', weight: 1, since: 0 }, { w: 'b', weight: 0.9, since: 0 }, { w: 'c', weight: 0.95, since: 0 }];
  r = D.rotate(strong, [['x', 3], ['a', 1], ['c', 0.95], ['b', 0.9]], R.holdMin + 1);
  assert.ok(!r.changed, 'strong tags (relative to the top) are still within their hold');
  r = D.rotate(strong, [['x', 3], ['a', 1], ['c', 0.95], ['b', 0.9]], R.holdMax + 1);
  assert.deepStrictEqual(r.set.map((t) => t.w), ['x', 'a', 'c']);
  // a tag that leaves the candidates (removed, Less of) goes at once
  r = D.rotate(r.set, [['x', 3], ['c', 0.95], ['b', 0.9]], R.holdMax + 2);
  assert.deepStrictEqual(r.set.map((t) => t.w), ['x', 'c', 'b']);
  assert.deepStrictEqual(D.rotate([], [], 0), { set: [], changed: false });
});
