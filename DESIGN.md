# Design system

Rules for every change to the UI, by any person or agent. Check a change against this page before shipping it. `node --test eval/design.test.js` enforces the mechanical rules.

## Product

"Unlocks X's algorithmic video feed on desktop." The video is the product. Our UI is a thin, quiet layer over it: small, light, out of the way, never a card covering the video.

## Principles

1. **Video first.** Controls sleep when the mouse is away (only the time stays, dim) and wake only near them. Keys never wake the rail; L / B flash just their icon.
2. **Compact.** Menus and popups are as small as their content. Sized by `max-content` with a cap (`.panel` max 300 px × size, Taste box max 236 px × size). No headers or titles inside popups: the button that opened it is the title. No full-width grids, no tiles.
3. **One look per job.** Exactly two looks:
   - **Glass** (default): translucent surfaces with directional highlights and raised or recessed controls. Dark (default) and Light themes.
   - **Minimal**: no panels; every icon and label is white with a dark halo, readable on any frame. Always dark (forces the dark theme).
   No other looks or themes.
4. **The rail is the reference.** Vertical, pill-shaped, glass, 20 px icon buttons (× size). New controls look like rail controls: same `.ib` button, an SVG icon from `P`, `currentColor`, no text glyphs (`+`, `↗`) as icons.
5. **Stable layout.** Showing or hiding a state never moves other controls. A conditional control is a badge on an existing button (see Like +), not a new row in the rail.
6. **Calm motion.** Short transitions with `var(--out)` / `var(--spring)`. No looping or infinite animations (browser slowdown). Finite attention cues only (the power standby blink runs 4 times). `prefers-reduced-motion` turns all motion off.
7. **Our tooltips only.** Never native `title` attributes. Tips use `data-tip` (+ `data-key` for a key cap): glass bubble, 0.45 s delay. The Tooltips setting must hide every one of them.
8. **Scales with Size.** Every length in controls and popups is `calc(Npx * var(--cs, 1))`; every font size is `calc(Npx * var(--ts, 1))`. `--cs` / `--ts` come from the Size setting (60–130 %).
9. **Say what it does.** Labels and tips name the effect on the feed in plain words ("A bit more like this"), never a score or a gamified "+N".
10. **X stays X.** X's own overlay controls are untouched. Like, bookmark, repost and comments press X's own buttons. Links in the caption (#tags, @users, URLs) stay real, clickable links; test with a real click.
11. **Readable in every combination.** Check dark Glass, light Glass and Minimal, on a bright and a dark frame, at 60 % and 130 % size.

## Theme tokens

All colours, glass, shadows, radii and motion curves live in one place: `const TOKENS` in `x-vibe-scroll.user.js` (search for "Design tokens").

| Set | Applies to |
| --- | --- |
| `base` | Every look and theme: accents (`heart`, `mark`, `repost`, `warn`), `ink`, halo filters, seek bar, start button, wheel guide, Taste-tag acid palette, motion curves, radii |
| `dark` | Glass, dark theme (the default values of every theme token) |
| `light` | Glass, light theme |
| `minimal` | Minimal look (popups, tips, caption) |
| `minimalBar` | Minimal rail and folded bar |

The CSS between `/* tokens:start */` and `/* tokens:end */` is generated from `TOKENS`; the comments drawer (outside our shadow root) reads the same values. Component CSS uses `var(--token)` only.

Core tokens: `--card` panel fill, `--capcard` caption fill, `--glass` backdrop filter, `--shadow`, `--fg` text and icons, `--muted` secondary text, `--line` separators, `--soft` quiet fill, `--hover` / `--press` button states, `--hero` / `--hero-fg` the play button, `--thumb` feed switch thumb. Optional tokens with fallbacks: `--menu`, `--tip-bg`, `--keycap`, `--tag-bg`, `--seg-bg`, `--seg-thumb`, `--seg-on`.

Radii (scaled with Size): `--r-pill` rail, chips, buttons, inputs · `--r-pop` popups · `--r-row` menu rows · `--r-tag` small tags (caption username). Round icon buttons use `50%`.

Type scale (always `calc(Npx * var(--ts, 1))`): 10 group labels and key caps · 11 hints and secondary text · 11.5 chips and inputs · 12.5 menu rows, caption, toasts · 13 base · 14 help title. Weights: 500 text, 600 buttons/values, 700 labels and titles.

Spacing: 4 px steps × `--cs` (2, 4, 6, 9, 12). Popup padding 4, row padding 9, chip gap 4.

### Adding or changing a colour

1. Add a token to `TOKENS.base` (same everywhere) or to `dark` and, where it differs, `light` / `minimal` / `minimalBar`.
2. Use it as `var(--name)` in the CSS. For HSL palettes store `H S% L%` and write `hsl(var(--name) / alpha)`.
3. Run `node --test eval/design.test.js`.

## Components

| Component | Rules |
| --- | --- |
| Rail / folded bar | Glass pill, `.ib` 20 px buttons, 12 px icons, separators `.sep`. Idle: transparent, only the time (35 %). Order: feed switch, Taste (Tailored only, right under the switch: it tunes the whole feed, never grouped with a clip's actions) · clip actions (Like … Super Like, Less) · playback · volume, settings. Folded: the switch hides, Taste stays. |
| Popups (`.pop`) | `--menu`/`--card` fill, 16 px radius × size, rows 30 px × size, uppercase `.grp` labels. |
| Algorithm manager | Two tabs (segmented control, like the feed switch): **Steer** = "Current clip" reason (matching tags as display-only More of chips with strength, no remove button; otherwise one line), Your taste ↔ Surprises slider with a one-line meaning ("Some surprises · 1 in 6 from X’s own algorithm"), More discovery switch chip with a one-line meaning (on = recognized repeats move back or are skipped, off = filter known queue duplicates), More of, From this video (× on its header closes it, remembered; the bare header with a chevron opens it); **Filter** = Clip length (switch chips, several at once: Any, < 30 s, 30–60 s, 1–3 min, 3–10 min, 10–30 min, 30+ min) and the Post age slider, Learn from comments switch chip with a one-line meaning, Less of, hidden creators, Searching on X. Footer on both ("Session preference based on N clips" + Start over = new session; Taste cog "Reset all Tailored taste" wipes everything). Sliders show a small tick at each stop. X is drawn as its logo (local SVG `P.x`), never the letter, where the text means X’s feed. Sliders (`.trk`): glass track, `--hero` knob, a few stops, saved on release; two-sided ones (`.mid`) have no fill. Tag fields (`.tfield`): small `--r-tag` chips and the input in one `--soft` box. More chips are glass: a palette tint and glow that power up with strength `--s` (text stays `--fg`), strength shown as a small number. More and Less chips share one strength scale (Less = the same glass in `--heart`). Locked chips come first in the order locked (small lock icon); the rest are sorted strongest first. Click a chip: a small glass pop (`.tpop`) opens right under it over what follows, with − / +, ten steps, a lock and a move button (thumbs down: More → Less; thumbs up: Less → More) (click or drag, saved once on release; arrows / 1–9 / 0). The order stays frozen while it is open and re-sorts when it closes, so the tag never slips away. Wheel up or down over a tag opens its strength bar and adjusts it in single steps. A short leave delay gives the pointer time to move into the bar. Leaving both closes the bar and re-sorts the tags. Less uses the heart tint. Chips have no persistent border. Choices are worded (`.tbtn` "Tag", "Search"), not bare symbols. Chip controls are 16 px round `.x` buttons with SVG icons. |
| Badges | Absolute on a button's corner, 11 px × size, never in the layout flow. |
| Toasts | Glass pill near the rail, short text, one icon. |
| Help / wheel guide | Guide is one high-contrast style on every look (`--guide-*`). |

## Reference screenshots

`docs/design/`: the rail and Taste box in each look (`dark-glass.png`, `light-glass.png`, `minimal.png`). A UI change should still look like these; update them in the same pull request when a change is intended.

## Before you ship a UI change

- `node --test eval/design.test.js eval/test.js` passes.
- Screenshot dark Glass, light Glass and Minimal; compare with the previous build. Anything bigger, louder or busier than before needs a reason.
- Bump `@version` and `VERSION` together.

The separate Taste cog beside Steer and Filter opens an adjacent panel for live gradient previews and confirmed reset. The cog closes when the user clicks the console. Taste shares the rail’s raised and pressed surfaces, with scroll confined to each panel. Current clip chips share More of strength styling and update together. Steer keeps More discovery and Use your reply text behind a collapsed More steering options row. Tags use a borderless fill and glow, with a visible outline for keyboard focus. The preview uses the same palette endpoints as the panel. Locked tags show an unlock control and disable strength, move and remove.

Both Glass themes use one saved opacity slider for surface fills. Caption glass is independently darker and thinner to keep the video visible. The comments drawer uses a lighter fill from the same opacity setting. Switches and clip-length buttons use the viewer’s raised and recessed states.
