# X Vibe Scroll (Browser)

Unlocks X's algorithmic video feed on Web Browsers (Desktop). The feed is in x.com's own web app but is disabled for desktop almost all the time. This script enables the mode and adds a compact control strip.

## 📦 Install

For simplicity, i recommend the userscript. userscript doesn't have to be re-added after restart neither.

### - Userscript (recommended)
A userscript is a bunch of code running on a browser add-on like [Tampermonkey](https://www.tampermonkey.net/) etc. install one and just press install below.

You have a userscript add-on? **[⚡Direct install](https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/x-vibe-scroll.user.js)**
Or via **[Greasy Fork](https://greasyfork.org/en/scripts/608355-x-vibe-scroll-browser)**.

### - Extension (not recommended)

| Browser | Download | Load |
| --- | --- | --- |
| 🦊 Firefox 142+ | [firefox.zip](https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/dist/x-vibe-scroll-firefox.zip) | `about:debugging` → This Firefox → *Load Temporary Add-on* → pick the zip. Gets removed on restart. |
| 🌐 Chrome / Edge / Brave 116+ | [chromium.zip](https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/dist/x-vibe-scroll-chromium.zip) | Unzip → `chrome://extensions` → Developer mode → *Load unpacked* → pick the folder. Gets removed on restart. |

### ▶️ Use

Click **Scroll mode** when mouse is on a video, or press **V** button on keyboard.

## ✨ Features

<img src="docs/controls.png" width="64" align="right" alt="Control strip">

- **Algorithmic feed:** X's own next-video feed for the starting post
- **Creator feed:** the author's videos, then Algorithmic (**C** switches)
- **Navigation:** wheel (1 flick = 1 video), drag, **↑ / ↓**
- **Wheel on controls:** play = speed, next = like + move, time = ±1 s, speaker = ±1%
- **Caption box:** full post text, bold/italic, emoji, #tag and @user links. Fold, pin, move, resize.
- **Like / bookmark / repost:** **L** / **B** / **R**, through X's own buttons. Repost is a plain repost (no quote); pressing again undoes it. Reposts are public.
- **Comments:** X's own comment drawer, built into the viewer but switched off by X, as a glass panel on the right. Off by default: **T** or the blue button opens it; **T**, the button or a click outside closes it. It follows each swipe; posts and x.com links in it open in a new tab.
- **Quality and speed:** Auto, Best or fixed height; 0.5×–2×
- **Skip repeats:** skips seen posts and reposted media, but never on scroll-back
- **Controls:** sleep until the mouse is near, fold, hide (**E**), drag
- **Power:** **Shift + X** hands the feed back to X
- **Watch parties (extension only):** a host's videos open for up to 7 guests on their own X accounts, with party chat. Needs a relay you run ([docs/PARTY.md](docs/PARTY.md)). **W** or the toolbar button.
- **Looks:** Glass (light or dark) or Minimal; size 60–130%
- **Privacy:** no network requests of its own outside a watch party; settings stay in x.com localStorage ([privacy policy](PRIVACY.md))

## ⌨️ Keys

| Key | Action |
| --- | --- |
| V | Open / close |
| Space | Play / pause |
| ↑ / ↓ | Previous / next video |
| ← / → | −5 s / +5 s |
| L / B / R | Like / bookmark / repost |
| T | Comments |
| W | Watch party panel (extension) |
| C | Algorithmic ⇄ Creator |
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

Depends on X's internal code. Changes to x.com can break it until it is updated.

## License

MIT. Based on [x-scroll-mode](https://github.com/maiki74/x-scroll-mode) by maiki74. Changes © n1Stark. See [LICENSE](LICENSE).
