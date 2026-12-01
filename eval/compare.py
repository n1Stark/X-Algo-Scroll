"""Synthetic comparison: this engine vs 1.0.37's (commit 1d6708f).

Both engines run through eval/bridge.js on the same synthetic posts
(eval/dataset.py, no real account data). Run from the repo (needs git):
    python3 eval/compare.py
Prints one row per measure. Synthetic only: it shows mechanics, not live
quality on X. Discovery request patterns: node eval/discover_sim.js.
"""
import json
import os
import random
import statistics
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(__file__))
import dataset  # noqa: E402
import evaluate as ev  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
BASE = "1d6708f"
NOW = ev.NOW


class Engine(ev.Engine):
    def __init__(self, reco=None):
        args = ["node", os.path.join(HERE, "bridge.js")] + ([reco] if reco else [])
        self.p = subprocess.Popen(args, stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True)


def baseline_dir():
    d = tempfile.mkdtemp(prefix="xvs-1037-")
    for f in ("features", "profile", "rank", "compose", "index"):
        src = subprocess.run(["git", "show", f"{BASE}:reco/{f}.js"], cwd=os.path.dirname(HERE), check=True,
                             capture_output=True, text=True).stdout
        open(os.path.join(d, f"{f}.js"), "w").write(src)
    return d


def topic_share(posts_by_id, ids, topics):
    return sum(posts_by_id[i]["topic"] in topics for i in ids) / max(1, len(ids))


def relevance_rows(eng):
    vals = []
    for user in ev.USERS:
        for seed in ev.SEEDS:
            t, _, _, _ = ev.simulate(eng, POSTS, user, seed, tailored=True)
            p = ev.p_at_10_after(user, t)
            if p is not None:
                vals.append(p)
    return statistics.mean(vals)


def variety(eng):
    """Distinct topics and largest creator share per 20 served (warm), averaged."""
    topics, creators = [], []
    for user in ev.USERS:
        for seed in ev.SEEDS[:3]:
            t, _, _, _ = ev.simulate(eng, POSTS, user, seed, tailored=True)
            warm = [s for s in t if not s["cold"]]
            for i in range(0, len(warm) - 19, 10):
                w = warm[i:i + 20]
                topics.append(len({s["topic"] for s in w}))
                cs = [s["creator"] for s in w]
                creators.append(max(cs.count(c) for c in set(cs)) / 20)
    return statistics.mean(topics), max(creators)


