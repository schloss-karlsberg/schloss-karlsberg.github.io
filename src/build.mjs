#!/usr/bin/env node
// Builds the static site into `site/`: two home pages (German at /, English at /en/), the two
// credits pages, the four legal placeholders, the stylesheet, the script, the fonts, robots.txt
// and sitemap.xml. No dependencies. The pictures in `site/media/` come from `scripts/media.mjs`;
// the videos and captions lie there as delivered (see media/README.md).
//
//   node src/build.mjs

import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import de from './content/de.mjs';
import en from './content/en.mjs';
import * as credits from './credits.mjs';
import { attribution, clips, heroLoops, slots, trailer } from './media.mjs';
import { creditsPage, homePage, legalPage, notFoundPage } from './template.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const out = join(root, 'site');
const cfg = JSON.parse(readFileSync(join(root, 'site.config.json'), 'utf8'));
const mediaPath = join(src, 'media.generated.json');
const media = existsSync(mediaPath) ? JSON.parse(readFileSync(mediaPath, 'utf8')) : {};

const write = (path, text) => {
  const file = join(out, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
  return path;
};

// --- assets --------------------------------------------------------------------------------------
const css = readFileSync(join(src, 'styles.css'), 'utf8');
const js = readFileSync(join(src, 'site.js'), 'utf8');
const assetVersion = createHash('sha256').update(css).update(js).digest('hex').slice(0, 8);
write('assets/styles.css', css);
write('assets/site.js', js);
cpSync(join(src, 'fonts'), join(out, 'assets/fonts'), { recursive: true });
cpSync(join(src, 'favicon.svg'), join(out, 'assets/favicon.svg'));
cpSync(join(src, 'LICENSE-lantern.txt'), join(out, 'assets/LICENSE-lantern.txt'));

// --- pages ---------------------------------------------------------------------------------------
const pages = [];
const bytes = (file) => statSync(join(out, file)).size;
const ctx = (c, base) => ({ c, cfg, media, slots, heroLoops, clips, trailer, attribution, credits, bytes, base, assetVersion });
if (!heroLoops[cfg.heroLoop]) throw new Error(`site.config.json: heroLoop must be one of ${Object.keys(heroLoops).join(', ')}`);

pages.push(write('index.html', homePage(ctx(de, ''), en)));
pages.push(write('en/index.html', homePage(ctx(en, '../'), de)));
pages.push(write(`${de.credits.slug}/index.html`, creditsPage(ctx(de, '../'), en)));
pages.push(write(`en/${en.credits.slug}/index.html`, creditsPage(ctx(en, '../../'), de)));
for (const kind of ['imprint', 'privacy']) {
  write(`${de.legal[kind].slug}/index.html`, legalPage(ctx(de, '../'), kind, en));
  write(`en/${en.legal[kind].slug}/index.html`, legalPage(ctx(en, '../../'), kind, de));
}

// --- robots.txt and sitemap.xml ------------------------------------------------------------------
const origin = cfg.siteUrl.replace(/\/$/, '');
const sitePath = new URL(`${origin}/`).pathname;
write('404.html', notFoundPage(sitePath));
write('robots.txt', `User-agent: *\nAllow: ${sitePath}\n\nSitemap: ${origin}/sitemap.xml\n`);
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[
  ['', 'en/'],
  [`${de.credits.slug}/`, `en/${en.credits.slug}/`],
]
  .flatMap(([dePath, enPath]) =>
    [dePath, enPath].map(
      (p) => `  <url>
    <loc>${origin}/${p}</loc>
    <xhtml:link rel="alternate" hreflang="de" href="${origin}/${dePath}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${origin}/${enPath}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}/${dePath}"/>
  </url>`,
    ),
  )
  .join('\n')}
</urlset>
`,
);

// --- report --------------------------------------------------------------------------------------
console.log(`built ${pages.join(', ')} plus 404.html and 4 legal placeholders (assets v=${assetVersion})`);
const missing = Object.keys(slots).filter((name) => !media[name]);
if (missing.length) console.warn(`! pictures missing for: ${missing.join(', ')} (run: node scripts/media.mjs)`);
const placeholders = Object.entries(slots).filter(([, s]) => s.placeholder).length;
if (placeholders) console.warn(`! ${placeholders} of ${Object.keys(slots).length} picture slots still hold placeholders`);
console.log(`hero loop: ${cfg.heroLoop}`);
if (cfg.siteUrlIsPlaceholder) {
  console.warn(`! siteUrl is the placeholder ${cfg.siteUrl}: set the real address in site.config.json before publishing`);
}
console.warn('! Impressum and Datenschutz are placeholders: see "Before you call this finished" in README.md');
