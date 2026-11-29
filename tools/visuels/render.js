// Renders scene.html with headless Chromium (software WebGL) and saves a PNG.
// usage: node render.js <out.png> <w> <h> "<query>"
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const [out, w, h, query = ''] = process.argv.slice(2);
const root = __dirname;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };

// node_modules may sit next to this script or in a parent folder (the repository root).
function findModules() {
  for (let d = root; ; d = path.dirname(d)) {
    if (fs.existsSync(path.join(d, 'node_modules', 'three'))) return path.join(d, 'node_modules');
    if (path.dirname(d) === d) return null;
  }
}
const modules = findModules();

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  const base = url.startsWith('/node_modules/') && modules ? path.dirname(modules) : root;
  const p = path.join(base, url);
  if (!p.startsWith(base) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});

server.listen(0, '127.0.0.1', async () => {
  const port = server.address().port;
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'] });
  const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
  page.on('console', (m) => { if (m.type() === 'error') console.log('console error:', m.text()); });
  page.on('pageerror', (e) => console.log('page error:', e.message));
  await page.goto(`http://127.0.0.1:${port}/scene.html?w=${w}&h=${h}&${query}`);
  await page.waitForFunction('window.__done === true', null, { timeout: 120000 });
  await page.locator('canvas').screenshot(out.endsWith('.jpg') ? { path: out, type: 'jpeg', quality: 88 } : { path: out });
  await browser.close();
  server.close();
  console.log('saved', out);
});
