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
  assert.strictEqual(E.rank.score(ctx, b).total, before);
  assert.strictEqual(E.rank.score(ctx, a).total, -Infinity);
});
test('decay halves feedback after 30 days', () => {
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
