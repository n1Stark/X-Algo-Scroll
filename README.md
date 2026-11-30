# X Vibe Scroll (Browser)

Unlocks X's algorithmic vertical video feed on desktop. The feed ships in x.com's web app but is disabled for desktop. This script enables it and adds a compact control strip.

Formerly X-Algo-Scroll. Fork of [x-scroll-mode](https://github.com/maiki74/x-scroll-mode) (MIT).

## Install

Requires a logged-in x.com session.

### Userscript (recommended)

Auto-updates through the script manager.

1. Install [Tampermonkey](https://www.tampermonkey.net/) (or another manager that supports `@run-at document-start` and page injection).
2. Open [x-vibe-scroll.user.js](https://raw.githubusercontent.com/n1Stark/x-vibe-scroll/main/x-vibe-scroll.user.js) and install.
3. Firefox only: Tampermonkey → Settings → Config mode *Advanced* → Security → *Content Script API: Content Script*. Restart Firefox.

If the extension is also installed, disable one of the two.

### Extension (manual, no auto-update)

Download the repository (Code → Download ZIP) and unzip.

- **Firefox 142+:** `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on* → `manifest.json`. Unloaded on restart.
- **Chrome / Edge / Brave 111+:** replace `manifest.json` with `chromium/manifest.json`, then `chrome://extensions` → Developer mode → *Load unpacked*.

### Use

Hover a video on x.com → **Scroll mode**, or press **V**. Shift-click opens the Creator feed.

## Features

- **Algorithmic feed:** X's own next-video feed for the starting post
- **Creator feed:** the author's videos, then Algorithmic (**C** switches)
- **Navigation:** wheel (1 flick = 1 video), drag, **↑ / ↓**
- **Wheel on controls:** play = speed, next = like + move, time = ±1 s, speaker = ±1%
- **Caption box:** full post text, bold/italic, emoji, #tag and @user links. Fold, pin, move, resize.
- **Like / bookmark:** **L** / **B**, through X's own buttons
- **Quality and speed:** Auto, Best or fixed height; 0.5×–2×
- **Skip repeats:** skips seen posts and reposted media, but never on scroll-back
- **Controls:** sleep until the mouse is near, fold, hide (**E**), drag
- **Power:** **Shift + X** hands the feed back to X
- **Looks:** Glass (light or dark) or Minimal; size 75–150%
- **Privacy:** no network requests of its own; settings stay in x.com localStorage

## Keys

| Key | Action |
| --- | --- |
| V | Open / close |
| Space | Play / pause |
| ↑ / ↓ | Previous / next video |
| ← / → | −5 s / +5 s |
| L / B | Like / bookmark |
| C | Algorithmic ⇄ Creator |
| P | Progress bar |
| D | Caption box |
| E | Hide controls |
| H | Help |
| Shift + X | Power off / on |
| Esc | Close menu |

## How it unlocks the feed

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
