// Watch-party relay for Vibe Scroll for X.
// Rooms live in memory only: a restart ends every party. The relay is the
// authority on membership and roles; clients never name their own role.
// Protocol: JSON text frames, `v: 1`. See docs/PARTY.md.
import { createServer } from 'node:http';
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { WebSocketServer } from 'ws';

export const PROTOCOL = 1;

export const DEFAULTS = {
  maxMembers: 8, // host included
  nameMax: 32,
  chatMax: 500,
  historyMax: 200,
  inviteTtl: 6 * 3600e3,
  roomTtl: 12 * 3600e3,
  hostGrace: 60e3, // host offline this long ends the party
  memberGrace: 10 * 60e3, // a peer offline this long loses its seat
  helloTimeout: 10e3,
  frameMax: 4096,
  msgBurst: 40, // per connection, refilled at msgRate per second
  msgRate: 4,
  chatBurst: 5, // per member, refilled at chatRate per second
  chatRate: 0.5,
  createPerMinute: 10, // per IP
  origins: ['chrome-extension://*', 'moz-extension://*'],
};

// Close codes sent with the final error.
export const CODES = {
  ended: 4000, replaced: 4001, kicked: 4003, notFound: 4004, gone: 4005, rate: 4008, full: 4009, bad: 4010, invite: 4011, version: 4012, origin: 4013,
};

const POST_ID = /^\d{1,20}$/;
const HANDLE = /^\w{1,15}$/;
const TOKEN = /^[A-Za-z0-9_-]{8,64}$/;
const CID = /^[A-Za-z0-9_-]{8,32}$/;

const token = (bytes) => randomBytes(bytes).toString('base64url');
const hash = (s) => createHash('sha256').update(String(s)).digest();
const sameHash = (a, b) => a.length === b.length && timingSafeEqual(a, b);

// Display names and chat: no control or bidi-override characters, one line.
const CONTROL = /[\u0000-\u001f\u007f-\u009f​-‏‪-‮⁦-⁩﻿]/g;
export function cleanText(s, max) {
  if (typeof s !== 'string') return '';
  return Array.from(s.replace(CONTROL, ' ').replace(/\s+/g, ' ').trim()).slice(0, max).join('');
}

// A selected post: digits-only id, a real handle, optional media position.
export function validPost(p) {
  if (!p || typeof p !== 'object') return null;
  if (typeof p.id !== 'string' || !POST_ID.test(p.id)) return null;
  if (typeof p.user !== 'string' || !HANDLE.test(p.user)) return null;
  const out = { id: p.id, user: p.user };
  if (p.media != null) {
    const m = p.media;
    if (!m || !Number.isInteger(m.index) || !Number.isInteger(m.count) || m.count < 1 || m.count > 4 || m.index < 0 || m.index >= m.count) return null;
    out.media = { index: m.index, count: m.count };
  }
  return out;
}

class Bucket {
  constructor(burst, rate) { this.burst = burst; this.rate = rate; this.n = burst; this.t = Date.now(); }
  take() {
    const now = Date.now();
    this.n = Math.min(this.burst, this.n + ((now - this.t) / 1000) * this.rate);
    this.t = now;
    if (this.n < 1) return false;
    this.n -= 1;
    return true;
  }
}

function originAllowed(origin, patterns) {
  if (!origin) return false;
  return patterns.some((p) => (p.endsWith('*') ? origin.startsWith(p.slice(0, -1)) : origin === p));
}

