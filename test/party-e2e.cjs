// Watch party end to end: the built Chromium extension in two separate
// browser profiles (host A, guest B, different feeds), a local relay, and
// test/party-mock.html standing in for x.com. Not a substitute for live X.
// Run: KEEP=1 scripts/build.sh, then node test/party-e2e.cjs <unzipped chromium dir>
// (or with no argument: it unzips dist/x-vibe-scroll-chromium.zip itself).
const { chromium } = require('playwright');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const WebSocket = require('../relay/node_modules/ws');

const repo = path.resolve(__dirname, '..');
let ext = process.argv[2];
if (!ext) {
  ext = fs.mkdtempSync(path.join(os.tmpdir(), 'xvs-ext-'));
  execFileSync('unzip', ['-q', path.join(repo, 'dist/x-vibe-scroll-chromium.zip'), '-d', ext]);
}
const MOCK = fs.readFileSync(path.join(__dirname, 'party-mock.html'), 'utf8');
let failed = 0;
const ok = (name, c, extra = '') => { if (!c) failed++; console.log((c ? 'PASS ' : 'FAIL ') + name + (c ? '' : ` ${extra}`)); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function until(fn, ms = 6000) {
  const end = Date.now() + ms;
  for (;;) {
    const v = await fn().catch(() => null);
    if (v || Date.now() > end) return v;
    await sleep(100);
  }
}

async function profile(acct) {
  const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), `xvs-${acct}-`)), {
    headless: false, viewport: { width: 1280, height: 800 },
    args: ['--headless=new', `--disable-extensions-except=${ext}`, `--load-extension=${ext}`],
  });
  await ctx.route('https://x.com/**', (r) => r.fulfill({ contentType: 'text/html', body: MOCK }));
  await ctx.route('https://pbs.twimg.com/**', (r) => r.fulfill({ status: 404, body: '' }));
  await ctx.addInitScript((a) => {
    if (location.origin !== 'https://x.com') return;
    localStorage.setItem('acct', a);
    window.__toasts = [];
    setInterval(() => { const t = document.getElementById('x-scroll-mode')?.shadowRoot?.querySelector('.toast')?.textContent; if (t && window.__toasts.at(-1) !== t) window.__toasts.push(t); }, 50);
  }, acct);
  const page = ctx.pages()[0] ?? await ctx.newPage();
  const logs = [];
  page.on('console', (m) => logs.push(m.text()));
  page.on('pageerror', (e) => logs.push(`PAGEERROR ${e.message}`));
  const viewer = (id) => page.goto(`https://x.com/user${id}/status/${id}/mediaViewer?currentTweet=${id}&currentTweetUser=user${id}`);
  const S = () => page.evaluate(() => {
    const r = document.getElementById('x-scroll-mode')?.shadowRoot;
    const b = r?.querySelector('[data-id="party"], .act.party');
    return {
      path: location.pathname, cur: new URLSearchParams(location.search).get('currentTweet'),
      viewer: /mediaViewer$/.test(location.pathname), builds: window.__viewerBuilds,
      partyBtn: !!b && !b.hidden, state: b?.dataset.state ?? '', unread: !!b?.classList.contains('unread'),
      top: document.querySelector('[data-testid="vss-scroll-view"]')?.scrollTop ?? -1,
      panel: !!document.querySelector('xvs-party') && !document.querySelector('xvs-party').hidden,
      article: !!document.querySelector('article'), likes: JSON.stringify(window.__likes),
    };
  });
  const panel = () => until(async () => page.frames().find((f) => f.url().includes('/party/panel.html#') && !f.url().endsWith('#guess')));
  const toasts = () => page.evaluate(() => window.__toasts.join(' | '));
  // keys go to the page again (after typing in the panel, focus is in its frame)
  const focusPage = () => page.evaluate(() => document.activeElement?.blur());
  const key = async (k) => { await focusPage(); await page.keyboard.press(k); };
  return { ctx, page, logs, viewer, S, panel, toasts, key };
}

