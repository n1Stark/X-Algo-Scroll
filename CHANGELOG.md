# Changelog

## 1.0 (2026-11-30)

The first finished release. The extension (`content.js`) and the Tampermonkey userscript (`x-algo-scroll.user.js`) run the same code: the userscript is `content.js` with a userscript header on top.

Builds 1.1 to 1.4 and the in-progress userscript builds numbered 1.5 to 2.7 led to this release. Their changes are summed up here.

### Feeds and moving
- **Algorithmic** (X's own feed for the post you started on) and **Creator** (this account's videos, then back to Algorithmic when they run out). **C** switches.
- One wheel flick = one video. Dragging the video, **↑ / ↓** and the ▲ / ▼ buttons also work.
- **Skip repeats** never skips a video you scroll back to.

### Scroll wheel on the controls
- Play button: one speed step (up faster, down slower).
- Next button: like the video, then move (up previous, down next). It never unlikes.
- Time: ±1 second per notch, also while the controls are hidden.
- Speaker: ±1% volume.
- A short guide shows these each time scroll mode opens, one control at a time. Settings → *Wheel guide on start* turns it off.

### Caption box
- Shows the post's full text, including long posts, with bold and italic, emoji in the browser's own emoji font, and links for #hashtags and @users. The author's avatar and handle sit in its top bar.
- Rests after a few seconds. Long text folds to three lines. A click shows the whole text, and a second click folds it.
- Moves by its top bar. Resizes from its edges or the corner grip (double-click an edge to reset). It keeps clear of the controls.
- Pin (keeps it up), *Pinned box always awake*, **D** turns it on and off.

### Controls
- Vertical strip, left centre by default. Drag anywhere, double-click to reset.
- They sleep until the mouse comes near: faint when it's close, lit when it's on them. Keys never wake them. **L** and **B** flash just their icon.
- The time comes back first and fades last.
- **Fold** keeps like, bookmark, previous, play, time, next and volume. **E** hides them, leaving only the time (shown when the mouse is near) and the power button.
- **Shift + X** or ⏻ powers everything off and hands the feed back to X. The power button parks top right, blinks four times, then goes dark until the mouse comes near.
- Hover tips show the shortcut as a key cap. Tips can be turned off.

### Settings and looks
- Playback speed, video quality, skip repeats, progress bar, caption box, pinned box awake, tooltips, wheel guide.
- **Look**: Glass (see-through panels, light or dark) or Minimal (no panels, white on the video, always dark).
- **Size**: 75% to 150%, text and controls together.
- A click outside an open menu only closes the menu. X never sees that click.

### X's own overlay
- Stays hidden on each new video until you click the video. While it shows, its buttons and panels get the mouse untouched.

### Privacy and safety
- No network requests of its own, no remote code, no `eval` or `innerHTML`. Settings live only in x.com's localStorage.
- Links open only on x.com, in a new tab with `noopener`. A handle is linked only if it looks like a real one (`^\w{1,15}$`). The avatar loads only from `pbs.twimg.com`.

## 0.5

Forked from [x-scroll-mode](https://github.com/maiki74/x-scroll-mode) by maiki74 (MIT).
