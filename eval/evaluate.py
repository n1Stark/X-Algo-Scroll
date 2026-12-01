"""Offline evaluation of the Tailored feed engine (reco/*.js).

Python drives the real JS engine through eval/bridge.js (Node), so the code
measured here is the code that ships. Run:  python3 eval/evaluate.py
Prints each check against its pass mark and exits 1 if any check fails.
"""
import json
import os
import random
import statistics
import subprocess
import sys

sys.path.insert(0, os.path.dirname(__file__))
import dataset  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
PAGE = 12
PAGES = 15
SIDE = 24  # live sample: ~124 videos on the page vs ~24 in the feed after 20 swipes
SEEDS = [1, 2, 3, 4, 5]
NOW = 1_764_600_000_000


class Engine:
    def __init__(self):
        self.p = subprocess.Popen(["node", os.path.join(HERE, "bridge.js")], stdin=subprocess.PIPE,
                                  stdout=subprocess.PIPE, text=True)

    def __call__(self, op, **kw):
        self.p.stdin.write(json.dumps({"op": op, **kw}) + "\n")
        self.p.stdin.flush()
        out = json.loads(self.p.stdout.readline())
        if not out.pop("ok"):
            raise RuntimeError(out["error"])
        return out

    def close(self):
        self.p.stdin.close()
        self.p.wait()


def engine_posts(posts):
    return [{k: p[k] for k in ("id", "creator", "text", "hashtags", "lang", "createdAt")} for p in posts]


# Scripted tastes. likes/dislikes are topics; hides are creators.
USERS = [
    {"name": "restoration, hides one restorer", "likes": ["moto_restore"], "dislikes": [], "hides": ["moto_restore_0"]},
    {"name": "cooking + football, no gaming", "likes": ["cooking", "football"], "dislikes": ["gaming"], "hides": []},
    {"name": "cats + dogs", "likes": ["cats", "dogs"], "dislikes": [], "hides": []},
    {"name": "racing (not restoration)", "likes": ["moto_racing"], "dislikes": ["moto_restore"], "hides": []},
    {"name": "guitar, no fitness", "likes": ["guitar"], "dislikes": ["fitness"], "hides": []},
    {"name": "tech + travel, hides two", "likes": ["tech", "travel"], "dislikes": [], "hides": ["tech_0", "tech_1"]},
    {"name": "broad (4 topics)", "likes": ["cooking", "travel", "cats", "guitar"], "dislikes": [], "hides": []},
    {"name": "basketball, no football", "likes": ["basketball"], "dislikes": ["football"], "hides": []},
]


def react(user, post, rng):
    """What this taste presses on a post, or None."""
    if post["creator"] in user["hides"]:
        return "less-creator"
    if post["topic"] in user["dislikes"] and rng.random() < 0.6:
        return "less-topic"
    if post["topic"] in user["likes"]:
        r = rng.random()
        if r < 0.5:
            return "more"
        if r < 0.7:
            return "like"
    return None


