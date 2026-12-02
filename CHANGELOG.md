# Changelog

## 1.0.94 (test)

- Light mode reworked: the same clear glass as dark, a shade lighter (frost, rim, keys); white text with a firmer halo everywhere, so rail, folded rail, menus, toasts and tips match. Replaces 1.0.93's opaque light panels.

## 1.0.93

- Light mode over dark video: light glass keeps at least 88% fill and brighter glass tokens, so panels stay light and text readable (was grey on grey at low Glass opacity).
- Release layout: finished builds in `releases/` (userscript and both extension zips), test builds in `test/`.

## 1.0.92

- Tailored chili redrawn: smaller chili with one clear AI sparkle.
- Searching on X: the long-video chip shows its words: "long · full · 15 min · 30 min · 1 hr · beta".

## 1.0.91

- "Reassessing" notice uses a brain icon.
- Tailored chili (feed switch and console button) carries AI sparkles.
- Taste console renamed Algorithm manager.
- Long-video search (beta, 10–30 min / 30+ min) also looks for "15 min", "30 min", "1 hr", "1 hour".
- Userscript download: no size shown; only when it hits the 128 MB wall: "Over 128 MB: get the extension" with a link to the repo.

## 1.0.90

- Tailored auto search tags: every 2 min the 3 strongest Taste-meter tags become one X search. Strong tags hold their place longer (3 to 12 min); a challenger swaps in only when clearly stronger (1.25×). Removed and Less-of tags leave at once. Same queue, limits and shared tab pacing.

## 1.0.89

- Seek bar: more colour in the fill, taller hit area (24 px), a slightly thicker resting line, grows to 5 px on hover, faint preview fill up to the pointer, time preview sits clear of the line.

## 1.0.88

- Download tooltip shows resolution only (the bitrate size estimate was far off).
- Over-limit message shows the real file size when X sends it, e.g. "Too big for the userscript (4.9 GB)".

## 1.0.87

- Userscript download over 128 MiB: "Too big for the userscript (over 128 MB)" with a link to the extension (was the DownloadHelper link).
- Sizes shown as MB and GB.
- The download link box closes on a click or tap outside it, a wheel swipe or any key.

## 1.0.86

- Download button: label "Download"; hover shows resolution and estimated size (variant bitrate × clip length, nothing fetched).

## 1.0.85

- Folded rail also hides Bookmark and Repost; everything else and its state stays.
- Like, Bookmark and Repost by key while the controls sleep flash as a bare icon (no key face).
- When your clip lengths run out: "Reassessing" with a shuffle icon instead of the long notice.

## 1.0.84

- Drop the 1.0.83 Downloader companion script. The userscript keeps its 128 MiB download; the README points to the extension for larger downloads.

## 1.0.83

- Optional companion script **X Vibe Scroll Downloader** (`x-vibe-scroll-downloader.user.js`, `@grant GM_download`): userscript downloads go to the browser's download manager without the 128 MiB limit, like the extension. The main script stays `@grant none`; without the companion it keeps the 128 MiB in-page path. The companion stands aside when the extension is installed.

## 1.0.82

- Hidden X overlay is fully off: the guard now covers every element inside X's overlay (X's buttons set their own pointer-events), adds `visibility: hidden`, so nothing in it can be clicked, hovered or reached with Tab. Vibe Scroll's own presses on X's buttons still work.

## 1.0.81

- Userscript: back to `@grant none`, so script managers run it in the page again (1.0.79–1.0.80 sandboxed it: no scroll mode, V and Shift+X dead). Tampermonkey Browser API downloads are dropped; userscript downloads use the 128 MiB in-page path and the DownloadHelper handoff. The extension keeps native downloads.
- Chromium extension: fix "Couldn't start download". Chromium reports the tab URL from before X's in-page navigation, so the background checks only the x.com origin; the content script still checks the viewer path and a trusted gesture.
- Resolution pop sits at the lower center. Stronger seek bar gradient.

## 1.0.80

- Fix "X has changed: app state not found" when a script manager sandboxes the userscript (any `@grant` other than none): run in the page through `unsafeWindow` / `GM_addElement`, find X's store from the on-screen video's fiber, and retry briefly before opening.
- Resolution pop: shows the current clip's resolution (SD, HD, Full HD, 4K colour codes) when it changes. Switch: Settings → Quality → Resolution popup.
- X's own video overlay stays hidden by default. Settings → X overlay on click restores the old behaviour.
- Chromium extension: download uses callback-style `chrome.runtime.sendMessage` / `chrome.downloads.download`.

## 1.0.79 (local test build)

- Prefer Tampermonkey's Browser API mode for direct MP4 downloads, so the browser can download large clips to disk. The userscript advances on reported progress or completion.

## 1.0.78 (local test build)

- Offer to open the exact X post for Video DownloadHelper when the userscript finds no direct MP4 or reaches its file size limit.

## 1.0.77 (local test build)

