// Page templates: plain functions that turn a content object into HTML.
// No framework and no dependencies; `src/build.mjs` calls `homePage` and `legalPage`.

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The lantern of the game's favicon, redrawn as an inline icon. */
const lantern = (cls = '') => `<svg class="${cls}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
  <path d="M16 3.5a5.5 5.5 0 0 1 5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M11 9h10l-1 2.2h-8z" fill="currentColor"/>
  <rect x="11" y="11.2" width="10" height="12" rx="3" class="lantern__glass" stroke="currentColor" stroke-width="1.4"/>
  <circle cx="16" cy="17.2" r="2.4" class="lantern__flame"/>
  <path d="M10 23.2h12l1 4H9z" fill="currentColor"/>
</svg>`;

const LABEL_KIND = {
  Fakt: 'fact', Fact: 'fact',
  Fiktion: 'fiction', Fiction: 'fiction',
  Strittig: 'disputed', Disputed: 'disputed',
  Hypothese: 'hypothesis', Hypothesis: 'hypothesis',
};
const stamp = (label) => `<span class="stamp stamp--${LABEL_KIND[label] ?? 'fact'}">${esc(label)}</span>`;

const ERA_KEYS = ['today', 'summer', 'winter', 'fire', 'ruin'];

/**
 * @param {object} ctx  { c: content, cfg: site config, media: generated manifest, slots, heroLoops, clips,
 *                        trailer, attribution, credits, bytes(file), base, assetVersion }
 */
export function createHelpers(ctx) {
  const { c, media, slots, base } = ctx;
  const url = (path) => `${base}${path}`;

  const srcset = (variants) => variants.map((v) => `${url(v.file)} ${v.width}w`).join(', ');

  /**
   * Sources and <img> for one slot. `eager` marks the hero picture; `position` sets the CSS
   * object-position to the slot's focus point, for pictures the layout cuts further.
   */
  function img(name, { sizes, eager = false, alt, cls = '', position = false }) {
    const entry = media[name];
    if (!entry) return `<div class="shot__missing">${esc(name)}</div>`;
    const jpg = entry.variants.jpg;
    const largest = jpg.at(-1);
    const fallback = jpg.find((v) => v.width >= 960) ?? largest;
    const text = alt ?? slots[name].alt[c.lang] ?? '';
    const [fx, fy] = slots[name].focus ?? [0.5, 0.5];
    const pos = position ? ` style="object-position:${Math.round(fx * 100)}% ${Math.round(fy * 100)}%"` : '';
    const sources = ['avif', 'webp']
      .filter((f) => entry.variants[f])
      .map((f) => `<source type="image/${f}" srcset="${srcset(entry.variants[f])}" sizes="${sizes}">`)
      .join('\n        ');
    return `${sources}
        <img${cls ? ` class="${cls}"` : ''} src="${url(fallback.file)}" srcset="${srcset(jpg)}" sizes="${sizes}" width="${largest.width}" height="${largest.height}" alt="${esc(text)}"${pos}${
          eager ? ' fetchpriority="high" decoding="async"' : ' loading="lazy" decoding="async"'
        }>`;
  }

  /** A framed still: <figure> with the picture and an optional caption. */
  function shot(name, { sizes, cls = '', caption = '', position = false }) {
    const slot = slots[name];
    // A slot still marked as a placeholder shows a tag with its label (scripts/check.mjs fails on it).
    const tag = slot.placeholder ? `\n      <span class="shot__tag">${esc(slot.label)}, ${slot.aspect.join(':')}</span>` : '';
    return `<figure class="shot ${cls}" style="--ar:${slot.aspect[0]}/${slot.aspect[1]}">
      <picture>
        ${img(name, { sizes, position })}
      </picture>${tag}${caption ? `\n      <figcaption>${esc(caption)}</figcaption>` : ''}
    </figure>`;
  }

  /** The required attribution line for the palace reconstruction, its licence linked. */
  function palaceLine() {
    const [text, licence] = ctx.attribution[c.lang].split(' · ');
    return `${esc(text)} · <a href="${ctx.attribution.licenceUrl}" rel="license">${esc(licence)}</a>`;
  }

  return { url, img, shot, srcset, palaceLine };
}

