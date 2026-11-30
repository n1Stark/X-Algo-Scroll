# X-Algo-Scroll

Watch X (Twitter) videos full screen, one after another, on desktop. Scroll to the next one, like it, bookmark it and keep going. Any shape of video works: tall, wide or square.

The X phone app has this feed. The desktop site has it too, but hidden. This extension opens it and adds a slim set of controls.

## 🚀 Install (2 minutes)

You need to be logged in to X. Grab the code first: **Code → Download ZIP**, then unzip.

**🦊 Firefox 142+**
1. Go to `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on…** and pick `manifest.json`
3. ✅ Done. It stays until Firefox restarts.

**🌐 Chrome, Edge, Brave (111+)**
1. Go to `chrome://extensions` (or `edge://` / `brave://`)
2. Turn on **Developer mode**
3. Copy `chromium/manifest.json` over the top-level `manifest.json`
4. Click **Load unpacked** and pick the folder
5. ✅ Done.

**🐒 Tampermonkey (any browser)**
1. Install [Tampermonkey](https://www.tampermonkey.net/)
2. Open [x-algo-scroll.user.js](https://raw.githubusercontent.com/n1Stark/x-algo-scroll/main/x-algo-scroll.user.js) and click **Install**
3. 🦊 On Firefox: Tampermonkey settings → **Config mode: Advanced** → **Security** → **Content Script API: Content Script**, then restart Firefox
4. ✅ Done. It updates itself.

**▶️ Go:** open [x.com](https://x.com), hover a video, click **Scroll mode** (or press **V**).

## ✨ What you can do

**Open and close**
- ▶️ Click **Scroll mode** on any video, or press **V**. Press **V** again to leave.
- 👤 **Shift-click** to open that creator's videos instead.
- 🖱️ A short guide shows where the scroll wheel works each time it opens (turn it off in Settings).

**Move between videos**
- 🖱️ Scroll the wheel over the video (one flick = one video), drag the video up or down, press **↑ / ↓**, or use the **▲ / ▼** buttons.

**Pick a feed**
- ✨ **Algorithmic**: X's own video feed for the post you started on, the same one the phone app opens.
- 👤 **Creator**: this account's videos, then back to Algorithmic when they run out.
- 🔁 Switch with the two buttons at the top of the controls, or press **C**.

**Scroll over the controls**
- ⏯️ Play button: faster (up) or slower (down).
- 💘 Next button: like the video and move on in one go (up for previous, down for next). It never unlikes.
- 🕐 Time: forward or back 1 second.
- 🔊 Speaker: volume up or down by 1%.

**Watch**
- ⏯️ **Space** or the play button pauses. Clicking the video never pauses it.
- ⏩ The progress bar along the bottom: click or drag to seek. **← / →** jumps 5 seconds. **P** hides the bar.
- 🙈 X's own overlay stays hidden. Click the video to show it; its buttons then work as usual.
- 💬 Captions start off. X's own CC button turns them on.

**Caption box**
- 📝 The post's full text, with emoji, bold and italic, sits above the progress bar. #hashtags and @users open in a new tab.
- 👆 Click the box to show all of the text, click again to fold it.
- ✋ Drag its top bar to move it. Drag its edges or corner grip to resize it (double-click an edge to reset).
- 📌 Pin it to keep it up. **D** turns it off and on.

**Save**
- ❤️ **Like** (**L**) and 🔖 **Bookmark** (**B**) press X's own buttons, so X saves them as usual.

**Settings** ⚙️
- Playback speed (0.5× to 2×) and video quality (Auto, Best or a fixed size)
- **Skip repeats**: skips videos this feed already showed you, or the same video posted again. It never skips videos you scroll back to.
- Progress bar, caption box, "Pinned box always awake", tooltips and the wheel guide, each on or off
- **Look**: Glass (see-through panels) or Minimal (no panels, white on the video). Light mode for Glass.
- **Size**: 75% to 150%, text and controls together

**Arrange the controls**
- ↕️ Drag the controls anywhere. Double-click them to reset (left, centred).
- 🗜️ **Fold** them down to like, bookmark, previous, play, time, next and volume.
- 👁️ The small button below them (or **E**) hides them, leaving only the time and the power button.
- 👻 They sleep until the mouse comes near: faint when it's close, lit when it's on them. Keys never wake them.
- ⏻ **Shift + X** or the power button turns all of this off and hands the feed back to X. The power button parks in the top right corner until you turn it back on.
- 💾 Settings and positions are remembered, and reloading inside the feed keeps you in it.

## ⌨️ Keyboard shortcuts

| Key | Does |
| --- | --- |
| V | Open or close scroll mode |
| Space | Play or pause |
| ↑ / ↓ | Previous or next video |
| ← / → | Back or forward 5 seconds |
| L | Like |
| B | Bookmark |
| C | Switch Algorithmic ⇄ Creator |
| P | Progress bar on or off |
| D | Caption box on or off |
| E | Hide or show the controls |
| H | Help |
| Shift + X | Power the controls on or off |
| Esc | Close an open menu |

## 🗺️ How it works

Everything is one file: `content.js` for the extension, the same code in `x-algo-scroll.user.js` for Tampermonkey. It runs inside the x.com page, makes no network requests of its own, and uses four things it doesn't own:

```mermaid
flowchart LR
  ext["content.js"]
  ext --> fs["X's feature switches<br/>(turn the hidden viewer on)"]
  ext --> app["X's web app<br/>(screen width, address, like and bookmark buttons)"]
  ext --> vid["X's video servers<br/>(playlists, trimmed to the chosen quality)"]
  ext --> ls["Browser storage<br/>(your settings)"]
```

**Opening scroll mode**
1. It finds the post that owns the video you picked.
2. It turns on X's hidden switch for the video viewer, plus a second one for the Creator feed.
3. It tells X the screen is phone-sized, because the viewer sends wide screens back to the post.
4. It removes that post from X's cache, so X fetches the full list of next videos.
5. It changes the address to the viewer, and X's own router opens it.

On leaving, it puts the screen width, switches and cached post back.

**Liking a video**
1. **L** or ❤️ finds X's own like button for the video on screen.
2. If X has hidden its buttons, it shows them invisibly for a moment.
3. It presses the button, and X saves the like as usual.

## 📚 More

- [CHANGELOG.md](CHANGELOG.md): what changed in each release
- [docs/TECHNICAL.md](docs/TECHNICAL.md): how the code works, the main functions, and the privacy and safety rules

## ⚠️ Heads up

This relies on X's internal code. If X changes its site, the extension may stop working until it's updated.

## 📄 License

MIT. Based on [x-scroll-mode](https://github.com/maiki74/x-scroll-mode) by maiki74. Changes © n1Stark. See [LICENSE](LICENSE).
