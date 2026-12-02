# Working on X Vibe Scroll

Read this before changing anything. It applies to every agent and contributor.

- **Product:** "Unlocks X's algorithmic video feed on desktop." Target: Firefox + Tampermonkey userscript (`x-vibe-scroll.user.js`). The extension (`content.js`, manifests) lags behind and is ported later.
- **UI:** follow [DESIGN.md](DESIGN.md). Colours only through `TOKENS`; Glass + Minimal only; compact popups; no looping animations; no native `title`; sizes via `--cs` / `--ts`; X's own controls untouched; caption links stay clickable.
- **Engine:** Tailored ranking lives in `reco/*.js`. Edit there, then `node tools/build.js` copies it into the userscript between the `<reco>` markers. Never edit the generated block by hand.
- **Versions:** bump on every build; `// @version` and `const VERSION` must match.
- **Checks before handing over:**
  - `node --check x-vibe-scroll.user.js`
  - `node --test eval/test.js eval/design.test.js`
  - `node eval/adapter.js`
  - UI change: screenshots in dark Glass, light Glass and Minimal.
- **Edits:** surgical. Touch only what the task needs; keep the userscript lightweight (no heavy models, no new services).
- **Privacy:** runs only on x.com, no permissions, no third-party requests. A change to network, storage or permissions needs a privacy/security review and an update to PRIVACY.md.
- **Public repo:** no links to AI chat sessions, conversations or artifacts in files, commits or PR bodies.
- **Git:** branch + pull request, never straight to `main`.