(async () => {
  const { createRelay } = await import(path.join(repo, 'relay/server.js'));
  const relay = createRelay({ hostGrace: 3000 });
  const port = await relay.listen(0);
  const relayUrl = `ws://127.0.0.1:${port}`;
  const A = await profile('A');
  const B = await profile('B');

  // --- before any party: nothing leaves the browser
  await A.viewer('101');
  let s = await until(async () => { const v = await A.S(); return v.partyBtn && v; });
  ok('A: viewer opens on its own feed; party button shown (bridge present)', s && s.viewer && s.cur === '101', JSON.stringify(s));
  ok('no relay traffic before a party', relay.rooms.size === 0);

  // --- regressions on the host's own feed (no party yet)
  await A.page.mouse.move(640, 400);
  await A.page.mouse.wheel(0, 120);
  ok('wheel steps one video', await until(async () => (await A.S()).cur === '102'));
  await A.key('ArrowUp');
  ok('ArrowUp steps back', await until(async () => (await A.S()).cur === '101'));

  // --- host creates a party
  await A.key('w');
  let pa = await A.panel();
  ok('W opens the party panel', !!pa && (await A.S()).panel);
  await pa.fill('#name', 'Ann');
  await pa.evaluate(() => { document.querySelector('details').open = true; });
  await pa.fill('#relay', relayUrl);
  await pa.click('#create');
  const code = await until(() => pa.inputValue('#inviteCode'));
  ok('host gets an invite code', /^xvs1\./.test(code ?? ''), code);
  ok('host panel says posts are shared', /sees the posts you open/.test(await pa.textContent('#hostNote')));
  const room = [...relay.rooms.values()][0];
  ok('host publishes the settled post', await until(async () => room.selection?.post.id === '101'), JSON.stringify(room.selection));
  ok('A rail shows party live', (await A.S()).state === 'live');

  // panel.html without this tab's key (as when x.com frames it itself) gets nothing
  const extUrl = pa.url().split('/party/')[0];
  const forged = await A.ctx.newPage();
  await forged.goto(`${extUrl}/party/panel.html#guess`);
  await sleep(1500);
  ok('a panel without the key is refused (no invite, no defaults)', (await forged.inputValue('#inviteCode')) === '' && (await forged.inputValue('#relay')) === '' && (await forged.isHidden('#live')) && (await forged.textContent('h1')) === 'Watch party');
  await forged.close();

  // An outside observer in the party (raw protocol) records every selection.
  const inv = JSON.parse(Buffer.from(code.slice(5), 'base64url').toString());
  ok('invite carries relay, room, secret, expiry only', JSON.stringify(Object.keys(inv)) === '["r","i","k","e"]' && inv.r === relayUrl);
  const seen = [];
  const obs = new WebSocket(relayUrl, { origin: 'chrome-extension://observer' });
  obs.on('message', (d) => { const m = JSON.parse(d); if (m.t === 'selection') seen.push(m.post.id); });
  await new Promise((r) => obs.on('open', r));
  obs.send(JSON.stringify({ v: 1, t: 'hello', op: 'join', room: inv.i, invite: inv.k, name: 'Observer' }));

  // --- guest joins from a different feed
  await B.viewer('201');
  await until(async () => (await B.S()).partyBtn);
  await B.page.keyboard.press('w');
  const pb = await B.panel();
  await pb.fill('#name', 'Ben');
  await pb.fill('#code', code);
  ok('guest sees which relay the invite uses', (await pb.textContent('#codeInfo')).includes(`127.0.0.1:${port}`));
  await pb.click('#join');
  s = await until(async () => { const v = await B.S(); return v.cur === '101' && v.viewer && v; }, 10000);
  ok('late join: guest opens the host’s post, absent from its own feed, in the viewer', !!s, JSON.stringify(await B.S()));
  ok('guest followed via a fresh viewer build', s && s.builds >= 2);
  ok('guest rail shows following', (await B.S()).state === 'live');

  // --- host moves; guest follows the exact post
  await A.key('ArrowDown');
  ok('host next → guest on 102', await until(async () => (await B.S()).cur === '102', 8000), JSON.stringify(await B.S()));
  await A.key('ArrowUp');
  ok('host previous → guest on 101', await until(async () => (await B.S()).cur === '101', 8000));

  // --- rapid swipes: only the settled post is published, guest converges
  seen.length = 0;
  for (let i = 0; i < 3; i++) { await A.key('ArrowDown'); await sleep(150); } // 101 → 104
  ok('host lands on 104', await until(async () => (await A.S()).cur === '104'));
  ok('guest: 104 is protected for this account → reported, still following', await until(async () => /isn’t available/.test(await pb.textContent('#openNote')), 20000), await pb.textContent('#openNote'));
  ok('rapid swipes published only the settled post', JSON.stringify(seen) === '["104"]', JSON.stringify(seen));

  // --- repeat skip on the host: 105 repeats 102, never published
  seen.length = 0;
  await A.key('ArrowDown');
  ok('host skips the repeat to 106', await until(async () => (await A.S()).cur === '106', 4000), (await A.S()).cur);
  ok('guest follows to 106 after the unavailable one', await until(async () => (await B.S()).cur === '106', 10000), JSON.stringify(await B.S()));
  ok('skipped repeat was not published', JSON.stringify(seen) === '["106"]', JSON.stringify(seen));

  // --- personal actions stay local
  const before = await A.S();
  await B.key('l');
  await sleep(600);
  ok('guest like is its own (A unaffected, guest still following)', (await B.S()).likes.includes('"106":true') && (await A.S()).likes === before.likes && (await pb.getAttribute('#follow', 'aria-checked')) === 'true', `${(await B.S()).likes} ${(await A.S()).likes}`);

  // --- chat: typing and wheel in the panel never move the feed
  const bBefore = await B.S();
  await pb.click('#text');
  await pb.type('#text', 'lbrw tchpdev jk hi 👋 <b>x</b>');
  await B.page.keyboard.press('ArrowDown');
  await B.page.keyboard.press('Space');
  await pb.press('#text', 'Enter');
  const box = await B.page.evaluate(() => { const r = document.querySelector('xvs-party').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  await B.page.mouse.move(box.x, box.y);
  await B.page.mouse.wheel(0, 400);
  await sleep(500);
  const bAfter = await B.S();
  ok('typing (with shortcut letters, arrows, space) and wheel in chat leave the feed alone', bAfter.cur === bBefore.cur && bAfter.top === bBefore.top && bAfter.likes === bBefore.likes && bAfter.panel, JSON.stringify([bBefore, bAfter]));
  ok('chat arrives at host as text', await until(async () => (await pa.textContent('#chat')).includes('<b>x</b>')) && (await pa.$$('#chat b')).length === 0);
  ok('chat shows the guest name, host marked', await until(async () => (await pb.textContent('#chat')).includes('Ben')));
  await pa.fill('#text', 'hello from host');
  await pa.press('#text', 'Enter');
  ok('host message marked host', await until(async () => (await pb.textContent('#chat')).includes('Ann · host')));
  ok('people list shows both, host badge', /Ann/.test(await pb.textContent('#people')) && /HOST/.test(await pb.textContent('#people')));

  // --- independent browsing, rejoin
  await B.page.mouse.move(640, 400);
  await B.page.mouse.wheel(0, 120);
  ok('guest wheel → browsing on its own', await until(async () => (await pb.getAttribute('#solo', 'aria-checked')) === 'true'));
  const soloAt = (await B.S()).cur;
  await A.key('ArrowDown'); // 107
  await until(async () => room.selection?.post.id === '107');
  await sleep(1500);
  ok('independent guest is not moved', (await B.S()).cur === soloAt && soloAt !== '107', `${soloAt} ${(await B.S()).cur}`);
  ok('independent browsing changes nothing in the party', room.selection.post.id === '107');
  await pb.click('#follow');
  ok('Rejoin host jumps to the latest host post', await until(async () => (await B.S()).cur === '107', 8000), JSON.stringify(await B.S()));

  // --- multi-video post: media position travels with the selection
  await A.key('ArrowUp'); // 106
  await A.key('ArrowUp'); // 105 repeat? going back never skips
  await sleep(200);
  // jump the host to 103 directly with its own viewer
  await A.viewer('103');
  await until(async () => room.selection?.post.id === '103', 8000);
  ok('media index published for multi-video post', JSON.stringify(room.selection?.post.media) === '{"index":1,"count":2}', JSON.stringify(room.selection));
  pa = await until(async () => { const f = await A.panel(); return f && !f.isDetached() && f !== pa && f; });
  ok('host panel comes back after reload', !!pa);
  ok('host reload keeps hosting', (await A.S()).state === 'live' || await until(async () => (await A.S()).state === 'live'));
  ok('guest told which video', await until(async () => /video 2 of 2/.test(await B.toasts()), 8000), await B.toasts());

  // --- guest refresh: resumes, lands on the host post again
  await B.page.reload();
  ok('guest reload: resumes and follows', await until(async () => { const v = await B.S(); return v.cur === '103' && v.state === 'live'; }, 10000), JSON.stringify(await B.S()));

  // --- temporary disconnect: chat sent while offline is delivered once
  const pb2 = await B.panel();
  const ben = [...room.members.values()].find((m) => m.name === 'Ben');
  ben.ws.terminate();
  await pb2.evaluate(() => {}); // panel alive
  ok('guest reconnects after a dropped link', await until(async () => [...room.members.values()].find((m) => m.name === 'Ben')?.ws, 8000));
  await pb2.fill('#text', 'after reconnect');
  await pb2.press('#text', 'Enter');
  ok('message after reconnect delivered once', await until(async () => ((await pa.textContent('#chat')).match(/after reconnect/g) ?? []).length === 1));

  // --- host removes the guest; old credential and invite stop working
  const benId = [...room.members.values()].find((m) => m.name === 'Ben').id;
  const benCred = null; // the credential never leaves B's background; checked in relay tests
  await pa.evaluate(() => { document.getElementById('peopleBox').open = true; });
  await pa.click(`#people li:has-text("Ben") button.danger`);
  ok('removed guest is told', await until(async () => /removed by the host/i.test(await pb2.textContent('#overText'))), await pb2.textContent('#overText'));
  ok('removed guest leaves party mode in the page', await until(async () => (await B.S()).state === ''));
  ok('removed guest no longer a member', !room.members.has(benId) && room.revoked.has(benId) && benCred === null);
  const newCode = await until(async () => { const c = await pa.inputValue('#inviteCode'); return c !== code && c; });
  ok('invite rotated after removal', !!newCode);
  await pb2.click('#dismiss');
  await pb2.fill('#name', 'Ben');
  await pb2.fill('#code', code);
  await pb2.click('#join');
  ok('old invite refused', await until(async () => /not valid/.test(await pb2.textContent('#overText') + await pb2.textContent('#notice'))));

  // --- host ends: everyone is told
  await pb2.click('#dismiss').catch(() => {});
  await pb2.fill('#code', newCode);
  await pb2.click('#join');
  await until(async () => (await B.S()).state === 'live', 8000);
  await pa.click('#leave');
  ok('host end → guest sees the party ended', await until(async () => /ended the party/.test(await pb2.textContent('#overText'))), await pb2.textContent('#overText'));
  ok('room gone from relay (chat deleted)', relay.rooms.size === 0);

  // --- host disconnect: grace, then end
  await pb2.click('#dismiss');
  await pa.click('#dismiss');
  await pa.click('#create');
  const code3 = await until(async () => { const c = await pa.inputValue('#inviteCode'); return c && c !== newCode && c; });
  await until(async () => !(await pb2.isHidden('#join')));
  await pb2.fill('#code', code3);
  await pb2.click('#join');
  ok('guest joins a new party', await until(async () => (await B.S()).state === 'live', 8000), (await pb2.textContent('body')).replace(/\s+/g, ' ').slice(0, 400) + JSON.stringify(await B.S()));
  const room3 = [...relay.rooms.values()].find((r) => [...r.members.values()].some((m) => m.name === 'Ben'));
  await A.ctx.close(); // host browser gone
  ok('guest sees host reconnecting countdown', await until(async () => /Host disconnected/.test(await pb2.textContent('#openNote')), 5000), await pb2.textContent('#openNote'));
  ok('party ends when host does not return', await until(async () => /didn’t come back/.test(await pb2.textContent('#overText')), 8000));
  ok('relay room cleared', !relay.rooms.has(room3.id));

  // --- power off stays usable for the guest (regression)
  await B.key('Shift+X');
  await sleep(300);
  ok('Shift+X powers the controls off', await B.page.evaluate(() => JSON.parse(localStorage.getItem('x-scroll-mode:settings')).off === true));
  await B.key('Shift+X');

  const errs = [...A.logs, ...B.logs].filter((l) => /PAGEERROR|Tick failed/.test(l));
  ok('no page errors', errs.length === 0, errs.join('\n'));
  obs.close();
  await B.ctx.close();
  await relay.close();
  console.log(failed ? `${failed} FAILED` : 'ALL PASS');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
