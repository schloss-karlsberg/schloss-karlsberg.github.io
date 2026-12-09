#!/usr/bin/env node
// Checks the built pages in `site/` without a browser. No dependencies.
//
//   node scripts/check.mjs
//
// - nothing is loaded from another host (links to other sites are fine, resources are not)
// - every local file a page points to exists, and every in-page anchor has a target
// - every picture has alt, width and height; the hero picture is not lazy, the others are
// - each page has lang, title, description, canonical and the three hreflang alternates
// - one h1 per page, no skipped heading levels
// - no placeholder left on a content page; the palace attribution line where the palace is shown

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const pages = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const file = join(dir, name);
    if (statSync(file).isDirectory()) walk(file);
    else if (name.endsWith('.html')) pages.push(file);
  }
})(site);

let errors = 0;
const fail = (page, message) => {
  errors += 1;
  console.error(`x ${relative(site, page)}: ${message}`);
};
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)(?:=(?:"([^"]*)"|'([^']*)'))?/g)].slice(1).map((m) => [m[1], m[2] ?? m[3] ?? '']));
const isExternal = (u) => /^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(u);
const localExists = (page, u) => {
  const clean = u.split(/[?#]/)[0];
  if (!clean) return true;
  let target = join(dirname(page), clean);
  if (clean.endsWith('/')) target = join(target, 'index.html');
  return existsSync(target);
};

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const tags = [...html.matchAll(/<([a-z][a-z0-9]*)\b[^>]*>/gi)].map((m) => ({ name: m[1].toLowerCase(), a: attrs(m[0]), raw: m[0] }));
  const ids = new Set(tags.map((t) => t.a.id).filter(Boolean));

  if (!/<html lang="(de|en)">/.test(html)) fail(page, 'missing <html lang>');
  if (!/<title>[^<]{10,}<\/title>/.test(html)) fail(page, 'missing or short <title>');
  for (const need of ['name="description"', 'rel="canonical"', 'hreflang="de"', 'hreflang="en"', 'hreflang="x-default"', 'name="viewport"']) {
    if (!html.includes(need)) fail(page, `missing ${need}`);
  }
  const h1 = tags.filter((t) => t.name === 'h1').length;
  if (h1 !== 1) fail(page, `${h1} <h1> elements`);
  let level = 0;
  for (const t of tags.filter((x) => /^h[1-6]$/.test(x.name))) {
    const n = Number(t.name[1]);
    if (n > level + 1) fail(page, `heading level jumps from h${level} to h${n}`);
    level = n;
  }

  for (const t of tags) {
    // resources: must be local and must exist
    const resources = [];
    if (['img', 'script', 'source', 'video', 'track', 'audio', 'iframe', 'embed', 'object'].includes(t.name)) {
      for (const key of ['src', 'poster', 'data']) if (t.a[key]) resources.push(t.a[key]);
      if (t.a.srcset) resources.push(...t.a.srcset.split(',').map((s) => s.trim().split(/\s+/)[0]));
      if (t.a['data-loop']) resources.push(...JSON.parse(t.a['data-loop'].replace(/&quot;/g, '"')).map((s) => s.src));
    }
    if (t.name === 'link' && ['stylesheet', 'icon', 'apple-touch-icon', 'preload', 'manifest'].includes(t.a.rel)) resources.push(t.a.href);
    for (const u of resources) {
      if (isExternal(u)) fail(page, `resource from another host: ${u}`);
      else if (!u.startsWith('data:') && !localExists(page, u)) fail(page, `missing file: ${u}`);
    }
    if (['iframe', 'embed', 'object'].includes(t.name)) fail(page, `<${t.name}> is not allowed`);

    if (t.name === 'a' && t.a.href !== undefined) {
      const u = t.a.href;
      if (u.startsWith('#')) {
        if (u.length > 1 && !ids.has(u.slice(1))) fail(page, `anchor without target: ${u}`);
      } else if (!isExternal(u) && !/^(mailto|tel):/.test(u) && !localExists(page, u)) fail(page, `broken local link: ${u}`);
    }
    if (t.name === 'img') {
      if (t.a.alt === undefined) fail(page, `img without alt: ${t.a.src}`);
      if (!t.a.width || !t.a.height) fail(page, `img without width/height: ${t.a.src}`);
      const hero = t.a.fetchpriority === 'high';
      if (!hero && t.a.loading !== 'lazy') fail(page, `img below the fold is not lazy: ${t.a.src}`);
      if (hero && t.a.loading === 'lazy') fail(page, 'hero img is lazy');
    }
  }
  for (const m of html.matchAll(/url\((['"]?)(https?:)?\/\/[^)]+\)/g)) fail(page, `external url() in inline style: ${m[0]}`);
  // no placeholder may be left on a page (the legal pages are placeholders by design)
  if (/shot__tag|Platzhalter|[Pp]laceholder/.test(html) && !/class="legal__banner"/.test(html)) fail(page, 'a placeholder is left on this page');
  // a page that shows the palace reconstruction must carry its attribution line
  if (/class="hero"|trailer__video/.test(html) && !/schloss-carlsberg\.de · <a href="https:\/\/creativecommons\.org\/licenses\/by-sa\/2\.0\/de\/"/.test(html)) fail(page, 'the palace attribution line is missing');
}

const css = readFileSync(join(site, 'assets/styles.css'), 'utf8');
for (const m of css.matchAll(/url\((['"]?)([^)'"]+)\1\)/g)) {
  const u = m[2];
  if (u.startsWith('data:') || u.startsWith('#') || u.startsWith('%23')) continue; // data URIs and filter references
  if (isExternal(u)) { errors += 1; console.error(`x styles.css: external url ${u}`); }
  else if (!existsSync(join(site, 'assets', u))) { errors += 1; console.error(`x styles.css: missing ${u}`); }
}

console.log(errors ? `\n${errors} problem(s) in ${pages.length} pages` : `ok: ${pages.length} pages checked, nothing loads from another host`);
process.exit(errors ? 1 : 0);
