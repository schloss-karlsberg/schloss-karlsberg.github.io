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
 * @param {object} ctx  { c: content, cfg: site config, media: generated manifest, slots, video, base, assetVersion }
 */
export function createHelpers(ctx) {
  const { c, media, slots, base } = ctx;
  const url = (path) => `${base}${path}`;

  const srcset = (variants) => variants.map((v) => `${url(v.file)} ${v.width}w`).join(', ');

  /** Sources and <img> for one slot. `eager` marks the hero picture. */
  function img(name, { sizes, eager = false, alt, cls = '' }) {
    const entry = media[name];
    if (!entry) return `<div class="shot__missing">${esc(name)}</div>`;
    const jpg = entry.variants.jpg;
    const largest = jpg.at(-1);
    const fallback = jpg.find((v) => v.width >= 960) ?? largest;
    const text = alt ?? slots[name].alt[c.lang] ?? '';
    const sources = ['avif', 'webp']
      .filter((f) => entry.variants[f])
      .map((f) => `<source type="image/${f}" srcset="${srcset(entry.variants[f])}" sizes="${sizes}">`)
      .join('\n        ');
    return `${sources}
        <img${cls ? ` class="${cls}"` : ''} src="${url(fallback.file)}" srcset="${srcset(jpg)}" sizes="${sizes}" width="${largest.width}" height="${largest.height}" alt="${esc(text)}"${
          eager ? ' fetchpriority="high" decoding="async"' : ' loading="lazy" decoding="async"'
        }>`;
  }

  /** A framed still: <figure> with the picture, an optional caption and the placeholder tag. */
  function shot(name, { sizes, cls = '', caption = '' }) {
    const slot = slots[name];
    const tag = slot.placeholder
      ? `\n      <span class="shot__tag">${esc(c.placeholderTag)} ${esc(slot.label)}, ${slot.aspect.join(':')}</span>`
      : '';
    return `<figure class="shot ${cls}" style="--ar:${slot.aspect[0]}/${slot.aspect[1]}">
      <picture>
        ${img(name, { sizes })}
      </picture>${tag}${caption ? `\n      <figcaption>${esc(caption)}</figcaption>` : ''}
    </figure>`;
  }

  return { url, img, shot, srcset };
}