export function createRelay(options = {}) {
  const cfg = { ...DEFAULTS, ...options };
  const rooms = new Map();
  const bound = new WeakMap(); // ws -> { room, member }
  const creates = new Map(); // ip -> [timestamps]

  const send = (ws, msg) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify({ v: PROTOCOL, ...msg })); };
  const fail = (ws, code, msg) => { send(ws, { t: 'error', code, msg }); ws.close(CODES[code] ?? CODES.bad, code); };

  const memberView = (m) => ({ id: m.id, name: m.name, role: m.role, online: !!m.ws });
  const presence = (room) => ({
    ver: room.ver,
    members: [...room.members.values()].map(memberView),
    host: { id: room.hostId, online: !!room.members.get(room.hostId)?.ws, graceUntil: room.graceUntil },
  });
  const broadcast = (room, msg) => { for (const m of room.members.values()) send(m.ws, msg); };
  const bump = (room) => ++room.ver;

  function snapshot(room) {
    return {
      ...presence(room),
      selection: room.selection,
      chat: room.chat,
      limits: { maxMembers: cfg.maxMembers, chatMax: cfg.chatMax, nameMax: cfg.nameMax },
    };
  }

  function endRoom(room, reason) {
    if (room.ended) return;
    room.ended = true;
    clearTimeout(room.graceTimer);
    for (const m of room.members.values()) {
      clearTimeout(m.goneTimer);
      if (m.ws) { send(m.ws, { t: 'ended', reason }); m.ws.close(CODES.ended, 'ended'); }
    }
    rooms.delete(room.id); // chat history goes with it
  }

  function newInvite(room) {
    const secret = token(18);
    room.inviteHash = hash(secret);
    room.inviteExpires = Date.now() + cfg.inviteTtl;
    return { secret, expires: room.inviteExpires };
  }

  function addMember(room, name, role) {
    const cred = token(24);
    let id;
    do id = token(6); while (room.members.has(id));
    const m = { id, name, role, credHash: hash(cred), ws: null, cids: new Map(), chat: new Bucket(cfg.chatBurst, cfg.chatRate), goneTimer: null };
    room.members.set(id, m);
    return { m, cred };
  }

  function bind(ws, room, m) {
    clearTimeout(m.goneTimer);
    if (m.ws && m.ws !== ws) fail(m.ws, 'replaced', 'Signed in from another connection');
    m.ws = ws;
    bound.set(ws, { room, member: m });
    if (m.role === 'host') { clearTimeout(room.graceTimer); room.graceUntil = null; }
    bump(room);
  }

  function unbind(ws) {
    const b = bound.get(ws);
    bound.delete(ws);
    if (!b) return;
    const { room, member: m } = b;
    if (m.ws !== ws || room.ended) return; // already replaced or ended
    m.ws = null;
    bump(room);
    if (m.role === 'host') {
      room.graceUntil = Date.now() + cfg.hostGrace;
      room.graceTimer = setTimeout(() => endRoom(room, 'host-gone'), cfg.hostGrace);
    } else {
      m.goneTimer = setTimeout(() => {
        if (m.ws || room.ended) return;
        room.members.delete(m.id);
        bump(room);
        broadcast(room, { t: 'presence', ...presence(room) });
      }, cfg.memberGrace);
    }
    broadcast(room, { t: 'presence', ...presence(room) });
  }

  function hello(ws, msg, ip) {
    if (msg.v !== PROTOCOL) return fail(ws, 'version', `Protocol ${PROTOCOL} only`);
    if (msg.op === 'create') {
      const name = cleanText(msg.name, cfg.nameMax);
      if (!name) return fail(ws, 'bad', 'Name required');
      const now = Date.now();
      const recent = (creates.get(ip) ?? []).filter((t) => now - t < 60e3);
      if (recent.length >= cfg.createPerMinute) return fail(ws, 'rate', 'Too many parties');
      recent.push(now);
      creates.set(ip, recent);
      let id;
      do id = token(12); while (rooms.has(id));
      const room = { id, created: now, ver: 0, members: new Map(), hostId: null, selection: null, hseq: 0, chat: [], chatSeq: 0, graceTimer: null, graceUntil: null, ended: false, revoked: new Set() };
      rooms.set(id, room);
      const invite = newInvite(room);
      const { m, cred } = addMember(room, name, 'host');
      room.hostId = m.id;
      bind(ws, room, m);
      send(ws, { t: 'welcome', room: id, you: { id: m.id, role: m.role, name }, cred, invite, snapshot: snapshot(room) });
      return;
    }
    const room = typeof msg.room === 'string' && TOKEN.test(msg.room) ? rooms.get(msg.room) : null;
    if (!room || room.ended) return fail(ws, 'notFound', 'Party not found or ended');
    if (msg.op === 'join') {
      if (typeof msg.invite !== 'string' || !TOKEN.test(msg.invite) || !sameHash(hash(msg.invite), room.inviteHash)) return fail(ws, 'invite', 'Invite not valid');
      if (Date.now() > room.inviteExpires) return fail(ws, 'invite', 'Invite expired');
      const name = cleanText(msg.name, cfg.nameMax);
      if (!name) return fail(ws, 'bad', 'Name required');
      if (room.members.size >= cfg.maxMembers) return fail(ws, 'full', `Party is full (${cfg.maxMembers})`);
      const { m, cred } = addMember(room, name, 'peer');
      bind(ws, room, m);
      send(ws, { t: 'welcome', room: room.id, you: { id: m.id, role: m.role, name }, cred, snapshot: snapshot(room) });
      broadcast(room, { t: 'presence', ...presence(room) });
      return;
    }
    if (msg.op === 'resume') {
      const m = typeof msg.member === 'string' ? room.members.get(msg.member) : null;
      // A removed member's credential is gone with it: it never matches again.
      if (!m || typeof msg.cred !== 'string' || !sameHash(hash(msg.cred), m.credHash)) {
        return room.revoked.has(msg.member) ? fail(ws, 'kicked', 'Removed by the host') : fail(ws, 'gone', 'No longer in this party');
      }
      bind(ws, room, m);
      send(ws, { t: 'welcome', room: room.id, you: { id: m.id, role: m.role, name: m.name }, resumed: true, snapshot: snapshot(room) });
      broadcast(room, { t: 'presence', ...presence(room) });
      return;
    }
    fail(ws, 'bad', 'Unknown hello');
  }

  function removeMember(room, m, notice) {
    clearTimeout(m.goneTimer);
    room.members.delete(m.id);
    m.credHash = Buffer.alloc(32); // never matches a sha256 of real input
    if (m.ws) { const ws = m.ws; m.ws = null; bound.delete(ws); notice ? fail(ws, 'kicked', notice) : ws.close(CODES.ended, 'left'); }
    bump(room);
    broadcast(room, { t: 'presence', ...presence(room) });
  }

  function onMessage(ws, msg) {
    const b = bound.get(ws);
    if (!b) return fail(ws, 'bad', 'Say hello first');
    const { room, member: m } = b;
    // Only the member's current connection speaks for it.
    if (room.ended || m.ws !== ws || room.members.get(m.id) !== m) return fail(ws, 'replaced', 'Stale connection');
    const host = m.role === 'host' && room.hostId === m.id;
    switch (msg.t) {
      case 'ping': return send(ws, { t: 'pong' });
      case 'select': {
        if (!host) return send(ws, { t: 'error', code: 'forbidden', msg: 'Only the host selects' });
        const post = validPost(msg.post);
        if (!post || !Number.isSafeInteger(msg.hseq)) return send(ws, { t: 'error', code: 'bad', msg: 'Bad selection' });
        if (msg.hseq <= room.hseq) return; // stale or repeated
        room.hseq = msg.hseq;
        room.selection = { rev: bump(room), post, at: Date.now() };
        return broadcast(room, { t: 'selection', ...room.selection, hseq: msg.hseq });
      }
      case 'chat': {
        if (typeof msg.cid !== 'string' || !CID.test(msg.cid)) return send(ws, { t: 'error', code: 'bad', msg: 'Bad message id' });
        const known = m.cids.get(msg.cid);
        if (known) return send(ws, { t: 'chat', msg: known, dup: true }); // a retry: ack, don't repeat
        const text = cleanText(msg.text, cfg.chatMax);
        if (!text) return;
        if (!m.chat.take()) return send(ws, { t: 'error', code: 'slow', msg: 'Slow down', cid: msg.cid });
        const out = { id: ++room.chatSeq, from: m.id, name: m.name, role: m.role, text, at: Date.now(), cid: msg.cid };
        m.cids.set(msg.cid, out);
        if (m.cids.size > 100) m.cids.delete(m.cids.keys().next().value);
        room.chat.push(out);
        if (room.chat.length > cfg.historyMax) room.chat.shift();
        return broadcast(room, { t: 'chat', msg: out });
      }
      case 'kick': {
        if (!host) return send(ws, { t: 'error', code: 'forbidden', msg: 'Only the host removes people' });
        const target = typeof msg.member === 'string' ? room.members.get(msg.member) : null;
        if (!target || target === m) return;
        room.revoked.add(target.id);
        removeMember(room, target, 'Removed by the host');
        // The old invite would let them straight back in.
        const invite = newInvite(room);
        return send(ws, { t: 'invite', invite });
      }
      case 'invite': {
        if (!host) return send(ws, { t: 'error', code: 'forbidden', msg: 'Only the host invites' });
        return send(ws, { t: 'invite', invite: newInvite(room) });
      }
      case 'leave':
        if (host) return endRoom(room, 'host-ended');
        return removeMember(room, m, null);
      default:
        return send(ws, { t: 'error', code: 'bad', msg: 'Unknown message' });
    }
  }

  const http = createServer((req, res) => {
    res.writeHead(req.url === '/' ? 200 : 404, { 'content-type': 'text/plain' });
    res.end(req.url === '/' ? 'ok\n' : '');
  });
  const wss = new WebSocketServer({ server: http, maxPayload: cfg.frameMax });

  wss.on('connection', (ws, req) => {
    if (!originAllowed(req.headers.origin, cfg.origins)) return fail(ws, 'origin', 'Origin not allowed');
    const ip = req.socket.remoteAddress ?? '';
    const bucket = new Bucket(cfg.msgBurst, cfg.msgRate);
    const helloTimer = setTimeout(() => { if (!bound.has(ws)) fail(ws, 'bad', 'No hello'); }, cfg.helloTimeout);
    ws.on('message', (data, isBinary) => {
      if (!bucket.take()) return fail(ws, 'rate', 'Too many messages');
      let msg;
      try { msg = isBinary ? null : JSON.parse(String(data)); } catch { msg = null; }
      if (!msg || typeof msg !== 'object' || Array.isArray(msg)) return fail(ws, 'bad', 'Not JSON');
      if (msg.t === 'hello') {
        if (bound.has(ws)) return fail(ws, 'bad', 'Already joined');
        clearTimeout(helloTimer);
        return hello(ws, msg, ip);
      }
      onMessage(ws, msg);
    });
    ws.on('close', () => { clearTimeout(helloTimer); unbind(ws); });
    ws.on('error', () => {});
  });

  // Expire old rooms and invites' rate records.
  const sweep = setInterval(() => {
    const now = Date.now();
    for (const room of rooms.values()) if (now - room.created > cfg.roomTtl) endRoom(room, 'expired');
    for (const [ip, ts] of creates) if (!ts.some((t) => now - t < 60e3)) creates.delete(ip);
  }, 60e3);
  sweep.unref();

  return {
    rooms,
    listen(port = 8787, host = '127.0.0.1') {
      return new Promise((resolve) => http.listen(port, host, () => resolve(http.address().port)));
    },
    close() {
      clearInterval(sweep);
      for (const room of [...rooms.values()]) endRoom(room, 'shutdown');
      return new Promise((resolve) => { wss.close(); http.close(() => resolve()); });
    },
  };
}

// Run directly: PORT, HOST and ALLOWED_ORIGINS from the environment.
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const origins = process.env.ALLOWED_ORIGINS?.split(',').map((s) => s.trim()).filter(Boolean);
  const relay = createRelay(origins?.length ? { origins } : {});
  const port = await relay.listen(Number(process.env.PORT) || 8787, process.env.HOST || '127.0.0.1');
  console.log(`relay listening on ${process.env.HOST || '127.0.0.1'}:${port}`);
  for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => relay.close().then(() => process.exit(0)));
}
