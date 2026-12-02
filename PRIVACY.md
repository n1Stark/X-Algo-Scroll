# Privacy policy

Vibe Scroll for X (browser extension and userscript). Last updated 2026-12-02.

**No developer-operated analytics or data collection. Tailored searches send topic words to X as described below.**

- Runs only on `https://x.com/*`. Requests no browser permissions.
- No analytics, tracking, ads or remote code. Searches go to x.com; request-format discovery reads X’s web app script from abs.twimg.com.
- Tailored feed only (userscript, when you choose that feed): to find more videos on topics you Super Like or type as tags, it runs X's own video search on x.com with your signed-in session, the same request X's search page makes (a few words from those posts or tags, or words shared by clips of an X Community whose clips match your taste, or — when you pick the "and over" clip length — your top three tags with fixed long-video words such as "full episode" or podcast (beta), a `since:` date, and `-from:` with up to three creators you hid). Automatic searches are spaced at least 15 s apart (3 s for explicit search controls), with longer refill gaps and server-requested waits honored. X sees these searches as yours. To read X's search request format it loads X's own web app script from `abs.twimg.com`.
- Reads X's page state in your browser (feed lists, video playlists, post captions) only to show the video feed. Tailored search terms are the exception described above.
- Stores its settings (UI layout, volume, speed, quality, look) in x.com `localStorage` on your device. Clearing x.com site data removes them.
- Tailored feed: your saved choices (typed tags and their strengths, words to avoid and their strengths, locked tags, hidden creators, the Your taste ↔ Surprises, Clip length and Post age settings) in x.com `localStorage`, shared by your x.com tabs; the time of the last search and any wait X asked for (two timestamps, no search words) in x.com `localStorage` so tabs share the search limits; what you did this session (post ids, creator ids, topic words, hashed term weights) in x.com `sessionStorage`, normally cleared when the tab closes, but browser session recovery can restore it; inferred evidence expires after six hours without activity. Learn from comments (off by default) reads replies X already loaded on the page and the reply you post, in memory only: their words become hashed term weights of this session; no comment text is stored and nothing is fetched for it. "Reset all Tailored taste" in settings removes all of it, in every open x.com tab (only a wait X itself asked for is kept, so searches still respect it).
- Actions you take with its buttons (like, bookmark, repost, comments) press X's own controls, as if you clicked them on X.

Not affiliated with X Corp.

Contact: https://github.com/n1Stark/x-vibe-scroll/issues