function head(ctx, { title, description, path, otherPath, noindex = false, social = true, imageAlt }) {
  const { c, cfg, base, assetVersion } = ctx;
  const abs = (p) => `${cfg.siteUrl.replace(/\/$/, '')}/${p}`;
  const dePath = c.lang === 'de' ? path : otherPath;
  const enPath = c.lang === 'en' ? path : otherPath;
  const og = `assets/og-${c.lang}.jpg`;
  return `<!doctype html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">\n' : ''}<link rel="canonical" href="${abs(path)}">
<link rel="alternate" hreflang="de" href="${abs(dePath)}">
<link rel="alternate" hreflang="en" href="${abs(enPath)}">
<link rel="alternate" hreflang="x-default" href="${abs(dePath)}">
${
  social
    ? `<meta property="og:type" content="website">
<meta property="og:site_name" content="Karlsberg Quest">
<meta property="og:title" content="${esc(c.meta.ogTitle)}">
<meta property="og:description" content="${esc(c.meta.ogDescription)}">
<meta property="og:url" content="${abs(path)}">
<meta property="og:locale" content="${c.ogLocale}">
<meta property="og:locale:alternate" content="${c.lang === 'de' ? 'en_GB' : 'de_DE'}">
<meta property="og:image" content="${abs(og)}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(imageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(c.meta.ogTitle)}">
<meta name="twitter:description" content="${esc(c.meta.ogDescription)}">
<meta name="twitter:image" content="${abs(og)}">
<meta name="twitter:image:alt" content="${esc(imageAlt)}">
`
    : ''
}<meta name="theme-color" content="#131a2a">
<meta name="color-scheme" content="dark">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="${base}assets/favicon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="${base}assets/apple-touch-icon.png">
<link rel="preload" href="${base}assets/fonts/im-fell-english.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/styles.css?v=${assetVersion}">
<script src="${base}assets/site.js?v=${assetVersion}" defer></script>
</head>`;
}

function bar(ctx, { homeHref, otherHref, sections = true, anchors }) {
  const { c, cfg } = ctx;
  return `<a class="skip" href="#main">${esc(c.nav.skip)}</a>
<header class="bar${sections ? '' : ' bar--plain'}">
  <a class="bar__mark" href="${homeHref}" aria-label="${esc(c.nav.home)}">${lantern('bar__lantern')}<span>Karlsberg Quest</span></a>
  ${
    sections
      ? `<nav class="bar__nav" aria-label="${esc(c.nav.label)}">
    <ul>
      ${c.nav.items.map((i) => `<li><a href="${i.href}">${esc(i.text)}</a></li>`).join('\n      ')}
    </ul>
  </nav>`
      : ''
  }
  <div class="bar__end">
    <div class="lang" role="group" aria-label="${esc(c.nav.langLabel)}">
      <span class="lang__current" aria-current="true" title="${esc(c.self.aria)}">${c.self.short}</span>
      <a href="${otherHref}"${anchors ? ` data-alternates="${esc(JSON.stringify(anchors))}"` : ''} lang="${c.other.lang}" hreflang="${c.other.lang}" title="${esc(c.other.aria)}">${c.other.short}<span class="vh"> – ${esc(c.other.label)}</span></a>
    </div>
    <a class="btn btn--small" href="${cfg.gameUrl}">${esc(c.nav.play)}</a>
  </div>
</header>`;
}

