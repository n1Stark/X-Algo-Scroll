// Saved choices shared by several x.com tabs (three-way merge):
//   node --test eval/tabs.test.js
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, '..', 'x-vibe-scroll.user.js'), 'utf8');
const a = src.indexOf('  const exploreOpts = ');
const b = src.indexOf('\n  }\n', src.indexOf('  function mergeSaved(')) + 4;
const clean = src.match(/^ {2}const cleanList = .*$/m)[0];
const { savedShape, mergeSaved } = new Function(`${clean}\n${src.slice(a, b)}\nreturn { savedShape, mergeSaved };`)();
const S = (o) => savedShape({ typed: [], lessWords: [], hidden: [], ...o });

test('an older tab saving keeps a tag another tab added', () => {
  const base = S({ typed: ['cats'] });
  const mine = S({ typed: ['cats'], lessWords: ['spam'] }); // this tab added a Less word
  const theirs = S({ typed: ['cats', 'dogs'] }); // another tab added dogs
  const m = mergeSaved(base, mine, theirs);
  assert.deepStrictEqual(m.typed, ['cats', 'dogs']);
  assert.deepStrictEqual(m.lessWords, ['spam']);
});

test('removals in either tab win over stale copies', () => {
  const base = S({ typed: ['cats', 'dogs'], hidden: ['1', '2'] });
  const mine = S({ typed: ['cats', 'dogs'], hidden: ['1'] }); // I unhid 2
  const theirs = S({ typed: ['dogs'], hidden: ['1', '2'] }); // they removed cats
  const m = mergeSaved(base, mine, theirs);
  assert.deepStrictEqual(m.typed, ['dogs']);
  assert.deepStrictEqual(m.hidden, ['1']);
});

test('strengths and preferences: the tab that changed it wins; others untouched', () => {
  const base = S({ typed: ['cats', 'dogs'], levels: { cats: 5 }, explore: 0.5, bands: 0 });
  const mine = S({ typed: ['cats', 'dogs'], levels: { cats: 9 }, explore: 0.5, bands: 12 });
  const theirs = S({ typed: ['cats', 'dogs'], levels: { cats: 5, dogs: 2 }, explore: 1, bands: 0 });
  const m = mergeSaved(base, mine, theirs);
  assert.deepStrictEqual(m.levels, { cats: 9, dogs: 2 });
  assert.strictEqual(m.explore, 1);
  assert.strictEqual(m.bands, 12);
});

test('the 1.0.44-1.0.46 Mix word carries over as Familiar <-> New', () => {
  assert.deepStrictEqual(['focus', 'balanced', 'explore'].map((mix) => savedShape({ mix }).explore), [0, 0.5, 1]);
});

test('a clear in another tab empties this one too', () => {
  const base = S({ typed: ['cats'], lessWords: ['spam'] });
  assert.deepStrictEqual(mergeSaved(base, base, S({})).typed, []);
});

test('junk in storage is cleaned', () => {
  const s = savedShape({ typed: ['ok', 7, ''], levels: { ok: 99 }, mix: 'wild', explore: 'x', bands: 99, age: null, hiddenNames: { x: 'bad name!' }, hidden: ['x'] });
  assert.deepStrictEqual([s.typed, s.levels, s.explore, s.bands, s.age, s.hiddenNames], [['ok'], {}, 0.5, 0, 0.75, {}]);
  assert.equal(S({ age: 0.5 }).age, 0.5);
});

test('Less strengths and locks are saved and merged like More strengths', () => {
  const base = S({ typed: ['cats'], lessWords: ['spam'] });
  const mine = S({ typed: ['cats'], lessWords: ['spam'], lessLevels: { spam: 9 }, locked: ['cats'] });
  const theirs = S({ typed: ['cats'], lessWords: ['spam', 'ads'], lessLevels: { ads: 3 } });
  const m = mergeSaved(base, mine, theirs);
  assert.deepStrictEqual(m.lessLevels, { ads: 3, spam: 9 });
  assert.deepStrictEqual(m.locked, ['cats']);
  assert.deepStrictEqual(S({ lessWords: ['x'], lessLevels: { x: 11, y: 4 }, locked: ['zz'] }).lessLevels, {}); // out of range or not a Less word
  assert.deepStrictEqual(S({ lessWords: ['x'], locked: ['zz', 'x'] }).locked, ['x']);
});

test('the 1.0.47-1.0.53 length slider carries over as bands', () => {
  assert.deepStrictEqual([-1, -0.5, 0, 0.5, 1].map((len) => savedShape({ len }).bands), [0b11, 0, 0, 0, 0b111110]);
  assert.strictEqual(savedShape({ len: 1, bands: 4 }).bands, 4); // a saved choice wins
});

test('a stale edit cannot remove, move or reweight a tag locked in another tab', () => {
  const base = S({ typed: ['guitar'], levels: { guitar: 7 } });
  const mine = S({ lessWords: ['guitar'], lessLevels: { guitar: 2 } });
  const theirs = S({ typed: ['guitar'], levels: { guitar: 7 }, locked: ['guitar'] });
  const result = mergeSaved(base, mine, theirs);
  assert.deepStrictEqual(result.typed, ['guitar']);
  assert.deepStrictEqual(result.lessWords, []);
  assert.deepStrictEqual(result.locked, ['guitar']);
  assert.strictEqual(result.levels.guitar, 7);
});
