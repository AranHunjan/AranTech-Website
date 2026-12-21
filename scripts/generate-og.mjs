/**
 * Generates social share images (public/og/*.png) and PNG icons.
 *
 *   node scripts/generate-og.mjs
 *
 * Needs Playwright with Chromium available (npx playwright install chromium).
 * Re-run after changing service or industry names or headlines.
 * ONLY=industry- node scripts/generate-og.mjs   regenerates just those images.
 * ONLY=icons node scripts/generate-og.mjs        regenerates just the favicons and app icons.
 */
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const font = (p) => readFileSync(join(root, 'node_modules', p)).toString('base64');
const sans = font('@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2');
const mono = font('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2');

// Read service data without a TS toolchain: pull slug/name/headline out of the source.
const src = readFileSync(join(root, 'src/data/services.ts'), 'utf8');
const services = src
  .split(/\n  \{\n/)
  .map((block) => {
    const get = (k) => block.match(new RegExp(`(?:^|\\n)\\s*${k}: '([^']+)'`))?.[1];
    return { slug: get('slug'), index: get('index'), name: get('name'), headline: get('headline') };
  })
  .filter((s) => s.slug && s.index && s.headline);

const industrySrc = readFileSync(join(root, 'src/data/industries.ts'), 'utf8');
const industries = industrySrc
  .split(/\n  \{\n/)
  .map((block) => {
    const get = (k) => block.match(new RegExp(`(?:^|\\n)\\s*${k}: '([^']+)'`))?.[1];
    return { slug: get('slug'), short: get('short'), headline: get('headline') };
  })
  .filter((s) => s.slug && s.short && s.headline);

const logo = readFileSync(join(root, 'public/favicon.svg'), 'utf8');

// Seeded orthogonal wiring, same idea as src/components/Schematic.astro
function wiring(seed) {
  let a = seed * 9973 + 17;
  const r = () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const W = 1200, H = 630, G = 30, R = 12;
  const snap = (v) => Math.round(v / G) * G;
  const paths = [];
  const dots = [];
  for (let i = 0; i < 9; i++) {
    let y = snap(G * 2 + r() * (H - G * 4));
    let x = -G;
    const pts = [[x, y]];
    while (true) {
      const nx = x + snap(G * 3 + r() * G * 8);
      if (nx >= W) { pts.push([W + G, y]); break; }
      let ny = Math.max(G * 2, Math.min(H - G * 2, y + snap((r() < 0.5 ? -1 : 1) * (G * 2 + r() * G * 5))));
      if (ny === y) ny = y + (y > H / 2 ? -G * 2 : G * 2);
      pts.push([nx, y], [nx, ny]);
      if (r() < 0.4) dots.push([nx, y]);
      x = nx; y = ny;
    }
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let k = 1; k < pts.length - 1; k++) {
      const [ax, ay] = pts[k - 1], [px, py] = pts[k], [bx, by] = pts[k + 1];
      const l1 = Math.hypot(px - ax, py - ay) || 1, l2 = Math.hypot(bx - px, by - py) || 1;
      const rr = Math.min(R, l1 / 2, l2 / 2);
      d += ` L${px - ((px - ax) / l1) * rr} ${py - ((py - ay) / l1) * rr} Q${px} ${py} ${px + ((bx - px) / l2) * rr} ${py + ((by - py) / l2) * rr}`;
    }
    d += ` L${pts.at(-1)[0]} ${pts.at(-1)[1]}`;
    paths.push(d);
  }
  return `<svg class="wires" viewBox="0 0 ${W} ${H}">${paths.map((d, i) => `<path d="${d}" stroke="${i === 2 ? '#e8481c' : 'rgba(13,14,16,.26)'}" stroke-width="${i === 2 ? 2.5 : 1.6}" fill="none"/>`).join('')}${dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="rgba(13,14,16,.5)"/>`).join('')}</svg>`;
}

const page = ({ kicker, title, seed }) => `<!doctype html><html><head><style>
@font-face{font-family:S;src:url(data:font/woff2;base64,${sans}) format('woff2');font-weight:100 900}
@font-face{font-family:M;src:url(data:font/woff2;base64,${mono}) format('woff2')}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:S;color:#0d0e10;position:relative;background-color:#ebe8e1;
background-image:linear-gradient(rgba(13,14,16,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(13,14,16,.06) 1px,transparent 1px),linear-gradient(rgba(13,14,16,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(13,14,16,.025) 1px,transparent 1px);
background-size:60px 60px,60px 60px,15px 15px,15px 15px}
.wires{position:absolute;inset:0;width:100%;height:100%}
.panel{position:absolute;left:64px;top:64px;right:64px;bottom:64px;border-radius:34px;padding:52px 58px;display:flex;flex-direction:column;justify-content:space-between;
background:rgba(247,246,242,.78);backdrop-filter:blur(6px) saturate(160%);
box-shadow:inset 0 1px .5px rgba(255,255,255,.95),inset 0 0 0 1px rgba(13,14,16,.06),0 30px 70px -30px rgba(13,14,16,.35)}
.top{display:flex;align-items:center;gap:14px;font-weight:650;font-size:30px;letter-spacing:-.03em}
.top svg{width:44px;height:44px}
.k{margin-left:auto;font-family:M;font-size:18px;font-weight:400;letter-spacing:0;color:#33353a}
h1{font-size:${title.length > 60 ? 54 : title.length > 46 ? 62 : 72}px;line-height:1;letter-spacing:-.045em;font-weight:620;max-width:980px;text-wrap:balance}
</style></head><body>${wiring(seed)}
<div class="panel"><div class="top">${logo}<span>AranTech</span><span class="k">${kicker}</span></div><h1>${title}</h1></div>
</body></html>`;

const jobs = [
  { file: 'default', kicker: 'Software for small businesses', title: 'Let software do the busywork.', seed: 11 },
  ...services.map((s, i) => ({
    file: s.slug,
    kicker: s.name,
    title: s.headline,
    seed: 20 + i * 7,
  })),
  ...industries.map((ind, i) => ({
    file: `industry-${ind.slug}`,
    kicker: ind.short,
    title: ind.headline,
    seed: 60 + i * 5,
  })),
].filter((job) => !process.env.ONLY || (process.env.ONLY !== 'icons' && job.file.startsWith(process.env.ONLY)));

mkdirSync(join(root, 'public/og'), { recursive: true });
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const job of jobs) {
  await tab.setContent(page(job), { waitUntil: 'load' });
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: join(root, 'public/og', `${job.file}.jpg`), type: 'jpeg', quality: 86 });
  console.log('og/', job.file);
}

// PNG icons and favicon.ico from the SVG mark.
// ONLY=icons regenerates just these; any other ONLY value skips them.
const iconJobs = [
  [16, 'favicon-16.png', false],
  [32, 'favicon-32.png', true],
  [48, 'favicon-48.png', false],
  [96, 'favicon-96.png', true],
  [180, 'apple-touch-icon.png', true],
  [192, 'icon-192.png', true],
  [512, 'icon-512.png', true],
];
const icoParts = [];
for (const [size, name, keep] of process.env.ONLY && process.env.ONLY !== 'icons' ? [] : iconJobs) {
  const solid = name === 'apple-touch-icon.png';
  const icon = await browser.newPage({ viewport: { width: size, height: size } });
  await icon.setContent(`<html><body style="margin:0;background:${solid ? '#0d0e10' : 'transparent'}">${logo.replace('<svg ', `<svg width="${size}" height="${size}" style="display:block" `)}</body></html>`);
  const png = await icon.screenshot({ omitBackground: !solid });
  await icon.close();
  if (size <= 48) icoParts.push({ size, png });
  if (keep) {
    writeFileSync(join(root, 'public', name), png);
    console.log(name);
  }
}

// favicon.ico holding 16, 32 and 48px PNGs (the ICO format allows PNG entries)
if (icoParts.length) {
  const head = Buffer.alloc(6 + 16 * icoParts.length);
  head.writeUInt16LE(0, 0);
  head.writeUInt16LE(1, 2); // icon
  head.writeUInt16LE(icoParts.length, 4);
  let offset = head.length;
  icoParts.forEach(({ size, png }, i) => {
    const o = 6 + i * 16;
    head.writeUInt8(size, o);
    head.writeUInt8(size, o + 1);
    head.writeUInt16LE(1, o + 4); // colour planes
    head.writeUInt16LE(32, o + 6); // bits per pixel
    head.writeUInt32LE(png.length, o + 8);
    head.writeUInt32LE(offset, o + 12);
    offset += png.length;
  });
  writeFileSync(join(root, 'public', 'favicon.ico'), Buffer.concat([head, ...icoParts.map((p) => p.png)]));
  console.log('favicon.ico');
}
await browser.close();
