import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import WebSocket from 'ws';
import { createRelay, validPost, cleanText, CODES } from '../server.js';

const ORIGIN = 'chrome-extension://abcdefghijklmnop';
let relay;
let url;

before(async () => {
  relay = createRelay({ hostGrace: 300, memberGrace: 300, chatBurst: 3, chatRate: 0.001, createPerMinute: 1000 });
  url = `ws://127.0.0.1:${await relay.listen(0)}`;
});
after(() => relay.close());

// A test client: queues every message, `next(t)` waits for the next of a type.
function client(origin = ORIGIN) {
  const ws = new WebSocket(url, { origin });
  const inbox = [];
  const waiters = [];
  let closed = null;
  ws.on('message', (d) => {
    const m = JSON.parse(String(d));
    const i = waiters.findIndex((w) => w.t === m.t);
    if (i >= 0) waiters.splice(i, 1)[0].resolve(m);
    else inbox.push(m);
  });
  const closedP = new Promise((r) => ws.on('close', (code) => { closed = code; r(code); }));
  const opened = new Promise((r, j) => { ws.on('open', r); ws.on('error', j); });
  return {
    ws,
    inbox,
    get closed() { return closed; },
    closedP,
    async send(m) { await opened; ws.send(JSON.stringify({ v: 1, ...m })); },
    next(t, ms = 1000) {
      const i = inbox.findIndex((m) => m.t === t);
      if (i >= 0) return Promise.resolve(inbox.splice(i, 1)[0]);
      return new Promise((resolve, reject) => {
        const w = { t, resolve };
        waiters.push(w);
        setTimeout(() => { const k = waiters.indexOf(w); if (k >= 0) { waiters.splice(k, 1); reject(new Error(`no ${t}`)); } }, ms);
      });
    },
    drain(t) { for (let i = inbox.length - 1; i >= 0; i--) if (inbox[i].t === t) inbox.splice(i, 1); },
    close() { ws.close(); return closedP; },
  };
}

