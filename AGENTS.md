# Working on X Vibe Scroll

Read this before changing anything. It applies to every agent and contributor.

- **Product:** "Unlocks X's algorithmic video feed on desktop." The userscript and extension packages share `x-vibe-scroll.user.js`. Build the Firefox and Chromium packages with `tools/package-extensions.ps1`. Native downloads use the extension's isolated content script and background script.
- **Status:** the build log and open work live in `handoff.md` in the maintainer's working folder (outside the repo); read it first if you have it, and update it after a build.
- **UI:** follow [DESIGN.md](DESIGN.md) and compare with `docs/design/*.png`. Colours, radii and motion only through `TOKENS`; Glass + Minimal only; compact popups; no looping animations; no native `title`; sizes via `--cs` / `--ts`; X's own controls untouched; caption links stay clickable.
- **Engine:** Tailored ranking lives in `reco/*.js`. Edit there, then `node tools/build.js` copies it into the userscript between the `<reco>` markers. Never edit the generated block by hand.
- **Versions:** bump on every build; `// @version` and `const VERSION` must match.
- **Checks before handing over:**
  - `node --check x-vibe-scroll.user.js`
  - `node --test eval/test.js eval/design.test.js eval/repeats.test.js eval/tabs.test.js eval/download.test.js`
  - `node eval/adapter.js`
  - UI change: screenshots in dark Glass, light Glass and Minimal.
- **Edits:** surgical. Touch only what the task needs; keep the userscript lightweight (no heavy models, no new services).
- **Privacy:** runs only on x.com. The userscript can use Tampermonkey's optional browser download permission, and the extension uses `downloads` for user-initiated X media saves. A change to network, storage or permissions needs a privacy/security review and an update to PRIVACY.md.
- **Public repo:** no links to AI chat sessions, conversations or artifacts in files, commits or PR bodies.
- **Git:** branch + pull request, never straight to `main`.
