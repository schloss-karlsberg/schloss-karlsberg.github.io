#!/usr/bin/env node
// Headless screenshots of the built page, for looking at the work: 390, 768, 1280 and 1920 px,
// both languages: the first screen, the full page and the use-case section. Writes PNGs to `tmp/shots/` (git-ignored).
//
//   node scripts/serve.mjs 4173 &            # in another shell
//   PLAYWRIGHT=/path/to/node_modules/playwright-core node scripts/shots.mjs [http://localhost:4173] [name-filter]
//
// Playwright is not a dependency of this project. Point PLAYWRIGHT at any installed copy of
// `playwright` or `playwright-core` (for example the one in the game checkout's node_modules).

import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const origin = (process.argv[2] || 'http://localhost:4173').replace(/\/$/, '');
const filter = process.argv[3] || '';
const outDir = join(root, 'tmp/shots');
mkdirSync(outDir, { recursive: true });

const widths = [[390, 844], [768, 1024], [1280, 800], [1920, 1080]];
const pages = [['de', '/'], ['en', '/en/'], ['de-nachweise', '/nachweise/'], ['en-credits', '/en/credits/'], ['de-impressum', '/impressum/'], ['en-privacy', '/en/privacy/']];

const browser = await chromium.launch();
for (const [name, path] of pages) {
  for (const [width, height] of widths) {
    const id = `${name}-${width}`;
    if (filter && !id.includes(filter)) continue;
    if (name.includes('-') && width !== 390 && width !== 1280) continue; // credits and legal pages: two sizes
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const external = [];
    page.on('request', (r) => { if (!r.url().startsWith(origin) && !r.url().startsWith('data:')) external.push(r.url()); });
    await page.goto(origin + path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: join(outDir, `${id}-top.png`) });
    // lazy pictures: walk the page once so every picture has loaded before the full-page shot
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      window.scrollTo(0, 0);
    });
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: join(outDir, `${id}-full.png`), fullPage: true });
    // the use-case section on its own (home pages only)
    const section = await page.$('.doing');
    if (section) {
      await page.addStyleTag({ content: '.bar { visibility: hidden }' }); // the fixed bar would lie across the picture
      await section.screenshot({ path: join(outDir, `${id}-usecases.png`) });
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    console.log(`${id}: page height ${await page.evaluate(() => document.body.scrollHeight)}px${overflow > 0 ? `, HORIZONTAL OVERFLOW ${overflow}px` : ''}${external.length ? `, THIRD-PARTY REQUESTS: ${external.join(' ')}` : ''}`);
    await context.close();
  }
}
await browser.close();
