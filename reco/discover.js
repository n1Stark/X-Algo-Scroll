// Tailored feed: which search to run next, if any. Pure: no network.
//
// A small queue of supported queries (a Super Liked post's topic, a typed
// tag), so the latest search does not decide all further retrieval:
//   - a new query runs at once when the limits allow, else waits its turn;
//   - refills (next pages) go to the query with the fewest pages per unit of
//     support, so earlier supported interests keep getting candidates;
//   - a query whose support is taken back (Super Like undone, tag removed) is
//     dropped; its in-flight request is cancelled and late results discarded.
// Limits: one request at a time; 15 s between searches (3 s when you ask);
// the same words once per 10 min; next pages every 30 s at most, for 30 min after
// the query was added. On HTTP 429: wait for the server's reset time (at
// least 15 min). On other errors: back off 1, 2, 4 ... 30 min. A query is
// retired when X has no next page or two pages in a row bring nothing new.
const XVSDiscover = (() => {
  const OPTS = {
    size: 4, gap: 15e3, userGap: 3e3, sameQuery: 6e5, refillGap: 3e4, window: 18e5,
    backoff: 6e4, backoffMax: 18e5, rateLimit: 9e5, emptyPages: 2,
  };

  function create() {
    return { queue: [], last: -Infinity, busy: null, blockedUntil: 0, errors: 0, done: new Map(), stats: { sent: 0, ok: 0, failed: 0, limited: 0, dropped: 0, stale: 0 } };
  }

  const allowed = (d, now, gap) => !d.busy && now >= d.blockedUntil && now - d.last >= gap;

  function begin(d, entry, now) {
    const job = { query: entry.query, cursor: entry.cursor, owner: entry.owner, entry };
    d.busy = job;
    d.last = now;
    entry.started = true;
    entry.ranAt = now;
    if (!entry.cursor) d.done.set(entry.query, now);
    d.stats.sent++;
    return job;
  }

  // A new supported query. Returns a job to run now, or null.
  function add(d, { query, owner, support = 1, byUser = false }, now, o = OPTS) {
    if (!query) return null;
    let entry = d.queue.find((e) => e.query === query);
    if (entry) {
      entry.support = Math.max(entry.support, support);
      entry.owners.add(owner);
      if (!byUser) return null; // already queued or running
    } else {
      if (!byUser && now - (d.done.get(query) ?? -Infinity) < o.sameQuery) return null;
      entry = { query, owner, owners: new Set([owner]), support, cursor: null, started: false, runs: 0, empty: 0, at: now, ranAt: -Infinity, retired: false };
      d.queue.unshift(entry);
      if (d.queue.length > o.size) {
        // evict the least supported idle query, oldest first
        const idle = d.queue.filter((e) => e !== entry && d.busy?.entry !== e);
        const out = idle.sort((a, b) => a.support - b.support || a.at - b.at)[0];
        if (out) d.queue.splice(d.queue.indexOf(out), 1);
      }
    }
    if (entry.started && !byUser) return null;
    if (byUser) entry.cursor = null; // asked again: from the first page
    return allowed(d, now, byUser ? o.userGap : o.gap) ? begin(d, entry, now) : null;
  }

  // Support taken back. Returns the running job to cancel, if it was this one.
  function remove(d, owner) {
    let cancel = null;
    for (const e of [...d.queue]) {
      e.owners.delete(owner);
      if (e.owners.size) continue;
      d.queue.splice(d.queue.indexOf(e), 1);
      d.stats.dropped++;
      if (d.busy?.entry === e) cancel = d.busy;
    }
    return cancel;
  }

  function removeQuery(d, query) {
    const index = d.queue.findIndex(entry => entry.query === query);
    if (index < 0) return null;
    const [entry] = d.queue.splice(index, 1);
    d.stats.dropped++;
    return d.busy?.entry === entry ? d.busy : null;
  }

  // A feed page arrived: maybe fetch more for one queued query.
  function next(d, now, o = OPTS) {
    if (!allowed(d, now, o.gap)) return null;
    const live = d.queue.filter((e) => !e.retired && now - e.at < o.window);
    const fresh = live.find((e) => !e.started); // waited for its first turn
    if (fresh) return begin(d, fresh, now);
    if (now - d.last <= o.refillGap) return null; // as 1.0.37: more than a minute
    const more = live.filter((e) => e.cursor).sort((a, b) => (a.runs + 1) / a.support - (b.runs + 1) / b.support || a.ranAt - b.ranAt)[0];
    return more ? begin(d, more, now) : null;
  }

  // Is a finished job still wanted? (false: its query was dropped meanwhile)
  const current = (d, job) => d.queue.includes(job.entry);

  // res: { ok, status, retryAfter (ms), cursor, found }
  function done(d, job, res, now, o = OPTS) {
    if (d.busy === job) d.busy = null;
    const e = job.entry;
    if (res.ok) {
      d.errors = 0;
      d.stats.ok++;
      if (!current(d, job)) { d.stats.stale++; return; }
      e.runs++;
      e.cursor = res.cursor || null;
      e.empty = res.found ? 0 : e.empty + 1;
      if (!e.cursor || e.empty >= o.emptyPages) e.retired = true;
      return;
    }
    d.stats.failed++;
    if (res.status === 429) {
      d.stats.limited++;
      d.blockedUntil = now + Math.max(o.rateLimit, Number.isFinite(res.retryAfter) ? res.retryAfter : 0);
      return;
    }
    if (!e.runs) e.started = false; // first page failed: try again after the wait
    if (res.aborted) return;
    d.errors++;
    d.blockedUntil = now + Math.min(o.backoffMax, o.backoff * 2 ** (d.errors - 1));
    if (res.status >= 400 && res.status < 500) e.retired = true; // this query is refused: don't repeat it
  }

  // Auto search tags: the few strongest taste-meter tags that Tailored searches
  // for on its own, refreshed as your taste moves. Pure: no network.
  //   current:    [{ w, weight, since }], the tags searched now
  //   candidates: [[w, weight]], strongest first (topTags: learned weights and
  //               your tag levels; Less of, hidden and muted words already left out)
  // A tag that left the candidates (removed, moved to Less of) goes at once.
  // Otherwise a tag holds its place for a while after it joined: 3 min for a
  // weak tag up to 12 min for the strongest. After that a challenger replaces
  // the weakest one only when it is clearly stronger (x1.25), so close
  // rivals don't swap back and forth.
  const ROTATE = { size: 3, holdMin: 18e4, holdMax: 72e4, margin: 1.25 };
  function rotate(current, candidates, now, o = ROTATE) {
    const weightOf = new Map(candidates.filter(([, v]) => v > 0));
    const top = Math.max(0, ...weightOf.values()) || 1;
    const set = current.filter((t) => weightOf.has(t.w)).map((t) => ({ ...t, weight: weightOf.get(t.w) }));
    const hold = (t) => o.holdMin + (o.holdMax - o.holdMin) * Math.min(1, t.weight / top);
    const rivals = [...weightOf].filter(([w]) => !set.some((t) => t.w === w));
    for (const [w, weight] of rivals) {
      if (set.length < o.size) { set.push({ w, weight, since: now }); continue; }
      const free = set.filter((t) => now - t.since >= hold(t)).sort((a, b) => a.weight - b.weight)[0];
      if (!free || weight <= free.weight * o.margin) break; // rivals only get weaker from here
      set[set.indexOf(free)] = { w, weight, since: now };
    }
    set.sort((a, b) => b.weight - a.weight);
    const key = (s) => s.map((t) => t.w).sort().join('|');
    return { set, changed: key(set) !== key(current) };
  }

  return { OPTS, ROTATE, create, add, remove, removeQuery, next, current, done, rotate };
})();
if (typeof module !== 'undefined') module.exports = XVSDiscover;
