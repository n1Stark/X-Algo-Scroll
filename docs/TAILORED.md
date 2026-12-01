# Tailored feed: engine

Status: engine and evaluation only (Phase 1). Not wired into the script yet; the userscript and extension are unchanged.

Tailored is a third feed beside Algorithmic and Creator. It re-orders the videos X has already sent to the page, on the device, from explicit feedback. No network, no model calls.

## How it plugs into X (Phase 0, measured live in Firefox, 2026-12-01)

- X's viewer reads its list from a URT timeline (`immersiveMedia-<id>`) filled by the `ImmersiveMedia` GraphQL request (XHR, 12 posts per page).
- Re-ordering the viewer's list object (`module.selectEntries`) does **not** work: X keeps its own copy.
- Rewriting each page response before X reads it **does**: new `sortIndex` values were played in our order (10/10 consecutive pairs). A post held back from page 1 and added to page 2 played normally, so cached posts can be added and unwanted ones removed.
- Text available: of 124 video posts, 60% have 3+ words, 20% have 1–2, 20% none; 11% hashtags; 18% no language. The creator carries the rest.

## Modules (`reco/`)

Pure functions: no X, no DOM, no storage, no network. Loaded in order features → profile → rank → compose; each also works as a Node module.

| File | Job |
| --- | --- |
| `features.js` | Post → record: words (`Intl.Segmenter`, any script), adjacent word pairs, hashtags ×2, hashed into 4,096 slots. TF-IDF at scoring time, L2-normalised; cosine similarity |
| `profile.js` | Feedback → liked and disliked topic vectors (dense, 4,096), creator weights in [−1, 1], hidden creators. 30-day half-life. JSON save/load with validation |
| `rank.js` | `2·cos(liked) − 0.8·cos(disliked) + 0.5·creator + 0.15·freshness + 0.05·X rank + 0.1·(quality − 0.5)`; hidden creator = −∞. Profile fades by half per day, and every new signal scales older ones by 0.97 |
| `compose.js` | Greedy slots: score − 0.2 × max similarity to the last 3 picks; ≤1 post per creator in 5 slots, ≤2 in 20; every 6th slot (counted across pages) is X’s own next pick; never repeats; best 200 candidates only. No feedback yet → X's page in X's order, caps only |

Feedback effects:

| Action | Topic | Creator |
| --- | --- | --- |
| More | liked += post vector | +0.3 |
| Like (button, L, wheel, or already liked on X) | liked += 0.35 × post vector | +0.1 |
| Bookmark (button, B, or already on X) | liked += 0.5 × post vector | +0.15 |
| Repost (button or already on X) | liked += 0.6 × post vector | +0.2 |
| Comments opened, or a profile opened from them | liked += 0.2 × post vector | +0.05 |
| Creator's profile opened from the caption or comments | liked += 0.15 × post vector | +0.25 |
| Watched to the end or replayed | liked += 0.1 × post vector | +0.03 |
| Swiped away within 2 s | disliked += 0.1 × post vector | −0.02 |
| Less (default) | none | hidden |
| Less → this topic | disliked += post vector | −0.2 |

Assumptions: caption words, hashtags and creator separate topics well enough; X's order carries some signal (kept as a weak prior and the explore slots); a page's posts are already queued in X, so a creator hidden mid-page is skipped on arrival by the adapter (Phase 2).

## Evaluation (`eval/`)

`python3 eval/evaluate.py` drives the JS engine through `eval/bridge.js` (Node, JSON lines), so the measured code is the shipped code. Data: 3,000 synthetic captions in 12 topics with near pairs (restoration/racing, cats/dogs, football/basketball), caption lengths matching the live sample, Spanish and Hindi captions, emoji-only posts. Per feed page of 12, 24 more videos reach the pool (the live page held ~5× the feed's posts). 8 scripted tastes × 5 seeds, 15 pages each.

| Check | Result | Pass mark |
| --- | --- | --- |
| Liked share in the next 10 after 10 feedbacks | 0.37 vs X 0.14 (2.6×) | ≥ 2× X |
| Other creators' same-topic posts after hiding one creator | 0.0% drop | < 5% |
| Hidden creator in the next 20 | 0 (2 already-queued posts skipped) | 0 |
| Largest creator share in any 20 slots | 10% composed, 15% seen after skips | ≤ 10% |
| X's own picks in any 20 slots | ≥ 3 | ≥ 3 |
| Posts served twice | 0 | 0 |
| Cold start | X's set; 2 moves for caps | same set |
| Profile save/load | identical, 875 bytes | identical |

Unit checks: `node --test eval/test.js` (9).

## Runtime and memory (`eval/bench.js`, `eval/bench-browser.js`)

1,000 candidates (one X page + 988 cached), 12 slots, vector cache cleared each run (worst case), 100 runs; 3 runs each.

| Step | Node 22 | Chromium (headless) |
| --- | --- | --- |
| Features, one post | p50 0.02 ms, p95 0.06 ms | p95 0.1 ms |
| Compose 1,000 → 12 | p50 1.8 ms, p95 2.7–3.5 ms | p50 1.6–2.0 ms, p95 3.2–3.9 ms |
| Heap for 2,000 records + profile | 0.44 MB | 0.26 MB after GC |
| Profile JSON (40 feedbacks) | 4.7 KB | |

Optimisation history (profiled with `--cpu-prof`): first version p95 13.9 ms (Node) / 15.9 ms (Chromium), most time in `compose` (array copies, per-candidate cap slices, string-keyed maps). Typed arrays, per-slot creator counts and a rolling similarity window: p95 6.5–8.1 ms. Best-200 cut: p95 5.6–7.5 → 2.7–3.5 ms on the same bench. Firefox numbers come with the live build (Phase 2).

## Limits

- Ranks only what X has loaded: the current feed page, other videos seen on x.com this visit, and (Phase 2) a cache from earlier visits.
- Posts without words rely on creator, freshness and X's rank.
- Synthetic data shows the mechanics work; live quality is judged in Phase 2.
