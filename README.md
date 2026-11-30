# X-Algo-Scroll (WIP)

A small browser extension for Firefox and Chromium browsers (Chrome, Edge, Brave and others) that brings X's (Twitter's) TikTok / Reels-style vertical video feed to the desktop site.

On the X phone app, tapping a video opens a full-screen feed where you scroll from one video to the next. That feed also exists in the desktop web app, but X hides it. This extension adds a button that opens it, plus a thin set of controls on the side.

Based on [x-scroll-mode](https://github.com/maiki74/x-scroll-mode) by maiki74.

Works in **Firefox 142** or newer and **Chrome / Edge / Brave 111** or newer.

## Features

- **Scroll mode** button in the top-right corner of the video under your mouse, or press **V**, opens the feed from the video closest to the middle of your screen. **Shift-click** opens that creator's videos instead.
- Two feeds: **Related** (videos X picks from the one you started on) and **Creator** (more from this video's author, then on to Related). Switch with the buttons at the top of the controls or with **C**.
- Move between videos with the **mouse wheel**, by **dragging** the video up or down, with the **↑ / ↓ arrow keys**, or with the **▲ / ▼ buttons**. One wheel flick moves one video.
- Pause / play with the **space bar** or the play button. Clicking the video never pauses it.
- **Like** and **Bookmark** buttons (or **L** / **B**) press X's own buttons, so X saves them as usual.
- **Volume** from 0 to 100% in 1% steps: drag the slider, or scroll the wheel over the speaker button. The level carries over to every next video.
- **Progress bar** along the bottom: click or drag to seek, or press **← / →** to jump 5 seconds. Turn it off with **P** for a clean screen.
- **Settings** menu: playback speed (0.5× to 2×), video quality (Auto, Best, or a fixed height), Skip repeats, Progress bar.
- **Skip repeats** passes over videos X already showed you in this feed, or the same video posted again. Videos you scroll back to are never skipped.
- Captions start off. X's own CC button turns them back on.
- The controls are a slim vertical rail. Drag its grip to move it anywhere (double-click to reset), **fold** it to just like, bookmark, previous, play, next and volume, or press **E** to tuck everything into a small pill.
- Reloading the page inside the feed keeps you in the feed.
- Settings are remembered between visits.

## Keyboard shortcuts

Inside the feed:

| Key | Action |
| --- | --- |
| Space | Play or pause |
| ↑ / ↓ | Previous or next video |
| ← / → | Back or forward 5 seconds |
| L | Like |
| B | Bookmark |
| C | Switch Related ⇄ Creator |
| P | Progress bar on or off |
| E | Hide the controls into a pill (and back) |
| H | Help |
| Esc | Close an open menu |

On a timeline or post page:

| Key | Action |
| --- | --- |
| V | Open scroll mode on the video on screen |

## Install

Download this repo (**Code → Download ZIP**) and unzip it, or `git clone` it. You need to be logged in to X.

**Firefox**

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…** and pick `manifest.json` in the folder.

A temporary add-on stays until Firefox restarts.

**Chrome, Edge, Brave and other Chromium browsers**

1. Open `chrome://extensions` (Edge: `edge://extensions`, Brave: `brave://extensions`).
2. Turn on **Developer mode**.
3. Click **Load unpacked** and pick the folder.

Chrome may show a warning about `browser_specific_settings`. That part is for Firefox and is safe to ignore.

Then open [x.com](https://x.com), hover any video and click **Scroll mode** (or press **V**).

## How it works

X's desktop web app already contains the video feed (`/<user>/status/<id>/mediaViewer`), but it is held back in three ways. The content script works around each one:

1. **Feature switch.** The page is gated behind the `explore_relaunch_enable_immersive_web` switch (and the creator feed behind `immersive_viewer_enable_profile_viewer`), which are off for desktop users. The script finds X's Redux store through the React root and turns them on. On a reload it sets them in X's initial state before X reads it.
2. **Screen width check.** When the screen is wide, the feed sends you back to the normal post. The script reports a phone-sized `screen.width` while the feed is open.
3. **Empty feed.** X only fetches the "next videos" list when it has to load the first post itself. The script removes that post from X's cache so the full list gets fetched.

Then it navigates with `history.pushState` plus a `popstate` event so X's router opens the feed without a page reload. Video quality is picked by trimming the video's playlist to the chosen size.

## Known limits

- The button only sees videos that have already loaded on the page. With autoplay off in X's settings it may say "Scroll a video into view first".
- If the video is inside a quoted post, the outer post is opened.
- This relies on X's internal code. If X changes its site, the extension may stop working.

## License

MIT. Original work © maiki74, changes © n1Stark. See [LICENSE](LICENSE).
