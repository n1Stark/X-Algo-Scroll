// ==UserScript==
// @name         X Vibe Scroll Downloader
// @namespace    https://github.com/n1Stark/x-vibe-scroll
// @version      1.0.0
// @description  Optional add-on for X Vibe Scroll (Browser): hands clip downloads to the browser's download manager, without a size limit.
// @author       n1Stark
// @license      MIT
// @homepageURL  https://github.com/n1Stark/x-vibe-scroll
// @updateURL    https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/x-vibe-scroll-downloader.user.js
// @downloadURL  https://cdn.jsdelivr.net/gh/n1Stark/x-vibe-scroll@main/x-vibe-scroll-downloader.user.js
// @match        https://x.com/*
// @grant        GM_download
// @run-at       document-start
// @noframes
// ==/UserScript==

// Kept separate so the main script stays @grant none and runs in the page.
// Only a trusted click on the rail's Download button (or wheel down on Super
// Like) starts a download, and only of a direct video.twimg.com MP4 that
// X Vibe Scroll names for the clip on screen. Nothing else is read or sent.
(function () {
  'use strict';
  if (typeof GM_download !== 'function') return;

  function downloadUrl(raw) {
    if (typeof raw !== 'string' || raw.length > 2048) return '';
    try {
      const url = new URL(raw);
      if (url.origin === 'https://video.twimg.com' && !url.username && !url.password && !url.hash &&
          /^\/(?:ext_tw_video|amplify_video|tweet_video)\/\d+\/[\w/-]+\.mp4$/.test(url.pathname)) return url.href;
    } catch { /* the player can expose a blob or an empty source */ }
    return '';
  }
  function installManagerDownloads(managerDownload) {
    let pending = false;
    let lastWheel = -Infinity;
    function gesture(event) {
      if (!event.isTrusted || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey ||
          !/^\/\w+\/status\/\d+\/mediaViewer\/?$/i.test(location.pathname)) return;
      const wheel = event.type === 'wheel';
      if (wheel ? Math.abs(event.deltaY) <= Math.abs(event.deltaX) : event.button !== 0) return;
      const host = document.getElementById('x-scroll-mode');
      const root = host?.shadowRoot;
      const path = event.composedPath();
      // the extension has its own downloader
      if (!root || !path.includes(root) || host.hasAttribute('data-native-downloads')) return;
      const button = root.querySelector(wheel ? '.rail #more' : '.rail #download');
      if (!button || button.hidden || button.disabled || !path.includes(button) || !button.getClientRects().length) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (wheel) {
        const now = performance.now();
        const newGesture = now - lastWheel >= 180;
        lastWheel = now;
        if (!newGesture || event.deltaY < 0) return;
      }
      if (pending) return;
      button.removeAttribute('data-xvs-download');
      button.dispatchEvent(new CustomEvent('xvs:download-request'));
      const data = button.getAttribute('data-xvs-download');
      button.removeAttribute('data-xvs-download');
      if (!data || data.length > 2300) return;
      let request;
      try { request = JSON.parse(data); } catch { return; }
      const url = downloadUrl(request?.url);
      const id = new URLSearchParams(location.search).get('currentTweet') ?? location.pathname.split('/')[3];
      if (!url || !/^\d{1,25}$/.test(id) || request.id !== id) return;
      pending = true;
      startManagedDownload(managerDownload, url, id, (result) => {
        pending = false;
        button.dispatchEvent(new CustomEvent('xvs:download-result', { detail: result }));
      });
    }
    window.addEventListener('click', gesture, true);
    window.addEventListener('wheel', gesture, { capture: true, passive: false });
  }

  function startManagedDownload(download, url, id, notify) {
    let reported = false;
    const report = (result) => {
      if (reported) return;
      reported = true;
      notify(result);
    };
    try {
      download({
        url, name: `x-${id}.mp4`, anonymous: true, saveAs: false,
        onprogress: (event) => { if (event?.loaded > 0) report('started'); },
        onload: () => report('started'),
        onerror: ({ error } = {}) => report(['not_enabled', 'not_permitted', 'not_whitelisted', 'not_supported'].includes(error) ? 'unavailable' : 'failed'),
        ontimeout: () => report('failed'),
      });
    } catch { report('unavailable'); }
  }

  const mark = () => document.documentElement?.setAttribute('data-xvs-downloader', '');
  mark();
  document.addEventListener('DOMContentLoaded', mark, { once: true });
  installManagerDownloads(GM_download);
})();
