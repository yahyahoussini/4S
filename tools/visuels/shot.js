// Screenshots a local HTML page (served from this folder) with a transparent background.
// usage: node shot.js <page.html> <out.png> <w> <h> [scale]
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const [pageName, out, w, h, scale = '2'] = process.argv.slice(2);
const root = __dirname;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg' };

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
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +scale });
  await page.goto(`http://127.0.0.1:${port}/${pageName}`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out, omitBackground: true });
  await browser.close();
  server.close();
  console.log('saved', out);
});
