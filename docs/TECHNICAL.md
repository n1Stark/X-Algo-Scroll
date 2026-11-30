# Technical notes

## Files

| File | Role |
| --- | --- |
| `content.js` | Entire program. Extension content script: `"world": "MAIN"`, `"run_at": "document_start"`. |
| `x-vibe-scroll.user.js` | 17-line userscript header + `content.js`. `@grant none`, `@run-at document-start`, `@inject-into page`. |
| `manifest.json` | Firefox 142+ (MV3). Chromium 111+ manifest: PR #2. |

No extension APIs, no permissions. Page world is required to reach X's React/Redux state.

## Release

```sh
tail -n +18 x-vibe-scroll.user.js | cmp - content.js
```

Bump together: `@version`, `const VERSION`, manifest `"version"`. Rebuild `dist/x-vibe-scroll-firefox.zip` (manifest, content.js, LICENSE) and `dist/x-vibe-scroll-chromium.zip` (same, manifest without `browser_specific_settings`, plus `"minimum_chrome_version": "111"`).

## content.js layout

One IIFE, in order:

1. **`X`**: every selector, feature switch and test id taken from x.com. First place to check when X changes.
2. **Settings**: one JSON object in `localStorage['x-scroll-mode:settings']`. Validated on load; invalid values fall back to defaults.
3. **Viewer open/close**
   - `prepare`: sets `X.flag` (`explore_relaunch_enable_immersive_web`), plus `X.profileFlag` for Creator; `screen.width` → 400.
   - `forget`: deletes the post from X's entity cache, forcing a fresh next-videos request.
   - `navigate`: `pushState` to `/<user>/status/<id>/mediaViewer` (+ `?mode=profile`), handled by X's router.
   - `close`, `addressChanged`: restore width, switches and cache.
4. **Quality**: `findHls` + `applyQuality` set the hls.js level. Fallback: `pickVariant` trims master playlists in X's XHR responses. No own requests.
5. **Feed**: `step` (X's pager, scroll fallback), wheel (one gesture = one step, 180 ms quiet), drag, `checkCreatorEnd`, skip repeats (post id + media id).
6. **X overlay**: `xUiGuard` hides it until the video is clicked. `stealth` + `pressX` + `toggleAction` drive X's like/bookmark buttons. `onXControl`, `inXScroller` pass through X's own input while its overlay shows.
7. **Keys**: one capture-phase `keydown`. Keys never wake the controls.
8. **UI** (`ui`): shadow root. Styles in `CSS`; icons in `P` (constant SVG via `DOMParser`).
9. **Loop**: one `requestAnimationFrame`, active only in the viewer: time, progress, guide, caption.

## Mechanisms

**Sandbox escape (userscripts)**: the IIFE is named `xvs`. It is sandboxed when:
- Firefox: `window.wrappedJSObject` exists and differs from `window` (Xray sandbox, e.g. Tampermonkey's UserScripts API mode).
- Elsewhere: `browser.runtime.id` or `chrome.runtime.id` is visible (an extension world, e.g. Safari Userscripts in content mode). The page world never sees it.

If sandboxed, it appends `<script>(${xvs})();</script>` and returns, so the code runs in the page world. Only its own source is injected. x.com's CSP allows inline scripts only with its nonce (`'unsafe-inline'` is ignored next to a nonce); Safari enforces it on extension-inserted scripts, Firefox does not. So outside Firefox the element copies `.nonce` from X's first `script[nonce]`, waiting for one with a `MutationObserver` (or `DOMContentLoaded`). `window.__xvsRan` prevents a second run. `@inject-into auto`: Userscripts (Safari) tries the page, which CSP blocks, then falls back to content.

**Fine wheel** (`fineWheel`: time ±1 s, speaker ±1%): one tick per event for notched wheels (Firefox line mode; pixel deltas ≥ 50). Small pixel deltas (trackpads, smooth mice) tick on the first event of a gesture, then once per 50 px; 180 ms of quiet resets.

**Wake**: `ui.nearControls` (90 px), `wake`, `setIdle`
- States: `.idle`, `.near` (opacity .45), lit (hover).
- `setIdle` is blocked while paused, while a menu is open, or during the guide.
- Buttons `blur()` after a mouse click.
- The time leaves last and returns first (other items: 150 ms return delay).
- L/B: `.flash` on that icon for 900 ms.

**Caption**: `postRuns` → `fillCaption` → `fitCap` → `placeCap`
- `postRuns`: `note_tweet` over `full_text`. `richtext_tags` become `{text,b,i}` runs (code-point offsets). `t.co` expanded, media URL dropped, entities decoded.
- `fillCaption`: text nodes only; `<b>`/`<i>`; `#tag`/`@user` → same-site links; emoji → `.emo` (font stack starts with "Twemoji Mozilla").
- `fitCap`: height = visible lines when folded.
- `placeCap`: saved `capSpot` (centre x, bottom y, as viewport fractions), else lower centre above the bar; offset if it would overlap the rail.
- States `.short` and `.full`. Click toggles them, except on buttons, links, the grip, after a drag (`capDragged`: trusted click within 300 ms of drag end), or after a text selection.
- Resize: `capEdge` (l/r/t/tl/tr/br + `.capgrip`) → `capW`, `capH`.

**Guide**: `introGuide` tours one control per 1.7 s on start, then fades with the rail. `syncGuide` shows all labels, non-overlapping, while help is open. No looping animations.

**Power**: `setPower`, `ui.syncPower`
- Off: Creator → Algorithmic, overlay unguarded, our UI hidden, all handlers gated by `live()`.
- The button parks top right, `.blink` ×4, then dark until the mouse is near.

**Tips**: `splitTip`, a `MutationObserver` that splits `"Text   Key"` into `data-tip` + `data-key`. `::before` draws the key cap; width from `--kw`.

**Outside click**: a `pointerdown` outside the UI with a menu open closes the menu. `eatClick` swallows that press's `mouseup`/`click` so X does not react.

## Security rules

- No `fetch`/XHR of our own, remote code, `eval`, `new Function` or `innerHTML`.
- Untrusted text goes through `textContent` or text nodes only.
- `window.open` only if `new URL(href).origin === location.origin`, with `noopener`.
- Handle `^\w{1,15}$`; avatar `^https://pbs\.twimg\.com/`.
- Storage: the settings object only.
- Caption links (#tag, @user, author) must pass a real-click test after every change.

## Testing

No in-repo suite. Development used a Playwright-driven mock of the x.com parts the script uses (177 checks at 1.0). Manual pass before release, one package active at a time:
- Extension: Firefox `about:debugging`; Chromium *Load unpacked*.
- Userscript: Tampermonkey.
- Cover: both feeds, wheel actions, like/bookmark, caption links, power, hide.