- Default Post age to “Age matters little” when no preference is saved.
- Enable Super Like download-and-skip in the userscript. Compact the profile selector and shorten the Like + confirmation.

## 1.0.76 (local test build)

- Scroll over a More of or Less of tag to open its strength bar and adjust it one level at a time. Leaving the tag and bar closes it and re-sorts the list.

## 1.0.75 (local test build)

- Add direct MP4 downloading to the userscript without new permissions.
- Give each steering option a full-width switch row with its explanation below. Anchor the playback-speed popup beside Play.
- Use a chili icon for Tailored and Taste Console, with a red hover state and a pop when Taste Console opens. The pen toggles profile rename mode.

## 1.0.74 (local test build)

- Use pen and X icons for profile actions. The X asks “Sure?” before removing the saved profile.

## 1.0.73 (local test build)

- Move profile saving, selection, renaming and removal into the themed Steer → Profile menu.
- Tighten the Taste layout and scale tags down to fit their rows. Track pending Likes per clip when returning to a previously viewed post.

## 1.0.72 (local test build)

- Give Steer and Filter the same width and soften the seek bar at rest and its gradient.
- Stabilize the Like indicator per clip and reduce the extra weight of stacked Tailored actions.

## 1.0.71 (local test build)

- Remove the download shortcut from the userscript. The Firefox and Chromium extensions retain native download and Super Like download-and-skip.

## 1.0.70 (local extension test build)

- Package the approved viewer for Firefox and Chromium with a native download button. Download uses the matching direct X MP4, at the highest bitrate available in the post's video data.
- In Tailored, wheel down over Super Like to download and advance after the browser accepts the request. Ordinary Super Like clicks still toggle the mark.

## 1.0.69 (local userscript test build)

- Save named snapshots of Tailored choices in the Taste cog and apply them from Steer. Applying a snapshot starts a fresh learning session.
- Add a rail shortcut that opens the current X post in a new tab for Video DownloadHelper.
- Apply the Taste gradient to playback progress, volume, and glass opacity fills. Soften glass edges, text shadows, and text field focus, and improve tag legibility.

## 1.0.68 (local userscript test build)

- Show a brief top-center Picked by X notice for native picks inside Tailored when Tooltips is enabled.
- Rotate Taste disclosure chevrons to reflect the expanded state.

## 1.0.67 (local userscript test build)

- Default Glass opacity to 40%, strengthen text contrast across Glass looks, and tighten Settings and switch sizing.
- Paint enabled switches with the current Taste gradient. Keep Like + available with the Tailored rail folded.

## 1.0.66 (local userscript test build)

- Lighten both Glass themes and add a shared live opacity slider. Darken and thin the description glass and make the comments drawer more transparent.
- Use raised switches and clip-length buttons, add breathing room in Settings and Taste, soften control shadows, and remove the clipped Taste cog tooltip.

## 1.0.65 (local userscript test build)

- Use a shared skeuomorphic glass finish across viewer controls, with raised surfaces and recessed active states.
- Reduce Taste tag glow intensity by 10%. Keep its settings within the viewport and close the popup when clicking back into the console.

## 1.0.64 (local userscript test build)

- Move Taste settings to a separate cog and popup. Gradient choices preview live beside Steer or Filter.
- Reduce tag tint and keep Current clip chips in sync with More of. Add a glass edge to the Taste settings controls.
- Keep pinned descriptions visible when comments open.

## 1.0.63 (local userscript test build)

- Put Taste gradient and full reset under the Taste cog. Collapse More discovery and Use your reply text by default under More steering options.
- Keep reply-text inference opt-in. Older Learn from comments settings no longer enable it automatically.
- Describe repeat handling in terms of recognized repeats. Remove persistent tag borders and make higher strength levels more visually distinct.

## 1.0.61 (local userscript test build)

- Use your reply text optionally adds topic evidence from replies you post. Other people’s comment text is ignored.
- Taste gradients gain saturation and glow across strength levels. Filter collapses Hidden creators behind an expandable count.

## 1.0.60 (local userscript test build)

- Keep Taste tag inputs focused and preserve text across video changes.
- Add a saved keyboard shortcuts switch to Help. Escape still closes menus.

## 1.0.59 (local userscript test build)

- Move Learn from comments and its explanation into Steer.
- Add twelve Taste gradients with a sample next to each option in Settings.
- Replace both long length chips with And over. On its own it prefers ten minutes and up. With another range it also includes all longer ranges.
- Require unlocking before changing strength, moving, removing or resetting locked Taste tags.

## 1.0.58 (2026-12-02, test build)

- Long-video search (beta): with 10–30 min or 30+ min picked and few such clips waiting, Tailored searches X for your top tags with words long videos tend to carry ("full video", "full episode", "full match", "full game", podcast, documentary, livestream, lecture, interview), at most every 5 min. X has no documented length filter, so this is a heuristic: only clips of your lengths count as found, and the search retires when two pages in a row bring none. Shown as "long videos · beta" under Searching on X; the Clip length line says so.

## 1.0.57 (2026-12-02, test build)

