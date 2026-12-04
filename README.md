<div align="center">

# 📺 X Vibe Scroll (Browser)

**Unlocks X's algorithmic video feed on desktop.**

Swipe through videos on x.com like you do on your phone app, with new controls and an added Tailored (Beta) feed that steers to your preferences on your browser or tab session, bringing control back to the user via the **Algorithm manager*.

![Version](https://img.shields.io/badge/version-1.1.0-8b5cf6)
![Firefox](https://img.shields.io/badge/Firefox-142%2B-ff7139?logo=firefoxbrowser&logoColor=white)
![Chromium](https://img.shields.io/badge/Chrome%20%2F%20Edge%20%2F%20Brave-111%2B-4285f4?logo=googlechrome&logoColor=white)
![Local only](https://img.shields.io/badge/data-stays%20on%20your%20device-22c55e)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

</div>

---

## 🤔 What is this?

X has a feed hiding in its web app. It works, but X keeps it switched off on desktop. **X Vibe Scroll switches the feed on** and gives you everything you need to enjoy it: wheel-to-swipe, keyboard shortcuts, likes, comments and adds an additional feed algorithm tuned to you and adjusted by you in the "Algorithm manager".
You can hide or turn off the Control view by shortcut or button, And turn back on normal X feed view.  

Runs in your browser as a Userscript or an Extension/Add-on.

## ⏯️ Install

> [!TIP]
> **Go with the userscript.** It updates itself and stays put after a browser restart.

### ⚡ Userscript (recommended)

1. Install a userscript add-on such as [Tampermonkey](https://www.tampermonkey.net/) or Violentmonkey.
2. Hit [Direct install](https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@f35bad91be8a1dec84a70ba6145a1bad3b19f71c/x-vibe-scroll.user.js), or get it on [Greasy Fork](https://greasyfork.org/en/scripts/608355-x-vibe-scroll-browser).
3. Sign-in to [X.com](https://www.X.com). Click on "Scroll Mode" on videos or press "v" on keyboard.

### 🧩 Extension

The same features, packaged as a browser extension.

| Browser | Download | How to load |
| --- | --- | --- |
| 🦊 Firefox 142+ | [firefox.zip (1.1.0)](https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/x-vibe-scroll-1.1.0-firefox.zip) | `about:debugging` → **This Firefox** → **Load Temporary Add-on** → pick the zip |
| 🌐 Chrome / Edge / Brave 111+ | [chromium.zip (1.1.0)](https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/x-vibe-scroll-1.1.0-chromium.zip) | Unzip → `chrome://extensions` → **Developer mode** → **Load unpacked** → pick the folder |

- Hover any video on x.com and click **Scroll mode**, or press **V**. Now scroll away

> [!NOTE]
> Loaded this way, the extension is removed when the browser restarts. The firefox one stays on for me, but cant promise anything until released officially, then it stays on all the time.

## ✨ Features

<img src="controls.png" width="72" align="right" alt="The X Vibe Scroll control rail">

### 🎞️ Three feeds, one key apart

| Feed | What it plays |
| --- | --- |
| **Algorithmic** | X's own "up next" feed for the video you started on. `A` Switches between Algorithmic/Tailored feeds|
| **Creator** | More from that creator, then back to Algorithmic, or Tailored feed. `C` flips between Creator/Algorithmic feeds. |
| **Tailored (Beta)** | Impact your X algorithm in a new way. Steer what X serves up in the **Algorithm manager** or influence the algo with a **Super like** and other added options to effect the feed.|

### 🌶️ Tailored: Control yor Algorithm with controls, interactions and preferences.

- **Learns as you watch.** Super Like and Less (**+** / **−**), Nudge (the + on Like; like Super Like, once per visit), likes, bookmarks, reposts, replies and clips you watch to the end all count.
- **Keeps it fresh.** Fast-rising clips and people you follow get a boost. by default sporadically serves up X recommended clips, noted to user by prompt. 
- **Hunts for more.** Your favourite topics turn into search tags that change as your taste does. Strong tags stick around; weak ones make room.
- **Long videos on tap.** One chip finds full-length clips: 15 min, 30 min, 1 hr and beyond (beta).
- **You're in charge.** The **Algorithm manager** shows *why* a clip is playing. Slide between *Your taste* and *Surprises*, boost or lock tags, mute words, hide creators, and filter by length and age.
- **Fresh start any time.** **Start over** clears the session and keeps your tags and settings.
- **Private by design.** Ranking runs in your browser. What it learns this session stays in the tab; tags, settings and profiles you save stay on your device. To find more clips it searches X with your account.
- **Profile** Save, rename and remove **Taste profiles** in the **Algorithm manager**. Change profile to start influencing the feed. **Branch your taste**: a new direction reached through what links your interests (shown before you try it; **Try another direction** shuffles; one click back to your original taste; save it as its own profile). **Save** a profile with your current taste, **Revert** to its previous save.

### 🎛️ The control rail

- **Swipe your way:** mouse wheel, drag, or **↑ / ↓**.
- **End of a clip:** **Auto-scroll** (**N**, default) plays the next one, or **Loop** (**O**) replays the clip. Always one of the two. A clip you scrolled back up to always replays.
- **Wheel shortcuts:** scroll over Play to change speed or the speaker to change volume. Scroll over the time or progress bar to seek. Click the time on the control rail to cycle through 2 s, 5 s (default), 15 s, 1 min and 10 min. When the controls are hidden, click the time to bring them back.
- **Seek bar:** hover to preview the time, then click or drag to jump. Left of it: mute (wheel for volume), **⟲ / ⟳** around play/pause. Right of it: speed and the step button. Bar and buttons hide with the controls.
- **Quick reactions (Tailored):** click the video for Like, Nudge and Super Like next to the pointer.
- **Like, Bookmark, Repost:** **L**, **B**, **R**, with instant feedback. Press again to undo.
- **Comments:** X's comment section in a glass panel beside the video (**T**). It follows you as you swipe.
- **Caption box:** the full post with emoji and clickable #tags and @users. Folded on every clip; click to unfold. Pin it, move it, resize it.
- **Quality and speed:** Auto, Best or a fixed resolution, from 0.5× to 2×.
- **Fewer repeats:** clips you've already seen get skipped. *More discovery* pushes them back even further.
- **Out of your way:** the rail sleeps until your mouse comes near. Fold it, hide it (**E**) or drag it anywhere.
- **Power button:** **Shift + X** hands the feed back to plain X, and you stay in the feed.
- **Help (H):** every key and gesture on one card, as tall as the controls. **Debug log** inside it: a scrubbed, memory-only report to copy when something misbehaves.

### 🎨 Make it yours
- Gradient accent looks available in the **Algorithm Manager** → **Cog wheel**
- Glass (dark/light) or Minimal. Scale it from 60% to 130%. Tooltips on or off. No looping animations slowing your browser down.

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
| **N** | Auto-scroll | | **O** | Loop |
| **I** | Click shows X's controls | | | |

## 🔒 Privacy

Your settings and taste stay on your device. The only place it talks to is X itself: Tailored searches X with your account to find videos. No analytics, no tracking. The full details are in [PRIVACY.md](PRIVACY.md).

## ⚠️ Heads up

X Vibe Scroll builds on how x.com works today. If X changes things, a feature can break until an update lands.

Something broke? **Help (H) → Debug log** shows a short log with no names, text, links or IDs. Copy it into an [issue](https://github.com/n1Stark/x-vibe-scroll/issues).

## 📄 License

MIT. Built on [x-scroll-mode](https://github.com/maiki74/x-scroll-mode) by maiki74. Changes © n1Stark. See [LICENSE](LICENSE).

<sub>Not affiliated with X Corp.</sub>
