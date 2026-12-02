// Skip repeats, page filter (Algorithmic / Creator feeds):
//   node --test eval/repeats.test.js
// Slices the `repeats` object out of the userscript and runs it on synthetic
// ImmersiveMedia pages.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, '..', 'x-vibe-scroll.user.js'), 'utf8');
const a = src.indexOf('  const repeats = {');
const body = src.slice(a, src.indexOf('\n  };\n', a) + 5);
const make = (state = {}, settings = { skipRepeats: true }) => new Function('getState', 'X', 'location', 'statusPath', 'debugLog', 'settings', 'toast', 'step', 'currentTweetId', 'feedEl', 'MAX_SKIPS',
  `${body}; return repeats;`)(
  () => ({ entities: { tweets: { entities: state } } }),
  { mediaOf: (t) => t?.extended_entities?.media ?? t?.legacy?.extended_entities?.media ?? [] },
  { pathname: '/alice/status/1/mediaViewer' }, /^\/(\w+)\/status\/(\d+)(?:\/|$)/, () => {}, settings, () => {}, () => {}, () => '1', () => null, 6);

const tweet = (id, media) => ({ entryId: `tweet-${id}`, sortIndex: String(100 - id), content: { itemContent: { tweet_results: { result: { rest_id: String(id), legacy: { extended_entities: { media: [{ id_str: String(media ?? `m${id}`) }] } } } } } } });
const page = (...entries) => ({ data: { timeline: { instructions: [{ entries: [...entries, { entryId: 'cursor-bottom-1' }] }] } } });
const ids = (p) => p.data.timeline.instructions[0].entries.map((e) => e.entryId);

test('repeats of earlier pages are left out; cursors stay', () => {
  const r = make();
  r.filterPage(page(tweet(2), tweet(3)));
  const p = r.filterPage(page(tweet(3), tweet(4), tweet(5, 'm2')));
  assert.deepStrictEqual(ids(p), ['tweet-4', 'cursor-bottom-1']); // 3 seen, 5 reposts 2's media
});

test('a page of only repeats is kept, so X keeps paging', () => {
  const r = make();
  r.filterPage(page(tweet(2), tweet(3)));
  assert.deepStrictEqual(ids(r.filterPage(page(tweet(2), tweet(3)))), ['tweet-2', 'tweet-3', 'cursor-bottom-1']);
});

test('the post you opened is never removed', () => {
  const r = make({ 1: { id: '1', extended_entities: { media: [{ id_str: 'm1' }] } } });
  assert.deepStrictEqual(ids(r.filterPage(page(tweet(1), tweet(2)))), ['tweet-1', 'tweet-2', 'cursor-bottom-1']);
});

test('a new feed starts clean', () => {
  const r = make();
  r.filterPage(page(tweet(2), tweet(3)));
  r.newFeed();
  assert.deepStrictEqual(ids(r.filterPage(page(tweet(2), tweet(4)))), ['tweet-2', 'tweet-4', 'cursor-bottom-1']);
});

test('More discovery: clips from an earlier feed in this tab move to the end, not out', () => {
  const r = make();
  r.filterPage(page(tweet(2), tweet(3)));
  r.newFeed(); // a new feed in the same tab
  const p = r.filterPage(page(tweet(3), tweet(4), tweet(5)));
  const es = p.data.timeline.instructions[0].entries.filter((e) => e.entryId.startsWith('tweet'));
  const order = [...es].sort((x, y) => (BigInt(y.sortIndex) > BigInt(x.sortIndex) ? 1 : -1)).map((e) => e.entryId);
  assert.deepStrictEqual(order, ['tweet-4', 'tweet-5', 'tweet-3']);
  assert.strictEqual(es.length, 3);
});

test('Fewer repeats (More discovery off): same-feed repeats still left out, earlier feeds keep X order', () => {
  const r = make({}, { skipRepeats: false });
  r.filterPage(page(tweet(2), tweet(3)));
  assert.deepStrictEqual(ids(r.filterPage(page(tweet(3), tweet(4)))), ['tweet-4', 'cursor-bottom-1']);
  r.newFeed();
  const p = r.filterPage(page(tweet(3), tweet(5)));
  const es = p.data.timeline.instructions[0].entries.filter((e) => e.entryId.startsWith('tweet'));
  const order = [...es].sort((x, y) => (BigInt(y.sortIndex) > BigInt(x.sortIndex) ? 1 : -1)).map((e) => e.entryId);
  assert.deepStrictEqual(order, ['tweet-3', 'tweet-5']); // not moved back
});
