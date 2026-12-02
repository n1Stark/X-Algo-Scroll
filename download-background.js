// The privileged download is restricted to direct X-hosted video files.
const extensionApi = globalThis.browser ?? chrome;
const pendingTabs = new Set();
const lastDownload = new Map();

function downloadRequest(message, sender) {
  if (message?.type !== 'xvs:download' || sender.id !== extensionApi.runtime.id ||
      !Number.isInteger(sender.tab?.id) || sender.frameId !== 0 ||
      // Chromium keeps the URL from before X's in-page navigation, so only the
      // origin is checked here; download-controls.js checks the viewer path.
      !/^https:\/\/x\.com\//i.test(sender.url ?? '') ||
      typeof message.id !== 'string' || !/^\d{1,25}$/.test(message.id) ||
      typeof message.url !== 'string' || message.url.length > 2048) return null;
  try {
    const url = new URL(message.url);
    if (url.origin !== 'https://video.twimg.com' || url.username || url.password || url.hash ||
        !/^\/(?:ext_tw_video|amplify_video|tweet_video)\/\d+\/[\w/-]+\.mp4$/.test(url.pathname)) return null;
    return { url: url.href, filename: `x-${message.id}.mp4`, conflictAction: 'uniquify', saveAs: false };
  } catch { return null; }
}

extensionApi.runtime.onMessage.addListener((message, sender, respond) => {
  if (message?.type !== 'xvs:download') return false;
  const options = downloadRequest(message, sender);
  const tab = sender.tab?.id;
  const now = Date.now();
  if (!options || pendingTabs.has(tab) || now - (lastDownload.get(tab) ?? 0) < 500) {
    respond({ started: false });
    return false;
  }
  pendingTabs.add(tab);
  lastDownload.set(tab, now);
  const finish = (id) => {
    pendingTabs.delete(tab);
    respond({ started: Number.isInteger(id) });
  };
  try {
    if (globalThis.browser) extensionApi.downloads.download(options).then(finish, () => finish());
    else extensionApi.downloads.download(options, (id) => {
      finish(extensionApi.runtime.lastError ? undefined : id);
    });
  } catch { finish(); }
  return true;
});
extensionApi.tabs.onRemoved.addListener((tab) => lastDownload.delete(tab));
