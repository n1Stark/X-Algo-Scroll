// Same benchmark in headless Chromium (Playwright): node eval/bench-browser.js
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('about:blank');
  for (const f of ['features', 'profile', 'rank', 'compose']) await page.addScriptTag({ path: path.join(__dirname, `../reco/${f}.js`) });
  await page.addScriptTag({ path: path.join(__dirname, 'bench.js') });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('HeapProfiler.collectGarbage');
  const before = (await cdp.send('Runtime.getHeapUsage')).usedSize;
  const res = await page.evaluate(() => {
    window.keep = xvsBench({ features: XVSFeatures, profile: XVSProfile, rank: XVSRank, compose: XVSCompose });
    return window.keep;
  });
  await cdp.send('HeapProfiler.collectGarbage');
  res.heapAfterGcMB = +(((await cdp.send('Runtime.getHeapUsage')).usedSize - before) / 1048576).toFixed(2);
  console.log(JSON.stringify(res, (k, v) => (typeof v === 'number' ? +v.toFixed(3) : v), 1));
  await browser.close();
})();
