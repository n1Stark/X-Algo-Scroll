# Privacy policy

Vibe Scroll for X (browser extension and userscript). Last updated 2026-12-02.

**No developer-operated analytics or data collection. Tailored searches send topic words to X as described below.**

- Runs only on `https://x.com/*`. The userscript requests no script-manager permissions (`@grant none`). The extension requests download permission for the clip download controls.
- No analytics, tracking, ads or remote code. Searches go to x.com; request-format discovery reads X’s web app script from abs.twimg.com.
- Tailored feed only (userscript, when you choose that feed): to find more videos on topics you Super Like or type as tags, it runs X's own video search on x.com with your signed-in session, the same request X's search page makes (a few words from those posts or tags, or words shared by clips of an X Community whose clips match your taste, or — when you pick 10–30 min or 30+ min — your top three tags with fixed long-video words such as "full episode" or podcast (beta), a `since:` date, and `-from:` with up to three creators you hid). Automatic searches are spaced at least 15 s apart (3 s for explicit search controls), with longer refill gaps and server-requested waits honored. X sees these searches as yours. To read X's search request format it loads X's own web app script from `abs.twimg.com`.
- Reads X's page state in your browser (feed lists, video playlists, post captions) only to show the video feed. Tailored search terms are the exception described above.
- Stores its settings (UI layout, volume, speed, quality, look, glass opacity) in x.com `localStorage` on your device. Clearing x.com site data removes them.
- Tailored feed: your saved choices (typed tags and their strengths, words to avoid and their strengths, locked tags, hidden creators, the Your taste ↔ Surprises, Clip length and Post age settings) in x.com `localStorage`, shared by your x.com tabs; the time of the last search and any wait X asked for (two timestamps, no search words) in x.com `localStorage` so tabs share the search limits; what you did this session (post ids, creator ids, topic words, hashed term weights) in x.com `sessionStorage`, normally cleared when the tab closes, but browser session recovery can restore it; inferred evidence expires after six hours without activity. Use your reply text (off by default) can use words in a reply you post as topic evidence. Reply text stays in memory and derived weights are session scoped. Other people’s comment text is ignored for topic inference. “Reset current Taste” in the Taste cog clears working choices and session activity in every open x.com tab. Any wait X asked for remains in effect.
- Named Taste profiles store copies of your explicit Tailored choices and a name in x.com `localStorage`. They contain no inferred session activity. Switching profiles starts fresh session learning. “Reset current Taste” clears the working choices and session while preserving named profiles. Clearing x.com site data removes the saved profiles.
- Actions you take with its buttons (like, bookmark, repost, comments) press X's own controls, as if you clicked them on X. In the extension, clicking Download or wheeling down on Super Like sends the selected clip's direct `video.twimg.com` MP4 URL and X post ID to the browser's download manager. Downloads stay on the device and use the browser's download settings.
- In the userscript, clicking Download or wheeling down on Super Like fetches the selected direct `video.twimg.com` MP4 without credentials or redirects, reading at most 128 MiB into memory, and saves it locally. The post ID is used locally in the file name.
- The optional X Vibe Scroll Downloader script (`@grant GM_download`, x.com only) hands that same direct `video.twimg.com` MP4 URL to the script manager's download (anonymous, no cookies), only on a trusted click on the rail's Download button or wheel down on Super Like. It reads nothing else and sends nothing elsewhere.
- The userscript's DownloadHelper handoff opens a regular x.com post tab when you click its link.

Not affiliated with X Corp.

Contact: https://github.com/n1Stark/x-vibe-scroll/issues
