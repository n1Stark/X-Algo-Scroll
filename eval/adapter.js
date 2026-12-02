// Integration check of the userscript's Tailored adapter and search code,
// sliced from x-vibe-scroll.user.js and run against stubs (no X, no network):
//   node eval/adapter.js
const fs = require('fs');
const assert = require('assert');
const { webcrypto } = require('node:crypto');
const src = fs.readFileSync(process.argv[2] || require('path').join(__dirname, '..', 'x-vibe-scroll.user.js'), 'utf8').split('\n');
const find = (re) => src.findIndex((l) => re.test(l));
const reco = src.slice(find(/\/\/ <reco> generated/), find(/\/\/ <\/reco>/)).join('\n');
const adapter = src.slice(find(/^  const SHORT_PAGE/), find(/^  \/\/ Tailored only touches/)).join('\n');
const search = src.slice(find(/^  \/\/ Candidate discovery for Tailored/), find(/^  const xhrPatch/)).join('\n');
const tickPrefix = src.slice(find(/^  function tick\(\)/), find(/^    if \(now && !settings.off\)/)).join('\n') + '\n}';
const store = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), m }; };
const env = {
  localStorage: store(), sessionStorage: store(), crypto: webcrypto, toasts: [], steps: 0, cur: '1', video: null, fetches: [], fetchImpl: null, viewer: true, feed: 'tailored', now: Date.now(),
};
const code = `
const Date = class extends globalThis.Date { static now() { return env.now; } };
const localStorage = env.localStorage, sessionStorage = env.sessionStorage;
const crypto = env.crypto;
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const settings = { feed: 'tailored', off: false };
const toast = (...a) => env.toasts.push(a[0]);
const ui = { refreshTaste() {}, pulseTailored() {}, noteDot() {}, setMode() {}, syncTheme() {} };
const inViewer = () => env.viewer, feedNow = () => env.feed, urlMode = () => '';
const currentTweetId = () => env.cur, currentVideo = () => env.video;
const getState = () => null, postAuthor = () => ({ user: 'maker' });
const statusPath = /^\\/(\\w+)\\/status\\/(\\d+)/;
const step = () => env.steps++;
let commentsOpen = false;
const warn = () => {}; const debugLog = () => {};
const location = { pathname: '/i/immersive' };
const document = { hidden: false, scripts: [{ src: 'https://abs.twimg.com/responsive-web/client-web/main.abc.js' }], cookie: 'ct0=tok' };
const window = { __INITIAL_STATE__: null };
const performance = { now: () => env.t };
const nativeFetch = (...a) => { env.fetches.push(a[0]); return env.fetchImpl(...a); };
${reco}
${adapter}
${search}
let ticks = 0; const hopping = () => false;
${tickPrefix}
return { tailored, xSearch, XVSProfile, XVSFeatures, retryMs, effectiveBands, settings, tick, documentHidden: (v) => { document.hidden = v; } };`;
const { tailored, xSearch, XVSProfile, XVSFeatures, retryMs, effectiveBands, settings, tick, documentHidden } = new Function('env', code)(env);
const tw = (id, creator, text, fav = false) => ({ entryId: `tweet-${id}`, sortIndex: String(9e15 - id), content: { itemContent: { tweet_results: { result: { __typename: 'Tweet', rest_id: String(id),
  core: { user_results: { result: { rest_id: creator, core: { screen_name: `h${creator}` } } } },
  legacy: { full_text: text, lang: 'en', created_at: new Date().toUTCString(), favorited: fav, user_id_str: creator, entities: {}, extended_entities: { media: [{ type: 'video', video_info: { duration_millis: 30000 }, original_info: { width: 720, height: 1280 } }] } } } } } } });
const page = (n0) => ({ data: { timeline: { instructions: [{ entries: Array.from({ length: 12 }, (_, i) => {
  const id = n0 + i; const t = ['volcano lava eruption crater', 'guitar riff solo chords', 'pasta garlic sauce oven'][i % 3]; return tw(id, `c${id % 7}`, `${t} ${id}`, id === n0 + 1); }) }] } } });
