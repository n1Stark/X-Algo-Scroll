const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'x-vibe-scroll.user.js'), 'utf8');
const start = source.indexOf('  function downloadUrl(');
const viewer = source.slice(start, source.indexOf('  // A click outside', start));
const mp4 = (id, name) => `https://video.twimg.com/ext_tw_video/${id}/pu/vid/1920x1080/${name}.mp4`;
const media = (id, ...names) => ({
  id_str: id, video_info: { variants: names.map((name, n) => ({ url: mp4(id, name), bitrate: n + 1 })) },
});
function fixture() {
  const video = { currentSrc: 'blob:https://x.com/example' };
  const ctx = {
    URL, X: { mediaOf: (t) => t?.media ?? [], mediaIdInUrl: /\/(?:ext_tw_video|amplify_video|tweet_video)\/(\d+)\// },
    live: () => true, feedNow: () => 'tailored', currentTweetId: () => ctx.id, currentVideo: () => video,
    getState: () => ({ entities: { tweets: { entities: { '42': { media: ctx.media } } } } }),
    findHls: () => ({ url: ctx.hls }), toast: (s) => ctx.toasts.push(s), step: (n) => ctx.moves.push(n),
    tailored: { current: () => ({}), isMarked: () => ctx.marks > 0, more: () => ctx.marks++ },
    statusPath: /\/status\/(\d+)/, location: { pathname: '' },
    id: '42', media: [], moves: [], toasts: [], marks: 0,
  };
  vm.createContext(ctx);
  vm.runInContext(viewer, ctx);
  return { ctx, video };
}

test('the active playlist identifies the matching video and picks its highest bitrate MP4', () => {
  const { ctx, video } = fixture();
  ctx.media = [media('111', 'first'), media('222', 'low', 'high')];
  ctx.hls = 'https://video.twimg.com/ext_tw_video/222/pu/pl/current.m3u8';
  assert.equal(ctx.currentDownloadUrl(video, '42'), mp4('222', 'high'));
  ctx.hls = '';
  assert.equal(ctx.currentDownloadUrl(video, '42'), '');
  video.currentSrc = mp4('333', 'neighbor');
  assert.equal(ctx.currentDownloadUrl(video, '42'), '');
  ctx.media = [];
  assert.equal(ctx.currentDownloadUrl(video, '42'), video.currentSrc);
});

test('download and skip waits for acceptance and never double-marks or skips a replacement clip', () => {
  const { ctx } = fixture();
  ctx.media = [media('111', 'clip')];
  const listeners = new Map();
  const attrs = new Map();
  const button = { addEventListener: (key, fn) => listeners.set(key, fn), setAttribute: (k, v) => attrs.set(k, v), removeAttribute: (k) => attrs.delete(k) };
  ctx.bindDownload(button, true);
  const request = listeners.get('xvs:download-request');
  const result = (detail) => listeners.get('xvs:download-result')({ detail });
  request();
  assert.deepEqual(JSON.parse(attrs.get('data-xvs-download')), { id: '42', url: mp4('111', 'clip') });
  assert.deepEqual(ctx.moves, []);
  result('failed');
  assert.deepEqual(ctx.moves, []);
  assert.equal(ctx.marks, 0);
  request();
  result('started');
  request();
  result('started');
  assert.deepEqual(ctx.moves, [1, 1]);
  assert.equal(ctx.marks, 1);
  request();
  ctx.id = '43';
  result('started');
  ctx.id = '42';
  request();
  ctx.media = [media('222', 'different-video-in-same-post')];
  result('started');
  assert.deepEqual(ctx.moves, [1, 1]);
});

test('userscript offers the requested post to DownloadHelper for oversized MP4s and HLS-only clips', async () => {
  const { ctx } = fixture();
  const handoffs = [];
  ctx.AbortSignal = AbortSignal;
  ctx.window = {};
  ctx.ui = { showToast: (...args) => handoffs.push(args) };
  ctx.currentPost = () => ({ id: ctx.id, user: 'maker' });
  const button = { disabled: false };
  const gesture = { currentTarget: button, isTrusted: true };
  ctx.media = [media('111', 'clip')];
  let cancelled = false;
  ctx.nativeFetch = async () => {
    ctx.id = '99'; // The selected post must survive an async download attempt.
    return {
      status: 200,
      headers: new Map([['content-type', 'video/mp4'], ['content-length', String(129 * 1024 * 1024)]]),
      body: { cancel: async () => { cancelled = true; } },
    };
  };
  await ctx.downloadInUserscript(gesture, true);
  assert.ok(cancelled);
  assert.equal(button.disabled, false);
  assert.deepEqual(handoffs[0], ['Clip exceeds 128 MiB', 'download', 'https://x.com/maker/status/42']);
  assert.deepEqual(ctx.moves, []);
  assert.equal(ctx.marks, 0);

  ctx.currentPost = () => null;
  ctx.hls = 'https://video.twimg.com/ext_tw_video/222/pu/pl/current.m3u8';
  await ctx.downloadInUserscript(gesture, false);
  assert.deepEqual(handoffs[1], ['No direct MP4', 'download', 'https://x.com/i/web/status/99']);
});

test('managed downloads hand the original URL to the browser and report the first progress or completion once', () => {
  const { ctx } = fixture();
  const results = [];
  const url = mp4('111', 'large');
  let options;
  const companion = fs.readFileSync(path.join(__dirname, '..', 'x-vibe-scroll-downloader.user.js'), 'utf8');
  const fn = companion.slice(companion.indexOf('  function startManagedDownload('), companion.indexOf('  const mark = '));
  vm.runInContext(fn, ctx);
  const start = () => ctx.startManagedDownload((value) => { options = value; }, url, '42', (status) => results.push(status));
  start();
  assert.equal(options.url, url);
  assert.equal(options.name, 'x-42.mp4');
  assert.equal(options.anonymous, true);
  options.onprogress({ loaded: 0 });
  assert.deepEqual(results, []);
  options.onprogress({ loaded: 1024 });
  options.onload();
  assert.deepEqual(results, ['started']);
  start();
  options.onerror({ error: 'not_permitted' });
  assert.deepEqual(results, ['started', 'unavailable']);
  start();
  options.onload();
  assert.deepEqual(results, ['started', 'unavailable', 'started']);
  start();
  options.onerror({ error: 'not_succeeded' });
  assert.deepEqual(results, ['started', 'unavailable', 'started', 'failed']);
});

test('the background only sends validated top-frame X media to the browser downloader', async () => {
  let handle;
  const queued = [];
  const chrome = {
    runtime: { id: 'extension', onMessage: { addListener: (fn) => { handle = fn; } } },
    downloads: { download: (options, callback) => { queued.push(options); callback(1); } },
    tabs: { onRemoved: { addListener() {} } },
  };
  const file = path.join(__dirname, '..', 'download-background.js');
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), { chrome, URL });
  const sender = { id: 'extension', frameId: 0, url: 'https://x.com/person/status/42/mediaViewer?currentTweet=42', tab: { id: 1 } };
  const send = (url, changes = {}, id = '42') => new Promise((resolve) => handle({ type: 'xvs:download', url, id }, { ...sender, ...changes }, resolve));
  assert.equal((await send(mp4('42', 'clip'), { frameId: 1 })).started, false);
  assert.equal((await send(mp4('42', 'clip'), { url: 'https://bad.example/p/status/42/mediaViewer' })).started, false);
  assert.equal((await send('https://video.twimg.com.evil.example/a.mp4')).started, false);
  assert.equal((await send('https://video.twimg.com/ext_tw_video/42/a.m3u8')).started, false);
  assert.equal((await send(mp4('42', 'clip'), {}, '../42')).started, false);
  assert.equal((await send(mp4('42', 'clip'))).started, true);
  assert.equal((await send(mp4('42', 'clip'))).started, false);
  assert.equal(queued.length, 1);
  assert.equal(queued[0].filename, 'x-42.mp4');
});