def simulate(eng, posts, user, seed, tailored=True, weights=None, opts=None):
    """Serve PAGES pages; returns served posts with flags and feedback times."""
    by_id = {p["id"]: p for p in posts}
    rng = random.Random(seed * 1000 + 17)
    eng("reset", weights=weights or {}, opts=opts or {})
    served, explore_flags, hidden_at = [], [], {}
    feedbacks = skipped = 0
    composed = []  # what the engine ordered, including posts later skipped
    shown, cache = set(), []
    # Half the posts reach the video feed; the other half are videos the page
    # loads elsewhere (Home, profiles): SIDE per feed page go to the pool.
    split = random.Random(seed).sample(posts, len(posts))
    feed_posts, side_posts = split[: len(posts) // 2], split[len(posts) // 2:]
    for n, page in enumerate(dataset.x_pages(feed_posts, seed, PAGE)):
        if n == PAGES:
            break
        now = NOW + n * 600_000
        side = side_posts[n * SIDE:(n + 1) * SIDE]
        eng("add", posts=engine_posts(page + side))
        eng("page", ids=[p["id"] for p in page])
        cache += [p["id"] for p in side]
        if tailored:
            cands = [p["id"] for p in page] + [i for i in cache if i not in shown]
            out = eng("compose", candidates=cands, recent=[s["id"] for s in served[-20:]], shown=list(shown),
                      now=now, pageSize=PAGE, slots=PAGE)
            order, flags, cold = out["order"], out["explore"], out["cold"]
        else:
            order, flags, cold = [p["id"] for p in page], [False] * len(page), True
        page_ids = {p["id"] for p in page}
        cache = [i for i in cache + [p["id"] for p in page] if i not in order][-2000:]
        for pid, flag in zip(order, flags):
            post = by_id[pid]
            shown.add(pid)
            if tailored and post["creator"] in hidden_at:
                skipped += 1  # already queued when hidden: the adapter skips it on arrival
                composed.append({**post, "explore": flag, "cold": cold})
                continue
            served.append({**post, "explore": flag, "cold": cold, "fromCache": pid not in page_ids, "feedbacksBefore": feedbacks})
            composed.append(served[-1])
            kind = react(user, post, rng)
            if kind and tailored:
                eng("feedback", id=pid, kind=kind, now=now)
                if kind == "less-creator":
                    hidden_at.setdefault(post["creator"], len(served))
            if kind and kind != "like":
                feedbacks += 1
    return served, hidden_at, skipped, composed


def relevance(user, items):
    return sum(p["topic"] in user["likes"] for p in items) / max(1, len(items))


def p_at_10_after(user, served, k=10):
    """Relevance of the 10 posts served right after the k-th feedback."""
    i = next((j for j, s in enumerate(served) if s["feedbacksBefore"] >= k), None)
    return None if i is None else relevance(user, served[i:i + 10])


def main():
    posts, _ = dataset.make()
    eng = Engine()
    rows, checks = [], []
    min_explore, repeats, hidden_leaks = 99, 0, 0
    lift_all = []
    skips = 0
    share = {"composed": 0, "seen": 0}
    for user in USERS:
        t_p10, x_p10, t_rel, x_rel = [], [], [], []
        for seed in SEEDS:
            t, hidden_at, sk, comp = simulate(eng, posts, user, seed, tailored=True)
            x, _, _, _ = simulate(eng, posts, user, seed, tailored=False)
            skips += sk
            p = p_at_10_after(user, t)
            if p is not None:
                t_p10.append(p)
            x_p10.append(relevance(user, x[60:70]))  # X's order has no feedback moment; same depth window
            t_rel.append(relevance(user, t[60:]))
            x_rel.append(relevance(user, x[60:]))
            ids = [s["id"] for s in t]
            repeats += len(ids) - len(set(ids))
            for creator, at in hidden_at.items():
                hidden_leaks += sum(1 for s in t[at:at + 20] if s["creator"] == creator)
            for seq, key in ((comp, "composed"), (t, "seen")):
                warm = [s for s in seq if not s["cold"]]  # composed with feedback in hand
                for i in range(0, len(warm) - 19):
                    win = [s["creator"] for s in warm[i:i + 20]]
                    share[key] = max(share[key], max(win.count(c) for c in set(win)) / 20)
            warm = [s for s in comp if not s["cold"]]
            for i in range(0, max(0, len(warm) - 19)):
                min_explore = min(min_explore, sum(s["explore"] for s in warm[i:i + 20]))
        tp, xp = statistics.mean(t_p10), statistics.mean(x_p10)
        lift_all.append((tp, xp))
        rows.append((user["name"], tp, xp, statistics.mean(t_rel), statistics.mean(x_rel)))

    # Creator vs topic: hiding one restorer must not lower other restorers' posts.
    eng("reset")
    eng("add", posts=engine_posts(posts))
    restore = [p for p in posts if p["topic"] == "moto_restore" and len(p["text"].split()) >= 3]
    for p in [q for q in restore if q["creator"] != "moto_restore_0"][:5]:
        eng("feedback", id=p["id"], kind="more", now=NOW)
    others = [p["id"] for p in restore if p["creator"] != "moto_restore_0"]
    before = eng("score", ids=others, now=NOW)["scores"]
    target = next(p for p in restore if p["creator"] == "moto_restore_0")
    eng("feedback", id=target["id"], kind="less-creator", now=NOW)
    after = eng("score", ids=others, now=NOW)["scores"]
    drop = max((before[i] - after[i]) / abs(before[i]) for i in others if before[i])
    hidden_score = eng(  # -Infinity arrives as null in JSON
       "score", ids=[target["id"]], now=NOW)["scores"][target["id"]]
    rt = eng("roundtrip")

    # Cold start: no feedback, page 1 equals X's page.
    eng("reset")
    page = next(dataset.x_pages(posts, 99, PAGE))
    eng("add", posts=engine_posts(page))
    eng("page", ids=[p["id"] for p in page])
    cold = eng("compose", candidates=[p["id"] for p in page], recent=[], shown=[], now=NOW, pageSize=PAGE, slots=PAGE)["order"]
    cold_same_set = set(cold) == {p["id"] for p in page}
    cold_moved = sum(a != b["id"] for a, b in zip(cold, page))

    tp = statistics.mean(a for a, _ in lift_all)
    xp = statistics.mean(b for _, b in lift_all)
    checks = [
        ("Relevance: liked share in next 10 after 10 feedbacks", f"{tp:.2f} vs X {xp:.2f} ({tp / xp:.1f}x)", tp >= 2 * xp, ">= 2x X"),
        ("Creator vs topic: max drop for other creators' same-topic posts", f"{drop * 100:.1f}%", drop < 0.05, "< 5%"),
        ("Hidden creator in the next 20 served", f"{hidden_leaks} (queued posts skipped on arrival: {skips})", hidden_leaks == 0 and hidden_score is None, "0"),
        ("Variety: largest creator share in any 20 slots (warm)", f"{share['composed'] * 100:.0f}% as composed, {share['seen'] * 100:.0f}% as seen after skips", share["composed"] <= 0.10, "<= 10%"),
        ("Explore: X's own picks in any 20 slots (warm)", str(min_explore), min_explore >= 3, ">= 3"),
        ("Stability: posts served twice", str(repeats), repeats == 0, "0"),
        ("Cold start: same posts as X's page", f"same set: {cold_same_set}, moved by caps: {cold_moved}", cold_same_set, "same set"),
        ("Profile save/load round trip", f"identical, {rt['bytes']} bytes", rt["same"], "identical"),
    ]
    eng.close()

    print("Per taste (mean of 5 seeds): liked share in next 10 after 10 feedbacks | liked share, posts 61-180")
    print(f"{'taste':36} {'Tailored':>9} {'X':>6} {'Tailored':>9} {'X':>6}")
    for name, a, b, c, d in rows:
        print(f"{name:36} {a:9.2f} {b:6.2f} {c:9.2f} {d:6.2f}")
    print()
    fails = 0
    for name, value, ok, mark in checks:
        fails += not ok
        print(f"{'PASS' if ok else 'FAIL'}  {name}: {value} (pass mark {mark})")
    json.dump({"rows": rows, "checks": [(n, v, bool(o), m) for n, v, o, m in checks]},
              open(os.path.join(HERE, "results.json"), "w"), indent=1, ensure_ascii=False)
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
