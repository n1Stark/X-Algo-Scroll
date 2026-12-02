// Isolated world. The page can supply media metadata, but only a trusted
// gesture on a visible download control can send a request to the background.
(() => {
  'use strict';
  const runtime = (globalThis.browser ?? chrome).runtime;
  let pending = false;
  let lastWheel = -Infinity;
  async function onGesture(event) {
    if (!event.isTrusted || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey ||
        !/^\/\w+\/status\/\d+\/mediaViewer\/?$/i.test(location.pathname)) return;
    const wheel = event.type === 'wheel';
    if (wheel ? Math.abs(event.deltaY) <= Math.abs(event.deltaX) : event.button !== 0) return;
    const path = event.composedPath();
    const host = document.getElementById('x-scroll-mode');
    if (!host?.shadowRoot || !path.includes(host) || !path.includes(host.shadowRoot)) return;
    const button = host.shadowRoot.querySelector(wheel ? '.rail #more' : '.rail #download');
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
    pending = true;
    let started = false;
    try {
      const { url, id } = JSON.parse(data);
      const message = { type: 'xvs:download', url, id };
      const result = globalThis.browser ? await runtime.sendMessage(message) :
        await new Promise((resolve) => runtime.sendMessage(message, (reply) => resolve(runtime.lastError ? null : reply)));
      started = result?.started === true;
    } catch { /* extension reload or a rejected request */ }
    finally {
      pending = false;
      button.dispatchEvent(new CustomEvent('xvs:download-result', { detail: started ? 'started' : 'failed' }));
    }
  }
  window.addEventListener('click', onGesture, true);
  window.addEventListener('wheel', onGesture, { capture: true, passive: false });
})();
