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

**Move between videos**
- 🖱️ Scroll the wheel (one flick = one video), drag the video up or down, press **↑ / ↓**, or use the **▲ / ▼** buttons.

**Pick a feed**
- ✨ **Related**: X's own video feed for the post you started on, the same one the phone app opens.
- 👤 **Creator**: more from this video's author. When those run out, it rolls on into Related.
- 🔁 Switch with the two buttons at the top of the controls, or press **C**. The new feed starts from the video on screen.

**Watch**
- ⏯️ **Space** or the play button pauses. Clicking the video never pauses it.
- ⏩ The progress bar along the bottom lets you click or drag to seek. **← / →** jumps 5 seconds. **P** hides the bar.
- 🕐 Scroll over the time on the controls: up = +1 second, down = −1 second.
- 🙈 X's own overlay stays hidden when a new video starts. Click the video to show it.
- 📝 The post's text shows in a glass box for a few seconds on each video. Hover it to keep it, 📌 pin it to leave it up, drag its top bar to move it and its corner to resize it. #hashtags open in a new tab.
- 🔊 Volume goes from 0 to 100%. Drag the slider or scroll over the speaker. It carries over to the next video.
- 💬 Captions start off. X's own CC button turns them on.

**Save**
- ❤️ **Like** (**L**) and 🔖 **Bookmark** (**B**) press X's own buttons, so X saves them as usual.
- 💘 Scroll on the play button to like the video and move on in one go: down for next, up for previous. It never unlikes.

**Settings** ⚙️
- Playback speed (0.5× to 2×)
- Video quality (Auto, Best or a fixed size)
- **Skip repeats**: skips videos this feed already showed you, or the same video posted again. It never skips videos you scroll back to.
- Progress bar on or off
- Caption box on or off (the 👁️ in the box's top bar turns it off too)

**Arrange the controls**
- ↕️ Drag the controls anywhere. Double-click them to reset.
- 🗜️ **Fold** them down to like, bookmark, previous, play, time, next and volume.
- 👁️ The small button just below them (or **E**) hides the controls into itself. Drag it anywhere, hidden or not.
- 👻 When you're not using them, the controls fade out completely. Move the mouse to bring them back.
- 💾 Settings and position are remembered, and reloading inside the feed keeps you in it.

## ⌨️ Keys

| Key | Does |
| --- | --- |
| V | Open or close scroll mode |
| Space | Play or pause |
| ↑ / ↓ | Previous or next video |
| ← / → | Back or forward 5 seconds |
| L | Like |
| B | Bookmark |
| C | Switch Related ⇄ Creator |
| P | Progress bar on or off |
| E | Hide or show the controls |
| H | Help |
| Esc | Close an open menu |

## 🗺️ How it works

Everything is one file, `content.js`. It runs inside the x.com page and uses four things it doesn't own:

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

## ⚠️ Heads up

This relies on X's internal code. If X changes its site, the extension may stop working until it's updated.

## 📄 License

MIT. Based on [x-scroll-mode](https://github.com/maiki74/x-scroll-mode) by maiki74. Changes © n1Stark. See [LICENSE](LICENSE).