function head(ctx, { title, description, path, otherPath, noindex = false, social = true }) {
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
<meta property="og:image:alt" content="${esc(c.meta.ogImageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(c.meta.ogTitle)}">
<meta name="twitter:description" content="${esc(c.meta.ogDescription)}">
<meta name="twitter:image" content="${abs(og)}">
<meta name="twitter:image:alt" content="${esc(c.meta.ogImageAlt)}">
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

function bar(ctx, { homeHref, otherHref, sections = true }) {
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
      <a href="${otherHref}" lang="${c.other.lang}" hreflang="${c.other.lang}" title="${esc(c.other.aria)}">${c.other.short}<span class="vh"> – ${esc(c.other.label)}</span></a>
    </div>
    <a class="btn btn--small" href="${cfg.gameUrl}">${esc(c.nav.play)}</a>
  </div>
</header>`;
}

function footer(ctx, { imprintHref, privacyHref }) {
  const { c, cfg, base } = ctx;
  const f = c.footer;
  return `<footer class="foot">
  <h2 class="vh">${esc(f.heading)}</h2>
  <div class="foot__grid">
    <section>
      <h3>${esc(f.licenceHeading)}</h3>
      ${f.licence.map((p) => `<p>${esc(p)}</p>`).join('\n      ')}
    </section>
    <section>
      <h3>${esc(f.creditsHeading)}</h3>
      ${f.credits.map((p) => `<p>${esc(p)}</p>`).join('\n      ')}
    </section>
    <section>
      <h3>${esc(f.fontsHeading)}</h3>
      <p>${esc(f.fonts)}</p>
      <p>${esc(f.fontLicences)}: <a href="${base}assets/fonts/OFL-IMFell.txt">IM Fell English</a>, <a href="${base}assets/fonts/OFL-Barlow.txt">Barlow</a></p>
    </section>
    <nav aria-label="${esc(f.linksHeading)}">
      <h3>${esc(f.linksHeading)}</h3>
      <ul>
        <li><a href="${cfg.gameUrl}">${esc(f.links.play)}</a></li>
        <li><a href="${cfg.repoUrl}">${esc(f.links.repo)}</a></li>
        <li><a href="${cfg.repoUrl}/blob/main/public/assets/LICENSES.json">${esc(f.links.licences)}</a></li>
        <li><a href="${cfg.newsUrl}"${c.lang === 'en' ? ' hreflang="de"' : ''}>${esc(f.links.news)}</a></li>
        <li><a href="${imprintHref}">${esc(f.links.imprint)}</a></li>
        <li><a href="${privacyHref}">${esc(f.links.privacy)}</a></li>
      </ul>
    </nav>
  </div>
  <div class="foot__base">
    <p>${esc(f.version(cfg.gameVersion, f.versionDate))} ${esc(f.privacyLine)}</p>
    <p>${esc(f.disclaimer)}</p>
  </div>
</footer>`;
}

export function homePage(ctx) {
  const { c, cfg, video, slots, media } = ctx;
  const h = createHelpers(ctx);
  const otherHref = c.lang === 'de' ? 'en/' : '../';
  const path = c.dir;
  const otherPath = c.other.dir;

  // --- hero ------------------------------------------------------------------------------------
  const portrait = media.heroPortrait;
  const portraitSources = portrait
    ? ['avif', 'webp', 'jpg']
        .filter((f) => portrait.variants[f])
        .map(
          (f) =>
            `<source media="(max-aspect-ratio: 4/5)" type="image/${f === 'jpg' ? 'jpeg' : f}" srcset="${h.srcset(portrait.variants[f])}" sizes="100vw">`,
        )
        .join('\n        ')
    : '';
  const loop = video.heroLoop.length
    ? `\n    <video class="hero__loop" muted loop playsinline preload="none" disablepictureinpicture disableremoteplayback aria-hidden="true" tabindex="-1" data-loop='${JSON.stringify(
        video.heroLoop.map((s) => ({ ...s, src: h.url(s.src) })),
      )}'></video>`
    : '';
  const heroTag = slots.hero.placeholder
    ? `\n    <span class="shot__tag shot__tag--hero">${esc(c.placeholderTag)} ${slots.hero.label}, 16:9</span>`
    : '';

  const hero = `<section class="hero" aria-labelledby="titel">
  <div class="hero__media">
    <picture>
        ${portraitSources}
        ${h.img('hero', { sizes: '100vw', eager: true })}
    </picture>${loop}${heroTag}
  </div>
  <div class="hero__text">
    <h1 id="titel">${esc(c.hero.title)}</h1>
    <p class="hero__lead">${esc(c.hero.lead)}</p>
    <div class="hero__cta">
      <a class="btn" href="${cfg.gameUrl}">${esc(c.hero.play)}</a>
      <a class="link-quiet" href="#${c.ids.trailer}">${esc(c.hero.trailer)}</a>
    </div>
    <p class="hero__note">${esc(c.hero.playNote)}</p>
  </div>
  ${
    loop
      ? `<button class="hero__pause" type="button" hidden data-pause="${esc(c.hero.pause)}" data-resume="${esc(c.hero.resume)}" aria-pressed="false"><span class="hero__pause-icon" aria-hidden="true"></span><span class="vh">${esc(c.hero.pause)}</span></button>`
      : ''
  }
</section>`;

  // --- what it is ------------------------------------------------------------------------------
  const intro = `<section class="intro" aria-labelledby="intro-h">
  <div class="wrap intro__grid">
    <div class="intro__text">
      <h2 id="intro-h" class="vh">${esc(c.intro.heading)}</h2>
      ${c.intro.sentences.map((s, i) => `<p${i === 0 ? ' class="intro__first"' : ''}>${esc(s)}</p>`).join('\n      ')}
    </div>
    <aside class="slip" aria-labelledby="slip-h">
      <h3 id="slip-h">${esc(c.intro.factsTitle)}</h3>
      <dl>
        ${c.intro.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('\n        ')}
      </dl>
    </aside>
  </div>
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
        ${h.shot(era.wide, { sizes: '(min-width: 48rem) 92vw, 100vw', cls: 'shot--wide' })}
        <div class="era__body">
          ${era.body.map((p) => `<p>${esc(p)}</p>`).join('\n          ')}
        </div>
        <div class="era__aside">
          ${h.shot(era.detail, { sizes: '(min-width: 62rem) 26rem, 70vw', cls: 'shot--detail' })}
          <dl class="notes">
            ${era.notes.map((n) => `<div><dt>${stamp(n.label)}</dt><dd>${esc(n.text)}</dd></div>`).join('\n            ')}
          </dl>
        </div>
      </div>
    </li>`;
    })
    .join('\n    ');

  const journey = `<section class="journey" id="${c.ids.journey}" aria-labelledby="journey-h">
  <div class="wrap journey__head">
    <h2 id="journey-h">${esc(c.journey.heading)}</h2>
    <p class="lead">${esc(c.journey.lead)}</p>
  </div>
  <div class="journey__track">
    <div class="staff" aria-hidden="true"><span class="staff__light">${lantern('staff__lantern')}</span></div>
    <ol class="eras">
    ${eras}
    </ol>
  </div>
</section>`;

  // --- what you do -----------------------------------------------------------------------------
  const deed = (item, sizes) => {
    const slot = slots[item.slot];
    return `<li class="deed" style="--ratio:${(slot.aspect[0] / slot.aspect[1]).toFixed(4)}">
        ${h.shot(item.slot, { sizes })}
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.text)}</p>
      </li>`;
  };
  const d = c.doing.items;
  const doing = `<section class="doing" id="${c.ids.doing}" aria-labelledby="doing-h">
  <div class="wrap">
    <h2 id="doing-h">${esc(c.doing.heading)}</h2>
    <ul class="deeds">
      ${deed(d[0], '(min-width: 48rem) 55vw, 100vw')}
      ${deed(d[1], '(min-width: 48rem) 40vw, 100vw')}
      ${deed(d[2], '(min-width: 48rem) 40vw, 100vw')}
      ${deed(d[3], '(min-width: 48rem) 55vw, 100vw')}
      ${deed(d[4], '(min-width: 80rem) 76rem, 100vw')}
    </ul>
  </div>
</section>`;

  // --- trailer ---------------------------------------------------------------------------------
  const t = video.trailer[c.lang];
  // The poster is a lazy picture under the video, not the `poster` attribute: browsers fetch
  // that attribute's file at once, however far down the page the video is.
  const posterPicture = media.trailerPoster
    ? `<picture class="trailer__poster">
        ${h.img('trailerPoster', { sizes: '(min-width: 80rem) 76rem, 100vw', alt: '' })}
      </picture>`
    : '';
  const trailerBody = t.sources.length
    ? `${posterPicture}
      <video class="trailer__video" controls playsinline preload="none" width="${video.trailer.width}" height="${video.trailer.height}" aria-label="${esc(c.trailer.label)}">
        ${t.sources.map((s) => `<source src="${h.url(s.src)}" type="${s.type}">`).join('\n        ')}
        ${t.captions
          .map((k) => `<track kind="captions" src="${h.url(k.src)}" srclang="${k.srclang}" label="${esc(k.label)}"${k.default ? ' default' : ''}>`)
          .join('\n        ')}
        <p>${esc(c.trailer.fallback)} <a href="${h.url(t.sources.at(-1).src)}">${esc(c.trailer.download)}</a></p>
      </video>`
    : posterPicture;
  const trailer = `<section class="trailer" id="${c.ids.trailer}" aria-labelledby="trailer-h">
  <div class="wrap">
    <h2 id="trailer-h">${esc(c.trailer.heading)}</h2>
    <div class="trailer__frame">
      ${trailerBody}
    </div>
    <p class="trailer__note">${esc(c.trailer.note)}${t.duration ? ` ${esc(t.duration)}` : ''}</p>
    ${video.placeholder ? `<p class="trailer__note trailer__note--placeholder">${esc(c.trailer.placeholderNote)}</p>` : ''}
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
        ${h.shot('placeToday', { sizes: '(min-width: 62rem) 30rem, 100vw', caption: p.thenNow.today })}
        ${h.shot('place1789', { sizes: '(min-width: 62rem) 30rem, 100vw', caption: p.thenNow.then })}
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
          <thead class="vh"><tr><th scope="col">${esc(k.colAction)}</th><th scope="col">${esc(k.colKeys)}</th></tr></thead>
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

  const closing = `<section class="closing" aria-labelledby="closing-h">
  <div class="wrap">
    ${lantern('closing__lantern')}
    <h2 id="closing-h">${esc(c.closing.line)} <span>${esc(c.closing.sub)}</span></h2>
    <a class="btn" href="${cfg.gameUrl}">${esc(c.closing.play)}</a>
    <p class="hero__note">${esc(c.closing.note)}</p>
  </div>
