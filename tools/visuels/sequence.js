// Rend la séquence d'images jouée au défilement sur l'accueil (voir src/components/hero-sequence.tsx).
// usage: node sequence.js <dossier de sortie> <vue: wide|tall> <largeur> <hauteur> <nombre d'images> ["paramètres"]
//        node sequence.js --frame <fichier.png> <vue> <largeur> <hauteur> <t entre 0 et 1> ["paramètres"]
// Les modules three peuvent être à côté de ce script, à la racine du dépôt, ou désignés par THREE_MODULES.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const single = args[0] === '--frame';
if (single) args.shift();
const [out, view, w, h, count, query = ''] = args;
const root = __dirname;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };

function findModules() {
  if (process.env.THREE_MODULES) return process.env.THREE_MODULES;
  for (let d = root; ; d = path.dirname(d)) {
    if (fs.existsSync(path.join(d, 'node_modules', 'three'))) return path.join(d, 'node_modules');
    if (path.dirname(d) === d) return null;
  }
}
const modules = findModules();
const sharpPath = (() => { for (let d = root; ; d = path.dirname(d)) { const p = path.join(d, 'node_modules', 'sharp'); if (fs.existsSync(p)) return p; if (path.dirname(d) === d) return null; } })();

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
  await page.goto(`http://127.0.0.1:${port}/scene.html?seq=1&view=${view}&w=${w}&h=${h}&${query}`);
  await page.waitForFunction('typeof window.renderAt === "function"', null, { timeout: 120000 });
  const canvas = page.locator('canvas');
  if (single) {
    await page.evaluate((t) => window.renderAt(t), +count);
    if (out.endsWith('.webp')) await require(sharpPath)(await canvas.screenshot()).webp({ quality: +(process.env.QUALITY || 70), effort: 6 }).toFile(out);
    else await canvas.screenshot({ path: out });
    console.log('saved', out);
  } else {
    const sharp = require(sharpPath);
    fs.mkdirSync(out, { recursive: true });
    const n = +count;
    let bytes = 0;
    for (let i = 0; i < n; i++) {
      await page.evaluate((t) => window.renderAt(t), i / (n - 1));
      const png = await canvas.screenshot();
      const file = path.join(out, String(i).padStart(2, '0') + '.webp');
      await sharp(png).webp({ quality: +(process.env.QUALITY || 70), effort: 6 }).toFile(file);
      bytes += fs.statSync(file).size;
    }
    console.log(`saved ${n} frames in ${out} (${Math.round(bytes / 1024)} kB)`);
  }
  await browser.close();
  server.close();
});
