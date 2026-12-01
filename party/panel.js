// Watch party panel (extension page in an iframe on x.com). All text from
// the relay is shown with textContent, never parsed as HTML.
(() => {
  const api = globalThis.browser ?? globalThis.chrome;
  const { parseInvite, CHAT_MAX } = globalThis.XVSParty;
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  let v = null;
  let port = null;

  function connect() {
    port = api.runtime.connect({ name: 'panel' });
    port.onMessage.addListener((m) => {
      if (m?.t === 'defaults') {
        if (!$('name').value) $('name').value = m.name ?? '';
        $('relay').value = m.relay ?? '';
        $('relayShown').textContent = hostOf(m.relay);
      } else if (m?.t === 'view') { v = m; render(); }
    });
    port.onDisconnect.addListener(() => setTimeout(connect, 500));
  }
  const send = (m) => port?.postMessage(m);
  const hostOf = (u) => { try { return new URL(u).host; } catch { return ''; } };
  const until = (t) => {
    const min = Math.round((t - Date.now()) / 60e3);
    return min >= 90 ? `${Math.round(min / 60)} h` : `${Math.max(0, min)} min`;
  };
  const clock = (t) => new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  function render() {
    const root = $('root');
    root.dataset.look = v.look;
    root.dataset.theme = v.look === 'minimal' ? 'dark' : v.theme;
    const p = v.party;
    $('start').hidden = !!p || v.status === 'ended' || v.joining;
    $('live').hidden = !p;
    $('over').hidden = !(v.status === 'ended' && !p);
    $('overText').textContent = v.ended || 'The party ended';
    $('notice').textContent = v.notice || (v.joining ? 'Connecting…' : '');
    const st = $('status');
    st.dataset.s = v.status;
    st.textContent = p ? { live: p.role === 'host' ? 'Hosting' : p.following ? 'Following' : 'On your own', connecting: 'Connecting', reconnecting: 'Reconnecting', offline: 'Offline' }[v.status] ?? '' : '';
    if (p && p.role === 'peer' && !p.following && v.status === 'live') st.dataset.s = 'away';
    if (!p) return;
    if (!v.here) $('notice').textContent = 'This party runs in another tab.';

    // host
    $('hostBar').hidden = p.role !== 'host';
    $('copy').disabled = !p.invite;
    if ($('inviteCode').value !== (p.invite?.code ?? '')) $('inviteCode').value = p.invite?.code ?? '';
    $('inviteExp').textContent = p.invite ? `expires in ${until(p.invite.expires)}` : '';
    // peer
    $('peerBar').hidden = p.role !== 'peer';
    $('follow').setAttribute('aria-checked', String(p.following));
    $('solo').setAttribute('aria-checked', String(!p.following));
    $('follow').textContent = p.following ? 'Following host' : 'Rejoin host';
    const hostOnline = v.host?.online;
    const opened = v.opened && v.selection && v.opened.rev === v.selection.rev ? v.opened.status : '';
    $('openNote').textContent = !hostOnline && v.host?.graceUntil ? `Host disconnected · the party ends in ${Math.max(0, Math.round((v.host.graceUntil - Date.now()) / 1000))} s unless they return`
      : !p.following ? 'Your moves stay yours. Rejoin to jump to the host’s post.'
        : opened === 'post' ? 'X’s viewer didn’t open this one; showing it as a regular post.'
          : opened === 'unavailable' ? 'The host’s post isn’t available to your account. Still following.'
            : v.selection ? 'Opening the host’s posts with your own account.' : 'Waiting for the host to open a video.';
    if (p.role === 'host' && !hostOnline && v.status !== 'live') $('hostNote').textContent = 'Reconnecting… the party waits 60 s for you.';
    else if (p.role === 'host') $('hostNote').textContent = 'You’re hosting. Everyone here sees the posts you open in the viewer.';

    // people
    const members = v.members ?? [];
    $('peopleCount').textContent = `People ${members.length}/8`;
    const ul = $('people');
    ul.replaceChildren(...members.map((m) => {
      const li = el('li');
      li.append(el('span', `dot${m.online ? ' on' : ''}`));
      li.append(el('span', 'who', m.name + (m.id === p.me ? ' (you)' : '')));
      if (m.role === 'host') li.append(el('span', 'badge', 'HOST'));
      if (m.id !== p.me) {
        const muted = p.mutes.includes(m.id);
        const mute = el('button', '', muted ? 'Unmute' : 'Mute');
        mute.onclick = () => send({ t: 'mute', member: m.id, on: !muted });
        li.append(mute);
        if (p.role === 'host' && m.role !== 'host') {
          const kick = el('button', 'danger', 'Remove');
          kick.onclick = () => send({ t: 'kick', member: m.id });
          li.append(kick);
        }
      }
      return li;
    }));

    // chat
    const list = $('chat');
    const atBottom = list.scrollHeight - list.scrollTop - list.clientHeight < 40;
    const items = (v.chat ?? []).filter((m) => !p.mutes.includes(m.from)).map((m) => {
      const li = el('li');
      li.append(el('span', `name${m.role === 'host' ? ' host' : ''}`, m.name + (m.role === 'host' ? ' · host' : '')));
      li.append(document.createTextNode(m.text));
      li.append(el('span', 'time', clock(m.at)));
      return li;
    });
    for (const m of p.pending) {
      const li = el('li', 'pending');
      li.append(el('span', 'name', p.name), document.createTextNode(m.text));
      items.push(li);
    }
    list.replaceChildren(...items);
    if (atBottom) list.scrollTop = list.scrollHeight;
    $('relayHost').textContent = `Relay ${p.relayHost}`;
    $('leave').textContent = p.role === 'host' ? 'End party' : 'Leave';
    $('text').disabled = v.status !== 'live';
  }

  function codeChanged() {
    const inv = parseInvite($('code').value);
    $('codeInfo').textContent = !$('code').value.trim() ? '' : !inv ? 'Not a party invite.' : inv.expires < Date.now() ? 'This invite has expired.' : `Connects to ${hostOf(inv.relay)} · invite valid ${until(inv.expires)}`;
    $('join').disabled = !inv || inv.expires < Date.now();
  }

  $('code').addEventListener('input', codeChanged);
  $('relay').addEventListener('input', () => { $('relayShown').textContent = hostOf($('relay').value); });
  // Firefox asks once before anything leaves the browser (data collection
  // permission); other browsers have no such prompt.
  async function consent() {
    if (!api.runtime.getBrowserInfo || !api.permissions?.request) return true;
    try { return await api.permissions.request({ data_collection: ['browsingActivity', 'personalCommunications'] }); } catch { return true; }
  }
  $('create').onclick = async () => {
    if (await consent()) send({ t: 'create', name: $('name').value, relay: $('relay').value });
    else $('notice').textContent = 'A party needs permission to send post ids and chat to the relay.';
  };
  $('join').onclick = async () => {
    if (await consent()) send({ t: 'join', name: $('name').value, code: $('code').value });
    else $('notice').textContent = 'A party needs permission to send post ids and chat to the relay.';
  };
  $('copy').onclick = async () => {
    const code = v?.party?.invite?.code;
    if (!code) return;
    try { await navigator.clipboard.writeText(code); } catch {
      const t = el('textarea'); t.value = code; document.body.append(t); t.select(); document.execCommand('copy'); t.remove();
    }
    $('copy').textContent = 'Copied';
    setTimeout(() => { $('copy').textContent = 'Copy invite'; }, 1500);
  };
  $('inviteCode').addEventListener('focus', () => $('inviteCode').select());
  $('newInvite').onclick = () => send({ t: 'invite' });
  $('follow').onclick = () => send({ t: 'follow', on: true });
  $('solo').onclick = () => send({ t: 'follow', on: false });
  $('leave').onclick = () => send({ t: 'leave' });
  $('dismiss').onclick = () => send({ t: 'dismiss' });
  $('close').onclick = () => send({ t: 'close' });
  $('say').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = $('text').value.trim().slice(0, CHAT_MAX);
    if (!text) return;
    send({ t: 'chat', text });
    $('text').value = '';
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') send({ t: 'close' }); });
  // countdowns
  setInterval(() => { if (v?.party && v.host && !v.host.online) render(); }, 1000);
  connect();
})();
