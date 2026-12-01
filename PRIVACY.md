# Privacy policy

Vibe Scroll for X (browser extension and userscript). Last updated 2026-12-01.

**No data is collected by the developer.** Outside a watch party nothing is sent anywhere.

- Runs only on `https://x.com/*`. The extension's only permission is `storage`.
- Makes no network requests of its own outside a watch party. No analytics, tracking, ads or remote code.
- Reads X's page state in your browser (feed lists, video playlists, post captions) only to show the video feed. Nothing leaves the page.
- Stores its settings (UI layout, volume, speed, quality, look) in x.com `localStorage` on your device. Clearing x.com site data removes them.
- Actions you take with its buttons (like, bookmark, repost, comments) press X's own controls, as if you clicked them on X.

**Watch parties (extension only, opt-in).** While you host or join a party, the extension connects to the relay named in the panel or invite (run by you or the host, not the developer) and sends:

- your display name (self-chosen) and chat messages;
- as host only: the id, author handle and video position of each post you open in the viewer.

The relay keeps these in memory for that party only (last 200 chat messages) and deletes them when the party ends; whoever runs it can read them (not end-to-end encrypted). Party credentials stay in the extension's session storage and are cleared when the browser closes. Guests open the host's posts with their own X account; no X cookies, credentials or video are shared.

Not affiliated with X Corp.

Contact: https://github.com/n1Stark/x-vibe-scroll/issues
