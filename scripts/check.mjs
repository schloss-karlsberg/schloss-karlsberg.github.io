#!/usr/bin/env node
// Checks the generated static pages and their local dependencies without a browser.

import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';
import { attribution, clips, heroLoops, slots, trailer, videoManifest } from '../src/media.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const site = join(root, 'site');
const cfg = JSON.parse(readFileSync(join(root, 'site.config.json'), 'utf8'));
const publicBase = new URL(cfg.siteUrl.replace(/\/$/, '') + '/');
const previewBase = new URL('https://preview.invalid/project/');
const pages = new Map([
  ['', { c: de, other: 'en/' }],
  ['en/', { c: en, other: '' }],
  ['404.html', { c: de, noindex: true }],
]);
for (const kind of ['credits', 'imprint', 'privacy']) {
  const deSlug = kind === 'credits' ? de.credits.slug : de.legal[kind].slug;
  const enSlug = kind === 'credits' ? en.credits.slug : en.legal[kind].slug;
  pages.set(`${deSlug}/`, { c: de, other: `en/${enSlug}/`, noindex: kind !== 'credits' });
  pages.set(`en/${enSlug}/`, { c: en, other: `${deSlug}/`, noindex: kind !== 'credits' });
}

let errors = 0;
const fail = (page, message) => {
  errors += 1;
  console.error(`x ${page || 'index.html'}: ${message}`);
};
if (cfg.gameUrl !== 'https://schloss-karlsberg.github.io/karlsberg-quest/' ||
    cfg.repoUrl !== 'https://github.com/schloss-karlsberg/karlsberg-quest') {
  fail('site.config.json', 'incorrect game or repository URL');
}
const attr = (raw) => Object.fromEntries([...raw.matchAll(/([\w:-]+)(?:=(?:"([^"]*)"|'([^']*)'))?/g)]
  .slice(1).map((m) => [m[1].toLowerCase(), m[2] ?? m[3] ?? '']));
const decode = (s) => s.replaceAll('&quot;', '"').replaceAll('&amp;', '&');
const filename = (path) => path.endsWith('/') || path === '' ? `${path}index.html` : path;
const localFiles = new Map();
const voidTags = new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
const parse = (html, path) => {
  const tags = [];
  const stack = [];
  for (const [raw, closing, name] of html.matchAll(/<(\/?)([a-z][a-z0-9:-]*)\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi)) {
    if (closing) {
      if (stack.pop() !== name) fail(path, `mismatched closing tag </${name}>`);
    } else {
      tags.push({ name, a: attr(raw), raw });
      if (!voidTags.has(name) && !(raw.endsWith('/>') && stack.includes('svg'))) stack.push(name);
    }
  }
  if (stack.length) fail(path, `unclosed elements: ${stack.join(', ')}`);
  const ids = tags.map(({ a }) => a.id).filter(Boolean);
  if (ids.length !== new Set(ids).size) fail(path, 'duplicate id');
  return { tags, ids: new Set(ids), html };
};
for (const path of pages.keys()) {
  const file = join(site, filename(path));
  if (!existsSync(file)) fail(path, 'page missing');
  else localFiles.set(path, parse(readFileSync(file, 'utf8'), path));
}
for (const file of readdirSync(site, { recursive: true }).filter((f) => f.endsWith('.html'))) {
  const path = file.replace(/(^|\/)index\.html$/, '$1');
  if (!pages.has(path)) fail(file, 'unexpected page');
}

function checkLocal(url, path, { link = false, from404 = false } = {}) {
  if (!url) return fail(path, 'missing URL');
  if (link && /^(https?:|mailto:|tel:)/i.test(url)) return;
  if (!link && url.startsWith('data:')) return;
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) return fail(path, `external or unsupported URL: ${url}`);
  const base = from404 ? publicBase : previewBase;
  const target = new URL(decode(url), new URL(path, base));
  if (target.origin !== base.origin || !target.pathname.startsWith(base.pathname)) {
    return fail(path, `URL escapes the project subpath: ${url}`);
  }
  const rel = decodeURIComponent(target.pathname.slice(base.pathname.length));
  const file = join(site, filename(rel));
  if (!statSync(file, { throwIfNoEntry: false })?.isFile()) fail(path, `missing file: ${url}`);
  if (link && target.hash) {
    const ids = (localFiles.get(rel) ?? localFiles.get(rel.replace(/index\.html$/, '')))?.ids;
    if (!ids?.has(decodeURIComponent(target.hash.slice(1)))) fail(path, `anchor without target: ${url}`);
  }
}

function checkCSS(css, path) {
  // A quoted data URL can contain parentheses.
  for (const [, , quoted, bare] of css.matchAll(/url\(\s*(?:(["'])(.*?)\1|([^\s)]+))\s*\)/gis)) {
    const url = quoted ?? bare;
    if (!url.startsWith('#') && !url.startsWith('data:')) checkLocal(url, path);
  }
  for (const [, , url] of css.matchAll(/@import\s*(["'])(.*?)\1/gi)) checkLocal(url, path);
}

const srcset = (value) => value.split(',').map((entry) => entry.trim().split(/\s+/)[0]);
// Videos and captions: every file the manifest names is there under its content hash, with the
// recorded size, and site/media holds no video the manifest does not know.
const videoNames = Object.values(videoManifest).map(({ file }) => file);
for (const [name, { file, bytes }] of Object.entries(videoManifest)) {
  const asset = join(site, file);
  if (!existsSync(asset)) fail(file, 'missing video or captions');
  else {
    const hash = createHash('sha256').update(readFileSync(asset)).digest('hex').slice(0, 12);
    if (!file.includes(`.${hash}.`)) fail(file, 'filename must contain the first 12 hex digits of its SHA-256');
    if (statSync(asset).size !== bytes) fail(file, `src/video.json records another size for ${name}`);
  }
}
for (const file of readdirSync(join(site, 'media')).filter((f) => /\.(mp4|webm|vtt)$/.test(f))) {
  if (!videoNames.includes(`media/${file}`)) fail(`media/${file}`, 'video or captions file that src/video.json does not name');
}
const used = new Set([
  ...Object.values(heroLoops).flatMap(({ sources }) => sources.map(({ src }) => src)),
  ...Object.values(clips).flatMap(({ mp4, webm }) => [...Object.values(mp4), ...(webm ? [webm] : [])]),
  ...[trailer.de, trailer.en].flatMap(({ src, small, captions }) => [src, small, ...captions.map((t) => t.src)]),
]);
for (const file of used) if (!videoNames.includes(file)) fail(file, 'used on the page but not in src/video.json');
// The length the page prints (hero link, play button, note) must be the files' own: read it from
// each trailer file's movie header, so a new cut cannot keep the old length by mistake.
const mp4Seconds = (file) => {
  const bytes = readFileSync(file);
  const at = bytes.indexOf('mvhd');
  if (at < 0) return null;
  const v1 = bytes[at + 4] === 1;
  const scale = bytes.readUInt32BE(at + (v1 ? 24 : 16));
  const length = v1 ? Number(bytes.readBigUInt64BE(at + 28)) : bytes.readUInt32BE(at + 20);
  return scale ? length / scale : null;
};
const [minutes, seconds] = trailer.duration.split(':').map(Number);
for (const { src, small } of [trailer.de, trailer.en]) {
  for (const file of [src, small]) {
    const actual = existsSync(join(site, file)) ? mp4Seconds(join(site, file)) : null;
    if (actual === null || Math.abs(actual - (minutes * 60 + seconds)) > 1) {
      fail(file, `trailer.duration in src/media.mjs says ${trailer.duration}, the file runs ${actual?.toFixed(1)} s`);
    }
  }
}
// a clip file that nothing plays is dead weight on every deploy (the two hero loops stay: one
// line in site.config.json switches between them)
for (const [name, { file }] of Object.entries(videoManifest)) {
  if (name.startsWith('uc-') && !used.has(file)) fail(file, `src/video.json names ${name}, but no clip plays it`);
}

for (const [path, { tags, html }] of localFiles) {
  const { c, other, noindex = false } = pages.get(path);
  const is404 = path === '404.html';
  const isHome = path === '' || path === 'en/';
  const isLegal = noindex && !is404;
  const find = (name, filters = {}) => tags.filter((t) => t.name === name &&
    Object.entries(filters).every(([key, value]) => t.a[key] === value));
  const value = (name, filters, key) => find(name, filters)[0]?.a[key];
  if (value('html', {}, 'lang') !== c.lang) fail(path, 'incorrect page language');
  if (!/<title>[^<]{10,}<\/title>/.test(html)) fail(path, 'missing or short title');
  for (const name of ['description', 'viewport']) {
    if (!value('meta', { name }, 'content')) fail(path, `missing ${name} meta tag`);
  }
  if ((value('meta', { name: 'robots' }, 'content') === 'noindex') !== noindex) fail(path, 'incorrect indexing directive');
  if (!is404) {
    const defaultPath = c.lang === 'de' ? path : other;
    const enPath = c.lang === 'en' ? path : other;
    if (value('link', { rel: 'canonical' }, 'href') !== new URL(path, publicBase).href) fail(path, 'incorrect canonical URL');
    for (const [hreflang, alternate] of [['de', defaultPath], ['en', enPath], ['x-default', defaultPath]]) {
      if (value('link', { rel: 'alternate', hreflang }, 'href') !== new URL(alternate, publicBase).href) {
        fail(path, `incorrect ${hreflang} alternate`);
      }
    }
    const switchHref = value('a', { hreflang: c.other.lang }, 'href');
    if (!switchHref || new URL(switchHref, new URL(path, previewBase)).href !== new URL(other, previewBase).href) {
      fail(path, 'incorrect language switch destination');
    }
    if (!find('a', { class: 'skip', href: '#main' }).length) fail(path, 'missing skip link');
    if (find('a', { href: cfg.gameUrl }).length !== (isHome ? 4 : 2)) fail(path, 'incorrect play destinations');
    if (!find('a', { href: cfg.repoUrl }).length) fail(path, 'missing repository link');
  }

  if (find('main').length !== 1 || find('h1').length !== 1) fail(path, 'expected one main landmark and one h1');
  let level = 0;
  for (const t of tags.filter(({ name }) => /^h[1-6]$/.test(name))) {
    const n = Number(t.name[1]);
    if (n > level + 1) fail(path, `heading level jumps from h${level} to h${n}`);
    level = n;
  }
  for (const { name, a } of tags) {
    for (const key of ['src', 'poster', 'data-large', 'imagesrcset', 'srcset']) {
      if (a[key]) for (const url of key.endsWith('srcset') ? srcset(a[key]) : [a[key]]) checkLocal(url, path);
    }
    if (a['data-clip']) {
      const { mp4, webm } = JSON.parse(decode(a['data-clip']));
      for (const src of [...Object.values(mp4), ...(webm ? [webm] : [])]) checkLocal(src, path);
    }
    if (a['data-loop']) {
      for (const { src } of JSON.parse(decode(a['data-loop']))) checkLocal(src, path);
    }
    if (name === 'link' && !['canonical', 'alternate', 'license'].includes(a.rel)) checkLocal(a.href, path);
    if (name === 'a') checkLocal(a.href, path, { link: true, from404: is404 });
    if (name === 'meta' && 'http-equiv' in a) fail(path, 'unexpected HTTP-equivalent metadata');
    if (['iframe', 'embed', 'object', 'base'].includes(name) || a.ping) fail(path, `unexpected <${name}> or ping attribute`);
    if (name === 'script' && (!a.src || !('defer' in a))) fail(path, 'script must be external to the document and deferred');
    if (name === 'img' || name === 'video') {
      if (!(Number(a.width) > 0 && Number(a.height) > 0)) fail(path, `<${name}> missing width or height`);
    }
    if (name === 'img' && (a.alt === undefined || a.fetchpriority !== 'high' && a.loading !== 'lazy')) {
      fail(path, `image needs alt text and non-hero images need lazy loading: ${a.src}`);
    }
  }
  if (find('img', { fetchpriority: 'high' }).length !== (isHome ? 1 : 0)) fail(path, 'expected only the hero image to use high fetch priority');
  checkCSS(html, path);
  if (/shot__tag|shot__missing/.test(html) || isLegal !== html.includes('class="legal__banner"')) fail(path, 'unexpected or missing placeholder');

  if (isHome) {
    const switchData = value('a', { hreflang: c.other.lang }, 'data-alternates');
    const map = JSON.parse(decode(switchData || '{}'));
    for (const [from, to] of Object.entries(map)) {
      if (!localFiles.get(path).ids.has(from) || !localFiles.get(other)?.ids.has(to)) {
        fail(path, `language switch has an invalid section mapping: ${from} → ${to}`);
      }
    }
    if (!Object.values(c.ids).every((id) => map[id])) fail(path, 'language switch is missing a section mapping');
    for (const [property, content] of Object.entries({
      'og:locale': c.ogLocale, 'og:url': new URL(path, publicBase).href,
      'og:image': new URL(`assets/og-${c.lang}.jpg`, publicBase).href,
      'og:image:alt': slots[heroLoops[cfg.heroLoop].poster].alt[c.lang],
      'og:description': c.meta.ogDescription,
    })) {
      if (decode(value('meta', { property }, 'content') || '') !== content) fail(path, `incorrect ${property}`);
    }
    checkLocal(`${c.dir ? '../' : ''}assets/og-${c.lang}.jpg`, path);
    const loop = find('video', { class: 'hero__loop' })[0]?.a;
    const film = find('video', { class: 'trailer__video' })[0]?.a;
    const track = trailer[c.lang].captions[0];
    if (!loop || loop.src || !['muted', 'loop', 'playsinline'].every((key) => key in loop)) fail(path, 'hero must start as a still with the muted loop configured');
    // the five clips: a still first, nothing preloaded, native controls for visitors without the script
    const clipVideos = find('video', { class: 'clip__video' }).map(({ a }) => a);
    if (clipVideos.length !== Object.keys(clips).length ||
      clipVideos.some((v) => v.preload !== 'none' || 'autoplay' in v || !('controls' in v) ||
        !['muted', 'loop', 'playsinline', 'poster', 'width', 'height', 'aria-label'].every((key) => key in v)) ||
      (html.match(/<noscript><video class="clip__video"/g) ?? []).length !== clipVideos.length ||
      !html.includes('<noscript><video class="trailer__video"') ||
      !find('button', { class: 'motion' }).length) fail(path, 'the use-case clips must be five still-first looping videos with a pause control');
    if (!film || !('controls' in film) || film.preload !== 'none' || !film['aria-describedby'] ||
      !find('track', { kind: 'captions', label: track.label, srclang: track.srclang }).some(({ a }) => a.src.endsWith(track.src))) {
      fail(path, 'incorrect trailer controls, description or captions');
    }
    // The order of the page: the trailer is the second screen, then what you do, then the journey.
    const order = find('section').map(({ a }) => a.id).filter((id) => Object.values(c.ids).includes(id));
    const expected = ['trailer', 'doing', 'journey', 'place', 'play', 'open', 'faq'].map((key) => c.ids[key]);
    if (JSON.stringify(order) !== JSON.stringify(expected)) fail(path, `sections out of order: ${order.join(', ')}`);
    // (the next <section> after the hero's must be the trailer's: a lazy regex across the hero
    // would also match with another section in between)
    const afterHero = html.slice(html.indexOf('<section class="hero"') + 1).match(/<section class="([^"]*)" id="([^"]*)"/);
    if (!afterHero || afterHero[1] !== 'trailer' || afterHero[2] !== c.ids.trailer) {
      fail(path, 'the trailer must follow the hero directly');
    }
    // The hero's second action goes to the trailer and names the length the manifest records.
    const watch = find('a', { class: 'watch', href: `#${c.ids.trailer}` });
    if (watch.length !== 1 || !('data-trailer' in watch[0].a) ||
      !html.includes(`<span class="watch__time">${trailer.duration}<span class="vh">`) ||
      !html.includes(`<span class="trailer__play-time">${trailer.duration}</span>`)) {
      fail(path, 'the hero needs one trailer link with the trailer\'s length');
    }
    if ((html.match(/<dl class="hero__facts">[\s\S]*?<\/dl>/)?.[0].match(/<dt>/g) ?? []).length !== c.hero.facts.length) {
      fail(path, 'the hero is missing its facts');
    }
    const licenceToken = ` · <a href="${attribution.licenceUrl}" rel="license">CC BY-SA 2.0 DE</a>`;
    // The palace line stands three times on a home page: once in the journey (for its stills and
    // every other picture of the palace on the page), under the trailer, and in the footer.
    if (!/<div class="wrap journey__head">[\s\S]*?<p class="media-credit">/.test(html) ||
      !html.includes('<p class="trailer__credit media-credit">')) fail(path, 'missing palace attribution in the journey or under the trailer');
    if (html.split(licenceToken).length - 1 !== 3) fail(path, 'incorrect number of palace attributions');
  }
}

checkCSS(readFileSync(join(site, 'assets/styles.css'), 'utf8'), 'assets/styles.css');
const js = readFileSync(join(site, 'assets/site.js'), 'utf8');
if (/(https?:\/\/|\blocalStorage\b|\bsessionStorage\b|\bdocument\.cookie\b|\bfetch\s*\(|\bXMLHttpRequest\b)/.test(js)) {
  fail('assets/site.js', 'unexpected network or storage API');
}
const robots = readFileSync(join(site, 'robots.txt'), 'utf8');
const sitemap = readFileSync(join(site, 'sitemap.xml'), 'utf8');
if (!robots.includes(`Allow: ${publicBase.pathname}\n`) || !robots.includes(`Sitemap: ${new URL('sitemap.xml', publicBase)}\n`)) {
  fail('robots.txt', 'incorrect scope or sitemap URL');
}
const indexed = [...pages].filter(([, p]) => !p.noindex).map(([path]) => new URL(path, publicBase).href).sort();
const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url).sort();
if (JSON.stringify(indexed) !== JSON.stringify(listed)) fail('sitemap.xml', 'incorrect set of indexed URLs');

console.log(errors ? `\n${errors} problem(s) in ${localFiles.size} pages` : `ok: ${localFiles.size} pages checked`);
process.exitCode = errors ? 1 : 0;
