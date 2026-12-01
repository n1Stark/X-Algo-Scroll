# Privacy policy

Vibe Scroll for X (browser extension and userscript). Last updated 2026-12-01.

**No data is collected, sent or shared.**

- Runs only on `https://x.com/*`. Requests no browser permissions.
- No analytics, tracking, ads or remote code. Nothing is sent anywhere except to x.com itself.
- Tailored feed only (userscript, when you choose that feed): to find more videos on topics you Super Like or type as tags, it runs X's own video search on x.com with your signed-in session, the same request X's search page makes (a few words from those posts or tags). At most one search per 15 s, fewer over time, and none while X asks it to wait. X sees these searches as yours. To read X's search request format it loads X's own web app script from `abs.twimg.com`.
- Reads X's page state in your browser (feed lists, video playlists, post captions) only to show the video feed. Nothing leaves the page.
- Stores its settings (UI layout, volume, speed, quality, look) in x.com `localStorage` on your device. Clearing x.com site data removes them.
- Tailored feed: your saved choices (typed tags, words to avoid, hidden creators) in x.com `localStorage`; what you did this session (post ids, creator ids, topic words, hashed term weights) in x.com `sessionStorage`, gone when the tab closes. "Clear Tailored data" in settings removes both.
- Actions you take with its buttons (like, bookmark, repost, comments) press X's own controls, as if you clicked them on X.

Not affiliated with X Corp.

Contact: https://github.com/n1Stark/x-vibe-scroll/issues
