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
  assert.ok(Math.abs(E.rank.score(ctx, b).total - before) < 1e-6); // the fade scales all topics alike
  assert.strictEqual(E.rank.score(ctx, a).total, -Infinity);
});
test('decay halves feedback after one half-life', () => {
  const { c, mk } = setup();
  const a = mk('a', 'kitten purr whiskers', 'x');
  const p = E.profile.create();
  E.profile.feedback(p, a, 'more', c, 1);
  const w = p.creators.get('x');
  E.profile.decay(p, 1 + E.profile.HALF_LIFE);
  assert.ok(Math.abs(p.creators.get('x') - w / 2) < 1e-9);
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
  assert.strictEqual(E.profile.fromJSON({ v: 1, liked: [999999, 5, -1, 3] }).liked.every((x) => x === 0), true);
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

test('likes, bookmarks, reposts and More stack', () => {
  const F = require('../reco/features.js');
  const P = require('../reco/profile.js');
  const c = F.corpus();
  const r = F.extract({ id: 'a', creator: 'x', text: 'volcano lava eruption' });
  F.addToCorpus(c, r);
  const total = (kinds) => { const p = P.create(); for (const k of kinds) P.feedback(p, r, k, c, 1); return [p.liked.reduce((s, v) => s + v, 0), p.creators.get('x')]; };
  const [t1, c1] = total(['more']);
  const [t4, c4] = total(['more', 'like', 'bookmark', 'repost']);
  const k = P.STEP_FADE; // each new signal fades the older ones a little
  assert.ok(Math.abs(t4 / t1 - (((k + 0.35) * k + 0.5) * k + 0.6)) < 1e-4);
  assert.ok(Math.abs(c4 - (((0.3 * k + 0.1) * k + 0.15) * k + 0.2)) < 1e-6);
});
