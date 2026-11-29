// Compose l'image de partage du site (1200 × 630), affichée par LinkedIn, WhatsApp, etc.
// usage, depuis tools/visuels : node partage.js
// Sortie : public/partage-4s.jpg. Dépendance : playwright (voir README.md).
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const repo = path.join(__dirname, '..', '..');
const dataUri = (file, type) => `data:${type};base64,${fs.readFileSync(path.join(repo, file)).toString('base64')}`;

const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<style>
  @font-face { font-family: Archivo; font-weight: 100 900; src: url(${dataUri('src/fonts/archivo-latin-wght-normal.woff2', 'font/woff2')}) format('woff2'); }
  @font-face { font-family: Mono; font-weight: 100 800; src: url(${dataUri('src/fonts/jetbrains-mono-latin-wght-normal.woff2', 'font/woff2')}) format('woff2'); }
  html, body { margin: 0; }
  body { width: 1200px; height: 630px; position: relative; overflow: hidden; background: #f4f1ea; color: #1b1d20; font-family: Archivo, Arial, sans-serif; }
  .photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: right 58%; }
  .scrim { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(244,241,234,.96) 0%, rgba(244,241,234,.78) 36%, rgba(244,241,234,0) 60%); }
  .content { position: absolute; left: 72px; top: 64px; width: 520px; display: flex; flex-direction: column; gap: 30px; }
  .logo { width: 330px; height: auto; }
  .marker { display: flex; align-items: center; gap: 12px; font-family: Mono, monospace; font-size: 17px; font-weight: 500; letter-spacing: .1em; text-transform: uppercase; color: #4a4f56; }
  .marker::before { content: ""; width: 13px; height: 13px; background: #e8590c; }
  h1 { margin: 0; font-size: 54px; font-weight: 800; line-height: 1.04; letter-spacing: -0.025em; }
  .trades { position: absolute; left: 72px; bottom: 52px; font-family: Mono, monospace; font-size: 17px; font-weight: 500; letter-spacing: .06em; color: #1b1d20; }
  .fascia { position: absolute; left: 0; right: 0; bottom: 0; height: 22px; background: linear-gradient(to bottom, #e8590c 0 5px, #1b1d20 5px 22px); }
  .nowrap { white-space: nowrap; }
</style>
</head>
<body>
  <img class="photo" src="${dataUri('src/assets/visuels/auvent-large.jpg', 'image/jpeg')}" alt="">
  <div class="scrim"></div>
  <div class="content">
    <img class="logo" src="${dataUri('src/assets/marque/logo-4s.png', 'image/png')}" alt="">
    <div class="marker">Casablanca · Maroc</div>
    <h1>Construction et aménagement de <span class="nowrap">stations-service</span> au Maroc</h1>
  </div>
  <div class="trades">Études · Génie civil · Charpente métallique · Tuyauterie</div>
  <div class="fascia"></div>
</body>
</html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const out = path.join(repo, 'public', 'partage-4s.jpg');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await page.screenshot({ path: out, type: 'jpeg', quality: 88 });
  await browser.close();
  console.log('saved', path.relative(repo, out));
})();
