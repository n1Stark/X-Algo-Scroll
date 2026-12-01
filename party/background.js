// Watch party, background. Holds the relay connection and the party
// credentials; nothing here reaches the x.com page except post ids and
// on/off states (through the bridge script). Runs as a service worker in
// Chromium and as an event page in Firefox: either may be stopped when idle,
// so the party lives in storage.session and is resumed on wake.
if (typeof importScripts === 'function' && !globalThis.XVSParty) importScripts('common.js');
const api = globalThis.browser ?? globalThis.chrome;
const { PROTOCOL, DEFAULT_RELAY, NAME_MAX, CHAT_MAX, validRelay, makeInvite, parseInvite, validPost, randomId } = globalThis.XVSParty;

const KEY = 'party';
const RECONNECT_FOR = 120e3; // give up reconnecting after this long
const BEAT = 20e3; // keeps a Chromium service worker alive (116+) and spots dead links
// Close codes after which reconnecting cannot help.
const FINAL = {
  4000: 'The party ended', 4003: 'You were removed by the host', 4004: 'Party not found or already ended', 4005: 'You are no longer in this party',
  4009: 'The party is full', 4010: 'The relay refused the request', 4011: 'This invite is not valid or has expired', 4012: 'Update the extension: the relay speaks a newer protocol', 4013: 'The relay does not accept this browser',
};
const ENDED = { 'host-gone': 'The host didn’t come back', 'host-ended': 'The host ended the party', expired: 'The party expired', shutdown: 'The relay restarted' };

// P: the party as stored (credentials included). Never sent to a content script.
let P = null;
let ws = null;
let op = null; // first hello of a new party: { op: 'create' | 'join', ... }
let retry = { timer: 0, since: 0, n: 0 };
let lastPong = 0;
const view = { status: 'idle', notice: '', members: [], host: null, selection: null, chat: [], opened: null, unread: 0, ver: 0, ended: '' };
const bridges = new Map(); // tabId -> port
const panels = new Map(); // tabId -> Set<port>
const tabs = new Map(); // tabId -> { panel: bool, layout }

