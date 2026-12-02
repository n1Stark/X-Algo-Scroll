# Tailored feed: engine

Status: in the userscript as a test build (1.0.38); the extension (content.js) is not synced yet.

Tailored is a third feed beside Algorithmic and Creator: a session-based personalized feed. It re-orders the videos X sends to the page, on the device, from what you do in this session. It adds candidates with X's own video search (below). No model calls.

## How it plugs into X (Phase 0, measured live in Firefox, 2026-12-01)

- X's viewer reads its list from a URT timeline (`immersiveMedia-<id>`) filled by the `ImmersiveMedia` GraphQL request (XHR, 12 posts per page).
- Re-ordering the viewer's list object (`module.selectEntries`) does **not** work: X keeps its own copy.
- Rewriting each page response before X reads it **does**: new `sortIndex` values were played in our order (10/10 consecutive pairs). A post held back from page 1 and added to page 2 played normally, so cached posts can be added and unwanted ones removed.
- Text available: of 124 video posts, 60% have 3+ words, 20% have 1–2, 20% none; 11% hashtags; 18% no language. The creator carries the rest.

## Modules (`reco/`)

Pure functions: no X, no DOM, no storage, no network. Loaded in order features → profile → infer → rank → compose; each also works as a Node module.

| File | Job |
| --- | --- |
| `features.js` | Post → record: words (`Intl.Segmenter`, any script), adjacent word pairs, hashtags ×2, bio and @mentions (light), video form tokens, hashed into 4,096 slots. TF-IDF at scoring time, L2-normalised; cosine similarity |
| `infer.js` | Creator and Community topic from the pool: mean content vector (words, hashtags, mentions; no bio, form or social context) of the group's other clips. Needs ≥ 2 clips matching your taste (cosine ≥ 0.1) and ≥ 2 (creator) / 3 (Community) clips; confidence n / (n + 2). Related Communities and their search words |
| `profile.js` | Session ledger: one bounded entry per post (below), rebuilt into a session layer and a recent-intent layer. JSON save/load with validation |
| `rank.js` | `1·match(session) + 1·match(recent) − 0.8·match(disliked) + 0.5·creator + 0.6·(1 − age)·freshness + 0.05·X rank + 0.1·(quality − 0.5) + 0.15·buzz + 0.1·follows − 0.5·band distance`; freshness halves every 24 h after 6 h; buzz = engagement per hour (likes + 2 reposts + 3 replies), log-scaled 0..1; age = the Filter slider, bands = the Clip length chips; `match(L) = L·x / (‖L‖ + 1)`; hidden creator = −∞. A clip with nothing written matches at 0.5. Inferred: creator = min(0.3, conf·max(0, m_creator − direct)), community = min(0.1, 0.5·conf·max(0, m_community − max(direct, m_creator))); none when the clip matches a Less word or the group leans to one. Follows and Community are not terms |
| `compose.js` | Greedy slots: score − 0.2 × max similarity to the last 3 picks; ≤1 post per creator in 5 slots, ≤2 in 20; every 6th slot is X's own next pick; every 6th slot (offset 3) ranks by the session layer alone; never repeats; best 200 candidates only. No evidence yet → X's page in X's order, caps only |
| `watch.js` | Playback samples → qualified seconds → `watched` / `skip` / unknown |
| `discover.js` | Search queue: which query to fetch next, limits, backoff, stale results |

### Evidence per post

Every post you react to has one ledger entry. Several actions on one post are correlated, so they make one bounded value, not several confirmations:

| Signal | Class | Topic | Creator |
| --- | --- | --- | --- |
| Super Like | explicit | +1 (wins over the rest) | +0.3 |
| Less → this topic (second press) | explicit | −1 (wins over the rest) | −0.2 |
| Less (first press) | explicit | none | hidden (saved) |
| Like (button, L, wheel, or already liked on X) | passive | 0.35 | 0.1 |
| Bookmark | passive | 0.5 | 0.15 |
| Repost | passive | 0.6 | 0.2 |
| Reply you posted (X's CreateTweet answer) | passive | 0.6 | 0.25 |
| Watched (qualified, below) | passive | 0.1 × length factor | 0.03 |
| Quick skip after playing | passive | −0.1, only if nothing positive | −0.02 |
| Comments opened, profile opened from them | curiosity | ≤ 0.1 | 0 |
| Creator's profile opened | curiosity | ≤ 0.05 | 0.1 |

Passive amounts combine as `1 − Π(1 − aᵢ)`, capped at 0.5 (creator 0.15); curiosity adds at most 0.1 inside that cap. The same action twice counts once. Example: like + bookmark + repost + comments + profile on one post = 0.5, half a Super Like.

### Two timescales, confidence

- **Session layer**: every entry at its value. **Recent layer**: the same, halved for every 4 newer posts with evidence. Nothing fades per signal or per hour, so five actions on one post don't push other interests back (1.0.37: ×0.97 per signal).
- **Confidence separate from similarity**: `match(L) = (L·x) / (‖L‖ + 1)` = cosine × `‖L‖/(‖L‖+1)`. One Super Like on an identical post gives 0.5; one weak "watched" (0.1) gives 0.09, not a full-strength topic (1.0.37 normalised L, so any lone signal scored 1).
- **Undo**: taking back a Super Like removes that post's explicit part; passive signals on it stay. The rest of the ledger is untouched, so no opposite preference is left (1.0.37 subtracted the full amount after older evidence had faded).

### Watching (`watch.js`)

Sampled every 250 ms. Qualified seconds = media time that advanced while the clip was the one on screen, playing, buffered (`readyState ≥ 3`), not seeking, and the tab visible; an advance larger than `rate × wall time + 0.3 s` is a jump and is dropped, so speed is accounted for and seeks count nothing.

- **Watched**: ≥ 90% of the clip qualified, or ≥ 50% of a clip of 2 min or more, or a deliberate replay (our controls moved from the second half to the first 20%) followed by ≥ 3 s. Strength × `clamp(length / 20 s, 0.3, 1)`: a full watch of a 5 s clip is weak.
- **Automatic loops** add no replay evidence. A jump back of unknown origin is neutral.
- **Quick skip**: swiped away after 1–2 qualified seconds of a clip of 8 s or more, with no seeks or loops. Under 1 s (never really played, or never buffered) = unknown, not dislike. Leaving the viewer is never a skip.
- Judged once per clip when you move to another clip, leave the viewer or the page goes away (`pagehide`); the ledger keeps the strongest observation, so a clip seen twice is not counted twice.

### What is kept

| | Refresh | Leave the viewer | Close tab / browser restart |
| --- | --- | --- | --- |
| Session ledger (Super Likes, Less on a topic, likes, bookmarks, reposts, watching, curiosity), learned Taste tags, muted tags | kept (`sessionStorage['x-vibe-scroll:tailored-session']`) | kept | gone. Also reset after 6 h untouched (a restored tab) |
| Typed Taste tags, Less words, hidden creators | kept (`localStorage['x-vibe-scroll:tailored']`) | kept | kept, until removed in the Taste box or "Reset all Tailored taste" |
| Pool of candidates, search queue | gone | kept | gone |

**Several tabs.** Each tab has its own session ledger (a duplicated tab starts with a copy). Saved choices (typed tags and their strengths, Less words, hidden creators, Mix) are shared: every save merges this tab's changes since it last read them into what is stored now, and other tabs take the change on at once (`storage` event), so tabs never erase each other's edits. Search spacing and X's waits are shared too (`localStorage['x-vibe-scroll:search-gate']`), so two Tailored tabs don't search twice as often; each tab keeps its own queue. "Reset all Tailored taste" removes the saved choices, the shared search timing and this tab's session; the other tabs see the saved choices go and drop their sessions too.

**Your taste ↔ Surprises** (Algorithm manager, Steer, 5 stops; was Familiar ↔ New): X's own pick every 12th, 9th, 6th (default), 5th or 3rd slot; variety 0.1 … 0.2 … 0.35. 1.0.44–1.0.46 Mix carries over (Focus = Familiar end, Explore = New end).

**Filter** (Algorithm manager): Clip length: bands < 30 s, 30–60 s, 1–3 min, 3–10 min, 10–30 min, 30+ min, several at once (bitmask `bands`, 0 = any); clips outside them are left out; when none is left, only the nearest band that has clips is served (`rank.byLength`, a one-time notice), never all lengths; clips of unknown length are used only when no clip has a known length; with 10–30 min or 30+ min picked and fewer than 3 such clips waiting (or none), a long-video search (beta) runs at most every 5 min: `(top 3 tags) ("full video" OR "full episode" OR "full match" OR "full game" OR podcast OR documentary OR livestream OR lecture OR interview OR "15 min" OR "30 min" OR "1 hr" OR "1 hour") filter:videos`, owner `long`, support 0.8; its found count is clips of your lengths only, so it retires after two pages without one (yield unmeasured: logged as `long` in the debug log); Post age (fresh ↔ any time) sets the freshness weight `0.6·(1 − age)` and how far back searches look (7 … 28 … 90 days). Repeats (Algorithmic / Creator): posts served in this feed are always left out of X's next pages, before they play ("fewer repeats"). More discovery on adds: posts served in an earlier feed of this tab move to the end of the page, and a repeat that still reaches the screen is skipped (at most 6 in a row). Tailored never re-serves a clip in a session.

**Social context:** posts from people you follow carry the token `~follows`, posts in an X Community `~community:<id>`; both are learned like topics and `follows` adds 0.1. Who else follows a creator and which Communities you joined are not in X's post data, so they are not used.

Firefox can restore `sessionStorage` with a restored session; the 6 h limit bounds that. 1.0.37's lasting profile is not loaded: on first start 1.0.38 keeps only its typed tags, Less words and hidden creators. Posts you liked on X count again in a new session when they appear (X's own flags).