function footer(ctx, { imprintHref, privacyHref, creditsHref }) {
  const { c, cfg, base } = ctx;
  const f = c.footer;
  const h = createHelpers(ctx);
  return `<footer class="foot" id="footer">
  <h2 class="vh">${esc(f.heading)}</h2>
  <div class="foot__top">
    <p class="foot__mark">${lantern('foot__lantern')}<span>Karlsberg Quest</span></p>
    <nav aria-label="${esc(f.linksHeading)}">
      <ul>
        <li><a href="${cfg.gameUrl}">${esc(f.links.play)}</a></li>
        <li><a href="${cfg.repoUrl}">${esc(f.links.repo)}</a></li>
        <li><a href="${cfg.repoUrl}/blob/main/public/assets/LICENSES.json">${esc(f.links.licences)}</a></li>
        <li><a href="${cfg.newsUrl}"${c.lang === 'en' ? ' hreflang="de"' : ''}>${esc(f.links.news)}</a></li>
        <li><a href="${creditsHref}">${esc(f.links.credits)}</a></li>
        <li><a href="${imprintHref}">${esc(f.links.imprint)}</a></li>
        <li><a href="${privacyHref}">${esc(f.links.privacy)}</a></li>
      </ul>
    </nav>
  </div>
  <div class="foot__grid">
    <section>
      <h3>${esc(f.licenceHeading)}</h3>
      ${f.licence.map((p) => `<p>${esc(p)}</p>`).join('\n      ')}
    </section>
    <section>
      <h3>${esc(f.creditsHeading)}</h3>
      ${f.credits.map((p) => `<p>${esc(p)}</p>`).join('\n      ')}
      <p>${h.palaceLine()}. ${esc(f.palaceNote)}</p>
    </section>
    <section>
      <h3>${esc(f.fontsHeading)}</h3>
      <p>${esc(f.fonts)}</p>
      <p>${esc(f.fontLicences)}: <a href="${base}assets/fonts/OFL-IMFell.txt">IM Fell English</a>, <a href="${base}assets/fonts/OFL-Barlow.txt">Barlow</a></p>
    </section>
  </div>
  <div class="foot__base">
    <p>${esc(f.version(cfg.gameVersion, f.versionDate))} ${esc(f.privacyLine)}</p>
    <p>${esc(f.disclaimer)}</p>
  </div>
</footer>`;
}

