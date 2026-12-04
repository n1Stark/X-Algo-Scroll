// ==UserScript==
// @name         X Vibe Scroll (Browser)
// @namespace    https://github.com/n1Stark/x-vibe-scroll
// @version      1.0.127
// @description  Unlocks X's algorithmic video feed on desktop.
// @author       n1Stark (based on x-scroll-mode by maiki74)
// @license      MIT
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAOaUlEQVR42s1ba5Ac1XX+zr3dPdOzr9lZSausQXYZoSgxD5tQSKCSF7A3iuw4LgoUpQpcET9EQEBSAkQSpwoJpSrm4UqqbIJTUuyiiNc/gBT5EXCABKpkIUuUIiGSKJXVAyRLxpJm5727/bwnP7p7dmZ2Vts9u6vybt3StLan+9zvnvOd171A/B8aHh7WAAj8+v6IUEaKPamY9xAAFf0HM8uXXnpJv3DhQmpqaip8RhalUumKzDKbzQII3mWaJg8ODtpbtmxxichvuE2GMnPHAGzatEm++uqrPgBs3rz56ny+PFKdmLjDcZwvKKUGFPtZcKARN3zpS9B1A67rgYgWZeLMDF3X4Lkujh09EkjPUELIohBUMFKp/+nKmO9le5e+/frro+da55AIgOiLmzdvvvrMuV89UamUtziO1+u6Dnzfh1J1hYBixvrh29Hd3QPHthcVACOVwkS1in373oOgaWsUQkBKDbquwzD0cm9f90vXfHbFd0dHR89dDoTZJJUA/JGNGzd++ssLe2oTk1fZlgUAPhGYKHpzMFNmxrr169HV1QPHcRYXAMPAxEQN7/9sX8N7mMO/K2YQAJlKp9Dd3XVuaGj51rfffPPfojnNII1WQHbu3CkA+GvXrf/Lj0+feSM/XrjKtqY8ImIikgBpzBDMEGAmZiYwUwNXXJERvZeZqS4PSCMiSURsW7aXv1S46vSpM2/cuu7LjwPww7nNWOkmtX/xxRfVLWtv+/Z4ofg3tVqNhYgmPru5MBgrVnwOhpGC7/uLpgEAIKWE6zo4e+aTyzEYEUEQQdmWTZ7vb1h57bXuT0Z/vG/Tpk3y+PHj3A4Aefz4cX/dnXfedelCfk+tVvWklCGylyGQUIirP3sFAXAcnDn7CYgoVP7ZgRCCYFmWrxSPXPeF6z/66U/fOB7OmxtNQABQ27dvz41fyP+gVqtBCCFCNUN9oOEzMzi0y8s7mkVhg+D90exnkQ9gsGISQohqtYaL4/kfbN++PRe6R9EIAAHg/Qc+eHxyYnIQYA+ACCYZ/NZf2ngdztzzvUVl/1bddmwbvuc3GOAs8nH0GQJgb3JicnD/gYOPh4JTBAAB8O+7775l5XJpm2VbTCQEK66DihYlqF+rEADXQ61WhZSyyT0u9I9SClJKVKtVeJ4XTF/x7PJFnxWDiIRlW1wuV7fdf//9S0OPQGJ4eFgCwCe/OP8V23GyAWxKTGM5x68KgpOPT5+C53nQNG1RQFBKQdN0+J6Hjz8+BV3XwCq2lACzADM7jpM9cfqTrwLA8PCwFMuWLWMAqJYrG13XZTApbjC1Jvtuc83MEFKiXCrhw6OHYWZMGIYBDm1UKTWvET3HMAyYZhpHjxxGuVSCkHIm/1xG3uAfUo7jcLVS3QAAy5Yt4yiQEb913Y3/WSgUvwiwIiLBnIzZBAk4jo1lg4O47oYvore3D0IQiMS8gx+lFCqVMv7r2Ie4dPECDCMFxSoxdzCzIpDoz2U//N///uh3iEhpAPDYY4+llK8GWCmQIOqE2RUrGIaBSxcvYt9776K7uxvdPT2QUoC5c8LzfR+1WhW1ag2+70E3jI5MLCRDYlZQPvfv2rXLAGBpAGAYhuH7fpZZgVhGN3fwEoJuGHA9F4XiOPL5S/P2kASApICmadAj0+rkqQwQKDQtPwtgGoBA1RQFJqM68utCSkxOTMD3fWSzWRhd3QvmFpkZjuOgVCpBSolMJtOZFlAwNaWUtCyLAEADgGKd0dDR5IkI1UoFN910EzZv3oSbb74ZAwMDEEIsmAfI58dx+PBhvPLKKzhy5Ci6u7uRlKfqAVzD9wINKKKuWowEIFCgVpOTk3jwwQewY8cO9Pb2wrIs+L6/oG5wYGAAN954AzZtugfPP/9d7NmzF6ZpJgOBoqkxisVGAJoQokTMPzExgW996z7s3r0btYkaCoUCpJQLHgd4nofJyUkYhoHdu5/G1NQUXn75n9DV1RXfHNpoeKijxRBJDrWE5xwA4Lou+vv78fDD22DbNjw3CISIaFGGpmlwXRe2bWPbtoeQy+Xgum6dJ+aWmcFQCAKdYnM9ILipEabLD6JA9W+77VYMDQ3BsqxFWfl22aBlWRgaGsKatWswNTUJEhRL5ulQWc0siNRNibkpoZptEBEcx8HKlSuRyZiLmgO0I8VMxsSqlSth2w4IFEvmuvo3mIHWHCok8bDBE4UQiaI9Zl4Q90gkIKRsWeU4EjfPUmsUrDlujuVROsrmohh/Idxk0wrP6QS4ruEza4Jtc/05Bkd8EG/lowAmnU4jk8nA9/3kvhxN5djmHHguDoicYFsOwMxcem57ipczBDabwVtvvYWvf20jHti6FSdOnEAul4OmafDD3L6T8DaSIa7MrXmOAIBiscENAvHR5HicESU1L3zvezh65Ahee/UVfPXOO7Br506UK2X053IAkDh44rrmxpUZM1iwxQ0ywCqeT+VGSqU5AXBdF4oVhBDQdR2VSgXPPfsMNoyM4Ec//EcIIdDb21vnh3hpUkRa8WXmllBYtEU1LvoJ84XIHKLKsZQSp0+dwqOPPIJv/sE38M47b6Onpwe6rifgBkaiO8O1KxaLM0kw8UDCokSDpjBzHQghBA7+/Oe4+667cP+WP0Y+n08AQjKZA7hUezfIQYSTSAOSkHi7tYreK4SAEAL//NprMHQD/7B375xtNuZZQ/w5XedMAJqCAE5gA4vQFCAkM8QEQUmrVmlNcQAzQFGs2zK3lutOqjLUZmZRohMVQe++5x48tXNXoj4DN9j3bPJGqTuYm+qJWrtcoO3C8mX0rwMTiGw/CobW3nordjz5JEZGRmDbDlzXnRsAnj3NbXfd7rYmE+B2Kz9v7m1WvaCPL+G6Lnzfx+evuQbbt2/HH27+I5imiWq1WteKBEF2LMIkChdOtTWBzvxgHCCiur4Usq7qvb29ePChbdj6Jw9g6DeGUKlUUKlUEqXUSYm4sSYwAwAVcgBR3AdyotWXUuLhRx/BlDWF1atX49E//TNcf/31qNVqKBYKkJrWQT1hetXiagAzoFq9QLFYrPf5YitAAo0RQmBychIbNvwehodvrydFhUIhMAlNm0cukEQDwi8pDutBIQD96K+jSEwJM7R490YVJCEEarVavbozz2R4Vvc2e3co/FZjUbSIYpgiclOquJAkGGnCQtUB2tl2XA1g+HUEtNaIMjYHhDjZtp0oi1uYahAFVeKpqZZ65lzf4xkRfEskyLHtyedg0idOnoRlWQu+qnMBYFkWTp48GdR5WCXUgHbZIE/bUay8wlfQjRQ+OHgI58+fRyqVWvBmSFvgfR+pVAq/OHcOhw4ehB7uS4qVu0VzawVA0zRmjvbaxSsuqNC3X7jwKZ599llkMhlomgbP82Ll5p2MaANGJpPBc888g/ylizAMvYED5iqL84wqlgYAhXosHeQC9YiwkWhnXDN8n5E2M/jxyy+jr68PTz31FHK5HCzLSlDYiKfyQgik02nUajXseOIJ/GR0FGkzA8/3mmsys8qLsHzOYGauaBpPc0Ch0KD+cXOBADQCkDZN/P33g3LX1ge2YtWq38SSJUsWuDmax9jY/2Hvnr048P5+mGamOXGNIy81eI1CoU02WC8dJ6/LmWYXDry/Hwfe34+enl4YhrHg7fFqtQIAMDNdUJ3yTbt0WNM0ZrAfgNCZ0L7ykTYzICJMWRaqtVpTC2p+NhBskDAzXfVKUqeTDxZM+dryBhPQdd0VJAoMZClRf7zl+YrhuDY0TcOSJQPo6e2DFPOL9nzlo1ouo1KpwLYs6LoOzJNbmERBL1/rAgcQbZKi3mz/QWtq6hYKcgXRCVE5to2hz3wGa25bj/7cAEiIpi3tndo/s0KhMI5DB36GT8+fg5FKd0SwwdxYZEzzg1KptJaIWAMgicjP5XIf2YRbWLECSCTRAhICjm3j8ytX4iu/+zU4jgfLshtItVMumO4j9vX14/e/eTf+4603cfrUSRipFDhRQ5bAwQ44IimPEREDkNFOUei6/o4gAWYWQIINiAA8z0Vffxbr1t8Oy3LgOHa9qBEUO6nDIerPcRwHluVg3ZdvR182C89zwx0fceVkMFgIKUgT+r9Ps0t4iKCvr+9dIUSJmYOIOWbLjYigfB+rVq1G2uyC6zqLEhYLIeC6DtJmF65dtRrK98MaXzw5OThOQYKomMv1vRtRjAhvkWNjY/lUynhRSEGsgkA/FqqsQETo6+9f9K3yUYutP5cLU1sFxNRSVsoXUpCeSr0wNjaWR7hlXjT2t5YuXfp3mtQuAqwxWMVpDquw32+aXZiPtSeJO8zQ3SrmeM3hwB9rmpS/+tyKFX/bWDMWDcktjY2N5Q0j/aDUNGalGE1N8/YaMJ1EXblDA9PnFBhzaWqw+IqlprFhGA8dO3ashIZjgKIlw5flcuF1Q0/9lZRSKqWCCuJsbSZGx7tKFwKGJiDap39KKcVSSmno+l+Uy+V/wfR5QrQCgJAQRa1W+U46nX5S0zTBrAQAr91WhOmGyrxjk84iWm6sZLRwHuCxUkLTNJFKpf68Vqs9F863KYwUs9R6ZLVafT7dlfmGYRhjALTwhJYPZg/MQXTSdE4FV25wy3sjeZg9VuyHp9g0wzBOdHd3fT2cvESbbu5s/soHIKql0r8ODg6uNU3zO5qml7SgiqkBEMwslGJSSlFA0EQkBIUfFmlMvwMARe8PYhcIItKkFFLT9YJpmn+9fPnyW4rF4pvtVn5mY2QWTTh79mwRwLcHBgZecBxnxHGcOwD8tlJqCRHlmLl+tkCpcM/PIm2Zi84OUJDARUGSYuaCECIP4Lgh5XuGab4zPj7+y4mJCWCWA5NJ+rDUiuDOnTvF6OioLqU0fN8nAFizZg1yuRwKi2z7OQCFQgGHDh2KSuvs+75z7733uk8//XQj8rEOTyfMJfBrf3w+lDF2OPL/wwEk3vHZNgcAAAAASUVORK5CYII=
// @homepageURL  https://github.com/n1Stark/x-vibe-scroll
// @updateURL    https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/x-vibe-scroll.user.js
// @downloadURL  https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/x-vibe-scroll.user.js
// @match        https://x.com/*
// @grant        none
// @run-at       document-start
// @sandbox      raw
// @inject-into  page
// ==/UserScript==

// X Vibe Scroll. Runs in the page world at document start: reads X's state
// and sets its feature switches before X boots.
(function xvs(managedDownload) {
  'use strict';

  managedDownload = managedDownload === true;

  // The manager clears script-owned storage on uninstall; X retains site storage.
  if (typeof GM_getValue === 'function' && typeof GM_setValue === 'function') {
    try {
      if (!GM_getValue('onboardingInitialized', false)) {
        localStorage.removeItem('x-vibe-scroll:onboarding');
        GM_setValue('onboardingInitialized', true);
      }
    } catch { /* site storage or manager storage unavailable */ }
  }

  // In a script-manager sandbox (Firefox), re-run this function in the page.
  // x.com's CSP runs inline scripts only with its nonce. On a hard refresh the
  // script manager can rewrite that header; on a normal reload X's service
  // worker serves the page, the header stays, and a script without the nonce
  // is blocked. So the element carries the nonce of X's own scripts: wait for
  // the first one (the parser runs observers before it runs that script).
  const pageWindow = window.wrappedJSObject ?? (typeof unsafeWindow !== 'undefined' ? unsafeWindow : window);
  if (pageWindow !== window) {
    let mo;
    let done = false;
    const run = () => {
      if (done) return;
      done = true;
      mo?.disconnect();
      const s = document.createElement('script');
      s.nonce = document.querySelector('script[nonce]')?.nonce ?? '';
      s.textContent = `(${xvs})(${managedDownload});`;
      (document.head || document.documentElement || document).appendChild(s);
      s.remove();
      if (!pageWindow.__xvsRan && typeof GM_addElement === 'function') {
        try { GM_addElement('script', { textContent: s.textContent })?.remove(); } catch { /* continue with the injection diagnostic */ }
      }
      if (!pageWindow.__xvsRan) console.warn('[X Scroll Mode] Page injection did not initialize.');
    };
    if (document.querySelector('script[nonce]') || (document.documentElement && typeof GM_addElement === 'function')) run();
    else {
      mo = new MutationObserver(() => {
        if (document.querySelector('script[nonce]') || (document.documentElement && typeof GM_addElement === 'function')) run();
      });
      mo.observe(document, { childList: true, subtree: true });
      document.addEventListener('DOMContentLoaded', run, { once: true });
    }
    return;
  }
  if (window.__xvsRan) return;
  window.__xvsRan = true;
  const nativeDownloads = window.__xvsNativeDownloads === true;
  if (nativeDownloads) delete window.__xvsNativeDownloads;
  // Diagnostics: states and counts only. The last 400 lines live in this tab's
  // memory (never stored, never sent) for Help → Debug, which shows them and
  // copies or saves them only when you ask. Names, text, links and ids are
  // scrubbed on the way in. localStorage['x-vibe-scroll:debug'] = '1' also
  // prints them to the console.
  const debugOn = (() => { try { return localStorage.getItem('x-vibe-scroll:debug') === '1'; } catch { return false; } })();
  const DEBUG_MAX = 400;
  const debugLines = [];
  const debugT0 = Date.now();
  // <debug-scrub>
  function debugScrub(v) {
    let s;
    if (v instanceof Error) s = `${v.name}: ${v.message}${v.stack ? ` @ ${String(v.stack).split('\n').filter((l) => /\d+:\d+/.test(l)).slice(0, 3).map((l) => l.trim()).join(' < ')}` : ''}`;
    else if (typeof v === 'string') s = v;
    else { try { s = JSON.stringify(v); } catch { s = String(v); } }
    return String(s ?? '')
      .replace(/\b[a-z][\w+.-]*:\/\/[^\s)'"<>]*/gi, (u) => (u.match(/:\d+:\d+$/) ? `<file>${u.match(/:\d+:\d+$/)[0]}` : '<url>')) // a stack keeps its line numbers
      .replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, '<email>')
      .replace(/@\w{1,15}/g, '@<user>')
      .replace(/#[^\s#]+/gu, '#<tag>')
      .replace(/\/\w{1,15}\/status\//g, '/<user>/status/')
      .replace(/\d{5,}/g, '<id>')
      .slice(0, 300);
  }
  // </debug-scrub>
  const debugLog = (...a) => {
    const d = new Date();
    const clock = `${[d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, '0')).join(':')}.${Math.floor(d.getMilliseconds() / 100)}`;
    debugLines.push(`${clock} ${((d - debugT0) / 1000).toFixed(1).padStart(7)}s ${a.map(debugScrub).join(' ')}`);
    if (debugLines.length > DEBUG_MAX) debugLines.splice(0, debugLines.length - DEBUG_MAX);
    if (debugOn) console.info('[X Scroll Mode]', ...a);
  };
  debugLog('started', { late: Object.hasOwn(window, '__INITIAL_STATE__'), sw: !!navigator.serviceWorker?.controller, page: document.readyState });

  // Names taken from X's code. Check here first when X changes.
  const X = {
    // enables the vertical video viewer on desktop
    flag: 'explore_relaunch_enable_immersive_web',
    // enables the creator feed (?mode=profile)
    profileFlag: 'immersive_viewer_enable_profile_viewer',
    // inline players on the timeline and post pages
    player: 'article [data-testid="videoPlayer"], article video',
    playerBox: 'article [data-testid="videoPlayer"]',
    // the vertical feed, per viewer layout X serves. classic: the original client;
    // rebuilt: X's rebuilt web client (2026-12), no test id, so its snap scroller.
    // A new layout gets an entry here and a fixture in eval/viewer.test.js.
    feeds: {
      classic: '[data-testid="vss-scroll-view"]',
      rebuilt: '[data-immersive-viewer] .snap-y.overflow-y-auto',
    },
    // cached feed lists for a post in state.urt (related, creator)
    timelineKeys: (id) => [`immersiveMedia-${id}`, `immersiveProfile-${id}`],
    // media id in a playlist URL
    mediaIdInUrl: /\/(?:ext_tw_video|amplify_video|tweet_video)\/(\d+)\//,
    // a post's media in X's state (several shapes)
    mediaOf: (t) => t?.extended_entities?.media ?? t?.legacy?.extended_entities?.media ?? t?.entities?.media ?? [],
    // like / bookmark buttons; the test id flips when active
    like: '[data-testid="like"], [data-testid="unlike"]',
    liked: 'unlike',
    bookmark: '[data-testid="bookmark"], [data-testid="removeBookmark"]',
    bookmarked: 'removeBookmark',
    // repost opens a menu: Repost / Undo repost (we never pick Quote)
    repost: '[data-testid="retweet"], [data-testid="unretweet"]',
    reposted: 'unretweet',
    repostConfirm: '[data-testid="retweetConfirm"], [data-testid="unretweetConfirm"]',
    // the viewer's desktop comments drawer (built in, never turned on by X)
    drawer: '[data-testid="immersive-viewer-desktop-conversation-drawer"]',
    phoneWidth: 400,
    // React fiber key prefix on DOM nodes
    fiberKey: '__reactFiber$',
  };
  X.feed = Object.values(X.feeds).join(', ');
  // layouts that only partly work, and what to tell the user once
  const PARTIAL_LAYOUTS = { rebuilt: 'X’s new viewer: like, bookmark and repost may not work yet' };

  const VERSION = '1.0.127'; // keep in step with @version
  const TAG = '[X Scroll Mode]';
  const statusPath = /^\/(\w+)\/status\/(\d+)(?:\/|$)/;
  const viewerPath = /^\/\w+\/status\/\d+\/mediaViewer\/?$/i;
  const inViewer = () => viewerPath.test(location.pathname);
  const params = () => new URLSearchParams(location.search);
  const currentTweetId = () => params().get('currentTweet');
  const urlMode = () => (params().get('mode') === 'profile' ? 'creator' : 'related');
  const warn = (...args) => { debugLog('warn', ...args); console.warn(TAG, ...args); };
  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const fiberOf = (node) => {
    const key = Object.keys(node ?? {}).find((k) => k.startsWith(X.fiberKey));
    return key ? node[key] : null;
  };

  // Set while switching feeds, which passes through the post page briefly.
  let hopUntil = 0;
  const hopping = () => Date.now() < hopUntil;

  // Settings, stored in x.com localStorage.
  const SETTINGS_KEY = 'x-scroll-mode:settings';
  const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
  const LOOKS = [['glass', 'Glass', 'See-through panels'], ['minimal', 'Minimal', 'No panels, white on video']];
  const TEXT_SCALES = [0.6, 0.75, 0.85, 1, 1.15, 1.3];
  const HELP_SCALE = 0.6; // Help's own scale, relative to the controls
  const SIZE_BASE = 1.78; // 100% = the 1.0.9 build at 178% (1.0.13's 155% + 15%)
  const TEXT_BASE = 1.35; // text grows less than the controls, so menus and help stay compact
  const FEEDS = ['related', 'creator', 'tailored'];
  const settings = { quality: 'best', resolutionNotice: true, xOverlay: false, speed: 1, volume: 0.2, feed: 'related', skipRepeats: true, seekbar: true, collapsed: false, tucked: false, pos: null, capOn: true, capPinned: false, capBright: true, capSpot: null, capW: null, capH: null, off: false, theme: 'dark', size: 1, tips: true, look: 'glass', guide: true, suggest: true, learnReplies: false, tastePalette: 'ghost', shortcuts: true, glassOpacity: 40, download: false, seekStep: 5, seekV: 2, loop: false, autoAdvance: true, startOnVideos: true };
  const SEEK_STEPS = [2, 5, 15, 60, 600]; // seek step: wheel on the time and progress bar, the ⟲ / ⟳ buttons; the step button or a click on the rail time cycles it
  const stepLabel = (s) => (s >= 60 ? `${s / 60} min` : `${s} s`);
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
    if (Number.isFinite(saved.glassOpacity)) settings.glassOpacity = Math.min(100, Math.max(25, Math.round(saved.glassOpacity)));
    if (typeof saved.tastePalette === 'string') settings.tastePalette = saved.tastePalette;
    if (saved.quality === 'auto' || saved.quality === 'best' || /^\d{3,4}$/.test(saved.quality)) settings.quality = saved.quality;
    if (SPEEDS.includes(saved.speed)) settings.speed = saved.speed;
    if (typeof saved.volume === 'number' && saved.volume >= 0 && saved.volume <= 1) settings.volume = saved.volume;
    if (FEEDS.includes(saved.feed)) settings.feed = saved.feed;
    // 1.0.120: the step became the ⟲ / ⟳ buttons' step too (5 s); a never-changed 2 s moves to 5 s once
    if (SEEK_STEPS.includes(saved.seekStep) && !(saved.seekV !== 2 && saved.seekStep === 2)) settings.seekStep = saved.seekStep;
    for (const k of ['resolutionNotice', 'xOverlay', 'skipRepeats', 'seekbar', 'collapsed', 'tucked', 'capOn', 'capPinned', 'capBright', 'off', 'tips', 'guide', 'suggest', 'learnReplies', 'shortcuts', 'download', 'loop', 'autoAdvance', 'startOnVideos']) if (typeof saved[k] === 'boolean') settings[k] = saved[k];
    if (settings.loop) settings.autoAdvance = false; // one end action at a time
    else settings.autoAdvance = true; // Stop at end is gone: neither on means Auto-scroll
    const p = saved.pos;
    if (p && ['left', 'right'].includes(p.h) && Number.isFinite(p.x) && Number.isFinite(p.y)) {
      settings.pos = { h: p.h, x: clamp(p.x, 0, 1), y: clamp(p.y, 0, 1) };
    }
    if (saved.theme === 'light' || saved.theme === 'dark') settings.theme = saved.theme;
    if (LOOKS.some(([k]) => k === saved.look)) settings.look = saved.look;
    if (typeof saved.size === 'number') settings.size = TEXT_SCALES.find((v) => v >= saved.size) ?? 1.3; // the old textScale is dropped: its 100% was smaller
    const cp = saved.capSpot;
    if (cp && Number.isFinite(cp.x) && Number.isFinite(cp.y)) settings.capSpot = { x: clamp(cp.x, 0, 1), y: clamp(cp.y, 0, 1) };
    if (Number.isFinite(saved.capW) && saved.capW >= 180) settings.capW = saved.capW;
    if (Number.isFinite(saved.capH) && saved.capH >= 40) settings.capH = saved.capH;
  } catch { /* storage unavailable */ }
  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch { /* storage unavailable */ }
  }

  // Power off (Shift+X or the power button under the hide button) keeps the
  // feed but hands it back to X: our controls, caption and progress bar go,
  // and so does everything we change about scrolling, keys and playback.
  const live = () => inViewer() && !settings.off;
  // The feed on screen: Tailored is X's Algorithmic feed re-ordered by us.
  const feedNow = () => (inViewer() ? (urlMode() === 'creator' ? 'creator' : settings.feed === 'tailored' ? 'tailored' : 'related') : settings.feed);
  // Where C and the end of a creator feed go back to.
  let mainFeed = settings.feed === 'tailored' ? 'tailored' : 'related';
  // While the onboarding chooser or tour is open it owns every input: registered
  // first, so nothing behind it (X, the rail, swipes, shortcuts) sees an event.
  for (const type of ['keydown', 'keyup', 'keypress', 'wheel', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'dblclick', 'auxclick', 'contextmenu', 'touchstart', 'touchmove', 'focusin']) {
    addEventListener(type, (e) => onboardView.guard(e), { capture: true, passive: false });
  }
  addEventListener('play', (e) => onboardView.holdPlay(e), true); // media events don't bubble: capture
  // The download link box goes away on a click or tap outside it, a wheel swipe or any key
  // (Escape, next clip). Registered first, so no other handler can swallow the event.
  for (const type of ['pointerdown', 'wheel', 'keydown']) addEventListener(type, (e) => ui.dismissHandoff?.(e), { capture: true, passive: true });
  addEventListener('keydown', (e) => {
    if (!settings.shortcuts || ui.editingTaste() || e.isComposing || e.code !== 'KeyX' || !e.shiftKey || e.ctrlKey || e.metaKey || e.altKey || e.repeat || !inViewer()) return;
    const t = e.composedPath?.()[0] ?? e.target;
    if (t instanceof Element && t.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"], [role="textbox"]')) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    setPower(settings.off);
  }, true);

  // The viewer redirects to the post on wide screens, so report a phone-sized
  // screen.width while it is open.
  const width = {
    original: null,
    on() {
      if (this.original) return;
      const desc = Object.getOwnPropertyDescriptor(Screen.prototype, 'width');
      if (!desc?.get || !desc.configurable) throw new Error('screen.width cannot be patched in this browser');
      const real = desc.get;
      // keeps the native getter name "get width"
      const { get } = Object.getOwnPropertyDescriptor(
        { get width() { return inViewer() || hopping() ? X.phoneWidth : real.call(this); } }, 'width');
      Object.defineProperty(Screen.prototype, 'width', { ...desc, get });
      this.original = desc;
    },
    off() {
      if (!this.original) return;
      Object.defineProperty(Screen.prototype, 'width', this.original);
      this.original = null;
    },
  };

  // React Native Web's Dimensions caches screen.width and re-reads it only on
  // a resize event from visualViewport (or window when that is missing).
  function refreshDimensions() {
    const target = window.visualViewport ?? window;
    target.dispatchEvent(new Event('resize'));
    if (target !== window) dispatchEvent(new Event('resize'));
  }


  // Feature switches live in featureSwitch.defaultConfig and .user.config.
  // Original entries are saved so they can be restored on exit.
  const flags = {
    saved: new Map(), // "table|name" -> { had, entry }
    tables: (fs) => ({ defaultConfig: fs?.defaultConfig, user: fs?.user?.config }),
    on(fs, names) {
      const tables = flags.tables(fs);
      if (!tables.defaultConfig || !tables.user) throw new Error('featureSwitch tables not found in X state');
      for (const name of names) {
        for (const [tn, t] of Object.entries(tables)) {
          const key = `${tn}|${name}`;
          if (!flags.saved.has(key)) flags.saved.set(key, { had: Object.hasOwn(t, name), entry: t[name] });
          if (t[name]?.value !== true) t[name] = { ...t[name], value: true };
        }
      }
    },
    restore(fs) {
      const tables = flags.tables(fs);
      for (const [key, s] of flags.saved) {
        const [tn, name] = key.split('|');
        const t = tables[tn];
        if (!t) continue;
        if (s.had) t[name] = s.entry;
        else delete t[name];
      }
      flags.saved.clear();
    },
  };
  // The creator feed needs a second switch.
  const flagsFor = (mode) => (mode === 'creator' ? [X.flag, X.profileFlag] : [X.flag]);

  // X's Redux store, found from the React root.
  let store = null;
  function findStore() {
    if (typeof store?.getState === 'function') return store;
    const root = document.getElementById('react-root');
    const stack = [];
    const seen = new Set();
    for (const node of [root, document.getElementById('root'), document.body, document.documentElement]) {
      for (const key of Object.keys(node ?? {})) {
        if (key.startsWith('__reactContainer') || key === '_reactRootContainer') stack.push(node[key]);
      }
    }
    for (let fiber = fiberOf(videoOnScreen()) ?? fiberOf(feedEl()); fiber && !seen.has(fiber); fiber = fiber.return) {
      seen.add(fiber);
      stack.push(fiber);
    }
    seen.clear();
    for (let n = 0; stack.length && n < 24000; n++) {
      const f = stack.pop();
      if (!f || seen.has(f)) continue;
      seen.add(f);
      const props = f.memoizedProps;
      for (const candidate of [props?.store, props?.value?.store, props?.value]) {
        if (typeof candidate?.getState !== 'function') continue;
        try { if (candidate.getState()?.featureSwitch) return (store = candidate); } catch { /* store not initialized */ }
      }
      stack.push(f._internalRoot?.current, f.current, f.stateNode?.current, f.sibling, f.child);
    }
    return null;
  }
  const getState = () => {
    try { return findStore()?.getState() ?? null; } catch { return null; }
  };

  // true once the feed has been opened in this tab
  let active = false;
  // Set when this script started after X (a script manager can inject late,
  // e.g. Firefox on a normal reload, when X comes from its service-worker
  // cache): the feed address to reopen once X's store is up.
  let lateFeed = null;

  // Reload inside the feed: intercept window.__INITIAL_STATE__ and set the
  // switches before X reads it.
  if (inViewer()) {
    try {
      width.on();
      active = true;
      if (Object.hasOwn(window, '__INITIAL_STATE__')) {
        warn('Loaded after X started; reopening the feed.');
        lateFeed = location.href;
      } else {
        let value;
        Object.defineProperty(window, '__INITIAL_STATE__', {
          configurable: true,
          enumerable: true,
          get: () => value,
          set(next) {
            try { flags.on(next?.featureSwitch, flagsFor(urlMode())); } catch (e) { warn('Could not switch the feed on at load:', e.message); }
            value = next;
            // restore a plain data property
            Object.defineProperty(window, '__INITIAL_STATE__', { value: next, writable: true, configurable: true, enumerable: true });
          },
        });
      }
    } catch (e) {
      warn('Could not prepare the feed for this reload:', e.message);
    }
  } else if (Object.hasOwn(window, '__INITIAL_STATE__')) {
    // Started late, and X may already have sent a reload in the feed to the
    // post: the page's own load address still says where it was.
    try {
      const nav = new URL(performance.getEntriesByType('navigation')[0]?.name ?? '');
      if (nav.origin === location.origin && viewerPath.test(nav.pathname) && location.pathname === nav.pathname.replace(/\/mediaViewer\/?$/i, '')) {
        warn('Loaded after X started; reopening the feed.');
        lateFeed = nav.href;
      }
    } catch { /* no load address */ }
  }

  // Video quality, fallback path: hls.js loads master playlists (.m3u8) over
  // XHR. Inside the feed, record each video's qualities and strip all but the
  // chosen variant. Auto leaves the playlist unchanged.
  function parseVariants(text) {
    const lines = text.split(/\r?\n/);
    const variants = [];
    for (let i = 0; i < lines.length; i++) {
      if (!lines[i].startsWith('#EXT-X-STREAM-INF')) continue;
      let uri = i + 1;
      while (uri < lines.length && (!lines[uri].trim() || lines[uri].startsWith('#'))) uri++;
      const res = /RESOLUTION=(\d+)x(\d+)/.exec(lines[i]);
      variants.push({
        tag: i,
        uri,
        height: res ? Math.min(+res[1], +res[2]) : 0, // short side: 720x1280 is 720p
        bandwidth: +(/BANDWIDTH=(\d+)/.exec(lines[i])?.[1] ?? 0),
      });
    }
    variants.sort((a, b) => (b.height - a.height) || (b.bandwidth - a.bandwidth));
    return { lines, variants };
  }
  // The chosen height, or the closest lower one.
  function choose(variants, quality) {
    const cap = quality === 'best' ? Infinity : Number(quality);
    return variants.find((v) => v.height <= cap) ?? variants[variants.length - 1];
  }
  function pickVariant(text, quality) {
    if (quality === 'auto' || !text.includes('#EXT-X-STREAM-INF')) return text;
    const { lines, variants } = parseVariants(text);
    if (variants.length < 2) return text;
    const keep = choose(variants, quality);
    const drop = new Set(variants.filter((v) => v !== keep).flatMap((v) => [v.tag, v.uri]));
    return lines.filter((_, i) => !drop.has(i)).join('\n');
  }

  // Known qualities by media id, oldest first (capped at 200).
  const qualitiesByMedia = new Map();
  function rememberQualities(url, text) {
    if (!text.includes('#EXT-X-STREAM-INF')) return;
    const heights = [...new Set(parseVariants(text).variants.map((v) => v.height).filter(Boolean))];
    if (!heights.length) return;
    const id = X.mediaIdInUrl.exec(url)?.[1] ?? url;
    qualitiesByMedia.delete(id);
    qualitiesByMedia.set(id, heights);
    if (qualitiesByMedia.size > 200) qualitiesByMedia.delete(qualitiesByMedia.keys().next().value);
    ui.syncQuality();
  }

  // Qualities of the current video, best first: from its playlist, else from
  // the mp4 variants in X's state.
  function currentQualities() {
    const tweet = getState()?.entities?.tweets?.entities?.[currentTweetId()];
    for (const m of X.mediaOf(tweet)) {
      const known = qualitiesByMedia.get(m?.id_str ?? String(m?.id ?? ''));
      if (known) return known;
    }
    for (const m of X.mediaOf(tweet)) {
      const heights = (m?.video_info?.variants ?? [])
        .map((v) => /\/(\d+)x(\d+)\//.exec(v?.url ?? ''))
        .filter(Boolean)
        .map((r) => Math.min(+r[1], +r[2]));
      if (heights.length) return [...new Set(heights)].sort((a, b) => b - a);
    }
    return null;
  }

  // <reco> generated by tools/build.js from reco/*.js: edit those files, then run it
  // Tailored feed: post -> feature record. Pure: no X, no DOM, no network.
  //
  // Input post (built by the X adapter):
  //   { id, creator, text, hashtags: [], lang, createdAt (ms), xRank,
  //     bio (creator's profile text, optional), mentions: [] (optional),
  //     form: { dur (ms), w, h } (optional, the video's length and size),
  //     follows (you follow the creator), community (id of the X Community it
  //     was posted in), likes / reposts / replies / views (counts, optional),
  //     visual: [[word, confidence 0..1]] (optional, suggested tags from the
  //     video's own picture; the extension's prototype, never your Taste tags),
  //     reply: your own reply's text (optional), comments: [text] (optional,
  //     other people's replies already loaded on the page) }
  // Output record:
  //   { id, creator, community, lang, createdAt, xRank, quality, buzz, follows, dur,
  //     slots: Int32Array, tf: Float32Array,      every term (what the clip says, bio, form)
  //     cslots: Int32Array, ctf: Float32Array,   what the clip itself says (reco/infer.js)
  //     said }                                   false: nothing written (no words, hashtags, mentions)
  // Social context (follows, community) is not a term: it is scored on its own
  // (rank.js, infer.js), so it is never counted twice.
  // Terms are hashed into DIM slots (feature hashing), so any language works
  // with no dictionary. Weights become TF-IDF at scoring time (see vector()).
  const XVSFeatures = (() => {
    const DIM = 4096; // power of two
    const HASHTAG_WEIGHT = 2;
    const BIO_WEIGHT = 0.25;
    const BIO_WEIGHT_NO_CAPTION = 0.6;
    const FORM_WEIGHT = 0.3;
    const VISUAL_WEIGHT = 0.5; // a suggested tag is weaker than a written word
    // Comments as topic clues (Learn from comments). Your own reply's words are
    // about the clip: REPLY_WEIGHT each. Other people's comments are noisy: only
    // for a clip whose caption says little (< 3 words), only words two or more
    // comments share, the top COMMENT_TOP, at most COMMENT_WEIGHT each.
    const REPLY_WEIGHT = 0.6;
    const COMMENT_WEIGHT = 0.3;
    const COMMENT_TOP = 6;
    // Quality from the video's short side: sd < 720 <= hd < 1080 <= fhd.
    const quality = (f) => { const s = Math.min(f.w, f.h); return s >= 1080 ? 'fhd' : s >= 720 ? 'hd' : 'sd'; };
    const QUALITY_SCORE = { fhd: 1, hd: 0.7, sd: 0.2 };
    const STOP = new Set(('the and for you are with this that from have was were will just what when your they them their then than there here into over about out not but all can get got our its has had how who why too very more most some any one two new now via amp lol omg '
      + 'los las del por con para una que como pero mas este esta esto').split(' '));
    const SHORT_OK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Thai}]/u;
    const segmenter = typeof Intl?.Segmenter === 'function' ? new Intl.Segmenter(undefined, { granularity: 'word' }) : null;

    // FNV-1a, 32 bit.
    function hash(s) {
      let h = 0x811c9dc5;
      for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 0x01000193);
      }
      return h >>> 0;
    }
    const slotOf = (term) => hash(term) & (DIM - 1);

    function words(text) {
      const clean = String(text || '').normalize('NFKC').toLowerCase()
        .replace(/https?:\/\/\S+/g, ' ')
        .replace(/[@#][\p{L}\p{N}_]+/gu, ' ');
      const raw = segmenter
        ? Array.from(segmenter.segment(clean)).filter((s) => s.isWordLike).map((s) => s.segment)
        : clean.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
      const out = [];
      for (let w of raw) {
        if (/^\p{N}+$/u.test(w) || STOP.has(w)) { out.push(null); continue; }
        if (w.length < (SHORT_OK.test(w) ? 2 : 3)) { out.push(null); continue; }
        if (w.length > 4 && w.endsWith('s') && !w.endsWith('ss')) w = w.slice(0, -1); // plural
        out.push(w);
      }
      return out; // null marks a break, so pairs never span a dropped word
    }

    // What the clip itself says, with counts: words, adjacent word pairs,
    // hashtags, @mentions, suggested visual tags.
    function content(post) {
      const tf = new Map();
      const add = (t, n = 1) => tf.set(t, (tf.get(t) || 0) + n);
      const ws = words(post.text);
      for (let i = 0; i < ws.length; i++) {
        if (!ws[i]) continue;
        add(ws[i]);
        if (ws[i + 1]) add(`${ws[i]} ${ws[i + 1]}`);
      }
      const tags = new Set((post.hashtags || []).map((h) => String(h).toLowerCase()));
      for (const m of String(post.text || '').matchAll(/#([\p{L}\p{N}_]+)/gu)) tags.add(m[1].toLowerCase());
      for (const t of tags) add(`#${t}`, HASHTAG_WEIGHT);
      // @accounts named in the post: often the topic (a team, a show, a brand)
      for (const m of new Set((post.mentions || []).map((h) => String(h).toLowerCase()))) add(`@${m}`);
      for (const [w, conf] of post.visual || []) {
        const v = words(w).filter(Boolean)[0];
        if (v && conf > 0) add(v, VISUAL_WEIGHT * Math.min(1, conf));
      }
      return tf;
    }

    // Every term: the clip's content, the creator's bio, the video's form.
    function terms(post) {
      const tf = content(post);
      const add = (t, n = 1) => tf.set(t, (tf.get(t) || 0) + n);
      const ws = words(post.text);
      // The creator's bio says what they usually post: light, single words,
      // stronger when the caption says little.
      const bioWeight = ws.filter(Boolean).length < 3 ? BIO_WEIGHT_NO_CAPTION : BIO_WEIGHT;
      for (const w of new Set(words(post.bio).filter(Boolean))) add(w, bioWeight);
      for (const w of new Set(words(post.reply).filter(Boolean))) add(w, REPLY_WEIGHT);
      if (post.comments?.length && ws.filter(Boolean).length < 3) {
        const n = new Map();
        for (const c of post.comments) for (const w of new Set(words(c).filter(Boolean))) n.set(w, (n.get(w) || 0) + 1);
        [...n].filter(([, k]) => k >= 2).sort((a, b) => b[1] - a[1]).slice(0, COMMENT_TOP)
          .forEach(([w, k]) => add(w, COMMENT_WEIGHT * Math.min(1, k / 3)));
      }
      // The video's form, as light tokens: what you like is learned like a topic.
      const f = post.form;
      if (f?.dur > 0) add(`~len:${f.dur < 15e3 ? 'short' : f.dur < 60e3 ? 'mid' : f.dur < 180e3 ? 'long' : 'xlong'}`, FORM_WEIGHT);
      if (f?.w > 0 && f?.h > 0) {
        const r = f.w / f.h;
        add(`~shape:${r < 0.8 ? 'tall' : r <= 1.25 ? 'square' : 'wide'}`, FORM_WEIGHT);
        add(`~q:${quality(f)}`, FORM_WEIGHT);
      }
      return tf;
    }

    // How fast a post is gathering likes, reposts and replies, 0..1:
    // engagement per hour since posting, log-scaled (about 1 at 2,000 an hour).
    function buzz(post, now) {
      const n = (+post.likes || 0) + 2 * (+post.reposts || 0) + 3 * (+post.replies || 0);
      if (!(n > 0) || !post.createdAt) return 0;
      const hours = Math.max(0.5, ((now ?? Date.now()) - post.createdAt) / 36e5);
      return Math.min(1, Math.log10(1 + n / hours) / 3.3);
    }

    function hashed(tf) {
      const bySlot = new Map();
      for (const [t, n] of tf) {
        const s = slotOf(t);
        bySlot.set(s, (bySlot.get(s) || 0) + n);
      }
      const slots = Int32Array.from([...bySlot.keys()].sort((a, b) => a - b));
      return [slots, Float32Array.from(slots, (s) => bySlot.get(s))];
    }

    function extract(post) {
      const [slots, tf] = hashed(terms(post));
      const [cslots, ctf] = hashed(content(post));
      const said = content({ ...post, visual: null }).size > 0; // written: caption words, hashtags, mentions
      return {
        id: String(post.id),
        creator: String(post.creator ?? ''),
        community: post.community ? String(post.community) : '',
        lang: post.lang || '',
        createdAt: +post.createdAt || 0,
        xRank: Number.isFinite(post.xRank) ? post.xRank : Infinity,
        quality: post.form?.w > 0 && post.form?.h > 0 ? QUALITY_SCORE[quality(post.form)] : 0.5, // 0..1, unknown = 0.5
        buzz: buzz(post),
        follows: !!post.follows,
        dur: +post.form?.dur || 0,
        slots,
        tf,
        cslots,
        ctf,
        said,
      };
    }

    // Document frequencies for IDF, over every post seen.
    function corpus() {
      return { n: 0, df: new Uint32Array(DIM) };
    }
    function addToCorpus(c, rec) {
      c.n++;
      for (const s of rec.slots) c.df[s]++;
    }

    // TF-IDF weights, L2-normalised, cached on the record per corpus size.
    // part 'c': the content terms only (cslots / ctf).
    function vector(rec, c, part) {
      const key = part === 'c' ? '_cvec' : '_vec';
      if (rec[`${key}N`] === c.n) return rec[key];
      const slots = part === 'c' ? rec.cslots || [] : rec.slots;
      const tfs = part === 'c' ? rec.ctf : rec.tf;
      const v = new Float32Array(slots.length);
      let norm = 0;
      for (let i = 0; i < v.length; i++) {
        const idf = Math.log((c.n + 1) / (c.df[slots[i]] + 1)) + 1;
        const tf = tfs[i];
        v[i] = (tf >= 1 ? 1 + Math.log(tf) : tf) * idf; // light terms (bio) stay below 1
        norm += v[i] * v[i];
      }
      norm = Math.sqrt(norm) || 1;
      for (let i = 0; i < v.length; i++) v[i] /= norm;
      rec[key] = v;
      rec[`${key}N`] = c.n;
      return v;
    }

    // Cosine between two records (both vectors are unit length).
    function similarity(a, b, c) {
      const va = vector(a, c);
      const vb = vector(b, c);
      let i = 0;
      let j = 0;
      let dot = 0;
      while (i < a.slots.length && j < b.slots.length) {
        if (a.slots[i] === b.slots[j]) dot += va[i++] * vb[j++];
        else if (a.slots[i] < b.slots[j]) i++;
        else j++;
      }
      return dot;
    }

    return { DIM, hash, words, content, terms, buzz, extract, corpus, addToCorpus, vector, similarity };
  })();

  // Tailored feed: what you like in this session, as a ledger of posts. Pure.
  //
  // Each post you reacted to has one entry with one bounded value, so several
  // actions on the same post are one piece of evidence, not several:
  //   - Super Like = +1 and Less (topic) = -1: explicit, they win over the rest;
  //     a Super Like recharges on each new visit to the post: given again it
  //     adds with diminishing returns (1, 1.5, 1.75 at most);
  //   - passive signals (like, bookmark, repost, watched) combine with
  //     diminishing returns and stop at PASSIVE_CAP;
  //   - a reply you wrote counts like a repost; curiosity (comments opened,
  //     profile visited) adds at most CURIOUS_CAP;
  //   - a quick skip is a small minus, only when nothing positive was seen.
  // Two layers are rebuilt from the ledger:
  //   session = every entry at its value; recent = the same, halved for every
  //   RECENT_HALF newer posts, so recent intent leads without erasing the rest.
  // Nothing fades globally per signal, and taking a Super Like back removes the
  // post's entry exactly. Topics and creators are kept apart: "less of this
  // creator" never touches the topic vectors.
  const XVSProfile = (() => {
    const F = typeof XVSFeatures !== 'undefined' ? XVSFeatures : require('./features.js');
    const RECENT_HALF = 4; // posts
    const PASSIVE_CAP = 0.5; // a Super Like is 1
    const CURIOUS_CAP = 0.1;
    const CREATOR_PASSIVE_CAP = 0.15;
    const STACK_SHARE = 0.35; // extra actions on one post reinforce the strongest signal
    const MAX_POSTS = 200;
    const MORE_MAX = 3; // Super Likes that add up on one post (one per visit)
    const moreWeight = (n) => 2 - 2 ** (1 - Math.max(1, Math.min(MORE_MAX, n || 1)));
    // kind: [class, topic amount, creator delta]
    const EFFECT = {
      more: ['explicit', 1, 0.3],
      'less-topic': ['explicit', -1, -0.2],
      like: ['passive', 0.35, 0.1],
      'like-plus': ['passive', 0.05, 0],
      bookmark: ['passive', 0.5, 0.15],
      repost: ['passive', 0.6, 0.2],
      reply: ['passive', 0.6, 0.25],
      watched: ['passive', 0.1, 0.03], // scaled by clip length (watch.js)
      skip: ['passive', -0.1, -0.02],
      comments: ['curious', 0.1, 0],
      profile: ['curious', 0.05, 0.1],
    };

    function create() {
      return {
        posts: new Map(), // post id -> { creator, slots, vals, ev: {kind: scale}, explicit, seq, words }
        hidden: new Set(), // creators marked "less" (saved by the app)
        muted: new Set(), // slots switched off (tags removed in the Taste box)
        seq: 0,
        feedbacks: 0, // entries with a Super Like / Less
        likes: 0, // entries with passive evidence only
        _view: null,
      };
    }

    // One post's value: { topic in [-1, 1], creator }.
    function value(e) {
      if (e.explicit === 'more') { const w = moreWeight(e.ev.more); return { topic: w, creator: 0.3 * w }; }
      if (e.explicit === 'less-topic') return { topic: -1, creator: -0.2 };
      let miss = 1;
      let curious = 0;
      let cr = 0;
      let strongestTopic = 0;
      let strongestCreator = 0;
      let neg = 0;
      let negCr = 0;
      for (const k in e.ev) {
        if (k === 'like-plus') continue;
        const [cls, t, c] = EFFECT[k];
        const s = e.ev[k];
        if (cls === 'curious') { curious += t * s; cr += c * s; } else if (t > 0) { miss *= 1 - t * s; cr += c * s; } else { neg += t * s; negCr += c * s; }
        if (t > 0) {
          strongestTopic = Math.max(strongestTopic, cls === 'curious' ? Math.min(CURIOUS_CAP, t * s) : t * s);
          strongestCreator = Math.max(strongestCreator, c * s);
        }
      }
      // Like + counts as a like (also without a like on X: it is private) plus a little more.
      const boost = e.ev['like-plus'] ? moreWeight(e.ev['like-plus']) : 0; // one per visit: 1, 1.5, 1.75
      const likeFloor = boost ? EFFECT.like[1] : 0;
      if (boost && !e.ev.like) {
        const creatorLike = EFFECT.like[2] * boost;
        cr += creatorLike;
        strongestCreator = Math.max(strongestCreator, creatorLike);
      }
      const topicBase = Math.min(PASSIVE_CAP, Math.max(likeFloor, strongestTopic));
      const combinedTopic = Math.min(PASSIVE_CAP, Math.max(likeFloor, 1 - miss + Math.min(CURIOUS_CAP, curious)));
      const pos = topicBase + STACK_SHARE * Math.max(0, combinedTopic - topicBase) + EFFECT['like-plus'][1] * boost;
      const creatorBase = Math.min(CREATOR_PASSIVE_CAP, strongestCreator);
      const creator = creatorBase + STACK_SHARE * (Math.min(CREATOR_PASSIVE_CAP, cr) - creatorBase);
      if (pos > 0) return { topic: pos, creator };
      return { topic: neg, creator: negCr };
    }

    function recount(p) {
      p.feedbacks = 0;
      p.likes = 0;
      for (const e of p.posts.values()) { if (e.explicit) p.feedbacks++; else p.likes++; }
      p._view = null;
    }

    // rec: engine record; kind: EFFECT key, 'more-undo' or 'less-creator'.
    // opts.scale: strength (watch evidence); opts.words: readable tags for the Taste box;
    // opts.saved / opts.seed: a typed tag (seed = put back at start, as the oldest entry).
    function feedback(p, rec, kind, corpus, opts = {}) {
      if (kind === 'less-creator') {
        p.hidden.add(rec.creator);
        p._view = null;
        return;
      }
      if (kind === 'more-undo') {
        const e = p.posts.get(rec.id);
        if (e?.explicit === 'more' && e.ev.more > 1) e.ev.more -= 1; // this visit's Super Like only
        else if (e?.explicit === 'more') {
          e.explicit = null;
          delete e.ev.more;
          if (!Object.keys(e.ev).length) p.posts.delete(rec.id);
        }
        recount(p);
        return;
      }
      if (kind === 'like-plus-undo') {
        const e = p.posts.get(rec.id);
        if (e?.ev['like-plus'] > 1) e.ev['like-plus'] -= 1; // this visit's Nudge only
        else if (e?.ev['like-plus']) {
          delete e.ev['like-plus'];
          if (!Object.keys(e.ev).length) p.posts.delete(rec.id);
        }
        recount(p);
        return;
      }
      const effect = Object.hasOwn(EFFECT, kind) ? EFFECT[kind] : null;
      if (!effect) throw new Error(`unknown feedback: ${kind}`);
      let e = p.posts.get(rec.id);
      if (!e) {
        const v = F.vector(rec, corpus);
        e = { creator: rec.creator, slots: Int32Array.from(rec.slots), vals: Float32Array.from(v), ev: {}, explicit: null, seq: 0, words: opts.words || [] };
        p.posts.set(rec.id, e);
      }
      const scale = Math.max(0, Math.min(1, opts.scale ?? 1));
      if (kind === 'more' && opts.stack && e.explicit === 'more') e.ev.more = Math.min(MORE_MAX, (e.ev.more || 1) + 1); // a new visit's Super Like adds
      else if (kind === 'like-plus' && opts.stack && e.ev[kind]) e.ev[kind] = Math.min(MORE_MAX, e.ev[kind] + 1); // a new visit's Nudge adds
      else e.ev[kind] = Math.max(e.ev[kind] || 0, scale); // the same action twice is still one
      if (effect[0] === 'explicit') e.explicit = kind;
      if (opts.words?.length && !e.words.length) e.words = opts.words;
      if (opts.saved) e.saved = true; // a typed Taste tag: kept by the app across sessions
      e.seq = opts.seed ? 0 : ++p.seq; // newest evidence leads the recent layer; re-seeded tags start oldest
      if (p.posts.size > MAX_POSTS) {
        const drop = [...p.posts].filter(([, x]) => !x.saved).sort((a, b) => a[1].seq - b[1].seq)[0];
        if (drop) p.posts.delete(drop[0]);
      }
      recount(p);
    }

    // A post's terms changed (comments or your reply arrived): its evidence
    // keeps its strength and uses the new terms.
    function refresh(p, rec, corpus) {
      const e = p.posts.get(rec.id);
      if (!e) return;
      const v = F.vector(rec, corpus);
      e.slots = Int32Array.from(rec.slots);
      e.vals = Float32Array.from(v);
      p._view = null;
    }

    // Forget one post's evidence entirely (exact undo).
    function remove(p, id) { p.posts.delete(id); recount(p); }
    const unhide = (p, creator) => { p.hidden.delete(creator); p._view = null; };
    function mute(p, slots) { for (const s of slots) p.muted.add(s); p._view = null; }
    function unmute(p, slots) { for (const s of slots) p.muted.delete(s); p._view = null; }

    // The layers, rebuilt when the ledger changes.
    function view(p) {
      if (p._view) return p._view;
      const liked = new Float32Array(F.DIM);
      const recent = new Float32Array(F.DIM);
      const disliked = new Float32Array(F.DIM);
      const creators = new Map();
      let mass = 0;
      const order = [...p.posts.values()].sort((a, b) => b.seq - a.seq);
      order.forEach((e, age) => {
        const { topic, creator } = value(e);
        if (creator && e.creator) creators.set(e.creator, Math.max(-1, Math.min(1, (creators.get(e.creator) || 0) + creator)));
        if (!topic) return;
        const arr = topic > 0 ? liked : disliked;
        const w = Math.abs(topic);
        const r = topic > 0 ? w * 0.5 ** (age / RECENT_HALF) : 0;
        for (let i = 0; i < e.slots.length; i++) {
          const s = e.slots[i];
          if (p.muted.has(s)) continue;
          arr[s] += w * e.vals[i];
          if (r) recent[s] += r * e.vals[i];
        }
        if (topic > 0) mass += w;
      });
      // Manual topic levels set the positive match strength at ranking time.
      for (const [slot, level] of p.levels || []) {
        liked[slot] = level / 5;
        recent[slot] = level / 5;
      }
      // ... and the strength of Less words (same 1-10 scale).
      for (const [slot, level] of p.lessLevels || []) disliked[slot] = level / 5;
      for (const c of p.hidden) creators.set(c, -1);
      p._view = { liked, recent, disliked, creators, mass };
      return p._view;
    }

    // Taste tags from the ledger: word -> [weight, posts that taught it].
    function tags(p) {
      const out = new Map();
      for (const e of p.posts.values()) {
        const { topic } = value(e);
        if (topic <= 0) continue;
        for (const w of e.words) { const t = out.get(w) || [0, 0]; out.set(w, [t[0] + topic, t[1] + (e.saved ? 99 : 1)]); }
      }
      return out;
    }

    const r5 = (x) => +x.toFixed(4);
    // Plain JSON for session storage. Hidden creators are saved by the app.
    function toJSON(p) {
      return {
        v: 2,
        seq: p.seq,
        posts: [...p.posts].filter(([, e]) => !e.saved).map(([id, e]) => [id, e.creator, [...e.slots], [...e.vals].map(r5), e.ev, e.explicit, e.seq, e.words]),
        muted: [...p.muted],
      };
    }
    function fromJSON(j) {
      const p = create();
      if (j?.v !== 2 || !Array.isArray(j.posts)) return p;
      p.seq = +j.seq || 0;
      for (const row of j.posts) {
        if (!Array.isArray(row)) continue;
        const [id, creator, slots, vals, ev, explicit, seq, words] = row;
        if (!Array.isArray(slots) || !Array.isArray(vals) || slots.length !== vals.length) continue;
        if (slots.some((s) => !(s >= 0 && s < F.DIM))) continue;
        const clean = {};
        for (const k of Object.keys(ev || {})) if (Object.hasOwn(EFFECT, k)) clean[k] = Math.max(0, Math.min(k === 'more' || k === 'like-plus' ? MORE_MAX : 1, k === 'more' || k === 'like-plus' ? Math.round(+ev[k] || 0) : +ev[k] || 0));
        p.posts.set(String(id), {
          creator: String(creator ?? ''), slots: Int32Array.from(slots), vals: Float32Array.from(vals, (x) => +x || 0), ev: clean,
          explicit: explicit === 'more' || explicit === 'less-topic' ? explicit : null, seq: +seq || 0,
          words: Array.isArray(words) ? words.map(String).slice(0, 6) : [],
        });
      }
      for (const s of j.muted || []) if (s >= 0 && s < F.DIM) p.muted.add(s | 0);
      recount(p);
      return p;
    }

    return { RECENT_HALF, PASSIVE_CAP, CURIOUS_CAP, MORE_MAX, EFFECT, create, value, feedback, refresh, remove, unhide, mute, unmute, view, tags, toJSON, fromJSON };
  })();

  // Tailored feed: what a clip is probably about when its caption says little,
  // from the other clips around it. Pure: no X, no DOM, no network.
  //
  // Two groups, built from the posts in the pool (what the clips themselves
  // say: words, hashtags, mentions; never the bio, form or social context):
  //   creator   = the creator's other clips;
  //   community = the other clips posted in the same X Community.
  // A group's topic is the mean of its clips' content vectors, leaving the
  // scored clip out, so it grows with the share of clips about your topic. At
  // least two clips must be about it (cosine >= onTopic with what you like):
  // one good clip among unrelated ones gives nothing, a mixed creator gives
  // little, and a bio alone gives nothing (it is not content).
  // Confidence n / (n + K) grows with the clips seen.
  // rank.js turns these into two capped scores, kept apart from the clip's own
  // topic match (see there).
  const XVSInfer = (() => {
    const F = typeof XVSFeatures !== 'undefined' ? XVSFeatures : require('./features.js');
    const OPTS = { minCreator: 2, minCommunity: 3, k: 2, agree: 2, onTopic: 0.1 };

    // recs: pool records; hidden: creators you hid (left out of community topics).
    function build(recs, corpus, hidden = new Set()) {
      const creators = new Map();
      const communities = new Map();
      const put = (map, key, r, v) => {
        let g = map.get(key);
        if (!g) map.set(key, (g = { sum: new Map(), n: 0, ids: new Set(), recs: [] }));
        for (let i = 0; i < v.length; i++) g.sum.set(r.cslots[i], (g.sum.get(r.cslots[i]) || 0) + v[i]);
        g.n++;
        g.ids.add(r.id);
        g.recs.push(r);
      };
      for (const r of recs) {
        if (!r.cslots?.length) continue; // nothing written: says nothing about its group
        const v = F.vector(r, corpus, 'c');
        if (r.creator) put(creators, r.creator, r, v);
        if (r.community && !hidden.has(r.creator)) put(communities, r.community, r, v);
      }
      return { corpus, creators, communities };
    }

    // Per context: each group's dot with your liked / recent / disliked layers,
    // and which of its clips are about what you like.
    function prepare(groups, layers, nLiked) {
      const dots = new Map();
      dots.hit = new Set();
      for (const map of [groups.creators, groups.communities]) {
        for (const g of map.values()) {
          const d = [0, 0, 0, 0]; // liked, recent, disliked, clips on your topic
          for (const [s, x] of g.sum) { d[0] += layers[0][s] * x; d[1] += layers[1][s] * x; d[2] += layers[2][s] * x; }
          if (nLiked) {
            for (const r of g.recs) {
              const v = F.vector(r, groups.corpus, 'c');
              let dot = 0;
              for (let i = 0; i < v.length; i++) dot += layers[0][r.cslots[i]] * v[i];
              if (dot / nLiked >= OPTS.onTopic) { d[3]++; dots.hit.add(r.id); }
            }
          }
          dots.set(g, d);
        }
      }
      return dots;
    }

    // A group's mean dot with each layer, without rec. null under min clips.
    function mean(groups, dots, g, rec, layers, min) {
      if (!g) return null;
      const own = g.ids.has(rec.id);
      const n = g.n - (own ? 1 : 0);
      if (n < min) return null;
      const d = dots.get(g).slice();
      const agree = d[3] - (own && dots.hit.has(rec.id) ? 1 : 0);
      if (agree < OPTS.agree) return null;
      if (own) {
        const v = F.vector(rec, groups.corpus, 'c');
        for (let i = 0; i < v.length; i++) for (let j = 0; j < 3; j++) d[j] -= layers[j][rec.cslots[i]] * v[i];
      }
      return { liked: d[0] / n, recent: d[1] / n, disliked: d[2] / n, conf: n / (n + OPTS.k), n, agree };
    }

    // Related communities: their topic matches what you like. Returns
    // [[id, match]] best first (match: the liked layer's mean dot, 0..1).
    function related(groups, dots, min = 0.05) {
      const out = [];
      for (const [id, g] of groups.communities) {
        const [l, , dis, agree] = dots.get(g);
        if (g.n < OPTS.minCommunity || agree < OPTS.agree) continue;
        const m = (l / g.n) * (g.n / (g.n + OPTS.k));
        if (m >= min && dis < l / 2) out.push([id, m]);
      }
      return out.sort((a, b) => b[1] - a[1]);
    }

    // Search words for a related community: words that several of its clips
    // share, led by the ones you like. Only when at least one is a word you
    // like, so the search stays on your topic, not the whole community's.
    function queryWords(texts, liked, n = 3, exclude = new Set()) {
      const count = new Map();
      for (const t of texts) for (const w of new Set(F.words(t).filter(Boolean))) if (!exclude.has(w)) count.set(w, (count.get(w) || 0) + 1);
      const slot = (w) => F.hash(w) & (F.DIM - 1);
      const scored = [...count].filter(([, c]) => c >= 2).map(([w, c]) => [w, c * (1 + 4 * Math.max(0, liked[slot(w)])), liked[slot(w)] > 0]);
      scored.sort((a, b) => b[1] - a[1]);
      return scored.slice(0, n).filter((x) => x[2]).map((x) => x[0]);
    }

    return { OPTS, build, prepare, mean, related, queryWords };
  })();

  // Tailored feed: one score per candidate. Pure.
  //   score = 1.0 match(session) + 1.0 match(recent) - 0.8 match(disliked)
  //         + 0.5 creator + fresh x freshness + 0.05 X's own rank + 0.1 (quality - 0.5)
  //         + 0.15 buzz (engagement per hour) + 0.1 you follow the creator
  //         - 0.5 len x band distance (only matters when no clip of your lengths is left)
  //         + creator topic + community topic (inferred, below)
  // fresh = 0.6 x (1 - age): the Age preference (0 fresh .. 1 any time), 0.3 by default.
  // bands: the Clip length choice, a bitmask over BANDS (0 = any length).
  // Clips outside the chosen bands are left out (fitsLength); when none of the
  // chosen length is left, the nearest bands come first (lengthFit).
  // match(L) = (L . x) / (|L| + SHRINK): cosine similarity times a confidence
  // |L| / (|L| + SHRINK) that grows with the evidence behind L. One Super Like
  // on an identical post gives 0.5; a lone weak signal (0.1) gives ~0.09, not a
  // full-strength topic. Hidden creators get -Infinity and are never shown.
  //
  // A clip with nothing written (no caption words, hashtags or mentions)
  // matches at half its strength: only its creator's bio and its form speak.
  //
  // Inferred topic (infer.js), for clips whose caption says little. Three
  // scores are kept apart:
  //   direct    = the clip's own match (the first two terms above);
  //   creator   = the same match on the mean of the creator's other clips;
  //   community = the same on the mean of the community's other clips.
  // Each inferred score only adds what the clip's own match lacks, so a word
  // or hashtag that already matched is not counted again:
  //   creator   = min(0.3, conf x max(0, match - direct))
  //   community = min(0.1, 0.5 x conf x max(0, match - max(direct, creator match)))
  // Nothing is inferred for a clip that matches a Less topic, or from a group
  // whose clips lean towards one; hidden creators stay hidden.
  const XVSRank = (() => {
    const F = typeof XVSFeatures !== 'undefined' ? XVSFeatures : require('./features.js');
    const P = typeof XVSProfile !== 'undefined' ? XVSProfile : require('./profile.js');
    const I = typeof XVSInfer !== 'undefined' ? XVSInfer : require('./infer.js');
    const WEIGHTS = {
      liked: 1, recent: 1, disliked: 0.8, creator: 0.5, fresh: 0.6, prior: 0.05, quality: 0.1, buzz: 0.15, follows: 0.1, len: 0.5, shrink: 1,
      creatorTopic: 1, creatorCap: 0.3, communityTopic: 0.5, communityCap: 0.1, unsaid: 0.5,
    };
    const PREFS = { age: 0.5, bands: 0 };
    const HOUR = 36e5;

    const norm = (a) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * a[i]; return Math.sqrt(s); };

    // 1 under 6 hours old, then halves every 24 hours.
    const freshness = (age) => (age <= 6 * HOUR ? 1 : 0.5 ** ((age - 6 * HOUR) / (24 * HOUR)));
    // Clip length bands (ms, upper bounds): under 30 s, 30-60 s, 1-3 min,
    // 3-10 min, 10-30 min, 30 min and more (X allows hours-long videos).
    const BANDS = [3e4, 6e4, 18e4, 6e5, 18e5, Infinity];
    const bandOf = (dur) => BANDS.findIndex((b) => dur < b);
    // In a chosen band, or of unknown length (kept: X didn't say).
    const fitsLength = (dur, bands) => !bands || !(dur > 0) || !!(bands & (1 << bandOf(dur)));
    // Bands between a clip and the nearest chosen band (0 inside; 0 unknown).
    const bandDistance = (dur, bands) => {
      if (!bands || !(dur > 0)) return 0;
      const b = bandOf(dur);
      let d = Infinity;
      for (let i = 0; i < BANDS.length; i++) if (bands & (1 << i)) d = Math.min(d, Math.abs(i - b));
      return d;
    };
    // 0 in a chosen band; -1 per band away, at most -2.
    const lengthFit = (dur, bands) => -Math.min(2, bandDistance(dur, bands)) || 0;
    // The clips to serve for a length choice: the chosen lengths; when none is
    // left, only the nearest length that has clips (never "any length").
    // Returns { recs, nearest } (nearest: true when it fell back).
    function byLength(recs, bands) {
      if (!bands) return { recs, nearest: false };
      const known = recs.filter((r) => r.dur > 0);
      const fit = known.filter((r) => fitsLength(r.dur, bands));
      if (fit.length || !known.length) return { recs: fit.length ? fit : recs, nearest: !fit.length && recs.length > 0 };
      const d = Math.min(...known.map((r) => bandDistance(r.dur, bands)));
      return { recs: known.filter((r) => bandDistance(r.dur, bands) === d), nearest: true };
    }
    // 1 for X's first pick of a page, falling to 0 at the end; 0 for cached posts.
    const prior = (xRank, pageSize) => (Number.isFinite(xRank) && pageSize > 1 ? 1 - Math.min(xRank, pageSize - 1) / (pageSize - 1) : 0);

    // Precompute what does not depend on the candidate.
    // groups: infer.build() over the pool (optional; none = no inferred topic).
    function context(profile, corpus, now, pageSize, weights = WEIGHTS, prefs = PREFS, groups = null) {
      const v = P.view(profile);
      const w = { ...WEIGHTS, ...weights };
      const pr = { ...PREFS, ...prefs };
      w.fresh *= 1 - Math.max(0, Math.min(1, pr.age));
      w.bands = pr.bands | 0;
      const layers = [v.liked, v.recent, v.disliked];
      const nLiked = norm(v.liked);
      const dots = groups ? I.prepare(groups, layers, nLiked) : null;
      return { profile, v, corpus, now, pageSize, w, groups, dots, layers, nLiked, nRecent: norm(v.recent), nDisliked: norm(v.disliked) };
    }

    // A group's topic match on the same scale as the clip's own (0 when unsure).
    function groupMatch(ctx, g, rec, min) {
      const m = I.mean(ctx.groups, ctx.dots, g, rec, ctx.layers, min);
      if (!m) return 0;
      const w = ctx.w;
      const liked = ctx.nLiked ? m.liked / (ctx.nLiked + w.shrink) : 0;
      const recent = ctx.nRecent ? m.recent / (ctx.nRecent + w.shrink) : 0;
      const disliked = ctx.nDisliked ? m.disliked / (ctx.nDisliked + w.shrink) : 0;
      if (disliked > 0 && disliked >= liked / 2) return 0; // the group leans to a Less topic
      return m.conf * (w.liked * liked + w.recent * recent);
    }

    // total: blended score; session: the same with the session layer standing
    // in for recent intent (used for slots kept for earlier interests).
    function score(ctx, rec) {
      const p = ctx.profile;
      if (p.hidden.has(rec.creator)) return { total: -Infinity, session: -Infinity, liked: 0, recent: 0, disliked: 0, sim: 0, direct: 0, creatorTopic: 0, communityTopic: 0 };
      const v = F.vector(rec, ctx.corpus);
      const L = ctx.v.liked;
      const R = ctx.v.recent;
      const D = ctx.v.disliked;
      let dl = 0;
      let dr = 0;
      let dd = 0;
      for (let i = 0; i < v.length; i++) {
        const s = rec.slots[i];
        dl += L[s] * v[i];
        dr += R[s] * v[i];
        dd += D[s] * v[i];
      }
      const w = ctx.w;
      // A clip that says nothing itself matches only through the creator's bio
      // and its form: what the creator usually posts, not what this clip is.
      const said = rec.said === false ? w.unsaid : 1;
      const liked = ctx.nLiked ? (said * dl) / (ctx.nLiked + w.shrink) : 0;
      const recent = ctx.nRecent ? (said * dr) / (ctx.nRecent + w.shrink) : 0;
      const disliked = ctx.nDisliked ? dd / (ctx.nDisliked + w.shrink) : 0;
      const base = -w.disliked * disliked
        + w.creator * (ctx.v.creators.get(rec.creator) || 0)
        + w.fresh * freshness(ctx.now - rec.createdAt)
        + w.prior * prior(rec.xRank, ctx.pageSize)
        + (w.quality || 0) * ((rec.quality ?? 0.5) - 0.5) // sharper video, a small lift
        + (w.buzz || 0) * (rec.buzz || 0)
        + (w.follows || 0) * (rec.follows ? 1 : 0)
        + w.len * lengthFit(rec.dur, w.bands);
      const direct = w.liked * liked + w.recent * recent;
      let creatorTopic = 0;
      let communityTopic = 0;
      if (ctx.groups && !(disliked > 0)) { // a Less topic match: nothing inferred
        const cm = groupMatch(ctx, ctx.groups.creators.get(rec.creator), rec, I.OPTS.minCreator);
        creatorTopic = Math.min(w.creatorCap, w.creatorTopic * Math.max(0, cm - direct));
        if (rec.community) {
          const mm = groupMatch(ctx, ctx.groups.communities.get(rec.community), rec, I.OPTS.minCommunity);
          communityTopic = Math.min(w.communityCap, w.communityTopic * Math.max(0, mm - Math.max(direct, cm)));
        }
      }
      const inferred = creatorTopic + communityTopic;
      return {
        total: base + direct + inferred,
        session: base + (w.liked + w.recent) * liked + inferred,
        liked, recent, disliked, direct, creatorTopic, communityTopic,
        sim: ctx.nLiked ? dl / ctx.nLiked : 0, // plain cosine, for diagnostics
      };
    }

    return { WEIGHTS, PREFS, BANDS, bandOf, freshness, fitsLength, bandDistance, lengthFit, byLength, prior, context, groupMatch, score };
  })();

  // Tailored feed: choose the next slots from scored candidates. Pure.
  // Greedy, slot by slot:
  //  - best score after a variety penalty (similarity to the last 3 picks),
  //  - at most 1 post per creator in any 5 slots and 2 in any 20,
  //  - every 6th slot is X's own next pick (native order, discovery), so new
  //    topics still appear,
  //  - every 6th slot, offset by 3, ranks by the whole session's interests
  //    without the recent-intent layer, so earlier interests keep a seat,
  //  - nothing already shown; only the best 200 candidates are considered.
  // With no feedback or likes yet, it keeps X's order and only applies the creator caps.
  const XVSCompose = (() => {
    const F = typeof XVSFeatures !== 'undefined' ? XVSFeatures : require('./features.js');
    const R = typeof XVSRank !== 'undefined' ? XVSRank : require('./rank.js');
    const OPTS = { variety: 0.2, varietyWindow: 3, capShort: [5, 1], capLong: [20, 2], exploreEvery: 6, sessionEvery: 6, sessionAt: 3, top: 200 };

    // Per-creator counts in the last n-1 picks, so a new pick keeps the cap for any n slots.
    function counts(picks, n) {
      const m = new Map();
      for (const r of picks.slice(-(n - 1))) m.set(r.creator, (m.get(r.creator) || 0) + 1);
      return m;
    }

    // candidates: records (new page + cache); returns { order: [rec], explore: [bool], cold }
    function compose({ candidates, recent = [], shown = new Set(), profile, corpus, now, pageSize, slots, opts = OPTS, weights, prefs, groups = null, offset = 0 }) {
      const ctx = R.context(profile, corpus, now, pageSize, weights, prefs, groups);
      // opts.own (Your taste, far stop): only your own search finds, ranked even before any feedback, never X's pick
      const cold = !opts.own && profile.feedbacks === 0 && !profile.likes;
      let cand = candidates.filter((r) => !shown.has(r.id) && !profile.hidden.has(r.creator));
      if (cold) cand = cand.filter((r) => Number.isFinite(r.xRank)); // X's own page only
      const scored = cand.map((r) => (cold ? null : R.score(ctx, r)));
      let score = cand.map((r, i) => (cold ? -r.xRank : scored[i].total));
      let wide = cand.map((r, i) => (cold ? -r.xRank : scored[i].session));
      // Only the best TOP by either score (plus X's own page, for explore slots)
      // can win a slot; cutting the rest keeps the slot loop cheap for a big cache.
      if (cand.length > opts.top) {
        const set = new Set([...cand.keys()].sort((a, b) => score[b] - score[a]).slice(0, opts.top));
        for (const i of [...cand.keys()].sort((a, b) => wide[b] - wide[a]).slice(0, opts.top >> 2)) set.add(i);
        cand.forEach((r, i) => { if (Number.isFinite(r.xRank)) set.add(i); });
        const idx = [...set];
        cand = idx.map((i) => cand[i]);
        score = idx.map((i) => score[i]);
        wide = idx.map((i) => wide[i]);
      }
      const m = cand.length;
      const alive = new Uint8Array(m).fill(1);
      const byX = [...cand.keys()].filter((i) => Number.isFinite(cand[i].xRank)).sort((a, b) => cand[a].xRank - cand[b].xRank);
      // Similarity of each candidate to the last few picks, newest last.
      const win = Math.max(0, opts.varietyWindow | 0);
      const sims = Array.from({ length: win }, () => new Float64Array(m));
      const useVariety = !cold && opts.variety > 0 && win > 0;
      const remember = (q) => {
        sims.push(sims.shift());
        const row = sims[win - 1];
        for (let i = 0; i < m; i++) row[i] = alive[i] ? F.similarity(cand[i], q, corpus) : 0;
      };
      const picks = recent.slice(-20);
      if (useVariety) for (const q of picks.slice(-win)) remember(q);
      const order = [];
      const explore = [];
      const n = Math.min(slots, m);
      for (let k = 0; k < n; k++) {
        const short = counts(picks, opts.capShort[0]);
        const long = counts(picks, opts.capLong[0]);
        const fits = (i) => (short.get(cand[i].creator) || 0) < opts.capShort[1] && (long.get(cand[i].creator) || 0) < opts.capLong[1];
        let anyFits = false;
        for (let i = 0; i < m && !anyFits; i++) anyFits = alive[i] && fits(i);
        const ok = (i) => alive[i] && (!anyFits || fits(i)); // caps give way only when nothing fits
        const isExplore = !cold && !opts.own && (offset + k + 1) % opts.exploreEvery === 0; // offset: slots filled on earlier pages
        const sessionSlot = !cold && opts.sessionEvery > 0 && (offset + k + 1) % opts.sessionEvery === opts.sessionAt % opts.sessionEvery;
        const sc = sessionSlot ? wide : score;
        let pick = isExplore ? byX.find(ok) ?? -1 : -1;
        const explored = pick >= 0;
        if (pick < 0) {
          let best = -Infinity;
          for (let i = 0; i < m; i++) {
            if (!ok(i)) continue;
            let s = sc[i];
            if (useVariety) {
              let mx = 0;
              for (let w = 0; w < win; w++) if (sims[w][i] > mx) mx = sims[w][i];
              s -= opts.variety * mx;
            }
            if (s > best || pick < 0) { best = s; pick = i; }
          }
        }
        alive[pick] = 0;
        picks.push(cand[pick]);
        order.push(cand[pick]);
        explore.push(explored);
        if (useVariety) remember(cand[pick]);
      }
      return { order, explore, cold };
    }

    return { OPTS, compose };
  })();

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
  // </reco>

  // Tailored feed: X's feed pages are re-ordered on arrival by the engine
  // above, from your More / Less presses and your likes. Video posts X loads
  // elsewhere on x.com (Home, profiles) join the pool. Nothing leaves the page.
  // X is handed short pages, so it asks for the next one sooner and a press
  // shows within a few swipes; the posts held back stay in the pool.
  const SHORT_PAGE = 4;
  // How much each signal adds to a Taste tag (same scale as the engine).
  const TAG_AMOUNT = { like: 0.35, bookmark: 0.5, repost: 0.6, reply: 0.6, comments: 0.2, profile: 0.15, watched: 0.1, skip: -0.1 };
  // Common words that say nothing about a clip's topic, for search only.
  // Long-video search (beta): X's search has no documented length filter, so
  // it looks for words long videos tend to carry, with your top tags; only
  // clips of your lengths count as found (others still feed the pool).
  const LONG_BANDS = 0b110000; // 10-30 min, 30+ min (XVSRank.BANDS)
  function effectiveBands(bands) {
    if (!(bands & LONG_BANDS)) return bands;
    const first = [0, 1, 2, 3].find((i) => bands & (1 << i)) ?? 4;
    return 63 & (63 << first);
  }

  const LONG_WORDS = '"full video" OR "full episode" OR "full match" OR "full game" OR podcast OR documentary OR livestream OR lecture OR interview OR "15 min" OR "30 min" OR "1 hr" OR "1 hour"';
  const isLongQuery = (q) => q.includes('"full episode"');
  const SEARCH_STOP = new Set(('off like look watch watching video videos clip clips make made makes making going gonna wanna want wants know knew see seen saw way even still really much many time times day days today tonight '
    + 'got get gets getting one two three just never ever back down only also people person thing things guy guys man men woman women when then this that what which '
    + 'same took take takes taking give gave given come came comes coming went goes doing done did does said says say tell told think thought feel felt '
    + 'new old good bad best better worst great nice big small little long last first next every other another each such own most more less very too '
    + 'here there where while after before again ever since until about above below over under into onto from with without within through '
    + 'him her his hers she they them their theirs our ours your yours mine its it\'s i\'m you\'re can\'t don\'t didn\'t won\'t isn\'t '
    + 'would could should might must shall will can may need needs let lets keep kept put puts set use used try tried trying '
    + 'yes yeah wow omg lol lmao bro guys literally actually literally basically right left full part side end start well now soon later '
    + 'something anything nothing everything someone anyone everyone always sometimes often around ago away live real true').split(' '));
  const TAILORED_KEY = 'x-vibe-scroll:tailored'; // saved choices: typed tags, Less words, hidden creators
  const TASTE_PROFILES_KEY = 'x-vibe-scroll:tailored-profiles';
  const TASTE_PROFILE_LIMIT = 20;
  const SESSION_KEY = 'x-vibe-scroll:tailored-session'; // this tab's session: what you did, inferred
  const BRANCH_KEY = 'x-vibe-scroll:branch'; // the branch on: its direction and your saved choices from before it
  const BRANCH_SESSION_KEY = 'x-vibe-scroll:branch-session'; // this tab's session from before the branch
  const SESSION_IDLE = 6 * 36e5; // a session left alone this long starts over (restored tabs)
  const GATE_KEY = 'x-vibe-scroll:search-gate'; // search spacing and X's waits, shared by all tabs
  // Familiar <-> New (Algorithm manager, 0..1): how often a slot is X's own pick
  // (every 12th .. 6th at 0.5 .. 3rd) and how much Tailored avoids clips like
  // the last few (0.1 .. 0.2 .. 0.35). 0.5 = the engine's defaults.
  const exploreOpts = (v) => (v <= 0.5
    ? { exploreEvery: Math.round(12 - 12 * v), variety: 0.1 + 0.2 * v }
    : { exploreEvery: Math.round(6 - 6 * (v - 0.5)), variety: 0.2 + 0.3 * (v - 0.5) });
  const OLD_MIX = { focus: 0, balanced: 0.5, explore: 1 }; // 1.0.44-1.0.46 saved a word
  const DEFAULT_POST_AGE = 0.75;
  const unit = (x, lo, hi, d) => (Number.isFinite(+x) && x !== null && x !== '' ? Math.max(lo, Math.min(hi, Math.round(+x * 100) / 100)) : d);
  // Saved choices, as stored (one shape for reading, merging and writing)
  const savedShape = (o) => {
    const typed = cleanList(o?.typed, 40);
    const hidden = Array.isArray(o?.hidden) ? [...new Set(o.hidden.map(String))].slice(-500) : [];
    const names = o?.hiddenNames && typeof o.hiddenNames === 'object' ? o.hiddenNames : {};
    const lessWords = cleanList(o?.lessWords, 20);
    const levelsOf = (m, words) => { const lv = m && typeof m === 'object' ? m : {}; return Object.fromEntries(words.filter((w) => Number.isInteger(lv[w]) && lv[w] >= 1 && lv[w] <= 10).map((w) => [w, lv[w]])); };
    return {
      typed,
      levels: levelsOf(o?.levels, typed),
      lessWords,
      lessLevels: levelsOf(o?.lessLevels, lessWords), // Less words' strength, 1-10 like More tags
      locked: cleanList(o?.locked, 60).filter((w) => typed.includes(w) || lessWords.includes(w)), // tags kept in place
      hidden,
      hiddenNames: Object.fromEntries(Object.entries(names).filter(([id, h]) => hidden.includes(id) && /^\w{1,15}$/.test(h))),
      explore: unit(o?.explore ?? OLD_MIX[o?.mix], 0, 1, 0.5), // Familiar <-> New
      // clip length: a bitmask over XVSRank.BANDS, 0 = any (1.0.47-1.0.53 saved len -1..1)
      bands: Number.isInteger(o?.bands) && o.bands >= 0 && o.bands < 64 ? o.bands : ({ '-1': 0b11, 1: 0b111110 })[o?.len] ?? 0,
      age: unit(o?.age, 0, 1, DEFAULT_POST_AGE), // fresh 0 .. any time 1
    };
  };
  // Three-way merge: what this tab changed since it last read (base -> mine)
  // goes on top of what is stored now (theirs), so tabs never undo each other.
  function mergeSaved(base, mine, theirs) {
    const list = (k, n) => {
      const b = new Set(base[k]);
      const m = new Set(mine[k]);
      const t = new Set(theirs[k]);
      return [...theirs[k].filter((x) => !(b.has(x) && !m.has(x))), ...mine[k].filter((x) => !b.has(x) && !t.has(x))].slice(-n);
    };
    const map = (k) => {
      const out = { ...theirs[k] };
      for (const key of new Set([...Object.keys(base[k]), ...Object.keys(mine[k])])) {
        if (mine[k][key] === base[k][key]) continue;
        if (key in mine[k]) out[key] = mine[k][key]; else delete out[key];
      }
      return out;
    };
    const locked = list('locked', 60);
    const preserveLocked = (key, levelKey, limit) => {
      const keep = theirs[key].filter((word) => theirs.locked.includes(word) && locked.includes(word));
      const values = list(key, limit).filter((word) => !keep.includes(word) &&
        !(theirs.locked.includes(word) && locked.includes(word)));
      const levels = map(levelKey);
      for (const word of keep) {
        if (Object.hasOwn(theirs[levelKey], word)) levels[word] = theirs[levelKey][word];
        else delete levels[word];
      }
      return [[...values.slice(Math.max(0, values.length + keep.length - limit)), ...keep], levels];
    };
    const [typed, levels] = preserveLocked('typed', 'levels', 40);
    const [lessWords, lessLevels] = preserveLocked('lessWords', 'lessLevels', 20);
    return savedShape({
      typed, lessWords, hidden: list('hidden', 500), locked, levels, lessLevels,
      hiddenNames: map('hiddenNames'),
      ...Object.fromEntries(['explore', 'bands', 'age'].map((k) => [k, mine[k] !== base[k] ? mine[k] : theirs[k]])),
    });
  }
  // A post's video length and size, for the engine's form tokens.
  const formOf = (media) => {
    const m = (media ?? []).find((x) => x?.type === 'video');
    return m ? { dur: +m.video_info?.duration_millis || 0, w: +m.original_info?.width || 0, h: +m.original_info?.height || 0 } : null;
  };
  const GRAPHQL = /\/i\/api\/graphql\//;
  const FEED_PAGE = /\/graphql\/[^/]+\/ImmersiveMedia(?:\?|$)/;
  const POOL_MAX = 300;
  const readJSON = (store, key) => { try { return JSON.parse(store.getItem(key) || 'null'); } catch { return null; } };
  const cleanList = (a, n) => (Array.isArray(a) ? a.filter((w) => typeof w === 'string' && w && w.length <= 40).slice(-n) : []);
  const profileName = (value) => typeof value === 'string' ? value.trim().slice(0, 32) : '';
  // Saved profiles: { name, choices, prev }. prev = the previously saved
  // choices: Revert goes back to them once, then has nothing left to revert.
  const savedProfiles = () => {
    const data = readJSON(localStorage, TASTE_PROFILES_KEY);
    if (!Array.isArray(data)) return [];
    return data.slice(0, TASTE_PROFILE_LIMIT)
      .filter((item) => profileName(item?.name) && item.choices && typeof item.choices === 'object')
      .map((item) => ({ name: profileName(item.name), choices: savedShape(item.choices), prev: item.prev && typeof item.prev === 'object' ? savedShape(item.prev) : null }));
  };
  const writeProfiles = (list) => {
    try { localStorage.setItem(TASTE_PROFILES_KEY, JSON.stringify(list.map(({ name, choices, prev }) => (prev ? { name, choices, prev } : { name, choices })))); return ''; }
    catch { return 'Couldn’t save profile'; }
  };
  // <presets> Starter profiles: directions to start from, More of tags that point Tailored at them
  // (its searches on X and its ranking). Applying one replaces More of, locked
  // tags too (the manager asks first), and keeps your Less words, hidden
  // creators and mix. Update keeps your own copy under the same name
  // (Revert goes back to the preset's tags); Remove brings the preset back.
  const findPreset = (name) => TASTE_PRESETS.find((p) => p.name.toLowerCase() === String(name).toLowerCase());
  // A preset over your current choices: its tags (first two strongest) replace
  // More of, locked ones included; locked Less words stay.
  function presetChoices(preset, base) {
    const typed = [...preset.typed];
    return savedShape({
      ...base, typed,
      levels: Object.fromEntries(preset.typed.map((w, i) => [w, i < 2 ? 8 : 6])),
      lessWords: base.lessWords.filter((w) => !typed.includes(w)),
      locked: base.locked.filter((w) => base.lessWords.includes(w) && !typed.includes(w)),
    });
  }
  // Locked More of tags a switch to these choices would drop.
  const locksLost = (base, to) => base.locked.filter((w) => base.typed.includes(w) && !to.typed.includes(w));
  // Taste branching: a new centre of gravity found through what links your
  // interests, not more of them. Your mix (saved More of tags at their level,
  // this session's learned tags on the same scale) lights up LINKS (the
  // threads beneath interests: rhythm, improvisation, technique, ...); each
  // direction below is a different set of subjects reached through some of
  // those threads. The best one is the direction whose threads your mix lights
  // most, less what it already shares with your mix (a branch is elsewhere).
  // Guitar, jazz and music production light rhythm, improvisation and
  // technique: "Improvised worlds" (freestyle dance, kinetic sculpture, ...).
  // Deterministic: what the preview shows is what you get. Applied, its four
  // tags lead, your strongest linked saved tag and locked tags stay lightly
  // (strength 3), and its discovery searches run once.
  const BRANCH = 'Taste branching';
  const BRANCH_LINKS = {
    rhythm: ['rhythm', 'music guitar drum piano jazz beat dance concert song bass dj hip-hop rap producer production synth band orchestra'],
    improv: ['improvisation', 'jazz freestyle jam improv comedy standup live street'],
    technique: ['creative technique', 'guitar piano painting drawing production animation design chef cooking woodworking photography'],
    speed: ['speed and precision', 'car supercar drift motorsport racing f1 aviation fighter jet esports speedrun bike motorcycle'],
    machines: ['how things work', 'engine car manufacturing cnc machining robot robotics factory aviation rocket technology gadget engineering automation'],
    making: ['making by hand', 'diy woodworking restoration welding baking craft sculpture building tool renovation'],
    curiosity: ['curiosity and discovery', 'science physics chemistry space astronomy telescope experiment biology engineering history'],
    motion: ['the body in motion', 'fitness gym workout calisthenics yoga running sport football basketball soccer tennis dance skate'],
    wild: ['the natural world', 'nature animal wildlife bird ocean mountain dog cat pet storm waterfall landscape'],
    timing: ['storytelling and timing', 'comedy sketch film movie animation meme prank funny gaming'],
    senses: ['craft and the senses', 'cooking food bbq street-food coffee recipe chef baking'],
    play: ['play and strategy', 'gaming gameplay chess puzzle esports indie game trailer'],
    visual: ['visual style', 'art design photography painting drawing fashion architecture'],
  };
  const BRANCH_DIRECTIONS = [
    ['Improvised worlds', 'People making something unexpected through movement, materials and live experimentation.', 'freestyle dance, kinetic sculpture, live painting, experimental animation', 'live painting performance; kinetic sculpture', 'improv rhythm technique'],
    ['Hands at work', 'Old trades up close: fire, glass, clay and leather shaped by hand.', 'blacksmithing, glassblowing, pottery wheel, leather craft', 'glassblowing process; blacksmith forging', 'making technique machines'],
    ['Edge of control', 'Athletes riding speed and balance where one mistake counts.', 'parkour, downhill skateboarding, freediving, wingsuit', 'parkour run; wingsuit flight', 'speed motion'],
    ['Tiny worlds', 'Miniatures, macro lenses and engineering at a small scale.', 'miniature building, macro photography, micro mechanics, diorama', 'miniature diorama build; macro insects', 'making curiosity visual'],
    ['Sound from anything', 'Music pulled out of objects, machines and places.', 'foley art, sound design, street percussion, found sound', 'foley artist; street drummer buckets', 'rhythm technique machines'],
    ['Nature engineers', 'How animals and plants solve hard problems.', 'animal behavior, biomimicry, bird nest building, ant colony', 'bird building nest; ant colony', 'wild curiosity machines'],
    ['Kitchen science', 'Food as chemistry: fermentation, heat and texture.', 'fermentation, molecular gastronomy, food science, chocolate tempering', 'fermentation at home; molecular gastronomy', 'senses curiosity technique'],
    ['Extreme places', 'Exploring oceans, caves, ice and volcanoes.', 'deep sea, cave diving, volcano, aurora', 'deep sea creatures; cave diving', 'curiosity wild speed'],
    ['Moves that tell stories', 'Dance, mime and physical comedy where timing is everything.', 'physical comedy, contemporary dance, mime, stunt choreography', 'physical comedy; stunt choreography', 'motion timing rhythm improv'],
    ['Machines reborn', 'Old tech brought back to life and explained.', 'vintage computers, mechanical watches, analog synths, engine rebuild', 'mechanical watch repair; vintage computer restoration', 'machines making technique'],
    ['Strategy and nerve', 'Games of skill where one decision changes everything.', 'chess, speedcubing, poker strategy, puzzle solving', 'speedcubing; chess blitz', 'play speed curiosity'],
    ['Things that fly', 'Flight without the airport: drones, kites, gliders and rockets.', 'fpv drone, paragliding, kitesurfing, model rockets', 'fpv drone flight; paragliding', 'speed machines wild'],
    ['Street canvas', 'Art made in public: murals, chalk and light.', 'street art, mural, chalk art, light painting', 'mural timelapse; light painting', 'visual improv technique'],
    ['Slow craft', 'Calm, careful making: calligraphy, bookbinding, embroidery.', 'calligraphy, bookbinding, embroidery, knitting', 'calligraphy; bookbinding', 'making technique visual'],
    ['Ride culture', 'Bikes, boards and the people who build and ride them.', 'bmx, mountain biking, custom motorcycles, surfing', 'bmx tricks; mountain biking', 'speed motion machines'],
    ['Behind the scenes', 'How films, games and shows get made.', 'practical effects, stop motion, filmmaking, game development', 'practical effects; stop motion', 'timing technique visual play'],
    ['Hidden cities', 'Architecture, city life and places most people never see.', 'architecture, urban exploration, abandoned places, city timelapse', 'urban exploration; abandoned places', 'visual curiosity'],
    ['Living wild', 'Bushcraft, off-grid builds and cooking outdoors.', 'bushcraft, off grid, wild camping, primitive technology', 'bushcraft; primitive technology', 'wild making senses'],
    ['Chain reactions', 'Marble runs, dominoes and clever contraptions.', 'rube goldberg, marble run, domino art, mechanical puzzle', 'rube goldberg machine; marble run', 'machines play making'],
    ['Animal athletes', 'Speed, agility and teamwork in the animal world.', 'dog agility, horse riding, sheepdog trial, cheetah', 'dog agility; sheepdog', 'wild motion speed'],
    // wide
    ['Big questions', 'Physics, philosophy and the edges of what we know.', 'quantum physics, cosmology, philosophy, consciousness', 'quantum physics explained; cosmology', 'curiosity timing'],
    ['How the world eats', 'Markets, farms and kitchens far from home.', 'street market, farming, regional cuisine, fishing boat', 'street market food; fishing boat life', 'senses wild'],
    ['Human feats', 'People doing things that should not be possible.', 'world record, free solo, memory champion, strongman', 'world record attempt; free solo climb', 'motion speed play'],
    ['Ancient echoes', 'Lost cities, old tools and the past dug back up.', 'archaeology, ancient history, lost civilization, ancient technology', 'archaeology dig; ancient technology', 'curiosity making visual'],
    ['Wild skies', 'Storm chasers, lightning and the sky at its loudest.', 'storm chasing, lightning, tornado, cloud timelapse', 'storm chasing; lightning slow motion', 'wild speed curiosity'],
    ['Almost the future', 'Prototypes, odd inventions and tech that is nearly here.', 'prototype, invention, exoskeleton, maglev', 'new invention prototype; exoskeleton', 'machines curiosity'],
    ['Wild sounds', 'Birds, whales and forests, recorded up close.', 'birdsong, whale song, field recording, nature sounds', 'field recording; whale song', 'rhythm wild'],
    // obscure
    ['Odd crafts', 'Hobbies you did not know existed.', 'competitive yoyo, sand art, lock picking, pen spinning', 'yoyo tricks; lock picking', 'technique play making'],
    ['Mushroom kingdom', 'Fungi, foraging and the network under the forest.', 'mushroom foraging, mycology, slime mold, lichen', 'mushroom foraging; slime mold', 'wild curiosity senses'],
    ['Slow gardens', 'Gardens grown with patience, often in miniature.', 'bonsai, terrarium, moss garden, kokedama', 'bonsai styling; terrarium build', 'making wild visual'],
    ['Living machines', 'Automata, clocks and machines that move as if alive.', 'automaton, clockwork, mechanical art, kinetic toy', 'automaton; clockwork mechanism', 'machines visual making'],
    ['Strange sports', 'Sports most people have never heard of.', 'sepak takraw, hurling, kabaddi, underwater hockey', 'sepak takraw; underwater hockey', 'motion play speed'],
    ['Forgotten tech', 'Machines from the past that still work.', 'steam engine, mechanical calculator, typewriter, telegraph', 'steam engine; mechanical calculator', 'machines curiosity making'],
    ['Colour hunters', 'Where colours come from: minerals, plants and labs.', 'natural dyes, pigment making, indigo dyeing, color theory', 'pigment making; natural dyes', 'visual technique curiosity'],
    ['Deep time', 'Fossils, rocks and a planet billions of years old.', 'fossils, geology, minerals, meteorites', 'fossil hunting; meteorite', 'curiosity wild'],
    ['Ropes and knots', 'Knots, rigging and rope work at sea and on rock.', 'knot tying, sailing, rigging, rock climbing', 'knot tying; sailing', 'making motion technique'],
    ['After dark', 'Places and life that wake up at night.', 'bioluminescence, astrophotography, night market, night fishing', 'bioluminescence; astrophotography', 'curiosity wild visual'],
    ['Talking hands', 'Cardistry, juggling, sleight of hand and sign language.', 'cardistry, juggling, sleight of hand, sign language', 'cardistry; juggling tricks', 'technique improv play'],
    ['Built fast, built big', 'Things built absurdly fast or absurdly big.', 'speed building, giant lego, house moving, tiny house', 'giant lego build; house moving', 'making machines'],
    ['Strange water', 'Ice, waves and water doing things it should not.', 'ice fishing, frozen lake, rogue wave, whirlpool', 'frozen lake sounds; rogue wave', 'wild curiosity speed'],
  ].map(([name, line, tags, searches, links]) => ({ name, line, tags: tags.split(', '), searches: searches.split('; '), links: links.split(' ') }));
  // The presets are the same directions, to start from: their tags replace More of.
  const TASTE_PRESETS = BRANCH_DIRECTIONS.map((d) => ({ name: d.name, typed: [...d.tags], line: d.line }));
  const stemWord = (w) => w.toLowerCase().replace(/(?<=\w{3})(?:es|s)$/, '');
  const tagWords = (t) => String(t).split(/[\s&/-]+/).map(stemWord).filter((w) => w.length > 2);
  const linkWords = Object.fromEntries(Object.entries(BRANCH_LINKS).map(([k, [, words]]) => [k, new Set(words.split(' ').flatMap(tagWords))]));
  // Your saved tags at their level, the session's learned tags (topTags: 1 = a Super Like) on the same scale.
  function branchMix(base, session = []) {
    const out = new Map(base.typed.map((w) => [w, base.levels[w] ?? 5]));
    for (const [w, v] of session) if (!base.lessWords.includes(w) && !out.has(w)) out.set(w, Math.min(10, Math.round(v * 5 * 10) / 10));
    return [...out].sort((x, y) => y[1] - x[1]);
  }
  const andList = (a) => (a.length > 2 ? `${a.slice(0, -1).join(', ')}, and ${a.at(-1)}` : a.join(a.some((x) => x.includes(' and ')) ? ', ' : ' and '));
  // The direction for this mix, skipping the ones in `tried` (all tried: start over).
  // The first is the best fit; Try another direction shuffles (`shuffle`, a 0..1 draw).
  function branchDirection(mix, tried = [], shuffle = null) {
    const strength = {};
    const via = {}; // link -> your tags that lit it
    for (const [w, weight] of mix) {
      const words = tagWords(w);
      for (const [k, set] of Object.entries(linkWords)) {
        if (!words.some((x) => set.has(x))) continue;
        strength[k] = (strength[k] || 0) + weight;
        (via[k] ||= []).push(w);
      }
    }
    const mine = new Set(mix.flatMap(([w]) => tagWords(w)));
    const open = BRANCH_DIRECTIONS.filter((d) => !tried.includes(d.name));
    const pool = open.length ? open : BRANCH_DIRECTIONS;
    let best = pool[0];
    let top = -Infinity;
    for (const d of pool) {
      const shared = d.tags.flatMap(tagWords).filter((x) => mine.has(x)).length;
      const score = d.links.reduce((s, k) => s + (strength[k] || 0), 0) - 6 * shared;
      if (score > top) { top = score; best = d; }
    }
    if (shuffle != null) best = pool[Math.min(pool.length - 1, Math.floor(shuffle * pool.length))];
    const lit = best.links.filter((k) => strength[k] > 0).sort((a, b) => strength[b] - strength[a]).slice(0, 3);
    const from = [...new Set(lit.flatMap((k) => via[k]))].slice(0, 3);
    return {
      name: best.name, line: best.line, tags: [...best.tags], searches: [...best.searches],
      connection: lit.length ? andList(lit.map((k) => BRANCH_LINKS[k][0])) : 'a fresh start', from,
      tried: open.length ? tried : [],
    };
  }
  // The branch as saved choices: its tags lead; your strongest linked saved tag
  // and your locked More of tags stay, lightly; Less words, hidden creators and
  // your mix stay as they are.
  function branchChoices(base, pick) {
    const anchor = pick.from.find((w) => base.typed.includes(w));
    const light = base.typed.filter((w) => (w === anchor || base.locked.includes(w)) && !pick.tags.includes(w));
    const typed = [...pick.tags, ...light];
    return savedShape({
      ...base, typed,
      levels: Object.fromEntries([...pick.tags.map((w, i) => [w, i < 2 ? 8 : 7]), ...light.map((w) => [w, 3])]),
      lessWords: base.lessWords.filter((w) => !typed.includes(w)),
      locked: base.locked.filter((w) => light.includes(w) || (base.lessWords.includes(w) && !typed.includes(w))),
    });
  }
  // </presets>
  let branchView = null; // the preview: { sig, pick, seen }; stays while you look at it
  // Session layers and saved choices (docs/TAILORED.md, "What is kept"):
  //  - inferred evidence (Super Likes, Less on a topic, likes, watching, ...)
  //    lives in sessionStorage: kept on refresh and viewer exit, gone when the
  //    tab or browser closes (or after 6 h untouched);
  //  - typed tags, Less words and hidden creators are your choices and stay
  //    in localStorage until you remove them or clear Tailored data.
  const tailored = {
    ready: false,
    on: () => settings.feed === 'tailored',
    init() {
      if (this.ready) return this.ensureSession();
      this.ready = true;
      const saved = readJSON(localStorage, TAILORED_KEY);
      this.activeProfile = profileName(saved?.profileName);
      this.profileSwitch = saved?.profileSwitch ?? null;
      const sess = readJSON(sessionStorage, SESSION_KEY);
      const live = sess?.v === 2 && (sess.profileSwitch ?? null) === this.profileSwitch &&
        Date.now() - (+sess.at || 0) < SESSION_IDLE;
      this.lastActivity = live ? +sess.at : Date.now();
      this.profile = XVSProfile.fromJSON(live ? sess.profile : null);
      this.seeded = new Set(live && Array.isArray(sess.seeded) ? sess.seeded.map(String).slice(-3000) : []); // signals counted this session
      // 1.0.37 kept a lasting profile; only its explicit choices carry over
      const old = saved && saved.v !== 2;
      const choices = savedShape(old ? { typed: (saved.tags ?? []).filter((t) => Array.isArray(t) && t[3] === 99).map((t) => t[0]), hidden: saved.profile?.hidden } : saved);
      this.base = old ? savedShape(null) : choices; // as last read from storage (merge base)
      this.typed = [...choices.typed];
      this.levels = new Map(Object.entries(choices.levels));
      this.lessWords = [...choices.lessWords]; // kept out of searches
      this.lessLevels = new Map(Object.entries(choices.lessLevels));
      this.locked = [...choices.locked];
      for (const c of choices.hidden) this.profile.hidden.add(c);
      this.hiddenNames = { ...choices.hiddenNames }; // creator id -> @handle
      this.prefs = { explore: choices.explore, bands: choices.bands, age: choices.age };
      this.corpus = XVSFeatures.corpus();
      for (const w of this.typed) XVSProfile.feedback(this.profile, this.tagRec(w), 'more', this.corpus, { saved: true, seed: true, words: [w] });
      this.applyLevels();
      for (const w of this.lessWords) XVSProfile.feedback(this.profile, this.tagRec(w), 'less-topic', this.corpus, { saved: true, seed: true });
      this.pool = new Map(); // post id -> { rec, result, entry, handle, src }
      this.shown = new Set(); // ids already put into X's feed
      this.shownMedia = new Set(); // their videos: the same video reposted by another account is a repeat
      this.notes = new Map(); // Optional reply text, scoped to this session.
      this.likedMedia = new Set(); // videos you liked on X: not served again, reposts included
      this.recent = []; // records last put into the feed
      this.skipped = new Set();
      this.lastLess = null;
      this.watching = null;
      this.served = 0; // slots filled this visit, so explore slots continue across pages
      this.longAt = 0;
      this.lenOut = false;
      this.dirty = false;
      this.stats = { pages: 0, relevantInPool: 0, relevantServed: 0 };
      this.why = new Map(); // post id -> 'x' (X's pick) | 'ranked'
      this.groups = null;
      this.communities = new Set(); // related Communities already searched this session
      this.auto = []; // auto search tags from the taste meter: [{ w, weight, since }]
      this.autoAt = 0;
      if (old) this.save();
    },
    // ----- Saved choices, shared by every x.com tab -----
    choicesNow() {
      return savedShape({ typed: this.typed, levels: Object.fromEntries(this.levels), lessWords: this.lessWords, lessLevels: Object.fromEntries(this.lessLevels), locked: this.locked, hidden: [...this.profile.hidden], hiddenNames: this.hiddenNames, ...this.prefs });
    },
    saveProfile(name) {
      name = profileName(name);
      if (!name) return 'Enter a profile name';
      if (name.toLowerCase() === BRANCH.toLowerCase()) return 'That name is taken';
      if (this.ready && this.branchState()) return this.saveBranch(name).error; // saving never ends a branch
      this.init();
      this.syncSaved();
      const list = savedProfiles();
      const index = list.findIndex((item) => item.name.toLowerCase() === name.toLowerCase());
      if (index === -1 && list.length >= TASTE_PROFILE_LIMIT) return 'Profile limit reached';
      const preset = index === -1 ? findPreset(name) : null; // your own copy of a preset: Revert brings the preset back
      const before = index === -1 ? (preset ? presetChoices(preset, this.choicesNow()) : null) : list[index].choices;
      const saved = { name: list[index]?.name ?? preset?.name ?? name, choices: this.choicesNow(), prev: before };
      if (before && JSON.stringify(before) === JSON.stringify(saved.choices)) saved.prev = list[index]?.prev ?? null; // nothing changed: keep the undo
      list[index === -1 ? list.length : index] = saved;
      const error = writeProfiles(list);
      if (!error) this.markActive(saved.name);
      return error;
    },
    // Revert: back to the previously saved choices, once (then nothing to revert).
    revertProfile(name) {
      const list = savedProfiles();
      const entry = list.find((item) => item.name === name);
      if (!entry) return 'Profile no longer exists';
      if (!entry.prev) return 'Nothing to revert';
      entry.choices = entry.prev;
      entry.prev = null;
      const error = writeProfiles(list);
      if (!error && name === this.activeProfile && !this.applyProfile(name)) return 'Couldn’t apply profile';
      return error;
    },
    // The saved profile or preset this taste came from, by name (no session reset).
    markActive(name) {
      this.syncSaved();
      const stored = readJSON(localStorage, TAILORED_KEY) ?? { v: 2, ...this.choicesNow() };
      try { localStorage.setItem(TAILORED_KEY, JSON.stringify({ ...stored, v: 2, profileName: name, profileSwitch: this.profileSwitch })); }
      catch { return; }
      this.activeProfile = name;
    },
    // Your profiles, then the presets you have no copy of.
    profileList() {
      const own = savedProfiles();
      return { own, presets: TASTE_PRESETS.filter((p) => !own.some((o) => o.name.toLowerCase() === p.name.toLowerCase())) };
    },
    // Has the taste moved on since the active profile was applied or saved?
    profileEdited() {
      const name = this.activeProfile;
      if (!name || !this.ready) return false;
      const now = this.choicesNow();
      if (name === BRANCH) return false; // a branch learns within itself
      const own = savedProfiles().find((item) => item.name === name);
      if (own) return JSON.stringify(own.choices) !== JSON.stringify(now);
      const preset = findPreset(name);
      if (!preset) return false;
      const want = presetChoices(preset, now);
      return JSON.stringify([want.typed, want.levels]) !== JSON.stringify([now.typed, now.levels]);
    },
    editProfile(from, to = '') {
      const list = savedProfiles();
      const index = list.findIndex((item) => item.name === from);
      if (index < 0) return 'Profile no longer exists';
      if (to && (to.toLowerCase() === BRANCH.toLowerCase() || list.some((item, i) => i !== index && item.name.toLowerCase() === to.toLowerCase()))) return 'That profile name is already in use';
      const previous = JSON.stringify(list);
      if (to) list[index].name = to;
      else list.splice(index, 1);
      const stored = readJSON(localStorage, TAILORED_KEY);
      try {
        localStorage.setItem(TASTE_PROFILES_KEY, JSON.stringify(list));
        if (stored?.profileName === from) {
          try { localStorage.setItem(TAILORED_KEY, JSON.stringify({ ...stored, profileName: to })); }
          catch (error) { localStorage.setItem(TASTE_PROFILES_KEY, previous); throw error; }
        }
      } catch { return 'Couldn’t change profile'; }
      this.syncSaved();
      return '';
    },
    // Taste branching (see <presets>). The preview is worked out from your
    // taste and session; it stays put while you look at it (every redraw
    // within 20 s keeps it) and changes when you come back after your top
    // interests moved, or when you ask for another direction.
    branchPreview(another = false) {
      if (!this.ready) return null;
      const on = this.branchState();
      if (on) return on; // stable once on: its theme and tags never change
      const mix = branchMix(this.choicesNow(), this.topTags(12));
      const sig = mix.slice(0, 3).map(([w]) => w).sort().join('|');
      const v = branchView;
      const now = Date.now();
      if (another || !v || (v.sig !== sig && now - v.seen > 20000)) {
        const pick = branchDirection(mix, another && v ? [...v.pick.tried, v.pick.name] : [], another ? Math.random() : null);
        branchView = { sig, pick, seen: now };
        if (another) debugLog('branch preview', 'another');
      } else v.seen = now;
      return branchView.pick;
    },
    // The branch on now (this browser), or null. A profile applied elsewhere ends it.
    branchState() {
      const b = readJSON(localStorage, BRANCH_KEY);
      if (b?.v !== 1) return null;
      if (this.ready && this.activeProfile !== BRANCH) {
        try { localStorage.removeItem(BRANCH_KEY); sessionStorage.removeItem(BRANCH_SESSION_KEY); } catch { /* storage unavailable */ }
        return null;
      }
      return b;
    },
    // Try this branch: your saved choices (and this tab's session) are put
    // aside untouched; the branch starts its own session.
    applyBranch() {
      this.init();
      this.syncSaved();
      if (!this.on() || this.branchState()) return null;
      const pick = this.branchPreview();
      this.save(); // this tab's session as it is now
      let original = null;
      let session = null;
      try { original = localStorage.getItem(TAILORED_KEY); session = sessionStorage.getItem(SESSION_KEY); } catch { /* storage unavailable */ }
      const choices = branchChoices(this.choicesNow(), pick);
      try {
        localStorage.setItem(BRANCH_KEY, JSON.stringify({ v: 1, name: pick.name, line: pick.line, tags: pick.tags, searches: pick.searches, connection: pick.connection, from: pick.from, original }));
        localStorage.setItem(TAILORED_KEY, JSON.stringify({ v: 2, ...choices, profileName: BRANCH, profileSwitch: crypto.randomUUID() }));
      } catch {
        try { localStorage.removeItem(BRANCH_KEY); } catch { /* storage unavailable */ }
        return null;
      }
      try { if (session) sessionStorage.setItem(BRANCH_SESSION_KEY, session); } catch { /* no room: your saved choices still come back */ }
      debugLog('branch on', pick.name);
      this.forget(true);
      for (const q of pick.searches) xSearch.forTopic(q, `branch:${q}`, true);
      return pick;
    },
    // Return to original taste: your saved choices and this tab's session as
    // they were, without anything the branch learned or changed.
    leaveBranch() {
      const b = this.branchState();
      if (!b) return false;
      let session = null;
      try { session = sessionStorage.getItem(BRANCH_SESSION_KEY); } catch { /* storage unavailable */ }
      try {
        if (b.original) localStorage.setItem(TAILORED_KEY, b.original);
        else localStorage.removeItem(TAILORED_KEY);
        localStorage.removeItem(BRANCH_KEY);
      } catch { return false; }
      try {
        sessionStorage.removeItem(BRANCH_SESSION_KEY);
        if (session) sessionStorage.setItem(SESSION_KEY, session);
        else sessionStorage.removeItem(SESSION_KEY);
      } catch { /* storage unavailable */ }
      debugLog('branch off');
      this.forget(true, true);
      return true;
    },
    // Save as Taste profile: the branch's own choices (tags and settings, never
    // what the session inferred) under a name of their own; your original and
    // the active taste stay as they are.
    saveBranch(name = '') {
      this.init();
      const b = this.branchState();
      const pick = b ?? this.branchPreview();
      if (!pick) return { error: 'Nothing to save' };
      const choices = b ? this.choicesNow() : branchChoices(this.choicesNow(), pick);
      const list = savedProfiles();
      const want = profileName(name) || pick.name;
      const index = list.findIndex((item) => item.name.toLowerCase() === want.toLowerCase());
      let to = want;
      if (!name) for (let i = 2; list.some((item) => item.name.toLowerCase() === to.toLowerCase()); i++) to = `${want} ${i}`;
      if ((name ? index === -1 : true) && list.length >= TASTE_PROFILE_LIMIT) return { error: 'Profile limit reached' };
      if (name && index !== -1) list[index] = { name: list[index].name, choices, prev: list[index].choices };
      else list.push({ name: to, choices });
      return { error: writeProfiles(list), name: to };
    },
    // Locked More of tags that switching to this profile would replace (asked first).
    locksLost(name) {
      if (!this.ready) return [];
      if (this.branchState()) return []; // from a branch, a switch starts from your original taste
      const now = this.choicesNow();
      const preset = findPreset(name);
      const own = savedProfiles().find((item) => item.name === name);
      const to = own?.choices ?? (preset ? presetChoices(preset, now) : null);
      return to ? locksLost(now, to) : [];
    },
    applyProfile(name) {
      this.init();
      if (this.branchState() && !this.leaveBranch()) return false; // a switch from a branch starts from your original taste
      this.syncSaved();
      const preset = findPreset(name);
      const entry = savedProfiles().find((item) => item.name === name) ??
        (preset && preset.name === name ? { name, choices: presetChoices(preset, this.choicesNow()) } : null);
      if (!entry || !this.on()) return false;
      try {
        localStorage.setItem(TAILORED_KEY, JSON.stringify({
          v: 2, ...entry.choices, profileName: entry.name, profileSwitch: crypto.randomUUID(),
        }));
      } catch { return false; }
      debugLog('profile applied', preset && !savedProfiles().some((item) => item.name === name) ? `preset ${name}` : 'own');
      this.forget(true);
      return true;
    },
    // Merge this tab's changes into storage, then take on the other tabs' changes.
    syncSaved() {
      if (!this.ready) return;
      const stored = readJSON(localStorage, TAILORED_KEY);
      if ((stored?.profileSwitch ?? null) !== this.profileSwitch) { this.forget(true); return; }
      this.activeProfile = profileName(stored?.profileName);
      const theirs = savedShape(stored);
      const merged = mergeSaved(this.base, this.choicesNow(), theirs);
      if (JSON.stringify(merged) !== JSON.stringify(theirs)) {
        try {
          localStorage.setItem(TAILORED_KEY, JSON.stringify({
            v: 2, ...merged, profileName: this.activeProfile, profileSwitch: this.profileSwitch,
          }));
        } catch { /* storage unavailable */ }
      }
      this.base = merged;
      this.applySaved(merged);
    },
    // Bring the engine in line with saved choices (another tab's edits included).
    applySaved(c) {
      const gone = (a, b) => a.filter((x) => !b.includes(x));
      for (const w of gone(this.typed, c.typed)) { XVSProfile.remove(this.profile, `tag:${w}`); xSearch.drop(`tag:${w}`); }
      for (const w of gone(this.lessWords, c.lessWords)) XVSProfile.remove(this.profile, `tag:${w}`);
      for (const w of gone(c.typed, this.typed)) XVSProfile.feedback(this.profile, this.tagRec(w), 'more', this.corpus, { saved: true, seed: true, words: [w] });
      for (const w of gone(c.lessWords, this.lessWords)) XVSProfile.feedback(this.profile, this.tagRec(w), 'less-topic', this.corpus, { saved: true, seed: true });
      const hidden = [...this.profile.hidden];
      for (const id of gone(hidden, c.hidden)) XVSProfile.unhide(this.profile, id);
      for (const id of gone(c.hidden, hidden)) XVSProfile.feedback(this.profile, { creator: id }, 'less-creator', this.corpus);
      this.typed = [...c.typed]; // copies: never share arrays with the merge base
      this.lessWords = [...c.lessWords];
      this.levels = new Map(Object.entries(c.levels));
      this.lessLevels = new Map(Object.entries(c.lessLevels));
      this.locked = [...c.locked];
      this.hiddenNames = { ...c.hiddenNames };
      this.prefs = { explore: c.explore, bands: c.bands, age: c.age };
      this.applyLevels();
    },
    // Familiar <-> New, Length, Age (Algorithm manager).
    setPref(k, v) {
      this.init();
      this.prefs = savedShape({ ...this.prefs, [k]: v });
      this.prefs = { explore: this.prefs.explore, bands: this.prefs.bands, age: this.prefs.age };
      if (!(this.prefs.bands & LONG_BANDS)) xSearch.drop('long'); else if (k === 'bands') { this.longAt = 0; this.huntLong(); }
      if (k === 'explore' && this.prefs.explore === 0) { this.autoAt = 0; this.autoSearch(); } // Your taste's own list fills from your searches
      this.save();
    },
    // Long-video search (beta), at most every 5 min while 10-30 min or 30+ min
    // is picked and few such clips are waiting.
    huntLong() {
      if (!(this.prefs.bands & LONG_BANDS) || Date.now() - (this.longAt || 0) < 3e5) return;
      this.longAt = Date.now();
      const tags = this.topTags(3).map(([w]) => (w.includes(' ') ? `"${w}"` : w));
      xSearch.drop('long');
      xSearch.forTopic(`${tags.length ? `(${tags.join(' OR ')}) ` : ''}(${LONG_WORDS}) filter:videos`, 'long', false, 0.8);
    },
    // Start this tab's session over now; saved choices stay.
    resetSession() {
      this.init();
      this.lastActivity = 0;
      this.ensureSession();
    },
    // Why the clip on screen is here: the tags it matches (an array, shown as
    // More of chips), else a line in plain words.
    reason(id) {
      if (!this.ready || !id) return '';
      const why = this.why.get(id);
      if (why === 'x') return 'Picked by {X} to keep things fresh'; // {X}: X's logo in the Taste box
      const it = this.pool.get(id);
      const mine = new Set(this.topTags(32).map(([w]) => w));
      const hits = [...new Set(this.tagWords(it?.src).map((w) => w.replace(/^#/, '')))].filter((w) => mine.has(w)).slice(0, 3);
      if (hits.length) return hits;
      if (why === 'ranked' && it && this.groups) {
        const s = XVSRank.score(XVSRank.context(this.profile, this.corpus, Date.now(), 12, undefined, { bands: effectiveBands(this.prefs.bands), age: this.prefs.age }, this.groups), it.rec);
        if (s.creatorTopic > s.direct && s.creatorTopic >= s.communityTopic) return 'This creator often posts what you like';
        if (s.communityTopic > s.direct) return 'Its Community often posts what you like';
      }
      if (why === 'replay') return 'From your list again, while searching for more';
      if (why === 'ranked') return 'Matches your preferences';
      return 'Order from {X} until Tailored learns your taste';
    },
    // Expire an open tab too, preserving saved choices and server wait times.
    ensureSession() {
      if (!this.ready || Date.now() - this.lastActivity < SESSION_IDLE) return;
      const hidden = this.profile.hidden;
      this.profile = XVSProfile.create();
      this.profile.hidden = hidden;
      for (const w of this.typed) XVSProfile.feedback(this.profile, this.tagRec(w), 'more', this.corpus, { saved: true, seed: true, words: [w] });
      this.applyLevels();
      for (const w of this.lessWords) XVSProfile.feedback(this.profile, this.tagRec(w), 'less-topic', this.corpus, { saved: true, seed: true });
      this.seeded.clear();
      this.watching = null;
      this.lastLess = null;
      this.skipped.clear();
      this.recent = [];
      for (const e of [...xSearch.d.queue]) for (const owner of [...e.owners]) xSearch.drop(owner);
      this.lastActivity = Date.now();
      this.save();
    },
    save() {
      this.ensureSession();
      this.syncSaved();
      try {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify({ v: 2, profileSwitch: this.profileSwitch, at: this.lastActivity, profile: XVSProfile.toJSON(this.profile), seeded: [...this.seeded].slice(-3000) }));
      } catch { /* storage unavailable */ }
      try { ui.refreshTaste(); } catch { /* the UI isn't built yet (posts seeded at start) */ }
    },
    // Clear Tailored data: saved choices, Mix, search queue and timing, and
    // what this tab learned. Other tabs see the saved choices go (storage
    // event) and forget their session too (forget()). A wait X asked for is
    // X's rule, not your data, so it still holds.
    clear() {
      this.init();
      this.syncSaved();
      try { localStorage.removeItem(TAILORED_KEY); } catch { /* storage unavailable */ }
      try { localStorage.removeItem(GATE_KEY); } catch { /* storage unavailable */ }
      try { localStorage.removeItem(BRANCH_KEY); sessionStorage.removeItem(BRANCH_SESSION_KEY); } catch { /* storage unavailable */ }
      this.forget();
      return true;
    },
    forget(keepQueue = false, keepSession = false) {
      const { shown, shownMedia, why } = this;
      if (!keepSession) try { sessionStorage.removeItem(SESSION_KEY); } catch { /* storage unavailable */ }
      const { last, blockedUntil } = xSearch.d;
      xSearch.reset();
      xSearch.gateIn();
      if (blockedUntil > xSearch.d.blockedUntil) {
        xSearch.d.blockedUntil = blockedUntil;
        xSearch.d.last = Math.max(xSearch.d.last, last);
        xSearch.gateOut();
      }
      this.ready = false;
      this.init();
      // The browser already has these clips queued. Keep their repeat and source
      // labels while discarding the previous profile's candidate pool and evidence.
      if (keepQueue && shown) Object.assign(this, { shown, shownMedia, why });
      try { ui.refreshTaste(); } catch { /* the UI isn't built yet */ }
    },
    failed: false,
    fail(e) {
      if (this.failed) return;
      this.failed = true;
      toast('Tailored: X’s feed changed, playing X’s order', e?.message ?? String(e));
    },
    // A GraphQL tweet result -> engine post, or null when it has no video.
    post(result) {
      const t = result?.__typename === 'TweetWithVisibilityResults' ? result.tweet : result;
      const l = t?.legacy;
      if (!t?.rest_id || !l || !(l.extended_entities?.media ?? []).some((m) => m?.type === 'video')) return null;
      const u = t.core?.user_results?.result;
      return {
        id: t.rest_id,
        creator: u?.rest_id ?? l.user_id_str ?? '',
        handle: u?.core?.screen_name ?? u?.legacy?.screen_name ?? '',
        text: t.note_tweet?.note_tweet_results?.result?.text ?? l.full_text ?? '',
        hashtags: (l.entities?.hashtags ?? []).map((h) => h?.text).filter(Boolean),
        mentions: (l.entities?.user_mentions ?? []).map((m) => m?.screen_name).filter(Boolean),
        bio: u?.legacy?.description ?? u?.profile_bio?.description ?? '',
        lang: l.lang ?? '',
        createdAt: Date.parse(l.created_at) || 0,
        liked: !!l.favorited,
        bookmarked: !!l.bookmarked,
        reposted: !!l.retweeted,
        form: formOf(l.extended_entities?.media),
        // social context and engagement (reco/features.js): learned and ranked on
        follows: !!(u?.relationship_perspectives?.following ?? u?.legacy?.following),
        community: String(t.community_results?.result?.rest_id ?? t.author_community_relationship?.community_results?.result?.rest_id ?? ''),
        likes: +l.favorite_count || 0, reposts: (+l.retweet_count || 0) + (+l.quote_count || 0), replies: +l.reply_count || 0,
      };
    },
    add(result, entry) {
      const p = this.post(result);
      if (!p) return null;
      let item = this.pool.get(p.id);
      if (!item) {
        const rec = XVSFeatures.extract(p);
        XVSFeatures.addToCorpus(this.corpus, rec);
        item = { rec, result, entry: null, handle: p.handle, src: { text: p.text, hashtags: p.hashtags }, media: this.mediaOf(result), liked: p.liked, post: p };
        this.pool.set(p.id, item);
        if (this.pool.size > POOL_MAX) this.pool.delete(this.pool.keys().next().value);
      } else if (entry) { this.pool.delete(p.id); this.pool.set(p.id, item); } // on this page again: newest, so the page's own adds never evict it
      if (entry) item.entry = entry;
      if (p.liked) { item.liked = true; for (const m of item.media) this.likedMedia.add(m); }
      // posts you already liked, bookmarked or reposted on X count, once per session
      for (const [on, kind] of [[p.liked, 'like'], [p.bookmarked, 'bookmark'], [p.reposted, 'repost']]) {
        if (on && this.mark(kind, p.id)) {
          XVSProfile.feedback(this.profile, item.rec, kind, this.corpus, { words: this.tagWords(item.src) });
          this.dirty = true;
        }
      }
      return item;
    },
    // A post's video ids, and a reposted original's (the same video posted again keeps its id).
    mediaOf(result) {
      const r = result?.tweet ?? result;
      const orig = r?.legacy?.retweeted_status_result?.result;
      return [r, orig?.tweet ?? orig].flatMap((x) => x?.legacy?.extended_entities?.media ?? []).filter((m) => m?.type === 'video').map((m) => String(m.id_str ?? m.media_key ?? '')).filter(Boolean);
    },
    // Not served again: posts already shown, the same video under another post,
    // and videos you liked on X (they stay in the pool as evidence of your taste).
    // Posts in a search answer of yours: marked as your own list.
    claim(json) {
      const walk = (o, depth) => {
        if (!o || typeof o !== 'object' || depth > 40) return;
        if (o.__typename === 'Tweet' && o.rest_id) { const it = this.pool.get(String(o.rest_id)); if (it) it.mine = true; }
        for (const k in o) walk(o[k], depth + 1);
      };
      walk(json, 0);
    },
    servable(it) { return !this.shown.has(it.rec.id) && !it.liked && !(it.media ?? []).some((m) => this.shownMedia.has(m) || this.likedMedia.has(m)); },
    // Any other GraphQL response: collect its video posts.
    capture(json) {
      this.init();
      // A reply you posted (X's CreateTweet answer): weighs like a repost on the post you answered.
      const made = json?.data?.create_tweet?.tweet_results?.result;
      const to = (made?.tweet ?? made)?.legacy?.in_reply_to_status_id_str;
      if (to) this.replied(String(to), (made?.tweet ?? made)?.legacy?.full_text);
      const walk = (o, depth) => {
        if (!o || typeof o !== 'object' || depth > 40) return;
        if (o.__typename === 'Tweet' && o.rest_id && o.legacy) this.add(o);
        for (const k in o) walk(o[k], depth + 1);
      };
      walk(json, 0);
      if (this.dirty) { this.dirty = false; this.save(); }
    },
    // A feed page: rank its posts with the pool, drop hidden creators, and
    // give the chosen posts the page's sortIndex values in our order (X plays
    // a page by sortIndex).
    rewrite(json) {
      this.init();
      const pin = location.pathname.match(statusPath)?.[2];
      if (pin) this.shown.add(pin);
      const lists = [];
      const find = (o, depth) => {
        if (!o || typeof o !== 'object' || depth > 12) return;
        if (Array.isArray(o.entries) && o.entries.some((e) => e?.entryId)) lists.push(o.entries);
        for (const k in o) if (k !== 'entries') find(o[k], depth + 1);
      };
      find(json, 0);
      const bigDesc = (a, b) => (BigInt(b.sortIndex) > BigInt(a.sortIndex) ? 1 : BigInt(b.sortIndex) < BigInt(a.sortIndex) ? -1 : 0);
      for (const entries of lists) {
        const page = [];
        for (const e of entries) {
          if (!/^tweet-\d+$/.test(e?.entryId ?? '') || e.entryId === `tweet-${pin}`) continue;
          const item = this.add(e.content?.itemContent?.tweet_results?.result, e);
          if (item) page.push(e);
        }
        if (!page.length) continue;
        page.sort(bigDesc); // X's order
        const vals = page.map((e) => e.sortIndex);
        const template = JSON.parse(JSON.stringify(page[0]));
        for (const item of this.pool.values()) item.rec.xRank = Infinity;
        page.forEach((e, i) => { this.pool.get(e.entryId.slice(6)).rec.xRank = i; });
        // Your taste, far stop: only clips your own searches found, never X's picks.
        // When they run out, your earlier finds come back shuffled while searching continues.
        const own = this.prefs.explore === 0;
        const mine = own ? [...this.pool.values()].filter((it) => it.mine && it.rec.id !== pin) : [];
        let servable = [...this.pool.values()].filter((it) => this.servable(it) && (!own || it.mine)).map((it) => it.rec);
        let replay = false;
        if (own && !servable.length && mine.length) {
          const recent = new Set(this.recent.slice(-Math.min(10, mine.length >> 1)).map((r) => r.id));
          servable = mine.filter((it) => !it.liked && !recent.has(it.rec.id)).map((it) => it.rec);
          replay = servable.length > 0;
        }
        if (own && !mine.length && !this.ownEmpty) { ui.noteTaste(); toast('Nothing on your list yet · add a tag under More of', '', 'tailored'); }
        this.ownEmpty = own && !mine.length;
        if (replay && !this.ownReplay) toast('Replaying your list · searching for more', '', 'repeat');
        this.ownReplay = replay;
        // Clip length: only the lengths you chose; when none is left, only the
        // nearest length that has clips (never any length), and you are told once.
        const { recs: candidates, nearest } = XVSRank.byLength(servable, effectiveBands(this.prefs.bands));
        if (nearest && !this.lenOut) toast('Reassessing', '', 'brain');
        this.lenOut = nearest;
        if (nearest || candidates.filter((r) => r.dur >= 6e5).length < 3) this.huntLong();
        if (!candidates.length) continue; // nothing new to serve: X's page stays as it is (an empty page would stop X paging)
        // what creators and Communities usually post, from their clips in the pool (reco/infer.js)
        const groups = (this.groups = XVSInfer.build([...this.pool.values()].map((it) => it.rec), this.corpus, this.profile.hidden));
        // Only your list: one clip per page, so the next one is picked by your strongest tags right after each swipe
        const slots = own ? 1 : Math.min(page.length, SHORT_PAGE);
        const { order, explore } = XVSCompose.compose({
          candidates, recent: this.recent, shown: replay ? new Set() : this.shown, profile: this.profile, corpus: this.corpus,
          now: Date.now(), pageSize: page.length, slots, offset: this.served,
          opts: { ...XVSCompose.OPTS, ...exploreOpts(this.prefs.explore), own }, prefs: { bands: effectiveBands(this.prefs.bands), age: this.prefs.age }, groups,
        });
        this.searchCommunity(groups);
        order.forEach((r, i) => this.why.set(r.id, explore?.[i] ? 'x' : replay ? 'replay' : 'ranked'));
        if (this.why.size > 600) this.why = new Map([...this.why].slice(-300));
        // Scarcity vs ranking: how many close matches the pool held, and how
        // many of them were served (counts only, no post text or ids).
        const ctx = XVSRank.context(this.profile, this.corpus, Date.now(), page.length);
        const close = (r) => XVSRank.score(ctx, r).sim >= 0.3;
        const inPool = ctx.nLiked ? candidates.filter(close).length : 0;
        const served = ctx.nLiked ? order.filter(close).length : 0;
        this.stats.pages++;
        this.stats.relevantInPool = inPool;
        this.stats.relevantServed += served;
        debugLog('Tailored page', {
          fromX: page.length, fromCache: order.filter((r) => !Number.isFinite(r.xRank)).length, pool: this.pool.size,
          closeInPool: inPool, closeServed: served, slots: order.length, explicit: this.profile.feedbacks, passive: this.profile.likes,
        });
        for (const e of page) entries.splice(entries.indexOf(e), 1);
        order.forEach((rec, i) => {
          const it = this.pool.get(rec.id);
          const e = it.entry ?? {
            ...template,
            entryId: `tweet-${rec.id}`,
            content: { ...template.content, itemContent: { ...template.content.itemContent, tweet_results: { result: it.result } } },
          };
          e.sortIndex = vals[i];
          entries.push(e);
          this.shown.add(rec.id);
          for (const m of it.media ?? []) this.shownMedia.add(m);
          this.recent.push(rec);
          this.served++;
        });
        this.recent = this.recent.slice(-20);
      }
      if (!onboard.blocking()) { this.autoSearch(); xSearch.refill(); } // no discovery behind the onboarding chooser or tour
      if (this.dirty) { this.dirty = false; this.save(); }
      return json;
    },
    // The post on screen, from the pool or X's state.
    current() {
      this.init();
      this.lastActivity = Date.now();
      const id = currentTweetId();
      return id ? this.item(id) : null;
    },
    item(id) {
      let it = this.pool.get(id);
      if (!it) {
        const t = getState()?.entities?.tweets?.entities?.[id];
        if (!t) return null;
        const src = {
          form: formOf(t.extended_entities?.media),
          text: t.full_text ?? t.text ?? '', hashtags: (t.entities?.hashtags ?? []).map((h) => h?.text).filter(Boolean),
          mentions: (t.entities?.user_mentions ?? []).map((m) => m?.screen_name).filter(Boolean),
          bio: getState()?.entities?.users?.entities?.[t.user]?.description ?? '',
        };
        const rec = XVSFeatures.extract({
          id, creator: t.user ?? t.user_id_str ?? '', ...src, lang: t.lang, createdAt: Date.parse(t.created_at) || 0,
        });
        XVSFeatures.addToCorpus(this.corpus, rec);
        it = { rec, result: null, entry: null, handle: '', src, post: { id, creator: rec.creator, ...src, lang: t.lang, createdAt: rec.createdAt } };
        this.pool.set(id, it);
      }
      it.handle ||= postAuthor(id).user ?? '';
      return it;
    },
    // A Super Like is pressed for the visit it was given in: back on the same
    // clip later it is charged again, and a new one adds to the first.
    visitMore: null,
    visitNudge: null,
    newVisit() { this.visitMore = this.visitNudge = null; },
    isNudged(id) { return this.ready && this.visitNudge === String(id) && !!this.profile.posts.get(String(id))?.ev['like-plus']; },
    // Nudge works like Super Like: one per visit, pressed again in the same
    // visit it is taken back, charged again on the next visit (adds a bit).
    nudge() {
      const it = this.current();
      if (!it) return toast('Couldn’t tell which video is on screen');
      const id = String(it.rec.id);
      const undo = this.isNudged(id);
      const again = !undo && !!this.profile.posts.get(id)?.ev['like-plus'];
      XVSProfile.feedback(this.profile, it.rec, undo ? 'like-plus-undo' : 'like-plus', this.corpus, { words: this.tagWords(it.src), stack: true });
      this.visitNudge = undo ? null : id;
      this.save();
      toast(undo ? 'Taken back' : again ? 'Nudged again · a bit more' : 'Nudged', '', 'tailored');
    },
    isMarked(id) { return this.ready && this.visitMore === String(id) && this.profile.posts.get(String(id))?.explicit === 'more'; },
    // How you watch, as weak evidence (reco/watch.js): qualified playback only,
    // judged once when you move to another clip or leave the viewer.
    watch() {
      this.ensureSession();
      if (!this.ready || feedNow() !== 'tailored' || !inViewer() || settings.off) return this.finish('exit');
      if (!document.hidden) this.lastActivity = Date.now();
      const id = currentTweetId();
      if (this.watching && this.watching.id !== id) this.finish('swipe');
      if (!id) return;
      const w = (this.watching ||= XVSWatch.start(id));
      if (commentsOpen && !w.comments) { w.comments = true; this.acted('comments'); } // comments opened on this clip
      const v = currentVideo();
      XVSWatch.step(w, v
        ? { now: performance.now(), ct: v.currentTime, dur: v.duration, rate: v.playbackRate, paused: v.paused || v.ended, seeking: v.seeking, ready: v.readyState >= 3, hidden: document.hidden, visible: true }
        : { now: performance.now(), visible: false });
    },
    // A seek made with our controls (wheel, arrows, progress bar).
    userSeek(from, to) { if (this.watching) XVSWatch.userSeek(this.watching, from, to); },
    finish(how) {
      this.ensureSession();
      const w = this.watching;
      this.watching = null;
      if (!w || !this.ready) return;
      const j = XVSWatch.judge(w, how);
      const it = this.pool.get(w.id);
      const e = this.profile.posts.get(w.id);
      if (!j || !it || e?.explicit || this.skipped.has(w.id) || this.lastLess?.rec.id === w.id) return; // explicit wins
      if (j.kind === 'skip' && e) return; // a quick exit never cancels what you did on the post
      XVSProfile.feedback(this.profile, it.rec, j.kind, this.corpus, { scale: j.scale, words: this.tagWords(it.src) });
      this.save();
    },
    // ----- Taste tags (the Taste box) -----
    // Readable words for a post: up to 2 hashtags (kept with #) and its 3 topic words.
    tagWords(src) {
      if (!src) return [];
      const tags = (src.hashtags ?? []).slice(0, 2).map((h) => `#${String(h).toLowerCase()}`);
      return [...new Set([...tags, ...this.topicWords(src, 3)])];
    },
    applyLevels() {
      this.profile.levels = new Map();
      this.profile.lessLevels = new Map();
      for (const [word, level] of this.levels) {
        for (const slot of this.tagRec(word).slots) this.profile.levels.set(slot, level);
      }
      for (const [word, level] of this.lessLevels) {
        for (const slot of this.tagRec(word).slots) this.profile.lessLevels.set(slot, level);
      }
      this.profile._view = null;
    },
    // A Less word's strength, 1-10 (as More tags).
    adjustLess(word, level) {
      this.init();
      if (this.locked.includes(word)) return;
      this.lastActivity = Date.now();
      if (!this.lessWords.includes(word)) return;
      this.lessLevels.set(word, clamp(level, 1, 10));
      this.applyLevels();
      this.save();
    },
    // At capacity replace the oldest unlocked entry; keep all locked tags.
    withTag(list, word, limit) {
      if (list.includes(word)) return list;
      if (list.length < limit) return [...list, word];
      const i = list.findIndex((tag) => !this.locked.includes(tag));
      return i < 0 ? list : [...list.slice(0, i), ...list.slice(i + 1), word];
    },
    // A locked tag keeps its place in the list (locked first, in the order you locked them).
    toggleLock(word, kind) {
      this.init();
      if (this.locked.includes(word)) this.locked = this.locked.filter((w) => w !== word);
      else {
        if (kind === 'more' && !this.levels.has(word)) this.adjustTag(word, clamp(Math.round((this.topTags(80).find(([w]) => w === word)?.[1] ?? 1) * 5), 1, 10)); // a learned tag becomes yours
        if (this.typed.includes(word) || this.lessWords.includes(word)) this.locked = [...this.locked, word];
      }
      this.save();
    },
    adjustTag(word, level) {
      this.init();
      if (this.locked.includes(word)) return;
      this.lastActivity = Date.now();
      this.typed = this.withTag(this.typed, word, 40);
      if (!this.typed.includes(word)) return;
      this.levels.set(word, clamp(level, 1, 10));
      for (const key of this.levels.keys()) if (!this.typed.includes(key)) this.levels.delete(key);
      const rec = this.tagRec(word);
      XVSProfile.unmute(this.profile, this.tagSlots(word));
      XVSProfile.feedback(this.profile, rec, 'more', this.corpus, { saved: true, words: [word] });
      this.applyLevels();
      this.save();
    },
    topTags(n) {
      const slot = (w) => XVSFeatures.hash(w) & (XVSFeatures.DIM - 1);
      const out = new Map();
      for (const [raw, [v, posts]] of XVSProfile.tags(this.profile)) {
        const w = raw.replace(/^#/, '');
        // a word from a single clip is often filler: shown once two clips agree (hashtags and typed tags always)
        const mine = this.typed.includes(w); // whatever you add is on the list, filler word or not
        if (!mine && ((posts < 2 && !raw.startsWith('#')) || SEARCH_STOP.has(w) || this.lessWords.includes(w) || this.profile.muted.has(slot(w)))) continue;
        out.set(w, (out.get(w) || 0) + v);
      }
      for (const w of this.typed) if (!out.has(w)) out.set(w, 0.2); // a word the features drop still shows
      for (const [w, level] of this.levels) out.set(w, level / 5);
      return [...out].filter(([, v]) => v > 0.05).sort((a, b) => b[1] - a[1]).slice(0, n);
    },
    // A typed tag as an engine record: the word as text and as a hashtag.
    tagRec(w) { return XVSFeatures.extract({ id: `tag:${w}`, creator: '', text: w, hashtags: [w] }); },
    // The tag's feature slots plus the whole word's own slot (what topTags checks): a CJK word
    // is split into pieces by the features, so muting only those left it on the list.
    tagSlots(w) { return [...new Set([...this.tagRec(w).slots, XVSFeatures.hash(w) & (XVSFeatures.DIM - 1)])]; },
    cleanTag(w) { return String(w ?? '').trim().toLowerCase().replace(/^[#@]+/, '').replace(/\s+/g, ' ').slice(0, 40); },
    addMore(raw) {
      const w = this.cleanTag(raw);
      if (!w) return;
      this.init();
      if (this.locked.includes(w)) return;
      this.lastActivity = Date.now();
      this.removeLess(w, true);
      XVSProfile.unmute(this.profile, this.tagSlots(w));
      this.typed = this.withTag(this.typed, w, 40);
      if (!this.typed.includes(w)) return;
      XVSProfile.feedback(this.profile, this.tagRec(w), 'more', this.corpus, { saved: true, words: [w] });
      this.save();
      xSearch.forTopic(`${w} filter:videos`, `tag:${w}`, true);
    },
    removeMore(w) {
      this.init();
      if (this.locked.includes(w)) return;
      this.lastActivity = Date.now();
      this.locked = this.locked.filter((x) => x !== w);
      if (this.typed.includes(w)) {
        this.typed = this.typed.filter((x) => x !== w);
        this.levels.delete(w);
        this.applyLevels();
        XVSProfile.remove(this.profile, `tag:${w}`);
        xSearch.drop(`tag:${w}`);
      } else XVSProfile.mute(this.profile, this.tagSlots(w)); // a learned word: off for this session
      xSearch.dropWord(w);
      this.autoAt = 0;
      this.save();
    },
    addLess(raw) {
      const w = this.cleanTag(raw);
      if (!w) return;
      this.init();
      if (this.locked.includes(w)) return;
      this.lastActivity = Date.now();
      if (this.typed.includes(w)) this.removeMore(w);
      this.lessWords = this.withTag(this.lessWords, w, 20);
      if (!this.lessWords.includes(w)) return;
      XVSProfile.remove(this.profile, `tag:${w}`);
      XVSProfile.feedback(this.profile, this.tagRec(w), 'less-topic', this.corpus, { saved: true });
      xSearch.dropWord(w);
      this.autoAt = 0;
      this.save();
    },
    removeLess(w, quiet) {
      this.init();
      if (this.locked.includes(w)) return;
      this.lastActivity = Date.now();
      if (!this.lessWords.includes(w)) return;
      this.lessWords = this.lessWords.filter((x) => x !== w);
      this.lessLevels.delete(w);
      this.locked = this.locked.filter((x) => x !== w);
      this.applyLevels();
      XVSProfile.remove(this.profile, `tag:${w}`);
      if (!quiet) this.save();
    },
    unhideCreator(id) {
      this.init();
      this.lastActivity = Date.now();
      XVSProfile.unhide(this.profile, id);
      delete this.hiddenNames[id];
      this.save();
    },
    // A Community whose clips are mostly about what you like: search for the
    // words its clips share with your taste (X's search has no Community
    // filter we can rely on), once per Community per session, behind your own
    // searches in the queue. Only the Community's topic counts, never one clip.
    searchCommunity(groups) {
      const ctx = XVSRank.context(this.profile, this.corpus, Date.now(), 12, undefined, undefined, groups);
      const id = XVSInfer.related(groups, ctx.dots).map(([c]) => c).find((c) => !this.communities.has(c));
      if (!id) return;
      const texts = [...this.pool.values()].filter((it) => it.rec.community === id).map((it) => it.src.text);
      const words = XVSInfer.queryWords(texts, ctx.v.liked, 3, new Set(this.lessWords)).filter((w) => !SEARCH_STOP.has(w));
      if (!words.length) return;
      this.communities.add(id);
      const not = this.lessWords.slice(-3).map((w) => `-${w}`);
      xSearch.forTopic(`${words.join(' OR ')} ${[...not, 'filter:videos'].join(' ')}`, `community:${id}`, false, 0.5);
    },
    // Auto search tags: every 2 min (at a new feed page) the strongest taste-meter
    // tags become one search; strong tags hold their place longer (reco/discover.js
    // rotate). Same queue, spacing and X's waits as every other search.
    autoSearch() {
      const now = Date.now();
      if (now - this.autoAt < 12e4) return;
      this.autoAt = now;
      const { set, changed } = XVSDiscover.rotate(this.auto, this.topTags(8), now);
      this.auto = set;
      const live = xSearch.d.queue.some((e) => !e.retired && e.owners.has('auto'));
      if (!changed && live) return;
      if (changed) xSearch.drop('auto');
      if (set.length) xSearch.forTopic(`${set.map(({ w }) => (w.includes(' ') ? `"${w}"` : w)).join(' OR ')} filter:videos`, 'auto', false, 0.8);
    },
    searchTop() {
      this.init();
      this.lastActivity = Date.now();
      const top = this.topTags(3).map(([w]) => (w.includes(' ') ? `"${w}"` : w));
      if (top.length) {
        xSearch.forTopic(`${top.join(' OR ')} filter:videos`, 'top', true);
        xSearch.forTopic(`${top.join(' OR ')} filter:follows filter:videos`, 'top'); // from people you follow, next in line
      }
      return top.length;
    },
    // Search words for a post: its hashtags, then its rarest words.
    // Words that tell the topic: specific (rare overall) but shared with
    // other posts (one-off words are often noise), boosted by what this
    // session's evidence has in common; topics you pressed Less on are excluded.
    topicWords(src, n) {
      const slot = (w) => XVSFeatures.hash(w) & (XVSFeatures.DIM - 1);
      const liked = XVSProfile.view(this.profile).liked;
      let top = 0;
      for (const v of liked) if (v > top) top = v;
      const score = (w) => {
        const df = this.corpus.df[slot(w)];
        const idf = Math.log((this.corpus.n + 1) / (df + 1)) + 1;
        return idf * (df < 2 ? 0.5 : 1) * (1 + (top > 0 ? 2 * Math.max(0, liked[slot(w)]) / top : 0));
      };
      return [...new Set(XVSFeatures.words(src.text).filter((w) => w && !SEARCH_STOP.has(w) && !/['’]/.test(w)))]
        .map((w) => [w, score(w)]).sort((a, b) => b[1] - a[1]).slice(0, n)
        // search with the word as written (the engine drops a plural s)
        .map(([w]) => String(src.text).toLowerCase().match(new RegExp(`(?<![\\p{L}\\p{N}])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\p{L}\\p{N}]?`, 'u'))?.[0] ?? w);
    },
    query(it) {
      const src = it.src ?? {};
      const tags = (src.hashtags ?? []).slice(0, 2).map((h) => `#${h}`);
      const pick = [...tags, ...this.topicWords(src, 4 - tags.length)];
      if (!pick.length) return '';
      const not = this.lessWords.filter((w) => !pick.includes(w)).slice(-3).map((w) => `-${w}`);
      return `${pick.join(' OR ')} ${[...not, 'filter:videos'].join(' ')}`;
    },
    // A like, bookmark, repost, comments or profile visit made here counts
    // at once, once per post and kind (one bounded entry per post).
    acted(kind) {
      const it = this.current();
      if (!it || !this.mark(kind, it.rec.id)) return;
      XVSProfile.feedback(this.profile, it.rec, kind, this.corpus, { words: this.tagWords(it.src) });
      this.save();
    },
    replied(id, text) {
      const it = this.pool.get(id) ?? this.item(id);
      if (!it) return;
      if (settings.learnReplies && text) { this.note(id).reply = String(text).replace(/^(@\w+\s+)+/, '').slice(0, 280); this.enrich(id); } // your words, without the @names X puts first
      if (!this.mark('reply', id)) return;
      XVSProfile.feedback(this.profile, it.rec, 'reply', this.corpus, { words: this.tagWords(it.src) });
      this.lastActivity = Date.now();
      this.dirty = true;
    },
    // Learn from comments (an option, off by default): a clip's terms gain the
    // words of your reply and of comments X already loaded (reco/features.js
    // weighs and caps them). Kept for this session only, on this device.
    note(id) {
      let n = this.notes.get(id);
      if (!n) {
        this.notes.set(id, (n = { reply: '' }));
        if (this.notes.size > 300) this.notes.delete(this.notes.keys().next().value);
      }
      return n;
    },
    enrich(id) {
      const it = this.pool.get(id);
      const n = this.notes.get(id);
      if (!it?.post || !n) return;
      const r = XVSFeatures.extract({ ...it.post, reply: n.reply });
      Object.assign(it.rec, { slots: r.slots, tf: r.tf, _vecN: -1 });
      XVSProfile.refresh(this.profile, it.rec, this.corpus);
      this.dirty = true;
    },
    // First time for this kind on this post this session?
    mark(kind, id) {
      const key = `${{ 'like-plus': 'lp', reply: 'rp' }[kind] ?? kind.slice(0, 2)}:${id}`; // two letters per kind (like / like-plus and repost / reply must differ)
      if (this.seeded.has(key)) return false;
      this.seeded.add(key);
      return true;
    },
    // Super Like: pressed again during the same visit it is taken back (that
    // visit's share only; the entry goes once none is left, passive signals
    // stay). On a later visit it is charged again and adds (reco/profile.js).
    more() {
      const it = this.current();
      if (!it) return toast('Couldn’t tell which video is on screen');
      const id = String(it.rec.id);
      const undo = this.isMarked(id);
      const before = this.profile.posts.get(id);
      const again = !undo && before?.explicit === 'more';
      XVSProfile.feedback(this.profile, it.rec, undo ? 'more-undo' : 'more', this.corpus, { words: this.tagWords(it.src), stack: true });
      this.visitMore = undo ? null : id;
      if (undo && this.profile.posts.get(id)?.explicit !== 'more') xSearch.drop(id);
      else if (!undo && !again) xSearch.forTopic(this.query(it), id);
      this.save();
      ui.pulseTailored('more');
      if (undo) toast('Taken back', '', 'more');
      else if (again) toast('Super Like again · a bit more', '', 'more');
      else ui.noteDot('more');
    },
    // Less hides the creator; pressed again within 6 s it means the topic instead.
    less() {
      const prev = this.lastLess;
      if (prev && Date.now() - prev.at < 6000) {
        this.lastLess = null;
        XVSProfile.unhide(this.profile, prev.rec.creator);
        XVSProfile.feedback(this.profile, prev.rec, 'less-topic', this.corpus);
        xSearch.drop(prev.rec.id);
        if (prev.src) for (const word of this.topicWords(prev.src, 2)) if (!this.locked.includes(word)) this.lessWords = this.withTag(this.lessWords, word, 20);
        this.save();
        ui.noteDot('less');
        return toast('Topic instead', '', 'less');
      }
      const it = this.current();
      if (!it) return toast('Couldn’t tell which video is on screen');
      XVSProfile.feedback(this.profile, it.rec, 'less-creator', this.corpus);
      if (/^\w{1,15}$/.test(it.handle)) this.hiddenNames[it.rec.creator] = it.handle;
      this.lastLess = { rec: it.rec, handle: it.handle, src: it.src, at: Date.now() };
      this.skipped.add(it.rec.id);
      this.save();
      ui.pulseTailored('less');
      ui.noteDot('less');
      toast('Hidden · − again: topic', '', 'less');
      step(1, 'hidden creator');
    },
    // Posts already queued in X when their creator was hidden: skip on arrival.
    skipHidden() {
      if (!this.ready || feedNow() !== 'tailored') return;
      const id = currentTweetId();
      if (!id || this.skipped.has(id)) return;
      let creator = this.pool.get(id)?.rec.creator;
      if (!creator) { const t = getState()?.entities?.tweets?.entities?.[id]; creator = t?.user ?? t?.user_id_str; }
      if (!creator || !this.profile.hidden.has(String(creator))) return;
      this.skipped.add(id);
      step(1, 'hidden creator');
    },
  };
  // Algorithmic and Creator: posts and media already served in this feed are
  // taken out of X's next pages before they play, so they are never skipped
  // on screen (always: "fewer repeats"). More discovery on also moves clips
  // from earlier feeds of this tab to the end of a page, and skips a repeat
  // that still reaches the screen. A page made only of repeats is kept as
  // is, so X keeps paging and the feed can't corner itself (the on-screen skip
  // then handles it, and shows the repeat when nothing else is left).
  const repeatSeen = new WeakMap();
  function repeatXhr(xhr, url, value) {
    if (settings.off || !FEED_PAGE.test(url) || !inViewer()) return value;
    const hit = repeatSeen.get(xhr);
    if (hit) return typeof value === 'string' ? hit.text ?? value : value;
    try {
      if (typeof value === 'string') {
        const text = JSON.stringify(repeats.filterPage(JSON.parse(value)));
        repeatSeen.set(xhr, { text });
        return text;
      }
      if (value && typeof value === 'object') { repeatSeen.set(xhr, {}); repeats.filterPage(value); }
    } catch (e) {
      repeatSeen.set(xhr, { text: typeof value === 'string' ? value : undefined });
      debugLog('Repeat filter skipped', { error: e.message });
    }
    return value;
  }
  // Tailored only touches X's responses while that feed is chosen.
  const tailoredSeen = new WeakMap();
  function tailoredXhr(xhr, url, value) {
    if (!tailored.on()) return repeatXhr(xhr, url, value);
    const hit = tailoredSeen.get(xhr);
    if (hit) return typeof value === 'string' ? hit.text ?? value : value;
    const isPage = FEED_PAGE.test(url) && inViewer() && urlMode() !== 'creator' && !settings.off;
    if (FEED_PAGE.test(url) && !isPage) debugLog('Tailored page skipped', { viewer: inViewer(), mode: urlMode(), off: !!settings.off });
    try {
      if (typeof value === 'string') {
        if (!isPage) {
          tailoredSeen.set(xhr, { text: value });
          setTimeout(() => { try { tailored.capture(JSON.parse(value)); } catch { /* not JSON */ } });
          return value;
        }
        const text = JSON.stringify(tailored.rewrite(JSON.parse(value)));
        tailoredSeen.set(xhr, { text });
        return text;
      }
      if (value && typeof value === 'object') {
        tailoredSeen.set(xhr, {});
        if (isPage) tailored.rewrite(value);
        else setTimeout(() => { try { tailored.capture(value); } catch { /* ignore */ } });
      }
    } catch (e) {
      tailoredSeen.set(xhr, { text: typeof value === 'string' ? value : undefined });
      tailored.fail(e);
    }
    return value;
  }
  // Video posts that X loads with fetch (Home and others): read a copy only.
  const nativeFetch = window.fetch;
  if (typeof nativeFetch === 'function') {
    window.fetch = function (input, init) {
      const pending = nativeFetch.apply(this, arguments);
      try {
        const url = String(input?.url ?? input ?? '');
        if (tailored.on() && GRAPHQL.test(url)) {
          pending.then((res) => res.clone().json()).then((json) => tailored.capture(json)).catch(() => { /* not JSON */ });
        }
      } catch { /* never break X's request */ }
      return pending;
    };
  }

  // Candidate discovery for Tailored: X's own video search, the same request
  // X's search page makes, for the topics you support (reco/discover.js picks
  // which and when: a small queue, one request at a time, limits and backoff).
  // Results join the pool; X's next feed page can then play them.
  const bottomCursor = (o, d = 0) => {
    if (!o || typeof o !== 'object' || d > 14) return null;
    if (o.cursorType === 'Bottom' && typeof o.value === 'string') return o.value;
    for (const k in o) { const c = bottomCursor(o[k], d + 1); if (c) return c; }
    return null;
  };
  // How long the server asks us to wait, in ms (0 when it doesn't say).
  const retryMs = (res) => {
    const now = Date.now();
    const reset = Number(res.headers.get('x-rate-limit-reset'));
    const raw = res.headers.get('retry-after');
    const seconds = raw == null || !raw.trim() ? NaN : Number(raw);
    const date = raw && !Number.isFinite(seconds) ? Date.parse(raw) : NaN;
    return Math.max(0,
      Number.isFinite(reset) && reset > 0 ? reset * 1000 - now : 0,
      Number.isFinite(seconds) && seconds >= 0 ? seconds * 1000 : 0,
      Number.isFinite(date) ? date - now : 0);
  };
  const xSearch = {
    d: XVSDiscover.create(),
    meta: null,
    ctl: null, // the running request, cancelled when its query is dropped
    warned: false,
    // The queued searches, newest first (shown in the Taste box).
    queries() { return this.d.queue.filter((e) => !e.retired).map((e) => e.query); },
    removeQuery(query) {
      if (XVSDiscover.removeQuery(this.d, query)) this.ctl?.abort();
    },
    async getMeta() {
      if (this.meta) return this.meta;
      const src = [...document.scripts].map((el) => el.src).find((u) => /^https:\/\/abs\.twimg\.com\/responsive-web\/client-web[^/]*\/main\.[^/]+\.js$/.test(u));
      if (!src) throw new Error('X’s main script not found');
      const txt = await (await nativeFetch.call(window, src)).text();
      const m = txt.match(/queryId:"([\w-]+)",operationName:"SearchTimeline",operationType:"query",metadata:\{featureSwitches:\[([^\]]*)\]/);
      const bearer = txt.match(/"Bearer (AAAAAAAAAAAAAAAAAAAAA[\w%]+)"/)?.[1] ?? txt.match(/"(AAAAAAAAAAAAAAAAAAAAA[\w%]{40,})"/)?.[1];
      if (!m || !bearer) throw new Error('X’s search request not found');
      const fs = window.__INITIAL_STATE__?.featureSwitch;
      const on = (f) => { const v = fs?.user?.config?.[f]?.value ?? fs?.defaultConfig?.[f]?.value; return typeof v === 'boolean' ? v : false; };
      const features = Object.fromEntries(m[2].split(',').map((f) => f.replace(/"/g, '')).filter(Boolean).map((f) => [f, on(f)]));
      this.meta = { id: m[1], features, bearer };
      return this.meta;
    },
    // Spacing and X's waits are shared by every tab, so two Tailored tabs
    // don't search twice as often.
    gateIn() {
      const g = readJSON(localStorage, GATE_KEY);
      if (Number.isFinite(g?.last)) this.d.last = Math.max(this.d.last, g.last);
      if (Number.isFinite(g?.blockedUntil)) this.d.blockedUntil = Math.max(this.d.blockedUntil, g.blockedUntil);
    },
    gateOut() {
      try { localStorage.setItem(GATE_KEY, JSON.stringify({ last: Number.isFinite(this.d.last) ? this.d.last : null, blockedUntil: this.d.blockedUntil })); } catch { /* storage unavailable */ }
    },
    // A supported topic: owner = the post or tag that supports it.
    forTopic(query, owner, byUser, support = 1) { if (query) { this.gateIn(); this.run(XVSDiscover.add(this.d, { query, owner: owner ?? query, byUser: !!byUser, support }, Date.now())); } },
    // A new feed page arrived: maybe fetch more for one queued topic.
    refill() { this.gateIn(); this.run(XVSDiscover.next(this.d, Date.now())); },
    // Support taken back (Super Like undone, tag removed).
    drop(owner) { if (XVSDiscover.remove(this.d, owner)) this.ctl?.abort(); },
    // A word you removed or moved to Less of: every queued search that looks
    // for it stops (its own tag search, "my top tags", a suggestion search,
    // a Community search), not only the one it started.
    dropWord(w) {
      const uses = (q) => q.replace(/\s*filter:\w+/g, '').replace(/\s+-\S+/g, '').replace(/[()]/g, ' ').split(' OR ').some((x) => x.trim().replace(/^"|"$/g, '').toLowerCase() === w);
      for (const q of this.queries()) if (uses(q)) this.removeQuery(q);
    },
    reset() { this.ctl?.abort(); this.d = XVSDiscover.create(); },
    // What is sent: the query, limited to recent posts (Age preference: 7 days
    // when fresh .. 90 days when any time) and without creators you hid.
    fresh(query) {
      const days = Math.round(7 + 83 * (tailored.prefs?.age ?? DEFAULT_POST_AGE) ** 2);
      const since = new Date(Date.now() - days * 864e5).toISOString().slice(0, 10);
      const hid = Object.values(tailored.hiddenNames ?? {}).slice(-3).map((h) => `-from:${h}`);
      return [query, ...hid, `since:${since}`].join(' ');
    },
    async run(job) {
      if (!job) return;
      this.gateOut(); // claim the slot before the request goes out
      const ctl = (this.ctl = new AbortController());
      const d = this.d;
      let res = { ok: false, status: 0 };
      try {
        const { id, features, bearer } = await this.getMeta();
        const csrf = document.cookie.match(/(?:^|; )ct0=([^;]+)/)?.[1];
        if (!csrf) throw new Error('not signed in');
        const variables = { rawQuery: this.fresh(job.query), count: 20, querySource: 'typed_query', product: 'Media', ...(job.cursor && { cursor: job.cursor }) };
        const r = await nativeFetch.call(window, `/i/api/graphql/${id}/SearchTimeline`, {
          method: 'POST',
          credentials: 'include',
          signal: ctl.signal,
          headers: { authorization: `Bearer ${bearer}`, 'content-type': 'application/json', 'x-csrf-token': csrf, 'x-twitter-auth-type': 'OAuth2Session', 'x-twitter-active-user': 'yes' },
          body: JSON.stringify({ variables, features, queryId: id }),
        });
        if (!r.ok) { res = { ok: false, status: r.status, retryAfter: retryMs(r) }; throw new Error(`search answered ${r.status}`); }
        const json = await r.json();
        if (d !== this.d || !XVSDiscover.current(d, job)) { res = { ok: true }; return; } // dropped meanwhile: results discarded
        const before = new Set(tailored.pool.keys());
        tailored.capture(json);
        tailored.claim(json); // found by your own search: eligible for Your taste's own list
        const fresh = [...tailored.pool.keys()].filter((k) => !before.has(k) && !tailored.shown.has(k));
        // the long-video search counts only clips of your lengths, so it retires when it stops finding them
        const long = isLongQuery(job.query) ? fresh.filter((k) => XVSRank.fitsLength(tailored.pool.get(k)?.rec.dur, tailored.prefs.bands) && tailored.pool.get(k)?.rec.dur > 0).length : null;
        const found = long ?? fresh.length;
        res = { ok: true, cursor: bottomCursor(json), found };
        debugLog('Tailored search', { words: job.query.split(' OR ').length, next: !!job.cursor, found, ...(long !== null && { long, new: fresh.length }), pool: tailored.pool.size, queued: d.queue.length });
        if (found && !job.cursor) ui.noteDot('more');
      } catch (e) {
        if (ctl.signal.aborted) res = { ok: false, aborted: true };
        else if (!this.warned) { this.warned = true; warn('Tailored search failed:', e.message); }
      } finally {
        XVSDiscover.done(d, job, res, Date.now());
        if (d === this.d) this.gateOut(); // a wait X asked for holds in every tab
        if (this.ctl === ctl) this.ctl = null;
      }
    },
  };

  const xhrPatch = {
    done: false,
    install() {
      if (this.done) return;
      const proto = XMLHttpRequest.prototype;
      const textDesc = Object.getOwnPropertyDescriptor(proto, 'responseText');
      const respDesc = Object.getOwnPropertyDescriptor(proto, 'response');
      const nativeOpen = proto.open;
      if (!textDesc?.get || !respDesc?.get || typeof nativeOpen !== 'function') return warn('Quality setting unavailable: XMLHttpRequest cannot be patched');
      const urls = new WeakMap();
      const cache = new WeakMap();
      const filtered = (xhr, value) => {
        if (xhr.readyState === 4 && GRAPHQL.test(urls.get(xhr) ?? '')) return tailoredXhr(xhr, urls.get(xhr), value);
        if (typeof value !== 'string' || !live() || xhr.readyState !== 4) return value;
        const url = urls.get(xhr);
        if (!url || !/\.m3u8(?:[?#]|$)/i.test(url)) return value;
        const hit = cache.get(xhr);
        if (hit?.source === value && hit.quality === settings.quality) return hit.out;
        let out = value;
        try {
          if (!hit) rememberQualities(url, value);
          // not needed once the hls.js player is reachable
          if (!hlsReachable) out = pickVariant(value, settings.quality);
        } catch (e) { warn('Could not apply the quality setting:', e.message); }
        cache.set(xhr, { source: value, quality: settings.quality, out });
        return out;
      };
      const wrappers = {
        open(method, url, ...rest) {
          try { urls.set(this, String(url)); } catch { /* non-string URL */ }
          return nativeOpen.call(this, method, url, ...rest);
        },
        get responseText() { return filtered(this, textDesc.get.call(this)); },
        get response() { return filtered(this, respDesc.get.call(this)); },
      };
      Object.defineProperty(proto, 'open', { ...Object.getOwnPropertyDescriptor(proto, 'open'), value: wrappers.open });
      Object.defineProperty(proto, 'responseText', { ...textDesc, get: Object.getOwnPropertyDescriptor(wrappers, 'responseText').get });
      Object.defineProperty(proto, 'response', { ...respDesc, get: Object.getOwnPropertyDescriptor(wrappers, 'response').get });
      this.done = true;
    },
  };
  xhrPatch.install();

  // Another x.com tab changed the saved choices (tags, Less words, hidden
  // creators, mix): take them on here at once.
  // Saved choices removed (Clear Tailored data in another tab, or the site's
  // data cleared): forget everything here too.
  addEventListener('storage', (e) => {
    if (!tailored.ready || (e.key !== null && e.key !== TAILORED_KEY && e.key !== TASTE_PROFILES_KEY)) return;
    if (e.key !== TASTE_PROFILES_KEY) {
      if (e.newValue === null && !readJSON(localStorage, TAILORED_KEY)) { tailored.forget(); return; }
      tailored.syncSaved();
    }
    try { ui.refreshTaste(); } catch { /* the UI isn't built yet */ }
  });

  // Video quality, main path: set the level on the video's hls.js instance,
  // found through its React fiber. Applies immediately.
  let hlsReachable = false;
  const hlsFound = new WeakMap();
  const hlsTried = new WeakMap();
  const isHls = (o) => !!o && typeof o === 'object' && Array.isArray(o.levels) && 'currentLevel' in o && typeof o.loadSource === 'function';
  function scan(o, depth, seenObjs) {
    if (!o || typeof o !== 'object' || seenObjs.has(o) || o instanceof Node || o === window) return null;
    seenObjs.add(o);
    if (isHls(o)) return o;
    if (!depth) return null;
    let n = 0;
    for (const k of Object.keys(o)) {
      if (++n > 60 || k === 'return' || k === 'child' || k === 'sibling' || k === '_owner') continue;
      let v;
      try { v = o[k]; } catch { continue; }
      const hit = scan(v, depth - 1, seenObjs);
      if (hit) return hit;
    }
    return null;
  }
  function findHls(video) {
    if (!(video instanceof HTMLVideoElement)) return null;
    const known = hlsFound.get(video);
    if (known && (!('media' in known) || known.media === video)) return known;
    if (Date.now() - (hlsTried.get(video) ?? 0) < 2000) return null;
    hlsTried.set(video, Date.now());
    try {
      const seenObjs = new Set();
      const own = scan(video, 1, seenObjs);
      if (own) return remember(video, own);
      let f = fiberOf(video);
      for (let i = 0; f && i < 40; i++, f = f.return) {
        const candidates = [f.memoizedProps, f.stateNode instanceof Node ? null : f.stateNode];
        for (let h = f.memoizedState, j = 0; h && typeof h === 'object' && j < 30; h = h.next, j++) candidates.push(h.memoizedState);
        for (const c of candidates) {
          const hls = scan(c, 3, seenObjs);
          if (hls && (!hls.media || hls.media === video)) return remember(video, hls);
        }
      }
    } catch (e) { warn('Looking for the video player failed:', e.message); }
    return null;
  }
  function remember(video, hls) {
    hlsFound.set(video, hls);
    if (!hlsReachable) { hlsReachable = true; warn('Found X\'s video player; quality changes apply right away.'); }
    return hls;
  }
  const levelsOf = (hls) => hls.levels.map((l, i) => ({
    i, height: (l.width && l.height ? Math.min(l.width, l.height) : l.height) || 0, bandwidth: l.bitrate || 0,
  }));
  // Returns false when the player is not reachable.
  function applyQuality(v) {
    const hls = findHls(v);
    if (!hls) return false;
    const levels = levelsOf(hls);
    if (levels.length < 2) return true;
    let want = -1;
    if (settings.quality !== 'auto') {
      want = choose([...levels].sort((a, b) => (b.height - a.height) || (b.bandwidth - a.bandwidth)), settings.quality).i;
    }
    const now = typeof hls.manualLevel === 'number' ? hls.manualLevel : (hls.autoLevelEnabled ? -1 : hls.currentLevel);
    if (now === want) return true;
    // currentLevel drops what is buffered and the picture blanks for a moment
    // (the flash on each new clip): loadLevel switches at the next segment.
    if ('loadLevel' in hls) hls.loadLevel = want; // never a flush: a flush mid-load could leave the picture blank
    else hls.currentLevel = want;
    debugLog('quality', now, '→', want, v.readyState >= 2 ? 'next segment' : 'before start');
    return true;
  }
  // Available heights and the one playing, for the menu.
  function qualityInfo() {
    const v = currentVideo();
    const hls = findHls(v);
    let heights;
    let playing = v && v.videoWidth ? Math.min(v.videoWidth, v.videoHeight) : 0;
    if (hls?.levels?.length) {
      const levels = levelsOf(hls);
      heights = [...new Set(levels.map((l) => l.height).filter(Boolean))].sort((a, b) => b - a);
      const cur = levels[hls.currentLevel];
      if (cur?.height) playing = cur.height;
    } else {
      heights = currentQualities();
    }
    return { heights, playing, live: !!hls };
  }

  // Opening the feed

  // The post owning a video, from its timestamp link (quoted post if inside one).
  function postFor(video) {
    const article = video.closest('article');
    if (!article) return null;
    const quote = video.closest('[data-testid="quoteTweet"], div[role="link"]');
    const scope = quote && article.contains(quote) ? quote : article;
    const links = [...scope.querySelectorAll('a[href*="/status/"]')];
    const own = links.find((a) => a.querySelector('time')) ?? links[0];
    const m = own?.getAttribute('href')?.match(statusPath);
    return m ? { user: m[1], id: m[2] } : null;
  }

  // Visible video closest to the vertical centre.
  function videoOnScreen() {
    const mid = innerHeight / 2;
    const dist = (r) => Math.abs((r.top + r.bottom) / 2 - mid);
    return [...document.querySelectorAll(X.player)]
      .map((v) => ({ v, r: v.getBoundingClientRect() }))
      .filter(({ r }) => r.width && r.height && r.bottom > 0 && r.top < innerHeight)
      .sort((a, b) => dist(a.r) - dist(b.r))[0]?.v;
  }

  // Posts removed by forget(), restored on exit.
  let forgotten = [];
  // X fetches the feed list only when it has to load the first post itself,
  // so remove that post and its cached lists from state.
  function forget(state, id) {
    const tweets = state.entities?.tweets?.entities;
    if (tweets?.[id]) {
      forgotten.push({ id, entity: tweets[id] });
      delete tweets[id];
    }
    if (state.urt) for (const key of X.timelineKeys(id)) if (key in state.urt) delete state.urt[key];
  }

  const viewerUrl = (user, id, mode) =>
    `/${user}/status/${id}/mediaViewer?currentTweet=${id}&currentTweetUser=${user}${mode === 'creator' ? '&mode=profile' : ''}`;

  // pushState + popstate makes X's router navigate without a reload.
  function navigate(url, replace) {
    history[replace ? 'replaceState' : 'pushState']({}, '', url);
    refreshDimensions();
    dispatchEvent(new PopStateEvent('popstate', { state: history.state }));
  }

  // Enables the width patch and switches. Returns the state, or null on failure.
  function prepare(mode, state = getState()) {
    if (!state) {
      toast('X has changed: app state not found', 'React root / Redux store not found');
      return null;
    }
    try {
      width.on();
      flags.on(state.featureSwitch, flagsFor(mode));
    } catch (e) {
      if (!inViewer()) width.off();
      toast('X has changed: feed switch not found', e.message);
      return null;
    }
    active = true;
    return state;
  }

  // Reports if the feed did not open.
  function verify(post) {
    setTimeout(() => {
      if (location.pathname === `/${post.user}/status/${post.id}`) toast('X sent you back to the post', 'the screen width check may have changed');
    }, 5000);
  }

  let openingFeed = false;
  async function open(mode = settings.feed, video = videoOnScreen()) {
    if (openingFeed) return;
    debugLog('open', mode, video ? 'video' : 'no video');
    if (!video) {
      ui.nudgeStart();
      return toast('Scroll a video into view first');
    }
    const post = postFor(video);
    if (!post) return toast('Couldn’t find this video’s post', 'no status link in the post');
    const from = location.href;
    let available = getState();
    if (!available) {
      openingFeed = true;
      try {
        for (let attempt = 0; attempt < 6 && !available; attempt++) {
          await later(100);
          if (location.href !== from) return;
          available = getState();
        }
      } finally { openingFeed = false; }
    }
    if (!available && !inViewer()) {
      location.assign(viewerUrl(post.user, post.id, mode));
      return;
    }
    const state = prepare(mode, available);
    if (!state) return;
    forget(state, post.id);
    repeats.newFeed();
    navigate(viewerUrl(post.user, post.id, mode));
    openedHere = true;
    verify(post);
  }

  // Leave the feed: back to where it was opened, or to the current post after
  // a reload inside the feed.
  let openedHere = false;
  function close() {
    debugLog('close');
    if (openedHere) return history.back();
    const post = currentPost();
    if (post) navigate(`/${post.user}/status/${post.id}`);
  }

  // Current post and author: from X's state, a link in the slide, or the URL.
  function currentPost() {
    const id = currentTweetId() || location.pathname.match(statusPath)?.[2];
    if (!id) return null;
    const state = getState();
    const t = state?.entities?.tweets?.entities?.[id];
    const uid = t?.user ?? t?.user_id_str ?? t?.core?.user_results?.result?.rest_id;
    let user = state?.entities?.users?.entities?.[uid]?.screen_name ?? t?.core?.user_results?.result?.legacy?.screen_name;
    if (!user) {
      const link = slideOf(currentVideo())?.querySelector(`a[href*="/status/${id}"]`);
      user = link?.getAttribute('href')?.match(statusPath)?.[1];
    }
    if (!user && id === location.pathname.match(statusPath)?.[2]) user = location.pathname.match(statusPath)[1];
    if (!user && id === currentTweetId()) user = params().get('currentTweetUser');
    return user && /^\w{1,15}$/.test(user) ? { id, user } : null; // a real handle only, never a crafted path from the URL
  }

  // A post's text from X's state (the long text for long posts), without the
  // trailing media link.
  // The post's text as runs of { text, b, i }: long posts carry bold and
  // italic ranges (richtext tags, counted in code points).
  function postRuns(id) {
    const t = getState()?.entities?.tweets?.entities?.[id];
    const note = t?.note_tweet?.note_tweet_results?.result ?? t?.legacy?.note_tweet?.note_tweet_results?.result ?? (t?.note_tweet?.text ? t.note_tweet : null);
    const cps = Array.from(note?.text ?? t?.full_text ?? t?.legacy?.full_text ?? t?.text ?? '');
    const marks = new Array(cps.length).fill(0);
    for (const tag of note?.richtext?.richtext_tags ?? note?.richtext_tags ?? []) {
      const types = tag?.richtext_types ?? [];
      const m = (types.includes('Bold') ? 1 : 0) | (types.includes('Italic') ? 2 : 0);
      for (let k = Math.max(0, tag.from_index | 0); k < Math.min(cps.length, tag.to_index | 0); k++) marks[k] |= m;
    }
    const runs = [];
    cps.forEach((c, k) => (runs.at(-1)?.m === marks[k] ? (runs.at(-1).text += c) : runs.push({ text: c, m: marks[k] })));
    // links in full, the media link dropped
    const urls = note?.entity_set?.urls ?? t?.entities?.urls ?? t?.legacy?.entities?.urls ?? [];
    const media = X.mediaOf(t);
    for (const r of runs) {
      for (const u of urls) if (u?.url && u.expanded_url) r.text = r.text.split(u.url).join(u.expanded_url.replace(/^https?:\/\/(www\.)?/, ''));
      for (const m of media) if (m?.url) r.text = r.text.split(m.url).join('');
      r.text = r.text.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    }
    if (runs.length) {
      runs.at(-1).text = runs.at(-1).text.replace(/\s*https:\/\/t\.co\/\w+\s*$/, '').trimEnd();
      runs[0].text = runs[0].text.trimStart();
    }
    return runs.filter((r) => r.text).map((r) => ({ text: r.text, b: !!(r.m & 1), i: !!(r.m & 2) }));
  }
  const postText = (id) => postRuns(id).map((r) => r.text).join('');

  // A post's author handle and avatar from X's state.
  function postAuthor(id) {
    const state = getState();
    const t = state?.entities?.tweets?.entities?.[id];
    const uid = t?.user ?? t?.user_id_str ?? t?.core?.user_results?.result?.rest_id;
    const u = state?.entities?.users?.entities?.[uid];
    const res = t?.core?.user_results?.result;
    return {
      user: u?.screen_name ?? res?.legacy?.screen_name ?? res?.core?.screen_name ?? currentPost()?.user,
      avatar: u?.profile_image_url_https ?? res?.legacy?.profile_image_url_https ?? res?.avatar?.image_url ?? '',
    };
  }

  // Switch between related and creator feeds, starting from the current video.
  // Returns false when the feed could not be switched.
  function switchFeed(mode) {
    debugLog('feed', mode);
    if (!FEEDS.includes(mode)) return false;
    const from = feedNow();
    settings.feed = mode;
    if (from === 'tailored' && mode !== from) tailored.finish('exit');
    if (mode !== 'creator') mainFeed = mode;
    saveSettings();
    ui.syncFeed();
    if (!inViewer() || from === mode) return true;
    const post = currentPost();
    if (!post) { toast('Couldn’t tell which video is on screen', 'no currentTweet / author'); return false; }
    const state = prepare(mode);
    if (!state) return false;
    hopUntil = Date.now() + 1500;
    // X builds the feed once per visit: go to the post and back.
    navigate(`/${post.user}/status/${post.id}`, true);
    setTimeout(() => {
      forget(state, post.id);
      repeats.newFeed();
      navigate(viewerUrl(post.user, post.id, mode), true);
      hopUntil = 0;
      toast(mode === 'creator' ? `@${post.user}’s videos` : mode === 'tailored' ? 'Tailored · ranked on this device' : 'Algorithmic · X’s order', '', mode);
      verify(post);
    }, 80);
    return true;
  }

  // Started late inside the feed: X built the page without our switches (it
  // shows the post, or a viewer without the feed). Once X's store is up,
  // switch on and go to the post and back, as switchFeed does.
  function reopenLateFeed() {
    const url = new URL(lateFeed);
    lateFeed = null;
    const q = url.searchParams;
    const m = url.pathname.match(statusPath);
    const fromQuery = /^\d+$/.test(q.get('currentTweet') ?? '') && /^\w{1,15}$/.test(q.get('currentTweetUser') ?? '');
    const id = fromQuery ? q.get('currentTweet') : m?.[2];
    const user = fromQuery ? q.get('currentTweetUser') : m?.[1];
    if (!id || !user || !m) return;
    const mode = q.get('mode') === 'profile' ? 'creator' : 'related';
    let tries = 0;
    const wait = setInterval(() => {
      if (!getState() && ++tries < 60) return; // up to 15 s
      clearInterval(wait);
      if (!location.pathname.includes(`/status/${m[2]}`)) return; // moved on meanwhile
      if (inViewer() && document.querySelector(X.feed)) return; // X managed on its own
      const state = prepare(mode);
      if (!state) return;
      hopUntil = Date.now() + 1500;
      navigate(`/${user}/status/${id}`, true);
      setTimeout(() => {
        forget(state, id);
        repeats.newFeed();
        navigate(viewerUrl(user, id, mode), true);
        hopUntil = 0;
        verify({ user, id });
      }, 80);
    }, 250);
  }

  // On leaving the feed, refresh the width before X renders the new page.
  // The popstate listener below is added before X's router, so Back/Forward
  // into the feed can re-enable it in time.
  let viewerBefore = inViewer();
  let lastClip = null; // { user, id } of the clip on screen, kept for Back
  function addressChanged() {
    const now = inViewer();
    if (viewerBefore && !now && active && !hopping()) refreshDimensions();
    if (now && currentTweetId() && currentTweetId() !== lastClip?.id) {
      const post = currentPost();
      if (post?.user) lastClip = post;
    }
    viewerBefore = now;
  }
  for (const name of ['pushState', 'replaceState']) {
    const original = history[name];
    history[name] = function (...args) {
      const result = original.apply(this, args);
      try { addressChanged(); } catch { /* keep X's navigation working */ }
      return result;
    };
  }

  // Back out of the feed (browser Back, X's close, V): land on the post of
  // the clip you were watching, not on the page the feed was opened from.
  addEventListener('popstate', () => {
    const left = viewerBefore && !inViewer() && active && !hopping() && !settings.off ? lastClip : null;
    addressChanged();
    if (left && location.pathname.match(statusPath)?.[2] !== left.id) {
      lastClip = null;
      setTimeout(() => navigate(`/${left.user}/status/${left.id}`)); // after X's router took the Back
    }
    if (active && inViewer()) {
      try {
        width.on();
        refreshDimensions();
        const fs = getState()?.featureSwitch;
        if (fs) flags.on(fs, flagsFor(urlMode()));
      } catch (e) { warn('Could not reopen the feed:', e.message); }
    }
    queueMicrotask(safeTick);
  });

  // Inside the feed

  // The visible feed (an old one can linger briefly after a switch).
  function feedEl() {
    const all = document.querySelectorAll(X.feed);
    if (all.length < 2) return all[0] ?? null;
    let best = null;
    let area = -1;
    for (const f of all) {
      const r = f.getBoundingClientRect();
      const a = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) * Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0));
      if (a > area) { area = a; best = f; }
    }
    return best;
  }
  const feedVideos = () => [...(feedEl()?.querySelectorAll('video') ?? [])];

  // X's feed component; adjustFocusBy(±1) is what X's keyboard handler calls.
  let pager = null;
  function xPager(feed) {
    if (pager && pager.el === feed && pager.el.isConnected) return pager.node;
    pager = null;
    let f = fiberOf(feed);
    for (let n = 0; f && n < 40; f = f.return, n++) {
      const node = f.stateNode;
      if (node && !(node instanceof Node) && typeof node.adjustFocusBy === 'function') {
        pager = { el: feed, node };
        return node;
      }
    }
    return null;
  }

  // On the last loaded video.
  function atEnd(feed = feedEl()) {
    if (!feed) return false;
    const h = feed.clientHeight || innerHeight;
    return Math.round(feed.scrollTop / h) >= Math.round(feed.scrollHeight / h) - 1;
  }
  let creatorDoneAt = 0;
  function creatorDone() {
    if (Date.now() - creatorDoneAt < 3000) return;
    creatorDoneAt = Date.now();
    switchFeed(mainFeed);
  }
  // Creator feed: last video ended or looped.
  const ending = { video: null, t: 0 };
  function checkCreatorEnd() {
    const v = currentVideo();
    if (!v || urlMode() !== 'creator') { ending.video = null; return; }
    const d = v.duration;
    const t = v.currentTime;
    const looped = ending.video === v && isFinite(d) && d > 2 && ending.t > d - 1 && t < 1;
    ending.video = v;
    ending.t = t;
    if ((v.ended || looped) && atEnd()) creatorDone();
  }

  // Next (1) / previous (-1) video. The scroll fallback steps by slot index.
  let lastStep = { at: 0, top: 0 };
  let scrollBroken = false; // stop handling the wheel if scrolling had no effect
  function step(dir, src = '') {
    if (onboard.blocking()) return debugLog('step', dir, src, 'blocked: onboarding'); // the viewer never moves under the onboarding chooser or tour
    const feed = feedEl();
    if (!feed) return toast('The video feed wasn’t found', `no ${X.feed}`);
    // end of creator feed: continue with related
    if (dir > 0 && urlMode() === 'creator' && atEnd(feed)) return creatorDone();
    xUiGuard(true);
    const p = xPager(feed);
    debugLog('step', dir, src, p ? 'pager' : 'scroll');
    const was = currentVideo();
    setTimeout(() => { if (live() && was && currentVideo() === was) debugLog('step', dir, src, 'did not move'); }, 1000);
    if (p) {
      try {
        p.adjustFocusBy(dir);
        return;
      } catch (e) { warn('X’s own next / previous failed, scrolling instead:', e.message); }
    }
    const h = feed.clientHeight || innerHeight;
    // during a smooth scroll, step from its target
    const from = Date.now() - lastStep.at < 600 ? lastStep.top : feed.scrollTop;
    const top = clamp((Math.round(from / h) + dir) * h, 0, Math.max(0, feed.scrollHeight - h));
    const before = feed.scrollTop;
    lastStep = { at: Date.now(), top };
    feed.scrollTo({ top, behavior: reducedMotion() ? 'auto' : 'smooth' });
    if (top !== before) setTimeout(() => {
      if (feed.isConnected && Math.abs(feed.scrollTop - before) < 2) {
        scrollBroken = true;
        toast('Couldn’t move the feed; the wheel is X’s again', 'scrollTo had no effect on the feed');
      }
    }, 700);
  }

  // Pointer is over the feed or an overlay on it, excluding scrollable overlays.
  function onFeed(t, e) {
    const feed = feedEl();
    if (!feed) return false;
    if (feed.contains(t)) return true;
    const r = feed.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return false;
    for (let n = t instanceof Element ? t : t.parentElement; n && n !== document.body; n = n.parentElement) {
      const oy = getComputedStyle(n).overflowY;
      if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight + 4) return false;
    }
    return true;
  }

  // One wheel gesture moves one video; 180 ms of quiet ends a gesture.
  let wheelReady = true;
  let wheelQuiet;
  // While X's own overlay is showing (after a click on the video), a press
  // on one of its controls, or a wheel over one of its scrolling panels, is
  // X's alone: no swipe, no step, nothing behind it reacts.
  const X_UI = '[data-testid^="immersive-tweet-ui-content-container-"]';
  const X_CONTROL = 'a[href], button, [role="button"], [role="link"], [role="slider"], [role="menuitem"], [role="tab"], [role="checkbox"], input, textarea, select, label';
  const inDrawer = (t) => t instanceof Element && !!t.closest(X.drawer);
  const xUiShowing = () => !guardEl.isConnected && !stealthEl?.isConnected;
  const onXControl = (t) => xUiShowing() && t instanceof Element && !!t.closest(X_UI) && !!t.closest(X_CONTROL);
  function inXScroller(t, dy) {
    if (!xUiShowing() || !(t instanceof Element)) return false;
    const top = t.closest(X_UI);
    for (let n = t; top && n && n !== top.parentElement; n = n.parentElement) {
      const oy = getComputedStyle(n).overflowY;
      if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight + 1) {
        if (dy < 0 ? n.scrollTop > 0 : n.scrollTop + n.clientHeight < n.scrollHeight - 1) return true;
      }
    }
    return false;
  }
  addEventListener('wheel', (e) => {
    if (!live() || e.ctrlKey || scrollBroken) return;
    const t = origin(e);
    const feed = feedEl();
    if (ui.owns(t) || !feed || !(t instanceof Node) || inDrawer(t) || !onFeed(t, e) || inXScroller(t, e.deltaY)) return;
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    clearTimeout(wheelQuiet);
    wheelQuiet = setTimeout(() => (wheelReady = true), 180);
    if (!wheelReady) return;
    wheelReady = false;
    step(e.deltaY > 0 ? 1 : -1, 'wheel');
  }, { capture: true, passive: false });

  // Mouse drag: up for next, down for previous.
  let swipe = null;
  let swallowClick = false;
  addEventListener('pointerdown', (e) => {
    swipe = null;
    if (!live() || e.pointerType !== 'mouse' || e.button !== 0) return;
    const t = origin(e);
    const feed = feedEl();
    if (ui.owns(t) || !feed || !(t instanceof Element) || inDrawer(t) || !onFeed(t, e) || onXControl(t)) return;
    // leave real controls alone
    if (t.closest(`a[href], button, [role="slider"], input, textarea, ${X.like}, ${X.bookmark}, ${X.repost}`)) return;
    swipe = { x: e.clientX, y: e.clientY, moved: false };
  }, true);
  addEventListener('pointermove', (e) => {
    if (!swipe || swipe.moved || Math.abs(e.clientY - swipe.y) < 10) return;
    swipe.moved = true;
    getSelection()?.removeAllRanges();
  }, true);
  addEventListener('pointerup', (e) => {
    const s = swipe;
    swipe = null;
    if (!s) return;
    const dy = e.clientY - s.y;
    if (Math.abs(dy) < 40 || Math.abs(dy) < Math.abs(e.clientX - s.x)) return;
    step(dy < 0 ? 1 : -1, 'drag');
    swallowClick = true; // suppress the click that ends the drag
    setTimeout(() => (swallowClick = false), 50);
  }, true);
  addEventListener('click', (e) => {
    if (!swallowClick) return;
    swallowClick = false;
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);
  // block native drag of the video
  addEventListener('dragstart', (e) => {
    if (live() && e.target instanceof Node && feedEl()?.contains(e.target)) e.preventDefault();
  }, true);

  // The video at the vertical centre.
  function currentVideo() {
    const mid = innerHeight / 2;
    return feedVideos().find((v) => {
      const r = v.getBoundingClientRect();
      return r.top <= mid && r.bottom >= mid;
    });
  }
  function togglePlay() {
    const v = currentVideo();
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }
  function seekTo(seconds) {
    const v = currentVideo();
    if (!v || !isFinite(v.duration)) return;
    const from = v.currentTime;
    clipEnd.seekAt = performance.now(); // a jump back from the end is not a loop
    v.currentTime = clamp(seconds, 0, Math.max(0, v.duration - 0.05));
    tailored.userSeek(from, v.currentTime);
    ui.syncProgress();
  }
  const seekBy = (s) => {
    const v = currentVideo();
    if (!v) return;
    const from = v.currentTime;
    seekTo(from + s);
    debugLog('seek', s > 0 ? `+${s}` : s, Math.round(from), '→', Math.round(v.currentTime), 'of', isFinite(v.duration) ? Math.round(v.duration) : '?');
  };

  // <clip-end> The end of a clip: Auto-scroll moves to the next one, Loop
  // plays it again; always one of the two. X's viewer loops its videos in more than one
  // way (the element's loop, its own restart, a stream that stalls on its last
  // frame), so an end is any of: 'ended', the element ended (polled), a jump
  // from the last 1.5 s to the start without a seek of ours, or the last half
  // second frozen while playing. One end, one action. While our controls are
  // on we set the element's loop (X may set it back; each tick fixes it); power
  // off gives X its own loop back. Every end and restart goes to the Debug log.
  const clipEnd = { video: null, t: 0, at: -Infinity, seekAt: -Infinity, touched: new Map(), near: false, done: null, stillT: -1, stillAt: 0, ignored: 0, feed: null, furthest: 0, behind: false };
  // Exactly one of two at a clip's end: Loop or Auto-scroll (a pick, not a toggle).
  // A clip you scrolled back up to stays: it loops, Auto-scroll never moves you on from it.
  const loopsNow = () => settings.loop || clipEnd.behind;
  const endAction = () => (loopsNow() ? 'loop' : 'next');
  function whereInFeed() {
    const feed = feedEl();
    if (!feed) return;
    const idx = Math.round(feed.scrollTop / (feed.clientHeight || innerHeight));
    if (clipEnd.feed !== feed) { clipEnd.feed = feed; clipEnd.furthest = idx; }
    clipEnd.furthest = Math.max(clipEnd.furthest, idx);
    const behind = idx < clipEnd.furthest;
    if (behind !== clipEnd.behind) debugLog('scrolled back', behind ? `${clipEnd.furthest - idx} up: stays` : 'caught up');
    clipEnd.behind = behind;
  }
  function setEndAction(which) {
    const loop = which === 'loop';
    const same = settings.loop === loop;
    settings.loop = loop;
    settings.autoAdvance = !loop;
    saveSettings();
    syncLoop();
    ui.syncEnd(!same);
    debugLog('end action', which, same ? '(already)' : '');
    toast(loop ? 'Loop on · plays this clip again' : 'Auto-scroll on · next clip at the end', '', loop ? 'loop' : 'end');
  }
  const r1 = (n) => (isFinite(n) ? Math.round(n * 10) / 10 : String(n));
  const centered = (v) => { const r = v.getBoundingClientRect(); return r.top <= innerHeight / 2 && r.bottom >= innerHeight / 2; };
  function syncLoop() {
    const v = live() ? currentVideo() : null;
    for (const [el, loop] of clipEnd.touched) {
      if (el === v) continue;
      if (el.isConnected) el.loop = loop; // handed back as X left it
      clipEnd.touched.delete(el);
    }
    if (!v) { clipEnd.video = null; return; }
    if (!clipEnd.touched.has(v)) clipEnd.touched.set(v, v.loop);
    if (v.loop !== loopsNow()) v.loop = loopsNow();
    watchEnd(v, 'tick');
  }
  function watchEnd(v, how) {
    const d = v.duration;
    const t = v.currentTime;
    const now = performance.now();
    if (clipEnd.video !== v) {
      clipEnd.video = v;
      whereInFeed();
      if (v.loop !== loopsNow()) v.loop = loopsNow();
      clipEnd.t = clipEnd.stillT = t;
      clipEnd.stillAt = now;
      clipEnd.near = false;
      clipEnd.done = null;
      const twins = feedVideos().filter((x) => x !== v && centered(x)).length;
      debugLog('clip', { d: r1(d), at: r1(t), loop: v.loop, paused: v.paused, stream: /^blob:/.test(v.currentSrc) ? 'mse' : v.currentSrc ? 'file' : 'none', twins, ready: v.readyState });
      return;
    }
    const long = isFinite(d) && d > 1.5;
    if (long && t > 1 && t < d - 1.5) clipEnd.done = null; // playing mid-clip: the next end is a new one
    if (long && !clipEnd.near && t > d - 1) { clipEnd.near = true; debugLog('near end', { at: r1(t), d: r1(d), loop: v.loop, paused: v.paused }); }
    const restarted = long && clipEnd.t > d - 1.5 && t < 1 && now - clipEnd.seekAt > 1500;
    if (restarted) { clipEnd.near = false; debugLog('restart', r1(clipEnd.t), '→', r1(t), how, loopsNow() ? '(loop)' : ''); }
    if (v.paused || Math.abs(t - clipEnd.stillT) > 0.01) { clipEnd.stillT = t; clipEnd.stillAt = now; }
    const frozen = long && !v.paused && t > d - 0.5 && now - clipEnd.stillAt > 1200;
    clipEnd.t = t;
    if (loopsNow()) return; // the element loops, and so does X
    if (restarted) clipEnded(v, 'restart');
    else if (v.ended) clipEnded(v, 'ended-poll');
    else if (frozen) clipEnded(v, 'frozen');
  }
  function clipEnded(v, how) {
    const why = !live() ? 'off' : onboard.blocking() ? 'onboarding' : v !== currentVideo() ? 'not on screen' : clipEnd.done === v ? 'handled' : '';
    if (why) {
      if (why !== 'handled' && clipEnd.ignored++ < 20) debugLog('clip end ignored', how, why);
      return;
    }
    const now = performance.now();
    if (now - clipEnd.at < 1200) return; // one end, one action
    clipEnd.at = now;
    clipEnd.done = v;
    const act = endAction();
    debugLog('clip end', act === 'next' ? 'auto-scroll' : act, how);
    if (act === 'loop') {
      v.currentTime = 0;
      v.play().catch(() => {});
    } else step(1, 'auto-scroll'); // a creator feed's last clip goes back to the main feed (step)
  }
  addEventListener('ended', (e) => { if (e.target instanceof HTMLVideoElement) clipEnded(e.target, 'ended'); }, true);
  // X's own restart shows between ticks: check on its seek and time updates
  for (const type of ['seeking', 'timeupdate']) addEventListener(type, (e) => { if (e.target === clipEnd.video && live()) watchEnd(e.target, type); }, true);
  // </clip-end>

  // Apply volume, speed and quality to a feed video.
  function applyPlayback(v) {
    if (settings.off || !(v instanceof HTMLVideoElement) || !v.closest(X.feed)) return;
    // Never set `muted` or volume 0: X treats both as its own mute and resets
    // to full volume. 0.001 is inaudible.
    const vol = Math.max(settings.volume, 0.001);
    if (v.volume !== vol) v.volume = vol;
    if (v.playbackRate !== settings.speed) v.playbackRate = settings.speed;
    applyQuality(v);
  }
  // media events don't bubble: use capture
  addEventListener('play', (e) => { applyPlayback(e.target); ui.syncPlay(); }, true);
  addEventListener('pause', () => ui.syncPlay(), true);
  addEventListener('loadeddata', (e) => applyPlayback(e.target), true);

  function setVolume(v) {
    settings.volume = Math.round(clamp(v, 0, 1) * 100) / 100;
    feedVideos().forEach(applyPlayback);
    ui.syncVolume();
    saveSettings();
  }
  function setSpeed(s) {
    settings.speed = s;
    feedVideos().forEach(applyPlayback);
    ui.syncPanel();
    saveSettings();
  }

  // More discovery (was Skip repeats). A repeat is a post or media id already seen at a different
  // position in the feed. Only forward moves skip; the first video never does.
  const MAX_SKIPS = 6;
  const repeats = {
    places: new Map(), // key -> first position
    last: null,
    lastTop: 0,
    skips: 0,
    served: new Set(), // keys X's pages already brought in this feed
    seen: new Set(), // keys served in earlier feeds of this tab
    newFeed() {
      for (const k of this.served) this.seen.add(k);
      if (this.seen.size > 5000) this.seen = new Set([...this.seen].slice(-3000));
      this.served.clear();
      this.places.clear();
      this.last = null;
      this.lastTop = 0;
      this.skips = 0;
    },
    // keys: the post id and each media id
    keysOf(id) {
      const t = getState()?.entities?.tweets?.entities?.[id];
      const media = X.mediaOf(t).map((m) => m?.id_str ?? m?.media_key).filter(Boolean);
      return [`t:${id}`, ...media.map((m) => `m:${m}`)];
    },
    // Keys of a post in a feed page: its id, its media, and a reposted original's.
    resultKeys(r) {
      r = r?.tweet ?? r;
      if (!r?.rest_id) return [];
      const orig = r.legacy?.retweeted_status_result?.result;
      const media = [r, orig?.tweet ?? orig].flatMap((x) => X.mediaOf(x?.legacy ?? x)).map((m) => m?.id_str ?? m?.media_key).filter(Boolean);
      return [`t:${r.rest_id}`, ...media.map((m) => `m:${m}`)];
    },
    // A feed page (Algorithmic / Creator): posts already served in this feed
    // are left out; with More discovery on, posts served in an earlier feed of
    // this tab also move to the end of the page (still there, just later).
    filterPage(json) {
      const pin = location.pathname.match(statusPath)?.[2];
      if (pin) for (const k of this.keysOf(pin)) this.served.add(k);
      let dropped = 0;
      let later = 0;
      const find = (o, depth) => {
        if (!o || typeof o !== 'object' || depth > 12) return;
        if (Array.isArray(o.entries) && o.entries.some((e) => e?.entryId)) {
          const tweets = o.entries.filter((e) => /^tweet-\d+$/.test(e?.entryId ?? '') && e.entryId !== `tweet-${pin}`); // the post you opened stays
          const keyed = tweets.map((e) => [e, this.resultKeys(e.content?.itemContent?.tweet_results?.result)]);
          const repeat = keyed.filter(([, k]) => k.length && k.some((x) => this.served.has(x)));
          if (repeat.length && repeat.length < tweets.length) { // never empty a page: X would stop paging
            for (const [e] of repeat) o.entries.splice(o.entries.indexOf(e), 1);
            dropped += repeat.length;
          }
          const kept = keyed.filter(([e]) => o.entries.includes(e));
          const old = settings.skipRepeats ? kept.filter(([, k]) => k.some((x) => this.seen.has(x))) : [];
          if (old.length && old.length < kept.length) {
            const big = (e) => BigInt(e.sortIndex ?? 0);
            const vals = kept.map(([e]) => e.sortIndex).sort((x, y) => (BigInt(y) > BigInt(x) ? 1 : BigInt(y) < BigInt(x) ? -1 : 0));
            const isOld = new Set(old.map(([e]) => e));
            const byX = kept.map(([e]) => e).sort((x, y) => (big(y) > big(x) ? 1 : big(y) < big(x) ? -1 : 0)); // X's order
            [...byX.filter((e) => !isOld.has(e)), ...byX.filter((e) => isOld.has(e))].forEach((e, i) => { e.sortIndex = vals[i]; });
            later += old.length;
          }
          for (const [e, k] of kept) for (const x of k) this.served.add(x);
          return;
        }
        for (const k in o) find(o[k], depth + 1);
      };
      find(json, 0);
      if (dropped || later) debugLog('Repeats left out of a page', { dropped, later });
      return json;
    },
    // Called every tick. Returns true when the current video changed.
    check() {
      const id = currentTweetId();
      const feed = feedEl();
      const top = feed?.scrollTop ?? 0;
      if (!id || id === this.last) return false;
      const place = Math.round(top / (feed?.clientHeight || innerHeight));
      const forward = top > this.lastTop;
      const first = this.last === null;
      this.last = id;
      this.lastTop = top;
      const keys = this.keysOf(id);
      const repeat = settings.skipRepeats && forward && !first && keys.some((k) => this.places.has(k) && this.places.get(k) !== place);
      if (repeat && this.skips < MAX_SKIPS) {
        this.skips++;
        toast(this.skips > 1 ? `Skipped ${this.skips} repeats` : 'Skipped a repeat', '', 'repeat');
        step(1, 'repeat');
        return true;
      }
      if (repeat) toast('Only repeats ahead', '', 'repeat');
      this.skips = 0;
      for (const k of keys) if (!this.places.has(k)) this.places.set(k, place);
      return true;
    },
  };

  // Like / bookmark / repost: press X's own buttons for the current post.

  // The video's slide: the widest ancestor holding no other feed video
  // (each slide also has a blurred copy of its video).
  function slideOf(v) {
    const feed = feedEl();
    if (!v || !feed) return null;
    const r = v.getBoundingClientRect();
    const mid = (r.top + r.bottom) / 2;
    const h = feed.clientHeight || innerHeight;
    const holdsOther = (n) => [...n.querySelectorAll('video')].some((o) => {
      const q = o.getBoundingClientRect();
      return Math.abs((q.top + q.bottom) / 2 - mid) > h / 2;
    });
    for (let n = v.parentElement; n && n !== feed && feed.contains(n); n = n.parentElement) {
      if (holdsOther(n)) break;
      if (n.querySelector(X.like) || n.querySelector(X.bookmark)) return n;
    }
    return null;
  }
  // X's button for the current video: in its slide, else level with it
  // outside the feed, else the only one outside the feed.
  function xButton(sel) {
    const v = currentVideo();
    const feed = feedEl();
    if (!v || !feed) return null;
    const own = slideOf(v)?.querySelector(sel);
    if (own) return own;
    const r = v.getBoundingClientRect();
    // smallest ancestor of the feed that holds a matching button
    let scope = feed.parentElement;
    for (let n = 0; scope && n < 12 && ![...scope.querySelectorAll(sel)].some((b) => !feed.contains(b)); n++) scope = scope.parentElement;
    const all = [...(scope ?? feed).querySelectorAll(sel)].filter((b) => !feed.contains(b));
    const level = all.find((b) => {
      const q = b.getBoundingClientRect();
      return q.height && q.top >= r.top - 60 && q.bottom <= r.bottom + 60;
    });
    if (level) return level;
    return all.length === 1 ? all[0] : null;
  }
  // The viewer's React context. While its UI is hidden X unmounts the buttons;
  // setTweetContentHidden shows them again.
  function xViewerContext() {
    for (const start of [currentVideo(), feedEl()]) {
      if (!start) continue;
      let f = fiberOf(start);
      for (let n = 0; f && n < 120; f = f.return, n++) {
        const v = f.memoizedProps?.value;
        if (v && typeof v === 'object' && typeof v.setTweetContentHidden === 'function') return v;
      }
    }
    return null;
  }
  const xUiSwitch = () => xViewerContext()?.setTweetContentHidden ?? null;
  // Hide X's overlay while Vibe Scroll is active. The setting can restore
  // the old behavior where a video click reveals it until the next clip.
  // X's buttons set their own pointer-events (React Native Web), so the rule
  // covers every descendant; visibility also drops them from hover and Tab.
  // Our presses use element.click(), which still works on hidden elements.
  // Never a video, nor anything holding one: some posts put their player inside
  // that container, and hiding it left the video area blank until the next swipe.
  const GUARD = ':is([data-testid^="immersive-tweet-ui-content-container-"], [data-testid^="immersive-tweet-ui-content-container-"] *):not(video):not(:has(video)) { opacity: 0 !important; visibility: hidden !important; pointer-events: none !important; }';
  const guardEl = document.createElement('style');
  guardEl.textContent = GUARD;
  function xUiGuard(on) {
    if (on && !guardEl.isConnected) document.documentElement.append(guardEl);
    else if (!on) guardEl.remove();
  }
  function keepXUiHidden() {
    xUiGuard(true);
    if (!pressing) xUiSwitch()?.(true);
  }
  // Turn captions off once per feed through the same context.
  let captionsDoneFor = null;
  function captionsOff() {
    const ctx = xViewerContext();
    const set = ctx?.setHasClosedCaptioning;
    if (typeof set !== 'function' || captionsDoneFor === set) return;
    captionsDoneFor = set;
    set(false);
  }

  // Comments (T). X's viewer has a desktop layout with the post's replies in
  // a drawer, following each swipe, but never turns it on: wide screens go to
  // the post page instead. It is one useState flag in the viewer component,
  // the one after [unused = false] and [current post]; we set it, and float
  // the drawer over the right edge as glass in X's own colours.
  const drawerEl = () => document.querySelector(X.drawer);
  function xDrawerSwitch() {
    let f = fiberOf(feedEl() ?? document.body);
    for (let n = 0; f && n < 120; f = f.return, n++) {
      const p = f.memoizedProps;
      if (!p || !('pinnedTweetId' in p) || typeof p.fetchTweetIfNeeded !== 'function') continue;
      const s = [];
      for (let h = f.memoizedState; h; h = h.next) if (typeof h.queue?.dispatch === 'function') s.push(h);
      for (let i = 0; i + 2 < s.length; i++) {
        const post = s[i + 1].memoizedState;
        if (s[i].memoizedState === false && (post === null || typeof post?.id_str === 'string') && typeof s[i + 2].memoizedState === 'boolean') return s[i + 2].queue.dispatch;
      }
      return null;
    }
    return null;
  }
  // ----- Design tokens: the ONLY place colours, glass, shadows and motion are
  // defined (see DESIGN.md). Component CSS below uses var(--name) only; the
  // comments drawer (outside our shadow root) reads the same values from here.
  // eval/design.test.js fails the build on a colour literal anywhere else.
  const TOKENS = {
    // same in every look and theme
    tastePalettes: {
      neon: ['Neon Sherbet', '325 95% 64%', '42 100% 59%'],
      slime: ['Swamp Disco', '89 94% 48%', '176 100% 48%'],
      comet: ['Blue Comet', '195 100% 58%', '257 100% 72%'],
      melon: ['Melon Glitch', '352 100% 67%', '96 90% 52%'],
      peach: ['Peach Static', '18 100% 66%', '310 93% 71%'],
      ghost: ['Ghost Radio', '175 80% 67%', '285 93% 72%'],
      lava: ['Lava Lamp', '4 100% 62%', '50 100% 59%'],
      candy: ['Candy Orbit', '311 92% 68%', '210 96% 67%'],
      beet: ['Beet Juice', '336 84% 55%', '268 87% 68%'],
      tide: ['Tidal Taffy', '211 100% 57%', '153 90% 57%'],
      citrus: ['Citrus UFO', '57 100% 54%', '173 89% 54%'],
      berry: ['Berry Fizz', '278 96% 68%', '2 98% 72%'],
      mono: ['Monochrome', '0 0% 100%', '0 0% 30%'], // black and white, for Minimal: bright white to deep grey
    },
    base: {
      heart: '#f91880', mark: '#1d9bf0', repost: '#00ba7c', warn: '#ffad1f',
      chili: '#f04444',
      'resolution-sd': '#f5a36b', 'resolution-hd': '#55c9ed', 'resolution-full-hd': '#69db9a', 'resolution-uhd': '#bc9cff',
      ink: '#0f1419', // X's near-black
      'on-video': '#ffffff', // white straight on the video (parked power button, guide)
      'badge-ring': 'rgba(0, 0, 0, .18)', // the Tailored badge's edge on bright glass
      'badge-ink': 'rgba(0, 0, 0, .8)', // marks on the taste gradient: every palette is bright, dark ink reads on all of them
      halo: 'drop-shadow(0 0 1px rgba(0, 0, 0, .9)) drop-shadow(0 1px 3px rgba(0, 0, 0, .6))',
      'halo-soft': 'drop-shadow(0 0 1px rgba(0, 0, 0, .9)) drop-shadow(0 1px 2px rgba(0, 0, 0, .5))',
      'halo-thin': 'drop-shadow(0 0 1px rgba(0, 0, 0, .9))',
      'halo-text': '0 1px 2px rgba(0, 0, 0, .72)',
      'hero-shadow': '0 calc(2px * var(--cs, 1)) calc(8px * var(--cs, 1)) rgba(0, 0, 0, .18)',
      'start-bg': 'rgba(15, 20, 25, .62)', 'start-fg': '#ffffff',
      'start-shadow': '0 2px 10px rgba(0, 0, 0, .25), 0 0 0 1px rgba(255, 255, 255, .1)',
      'start-glass': 'blur(12px)', 'start-key': 'rgba(255, 255, 255, .12)', 'start-key-line': 'rgba(255, 255, 255, .18)',
      'power-ring': 'rgba(255, 255, 255, .35)',
      scrim: 'rgba(0, 0, 0, .45)', // onboarding chooser only: dims the paused video behind it
      'toast-glass': 'blur(16px) saturate(1.4)',
      'seek-track': 'rgba(255, 255, 255, .16)', 'seek-buffer': 'rgba(255, 255, 255, .22)',
      'seek-knob': '#ffffff', 'seek-knob-shadow': '0 1px 4px rgba(0, 0, 0, .4)',
      // wheel guide: one high-contrast style on every look
      'guide-ring': '#ffffff', 'guide-ring-shadow': '0 0 0 1px rgba(0, 0, 0, .55), inset 0 0 0 1px rgba(0, 0, 0, .35)',
      'guide-bg': 'rgba(10, 12, 14, .86)', 'guide-fg': '#ffffff', 'guide-muted': 'rgba(255, 255, 255, .8)', 'guide-shadow': '0 4px 14px rgba(0, 0, 0, .35)',
      // Taste tags: acid gradient by strength (HSL parts, used as hsl(var(--x) / alpha))
      'acid-lime': '95 100% 55%', 'acid-cyan': '175 100% 55%', 'acid-mint': '160 100% 55%', 'acid-ring': '150 100% 55%',
      'caption-dark-top': 'rgba(13, 19, 27, .34)', 'caption-dark-bottom': 'rgba(7, 11, 17, .44)',
      'caption-ink': '#f5f8fb', 'caption-muted': '#d8e2e9',
      'dark-ink-shadow': '0 1px 2px rgba(3, 9, 15, .76)',
      'halo-ink-shadow': '0 0 2px rgba(3, 9, 15, .6), 0 1px 2px rgba(3, 9, 15, .85)', // light glass: white text holds on bright frames too
      'acid-magenta': '300 100% 70%', 'acid-magenta-glow': '300 100% 62%',
      spring: 'cubic-bezier(.34, 1.56, .64, 1)', out: 'cubic-bezier(.2, .8, .2, 1)',
      // corner radii, scaled with Size: pills (rail, chips, buttons), popups, menu rows, small tags
      'r-pill': 'calc(999px * var(--cs, 1))', 'r-pop': 'calc(16px * var(--cs, 1))', 'r-row': 'calc(10px * var(--cs, 1))', 'r-tag': 'calc(6px * var(--cs, 1))',
    },
    // Glass, dark (default)
    dark: {
      card: 'rgba(16, 18, 22, .6)', capcard: 'rgba(16, 18, 22, .5)', solid: '#16181c',
      line: 'rgba(255, 255, 255, .08)', fg: '#ffffff', muted: '#c3cad1', soft: 'rgba(255, 255, 255, .08)',
      hover: 'rgba(255, 255, 255, .09)', press: 'rgba(255, 255, 255, .16)', thumb: 'rgba(255, 255, 255, .18)',
      hero: '#f5f7f8', 'hero-fg': '#0f1419',
      shadow: '0 6px 22px rgba(0, 0, 0, .3)', glass: 'blur(18px) saturate(1.4)',
      'seg-thumb-shadow': '0 calc(1px * var(--cs, 1)) calc(4px * var(--cs, 1)) rgba(0, 0, 0, .16)',
      'switch-knob-on': '#0f1419',
      'glass-head': 'rgba(66, 82, 91, .79)', 'glass-body': 'rgba(27, 37, 45, .83)', 'glass-foot': 'rgba(15, 23, 31, .88)',
      'glass-edge-top': 'rgba(211, 237, 247, .28)', 'glass-edge-bottom': 'rgba(118, 146, 164, .11)',
      'glass-depth': 'rgba(10, 18, 28, .28)', 'glass-sheen': 'rgba(226, 248, 255, .05)',
      'drawer-glass': 'rgba(16, 24, 33, .48)', 'drawer-blur': 'blur(12px) saturate(1.18)',
      'key-top': 'rgba(192, 218, 230, .20)', 'key-bottom': 'rgba(19, 29, 40, .55)',
      'key-well': 'rgba(10, 18, 28, .52)', 'key-lip': 'rgba(178, 213, 232, .25)',
      'drawer-ink': '#e7e9ea', 'drawer-line': 'rgba(255, 255, 255, .1)',
    },
    // Glass, light: the same clear glass as dark, a shade lighter (frost, rim and
    // keys); text stays white so it reads on any video frame.
    light: {
      card: 'rgba(255, 255, 255, .16)', capcard: 'rgba(255, 255, 255, .14)', solid: '#2b3138',
      line: 'rgba(255, 255, 255, .14)', fg: '#ffffff', muted: '#dfe5ea', soft: 'rgba(255, 255, 255, .12)',
      hover: 'rgba(255, 255, 255, .144)', press: 'rgba(255, 255, 255, .24)', thumb: 'rgba(255, 255, 255, .26)',
      hero: '#ffffff', 'hero-fg': '#0f1419',
      shadow: '0 6px 22px rgba(0, 0, 0, .22)', glass: 'blur(20px) saturate(1.5) brightness(1.04)',
      'seg-thumb-shadow': '0 calc(1px * var(--cs, 1)) calc(4px * var(--cs, 1)) rgba(0, 0, 0, .16)',
      'switch-knob-on': '#0f1419',
      'glass-head': 'rgba(196, 212, 222, .68)', 'glass-body': 'rgba(116, 134, 146, .64)', 'glass-foot': 'rgba(82, 98, 110, .70)',
      'glass-edge-top': 'rgba(255, 255, 255, .42)', 'glass-edge-bottom': 'rgba(160, 190, 205, .16)',
      'glass-depth': 'rgba(10, 18, 28, .24)', 'glass-sheen': 'rgba(255, 255, 255, .09)',
      'drawer-glass': 'rgba(120, 138, 150, .42)', 'drawer-blur': 'blur(14px) saturate(1.2) brightness(1.08)',
      'key-top': 'rgba(235, 245, 250, .34)', 'key-bottom': 'rgba(70, 90, 104, .45)',
      'key-well': 'rgba(30, 44, 56, .40)', 'key-lip': 'rgba(225, 240, 248, .36)',
      'drawer-ink': '#f1f4f6', 'drawer-line': 'rgba(255, 255, 255, .14)',
    },
    // Minimal: no panels; everything white with a dark halo (always dark)
    minimal: {
      card: 'rgba(0, 0, 0, .4)', capcard: 'transparent', glass: 'none', shadow: 'none',
      fg: '#ffffff', muted: 'rgba(255, 255, 255, .86)', line: 'rgba(255, 255, 255, .3)', soft: 'rgba(0, 0, 0, .32)',
      hover: 'rgba(255, 255, 255, .126)', press: 'rgba(255, 255, 255, .22)', thumb: '#ffffff', hero: '#ffffff', 'hero-fg': '#000000', 'seg-thumb': '#ffffff', 'seg-on': '#000000',
      menu: 'rgba(0, 0, 0, .74)', 'tip-bg': 'transparent', keycap: 'rgba(255, 255, 255, .2)', 'tag-bg': 'rgba(255, 255, 255, .18)',
    },
    // Minimal rail and folded bar: no panel at all, the halo carries each icon
    minimalBar: {
      fg: '#ffffff', muted: 'rgba(255, 255, 255, .88)', line: 'rgba(255, 255, 255, .35)', hover: 'rgba(0, 0, 0, .252)', press: 'rgba(0, 0, 0, .4)',
      hero: '#ffffff', 'hero-fg': '#000000', soft: 'rgba(0, 0, 0, .32)', thumb: '#ffffff', 'seg-thumb': '#ffffff', 'seg-on': '#000000',
    },
  };
  const tokenCss = (map) => Object.entries(map).map(([k, v]) => `--${k}: ${v};`).join('\n    ');
  const drawerStyle = document.createElement('style');
  // Follows our look and theme: Glass as a dark or light panel, Minimal with
  // no panel and white text on a dark halo, like the rest of the controls.
  // X's own colours stay unless they would clash with the panel.
  function paintDrawer() {
    const minimal = settings.look === 'minimal';
    const light = !minimal && settings.theme === 'light';
    const rgb = (getComputedStyle(document.body).backgroundColor.match(/\d+/g) ?? [0, 0, 0]).map(Number);
    const xLight = rgb[0] * 0.299 + rgb[1] * 0.587 + rgb[2] * 0.114 > 128;
    const B = TOKENS.base;
    const T = light ? TOKENS.light : TOKENS.dark;
    const panel = minimal ? 'background: transparent; box-shadow: none;'
      : `background: color-mix(in srgb, ${T['drawer-glass']} ${settings.glassOpacity}%, transparent); -webkit-backdrop-filter: ${T['drawer-blur']}; backdrop-filter: ${T['drawer-blur']}; box-shadow: inset 0 1px ${T['glass-edge-top']}, 0 3px 12px ${T['glass-depth']};`;
    const ink = minimal ? `${X.drawer} * { color: ${TOKENS.minimal.fg} !important; border-color: ${TOKENS.minimal.line} !important; text-shadow: ${B['halo-text']}; }
${X.drawer} svg { filter: ${B['halo-thin']}; }`
      : light !== xLight ? `${X.drawer} * { color: ${T['drawer-ink']} !important; border-color: ${T['drawer-line']} !important; }` : '';
    const legibility = minimal ? '' : `text-shadow: ${B['dark-ink-shadow']};`;
    const clear = minimal || light !== xLight ? `\n${X.drawer} div:not([role="button"]) { background-color: transparent !important; }` : '';
    const css = `${X.drawer} { position: fixed !important; top: 12px; right: 12px; bottom: 12px; width: min(380px, calc(100vw - 24px)); display: flex; flex-direction: column; border-radius: 16px; overflow: hidden; ${panel} ${legibility} }
${X.drawer} > * { flex: 1 1 auto; width: 100% !important; min-height: 0; background: transparent !important; border: 0 !important; }
${X.drawer} :is([data-testid="cellInnerDiv"], article) { background: transparent !important; }
${ink}${clear}`;
    if (drawerStyle.textContent !== css) drawerStyle.textContent = css;
    if (!drawerStyle.isConnected) document.documentElement.append(drawerStyle);
  }
  // Open on every visit to scroll mode; T, the button or a click outside
  // closes it until the next visit.
  let commentsOpen = false;
  let drawerTries = 0;
  let drawerWas = false;
  function syncComments() {
    const want = live() && commentsOpen;
    const has = !!drawerEl();
    if (has !== drawerWas) { drawerWas = has; ui.placeCap(); }
    if (want) paintDrawer();
    else if (!has) drawerStyle.remove();
    if (want === has) { if (has) drawerTries = 0; return; }
    if (want && drawerTries >= 8) return;
    xDrawerSwitch()?.(want);
    if (want && ++drawerTries === 8) {
      commentsOpen = false;
      ui.syncComments();
      toast('Couldn’t open X’s comments', 'no comments drawer in X’s viewer', 'warn');
    }
  }
  function toggleComments(force) {
    commentsOpen = typeof force === 'boolean' ? force : !commentsOpen;
    drawerTries = 0;
    ui.syncComments();
    syncComments();
    ui.syncCaption();
  }
  // Tailored: the clip on screen is judged once when the page goes away.
  addEventListener('pagehide', () => { try { tailored.finish('exit'); } catch { /* never block unload */ } });
  // Tailored: opening a profile from the caption box or the comments counts.
  // The clip's own creator = a profile visit (creator +0.25); anyone else in
  // its comments = engagement with the clip.
  addEventListener('click', (e) => {
    if (!tailored.on() || !inViewer()) return;
    const path = e.composedPath?.() ?? [];
    const a = path.find((n) => n instanceof HTMLAnchorElement && n.href);
    if (!a || !(ui.owns(origin(e)) || inDrawer(origin(e)))) return;
    let u;
    try { u = new URL(a.href, location.href); } catch { return; }
    const handle = u.origin === location.origin && u.pathname.match(/^\/(\w{1,15})\/?$/)?.[1];
    if (!handle || /^(home|explore|i|search|notifications|messages|settings|compose)$/i.test(handle)) return;
    const own = handle.toLowerCase() === String(postAuthor(currentTweetId()).user ?? '').toLowerCase();
    tailored.acted(own ? 'profile' : 'comments');
  }, true);

  // A click outside the comments only closes them (like the menus): it goes
  // nowhere else. Our controls and X's popups (menus, dialogs, hover cards)
  // still work; the viewer itself is a dialog, so only those without the feed.
  const X_POPUP = '[role="menu"], [role="listbox"], [role="dialog"], [aria-modal="true"], [data-testid="HoverCard"]';
  const inXPopup = (t) => { const p = t instanceof Element && t.closest(X_POPUP); return !!p && !p.contains(feedEl()); };
  addEventListener('pointerdown', (e) => {
    const t = origin(e);
    if (!live() || !drawerEl() || inDrawer(t) || ui.owns(t) || ui.anyOpen() || inXPopup(t)) return;
    toggleComments(false);
    e.preventDefault();
    e.stopImmediatePropagation();
    eatClick = true;
    setTimeout(() => (eatClick = false), 1500); // in case no click follows
  }, true);
  // In the comments, x.com links and posts open in a new tab, so the feed
  // stays. Buttons, the reply box and other sites' links stay X's.
  // Selecting text opens nothing, so it can be copied: a drag that selects
  // is ignored, and a plain click waits a beat in case it becomes a
  // double or triple click (which selects words).
  const selecting = () => { const s = getSelection(); return !!s && !s.isCollapsed && !!String(s).trim(); };
  let openTimer = 0;
  addEventListener('click', (e) => {
    const t = origin(e);
    if (!live() || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !inDrawer(t) || typing(t)) return;
    let a = t.closest('a[href]');
    if (!a) {
      if (t.closest('button, [role="button"], [role="menuitem"], [role="tab"], input, label')) return;
      a = t.closest('article')?.querySelector('a[href*="/status/"] time')?.closest('a[href]');
    }
    if (!a || new URL(a.href).origin !== location.origin) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    clearTimeout(openTimer);
    if (selecting() || e.detail > 1) return;
    const href = a.href;
    openTimer = setTimeout(() => { if (!selecting()) window.open(href, '_blank', 'noopener'); }, 250);
  }, true);
  // Keeps X's UI invisible while it is shown for a press.
  const STEALTH = '[data-testid^="immersive-tweet-ui-content-container-"]:not(:has(video)) { opacity: 0 !important; transition: none !important; } [data-testid^="immersive-tweet-ui-content-container-"]:has(video) > :not(:has(video)):not(video) { opacity: 0 !important; transition: none !important; }';
  let stealthEl = null;
  let stealthTimer = 0;
  function stealth(on) {
    clearTimeout(stealthTimer);
    if (on) {
      if (!stealthEl) { stealthEl = document.createElement('style'); stealthEl.textContent = STEALTH; }
      if (!stealthEl.isConnected) document.documentElement.append(stealthEl);
    } else stealthTimer = setTimeout(() => stealthEl?.remove(), 900); // after X's fade-out
  }
  const later = (ms) => new Promise((res) => setTimeout(res, ms));
  function actionButtonPostId(button) {
    const overlay = button?.closest(X_UI);
    return overlay?.dataset.testid?.match(/^immersive-tweet-ui-content-container-(\d+)$/)?.[1];
  }
  async function poll(sel, tries, ms) {
    let b = xButton(sel);
    for (let i = 0; !b && i < tries; i++) {
      await later(ms);
      b = xButton(sel);
    }
    return b;
  }
  // Press X's button. Returns the prior state (true = active), or null if not found.
  const menuEl = document.createElement('style');
  // confirm: the menu item to pick after the press (repost), clicked before X's UI hides again.
  async function pressX(sel, onSel, confirm, id) {
    const press = async (b) => {
      const buttonId = sel === X.like ? actionButtonPostId(b) : null;
      if (currentTweetId() !== id || (buttonId && buttonId !== id)) return null;
      const was = b.dataset.testid === onSel;
      if (!confirm) { b.click(); return was; }
      // X's menu stays invisible while we pick from it
      menuEl.textContent = `[role="menu"]:has(${confirm}) { opacity: 0 !important; }`;
      document.documentElement.append(menuEl);
      b.click();
      let c = document.querySelector(confirm);
      for (let i = 0; !c && i < 15; i++) { await later(40); c = document.querySelector(confirm); }
      // the menu belongs to the post you pressed for, even if you swiped on
      // meanwhile: finish it, never leave X's menu open
      c?.click();
      setTimeout(() => menuEl.remove(), 300);
      return c ? was : null;
    };
    let b = xButton(sel);
    if (b) return press(b);
    const show = xUiSwitch();
    if (show) {
      stealth(true);
      show(false);
      b = await poll(sel, 15, 40);
      const was = b ? await press(b) : null;
      // hide X's UI again after the press
      setTimeout(() => { show(true); stealth(false); }, 120);
      if (b) return was;
    }
    b = await poll(sel, 6, 80);
    return b ? press(b) : null;
  }
  // What you just pressed, shown at once and kept until X's store agrees
  // (X updates it a moment later; reading it alone made the heart flicker and
  // let the next-wheel like twice, i.e. unlike). kind -> { id, on, until }
  const pressed = {};
  const PRESS_HOLD = 4000;
  const LIKE_HOLD = 30000;
  const knownLikes = new Map();
  function rememberLike(id, state) {
    knownLikes.delete(id);
    knownLikes.set(id, state);
    if (knownLikes.size > 200) knownLikes.delete(knownLikes.keys().next().value);
  }
  function likeState(id, fromStore, button) {
    if (!id) return false;
    const buttonId = actionButtonPostId(button);
    const native = buttonId === id ? button.dataset.testid === X.liked : undefined;
    const actual = typeof fromStore === 'boolean' ? fromStore : native;
    const previous = knownLikes.get(id);
    if (previous?.until && Date.now() <= previous.until && fromStore !== previous.on) return previous.on;
    if (typeof actual === 'boolean') {
      if (previous?.on !== actual || previous.until) rememberLike(id, { on: actual });
      return actual;
    }
    return previous?.on ?? false;
  }
  function actionState() {
    const id = currentTweetId();
    const t = id && getState()?.entities?.tweets?.entities?.[id];
    // The viewer can still show the previous slide while its URL updates.
    // Account flags on the current post take priority over visible controls;
    // the button is read only when X's store has no flag for the post.
    const like = id && xButton(X.like);
    const mark = id && xButton(X.bookmark);
    const rt = id && xButton(X.repost);
    const held = (kind, fromX) => {
      const p = pressed[kind];
      if (!p || p.id !== id || Date.now() > p.until) return fromX;
      if (fromX === p.on) delete pressed[kind]; // X caught up
      return p.on;
    };
    return {
      canLike: !!like || !!t,
      liked: likeState(id, t?.favorited ?? t?.legacy?.favorited, like),
      canMark: !!mark || !!t,
      marked: held('bookmark', t?.bookmarked ?? t?.legacy?.bookmarked ?? (mark ? mark.dataset.testid === X.bookmarked : false)),
      canRepost: !!rt || !!t,
      reposted: held('repost', t?.retweeted ?? t?.legacy?.retweeted ?? (rt ? rt.dataset.testid === X.reposted : false)),
    };
  }
  let pressing = false;
  async function toggleAction(kind) {
    if (pressing) return;
    pressing = true;
    const [sel, onSel, confirm] = { like: [X.like, X.liked], bookmark: [X.bookmark, X.bookmarked], repost: [X.repost, X.reposted, X.repostConfirm] }[kind];
    try {
      const id = currentTweetId();
      if (!id) return;
      const was = await pressX(sel, onSel, confirm, id);
      if (was !== null) {
        if (kind === 'like') rememberLike(id, { on: !was, until: Date.now() + LIKE_HOLD });
        else pressed[kind] = { id, on: !was, until: Date.now() + PRESS_HOLD };
      }
      if (currentTweetId() !== id) return; // you moved on: nothing to report
      if (was === null) return toast(`Couldn’t reach X’s ${kind} button`, 'no X action button for the video on screen', 'warn');
      ui.pulse(kind, !was);
      if (!was && tailored.on()) tailored.acted(kind); // like, bookmark, repost
      setTimeout(ui.syncActions, 350);
    } finally {
      pressing = false;
    }
  }

  // One wheel gesture (ended by 180 ms of quiet) calls fn once with +1 (down) or -1 (up).
  function wheelSteps(target, fn, enabled = () => true) {
    let ready = true;
    let quiet;
    target.addEventListener('wheel', (e) => {
      if (!enabled() || e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      e.preventDefault();
      e.stopPropagation();
      clearTimeout(quiet);
      quiet = setTimeout(() => (ready = true), 180);
      if (!ready) return;
      ready = false;
      fn(e.deltaY > 0 ? 1 : -1, e);
    }, { passive: false });
  }

  // Wheel on the play button: one speed step; up faster, down slower.
  function speedStep(dir) {
    const s = SPEEDS[clamp(SPEEDS.indexOf(settings.speed) - dir, 0, SPEEDS.length - 1)];
    if (s !== settings.speed) setSpeed(s);
    toast(s === 1 ? 'Normal speed' : `${s}×`, '', 'speed');
  }

  function downloadUrl(raw) {
    if (typeof raw !== 'string' || raw.length > 2048) return '';
    try {
      const url = new URL(raw);
      if (url.origin === 'https://video.twimg.com' && !url.username && !url.password && !url.hash &&
          /^\/(?:ext_tw_video|amplify_video|tweet_video)\/\d+\/[\w/-]+\.mp4$/.test(url.pathname)) return url.href;
    } catch { /* the player can expose a blob or an empty source */ }
    return '';
  }

  // Use the live player to identify the media in posts with several videos.
  // The post supplies the MP4 variants when the player is streaming HLS.
  function currentDownloadUrl(video, id) {
    return currentDownloadVariant(video, id)?.url ?? '';
  }

  function currentDownloadVariant(video, id) {
    const direct = downloadUrl(video.currentSrc);
    const playerSource = direct || findHls(video)?.url || video.currentSrc;
    const playing = X.mediaIdInUrl.exec(playerSource ?? '')?.[1];
    const tweets = getState()?.entities?.tweets?.entities;
    const tweet = tweets?.[id];
    const pooled = tailored.pool?.get(id)?.result;
    const groups = new Map();
    for (const source of [tweet, pooled]) {
      const post = source?.tweet ?? source;
      const original = (post?.legacy ?? post)?.retweeted_status_result?.result;
      const retweet = tweets?.[(post?.legacy ?? post)?.retweeted_status_id_str];
      for (const item of [post, original?.tweet ?? original, retweet]) {
        for (const media of X.mediaOf(item)) {
          if (!media?.video_info) continue;
          const variants = (media.video_info.variants ?? []).map((variant) => ({
            url: downloadUrl(variant?.url), bitrate: Number(variant?.bitrate) || 0,
          })).filter((variant) => variant.url);
          const mediaId = X.mediaIdInUrl.exec(variants[0]?.url ?? '')?.[1] ??
            String(media.id_str ?? media.media_key ?? '').match(/\d+$/)?.[0];
          if (!mediaId) return null;
          const best = variants.sort((a, b) => b.bitrate - a.bitrate)[0];
          if (!groups.has(mediaId) || best?.bitrate > (groups.get(mediaId)?.bitrate ?? -1)) groups.set(mediaId, best);
        }
      }
    }
    if (playing) {
      if (groups.size && !groups.has(playing)) return null;
      return groups.get(playing) ?? (direct ? { url: direct, bitrate: 0 } : null);
    }
    if (groups.size !== 1) return null;
    return groups.values().next().value ?? null;
  }

  // Hover text for the download button: resolution from the MP4 path. Nothing is fetched.
  function downloadTip(video, id) {
    const variant = video && id ? currentDownloadVariant(video, id) : null;
    if (!variant?.url) return 'Download';
    const parts = ['Download'];
    const dims = /\/(\d{2,5})x(\d{2,5})\//.exec(new URL(variant.url).pathname);
    const lines = dims ? Math.min(+dims[1], +dims[2]) : video.videoWidth && video.videoHeight ? Math.min(video.videoWidth, video.videoHeight) : 0;
    if (lines) parts.push(`${lines}p`);
    return parts.join(' · ');
  }

  function bindDownload(button, andSkip, managed = false) {
    let request;
    button.addEventListener('xvs:download-request', () => {
      button.removeAttribute('data-xvs-download');
      request = null;
      if (!live() || (andSkip && (feedNow() !== 'tailored' || !settings.download))) return;
      const id = currentTweetId() || location.pathname.match(statusPath)?.[2];
      const video = currentVideo();
      if (!video || !/^\d{1,25}$/.test(id ?? '') || (andSkip && !tailored.current())) {
        toast('Couldn’t identify this clip', '', 'download');
        return;
      }
      const url = currentDownloadUrl(video, id);
      if (!url) {
        if (managed) ui.showToast('No direct MP4', 'download', downloadPostUrl(id));
        else toast('No matching MP4 for this clip', '', 'download');
        return;
      }
      request = { id, video, url, ...(managed ? { postUrl: downloadPostUrl(id) } : {}) };
      button.setAttribute('data-xvs-download', JSON.stringify({ id, url }));
      if (managed) toast('Requesting browser download', '', 'download');
    });
    button.addEventListener('xvs:download-result', (e) => {
      if (!request) return;
      const clip = request;
      request = null;
      if (managed && e.detail === 'unavailable') {
        bufferUserscriptDownload(clip, button, andSkip);
        return;
      }
      if (e.detail !== 'started') {
        toast('Couldn’t start download', '', 'download');
        return;
      }
      toast('Download started', '', 'download');
      if (andSkip) finishDownloadAndSkip(clip);
    });
  }

  function finishDownloadAndSkip({ id, video, url }) {
    if (!live() || feedNow() !== 'tailored' || currentTweetId() !== id ||
        currentVideo() !== video || currentDownloadUrl(video, id) !== url) return;
    if (!tailored.isMarked(id)) tailored.more();
    step(1, 'download');
  }

  const USER_DOWNLOAD_LIMIT = 500 * 1024 * 1024; // read into memory, then saved
  async function readDownload(response) {
    if (response.status !== 200 || !/^video\/mp4(?:\s*;|$)/i.test(response.headers.get('content-type') ?? '')) {
      await response.body?.cancel();
      throw new Error('X didn’t return a full MP4');
    }
    if (Number(response.headers.get('content-length')) > USER_DOWNLOAD_LIMIT) {
      await response.body?.cancel();
      return null;
    }
    const reader = response.body.getReader();
    const chunks = [];
    let bytes = 0;
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > USER_DOWNLOAD_LIMIT) {
          await reader.cancel();
          return null;
        }
        chunks.push(value);
      }
      if (!bytes) throw new Error('X returned an empty MP4');
      return new Blob(chunks, { type: 'video/mp4' });
    } finally {
      reader.releaseLock();
    }
  }

  let userscriptDownloadPending = false;
  const EXTENSION_URL = 'https://github.com/n1Stark/x-vibe-scroll#--extension';
  function downloadPostUrl(id) {
    const post = currentPost();
    const postPath = post?.id === id ? post.user : 'i/web';
    return `https://x.com/${postPath}/status/${id}`;
  }
  function downloadInUserscript(event, andSkip = false) {
    const button = event.currentTarget;
    if (!event.isTrusted || !live() || userscriptDownloadPending || button.disabled) return;
    if (andSkip && (feedNow() !== 'tailored' || !tailored.current())) return;
    const id = currentTweetId() || location.pathname.match(statusPath)?.[2];
    const video = currentVideo();
    if (!video || !/^\d{1,25}$/.test(id ?? '')) {
      toast('Couldn’t identify this clip', '', 'download');
      return;
    }
    const postUrl = downloadPostUrl(id);
    const url = currentDownloadUrl(video, id);
    if (!url) { ui.showToast('No direct MP4', 'download', postUrl); return; }
    return bufferUserscriptDownload({ id, video, url, postUrl }, button, andSkip);
  }

  async function bufferUserscriptDownload({ id, video, url, postUrl = downloadPostUrl(id) }, button, andSkip) {
    if (userscriptDownloadPending) return;
    userscriptDownloadPending = true;
    if (!andSkip) button.disabled = true;
    toast('Preparing download', '', 'download');
    try {
      const response = await nativeFetch.call(window, url, {
        mode: 'cors', credentials: 'omit', redirect: 'error', signal: AbortSignal.timeout(120000),
      });
      const clip = await readDownload(response);
      if (!clip) { ui.showToast('Over 500 MB: get the extension', 'download', { href: EXTENSION_URL, label: 'Extension on GitHub' }); return; }
      const link = document.createElement('a');
      const objectUrl = URL.createObjectURL(clip);
      link.href = objectUrl;
      link.download = `x-${id}.mp4`;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 30000);
      toast('Video sent to browser downloads', '', 'download');
      if (andSkip) finishDownloadAndSkip({ id, video, url });
    } catch {
      toast('Couldn’t download this MP4', '', 'download');
    } finally {
      userscriptDownloadPending = false;
      if (!andSkip) button.disabled = false;
    }
  }

  // A click outside that only closes our open menu goes nowhere else:
  // X never sees it, so its overlay doesn't open.
  let eatClick = false;
  for (const type of ['mousedown', 'pointerup', 'mouseup', 'click']) {
    addEventListener(type, (e) => {
      if (!eatClick) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (type === 'click') eatClick = false;
    }, true);
  }
  // A real click on the video shows X's overlay (X toggles it itself).
  addEventListener('click', (e) => {
    if (!settings.xOverlay || !live() || !e.isTrusted || ui.owns(origin(e)) || onXControl(origin(e))) return;
    if (feedEl()?.contains(e.target)) xUiGuard(false);
  }, true);

  // Tailored: a click on the video (not on any control) opens the quick
  // reactions next to it: Like (X's), Nudge, Super Like. With "Click shows
  // X's controls" on, the click is X's instead. A double click is never one.
  addEventListener('click', (e) => {
    if (settings.xOverlay || !live() || !e.isTrusted || e.button !== 0 || feedNow() !== 'tailored' || onboard.blocking()) return;
    const t = origin(e);
    if (ui.owns(t) || !(t instanceof Element) || !feedEl()?.contains(t) || inDrawer(t) || onXControl(t) || t.closest('a[href], button, [role="button"], [role="slider"], input')) return;
    ui.quickAt(e.clientX, e.clientY, e.detail);
  }, true);

  // Event target, including inside the shadow root.
  const origin = (e) => e.composedPath?.()[0] ?? e.target;
  const typing = (t) => t instanceof Element && !!t.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"], [role="textbox"], :is(.meter, .trk)[role="slider"]');

  function toggleCollapsed(force) {
    settings.collapsed = typeof force === 'boolean' ? force : !settings.collapsed;
    settings.tucked = false;
    saveSettings();
    ui.syncCollapsed();
  }
  function toggleTucked(force) {
    settings.tucked = typeof force === 'boolean' ? force : !settings.tucked;
    saveSettings();
    ui.syncCollapsed();
  }
  function setPower(on) {
    debugLog('power', on ? 'on' : 'off');
    settings.off = !on;
    saveSettings();
    if (!on) {
      onboard.cancel('power');
      tailored.finish('exit');
      ui.closeAll(false);
      xUiGuard(false);
      if (inViewer() && urlMode() === 'creator') switchFeed(mainFeed);
    } else { if (inViewer()) keepXUiHidden(); wake(); }
    ui.syncPower();
    toast(on ? 'Controls on' : 'Power or Shift + X', '', 'power');
  }
  function toggleSeekbar() {
    settings.seekbar = !settings.seekbar;
    saveSettings();
    ui.syncPanel();
    ui.syncCollapsed();
    ui.syncProgress();
    toast(settings.seekbar ? 'Progress bar on' : 'Progress bar off', '', 'line');
  }

  // Keyboard, in capture phase to run before X's shortcuts (X focuses its
  // Close button, so Space would otherwise close the viewer).
  const KEYS = [
    ['Space', 'Play or pause'],
    ['↑  ↓', 'Previous or next video'],
    ['←  →', 'Back or forward 5 seconds'],
    ['O', 'Loop the video on or off'],
    ['N', 'Auto-scroll on or off'],
    ['L', 'Like'],
    ['B', 'Bookmark'],
    ['R', 'Repost'],
    ['T', 'Comments'],
    ['C', 'Switch to Creator and back'],
    ['A', 'Switch to Tailored and back'],
    ['+  −', 'Tailored: Super Like or less like this'],
    ['P', 'Progress bar on or off'],
    ['D', 'Caption box on or off'],
    ['I', 'Click shows X’s own controls, on or off'],
    ['E', 'Hide or show the controls'],
    ['H', 'This help'],
    ['V', 'Open or close scroll mode'],
    ['Shift  +  X', 'Power controls on or off'],
  ];
  addEventListener(
    'keydown',
    (e) => {
      const t = origin(e);
      // Esc closes open menus before reaching X
      if (e.key === 'Escape' && inViewer() && ui.quickOpen()) return stop(e, () => ui.closeQuick());
      if (e.key === 'Escape' && inViewer() && ui.anyOpen()) return stop(e, ui.closeTopMenu);
      if (ui.editingTaste()) {
        // X may take focus just before the clip-change tick. Don't send a stray key to its viewer.
        if (!ui.owns(t)) return stop(e, () => ui.refreshTaste());
        return;
      }
      if (!settings.shortcuts || e.isComposing || e.ctrlKey || e.metaKey || e.altKey || typing(t)) return;
      if (!inViewer()) {
        if ((e.key === 'v' || e.key === 'V') && !e.shiftKey && !e.repeat && videoOnScreen()) stop(e, () => open());
        return;
      }
      if (settings.off) return; // keys never bring the controls up; only the mouse near them does
      if (ui.owns(t)) {
        if (t.closest('.pop:not(.tastebox)')) return; // the menu handles its own keys (the Taste box lets them through, so you can watch it learn)
        if (e.code === 'Space' || e.key === 'Enter') return; // Space / Enter activate our buttons
      }
      if (typeof e.key !== 'string') return; // autofill and synthetic keydowns can carry no key
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const actions = {
        ArrowDown: () => step(1, 'key'),
        ArrowUp: () => step(-1, 'key'),
        ArrowLeft: () => seekBy(-5), ArrowRight: () => seekBy(5),
        l: () => toggleAction('like'),
        b: () => toggleAction('bookmark'),
        r: () => toggleAction('repost'),
        t: () => toggleComments(),
        c: () => switchFeed(urlMode() === 'creator' ? mainFeed : 'creator'),
        a: () => switchFeed(feedNow() === 'tailored' ? 'related' : 'tailored'),
        p: toggleSeekbar,
        d: () => ui.toggleCaption(),
        e: () => toggleTucked(),
        h: () => ui.toggle('help'),
        v: close,
        o: () => setEndAction('loop'),
        n: () => setEndAction('auto'),
        i: toggleXOverlay,
      };
      if (feedNow() === 'tailored' && !e.repeat && ['+', '=', '-', '_'].includes(e.key)) {
        ui.noteControl(ui.keyControl(e.key));
        pressLog(e.key, 'key');
        return stop(e, () => (e.key === '-' || e.key === '_' ? tailored.less() : tailored.more()));
      }
      if (e.shiftKey) return;
      const act = e.code === 'Space' ? togglePlay : e.repeat && 'lbrtcapdehvoni'.includes(k) ? null : actions[k];
      if (!act) return;
      const name = e.code === 'Space' ? 'Space' : k;
      ui.noteControl(ui.keyControl(name));
      if (!e.repeat) pressLog(name, 'key');
      stop(e, act);
    },
    true
  );
  function stop(e, fn) {
    e.preventDefault();
    e.stopImmediatePropagation();
    fn();
  }
  // Debug log: each press with its source, repeats counted (3 s), and a note
  // when nothing you can see changed half a second later.
  const press = { name: '', n: 0, at: 0 };
  const PRESS_MOVES = new Set(['seekback', 'seekfwd', 'ArrowLeft', 'ArrowRight', 'vol']); // time moves anyway: seekBy logs these
  function pressLog(name, src) {
    const now = performance.now();
    press.n = press.name === name && now - press.at < 3000 ? press.n + 1 : 1;
    press.name = name;
    press.at = now;
    debugLog('press', name, src, press.n > 1 ? `×${press.n}` : '');
    if (PRESS_MOVES.has(name)) return;
    const before = ui.stateSig();
    setTimeout(() => { if (ui.stateSig() === before) debugLog('press', name, src, 'no visible change'); }, 500);
  }
  // A click on the video shows X's own controls (caption, buttons, its player bar) when on.
  function toggleXOverlay() {
    settings.xOverlay = !settings.xOverlay;
    if (!settings.xOverlay) keepXUiHidden();
    saveSettings();
    ui.syncPanel();
    toast(settings.xOverlay ? 'Click shows X’s controls: on' : 'Click shows X’s controls: off', '', 'eye');
  }

  // Clicks show the controls and never pause.
  addEventListener('pointerdown', (e) => live() && ui.nearControls(e.clientX, e.clientY) && wake(), true);

  // UI, in a shadow root to isolate styles from X.

  // SVG icon bodies, parsed with DOMParser (no innerHTML).
  const P = {
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    unlock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 017.6-1.8"/>',
    x: '<path fill="currentColor" stroke="none" d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z"/>', // X's logo (local, drawn in place of the letter)
    up: '<path d="M6 14.5l6-6 6 6"/>',
    down: '<path d="M6 9.5l6 6 6-6"/>',
    loop: '<path d="M12 12c-2.1-2.7-3.7-4-5.6-4a4 4 0 000 8c1.9 0 3.5-1.3 5.6-4zm0 0c2.1 2.7 3.7 4 5.6 4a4 4 0 000-8c-1.9 0-3.5 1.3-5.6 4z"/>', // infinity: not the repost arrows
    autonext: '<path d="M7 6l5 5 5-5"/><path d="M7 12.5l5 5 5-5"/>',
    rewind: '<path d="M5 12a7 7 0 107-7H9"/><path d="M11.5 2.5L9 5l2.5 2.5"/>',
    fwd: '<path d="M19 12a7 7 0 11-7-7h3"/><path d="M12.5 2.5L15 5l-2.5 2.5"/>',
    bug: '<rect x="8" y="7.5" width="8" height="12" rx="4"/><path d="M12 12v7.5M8 13H4.5M19.5 13H16M8.3 17l-3 1.8M15.7 17l3 1.8M9.5 8L7.5 5.5M14.5 8l2-2.5"/>',
    play: '<path d="M8 5.8v12.4a.8.8 0 001.2.7l9.6-6.2a.8.8 0 000-1.4L9.2 5.1A.8.8 0 008 5.8z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
    speaker: '<path d="M4 9.5h3l4.5-4v13l-4.5-4H4z" fill="currentColor" stroke-linejoin="round"/><path class="w1" d="M15 9.5a3.5 3.5 0 010 5"/><path class="w2" d="M17.5 7a7 7 0 010 10"/>',
    muted: '<path d="M4 9.5h3l4.5-4v13l-4.5-4H4z" fill="currentColor" stroke-linejoin="round"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>',
    heart: '<path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.6-7.5 10-7.5 10z"/>',
    repost: '<path d="M4.5 9l3-3 3 3M7.5 6v9.5a2 2 0 002 2H13"/><path d="M19.5 15l-3 3-3-3M16.5 18V8.5a2 2 0 00-2-2H11"/>',
    talk: '<path d="M12 4.5c4.4 0 8 2.9 8 6.5s-3.6 6.5-8 6.5c-.9 0-1.8-.1-2.6-.4L5 19l1.1-3.6C4.8 14.2 4 12.7 4 11c0-3.6 3.6-6.5 8-6.5z" stroke-linejoin="round"/>',
    download: '<path d="M12 4v11m-4-4 4 4 4-4M5 16v3h14v-3" stroke-linecap="round" stroke-linejoin="round"/>',
    mark: '<path d="M7 4.5h10a.5.5 0 01.5.5v14.6l-6-4.1-5.5 4.1V5a.5.5 0 01.5-.5z" transform="translate(.5 0)"/>',
    minimize: '<path d="M14 4v6h6M10 20v-6H4"/>',
    expand: '<path d="M14 4h6v6M10 20H4v-6"/>',
    related: '<path d="M10 3.5l1.6 4.9 4.9 1.6-4.9 1.6L10 16.5l-1.6-4.9L3.5 10l4.9-1.6z" fill="currentColor" stroke="none"/><path d="M17.5 13.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" fill="currentColor" stroke="none"/>',
    creator: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.8 20a7.2 7.2 0 0114.4 0"/>',
    tailored: '<path d="M4.5 7h9M17.5 7h2M4.5 17h3M11.5 17h8"/><circle cx="15.5" cy="7" r="2"/><circle cx="9.5" cy="17" r="2"/>',
    more: '<path d="M3.5 17l6-6 4 4 7-7.5"/><path d="M15 7.5h5.5V13"/>', // trending up: More of
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    close: '<path d="M7 7l10 10M17 7L7 17"/>',
    save: '<path d="M5.5 4.5h10l3 3v12h-13z" stroke-linejoin="round"/><path d="M8.5 4.5v4.5h6V4.5M8.5 19.5v-5h7v5"/>',
    undo: '<path d="M9 14.5L4.5 10 9 5.5"/><path d="M4.5 10H15a4.5 4.5 0 010 9h-3"/>',
    pen: '<path d="M5 19l4-.9L19.3 7.8l-3.1-3.1L5.9 15zM14.5 6.4l3.1 3.1" stroke-linejoin="round"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    palette: '<path d="M12 3a9 9 0 100 18h1a1.7 1.7 0 001.2-2.9 1.7 1.7 0 011.2-2.9H18a3 3 0 003-3A9 9 0 0012 3z"/><circle cx="7.5" cy="10" r=".8" fill="currentColor"/><circle cx="11" cy="7" r=".8" fill="currentColor"/><circle cx="15.5" cy="8" r=".8" fill="currentColor"/>',
    chili: '<g transform="translate(4.6 4.6) scale(.8)"><path d="M16 7c0-2 1.4-3.6 3.5-4M17 7c2.4 0 3.7 1.9 3.2 4.2-.9 4.2-4.6 7.6-9.5 8.8-2.9.7-5.5.4-7.4-.2 4.7-1.2 7.4-4.3 8.7-8.8.7-2.5 2.1-4 5-4Z" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M6 1.8l1.05 3.15L10.2 6 7.05 7.05 6 10.2 4.95 7.05 1.8 6l3.15-1.05z" fill="currentColor" stroke="none"/>',
    less: '<path d="M3.5 7l6 6 4-4 7 7.5"/><path d="M15 16.5h5.5V11"/>', // trending down: Less of / Less like this
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    stars: '<path d="M9 3l1.4 4.1 4.1 1.4-4.1 1.4L9 14l-1.4-4.1L3.5 8.5l4.1-1.4z" fill="currentColor" stroke="none"/><path d="M17.5 12.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z" fill="currentColor" stroke="none"/>',
    chev: '<path d="M9.5 6l6 6-6 6"/>',
    back: '<path d="M14.5 6l-6 6 6 6"/>',
    speed: '<circle cx="12" cy="12" r="8.5"/><path d="M10.2 9v6l4.8-3z" fill="currentColor" stroke="none"/>',
    line: '<path d="M4 12h8"/><path d="M12 12h8" opacity=".35"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/>',
    bars: '<path d="M6 19v-4M10 19V9M14 19v-7M18 19V5"/>',
    // Super Like / Less: thumbs up and down
    thumbUp: '<path d="M7.5 10.5v9h-3v-9z" stroke-linejoin="round"/><path d="M7.5 10.5l3.8-6.6c1.5 0 2.5 1.2 2.1 2.7l-.8 3.4h5.1c1.3 0 2.2 1.2 1.9 2.4l-1.3 5.8c-.2 1-1.1 1.6-2.1 1.6H7.5" stroke-linejoin="round"/>',
    thumbDown: '<g transform="matrix(1 0 0 -1 0 24)"><path d="M7.5 10.5v9h-3v-9z" stroke-linejoin="round"/><path d="M7.5 10.5l3.8-6.6c1.5 0 2.5 1.2 2.1 2.7l-.8 3.4h5.1c1.3 0 2.2 1.2 1.9 2.4l-1.3 5.8c-.2 1-1.1 1.6-2.1 1.6H7.5" stroke-linejoin="round"/></g>',
    brain: '<path d="M12 5.5a3 3 0 00-5.2-1.6A3 3 0 004 7.5a3 3 0 00-.5 5 3.2 3.2 0 002.5 5 3 3 0 006 .5z" stroke-linejoin="round"/><path d="M12 5.5a3 3 0 015.2-1.6A3 3 0 0120 7.5a3 3 0 01.5 5 3.2 3.2 0 01-2.5 5 3 3 0 01-6 .5z" stroke-linejoin="round"/><path d="M12 5.5v13M8 10.5a2 2 0 002-2M16 10.5a2 2 0 01-2-2M8.5 14.5H10M15.5 14.5H14" stroke-linecap="round"/>',
    shuffle: '<path d="M16 4h4v4"/><path d="M20 4l-6.5 6.5"/><path d="M4 20l6.5-6.5"/><path d="M16 20h4v-4"/><path d="M20 20L4 4"/>',
    repeat: '<path d="M4 11V9.5A3.5 3.5 0 017.5 6H19"/><path d="M16 3l3 3-3 3"/><path d="M20 13v1.5a3.5 3.5 0 01-3.5 3.5H5"/><path d="M8 21l-3-3 3-3"/>',
    tip: '<path d="M5 6.5h14a1.5 1.5 0 011.5 1.5v7a1.5 1.5 0 01-1.5 1.5h-7l-4 3v-3H5A1.5 1.5 0 013.5 15V8A1.5 1.5 0 015 6.5z"/>',
    size: '<path d="M3.5 18l4.5-12 4.5 12M5.2 13.5h5.6"/><path d="M14.5 18l3-8 3 8M15.6 15.3h3.8"/>',
    sun: '<circle cx="12" cy="12" r="3.8"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
    eye: '<path d="M3.5 12s3-6 8.5-6 8.5 6 8.5 6-3 6-8.5 6-8.5-6-8.5-6z"/><circle cx="12" cy="12" r="2.5"/>',
    power: '<path d="M12 4v7.5"/><path d="M7.2 7.3a7 7 0 109.6 0"/>',
    hide: '<path d="M3.5 12s3-6 8.5-6 8.5 6 8.5 6-3 6-8.5 6-8.5-6-8.5-6z"/><circle cx="12" cy="12" r="2.5"/><path d="M4.5 4.5l15 15"/>',
    cc: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M10.5 10.3a2.2 2.2 0 100 3.4M17 10.3a2.2 2.2 0 100 3.4"/>',
    keys: '<rect x="3" y="6.5" width="18" height="11" rx="2"/><path d="M7 10h.01M10.5 10h.01M14 10h.01M17 10h.01M8 14h8"/>',
    pin: '<path d="M9.5 4.5h5l-.8 5.2 2.8 2.8h-9l2.8-2.8z" stroke-linejoin="round"/><path d="M12 12.5v6.5"/>',
    text: '<path d="M5 7h14M5 12h14M5 17h9"/>',
    wheel: '<rect x="7" y="3.5" width="10" height="17" rx="5"/><path class="wh" d="M12 7.5v2.5"/>',
    reel: '<rect x="6.5" y="3" width="11" height="18" rx="3"/><path d="M10.5 9.3v5.4l4.3-2.7z" fill="currentColor" stroke="none"/>',
    cog: (() => {
      const pts = [];
      for (let i = 0; i < 16; i++) {
        const a0 = (i / 16) * Math.PI * 2 - Math.PI / 16;
        const a1 = a0 + Math.PI / 8;
        const r = i % 2 ? 7 : 9.25;
        for (const a of [a0 + 0.06, a1 - 0.06]) pts.push(`${(12 + r * Math.cos(a)).toFixed(2)} ${(12 + r * Math.sin(a)).toFixed(2)}`);
      }
      return `<path d="M${pts.join('L')}Z" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.75"/>`;
    })(),
  };
  function svg(body, cls = '') {
    const markup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${cls ? ` class="${cls}"` : ''}>${body}</svg>`;
    return document.importNode(new DOMParser().parseFromString(markup, 'image/svg+xml').documentElement, true);
  }  // Tailored (Beta)'s mark: the chili with its stars in a circle of your taste gradient
  function tbadge() {
    const b = document.createElement('span');
    b.className = 'tbadge';
    b.setAttribute('aria-hidden', 'true');
    b.append(svg(P.chili));
    return b;
  }

  const fmt = (s) => {
    if (!isFinite(s) || s < 0) return '0:00';
    s = Math.floor(s);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = String(s % 60).padStart(2, '0');
    return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
  };

  // 'light' or 'dark', from X's page background.
  const CSS = `
  :host { all: initial; }
  * { box-sizing: border-box; }
  /* tokens:start (generated from TOKENS; edit the values there) */
  .root {
    ${tokenCss({ ...TOKENS.base, ...TOKENS.dark })}
    font: 500 calc(13px * var(--ts, 1))/1.3 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji";
    color: var(--fg);
    --track-start: hsl(var(--taste-start, var(--acid-lime)) / .70);
    --track-end: hsl(var(--taste-end, var(--acid-cyan)) / .95);
    --track-gradient: linear-gradient(90deg, var(--track-start), var(--track-end));
    -webkit-font-smoothing: antialiased;
  }
  .root[data-theme="light"] {
    ${tokenCss(TOKENS.light)}
  }
  /* looks: Glass puts everything on see-through panels. Minimal drops the
     panels: like a video player, everything is white with a dark halo so it
     reads on any frame, and menus sit on a light shade without blur.
     Minimal is always white, so light mode only changes Glass. */
  .root[data-look="minimal"] {
    ${tokenCss(TOKENS.minimal)}
    text-shadow: var(--halo-text);
  }
  .root[data-look="minimal"] :is(.rail, .pill, .seekctl) {
    ${tokenCss(TOKENS.minimalBar)}
  }
  /* tokens:end */
  .root[data-look="minimal"] :is(.pop, .help, .capbox, .toast, .ob-card) svg { filter: var(--halo-soft); }
  .root[data-look="minimal"] .ib.hero { text-shadow: none; }
  .root[data-look="minimal"] :is(.rail, .pill, .seekctl) { color: var(--fg); background: transparent; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .root[data-look="minimal"] :is(.rail, .pill, .seekctl) > * { filter: var(--halo); }
  [hidden] { display: none !important; }
  button { font: inherit; color: inherit; margin: 0; }
  svg { width: 16px; height: 16px; display: block; }
  button:focus-visible, input:focus-visible, .seek:focus-visible { outline: 2px solid var(--fg); outline-offset: 2px; }
  kbd {
    display: inline-block; min-width: calc(20px * var(--cs, 1)); padding: calc(1px * var(--cs, 1)) calc(6px * var(--cs, 1)); border: 0;
    border-radius: var(--r-tag); background: var(--soft); font: 600 calc(11px * var(--ts, 1))/1.5 ui-monospace, SFMono-Regular, Menlo, monospace;
    text-align: center; color: var(--fg); white-space: pre;
  }

  /* start button */
  .start {
    position: fixed; right: 0; top: 0; z-index: 2147483646;
    display: flex; align-items: center; height: 32px; padding: 0 8px; gap: 0;
    border: 0; border-radius: 999px; cursor: pointer;
    background: var(--start-bg); color: var(--start-fg); box-shadow: var(--start-shadow);
    -webkit-backdrop-filter: var(--start-glass); backdrop-filter: var(--start-glass);
    opacity: 0; pointer-events: none; transform: scale(.92);
    transition: opacity .18s, gap .25s var(--out), transform .2s var(--spring);
  }
  .start.on { opacity: .9; pointer-events: auto; transform: none; }
  .start .label { max-width: 0; overflow: hidden; white-space: nowrap; display: flex; align-items: center; gap: 7px; font-size: calc(12.5px * var(--ts, 1)); font-weight: 600; transition: max-width .3s var(--out); }
  .start kbd { background: var(--start-key); border-color: var(--start-key-line); color: var(--start-fg); min-width: calc(18px * var(--cs, 1)); padding: 0 calc(5px * var(--cs, 1)); }
  .start.on:hover, .start.on:focus-visible { opacity: 1; gap: 7px; }
  .start:hover .label, .start:focus-visible .label { max-width: 160px; }
  .start:active { transform: scale(.94); }
  .start.nudge { animation: nudge .5s var(--spring); }
  @keyframes nudge { 30% { transform: translateX(-4px); } 60% { transform: translateX(3px); } }

  /* rail (also the folded bar), and the hide button just below it */
  .rail, .pill {
    position: fixed; z-index: 2147483647; left: 0; top: 0;
    display: flex; flex-direction: column; align-items: center;
    background: var(--card); box-shadow: var(--shadow); color: var(--fg); border-radius: var(--r-pill);
    -webkit-backdrop-filter: var(--glass); backdrop-filter: var(--glass);
    transition: opacity .35s var(--out), transform .35s var(--out);
    touch-action: none; cursor: grab; user-select: none; animation: rise .3s var(--out);
  }
  .rail, .pill { min-width: calc(30px * var(--cs, 1)); padding: calc(3px * var(--cs, 1)) calc(3px * var(--cs, 1)); } /* wide enough for the time */
  .rail { gap: calc(1px * var(--cs, 1)); }
  .pill { gap: calc(3px * var(--cs, 1)); } /* hide and power: their keys must not touch */
  .rail.folded :is(.seg, .taste[hidden] + .sep, #cog, #fold, #mark, #repost), .rail:not(.folded) #unfold { display: none; }
  .rail > .taste { margin-top: calc(2px * var(--cs, 1)); } /* with the feed switch: a control for the whole Tailored feed */
  .rail.tucked { visibility: hidden; }
  @keyframes rise { from { opacity: 0; transform: scale(.96); } }
  .dragging { transition: none !important; cursor: grabbing; }
  .rail { transition: opacity .35s var(--out), transform .35s var(--out), background .35s, box-shadow .35s; }
  /* the time is first in and last out: the rest wait a beat to come back and leave at once */
  .rail > *, .pill > * { transition: opacity .35s var(--out) .15s; }
  .rail > .time, .pill > .time { transition-delay: 0s; }
  .rail.idle:not(:hover):not(:focus-within):not(.dragging) { background: transparent; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .rail.idle:not(:hover):not(:focus-within):not(.dragging) > :not(.time) { opacity: 0; pointer-events: none; transition-delay: 0s; }
  /* the time stays, dim; it fades last and lights up under the mouse */
  .rail.idle:not(:hover):not(:focus-within):not(.dragging) > .time { opacity: .35; transition: opacity .6s var(--out) 1.2s; }
  .rail.idle > .time:hover { opacity: 1 !important; transition-delay: 0s !important; }
  .rail.idle.asleep:not(:hover):not(.near) > .time, .pill.idle.asleep:not(:hover):not(.near) > .time { opacity: 0; transition: opacity .6s var(--out); }
  .pill { transition: opacity .35s var(--out), background .35s, box-shadow .35s; }
  .pill.idle:not(:hover):not(:focus-within):not(.dragging) { background: transparent; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .pill.idle:not(:hover):not(:focus-within):not(.dragging) > :not(.time) { opacity: 0; pointer-events: none; transition-delay: 0s; }
  .pill.idle:not(:hover):not(:focus-within):not(.dragging) > .time { opacity: .35; transition: opacity .6s var(--out) 1.2s; }
  .pill.idle > .time:hover { opacity: 1 !important; transition-delay: 0s !important; }
  /* near but not on them: the controls show faintly, the time in full */
  .rail.near:not(:hover):not(:focus-within):not(.dragging) > :not(.time),
  .pill.near:not(.tucked):not(:hover):not(:focus-within):not(.dragging) > :not(.time) { opacity: .45; pointer-events: auto; transition-delay: 0s; }
  .rail.near:not(:hover):not(:focus-within):not(.dragging) > .time { opacity: 1; transition-delay: 0s; }
  /* a like or bookmark by key flashes just its icon, the controls stay asleep */
  .rail.idle:not(:hover) > .act.flash { opacity: 1 !important; transition: none; }
  /* ...as a bare icon: no key face around it */
  .root .rail.idle:not(:hover) > .act.flash.flash { background: none !important; box-shadow: none !important; -webkit-backdrop-filter: none; backdrop-filter: none; filter: var(--halo); }
  /* hidden controls: the time stays out of sight until the mouse comes near */
  .root:not(.off) .pill.tucked:not(.near):not(:hover):not(:focus-within):not(.dragging) { background: transparent; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .root:not(.off) .pill.tucked:not(.near):not(:hover):not(:focus-within):not(.dragging) > #pilltime { opacity: 0 !important; }
  .root:not(.off) .pill.tucked.near > #pilltime { opacity: 1 !important; }
  #pilltime { border: 0; background: transparent; color: var(--fg); cursor: pointer; padding: calc(2px * var(--cs, 1)) 0; }
  /* power off: only the power button stays, parked top right. It blinks four
     times, then goes dark; faint once the mouse comes near, lit with "Turn on?" under it */
  .off #pilltime { display: none !important; }
  .off .pill > #power { pointer-events: auto !important; }
  .off .rail { visibility: hidden; }
  .off #tuck, .off .capgroup, .off .seek { display: none !important; }
  .off .pill { left: auto !important; right: calc(12px * var(--cs, 1)); top: calc(12px * var(--cs, 1)) !important; }
  .off .pill:not(:hover):not(:focus-within):not(.dragging) { opacity: 1; background: transparent; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .off .pill:not(:hover) #power { opacity: 0; filter: var(--halo); color: var(--on-video); }
  .off .pill.near:not(:hover) #power { opacity: .35; }
  .off .pill.blink:not(:hover) #power { animation: standby .9s ease-in-out 4; }
  @keyframes standby { 0%, 100% { opacity: 0; } 50% { opacity: 1; } }
  .off .pill:hover { box-shadow: var(--shadow), 0 0 0 calc(2px * var(--cs, 1)) var(--power-ring); }
  .off .pill [data-tip]:hover::after { transition-delay: 0s; }
  .sep { width: calc(10px * var(--cs, 1)); height: calc(1px * var(--cs, 1)); margin: calc(2px * var(--cs, 1)) 0; background: var(--line); flex: none; }
  .grip { width: calc(12px * var(--cs, 1)); height: calc(6px * var(--cs, 1)); flex: none; background: radial-gradient(circle, var(--muted) calc(1px * var(--cs, 1)), transparent calc(1.5px * var(--cs, 1))) 0 50% / calc(5.33px * var(--cs, 1)) calc(4px * var(--cs, 1)) repeat-x; opacity: .7; }

  /* icon buttons */
  .ib {
    position: relative; display: grid; place-items: center; flex: none; width: calc(20px * var(--cs, 1)); height: calc(20px * var(--cs, 1)); padding: 0;
    border: 0; border-radius: 50%; background: transparent; cursor: pointer; color: var(--fg);
    transition: background .15s, transform .25s var(--spring), color .15s, opacity .15s;
  }
  .ib:hover { background: var(--hover); }
  .ib:active { transform: scale(.88); background: var(--press); transition-duration: .08s; }
  .ib[aria-expanded="true"] { background: var(--press); }
  .ib[aria-disabled="true"] { opacity: .35; }
  .ib svg { width: calc(12px * var(--cs, 1)); height: calc(12px * var(--cs, 1)); }
  .ib.small, .folded #vol { color: var(--muted); }
  .ib.small:hover, .folded #vol:hover { color: var(--fg); }
  .ib.small svg, .folded #vol svg { width: calc(11px * var(--cs, 1)); height: calc(11px * var(--cs, 1)); }
  .ib.hero { background: var(--hero); color: var(--hero-fg); margin: calc(1px * var(--cs, 1)) 0; box-shadow: var(--hero-shadow); }
  .ib.hero svg { width: calc(10px * var(--cs, 1)); height: calc(10px * var(--cs, 1)); }
  .ib.hero:hover { background: var(--hero); transform: scale(1.06); }
  .ib svg { transition: transform .3s var(--spring); }
  /* At the end: Loop | Auto-scroll, one strip, one thumb (fixed sizes: a switch never moves the rail) */
  .ends { position: relative; display: flex; flex-direction: column; gap: calc(1px * var(--cs, 1)); padding: calc(1px * var(--cs, 1)); border-radius: var(--r-pill); background: var(--seg-bg, var(--soft)); flex: none; }
  .ends .thumb { position: absolute; left: calc(1px * var(--cs, 1)); top: calc(1px * var(--cs, 1)); width: calc(18px * var(--cs, 1)); height: calc(18px * var(--cs, 1)); border-radius: 50%; background: var(--seg-thumb, var(--thumb)); box-shadow: var(--seg-thumb-shadow); transition: transform .18s var(--out); }
  .ends[data-on="next"] .thumb { transform: translateY(calc(19px * var(--cs, 1))); }
  .ends button { position: relative; display: grid; place-items: center; width: calc(18px * var(--cs, 1)); height: calc(18px * var(--cs, 1)); padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--muted); cursor: pointer; transition: color .15s; }
  .ends button:hover { color: var(--fg); background: var(--hover); }
  .ends button[aria-checked="true"] { color: var(--seg-on, var(--fg)); background: transparent; }
  .ends button svg { width: calc(11px * var(--cs, 1)); height: calc(11px * var(--cs, 1)); }
  .ends button.pop svg { animation: beat .3s var(--spring); }
  /* Super Like / Less: a tinted pair under Like, like the feed switch */
  .tune { display: flex; flex-direction: column; gap: calc(1px * var(--cs, 1)); padding: calc(1px * var(--cs, 1)); border-radius: var(--r-pill); background: var(--seg-bg, var(--soft)); flex: none; }
  .tune[hidden] { display: none; }
  .tune .ib { width: calc(18px * var(--cs, 1)); height: calc(18px * var(--cs, 1)); }
  .tune .ib svg { width: calc(11px * var(--cs, 1)); height: calc(11px * var(--cs, 1)); }
  .root .rail .tune .ib.act:not(.hero):not(.boost) { background-image: none; box-shadow: none; } /* flat inside the tint, like the feed switch */
  .root .rail .tune .ib.act:not(.hero):not(.boost):hover { background-color: var(--hover); }
  #cog[aria-expanded="true"] svg, #cog:hover svg { transform: rotate(60deg); }
  #fold:hover svg { transform: scale(.85); }
  #unfold:hover svg, #tuck:hover svg { transform: scale(1.12); }
  .ib[data-level="low"] .w2, .ib[data-level="min"] .w2, .ib[data-level="min"] .w1 { opacity: .2; }
  .ib .w1, .ib .w2 { transition: opacity .2s; }
  /* like / bookmark / repost */
  .act svg { width: calc(12px * var(--cs, 1)); height: calc(12px * var(--cs, 1)); }
  .act[aria-pressed="true"] svg path { fill: currentColor; }
  .act.like[aria-pressed="true"] { color: var(--heart); }
  .act.mark[aria-pressed="true"] { color: var(--mark); }
  .act.rt[aria-pressed="true"] { color: var(--repost); }
  .act.rt[aria-pressed="true"] svg path { fill: none; }
  .act.talk, .root[data-look="minimal"] .rail .act.talk { color: var(--mark); }
  /* quick reactions: a small glass row next to a click on the video (Tailored) */
  .qpanel {
    position: fixed; z-index: 2147483647; left: 0; top: 0; display: flex; align-items: center; gap: calc(1px * var(--cs, 1)); padding: calc(2px * var(--cs, 1));
    border-radius: var(--r-pill); background: var(--card); box-shadow: var(--shadow); color: var(--fg);
    -webkit-backdrop-filter: var(--glass); backdrop-filter: var(--glass); animation: pop .12s var(--out);
  } /* its buttons: the rail's own size (.ib 20 px, 12 px icons) */
  .qpanel .act.nudge[aria-pressed="true"] { color: var(--heart); }
  .qpanel .act.nudge[aria-pressed="true"] svg path { fill: none; }
  /* Super Like: the thumb wears the taste gradient (two copies, the top one masked); given = filled; a press = one gradient flash */
  .act.more { isolation: isolate; }
  .act.more svg { grid-area: 1 / 1; color: hsl(var(--taste-start)); }
  .act.more svg.g2 { color: hsl(var(--taste-end)); -webkit-mask-image: linear-gradient(135deg, transparent 25%, currentColor 75%); mask-image: linear-gradient(135deg, transparent 25%, currentColor 75%); }
  .act.more.flash::before { content: ''; position: absolute; inset: 0; z-index: -1; border-radius: 50%; background: linear-gradient(135deg, hsl(var(--taste-start)), hsl(var(--taste-end))); opacity: 0; animation: tflash .6s var(--out); }
  @keyframes tflash { 0% { opacity: .95; transform: scale(1.2); } 100% { opacity: 0; transform: scale(1); } }
  /* Tailored badge (toasts, the feed chooser): a solid gradient circle, a white mark, readable on any look */
  .tbadge { display: grid; place-items: center; flex: none; width: calc(16px * var(--cs, 1)); height: calc(16px * var(--cs, 1)); border-radius: 50%; background: linear-gradient(135deg, hsl(var(--taste-start)), hsl(var(--taste-end))); color: var(--badge-ink); box-shadow: 0 0 0 calc(1px * var(--cs, 1)) var(--badge-ring); }
  .root[data-look] .tbadge svg { width: 72%; height: 72%; filter: none; }
  .toast.near .tbadge { width: calc(14px * var(--cs, 1)); height: calc(14px * var(--cs, 1)); }
  .ob-choice > .tbadge { width: calc(18px * var(--cs, 1)); height: calc(18px * var(--cs, 1)); margin-top: calc(1px * var(--cs, 1)); }
  /* private Tailored feedback (Nudge, Super Like): its tip wears the taste gradient, an action on X never does */
  .root :is(#boost, #more, #qnudge, #qsuper)[data-tip]::after { background: linear-gradient(135deg, hsl(var(--taste-start) / .5), hsl(var(--taste-end) / .42)), var(--tip-bg, var(--card)); }
  .act.less.flash { color: var(--heart); }
  .act .dot {
    position: absolute; top: 0; right: 0; width: calc(5px * var(--cs, 1)); height: calc(5px * var(--cs, 1));
    border-radius: 50%; background: var(--repost); opacity: 0; pointer-events: none;
  }
  .act.less .dot { background: var(--heart); }
  /* Like + (Tailored, liked or not): a small badge on the heart's corner, out of the rail's flow */
  .rail > .boost {
    position: absolute; width: calc(11px * var(--cs, 1)); height: calc(11px * var(--cs, 1)); padding: 0; border: 0; border-radius: 50%;
    display: grid; place-items: center; background: linear-gradient(135deg, hsl(var(--taste-start)), hsl(var(--taste-end))); color: var(--badge-ink); cursor: pointer; transition: transform .2s var(--spring);
  }
  .rail > .boost svg { width: calc(8px * var(--cs, 1)); height: calc(8px * var(--cs, 1)); stroke-width: 3; }
  .rail > .boost:hover { transform: scale(1.2); }
  .rail > .boost[aria-pressed="true"] { box-shadow: 0 0 0 1.5px var(--fg); } /* nudged this visit */
  /* Algorithm manager: compact like every popup (.panel sizes to content; capped here) */
  .panel.tastebox {
    width: min(calc(236px * var(--cs, 1)), calc(270px * var(--ts, 1)), calc(100vw - 16px));
    padding: calc(4px * var(--cs, 1)) calc(4px * var(--cs, 1)) calc(8px * var(--cs, 1));
    scrollbar-width: thin;
  }
  .tastebox .grp { display: flex; align-items: baseline; justify-content: space-between; gap: calc(6px * var(--cs, 1)); }
  .tastebox .grp .x { flex: none; align-self: center; display: grid; place-items: center; width: calc(16px * var(--cs, 1)); height: calc(16px * var(--cs, 1)); margin: calc(-3px * var(--cs, 1)) calc(-4px * var(--cs, 1)) calc(-3px * var(--cs, 1)) 0; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--muted); cursor: pointer; }
  .tastebox .grp .x svg { width: calc(8px * var(--cs, 1)); height: calc(8px * var(--cs, 1)); }
  .tastebox .grp .x:hover, .tastebox .grp .x:focus-visible { background: var(--press); color: var(--fg); outline: none; }
  .tastebox .grp i:has(+ .x) { margin-left: auto; }
  .tastebox .gopen { width: 100%; justify-content: flex-start; align-items: center; border: 0; background: transparent; font-family: inherit; cursor: pointer; text-align: left; }
  .tastebox .gopen svg { width: calc(9px * var(--cs, 1)); height: calc(9px * var(--cs, 1)); transition: transform .16s var(--out); }
  .tastebox .gopen[aria-expanded="true"] svg { transform: rotate(90deg); }
  .tastebox .gopen:hover, .tastebox .gopen:focus-visible { color: var(--fg); outline: none; }
  .tastebox .grp i { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-style: normal; font-weight: 500; letter-spacing: 0; text-transform: none; font-size: calc(10px * var(--ts, 1)); }
  /* a tag field: small chips and the input in one box, like a form's tag input */
  .tfield {
    display: flex; flex-wrap: wrap; align-items: center; gap: calc(4px * var(--cs, 1)); margin: calc(2px * var(--cs, 1)) calc(9px * var(--cs, 1)) 0;
    padding: calc(4px * var(--cs, 1)); border-radius: var(--r-row); background: var(--soft); box-shadow: inset 0 0 0 calc(1px * var(--cs, 1)) var(--line); cursor: text;
  }
  .tfield:has(.tin:focus), .profile-form:focus-within { background-color: var(--press); }
  .tin {
    flex: 1 1 calc(60px * var(--cs, 1)); min-width: calc(60px * var(--cs, 1)); padding: calc(2px * var(--cs, 1)) calc(4px * var(--cs, 1));
    border: 0; background: transparent; color: var(--fg); font: inherit; font-size: calc(11.5px * var(--ts, 1)); outline: none;
  }
  .tin:focus-visible { outline: none; }
  .tin::placeholder { color: var(--muted); }
  .profile-form, .profile-picker {
    display: flex; align-items: center; gap: calc(4px * var(--cs, 1)); margin: calc(4px * var(--cs, 1)) calc(9px * var(--cs, 1));
    border-radius: var(--r-row); background-color: var(--soft); padding: calc(4px * var(--cs, 1));
  }
  .profile-picker { display: block; padding: 0; background: transparent; font-size: calc(11.5px * var(--ts, 1)); }
  .profile-picker:has(#taste-profile[aria-expanded="true"]) { background: var(--hover); }
  .profile-picker .menurow { font-size: calc(11.5px * var(--ts, 1)); white-space: normal; }
  .profile-picker .menurow .mt { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .profile-picker #taste-profile {
    width: max-content; max-width: min(100%, calc(138px * var(--cs, 1)));
    min-height: calc(19px * var(--cs, 1)); gap: calc(5px * var(--cs, 1));
    padding-inline: calc(7px * var(--cs, 1)); background-color: var(--hover);
    font-size: calc(10.5px * var(--ts, 1));
  }
  .profile-picker #taste-profile .chev { width: calc(9px * var(--cs, 1)); height: calc(9px * var(--cs, 1)); margin-left: 0; }
  .profile-picker .menurow[aria-expanded="true"] .chev { transform: rotate(90deg); }
  .profile-picker .menurow .chev { flex: none; }
  .profile-picker #taste-profile .pdot { flex: none; width: calc(5px * var(--cs, 1)); height: calc(5px * var(--cs, 1)); border-radius: 50%; background: var(--warn); }
  .profile-list { max-height: calc(196px * var(--cs, 1)); overflow: auto; scrollbar-width: thin; overscroll-behavior: contain; padding-bottom: calc(2px * var(--cs, 1)); }
  .profile-list .pgrp { display: flex; justify-content: space-between; gap: calc(6px * var(--cs, 1)); padding: calc(6px * var(--cs, 1)) calc(7px * var(--cs, 1)) calc(2px * var(--cs, 1)); font-size: calc(10px * var(--ts, 1)); font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
  .profile-list .pgrp i { font-style: normal; font-weight: 500; letter-spacing: 0; text-transform: none; }
  .profile-list .tnone { padding-inline: calc(7px * var(--cs, 1)); }
  .profile-row { display: flex; align-items: center; gap: calc(2px * var(--cs, 1)); margin: calc(1px * var(--cs, 1)) 0; padding: calc(1px * var(--cs, 1)) calc(3px * var(--cs, 1)) calc(1px * var(--cs, 1)) 0; border-radius: var(--r-row); }
  .profile-row.on { background: var(--hover); box-shadow: inset 0 0 0 1px var(--line); }
  .profile-row .psum.hint.ask { color: var(--warn); }
  /* Branch your taste: a card on a light taste-gradient accent, a little stronger while it's on */
  .branch { display: grid; gap: calc(3px * var(--cs, 1)); margin: calc(2px * var(--cs, 1)) 0 calc(4px * var(--cs, 1)); padding: calc(6px * var(--cs, 1)) calc(7px * var(--cs, 1)); border-radius: var(--r-row); background: linear-gradient(105deg, hsl(var(--taste-start) / .14), hsl(var(--taste-end) / .1)); box-shadow: inset 0 0 0 1px var(--line); line-height: 1.3; }
  .branch.on { background: linear-gradient(105deg, hsl(var(--taste-start) / .26), hsl(var(--taste-end) / .2)); }
  .branch .bname { display: flex; align-items: center; gap: calc(5px * var(--cs, 1)); font-weight: 700; }
  .branch .bname .tbadge, .bbar .tbadge { width: calc(14px * var(--cs, 1)); height: calc(14px * var(--cs, 1)); }
  .branch .bon { margin-left: auto; padding: 0 calc(5px * var(--cs, 1)); border-radius: var(--r-pill); background: var(--press); font-size: calc(9.5px * var(--ts, 1)); font-weight: 700; }
  .branch .bline, .branch .bconn { color: var(--muted); font-size: calc(10.5px * var(--ts, 1)); }
  .branch .btags { font-size: calc(10.5px * var(--ts, 1)); font-weight: 600; }
  .branch .bsearch { font-size: calc(10px * var(--ts, 1)); color: var(--muted); }
  .branch .bsearch summary { cursor: pointer; width: max-content; border-radius: var(--r-tag); }
  .branch .bsearch summary:focus-visible { outline: 2px solid var(--fg); outline-offset: 1px; }
  .branch .bsearch ul { margin: calc(2px * var(--cs, 1)) 0 0; padding-left: calc(14px * var(--cs, 1)); }
  .branch .bact { display: flex; flex-wrap: wrap; gap: calc(3px * var(--cs, 1)); margin-top: calc(2px * var(--cs, 1)); }
  .branch .bact .tbtn svg { width: calc(10px * var(--cs, 1)); height: calc(10px * var(--cs, 1)); }
  .branch .bgo { font-weight: 700; }
  .bbar { display: flex; align-items: center; gap: calc(5px * var(--cs, 1)); margin: calc(2px * var(--cs, 1)) 0; padding: calc(2px * var(--cs, 1)) calc(3px * var(--cs, 1)) calc(2px * var(--cs, 1)) calc(7px * var(--cs, 1)); border-radius: var(--r-row); background: linear-gradient(105deg, hsl(var(--taste-start) / .22), hsl(var(--taste-end) / .16)); font-size: calc(10.5px * var(--ts, 1)); font-weight: 600; }
  .bbar .tbtn { margin-left: auto; }
  .bbar .tbtn svg { width: calc(10px * var(--cs, 1)); height: calc(10px * var(--cs, 1)); }
  .profile-row .papply { min-width: 0; flex: 1; gap: calc(4px * var(--cs, 1)); padding: calc(2px * var(--cs, 1)) calc(4px * var(--cs, 1)); min-height: calc(28px * var(--cs, 1)); background: transparent; }
  .profile-row .pmark { flex: none; display: grid; place-items: center; width: calc(12px * var(--cs, 1)); color: var(--repost); }
  .profile-row .pmark svg { width: calc(10px * var(--cs, 1)); height: calc(10px * var(--cs, 1)); }
  .profile-row .pname { display: grid; min-width: 0; text-align: left; line-height: 1.25; }
  .profile-row .pname .mt { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .profile-row .psum { color: var(--muted); font-size: calc(10px * var(--ts, 1)); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .profile-row .psum.hint { color: var(--fg); }
  .profile-row .tbtn { flex: none; }
  .profile-row .tbtn.profile-icon { min-width: calc(19px * var(--cs, 1)); min-height: calc(19px * var(--cs, 1)); justify-content: center; padding: 0 calc(3px * var(--cs, 1)); }
  .profile-row .profile-icon svg { width: calc(10.5px * var(--cs, 1)); height: calc(10.5px * var(--cs, 1)); }
  .profile-row .tbtn[aria-disabled="true"] { opacity: .35; cursor: default; }
  .profile-row .tbtn[data-confirm] { color: var(--heart); }
  .profile-row.prename { margin: calc(2px * var(--cs, 1)) 0; padding: calc(3px * var(--cs, 1)); }
  .profile-picker .profile-form { margin: calc(3px * var(--cs, 1)) 0 0; }
  .profile-form .tbtn[disabled] { opacity: .55; cursor: default; }
  .chips { display: flex; flex-wrap: wrap; gap: calc(4px * var(--cs, 1)); padding: calc(3px * var(--cs, 1)) calc(9px * var(--cs, 1)); }
  .chip:is(.more, .less, .who, .q) {
    min-width: 0; min-height: calc(17px * var(--cs, 1)); align-self: center;
    padding-inline: calc(5px * var(--cs, 1)) calc(2px * var(--cs, 1));
    font-size: calc(10.5px * var(--ts, 1));
  }
  .chip {
    display: inline-flex; align-items: center; gap: calc(3px * var(--cs, 1)); max-width: 100%; min-height: calc(20px * var(--cs, 1));
    padding: 0 calc(2px * var(--cs, 1)) 0 calc(7px * var(--cs, 1)); border-radius: var(--r-tag);
    background: var(--hover); color: var(--fg); font-size: calc(11.5px * var(--ts, 1)); font-weight: 500;
    border: 0; outline: none;
  }
  /* More tags: tinted by strength (--s 0.1..1); 6+ dark text, 10 the lime-cyan gradient */
  /* More tags are glass: a lime-cyan tint, ring and glow that power up with strength (--s 0.1..1) */
  .palette-swatch { flex: none; width: calc(17px * var(--cs, 1)); height: calc(6px * var(--cs, 1)); border-radius: var(--r-tag); border: 1px solid var(--line); background: linear-gradient(100deg, hsl(var(--taste-start)), hsl(var(--taste-end))); }
  .chip.more {
    --power: calc(var(--s, 1) * var(--s, 1) * var(--s, 1));
    --a: calc(.055 + .29 * var(--power));
    --strength-sat: calc(.20 + .80 * var(--s, 1));
    --blend: calc(78% - 53% * var(--power));
    --glow-size: calc((2px + 18px * var(--power)) * var(--cs, 1));
    --glow-alpha: calc(.675 * var(--power));
    background: linear-gradient(105deg, hsl(var(--taste-start, var(--acid-lime)) / var(--a)), hsl(var(--taste-end, var(--acid-cyan)) / var(--a)) var(--blend));
    background: linear-gradient(105deg,
      hsl(from hsl(var(--taste-start, var(--acid-lime))) h calc(s * var(--strength-sat)) l / var(--a)),
      hsl(from hsl(var(--taste-end, var(--acid-cyan))) h calc(s * var(--strength-sat)) l / var(--a)) var(--blend));
    background-color: var(--hover);
    font-weight: 600;
    box-shadow: 0 0 var(--glow-size) hsl(var(--taste-end, var(--acid-ring)) / var(--glow-alpha));
    cursor: pointer;
  }
  .chip.more.max { font-weight: 700; }
  .chip.more[aria-expanded="true"], .chip.less[aria-expanded="true"] { background-color: var(--press); }
  .chip:focus-visible { outline: calc(1.5px * var(--cs, 1)) solid var(--fg); outline-offset: calc(1px * var(--cs, 1)); }
  /* strength of the picked tag: a small glass pop under it, − / + or 10 steps (click or drag) */
  .tfield { position: relative; }
  .tpop {
    position: absolute; z-index: 3; display: flex; align-items: center; gap: calc(4px * var(--cs, 1)); width: calc(212px * var(--cs, 1)); max-width: calc(100% - 8px); padding: calc(4px * var(--cs, 1));
    border-radius: var(--r-pill); background: var(--menu, var(--card)); box-shadow: var(--shadow), inset 0 0 0 calc(1px * var(--cs, 1)) var(--line);
    -webkit-backdrop-filter: var(--glass); backdrop-filter: var(--glass); font-size: calc(11px * var(--ts, 1)); animation: pop .2s var(--out);
  }
  .tpop .pm { flex: none; display: grid; place-items: center; width: calc(18px * var(--cs, 1)); height: calc(18px * var(--cs, 1)); padding: 0; border: 0; border-radius: 50%; background: var(--hover); color: var(--fg); cursor: pointer; }
  .tpop .pm svg { width: calc(9px * var(--cs, 1)); height: calc(9px * var(--cs, 1)); }
  .tpop .pm:hover, .tpop .pm:focus-visible { background: var(--press); outline: none; }
  .tpop .meter { min-width: 0; height: calc(12px * var(--cs, 1)); padding: calc(2px * var(--cs, 1)); }
  .tpop .move { margin-left: calc(-1px * var(--cs, 1)); }
  .tpop b { flex: none; min-width: calc(14px * var(--cs, 1)); text-align: right; font-weight: 700; font-variant-numeric: tabular-nums; }
  /* Familiar / New, Clip length, Age: a glass track with a few stops */
  .trange { display: flex; align-items: center; gap: calc(6px * var(--cs, 1)); margin: calc(6px * var(--cs, 1)) calc(9px * var(--cs, 1)) 0; font-size: calc(10.5px * var(--ts, 1)); color: var(--muted); }
  .trange > span { flex: none; }
  .trk { position: relative; flex: 1; height: calc(6px * var(--cs, 1)); margin: calc(5px * var(--cs, 1)) 0; border-radius: var(--r-pill); background: var(--soft); box-shadow: inset 0 0 0 calc(1px * var(--cs, 1)) var(--line); cursor: pointer; touch-action: none; outline: none; }
  .trk::before { content: ""; position: absolute; inset: calc(-8px * var(--cs, 1)) 0; } /* a bigger target */
  .trk i { position: absolute; inset: 0 auto 0 0; width: calc(var(--v, .5) * 100%); border-radius: inherit; background: var(--track-gradient); }
  .trk b { position: absolute; top: 50%; left: calc(var(--v, .5) * (100% - 12px * var(--cs, 1)) + 6px * var(--cs, 1)); width: calc(12px * var(--cs, 1)); height: calc(12px * var(--cs, 1)); border-radius: 50%; background: var(--hero); box-shadow: var(--seg-thumb-shadow); transform: translate(-50%, -50%); transition: left .15s var(--out); }
  .trk.mid i { display: none; } /* two-sided: no fill */
  .trk u { position: absolute; top: 50%; left: calc(var(--t) * (100% - 12px * var(--cs, 1)) + 6px * var(--cs, 1)); width: calc(2px * var(--cs, 1)); height: calc(2px * var(--cs, 1)); border-radius: 50%; background: var(--fg); opacity: .45; transform: translate(-50%, -50%); pointer-events: none; }
  .trk.drag b { transition: none; }
  .trk:focus-visible b { box-shadow: 0 0 0 calc(2px * var(--cs, 1)) var(--muted); }
  .trhint { padding-top: 0; font-size: calc(10.5px * var(--ts, 1)); }
  .taste-nav { display: flex; align-items: center; gap: calc(6px * var(--cs, 1)); margin: calc(5px * var(--cs, 1)) calc(9px * var(--cs, 1)) calc(2px * var(--cs, 1)); }
  .taste-nav .ttabs { flex: 1; margin: 0; }
  .taste-nav .taste-cog { flex: none; background: var(--hover); box-shadow: var(--key-raised); }
  .taste-nav .taste-cog:hover, .taste-nav .taste-cog[aria-expanded="true"] { background: var(--press); }
  .taste-settings .choice[aria-pressed="true"], .taste-settings .menurow { box-shadow: var(--key-raised); }
  .panel.taste-settings { width: calc(111px * var(--cs, 1)); min-width: 0; }
  .taste-settings .menurow .mt { flex: 1; white-space: normal; }
  .chip.tog { --c: var(--line); padding-right: calc(7px * var(--cs, 1)); background: transparent; border: 0; font: inherit; font-size: calc(11.5px * var(--ts, 1)); cursor: pointer; }
  .chip.tog svg { display: none; width: calc(10px * var(--cs, 1)); height: calc(10px * var(--cs, 1)); color: hsl(var(--taste-end, var(--acid-ring))); }
  .chip.tog[aria-checked="true"] { --c: hsl(var(--taste-end, var(--acid-ring)) / .7); background: hsl(var(--taste-end, var(--acid-ring)) / .12); }
  .chip.tog[aria-checked="true"] svg { display: block; }
  .meter {
    flex: 1; display: flex; gap: calc(2px * var(--cs, 1)); height: calc(14px * var(--cs, 1)); padding: calc(3px * var(--cs, 1)); border-radius: calc(5px * var(--cs, 1));
    background: var(--soft); box-shadow: inset 0 0 0 calc(1px * var(--cs, 1)) var(--line); cursor: pointer; touch-action: none; outline: none;
  }
  .meter:focus-visible { box-shadow: inset 0 0 0 calc(1.5px * var(--cs, 1)) var(--muted); }
  .meter i { flex: 1; border-radius: calc(2px * var(--cs, 1)); background: var(--hover); transition: background .15s var(--out), box-shadow .15s var(--out); }
  .meter i.on { background: linear-gradient(180deg, hsl(var(--taste-start, var(--acid-lime)) / calc(.35 + .65 * var(--p))), hsl(var(--taste-end, var(--acid-cyan)) / calc(.35 + .65 * var(--p)))); box-shadow: 0 0 calc(6px * var(--p) * var(--p) * var(--cs, 1)) hsl(var(--taste-end, var(--acid-ring)) / calc(.6 * var(--p))); }
  .tpow b { flex: none; min-width: calc(24px * var(--cs, 1)); text-align: right; color: var(--fg); font-weight: 700; font-variant-numeric: tabular-nums; }
  /* tag weight: a small glass pill, so it reads as a strength, not part of the word */
  .chip .lv {
    flex: none; min-width: calc(13px * var(--cs, 1)); padding: 0 calc(4px * var(--cs, 1)); border-radius: 999px; text-align: center;
    font-size: calc(9px * var(--ts, 1)); line-height: calc(13px * var(--cs, 1)); font-weight: 700; font-variant-numeric: tabular-nums;
    color: var(--fg); background: color-mix(in srgb, var(--fg) 14%, transparent); box-shadow: inset 0 0 0 calc(.5px * var(--cs, 1)) color-mix(in srgb, var(--fg) 22%, transparent);
  }
  /* Less words: the same glass strength as More tags, in the heart colour */
  .chip.less {
    --k: calc(var(--s, .5) * var(--s, .5));
    background: color-mix(in srgb, var(--heart) calc(8% + 20% * var(--k)), var(--hover));
    box-shadow: 0 0 calc(10px * var(--k) * var(--cs, 1)) color-mix(in srgb, var(--heart) calc(40.5% * var(--k)), transparent);
    font-weight: 600;
    cursor: pointer;
  }
  .tpop.less .meter i.on { background: color-mix(in srgb, var(--heart) calc(35% + 65% * var(--p)), transparent); box-shadow: 0 0 calc(6px * var(--p) * var(--p) * var(--cs, 1)) color-mix(in srgb, var(--heart) calc(60% * var(--p)), transparent); }
  .chip .lk { flex: none; width: calc(9px * var(--cs, 1)); height: calc(9px * var(--cs, 1)); color: var(--muted); }
  .tpop .lock.on { background: var(--press); }
  .tdisc { margin: calc(5px * var(--cs, 1)) calc(9px * var(--cs, 1)) 0; }
  .tdisc .chip.tog {
    display: flex; width: 100%; justify-content: space-between; min-height: calc(21px * var(--cs, 1));
    padding-inline: calc(7px * var(--cs, 1)); border-radius: var(--r-row);
  }
  .tdisc .tnone { display: block; padding: calc(2px * var(--cs, 1)) calc(7px * var(--cs, 1)) calc(3px * var(--cs, 1)); }
  .chip.q { --c: var(--line); background: transparent; }
  .chip.fresh { animation: pop .35s var(--spring); }
  /* a tag whose strength just changed: one flash, where it is now */
  .chip.moved { animation: tagflash .9s var(--out); }
  @keyframes tagflash { 0%, 35% { box-shadow: 0 0 0 calc(2px * var(--cs, 1)) hsl(var(--taste-end, var(--acid-ring)) / .9), 0 0 calc(10px * var(--cs, 1)) hsl(var(--taste-end, var(--acid-ring)) / .6); } }
  .chip .ct { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .chip .x { flex: none; display: grid; place-items: center; width: calc(14px * var(--cs, 1)); height: calc(14px * var(--cs, 1)); padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--muted); cursor: pointer; }
  .chip .x svg { width: calc(8px * var(--cs, 1)); height: calc(8px * var(--cs, 1)); }
  .chip .x:hover, .chip .x:focus-visible { background: var(--press); color: var(--fg); outline: none; }
  /* a suggestion: the word, then two worded choices */
  .trow { display: flex; align-items: center; gap: calc(4px * var(--cs, 1)); min-height: calc(24px * var(--cs, 1)); padding: 0 calc(9px * var(--cs, 1)); font-size: calc(11.5px * var(--ts, 1)); }
  .trow .tw { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .tbtn {
    flex: none; display: inline-flex; align-items: center; gap: calc(3px * var(--cs, 1)); padding: calc(2px * var(--cs, 1)) calc(7px * var(--cs, 1)); border: 0; border-radius: var(--r-pill);
    background: var(--hover); color: var(--fg); font: inherit; font-size: calc(10.5px * var(--ts, 1)); font-weight: 600; cursor: pointer;
  }
  .tbtn svg { width: calc(9px * var(--cs, 1)); height: calc(9px * var(--cs, 1)); }
  .tbtn:hover, .tbtn:focus-visible { background: var(--press); outline: none; }
  .tnone { padding: calc(3px * var(--cs, 1)) calc(9px * var(--cs, 1)); color: var(--muted); font-size: calc(11px * var(--ts, 1)); white-space: normal; }
  .tgo {
    margin: calc(6px * var(--cs, 1)) calc(9px * var(--cs, 1)) 0; padding: calc(4px * var(--cs, 1)) calc(10px * var(--cs, 1)); border: 0; border-radius: var(--r-pill);
    background: var(--press); color: var(--fg); font: inherit; font-size: calc(11.5px * var(--ts, 1)); font-weight: 600; cursor: pointer;
  }
  .tgo:hover { background: var(--hover); }
  .tgo:disabled { opacity: .6; cursor: default; }
  /* Mix: a horizontal version of the feed switch */
  .mix { display: flex; gap: calc(2px * var(--cs, 1)); margin: calc(5px * var(--cs, 1)) calc(9px * var(--cs, 1)) 0; padding: calc(2px * var(--cs, 1)); border-radius: var(--r-pill); background: var(--seg-bg, var(--soft)); }
  .mix button {
    flex: 1; min-height: calc(22px * var(--cs, 1)); padding: 0 calc(6px * var(--cs, 1)); border: 0; border-radius: var(--r-pill); background: transparent;
    color: var(--muted); font: inherit; font-size: calc(11px * var(--ts, 1)); font-weight: 600; cursor: pointer; transition: background .2s, color .2s;
  }
  .mix button:hover { color: var(--fg); }
  .mix button[aria-checked="true"], .ttabs button[aria-selected="true"] { background: var(--seg-thumb, var(--thumb)); color: var(--seg-on, var(--fg)); box-shadow: var(--seg-thumb-shadow); }
  /* why the clip on screen is here */
  .twhy { display: grid; grid-template-columns: max-content minmax(0, 1fr); align-items: center; overflow: hidden; gap: calc(6px * var(--cs, 1)); margin: calc(6px * var(--cs, 1)) calc(9px * var(--cs, 1)) 0; padding: calc(5px * var(--cs, 1)) calc(8px * var(--cs, 1)); border-radius: var(--r-row); background: var(--hover); font-size: calc(11px * var(--ts, 1)); }
  /* the label sits on the first row of tags: one line height for text and tags */
  .twhy { line-height: 1.35; }
  .twhy:has(.chips) > b { align-self: start; line-height: calc(19px * var(--cs, 1)); padding: 0; }
  .twhy > b { font-weight: 700; }
  .twhy > span { color: var(--muted); min-width: 0; }
  .twhy .chips { min-width: 0; gap: calc(3px * var(--cs, 1)); padding: 0; }
  .twhy .chip.more { cursor: default; box-sizing: border-box; height: calc(19px * var(--cs, 1)); padding-block: 0; padding-inline: calc(6px * var(--cs, 1)); font-size: calc(10.5px * var(--ts, 1)); line-height: 1; --glow-alpha: calc(.24 * var(--power)); }
  :is(.twhy, .trhint) .xlogo { display: inline-block; width: .9em; height: .9em; margin: 0 .1em; vertical-align: -.12em; color: var(--fg); }
  .tfoot { display: flex; align-items: center; justify-content: space-between; gap: calc(6px * var(--cs, 1)); margin: calc(8px * var(--cs, 1)) calc(9px * var(--cs, 1)) 0; padding-top: calc(6px * var(--cs, 1)); border-top: calc(1px * var(--cs, 1)) solid var(--line); color: var(--muted); font-size: calc(10.5px * var(--ts, 1)); }
  .tlink { flex: none; padding: 0; border: 0; background: transparent; color: var(--fg); font: inherit; font-weight: 600; cursor: pointer; text-decoration: underline; text-underline-offset: 2px; }
  .tlink[data-sure] { color: var(--heart); }
  .act.noted .dot { animation: noted 1.4s ease-out; }
  @keyframes noted { 0% { opacity: 0; transform: scale(.4); } 15% { opacity: 1; transform: scale(1.25); } 70% { opacity: 1; transform: none; } 100% { opacity: 0; } }
  .act.pop-in svg { animation: beat .45s var(--spring); }
  /* Tailored's controls wear your palette (Algorithm manager → palette); the icon keeps its colour */
  .root .rail #taste:is(:hover, :focus-visible, [aria-expanded="true"]),
  .seg button[data-mode="tailored"]:is(:hover, :focus-visible) { background-image: linear-gradient(135deg, hsl(var(--taste-start) / .55), hsl(var(--taste-end) / .5)); }
  .seg button[data-mode="tailored"] svg { grid-area: 1 / 1; }
  .seg button[data-mode="tailored"][aria-checked="false"] svg { color: hsl(var(--taste-start)); }
  .seg button[data-mode="tailored"][aria-checked="false"] svg.g2 { color: hsl(var(--taste-end)); -webkit-mask-image: linear-gradient(135deg, transparent 25%, currentColor 75%); mask-image: linear-gradient(135deg, transparent 25%, currentColor 75%); }
  .seg button[data-mode="tailored"][aria-checked="true"] svg.g2 { display: none; }
  .seg:has(button[data-mode="tailored"][aria-checked="true"]) .thumb { background: linear-gradient(135deg, hsl(var(--taste-start)), hsl(var(--taste-end))); }
  .rail #taste[aria-expanded="true"] svg { animation: beat .45s var(--spring); }
  /* Algorithm manager: the icon and its tip wear the taste gradient (two stacked copies, the top one masked) */
  .rail #taste svg { grid-area: 1 / 1; color: hsl(var(--taste-start)); }
  .rail #taste svg.g2 { color: hsl(var(--taste-end)); -webkit-mask-image: linear-gradient(135deg, transparent 25%, currentColor 75%); mask-image: linear-gradient(135deg, transparent 25%, currentColor 75%); }
  .root .rail #taste:is(:hover, :focus-visible, [aria-expanded="true"]) svg { color: var(--fg); }
  .root .rail #taste[data-tip]::after { background: linear-gradient(135deg, hsl(var(--taste-start) / .5), hsl(var(--taste-end) / .42)), var(--tip-bg, var(--card)); }
  @keyframes beat { 30% { transform: scale(1.35); } }

  /* feed switch */
  .seg { position: relative; display: flex; flex-direction: column; align-items: center; gap: calc(1px * var(--cs, 1)); padding: calc(1px * var(--cs, 1)); border-radius: var(--r-pill); background: var(--seg-bg, var(--soft)); cursor: default; flex: none; }
  .seg .thumb {
    position: absolute; left: calc(-2px * var(--cs, 1)); right: calc(-2px * var(--cs, 1)); top: calc(1px * var(--cs, 1)); height: 0; border-radius: var(--r-pill); background: var(--seg-thumb, var(--thumb));
    box-shadow: var(--seg-thumb-shadow); transition: top .3s var(--spring);
  }
  .seg button {
    position: relative; display: grid; place-items: center; width: calc(18px * var(--cs, 1)); height: calc(18px * var(--cs, 1)); padding: 0; border: 0; border-radius: var(--r-pill);
    background: transparent; color: var(--muted); cursor: pointer; transition: color .2s;
  }
  .seg button svg { width: calc(10px * var(--cs, 1)); height: calc(10px * var(--cs, 1)); }
  .seg button:hover { color: var(--fg); }
  /* the selected feed: its circle a little wider than the strip, the strip itself keeps its size */
  .seg button[aria-checked="true"] { color: var(--seg-on, var(--fg)); }
  .seg button[aria-checked="true"] svg { width: calc(12px * var(--cs, 1)); height: calc(12px * var(--cs, 1)); }

  /* time */
  .time.hrs { font-size: calc(8.4px * var(--ts, 1)); letter-spacing: -.07em; }
  .time { position: relative; display: grid; justify-items: center; gap: 0; padding: calc(1px * var(--cs, 1)) 0; font-size: calc(11px * var(--ts, 1)); font-weight: 700; letter-spacing: -.05em; white-space: nowrap; font-variant-numeric: tabular-nums; cursor: inherit; }
  .time span:last-child { color: var(--muted); font-weight: 500; }
  .rail > .time { cursor: pointer; } /* click: change the wheel skip */

  /* progress bar: a short centred line, low-key until you use it; then its ends and times show */
  .seek {
    position: fixed; z-index: 2147483646; left: 50%; bottom: calc(6px * var(--cs, 1)); transform: translateX(-50%);
    width: min(calc(300px * var(--cs, 1)), calc(100vw - 260px)); height: 22px;
    display: flex; align-items: flex-end; padding-bottom: 4px; box-sizing: border-box; cursor: pointer; touch-action: none;
  }
  .track { position: relative; width: 100%; height: calc(2.5px * var(--cs, 1)); border-radius: var(--r-pill); opacity: .5; background: var(--seek-track); transition: height .18s var(--out), opacity .18s var(--out), box-shadow .18s var(--out); }
  .seek:is(:hover, .dragging, :focus-visible) .track { height: calc(5px * var(--cs, 1)); opacity: 1; box-shadow: 0 0 0 1px var(--line); }
  .fill, .buffered, .ghost { border-radius: inherit; }
  .seek .end {
    position: absolute; bottom: 0; color: var(--on-video); filter: var(--halo-soft);
    font-size: calc(10px * var(--ts, 1)); font-weight: 600; line-height: 12px; font-variant-numeric: tabular-nums; opacity: 0; pointer-events: none; transition: opacity .15s;
  }
  .seek .end.a { right: calc(100% + 8px); }
  .seek .end.b { left: calc(100% + 8px); }
  .seek:is(:hover, .dragging, :focus-visible) .end { opacity: .9; }
  .buffered, .ghost, .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 0; }
  .buffered { background: var(--seek-buffer); }
  /* where a click would land: a faint fill up to the pointer */
  .ghost { background: var(--seek-buffer); opacity: 0; transition: opacity .12s; }
  .seek:hover .ghost { opacity: 1; }
  .fill {
    background: linear-gradient(90deg, color-mix(in srgb, var(--seek-knob) 35%, var(--track-start)),
      color-mix(in srgb, var(--seek-knob) 8%, var(--track-end)));
  }
  .knob {
    position: absolute; top: 50%; left: 0; width: 12px; height: 12px; margin: -6px 0 0 -6px; border-radius: 50%;
    background: var(--seek-knob); box-shadow: var(--seek-knob-shadow); transform: scale(0); transition: transform .18s var(--spring);
  }
  .seek:hover .knob, .seek.dragging .knob, .seek:focus-visible .knob { transform: scale(1); }
  .hovertime {
    position: absolute; bottom: 18px; left: 0; transform: translateX(-50%); padding: 3px 7px; border-radius: 8px;
    background: var(--hero); color: var(--hero-fg); font-size: calc(11px * var(--ts, 1)); font-weight: 600; font-variant-numeric: tabular-nums;
    opacity: 0; pointer-events: none; transition: opacity .12s; white-space: nowrap;
  }
  .seek:hover .hovertime, .seek.dragging .hovertime { opacity: 1; }
  /* ⟲ left of the bar, ⟳ and the step right of it: small glass pills past the end times, faint like the bar until used */
  .seekctl {
    position: fixed; z-index: 2147483646; left: 0; top: 0; /* placed by placeSeek: right of the end time, centred on it */
    display: flex; align-items: center; gap: calc(2px * var(--cs, 1)); padding: calc(1px * var(--cs, 1));
    border-radius: var(--r-pill); background: var(--card); box-shadow: var(--shadow); color: var(--fg);
    -webkit-backdrop-filter: var(--glass); backdrop-filter: var(--glass);
    opacity: .4; transition: opacity .18s var(--out);
  }
  .seek:is(:hover, .dragging, :focus-visible) ~ .seekctl, .seekctl:is(:hover, :focus-within) { opacity: 1; }
  .seekctl .ib { width: calc(16px * var(--cs, 1)); height: calc(16px * var(--cs, 1)); }
  .seekctl .ib svg { width: calc(11px * var(--cs, 1)); height: calc(11px * var(--cs, 1)); }
  .seekctl .sep { width: 1px; height: calc(10px * var(--cs, 1)); margin: 0 calc(1px * var(--cs, 1)); background: var(--line); }
  .seekctl .spd { color: var(--muted); }
  .svol .mx, .svol[data-level="mute"] svg:not(.mx) { display: none; }
  .svol[data-level="mute"] .mx { display: block; }
  /* asleep like the rail: the bar and its controls fade out until the mouse comes near */
  .seek, .seekctl { transition: opacity .35s var(--out); }
  .idle .seek:not(:hover):not(.dragging):not(:focus-within), .idle .seekctl:not(:hover):not(:focus-within) { opacity: 0; }
  .seekctl .spd.on { color: var(--fg); }
  .seekctl .stepb { width: auto; min-width: calc(16px * var(--cs, 1)); padding: 0 calc(4px * var(--cs, 1)); border-radius: var(--r-pill); font-size: calc(9.5px * var(--ts, 1)); font-weight: 700; font-variant-numeric: tabular-nums; letter-spacing: -.02em; }
  /* tips go above: the controls sit on the bottom edge */
  /* tips above their button, centred, the key inside the tip (rigid: no side placement wins here) */
  .root :is(.seekctl, .qpanel) [data-tip]::after { right: auto !important; left: 50% !important; top: auto; bottom: calc(100% + 8px); transform: translate(-50%, 4px); padding: 3px 7px !important; }
  .root :is(.seekctl, .qpanel) [data-key][data-tip]::after { content: attr(data-tip) "  " attr(data-key); }
  .root :is(.seekctl, .qpanel) [data-tip]:hover::after { transform: translate(-50%, 0); }
  .root :is(.seekctl, .qpanel) [data-key]::before { display: none !important; }
  .off .seekctl { display: none !important; }

  /* tooltips */
  [data-tip]::after {
    content: attr(data-tip); position: absolute; right: calc(100% + 12px); top: 50%;
    transform: translate(4px, -50%); white-space: pre; pointer-events: none;
    padding: 3px 7px; border-radius: 7px; background: var(--tip-bg, var(--card)); color: var(--fg); box-shadow: var(--shadow);
    -webkit-backdrop-filter: var(--glass); backdrop-filter: var(--glass);
    font-size: calc(11px * var(--ts, 1)); font-weight: 600; opacity: 0; transition: opacity .12s, transform .2s var(--out); z-index: 2;
  }
  /* a tip with a shortcut: the text, then the key as a key cap like in the help */
  [data-key][data-tip]::after { padding-right: calc(var(--kw, 1) * 6px * var(--ts, 1) + 21px); }
  .left [data-key][data-tip]::after { padding-right: 7px; padding-left: calc(var(--kw, 1) * 6px * var(--ts, 1) + 21px); }
  [data-key]::before {
    content: attr(data-key); position: absolute; top: 50%; right: calc(100% + 17px); z-index: 3; pointer-events: none;
    width: calc(var(--kw, 1) * 6px * var(--ts, 1) + 8px); border-radius: 5px; background: var(--keycap, var(--soft)); color: var(--fg); text-align: center; white-space: pre;
    font: 600 calc(10px * var(--ts, 1))/1.6 ui-monospace, SFMono-Regular, Menlo, monospace;
    opacity: 0; transform: translate(4px, -50%); transition: opacity .12s, transform .2s var(--out);
  }
  .left [data-key]::before { right: auto; left: calc(100% + 17px); transform: translate(-4px, -50%); }
  [data-key]:hover::before, [data-key]:focus-visible::before { opacity: 1; transform: translate(0, -50%); transition-delay: .45s; }
  [aria-expanded="true"]::before, .dragging [data-key]::before, .toasting [data-key]::before, .notips [data-key]::before, .capgroup [data-key]::before { display: none; }
  .capgroup [data-key][data-tip]::after { padding: 3px 7px; }
  /* the parked power button sits top right: its tip always opens to the left */
  .off .pill [data-tip]::after { right: calc(100% + 12px) !important; left: auto !important; padding-left: 7px; padding-right: calc(var(--kw, 1) * 6px * var(--ts, 1) + 21px); }
  .off .pill [data-key]::before { right: calc(100% + 17px) !important; left: auto !important; }
  .off .pill [data-key]:hover::before { transition-delay: 0s; }
  /* the time's tip is a scroll indicator: a turning wheel and what it does */
  .wtip[data-tip]::after { content: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width='14' height='14' fill='none' stroke='%23ffffff' stroke-width='2' stroke-linecap='round'%3E%3Crect x='7' y='3.5' width='10' height='17' rx='5'/%3E%3Cpath d='M12 7.5v2.5'/%3E%3C/svg%3E") " " attr(data-tip); display: flex; align-items: center; gap: 4px; }
  /* in the caption box, above the button so it never leaves the screen */
  .capgroup [data-tip]::after { left: 50% !important; right: auto !important; top: auto; bottom: calc(100% + 8px); transform: translate(-50%, 3px) !important; }
  .capgroup [data-tip]:hover::after { transform: translate(-50%, 0) !important; }

  .left [data-tip]::after { right: auto; left: calc(100% + 12px); transform: translate(-4px, -50%); }
  [data-tip]:hover::after, [data-tip]:focus-visible::after { opacity: 1; transform: translate(0, -50%); transition-delay: .45s; }
  [aria-expanded="true"]::after, .dragging [data-tip]::after, .toasting [data-tip]::after, .notips [data-tip]::after { display: none; }

  /* menus */
  .pop {
    position: fixed; z-index: 2147483647; left: 0; top: 0;
    border-radius: var(--r-pop); background: var(--menu, var(--card)); box-shadow: var(--shadow);
    -webkit-backdrop-filter: var(--glass); backdrop-filter: var(--glass);
    animation: pop .22s var(--spring);
  }
  @keyframes pop { from { opacity: 0; transform: scale(.95); } }
  .vol { display: flex; flex-direction: column; align-items: center; gap: calc(8px * var(--cs, 1)); padding: calc(10px * var(--cs, 1)) 0 calc(12px * var(--cs, 1)); width: calc(32px * var(--cs, 1)); border-radius: var(--r-pill); }
  .vtrack { position: relative; width: calc(16px * var(--cs, 1)); height: calc(96px * var(--cs, 1)); cursor: pointer; touch-action: none; border-radius: var(--r-pill); }
  .vtrack::before { content: ""; position: absolute; left: calc(6px * var(--cs, 1)); top: 0; bottom: 0; width: calc(4px * var(--cs, 1)); border-radius: var(--r-pill); background: var(--press); }
  .vfill { position: absolute; left: calc(6px * var(--cs, 1)); bottom: 0; width: calc(4px * var(--cs, 1)); height: var(--v, 20%); border-radius: var(--r-pill); background: linear-gradient(to top, var(--track-start), var(--track-end)); }
  .vknob { position: absolute; left: calc(2px * var(--cs, 1)); bottom: calc(var(--v, 20%) - calc(6px * var(--cs, 1))); width: calc(12px * var(--cs, 1)); height: calc(12px * var(--cs, 1)); border-radius: 50%; background: var(--fg); transition: transform .15s var(--spring); }
  .vtrack:hover .vknob, .dragging .vknob { transform: scale(1.15); }
  .vtrack:focus-visible { outline: calc(2px * var(--cs, 1)) solid var(--fg); outline-offset: calc(2px * var(--cs, 1)); }
  .vol output { font-size: calc(11px * var(--ts, 1)); line-height: 1; font-weight: 600; font-variant-numeric: tabular-nums; color: var(--muted); }
  .panel { width: max-content; min-width: calc(170px * var(--cs, 1)); max-width: calc(300px * var(--cs, 1)); padding: calc(4px * var(--cs, 1)); max-height: calc(100vh - calc(24px * var(--cs, 1))); overflow: auto; }
  .menurow, .choice, .back {
    display: flex; align-items: center; gap: calc(9px * var(--cs, 1)); width: 100%; min-height: calc(30px * var(--cs, 1)); padding: 0 calc(9px * var(--cs, 1));
    border: 0; border-radius: var(--r-row); background: transparent; cursor: pointer; text-align: left; font-size: calc(12.5px * var(--ts, 1)); font-weight: 500; color: var(--fg);
    white-space: nowrap; transition: background .12s;
  }
  .menurow:hover, .choice:hover, .back:hover, .menurow:focus-visible, .choice:focus-visible, .back:focus-visible { background: var(--hover); outline: none; }
  .menurow svg, .back svg { width: calc(15px * var(--cs, 1)); height: calc(15px * var(--cs, 1)); flex: none; }
  .menurow .mt { flex: none; }
  .menurow .mv { flex: 1; min-width: 0; color: var(--muted); font-weight: 500; overflow: hidden; text-overflow: ellipsis; }
  .menurow .mv::before { content: "· "; }
  .menurow .chev { width: calc(13px * var(--cs, 1)); height: calc(13px * var(--cs, 1)); color: var(--muted); margin-left: auto; transition: transform .2s var(--spring); }
  .menurow:hover .chev { transform: translateX(2px); }
  .menurow .switch { margin-left: auto; }
  .back { gap: calc(6px * var(--cs, 1)); min-height: calc(28px * var(--cs, 1)); margin-bottom: calc(2px * var(--cs, 1)); }
  .choice { justify-content: space-between; gap: calc(18px * var(--cs, 1)); font-weight: 500; min-height: calc(28px * var(--cs, 1)); padding: 0 calc(9px * var(--cs, 1)) 0 calc(33px * var(--cs, 1)); }
  .choice .hint { margin-left: auto; padding-left: calc(10px * var(--cs, 1)); font-size: calc(11px * var(--ts, 1)); font-weight: 500; color: var(--muted); }
  .choice svg { width: calc(15px * var(--cs, 1)); height: calc(15px * var(--cs, 1)); flex: none; color: var(--fg); visibility: hidden; }
  .choice:is([aria-checked="true"], [aria-pressed="true"]) { font-weight: 600; }
  .choice:is([aria-checked="true"], [aria-pressed="true"]) svg { visibility: visible; }
  .note { max-width: calc(220px * var(--cs, 1)); padding: calc(4px * var(--cs, 1)) calc(9px * var(--cs, 1)) calc(6px * var(--cs, 1)) calc(33px * var(--cs, 1)); color: var(--muted); font-size: calc(11px * var(--ts, 1)); white-space: normal; }
  .switch { flex: none; width: calc(26px * var(--cs, 1)); height: calc(15px * var(--cs, 1)); border-radius: var(--r-pill); background: transparent; box-shadow: inset 0 0 0 calc(1.5px * var(--cs, 1)) var(--muted); position: relative; transition: background .2s, box-shadow .2s; }
  .switch::after { content: ""; position: absolute; top: calc(2px * var(--cs, 1)); left: calc(2px * var(--cs, 1)); width: calc(11px * var(--cs, 1)); height: calc(11px * var(--cs, 1)); border-radius: 50%; background: var(--muted); transition: transform .25s var(--spring), background .2s; }
  /* off: an outline; on: filled, so the state reads at a glance */
  [aria-checked="true"] > .switch { background: var(--fg); box-shadow: none; }
  [aria-checked="true"] > .switch::after { background: var(--switch-knob-on); }
  [aria-checked="true"] > .switch::after { transform: translateX(11px); }

  /* help */
  .tsz { display: flex; align-items: center; gap: calc(2px * var(--cs, 1)); margin-left: auto; }
  .tsz button { width: calc(24px * var(--cs, 1)); height: calc(24px * var(--cs, 1)); border: 0; border-radius: 50%; background: transparent; cursor: pointer; font-size: calc(15px * var(--ts, 1)); font-weight: 600; color: var(--fg); }
  .tsz button:hover { background: var(--hover); }
  .tsz button:disabled { opacity: .3; cursor: default; background: transparent; }
  .tsz .aa { min-width: calc(26px * var(--cs, 1)); text-align: center; font-size: calc(12px * var(--ts, 1)); font-weight: 700; color: var(--muted); }
  .grp { padding: calc(7px * var(--cs, 1)) calc(9px * var(--cs, 1)) calc(2px * var(--cs, 1)); font-size: calc(10px * var(--ts, 1)); font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
  /* scrollbars: a thin rounded thumb on a clear track, like the glass around it */
  .root, .root * { scrollbar-width: thin; scrollbar-color: var(--press) transparent; }
  .root ::-webkit-scrollbar { width: calc(6px * var(--cs, 1)); height: calc(6px * var(--cs, 1)); }
  .root ::-webkit-scrollbar-track { background: transparent; }
  .root ::-webkit-scrollbar-thumb { border-radius: var(--r-pill); background: var(--press); border: 1px solid transparent; background-clip: padding-box; }
  .root ::-webkit-scrollbar-corner { background: transparent; }
  .help:focus { outline: none; }
  .help {
    position: fixed; z-index: 2147483647; left: 0; top: 0; width: calc(680px * var(--cs, 1));
    overflow: auto; overscroll-behavior: contain; /* fitted by placeHelp: scaled, not scrolled */
    padding: calc(4px * var(--cs, 1)); border-radius: var(--r-pop);
    background: var(--menu, var(--card)); box-shadow: var(--shadow);
    -webkit-backdrop-filter: var(--glass); backdrop-filter: var(--glass);
    animation: hin .2s var(--out);
  }
  @keyframes hin { from { opacity: 0; } } /* a plain fade: its scale is set by placeHelp */
  /* wheel guide: the start tour over the real controls */
  .guide { position: fixed; inset: 0; z-index: 2147483647; pointer-events: none; }
  /* the same on every look and theme: white ring and a dark label, readable on any frame */
  .guide { transition: opacity .35s var(--out); }
  .guide.ending { opacity: 0; }
  .gring { position: fixed; border-radius: 50%; border: calc(1.5px * var(--cs, 1)) solid var(--guide-ring); box-shadow: var(--guide-ring-shadow);
    animation: gring .35s var(--spring) both; animation-delay: var(--d); }
  @keyframes gring { from { opacity: 0; } } /* fades in place: no zoom */
  .gcall { position: fixed; display: flex; align-items: center; gap: calc(7px * var(--cs, 1)); padding: calc(5px * var(--cs, 1)) calc(11px * var(--cs, 1)) calc(5px * var(--cs, 1)) calc(8px * var(--cs, 1)); border-radius: var(--r-pill); white-space: nowrap;
    background: var(--guide-bg); color: var(--guide-fg); box-shadow: var(--guide-shadow); text-shadow: none;
    font-size: calc(12px * var(--ts, 1)); font-weight: 500; animation: gin .3s var(--out) both; animation-delay: calc(var(--d) + .1s); }
  /* tour: one control at a time, its ring and label in and out together */
  .guide.tour :is(.gring, .gcall) { animation: gstep var(--step) var(--out) both; animation-delay: var(--d); }
  @keyframes gstep { 0% { opacity: 0; } 12% { opacity: 1; } 88% { opacity: 1; } 100% { opacity: 0; } }
  .gcall b { font-weight: 700; }
  .gcall svg { width: calc(18px * var(--cs, 1)); height: calc(18px * var(--cs, 1)); flex: none; }

  .gcall .up, .gcall .dn { color: var(--guide-muted); }
  @keyframes gin { from { opacity: 0; transform: translateX(var(--gx, 6px)); } }
  @keyframes fade { from { opacity: 0; transform: translate(-50%, -48%) scale(.97); } }
  .help header { display: flex; align-items: center; justify-content: space-between; gap: calc(9px * var(--cs, 1)); min-height: calc(30px * var(--cs, 1)); padding: 0 calc(9px * var(--cs, 1)); }
  .help h2 { margin: 0; font-size: calc(14px * var(--ts, 1)); font-weight: 700; }
  .help .ver { font-size: calc(11px * var(--ts, 1)); color: var(--muted); text-decoration: none; border-radius: var(--r-tag); }
  .help .ver:hover, .help .ver:focus-visible { color: var(--fg); text-decoration: underline; text-underline-offset: 2px; }
  /* one line of small chips: the start button, then three switches (wraps on a narrow window) */
  .help .hbar { display: flex; flex-wrap: wrap; gap: calc(4px * var(--cs, 1)); padding: 0 calc(2px * var(--cs, 1)) calc(5px * var(--cs, 1)); }
  .help .hbar .menurow { flex: 1 1 auto; width: auto; min-height: calc(26px * var(--cs, 1)); gap: calc(6px * var(--cs, 1)); padding: 0 calc(8px * var(--cs, 1)); border-radius: var(--r-pill); background-color: var(--soft); box-shadow: inset 0 0 0 1px var(--line); font-size: calc(11.5px * var(--ts, 1)); }
  .help .hbar .menurow:hover, .help .hbar .menurow:focus-visible { background-color: var(--hover); }
  .help .hbar .menurow svg { width: calc(13px * var(--cs, 1)); height: calc(13px * var(--cs, 1)); }
  .help .hbar .menurow .mt { flex: 1; }
  .help .hbar .switch { transform: scale(.8); transform-origin: right center; }
  .help .hbar #debug-open[aria-expanded="true"] { background-color: var(--press); }
  .help .hdebug { display: grid; gap: calc(4px * var(--cs, 1)); margin: 0 calc(2px * var(--cs, 1)) calc(6px * var(--cs, 1)); padding: calc(6px * var(--cs, 1)); border-radius: var(--r-row); background-color: var(--soft); }
  .help .hdebug .dnote { color: var(--muted); font-size: calc(11px * var(--ts, 1)); }
  .help .hdebug .dlog {
    box-sizing: border-box; width: 100%; resize: vertical; border: 0; border-radius: var(--r-row); padding: calc(5px * var(--cs, 1));
    background: var(--press); color: var(--fg); font: 500 calc(10px * var(--ts, 1))/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; white-space: pre; scrollbar-width: thin;
  }
  .help .hdebug .dact { display: flex; gap: calc(4px * var(--cs, 1)); justify-content: flex-end; }
  .help #ob-start { background-image: linear-gradient(135deg, hsl(var(--taste-start) / .35), hsl(var(--taste-end) / .3)); }
  .help[style*=" width"] .hgrid, .help[style^="width"] .hgrid { grid-template-columns: repeat(auto-fill, minmax(calc(205px * var(--cs, 1)), 1fr)); } /* narrowed: re-flows */
  .help .hgrid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: calc(6px * var(--cs, 1)); padding: calc(2px * var(--cs, 1)); }
  .help .hcard {
    display: grid; grid-template-columns: auto 1fr; align-content: start; align-items: center; gap: calc(4px * var(--cs, 1)) calc(8px * var(--cs, 1));
    padding: calc(8px * var(--cs, 1)) calc(9px * var(--cs, 1)) calc(9px * var(--cs, 1)); border-radius: var(--r-row); background: var(--soft); box-shadow: inset 0 0 0 1px var(--line);
  }
  .help .hcard h3 { grid-column: 1 / -1; display: flex; align-items: center; gap: calc(6px * var(--cs, 1)); margin: 0 0 calc(2px * var(--cs, 1)); font-size: calc(11px * var(--ts, 1)); font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); }
  .help .hcard h3 svg { width: calc(13px * var(--cs, 1)); height: calc(13px * var(--cs, 1)); }
  .help .hk { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: calc(3px * var(--cs, 1)); }
  .help .hk kbd { min-width: calc(18px * var(--cs, 1)); padding: 0 calc(5px * var(--cs, 1)); background: var(--hover); }
  .help.nokeys .hk kbd { opacity: .4; }
  .help .how { display: inline-flex; align-items: center; gap: calc(3px * var(--cs, 1)); padding: 0 calc(6px * var(--cs, 1)); border-radius: var(--r-tag); box-shadow: inset 0 0 0 1px var(--line); font-size: calc(10.5px * var(--ts, 1)); font-weight: 600; line-height: 1.6; white-space: nowrap; }
  .help .how svg { width: calc(11px * var(--cs, 1)); height: calc(11px * var(--cs, 1)); flex: none; }
  .help .how:has(> svg:only-child) { padding: 0 calc(4px * var(--cs, 1)); } /* an icon alone, like Super Like */
  .help .hw { font-size: calc(11.5px * var(--ts, 1)); font-weight: 500; line-height: 1.3; }
  .help .row svg { width: calc(14px * var(--cs, 1)); height: calc(14px * var(--cs, 1)); flex: none; color: var(--muted); }
  .help .row > span:first-of-type { flex: 1; }
  .help .row { display: flex; align-items: center; justify-content: space-between; gap: calc(9px * var(--cs, 1)); min-height: calc(28px * var(--cs, 1)); padding: 0 calc(9px * var(--cs, 1)); border-radius: var(--r-row); font-size: calc(12.5px * var(--ts, 1)); font-weight: 500; }
  .help .row > span:last-child { flex: 0 1 auto; min-width: 0; color: var(--muted); font-size: calc(11px * var(--ts, 1)); text-align: right; white-space: nowrap; }
  .help .row kbd { margin-left: calc(3px * var(--cs, 1)); }
  .help .row .plus { margin: 0 calc(1px * var(--cs, 1)) 0 calc(4px * var(--cs, 1)); font-weight: 600; }
  .help .foot { flex: 1; color: var(--muted); font-size: calc(11px * var(--ts, 1)); text-align: right; }

  /* caption group: time pill over the caption box, lower centre; drag from anywhere */
  .capgroup {
    position: fixed; z-index: 2147483646; left: 0; top: 0; display: flex; flex-direction: column; align-items: center; gap: 6px;
    transition: opacity .35s var(--out), transform .35s var(--out); animation: rise .3s var(--out);
  }
  .capgroup.dim:not(.dragging) { opacity: .3; }
  .capgroup.faded:not(.dragging) { opacity: 0; transform: translateY(4px) scale(.98); }
  .capgroup.dragging { cursor: grabbing; }
  .capbox {
    background: var(--capcard); color: var(--fg); box-shadow: var(--shadow);
    -webkit-backdrop-filter: var(--glass); backdrop-filter: var(--glass);
  }
  .capbox { display: flex; flex-direction: column; border-radius: 16px; width: max-content; min-width: 180px; max-width: min(560px, calc(100vw - 32px)); }
  .capbox[style*="width"] { max-width: calc(100vw - 16px); } /* resized by hand */
  /* two states: folded (3 lines, or the height you dragged) and unfolded (the whole text) */
  .capgroup.short[style*="--caph"] .captext { max-height: var(--caph); }
  .capgroup.dragging[style*="--caph"] .captext { height: var(--caph); max-height: none; }
  .caphead { display: flex; align-items: center; gap: 2px; height: calc(32px * var(--cs, 1)); padding: 2px 10px 0 4px; flex: none; cursor: grab; touch-action: none; user-select: none; }
  .capav { width: calc(22px * var(--cs, 1)); height: calc(22px * var(--cs, 1)); margin-left: 4px; border-radius: 50%; flex: none; object-fit: cover; background: var(--soft); }
  .capuser { flex: 0 1 auto; min-width: 0; margin-left: 6px; padding: calc(1px * var(--cs, 1)) calc(7px * var(--cs, 1)); border-radius: var(--r-tag); background: var(--tag-bg, var(--soft)); font-size: calc(12.5px * var(--ts, 1)); font-weight: 700; color: var(--fg); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-decoration: none; transition: background .15s; }
  .capuser:hover { background: var(--press); }
  /* resize grip in the lower right corner */
  .capbox { position: relative; }
  .capgrip { position: absolute; right: 2px; bottom: 2px; width: calc(14px * var(--cs, 1)); height: calc(14px * var(--cs, 1)); color: var(--muted); opacity: 0; cursor: nwse-resize; transition: opacity .15s; }
  .capgroup:hover .capgrip { opacity: .6; }
  .capgroup .capgrip:hover, .capgroup.dragging .capgrip { opacity: 1; }
  .capgrip svg { width: 100%; height: 100%; pointer-events: none; }
  .capav[hidden] + .capuser { margin-left: 4px; }
    .caphead .ib[aria-pressed="true"] { color: var(--fg); }
  .caphead .ib[aria-pressed="true"] svg path { fill: currentColor; }
  .captext {
    max-height: var(--caph, min(150px, 30vh)); overflow: auto; overscroll-behavior: contain; padding: 2px 12px 10px; margin: 0;
    transition: max-height .35s var(--out);
    font-size: calc(12.5px * var(--ts, 1)); font-weight: 500; line-height: 1.5; letter-spacing: .005em;
    white-space: pre-wrap; overflow-wrap: anywhere; scrollbar-width: none; user-select: text; cursor: text;
  }
  /* folded to three lines on every clip until clicked open */
  .capgroup.short .captext { max-height: calc(3 * 1.5em + 12px); cursor: pointer; } /* still scrolls */
  .capgroup.full .captext { height: auto !important; max-height: 70vh !important; }
  .capbox { cursor: pointer; }
  .captext { cursor: pointer; }
  .captext b { font-weight: 700; }
  .captext i { font-style: italic; }
  .captext .emo { font-family: "Twemoji Mozilla", "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif; font-style: normal; font-weight: 400; }
  .captext.long {
    -webkit-mask-image: linear-gradient(to bottom, black calc(100% - 14px), transparent);
    mask-image: linear-gradient(to bottom, black calc(100% - 14px), transparent);
  }
  .captext::-webkit-scrollbar { display: none; }
  .captext a { color: var(--mark); text-decoration: none; border-radius: 4px; }
  .captext a:hover { text-decoration: underline; text-underline-offset: 2px; }

  /* toast */
  .toast {
    position: fixed; z-index: 2147483647; left: 0; top: 0; display: flex; align-items: center; gap: calc(6px * var(--cs, 1));
    max-width: min(280px, calc(100vw - calc(32px * var(--cs, 1)))); padding: calc(5px * var(--cs, 1)) calc(9px * var(--cs, 1)) calc(5px * var(--cs, 1)) calc(7px * var(--cs, 1)); border-radius: var(--r-pill);
    background: var(--card); color: var(--fg); box-shadow: var(--shadow); font-size: calc(12px * var(--ts, 1)); font-weight: 600; white-space: nowrap;
    -webkit-backdrop-filter: var(--toast-glass); backdrop-filter: var(--toast-glass);
    animation: pop .12s var(--out); pointer-events: none; /* a plain pop: no slide */
  }
  .toast.out { opacity: 0; transform: scale(.97); transition: opacity .15s, transform .15s; }
  /* next to its control: a tip's size, the toast's finish */
  .toast.near { gap: 4px; padding: 2px 6px 2px 4px; border-radius: 6px; font-size: calc(11px * var(--ts, 1)); }
  .toast.near svg { width: calc(11px * var(--cs, 1)); height: calc(11px * var(--cs, 1)); }
  .toast svg { width: calc(13px * var(--cs, 1)); height: calc(13px * var(--cs, 1)); flex: none; }
  .toast .warn { color: var(--warn); }
  .toast[data-resolution="sd"] svg { color: var(--resolution-sd); }
  .toast[data-resolution="hd"] svg { color: var(--resolution-hd); }
  .toast[data-resolution="full-hd"] svg { color: var(--resolution-full-hd); }
  .toast[data-resolution="uhd"] svg { color: var(--resolution-uhd); }
  .root .toast[data-resolution] { animation: pop .18s var(--out); }
  .toast span { overflow: hidden; text-overflow: ellipsis; }
  .toast.download-handoff {
    pointer-events: auto; display: grid; grid-template-columns: auto minmax(0, 1fr);
    row-gap: calc(3px * var(--cs, 1)); border-radius: var(--r-pop); white-space: normal;
  }
  .toast.download-handoff > svg { grid-row: span 2; }
  .toast.download-handoff a {
    grid-column: 2; justify-self: start; color: var(--fg); text-decoration: underline; text-underline-offset: 2px;
  }
  .toast.download-handoff a:focus-visible { outline: 2px solid var(--fg); outline-offset: 2px; border-radius: var(--r-tag); }
  @keyframes chip { from { opacity: 0; transform: translateX(6px) scale(.96); } }
  .root .toast.clip-source {
    top: max(calc(10px * var(--cs, 1)), env(safe-area-inset-top, 0px));
    left: 50%; translate: -50% 0; animation: pop .18s var(--out);
  }
  .root.notips .clip-source, .root.off .clip-source { display: none; }
  @keyframes chipl { from { opacity: 0; transform: translateX(-6px) scale(.96); } }

  /* Translucent hardware finish. The same edge, light and depth apply throughout the viewer. */
  .root {
    --glass-ink-shadow: var(--dark-ink-shadow);
    --glass-face: linear-gradient(165deg,
      color-mix(in srgb, var(--glass-head) var(--glass-opacity), transparent),
      color-mix(in srgb, var(--glass-body) var(--glass-opacity), transparent) 47%,
      color-mix(in srgb, var(--glass-foot) var(--glass-opacity), transparent));
    --glass-rim: inset 0 calc(1px * var(--cs, 1)) 0 var(--glass-edge-top),
      inset 0 calc(-1px * var(--cs, 1)) 0 var(--glass-edge-bottom),
      inset calc(1px * var(--cs, 1)) 0 0 var(--glass-sheen), inset calc(-1px * var(--cs, 1)) 0 0 var(--glass-sheen);
    --glass-raised: var(--glass-rim), 0 calc(4px * var(--cs, 1)) calc(11px * var(--cs, 1)) var(--glass-depth);
    --key-face: linear-gradient(166deg, var(--key-top), var(--key-bottom));
    --key-raised: var(--glass-rim), 0 calc(1px * var(--cs, 1)) calc(2px * var(--cs, 1)) var(--glass-depth);
    --key-pressed: inset 0 calc(2px * var(--cs, 1)) calc(4px * var(--cs, 1)) var(--glass-depth),
      inset 0 calc(-1px * var(--cs, 1)) 0 var(--key-lip);
  }
  .root[data-theme="light"] { --glass-ink-shadow: var(--halo-ink-shadow); }
  .root[data-look="glass"] :is(.rail, .pill, .seekctl, .qpanel, .panel, .vol, .help, .toast, .start, .tpop, .ob-card) { text-shadow: var(--glass-ink-shadow); }
  .root[data-look="glass"] :is(.panel, .help, .tpop, .ob-card) :is(button, input, label, output) { text-shadow: var(--glass-ink-shadow); }
  .root:not([data-look="minimal"]) :is(.panel, .vol, .help, .toast, .start, .tpop, .ob-card) {
    background-color: transparent;
    background-image: var(--glass-face);
    box-shadow: var(--glass-raised);
  }
  /* the toast's surface: the glass at 25% (text and icons stay solid; the blur and ink shadow keep them readable) */
  .root:not([data-look="minimal"]) .toast {
    background-image: linear-gradient(165deg,
      color-mix(in srgb, var(--glass-head) 25%, transparent),
      color-mix(in srgb, var(--glass-body) 25%, transparent) 47%,
      color-mix(in srgb, var(--glass-foot) 25%, transparent));
  }
  /* tips: the toast's glass finish */
  .root:not([data-look="minimal"]) [data-tip]::after {
    background-color: var(--tip-bg, transparent);
    background-image: var(--glass-face);
    box-shadow: var(--glass-raised);
    -webkit-backdrop-filter: var(--toast-glass); backdrop-filter: var(--toast-glass);
  }
  .root[data-look="glass"] [data-tip]::after { text-shadow: var(--glass-ink-shadow); }
  .root[data-look="glass"] :where(.rail, .pill, .seekctl, .qpanel) {
    background-color: transparent;
    background-image: var(--glass-face);
    box-shadow: var(--glass-raised);
  }
  .root[data-theme="light"] .start { color: var(--fg); }
  .root[data-look="glass"] :is(.rail, .pill, .seekctl, .qpanel) .ib:not(.hero):not(.boost),
  .root :is(.taste-cog, .ttabs button, .tbtn, .tgo, .tpop .pm, .taste-settings .menurow, .ob-choice),
  .root .taste-settings .choice:hover {
    background-image: var(--key-face);
    box-shadow: var(--key-raised);
  }
  .root[data-look="glass"] :is(.rail, .pill, .seekctl) .ib:not(.hero):not(.boost):is(:active, [aria-expanded="true"], [aria-pressed="true"]),
  .root :is(.taste-cog[aria-expanded="true"], .ttabs button[aria-selected="true"], .taste-settings .choice[aria-pressed="true"], .tpop .pm:active) {
    background-image: linear-gradient(165deg, var(--key-well), var(--key-top));
    box-shadow: var(--key-pressed);
  }
  .root[data-look="glass"] .rail .ib.hero { box-shadow: var(--hero-shadow), var(--glass-rim); }
  .root[data-look="glass"] .capbox {
    --fg: var(--caption-ink);
    --muted: var(--caption-muted);
    background: linear-gradient(165deg,
      color-mix(in srgb, var(--caption-dark-top) var(--glass-opacity), transparent),
      color-mix(in srgb, var(--caption-dark-bottom) var(--glass-opacity), transparent));
    backdrop-filter: var(--drawer-blur);
    -webkit-backdrop-filter: var(--drawer-blur);
    box-shadow: inset 0 1px 0 var(--glass-sheen), 0 calc(2px * var(--cs, 1)) calc(6px * var(--cs, 1)) var(--glass-depth);
    text-shadow: var(--dark-ink-shadow);
  }
  .root[data-look="glass"] .caphead .ib { background-image: var(--key-face); box-shadow: var(--key-raised); }
  .root[data-look="glass"] .caphead .ib:is(:active, [aria-pressed="true"]) { box-shadow: var(--key-pressed); }
  .root :is(.ttabs, .tfield, .twhy, .trk), .root .vtrack::before { box-shadow: var(--key-pressed); }
  .root .tfield:has(.tin:focus) {
    box-shadow: inset 0 calc(2px * var(--cs, 1)) calc(4px * var(--cs, 1)) var(--glass-depth);
  }
  .root .ttabs button[aria-selected="true"] { background-color: var(--seg-thumb, var(--thumb)); }
  .root .taste-settings .choice[aria-pressed="true"] { background-color: var(--press); }
  .root .taste-settings .menurow:active { box-shadow: var(--key-pressed); }
  .root[data-look="glass"] :is(.panel, .help) :is(.menurow, .choice):hover {
    background-image: var(--key-face);
    box-shadow: var(--glass-rim);
  }
  #panel { min-width: calc(150px * var(--cs, 1)); padding: calc(4px * var(--cs, 1)); }
  #panel .menurow, #panel .choice { min-height: calc(26px * var(--cs, 1)); padding-inline: calc(7px * var(--cs, 1)); gap: calc(6px * var(--cs, 1)); }
  #panel .choice { padding-inline-start: calc(26px * var(--cs, 1)); }
  #panel .menurow .switch { margin-inline-start: auto; }
  .tastebox .grp { padding-top: calc(9px * var(--cs, 1)); }
  .tastebox .taste-nav { margin-bottom: calc(5px * var(--cs, 1)); }
  .taste-settings :is(.choice, .menurow) { min-height: calc(17px * var(--cs, 1)); font-size: calc(10.5px * var(--ts, 1)); font-weight: 500; }
  .root :where(.menurow, .tdisc .chip) > .switch {
    width: calc(26px * var(--cs, 1)); height: calc(14px * var(--cs, 1));
    background: var(--key-well); box-shadow: var(--key-pressed);
  }
  .root :where(.menurow, .tdisc .chip) > .switch::after {
    width: calc(10px * var(--cs, 1)); height: calc(10px * var(--cs, 1));
    background: var(--muted); background-image: var(--key-face); box-shadow: var(--key-raised);
  }
  .root [aria-checked="true"] > .switch {
    background: linear-gradient(110deg,
      color-mix(in srgb, hsl(var(--taste-start, var(--acid-lime))) 72%, var(--key-well)),
      color-mix(in srgb, hsl(var(--taste-end, var(--acid-cyan))) 72%, var(--key-well)));
  }
  .root [aria-checked="true"] > .switch::after {
    background: var(--hero); transform: translateX(calc(12px * var(--cs, 1)));
  }
  .tdisc .chip > .switch { flex: none; }
  .tlens { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: calc(5px * var(--cs, 1)); }
  .root .tlens .chip {
    justify-content: space-between; min-width: 0; min-height: calc(24px * var(--cs, 1));
    padding: 0 calc(7px * var(--cs, 1)); border-radius: var(--r-row);
    background-image: var(--key-face); box-shadow: var(--key-raised); text-align: left;
  }
  .root .tlens .chip:is(:active, [aria-checked="true"]) {
    background-image: linear-gradient(165deg, var(--key-well), var(--key-top));
    box-shadow: var(--key-pressed);
  }
  .root .tlens .chip svg { order: 1; display: block; visibility: hidden; flex: none; }
  .root .tlens .chip[aria-checked="true"] svg { visibility: visible; }
  .tlenhint { margin-top: calc(3px * var(--cs, 1)); }
  .glass-opacity { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: calc(3px * var(--cs, 1)); padding: calc(4px * var(--cs, 1)) calc(7px * var(--cs, 1)); }
  .glass-opacity input {
    grid-column: 1 / -1; width: 100%; min-width: 0; height: calc(14px * var(--cs, 1)); margin: 0;
    appearance: none; background: transparent; cursor: pointer;
    --opacity-track: var(--track-gradient) left center / var(--opacity-fill, 20%) 100% no-repeat var(--key-well);
  }
  .glass-opacity input::-webkit-slider-runnable-track { height: calc(5px * var(--cs, 1)); border-radius: var(--r-pill); background: var(--opacity-track); box-shadow: var(--key-pressed); }
  .glass-opacity input::-moz-range-track { height: calc(5px * var(--cs, 1)); border-radius: var(--r-pill); background: var(--opacity-track); box-shadow: var(--key-pressed); }
  .glass-opacity input::-webkit-slider-thumb { appearance: none; width: calc(12px * var(--cs, 1)); height: calc(12px * var(--cs, 1)); margin-top: calc(-3.5px * var(--cs, 1)); border: 0; border-radius: 50%; background: var(--hero); box-shadow: var(--key-raised); }
  .glass-opacity input::-moz-range-thumb { width: calc(12px * var(--cs, 1)); height: calc(12px * var(--cs, 1)); border: 0; border-radius: 50%; background: var(--hero); box-shadow: var(--key-raised); }
  .glass-opacity output { color: var(--muted); font-variant-numeric: tabular-nums; }
  .panel:is(.tastebox, .taste-settings) {
    min-width: 0;
    max-width: min(calc(236px * var(--cs, 1)), calc(100vw - 16px));
    overflow-x: hidden;
    overflow-y: auto;
    overscroll-behavior: contain;
    overflow-anchor: none;
  }
  .panel.tastebox, .profile-list { scrollbar-color: var(--thumb) transparent; }
  .taste-settings .choice {
    gap: calc(6px * var(--cs, 1));
    padding-inline: calc(8px * var(--cs, 1));
  }
  .taste-settings .choice svg { width: calc(9px * var(--cs, 1)); height: calc(9px * var(--cs, 1)); }
  .taste-settings .choice > span:first-child { flex: 1; min-width: 0; white-space: normal; }

  /* onboarding: one centred chooser before viewing, then a small tour callout
     beside the real control (the one exception to "no panel over the video", DESIGN.md) */
  .ob { position: fixed; inset: 0; z-index: 2147483647; }
  .ob-scrim { position: absolute; inset: 0; background: transparent; }
  .ob.choosing .ob-scrim { background: var(--scrim); }
  .ob-card, .ob-call {
    position: absolute; display: flex; flex-direction: column; color: var(--fg);
    max-height: calc(100vh - 32px); overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin;
    border-radius: var(--r-pop); background: var(--menu, var(--card)); box-shadow: var(--shadow);
    -webkit-backdrop-filter: var(--glass); backdrop-filter: var(--glass);
  }
  /* the tour is a guide: the wheel guide's one high-contrast style on every look and frame */
  .root .ob-call { --muted: var(--guide-muted); background: var(--guide-bg); color: var(--guide-fg); box-shadow: var(--guide-shadow); text-shadow: none; }
  .ob-card:focus, .ob-call:focus { outline: none; }
  .ob-card {
    left: 50%; top: 50%; transform: translate(-50%, -50%); animation: fade .2s var(--out);
    width: min(calc(236px * var(--cs, 1)), calc(100vw - 32px)); gap: calc(6px * var(--cs, 1)); padding: calc(12px * var(--cs, 1));
  }
  .ob-card h2 { margin: 0; font-size: calc(14px * var(--ts, 1)); font-weight: 700; }
  .ob-card > p, .ob-call p { margin: 0; color: var(--muted); font-size: calc(11px * var(--ts, 1)); line-height: 1.35; }
  .ob-card > p#ob-intro { margin-bottom: calc(4px * var(--cs, 1)); }
  .ob-choice {
    display: flex; align-items: flex-start; gap: calc(9px * var(--cs, 1)); width: 100%; min-height: calc(40px * var(--cs, 1));
    padding: calc(7px * var(--cs, 1)) calc(9px * var(--cs, 1)); border: 0; border-radius: var(--r-row);
    background-color: var(--soft); color: var(--fg); text-align: left; cursor: pointer; font-size: calc(12.5px * var(--ts, 1)); transition: background-color .12s;
  }
  .ob-choice:hover { background-color: var(--hover); }
  .root .ob-choice[data-mode="tailored"]:hover { background-image: linear-gradient(135deg, hsl(var(--taste-start) / .4), hsl(var(--taste-end) / .35)); }
  .root .ob-choice.warn { background-color: color-mix(in srgb, var(--warn) 16%, var(--soft)); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--warn) 45%, transparent); }
  .root .ob-choice.warn:hover { background-color: color-mix(in srgb, var(--warn) 26%, var(--soft)); }
  .ob-choice.warn > svg { color: var(--warn); }
  .ob-choice:disabled { opacity: .55; cursor: default; }
  .ob.busy .ob-choice { cursor: progress; }
  .ob-choice > svg { width: calc(16px * var(--cs, 1)); height: calc(16px * var(--cs, 1)); flex: none; margin-top: calc(1px * var(--cs, 1)); }
  .ob-txt { display: flex; flex-direction: column; gap: calc(2px * var(--cs, 1)); min-width: 0; }
  .ob-name { display: flex; align-items: center; gap: calc(6px * var(--cs, 1)); font-weight: 700; }
  .ob-desc { color: var(--muted); font-size: calc(11px * var(--ts, 1)); font-weight: 500; line-height: 1.3; }
  .ob-note { color: var(--muted); font-size: calc(10px * var(--ts, 1)); font-weight: 500; line-height: 1.3; opacity: .9; }
  .ob-beta {
    display: inline-flex; align-items: center; gap: calc(3px * var(--cs, 1)); padding: 0 calc(6px * var(--cs, 1)) 0 calc(4px * var(--cs, 1));
    border-radius: var(--r-pill); background: var(--soft); box-shadow: inset 0 0 0 1px var(--line);
    font-size: calc(10px * var(--ts, 1)); font-weight: 700; letter-spacing: .04em; line-height: 1.6;
  }
  .ob-beta svg { width: calc(10px * var(--cs, 1)); height: calc(10px * var(--cs, 1)); color: var(--warn); }
  .tdisc .ob-beta { margin-left: calc(5px * var(--cs, 1)); font-size: calc(8.5px * var(--ts, 1)); vertical-align: 1px; }
  .tdisc .chip.tog .ob-beta svg { display: inline-block; color: var(--warn); }
  .tastebox .thint { padding-top: 0; padding-bottom: calc(2px * var(--cs, 1)); }
  .help .ob-beta { margin-left: calc(4px * var(--cs, 1)); font-size: calc(9px * var(--ts, 1)); vertical-align: 1px; }
  .help .how.tailored { box-shadow: none; background: linear-gradient(135deg, hsl(var(--taste-start) / .55), hsl(var(--taste-end) / .5)); }
  .ob-err { color: var(--fg) !important; font-weight: 600; }
  .ob-exit {
    align-self: center; margin-top: calc(2px * var(--cs, 1)); padding: calc(4px * var(--cs, 1)) calc(10px * var(--cs, 1));
    border: 0; border-radius: var(--r-pill); background: transparent; color: var(--muted); cursor: pointer;
    font-size: calc(11.5px * var(--ts, 1)); font-weight: 600;
  }
  .ob-exit:hover { background: var(--hover); color: var(--fg); }
  .ob-call {
    width: max-content; max-width: min(calc(170px * var(--cs, 1)), calc(100vw - 16px)); gap: calc(4px * var(--cs, 1));
    padding: calc(9px * var(--cs, 1)) calc(10px * var(--cs, 1)) calc(8px * var(--cs, 1)); animation: pop .22s var(--spring);
  }
  .ob-call.center { left: 50%; top: 50%; translate: -50% -50%; }
  .ob-call h3 { margin: 0; font-size: calc(12.5px * var(--ts, 1)); font-weight: 700; }
  .ob-count { color: var(--muted); font-size: calc(10px * var(--ts, 1)); font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
  .ob-call .ob-foot { font-size: calc(10px * var(--ts, 1)); }
  .ob-actions { display: flex; justify-content: flex-end; gap: calc(4px * var(--cs, 1)); margin-top: calc(4px * var(--cs, 1)); }
  .ob-act {
    min-height: calc(24px * var(--cs, 1)); padding: 0 calc(10px * var(--cs, 1)); border: 0; border-radius: var(--r-pill);
    background: transparent; box-shadow: inset 0 0 0 1px var(--guide-muted); color: var(--guide-fg); cursor: pointer; font-size: calc(11.5px * var(--ts, 1)); font-weight: 600;
  }
  .ob-act:hover { background: var(--soft); }
  .ob-act.primary { background: var(--guide-fg); box-shadow: none; color: var(--ink); }
  /* Algorithm manager step: your palette over the guide and on the ring */
  .root .ob-call.hot {
    background: linear-gradient(135deg, hsl(var(--taste-start) / .5), hsl(var(--taste-end) / .45)), var(--guide-bg);
    box-shadow: var(--guide-shadow), inset 0 0 0 1px hsl(var(--taste-start) / .6);
  }
  .ob-call.hot h3::before { content: ""; display: inline-block; width: calc(7px * var(--cs, 1)); height: calc(7px * var(--cs, 1)); margin-right: calc(6px * var(--cs, 1)); border-radius: 50%; background: linear-gradient(135deg, hsl(var(--taste-start)), hsl(var(--taste-end))); vertical-align: middle; }
  .ob-ring.hot { border-color: hsl(var(--taste-start)); box-shadow: var(--guide-ring-shadow), 0 0 calc(10px * var(--cs, 1)) hsl(var(--taste-end) / .6); }
  .ob-ring {
    position: absolute; border-radius: var(--r-pop); border: calc(1.5px * var(--cs, 1)) solid var(--guide-ring);
    box-shadow: var(--guide-ring-shadow); pointer-events: none; animation: gring .35s var(--spring) both;
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::after, svg * { transition: none !important; animation: none !important; }
  }`;

  const ui = (() => {
    let wheelSeek = () => {};
    let spdBtn = null;
    let helpStep, host, root, wrap, guide, startBtn, rail, pill, tuckBtn, pillTime, pillCur, pillDur, powerBtn, help, toastEl, clipSource, panel, volPop, capGroup, capBox, capText, capPin, capUser, capAv;
    let tasteBtn, tastePop, tasteSettings, obAgain;
    let tuneGroup, endsGroup, loopBtn, autoBtn, seekR, seekRR, seekVolBtn, seekPlayBtn, seekBackBtn, seekFwdBtn, stepBtn, debugBox, debugText;
    let playBtn, likeBtn, boostLikeBtn, markBtn, rtBtn, talkBtn, moreBtn, lessBtn, cogBtn, volBtn, volInput, volOut, seg, segThumb;
    let seekBar, fillEl, bufEl, ghostEl, knobEl, hoverTime, curEl, durEl, seekA, seekB;
    let glassOpacityRow, glassOpacityInput, glassOpacityOutput, overlayRow, startRow, resolutionRow;
    let syncDownload = () => {};
    let mainView, subView, subTitle, subList, subNote, speedValue, qualityValue, lookValue, skipRow, barRow, capRow, brightRow, tipsRow, guideRow, dlRow, themeRow, sizeMinus, sizePlus, sizeLabel;
    const menus = () => [[panel, cogBtn], [volPop, volBtn], [help, null], [tastePop, tasteBtn]];
    const shown = () => (settings.tucked || settings.off ? pill : rail); // powered off: the parked power button

    function el(tag, attrs = {}, ...children) {
      const n = document.createElement(tag);
      for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
      n.append(...children);
      return n;
    }
    // within 90 px of a box's edges
    const nearBox = (b, x, y) => {
      if (!b || b.hidden) return false;
      const r = b.getBoundingClientRect();
      return Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)) < 90;
    };
    const iconButton = (id, label, tip, icon, extra = {}) =>
      el('button', { type: 'button', class: 'ib', id, 'aria-label': label, ...(tip ? { 'data-tip': tip } : {}), ...extra }, svg(icon));

    // Rail position: nearest side, distance from it and vertical centre, as
    // fractions of the window. The hide button sits just below the rail.
    const MARGIN = 16;
    const PILL_GAP = 6;
    // Put the rail at (left, top) and the hide button just below it.
    function putRail(left, top) {
      rail.style.left = `${left}px`;
      rail.style.top = `${top}px`;
      pill.style.left = `${left + (rail.offsetWidth - pill.offsetWidth) / 2}px`;
      pill.style.top = `${top + rail.offsetHeight + PILL_GAP}px`;
      placeCap();
    }
    // Lowest and highest rail top that keeps what shows on screen. While the
    // controls are hidden only the hide button has to fit.
    function railTops() {
      const h = rail.offsetHeight;
      const below = PILL_GAP + pill.offsetHeight;
      const hi = Math.max(8, innerHeight - h - below - 8);
      return settings.tucked && !revealed ? [8 - h - PILL_GAP, hi] : [8, hi];
    }
    function place() {
      if (!rail || rail.hidden) return;
      const pos = settings.pos ?? { h: 'left', x: MARGIN / innerWidth, y: 0.4 }; // default: left, a little above the middle
      const w = rail.offsetWidth; // layout size, ignores transforms
      const h = rail.offsetHeight;
      const x = clamp(pos.x * innerWidth, 8, Math.max(8, innerWidth - w - 8));
      putRail(pos.h === 'right' ? innerWidth - x - w : x, clamp(pos.y * innerHeight - h / 2, ...railTops()));
      wrap.classList.toggle('left', pos.h === 'left');
      placeMenus();
    }
    function anchorOf(r) {
      const h = r.left + r.width / 2 > innerWidth / 2 ? 'right' : 'left';
      return {
        h,
        x: (h === 'right' ? innerWidth - r.right : r.left) / innerWidth,
        y: (r.top + r.height / 2) / innerHeight,
      };
    }
    // Drag the rail by any non-button area, or the hide button itself; the
    // two move together.
    const interactive = (t) => t instanceof Element && !!t.closest('button, input');
    function makeDraggable(box) {
      let start = null;
      let swallow = false; // the click that ends a drag
      box.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 || (box === rail && interactive(origin(e)))) return;
        start = { x: e.clientX, y: e.clientY, left: rail.offsetLeft, top: rail.offsetTop, id: e.pointerId, moved: false };
        e.preventDefault();
      });
      // on the window: the pointer leaves a small box before a drag starts
      addEventListener('pointermove', (e) => {
        if (!start) return;
        if (!e.buttons) return end();
        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;
        if (!start.moved && Math.hypot(dx, dy) < 4) return;
        if (!start.moved) {
          start.moved = true;
          box.setPointerCapture(start.id);
          box.classList.add('dragging');
          closeAll(false);
        }
        const left = clamp(start.left + dx, 8, innerWidth - rail.offsetWidth - 8);
        putRail(left, clamp(start.top + dy, ...railTops()));
        wrap.classList.toggle('left', left + rail.offsetWidth / 2 < innerWidth / 2);
      });
      const end = () => {
        if (!start) return;
        const moved = start.moved;
        start = null;
        box.classList.remove('dragging');
        if (!moved) return;
        swallow = true;
        setTimeout(() => (swallow = false), 0);
        const { offsetLeft: left, offsetTop: top, offsetWidth: width, offsetHeight: height } = rail;
        settings.pos = anchorOf({ left, top, width, height, right: left + width });
        saveSettings();
        place();
      };
      addEventListener('pointerup', end, true);
      addEventListener('pointercancel', end, true);
      addEventListener('blur', end);
      box.addEventListener('click', (e) => {
        if (!swallow) return;
        swallow = false;
        e.preventDefault();
        e.stopPropagation();
      }, true);
      // double-click on the rail resets the position
      if (box === rail) box.addEventListener('dblclick', (e) => {
        if (interactive(origin(e))) return;
        settings.pos = null;
        saveSettings();
        place();
      });
    }

    function syncPlay() {
      if (!playBtn) return;
      const v = currentVideo();
      const paused = !v || v.paused;
      wrap.classList.toggle('paused', paused);
      if (playBtn.dataset.state === String(paused)) return;
      playBtn.dataset.state = String(paused);
      for (const b of [playBtn, seekPlayBtn]) {
        if (!b) continue;
        b.replaceChildren(svg(paused ? P.play : P.pause));
        b.setAttribute('aria-label', paused ? 'Play' : 'Pause');
        b.dataset.tip = paused ? 'Play   Space' : 'Pause   Space';
      }
    }
    let unmuteTo = 0.2;
    function syncVolume() {
      if (!volBtn) return;
      const v = settings.volume;
      if (seekVolBtn) {
        seekVolBtn.dataset.level = v === 0 ? 'mute' : v > 0.5 ? 'high' : v > 0.15 ? 'low' : 'min';
        seekVolBtn.setAttribute('aria-label', v === 0 ? 'Unmute' : `Mute (volume ${Math.round(v * 100)}%)`);
        seekVolBtn.dataset.tip = `${v === 0 ? 'Unmute' : `Mute · ${Math.round(v * 100)}%`} · wheel: volume`;
      }
      volInput.style.setProperty('--v', `${v * 100}%`);
      volInput.setAttribute('aria-valuenow', String(Math.round(v * 100)));
      volInput.setAttribute('aria-valuetext', `${Math.round(v * 100)}%`);
      volOut.value = `${Math.round(v * 100)}`;
      volBtn.dataset.level = v > 0.5 ? 'high' : v > 0.15 ? 'low' : 'min';
      volBtn.setAttribute('aria-label', `Volume ${Math.round(v * 100)}%`);
      volBtn.dataset.tip = `${Math.round(v * 100)}%`;
    }
    function syncFeed() {
      if (!seg) return;
      const mode = feedNow();
      if (moreBtn.hidden !== (mode !== 'tailored')) { moreBtn.hidden = lessBtn.hidden = tuneGroup.hidden = mode !== 'tailored'; place(); }
      const tasteHide = mode !== 'tailored' && !tasteShown; // the tour shows it in any feed
      if (tasteBtn.hidden !== tasteHide) { tasteBtn.hidden = tasteHide; place(); }
      const picked = String(mode === 'tailored' && (tailored.init(), tailored.isMarked(currentTweetId())));
      if (moreBtn.getAttribute('aria-pressed') !== picked) moreBtn.setAttribute('aria-pressed', picked);
      for (const b of seg.querySelectorAll('button')) {
        const yes = b.dataset.mode === mode;
        b.setAttribute('aria-checked', String(yes));
        if (yes && b.offsetHeight) {
          const out = (segThumb.offsetWidth - b.offsetWidth) / 2; // as tall as it is wide
          segThumb.style.top = `${b.offsetTop - out}px`;
          segThumb.style.height = `${b.offsetHeight + 2 * out}px`;
        }
      }
    }
    let lastActions = '';
    let likeClip = '';
    function syncActions() {
      if (!likeBtn || !inViewer()) return;
      const a = actionState();
      const id = currentTweetId();
      if (id !== likeClip) {
        likeClip = id;
        clearTimeout(likeBtn.flashTimer);
        likeBtn.classList.remove('flash', 'pop-in');
      }
      boostLikeBtn.hidden = feedNow() !== 'tailored'; // liked on X or not: private, Tailored only
      boostLikeBtn.setAttribute('aria-pressed', String(tailored.isNudged(id))); // charged again on each visit
      if (!boostLikeBtn.hidden) {
        boostLikeBtn.style.left = `${likeBtn.offsetLeft + likeBtn.offsetWidth - boostLikeBtn.offsetWidth * 0.85}px`;
        boostLikeBtn.style.top = `${likeBtn.offsetTop - boostLikeBtn.offsetHeight * 0.3}px`;
      }
      const key = JSON.stringify(a);
      if (key === lastActions) return;
      lastActions = key;
      likeBtn.setAttribute('aria-pressed', String(a.liked));
      likeBtn.setAttribute('aria-disabled', String(!a.canLike));
      likeBtn.setAttribute('aria-label', a.liked ? 'Unlike' : 'Like');
      markBtn.setAttribute('aria-pressed', String(a.marked));
      markBtn.setAttribute('aria-disabled', String(!a.canMark));
      markBtn.setAttribute('aria-label', a.marked ? 'Remove bookmark' : 'Bookmark');
      rtBtn.setAttribute('aria-pressed', String(a.reposted));
      rtBtn.setAttribute('aria-disabled', String(!a.canRepost));
      rtBtn.setAttribute('aria-label', a.reposted ? 'Undo repost' : 'Repost');
    }
    function pulse(kind, on) {
      if (kind === 'like') likeClip = currentTweetId();
      lastActions = '';
      const b = { like: likeBtn, bookmark: markBtn, repost: rtBtn }[kind];
      b.setAttribute('aria-pressed', String(on));
      b.classList.remove('pop-in');
      void b.offsetWidth;
      if (on) b.classList.add('pop-in');
      b.classList.add('flash');
      clearTimeout(b.flashTimer);
      b.flashTimer = setTimeout(() => b.classList.remove('flash'), 900);
    }
    function pulseTailored(kind) {
      const bs = kind === 'more' ? [moreBtn, quick?.querySelector('#qsuper')] : [lessBtn];
      for (const b of bs) {
        if (!b) continue;
        b.classList.remove('pop-in', 'flash');
        void b.offsetWidth;
        b.classList.add('pop-in', 'flash');
        clearTimeout(b.flashTimer);
        b.flashTimer = setTimeout(() => b.classList.remove('flash'), 900);
      }
    }
    // The Taste box: what Tailored has learned, as tags you can edit.
    let tasteSeen = new Set();
    let tasteTune = null; // 'more:<tag>' / 'less:<word>': the tag whose strength is open
    let wheelTasteTune = null;
    let lockAsk = null; // { name, until }: a profile switch that replaces locked tags, asked once
    let tasteFlash = null; // the tag whose strength just changed: it flashes once where it lands
    let wheelTasteAt = -Infinity;
    let wheelTasteClose;
    let adjustTasteWheel;
    const tasteOrder = { more: null, less: null }; // each list's order, frozen while one of its tags is adjusted
    let tasteTab = 'steer';
    let tasteClearUntil = 0;
    let tasteClearTimer;
    let hiddenCreatorsOpen = false;
    let steeringOptionsOpen = false;
    let profileMenuOpen = false;
    let profileRename = '';
    let tasteInput = null;
    function editingTaste() {
      return !!tasteInput?.isConnected && !tastePop.hidden;
    }
    function clearWheelTaste() {
      clearTimeout(wheelTasteClose);
      wheelTasteTune = null;
      wheelTasteAt = -Infinity;
    }
    function tagTuneKey(target) {
      const tag = target?.closest?.(':is(.chip, .tpop)[data-tag]');
      if (!tag || !tastePop.contains(tag)) return null;
      return `${tag.classList.contains('less') ? 'less' : 'more'}:${tag.dataset.tag}`;
    }
    function wheelTaste(event) {
      const key = tagTuneKey(event.target);
      if (!key || event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      event.preventDefault();
      event.stopPropagation();
      clearTimeout(wheelTasteClose);
      const now = performance.now();
      if (wheelTasteTune === key && now - wheelTasteAt < 120) return;
      wheelTasteTune = key;
      wheelTasteAt = now;
      if (tasteTune !== key) {
        tasteTune = key;
        renderTaste();
        placeMenus();
      }
      adjustTasteWheel?.(event.deltaY < 0 ? 1 : -1);
    }
    function leaveWheelTaste(event) {
      const key = wheelTasteTune;
      if (!key || tagTuneKey(event.target) !== key || tagTuneKey(event.relatedTarget) === key) return;
      clearTimeout(wheelTasteClose);
      wheelTasteClose = setTimeout(() => {
        if (wheelTasteTune !== key || tasteTune !== key || tastePop.hidden) return;
        clearWheelTaste();
        if (tastePop.querySelector('.tpop:focus-within, .tpop .meter.drag')) return;
        tasteTune = null;
        renderTaste();
        placeMenus();
      }, 320);
    }
    // Keep the actual input and its selection intact while the clip changes.

    function refreshTaste() {
      if (!tastePop || tastePop.hidden) return;
      if (wheelTasteTune && wheelTasteTune === tasteTune) return;
      if (tastePop.querySelector('.meter.drag, .trk.drag')) return; // never under a drag
      if (editingTaste()) {
        if (root.activeElement !== tasteInput) tasteInput.focus({ preventScroll: true });
        return;
      }
      const onCog = root.activeElement?.id === 'taste-cog';
      if (profileMenuOpen && root.activeElement?.closest('.profile-picker')) return;
      const onMeter = tastePop.querySelector('.meter:focus') ? '.meter' : tastePop.querySelector('.trk:focus')?.getAttribute('aria-label');
      renderTaste(true);
      placeMenus();
      if (onCog) tastePop.querySelector('#taste-cog')?.focus({ preventScroll: true });
      if (onMeter) tastePop.querySelector(onMeter === '.meter' ? '.meter' : `.trk[aria-label="${onMeter}"]`)?.focus({ preventScroll: true });
    }
    // The Algorithm manager: what steers Tailored, all editable in place.
    //   More of: tag field; click a tag to set its strength 1-10 on a 10-step bar
    //   Less of: tag field; Hidden creators; From this video: add as tag / search once
    //   Searching: what Tailored is looking for on X now
    function renderTaste(live) {
      if (!tastePop) return;
      const keep = tastePop.dataset.tab === tasteTab ? tastePop.scrollTop : 0; // a redraw keeps your place in a long list; a new tab starts at the top
      tastePop.dataset.tab = tasteTab;
      queueMicrotask(() => { tastePop.scrollTop = keep; });
      adjustTasteWheel = null;
      tailored.init();
      const redraw = () => { renderTaste(); placeMenus(); };
      const refocus = (sel) => tastePop.querySelector(sel)?.focus({ preventScroll: true });
      const xBtn = (label, onClick) => {
        const b = el('button', { type: 'button', class: 'x', 'aria-label': label, tabindex: '-1' }, svg(P.close));
        b.onclick = (e) => { e.stopPropagation(); onClick(); redraw(); };
        return b;
      };
      const chip = (text, kind, onRemove, label) => el('span', { class: `chip ${kind}` }, el('span', { class: 'ct' }, text), xBtn(`Remove ${label ?? text}`, onRemove));
      const paintTag = (c, level) => {
        c.style.setProperty('--s', String(level / 10));
        c.classList.toggle('max', level === 10);
        c.querySelector('.lv').textContent = String(level);
      };
      const strengthChip = (w, kind, level, onRemove) => {
        const c = onRemove ? chip(w, kind, onRemove) : el('span', { class: `chip ${kind}` }, el('span', { class: 'ct' }, w));
        c.insertBefore(el('b', { class: 'lv', 'aria-hidden': 'true' }), onRemove ? c.lastChild : null);
        c.dataset.strengthTag = w;
        c.dataset.strengthKind = kind;
        paintTag(c, level);
        return c;
      };
      // a tag field: chips, then the input; Backspace in an empty input removes the last chip
      const field = (chips, placeholder, onAdd, onPop, kind) => {
        const id = `taste-add-${kind}`; // the placeholder changes once a list has tags: focus comes back by id
        const input = el('input', { type: 'text', class: 'tin', id, placeholder, maxlength: '40', spellcheck: 'false', 'aria-label': placeholder });
        input.addEventListener('focus', () => { tasteInput = input; });
        input.addEventListener('keydown', (e) => {
          e.stopPropagation();
          if (e.key === 'Tab') tasteInput = null;
          if (e.isComposing) return;
          if (e.key === 'Enter') { e.preventDefault(); if (input.value.trim()) { onAdd(input.value); redraw(); refocus(`#${id}`); } } // the tag goes on the list, never anywhere else
          if (e.key === 'Backspace' && !input.value && onPop) { onPop(); redraw(); refocus(`#${id}`); }
          if (e.key === 'Escape') closeAll(true);
        });
        const box = el('div', { class: 'tfield' }, ...chips, input);
        box.onclick = (e) => { if (e.target === box) input.focus(); };
        return box;
      };
      // A glass slider with a few stops: the stop under the pointer is the
      // value, saved once on release; arrow keys step.
      // "{X}" in a line of text: X's logo, drawn where the words mean X's feed
      const withX = (t) => t.split(/(\{X\})/).filter(Boolean).map((x) => (x === '{X}' ? svg(P.x, 'xlogo') : x));
      const range = (label, ends, value, stops, hint, onSet, centred) => {
        const at = (v) => stops.indexOf(stops.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a)));
        let i = at(value);
        const fill = el('i', {});
        const knob = el('b', {});
        const note = el('div', { class: 'tnone trhint' });
        const track = el('div', { class: `trk${centred ? ' mid' : ''}`, role: 'slider', tabindex: '0', 'aria-label': label, 'aria-valuemin': '0', 'aria-valuemax': String(stops.length - 1) },
          fill, ...stops.map((_, k) => el('u', { style: `--t: ${k / (stops.length - 1)}` })), knob); // a tick at each stop
        const paint = (k) => {
          const f = k / (stops.length - 1);
          track.style.setProperty('--v', String(f));
          track.setAttribute('aria-valuenow', String(k));
          track.setAttribute('aria-valuetext', hint(stops[k]).replace('{X}', 'X'));
          note.replaceChildren(...withX(hint(stops[k])));
        };
        const commit = (k) => { paint(k); if (k !== i) { i = k; onSet(stops[k]); } };
        const pos = (e) => { const r = track.getBoundingClientRect(); return clamp(Math.round(((e.clientX - r.left) / r.width) * (stops.length - 1)), 0, stops.length - 1); };
        let pending = i;
        track.addEventListener('pointerdown', (e) => {
          e.preventDefault(); e.stopPropagation();
          track.focus({ preventScroll: true });
          track.setPointerCapture?.(e.pointerId);
          track.classList.add('drag');
          pending = pos(e); paint(pending);
        });
        track.addEventListener('pointermove', (e) => { if (track.classList.contains('drag')) { pending = pos(e); paint(pending); } });
        const end = () => { if (!track.classList.contains('drag')) return; track.classList.remove('drag'); commit(pending); };
        for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) track.addEventListener(t, end);
        track.addEventListener('keydown', (e) => {
          e.stopPropagation();
          const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
          if (d) { e.preventDefault(); commit(clamp(i + d, 0, stops.length - 1)); }
          if (e.key === 'Escape') closeAll(true);
        });
        paint(i);
        return [el('div', { class: 'trange' }, el('span', {}, ends[0]), track, el('span', {}, ends[1])), note];
      };
      // Tag chips with a 1-10 strength, for More of and Less of alike. Click a
      // chip: a small glass pop right under it (− / + / ten steps / lock).
      // Locked tags come first and keep their place; the rest go strongest
      // first, frozen while one is open so it never slips away.
      const tagList = (kind, items, onRemove, onLevel, placeholder, onAdd, onPop, live) => {
        const open = tasteTune?.startsWith(`${kind}:`) ? tasteTune.slice(kind.length + 1) : null;
        const locked = tailored.locked;
        const rank = items.map(([w, level], i) => [w, level, i]).sort((a, b) => {
          const la = locked.indexOf(a[0]);
          const lb = locked.indexOf(b[0]);
          if (la >= 0 || lb >= 0) return (la < 0 ? 1e3 : la) - (lb < 0 ? 1e3 : lb);
          return b[1] - a[1] || a[2] - b[2];
        });
        if (open && !rank.some(([w]) => w === open)) { clearWheelTaste(); tasteTune = null; }
        if (!tasteTune?.startsWith(`${kind}:`) || !tasteOrder[kind]) tasteOrder[kind] = rank.map(([w]) => w);
        const sorted = tasteTune?.startsWith(`${kind}:`) ? [...rank].sort((a, b) => (tasteOrder[kind].indexOf(a[0]) + 1 || 1e3) - (tasteOrder[kind].indexOf(b[0]) + 1 || 1e3)) : rank;
        const sel = (w) => `.chip.${kind}[data-tag="${w.replace(/["\\]/g, '\\$&')}"]`;
        const chips = sorted.map(([w, level]) => {
          const c = strengthChip(w, kind, level, () => onRemove(w));
          if (locked.includes(w)) { c.lastChild.disabled = true; c.insertBefore(svg(P.lock, 'lk'), c.querySelector('.lv')); }
          Object.assign(c.dataset, { tag: w });
          for (const [k, v2] of Object.entries({ tabindex: '0', role: 'button', 'aria-label': `${w}, strength ${level} of 10${locked.includes(w) ? ', locked' : ''}`, 'aria-expanded': String(tasteTune === `${kind}:${w}`) })) c.setAttribute(k, v2);
          const tune = (byKey) => { clearWheelTaste(); tasteTune = tasteTune === `${kind}:${w}` ? null : `${kind}:${w}`; redraw(); if (byKey) refocus(tasteTune ? (locked.includes(w) ? '.tpop .lock' : '.tpop .meter') : sel(w)); };
          c.onclick = (e) => { if (!e.target.closest('.x')) tune(false); };
          c.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tune(true); }
            if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); onRemove(w); redraw(); }
          });
          if (live && kind === 'more' && !tasteSeen.has(w)) c.classList.add('fresh'); // just learned
          if (tasteFlash?.key === `${kind}:${w}` && tasteTune !== tasteFlash.key && performance.now() - tasteFlash.at < 4000) { c.classList.add('moved'); tasteFlash = null; }
          return c;
        });
        let pop = null;
        if (tasteTune?.startsWith(`${kind}:`)) {
          const w = tasteTune.slice(kind.length + 1);
          let level = sorted.find(([t]) => t === w)[1];
          const steps = Array.from({ length: 10 }, () => el('i', {}));
          const num = el('b', {}, String(level));
          const meter = el('div', { class: 'meter', role: 'slider', tabindex: '0', 'aria-label': `${w}, strength`, 'aria-valuemin': '1', 'aria-valuemax': '10' }, ...steps);
          const paint = (n) => {
            steps.forEach((s2, i) => { s2.classList.toggle('on', i < n); s2.style.setProperty('--p', String((i + 1) / 10)); });
            meter.setAttribute('aria-valuenow', String(n));
            num.textContent = String(n);
            for (const c of tastePop.querySelectorAll('[data-strength-tag]')) {
              if (c.dataset.strengthTag === w && c.dataset.strengthKind === kind) {
                paintTag(c, n);
                c.setAttribute('aria-label', `${w}, strength ${n} of 10${c.hasAttribute('aria-expanded') && tailored.locked.includes(w) ? ', locked' : ''}`);
              }
            }
          };
          const commit = (n) => {
            if (tailored.locked.includes(w)) return;
            n = clamp(n, 1, 10);
            if (n !== level) {
              level = n;
              onLevel(w, n);
              tasteFlash = { key: `${kind}:${w}`, at: performance.now() };
              for (const c of tastePop.querySelectorAll(`[data-strength-tag]`)) if (c.dataset.strengthTag === w && c.dataset.strengthKind === kind) { c.classList.remove('moved'); void c.offsetWidth; c.classList.add('moved'); }
            }
            paint(n);
          };
          adjustTasteWheel = (direction) => commit(level + direction);
          const at = (e) => { const r = meter.getBoundingClientRect(); return clamp(Math.ceil(((e.clientX - r.left) / r.width) * 10), 1, 10); };
          let pending = level;
          meter.addEventListener('pointerdown', (e) => {
            e.preventDefault(); e.stopPropagation();
            if (tailored.locked.includes(w)) return;
            meter.focus({ preventScroll: true });
            meter.setPointerCapture?.(e.pointerId);
            meter.classList.add('drag');
            pending = at(e); paint(pending);
          });
          meter.addEventListener('pointermove', (e) => { if (meter.classList.contains('drag')) { pending = at(e); paint(pending); } });
          const end = () => { if (!meter.classList.contains('drag')) return; meter.classList.remove('drag'); commit(pending); };
          for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) meter.addEventListener(t, end);
          const close = () => { tasteTune = null; redraw(); refocus(sel(w)); };
          meter.addEventListener('keydown', (e) => {
            e.stopPropagation();
            const n = { ArrowRight: level + 1, ArrowUp: level + 1, ArrowLeft: level - 1, ArrowDown: level - 1, Home: 1, End: 10 }[e.key];
            if (n !== undefined) { e.preventDefault(); commit(n); }
            if (e.key >= '1' && e.key <= '9') { e.preventDefault(); commit(+e.key); }
            if (e.key === '0') { e.preventDefault(); commit(10); }
            if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); close(); }
          });
          const step = (d, label, icon) => {
            const b = el('button', { type: 'button', class: 'pm', 'aria-label': `${label} ${w}` }, svg(icon));
            b.disabled = locked.includes(w);
            b.onclick = (e) => { e.stopPropagation(); commit(level + d); };
            return b;
          };
          const isLocked = locked.includes(w);
          meter.setAttribute('aria-disabled', String(isLocked));
          if (isLocked) meter.tabIndex = -1;
          const lock = el('button', { type: 'button', class: `pm lock${isLocked ? ' on' : ''}`, 'aria-pressed': String(isLocked), 'aria-label': isLocked ? `Unlock ${w}: sort by strength` : `Lock ${w} in place` }, svg(isLocked ? P.lock : P.unlock));
          lock.onclick = (e) => { e.stopPropagation(); tailored.toggleLock(w, kind); tasteOrder[kind] = null; redraw(); refocus('.tpop .lock'); };
          // send the tag to the other list: More of -> Less of, Less of -> More of
          const move = el('button', { type: 'button', class: 'pm move', 'aria-label': kind === 'more' ? `Move ${w} to Less of` : `Move ${w} to More of` }, svg(kind === 'more' ? P.less : P.more));
          move.disabled = isLocked;
          move.onclick = (e) => { e.stopPropagation(); tasteTune = null; tasteOrder.more = tasteOrder.less = null; if (kind === 'more') tailored.addLess(w); else tailored.addMore(w); redraw(); };
          paint(level);
          pop = el('div', { class: `tpop ${kind}`, role: 'group', 'aria-label': `${w} strength`, 'data-tag': w }, step(-1, 'Weaker', P.minus), meter, step(1, 'Stronger', P.plus), num, lock, move);
          pop.addEventListener('click', (e) => e.stopPropagation());
        }
        const box = field(chips, placeholder, onAdd, onPop, kind);
        if (pop) box.append(pop);
        return [box, pop];
      };
      // under the picked tag, over what follows (nothing moves while you adjust)
      const placePop = (box, pop) => {
        if (!pop) return;
        const c = box.querySelector(`.chip[data-tag="${pop.dataset.tag.replace(/["\\]/g, '\\$&')}"]`);
        if (!c) return;
        pop.style.left = `${clamp(c.offsetLeft + c.offsetWidth / 2 - pop.offsetWidth / 2, 4, Math.max(4, box.clientWidth - pop.offsetWidth - 4))}px`;
        pop.style.top = `${c.offsetTop + c.offsetHeight + 4}px`;
        tastePop.onclick = (e) => { if (tasteTune && !e.target.closest('.tpop, .chip.more, .chip.less')) { tasteTune = null; redraw(); } };
      };
      tastePop.onclick = null;
      const tabs = el('div', { class: 'mix ttabs', role: 'tablist', 'aria-label': 'Algorithm manager' }, ...[['steer', 'Steer'], ['filter', 'Filter']].map(([t, name]) => {
        const b = el('button', { type: 'button', role: 'tab', 'aria-selected': String(tasteTab === t), 'data-tab': t }, name);
        b.onclick = (e) => { tasteTab = t; tasteTune = null; profileMenuOpen = false; profileRename = ''; redraw(); if (!e.detail) refocus(`[data-tab="${t}"]`); };
        return b;
      }));
      const settingsButton = iconButton('taste-cog', 'Algorithm manager settings', null, P.cog, {
        class: 'ib taste-cog', 'aria-haspopup': 'dialog', 'aria-expanded': String(!tasteSettings.hidden), 'aria-controls': 'taste-settings',
      });
      settingsButton.onclick = (e) => {
        if (!tasteSettings.hidden) { closeTasteSettings(true); return; }
        tasteSettings.hidden = false;
        settingsButton.setAttribute('aria-expanded', 'true');
        renderTasteSettings();
        tasteSettings.scrollTop = 0;
        if (!e.detail) tasteSettings.querySelector('.choice[aria-pressed="true"]')?.focus({ preventScroll: true });
      };
      const tab = el('div', { class: 'taste-nav' }, tabs, settingsButton);
      const noted = [...tailored.profile.posts.values()].filter((e) => !e.saved).length;
      const reset = el('button', { type: 'button', class: 'tlink', 'aria-label': 'Start over: forget this session, keep your tags and settings' }, 'Start over');
      reset.onclick = () => {
        if (reset.dataset.sure) { tailored.resetSession(); redraw(); return; }
        reset.dataset.sure = '1';
        reset.textContent = 'Sure? New session';
        setTimeout(() => { if (reset.isConnected) { delete reset.dataset.sure; reset.textContent = 'Start over'; } }, 3000);
      };
      const foot = el('div', { class: 'tfoot' }, el('span', {}, noted ? `Session preference based on ${noted} clip${noted === 1 ? '' : 's'}` : 'Watch or like a few clips to start'), reset);
      const pr = tailored.prefs;
      // Searching on X (Steer): the queued searches; × drops one
      const queries = xSearch.queries();
      const words = (q) => q.replace(/\s*filter:\w+/g, '').replace(/\s+-\S+/g, '').trim().split(' OR ').join(' · ') + (/filter:follows/.test(q) ? ' · people you follow' : ''); // exclusions stay out of sight
      const label = (q) => (isLongQuery(q) ? 'long · full · 15 min · 30 min · 1 hr · beta' : words(q));
      const searches = el('div', { class: 'chips' }, ...queries.map((q) => chip(label(q), 'q', () => xSearch.removeQuery(q), `search ${label(q)}`)));
      const go = el('button', { type: 'button', class: 'tgo' }, 'Search my top tags');
      go.onclick = () => { go.textContent = tailored.searchTop() ? 'Searching…' : 'No tags yet'; go.disabled = true; setTimeout(redraw, 1500); };
      const days = Math.round(7 + 83 * pr.age ** 2);

      if (tasteTab === 'filter') {
        const [less, lessPop] = tagList('less', tailored.lessWords.map((w) => [w, tailored.lessLevels.get(w) ?? 5]), (w) => tailored.removeLess(w), (w, n) => tailored.adjustLess(w, n),
          'Add a word to avoid…', (v) => tailored.addLess(v), tailored.lessWords.length ? () => tailored.removeLess(tailored.lessWords[tailored.lessWords.length - 1]) : null);
        const hidden = [...tailored.profile.hidden];
        const people = el('div', { class: 'chips' }, ...hidden.map((id) => { const h = tailored.hiddenNames[id]; return chip(h ? `@${h}` : 'creator', 'who', () => tailored.unhideCreator(id), h ? `@${h}, show again` : 'creator, show again'); }));
        // Clip length: pick any lengths (several at once); none = any length
        const LENS = ['< 30 s', '30–60 s', '1–3 min', '3–10 min'];
        const lenChip = (name, on, onClick) => {
          const b = el('button', { type: 'button', class: 'chip tog', role: 'switch', 'aria-checked': String(on) }, svg(P.check), el('span', { class: 'ct' }, name));
          b.onclick = () => { onClick(); redraw(); refocus(`.tlens .chip[data-n="${b.dataset.n}"]`); };
          return b;
        };
        const lens = el('div', { class: 'chips tlens', role: 'group', 'aria-label': 'Clip length' },
          ...[['any', 'Any', !pr.bands, 0], ...LENS.map((name, i) => [String(i), name, !!(pr.bands & (1 << i)), pr.bands ^ (1 << i)]), ['over', 'And over', !!(pr.bands & LONG_BANDS), pr.bands & LONG_BANDS ? pr.bands & ~LONG_BANDS : pr.bands | LONG_BANDS]]
            .map(([n, name, on, next]) => { const c = lenChip(name, on, () => tailored.setPref('bands', next)); c.dataset.n = n; return c; }));
        const picked = LENS.filter((_, i) => pr.bands & (1 << i));
        const lenHint = pr.bands & LONG_BANDS ? `From ${picked.length ? ['0 s', '30 s', '1 min', '3 min'][LENS.indexOf(picked[0])] : '10 min'} and up · long-video search (beta)` : picked.length ? `Only ${picked.join(' · ')} · the nearest lengths when none are left${pr.bands & LONG_BANDS ? ' · searches X for long videos (beta)' : ''}` : 'Any length';
        tastePop.replaceChildren(
          tab,
          el('div', { class: 'grp' }, 'Clip length'),
          lens,
          el('div', { class: 'tnone tlenhint' }, lenHint),
          el('div', { class: 'grp' }, 'Post age'),
          ...range('Post age', ['Fresh', 'Any time'], pr.age, [0, 0.25, 0.5, 0.75, 1],
            (v) => `${v < 0.5 ? 'Newest first' : v === 0.5 ? 'Newer first' : v < 1 ? 'Age matters little' : 'Any age'} · searches the last ${Math.round(7 + 83 * v ** 2)} days`, (v) => tailored.setPref('age', v)),
          el('div', { class: 'grp' }, 'Less of', ...(tailored.lessWords.length ? [el('i', {}, lessPop ? '− / +, scroll or drag' : 'click or scroll for strength')] : [])),
          less,
          ...(hidden.length ? [(() => {
            const button = el('button', { type: 'button', class: 'grp gopen', 'aria-expanded': String(hiddenCreatorsOpen), 'aria-controls': 'taste-hidden-creators' }, `Hidden creators (${hidden.length})`, svg(P.chev));
            button.onclick = () => { hiddenCreatorsOpen = !hiddenCreatorsOpen; redraw(); refocus('[aria-controls="taste-hidden-creators"]'); };
            return button;
          })(), Object.assign(people, { id: 'taste-hidden-creators', hidden: !hiddenCreatorsOpen })] : []),
          foot,
        );
        placePop(less, lessPop);
        return;
      }

      // Steer: Current clip, Your taste <-> Surprises, More discovery, More of (strength pops under the tag), From this video
      const top = tailored.topTags(32);
      const levelOf = (w, v) => tailored.levels.get(w) ?? clamp(Math.round(v * 5), 1, 10);
      const [more, morePop] = tagList('more', top.map(([w, v]) => [w, levelOf(w, v)]), (w) => tailored.removeMore(w), (w, n) => tailored.adjustTag(w, n),
        top.length ? 'Add a tag…' : 'Add a tag, or Super Like clips…', (v) => tailored.addMore(v), top.length ? () => tailored.removeMore(top[top.length - 1][0]) : null, live);
      tasteSeen = new Set(top.map(([w]) => w));
      const reason = tailored.reason(currentTweetId());
      const current = tailored.pool.get(currentTweetId());
      const suggestions = [...new Set(tailored.tagWords(current?.src).map((w) => w.replace(/^#/, '')))]
        .filter((w) => !top.some(([tag]) => tag === w) && !tailored.lessWords.includes(w) && !queries.includes(`${w} filter:videos`)).slice(0, 4);
      const tbtn = (icon, text, label, onClick) => {
        const b = el('button', { type: 'button', class: 'tbtn', 'aria-label': label }, svg(icon), text);
        b.onclick = () => { onClick(); redraw(); };
        return b;
      };
      const suggestionRows = suggestions.map((w) => el('div', { class: 'trow' }, el('span', { class: 'tw' }, w),
        tbtn(P.plus, 'Tag', `Add ${w} to More of`, () => tailored.addMore(w)),
        tbtn(P.search, 'Add to mix', `Add ${w} to the search mix`, () => { xSearch.forTopic(`${w} filter:videos`, `suggestion:${w}`, true); toast(`Added to search mix: ${w}`, '', 'search'); })));
      const disc = el('button', { type: 'button', class: 'chip tog', role: 'switch', 'aria-describedby': 'more-discovery-hint', 'aria-checked': String(!!settings.skipRepeats) }, el('span', { class: 'ct' }, 'More discovery', el('span', { class: 'ob-beta' }, svg(P.stars), 'Beta')), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      disc.onclick = () => { settings.skipRepeats = !settings.skipRepeats; saveSettings(); syncPanel(); redraw(); refocus('.chip.tog'); };
      const learn = el('button', { type: 'button', class: 'chip tog learn', role: 'switch', 'aria-describedby': 'reply-text-hint', 'aria-checked': String(!!settings.learnReplies) }, el('span', { class: 'ct' }, 'Use your reply text'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      learn.onclick = () => { settings.learnReplies = !settings.learnReplies; saveSettings(); redraw(); refocus('.chip.learn'); };
      const steeringOptions = el('button', { type: 'button', class: 'grp gopen', 'aria-expanded': String(steeringOptionsOpen), 'aria-controls': 'taste-steering-options' }, 'More steering options', svg(P.chev));
      steeringOptions.onclick = () => {
        steeringOptionsOpen = !steeringOptionsOpen;
        redraw();
        refocus('[aria-controls="taste-steering-options"]');
      };
      // From this video: × closes it (remembered); the bare header opens it again
      const reopen = el('button', { type: 'button', class: 'grp gopen', 'aria-expanded': 'false' }, 'From this video', svg(P.chev));
      reopen.onclick = () => { settings.suggest = true; saveSettings(); redraw(); refocus('.grp .x'); };
      // Profile: the taste you steer with, saved under a name. The list stays open
      // while you try profiles (the active one is marked); the header closes it.
      const { own } = tailored.profileList();
      const active = tailored.activeProfile;
      const branchOn = tailored.branchState();
      const edited = !!active && tailored.profileEdited();
      const picker = el('button', { type: 'button', id: 'taste-profile', class: 'menurow', 'aria-expanded': String(profileMenuOpen), 'aria-controls': 'taste-profile-panel' },
        el('span', {}, 'Profile'), el('span', { class: 'mt' }, branchOn ? `Branch · ${branchOn.name}` : active || 'None'),
        ...(edited ? [el('span', { class: 'pdot', 'aria-label': 'changed since saved' })] : []), svg(P.chev, 'chev'));
      // while a branch is on: a slim line under Profile, Return one press away
      const branchBar = () => {
        const back = el('button', { type: 'button', class: 'tbtn', id: 'taste-branch-back' }, svg(P.undo), 'Return');
        back.setAttribute('aria-label', 'Return to original taste');
        back.onclick = () => {
          if (!tailored.leaveBranch()) return toast('Couldn’t return', '', 'tailored');
          toast('Back to your original taste', '', 'tailored');
          redraw(); refocus('#taste-profile');
        };
        return el('div', { class: 'bbar' }, tbadge(), el('span', {}, 'Branch on'), back);
      };
      const redrawProfile = (target = '#taste-profile') => { redraw(); refocus(tastePop.querySelector(target) ? target : '#taste-profile'); };
      picker.onclick = () => {
        profileMenuOpen = !profileMenuOpen;
        profileRename = '';
        redrawProfile();
      };
      const profilePanel = el('div', { id: 'taste-profile-panel', ...(profileMenuOpen ? {} : { hidden: '' }) });
      if (profileMenuOpen) {
        const summary = (typed) => (typed.length ? `${typed.slice(0, 3).join(' · ')}${typed.length > 3 ? ` +${typed.length - 3}` : ''}` : 'No tags yet');
        const done = (error, ok, target) => { toast(error || ok, '', 'tailored'); if (!error) redrawProfile(target); };
        // an action names itself in the row's second line while pointed at or focused
        const hinted = (b, sum, hint) => {
          const back = sum.textContent;
          const on = () => { sum.textContent = hint; sum.classList.add('hint'); };
          const off = () => { sum.textContent = back; sum.classList.remove('hint'); };
          b.addEventListener('pointerenter', on);
          b.addEventListener('pointerleave', off);
          b.addEventListener('focus', on);
          b.addEventListener('blur', off);
          return b;
        };
        const icon = (id, label, path, extra = {}) => el('button', { type: 'button', id, class: 'tbtn profile-icon', 'aria-label': label, ...extra }, svg(path));
        const row = ({ name, choices, prev }, key, preset) => {
          const on = name === active;
          const sum = el('span', { class: 'psum' }, preset ? preset.line : summary(choices?.typed ?? []));
          const apply = el('button', { type: 'button', class: 'menurow papply', id: `${key}-use`, 'aria-pressed': String(on), 'aria-label': `${name}${preset ? `: ${preset.typed.join(', ')}` : ''}${on ? ', active' : ''}` },
            el('span', { class: 'pmark', 'aria-hidden': 'true' }, ...(on ? [svg(P.check)] : [])),
            el('span', { class: 'pname' }, el('span', { class: 'mt' }, name), sum));
          apply.onclick = () => {
            if (on) return; // already steering; Update or Revert change it
            // switching replaces locked tags too: say so once, swap on the second press
            const lost = tailored.locksLost(name);
            if (lost.length && !(lockAsk?.name === name && Date.now() < lockAsk.until)) {
              lockAsk = { name, until: Date.now() + 5000 };
              const back = sum.textContent;
              setTimeout(() => { if (sum.classList.contains('ask')) { sum.textContent = back; sum.classList.remove('hint', 'ask'); } }, 5000);
              sum.textContent = `Replaces ${lost.length} locked tag${lost.length > 1 ? 's' : ''} · press again`;
              sum.classList.add('hint', 'ask');
              apply.setAttribute('aria-label', `${name}: replaces locked ${lost.join(', ')}. Press again to switch`);
              return;
            }
            lockAsk = null;
            if (!tailored.applyProfile(name)) return toast('Couldn’t apply profile', '', 'tailored');
            tasteTune = null;
            profileRename = '';
            toast(preset ? 'Preset active' : 'Profile active', '', 'tailored');
            redrawProfile(`#${key}-use`);
          };
          const update = hinted(icon(`${key}-update`, `Save your current taste to ${name}`, P.save), sum,
            preset ? 'Save as yours' : on && !edited ? 'Saved' : 'Save changes');
          update.onclick = () => done(tailored.saveProfile(name), 'Saved', `#${preset ? 'taste-profile-o' + own.length : key}-update`);
          const parts = [apply, update];
          if (!preset) {
            const revert = hinted(icon(`${key}-revert`, `Revert ${name} to its previous save`, P.undo, prev ? {} : { 'aria-disabled': 'true' }), sum,
              prev ? 'Undo last save' : 'No earlier save');
            revert.onclick = () => { if (prev) done(tailored.revertProfile(name), 'Reverted to the previous save', `#${key}-revert`); };
            const rename = hinted(icon(`${key}-rename`, `Rename ${name}`, P.pen), sum, 'Rename');
            rename.onclick = () => { profileRename = name; redrawProfile('#taste-profile-rename'); };
            const remove = hinted(icon(`${key}-remove`, `Remove ${name}`, P.close), sum, findPreset(name) ? 'Remove copy' : 'Remove');
            remove.onclick = () => {
              if (!remove.dataset.confirm) {
                remove.dataset.confirm = 'true';
                remove.replaceChildren('Sure?');
                remove.setAttribute('aria-label', `Confirm removal of ${name}`);
                return;
              }
              done(tailored.editProfile(name), 'Profile removed');
            };
            parts.push(revert, rename, remove);
          }
          return el('div', { class: `profile-row${on ? ' on' : ''}` }, ...parts);
        };
        // rename in place: Enter keeps it, Esc or × leaves it as it was
        const renameRow = (name) => {
          const input = el('input', { class: 'tin', type: 'text', id: 'taste-profile-rename', 'aria-label': `New name for ${name}`, maxlength: '32', autocomplete: 'off' });
          input.value = name;
          input.onfocus = () => { tasteInput = input; };
          input.onblur = () => { if (tasteInput === input) tasteInput = null; };
          const ok = el('button', { type: 'submit', class: 'tbtn profile-icon', 'aria-label': 'Keep the new name' }, svg(P.check));
          const cancel = el('button', { type: 'button', class: 'tbtn profile-icon', 'aria-label': 'Cancel renaming' }, svg(P.close));
          cancel.onclick = () => { profileRename = ''; redrawProfile(); };
          const form = el('form', { class: 'profile-row profile-form prename' }, input, ok, cancel);
          form.onsubmit = (e) => {
            e.preventDefault();
            const to = profileName(input.value);
            if (!to || to === name) { profileRename = ''; return redrawProfile(); }
            const error = tailored.editProfile(name, to);
            if (!error) profileRename = '';
            done(error, 'Profile renamed');
          };
          return form;
        };
        // Branch your taste: the proposed direction, shown before you try it
        // (see tailored.branchPreview); one press tries it, the same button
        // then returns to your original taste.
        const br = tailored.branchPreview();
        const branchCard = br ? (() => {
          const tryBtn = el('button', { type: 'button', class: 'tbtn bgo', id: 'taste-branch-try', 'aria-pressed': String(!!branchOn) },
            ...(branchOn ? [svg(P.undo), 'Return to original taste'] : [svg(P.stars), 'Try this branch']));
          tryBtn.onclick = () => {
            if (branchOn) {
              if (!tailored.leaveBranch()) return toast('Couldn’t return', '', 'tailored');
              toast('Back to your original taste', '', 'tailored');
            } else {
              const r = tailored.applyBranch();
              if (!r) return toast('Couldn’t start the branch', '', 'tailored');
              toast(`Branch on · ${r.name}`, '', 'tailored');
            }
            tasteTune = null;
            profileRename = '';
            redrawProfile('#taste-branch-try');
          };
          const other = el('button', { type: 'button', class: 'tbtn', id: 'taste-branch-other' }, svg(P.repeat), 'Try another direction');
          other.onclick = () => { tailored.branchPreview(true); redrawProfile('#taste-branch-other'); };
          const keep = el('button', { type: 'button', class: 'tbtn', id: 'taste-branch-save' }, svg(P.save), 'Save as Taste profile');
          keep.onclick = () => { const r = tailored.saveBranch(); done(r.error, `Saved as “${r.name}”`, '#taste-branch-save'); };
          const searches = el('details', { class: 'bsearch' }, el('summary', {}, 'Discovery searches'),
            el('ul', {}, ...br.searches.map((q) => el('li', {}, q))));
          return el('section', { class: `branch${branchOn ? ' on' : ''}`, 'aria-label': `Branch your taste: ${br.name}${branchOn ? ', on' : ''}` },
            el('div', { class: 'bname' }, tbadge(), el('b', {}, br.name), ...(branchOn ? [el('span', { class: 'bon' }, 'On')] : [])),
            el('div', { class: 'bline' }, br.line),
            el('div', { class: 'btags' }, br.tags.join(' · ')),
            el('div', { class: 'bconn' }, `Connection: ${br.connection}${br.from.length ? ` (from ${br.from.join(', ')})` : ''}`),
            searches,
            el('div', { class: 'bact' }, tryBtn, ...(branchOn ? [] : [other]), keep));
        })() : null;
        const list = el('div', { class: 'profile-list' },
          el('div', { class: 'pgrp' }, 'Your profiles', el('i', {}, `${own.length}/${TASTE_PROFILE_LIMIT}`)),
          ...(own.length ? own.map((p, i) => (profileRename === p.name ? renameRow(p.name) : row(p, `taste-profile-o${i}`, null))) : [el('div', { class: 'tnone' }, 'None yet: save your current taste below')]),
          el('div', { class: 'pgrp' }, 'Branch your taste', el('i', {}, 'Beta')),
          ...(branchCard ? [branchCard] : []),
        );
        const name = el('input', { class: 'tin', type: 'text', id: 'taste-profile-name', placeholder: 'Save current taste as…',
          'aria-label': 'Save current taste as', maxlength: '32', autocomplete: 'off' });
        name.onfocus = () => { tasteInput = name; };
        name.onblur = () => { if (tasteInput === name) tasteInput = null; };
        const save = el('button', { class: 'tbtn', type: 'submit' }, svg(P.save), 'Save');
        const form = el('form', { class: 'profile-form' }, name, save);
        const updateLabel = () => {
          const entry = profileName(name.value);
          save.disabled = !entry;
          save.lastChild.textContent = own.some((item) => item.name.toLowerCase() === entry.toLowerCase()) ? 'Update' : 'Save';
        };
        name.oninput = updateLabel;
        updateLabel();
        form.onsubmit = (e) => {
          e.preventDefault();
          const entry = profileName(name.value);
          if (entry) done(tailored.saveProfile(entry), 'Saved', '#taste-profile-name');
        };
        profilePanel.append(list, form);
      }
      tastePop.replaceChildren(
        tab,
        el('div', { class: 'profile-picker' }, picker, ...(branchOn && !profileMenuOpen ? [branchBar()] : []), profilePanel),
        ...(reason ? [el('div', { class: 'twhy' }, el('b', {}, 'Current clip'), Array.isArray(reason)
          ? el('div', { class: 'chips' }, ...reason.map((w) => {
            const level = levelOf(w, top.find(([tag]) => tag === w)?.[1] ?? 1);
            const c = strengthChip(w, 'more', level);
            if (tailored.locked.includes(w)) c.insertBefore(svg(P.lock, 'lk'), c.querySelector('.lv'));
            c.setAttribute('aria-label', `${w}, strength ${level} of 10`);
            return c;
          }))
          : el('span', {}, ...withX(reason)))] : []),
        ...range('Your taste or surprises', ['Your taste', 'Surprises'], pr.explore, [0, 0.25, 0.5, 0.75, 1],
          (v) => (v === 0 ? 'Only your list · clips your tags found, none from {X}’s algorithm' : `${['Close to your taste', 'Mostly your taste', 'Some surprises', 'More surprises', 'Lots of surprises'][Math.round(v * 4)]} · 1 in ${exploreOpts(v).exploreEvery} from {X}’s own algorithm`), (v) => tailored.setPref('explore', v)),
        steeringOptions,
        el('div', { id: 'taste-steering-options', ...(steeringOptionsOpen ? {} : { hidden: '' }) },
          el('div', { class: 'tdisc' }, disc, el('span', { class: 'tnone', id: 'more-discovery-hint' }, settings.skipRepeats ? 'Moves or skips recognized repeats. Some may still appear.' : 'Filters known queue duplicates. Playback skips are off.')),
          el('div', { class: 'tdisc' }, learn, el('span', { class: 'tnone', id: 'reply-text-hint' }, settings.learnReplies ? 'Your posted replies can help identify topics.' : 'Tailored ignores the text of your replies.'))),
        el('div', { class: 'grp' }, 'More of', ...(top.length ? [el('i', {}, morePop ? '− / +, scroll or drag' : 'click or scroll for strength')] : [])),
        more,
        el('div', { class: 'grp' }, 'Searching on X', el('i', {}, `last ${days} days`)),
        queries.length ? searches : el('div', { class: 'tnone' }, 'Nothing right now'),
        go,
        ...(suggestions.length ? (settings.suggest
          ? [el('div', { class: 'grp' }, 'From this video', xBtn('Close From this video', () => { settings.suggest = false; saveSettings(); })),
            el('div', { class: 'tnone thint' }, 'Tag keeps it in More of · Mix searches it once'), ...suggestionRows]
          : [reopen]) : []),
        foot,
      );
      placePop(more, morePop);
    }
    function renderTasteSettings() {
      const reset = el('button', { type: 'button', class: 'menurow', id: 'taste-wipe' },
        svg(P.tailored), el('span', { class: 'mt' }, Date.now() < tasteClearUntil ? 'Reset including locked tags?' : 'Reset current Taste'));
      reset.onclick = () => {
        if (Date.now() >= tasteClearUntil) {
          tasteClearUntil = Date.now() + 4000;
          clearTimeout(tasteClearTimer);
          tasteClearTimer = setTimeout(() => {
            const label = tasteSettings.querySelector('#taste-wipe .mt');
            if (label && Date.now() >= tasteClearUntil) label.textContent = 'Reset current Taste';
          }, 4050);
        } else {
          tasteClearUntil = 0;
          tailored.clear();
          toast('Tailored taste reset in every tab', '', 'tailored');
        }
        renderTasteSettings();
        tasteSettings.querySelector('#taste-wipe')?.focus({ preventScroll: true });
      };

      const palettes = Object.entries(TOKENS.tastePalettes).map(([id, [label]]) => {
        const row = choiceRow(label, false, () => {
          settings.tastePalette = id;
          saveSettings();
          syncTheme();
          for (const option of tasteSettings.querySelectorAll('[data-palette]')) {
            option.setAttribute('aria-pressed', String(option.dataset.palette === id));
          }
        });
        row.removeAttribute('role');
        row.removeAttribute('aria-checked');
        row.dataset.palette = id;
        row.setAttribute('aria-pressed', String(id === settings.tastePalette));
        const swatch = el('span', { class: 'palette-swatch', 'aria-hidden': 'true' });
        paintPalette(swatch, id);
        row.insertBefore(swatch, row.lastChild);
        return row;
      });
      tasteSettings.replaceChildren(el('div', { class: 'grp' }, 'Taste gradient'), ...palettes, reset);
      placeMenus();
    }
    function closeTasteSettings(refocus) {
      if (!tasteSettings || tasteSettings.hidden) return;
      tasteSettings.hidden = true;
      tasteClearUntil = 0;
      clearTimeout(tasteClearTimer);
      const button = tastePop.querySelector('#taste-cog');
      button?.setAttribute('aria-expanded', 'false');
      placeMenus();
      if (refocus) button?.focus({ preventScroll: true });
    }
    function closeTopMenu() {
      if (tasteSettings && !tasteSettings.hidden) closeTasteSettings(true);
      else if (profileRename) {
        profileRename = '';
        tasteInput = null;
        renderTaste();
        placeMenus();
        tastePop.querySelector('#taste-profile')?.focus({ preventScroll: true });
      }
      else if (profileMenuOpen) {
        profileMenuOpen = false;
        profileRename = '';
        tasteInput = null;
        renderTaste();
        placeMenus();
        tastePop.querySelector('#taste-profile')?.focus({ preventScroll: true });
      }
      else closeAll(true);
    }
    // A small dot on More / Less flashes once: noted (green) or less (red).
    function noteDot(kind) {
      const b = kind === 'more' ? moreBtn : lessBtn;
      if (!b) return;
      b.classList.remove('noted');
      void b.offsetWidth;
      b.classList.add('noted', 'flash');
      clearTimeout(b.dotTimer);
      b.dotTimer = setTimeout(() => b.classList.remove('noted', 'flash'), 1400);
    }
    let lastBox = null;
    let tasteShown = false; // the onboarding tour shows Algorithm manager in any feed, for its step
    let revealed = false; // the onboarding tour shows folded or hidden controls for a while; saved layout is untouched
    let sleepTimer; // the dim time goes out 5 s into a rest
    function syncCollapsed() {
      if (!rail) return;
      const viewer = inViewer();
      const collapsed = settings.collapsed && !revealed;
      const tucked = settings.tucked && !revealed;
      rail.hidden = !viewer;
      rail.classList.toggle('folded', collapsed);
      rail.classList.toggle('tucked', tucked);
      pill.hidden = !viewer;
      pill.classList.toggle('tucked', tucked);
      // hidden controls leave only the time (click: the folded strip) and power
      tuckBtn.hidden = tucked;
      pillTime.hidden = !tucked;
      seekBar.hidden = !viewer || !settings.seekbar;
      seekR.hidden = seekRR.hidden = seekBar.hidden;
      placeSeek(true);
      const box = tucked ? 'pill' : collapsed ? 'folded' : 'rail';
      if (box !== lastBox) { lastBox = box; closeAll(false); }
      place();
      requestAnimationFrame(syncFeed);
    }

    // Settings menu.
    const qualityLabel = (q, playing) =>
      q === 'auto' ? `Auto${playing ? ` (${playing}p)` : ''}` : q === 'best' ? `Best${playing ? ` (${playing}p)` : ''}` : `${q}p`;
    let lastQualityKey = '';
    let resolutionKey = '';
    function syncResolution() {
      if (!settings.resolutionNotice || !live()) { resolutionKey = ''; return; }
      const video = currentVideo();
      const height = Math.min(video?.videoWidth ?? 0, video?.videoHeight ?? 0);
      if (!height || video.readyState < 2) return;
      const key = `${currentTweetId()}|${height}`;
      if (key === resolutionKey) return;
      if (!toastEl.hidden && !toastEl.dataset.resolution && !toastEl.classList.contains('out')) return;
      resolutionKey = key;
      showToast(`${height}p`, 'bars', null, height >= 1440 ? 'uhd' : height >= 1080 ? 'full-hd' : height >= 720 ? 'hd' : 'sd');
    }
    function syncQuality() {
      if (!panel || panel.hidden) return;
      const { heights, playing, live } = qualityInfo();
      const key = `${settings.quality}|${heights?.join(',') ?? ''}|${playing}|${view}`;
      if (key === lastQualityKey) return;
      lastQualityKey = key;
      qualityValue.textContent = qualityLabel(settings.quality, playing);
      if (view !== 'quality') return;
      const items = [['auto', qualityLabel('auto', settings.quality === 'auto' ? playing : 0)], ['best', heights ? `Best (${heights[0]}p)` : 'Best']];
      for (const h of heights ?? []) items.push([String(h), `${h}p`]);
      // keep a saved size listed even if this video lacks it
      if (/^\d+$/.test(settings.quality) && !heights?.includes(Number(settings.quality))) items.push([settings.quality, `${settings.quality}p`]);
      fillList(items.map(([value, label]) => choiceRow(label, value === settings.quality, () => pickQuality(value))));
      let note = live ? '' : 'From the next video.';
      if (/^\d+$/.test(settings.quality) && heights && !heights.includes(Number(settings.quality))) note = `No ${settings.quality}p here; the next size down plays. ${note}`;
      setNote(note);
      placeMenus();
    }
    function pickQuality(value) {
      settings.quality = value;
      saveSettings();
      const live = applyQuality(currentVideo());
      lastQualityKey = '';
      syncQuality();
      if (!live) toast(`${value === 'auto' ? 'Auto' : value === 'best' ? 'Best' : value + 'p'} from the next video`, '', 'bars');
    }
    function setNote(text) {
      subNote.textContent = text.trim();
      subNote.hidden = !subNote.textContent;
    }
    function syncLook() {
      if (!wrap) return;
      wrap.style.setProperty('--ts', String(settings.size * TEXT_BASE));
      wrap.style.setProperty('--cs', String(settings.size * SIZE_BASE)); // controls scale too
      // Help is laid out at 60 % of the controls' scale (the user's reference: the whole
      // guide on screen at 100 % browser zoom, as tight as it looked at 60 %)
      help?.style.setProperty('--cs', String(settings.size * SIZE_BASE * HELP_SCALE));
      help?.style.setProperty('--ts', String(settings.size * TEXT_BASE * HELP_SCALE));
      if (rail) place();
      wrap.classList.toggle('notips', !settings.tips);
      wrap.dataset.look = settings.look;
      syncTheme();
    }
    function syncGlassOpacity() {
      glassOpacityInput.value = String(settings.glassOpacity);
      glassOpacityInput.style.setProperty('--opacity-fill', `${(settings.glassOpacity - 25) / 75 * 100}%`);
      glassOpacityOutput.value = `${settings.glassOpacity}%`;
    }
    function syncSpeed() {
      if (!spdBtn) return;
      const t = `${settings.speed}×`;
      if (spdBtn.textContent !== t) spdBtn.textContent = t;
      spdBtn.setAttribute('aria-label', `Speed ${settings.speed === 1 ? 'normal' : t}, change`);
      spdBtn.classList.toggle('on', settings.speed !== 1);
    }
    function syncPanel() {
      syncSpeed();
      if (!panel) return;
      speedValue.textContent = settings.speed === 1 ? 'Normal' : `${settings.speed}×`;
      lookValue.textContent = LOOKS.find(([k]) => k === settings.look)[1];
      overlayRow.setAttribute('aria-checked', String(settings.xOverlay));
      startRow.setAttribute('aria-checked', String(settings.startOnVideos));
      resolutionRow.setAttribute('aria-checked', String(settings.resolutionNotice));
      skipRow.setAttribute('aria-checked', String(settings.skipRepeats));
      skipRow.hidden = feedNow() === 'tailored'; // Tailored: More discovery in Algorithm manager
      barRow.setAttribute('aria-checked', String(settings.seekbar));
      capRow.setAttribute('aria-checked', String(settings.capOn));
      brightRow.setAttribute('aria-checked', String(settings.capBright));
      tipsRow.setAttribute('aria-checked', String(settings.tips));
      guideRow.setAttribute('aria-checked', String(settings.guide));
      dlRow.setAttribute('aria-checked', String(!!settings.download));
      themeRow.setAttribute('aria-checked', String(settings.theme === 'light'));
      themeRow.hidden = glassOpacityRow.hidden = settings.look === 'minimal';
      syncGlassOpacity();
      const i = TEXT_SCALES.indexOf(settings.size);
      sizeMinus.disabled = i <= 0;
      sizePlus.disabled = i >= TEXT_SCALES.length - 1;
      sizeLabel.textContent = `${Math.round(settings.size * 100)}%`;
      if (view === 'look') {
        fillList(LOOKS.map(([k, label, hint]) => choiceRow(label, settings.look === k, () => { settings.look = k; saveSettings(); syncLook(); syncPanel(); }, hint)));
        setNote('');
      }
      if (view === 'speed') {
        fillList(SPEEDS.map((v) => choiceRow(v === 1 ? 'Normal' : `${v}×`, v === settings.speed, () => setSpeed(v))));
        setNote('');
      }
      lastQualityKey = '';
      syncQuality();
    }
    // Replace rows, keeping focus on the checked one.
    function fillList(rows) {
      const hadFocus = subList.contains(root.activeElement);
      subList.replaceChildren(...rows);
      if (hadFocus) subList.querySelector('[aria-checked="true"]')?.focus({ preventScroll: true });
    }
    function choiceRow(label, checked, onPick, hint) {
      const b = el('button', { type: 'button', class: 'choice', role: 'menuitemradio', 'aria-checked': String(checked) }, el('span', {}, label), ...(hint ? [el('span', { class: 'hint' }, hint)] : []), svg(P.check));
      b.onclick = onPick;
      return b;
    }
    // 'main', 'speed' or 'quality'
    let view = 'main';
    function showView(next) {
      view = next;
      mainView.hidden = next !== 'main';
      subView.hidden = next === 'main';
      subTitle.textContent = { speed: 'Playback speed', quality: 'Video quality', look: 'Look' }[next] ?? '';
      resolutionRow.hidden = next !== 'quality';
      syncPanel();
      (panel.querySelector(next === 'main' ? '.menurow' : '.choice:is([aria-checked="true"], [aria-pressed="true"])') ?? panel.querySelector('button'))?.focus({ preventScroll: true });
      placeMenus();
    }
    // The seek buttons sit just left of the bar's start time, centred on it; where
    // the window is too narrow for that they rise above the bar's left end.
    let seekKey = '';
    function placeSeek(force) {
      if (!seekR || seekR.hidden) return;
      const boxes = [rail, pill].filter((x) => x && !x.hidden).map((x) => x.getBoundingClientRect());
      const key = `${innerWidth}|${innerHeight}|${seekA.textContent.length}|${seekB.textContent.length}|${settings.size}|${seekR.offsetWidth}|${seekRR.offsetWidth}|${boxes.map((b) => `${b.left},${b.top},${b.bottom}`).join(';')}`;
      if (!force && key === seekKey) return;
      seekKey = key;
      const ea = seekA.getBoundingClientRect();
      const eb = seekB.getBoundingClientRect();
      const bar = seekBar.querySelector('.track').getBoundingClientRect();
      const [wl, wr, h] = [seekR.offsetWidth, seekRR.offsetWidth, seekR.offsetHeight];
      let l = ea.left - 8 - wl; // left group: 8 px left of the start time, centred on it
      let r = eb.right + 8; // right group: 8 px right of the end time
      let top = ea.top + ea.height / 2 - h / 2;
      const hits = (x, w) => (b) => x < b.right && x + w > b.left && top < b.bottom && top + h > b.top;
      const up = l < 8 || r + wr > innerWidth - 8 || boxes.some(hits(l, wl)) || boxes.some(hits(r, wr)); // never under the controls or off screen
      if (up) { l = Math.max(bar.left, 8); r = Math.min(bar.right, innerWidth - 8) - wr; top = bar.top - h - 22; } // above the bar's two ends, clear of the hover time and the knob
      for (const [g, x, w] of [[seekR, l, wl], [seekRR, r, wr]]) {
        g.classList.toggle('up', up);
        g.style.left = `${Math.max(8, Math.min(innerWidth - w - 8, Math.round(x)))}px`;
        g.style.top = `${Math.round(top)}px`;
      }
    }
    function syncProgress() {
      if (!seekBar) return;
      const v = currentVideo();
      const d = v?.duration;
      const ok = v && isFinite(d) && d > 0;
      const t = ok ? v.currentTime : 0;
      const cur = ok ? fmt(t) : '0:00';
      const dur = ok ? fmt(d) : '0:00';
      for (const [a, b] of [[curEl, durEl], [pillCur, pillDur], [seekA, seekB]]) {
        if (a.textContent !== cur) a.textContent = cur;
        if (b.textContent !== dur) b.textContent = dur;
        if (a !== seekA) a.parentElement.classList.toggle('hrs', dur.length > 5); // 1:06:53 sets a smaller size
      }
      if (seekBar.hidden) return;
      placeSeek();
      const p = ok ? t / d : 0;
      fillEl.style.width = `${p * 100}%`;
      knobEl.style.left = `${p * 100}%`;
      let buf = 0;
      if (ok) for (let i = 0; i < v.buffered.length; i++) if (v.buffered.start(i) <= t) buf = Math.max(buf, v.buffered.end(i));
      bufEl.style.width = `${ok ? (buf / d) * 100 : 0}%`;
      seekBar.setAttribute('aria-valuenow', String(Math.round(t)));
      seekBar.setAttribute('aria-valuemax', String(ok ? Math.round(d) : 0));
      seekBar.setAttribute('aria-valuetext', ok ? `${cur} of ${dur}` : 'No video');
    }

    // Menus open beside the controls, level with their button.
    // The controller's band: rail (or folded bar / parked pill) plus the hide/power pill,
    // at least 320 px tall so a folded rail still leaves menus room, kept on screen.
    // Help keeps one layout (three columns, the spacing of DESIGN.md → Help) at any
    // window size: it is scaled down as a whole to fit beside the controls and inside
    // the window, never scrolled, never re-flowed. Only below 60 % (a tiny window, or
    // the Debug log open) does it scroll, inside the window.
    const HELP_MIN = 0.6; // of its own size; below this it scrolls
    function placeHelp(rr) {
      const right = rr.left + rr.width / 2 > innerWidth / 2;
      const free = Math.max(160, (right ? rr.left : innerWidth - rr.right) - 18);
      const room = innerHeight - 16;
      const bd = band();
      const keep = help.scrollTop;
      help.style.transform = help.style.width = help.style.maxHeight = '';
      // Grown to the controls' height (top of the rail to the bottom of the power
      // button), never smaller than its own size, as long as it fits beside them:
      // laid out again at the new scale (crisp), not stretched.
      const fit = (f) => {
        help.style.setProperty('--cs', String(settings.size * SIZE_BASE * HELP_SCALE * f));
        help.style.setProperty('--ts', String(settings.size * TEXT_BASE * HELP_SCALE * f));
        return [help.offsetWidth, help.offsetHeight];
      };
      let f = 1;
      let [w, h] = fit(1);
      for (let i = 0; i < 3; i++) { // sizes grow almost in proportion: two or three steps settle it
        const want = Math.max(1, Math.min((bd.bottom - bd.top) / h * f, free / w * f, room / h * f, 2.5));
        if (Math.abs(want - f) < 0.002) break;
        f = want;
        [w, h] = fit(f);
      }
      if (h > bd.bottom - bd.top + 1 && f > 1) { f *= (bd.bottom - bd.top) / h; [w, h] = fit(Math.max(1, f)); } // never past the controls
      help.dataset.grow = String(Math.round(f * 1000) / 1000);
      // Too small a window for its own size: scaled down as a whole (below 60 % it scrolls)
      if (free < w * HELP_MIN) { help.style.width = `${Math.max(260, free / HELP_MIN)}px`; [w, h] = [help.offsetWidth, help.offsetHeight]; }
      let s = Math.min(1, free / w, room / h);
      if (s < HELP_MIN) { s = Math.max(Math.min(1, free / w), HELP_MIN); help.style.maxHeight = `${room / s}px`; }
      s = Math.floor(s * 1000) / 1000;
      help.style.transformOrigin = '0 0';
      help.style.transform = s < 1 ? `scale(${s})` : '';
      help.dataset.scale = String(s);
      const sw = w * s;
      const sh = Math.min(h, parseFloat(help.style.maxHeight) || h) * s;
      const left = right ? rr.left - sw - 10 : rr.right + 10;
      help.style.left = `${Math.round(clamp(left, 8, Math.max(8, innerWidth - sw - 8)))}px`;
      // level with the controls: top to top (centred on them when it is shorter)
      const top = sh >= bd.bottom - bd.top - 1 ? bd.top : (bd.top + bd.bottom) / 2 - sh / 2;
      help.style.top = `${Math.round(clamp(top, 8, Math.max(8, innerHeight - sh - 8)))}px`;
      help.scrollTop = keep;
    }
    function band() {
      const r = shown().getBoundingClientRect();
      let top = r.top;
      let bottom = r.bottom;
      if (shown() !== pill && pill && !pill.hidden && pill.offsetHeight) bottom = Math.max(bottom, pill.getBoundingClientRect().bottom);
      const min = Math.min(innerHeight - 16, 320);
      if (bottom - top < min) { const mid = (top + bottom) / 2; top = mid - min / 2; bottom = mid + min / 2; }
      if (bottom - top > innerHeight - 16) return { top: 8, bottom: innerHeight - 8 }; // a rail taller than the window: the window is the band
      const shift = Math.max(0, 8 - top) - Math.max(0, bottom - (innerHeight - 8));
      return { top: top + shift, bottom: bottom + shift };
    }
    function placeMenus() {
      const settingsOpen = !!tasteSettings && !tasteSettings.hidden && !tastePop.hidden;
      const viewportWidth = document.documentElement.clientWidth || innerWidth;
      let paired = false;
      if (settingsOpen) {
        const railRect = shown().getBoundingClientRect();
        const inward = railRect.left + railRect.width / 2 > viewportWidth / 2 ? railRect.left : viewportWidth - railRect.right;
        paired = inward < tastePop.offsetWidth + tasteSettings.offsetWidth + 28;
      }
      tastePop?.toggleAttribute('data-paired', paired);
      tasteSettings?.toggleAttribute('data-paired', paired);
      // Every menu opens beside the controls, inside their band (top of the rail to the
      // bottom of the hide/power pill): never above or below the controller.
      const bd = band();
      for (const [pop, button] of menus()) {
        if (!pop || pop.hidden) continue;
        const rr = shown().getBoundingClientRect();
        const half = pop === tastePop && paired;
        const keep = pop.scrollTop; // measuring drops max-height for a moment, which resets the scroll
        let room = half ? (bd.bottom - bd.top - 8) / 2 : bd.bottom - bd.top;
        if (pop === help) { placeHelp(rr); continue; }
        // A menu only a little taller than the band grows past it (up to the window)
        // rather than scrolling a few pixels; a much taller one scrolls inside the band.
        let lo = bd.top;
        let hi = half ? bd.top + room : bd.bottom;
        if (!half) {
          pop.style.maxHeight = '';
          const need = pop.offsetHeight;
          if (need > room && need <= room + 56) {
            room = Math.min(need, innerHeight - 16);
            const mid = (bd.top + bd.bottom) / 2;
            lo = clamp(mid - room / 2, 8, innerHeight - 8 - room);
            hi = lo + room;
          }
        }
        pop.style.maxHeight = `${room}px`;
        pop.scrollTop = keep;
        const right = rr.left + rr.width / 2 > innerWidth / 2;
        const left = right ? rr.left - pop.offsetWidth - 10 : rr.right + 10;
        const width = pop === tastePop ? viewportWidth : innerWidth;
        pop.style.left = `${clamp(left, 8, Math.max(8, width - pop.offsetWidth - 8))}px`;
        const b = (button ?? shown()).getBoundingClientRect();
        const h = Math.min(pop.offsetHeight, room);
        pop.style.top = `${clamp(pop === help ? lo : b.top + b.height / 2 - h / 2, lo, Math.max(lo, hi - h))}px`;
      }
      if (settingsOpen) {
        const left = tastePop.offsetLeft;
        const top = tastePop.offsetTop;
        const w = tasteSettings.offsetWidth;
        const railRect = shown().getBoundingClientRect();
        const railOnRight = railRect.left + railRect.width / 2 > viewportWidth / 2;
        const side = railOnRight ? left - w - 8 : left + tastePop.offsetWidth + 8;
        tasteSettings.style.left = `${clamp(paired ? left : side, 8, Math.max(8, viewportWidth - w - 8))}px`;
        const room = paired ? (bd.bottom - bd.top - 8) / 2 : innerHeight - top - 8;
        tasteSettings.style.maxHeight = `${room}px`;
        tasteSettings.style.top = `${paired ? bd.top + room + 8 : top}px`;
      }
    }
    function openMenu(pop, button) {
      closeAll(false);
      pop.hidden = false;
      if (pop === help) { obAgain.setAttribute('aria-checked', String(!onboard.record().feedChosen)); dlRow.setAttribute('aria-checked', String(!!settings.download)); }
      if (pop === panel) { view = 'main'; mainView.hidden = false; subView.hidden = true; syncPanel(); }
      button?.setAttribute('aria-expanded', 'true');
      placeMenus();
      (pop.classList.contains('tastebox') ? pop : pop.querySelector('.menurow, [role="slider"]') ?? pop)?.focus({ preventScroll: true }); // Taste: keys keep driving the video
    }
    function closeAll(refocus) {
      closeTasteSettings(false);
      for (const [pop, button] of menus()) {
        if (!pop || pop.hidden) continue;
        pop.hidden = true;
        if (pop === tastePop) {
          clearWheelTaste(); tasteTune = null;
          tasteInput = null; tasteClearUntil = 0; profileMenuOpen = false; profileRename = '';
        }
        button?.setAttribute('aria-expanded', 'false');
        if (refocus) button?.focus({ preventScroll: true });
      }
    }
    // While help is open, mark each control the wheel works on, with a
    // moving wheel and what it does, placed on the open side of the controls.
    // Also shown for a few seconds each time scroll mode opens ("Wheel guide on start").
    // On start it is a tour: one control at a time, the controls kept awake
    // until it ends, then both fade together.
    const STEP = 1700;
    let guideKey = '';
    let introUntil = 0;
    let introTimer;
    const touring = () => performance.now() < introUntil;
    function introGuide(force) {
      if (!(settings.guide || force) || !live()) return; // force: Help's "Show wheel guide", even with the automatic one off
      const n = settings.tucked ? 1 : 4;
      introUntil = performance.now() + n * STEP;
      guideKey = '';
      clearTimeout(introTimer);
      introTimer = setTimeout(() => ui.setIdle(true), n * STEP);
    }
    function syncGuide() {
      if (!guide) return;
      const now = performance.now();
      const tour = help.hidden && now < introUntil + 350;
      const on = tour && live() && !onboard.blocking(); // Help explains the wheel in words; the rings are only the start tour
      if (!on) { if (!guide.hidden) { guide.hidden = true; guideKey = ''; } return; }
      guide.classList.toggle('tour', tour);
      guide.classList.toggle('ending', tour && now >= introUntil);
      const targets = settings.tucked
        ? [[pillTime, 'Seek', `↑ +${stepLabel(settings.seekStep)}`, `↓ −${stepLabel(settings.seekStep)}`]]
        : [[playBtn, 'Speed', '↑ faster', '↓ slower'], [rail.querySelector('.time'), 'Seek', `↑ +${stepLabel(settings.seekStep)}`, `↓ −${stepLabel(settings.seekStep)}`], [volBtn, 'Volume', '↑ louder', '↓ quieter']];
      const shown = targets.filter(([t]) => t && t.offsetWidth);
      const rects = shown.map(([t]) => t.getBoundingClientRect());
      const key = tour + rects.map((b) => `${Math.round(b.left)},${Math.round(b.top)}`).join('|');
      guide.hidden = false;
      if (key === guideKey) return;
      guideKey = key;
      const start = introUntil - shown.length * STEP; // keeps the tour's clock if the rail moves
      // all at once (help): labels keep one label height apart, so close controls never overlap
      const gap = tour ? 0 : 30 * settings.size * SIZE_BASE;
      let lastY = -Infinity;
      const ys = rects.map((b) => (lastY = Math.max(b.top + b.height / 2, lastY + gap)));
      guide.replaceChildren(...shown.flatMap(([, name, up, dn], i) => {
        const b = rects[i];
        const size = Math.max(b.width, b.height) + 6;
        const round = Math.abs(b.width - b.height) < 4; // a round button gets a circle; the time readout a rounded box
        const rw = round ? size : b.width + 8;
        const rh = round ? size : b.height + 6;
        const ring = el('div', { class: 'gring' });
        Object.assign(ring.style, { left: `${b.left + b.width / 2 - rw / 2}px`, top: `${b.top + b.height / 2 - rh / 2}px`, width: `${rw}px`, height: `${rh}px`, borderRadius: round ? '50%' : `${Math.min(rw, rh) / 2.5}px` });
        const right = b.left + b.width / 2 < innerWidth / 2; // controls on the left: labels go right
        const call = el('div', { class: `gcall ${right ? 'r' : 'l'}` }, svg(P.wheel), el('b', {}, `Scroll ${name}`), el('span', { class: 'up' }, up), el('span', { class: 'dn' }, dn));
        call.style.setProperty('--gx', right ? '-10px' : '10px');
        const d = tour ? `${start + i * STEP - performance.now()}ms` : `${i * 150}ms`;
        for (const x of [ring, call]) { x.style.setProperty('--d', d); x.style.setProperty('--step', `${STEP}ms`); }
        call.style.top = `${ys[i]}px`;
        call.style.translate = '0 -50%';
        if (right) call.style.left = `${b.left + b.width / 2 + size / 2 + 12}px`;
        else call.style.right = `${innerWidth - (b.left + b.width / 2 - size / 2 - 12)}px`;
        return [ring, call];
      }));
    }
    function toggle(name) {
      if (name !== 'help' && settings.tucked) toggleTucked(false);
      if (name === 'panel' && settings.collapsed) toggleCollapsed(false);
      const [pop, button] = { panel: [panel, cogBtn], vol: [volPop, volBtn], help: [help, null], taste: [tastePop, tasteBtn] }[name];
      if (pop.hidden && pop === tastePop) renderTaste();
      if (pop.hidden) openMenu(pop, button);
      else closeAll(true);
    }

    function build() {
      host = el('div', { id: 'x-scroll-mode' });
      root = host.attachShadow({ mode: 'open' });
      root.addEventListener('pointerdown', (e) => {
        if (e.target !== tasteInput) tasteInput = null;
      }, true);
      root.addEventListener('focusin', (e) => {
        if (e.target !== tasteInput) tasteInput = null;
      });
      const style = el('style');
      style.textContent = CSS;
      wrap = el('div', { class: 'root', 'data-theme': 'dark' });
      root.append(style, wrap);
      wrap.addEventListener('click', (e) => {
        const b = e.detail && origin(e) instanceof Element && origin(e).closest('.rail button, .pill button');
        if (b) setTimeout(() => { if (root.activeElement === b) b.blur(); }, 0);
      });
      // "Like   L" tips become text + key, the key drawn after a keyboard mark
      const splitTip = (n) => {
        const m = n.dataset?.tip?.match(/^(.*?) {3}(\S.*)$/);
        if (m) { n.dataset.key = m[2]; n.style.setProperty('--kw', [...m[2]].length); n.dataset.tip = m[1]; }
      };
      new MutationObserver((list) => {
        for (const r of list) {
          if (r.type === 'attributes') splitTip(r.target);
          else for (const n of r.addedNodes) if (n.nodeType === 1) [n, ...n.querySelectorAll('[data-tip]')].forEach(splitTip);
        }
      }).observe(wrap, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-tip'] });

      startBtn = el('button', { type: 'button', class: 'start', id: 'start', 'aria-label': 'Open scroll mode (V)' },
        svg(P.reel), el('span', { class: 'label' }, 'Scroll mode', el('kbd', {}, 'V')));
      startBtn.onclick = (e) => open(e.shiftKey ? 'creator' : settings.feed, startFor?.isConnected ? startFor.querySelector('video') ?? startFor : undefined);
      // start button follows the hovered player
      addEventListener('pointerover', (e) => {
        if (inViewer() || startBtn.hidden || !settings.startOnVideos) return;
        const t = e.target instanceof Element ? e.target : null;
        if (t === host) return keepStart();
        const player = t?.closest(X.playerBox);
        if (player) showStartOn(player);
        else if (startFor) hideStartSoon();
      }, { passive: true, capture: true });
      addEventListener('scroll', () => { if (startFor) placeStart(); }, { passive: true, capture: true });

      // rail
      rail = el('div', { class: 'rail', role: 'toolbar', 'aria-label': 'Scroll mode controls', 'aria-orientation': 'vertical', hidden: '' });
      const grip = el('span', { class: 'grip', 'aria-hidden': 'true' });

      seg = el('div', { class: 'seg', role: 'radiogroup', 'aria-label': 'Feed' });
      segThumb = el('span', { class: 'thumb', 'aria-hidden': 'true' });
      seg.append(segThumb);
      for (const [mode, label, tip, icon] of [['related', 'Algorithmic', 'Algorithmic · X’s order', P.related], ['tailored', 'Tailored (Beta)', 'Tailored (Beta) · ranked on this device   A', P.chili], ['creator', 'This creator’s videos', 'This creator’s videos   C', P.creator]]) {
        const b = el('button', { type: 'button', role: 'radio', 'data-mode': mode, 'data-tip': tip, 'aria-label': label, 'aria-checked': 'false' }, svg(icon));
        if (mode === 'tailored') b.append(svg(icon, 'g2')); // the taste gradient copy
        b.onclick = () => switchFeed(mode);
        seg.append(b);
      }

      likeBtn = iconButton('like', 'Like', 'Like   L', P.heart, { class: 'ib act like', 'aria-pressed': 'false' });
      likeBtn.onclick = () => toggleAction('like');
      boostLikeBtn = el('button', { type: 'button', class: 'boost', id: 'boost', hidden: '', 'aria-label': 'Nudge: a light like for Tailored (private, not a like on X)', 'data-tip': 'Nudge · Tailored (Beta)' }, svg(P.plus));
      boostLikeBtn.onclick = () => {
        // Only Tailored learns from it; nothing is pressed or sent on X.
        if (feedNow() === 'tailored') tailored.nudge();
        syncActions();
      };
      markBtn = iconButton('mark', 'Bookmark', 'Bookmark   B', P.mark, { class: 'ib act mark', 'aria-pressed': 'false' });
      markBtn.onclick = () => toggleAction('bookmark');
      rtBtn = iconButton('repost', 'Repost', 'Repost   R', P.repost, { class: 'ib act rt', 'aria-pressed': 'false' });
      rtBtn.onclick = () => toggleAction('repost');
      talkBtn = iconButton('talk', 'Comments', 'Comments   T', P.talk, { class: 'ib act talk', 'aria-pressed': 'false' });
      talkBtn.onclick = () => toggleComments();
      const moreTip = 'Super Like · Tailored (Beta)   +';
      moreBtn = iconButton('more', 'Super Like for Tailored (private, not sent to X)', moreTip, P.thumbUp, { class: 'ib act more', hidden: '' });
      moreBtn.append(svg(P.thumbUp, 'g2')); // the taste gradient copy
      moreBtn.onclick = () => tailored.more();
      lessBtn = iconButton('less', 'Less like this', 'Less: hide this creator   −', P.thumbDown, { class: 'ib act less', hidden: '' });
      lessBtn.onclick = () => tailored.less();
      for (const b of [moreBtn, lessBtn]) b.append(el('span', { class: 'dot', 'aria-hidden': 'true' }));
      // Super Like / Less sit under Like, tinted as a pair like the feed switch
      tuneGroup = el('div', { class: 'tune', role: 'group', 'aria-label': 'Tailored', hidden: '' }, moreBtn, lessBtn);
      tasteBtn = iconButton('taste', 'Algorithm manager', 'Algorithm manager', P.chili, { class: 'ib act taste', hidden: '', 'aria-haspopup': 'dialog', 'aria-expanded': 'false', 'aria-controls': 'taste-console' });
      tasteBtn.append(svg(P.chili, 'g2')); // a second copy, masked: the icon wears the taste gradient
      tasteBtn.onclick = () => toggle('taste');

      // At a clip's end: Loop or Auto-scroll, always one of the two;
      // ↑ ↓, the wheel and a drag on the video still move between clips.
      const endRadio = (id, label, tip, icon, which) => {
        const b = el('button', { type: 'button', role: 'radio', id, 'data-tip': tip, 'aria-label': label, 'aria-checked': 'false' }, svg(icon));
        b.onclick = () => setEndAction(which);
        return b;
      };
      loopBtn = endRadio('loop', 'Loop this clip', 'Loop   O', P.loop, 'loop');
      autoBtn = endRadio('auto', 'Auto-scroll to the next clip', 'Auto-scroll   N', P.autonext, 'auto');
      endsGroup = el('div', { class: 'ends', role: 'radiogroup', 'aria-label': 'At the end of a clip' }, el('span', { class: 'thumb', 'aria-hidden': 'true' }), loopBtn, autoBtn);
      endsGroup.addEventListener('keydown', (e) => {
        if (!['ArrowUp', 'ArrowDown'].includes(e.key)) return;
        e.preventDefault(); e.stopPropagation();
        const to = e.key === 'ArrowUp' ? loopBtn : autoBtn;
        to.focus(); to.click();
      });
      endsGroup.dataset.on = endAction();
      for (const [b, on] of [[loopBtn, settings.loop], [autoBtn, !settings.loop]]) { b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; }
      playBtn = iconButton('play', 'Pause', 'Pause   Space', P.pause, { class: 'ib hero' });
      playBtn.onclick = togglePlay;
      wheelSteps(playBtn, speedStep);

      curEl = el('span', {}, '0:00');
      durEl = el('span', {}, '0:00');
      const time = el('div', { class: 'time wtip', 'aria-hidden': 'true' }, curEl, durEl);
      const syncStep = () => {
        const step = stepLabel(settings.seekStep);
        if (helpStep) helpStep.textContent = `Skip ${step} per notch`;
        time.dataset.tip = `Wheel ±${step} · click to change`;
        if (pillTime) pillTime.dataset.tip = `Wheel ±${step}`;
        if (!stepBtn) return;
        seekBackBtn.dataset.tip = `Back ${step}`;
        seekBackBtn.setAttribute('aria-label', `Back ${step}`);
        seekFwdBtn.dataset.tip = `Forward ${step}`;
        seekFwdBtn.setAttribute('aria-label', `Forward ${step}`);
        stepBtn.textContent = settings.seekStep >= 60 ? `${settings.seekStep / 60}m` : `${settings.seekStep}s`;
        stepBtn.setAttribute('aria-label', `Seek step ${step}, change`);
      };
      // A wheel on a time readout or the bar seeks one step per notch and pops
      // the running total next to it ("+15 s", "−1 min 30 s").
      let wheelSum = 0;
      let wheelAt = -Infinity;
      wheelSeek = (e) => {
        const by = e.deltaY < 0 ? settings.seekStep : -settings.seekStep;
        seekBy(by);
        if (performance.now() - wheelAt > 1200) wheelSum = 0;
        wheelAt = performance.now();
        wheelSum += by;
        const a = Math.abs(wheelSum);
        const t = a >= 60 ? `${Math.floor(a / 60)} min${a % 60 ? ` ${a % 60} s` : ''}` : `${a} s`;
        noteControl(e.currentTarget);
        toast(`${wheelSum < 0 ? '−' : '+'}${t}`, '', 'wheel');
      };
      // the seek step (wheel, ⟲ / ⟳): 2 s → 5 s → 15 s → 1 min → 10 min
      const cycleStep = () => {
        settings.seekStep = SEEK_STEPS[(SEEK_STEPS.indexOf(settings.seekStep) + 1) % SEEK_STEPS.length];
        saveSettings();
        syncStep();
        toast(`Seek step ±${stepLabel(settings.seekStep)}`, '', 'wheel');
      };
      time.onclick = (e) => { e.stopPropagation(); cycleStep(); };
      time.addEventListener('wheel', (e) => {
        e.preventDefault();
        e.stopPropagation();
        wheelSeek(e);
      }, { passive: false });

      volBtn = iconButton('vol', 'Volume', 'Volume', P.speaker, { 'aria-haspopup': 'true', 'aria-expanded': 'false', 'aria-controls': 'volpop' });
      volBtn.onclick = () => toggle('vol');
      cogBtn = iconButton('cog', 'Settings', 'Settings', P.cog, { 'aria-haspopup': 'menu', 'aria-expanded': 'false', 'aria-controls': 'panel' });
      cogBtn.onclick = () => toggle('panel');
      const fold = iconButton('fold', 'Fold the controls', 'Fold', P.minimize, { class: 'ib small' });
      fold.onclick = () => toggleCollapsed(true);
      const unfold = iconButton('unfold', 'Show all the controls', 'Unfold', P.expand, { class: 'ib small' });
      unfold.onclick = () => toggleCollapsed(false);

      const sep = () => el('span', { class: 'sep', 'aria-hidden': 'true' });
      // Taste tunes the whole Tailored feed: it sits with the feed switch, not with the clip's actions
      const clipActions = [likeBtn, boostLikeBtn, markBtn, rtBtn, talkBtn];
      const downloadBtn = iconButton('download', 'Download', 'Download', P.download);
      const tipDownload = () => {
        const tip = downloadTip(currentVideo(), currentTweetId() || location.pathname.match(statusPath)?.[2]);
        if (downloadBtn.dataset.tip !== tip) downloadBtn.dataset.tip = tip;
      };
      downloadBtn.addEventListener('pointerenter', tipDownload);
      downloadBtn.addEventListener('focus', tipDownload);
      if (nativeDownloads) {
        bindDownload(downloadBtn, false);
        bindDownload(moreBtn, true);
      } else {
        downloadBtn.onclick = downloadInUserscript;
        wheelSteps(moreBtn, (direction, event) => { if (direction > 0) downloadInUserscript(event, true); }, () => settings.download);
      }
      syncDownload = () => {
        downloadBtn.hidden = !settings.download;
        moreBtn.dataset.tip = settings.download ? 'Super Like · Tailored (Beta) · wheel down to download and skip   +' : moreTip;
      };
      syncDownload();
      clipActions.push(downloadBtn);
      clipActions.splice(clipActions.indexOf(boostLikeBtn) + 1, 0, tuneGroup);
      rail.append(grip, seg, tasteBtn, sep(), ...clipActions, sep(), endsGroup, playBtn, time, sep(), volBtn, cogBtn, fold, unfold);
      makeDraggable(rail);
      // Every press on our controls: its prompt shows next to it, and the Debug log notes it.
      wrap.addEventListener('click', (e) => {
        const b = e.target instanceof Element ? e.target.closest('button, [role="slider"], .time') : null;
        if (!b || !e.isTrusted) return;
        if (b.closest('.rail, .pill, .seekctl, .qpanel')) noteControl(b);
        pressLog(b.id || b.dataset.mode || b.classList[0] || b.tagName.toLowerCase(), 'click');
      }, true);

      // hide button (E), just below the rail; the controls hide into it
      pill = el('div', { class: 'pill', hidden: '' });
      tuckBtn = iconButton('tuck', 'Hide the controls', 'Hide   E', P.hide, { class: 'ib small' });
      tuckBtn.onclick = () => toggleTucked();
      powerBtn = iconButton('power', 'Turn the controls off', 'Controls off   Shift + X', P.power, { class: 'ib small' });
      powerBtn.onclick = () => setPower(settings.off);
      pillCur = el('span', {}, '0:00');
      pillDur = el('span', {}, '0:00');
      pillTime = el('button', { type: 'button', class: 'time wtip', id: 'pilltime', 'aria-label': 'Show the controls' }, pillCur, pillDur);
      syncStep();
      pillTime.onclick = () => toggleCollapsed(true);
      pillTime.addEventListener('wheel', (e) => {
        e.preventDefault();
        e.stopPropagation();
        wheelSeek(e);
      }, { passive: false });
      pill.append(tuckBtn, pillTime, powerBtn);
      makeDraggable(pill);
      // hidden controls show their time, and the parked power button its
      // faint mark, only once the mouse comes near
      addEventListener('pointermove', (e) => {
        if (!inViewer()) return;
        if (!pill.hidden) pill.classList.toggle('near', nearBox(pill, e.clientX, e.clientY));
        if (!rail.hidden) rail.classList.toggle('near', !settings.tucked && nearBox(rail, e.clientX, e.clientY));
      }, { passive: true });

      const volWheel = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setVolume(settings.volume + (e.deltaY < 0 ? 0.01 : -0.01));
      };
      volBtn.addEventListener('wheel', volWheel, { passive: false });

      // volume
      volPop = el('div', { class: 'pop vol', id: 'volpop', hidden: '' });
      volInput = el('div', { class: 'vtrack', role: 'slider', tabindex: '0', 'aria-label': 'Volume', 'aria-orientation': 'vertical', 'aria-valuemin': '0', 'aria-valuemax': '100' },
        el('div', { class: 'vfill' }), el('div', { class: 'vknob' }));
      const volAt = (y) => {
        const r = volInput.getBoundingClientRect();
        setVolume((r.bottom - y) / r.height);
      };
      let volDrag = false;
      volInput.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        volDrag = true;
        volPop.classList.add('dragging');
        volInput.setPointerCapture(e.pointerId);
        volInput.focus({ preventScroll: true });
        volAt(e.clientY);
      });
      volInput.addEventListener('pointermove', (e) => { if (volDrag) volAt(e.clientY); });
      const volEnd = () => { volDrag = false; volPop.classList.remove('dragging'); };
      volInput.addEventListener('pointerup', volEnd);
      volInput.addEventListener('pointercancel', volEnd);
      volInput.addEventListener('keydown', (e) => {
        const d = { ArrowUp: 0.01, ArrowRight: 0.01, ArrowDown: -0.01, ArrowLeft: -0.01, PageUp: 0.1, PageDown: -0.1 }[e.key];
        if (d === undefined && e.key !== 'Home' && e.key !== 'End') return;
        e.preventDefault();
        e.stopPropagation();
        setVolume(e.key === 'Home' ? 0 : e.key === 'End' ? 1 : settings.volume + d);
      });
      volOut = el('output', { 'aria-hidden': 'true' });
      volPop.append(volOut, volInput);
      volPop.addEventListener('wheel', volWheel, { passive: false });

      // settings menu
      panel = el('div', { class: 'pop panel', id: 'panel', role: 'menu', 'aria-label': 'Settings', hidden: '', tabindex: '-1' });
      const menuRow = (icon, title, valueEl, onClick) => {
        const b = el('button', { type: 'button', class: 'menurow', role: 'menuitem', 'aria-haspopup': 'true' }, svg(icon), el('span', { class: 'mt' }, title), valueEl, svg(P.chev, 'chev'));
        b.onclick = onClick;
        return b;
      };
      speedValue = el('span', { class: 'mv' });
      lookValue = el('span', { class: 'mv' });
      qualityValue = el('span', { class: 'mv' });
      overlayRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.eye), el('span', { class: 'mt' }, 'Click shows X’s controls'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      overlayRow.onclick = toggleXOverlay;
      startRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.reel), el('span', { class: 'mt' }, 'Button on feed videos'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      startRow.onclick = () => {
        settings.startOnVideos = !settings.startOnVideos;
        saveSettings();
        syncPanel();
        toast(settings.startOnVideos ? 'Button on feed videos: on' : 'Button on feed videos: off · V still opens', '', 'eye');
      };
      resolutionRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox', hidden: '' },
        svg(P.bars), el('span', { class: 'mt' }, 'Resolution popup'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      resolutionRow.onclick = () => {
        settings.resolutionNotice = !settings.resolutionNotice;
        if (!settings.resolutionNotice && toastEl.dataset.resolution) toastEl.hidden = true;
        saveSettings();
        syncPanel();
      };
      skipRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.repeat), el('span', { class: 'mt' }, 'More discovery'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      skipRow.onclick = () => { settings.skipRepeats = !settings.skipRepeats; saveSettings(); syncPanel(); };
      barRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.line), el('span', { class: 'mt' }, 'Progress bar'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      barRow.onclick = () => { settings.seekbar = !settings.seekbar; saveSettings(); syncPanel(); syncCollapsed(); syncProgress(); };
      capRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.text), el('span', { class: 'mt' }, 'Caption box'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      capRow.onclick = () => toggleCaption();
      brightRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.pin), el('span', { class: 'mt' }, 'Keep pinned box bright'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      brightRow.onclick = () => { settings.capBright = !settings.capBright; saveSettings(); syncPanel(); if (capGroup && !capGroup.hidden) capShow(); };
      tipsRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.tip), el('span', { class: 'mt' }, 'Tooltips'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      tipsRow.onclick = () => { settings.tips = !settings.tips; saveSettings(); syncLook(); syncPanel(); };
      guideRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.wheel), el('span', { class: 'mt' }, 'Wheel guide on start'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      guideRow.onclick = () => { settings.guide = !settings.guide; saveSettings(); syncPanel(); };
      // Download stays out of sight unless you switch it on (a switch in Help, with the other Help switches)
      dlRow = el('button', { type: 'button', class: 'menurow', id: 'dl-switch', role: 'switch' },
        svg(P.download), el('span', { class: 'mt' }, 'Download button'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      dlRow.onclick = () => { settings.download = !settings.download; saveSettings(); syncPanel(); syncDownload(); place(); placeMenus(); }; // the rail grows or shrinks: move the hide button and menus with it
      themeRow = el('button', { type: 'button', class: 'menurow', role: 'menuitemcheckbox' },
        svg(P.sun), el('span', { class: 'mt' }, 'Light mode'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      themeRow.onclick = () => { settings.theme = settings.theme === 'light' ? 'dark' : 'light'; saveSettings(); syncLook(); syncPanel(); };
      glassOpacityInput = el('input', { id: 'glass-opacity', type: 'range', min: '25', max: '100', step: '1' });
      glassOpacityOutput = el('output', { for: 'glass-opacity' });
      glassOpacityRow = el('div', { class: 'glass-opacity' },
        el('label', { for: 'glass-opacity' }, 'Glass opacity'), glassOpacityOutput, glassOpacityInput);
      glassOpacityInput.addEventListener('input', () => {
        settings.glassOpacity = Number(glassOpacityInput.value);
        syncGlassOpacity();
        syncTheme();
        if (commentsOpen) paintDrawer();
      });
      glassOpacityInput.addEventListener('change', saveSettings);
      const sizeStep = (d) => () => {
        const i = clamp(TEXT_SCALES.indexOf(settings.size) + d, 0, TEXT_SCALES.length - 1);
        settings.size = TEXT_SCALES[i];
        saveSettings();
        syncLook();
        syncPanel();
        placeMenus();
      };
      sizeMinus = el('button', { type: 'button', 'aria-label': 'Smaller text' }, '−');
      sizePlus = el('button', { type: 'button', 'aria-label': 'Larger text' }, '+');
      sizeLabel = el('span', { class: 'aa', 'aria-live': 'polite' });
      sizeMinus.onclick = sizeStep(-1);
      sizePlus.onclick = sizeStep(1);
      const sizeRow = el('div', { class: 'menurow', role: 'group', 'aria-label': 'Text size' },
        svg(P.size), el('span', { class: 'mt' }, 'Size'), el('span', { class: 'tsz' }, sizeMinus, el('span', { class: 'aa', 'aria-hidden': 'true' }, 'aA'), sizeLabel, sizePlus));
      const keysRow = el('button', { type: 'button', class: 'menurow', role: 'menuitem' }, svg(P.keys), el('span', { class: 'mt' }, 'Help & shortcuts'), el('span', { class: 'mv' }, 'H'));
      keysRow.onclick = () => toggle('help');
      mainView = el('div', {},
        menuRow(P.speed, 'Playback speed', speedValue, () => showView('speed')),
        menuRow(P.bars, 'Video quality', qualityValue, () => showView('quality')),
        skipRow, barRow, overlayRow, startRow, capRow, brightRow, tipsRow, guideRow, menuRow(P.eye, 'Look', lookValue, () => showView('look')), themeRow, glassOpacityRow, sizeRow, keysRow);
      subTitle = el('span');
      const back = el('button', { type: 'button', class: 'back', 'aria-label': 'Back' }, svg(P.back), subTitle);
      back.onclick = () => showView('main');
      subList = el('div', { role: 'group' });
      subNote = el('div', { class: 'note', hidden: '' });
      subView = el('div', { hidden: '' }, back, subList, subNote, resolutionRow);
      panel.append(mainView, subView);
      // ↑ ↓ move, → opens, ← goes back
      panel.addEventListener('keydown', (e) => {
        const items = [...(view === 'main' ? mainView : subView).querySelectorAll(view === 'main' ? '.menurow:not([hidden])' : '.back, .choice, .menurow:not([hidden])')];
        const i = items.indexOf(origin(e));
        if (e.key === 'ArrowLeft' && view !== 'main') { e.preventDefault(); e.stopPropagation(); return showView('main'); }
        if (e.key === 'ArrowRight' && view === 'main' && i >= 0 && i < 2) { e.preventDefault(); e.stopPropagation(); return items[i].click(); }
        const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (i < 0 || !d) return;
        e.preventDefault();
        e.stopPropagation();
        items[(i + d + items.length) % items.length].focus();
      });

      // progress bar
      seekBar = el('div', { class: 'seek', role: 'slider', tabindex: '0', 'aria-label': 'Video position', 'aria-valuemin': '0', hidden: '' });
      bufEl = el('div', { class: 'buffered' });
      fillEl = el('div', { class: 'fill' });
      ghostEl = el('div', { class: 'ghost' });
      knobEl = el('div', { class: 'knob' });
      hoverTime = el('div', { class: 'hovertime' });
      seekA = el('span', { class: 'end a', 'aria-hidden': 'true' }, '0:00');
      seekB = el('span', { class: 'end b', 'aria-hidden': 'true' }, '0:00');
      const track = el('div', { class: 'track' }, bufEl, ghostEl, fillEl, knobEl);
      seekBar.append(seekA, track, seekB, hoverTime);
      const ratioAt = (x) => { const r = track.getBoundingClientRect(); return r.width ? clamp((x - r.left) / r.width, 0, 1) : 0; };
      let seeking = false;
      seekBar.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        seeking = true;
        seekBar.classList.add('dragging');
        seekBar.setPointerCapture(e.pointerId);
        const v = currentVideo();
        if (v && isFinite(v.duration)) seekTo(ratioAt(e.clientX) * v.duration);
        e.preventDefault();
        e.stopPropagation();
      });
      seekBar.addEventListener('pointermove', (e) => {
        const v = currentVideo();
        const d = v && isFinite(v.duration) ? v.duration : 0;
        hoverTime.textContent = fmt(ratioAt(e.clientX) * d);
        hoverTime.style.left = `${ratioAt(e.clientX) * 100}%`;
        ghostEl.style.width = `${ratioAt(e.clientX) * 100}%`;
        if (seeking && d) seekTo(ratioAt(e.clientX) * d);
      });
      seekBar.addEventListener('wheel', (e) => { // like the time readout: ± the wheel skip
        e.preventDefault();
        e.stopPropagation();
        wheelSeek(e);
      }, { passive: false });
      const endSeek = () => { seeking = false; seekBar.classList.remove('dragging'); };
      seekBar.addEventListener('pointerup', endSeek);
      seekBar.addEventListener('pointercancel', endSeek);
      // left of the bar: speed | ⟲ ▶ ⟳ step (one seek step per click)
      seekBackBtn = iconButton('seekback', 'Back', '', P.rewind);
      seekBackBtn.onclick = () => seekBy(-settings.seekStep);
      seekFwdBtn = iconButton('seekfwd', 'Forward', '', P.fwd);
      seekFwdBtn.onclick = () => seekBy(settings.seekStep);
      stepBtn = el('button', { type: 'button', class: 'ib stepb', id: 'seekstep', 'data-tip': 'Seek step · click to change' });
      stepBtn.onclick = cycleStep;
      // the speed playing, next to the end time: click for the next speed, wheel to step
      spdBtn = el('button', { type: 'button', class: 'ib stepb spd', id: 'seekspeed', 'data-tip': 'Speed · click to change' });
      spdBtn.onclick = () => { const s = SPEEDS[(SPEEDS.indexOf(settings.speed) + 1) % SPEEDS.length]; setSpeed(s); toast(s === 1 ? 'Normal speed' : `${s}×`, '', 'speed'); };
      spdBtn.addEventListener('wheel', (e) => { e.preventDefault(); e.stopPropagation(); noteControl(spdBtn); speedStep(e.deltaY > 0 ? 1 : -1); }, { passive: false });
      seekPlayBtn = iconButton('seekplay', 'Pause', 'Pause   Space', P.pause, { class: 'ib splay' });
      seekPlayBtn.onclick = togglePlay;
      // mute: click mutes / brings the volume back, wheel sets the volume
      seekVolBtn = iconButton('seekvol', 'Mute', 'Mute · wheel: volume', P.speaker, { class: 'ib svol' });
      seekVolBtn.append(svg(P.muted, 'mx'));
      seekVolBtn.onclick = () => {
        if (settings.volume > 0) { unmuteTo = settings.volume; setVolume(0); toast('Muted', '', 'muted'); }
        else { setVolume(unmuteTo || 0.2); toast(`Volume ${Math.round(settings.volume * 100)}%`, '', 'speaker'); }
      };
      seekVolBtn.addEventListener('wheel', (e) => { e.preventDefault(); e.stopPropagation(); setVolume(settings.volume + (e.deltaY < 0 ? 0.01 : -0.01)); }, { passive: false });
      // left of the start time: mute | ⟲ ▶ ⟳; right of the end time: speed, step
      seekR = el('div', { class: 'seekctl l', role: 'group', 'aria-label': 'Playback', hidden: '' }, seekVolBtn, el('span', { class: 'sep', 'aria-hidden': 'true' }), seekBackBtn, seekPlayBtn, seekFwdBtn);
      seekRR = el('div', { class: 'seekctl r', role: 'group', 'aria-label': 'Speed and seek step', hidden: '' }, spdBtn, stepBtn);
      syncSpeed();
      syncStep();

      // help
      help = el('div', { class: 'help', role: 'dialog', 'aria-label': 'Scroll mode help', hidden: '', tabindex: '-1' });
      const shortcuts = el('button', { class: 'menurow', type: 'button', role: 'switch', 'aria-checked': String(settings.shortcuts) },
        svg(P.keys), el('span', { class: 'mt' }, 'Keyboard shortcuts'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      const helpFoot = el('span', { class: 'foot' });
      const syncShortcuts = () => {
        shortcuts.setAttribute('aria-checked', String(settings.shortcuts));
        help.classList.toggle('nokeys', !settings.shortcuts); // keys shown faded while shortcuts are off
        helpFoot.textContent = settings.shortcuts ? 'H or Esc closes' : 'Esc closes';
      };
      shortcuts.onclick = () => { settings.shortcuts = !settings.shortcuts; saveSettings(); syncShortcuts(); };
      syncShortcuts();
      // Onboarding: start it now, or have it greet you on the next start
      obAgain = el('button', { type: 'button', class: 'menurow', id: 'ob-again', role: 'switch', 'aria-checked': 'false' },
        svg(P.reel), el('span', { class: 'mt' }, 'Onboarding on next start'), el('span', { class: 'switch', 'aria-hidden': 'true' }));
      obAgain.onclick = () => {
        const on = onboard.nextStart(obAgain.getAttribute('aria-checked') !== 'true');
        obAgain.setAttribute('aria-checked', String(on));
      };
      const obStart = el('button', { type: 'button', class: 'menurow', id: 'ob-start' }, svg(P.play), el('span', { class: 'mt' }, 'Start onboarding'));
      obStart.onclick = () => { closeAll(false); onboard.open('replay'); };
      // Help: a strip of actions and switches, then six cards. Each row is how (keys, wheel
      // spot or gesture) → what happens, so nothing needs a second line to make sense.
      // Debug: what a bug report needs, shown before it goes anywhere
      const debugRow = el('button', { type: 'button', class: 'menurow', id: 'debug-open', 'aria-expanded': 'false', 'aria-controls': 'debug-box' },
        svg(P.bug), el('span', { class: 'mt' }, 'Debug log'));
      debugText = el('textarea', { class: 'dlog', readonly: '', rows: '8', spellcheck: 'false', 'aria-label': 'Debug log' });
      const debugNote = el('span', { class: 'dnote' }, 'States, counts and errors only: no names, text, links or IDs. It stays in this tab until you copy or save it.');
      const debugCopy = el('button', { type: 'button', class: 'tbtn' }, svg(P.check), 'Copy');
      const debugSave = el('button', { type: 'button', class: 'tbtn' }, svg(P.download), 'Save .txt');
      const debugFresh = () => { debugText.value = debugReport(); return debugText.value; };
      debugCopy.onclick = async () => {
        const text = debugFresh();
        try { await navigator.clipboard.writeText(text); toast('Debug log copied', '', 'bug'); }
        catch { debugText.focus(); debugText.select(); toast('Copy blocked: press Ctrl + C', '', 'bug'); }
      };
      debugSave.onclick = () => {
        const url = URL.createObjectURL(new Blob([debugFresh()], { type: 'text/plain' }));
        const a = el('a', { href: url, download: `x-vibe-scroll-${VERSION}-debug.txt` });
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      };
      debugBox = el('div', { class: 'hdebug', id: 'debug-box', hidden: '' }, debugNote, debugText, el('div', { class: 'dact' }, debugCopy, debugSave));
      debugRow.onclick = () => {
        debugBox.hidden = !debugBox.hidden;
        debugRow.setAttribute('aria-expanded', String(!debugBox.hidden));
        if (!debugBox.hidden) debugFresh();
        placeMenus();
      };
      const K = (...ks) => ks.map((k) => el('kbd', {}, k));
      helpStep = el('span', {}, '');
      syncStep();
      const W = (where) => [el('span', { class: 'how wheel' }, svg(P.wheel), `scroll ${where}`)];
      const T = (what, icon, cls = '') => [el('span', { class: `how${cls ? ` ${cls}` : ''}` }, ...(icon ? [svg(icon)] : []), what)];
      const beta = () => el('span', { class: 'ob-beta' }, svg(P.stars), 'Beta');
      const card = (icon, title, rows) => el('section', { class: 'hcard' },
        el('h3', {}, svg(icon), title),
        ...rows.flatMap(([how, what]) => [el('span', { class: 'hk' }, ...how), el('span', { class: 'hw' }, what)]));
      help.append(
        el('header', {}, el('h2', {}, 'Scroll mode'), helpFoot, el('a', { class: 'ver', href: 'https://github.com/n1Stark/x-vibe-scroll', target: '_blank', rel: 'noopener noreferrer', 'aria-label': `X Vibe Scroll ${VERSION} on GitHub` }, `X Vibe Scroll ${VERSION}`)),
        el('div', { class: 'hbar' }, obStart, obAgain, shortcuts, dlRow, debugRow),
        debugBox,
        el('div', { class: 'hgrid' },
          card(P.down, 'Browse', [
            [W('video'), 'Next / Previous, one per flick'],
            [K('↓', '↑'), 'Next / Previous video'],
            [T('Drag'), 'Up: Next · Down: Previous'],
            [[...T('', P.autonext), ...K('N')], 'Auto-scroll: next at the end (default)'],
            [[...T('', P.loop), ...K('O')], 'Loop: replay; always one of the two'],
            [T('Scrolled back'), 'That clip replays, never moves on'],
            [K('V'), 'Open / Close Scroll mode'],
          ]),
          card(P.play, 'Playback', [
            [K('Space'), 'Play / Pause'],
            [K('←', '→'), 'Back / Forward 5 s'],
            [[...T('', P.rewind), ...T('', P.fwd)], 'Back / Forward one step'],
            [W('time / bar'), helpStep],
            [T('Step, time'), 'Click: step 2 s up to 10 min'],
            [W('play'), 'Faster / Slower'],
            [W('speaker'), 'Volume, 1% per notch'],
          ]),
          card(P.heart, 'React', [
            [[...T('', P.heart), ...K('L')], 'Like'],
            [[...T('', P.mark), ...K('B')], 'Bookmark'],
            [[...T('', P.repost), ...K('R')], 'Repost'],
            [[...T('', P.talk), ...K('T')], 'Comments'],
          ]),
          card(P.related, 'Feeds', [
            [[...T('Algorithmic', P.related), ...K('C')], 'X’s picks for this video'],
            [[...T('Tailored', P.chili, 'tailored'), ...K('A')], el('span', {}, 'Your feed; it searches X as you', beta())],
            [[...T('', P.thumbUp), ...T('', P.thumbDown), ...K('+', '−')], 'Super Like / Less'],
            [T('Click the video', P.heart), 'Like · Nudge · Super Like'],
            [[...T('Creator', P.creator), ...K('C')], 'Their videos, then back'],
            [T('More discovery', P.repeat), el('span', {}, 'Seen clips move back, so new ones come first', beta())],
          ]),
          card(P.text, 'Caption box', [
            [K('D'), 'Show / Hide'],
            [T('Top bar'), 'Drag to move'],
            [T('Edges'), 'Drag to resize, double-click resets'],
            [T('Text'), 'Click to Expand / Fold'],
            [T('Pin'), 'Stays up with comments open'],
            [T('#tag @user'), 'Opens in a new tab'],
          ]),
          card(P.cog, 'Controls', [
            [K('E'), 'Hide all but time and power'],
            [T('Hidden time'), 'Click to show the controls'],
            [T('Fold'), 'Main buttons only'],
            [K('P'), 'Progress bar On / Off'],
            [[...T('', P.eye), ...K('I')], 'Click shows X’s own controls'],
            [K('⇧ X'), 'Controls off (or ⏻), feed stays'],
            [K('H'), 'This help'],
          ])));

      toastEl = el('div', { class: 'toast', role: 'status', 'aria-live': 'polite', hidden: '' });
      clipSource = el('div', { class: 'toast clip-source', role: 'status', hidden: '' },
        svg(P.x), el('span', {}, 'Picked by X'));

      // caption box
      capAv = el('img', { class: 'capav', alt: '', hidden: '' });
      capUser = el('a', { class: 'capuser', target: '_blank', rel: 'noopener' });
      capPin = iconButton('cappin', 'Pin the caption', settings.capPinned ? 'Unpin' : 'Pin', P.pin, { class: 'ib small', 'aria-pressed': String(settings.capPinned) });
      capPin.onclick = () => {
        settings.capPinned = !settings.capPinned;
        saveSettings();
        capPin.setAttribute('aria-pressed', String(settings.capPinned));
        capPin.dataset.tip = settings.capPinned ? 'Unpin' : 'Pin';
        syncCaption();
        capShow();
      };
      const capOff = iconButton('capoff', 'Turn the caption box off', 'Turn off   D', P.hide, { class: 'ib small' });
      capOff.onclick = () => toggleCaption(false);
      const capHead = el('div', { class: 'caphead' }, capPin, capOff, capAv, capUser);
      capText = el('p', { class: 'captext' });
      capText.addEventListener('scroll', () => capText.classList.toggle('long', capText.scrollTop + capText.clientHeight < capText.scrollHeight - 2));
      const capGrip = el('div', { class: 'capgrip', 'aria-hidden': 'true' }, svg('<path d="M19 11l-8 8M19 16l-3 3"/>'));
      capBox = el('div', { class: 'capbox', role: 'note', 'aria-label': 'Post text', hidden: '' }, capHead, capText, capGrip);
      capGroup = el('div', { class: 'capgroup', hidden: '' }, capBox);
      if (settings.capW) capBox.style.width = `${settings.capW}px`;
      if (settings.capH) capGroup.style.setProperty('--caph', `${settings.capH}px`);
      new ResizeObserver(() => placeCap()).observe(capGroup);
      // hovering wakes it dim, then bright after half a second
      capGroup.addEventListener('mouseenter', () => {
        clearTimeout(capTimer);
        if (!capGroup.classList.contains('faded') && !capGroup.classList.contains('dim')) return;
        capGroup.classList.remove('faded');
        capGroup.classList.add('dim');
        capTimer = setTimeout(() => capGroup.classList.remove('dim'), 1000);
      });
      capGroup.addEventListener('mouseleave', () => capRestSoon(1500));
      // drag from anywhere on the box; a short press still clicks links
      let capSt = null;
      // which edge of the box is under the pointer: 'l', 'r', 't', 'tl', 'tr' or ''
      const capEdge = (e) => {
        if (origin(e) instanceof Element && origin(e).closest('.capgrip')) return 'br';
        const b = capBox.getBoundingClientRect();
        if (capBox.hidden || e.clientY > b.bottom || e.clientY < b.top - 2 || e.clientX < b.left - 2 || e.clientX > b.right + 2) return '';
        const top = e.clientY - b.top < 6 ? 't' : '';
        const side = e.clientX - b.left < 8 ? 'l' : b.right - e.clientX < 8 ? 'r' : '';
        return top + side;
      };
      const CURSOR = { l: 'ew-resize', r: 'ew-resize', t: 'ns-resize', tl: 'nwse-resize', tr: 'nesw-resize', br: 'nwse-resize' };
      let capRs = null;
      capGroup.addEventListener('pointermove', (e) => { if (!capRs && !capSt) capBox.style.cursor = origin(e) instanceof Element && origin(e).closest('button, a') ? '' : CURSOR[capEdge(e)] ?? ''; });
      capGroup.addEventListener('pointerdown', (e) => {
        const t = origin(e);
        const edge = e.button === 0 && !(t instanceof Element && t.closest('button, a')) ? capEdge(e) : '';
        if (!edge) return;
        e.preventDefault();
        e.stopPropagation();
        capRs = { edge, x: e.clientX, y: e.clientY, r: capGroup.getBoundingClientRect(), w: capBox.offsetWidth, h: capText.offsetHeight, full: capGroup.classList.contains('full') };
        if (/[tb]/.test(edge)) { // a height drag sets the folded height
          capGroup.style.setProperty('--caph', `${capRs.h}px`);
          capGroup.classList.remove('short', 'full');
        }
        capGroup.classList.add('dragging');
      }, true);
      addEventListener('pointermove', (e) => {
        if (!capRs) return;
        if (!e.buttons) return capRsEnd();
        const { edge, r } = capRs;
        const dx = e.clientX - capRs.x;
        const dy = e.clientY - capRs.y;
        if (edge.includes('r')) capBox.style.width = `${clamp(capRs.w + dx, 180, innerWidth - r.left - 8)}px`;
        if (edge.includes('l')) {
          const w = clamp(capRs.w - dx, 180, r.right - 8);
          capBox.style.width = `${w}px`;
          capGroup.style.left = `${r.right - w}px`;
        }
        if (edge.includes('t')) {
          const h = clamp(capRs.h - dy, 40, r.bottom - 8 - (r.height - capRs.h));
          capGroup.style.setProperty('--caph', `${h}px`);
          capGroup.style.top = `${r.bottom - (r.height - capRs.h) - h}px`;
        }
        if (edge.includes('b')) {
          capGroup.style.setProperty('--caph', `${clamp(capRs.h + dy, 40, innerHeight - r.bottom - 8 + capRs.h)}px`);
          capGroup.style.top = `${r.top}px`;
        }
      }, true);
      function capRsEnd() {
        if (!capRs) return;
        const { edge, full } = capRs;
        capRs = null;
        capGroup.classList.remove('dragging');
        const open = full && !/[tb]/.test(edge); // ends folded or unfolded, never in between
        capGroup.classList.toggle('full', open);
        capGroup.classList.toggle('short', !open);
        capOpened = open;
        capDragEnd = performance.now();
        if (/[lr]/.test(edge)) settings.capW = capBox.offsetWidth;
        if (/[tb]/.test(edge)) settings.capH = parseFloat(capGroup.style.getPropertyValue('--caph')) || null;
        const r = capGroup.getBoundingClientRect();
        settings.capSpot = { x: (r.left + r.width / 2) / innerWidth, y: r.bottom / innerHeight };
        saveSettings();
        placeCap();
        capRestSoon(1500);
      }
      addEventListener('pointerup', capRsEnd, true);
      addEventListener('pointercancel', capRsEnd, true);
      addEventListener('blur', capRsEnd);
      // double-click an edge: back to automatic size
      capGroup.addEventListener('dblclick', (e) => {
        if (!capEdge(e)) return;
        settings.capW = settings.capH = null;
        saveSettings();
        capBox.style.width = '';
        capGroup.style.removeProperty('--caph');
        placeCap();
      });
      capGroup.addEventListener('pointerdown', (e) => {
        const t = origin(e);
        if (capRs || e.button !== 0 || !(t instanceof Element) || !t.closest('.caphead') || t.closest('button, a')) return;
        capSt = { id: e.pointerId, x: e.clientX, y: e.clientY, r: capGroup.getBoundingClientRect(), moved: false };
      });
      // on the window: a quick flick can leave the box before the drag starts
      addEventListener('pointermove', (e) => {
        if (!capSt) return;
        if (!e.buttons) return capEnd(); // the release went somewhere we didn't hear
        const dx = e.clientX - capSt.x;
        const dy = e.clientY - capSt.y;
        if (!capSt.moved) {
          if (Math.hypot(dx, dy) < 6) return;
          capSt.moved = true;
          capGroup.setPointerCapture(capSt.id);
          capGroup.classList.add('dragging');
        }
        const { r } = capSt;
        capGroup.style.left = `${clamp(r.left + dx, 8, innerWidth - r.width - 8)}px`;
        capGroup.style.top = `${clamp(r.top + dy, 8, innerHeight - r.height - 8)}px`;
      }, true);
      function capEnd() {
        const st = capSt;
        capSt = null;
        if (!st?.moved) return;
        capGroup.classList.remove('dragging');
        capDragEnd = performance.now(); // swallow the click that ends the drag
        const r = capGroup.getBoundingClientRect();
        settings.capSpot = { x: (r.left + r.width / 2) / innerWidth, y: r.bottom / innerHeight };
        saveSettings();
        placeCap();
        capRestSoon(1500);
      }
      capGroup.addEventListener('click', (e) => {
        const a = origin(e) instanceof Element && origin(e).closest('a[href]');
        if (!a || capDragged(e)) return;
        e.preventDefault();
        e.stopPropagation();
        if (new URL(a.href).origin === location.origin) window.open(a.href, '_blank', 'noopener'); // x.com links only
      });
      // a click on the box shows the whole text, a second click folds it
      // (not on its buttons or links, after a drag, or to end a text selection)
      capBox.addEventListener('click', (e) => {
        const t = origin(e);
        if (capDragged(e) || (t instanceof Element && t.closest('a[href], button, .capgrip'))) return;
        const sel = (root.getSelection ? root.getSelection() : getSelection())?.toString();
        if (sel) return;
        const full = !capGroup.classList.contains('full');
        capGroup.classList.toggle('full', full);
        capGroup.classList.toggle('short', !full);
        capOpened = full;
        capText.scrollTop = 0;
        fitCap();
      });
      let capDragEnd = -1e9;
      const capDragged = (e) => e.isTrusted && performance.now() - capDragEnd < 300; // the click that ends a drag or resize
      capGroup.addEventListener('dragstart', (e) => e.preventDefault()); // links and the avatar never start a native drag
      capGroup.addEventListener('click', (e) => { if (capDragged(e)) { e.preventDefault(); e.stopPropagation(); } }, true);
      addEventListener('pointerup', capEnd, true);
      addEventListener('pointercancel', capEnd, true);
      addEventListener('blur', capEnd);
      addEventListener('resize', placeCap);
      guide = el('div', { class: 'guide', hidden: '', 'aria-hidden': 'true' });
      tastePop = el('div', { class: 'pop panel tastebox', id: 'taste-console', role: 'dialog', 'aria-label': 'Algorithm manager', hidden: '', tabindex: '-1' });
      tastePop.addEventListener('wheel', wheelTaste, { passive: false });
      tastePop.addEventListener('pointerout', leaveWheelTaste);
      tastePop.addEventListener('pointerover', (event) => {
        if (wheelTasteTune && tagTuneKey(event.target) === wheelTasteTune) clearTimeout(wheelTasteClose);
      });
      tasteSettings = el('div', { class: 'pop panel taste-settings', id: 'taste-settings', role: 'dialog', 'aria-label': 'Algorithm manager settings', hidden: '' });
      // A click back in Taste closes the sibling panel after the clicked control can run.
      tastePop.addEventListener('click', (e) => {
        if (tasteSettings.hidden || e.target.closest('#taste-cog')) return;
        window.setTimeout(() => closeTasteSettings(false), 0);
      }, true);
      // quick reactions (Tailored, a click on the video)
      const qLike = iconButton('qlike', 'Like', 'Like on X', P.heart, { class: 'ib act like', 'aria-pressed': 'false' });
      qLike.onclick = () => { toggleAction('like'); quickDone(); };
      const qNudge = iconButton('qnudge', 'Nudge: a light like for Tailored (private, not a like on X)', 'Nudge · Tailored (Beta)', P.plus, { class: 'ib act nudge', 'aria-pressed': 'false' });
      qNudge.onclick = () => {
        tailored.nudge();
        syncActions();
        quickDone();
      };
      const qSuper = iconButton('qsuper', 'Super Like for Tailored (private, not sent to X)', 'Super Like · Tailored (Beta)   +', P.thumbUp, { class: 'ib act more', 'aria-pressed': 'false' });
      qSuper.append(svg(P.thumbUp, 'g2'));
      qSuper.onclick = () => { tailored.more(); quickDone(); };
      quick = el('div', { class: 'qpanel', role: 'toolbar', 'aria-label': 'Quick reactions', hidden: '' }, qLike, qNudge, qSuper);
      quick.addEventListener('pointerenter', () => clearTimeout(quickTimer));
      quick.addEventListener('pointerleave', () => quickLater(1800));
      syncQuick = () => {
        if (quick.hidden) return;
        const id = currentTweetId();
        if (id !== quickFor) return closeQuick();
        const a = actionState();
        qLike.setAttribute('aria-pressed', String(!!a.liked));
        qLike.setAttribute('aria-disabled', String(!a.canLike));
        qNudge.setAttribute('aria-pressed', String(tailored.isNudged(id)));
        qSuper.setAttribute('aria-pressed', String(tailored.isMarked(id)));
      };
      wrap.append(startBtn, seekBar, seekR, seekRR, capGroup, rail, pill, volPop, panel, tastePop, tasteSettings, help, guide, quick, toastEl, clipSource);
      syncTheme();
      syncVolume();
      syncPanel();
      wrap.classList.toggle('off', settings.off);
      syncLook();
      powerBtn.dataset.tip = settings.off ? 'Turn on?   Shift + X' : 'Controls off   Shift + X';

      // click outside closes menus
      addEventListener('pointerdown', (e) => {
        if (e.composedPath().includes(host) || !menus().some(([pop]) => pop && !pop.hidden)) return;
        closeAll(false);
        if (!inViewer()) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        eatClick = true;
        setTimeout(() => (eatClick = false), 1500); // in case no click follows
      }, true);
      addEventListener('resize', place);
      addEventListener('resize', () => placeSeek());

      const loop = () => {
        if (inViewer() && !document.hidden) syncProgress(); // the time keeps running while powered off
        syncGuide();
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
      return host;
    }

    function paintPalette(node, id) {
      const [, start, end] = Object.hasOwn(TOKENS.tastePalettes, id) ? TOKENS.tastePalettes[id] : TOKENS.tastePalettes.neon;
      node.style.setProperty('--taste-start', start);
      node.style.setProperty('--taste-end', end);
    }
    function syncTheme() {
      if (wrap && wrap.dataset.palette !== settings.tastePalette) {
        paintPalette(wrap, settings.tastePalette);
        wrap.dataset.palette = settings.tastePalette;
      }
      const theme = settings.look === 'minimal' ? 'dark' : settings.theme;
      const opacity = `${settings.glassOpacity}%`;
      if (wrap && wrap.style.getPropertyValue('--glass-opacity') !== opacity) wrap.style.setProperty('--glass-opacity', opacity);
      if (wrap && wrap.dataset.theme !== theme) wrap.dataset.theme = theme;
    }

    const TOAST_ICON = {
      repeat: P.repeat, brain: P.brain, bars: P.bars, speed: P.speed, text: P.text, power: P.power,
      related: P.related, creator: P.creator, line: P.line, bug: P.bug, end: P.autonext, loop: P.loop, eye: P.eye, speaker: P.speaker, muted: P.muted, tailored: P.tailored, more: P.thumbUp, less: P.thumbDown, download: P.download, search: P.search, wheel: P.wheel,
      warn: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5.5M12 16.5h.01"/>',
    };
    // Start button placement.
    let startFor = null;
    let startHide = 0;
    // X puts its own buttons on some players (Following, the menu, a badge):
    // the start button takes the top right corner, else the top left, else
    // sits just under what holds the right one. It never covers X's buttons.
    const X_HIT = 'a[href], button, [role="button"], [role="link"], [role="menu"], input';
    function xControlAt(x, y, w, h) {
      for (const [px, py] of [[x + 2, y + 2], [x + w - 2, y + 2], [x + 2, y + h - 2], [x + w - 2, y + h - 2], [x + w / 2, y + h / 2]]) {
        for (const n of document.elementsFromPoint(px, py)) {
          if (n === host) continue;
          if (n === startFor || n.contains(startFor)) break; // the player itself, or under it
          const c = n.closest(X_HIT);
          if (c && !c.contains(startFor)) return c.getBoundingClientRect();
        }
      }
      return null;
    }
    function placeStart() {
      if (!startFor?.isConnected) return hideStart();
      const r = startFor.getBoundingClientRect();
      if (r.bottom < 40 || r.top > innerHeight - 40 || !r.width) return hideStart();
      const w = 34;
      const h = 34;
      let y = r.top + 10;
      let left = false;
      const hit = xControlAt(r.right - 10 - w, y, w, h);
      if (hit && !xControlAt(r.left + 10, y, w, h)) left = true;
      else if (hit) y = Math.max(y, hit.bottom + 6);
      startBtn.classList.toggle('left', left); // the label opens toward the player
      startBtn.style.left = left ? `${clamp(r.left + 10, 8, innerWidth - 48)}px` : 'auto';
      startBtn.style.right = left ? 'auto' : `${clamp(innerWidth - r.right + 10, 8, innerWidth - 48)}px`;
      startBtn.style.top = `${clamp(y, 8, innerHeight - 40)}px`;
      if (y > r.bottom - h - 50) hideStart(); // no free spot on this player
    }
    let startRecheck = 0;
    function showStartOn(player) {
      clearTimeout(startHide);
      const fresh = startFor !== player;
      startFor = player;
      startBtn.classList.add('on');
      placeStart();
      // X fades its hover buttons in: look again once they are there
      if (fresh) { clearTimeout(startRecheck); startRecheck = setTimeout(() => { if (startFor === player) placeStart(); }, 350); }
    }
    function keepStart() { clearTimeout(startHide); }
    function hideStart() {
      clearTimeout(startHide);
      startFor = null;
      startBtn.classList.remove('on');
    }
    function hideStartSoon() {
      clearTimeout(startHide);
      startHide = setTimeout(hideStart, 400);
    }

    // Caption box: shown folded for each new video (a click unfolds it, another
    // folds it), then fades unless hovered or pinned. Off from the settings menu.
    let capFor = null;
    let capTimer;
    let capOpened = false; // the user clicked it open for this video
    // At rest: pinned dims (unless "stays bright"), unpinned fades out.
    function capRestSoon(ms) {
      clearTimeout(capTimer);
      capTimer = setTimeout(() => {
        if (capGroup.matches(':hover') || capGroup.classList.contains('dragging')) return;
        if (!capOpened && !capGroup.classList.contains('short')) { capGroup.classList.add('short'); fitCap(); } // folds once, then only a click opens it
        if (!settings.capPinned) capGroup.classList.replace('dim', 'faded') || capGroup.classList.add('faded');
        else capGroup.classList.toggle('dim', !settings.capBright);
      }, ms);
    }
    function capShow() {
      capGroup.classList.remove('faded', 'dim');
      capRestSoon(4000);
    }
    function toggleCaption(force) {
      settings.capOn = typeof force === 'boolean' ? force : !settings.capOn;
      saveSettings();
      syncPanel();
      capFor = null;
      syncCaption();
      toast(settings.capOn ? 'Caption box on' : 'Caption box off · D brings it back', '', 'text');
    }
    // Saved place (centre x, bottom y), else lower centre, clear of the
    // progress bar's hover time. Never on top of the controls.
    function placeCap() {
      if (!capGroup || capGroup.hidden || capGroup.classList.contains('dragging')) return;
      const w = capGroup.offsetWidth;
      const h = capGroup.offsetHeight;
      const maxLeft = Math.max(8, innerWidth - w - 8);
      const p = settings.capSpot ?? { x: 0.5, y: (innerHeight - 56) / innerHeight }; // lower centre, above the progress bar
      let left = clamp(p.x * innerWidth - w / 2, 8, maxLeft);
      const top = clamp(p.y * innerHeight - h, 8, Math.max(8, innerHeight - h - 8));
      for (const c of [rail, pill, drawerEl()]) {
        if (!c || c.hidden || (c === rail && c.classList.contains('tucked')) || !c.offsetWidth) continue;
        const r = c.getBoundingClientRect();
        if (left < r.right + 12 && left + w > r.left - 12 && top < r.bottom + 12 && top + h > r.top - 12) {
          left = clamp(r.left + r.width / 2 > left + w / 2 ? r.left - 12 - w : r.right + 12, 8, maxLeft);
        }
      }
      capGroup.style.left = `${left}px`;
      capGroup.style.top = `${top}px`;
    }
    // Emoji in the browser's own colour emoji font, nothing fetched. Firefox
    // ships Twemoji Mozilla, which has flags even on Windows.
    const EMOJI = (() => {
      try { return new RegExp('(\\p{RGI_Emoji})', 'v'); } catch { return /(\p{Regional_Indicator}{2}|\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?)*)/u; }
    })();
    const emojiNode = (e) => el('span', { class: 'emo' }, e);
    // The box hugs its text: folded, as wide as the lines that show, so a
    // long hidden paragraph never leaves blank space beside short ones.
    function fitCap() {
      if (!capBox || settings.capW) return;
      capBox.style.width = '';
      if (!capGroup.classList.contains('short')) return placeCap();
      const t = capText.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(capText);
      let right = 0;
      for (const r of range.getClientRects()) if (r.width && r.top < t.bottom - 4) right = Math.max(right, r.right);
      if (right) capBox.style.width = `${Math.ceil(right - capBox.getBoundingClientRect().left + 13)}px`;
      placeCap();
    }
    // Text with bold and italic, #hashtags and @users as links (opened in a new tab, so the feed stays).
    function fillCaption(runs) {
      capText.replaceChildren(...runs.map(({ text, b, i }) => {
        const nodes = text.split(/([#@][\p{L}\p{N}_]+)/u).flatMap((part, k) => {
          if (k % 2) {
            const href = part[0] === '#' ? `/hashtag/${encodeURIComponent(part.slice(1))}?src=hashtag_click` : `/${part.slice(1)}`;
            return [el('a', { href, target: '_blank', rel: 'noopener' }, part)];
          }
          return part.split(EMOJI).map((bit, j) => (j % 2 ? emojiNode(bit) : bit)).filter((x) => x !== '');
        });
        return b || i ? el(b ? 'b' : 'i', {}, ...(b && i ? [el('i', {}, ...nodes)] : nodes)) : el('span', {}, ...nodes);
      }));
    }
    // Shown once per video (again if its text arrives late), then rests.
    function syncCaption() {
      if (!capGroup) return;
      const id = currentTweetId();
      const show = settings.capOn && (settings.capPinned || !commentsOpen);
      const runs = show && id ? postRuns(id) : [];
      const text = runs.map((r) => r.text).join('');
      const key = `${id}|${show}|${!!text}`;
      if (key === capFor) return;
      capFor = key;
      capBox.hidden = !text;
      capGroup.hidden = !text;
      if (!text) return;
      {
        const { user, avatar } = postAuthor(id);
        capUser.textContent = user ? `@${user}` : '';
        if (user && /^\w{1,15}$/.test(user)) capUser.href = `/${user}`; else capUser.removeAttribute('href');
        const avOk = /^https:\/\/pbs\.twimg\.com\//.test(avatar); // X's own image server only
        capAv.hidden = !avOk;
        if (avOk && capAv.src !== avatar) capAv.src = avatar;
        fillCaption(runs);
        capGroup.classList.remove('full');
        capGroup.classList.add('short'); // folded on every clip until you unfold it
        fitCap();
        capOpened = false;
        capText.scrollTop = 0;
        capText.classList.toggle('long', capText.scrollHeight > capText.clientHeight + 2);
      }
      placeCap();
      capShow();
    }

    let sourcePost = null;
    let sourceTimer;
    function syncClipSource() {
      if (!clipSource) return;
      const id = settings.tips && live() && feedNow() === 'tailored' ? currentTweetId() : null;
      const picked = id && tailored.why?.get(id) === 'x' ? id : null;
      if (picked === sourcePost) return;
      sourcePost = picked;
      clearTimeout(sourceTimer);
      clipSource.hidden = !picked;
      if (picked) sourceTimer = setTimeout(() => { clipSource.hidden = true; }, 1800);
    }

    let toastTimer;
    let toastSeq = 0;
    const TOAST_MS = { near: 1400, show: 1800, out: 160 }; // visible next to its control / elsewhere; fade out (CSS .15 s)
    // The control a prompt belongs to: set by a click on our controls or by its key, used by the next prompt.
    // Quick reactions: open next to the click, above it when there is room.
    let quick = null;
    let quickFor = '';
    let quickTimer = 0;
    let quickWait = 0;
    let syncQuick = () => {};
    const quickOpen = () => !!quick && !quick.hidden;
    function closeQuick() {
      clearTimeout(quickTimer);
      clearTimeout(quickWait);
      if (quick) quick.hidden = true;
    }
    function quickLater(ms) { clearTimeout(quickTimer); quickTimer = setTimeout(closeQuick, ms); }
    function quickDone() { syncQuick(); setTimeout(syncQuick, 250); quickLater(1100); }
    let quickShut = -Infinity;
    function quickAt(x, y, clicks) {
      clearTimeout(quickWait);
      if (performance.now() - quickShut < 500) return; // this click just put it away
      if (clicks > 1 || !quick) return closeQuick(); // a double click is not a request
      quickWait = setTimeout(() => {
        if (!live() || feedNow() !== 'tailored') return;
        quickFor = currentTweetId();
        if (!quickFor) return;
        tailored.init();
        quick.hidden = false;
        syncQuick();
        const w = quick.offsetWidth;
        const h = quick.offsetHeight;
        const top = y - h - 14 >= 8 ? y - h - 14 : y + 14;
        quick.style.left = `${clamp(x - w / 2, 8, innerWidth - w - 8)}px`;
        quick.style.top = `${clamp(top, 8, innerHeight - h - 8)}px`;
        pressLog('quick reactions', 'click');
        quickLater(4000);
      }, 240);
    }
    // a press anywhere else puts it away
    addEventListener('pointerdown', (e) => { if (quickOpen() && !e.composedPath().includes(quick)) { closeQuick(); quickShut = performance.now(); } }, true);
    let toastNear = null;
    const noteControl = (b) => { toastNear = b ? { el: b, at: performance.now() } : null; };
    function showToast(text, icon, downloadPostUrl, resolution) {
      if (!toastEl) return;
      const parts = [el('span', {}, text)];
      if (icon === 'tailored' || icon === 'more') parts.unshift(tbadge()); // private Tailored feedback, never an action on X
      else if (TOAST_ICON[icon]) parts.unshift(svg(TOAST_ICON[icon], icon));
      // link: a post URL (DownloadHelper handoff) or { href, label }
      if (downloadPostUrl) parts.push(el('a', { href: downloadPostUrl.href ?? downloadPostUrl, target: '_blank', rel: 'noopener noreferrer' }, downloadPostUrl.label ?? 'Open for DownloadHelper'));
      toastEl.classList.toggle('download-handoff', !!downloadPostUrl);
      if (resolution) {
        toastEl.dataset.resolution = resolution;
      } else delete toastEl.dataset.resolution;
      toastEl.replaceChildren(...parts);
      const seq = ++toastSeq; // one at a time: a newer message replaces it, an older timer never hides it
      toastEl.classList.remove('out');
      toastEl.hidden = false;
      toastEl.getAnimations().forEach((a) => { a.currentTime = 0; });
      if (resolution) toastEl.getAnimations().forEach((animation) => { animation.currentTime = 0; });
      wrap.classList.add('toasting');
      // Where a prompt shows (DESIGN.md → Prompts): next to the control that
      // made it (a click, or its key) on the side facing the video; for the
      // seek buttons just above the progress bar; else beside the controls in
      // the feed, above the start button outside it.
      const anchor = inViewer() ? shown() : startBtn?.classList.contains('on') ? startBtn : null;
      const a = anchor && !anchor.hidden ? anchor.getBoundingClientRect() : null;
      const near = toastNear && performance.now() - toastNear.at < 1200 && inViewer() ? toastNear.el : null;
      toastNear = null;
      if (near?.closest?.('.seekctl')) placeSeek(); // a label that just changed width moves the group first
      const nearBox = near?.isConnected && near.getClientRects().length && !near.closest('[hidden]') ? near.getBoundingClientRect() : null;
      toastEl.classList.toggle('near', !!nearBox && !downloadPostUrl); // next to its control: tip-sized
      const w = toastEl.offsetWidth;
      const h = toastEl.offsetHeight;
      let left = innerWidth / 2 - w / 2;
      let top = 18;
      if (nearBox && tastePop?.contains(near)) { // in the Algorithm manager: just under the control
        left = nearBox.left + nearBox.width / 2 - w / 2;
        top = nearBox.bottom + 8;
      } else if (nearBox && near.closest('.qpanel, .seekctl')) { // right above its button, centred on it
        const q = near.closest('.qpanel, .seekctl').getBoundingClientRect();
        left = nearBox.left + nearBox.width / 2 - w / 2;
        top = q.top - h - 6;
        const cx = nearBox.left + nearBox.width / 2;
        requestAnimationFrame(() => { // re-centred once laid out (an icon or font can change its width)
          if (seq !== toastSeq || toastEl.hidden) return;
          const w2 = toastEl.offsetWidth;
          toastEl.style.left = `${clamp(cx - w2 / 2, 8, innerWidth - w2 - 8)}px`;
          toastEl.style.top = `${clamp(q.top - toastEl.offsetHeight - 6, 8, innerHeight - toastEl.offsetHeight - 8)}px`;
        });
      } else if (nearBox && near.closest('.seek')) {
        const bar = seekBar.querySelector('.track').getBoundingClientRect();
        left = bar.left + bar.width / 2 - w / 2;
        top = bar.top - h - 14;
      } else if (nearBox && a) {
        const right = a.left + a.width / 2 > innerWidth / 2;
        left = right ? nearBox.left - w - 10 : nearBox.right + 10;
        top = nearBox.top + nearBox.height / 2 - h / 2;
      } else if (a && inViewer()) {
        const right = a.left + a.width / 2 > innerWidth / 2;
        const play = icon === 'speed' && playBtn?.getClientRects().length ? playBtn.getBoundingClientRect() : null;
        const gap = play ? 7 : 10;
        left = right ? a.left - w - gap : a.right + gap;
        const row = play ?? a;
        top = row.top + row.height / 2 - h / 2;
      } else if (a) {
        left = a.right - w;
        top = a.top - h - 10;
      }
      // resolution: lower center, clear of the seek bar
      if (resolution) {
        left = innerWidth / 2 - w / 2;
        top = innerHeight - h - 56;
      }
      toastEl.style.left = `${clamp(left, 8, innerWidth - w - 8)}px`;
      toastEl.style.top = `${clamp(top, 8, innerHeight - h - 8)}px`;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => hideToast(seq), downloadPostUrl ? 12000 : nearBox ? TOAST_MS.near : TOAST_MS.show);
    }
    function hideToast(seq = toastSeq) {
      if (seq !== toastSeq) return;
      clearTimeout(toastTimer);
      toastEl.classList.add('out');
      toastTimer = setTimeout(() => { if (seq !== toastSeq) return; toastEl.hidden = true; wrap.classList.remove('toasting'); }, TOAST_MS.out);
    }
    function dismissHandoff(e) {
      if (!toastEl?.classList.contains('download-handoff') || toastEl.hidden || toastEl.classList.contains('out')) return;
      if (e.composedPath().includes(toastEl)) return;
      hideToast();
    }

    // A key's control on the controls, for where its prompt shows.
    function keyControl(k) {
      const map = { o: loopBtn, n: autoBtn, l: likeBtn, b: markBtn, r: rtBtn, t: talkBtn, Space: playBtn, '+': moreBtn, '=': moreBtn, '-': lessBtn, '_': lessBtn, e: tuckBtn, i: cogBtn,
        c: seg?.querySelector('[data-mode="creator"]'), a: seg?.querySelector('[data-mode="tailored"]') };
      return map[k] ?? null;
    }
    // What you can see change after a press (for the Debug log's "no visible change").
    function stateSig() {
      const v = inViewer() ? currentVideo() : null;
      const feed = inViewer() ? feedEl() : null;
      const pressed = wrap ? [...wrap.querySelectorAll('[aria-pressed], [aria-checked], [aria-expanded]')].map((b) => `${b.getAttribute('aria-pressed') ?? ''}${b.getAttribute('aria-checked') ?? ''}${b.getAttribute('aria-expanded') ?? ''}`).join('') : '';
      const shownNow = wrap ? [...wrap.children].map((c) => (c.hidden ? 0 : 1)).join('') : '';
      return JSON.stringify([location.pathname, feed ? Math.round(feed.scrollTop / (feed.clientHeight || innerHeight)) : -1, v ? [v.paused, v.paused ? Math.round(v.currentTime) : 0, v.loop] : 0, settings, pressed, shownNow, rail?.className]);
    }

    return {
      build,
      syncResolution,
      introGuide,
      showToast,
      noteControl,
      keyControl,
      quickAt,
      quickOpen,
      noteTaste: () => noteControl(tastePop?.querySelector('.trk[aria-label="Your taste or surprises"]') ?? null),
      closeQuick,
      syncQuick: () => syncQuick(),
      stateSig,
      dismissHandoff,
      syncCaption,
      toggleCaption,
      syncPower() {
        if (!wrap) return;
        wrap.classList.toggle('off', settings.off);
        pill.classList.remove('near');
        // turning off: the power button blinks four times where it parks, then goes dark
        clearTimeout(pill.blinkTimer);
        pill.classList.toggle('blink', settings.off);
        if (settings.off) pill.blinkTimer = setTimeout(() => pill.classList.remove('blink'), 3600);
        powerBtn.setAttribute('aria-label', settings.off ? 'Turn the controls on' : 'Turn the controls off');
        powerBtn.dataset.tip = settings.off ? 'Turn on?   Shift + X' : 'Controls off   Shift + X';
        place();
      },
      syncPlay,
      syncEnd(changed) {
        if (!endsGroup) return;
        endsGroup.dataset.on = endAction();
        for (const [b, on] of [[loopBtn, settings.loop], [autoBtn, !settings.loop]]) {
          b.setAttribute('aria-checked', String(on));
          b.tabIndex = on ? 0 : -1;
          b.classList.remove('pop');
          if (changed && on) { void b.offsetWidth; b.classList.add('pop'); } // one short beat on the new pick
        }
      },
      syncVolume,
      syncPanel,
      syncQuality,
      syncCollapsed,
      syncProgress,
      syncFeed,
      syncClipSource,
      pulseTailored,
      noteDot,
      refreshTaste, editingTaste, closeTopMenu,
      syncActions,
      syncComments: () => talkBtn?.setAttribute('aria-pressed', String(commentsOpen)),
      placeCap,
      syncTheme,
      pulse,
      toggle,
      closeAll,
      // onboarding: our shadow layer, the real controls its tour points at, and help to return to
      layer: () => wrap,
      anchor(name) {
        if (!rail || rail.hidden) return null;
        if (name === 'feed') return seg;
        if (name === 'taste') return tasteBtn.hidden ? null : tasteBtn;
        if (name === 'settings') return cogBtn;
        if (name === 'feedButton') return seg.querySelector('[aria-checked="true"]') ?? seg.querySelector('button');
        if (name === 'feedButton:tailored') return settings.collapsed && !revealed ? null : seg.querySelector('[data-mode="tailored"]');
        return null;
      },
      showTaste(on) { if (tasteShown !== on) { tasteShown = on; syncFeed(); } },
      reveal(on) { // (time asleep: see setIdle)
        if (revealed === on || !rail) return;
        revealed = on;
        syncCollapsed();
        if (on) { rail.classList.remove('idle'); pill.classList.remove('idle'); }
      },
      endIntro() { introUntil = 0; clearTimeout(introTimer); },
      openHelp(focusId) {
        if (help.hidden) openMenu(help, null);
        help.querySelector(`#${focusId}`)?.focus({ preventScroll: true });
      },
      nearControls: (x, y) => (settings.tucked ? nearBox(pill, x, y) : nearBox(rail, x, y) || nearBox(pill, x, y)) || [seekBar, seekR, seekRR].some((b) => nearBox(b, x, y)),
      anyOpen: () => !!panel && menus().some(([pop]) => !pop.hidden),
      owns: (n) => !!root && n instanceof Node && root.contains(n), // events on window have no node
      nudgeStart() {
        startBtn?.classList.remove('nudge');
        void startBtn?.offsetWidth;
        startBtn?.classList.add('nudge');
      },
      setMode(viewer) {
        if (!host) return;
        const was = !startBtn.hidden;
        startBtn.hidden = viewer;
        if (was === viewer) {
          if (!viewer) { closeAll(false); capGroup.hidden = true; capFor = null; }
          else hideStart();
          lastActions = '';
          syncCollapsed();
        }
      },
      // fade when idle, unless paused or a menu is open
      setIdle(idle) {
        const on = idle && !settings.off && !ui.anyOpen() && !wrap?.classList.contains('paused') && !touring() && !onboard.blocking();
        rail?.classList.toggle('idle', on);
        pill?.classList.toggle('idle', on);
        wrap?.classList.toggle('idle', on); // the progress bar and its controls sleep too
        // the time stays dim, then goes too after 5 s without you
        clearTimeout(sleepTimer);
        if (!on) { rail?.classList.remove('asleep'); pill?.classList.remove('asleep'); }
        else sleepTimer = setTimeout(() => { rail?.classList.add('asleep'); pill?.classList.add('asleep'); }, 5000);
      },
    };
  })();

  // Show a toast; `detail` also goes to the console. `icon` is a TOAST_ICON key.
  function toast(text, detail, icon) {
    if (detail) warn(text, '-', detail);
    ui.showToast(text, icon ?? (detail ? 'warn' : ''));
  }

  // Onboarding (docs/ONBOARDING.md): on the first active viewer entry, choose a
  // feed, then an optional three-step tour of the controls. Help replays both.
  // Completion lives in its own x.com localStorage key, per browser profile:
  // { version: 1, feedChosen: true, tour: 'completed' | 'skipped' | 'pending' }.
  // Anything else (missing, corrupt, unreadable) means not done yet.
  // <onboarding>
  const ONBOARD_KEY = 'x-vibe-scroll:onboarding';
  const ONBOARD_TOURS = ['completed', 'skipped', 'pending'];
  function onboardParse(raw) {
    try {
      const r = JSON.parse(raw);
      if (r?.version === 1 && r.feedChosen === true) return { feedChosen: true, tour: ONBOARD_TOURS.includes(r.tour) ? r.tour : 'pending' };
    } catch { /* corrupt: not done */ }
    return { feedChosen: false, tour: 'pending' };
  }
  // The lifecycle, free of the DOM: idle → choosing → selecting → touring(step) → idle.
  // A run is 'auto' (first entry), 'choose' (Help: chooser only) or 'replay'
  // (Help: chooser and tour). Every run has a token; a callback from an older
  // run (closed, powered off, left the viewer, replaced) is ignored.
  function createOnboarding(env) {
    let state = 'idle';
    let run = null;
    let token = 0;
    let rec = env.load();
    let shownThisVisit = false; // the automatic chooser comes at most once per viewer visit
    let before = null; // the record Help's next-start switch replaced
    const save = (patch) => { rec = { ...rec, ...patch }; env.save(rec); }; // the memory copy holds if storage fails
    function begin(kind) {
      run = { kind, token: ++token, step: -1 };
      state = 'choosing';
      env.show(run);
      return true;
    }
    function end(why) {
      const r = run;
      state = 'idle';
      run = null;
      token++;
      env.hide(r, why);
    }
    const ob = {
      get state() { return state; },
      get run() { return run; },
      record: () => ({ ...rec }),
      blocking: () => state !== 'idle',
      // Each tick while the viewer is on: open the chooser if no feed was ever chosen here.
      auto() {
        if (state !== 'idle' || shownThisVisit || rec.feedChosen) return false;
        const now = env.load(); // another tab may have finished it
        if (now.feedChosen) { rec = now; return false; }
        shownThisVisit = true;
        return begin('auto');
      },
      leftViewer() {
        shownThisVisit = false;
        if (state !== 'idle') end('exit');
      },
      open(kind) {
        if (state !== 'idle') end('replaced');
        return begin(kind);
      },
      // quiet: chosen without the tour (a click outside the first-run chooser takes Algorithmic)
      async choose(mode, quiet = false) {
        if (state !== 'choosing' || !env.canChoose(mode)) return false; // one transition per choice
        state = 'selecting';
        const t = run.token;
        env.busy(true);
        let ok = false;
        try { ok = await env.switchFeed(mode); } catch { ok = false; }
        if (t !== token) return false;
        env.busy(false);
        if (!ok) { state = 'choosing'; env.failed(); return false; }
        save({ feedChosen: true, ...(run.kind === 'auto' && { tour: quiet ? 'skipped' : 'pending' }) });
        if (run.kind === 'choose' || quiet) { end('chosen'); return true; }
        state = 'touring';
        run.step = 0;
        env.step(run);
        return true;
      },
      // A click outside the chooser: first run goes ahead with Algorithmic; from Help it returns there.
      outside() {
        if (state !== 'choosing') return false;
        if (run.kind === 'auto') return ob.choose('related', true);
        end('dismissed');
        return true;
      },
      // "No controller": counts as chosen (no tour), then the controls power off.
      plain() {
        if (state !== 'choosing') return false;
        save({ feedChosen: true, ...(run.kind === 'auto' && { tour: 'skipped' }) });
        end('plain');
        env.plain();
        return true;
      },
      next() {
        if (state !== 'touring') return;
        if (run.step >= 2) return ob.done();
        run.step++;
        env.step(run);
      },
      done() { if (state === 'touring') { save({ tour: 'completed' }); end('toured'); } },
      skip() { if (state === 'touring') { if (run.kind === 'auto') save({ tour: 'skipped' }); end('skipped'); } }, // Return from a replay keeps the earlier status
      // Escape or Close: the chooser leaves without a choice; the tour is skipped.
      dismiss() {
        if (state === 'choosing') end('dismissed');
        else ob.skip();
      },
      cancel(why) { if (state !== 'idle') end(why); },
      // Help's "Onboarding on next start": on forgets completion (the chooser comes back at the
      // next viewer entry, not now); off puts back what this page had, if a feed was ever chosen.
      nextStart(on) {
        if (on && rec.feedChosen) { before = rec; rec = { feedChosen: false, tour: 'pending' }; env.clear(); shownThisVisit = true; }
        else if (!on && !rec.feedChosen && before) { rec = before; before = null; env.save(rec); }
        return !rec.feedChosen;
      },
      // Another tab wrote the key: a finished record suppresses a pending automatic opening.
      storage() {
        const now = env.load();
        if (now.feedChosen) rec = { ...rec, ...now };
      },
    };
    return ob;
  }
  // </onboarding>

  // The chooser and tour on screen: a layer in our shadow root that owns
  // input, focus and playback while it is open.
  const onboardView = (() => {
    let layer, card, call, ring, err, exitBtn, creatorNa, callCount, callTitle, callBody, callWhere, callFoot, skipBtn, nextBtn;
    const choices = {};
    let held = null; // { clip, playing } while onboarding holds playback
    let inertWas = null; // #react-root's inert before we set it
    let backTo = ''; // the Help row that started a replay
    let placeKey = '';
    let pressAt = null; // where a press on the backdrop started
    const el = (tag, attrs = {}, ...children) => {
      const n = document.createElement(tag);
      for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
      n.append(...children);
      return n;
    };
    const STEPS = [
      () => ({ anchor: 'feed', title: 'Change your feed', body: 'Switch feeds anytime here.', where: 'The feed switch is at the top of the controls.' }),
      () => ({
        anchor: 'taste', hot: true, title: 'Algorithm manager',
        body: `Your feed’s control room: steer your taste, discovery and filters.${feedNow() === 'tailored' ? '' : ' It appears when you switch to Tailored.'}`,
        where: 'Algorithm manager sits under the feed switch, in the Tailored feed.',
      }),
      () => ({
        anchor: 'settings', title: 'Settings and help',
        body: `Change appearance and controls here. Open Help & shortcuts here anytime.${settings.shortcuts ? ' Press H for Help.' : ''}`,
        where: 'Controls → Settings (cog) → Help & shortcuts.',
        foot: 'Start it again anytime: Help & shortcuts → Start onboarding.',
      }),
    ];
    const reactRoot = () => document.getElementById('react-root');
    const shadow = () => layer?.getRootNode();
    const box = () => (onboard.state === 'touring' ? call : card);
    const focusables = () => [...box().querySelectorAll('button:not([disabled])')];
    const isInside = (e) => !!layer && e.composedPath().includes(layer);

    function build() {
      const choice = (mode, icon, name, desc, ...extra) => {
        const nameId = `ob-n-${mode}`;
        const ids = [`ob-d-${mode}`, ...extra.map((x) => x.id)].join(' ');
        const b = el('button', { type: 'button', class: 'ob-choice', 'data-mode': mode, 'aria-labelledby': nameId, 'aria-describedby': ids },
          mode === 'tailored' ? tbadge() : svg(icon),
          el('span', { class: 'ob-txt' }, el('span', { class: 'ob-name', id: nameId }, ...name), el('span', { class: 'ob-desc', id: `ob-d-${mode}` }, desc), ...extra));
        b.onclick = () => onboard.choose(mode);
        choices[mode] = b;
        return b;
      };
      creatorNa = el('span', { class: 'ob-note', id: 'ob-na', hidden: '' }, 'Not available: this video’s creator wasn’t found.');
      // not a feed: the controls go off and X's own viewer is left as it is
      const plainBtn = el('button', { type: 'button', class: 'ob-choice warn', 'data-mode': 'plain', 'aria-labelledby': 'ob-n-plain', 'aria-describedby': 'ob-d-plain' },
        svg(P.power), el('span', { class: 'ob-txt' }, el('span', { class: 'ob-name', id: 'ob-n-plain' }, 'No controller'), el('span', { class: 'ob-desc', id: 'ob-d-plain' }, 'Just the normal X feed.')));
      plainBtn.onclick = () => onboard.plain();
      choices.plain = plainBtn;
      err = el('p', { class: 'ob-err', role: 'alert', hidden: '' });
      exitBtn = el('button', { type: 'button', class: 'ob-exit' });
      exitBtn.onclick = () => onboard.dismiss();
      card = el('div', { class: 'ob-card', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'ob-title', 'aria-describedby': 'ob-intro', tabindex: '-1' },
        el('h2', { id: 'ob-title' }, 'Choose your feed'),
        el('p', { id: 'ob-intro' }, 'Start with a feed. You can change it anytime using the feed switch.'),
        choice('related', P.related, ['Algorithmic'], 'X’s own recommendations for the video you opened.'),
        choice('tailored', P.chili, ['Tailored', el('span', { class: 'ob-beta' }, svg(P.stars), 'Beta')], 'Your own algorithm, tuned by what you like.',
          el('span', { class: 'ob-note', id: 'ob-private' }, 'Ranked in your browser. Finds more by searching X with your account.')),
        choice('creator', P.creator, ['Creator'], 'Videos from the current creator until the feed ends, then back to Algorithmic.', creatorNa),
        plainBtn,
        err, exitBtn);
      callCount = el('div', { class: 'ob-count' });
      callTitle = el('h3', { id: 'ob-ct' });
      callBody = el('p', { id: 'ob-cb' });
      callWhere = el('p', { class: 'ob-where', hidden: '' });
      callFoot = el('p', { class: 'ob-foot', hidden: '' });
      skipBtn = el('button', { type: 'button', class: 'ob-act' }, 'Skip tour');
      skipBtn.onclick = () => onboard.skip();
      nextBtn = el('button', { type: 'button', class: 'ob-act primary' }, 'Next');
      nextBtn.onclick = () => onboard.next();
      call = el('div', { class: 'ob-call', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'ob-ct', 'aria-describedby': 'ob-cb', tabindex: '-1', hidden: '' },
        callCount, callTitle, callBody, callWhere, callFoot, el('div', { class: 'ob-actions' }, skipBtn, nextBtn));
      ring = el('div', { class: 'ob-ring', 'aria-hidden': 'true', hidden: '' });
      layer = el('div', { class: 'ob', hidden: '' }, el('div', { class: 'ob-scrim' }), ring, card, call);
      addEventListener('resize', () => { placeKey = ''; sync(); });
    }
    function syncCreator() {
      const ok = !!currentPost();
      choices.creator.disabled = !ok;
      creatorNa.hidden = ok;
    }
    // Hold playback: pause now, and every feed video X tries to start meanwhile.
    function pauseFeed() { for (const v of feedVideos()) if (!v.paused) v.pause(); }
    function holdPlay(e) {
      if (onboard.blocking() && e.target instanceof HTMLVideoElement && feedEl()?.contains(e.target)) e.target.pause();
    }
    function show(run) {
      if (!layer) build();
      const wrapEl = ui.layer();
      if (!wrapEl) return;
      if (layer.parentNode !== wrapEl) wrapEl.append(layer);
      const v = currentVideo();
      held = { clip: currentTweetId(), playing: run.kind === 'auto' || !!(v && !v.paused) }; // on entry X autoplays: that is the intent
      pauseFeed();
      backTo = run.kind === 'auto' ? '' : 'ob-start';
      ui.endIntro();
      ui.closeAll(false);
      const rr = reactRoot();
      if (rr && inertWas === null) { inertWas = rr.hasAttribute('inert'); rr.inert = true; }
      layer.classList.add('choosing');
      ring.hidden = call.hidden = true;
      card.hidden = false;
      err.hidden = true;
      busy(false);
      exitBtn.textContent = run.kind === 'auto' ? 'Close Scroll mode' : 'Return to Help';
      skipBtn.textContent = run.kind === 'auto' ? 'Skip tour' : 'Return';
      syncCreator();
      layer.hidden = false;
      card.scrollTop = 0;
      card.focus({ preventScroll: true });
    }
    function busy(on) {
      for (const b of Object.values(choices)) b.toggleAttribute('aria-busy', on);
      layer?.classList.toggle('busy', on);
    }
    function failed() {
      err.textContent = 'Couldn’t switch to that feed. Try again.';
      err.hidden = false;
      syncCreator();
    }
    function step(run) {
      const s = STEPS[run.step]();
      layer.classList.remove('choosing');
      card.hidden = true;
      call.hidden = false;
      ui.reveal(true);
      ui.showTaste(s.anchor === 'taste');
      callCount.textContent = `${run.step + 1} of ${STEPS.length}`;
      callTitle.textContent = s.title;
      callBody.textContent = s.body;
      callWhere.textContent = s.where;
      callFoot.textContent = s.foot ?? '';
      callFoot.hidden = !s.foot;
      nextBtn.textContent = run.step === STEPS.length - 1 ? 'Done' : 'Next';
      call.dataset.anchor = s.anchor;
      call.classList.toggle('hot', !!s.hot);
      ring.classList.toggle('hot', !!s.hot);
      const [, start, end] = TOKENS.tastePalettes[settings.tastePalette] ?? TOKENS.tastePalettes.neon; // the palette you picked in Algorithm manager
      call.style.setProperty('--taste-start', start);
      call.style.setProperty('--taste-end', end);
      placeKey = '';
      place();
      nextBtn.focus({ preventScroll: true });
    }
    // The callout sits beside its control, on the open side; with no control to
    // point at, it goes to the middle and names where the control is.
    function place() {
      if (call.hidden) return;
      const target = ui.anchor(call.dataset.anchor);
      const r = target?.offsetWidth ? target.getBoundingClientRect() : null;
      const key = r ? `${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.width)},${innerWidth},${innerHeight}` : `c${innerWidth},${innerHeight}`;
      if (key === placeKey) return;
      placeKey = key;
      const w = call.offsetWidth;
      const h = call.offsetHeight;
      const right = r && r.left + r.width / 2 < innerWidth / 2;
      const x = r && (right ? r.right + 14 : r.left - 14 - w);
      const fits = r && x >= 8 && x + w <= innerWidth - 8;
      call.classList.toggle('center', !fits);
      callWhere.hidden = !!fits;
      ring.hidden = !fits;
      if (!fits) { call.style.left = call.style.top = ''; return; }
      call.style.left = `${x}px`;
      call.style.top = `${clamp(r.top + r.height / 2 - h / 2, 8, Math.max(8, innerHeight - h - 8))}px`;
      const pad = 4;
      Object.assign(ring.style, { left: `${r.left - pad}px`, top: `${r.top - pad}px`, width: `${r.width + pad * 2}px`, height: `${r.height + pad * 2}px` });
    }
    function hide(run, why) {
      if (!layer) return;
      layer.hidden = true;
      layer.classList.remove('choosing', 'busy');
      ui.reveal(false);
      ui.showTaste(false);
      const rr = reactRoot();
      if (rr && inertWas !== null) { rr.inert = inertWas; inertWas = null; }
      const h = held;
      held = null;
      if (why === 'replaced' || why === 'exit' || why === 'power') return;
      if (why === 'dismissed') {
        if (run?.kind === 'auto') return close(); // leave the viewer; the chooser comes back next time
        return ui.openHelp(backTo);
      }
      if (run?.kind === 'replay' && (why === 'skipped' || why === 'toured')) return ui.openHelp(backTo); // Return / Done: back where it started
      // chosen, toured or skipped: carry on watching, focus on the feed switch
      if (h?.playing && live() && currentTweetId() === h.clip) {
        const v = currentVideo();
        const vids = slideOf(v)?.querySelectorAll('video');
        for (const x of vids?.length ? vids : [v]) x?.play().catch(() => {});
      }
      ui.anchor('feedButton')?.focus({ preventScroll: true });
    }
    // Called each tick: keep the video held, the creator choice current and the callout placed.
    function sync() {
      if (!onboard.blocking()) return;
      pauseFeed();
      if (onboard.state === 'choosing') syncCreator();
      if (onboard.state === 'touring') place();
    }
    function moveFocus(d) {
      const list = focusables();
      if (!list.length) return box().focus({ preventScroll: true });
      const i = list.indexOf(shadow()?.activeElement);
      list[i < 0 ? (d > 0 ? 0 : list.length - 1) : (i + d + list.length) % list.length].focus({ preventScroll: true });
    }
    // Registered before every other listener (see the top of the script).
    function guard(e) {
      if (!onboard.blocking()) return;
      const inside = isInside(e);
      if (e.type === 'focusin') {
        if (!inside) box().focus({ preventScroll: true });
        return;
      }
      if (e.type === 'keyup' || e.type === 'keypress') return e.stopImmediatePropagation(); // Space still clicks the focused button
      if (e.type === 'keydown') {
        e.stopImmediatePropagation();
        const t = e.composedPath()[0];
        if (e.key === 'Escape') { e.preventDefault(); if (!e.repeat) onboard.dismiss(); return; }
        if (e.key === 'Tab') { e.preventDefault(); return moveFocus(e.shiftKey ? -1 : 1); }
        if (inside && (e.key === 'Enter' || e.key === ' ') && t instanceof Element && t.closest('button')) return; // activates it
        if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !e.altKey) { e.preventDefault(); return moveFocus(e.key === 'ArrowDown' ? 1 : -1); }
        if (!e.ctrlKey && !e.metaKey && !e.altKey && typeof e.key === 'string' && (e.key.length === 1 || /^(Arrow|Page|Home|End|Enter)/.test(e.key))) e.preventDefault();
        return;
      }
      if (e.type === 'wheel') {
        e.stopImmediatePropagation();
        const t = e.composedPath()[0];
        if (!(inside && t instanceof Element && t.closest('.ob-card, .ob-call'))) e.preventDefault(); // only our own box scrolls
        return;
      }
      if (inside) {
        // pointer and clicks reach our buttons; a press on the empty backdrop never takes focus away
        const onBox = e.composedPath().some((n) => n === card || n === call);
        if ((e.type === 'pointerdown' || e.type === 'mousedown') && !onBox) e.preventDefault();
        if (e.type === 'pointerdown') pressAt = onBox ? null : [e.clientX, e.clientY];
        // a plain click on the backdrop (not the end of a drag) answers the chooser
        if (e.type === 'click' && !onBox && e.button === 0 && pressAt && Math.hypot(e.clientX - pressAt[0], e.clientY - pressAt[1]) < 8 && onboard.state === 'choosing') onboard.outside();
        return;
      }
      if (e.cancelable) e.preventDefault();
      e.stopImmediatePropagation();
    }
    return { show, hide, step, busy, failed, sync, guard, holdPlay };
  })();

  let installReady = !nativeDownloads;
  const onboard = createOnboarding({
    load() {
      if (!installReady) return onboardParse(null);
      try { return onboardParse(localStorage.getItem(ONBOARD_KEY)); } catch { return onboardParse(null); }
    },
    clear() {
      try { localStorage.removeItem(ONBOARD_KEY); } catch { /* storage unavailable */ }
    },
    save(r) {
      try { localStorage.setItem(ONBOARD_KEY, JSON.stringify({ version: 1, feedChosen: r.feedChosen, tour: r.tour })); } catch { /* storage unavailable: kept for this page */ }
    },
    canChoose: (mode) => FEEDS.includes(mode) && (mode !== 'creator' || !!currentPost()),
    // The feed switch's own path; a feed change hops through the post, so wait for it to land.
    switchFeed: (mode) => new Promise((resolve) => {
      if (!switchFeed(mode)) return resolve(false);
      setTimeout(() => resolve(true), hopping() ? 200 : 0);
    }),
    show: (run) => onboardView.show(run),
    hide: (run, why) => onboardView.hide(run, why),
    step: (run) => onboardView.step(run),
    busy: (on) => onboardView.busy(on),
    failed: () => onboardView.failed(),
    plain() {
      if (feedNow() !== 'related') switchFeed('related');
      setPower(false);
    },
  });
  if (nativeDownloads) {
    window.addEventListener('xvs:onboarding-ready', () => {
      installReady = true;
      onboard.storage();
    }, { once: true });
    window.dispatchEvent(new Event('xvs:onboarding-check'));
  }
  addEventListener('storage', (e) => { if (e.key === ONBOARD_KEY || e.key === null) onboard.storage(); });

  // Controls fade after 2.2 s without input.
  let idleTimer;
  function wake() {
    ui.setIdle(false);
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => ui.setIdle(true), 2200);
  }
  // Like the power button: out of sight, faint once the mouse comes near,
  // lit under it. Moving elsewhere on the video leaves them asleep.
  addEventListener('pointermove', (e) => {
    if (!live()) return;
    if (ui.nearControls(e.clientX, e.clientY)) return wake();
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => ui.setIdle(true), 500);
  }, { passive: true });

  // Viewer check: which layout X serves on each visit to the viewer. A layout
  // this version doesn't know is reported once per page, instead of a control
  // failing later with a vaguer message.
  // <viewer-check>
  function viewerLayout(find, feeds) {
    for (const [name, sel] of Object.entries(feeds)) if (find(sel)) return name;
    return 'unknown';
  }
  function createViewerCheck({ find, feeds, partial = {}, now, report, grace = 5000 }) {
    let start = null;
    let done = false;
    const told = new Set();
    const tell = (layout) => { if (!told.has(layout)) { told.add(layout); report(layout); } };
    return {
      layout: 'unknown',
      tick(inViewer) {
        if (!inViewer) { start = null; done = false; return; }
        if (done) return;
        if (start === null) start = now();
        this.layout = viewerLayout(find, feeds);
        if (this.layout !== 'unknown') {
          done = true;
          if (partial[this.layout]) tell(this.layout);
        } else if (now() - start >= grace) { // X had time to draw the feed
          done = true;
          tell('unknown');
        }
      },
    };
  }
  // </viewer-check>
  const viewerCheck = createViewerCheck({
    find: (sel) => document.querySelector(sel),
    feeds: X.feeds,
    partial: PARTIAL_LAYOUTS,
    now: () => Date.now(),
    report: (layout) => {
      debugLog('viewer layout', layout);
      if (layout === 'unknown') toast('X changed its video viewer; controls may not work until an update', `no known feed (${X.feed})`);
      else toast(PARTIAL_LAYOUTS[layout], `viewer layout: ${layout}`);
    },
  });

  // Help → Debug: a snapshot of states and counts, then the scrubbed log
  // (debugLog). Built only when you open it; it never leaves the page unless
  // you copy or save it.
  function debugReport() {
    const ua = navigator.userAgent;
    const browser = (ua.match(/(Firefox|Edg|OPR|Chrome|Safari)\/(\d+)/) ?? []).slice(1).join(' ') || 'other';
    const os = /Windows/.test(ua) ? 'Windows' : /Mac OS/.test(ua) ? 'macOS' : /Android/.test(ua) ? 'Android' : /Linux/.test(ua) ? 'Linux' : 'other';
    const feed = inViewer() ? feedEl() : null;
    const v = inViewer() ? currentVideo() : null;
    const keep = ['look', 'theme', 'size', 'feed', 'loop', 'autoAdvance', 'seekStep', 'seekbar', 'collapsed', 'tucked', 'off', 'shortcuts', 'tips', 'download', 'skipRepeats', 'speed', 'quality', 'capOn', 'xOverlay', 'learnReplies'];
    const t = tailored.ready ? tailored : null;
    const preset = t && (t.activeProfile === BRANCH || TASTE_PRESETS.some((p) => p.name === t.activeProfile));
    const lines = [
      `X Vibe Scroll ${VERSION} · ${nativeDownloads ? 'extension' : 'userscript'} · ${browser} · ${os} · window ${innerWidth}×${innerHeight} · dpr ${devicePixelRatio}`,
      `viewer: ${inViewer() ? `yes · layout ${viewerCheck.layout} · mode ${urlMode()} · feed ${feed ? 'found' : 'missing'} · X pager ${feed && xPager(feed) ? 'yes' : 'no'} · videos ${feedVideos().length}` : 'no'}`,
      `video: ${v ? `${v.paused ? 'paused' : 'playing'} · ${isFinite(v.duration) ? Math.round(v.duration) : '?'} s · at ${Math.round(v.currentTime)} s · loop ${v.loop} · ready ${v.readyState}` : 'none'}`,
      `settings: ${JSON.stringify(Object.fromEntries(keep.map((k) => [k, settings[k]])))}`,
      `tailored: ${t ? `pool ${t.pool.size} · tags ${t.typed.length} · less ${t.lessWords.length} · hidden ${t.profile.hidden.size} · profiles ${savedProfiles().length} · active ${t.activeProfile ? (preset ? t.activeProfile : 'own') : 'none'}` : 'not started'}`,
      `log (last ${debugLines.length}, newest last):`,
    ];
    return [...lines.map(debugScrub), ...debugLines].join('\n');
  }

  // Main loop: show / hide the UI and restore X on exit.
  let wasInViewer = inViewer();
  let restoreTimer;
  let ticks = 0;
  // Blank video watch: the clip on screen hidden by a style, or playing but
  // stuck without frames. Logged once per clip; a stuck clip gets one nudge
  // (a seek to where it is), which makes the player load again.
  const vw = { v: null, t: -1, since: 0, said: '' };
  function videoWatch(v) {
    if (!v) return;
    const now = performance.now();
    if (vw.v !== v) Object.assign(vw, { v, t: v.currentTime, since: now, said: '' });
    if (v.paused || Math.abs(v.currentTime - vw.t) > 0.01) { vw.t = v.currentTime; vw.since = now; }
    const hidden = typeof v.checkVisibility === 'function' && !v.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    if (hidden && !vw.said.includes('h')) {
      vw.said += 'h';
      let n = v;
      while (n && n !== document.body && getComputedStyle(n).visibility !== 'hidden' && getComputedStyle(n).opacity !== '0' && getComputedStyle(n).display !== 'none') n = n.parentElement;
      debugLog('video hidden', n ? `${n.tagName.toLowerCase()}${n.dataset?.testid ? ` ${n.dataset.testid.replace(/\d+/g, '#')}` : ''}` : '?', { guard: guardEl.isConnected, stealth: !!stealthEl?.isConnected });
    }
    if (!v.paused && now - vw.since > 4000 && v.currentTime < (v.duration || Infinity) - 1 && !vw.said.includes('s')) {
      vw.said += 's';
      debugLog('video stuck', { at: Math.round(v.currentTime * 10) / 10, ready: v.readyState, net: v.networkState, buffered: v.buffered.length });
      try { v.currentTime = v.currentTime; } catch { /* not seekable yet */ }
    }
  }
  function tick() {
    if (hopping()) return;
    const now = inViewer();
    ui.setMode(now);
    viewerCheck.tick(now && !settings.off);
    syncLoop(); // our end action while the controls are on; X's loop back otherwise
    tailored.watch(); // finalize after SPA exit and power-off too
    if (ticks++ % 8 === 0) ui.syncTheme();
    if (now && !settings.off) {
      if (repeats.check()) {
        tailored.newVisit(); // a Super Like charges again on each visit
        ui.closeQuick();
        applyQuality(currentVideo());
        keepXUiHidden();
        tailored.skipHidden();
        ui.refreshTaste(); // an open Taste box follows the clip on screen
      }
      if (ticks % 4 === 0) videoWatch(currentVideo());
      if (settings.autoAdvance) checkCreatorEnd(); // Loop or stop: a creator feed's last clip stays
      ui.syncQuality();
      ui.syncPlay();
      ui.syncActions();
      ui.syncQuick();
      ui.syncFeed();
      ui.syncCaption();
      captionsOff();
    }
    ui.syncClipSource();
    ui.syncResolution();
    if (now) syncComments();
    if (now && !settings.off && installReady) onboard.auto(); // first active entry: choose a feed (the wheel guide waits)
    else if (!now && wasInViewer) onboard.leftViewer();
    if (now && !wasInViewer) { if (!settings.off) keepXUiHidden(); wake(); if (!onboard.blocking()) ui.introGuide(); toggleComments(false); }
    onboardView.sync();
    if (wasInViewer && !now) {
      xUiGuard(false);
      // Left the feed: refresh the width now and while X re-lays out the page.
      refreshDimensions();
      for (const ms of [120, 400, 900]) setTimeout(() => { if (!inViewer() && !hopping()) refreshDimensions(); }, ms);
      // Restore screen.width, switches and removed posts.
      clearTimeout(restoreTimer);
      restoreTimer = setTimeout(() => {
        if (inViewer() || hopping()) return;
        width.off();
        const state = getState();
        try { flags.restore(state?.featureSwitch); } catch (e) { warn('Could not put the feed switch back:', e.message); }
        const tweets = state?.entities?.tweets?.entities;
        for (const f of forgotten) if (tweets && !tweets[f.id]) tweets[f.id] = f.entity;
        forgotten = [];
        refreshDimensions();
      }, 1000);
    }
    wasInViewer = now;
  }

  // One failing step must not stop the loop; each error is logged once.
  const tickErrors = new Set();
  function safeTick() {
    try { tick(); } catch (e) {
      if (!tickErrors.has(e.message)) { tickErrors.add(e.message); warn('Tick failed:', e); }
    }
  }
  function mount() {
    const host = ui.build();
    document.body.append(host);
    safeTick();
    setInterval(() => {
      if (!host.isConnected) document.body?.append(host); // put back if the page drops it
      safeTick();
    }, 250);
    if (lateFeed) reopenLateFeed();
  }
  if (document.body) mount();
  else addEventListener('DOMContentLoaded', mount, { once: true });
})();
