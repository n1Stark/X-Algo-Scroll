<div align="center">

# 📺 X Vibe Scroll (Browser)

**Unlocks X's algorithmic video feed on desktop.**

Swipe through x.com videos like you do in the phone app. Plus new controls and a Tailored (Beta) feed you steer yourself in the **Algorithm manager**.

![Version](https://img.shields.io/badge/version-1.0.119-8b5cf6)
![Firefox](https://img.shields.io/badge/Firefox-142%2B-ff7139?logo=firefoxbrowser&logoColor=white)
![Chromium](https://img.shields.io/badge/Chrome%20%2F%20Edge%20%2F%20Brave-111%2B-4285f4?logo=googlechrome&logoColor=white)
![Local only](https://img.shields.io/badge/data-stays%20on%20your%20device-22c55e)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

</div>

---

## 🤔 What is this?

X has a vertical video feed hiding in its web app. It works; X just keeps it switched off on desktop. **X Vibe Scroll switches it on** and adds what it was missing: wheel-to-swipe, keyboard shortcuts, likes, comments, and a second feed that learns from you and takes orders in the **Algorithm manager**.

Hide the controls or power them off any time. Plain X is one key away.

Runs in your browser as a userscript or an extension.

## ⏯️ Install

> [!TIP]
> **Go with the userscript.** It updates itself and stays put after a browser restart.

### ⚡ Userscript (recommended)

1. Install a userscript add-on such as [Tampermonkey](https://www.tampermonkey.net/) or Violentmonkey.
2. Hit [Direct install](https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@cbc9c55f6a3f8c1e6bc6e598be81c5b8d659484a/x-vibe-scroll.user.js), or get it on [Greasy Fork](https://greasyfork.org/en/scripts/608355-x-vibe-scroll-browser).
3. Sign in to [x.com](https://x.com). Hover a video and click **Scroll mode**, or press **V**.

### 🧩 Extension

The same features, packaged as a browser extension.

| Browser | Download | How to load |
| --- | --- | --- |
| 🦊 Firefox 142+ | [firefox.zip (1.0.119)](https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/x-vibe-scroll-1.0.119-firefox.zip) | `about:debugging` → **This Firefox** → **Load Temporary Add-on** → pick the zip |
| 🌐 Chrome / Edge / Brave 111+ | [chromium.zip (1.0.119)](https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/x-vibe-scroll-1.0.119-chromium.zip) | Unzip → `chrome://extensions` → **Developer mode** → **Load unpacked** → pick the folder |

- Hover any video on x.com and click **Scroll mode**, or press **V**. Then scroll.

> [!NOTE]
> Loaded this way, the extension may be removed when the browser restarts. Firefox has kept it for me; no promises until the store release, which stays put for good.

## ✨ Features

### 🎞️ Three feeds, one key apart

| Feed | Key | What it plays |
| --- | --- | --- |
| **Algorithmic** | `A` ⇄ Tailored | X's own "up next" feed for the video you started on. |
| **Creator** | `C` ⇄ Algorithmic | More from that creator. When they run out, back to the feed you came from. |
| **Tailored (Beta)** | `A` ⇄ Algorithmic | X's feed, re-ranked by you. Steer it in the **Algorithm manager**; **Super Like** and **Less** affect it as you go. |

### 🎛️ The control rail

<img src="controls.png" width="50" align="right" alt="The X Vibe Scroll control rail">

- **Swipe your way:** mouse wheel, drag, or **↑ / ↓**.
- **Wheel shortcuts:** scroll over Play to change speed, Next to like and move on, or the speaker to change volume. Scroll over the time or progress bar to seek. Click the time on the control rail to cycle through 2 s (default), 5 s, 15 s, 1 min and 10 min. When the controls are hidden, click the time to bring them back.
- **Seek bar:** hover to preview the time, then click or drag to jump.
- **Like, Bookmark, Repost:** **L**, **B**, **R**, with instant feedback. Press again to undo.
- **Comments:** X's comment section in a glass panel beside the video (**T**). It follows you as you swipe.
- **Caption box:** the full post with emoji and clickable #tags and @users. Fold it, pin it, move it, resize it.
- **Quality and speed:** Auto, Best or a fixed resolution, from 0.5× to 2×.
- **Fewer repeats:** clips you've already seen get skipped. *More discovery* pushes them back even further.
- **Out of your way:** the rail sleeps until your mouse comes near. Fold it, hide it (**E**) or drag it anywhere.
- **Power button:** **Shift + X** hands the feed back to plain X, and you stay in the feed.

### 🌶️ Tailored: your algorithm, your rules

- **Learns as you watch.** Super Like and Less (**+** / **−**), likes, bookmarks, reposts, replies and clips you watch to the end all count.
- **Keeps it fresh.** Fast-rising clips and people you follow get a boost. Now and then it slips in one of X's own picks, and says so.
- **Hunts for more.** Your favourite topics turn into search tags that change as your taste does. Strong tags stick around; weak ones make room.
- **Long videos on tap.** One chip finds full-length clips: 15 min, 30 min, 1 hr and beyond (beta).
- **You're in charge.** The **Algorithm manager** shows *why* a clip is playing. Slide between *Your taste* and *Surprises*, boost or lock tags, mute words, hide creators, and filter by length and age.
- **Fresh start any time.** **Start over** clears the session and keeps your tags and settings.
- **Private by design.** Ranking runs in your browser. What it learns this session stays in the tab; tags, settings and profiles you save stay on your device. To find more clips it searches X with your account.
- **Taste profiles.** Save, rename and remove them in the **Algorithm manager**. Switch profiles to switch what the feed leans toward.

### 🎨 Make it yours

- Glass (dark or light) or Minimal. Scale it from 60% to 130%. Tooltips on or off.
- Gradient accents: **Algorithm manager** → cog.
- No looping animations. Your fans will thank you.

## ⌨️ Keyboard

| Key | Action | | Key | Action |
| --- | --- | --- | --- | --- |
| **V** | Open / close | | **T** | Comments |
| **Space** | Play / pause | | **C** | Algorithmic ⇄ Creator |
| **A** | Tailored ⇄ Algorithmic | | | |
| **↑ / ↓** | Previous / next video | | **+ / −** | Tailored: Super Like / less like this |
| **← / →** | Back / forward 5 s | | **P** | Progress bar |
| **L** | Like | | **D** | Caption box |
| **B** | Bookmark | | **E** | Hide controls |
| **R** | Repost | | **H** | Help |
| **Esc** | Close menu | | **Shift + X** | Power off / on |

## 🔒 Privacy

Your settings and taste stay on your device. The only place it talks to is X itself: Tailored searches X with your account to find videos. No analytics, no tracking. The full details are in [PRIVACY.md](PRIVACY.md).

## ⚠️ Heads up

X Vibe Scroll builds on how x.com works today. X changes things; a feature can break until an update lands. When X swaps out its video viewer, the script says so once instead of failing quietly. Honesty setting: 100%.

## 📄 License

MIT. Built on [x-scroll-mode](https://github.com/maiki74/x-scroll-mode) by maiki74. Changes © n1Stark. See [LICENSE](LICENSE).

<sub>Not affiliated with X Corp.</sub>