</section>`;

  return `${head(ctx, { title: c.meta.title, description: c.meta.description, path, otherPath })}
<body id="top">
${bar(ctx, { homeHref: '#top', otherHref })}
<main id="main">
${hero}
${intro}
${journey}
${doing}
${trailer}
${place}
${play}
${open}
${faq}
${closing}
</main>
${footer(ctx, { imprintHref: `${c.legal.imprint.slug}/`, privacyHref: `${c.legal.privacy.slug}/` })}
</body>
</html>
`;
}

/** Impressum / Datenschutz placeholders. `kind` is 'imprint' or 'privacy'. */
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
<main id="main" class="legal__main">
  <div class="sheet sheet--narrow">
    <p class="legal__banner"><strong>${esc(c.legal.banner)}</strong></p>
    <h1>${esc(page.title)}</h1>
    <p>${esc(page.intro)}</p>
    <h2>${esc(page.todoHeading)}</h2>
    <ul>
      ${page.todo.map((x) => `<li>${esc(x)}</li>`).join('\n      ')}
    </ul>
    <h2>${esc(page.knownHeading)}</h2>
    <ul>
      ${page.known.map((x) => `<li>${esc(x)}</li>`).join('\n      ')}
    </ul>
    <p><a href="../">${esc(c.legal.back)}</a></p>
  </div>
</main>
${footer(ctx, { imprintHref: `../${c.legal.imprint.slug}/`, privacyHref: `../${c.legal.privacy.slug}/` })}
</body>
</html>
`;
}