let keys = {}; // tabId -> panel key (kept across background restarts)
const ready = api.storage.session.get([KEY, 'keys']).then((r) => {
  P = r?.[KEY] ?? null;
  keys = r?.keys ?? {};
  if (P?.member && P.tabId != null) connect();
});
const save = () => (P ? api.storage.session.set({ [KEY]: P }) : api.storage.session.remove(KEY));
const clean = (s, max) => Array.from(String(s ?? '').replace(/[\u0000-\u001f\u007f-\u009f​-‏‪-‮⁦-⁩﻿]/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, max).join('');

function send(msg) {
  if (ws?.readyState === 1) { ws.send(JSON.stringify({ v: PROTOCOL, ...msg })); return true; }
  return false;
}

function connect() {
  clearTimeout(retry.timer);
  if (ws) { ws.onclose = null; try { ws.close(); } catch { /* already closed */ } }
  if (!P) return;
  view.status = retry.n ? 'reconnecting' : 'connecting';
  publish();
  const sock = new WebSocket(P.relay);
  ws = sock;
  sock.onopen = () => {
    lastPong = Date.now();
    if (op) send({ t: 'hello', ...op });
    else send({ t: 'hello', op: 'resume', room: P.room, member: P.member, cred: P.cred });
  };
  sock.onmessage = (e) => {
    if (sock !== ws) return;
    let msg;
    try { msg = JSON.parse(e.data); } catch { return; }
    if (msg && typeof msg === 'object') onRelay(msg);
  };
  sock.onclose = (e) => {
    if (sock !== ws) return;
    ws = null;
    if (FINAL[e.code]) return finish(e.code === 4000 && view.ended ? view.ended : FINAL[e.code]);
    if (e.code === 4001) return finish('This party was opened in another window');
    if (!P) return;
    if (op) return finish('Couldn’t reach the relay');
    if (!retry.since) retry.since = Date.now();
    if (Date.now() - retry.since > RECONNECT_FOR) { view.status = 'offline'; return publish(); }
    view.status = 'reconnecting';
    publish();
    retry.timer = setTimeout(connect, Math.min(15e3, 1000 * 2 ** retry.n++));
  };
}

setInterval(() => {
  if (!ws || ws.readyState !== 1) return;
  if (Date.now() - lastPong > 2.5 * BEAT) return ws.close(); // dead link: reconnect
  send({ t: 'ping' });
}, BEAT);

function onRelay(msg) {
  switch (msg.t) {
    case 'pong': lastPong = Date.now(); return;
    case 'welcome': {
      lastPong = Date.now();
      const s = msg.snapshot ?? {};
      Object.assign(P, { room: msg.room, member: msg.you?.id, role: msg.you?.role === 'host' ? 'host' : 'peer', name: msg.you?.name ?? P.name });
      if (msg.cred) P.cred = msg.cred;
      if (msg.invite) P.invite = msg.invite;
      if (op?.op === 'join') P.following = true;
      op = null;
      retry = { timer: 0, since: 0, n: 0 };
      Object.assign(view, { status: 'live', notice: '', ended: '', members: s.members ?? [], host: s.host ?? null, ver: s.ver ?? 0, selection: null });
      const known = new Set(view.chat.map((m) => m.id));
      view.chat = [...view.chat, ...(s.chat ?? []).filter((m) => !known.has(m.id))].sort((a, b) => a.id - b.id).slice(-200);
      save();
      // messages sent while offline (the relay drops repeats by id)
      for (const m of P.pending ?? []) send({ t: 'chat', cid: m.cid, text: m.text });
      if (s.selection) takeSelection(s.selection);
      // a host who moved on while offline
      if (P.role === 'host' && P.lastSel && P.lastSel.id !== s.selection?.post?.id) sendSelection(P.lastSel);
      return publish();
    }
    case 'presence':
      if (!Number.isSafeInteger(msg.ver) || msg.ver < view.ver) return;
      Object.assign(view, { ver: msg.ver, members: msg.members ?? [], host: msg.host ?? null });
      return publish();
    case 'selection': return takeSelection(msg);
    case 'chat': {
      const m = msg.msg;
      if (!m || !Number.isSafeInteger(m.id)) return;
      if (P?.pending?.length) { P.pending = P.pending.filter((p) => p.cid !== m.cid || m.from !== P.member); save(); }
      if (!view.chat.some((c) => c.id === m.id)) {
        view.chat.push(m);
        view.chat.sort((a, b) => a.id - b.id);
        if (view.chat.length > 200) view.chat.shift();
        if (m.from !== P?.member && !P?.mutes?.includes(m.from) && !tabs.get(P?.tabId)?.panel) view.unread++;
      }
      return publish();
    }
    case 'invite':
      if (P && msg.invite) { P.invite = msg.invite; save(); }
      return publish();
    case 'error':
      if (msg.code === 'slow' && P?.pending) { P.pending = P.pending.filter((p) => p.cid !== msg.cid); save(); }
      view.notice = typeof msg.msg === 'string' ? msg.msg.slice(0, 120) : 'Error';
      return publish();
    case 'ended':
      return finish(ENDED[msg.reason] ?? 'The party ended');
    default:
  }
}

// Newest host selection wins; older or repeated revisions are dropped.
function takeSelection(sel) {
  const post = validPost(sel?.post);
  if (!post || !Number.isSafeInteger(sel.rev) || (view.selection && sel.rev <= view.selection.rev)) return;
  view.selection = { rev: sel.rev, post };
  if (P?.role === 'peer' && P.following) openOnPage();
  publish();
}
function sendSelection(post) {
  P.hseq = Math.max((P.hseq ?? 0) + 1, Date.now()); // survives a background restart
  P.lastSel = post;
  save();
  send({ t: 'select', hseq: P.hseq, post });
}

function finish(reason) {
  clearTimeout(retry.timer);
  retry = { timer: 0, since: 0, n: 0 };
  if (ws) { ws.onclose = null; try { ws.close(); } catch { /* closed */ } ws = null; }
  P = null;
  op = null;
  save();
  Object.assign(view, { status: 'ended', ended: reason, members: [], host: null, selection: null, chat: [], opened: null, unread: 0, ver: 0 });
  publish();
}

// What the page may know: role and on/off states only.
function pageState(tabId) {
  const bound = P && P.tabId === tabId && P.role;
  return {
    t: 'state',
    role: bound ? P.role : null,
    following: !!(bound && P.following),
    status: bound ? view.status : '',
    unread: bound ? view.unread : 0,
    panel: !!tabs.get(tabId)?.panel,
  };
}
function toPage(msg) {
  if (P?.tabId != null) bridges.get(P.tabId)?.postMessage(msg);
}
// The page follows only while it knows it is following: state first, then the post.
function openOnPage() {
  if (!view.selection || P?.tabId == null) return;
  toPage(pageState(P.tabId));
  toPage({ t: 'open', ...view.selection });
}

// What the panel shows (an extension page: may hold the invite code).
function panelView(tabId) {
  const t = tabs.get(tabId);
  return {
    t: 'view',
    status: view.status,
    notice: view.notice,
    ended: view.ended,
    here: !P || P.tabId === tabId,
    party: P && P.role ? {
      role: P.role,
      me: P.member,
      name: P.name,
      relayHost: new URL(P.relay).host,
      following: !!P.following,
      invite: P.role === 'host' && P.invite ? { code: makeInvite(P.relay, P.room, P.invite.secret, P.invite.expires), expires: P.invite.expires } : null,
      mutes: P.mutes ?? [],
      pending: (P.pending ?? []).map((m) => ({ cid: m.cid, text: m.text })),
    } : null,
    joining: !!op,
    members: view.members,
    host: view.host,
    selection: view.selection,
    opened: view.opened,
    chat: view.chat,
    look: t?.layout?.look ?? 'glass',
    theme: t?.layout?.theme ?? 'dark',
  };
}

let publishQueued = false;
function publish() {
  if (publishQueued) return;
  publishQueued = true;
  queueMicrotask(() => {
    publishQueued = false;
    for (const [tabId, port] of bridges) port.postMessage(pageState(tabId));
    for (const [tabId, set] of panels) for (const port of set) port.postMessage(panelView(tabId));
  });
}

async function fromPanel(tabId, m) {
  await ready;
  switch (m?.t) {
    case 'create':
    case 'join': {
      if (P) return;
      const name = clean(m.name, NAME_MAX);
      if (!name) return note('Pick a display name first');
      let relay;
      if (m.t === 'create') {
        relay = validRelay(m.relay || DEFAULT_RELAY);
        if (!relay) return note('Relay address must be wss://… (or ws://localhost for testing)');
        op = { op: 'create', name };
      } else {
        const inv = parseInvite(m.code);
        if (!inv) return note('That isn’t a party invite');
        if (inv.expires < Date.now()) return note('This invite has expired');
        relay = inv.relay;
        op = { op: 'join', room: inv.room, invite: inv.secret, name };
      }
      await api.storage.local.set({ name, ...(m.t === 'create' ? { relay } : {}) });
      P = { relay, tabId, role: null, name, following: false, hseq: 0, mutes: [], pending: [] };
      Object.assign(view, { chat: [], notice: '', ended: '', selection: null, opened: null, unread: 0, ver: 0 });
      return connect();
    }
    case 'chat': {
      if (!P?.member) return;
      const text = clean(m.text, CHAT_MAX);
      if (!text) return;
      const msg = { cid: randomId(12), text };
      P.pending = [...(P.pending ?? []), msg].slice(-20);
      save();
      send({ t: 'chat', ...msg });
      return publish();
    }
    case 'follow':
      if (P?.role !== 'peer' || P.tabId !== tabId) return;
      P.following = !!m.on;
      save();
      if (P.following) openOnPage();
      return publish();
    case 'kick':
      if (P?.role === 'host' && typeof m.member === 'string') send({ t: 'kick', member: m.member });
      return;
    case 'invite':
      if (P?.role === 'host') send({ t: 'invite' });
      return;
    case 'mute':
      if (!P || typeof m.member !== 'string') return;
      P.mutes = m.on ? [...new Set([...(P.mutes ?? []), m.member])] : (P.mutes ?? []).filter((id) => id !== m.member);
      save();
      return publish();
    case 'leave':
      if (!P) return;
      send({ t: 'leave' });
      return finish(P.role === 'host' ? 'You ended the party' : 'You left the party');
    case 'retry':
      if (P && view.status === 'offline') { retry = { timer: 0, since: 0, n: 0 }; connect(); }
      return;
    case 'dismiss':
      if (!P) { view.status = 'idle'; view.ended = ''; view.notice = ''; publish(); }
      return;
    case 'close':
      return bridges.get(tabId)?.postMessage({ t: 'hide' });
    default:
  }
}
function note(text) { view.notice = text; publish(); }

// The page's reports arrive through the bridge, which has validated them;
// they are still page-originated and never trusted beyond their own type.
async function fromBridge(tabId, m) {
  await ready;
  const bound = P && P.tabId === tabId;
  switch (m?.t) {
    case 'hello':
      if (P?.member && P.tabId == null) { P.tabId = tabId; save(); connect(); } // the party's tab was closed: carry on here
      bridges.get(tabId)?.postMessage(pageState(tabId));
      if (tabs.get(tabId)?.panel) bridges.get(tabId)?.postMessage({ t: 'show' }); // open before a reload
      if (bound && P.role === 'peer' && P.following) openOnPage();
      return;
    case 'sel': {
      const post = validPost(m.post);
      if (!bound || P.role !== 'host' || !post || (P.lastSel?.id === post.id && P.lastSel?.media?.index === post.media?.index)) return;
      return sendSelection(post);
    }
    case 'manual':
      if (bound && P.role === 'peer' && P.following) { P.following = false; save(); publish(); }
      return;
    case 'opened':
      if (bound && Number.isSafeInteger(m.rev) && ['viewer', 'post', 'unavailable'].includes(m.status)) { view.opened = { rev: m.rev, status: m.status }; publish(); }
      return;
    case 'key': { // a fresh key for the panel frame the bridge is about to make
      keys[tabId] = randomId(16);
      api.storage.session.set({ keys });
      return bridges.get(tabId)?.postMessage({ t: 'key', key: keys[tabId] });
    }
    case 'panel': {
      const t = tabs.get(tabId) ?? {};
      t.panel = !!m.open;
      tabs.set(tabId, t);
      if (t.panel && bound) view.unread = 0;
      return publish();
    }
    case 'layout': {
      const t = tabs.get(tabId) ?? {};
      t.layout = { look: m.look === 'minimal' ? 'minimal' : 'glass', theme: m.theme === 'light' ? 'light' : 'dark' };
      tabs.set(tabId, t);
      return publish();
    }
    default:
  }
}

const PANEL_URL = api.runtime.getURL('party/panel.html');
api.runtime.onConnect.addListener((port) => {
  const s = port.sender;
  const tabId = s?.tab?.id;
  if (s?.id !== api.runtime.id || tabId == null) return port.disconnect();
  if (port.name === 'bridge' && /^https:\/\/x\.com\//.test(s.url ?? '') && !s.frameId) {
    bridges.get(tabId)?.disconnect();
    bridges.set(tabId, port);
    port.onMessage.addListener((m) => fromBridge(tabId, m));
    port.onDisconnect.addListener(() => { if (bridges.get(tabId) === port) bridges.delete(tabId); });
  } else if (port.name === 'panel' && (s.url ?? '').split(/[?#]/)[0] === PANEL_URL) {
    // x.com could frame panel.html itself (it is web-accessible) to trick
    // clicks; only the frame our bridge made knows this tab's panel key.
    const key = new URL(s.url).hash.slice(1);
    ready.then(() => {
      if (!key || key !== keys[tabId]) port.disconnect();
      else addPanel(port, tabId);
    });
  } else port.disconnect();
});
async function addPanel(port, tabId) {
  const set = panels.get(tabId) ?? new Set();
  set.add(port);
  panels.set(tabId, set);
  port.onMessage.addListener((m) => fromPanel(tabId, m));
  port.onDisconnect.addListener(() => { set.delete(port); if (!set.size) panels.delete(tabId); });
  const local = await api.storage.local.get(['name', 'relay']);
  port.postMessage({ t: 'defaults', name: local.name ?? '', relay: local.relay ?? DEFAULT_RELAY });
  port.postMessage(panelView(tabId));
}

// Closing the party's tab drops the link without leaving: the relay counts
// it as a disconnect (a host has 60 s), and the next x.com tab picks the
// party up again. Leave and End party are explicit.
api.tabs.onRemoved.addListener((tabId) => {
  tabs.delete(tabId);
  ready.then(() => {
    if (keys[tabId]) { delete keys[tabId]; api.storage.session.set({ keys }); }
    if (P?.tabId !== tabId) return;
    P.tabId = null;
    save();
    clearTimeout(retry.timer);
    if (ws) { ws.onclose = null; try { ws.close(); } catch { /* closed */ } ws = null; }
    view.status = 'away';
    publish();
  });
});

// Toolbar button: show or hide the panel on this tab.
api.action.onClicked.addListener((tab) => bridges.get(tab.id)?.postMessage({ t: 'toggle' }));