export function homePage(ctx, other) {
  const { c, cfg, slots } = ctx;
  const h = createHelpers(ctx);
  const otherHref = c.lang === 'de' ? 'en/' : '../';
  const path = c.dir;
  const otherPath = other.dir;
  const anchors = { top: 'top', main: 'main', closing: 'closing', footer: 'footer' };
  for (const [section, id] of Object.entries(c.ids)) anchors[id] = other.ids[section];
  c.journey.eras.forEach((era, i) => { anchors[era.id] = other.journey.eras[i].id; });

  // --- hero ------------------------------------------------------------------------------------
  // `heroLoop` in site.config.json picks the loop ("night" or "fire"); its poster is the loop's
  // first frame, so the swap from picture to video cannot be seen.
  const heroLoop = ctx.heroLoops[cfg.heroLoop] ?? ctx.heroLoops.night;
  const [hx, hy] = slots[heroLoop.poster].focus;
  const loop = `<video class="hero__loop" width="1920" height="1080" muted loop playsinline preload="none" disablepictureinpicture disableremoteplayback aria-hidden="true" tabindex="-1" data-loop='${JSON.stringify(
    heroLoop.sources.map((s) => ({ ...s, src: h.url(s.src) })),
  )}'></video>`;

  const hero = `<section class="hero" aria-labelledby="titel">
  <div class="hero__media" style="--pos:${Math.round(hx * 100)}% ${Math.round(hy * 100)}%">
    <picture>
        ${h.img(heroLoop.poster, { sizes: '(max-aspect-ratio: 4/5) max(100vw, min(222vw, 110vh)), max(100vw, 178vh)', eager: true })}
    </picture>
    ${loop}
  </div>
  <div class="hero__text">
    <div class="hero__say">
      <h1 id="titel">${esc(c.hero.title)}</h1>
      <p class="hero__lead">${esc(c.hero.lead)}</p>
      <div class="hero__cta">
        <a class="btn" href="${cfg.gameUrl}">${esc(c.hero.play)}</a>
        <a class="watch" href="#${c.ids.trailer}" data-trailer><span class="watch__icon" aria-hidden="true"></span><span class="watch__label">${esc(c.hero.trailer)}</span> <span class="watch__time">${esc(ctx.trailer.duration)}<span class="vh"> ${esc(c.hero.minutes)}</span></span></a>
      </div>
      <p class="hero__note">${esc(c.hero.playNote)}</p>
    </div>
    <div class="hero__legend">
      <h2 class="vh">${esc(c.hero.factsHeading)}</h2>
      <dl class="hero__facts">
        ${c.hero.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('\n        ')}
      </dl>
    </div>
  </div>
  <button class="hero__pause" type="button" hidden aria-pressed="false"><span class="hero__pause-icon" aria-hidden="true"></span><span class="vh">${esc(c.hero.pause)}</span></button>
</section>`;

  // --- the journey -----------------------------------------------------------------------------
  const eras = c.journey.eras
    .map((era, i) => {
      const key = ERA_KEYS[i];
      return `<li class="era era--${key}" id="${era.id}">
      <div class="era__inner">
        <p class="era__when"><span class="era__chapter">${esc(c.journey.chapter)} ${i + 1}</span> <span class="era__date">${esc(era.plate)}</span></p>
        <h3><span class="vh">${esc(era.plate)}: </span><span class="era__title"${c.lang === 'en' ? ' lang="de"' : ''}>${esc(era.title)}</span>${
          era.gloss ? ` <span class="era__gloss">${esc(era.gloss)}</span>` : ''
        }</h3>
        ${h.shot(era.wide, { sizes: '(min-width: 48rem) 92vw, 125vw', cls: 'shot--wide', position: true })}
        <div class="era__body">
          ${era.body.map((p) => `<p>${esc(p)}</p>`).join('\n          ')}
          <dl class="notes">
            ${era.notes.map((n) => `<div><dt>${stamp(n.label)}</dt><dd>${esc(n.text)}</dd></div>`).join('\n            ')}
          </dl>
        </div>
        ${h.shot(era.detail, { sizes: '(min-width: 90rem) min(48rem, 100vw - 52rem), (min-width: 62rem) min(44rem, 46vw), (min-width: 40rem) 34rem, calc(100vw - 3.5rem)', cls: 'shot--detail' })}
      </div>
    </li>`;
    })
    .join('\n    ');

  const journey = `<section class="journey" id="${c.ids.journey}" aria-labelledby="journey-h">
  <div class="wrap journey__head">
    <h2 id="journey-h">${esc(c.journey.heading)}</h2>
    <div class="journey__story">
      ${c.journey.story.map((x) => `<p>${esc(x)}</p>`).join('\n      ')}
    </div>
    <p class="lead">${esc(c.journey.lead)}</p>
    <p class="media-credit">${h.palaceLine()}. ${esc(c.journey.credit)}</p>
  </div>
  <div class="journey__track">
    <div class="staff" aria-hidden="true"><span class="staff__light">${lantern('staff__lantern')}</span></div>
    <ol class="eras">
    ${eras}
    </ol>
  </div>
</section>`;

  // --- what you do -----------------------------------------------------------------------------
  // Five things, five short looping clips: the page's one section that is alive after the hero.
  // Each clip is a lazy picture: its first frame. The video itself waits in a <noscript>: without
  // JavaScript it is a plain player with native controls and that frame as its poster; with it,
  // `site.js` takes the markup out of the <noscript>, drops controls and poster, and plays the
  // clip only while it is in view (see there). Either way nothing of a clip loads unasked.
  const pauseGlyph = '<span class="badge" aria-hidden="true"><span class="glyph"></span></span>';
  /** The JPEG a <video poster> shows to visitors without JavaScript (the attribute takes one file). */
  const posterFor = (name) => (ctx.media[name].variants.jpg.find((v) => v.width >= 1280) ?? ctx.media[name].variants.jpg.at(-1)).file;
  const clipFigure = (item, { sizes, cls = '' }) => {
    const clip = ctx.clips[item.clip];
    const slot = slots[clip.poster];
    const [fx, fy] = slot.focus;
    const data = { mp4: Object.fromEntries(Object.entries(clip.mp4).map(([k, v]) => [k, h.url(v)])), webm: clip.webm ? h.url(clip.webm) : null };
    return `<figure class="clip ${cls}" style="--pos:${Math.round(fx * 100)}% ${Math.round(fy * 100)}%${clip.zoom ? `;--zoom:${clip.zoom}` : ''}" data-clip='${JSON.stringify(data)}'>
          <picture>
        ${h.img(clip.poster, { sizes })}
          </picture>
          <noscript><video class="clip__video" muted loop playsinline preload="none" controls poster="${h.url(posterFor(clip.poster))}" width="1280" height="720" aria-label="${esc(slot.alt[c.lang])}">
            <source src="${h.url(clip.mp4[720])}" type="video/mp4">
          </video></noscript>
          <button class="clip__toggle" type="button" hidden data-pause="${esc(c.doing.pauseOne(item.title))}" data-play="${esc(c.doing.playOne(item.title))}" aria-label="${esc(c.doing.playOne(item.title))}">${pauseGlyph}</button>
        </figure>`;
  };
  const d = c.doing.items;
  const deedText = (item) => `<h3>${esc(item.title)}</h3>
        <p>${esc(item.text)}</p>`;
  const tileSizes = '(min-width: 80rem) 37rem, (min-width: 48rem) 46vw, 100vw';
  const doing = `<section class="doing" id="${c.ids.doing}" aria-labelledby="doing-h">
  <div class="doing__band">
    <div class="wrap doing__head">
      <h2 id="doing-h">${esc(c.doing.heading)}</h2>
      <p class="doing__control">
        <button class="motion" type="button" hidden data-pause="${esc(c.doing.pauseAll)}" data-play="${esc(c.doing.playAll)}">${pauseGlyph}<span class="motion__label">${esc(c.doing.pauseAll)}</span></button>
        <span class="doing__hint">${esc(c.doing.hint)}</span>
      </p>
    </div>
    ${clipFigure(d[0], { sizes: '100vw', cls: 'clip--band' })}
  </div>
  <div class="wrap">
    <ul class="deeds">
      <li class="deed deed--lead">
        ${deedText(d[0])}
      </li>
      ${d
        .slice(1)
        .map((item) => `<li class="deed">
        ${clipFigure(item, { sizes: tileSizes })}
        ${deedText(item)}
      </li>`)
        .join('\n      ')}
    </ul>
  </div>
</section>`;

  // --- trailer ---------------------------------------------------------------------------------
  // Click to play: `preload="none"`, so no byte of the film is fetched before the visitor starts
  // it. With JavaScript the frame shows a lazy picture with one large play button, and the video
  // (taken out of the <noscript> by `site.js`, without its poster) appears when it plays; large
  // screens then get the 1080p file. Without JavaScript the <noscript> holds a plain player with
  // native controls, the 720p file and a poster. The `poster` attribute is kept out of the
  // scripted page because browsers fetch that file at once, however far down the video is.
  const t = ctx.trailer[c.lang];
  const mb = (file) => Math.round(ctx.bytes(file) / 1e6);
  const trailer = `<section class="trailer" id="${c.ids.trailer}" aria-labelledby="trailer-h">
  <div class="trailer__stage">
    <h2 id="trailer-h"><span class="plate">${esc(c.trailer.heading)}</span></h2>
    <div class="trailer__frame">
      <picture class="trailer__poster">
        ${h.img('trailerPoster', { sizes: '(min-width: 48rem) min(100vw - 4rem, 160vh), 100vw' })}
      </picture>
      <noscript><video class="trailer__video" controls tabindex="0" aria-describedby="trailer-description" playsinline preload="none" poster="${h.url(posterFor('trailerPoster'))}" width="${ctx.trailer.width}" height="${ctx.trailer.height}" aria-label="${esc(c.trailer.label)}" data-large="${h.url(t.src)}">
        <source src="${h.url(t.small)}" type="video/mp4">
        ${t.captions
          .map((k) => `<track kind="captions" src="${h.url(k.src)}" srclang="${k.srclang}" label="${esc(k.label)}"${k.default ? ' default' : ''}>`)
          .join('\n        ')}
        <p>${esc(c.trailer.fallback)} <a href="${h.url(t.src)}">${esc(c.trailer.download)}</a></p>
      </video></noscript>
      <button class="trailer__play" type="button" hidden><span class="trailer__play-icon" aria-hidden="true"></span><span class="trailer__play-label">${esc(c.trailer.play)}</span> <span class="trailer__play-time">${esc(ctx.trailer.duration)}</span></button>
    </div>
    <div class="trailer__foot">
      <div class="trailer__words">
        <p class="trailer__note">${esc(c.trailer.note(ctx.trailer.duration, mb(t.src), mb(t.small)))} <a href="${h.url(t.src)}" download>${esc(c.trailer.download)}</a></p>
        <details class="trailer__about">
          <summary>${esc(c.trailer.describe)}</summary>
          <p id="trailer-description">${esc(c.trailer.description)}</p>
        </details>
      </div>
      <p class="trailer__credit media-credit">${h.palaceLine()}. ${esc(c.trailer.music)} <a href="${c.credits.slug}/">${esc(c.trailer.allCredits)}</a></p>
    </div>
  </div>
</section>`;

  // --- the real place --------------------------------------------------------------------------
  const p = c.place;
  const place = `<section class="place" id="${c.ids.place}" aria-labelledby="place-h">
  <div class="sheet">
    <div class="sheet__cols">
      <div class="sheet__prose">
        <h2 id="place-h">${esc(p.heading)}</h2>
        ${p.paras.map((x) => `<p>${esc(x)}</p>`).join('\n        ')}
      </div>
      <div class="thennow">
        ${h.shot('placeToday', { sizes: '(min-width: 90rem) 29rem, (min-width: 40rem) 43vw, 88vw', caption: p.thenNow.today })}
        ${h.shot('place1789', { sizes: '(min-width: 90rem) 29rem, (min-width: 40rem) 43vw, 88vw', caption: p.thenNow.then })}
      </div>
    </div>
    <h3>${esc(p.legendHeading)}</h3>
    <dl class="legend">
      ${p.legend.map((l) => `<div><dt>${stamp(l.label)}</dt><dd>${esc(l.text)}</dd></div>`).join('\n      ')}
    </dl>
    <h3>${esc(p.sourcesHeading)}</h3>
    <ul class="sources">
      ${p.sources.map((s) => `<li><a href="${esc(s.href)}"${s.lang ? ` hreflang="${s.lang}"` : ''}>${esc(s.text)}</a></li>`).join('\n      ')}
    </ul>
    <p class="sheet__note">${esc(p.sourcesNote)}</p>
  </div>
</section>`;

  // --- how to play -----------------------------------------------------------------------------
  const k = c.play.keyboard;
  const play = `<section class="play" id="${c.ids.play}" aria-labelledby="play-h">
  <div class="wrap">
    <h2 id="play-h">${esc(c.play.heading)}</h2>
    <div class="play__grid">
      <div class="play__keys">
        <h3>${esc(k.heading)}</h3>
        <table class="keys">
          <caption class="vh">${esc(k.caption)}</caption>
          <thead><tr><th scope="col">${esc(k.colAction)}</th><th scope="col">${esc(k.colKeys)}</th></tr></thead>
          <tbody>
            ${k.rows.map(([a, keys]) => `<tr><th scope="row">${esc(a)}</th><td>${keys}</td></tr>`).join('\n            ')}
          </tbody>
        </table>
        <p class="play__note">${esc(k.note)}</p>
      </div>
      <div class="play__side">
        <h3>${esc(c.play.touch.heading)}</h3>
        <p>${esc(c.play.touch.text)}</p>
        <h3>${esc(c.play.browser.heading)}</h3>
        <ul>
          ${c.play.browser.items.map((x) => `<li>${esc(x)}</li>`).join('\n          ')}
        </ul>
      </div>
    </div>
  </div>
</section>`;

  // --- open source -----------------------------------------------------------------------------
  const openHref = {
    repo: cfg.repoUrl,
    contributing: `${cfg.repoUrl}/blob/main/CONTRIBUTING.md`,
    tasks: `${cfg.repoUrl}/tree/main/.mc/tasks`,
    news: cfg.newsUrl,
  };
  const open = `<section class="open" id="${c.ids.open}" aria-labelledby="open-h">
  <div class="wrap open__grid">
    <div>
      <h2 id="open-h">${esc(c.open.heading)}</h2>
      ${c.open.paras.map((x) => `<p>${esc(x)}</p>`).join('\n      ')}
    </div>
    <ul class="open__links">
      ${c.open.links.map((l) => `<li><a href="${openHref[l.key]}">${esc(l.text)}</a></li>`).join('\n      ')}
    </ul>
  </div>
</section>`;

  // --- questions -------------------------------------------------------------------------------
  const faq = `<section class="faq" id="${c.ids.faq}" aria-labelledby="faq-h">
  <div class="wrap faq__wrap">
    <h2 id="faq-h">${esc(c.faq.heading)}</h2>
    <div class="faq__list">
      ${c.faq.items
        .map((item) => `<details>
        <summary>${esc(item.q)}</summary>
        <p>${esc(item.a)}</p>
      </details>`)
        .join('\n      ')}
    </div>
  </div>
</section>`;

  const closing = `<section class="closing" id="closing" aria-labelledby="closing-h">
  <div class="wrap">
    ${lantern('closing__lantern')}
    <h2 id="closing-h">${esc(c.closing.line)} <span>${esc(c.closing.sub)}</span></h2>
    <a class="btn" href="${cfg.gameUrl}">${esc(c.closing.play)}</a>
    <p class="hero__note">${esc(c.closing.note)}</p>
  </div>
</section>`;

  return `${head(ctx, { title: c.meta.title, description: c.meta.description, path, otherPath, imageAlt: slots[heroLoop.poster].alt[c.lang] })}
<body id="top">
${bar(ctx, { homeHref: '#top', otherHref, anchors })}
<main id="main" tabindex="-1">
${hero}
${trailer}
${doing}
${journey}
${place}
${play}
${open}
${faq}
${closing}
</main>
${footer(ctx, { imprintHref: `${c.legal.imprint.slug}/`, privacyHref: `${c.legal.privacy.slug}/`, creditsHref: `${c.credits.slug}/` })}
</body>
</html>
`;
}

