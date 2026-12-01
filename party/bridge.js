// Watch party, bridge (isolated content script on x.com). Passes post ids and
// on/off states between the page code (content.js, MAIN world) and the
// background, and shows the party panel. Page messages can be forged by any
// script on x.com, so each is checked for shape and the host's selection
// against the address bar; none can reach a credential or the relay.
(() => {
  const api = globalThis.browser ?? globalThis.chrome;
  if (!api?.runtime?.id || window.top !== window) return;
  const TAG = 'xvs-party';
  const POST_ID = /^\d{1,20}$/;
  const HANDLE = /^\w{1,15}$/;
  let port = null;
  let state = { t: 'state', role: null, following: false, status: '', unread: 0, panel: false };
  let layout = { drawer: false, look: 'glass', theme: 'dark' };
  let host = null;
  let open = false;

  const down = (msg) => window.postMessage({ [TAG]: 1, dir: 'down', ...msg }, location.origin);
  const toBg = (msg) => { try { port?.postMessage(msg); } catch { /* reconnecting */ } };

  let wait = 1000;
  function connect() {
    try { port = api.runtime.connect({ name: 'bridge' }); } catch { return; } // extension reloaded: stop
    port.onMessage.addListener(fromBg);
    port.onDisconnect.addListener(() => {
      port = null;
      // the background restarts on demand; reconnect wakes it and resumes the party
      setTimeout(connect, wait);
      wait = Math.min(wait * 2, 10e3);
    });
    toBg({ t: 'hello' });
    if (pendingKey) toBg({ t: 'key' });
    if (open) toBg({ t: 'panel', open });
    toBg({ t: 'layout', ...layout });
  }

  function fromBg(m) {
    wait = 1000;
    if (m?.t === 'state') { state = { ...m, panel: open }; down(state); }
    else if (m?.t === 'open') down({ t: 'open', rev: m.rev, post: m.post });
    else if (m?.t === 'key' && typeof m.key === 'string' && pendingKey) { pendingKey(m.key); pendingKey = null; }
    else if (m?.t === 'toggle') show(!open);
    else if (m?.t === 'hide') show(false);
    else if (m?.t === 'show') show(true);
  }

  // A post id and handle only; media position when the post has several videos.
  function post(p) {
    if (!p || typeof p !== 'object' || typeof p.id !== 'string' || !POST_ID.test(p.id) || typeof p.user !== 'string' || !HANDLE.test(p.user)) return null;
    const out = { id: p.id, user: p.user };
    const m = p.media;
    if (m && Number.isInteger(m.index) && Number.isInteger(m.count) && m.count > 1 && m.count <= 4 && m.index >= 0 && m.index < m.count) out.media = { index: m.index, count: m.count };
    return out;
  }

  // Firefox hands a content script the page's window through a wrapper.
  const fromPage = (src) => src === window || (!!window.wrappedJSObject && src === window.wrappedJSObject);
  let budget = 20;
  setInterval(() => { budget = 20; }, 1000);
  window.addEventListener('message', (e) => {
    const d = e.data;
    if (!fromPage(e.source) || e.origin !== location.origin || !d || typeof d !== 'object' || d[TAG] !== 1 || d.dir !== 'up') return;
    if (--budget < 0) return; // a flood is not ours
    switch (d.t) {
      case 'hello': toBg({ t: 'hello' }); down(state); break;
      case 'sel': {
        const p = post(d.post);
        // the address must show that post in the viewer right now
        const q = new URLSearchParams(location.search);
        if (p && state.role === 'host' && /\/mediaViewer\/?$/i.test(location.pathname) && q.get('currentTweet') === p.id) toBg({ t: 'sel', post: p });
        break;
      }
      case 'manual': if (state.role === 'peer' && state.following) toBg({ t: 'manual' }); break;
      case 'opened':
        if (Number.isSafeInteger(d.rev) && ['viewer', 'post', 'unavailable'].includes(d.status)) toBg({ t: 'opened', rev: d.rev, status: d.status });
        break;
      case 'toggle': show(!open); break;
      case 'layout':
        layout = { drawer: d.drawer === true, look: d.look === 'minimal' ? 'minimal' : 'glass', theme: d.theme === 'light' ? 'light' : 'dark' };
        toBg({ t: 'layout', look: layout.look, theme: layout.theme });
        paint();
        break;
      default:
    }
  });

  // The panel: an extension page in an iframe inside a closed shadow root.
  // X's scripts can't read it, and keys, wheel and clicks inside it never
  // reach X or the feed.
  // The frame's address carries a one-time key from the background, so a
  // panel.html framed by anything else on x.com is refused.
  let pendingKey = null;
  let building = false;
  function build() {
    if (building) return;
    building = true;
    pendingKey = (key) => { building = false; make(key); show(open); };
    toBg({ t: 'key' });
  }
  function make(key) {
    host = document.createElement('xvs-party');
    const root = host.attachShadow({ mode: 'closed' });
    const style = document.createElement('style');
    style.textContent = `
      :host { all: initial; position: fixed; z-index: 2147483646; top: 12px; right: 12px; width: min(320px, calc(100vw - 24px)); height: min(560px, calc(100vh - 24px));
        border-radius: 16px; overflow: hidden; transition: right .25s cubic-bezier(.2, .8, .2, 1), opacity .2s; }
      :host([data-look="glass"][data-theme="dark"]) { background: rgba(16, 18, 22, .6); -webkit-backdrop-filter: blur(18px) saturate(1.4); backdrop-filter: blur(18px) saturate(1.4); box-shadow: 0 6px 22px rgba(0, 0, 0, .3); }
      :host([data-look="glass"][data-theme="light"]) { background: rgba(255, 255, 255, .7); -webkit-backdrop-filter: blur(26px) saturate(1.8) brightness(1.08); backdrop-filter: blur(26px) saturate(1.8) brightness(1.08); box-shadow: 0 6px 22px rgba(15, 20, 25, .12); }
      :host([data-look="minimal"]) { background: rgba(0, 0, 0, .74); }
      :host([hidden]) { display: none; }
      iframe { border: 0; width: 100%; height: 100%; display: block; background: transparent; color-scheme: normal; }`;
    const frame = document.createElement('iframe');
    frame.src = `${api.runtime.getURL('party/panel.html')}#${key}`;
    frame.title = 'Watch party';
    frame.setAttribute('allow', 'clipboard-write');
    root.append(style, frame);
    paint();
  }
  function paint() {
    if (!host) return;
    host.dataset.look = layout.look;
    host.dataset.theme = layout.theme;
    host.style.right = layout.drawer ? 'calc(min(380px, 100vw - 24px) + 24px)' : '12px';
  }
  function show(on) {
    open = on;
    if (on && !host) build();
    if (host) {
      if (on && !host.isConnected) document.documentElement.append(host);
      host.hidden = !on;
    }
    state = { ...state, panel: open };
    down(state);
    toBg({ t: 'panel', open });
  }
  // put the panel back if the page drops it
  setInterval(() => { if (open && host && !host.isConnected) document.documentElement.append(host); }, 1000);

  connect();
  down(state);
})();