- Clip length, when your lengths run out (often with 30+ min: X sends few long videos): Tailored used to fall back to every length, so after one long clip the feed played like Any. Now it serves only the nearest length that still has clips (30+ min → 10–30 min → 3–10 min …), goes back to your lengths as soon as more arrive, and says so once: "No more clips of your lengths for now · closest lengths next". Clips with no known length are no longer mixed in while lengths are known.

## 1.0.56 (2026-12-02, test build)

- Filter → **Learn from comments** (off by default): your own reply's words, and words several already-loaded comments share on a clip whose caption says little, count as weak topic clues for that clip. Nothing extra is fetched; comment text is not stored. Measured: no gain in the synthetic worlds (docs/TAILORED.md), so it stays an option.
- "Age" is now "Post age".

## 1.0.55 (2026-12-02, test build)

- Like + shows on every clip in Tailored, liked on X or not (once per clip). It is private: nothing is pressed or sent on X; Tailored counts it as a like plus a little more.

## 1.0.54 (2026-12-02, test build)

- Clip length is now a set of lengths to pick, several at once: Any, < 30 s, 30–60 s, 1–3 min, 3–10 min, 10–30 min, 30+ min (X videos can run for hours). Clips outside the picked lengths are left out; clips X gives no length for stay; when none of the picked lengths is left, the nearest lengths come first so the feed never stalls. The 1.0.51–1.0.53 slider carries over (Short only → under 1 min, Long only → 30 s and up).

## 1.0.53 (2026-12-02, test build)

- A tag's pop has a move button: a More of tag goes to Less of (thumbs down), a Less of word goes to More of (thumbs up).
- Removing a tag, or moving it to Less of, stops every search that looks for it: its own, "Search my top tags", a suggestion search and a Community search.
- The open Taste box follows the clip on screen (Current clip and From this video update when the clip changes; before, it only updated on reopen).
- From this video has a × to close it; the bare header opens it again. Remembered.

## 1.0.52 (2026-12-02, test build)

- Current clip: when the clip matches your tags, it shows just those tags, as More of chips with their strength (no "Uses tags:" text). Other reasons stay as a line.

## 1.0.51 (2026-12-02, test build)

- Clip length weighs heavily: Short / Long clips **only** at the ends of the slider (Long only leaves out clips under 30 s, Short only leaves out clips over 1½ min; unknown length stays; if nothing of that length is left, the closest lengths come first). The middle stops reorder ("Shorter / Longer clips first"), with 4× the old weight.
- More discovery off is now **Fewer repeats** instead of repeats allowed: a clip already served in this feed is taken out of X's next pages before it plays (no on-screen skipping). On adds: clips from earlier feeds move to the end of a page, and a repeat that still reaches the screen is skipped.
- Footer: "Session preference based on N clips".

## 1.0.50 (2026-12-02, test build)