/** The credits page: everything shown and heard on the site, with author, source and licence. */
export function creditsPage(ctx, other) {
  const { c, cfg, base } = ctx;
  const h = createHelpers(ctx);
  const page = c.credits;
  const x = page.sections;
  const path = `${c.dir}${page.slug}/`;
  const otherPath = `${other.dir}${other.credits.slug}/`;
  const otherHref = c.lang === 'de' ? `../en/${other.credits.slug}/` : `../../${other.credits.slug}/`;
  const licences = `${cfg.repoUrl}/blob/main/public/assets/LICENSES.json`;
  const { music, sounds } = ctx.credits;
  return `${head(ctx, { title: page.metaTitle, description: page.metaDescription, path, otherPath, social: false })}
<body class="legal">
${bar(ctx, { homeHref: '../', otherHref, sections: false })}
<main id="main" tabindex="-1" class="legal__main">
  <div class="sheet sheet--narrow">
    <h1>${esc(page.title)}</h1>
    <p>${esc(page.intro)}</p>

    <h2>${esc(x.pictures.heading)}</h2>
    ${x.pictures.paras.map((p) => `<p>${esc(p)}</p>`).join('\n    ')}
    <p>${esc(x.pictures.icon)} <a href="${base}assets/LICENSE-lantern.txt">MIT</a>.</p>

    <h2>${esc(x.palace.heading)}</h2>
    ${x.palace.paras.map((p) => `<p>${esc(p)}</p>`).join('\n    ')}
    <p class="credit-line">${h.palaceLine()}</p>

    <h2>${esc(x.data.heading)}</h2>
    <ul>
      ${x.data.items
        .map(([what, who, licence, url]) => `<li>${esc(what)}: ${esc(who)}. <a href="${url === 'LICENSES' ? licences : url}">${esc(licence)}</a></li>`)
        .join('\n      ')}
    </ul>

    <h2>${esc(x.trailer.heading)}</h2>
    <h3>${esc(x.trailer.music)}</h3>
    <ul class="credit-list">
      ${music
        .map((m) => `<li><a href="${m.url}" lang="en">${c.lang === 'de' ? '„' : '“'}${esc(m.title)}${c.lang === 'de' ? '“' : '”'}</a> ${esc(x.trailer.by)} ${esc(m.author)}, ${esc(m.licence)}</li>`)
        .join('\n      ')}
    </ul>
    <h3>${esc(x.trailer.voice)}</h3>
    <p>${esc(x.trailer.voiceText)}</p>
    <h3>${esc(x.trailer.sounds)}</h3>
    <p>${esc(x.trailer.soundsIntro)}</p>
    <ul class="credit-list">
      ${sounds
        .map((s) => `<li><a href="${s.url}" lang="en">${c.lang === 'de' ? '„' : '“'}${esc(s.title)}${c.lang === 'de' ? '“' : '”'}</a> ${esc(x.trailer.by)} ${esc(s.author)} <span>(${esc(s.use[c.lang])})</span></li>`)
        .join('\n      ')}
    </ul>
    <p>${esc(x.trailer.gameSounds)}</p>

    <h2>${esc(x.fonts.heading)}</h2>
    <p>${esc(x.fonts.text)} ${esc(x.fonts.licences)}: <a href="${base}assets/fonts/OFL-IMFell.txt">IM Fell English</a>, <a href="${base}assets/fonts/OFL-Barlow.txt">Barlow</a>.</p>

    <p><a href="../">${esc(page.back)}</a></p>
  </div>
</main>
${footer(ctx, { imprintHref: `../${c.legal.imprint.slug}/`, privacyHref: `../${c.legal.privacy.slug}/`, creditsHref: './' })}
</body>
</html>
`;
}

