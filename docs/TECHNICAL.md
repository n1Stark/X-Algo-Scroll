# Technical guide

How X-Algo-Scroll 1.0 works, where things live in the code, and how to change it safely.

## One code base, two packages

| File | What it is |
| --- | --- |
| `content.js` | The whole program. The extension loads it as a content script in the page's own JS world (`"world": "MAIN"`, `"run_at": "document_start"`). |
| `x-algo-scroll.user.js` | The same code with a Tampermonkey header (`@grant none`, `@run-at document-start`, `@inject-into page`). |
| `manifest.json` | Firefox 142+ manifest. A Chromium 111+ manifest is kept separately (PR #2). |

**Release rule:** the userscript body (everything after its 17-line header) must be byte-for-byte `content.js`:

```sh
tail -n +18 x-algo-scroll.user.js | cmp - content.js
```

Bump `@version` in the userscript, `const VERSION` in the code (shown in the help) and `"version"` in the manifest together.

The script uses no extension APIs and asks for no permissions. It needs the page world to read X's React and Redux state.

## Map of `content.js`

The file is one IIFE, in this order:

1. **`X` names** (top): every selector, feature switch and test id taken from X's code. When X changes its site, look here first.
2. **Settings** (`settings`, `saveSettings`): one JSON object in x.com's `localStorage` under `x-scroll-mode:settings`. Every value is checked on load, and anything unknown falls back to its default. Defaults: quality best, speed 1, volume 0.2, Algorithmic feed, skip repeats on, progress bar on, caption box on, tips on, wheel guide on, Glass look, dark, size 100%.
3. **Opening the viewer**:
   - `prepare` turns on X's hidden switches (`X.flag`, plus `X.profileFlag` for Creator) and reports a 400 px screen width, because the viewer sends wide screens back to the post.
   - `forget` drops the post from X's cache so X fetches the full next-videos list.
   - `navigate` changes the address so X's own router opens the viewer.
   - `close` and `addressChanged` put everything back on exit.
4. **Video quality**: the main path sets the level on the video's hls.js instance (`findHls`, `applyQuality`). The fallback trims master playlists in X's own XHR responses (`pickVariant`). The script never makes a request of its own.
5. **Inside the feed**:
   - Moving: `step` (X's pager, else a scroll fallback), the wheel handler (one gesture = one video) and a mouse drag.
   - `checkCreatorEnd` rolls Creator into Algorithmic.
   - Skip repeats.
6. **X's own overlay**:
   - `xUiGuard` keeps it invisible until the user clicks the video.
   - `stealth` shows it invisibly for a moment when like or bookmark needs X's buttons (`pressX`, `toggleAction`).
   - `onXControl` and `inXScroller` hand X its own clicks and scrolls while the overlay shows.
7. **Keys**: one capture-phase `keydown` handler. Keys never wake the controls.
8. **UI** (`ui`): everything we draw, in a shadow root so X's CSS can't reach it. Styles are the `CSS` string, and icons are SVG bodies in `P`, parsed with `DOMParser`.
9. **Main loop**: one `requestAnimationFrame` loop that runs only while the viewer is open. It updates the time and progress, the wheel guide and the caption box.

## The refined functions

### Waking the controls: `ui.nearControls`, `wake`, `setIdle`
- The controls have three states, like the power button:
  - **Asleep** (`.idle`): only the time shows, dim.
  - **Near** (`.near`, the mouse within 90 px of the strip's edges): faint.
  - **Lit**: the mouse is on them.
- `pointermove` calls `wake()` only when `nearControls` is true. Elsewhere it puts them to sleep after 0.5 s.
- `setIdle` refuses to sleep while paused, while a menu is open or during the start-up guide.
- After a mouse click our buttons drop focus, because a focused button kept the strip lit.
- The time fades last and comes back first: the other items wait 0.15 s to come back and leave at once.
- **L** and **B** add `.flash` to their button for 0.9 s, so only that icon shows.

### Caption box: `postRuns` → `fillCaption` → `fitCap` → `placeCap`
- `postRuns(id)` reads the post from X's state:
  - The long text (`note_tweet`) wins over `full_text`.
  - It splits the text into runs `{ text, b, i }` from X's rich-text tags (counted in code points).
  - It expands `t.co` links, drops the media link and decodes `&lt; &gt; &amp;`.
- `fillCaption(runs)` builds the text with `<b>`/`<i>`, links `#tags` and `@users` (same-site paths), and wraps emoji in `.emo` spans that use the browser's emoji font (Twemoji Mozilla in Firefox). All text goes in as text nodes, never as HTML.
- `fitCap()` shrinks the box to the lines that show when it's folded, so a long hidden paragraph never leaves blank space.
- `placeCap()` puts the box at its saved spot (centre x, bottom y), or lower centre above the progress bar. It then steps it aside if it would cover the controls.
- `capRestSoon` handles resting: unpinned it fades, pinned it dims (unless *Pinned box always awake*). On its first rest, long text folds (`.short`).
- A click on the box toggles `.full` and `.short`. It is ignored on buttons, links and the grip, after a drag, or when it ends a text selection.
- Resizing: `capEdge` finds the edge or grip under the pointer. Width and height are saved as `capW` and `capH`.
- Clicks that end a drag or resize are swallowed for 300 ms (`capDragged`), and only for real (trusted) clicks.

### Wheel guide: `introGuide`, `syncGuide`
- On start, `introGuide` runs a tour: one control at a time, 1.7 s each. The controls stay lit until it ends, then both fade together.
- With the help open, all labels show at once and are spaced so they never overlap.
- No looping animations, to keep the page light.

### Power: `setPower`, `ui.syncPower`
- Off keeps the user in the feed: Creator switches to Algorithmic, and X's overlay is unguarded.
- Our controls, caption box and progress bar hide, and every handler checks `live()` first.
- The power button parks top right, blinks four times (`.blink`), then goes dark until the mouse comes near.

### Tips with keys: `splitTip`
- A tip written as `"Like   L"` (three spaces) is split by a `MutationObserver` into `data-tip="Like"` and `data-key="L"`.
- CSS draws the key as a key cap with `::before`. Its width comes from `--kw`, the key's length, so the tip saves room for it.

### Clicks outside menus
- A `pointerdown` outside our UI while a menu is open closes the menu.
- That press's mouse and click events are then swallowed (`eatClick`), so X doesn't open its overlay.

## Privacy and safety rules

These hold for every change:
- **Local only.** No `fetch`, no requests of our own, no remote code, no `eval`, `new Function` or `innerHTML`. Icons are constant SVG parsed with `DOMParser`.
- **Text as text.** Post text, handles and tips go in through `textContent` or text nodes.
- **Links stay on x.com.** `window.open` runs only for same-origin URLs, with `noopener`. Handles must match `^\w{1,15}$`, and the avatar must come from `https://pbs.twimg.com/`.
- **Storage:** only our settings object, in x.com's `localStorage`.
- **Caption links must stay clickable.** Check #tags, @users and the author link with real clicks after every change.

## Testing

There is no test suite in the repository. During development a mock page that copies the parts of x.com the script relies on was driven with Playwright in Chromium (177 checks for 1.0). Before a release:
1. Load the extension (Firefox: `about:debugging`, Chromium: *Load unpacked*) with Tampermonkey turned off, and try both feeds, the wheel actions, like and bookmark, the caption box links, power off and on, and hiding.
2. Install the userscript in Tampermonkey with the extension turned off, and repeat.