- Less of words take the same 1–10 strength as More of tags: click a word for the pop (− / + / ten steps); the glass glows in the heart colour as it gets stronger.
- Lock a tag (More or Less) from its pop: locked tags come first, in the order you locked them, and keep their place; the rest sort by strength. Locking a learned tag makes it yours.
- More discovery moved to Steer, right under Your taste ↔ Surprises.
- Tailored no longer serves videos you liked on X, or the same video reposted by another account (matched by the video's own id), besides clips it already served. Liked clips still teach your taste, and a quick skip never counts against a clip you liked.
- Wording: "Current clip" (was "This clip"); "Uses tag: cats" / "Uses tags: cats · jazz"; "Matches your preferences"; "1 in 6 from X's own algorithm"; footer "Preferences based on N clips this session".
- Sliders show a small tick at each stop.
- Start over = a new session (your tags and settings stay; it asks "Sure? New session"). Settings → **Reset all Tailored taste** (was Clear Tailored data) wipes everything in every tab and starts new.
- Help: the + and − keys for Super Like / Less look alike (+ was drawn as a separator).

## 1.0.49 (2026-12-02, test build)

- Taste console wording:
  - "This clip" says why in plain words: "Picked by X to keep things fresh", "This creator often posts what you like", "Its Community often posts what you like", "Like the clips you liked and watched" (was "Close to what you watched this session"), "Order from X until Tailored learns your taste".
  - Where the words mean X's feed, X is drawn as its logo (a local SVG, nothing fetched).
  - Familiar ↔ New is now **Your taste ↔ Surprises**, with a plain line per stop, e.g. "Some surprises · 1 in 6 straight from X" (was "X's own pick every 6th clip").
  - Footer: "Your taste so far: N videos you watched or liked" (was "Learned from N videos in this tab"); empty: "Watch or like a few videos to start".

## 1.0.48 (2026-12-02, test build)

- Tailored understands weak captions better (`reco/infer.js`):
  - **Creator topic:** what a creator's other clips in the pool are about. At least two of them must match your taste; one post or a bio alone gives nothing, and a mixed creator gets less.
  - **Community topic:** the same for an X Community's other clips. One good clip never lifts the whole Community.
  - Three separate scores: the clip's own match, creator topic (capped at 0.3) and community topic (capped at 0.1). Inferred scores only add what the clip's own words lack, so a hashtag that already matched is not counted again. Nothing is inferred for a clip that matches a Less word, or from a creator or Community that leans towards one; hidden creators stay hidden.
  - A clip with nothing written matches at half strength through the creator's bio (was full strength).
  - People you follow and Communities are no longer learned as words (they were counted twice); following keeps its small fixed lift.
- Related Communities as a candidate source: when a Community's clips mostly match your taste, Tailored searches X once per session for the words its clips share with your taste, behind your own searches in the queue.
- Taste button moved under the feed switch, so it reads as a control for the whole Tailored feed (it was under Less). It stays visible when the controls are folded.
- Comments: selecting text (drag, double or triple click) no longer opens the post, so it can be copied. A plain click still opens the post in a new tab, a quarter second later (time to tell it from a double click). A click on text you just selected clears the selection first.
- Wheel on the time: ±2 s per step (was ±1 s).
- Fix: a clip X served again could be pushed out of the pool by the same page's new clips and break the page's ranking.
- Visual tags (assessment only, nothing shipped in the userscript): see docs/VISUAL-TAGS.md.

## 1.0.47 (2026-12-02, test build)

- Taste console in two tabs:
  - **Steer:** This clip, Familiar ↔ New slider (replaces Focus / Balanced / Explore; 5 stops, X's own pick every 12th … 3rd clip; your old Mix carries over), More of, From this video.
  - **Filter:** Clip length (short ↔ long), Age (fresh ↔ any time), Less of, hidden creators, More discovery, Searching on X.
  - More of tags are sorted strongest first. Clicking a tag opens a small pop right under it with − / + and the 10-step bar. The order stays put while it is open and re-sorts when you close it, so the tag doesn't slip away. Glow still shows strength.
- Skip repeats is now **More discovery:** clips served in this feed stay out of X's next pages; clips from an earlier feed in this tab move to the end of the page instead of being skipped. Scroll-back still replays.
- Fresher, wider discovery (Tailored):
  - Freshness counts more: weight 0.3 by default (was 0.15), halving every 24 h (was 48 h); the Age slider sets it from 0.6 to 0.
  - Fast-rising clips rank higher (likes, reposts and replies per hour since posting).
  - People you follow rank a little higher, and posts from people you follow or in an X Community are learned like topics.
  - Searches look only at the last 7–90 days (Age slider; 28 by default), leave out up to 3 hidden creators, and "Search my top tags" also searches people you follow. Next pages are fetched every 30 s at most (was 1 min), one per feed page.
- A reply you post counts like a repost on that clip; opening its comments counts a bit more (0.1, was 0.05).
- Back (browser Back, X's close, V) lands on the post of the clip you were watching, not the page the feed was opened from.
- Fix: the Taste box no longer takes the arrow keys on open; it gets focus itself so keys keep driving the video.

## 1.0.46 (2026-12-02, test build)

- Minimal look: the chosen Mix button (Focus / Balanced / Explore) was white text on a white thumb; now dark text, like the feed switch.

## 1.0.45 (2026-12-02, test build)

- Taste console, More of: a tag's strength is no longer set by scrolling (the wheel's speed made it jump mid-scroll). Click a tag to open a 10-step strength bar under the field: click or drag to a step, the level is saved once when you let go; arrow keys, 1–9 and 0 (= 10) work too. Click the tag again, Enter or Escape closes it.
- More tags are glass: a lime-cyan tint, ring and glow that power up toward 10; text stays readable in every look. The hint line no longer overflows the box.
- Footer reads "Learned from N videos in this tab" instead of "N clips noted this tab".
- "Clear Tailored data" wipes everything Tailored keeps: saved tags, strengths, Less words, hidden creators, Mix, the search queue and timing, and what this tab learned. Other open x.com tabs forget theirs at once too. Only a wait X asked for still holds.

## 1.0.44 (2026-12-02, test build)

- Several tabs: saved choices (typed tags, strengths, Less words, hidden creators) were overwritten by whichever tab saved last, so a tag added in one tab vanished at the next like in another. Saves now merge each tab's own changes into what is stored, and other tabs pick up changes at once. Search spacing and X's waits are shared by all tabs.
- Taste console:
  - Mix: Focus / Balanced / Explore sets how often Tailored plays X's own pick (every 12th / 6th / 3rd slot) and how hard it avoids clips like the last few. Saved, shared by tabs.
  - "This clip" says why the clip on screen is there: matches your tags, close to this session, X's own pick, or X's order while Tailored is still learning.
  - Footer: how many clips this tab has noted, and "Start over" (asks once) to reset this tab's session; saved tags stay.
- Tests: `eval/tabs.test.js` (merge), adapter check updated for the shared search gate.

## 1.0.43 (2026-12-02, test build)

- Like / Bookmark / Repost: the button shows the new state the moment you press, and holds it until X's own record catches up (up to 4 s). In 1.0.41/1.0.42 the heart stayed off after a like until X updated, and a quick second wheel on Next could unlike.
- Like + is now worded as what it does: "A bit more like this" (tip and a short confirmation), still a small badge on the heart in Tailored.
- Skip repeats, Algorithmic and Creator feeds: posts and media already served in this feed are left out of X's next pages before they play, so they are not flashed and skipped on screen. A page of only repeats is kept as is so X keeps loading more; the on-screen skip stays as the fallback and shows the repeat when nothing new is left.
- Taste console (tag button in Tailored): More of and Less of are tag fields like a form's tag input (small rounded-rectangle chips with the input inside the same box; Backspace in the empty input removes the last tag). A More tag's strength 1–10 is set by scrolling over it or with the arrow keys (Delete removes); its tint follows the strength. Suggestions read "From this video" with two worded buttons: Tag (keeps it in More of) and Search (searches X once). "Searching on X" lists the live searches, each removable.
- New `eval/repeats.test.js` for the page filter.

## 1.0.42 (2026-12-02, test build)

Design system and stability pass over 1.0.39–1.0.41. No ranking-weight changes.

- Design system: [DESIGN.md](DESIGN.md) (principles, tokens, component rules) and [AGENTS.md](AGENTS.md) for every agent. All colours, glass, shadows, radii and motion now come from one `TOKENS` object (Glass dark/light, Minimal, Minimal bar); the CSS token block and the comments drawer are generated from it. `eval/design.test.js` fails on colour literals outside `TOKENS`, looping animations, native `title` tooltips, font sizes that ignore Size, and `@version` / `VERSION` drift. Rendering unchanged except Minimal's parked power-button halo (same halo as the rail). Reference screenshots per look in `docs/design/`.
- Taste box back to the compact look: sized to its content (max 236 px × size), pill chips, no title header. More chips keep the 1–10 strength with a small − level + inside the chip (faint until hovered). Searches and suggestions are pills with icon buttons; search chips hide `-word` exclusions.
- Like + is a small badge on the heart's corner (only in Tailored, on a liked post, until used) instead of a "+" row that shifted the rail.
- Fix: Like + never counted (its once-per-post key collided with Like's).
- Fix: Like / Bookmark / Repost state falls back to X's button when X's store has no flag for the post (1.0.41 showed it as off).
- Fix: a repost confirmed after a quick swipe no longer leaves X's repost menu open; no "couldn't reach" toast for a post you already left.

## 1.0.41 (local userscript test build)

- Restore normal rail idle behavior and read each post’s own X action flags.
- Like + adds 0.05 once per liked post in Tailored.
- Restore compact Taste tiles with ten editable levels. Suggest tags from the current video and allow individual queued searches to be removed.

## 1.0.40 (local userscript test build)

- Selected Like and Repost controls stay visible on the idle rail. Unknown X action state retains the last reading for the current post.
- Your taste shows ten strength levels with editable More of rows. Manual levels are saved as explicit choices and affect local matching.
- In Tailored, a + beside an already liked post applies one session Super Like.

## 1.0.39 (2026-12-02, local test build)

- Finalize Tailored viewing observations through the main loop on SPA viewer exit, and immediately when disabling controls or leaving Tailored mode.
- Honor full server-requested rate-limit waits, including numeric and HTTP-date Retry-After; use the later wait when both headers exist.
- Expire inferred evidence in already-open tabs after six hours of inactivity. Preserve saved tags/exclusions/hidden creators, deduplication of already served videos and server wait times; discard expired observations and supported searches. Hidden-tab/background saves do not renew activity.
- Regression checks cover the actual main-loop entry path, inactivity before new feedback, and waits exceeding two hours. Ranking weights unchanged.

## 1.0.38 (2026-12-01, test build)

Tailored stabilization: reliable evidence, session timescales, steadier discovery. No new features.

- Watching counts qualified playback only: media time that advanced while the clip was on screen, playing, buffered and the tab visible. Seeks and jumps, paused, buffering and hidden-tab time count nothing; speed is accounted for. Watched = 90% of the clip (half of a clip of 2 min+), weaker for clips under 20 s. Automatic loops are neutral; a replay counts only when you jump back with the scroll-mode controls. Leaving before a clip really played is unknown, not dislike; leaving the viewer is never a skip. Judged once per clip, also on viewer exit and page close.
- One bounded entry per post: Super Like +1 and Less-topic −1 win; like, bookmark, repost and watched combine with diminishing returns up to 0.5; comments and profile visits add at most 0.05 (curiosity). The same action twice counts once.
- Two layers in the session: everything this session, and recent intent (halves every 4 posts). No per-signal fade, so actions on one post no longer shrink other interests. One slot in six ranks by the whole session so earlier interests keep a seat.
- Confidence separate from similarity: a lone weak signal no longer scores like a full-strength topic.
- Undo removes the Super Like's part exactly; no opposite preference is left behind.
- Session scope: inferred evidence lives in `sessionStorage` (kept on refresh and viewer exit, gone when the tab closes or after 6 h untouched). Typed tags, Less words and hidden creators stay saved. 1.0.37's lasting profile is dropped on first start; those saved choices carry over.
- Discovery: a queue of up to 4 supported searches; next pages rotate between them. Same limits; on HTTP 429 no search until X's reset time (15 min at least); other errors back off 1–30 min; undone topics are cancelled and late results discarded; empty topics are retired.
- Console lines are off by default (`localStorage['x-vibe-scroll:debug'] = '1'` for counts).
- Privacy policy and README now state the search requests (since 1.0.24).

## 1.0.37 (2026-12-01, test build)

- Comments count: opening a clip's comments (0.2 of a Super Like, creator +0.05); opening the creator's profile from the caption box or the comments (0.15, creator +0.25); opening someone else's profile from the comments counts as comment engagement. Once per clip each.

## 1.0.36 (2026-12-01, test build)

- Shorter memory: taste halves every day (was 30 days), and every new signal pushes older ones back by 3% (half after about 23 signals), so what you do now leads. Taste tags fade the same way.
- Taste tags glow with strength: weak tags fade out, stronger ones go green, the strongest is a full lime, cyan and magenta gradient with a glow (static, no animation).

## 1.0.35 (2026-12-01, test build)

- Taste tags and search words skip filler: a much longer stop list (it's, same, took, …), no words with apostrophes, and a word is shown as a tag only once two clips taught it (hashtags and typed tags always). Older one-clip tags hide until reinforced.
- The Taste box updates live while open (new tags pop in), and Super Like / Less keys keep working with it open; it never redraws while you type in it.

## 1.0.34 (2026-12-01, test build)

- Taste box: a tag button on the rail in Tailored opens what Tailored has learned, as editable tags. More of (green, stronger tags brighter), Less of (red), Hidden creators, and the current search. Type a tag + Enter to add (adds it like a Super Like and searches it); × removes (forgets it in the ranking; for a creator, shows them again). "Search my top tags" searches your three strongest.
- Taste tags are learned from Super Likes (1), reposts (0.6), bookmarks (0.5), likes (0.35), watched to the end (0.1), quick skips (−0.1); they fade like the rest (half in 30 days). Hidden creators keep their @handle for the box.

## 1.0.33 (2026-12-01, test build)

- More is now called Super Like (button label, tooltip, keys list, help).

## 1.0.32 (2026-12-01, test build)

- Bookmark (0.5 of a More, creator +0.15) and repost (0.6, +0.2) count, made here or already on X. All signals on one post add up: More + like + bookmark + repost = 2.45 Mores.
- Video form: length (under 15 s, under 1 min, under 3 min, longer), shape (tall, square, wide) and quality (short side under 720, 720, 1080+) are light tokens (0.3), so the form of clips you like is learned with their topic; sharper video gets a small lift (0.1). Topic stays dominant.

## 1.0.31 (2026-12-01, test build)

- Quieter feedback: More shows a small green dot on its button instead of a toast (again when the search finds clips); Less shows a red dot. Short toasts only where needed: "Taken back", "Hidden · − again: topic", "Topic instead". The "N new videos" toast is gone.

## 1.0.30 (2026-12-01, test build)

- Weights (share of one More): like 0.35 topic / +0.1 creator (was 0.1 / +0.03), watched to the end 0.1 (was 0.15). Deliberate signals now outweigh passive ones. Applies to likes made here (button, L, wheel) and to posts already liked on X.

## 1.0.29 (2026-12-01, test build)

- How you watch counts, weakly and on this device: a clip watched to the end or replayed = a little more (0.15 of a More); swiped away within 2 s = a little less of its topic (0.1). Once per post per visit; a More or Less on the post wins.
- Checked: X's own video descriptions (`post_video_description`, `grok_annotations`) are empty in the feed data (0 of 146 clips), so they're not used.

## 1.0.28 (2026-12-01, test build)

- Each clip is also matched by its creator's bio (single words, weight 0.25; 0.6 when the caption has under 3 words) and by the @accounts it mentions. Live sample: bio on 87% of clips, rescues 19 of 33 caption-less ones; mentions 13%.
- `vector()`: terms lighter than 1 keep their weight (was `1 + log(tf)`, negative below 1).

## 1.0.27 (2026-12-01, test build)

- Sharper search words: hashtags, then words that are specific but shared with other posts, boosted by what your Mores have in common; search-only stop words; words as written (no stripped plural). Example: "my cat knocks the glass off the table" searched `knock OR glass OR off`, now `cat OR knocks OR glass OR table`.
- Topics you press Less on (the second press) add their two main words to an exclusion list (`-word` in searches, last 20 kept).

## 1.0.26 (2026-12-01, test build)

- Placebo removed: More teaches the post's own topic and searches for it; likes count again (weak); data back in `x-vibe-scroll:tailored`. Console lines per page and search stay for tuning.

## 1.0.25 (2026-12-01, test build, placebo on)

- Sooner: X is handed 4 posts per feed page instead of 12, so it asks for the next page sooner and a More shows within a few swipes; held-back posts stay in the pool.
- Stronger: ranking weights liked 2 (was 1), freshness 0.15, X rank 0.05; variety 0.2; X's own pick every 6th slot, counted across pages (`offset` in compose). Offline eval: all 8 checks pass.
- Placebo twist is now volcanoes & lava.

## 1.0.24 (2026-12-01, test build, placebo still on)

- Tailored finds new videos: after a More, one search on x.com for that post's topic (its hashtags, then its rarest words; videos only), the same POST request X's search page makes, with X's own query id and web token read from X's main script. Results join the pool; while you watch, each new feed page fetches the next results of that search (once a minute, for 30 min). At most one search per 15 s, the same words once per 10 min. Requests go to x.com only.
- Placebo build: the search is for trucks and factories.

## 1.0.23 (2026-12-01, test build)

- Console line per feed page in Tailored (`[X Scroll Mode] Tailored page`: counts and match scores only), and why a page was skipped. For the placebo check; to be removed.

## 1.0.22 (2026-12-01, test build: placebo check, not for release)

- `PLACEBO.on`: More teaches a fixed off-topic probe (trucks, factories) instead of the post, with stronger ranking weights (liked 3, variety 0.1); likes are ignored; data in its own key `x-vibe-scroll:tailored-placebo`. Shows that the feed follows More rather than X's order. To be removed.

## 1.0.21 (2026-12-01, userscript only, test build)

- Tailored: a like made with the rail (button, `L`, next-button wheel) counts at once as a very weak "more", once per post. Before, only posts X sent back already liked counted.

## 1.0.20 (2026-12-01, userscript only, test build)

- Tailored: More is remembered per post, like a like. The button is green whenever you are on a post you marked, after a reload too; pressing More (click or `+`) on a marked post takes it back (`more-undo` in `reco/profile.js`). Replaces 1.0.19's click-only lit state.

## 1.0.19 (2026-12-01, userscript only, test build)

- Tailored: clicking More keeps it green on that post (also when you come back to it); the `+` key only flashes it. Both give a short pop.

## 1.0.18 (2026-12-01, userscript only, test build)

- Tailored feed: a third feed beside Algorithmic and Creator, ranked on this device by the engine in `reco/` (joined into the script by `tools/build.js`). It re-ranks each feed page X sends (12 posts) and adds video posts captured from other X pages (Home, profiles); X's own order is untouched in Algorithmic.
- More / Less buttons on the rail in Tailored (keys `+` / `−`). Less hides the creator; Less again within 6 s brings the creator back and marks the topic instead. Hidden creators are skipped.
- Posts you have liked give a weak starting direction.
- Data stays in this browser (`localStorage` key `x-vibe-scroll:tailored`); Settings → Clear Tailored data (two clicks).

## 1.0.16 (2026-12-01, userscript only)

- Firefox: works on a normal reload, not only after a hard refresh. In the script-manager sandbox the script re-runs itself in the page through a script element, which x.com's CSP blocks without its nonce; a hard refresh let the script manager rewrite the header, a normal reload (page from X's service worker) did not. The element now carries the nonce of X's first script and is added before that script runs.
- One console line per load (`[X Scroll Mode] started`, with late / service worker / ready state); a blocked run says so with the same details.
- Comments panel follows the look and theme: Glass dark or light panel (text recoloured only when X's own theme would clash), Minimal with no panel and white text on a dark halo.

## 1.0.15 (2026-12-01)

- Store readiness: the extension is listed as "Vibe Scroll for X", with "Not affiliated with X Corp." in its description.
- Permanent Firefox add-on ID `x-vibe-scroll@n1stark` (was a placeholder).
- Icons (16, 48, 128 px; sources `icons/icon.svg`, `icons/icon-16.svg` for the 16 px size) in both manifests.
- LICENSE names the project (Vibe Scroll for X, n1Stark) and keeps the x-scroll-mode notice (maiki74).
- The Chromium manifest is now in the repo (`chromium/manifest.json`).
- `PRIVACY.md`: privacy policy for the store listings (no data collected).

## 1.0.14 (2026-12-01)

- Reload in the feed works when the script manager injects after X has started (Firefox on a normal reload, with X served from its service-worker cache). The script now switches the feed on once X's store is up and reopens the post's feed, including when X has already sent the page back to the post. Before, only a hard refresh worked.
- The caption box hides while the comments are open, and comes back when they close.
- Controls 15% bigger by default (size 100% = old 115%).
- Hardening: one failing step no longer stops the update loop (each error logged once); the controls are put back if the page drops them; keydowns without a key (autofill) and events on `window` no longer throw.

## 1.0.13 (2026-12-01)

- Comments are off by default again on every visit to scroll mode; **T** or the button opens them.

## 1.0.12 (2026-12-01)

- Size 100% lowered to the old 155%. Text grows less than the controls (old 135%), so menus and help stay compact.
- Type scale tidied to four sizes (10 caps, 11 secondary, 12.5 body, 14 title). Menu and help rows regular weight, bold capped at 700. Key caps follow the text size.

## 1.0.11 (2026-12-01)

- Help opens beside the wheel-guide labels instead of under them, and narrows to the room left.

## 1.0.10 (2026-12-01)

- Size rescaled: the new 100% is the old 165% (lowered in 1.0.12). Steps 60–130% (60% is about the old 100%). The saved size resets to 100%.
- Like, Bookmark, Repost and Comments icons about 40% bigger, and they now follow the Size setting.

## 1.0.9 (2026-11-30)

- Click outside the comments now closes them on x.com: the viewer itself sits in X's `#layers`, so only X's popups (menus, dialogs, hover cards) without the feed are exempt.

## 1.0.8 (2026-11-30)

- Comments open on every visit to scroll mode; T, the button or a click outside closes them until the next visit. Nothing saved.
- A click outside the comments only closes them, like the menus: X's overlay doesn't open. X's own menus and dialogs from the comments still work.
- Comments icon in Twitter blue.

## 1.0.7 (2026-11-30)

- Comments button on the control strip, key **T**: turns on X's own comment drawer, which X builds into the viewer but never shows. Floats over the right edge as glass in X's colours, follows each swipe, remembered. Off by default.
- In the drawer, x.com links and posts open in a new tab, so the feed stays. Wheel and drag over it scroll the replies, not the feed.
- The caption box steps aside from the drawer.
## 1.0.6 (2026-11-30)

- Repost button on the control strip, key **R**: presses X's repost button and picks *Repost* (or *Undo repost*) from X's menu; never Quote. Green when reposted, flashes like L/B.
- Skips 1.0.4/1.0.5 (used for Safari test builds)

## 1.0.3 (2026-11-30)

- Runs with any script manager's default settings: in a sandbox (Firefox) it re-runs itself in the page
- Runs once per page (`window.__xvsRan`)

## 1.0.2 (2026-11-30)

- Install, `@updateURL` and `@downloadURL` served from jsDelivr (`cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/…`), for networks that can't reach raw.githubusercontent.com. `@main` is cached up to 12 h.
- Published on [Greasy Fork](https://greasyfork.org/en/scripts/608355-x-vibe-scroll-browser), synced from this repo; README button points there
- Extension downloads in `dist/` (Firefox and Chromium zips); README install rewritten (Direct install first)
- No code changes

## 1.0.1 (2026-11-30)

- Renamed X-Algo-Scroll → X Vibe Scroll (Browser); repo `n1Stark/x-vibe-scroll`
- Userscript file `x-vibe-scroll.user.js`; new `@name`/`@namespace`, so script managers install it as a new script. Remove the old one.
- Settings key unchanged (`x-scroll-mode:settings`): saved settings carry over
- No code changes

## 1.0 (2026-11-30)

The extension (`content.js`) and the userscript (`x-vibe-scroll.user.js`) share one code base. The userscript is `content.js` plus a header.

**Feed**
- Unlocks X's algorithmic video viewer on desktop (feature switches, 400 px width report, cache drop)
- Creator feed (`?mode=profile`), which rolls into Algorithmic at the end
- Skip repeats by post id and media id, never on scroll-back
- Quality through hls.js levels, with master-playlist trimming as fallback

**Input**
- Wheel: 1 gesture = 1 video (180 ms quiet window)
- Wheel on controls: speed step, like + move, ±1 s, ±1% volume
- Keys handled in the capture phase, ahead of X's shortcuts. Keys never wake the controls.
- While X's overlay is visible, its controls and scroll panels receive input untouched
- A click outside an open menu only closes the menu

**Caption box**
- Long-post text (`note_tweet`), bold/italic from `richtext_tags`, expanded `t.co` links
- Emoji in the system or browser emoji font (Twemoji Mozilla on Firefox)
- #tag / @user links on the same site, opened in a new tab with `noopener`
- Folds to 3 lines after the first rest; click toggles the full text
- Moves by the header; resizes by the edges or corner grip (`capW`, `capH`)
- Avoids overlapping the control strip

**Controls**
- States: asleep, near (90 px, faint), lit. The time leaves last and returns first.
- Fold, hide (time + power only), drag, reset by double-click
- Power off (**Shift + X**): stays in the feed and hands input back to X. The button parks top right, blinks 4×, then goes dark.
- Tooltips with key caps; start-up wheel guide (one control at a time); no looping animations
- Looks: Glass (light/dark) and Minimal; size 75–150%

**Security**
- No network requests of its own, no `eval` and no `innerHTML`
- `window.open` only for same-origin URLs
- Handles must match `^\w{1,15}$`; the avatar must come from `https://pbs.twimg.com/`

## 0.5

Fork of [x-scroll-mode](https://github.com/maiki74/x-scroll-mode) by maiki74 (MIT).