def shift(eng, seed):
    """Super Likes topic A for 6 pages, then only topic B. Returns B share right
    after the switch, A share in the 24 slots after it, A share much later."""
    a, b = "cooking", "guitar"
    rng = random.Random(seed)
    by_id = {p["id"]: p for p in POSTS}
    eng("reset")
    split = random.Random(seed).sample(POSTS, len(POSTS))
    feed, side = split[: len(POSTS) // 2], split[len(POSTS) // 2:]
    shown, cache, served = set(), [], []
    after = []
    for n, page in enumerate(dataset.x_pages(feed, seed, ev.PAGE)):
        if n == 16:
            break
        now = NOW + n * 600_000
        s = side[n * ev.SIDE:(n + 1) * ev.SIDE]
        eng("add", posts=ev.engine_posts(page + s))
        eng("page", ids=[p["id"] for p in page])
        cache += [p["id"] for p in s]
        cands = [p["id"] for p in page] + [i for i in cache if i not in shown]
        order = eng("compose", candidates=cands, recent=served[-20:], shown=list(shown), now=now, pageSize=ev.PAGE, slots=ev.PAGE)["order"]
        cache = [i for i in cache + [p["id"] for p in page] if i not in order][-2000:]
        want = a if n < 6 else b
        for pid in order:
            shown.add(pid)
            served.append(pid)
            if n >= 6:
                after.append(pid)
            if by_id[pid]["topic"] == want and rng.random() < 0.6:
                eng("feedback", id=pid, kind="more", now=now)
    return topic_share(by_id, after[:24], {b}), topic_share(by_id, after[:24], {a}), topic_share(by_id, after[-36:], {a})


def single_post(eng, ids, kinds, scale=1):
    eng("reset")
    eng("add", posts=ev.engine_posts(POSTS))
    for pid, kind in zip(ids, kinds):
        eng("feedback", id=pid, kind=kind, now=NOW, scale=scale)


def probes(eng):
    rest = [p for p in POSTS if p["topic"] == "moto_restore" and len(p["text"].split()) >= 4]
    guitar = [p for p in POSTS if p["topic"] == "guitar" and len(p["text"].split()) >= 4]
    cook = [p for p in POSTS if p["topic"] == "cooking" and len(p["text"].split()) >= 4]
    probe = [p["id"] for p in rest[5:25]]
    mean_liked = lambda: statistics.mean(v["liked"] for v in eng("parts", ids=probe, now=NOW)["parts"].values())
    mean_total = lambda: statistics.mean(v["total"] for v in eng("parts", ids=probe, now=NOW)["parts"].values())
    out = {}
    # weak vs explicit: topic match on other restoration posts
    single_post(eng, [rest[0]["id"]], ["watched"])
    out["weak"] = mean_liked()
    single_post(eng, [rest[0]["id"]], ["more"])
    out["super"] = mean_liked()
    # stacked passive actions on one post vs one Super Like
    single_post(eng, [rest[0]["id"]] * 5, ["like", "bookmark", "repost", "comments", "profile"])
    stacked = mean_liked()
    out["stacked_vs_super"] = stacked / out["super"]
    # many actions on one guitar post: how much of a restoration Super Like survives
    single_post(eng, [rest[0]["id"]], ["more"])
    before = mean_liked()
    for k in ["like", "bookmark", "repost", "comments", "profile"]:
        eng("feedback", id=guitar[0]["id"], kind=k, now=NOW)
    out["unrelated_kept"] = mean_liked() / before
    # undo after other evidence: restoration posts vs never pressed
    eng("reset")
    eng("add", posts=ev.engine_posts(POSTS))
    for p in cook[:10]:
        eng("feedback", id=p["id"], kind="like", now=NOW)
    ref = mean_total()
    eng("reset")
    eng("add", posts=ev.engine_posts(POSTS))
    eng("feedback", id=rest[0]["id"], kind="more", now=NOW)
    for p in cook[:10]:
        eng("feedback", id=p["id"], kind="like", now=NOW)
    eng("feedback", id=rest[0]["id"], kind="more-undo", now=NOW)
    out["undo_residual"] = mean_total() - ref  # < 0: an accidental opposite preference
    return out


TRACES = [  # (name, dur, segments, how, truth)
    ("seek to the end", 30, [{"secs": 1}, {"jumpTo": 28}, {"secs": 1}], "swipe", None),
    ("full watch, 20 s", 20, [{"secs": 20}], "swipe", "watched"),
    ("auto loops, 6 s clip x4", 6, [{"secs": 24}], "swipe", "watched"),
    ("paused 60 s at 30%", 40, [{"secs": 12}, {"secs": 60, "paused": True}], "swipe", None),
    ("hidden tab at 20%", 40, [{"secs": 8}, {"secs": 60, "hidden": True}], "swipe", None),
    ("buffering", 40, [{"secs": 3}, {"secs": 30, "stalled": True}], "swipe", None),
    ("left before playing", 30, [{"secs": 0.5}], "swipe", None),
    ("quick swipe after 1.5 s", 30, [{"secs": 1.5}], "swipe", "skip"),
    ("watched, then left the viewer", 20, [{"secs": 20}], "exit", "watched"),
    ("deliberate replay at 60%", 30, [{"secs": 18}, {"jumpTo": 0, "user": True}, {"secs": 5}], "swipe", "watched"),
    ("2x speed full watch", 30, [{"secs": 15, "rate": 2}], "swipe", "watched"),
]


def traces(eng):
    right, rows = 0, []
    for name, dur, segs, how, truth in TRACES:
        got = eng("judge", dur=dur, segs=segs, how=how)["kind"]
        right += got == truth
        rows.append((name, truth, got))
    return right, rows


def resources(eng):
    single_post(eng, [], [])
    ids = [p["id"] for p in POSTS[:1000]]
    eng("page", ids=ids[:12])
    for p in POSTS[1000:1040]:
        eng("feedback", id=p["id"], kind="more", now=NOW)
    ms = sorted(eng("compose", candidates=ids, recent=[], shown=[], now=NOW, pageSize=12, slots=12)["ms"] for _ in range(40))
    return ms[len(ms) // 2], ms[int(len(ms) * 0.95)], eng("roundtrip")["bytes"]


def main():
    global POSTS
    POSTS, _ = dataset.make()
    rows = []
    engines = [("1.0.37", Engine(baseline_dir())), ("1.0.38", Engine())]
    res = {}
    for name, eng in engines:
        r = {}
        r["relevance"] = relevance_rows(eng)
        r["topics20"], r["creator_share"] = variety(eng)
        sh = [shift(eng, s) for s in ev.SEEDS]
        r["shift_b"], r["shift_a_kept"], r["shift_a_late"] = (statistics.mean(x[i] for x in sh) for i in range(3))
        r.update(probes(eng))
        r["traces"], r["trace_rows"] = traces(eng)
        r["p50"], r["p95"], r["bytes"] = resources(eng)
        res[name] = r
        eng.close()
    o, n = res["1.0.37"], res["1.0.38"]
    lines = [
        ("Relevance: liked share in next 10 after 10 feedbacks", "relevance", "{:.2f}"),
        ("Variety: distinct topics per 20 served (warm)", "topics20", "{:.1f}"),
        ("Variety: largest creator share in any 20", "creator_share", "{:.0%}"),
        ("Adaptation: new interest share, 24 slots after switch", "shift_b", "{:.2f}"),
        ("Retention: earlier interest share, 24 slots after switch", "shift_a_kept", "{:.2f}"),
        ("Retention: earlier interest share, last 36 slots", "shift_a_late", "{:.2f}"),
        ("Weak evidence: topic match after one 'watched'", "weak", "{:.2f}"),
        ("Explicit: topic match after one Super Like", "super", "{:.2f}"),
        ("Stacked: 5 actions on one post / one Super Like", "stacked_vs_super", "{:.2f}"),
        ("Unrelated interest kept after 5 actions on another post", "unrelated_kept", "{:.0%}"),
        ("Undo after 10 later signals: residual score (<0 = opposite)", "undo_residual", "{:+.3f}"),
        (f"Viewing traces judged as intended (of {len(TRACES)})", "traces", "{}"),
        ("Compose 1,000 -> 12: p50 ms", "p50", "{:.1f}"),
        ("Compose 1,000 -> 12: p95 ms", "p95", "{:.1f}"),
        ("Stored profile after 40 Super Likes: bytes", "bytes", "{}"),
    ]
    print(f"{'measure':60} {'1.0.37':>9} {'1.0.38':>9}")
    for label, k, f in lines:
        print(f"{label:60} {f.format(o[k]):>9} {f.format(n[k]):>9}")
    print("\nViewing traces (intended | 1.0.37 | 1.0.38):")
    for (name, truth, a), (_, _, b) in zip(o["trace_rows"], n["trace_rows"]):
        print(f"  {name:32} {str(truth):8} {str(a):8} {str(b):8}")
    json.dump({k: {kk: vv for kk, vv in v.items()} for k, v in res.items()}, open(os.path.join(HERE, "compare.json"), "w"), indent=1)


if __name__ == "__main__":
    main()
