// Shared by the background script and the party panel (extension pages only).
(() => {
  const POST_ID = /^\d{1,20}$/;
  const HANDLE = /^\w{1,15}$/;
  const TOKEN = /^[A-Za-z0-9_-]{8,64}$/;

  // A relay address: wss:// anywhere, or ws:// on this computer for testing.
  function validRelay(s) {
    try {
      const u = new URL(String(s).trim());
      const local = u.hostname === 'localhost' || u.hostname === '127.0.0.1' || u.hostname === '[::1]';
      if (u.username || u.password || u.hash || u.search) return null;
      if (u.protocol === 'wss:' || (u.protocol === 'ws:' && local)) return u.href.replace(/\/$/, '');
    } catch { /* not a URL */ }
    return null;
  }

  // Invite code: "xvs1." + base64url JSON { r: relay, i: room, k: secret, e: expiry }.
  // It names the relay so a guest sees where they connect before joining.
  const b64 = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const unb64 = (s) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)));
  function makeInvite(relay, room, secret, expires) {
    return `xvs1.${b64(JSON.stringify({ r: relay, i: room, k: secret, e: expires }))}`;
  }
  function parseInvite(code) {
    const m = /^xvs1\.([A-Za-z0-9_-]{16,600})$/.exec(String(code ?? '').trim());
    if (!m) return null;
    try {
      const o = JSON.parse(unb64(m[1]));
      const relay = validRelay(o?.r);
      if (!relay || !TOKEN.test(o.i ?? '') || !TOKEN.test(o.k ?? '') || !Number.isSafeInteger(o.e)) return null;
      return { relay, room: o.i, secret: o.k, expires: o.e };
    } catch { return null; }
  }

  function validPost(p) {
    if (!p || typeof p !== 'object' || typeof p.id !== 'string' || !POST_ID.test(p.id) || typeof p.user !== 'string' || !HANDLE.test(p.user)) return null;
    const out = { id: p.id, user: p.user };
    const m = p.media;
    if (m && Number.isInteger(m.index) && Number.isInteger(m.count) && m.count > 1 && m.count <= 4 && m.index >= 0 && m.index < m.count) out.media = { index: m.index, count: m.count };
    return out;
  }

  const randomId = (bytes = 12) => {
    const a = crypto.getRandomValues(new Uint8Array(bytes));
    return btoa(String.fromCharCode(...a)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };

  globalThis.XVSParty = Object.freeze({
    PROTOCOL: 1,
    DEFAULT_RELAY: 'ws://localhost:8787',
    NAME_MAX: 32,
    CHAT_MAX: 500,
    validRelay, makeInvite, parseInvite, validPost, randomId,
  });
})();