/** Impressum / Datenschutz placeholders (the owner's checklist is in README.md). `kind` is 'imprint' or 'privacy'. */
export function legalPage(ctx, kind, other) {
  const { c } = ctx;
  const page = c.legal[kind];
  const path = `${c.dir}${page.slug}/`;
  const otherPath = `${other.dir}${other.legal[kind].slug}/`;
  // From /<slug>/ (de) or /en/<slug>/ (en) to the counterpart in the other language.
  const otherHref = c.lang === 'de' ? `../en/${other.legal[kind].slug}/` : `../../${other.legal[kind].slug}/`;
  return `${head(ctx, { title: page.metaTitle, description: page.intro, path, otherPath, noindex: true, social: false })}
<body class="legal">
${bar(ctx, { homeHref: '../', otherHref, sections: false })}
<main id="main" tabindex="-1" class="legal__main">
  <div class="sheet sheet--narrow">
    <p class="legal__banner"><strong>${esc(c.legal.banner)}</strong></p>
    <h1>${esc(page.title)}</h1>
    <p>${esc(page.intro)}</p>
    <h2>${esc(page.knownHeading)}</h2>
    <ul>
      ${page.known.map((x) => `<li>${esc(x)}</li>`).join('\n      ')}
    </ul>
    <p><a href="../">${esc(c.legal.back)}</a></p>
  </div>
</main>
${footer(ctx, { imprintHref: `../${c.legal.imprint.slug}/`, privacyHref: `../${c.legal.privacy.slug}/`, creditsHref: `../${c.credits.slug}/` })}
</body>
</html>
`;
}

