#!/usr/bin/env node
// Renders the social cards (1200 x 630, one per language) and the PNG icons from the page's own
// fonts, colours and hero picture. Run it after the hero picture changes.
//
//   node scripts/serve.mjs 4173 &            # in another shell
//   PLAYWRIGHT=/path/to/node_modules/playwright-core node scripts/cards.mjs [http://localhost:4173]
//
// Playwright is not a dependency of this project; see scripts/shots.mjs.
// Output: site/assets/og-de.jpg, og-en.jpg, favicon-48.png, apple-touch-icon.png

import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const origin = (process.argv[2] || 'http://localhost:4173').replace(/\/$/, '');
const media = JSON.parse(readFileSync(join(root, 'src/media.generated.json'), 'utf8'));
const hero = media.hero.variants.jpg.at(-1).file;
const icon = readFileSync(join(root, 'src/favicon.svg'), 'utf8');

const card = (c, tagline) => `<!doctype html><html lang="${c.lang}"><head><meta charset="utf-8">
<link rel="stylesheet" href="${origin}/assets/styles.css">
<style>
  html, body { width: 1200px; height: 630px; margin: 0; overflow: hidden; background: #131a2a; }
  .card { position: relative; width: 1200px; height: 630px; }
  .card img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .card::after { content: ''; position: absolute; inset: 0;
    background: linear-gradient(to top, #131a2a 0%, rgba(19,26,42,.88) 30%, rgba(19,26,42,.3) 62%, rgba(19,26,42,.1) 100%),
                linear-gradient(to right, rgba(19,26,42,.55), rgba(19,26,42,0) 70%); }
  .text { position: absolute; left: 64px; right: 64px; bottom: 52px; z-index: 1; color: #efe7d4; }
  h1 { font: 400 132px/0.92 'IM Fell English', serif; letter-spacing: -0.015em; margin: 0 0 22px -5px; }
  p { font: 400 38px/1.2 'IM Fell English', serif; margin: 0; max-width: 24em; }
  .tag { display: inline-block; margin-top: 26px; padding: 10px 22px 12px; background: #b3202a; color: #fff8ea;
    font: 600 27px/1.2 'Barlow', sans-serif; }
  .staff { position: absolute; left: 0; top: 0; bottom: 0; width: 14px; z-index: 1;
    background: repeating-linear-gradient(to bottom, #b3202a 0 90px, #ece5d3 90px 180px); }
</style></head><body><div class="card">
  <img src="${origin}/${hero}" alt=""><div class="staff"></div>
  <div class="text"><h1>Karlsberg Quest</h1><p>${c.hero.lead}</p><span class="tag">${tagline}</span></div>
</div></body></html>`;

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
const page = await context.newPage();
await page.goto(`${origin}/robots.txt`);

for (const [c, tagline] of [[de, 'Kostenlos im Browser spielen'], [en, 'Free to play in your browser']]) {
  await page.setContent(card(c, tagline), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(root, `site/assets/og-${c.lang}.jpg`), type: 'jpeg', quality: 84 });
  console.log(`site/assets/og-${c.lang}.jpg`);
}

for (const [size, file] of [[48, 'favicon-48.png'], [180, 'apple-touch-icon.png']]) {
  await page.setViewportSize({ width: size, height: size });
  // The touch icon is drawn without the rounded corners: the phone rounds it itself.
  const svg = size === 180 ? icon.replace('rx="7"', 'rx="0"') : icon;
  await page.setContent(`<body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${size}" height="${size}" style="display:block" `)}</body>`);
  await page.screenshot({ path: join(root, `site/assets/${file}`), omitBackground: true });
  console.log(`site/assets/${file}`);
}
await browser.close();
