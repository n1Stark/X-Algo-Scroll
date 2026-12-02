# Visual tags: assessment (extension only)

Question: can tags read from a clip's own picture help Tailored rank clips whose caption says little? Status: assessed offline, not built. Nothing is downloaded and no frame leaves the browser; the userscript stays without a model.

## What was tested

`node eval/infer.js` (arms `visual .6`, `visual .8`, `3 frames .6`). A simulated on-device classifier gives each clip generic picture labels (restoration → motorcycle, engine, garage, wrench; cooking → food, kitchen, pan, plate; …):

- one thumbnail, right label with probability 0.6 or 0.8, else a label from another topic;
- three frames at 0.6, labels voted (confidence = share of frames).

Labels enter the clip's content vector as suggestions (`post.visual`, weight 0.5 × confidence, lighter than a written word). They are never Taste tags, never saved, never searched, and a clip with only labels still counts as "nothing written".

## Result (8 seeds; weak = weak-caption relevant clips served, look-alikes = off-topic clips from look-alike sources)

| World | No tags: served / weak / look-alikes | Thumbnail 0.6 | Thumbnail 0.8 | 3 frames 0.6 |
| --- | --- | --- | --- | --- |
| No captions | 0.578 / 32.9 / 14.6 | 0.587 / 24.3 / 12.9 | 0.590 / 23.8 / 13.4 | 0.588 / 31.9 / 14.3 |
| Vague captions | 0.586 / 49.5 / 13.3 | 0.583 / 48.6 / 13.1 | 0.580 / 49.1 / 13.5 | 0.576 / 50.6 / 13.8 |
| Mixed-topic creators | 0.611 / 32.9 / 18.5 | 0.629 / 30.5 / 17.5 | 0.632 / 31.1 / 19.3 | 0.642 / 30.4 / 17.0 |
| Communities, off-topic posts | 0.579 / 36.5 / 16.1 | 0.595 / 32.5 / 15.0 | 0.607 / 34.3 / 14.1 | 0.584 / 37.0 / 15.8 |

Thumbnail tags did not surface more weak-caption relevant clips (fewer in the no-caption world); overall relevance moved +0.01 to +0.03, about the noise between seeds. Three frames recover the no-caption loss but add nothing over no tags. By the plan (frames only if thumbnails help), frame sampling is not pursued.

Why: generic labels match your taste only through what they co-occur with in clips you liked, at low weight; at 60–80 % accuracy the wrong labels spread matches to look-alikes about as often as the right ones find relevant clips.

## What would have to change before building it

- Labels in your own words: score the thumbnail against your Taste tags (zero-shot text–image matching) instead of a fixed label list. That needs a text–image model; the small ones are still tens of MB, bundled in the extension, run in WASM/WebGPU off the main thread.
- Accuracy well above 0.8 on topical labels, measured on real thumbnails offline before any ranking change.
- Pixels: X's thumbnails are cross-origin images, so reading them needs the extension's host access to the image host. That is a permissions change and needs a privacy review first.

Recommendation: hold. Re-test only with a zero-shot model on a local, consented set of real thumbnails.