/**
 * The 404 page: both languages on one page and fully self-contained (inline styles, system
 * fonts, no files of its own), because the host serves it for any missing address at any depth.
 * Only its two links point at the site root.
 */
export function notFoundPage(sitePath) {
  const root = esc(sitePath);
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="description" content="Diese Seite wurde nicht gefunden. Page not found.">
<meta name="color-scheme" content="dark">
<title>Seite nicht gefunden – Karlsberg Quest</title>
<style>
  html { background: #131a2a; color: #efe7d4; }
  body { position: relative; max-width: 40rem; margin: 0 auto; padding: clamp(2.5rem, 12vh, 7rem) 1.25rem 4rem 3.25rem; font: 1.125rem/1.55 'Avenir Next', 'Segoe UI', system-ui, sans-serif; }
  /* the surveyor's staff of the home page: banded red and white, a brass shoe at its foot */
  body::before { content: ''; position: absolute; left: 1.25rem; top: clamp(2.5rem, 12vh, 7rem); bottom: 3rem; width: 0.5rem; border-radius: 0.25rem 0.25rem 0 0; background: linear-gradient(#c9a05a, #c9a05a) bottom / 100% 1.5rem no-repeat, repeating-linear-gradient(to bottom, #b3202a 0 3.5rem, #ece5d3 3.5rem 7rem); }
  svg { display: block; width: 3rem; height: 3rem; margin-bottom: 1.25rem; color: #c9a05a; }
  h1, h2 { margin: 0 0 0.4em; font-family: 'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif; font-weight: 400; line-height: 1.05; text-wrap: balance; }
  h1 { font-size: clamp(2.5rem, 9vw, 4.5rem); }
  h2 { font-size: clamp(1.75rem, 6vw, 2.5rem); font-style: italic; }
  p { margin: 0 0 0.6rem; }
  section { margin-top: 2.5rem; padding-top: 2rem; border-top: 1px solid rgba(201, 160, 90, 0.4); }
  a { display: inline-flex; min-height: 44px; align-items: center; color: #f2c14e; text-decoration-thickness: 1px; text-underline-offset: 0.18em; }
  a:hover { text-decoration-thickness: 2px; }
  a:focus-visible { outline: 3px solid #f2c14e; outline-offset: 3px; }
</style>
</head>
<body>
<main>
${lantern().replace('class="lantern__glass"', 'fill="#f2c14e"').replace('class="lantern__flame"', 'fill="#fff4d0"')}
<h1>Diesen Weg gibt es nicht</h1>
<p>Die Seite wurde nicht gefunden. Vielleicht gab es sie 1789.</p>
<p><a href="${root}">Zur Startseite von Karlsberg Quest</a></p>
<section lang="en">
<h2>This path does not exist</h2>
<p>The page was not found. Perhaps it existed in 1789.</p>
<p><a href="${root}en/">To the Karlsberg Quest home page</a></p>
</section>
</main>
</body>
</html>
`;
}
