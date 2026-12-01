# Watch parties

Extension only (Firefox 142+, Chromium 116+). The userscript has no extension context to hold a socket or secrets, so it never shows the party button.

A host opens videos in the viewer; guests open the **same post** through **their own X session**. Nothing else is shared: no feed position, scroll direction, cookies, X credentials or video streams. Likes, bookmarks, reposts, replies, volume, speed, quality, pause and seeking stay local.

## Architecture

```
x.com tab                                        extension                        relay (Node, ws)
┌──────────────────────────────┐   window    ┌──────────────┐  runtime  ┌──────────────┐  wss  ┌──────────────┐
│ content.js (MAIN world)      │◄──────────►│ bridge.js     │◄────────►│ background.js │◄─────►│ relay/       │
│ X state, viewer, navigation  │  messages  │ (isolated)    │   ports  │ socket, creds │       │ server.js    │
└──────────────────────────────┘ ids, flags └──────┬───────┘           └──────▲───────┘       └──────────────┘
                                                    │ closed shadow root        │ port (keyed)
                                                    ▼                           │
                                             panel.html iframe (extension origin): chat, people, invite
```

| File | Role |
| --- | --- |
| `content.js` | Unchanged features, plus: publishes the host's settled post; opens a host post for a guest; pauses repeat skip and creator auto-switch while following. |
| `party/bridge.js` | Isolated content script. Validates page messages, cross-checks the host's post against the address bar, hosts the panel iframe. |
| `party/background.js` | WebSocket client, credentials, state. Chromium: service worker. Firefox: event page. |
| `party/panel.*` | Chat, people, invite, follow controls. Extension page in an iframe: X cannot read it; keys, wheel and clicks inside it never reach X or the feed. |
| `party/common.js` | Invite format and validators shared by background and panel. |
| `relay/server.js` | Rooms in memory. Authority for membership, roles, ordering, chat. |

### Trust boundaries

- **Page ⇄ bridge** (`window.postMessage`): any x.com script can read or forge these. They carry only post ids, a media position, role/following/status flags and an unread count. No room id, invite or credential ever crosses. Each side checks `source`, `origin`, type and shape; the bridge forwards the host's post only if `/mediaViewer?currentTweet=` shows that id. A forged message can at most publish a post the page itself shows, stop following, or toggle the panel.
- **Panel**: `panel.html` is web-accessible on x.com, so x.com could frame it. The bridge's frame carries a per-tab random key in its fragment, issued by the background over the bridge port; panels without it are disconnected.
- **Background**: credentials and invite secret live in `storage.session` (extension-only by default, cleared when the browser closes). The only network destination is the relay; extension CSP `connect-src wss: ws://localhost:* ws://127.0.0.1:*`.
- **Relay**: never trusts a client role. Roles come from the credential the relay issued. Origin is checked (`chrome-extension://`, `moz-extension://` by default), which keeps web pages out but is not authentication.

## Following