async function party() {
  const host = client();
  await host.send({ t: 'hello', op: 'create', name: 'Host' });
  const w = await host.next('welcome');
  return { host, w, room: w.room, invite: w.invite.secret };
}
async function join(room, invite, name = 'Peer') {
  const c = client();
  await c.send({ t: 'hello', op: 'join', room, invite, name });
  return { c, w: await c.next('welcome') };
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const POST = { id: '1234567890123456789', user: 'someone' };

test('validation: posts and text', () => {
  assert.deepEqual(validPost(POST), POST);
  assert.equal(validPost({ id: '12a', user: 'x' }), null);
  assert.equal(validPost({ id: '1', user: '../evil' }), null);
  assert.equal(validPost({ id: '1', user: 'a_very_long_handle_x' }), null);
  assert.equal(validPost({ id: '1'.repeat(21), user: 'x' }), null);
  assert.deepEqual(validPost({ id: '1', user: 'x', media: { index: 1, count: 2 } }), { id: '1', user: 'x', media: { index: 1, count: 2 } });
  assert.equal(validPost({ id: '1', user: 'x', media: { index: 2, count: 2 } }), null);
  assert.equal(validPost({ id: '1', user: 'x', extra: 'kept?' }).extra, undefined);
  assert.equal(cleanText('  a‮b\n\tc  ', 10), 'a b c');
  assert.equal(cleanText('x'.repeat(50), 32).length, 32);
  assert.equal(cleanText(42, 5), '');
});

test('origin is checked (web pages are refused)', async () => {
  const c = client('https://evil.example');
  assert.equal(await c.closedP, CODES.origin);
});

test('create, join, roles come from the server', async () => {
  const { host, w, room, invite } = await party();
  assert.equal(w.you.role, 'host');
  assert.ok(w.cred && w.invite.secret && w.invite.expires > Date.now());
  const { c, w: pw } = await join(room, invite);
  assert.equal(pw.you.role, 'peer');
  assert.equal(pw.cred.length >= 32, true);
  assert.equal(pw.invite, undefined, 'peers never see the invite');
  const p = await host.next('presence');
  assert.equal(p.members.length, 2);
  // a peer claiming host in its messages gains nothing
  await c.send({ t: 'select', hseq: 1, post: POST, role: 'host' });
  assert.equal((await c.next('error')).code, 'forbidden');
  await c.send({ t: 'kick', member: w.you.id });
  assert.equal((await c.next('error')).code, 'forbidden');
  await c.send({ t: 'invite' });
  assert.equal((await c.next('error')).code, 'forbidden');
  host.close(); c.close();
});

test('bad invites and unknown rooms', async () => {
  const { host, room } = await party();
  const a = client();
  await a.send({ t: 'hello', op: 'join', room, invite: 'wrongwrongwrong', name: 'x' });
  assert.equal((await a.next('error')).code, 'invite');
  const b = client();
  await b.send({ t: 'hello', op: 'join', room: 'nosuchroom123', invite: 'wrongwrongwrong', name: 'x' });
  assert.equal((await b.next('error')).code, 'notFound');
  const c = client();
  await c.send({ t: 'hello', op: 'create', name: 'x', v: 2 });
  assert.equal((await c.next('error')).code, 'version');
  host.close();
});

test('expired invite is refused', async () => {
  const { host, room, invite } = await party();
  relay.rooms.get(room).inviteExpires = Date.now() - 1;
  const a = client();
  await a.send({ t: 'hello', op: 'join', room, invite, name: 'x' });
  assert.equal((await a.next('error')).msg, 'Invite expired');
  host.close();
});

test('participant limit is enforced', async () => {
  const { host, room, invite } = await party();
  const peers = [];
  for (let i = 0; i < 7; i++) peers.push((await join(room, invite, `p${i}`)).c);
  const extra = client();
  await extra.send({ t: 'hello', op: 'join', room, invite, name: 'eighth' });
  assert.equal((await extra.next('error')).code, 'full');
  assert.equal(await extra.closedP, CODES.full);
  host.close(); peers.forEach((p) => p.close());
});

test('selection order: monotonic revs, stale host seqs dropped, snapshot for late join', async () => {
  const { host, room, invite } = await party();
  const { c } = await join(room, invite);
  for (const [hseq, id] of [[1, '1'], [3, '3'], [2, '2'], [3, '33']]) await host.send({ t: 'select', hseq, post: { id, user: 'a' } });
  const s1 = await c.next('selection');
  const s3 = await c.next('selection');
  assert.equal(s1.post.id, '1');
  assert.equal(s3.post.id, '3');
  assert.ok(s3.rev > s1.rev);
  await assert.rejects(c.next('selection', 200), 'hseq 2 and repeated 3 are dropped');
  // late join sees the current selection
  const late = await join(room, invite, 'Late');
  assert.equal(late.w.snapshot.selection.post.id, '3');
  // invalid posts are refused, nothing broadcast
  await host.send({ t: 'select', hseq: 9, post: { id: '9', user: 'a/b' } });
  assert.equal((await host.next('error')).code, 'bad');
  host.close(); c.close(); late.c.close();
});

test('resume: replaces the old connection, which then cannot speak', async () => {
  const { host, w, room, invite } = await party();
  const { c } = await join(room, invite);
  const h2 = client();
  await h2.send({ t: 'hello', op: 'resume', room, member: w.you.id, cred: w.cred });
  const w2 = await h2.next('welcome');
  assert.equal(w2.you.role, 'host');
  assert.equal(await host.closedP, CODES.replaced);
  await h2.send({ t: 'select', hseq: 5, post: POST });
  assert.equal((await c.next('selection')).post.id, POST.id);
  // wrong credential
  const bad = client();
  await bad.send({ t: 'hello', op: 'resume', room, member: w.you.id, cred: 'x'.repeat(32) });
  assert.equal((await bad.next('error')).code, 'gone');
  h2.close(); c.close();
});

test('host disconnect: grace period, then the party ends', async () => {
  const { host, room, invite } = await party();
  const { c } = await join(room, invite);
  c.drain('presence');
  host.ws.terminate();
  const p = await c.next('presence');
  assert.equal(p.host.online, false);
  assert.ok(p.host.graceUntil > Date.now());
  const e = await c.next('ended', 1000);
  assert.equal(e.reason, 'host-gone');
  assert.equal(await c.closedP, CODES.ended);
  assert.equal(relay.rooms.has(room), false);
});

test('host returns inside the grace period: party continues', async () => {
  const { host, w, room, invite } = await party();
  const { c } = await join(room, invite);
  host.ws.terminate();
  await sleep(100);
  const h2 = client();
  await h2.send({ t: 'hello', op: 'resume', room, member: w.you.id, cred: w.cred });
  await h2.next('welcome');
  await sleep(400);
  assert.equal(relay.rooms.has(room), true);
  c.drain('presence');
  h2.close(); c.close();
});

test('peer reconnects with its credential and gets the snapshot', async () => {
  const { host, room, invite } = await party();
  const { c, w } = await join(room, invite);
  await host.send({ t: 'select', hseq: 1, post: POST });
  await c.close();
  const again = client();
  await again.send({ t: 'hello', op: 'resume', room, member: w.you.id, cred: w.cred });
  const w2 = await again.next('welcome');
  assert.equal(w2.snapshot.selection.post.id, POST.id);
  assert.equal(w2.you.role, 'peer');
  host.close(); again.close();
});

test('kick: revoked credential cannot reconnect, old invite is dead', async () => {
  const { host, room, invite } = await party();
  const { c, w } = await join(room, invite, 'Bad');
  await host.send({ t: 'kick', member: w.you.id });
  assert.equal((await c.next('error')).code, 'kicked');
  assert.equal(await c.closedP, CODES.kicked);
  const fresh = await host.next('invite');
  assert.notEqual(fresh.invite.secret, invite);
  const back = client();
  await back.send({ t: 'hello', op: 'resume', room, member: w.you.id, cred: w.cred });
  assert.equal((await back.next('error')).code, 'kicked');
  const viaOld = client();
  await viaOld.send({ t: 'hello', op: 'join', room, invite, name: 'Bad' });
  assert.equal((await viaOld.next('error')).code, 'invite');
  const viaNew = await join(room, fresh.invite.secret, 'Good');
  assert.equal(viaNew.w.you.role, 'peer');
  host.close(); viaNew.c.close();
});

test('chat: server ids and order, dedupe on retry, length and rate limits, safe text', async () => {
  const { host, room, invite } = await party();
  const { c } = await join(room, invite);
  await c.send({ t: 'chat', cid: 'abcdefgh1', text: 'hi <b>there</b>' });
  const m1 = (await host.next('chat')).msg;
  assert.equal(m1.text, 'hi <b>there</b>', 'stored as text; clients render with textContent');
  assert.equal(m1.name, 'Peer');
  assert.equal(m1.role, 'peer');
  assert.ok(m1.at > 0 && m1.id === 1);
  await c.send({ t: 'chat', cid: 'abcdefgh1', text: 'hi <b>there</b>' });
  const dup = await c.next('chat');
  c.drain('chat');
  assert.equal(dup.msg.id, 1);
  await assert.rejects(host.next('chat', 200), 'retry is not repeated to others');
  await c.send({ t: 'chat', cid: 'abcdefgh2', text: 'y'.repeat(2000) });
  assert.equal((await host.next('chat')).msg.text.length, 500);
  await c.send({ t: 'chat', cid: 'abcdefgh3', text: 'three' });
  await host.next('chat');
  await c.send({ t: 'chat', cid: 'abcdefgh4', text: 'four' });
  assert.equal((await c.next('error')).code, 'slow');
  await c.send({ t: 'chat', cid: 'bad id!', text: 'x' });
  assert.equal((await c.next('error')).code, 'bad');
  // history in a late snapshot, then gone with the room
  const late = await join(room, invite, 'Late');
  assert.deepEqual(late.w.snapshot.chat.map((m) => m.id), [1, 2, 3]);
  await host.send({ t: 'leave' });
  assert.equal((await c.next('ended')).reason, 'host-ended');
  assert.equal(relay.rooms.has(room), false);
});

test('peer leave frees the seat; credential no longer works', async () => {
  const { host, room, invite } = await party();
  const { c, w } = await join(room, invite);
  await sleep(50);
  host.drain('presence');
  await c.send({ t: 'leave' });
  const p = await host.next('presence');
  assert.equal(p.members.length, 1);
  const back = client();
  await back.send({ t: 'hello', op: 'resume', room, member: w.you.id, cred: w.cred });
  assert.equal((await back.next('error')).code, 'gone');
  host.close();
});

test('offline peer loses its seat after the grace period', async () => {
  const { host, room, invite } = await party();
  const { c } = await join(room, invite);
  c.ws.terminate();
  await sleep(450);
  assert.equal(relay.rooms.get(room).members.size, 1);
  host.close();
});

test('junk frames close the connection', async () => {
  const a = client();
  await a.send({ t: 'select', hseq: 1, post: POST });
  assert.equal((await a.next('error')).code, 'bad');
  const b = client();
  await new Promise((r) => b.ws.on('open', r));
  b.ws.send('not json');
  assert.equal(await b.closedP, CODES.bad);
  const big = client();
  await new Promise((r) => big.ws.on('open', r));
  big.ws.send('x'.repeat(10000));
  assert.equal(await big.closedP, 1009);
});

test('message flood is cut off', async () => {
  const { host } = await party();
  for (let i = 0; i < 60; i++) await host.send({ t: 'ping' });
  assert.equal(await host.closedP, CODES.rate);
});