### Discovery (`discover.js`)

Candidates: X's feed pages, video posts X loads elsewhere on x.com this visit, and X's video search (`SearchTimeline`, product `Media`, your session, same request X's search page makes) for supported topics:

- Queue of up to 4 queries: a Super Liked post's topic, a typed tag, "Search my top tags", auto search tags.
- Auto search tags (`discover.rotate`, owner `auto`, support 0.8): at a feed page, at most every 2 min, the 3 strongest Taste-meter tags (`topTags`: learned weights plus your tag levels; Less of, hidden and muted words excluded) become one query `(a OR b OR c) filter:videos`. A tag holds its place 3 min (weak) to 12 min (the strongest) after it joins; after that a challenger replaces the weakest only when ≥ 1.25× stronger. A removed or Less-of tag leaves at once and the set refreshes at the next page. Only a changed set (or a retired query) queues a search, under the limits below. A new query runs at once when limits allow, else waits its turn. Next pages go to the query with the fewest pages per unit of support, so earlier interests keep receiving candidates.
- Limits: one request at a time; 15 s between searches (3 s when you ask); the same words once per 10 min; next pages every 30 s at most (each feed page asks for one), for 30 min.
- Each request adds `since:<date>` (7 to 90 days by the Post age slider) and `-from:` for up to 3 hidden creators. "Search my top tags" also queues the same words with `filter:follows` (people you follow); X retires it if it brings nothing.
- HTTP 429: no search until X's `x-rate-limit-reset` (or `retry-after`), at least 15 min. Other errors: back off 1, 2, 4 … 30 min; a 4xx retires that query. A failed search setup (X's script not found) backs off the same way instead of re-downloading X's script each time.
- Super Like undone or tag removed: its query is dropped, the running request aborted, late results discarded.
- A query whose pages bring nothing new twice is retired: scarcity is not answered with more requests.
- Related Communities: after each feed page, the best Community whose clips mostly match your taste (≥ 3 clips, ≥ 2 on your topic) is searched once per session for up to 3 words that several of its clips share and you like (owner `community:<id>`, support 0.5, so your own searches go first). X's search has no Community filter we rely on; a Community timeline request is not used.
- Scarcity vs ranking: each page logs (debug only) how many candidates in the pool are close matches (cosine ≥ 0.3) and how many were served. Few in the pool = scarcity; many in the pool but few served = ranking.