// search: first OK with 3 new posts, then 429
let calls = 0;
env.fetchImpl = async (url, init) => {
  if (String(url).includes('main.')) return { text: async () => 'queryId:"QID",operationName:"SearchTimeline",operationType:"query",metadata:{featureSwitches:["f1"]} "Bearer AAAAAAAAAAAAAAAAAAAAAxyz"' };
  calls++;
  if (calls === 1) return { ok: true, status: 200, headers: new Map(), json: async () => ({ data: { s: [tw(900, 'z1', 'volcano lava flow').content.itemContent.tweet_results.result, { cursorType: 'Bottom', value: 'CUR' }] } }) };
  return { ok: false, status: 429, headers: { get: (h) => (h === 'x-rate-limit-reset' ? String(Math.floor(Date.now() / 1000) + 1200) : null) }, json: async () => ({}) };
};
(async () => {
  tailored.init();
  const out = tailored.rewrite(page(100));
  const ids = out.data.timeline.instructions[0].entries.map((e) => e.entryId);
  assert.strictEqual(ids.length, 4); // short page
  assert.strictEqual(tailored.profile.posts.size, 1); // the post already liked on X: one passive entry
  // watch clip 100 fully (30 s at 250 ms ticks), then swipe
  env.cur = '100'; env.t = 0;
  env.video = { currentTime: 0, duration: 30, playbackRate: 1, paused: false, ended: false, seeking: false, readyState: 4 };
  for (let i = 0; i < 125; i++) { env.t += 250; env.video.currentTime = Math.min(30, env.video.currentTime + 0.25); tailored.watch(); }
  env.cur = '103'; env.video = { currentTime: 0, duration: 30, playbackRate: 1, paused: false, seeking: false, readyState: 4 }; tailored.watch();
  assert.ok(tailored.profile.posts.get('100')?.ev.watched === 1, 'watched recorded');
  // clip 103: seek to the end via jump, then swipe -> unknown
  for (let i = 0; i < 3; i++) { env.t += 250; env.video.currentTime += 0.25; tailored.watch(); }
  env.t += 250; env.video.currentTime = 29; tailored.watch();
  env.cur = '106'; tailored.watch();
  assert.ok(!tailored.profile.posts.has('103'), 'seek to end is not watched');
  // Super Like 106, search runs; undo removes it exactly
  tailored.more();
  await new Promise((r) => setTimeout(r, 20));
  assert.strictEqual(calls, 1);
  assert.ok(tailored.pool.has('900'), 'search result in the pool');
  assert.ok(tailored.isMarked('106'));
  tailored.more();
  assert.ok(!tailored.profile.posts.has('106') && !tailored.isMarked('106'));
  // viewer exit finalizes the clip on screen once
  env.cur = '109'; env.video = { currentTime: 0, duration: 10, playbackRate: 1, paused: false, seeking: false, readyState: 4 }; tailored.watch();
  for (let i = 0; i < 42; i++) { env.t += 250; env.video.currentTime = Math.min(10, env.video.currentTime + 0.25); tailored.watch(); }
  env.viewer = false; tick(); tick();
  assert.strictEqual(tailored.watching, null);
  env.viewer = true;
  assert.ok(tailored.profile.posts.get('109')?.ev.watched > 0);
  // Less twice: creator hidden then topic
  env.cur = '104'; tailored.less(); tailored.less();
  assert.strictEqual(tailored.profile.posts.get('104').explicit, 'less-topic');
  // typed tag and saved scope
  tailored.addMore('Lava');
  await new Promise((r) => setTimeout(r, 20));
  assert.strictEqual(calls, 1); // 3 s after the last search: the tag waits its turn
  const saved = JSON.parse(env.localStorage.getItem('x-vibe-scroll:tailored'));
  assert.deepStrictEqual(saved.typed, ['lava']);
  assert.ok(!JSON.stringify(saved).includes('volcano'), 'no inferred data in localStorage');
  const sess = JSON.parse(env.sessionStorage.getItem('x-vibe-scroll:tailored-session'));
  assert.ok(sess.profile.posts.length >= 3);
  xSearch.d.last = -Infinity; env.localStorage.removeItem('x-vibe-scroll:search-gate'); xSearch.refill(); // the waiting tag search gets its turn
  await new Promise((r) => setTimeout(r, 20));
  assert.strictEqual(calls, 2);
  const until = xSearch.d.blockedUntil - Date.now();
  assert.ok(until > 1100e3, 'waits for X reset');
  xSearch.d.last = -Infinity; env.localStorage.removeItem('x-vibe-scroll:search-gate'); xSearch.refill(); xSearch.forTopic('other filter:videos', 'p9');
  tailored.addMore('guitar');
  await new Promise((r) => setTimeout(r, 20));
  assert.strictEqual(calls, 2, 'nothing sent while limited');
  // Run the actual tick prefix for power-off and feed transitions too.
  for (const transition of ['power', 'feed']) {
    env.cur = transition === 'power' ? '110' : '111'; env.video.currentTime = 0;
    tailored.watch();
    for (let i = 0; i < 42; i++) { env.t += 250; env.video.currentTime = Math.min(10, env.video.currentTime + 0.25); tailored.watch(); }
    if (transition === 'power') settings.off = true; else env.feed = 'related';
    tick(); tick();
    assert.ok(tailored.profile.posts.get(env.cur)?.ev.watched > 0, transition + ' finalizes');
    assert.strictEqual(tailored.watching, null);
    settings.off = false; env.feed = 'tailored';
  }
  // Both header forms are supported; use the later instruction if both exist.
  const headers = (values) => ({ headers: { get: (k) => values[k] ?? null } });
  assert.strictEqual(retryMs(headers({ 'retry-after': '10800' })), 10800000);
  assert.ok(Math.abs(retryMs(headers({ 'retry-after': new Date(env.now + 14400000).toUTCString() })) - 14400000) < 1000);
  assert.ok(retryMs(headers({ 'retry-after': '10800', 'x-rate-limit-reset': String((env.now + 18000000) / 1000) })) >= 18000000);
  assert.strictEqual(retryMs(headers({ 'retry-after': 'invalid' })), 0);
  // An open, hidden tab expires; background saving must not renew it.
  xSearch.d.blockedUntil = env.now + 12 * 36e5;
  const oldUntil = xSearch.d.blockedUntil;
  const beforeExpiry = env.now;
  tailored.profile.hidden.add('saved-creator');
  tailored.lessWords.push('saved-exclusion');
  documentHidden(true);
  env.now += 5 * 36e5; tailored.save();
  assert.strictEqual(JSON.parse(env.sessionStorage.getItem('x-vibe-scroll:tailored-session')).at, beforeExpiry);
  env.now += 2 * 36e5;
  tick();
  assert.ok([...tailored.profile.posts.keys()].every((id) => id.startsWith('tag:')), 'inferred posts expired');
  assert.ok(tailored.profile.posts.has('tag:lava') && tailored.profile.posts.has('tag:guitar'));
  assert.ok(tailored.profile.hidden.has('saved-creator'));
  assert.ok(tailored.profile.posts.has('tag:saved-exclusion'));
  assert.strictEqual(xSearch.d.queue.length, 0);
  assert.strictEqual(xSearch.d.blockedUntil, oldUntil, 'expiry preserves server wait');
  documentHidden(false); tick();
  env.cur = '100'; tailored.more();
  assert.ok(tailored.isMarked('100'), 'new evidence accepted after expiry');
  // Direct actions also expire the old session before accepting new evidence.
  env.now += 7 * 36e5;
  tailored.addMore('new-interest');
  assert.ok(!tailored.profile.posts.has('100'));
  assert.ok(tailored.profile.posts.has('tag:new-interest'));
  assert.ok(tailored.profile.hidden.has('saved-creator'));
  assert.strictEqual(xSearch.d.blockedUntil, oldUntil);
  const strength = [];
  for (let level = 1; level <= 10; level++) {
    tailored.adjustTag('guitar', level);
    const rec = tailored.tagRec('guitar');
    strength.push(XVSProfile.view(tailored.profile).liked[rec.slots[0]]);
  }
  assert.ok(strength.every((n, i) => !i || n > strength[i - 1]));
  tailored.ready = false; tailored.init();
  assert.strictEqual(tailored.levels.get('guitar'), 10);
  tailored.adjustTag('guitar', 1);
  assert.strictEqual(tailored.topTags(80).find(([w]) => w === 'guitar')[1], 0.2);
  tailored.removeMore('guitar');
  assert.ok(!tailored.levels.has('guitar'));
  // Related Communities: one whose clips share your topic is queued for a
  // search (owner community:<id>, behind your own); one with a single good clip is not.
  tailored.forget();
  const inC = (e, c) => { e.content.itemContent.tweet_results.result.community_results = { result: { rest_id: c } }; return e; };
  const seed = tw(700, 'cs', 'volcano lava eruption crater');
  tailored.rewrite({ data: { timeline: { instructions: [{ entries: [seed] }] } } });
  XVSProfile.feedback(tailored.profile, tailored.pool.get('700').rec, 'more', tailored.corpus);
  const texts = ['volcano lava field', 'lava eruption night', 'crater volcano hike', 'lava flow ocean', '🔥'];
  const off = ['pasta garlic sauce', 'oven bread bake', 'noodle soup', 'pizza dough', 'curry rice'];
  tailored.rewrite({ data: { timeline: { instructions: [{ entries: [
    ...texts.map((t, i) => inC(tw(710 + i, `k${i}`, t), 'geo')),
    inC(tw(720, 'm0', 'volcano lava eruption'), 'food'), ...off.map((t, i) => inC(tw(721 + i, `f${i}`, t), 'food')),
  ] }] } } });
  const owners = xSearch.d.queue.flatMap((e) => [...e.owners]);
  assert.ok(owners.includes('community:geo'), `related Community searched: ${owners}`);
  assert.ok(!owners.includes('community:food'), 'one good clip does not make a Community related');
  assert.ok(xSearch.d.queue.find((e) => e.owners.has('community:geo')).support < 1, 'behind your own searches');
  // Not served again: videos you liked on X, and the same video under another post.
  tailored.forget();
  const vid = (e, mid) => { e.content.itemContent.tweet_results.result.legacy.extended_entities.media[0].id_str = mid; return e; };
  const p1 = tailored.rewrite({ data: { timeline: { instructions: [{ entries: [vid(tw(800, 'a', 'one', true), 'M1'), vid(tw(801, 'b', 'two'), 'M2'), vid(tw(802, 'c', 'three'), 'M3')] }] } } });
  const ids1 = p1.data.timeline.instructions[0].entries.map((e) => e.entryId);
  assert.ok(!ids1.includes('tweet-800'), 'a video you liked is not served');
  const p2 = tailored.rewrite({ data: { timeline: { instructions: [{ entries: [vid(tw(810, 'd', 'repost of two'), 'M2'), vid(tw(811, 'e', 'repost of one'), 'M1'), vid(tw(812, 'f', 'fresh'), 'M9')] }] } } });
  const ids2 = p2.data.timeline.instructions[0].entries.map((e) => e.entryId);
  assert.deepStrictEqual(ids2, ['tweet-812'], `reposted videos are repeats: ${ids2}`);
  // Only the user’s own reply text can add topic evidence.
  const slot = (w) => XVSFeatures.hash(w) & (XVSFeatures.DIM - 1);
  const reply = (id, to, text) => ({ __typename: 'Tweet', rest_id: String(id), legacy: { full_text: text, in_reply_to_status_id_str: String(to), entities: {} } });
  tailored.rewrite({ data: { timeline: { instructions: [{ entries: [tw(820, 'g', '🔥'), tw(821, 'h', 'x')] }] } } });
  const detail = { data: { threaded_conversation: [reply(830, 820, '@hg the lava glow'), reply(831, 820, 'lava again'), reply(832, 820, 'lava lake')] } };
  settings.learnReplies = false;
  tailored.capture(detail);
  assert.ok(!tailored.pool.get('820').rec.slots.includes(slot('lava')), 'off: comments ignored');
  settings.learnReplies = true;
  tailored.capture(detail);
  assert.ok(!tailored.pool.get('820').rec.slots.includes(slot('lava')), 'on: other people’s comments still ignored');
  assert.ok(!tailored.pool.get('820').rec.slots.includes(slot('glow')), 'one comment only: left out');
  tailored.capture({ data: { create_tweet: { tweet_results: { result: reply(840, 821, '@hh basalt columns') } } } });
  assert.ok(tailored.pool.get('821').rec.slots.includes(slot('basalt')), 'your reply words added');
  assert.ok(XVSProfile.view(tailored.profile).liked[slot('basalt')] > 0, 'and the reply evidence uses them');
  settings.learnReplies = false;
  // Long-video search (beta): picking 30+ min queues it; dropping the long lengths removes it.
  tailored.setPref('bands', 0b100000);
  assert.ok(xSearch.d.queue.some((e) => e.owners.has('long') && /"full episode"/.test(e.query) && /filter:videos/.test(e.query)), 'long-video search queued');
  tailored.setPref('bands', 0b1);
  assert.ok(!xSearch.d.queue.some((e) => e.owners.has('long')), 'long-video search dropped');
  tailored.setPref('bands', 0);
  assert.strictEqual(effectiveBands(0b110000), 0b110000);
  assert.strictEqual(effectiveBands(0b110100), 0b111100);
  assert.strictEqual(effectiveBands(0b001100), 0b001100);
  tailored.adjustTag('lock-test', 7);
  tailored.toggleLock('lock-test', 'more');
  tailored.adjustTag('lock-test', 3);
  tailored.addLess('lock-test');
  tailored.removeMore('lock-test');
  assert.strictEqual(tailored.levels.get('lock-test'), 7);
  assert.ok(!tailored.lessWords.includes('lock-test'));
  assert.strictEqual(tailored.clear(), false);
  tailored.toggleLock('lock-test', 'more');
  tailored.adjustTag('lock-test', 3);
  assert.strictEqual(tailored.levels.get('lock-test'), 3);
  tailored.addLess('lock-test');
  tailored.toggleLock('lock-test', 'less');
  tailored.adjustLess('lock-test', 8);
  tailored.removeLess('lock-test');
  tailored.addMore('lock-test');
  assert.ok(tailored.lessWords.includes('lock-test'));
  assert.ok(!tailored.typed.includes('lock-test') && !tailored.lessLevels.has('lock-test'));
  tailored.toggleLock('lock-test', 'less');
  tailored.removeLess('lock-test');
  const firstChoices = tailored.choicesNow();
  assert.strictEqual(tailored.saveProfile(' First '), '');
  tailored.adjustTag('birds', 8);
  tailored.toggleLock('birds', 'more');
  tailored.setPref('age', 0.75);
  const secondChoices = tailored.choicesNow();
  assert.strictEqual(tailored.saveProfile('Birding'), '');
  const otherTab = { ...env, sessionStorage: store() };
  const peer = new Function('env', code)(otherTab).tailored;
  peer.init();
  peer.seeded.add('820');
  peer.save();
  const searchWait = xSearch.d.blockedUntil;
  tailored.shown.add('999');
  assert.strictEqual(tailored.applyProfile('First'), true);
  assert.deepStrictEqual(tailored.choicesNow(), firstChoices);
  assert.ok(tailored.seeded.size === 0 && tailored.lastLess === null);
  assert.ok(![...tailored.profile.posts.values()].some((entry) => !entry.saved));
  assert.ok(tailored.shown.has('999'), 'already queued clips stay in repeat history');
  assert.strictEqual(xSearch.d.blockedUntil, searchWait);
  peer.save(); // a stale tab must discard its former working choices and session
  assert.deepStrictEqual(peer.choicesNow(), firstChoices);
  assert.strictEqual(peer.seeded.size, 0);
  assert.strictEqual(peer.activeProfile, 'First');
  assert.strictEqual(tailored.applyProfile('Birding'), true);
  assert.deepStrictEqual(tailored.choicesNow(), secondChoices);
  const restored = new Function('env', code)(otherTab).tailored;
  restored.init(); // a restored tab also rejects evidence from another profile
  assert.deepStrictEqual(restored.choicesNow(), secondChoices);
  assert.strictEqual(restored.activeProfile, 'Birding');
  assert.strictEqual(restored.seeded.size, 0);
  const birdingStamp = tailored.profileSwitch;
  tailored.seeded.add('profile-session');
  assert.ok(tailored.editProfile('Birding', 'first'));
  assert.strictEqual(tailored.editProfile('Birding', 'Bird watching'), '');
  assert.strictEqual(tailored.activeProfile, 'Bird watching');
  assert.strictEqual(tailored.profileSwitch, birdingStamp);
  restored.syncSaved();
  assert.strictEqual(restored.activeProfile, 'Bird watching');
  assert.strictEqual(tailored.applyProfile('Birding'), false);
  assert.strictEqual(tailored.editProfile('Bird watching'), '');
  assert.strictEqual(tailored.activeProfile, '');
  assert.strictEqual(tailored.applyProfile('Bird watching'), false);
  assert.ok(tailored.seeded.has('profile-session'));
  assert.deepStrictEqual(tailored.choicesNow(), secondChoices);
  settings.feed = 'related';
  assert.strictEqual(tailored.applyProfile('First'), false);
  assert.deepStrictEqual(tailored.choicesNow(), secondChoices);
  console.log('taste tags:', tailored.topTags(5).map(([w, v]) => `${w}:${v.toFixed(2)}`).join(' '));
  console.log('queries:', xSearch.queries());
  console.log('ADAPTER OK; search calls', calls, 'blocked until +', Math.round((xSearch.d.blockedUntil - Date.now()) / 1000), 's');
})().catch((e) => { console.error('FAIL', e); process.exit(1); });
