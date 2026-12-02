<div align="center">

# 📺 X Vibe Scroll (Browser)

**Unlocks X's algorithmic video feed on desktop.**

Swipe through videos on x.com like you do on your phone app, with new controls and an added on-device algorithmic feed that tailors to your preferences on your browser or tab session.

![Version](https://img.shields.io/badge/version-1.0.94-8b5cf6)
![Firefox](https://img.shields.io/badge/Firefox-142%2B-ff7139?logo=firefoxbrowser&logoColor=white)
![Chromium](https://img.shields.io/badge/Chrome%20%2F%20Edge%20%2F%20Brave-111%2B-4285f4?logo=googlechrome&logoColor=white)
![Local only](https://img.shields.io/badge/data-stays%20on%20your%20device-22c55e)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

</div>

---

## 🤔 What is this?

X has a feed hiding in its web app. It works, but X keeps it switched off on desktop. **X Vibe Scroll switches the feed on** and gives you everything you need to enjoy it: wheel-to-swipe, keyboard shortcuts, likes, comments, downloads and adds an additional feed algorithm tuned to you and adjusted by you in the "Algorithm manager".
You can hide or turn off the Control view by shortcut or button, And turn back on normal X feed view.  

No accounts, no tracking, no servers of our own. Runs in your browser as a Userscript or an Extension/Add-on.

## 📦 Install

> [!TIP]
> **Go with the userscript.** It updates itself and stays put after a browser restart. Grab the extension if you want to save clips bigger than 128 MB.

### ⚡ Userscript (recommended)

1. Install a userscript add-on such as [Tampermonkey](https://www.tampermonkey.net/) or Violentmonkey.
2. Hit **[Direct install](https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/x-vibe-scroll.user.js)**, or get it on **[Greasy Fork](https://greasyfork.org/en/scripts/608355-x-vibe-scroll-browser)**.
3. Open x.com. Click on "Scroll Mode" on videos or press "v" on keyboard.

### 🧩 Extension

Everything the userscript does, plus **downloads of any size**.

| Browser | Download | How to load |
| --- | --- | --- |
| 🦊 Firefox 142+ | [firefox.zip (1.0.94)](https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/x-vibe-scroll-1.0.94-firefox.zip) | `about:debugging` → **This Firefox** → **Load Temporary Add-on** → pick the zip |
| 🌐 Chrome / Edge / Brave 111+ | [chromium.zip (1.0.94)](https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/x-vibe-scroll-1.0.94-chromium.zip) | Unzip → `chrome://extensions` → **Developer mode** → **Load unpacked** → pick the folder |

> [!NOTE]
> Loaded this way, the extension is removed when the browser restarts. The firefox one stays on for me, but cant promise anything until released officially, then it stays on all the time.

## ▶️ Get going

Hover any video on x.com and click **Scroll mode**, or press **V**. Now scroll away.

## ✨ Features

<img src="controls.png" width="72" align="right" alt="The X Vibe Scroll control rail">

### 🎞️ Three feeds, one key apart

| Feed | What it plays |
| --- | --- |
| **Algorithmic** | X's own "up next" feed for the video you started on |
| **Creator** | More from that creator, then back to Algorithmic. **C** flips between them. |
| **Tailored** | Your feed, re-ranked toward your taste and topped up with fresh clips that match it |

### 🌶️ Tailored: algorithmic local browser feed.

- **Learns as you watch.** Super Like and Less (**+** / **−**), likes, bookmarks, reposts, replies and clips you watch to the end all count.
- **Keeps it fresh.** Fast-rising clips and people you follow get a boost.
- **Hunts for more.** Your favourite topics turn into search tags that change as your taste does. Strong tags stick around; weak ones make room.
- **Long videos on tap.** One chip finds full-length clips: 15 min, 30 min, 1 hr and beyond (beta).
- **You're in charge.** The **Algorithm manager** shows *why* a clip is playing. Slide between *Your taste* and *Surprises*, boost or lock tags, mute words, hide creators, and filter by length and age.
- **Fresh start any time.** **Start over** clears the session and keeps your tags and settings.
- **Private by design.** What it learns stays in the tab and is gone when you close it.

### 🎛️ The control rail

- **Swipe your way:** mouse wheel, drag, or **↑ / ↓**.
- **Wheel shortcuts:** scroll on play to change speed, on next to like and move on, on the time to skip ±2 s, on the speaker for volume.
- **Seek bar:** hover to preview the time, then click or drag to jump.
- **Like, Bookmark, Repost:** **L**, **B**, **R**, with instant feedback. Press again to undo.
- **Comments:** X's comment section in a glass panel beside the video (**T**). It follows you as you swipe.
- **Caption box:** the full post with emoji and clickable #tags and @users. Fold it, pin it, move it, resize it.
- **Quality and speed:** Auto, Best or a fixed resolution, from 0.5× to 2×.
- **Fewer repeats:** clips you've already seen get skipped. *More discovery* pushes them back even further.
- **Out of your way:** the rail sleeps until your mouse comes near. Fold it, hide it (**E**) or drag it anywhere.
- **Power button:** **Shift + X** hands the feed back to plain X, and you stay right where you are.

### ⬇️ Downloads

Hit **Download** to save the clip you're watching. Hover the button to see its resolution. In Tailored, scroll down on **Super Like** to save the clip, mark it as a favourite and jump to the next one, all in one move.

| | Userscript | Extension |
| --- | --- | --- |
| Clip size | Up to **128 MB** | **Any size** |
| Next clip after Super Like download | Once it's saved | Once the download is accepted |

Clip over 128 MB? The userscript gives you a link to the extension.

### 🎨 Make it yours

Glass in dark or light, or Minimal. Scale it from 60% to 130%. Tooltips on or off. No looping animations slowing your browser down.

## ⌨️ Keyboard

| Key | Action | | Key | Action |
| --- | --- | --- | --- | --- |
| **V** | Open / close | | **T** | Comments |
| **Space** | Play / pause | | **C** | Algorithmic ⇄ Creator |
| **↑ / ↓** | Previous / next video | | **+ / −** | Tailored: Super Like / less like this |
| **← / →** | Back / forward 5 s | | **P** | Progress bar |
| **L** | Like | | **D** | Caption box |
| **B** | Bookmark | | **E** | Hide controls |
| **R** | Repost | | **H** | Help |
| **Esc** | Close menu | | **Shift + X** | Power off / on |

## 🔒 Privacy

Your settings and taste stay on your device. The only place it talks to is X itself, to find videos for Tailored and to fetch the clip when you hit Download. No analytics, no tracking. The full details are in [PRIVACY.md](PRIVACY.md).

## ⚠️ Heads up

X Vibe Scroll builds on how x.com works today. If X changes things, a feature can break until an update lands.

## 📄 License

MIT. Built on [x-scroll-mode](https://github.com/maiki74/x-scroll-mode) by maiki74. Changes © n1Stark. See [LICENSE](LICENSE).

<sub>Not affiliated with X Corp.</sub>
