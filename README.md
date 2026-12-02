# X Vibe Scroll (Browser)

Unlocks X's algorithmic video feed on desktop, with an extensive toolkit for a clean viewer and controls. The feed is in x.com's own web app but is switched off for desktop almost all the time. This script enables it and adds a compact control rail, plus an on-device Tailored feed.

**Local test build:** 1.0.79 includes clip downloads in the userscript and in the Firefox and Chromium extensions. The published links below may point to earlier builds.

## 📦 Install

For simplicity, i recommend the userscript. userscript doesn't have to be re-added after restart neither.

### - Userscript (recommended)
A userscript is a bunch of code running on a browser add-on like [Tampermonkey](https://www.tampermonkey.net/) etc. install one and just press install below.

You have a userscript add-on? **[⚡Direct install](https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/x-vibe-scroll.user.js)**
Or via **[Greasy Fork](https://greasyfork.org/en/scripts/608355-x-vibe-scroll-browser)**.

### - Extension

| Browser | Download | Load |
| --- | --- | --- |
| 🦊 Firefox 142+ | [firefox.zip](https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/dist/x-vibe-scroll-firefox.zip) | `about:debugging` → This Firefox → *Load Temporary Add-on* → pick the zip. Gets removed on restart. |
| 🌐 Chrome / Edge / Brave 111+ | [chromium.zip](https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/dist/x-vibe-scroll-chromium.zip) | Unzip → `chrome://extensions` → Developer mode → *Load unpacked* → pick the folder. Gets removed on restart. |

To package the current source, run `tools/package-extensions.ps1`. Use one Vibe Scroll installation per browser profile. If you install the extension, disable the userscript in that profile and reload X.

The rail download button saves the clip on screen when X provides a matching direct MP4. In Tailored, wheel down over **Super Like** to download, mark the clip and advance. The extension advances when its download manager accepts the file.

Userscript downloads: without add-ons, clips up to 128 MiB are saved from the page. For browser downloads without a size limit, also install **[X Vibe Scroll Downloader](https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/x-vibe-scroll-downloader.user.js)** (small companion script, `GM_download` only). In Tampermonkey set **Settings → Downloads → Download Mode → Browser API** and allow `.mp4`. The extension needs neither.

If the userscript hits its size limit or has no direct MP4, **Open for DownloadHelper** opens the exact X post in a separate tab. Play the clip there if needed, then start the download in the Video DownloadHelper toolbar.

### ▶️ Use

Click **Scroll mode** when mouse is on a video, or press **V** button on keyboard.

## ✨ Features

<img src="docs/controls.png" width="64" align="right" alt="Control strip">

- **Algorithmic feed:** X's own next-video feed for the starting post
- **Creator feed:** the author's videos, then Algorithmic (**C** switches)
- **Tailored feed:** X's feed re-ranked on this device toward your taste, with clips found by X's own video search. Learns from Super Like / Less (**+** / **−**), likes, bookmarks, reposts, your replies and what you watch to the end; ranks fresh, fast-rising clips and people you follow higher. What it learns stays in the tab (gone when the tab closes); typed tags, Less words, hidden creators and Mix are saved and shared by your x.com tabs. Details: [docs/TAILORED.md](docs/TAILORED.md)
- **Taste console** (tag button, Tailored): **Steer** = why the current clip is playing, Your taste ↔ Surprises, More discovery, More of tags (strength 1–10 and lock, under the tag), tags from this video; **Filter** = clip length, age, Less of words (strength 1–10 and lock), hidden creators, live searches. Start over = new session (tags and settings stay). The Taste cog beside Steer and Filter holds the gradient and full reset. Steer’s More steering options disclosure contains More discovery and Use your reply text.
- **Repeat handling:** More discovery deprioritizes or skips repeats the script recognizes. Repeat detection can miss clips.
- **Navigation:** wheel (1 flick = 1 video), drag, **↑ / ↓**
- **Wheel on controls:** play = speed, next = like + move, time = ±2 s, speaker = ±1%
- **Caption box:** full post text, bold/italic, emoji, #tag and @user links. Fold, pin, move, resize.
- **Like / bookmark / repost:** **L** / **B** / **R**, through X's own buttons; the button shows the new state at once. Repost is a plain repost (no quote); pressing again undoes it. Reposts are public. In Tailored, a small + on the heart means "a bit more like this".
- **Comments:** X's own comment drawer, built into the viewer but switched off by X, as a glass panel on the right. Off by default: **T** or the blue button opens it; **T**, the button or a click outside closes it. It follows each swipe; posts and x.com links in it open in a new tab.
- **Quality and speed:** Auto, Best or fixed height; 0.5×–2×
- **Fewer repeats / More discovery:** posts and reposted media already served in this feed are left out of X's next pages before they play; More discovery also moves ones from an earlier feed to the end; scroll-back still replays
- **Controls:** sleep until the mouse is near, fold, hide (**E**), drag
- **Power:** **Shift + X** hands the feed back to X
- **Looks:** Glass (light or dark) or Minimal; size 60–130%; our own tooltips (switchable), no looping animations. Rules for contributors: [DESIGN.md](DESIGN.md)
- **Privacy:** settings stay in x.com localStorage; the Tailored feed's only requests are X's own video search on x.com ([privacy policy](PRIVACY.md))

## ⌨️ Keys

| Key | Action |
| --- | --- |
| V | Open / close |
| Space | Play / pause |
| ↑ / ↓ | Previous / next video |
| ← / → | −5 s / +5 s |
| L / B / R | Like / bookmark / repost |
| T | Comments |
| C | Algorithmic ⇄ Creator |
| + / − | Tailored: Super Like / less like this |
| P | Progress bar |
| D | Caption box |
| E | Hide controls |
| H | Help |
| Shift + X | Power off / on |
| Esc | Close menu |

## 🔓 How it unlocks the feed

1. Finds the post that owns the chosen video.
2. Sets X's feature switches `explore_relaunch_enable_immersive_web` (plus `immersive_viewer_enable_profile_viewer` for Creator).
3. Reports `screen.width` as 400, because the viewer redirects wide screens to the post page.
4. Drops the post from X's cache, so X fetches the full feed list.
5. Pushes `/<user>/status/<id>/mediaViewer`. X's router opens the viewer.

On exit it restores the width, the switches and the cached post. Details: [docs/TECHNICAL.md](docs/TECHNICAL.md). Changes: [CHANGELOG.md](CHANGELOG.md).

## Limits

Depends on X's internal code. Changes to x.com can break it until it is updated. Tailored ranks only what X sends and what its searches find; it doesn't change X's own recommendations.

## License

MIT. Based on [x-scroll-mode](https://github.com/maiki74/x-scroll-mode) by maiki74. Changes © n1Stark. See [LICENSE](LICENSE).
