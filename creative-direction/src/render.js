// Renders every .frame in frames.html to ../frames/<id>.png at exact pixel size.
// Usage: node render.js [frames.html] [outDir]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const src = path.resolve(__dirname, process.argv[2] || 'frames.html');
  const out = path.resolve(__dirname, process.argv[3] || '../frames');
  require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1400, height: 2100 }, deviceScaleFactor: 1 });
  p.on('console', m => console.log('console:', m.text()));
  p.on('pageerror', e => console.log('pageerror:', e.message));
  await p.goto('file://' + src, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  const fonts = await p.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight));
  console.log('fonts loaded:', [...new Set(fonts)].join(', '));
  const ids = await p.$$eval('section.frame[id]', els => els.map(e => e.id));
  for (const id of ids) {
    await p.locator('#' + id).screenshot({ path: path.join(out, id + '.png') });
    console.log('rendered', id);
  }
  await b.close();
})();