**Host**: `partyTick` (every 250 ms) watches `currentTweet`. Every move ends there (wheel, keys, buttons, drag, X's own controls, power off, repeat skip). A post is published once it has been current for 0.8 s with a video on screen, so skipped repeats and fast swipes are never sent. Payload: `{ id, user, media? }`; `media = { index, count }` only for posts with several videos (matched by media id in the poster URL).

**Guest** (`partyOpen`), newest revision wins, older ones and repeats are dropped, a new one cancels the one in progress:

1. Already on it: nothing.
2. Adjacent slide holds it: X's `adjustFocusBy(±1)`, verified within 2 s.
3. Viewer at that post: `prepare` + `forget` + post page → viewer hop (as `switchFeed`), so X fetches the post and builds its feed from it. Verified within 8 s (`currentTweet` = id and a video on screen).
4. Plain post page, verified within 6 s (article with that post's time link): labelled "Opened as a regular post".
5. Otherwise: "The host's post isn't available to you". No retries, no reloads; following continues.

URLs are built locally from `^\d{1,20}$` ids and `^\w{1,15}$` handles. While following, repeat skip and the creator-feed auto-switch are off. A guest's own move (wheel, keys, buttons, drag, C, or X's controls) switches to **Browse on my own**; **Rejoin host** applies the latest selection at once. Guests never publish, so nothing echoes.

## Protocol (v1)

JSON text frames, `v: 1`, max 4 KB.

| Client → relay | |
| --- | --- |
| `hello {op:'create', name}` | New room; caller is host. |
| `hello {op:'join', room, invite, name}` | Needs a live invite and a free seat. |
| `hello {op:'resume', room, member, cred}` | Reconnect; replaces the member's previous socket. |
| `select {hseq, post}` | Host only. `hseq` strictly increasing (timestamp-based, survives background restarts). |
| `chat {cid, text}` | `cid` client id for retries. |
| `kick {member}`, `invite` | Host only. |
| `leave` | Guest leaves; host ends the party. |
| `ping` | Every 20 s (keeps the Chromium worker alive, detects dead links). |

| Relay → client | |
| --- | --- |
| `welcome {room, you, cred?, invite?, snapshot}` | `snapshot = {ver, members, host, selection, chat, limits}` for late joins and reconnects. |
| `selection {rev, post, at}` | `rev` from the room's monotonic version counter. |
| `presence {ver, members, host:{id, online, graceUntil}}` | Older `ver` ignored. |
| `chat {msg:{id, from, name, role, text, at, cid}}` | `id` = server order. |
| `invite`, `ended {reason}`, `error {code}`, `pong` | |

Close codes: 4000 ended, 4001 replaced, 4003 removed, 4004 not found, 4005 gone, 4008 rate, 4009 full, 4010 bad request, 4011 invite, 4012 version, 4013 origin.

Only the member's current socket may speak; a replaced socket is closed and its messages dropped.

## Rooms, invites, chat

- **Limit**: 8 people (host + 7), enforced by the relay.
- **Invite**: `xvs1.` + base64url JSON `{r: relay URL, i: room id (96 bit), k: secret (144 bit), e: expiry}`. Valid 6 h. Paste into the guest's panel; no landing page, nothing in X URLs. The panel shows the relay host before joining. **New invite** rotates it; removing someone rotates it too.
- **Credentials**: per member, 192 bit, separate from the invite. The relay stores SHA-256 hashes only and compares in constant time. A removed member's id is revoked: its credential never reconnects; the old invite is dead.
- **Host disconnect**: guests see "Host disconnected · ends in N s"; 60 s grace, then `ended: host-gone`. Closing the party's tab counts as a disconnect; the next x.com tab resumes it. **End party** ends at once.
- **Guest disconnect**: shown offline; seat kept 10 min.
- **Chat**: one line, ≤ 500 characters, control and bidi-override characters removed, rendered with `textContent`. 5-message burst, then 1 per 2 s per member. Retries reuse `cid` and are not repeated. History: last 200 messages, in relay memory only, deleted when the party ends (or the relay restarts). Names are self-chosen and labelled as unverified. Mute is local; **Remove** is host-only.
- **Other limits**: 40-message burst / 4 per s per connection, 10 new parties per minute per IP, rooms expire after 12 h.
- Not end-to-end encrypted: the relay operator can read chat and post ids.

## Browser lifecycle

| | Chromium 116+ | Firefox 142+ |
| --- | --- | --- |
| Background | Service worker; WebSocket traffic keeps it alive from Chrome 116 (why the minimum moved from 111). | Event page (`background.scripts`). |
| If it stops anyway | Party is in `storage.session`; the bridge reconnects its port within 1–10 s, which wakes the background; it resumes with the stored credential and gets a snapshot. | Same. |
| Tab reload | Bridge reconnects; panel reopens if it was open; guest re-opens the host post. | Same. |
| Link drop | Reconnect at 1, 2, 4, 8, 15 s…; resend unacked chat; host resends its latest post if it moved meanwhile. After 2 min: Offline + retry. | Same. |
| Browser restart | `storage.session` is cleared: you are out of the party (a host's ends after 60 s). Rejoin with a valid invite. | Same. |
| Consent | none | Joining or starting asks for the optional data-collection permissions `browsingActivity` and `personalCommunications`. |

## Run it

**Relay** (Node 22+):

```sh
cd relay && npm install && npm start     # ws://127.0.0.1:8787
npm test                                 # protocol tests
```

Env: `PORT` (8787), `HOST` (127.0.0.1; `0.0.0.0` behind a proxy), `ALLOWED_ORIGINS` (comma list, `*` suffix allowed; default `chrome-extension://*,moz-extension://*`). `GET /` answers `ok`. Logs no ids or content.

**Local test, one computer, two accounts**: run the relay, then two Firefox profiles (`about:profiles` → Create, launch each) or two Chromium profiles, each signed in to a different X account with the extension loaded. Host: open a video, **W** → name → **Start a party** (relay `ws://localhost:8787`) → copy the invite. Guest: open any video, **W** → paste → **Join**. The toolbar button also opens the panel on any x.com page.

**Deploy for remote friends**: any always-on host that runs Node 22 and terminates TLS (a small VM, Fly.io, Render, Railway, a home server behind Caddy). Point the panel's relay field at `wss://your.host`. One process, no database. Cost drivers: concurrent connections (one per member), uptime, and a little bandwidth (selection ≈ 150 B, chat ≤ 600 B per message, ping every 20 s). A single small instance serves far more than hobby use. Rooms are lost on restart.

**Tests**:

```sh
cd relay && npm test                               # 17 protocol tests
scripts/build.sh && node test/party-e2e.cjs        # 53 end-to-end checks
```

`test/party-e2e.cjs` loads the built Chromium extension in two separate profiles with different feeds, a local relay, and `test/party-mock.html` standing in for x.com.

## Verified, and not yet

Verified in Chromium against the mock: late join to a post missing from the guest's feed, next/previous, rapid swipes (only the settled post sent), host repeat skip (skipped post never sent), unavailable post reported while still following, multi-video position, guest like stays local, typing shortcut letters / arrows / space and wheel in the chat leave the feed alone, independent browsing and rejoin, guest and host reload, dropped link with chat resend, removal with revoked credential and dead invite, host end, host disconnect grace and end, power off, panel without key refused.

Not yet verified: **live x.com** (the hop through the post page is the same one `switchFeed` uses every day, but a host post outside the guest's feed has only run against the mock), Firefox (lint 0/0/0; the event page, the bridge's `wrappedJSObject` source check and the consent prompt have not run), Safari (not supported).
