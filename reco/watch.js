// Tailored feed: how a clip was watched, from playback samples. Pure.
//
// Counts qualified playback: media time that advanced while the clip was
// visible and playing, the tab was showing and the player had data. Seeks,
// jumps, paused or buffering time and hidden tabs add nothing. Media time is
// what counts, so 2x speed covers the clip in half the wall time; an advance
// faster than the playback rate allows is a jump and is dropped.
//
// Sample (one per tick, ~250 ms):
//   { now (ms), ct (s), dur (s), rate, paused, seeking, ready, hidden, visible }
// judge() turns the finished observation into weak evidence or null (unknown).
const XVSWatch = (() => {
  const OPTS = {
    slack: 0.3, // s of media time allowed beyond rate x wall time (timer jitter)
    maxGap: 1500, // ms between samples; longer gaps (throttled tab) count nothing
    minPlayed: 1, // s of qualified playback before anything is judged
    skipUnder: 2, // s: left after playing less than this = weak "less"
    skipMinDur: 8, // s: only for clips at least this long
    fullShortLen: 20, // s: a full watch of a shorter clip counts less
    minLenFactor: 0.3,
    longClip: 120, // s: from here, watching half the clip counts as watched
    replayMin: 3, // s of qualified playback after a deliberate replay
  };

  function start(id) {
    return { id, q: 0, dur: 0, lastT: null, lastCt: 0, lastOk: false, loops: 0, seeks: 0, replayAt: null };
  }

  function step(s, x, o = OPTS) {
    if (Number.isFinite(x.dur) && x.dur > 0) s.dur = x.dur;
    const rate = Number.isFinite(x.rate) && x.rate > 0 ? x.rate : 0;
    const ok = !!x.visible && !x.hidden && !x.paused && !x.seeking && !!x.ready && rate > 0 && Number.isFinite(x.ct);
    if (x.seeking) s.seeks++;
    if (ok && s.lastOk && s.lastT != null) {
      const wall = (x.now - s.lastT) / 1000;
      const media = x.ct - s.lastCt;
      if (media < 0) s.loops++; // looped or sought back: nothing counted for this step
      else if (wall > 0 && wall * 1000 <= o.maxGap && media <= wall * rate + o.slack) s.q += media;
      else if (wall * 1000 <= o.maxGap) s.seeks++; // a jump forward: dropped
      // else: a long gap (throttled tab): dropped
    }
    s.lastT = x.now;
    s.lastCt = Number.isFinite(x.ct) ? x.ct : s.lastCt;
    s.lastOk = ok;
    return s;
  }

  // A seek made with our own controls (wheel, keys, bar). Back to the start
  // from the second half = a deliberate replay. X's automatic loop is not one.
  function userSeek(s, from, to) {
    if (s.dur > 0 && to < from && from >= s.dur * 0.5 && to <= s.dur * 0.2) s.replayAt = s.q;
    return s;
  }

  // how = 'swipe' (moved to another clip) or 'exit' (left the viewer, page hidden).
  // Returns { kind: 'watched' | 'skip', scale } or null when intent is unknown.
  function judge(s, how = 'swipe', o = OPTS) {
    if (!s || !(s.dur > 0) || s.q < o.minPlayed) return null; // never really played: unknown
    const frac = Math.min(1, s.q / s.dur);
    const lenFactor = Math.max(o.minLenFactor, Math.min(1, s.dur / o.fullShortLen));
    const replayed = s.replayAt != null && s.q - s.replayAt >= Math.min(o.replayMin, s.dur * 0.3);
    if (frac >= 0.9 || (s.dur >= o.longClip && frac >= 0.5) || replayed) return { kind: 'watched', scale: lenFactor };
    if (how === 'swipe' && s.q < o.skipUnder && s.dur >= o.skipMinDur && !s.loops && !s.seeks) return { kind: 'skip', scale: 1 }; // sought around: intent unclear
    return null; // partly watched: neutral
  }

  return { OPTS, start, step, userSeek, judge };
})();
if (typeof module !== 'undefined') module.exports = XVSWatch;
