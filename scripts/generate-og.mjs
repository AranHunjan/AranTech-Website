/**
 * Generates social share images (public/og/*.png) and PNG icons.
 *
 *   node scripts/generate-og.mjs
 *
 * Needs Playwright with Chromium available (npx playwright install chromium).
 * Re-run after changing service names or headlines.
 */
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const font = (p) => readFileSync(join(root, 'node_modules', p)).toString('base64');
const sans = font('@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2');
const serif = font('@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2');
const mono = font('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2');

// Read service data without a TS toolchain: pull slug/name/headline out of the source.
const src = readFileSync(join(root, 'src/data/services.ts'), 'utf8');
const services = [...src.matchAll(/slug: '([^']+)',\s*index: '(\d+)',\s*name: '([^']+)',\s*headline: '([^']+)'/g)].map(
  ([, slug, index, name, headline]) => ({ slug, index, name, headline }),
);

const logo = readFileSync(join(root, 'public/favicon.svg'), 'utf8');

const palettes = {
  ember: ['#f6a273', '#cf3d1f', '#ff4d6d', '#ffc46b', '#1f33cf', '#7b93ff'],
  dusk: ['#ffc2a6', '#e2557b', '#ff7a3d', '#ffd66e', '#16205c', '#4563ff'],
  sea: ['#b9e2da', '#2b6f8f', '#ffd36b', '#ff7a3d', '#0c2a74', '#36d1bd'],
  citrus: ['#f8dc8f', '#e7843a', '#ff5a5a', '#ffb24a', '#0d5566', '#3cc8b0'],
};

const wallpaper = (p) => `
<svg class="wp" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient>
    <linearGradient id="r1" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="${p[2]}"/><stop offset="1" stop-color="${p[3]}"/></linearGradient>
    <linearGradient id="r2" x1="0" y1=".2" x2="1" y2="0"><stop offset="0" stop-color="${p[4]}"/><stop offset="1" stop-color="${p[5]}"/></linearGradient>
    <filter id="s" filterUnits="userSpaceOnUse" x="-400" y="-400" width="2400" height="1700"><feGaussianBlur stdDeviation="46"/></filter>
    <filter id="h" filterUnits="userSpaceOnUse" x="-400" y="-400" width="2400" height="1700"><feGaussianBlur stdDeviation="14"/></filter>
  </defs>
  <rect width="1600" height="900" fill="url(#b)"/>
  <path filter="url(#s)" d="M-160 700 C 260 430 560 940 980 640 S 1560 300 1820 520" stroke="url(#r1)" stroke-width="300" fill="none"/>
  <path filter="url(#s)" d="M-220 210 C 220 40 520 470 930 260 S 1480 40 1820 250" stroke="url(#r2)" stroke-width="210" fill="none" opacity=".95"/>
  <path filter="url(#h)" d="M-220 150 C 220 -20 520 410 930 200 S 1480 -20 1820 190" stroke="#fff" stroke-width="18" fill="none" opacity=".45"/>
</svg>`;

const page = ({ kicker, title, palette }) => `<!doctype html><html><head><style>
@font-face{font-family:S;src:url(data:font/woff2;base64,${sans}) format('woff2');font-weight:100 900}
@font-face{font-family:N;src:url(data:font/woff2;base64,${serif}) format('woff2');font-style:italic}
@font-face{font-family:M;src:url(data:font/woff2;base64,${mono}) format('woff2')}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:S;color:#0d0e10;position:relative;background:#e9774a}
.wp{position:absolute;inset:-6%;width:112%;height:112%}
.grain{position:absolute;inset:0;opacity:.5;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.panel{position:absolute;left:56px;top:56px;right:56px;bottom:56px;border-radius:36px;padding:56px 60px;display:flex;flex-direction:column;justify-content:space-between;
background:rgba(255,255,255,.4);backdrop-filter:blur(26px) saturate(180%);
box-shadow:inset 0 1px .5px rgba(255,255,255,.8),inset 0 -1px .5px rgba(255,255,255,.25),0 30px 80px -30px rgba(60,20,5,.45)}
.top{display:flex;align-items:center;gap:14px;font-weight:650;font-size:30px;letter-spacing:-.03em}
.top svg{width:42px;height:42px}
.k{margin-left:auto;font-family:M;font-size:18px;font-weight:400;letter-spacing:0;color:#33353a}
h1{font-size:${title.length > 46 ? 64 : 76}px;line-height:.98;letter-spacing:-.045em;font-weight:620;max-width:960px;text-wrap:balance}
h1 em{font-family:N;font-weight:400;font-style:italic;letter-spacing:-.02em;color:#8f2a0b}
</style></head><body>${wallpaper(palette)}<div class="grain"></div>
<div class="panel"><div class="top">${logo}<span>AranTech</span><span class="k">${kicker}</span></div><h1>${title}</h1></div>
</body></html>`;

const jobs = [
  { file: 'default', kicker: 'AI automation · CRM · ERP · Web · Video', title: 'Your business runs on <em>copy‑paste.</em> Let’s fix that.', palette: palettes.ember },
  ...services.map((s, i) => ({
    file: s.slug,
    kicker: `Service ${s.index} · ${s.name}`,
    title: s.headline,
    palette: Object.values(palettes)[i % 4],
  })),
];

mkdirSync(join(root, 'public/og'), { recursive: true });
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const job of jobs) {
  await tab.setContent(page(job), { waitUntil: 'load' });
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: join(root, 'public/og', `${job.file}.jpg`), type: 'jpeg', quality: 86 });
  console.log('og/', job.file);
}

// PNG icons from the SVG mark
for (const [size, name] of [[32, 'favicon-32.png'], [180, 'apple-touch-icon.png'], [512, 'icon-512.png']]) {
  const icon = await browser.newPage({ viewport: { width: size, height: size } });
  const pad = name === 'apple-touch-icon.png' ? 0 : 0;
  await icon.setContent(`<html><body style="margin:0;background:${name === 'apple-touch-icon.png' ? '#0d0e10' : 'transparent'}">${logo.replace('<svg ', `<svg width="${size - pad * 2}" height="${size - pad * 2}" style="display:block;margin:${pad}px" `)}</body></html>`);
  await icon.screenshot({ path: join(root, 'public', name), omitBackground: name !== 'apple-touch-icon.png' });
  await icon.close();
  console.log(name);
}
await browser.close();