Diagnostics are off by default: `localStorage['x-vibe-scroll:debug'] = '1'` prints counts only (no text, ids or queries).

Assumptions: caption words, hashtags and creator separate topics well enough; X's order carries some signal (kept as a weak prior and the explore slots); a page's posts are already queued in X, so a creator hidden mid-page is skipped on arrival by the adapter (Phase 2).

## Evaluation (`eval/`)

`python3 eval/evaluate.py` drives the JS engine through `eval/bridge.js` (Node, JSON lines), so the measured code is the shipped code. Data: 3,000 synthetic captions in 12 topics with near pairs (restoration/racing, cats/dogs, football/basketball), caption lengths matching the live sample, Spanish and Hindi captions, emoji-only posts. Per feed page of 12, 24 more videos reach the pool (the live page held ~5× the feed's posts). 8 scripted tastes × 5 seeds, 15 pages each.

| Check | Result | Pass mark |
| --- | --- | --- |
| Liked share in the next 10 after 10 feedbacks | 0.37 vs X 0.14 (2.6×) | ≥ 2× X |
| Other creators' same-topic posts after hiding one creator | 0.0% drop | < 5% |
| Hidden creator in the next 20 | 0 (2 already-queued posts skipped) | 0 |
| Largest creator share in any 20 slots | 10% composed, 15% seen after skips | ≤ 10% |
| X's own picks in any 20 slots | ≥ 3 | ≥ 3 |
| Posts served twice | 0 | 0 |
| Cold start | X's set; 2 moves for caps | same set |
| Profile save/load | identical, 875 bytes | identical |

Unit checks: `node --test eval/test.js` (29): text features, ledger bounds, weak vs explicit, undo, changing interests, watch traces (seek to the end, loops, pause, hidden tab, buffering, speed, short vs long, leaving early), discovery (429, backoff, stale results, rotation, scarcity).

### 1.0.37 vs 1.0.38 (`python3 eval/compare.py`, `node eval/discover_sim.js`)

Synthetic only, same posts and scripted tastes for both engines (1.0.37's engine is read from commit 1d6708f). Not live X results.

| Measure | 1.0.37 | 1.0.38 |
| --- | --- | --- |
| Relevance: liked share in next 10 after 10 feedbacks | 0.36 | 0.37 |
| Variety: distinct topics per 20 served (warm) | 8.8 | 8.9 |
| Variety: largest creator share in any 20 | 10% | 10% |
| Adaptation: new interest's share, 24 slots after a switch | 0.14 | 0.12 |
| Retention: earlier interest's share, same 24 slots | 0.23 | 0.26 |
| Retention: earlier interest's share, last 36 slots | 0.15 | 0.16 |
| Topic match after one "watched" (weak) | 0.11 | 0.01 |
| Topic match after one Super Like (explicit) | 0.11 | 0.06 |
| 5 passive actions on one post ÷ one Super Like | 1.00 | 0.67 |
| Unrelated interest kept after 5 actions on another post | 48% | 96% |
| Undo after 10 later signals: residual (< 0 = opposite preference) | −0.051 | 0.000 |
| Viewing traces judged as intended (of 11) | 6 | 11 |
| Search requests in a 40 min session (3 topics, 10 min of 429) | 27 | 18 |
| Requests sent while X answered 429 | 6 | 1 |
| Next-page refills per topic (A, B, C) | 2, 2, 14 | 4, 4, 6 |
| Peak requests in any 5 min | 4 | 4 |

Reading: relevance and variety are unchanged within noise. Weak evidence no longer looks like a full-strength topic, stacked actions stay below one Super Like, undo is exact, and unrelated interests survive actions on other posts. Adaptation to a new interest is slightly slower in this synthetic switch (0.12 vs 0.14) while the earlier interest is retained a little better: the session slot and the confidence term trade a little speed for stability. Discovery sends fewer requests, stops on 429 and spreads next pages over the supported topics.

Traces (intended / 1.0.37 / 1.0.38): seek to the end (unknown / watched / unknown), hidden tab at 20% (unknown / watched / unknown), left before playing (unknown / skip / unknown), watched then left the viewer (watched / not judged / watched), deliberate replay at 60% (watched / not judged / watched); full watch, auto loops, pause, buffering, quick swipe and 2× speed agree.


## Runtime and memory (`eval/bench.js`, `eval/bench-browser.js`)

1,000 candidates (one X page + 988 cached), 12 slots, vector cache cleared each run (worst case), 100 runs; 3 runs each.

| Step | Node 22 | Chromium (headless) |
| --- | --- | --- |
| Features, one post | p50 0.02 ms, p95 0.06 ms | p95 0.1 ms |
| Compose 1,000 → 12 | 1.0.38: p50 2.2 ms, p95 3.5–3.8 ms (1.0.37: p50 1.8, p95 2.7) | 1.0.37: p50 1.6–2.0 ms, p95 3.2–3.9 ms; 1.0.38 not re-measured |
| Heap for 2,000 records + profile (`--expose-gc`) | 1.0.38: 0.54 MB (1.0.37: 0.48 MB) | 0.26 MB after GC (1.0.37) |
| Profile JSON (40 feedbacks) | 1.0.38: 8.2 KB session ledger (1.0.37: 5.3 KB lasting profile) | |

1.0.38 scores each candidate twice (blended and session-only slots) and rebuilds the two layers when the ledger changes; the cost is under a millisecond per page.

Optimisation history (profiled with `--cpu-prof`): first version p95 13.9 ms (Node) / 15.9 ms (Chromium), most time in `compose` (array copies, per-candidate cap slices, string-keyed maps). Typed arrays, per-slot creator counts and a rolling similarity window: p95 6.5–8.1 ms. Best-200 cut: p95 5.6–7.5 → 2.7–3.5 ms on the same bench. Firefox numbers come with the live build (Phase 2).

### Weak captions (`node eval/infer.js <1.0.47 reco folder>`)

Synthetic worlds, 6 topics, 4,000 clips, a 300-clip pool as in the userscript, 12 pages, 8 seeds; the viewer reacts to what a clip is, whatever its caption says. Pool = relevant clips that entered the pool (weak caption); served = relevant share of slots 25–144; weak = weak-caption relevant clips served; look-alikes = off-topic clips served from a mixed creator, a matching bio or a Community with one good clip.

| World | 1.0.47 pool / served / weak / look-alikes | 1.0.48 (rank + Community search) |
| --- | --- | --- |
| Good captions | 104 (0) / 0.594 / 0 / 3.0 | 104 (0) / 0.584 / 0 / 2.8 |
| Vague captions | 133 (76) / 0.573 / 49.1 / 13.6 | 139 (77) / 0.586 / 49.5 / 13.3 |
| No captions | 108 (46) / 0.577 / 37.3 / 16.0 | 110 (46) / 0.578 / 32.9 / 14.6 |
| Mixed-topic creators | 129 (59) / 0.636 / 38.6 / 18.5 | 128 (59) / 0.611 / 32.9 / 18.5 |
| Communities with off-topic posts | 118 (55) / 0.571 / 41.1 / 19.4 | 127 (56) / 0.579 / 36.5 / 16.1 |

- Pool: Community searches add 2.6–5.6 relevant clips per session where Communities exist, of which 2.6–3.9 are served. They find captioned clips only: a text search cannot find a clip with no words.
- Ranker: relevant share served is unchanged within noise (±0.02 between seeds). Creator topic lifts captionless clips of focused creators (unit tests) but stays below clips whose own caption matches, so it mostly reorders the tail. Halving bio-only matches serves 4–6 fewer weak-caption relevant clips and up to 4 fewer look-alikes: a bio counts less than what a creator's clips show, as intended, at a small recall cost in worlds where bios are honest.

### Learn from comments (1.0.56, option, off by default)

Your reply's words (0.6 each, any clip) and, for a clip whose caption says little, words that two or more loaded comments share (top 6, up to 0.3 each) join the clip's terms, never its content (no creator / Community inference, never "said"). Evidence already recorded for that clip moves to the new terms (`profile.refresh`). Only replies X already loaded (you opened the comments) and replies you post; nothing is fetched, no text is stored, only the hashed weights of this session. Arm `comments` in `node eval/infer.js` (viewer opens the comments of 30% of served clips, half the comments name the topic once; replies to 20% of clips they like, 60% name the topic); `replies` / `others` split it. Same 8 seeds, against rank + Community search:

| World | 1.0.55 served / weak / look-alikes | comments | replies only | others only |
| --- | --- | --- | --- | --- |
| Vague captions | 0.586 / 49.5 / 13.3 | 0.573 / 49.8 / 12.8 | 0.577 / 49.8 / 13.5 | 0.575 / 48.5 / 13.1 |
| No captions | 0.578 / 32.9 / 14.6 | 0.578 / 27.5 / 13.6 | 0.585 / 30.6 / 13.9 | 0.577 / 28.8 / 14.0 |
| Mixed-topic creators | 0.611 / 32.9 / 18.5 | 0.621 / 32.4 / 18.1 | 0.617 / 32.1 / 17.6 | 0.626 / 31.0 / 17.3 |
| Communities with off-topic posts | 0.579 / 36.5 / 16.1 | 0.579 / 37.5 / 16.1 | 0.574 / 36.4 / 16.0 | 0.572 / 37.6 / 15.6 |

No gain: relevant share served moves within noise and weak-caption relevant clips served fall by up to 5 in the no-caption world. Comments only exist for clips you opened, so they sharpen what is learned from those clips (topic words) but give no words to the captionless clips still waiting in the pool, which then match less. Kept as an option, off by default; worth turning on when you mostly reply to or read comments on clips that say little themselves.

## Limits

- Ranks only what X has loaded: feed pages, other videos seen on x.com this visit, and search results. When the pool holds few close matches, Tailored cannot show more of them; the debug counts tell scarcity from ranking.
- Posts without words rely on creator, freshness and X's rank.
- No lasting interests: a new session starts from X's order plus your saved choices.
- Synthetic data shows the mechanics work; live quality needs a live test on X.


## 1.0.39 lifecycle corrections (2026-12-02)

The main loop processes viewing transitions even outside the active viewer. Leaving Tailored mode or disabling controls also finalizes immediately. Repeated finalization is harmless.

An open tab checks the six-hour activity limit before recording or saving evidence. Expiry removes inferred evidence and pending supported searches, retaining typed choices, hidden creators and existing server wait times. Visible Tailored viewing and deliberate controls renew activity; background saves do not. Session storage can be restored by browser session recovery, so tab closure is not a guaranteed erasure mechanism; the expiry check still applies.

Server-requested waits are not capped at two hours. Both numeric and HTTP-date Retry-After are supported; when both reset headers are supplied, the later instruction wins. The existing 15-minute minimum for HTTP 429 remains.
