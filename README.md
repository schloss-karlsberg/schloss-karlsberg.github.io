# Karlsberg Quest: landing page

The landing page for [Karlsberg Quest](https://schloss-karlsberg.github.io/karlsberg-quest/), a
free, open-source 3D action RPG for the browser, set on the real terrain of Schloss Karlsberg near
Homburg (Saarland). German at `/`, English at `/en/`.

A static site: hand-written HTML, CSS and a little vanilla JavaScript. No framework, no runtime
dependencies, no third-party requests. The built pages are committed in [`site/`](site/); that
folder can be served as it is.

> **Status: phase 1.** The page is complete in both languages, but every picture, the hero loop
> and the trailer are **placeholders** (storyboard stills from the game repository, each tagged
> on the page). The slots and what they need are in [`media/README.md`](media/README.md).
> Before publishing, see [Before this goes online](#before-this-goes-online).

## Preview

```sh
node scripts/serve.mjs        # http://localhost:4173/   (English: /en/)
```

Any static file server pointed at `site/` works as well.

## The look: a survey sheet by lantern light

- **The world is dark, coloured and lit.** The page's ground is ink blue, and each of the five
  eras has its own ground and its own light, taken from the game's palette: leaf brown and low
  sun for today, lawn green and cream for 1789, moonlit blue for February 1793, smoke and fire
  for July 1793, cold stone for 1796. The pictures sink into their era's ground and the chapter
  title stands on them like a title card.
- **Facts lie on paper.** The history of the real place is a sheet of rag paper laid on the dark
  ground, the way the game lays parchment cards over its 3D world. The game's own labels (Fakt,
  Strittig, Fiktion) are carried over as stamps: they say what is documented and what is invented.
- **The spine is the surveyor's staff**, banded red and white, running down the journey with a
  brass plate for each date and a lantern that walks along it as you scroll. Its red is the red of
  the visitor's jacket, and that red is used for one thing only: the button that starts the game,
  cut like a punched ticket for the tour.
- **Two voices in the type.** The past prints in IM Fell English, the game's own typeface. The
  present speaks in Barlow, the lettering of trail signs and survey offices: navigation, keys,
  requirements, small print.
- **Motion is the lantern and the loop, nothing else.** The hero loop plays only where it is
  welcome; the lantern flickers; nothing slides in. Under `prefers-reduced-motion` all of it is off.

## Layout of the project

| Path | What |
| --- | --- |
| `site/` | The built site (committed). `index.html`, `en/index.html`, the legal placeholders, `assets/`, `media/` |
| `src/content/de.mjs`, `src/content/en.mjs` | All copy, written natively per language |
| `src/template.mjs` | The page templates (plain functions returning HTML) |
| `src/styles.css`, `src/site.js` | The stylesheet and the script, copied to `site/assets/` |
| `src/media.mjs` | The media slots: which source fills which slot, alt texts, video sources |
| `src/build.mjs` | Builds `site/` from the above |
| `scripts/media.mjs` | Cuts the responsive pictures (needs `ffmpeg`, `ffprobe`, `cwebp`) |
| `scripts/check.mjs` | Checks the built pages: no foreign hosts, no broken links, alt texts, headings |
| `scripts/serve.mjs` | Local preview server |
| `scripts/shots.mjs`, `scripts/cards.mjs` | Screenshots for review; social cards and PNG icons (need a Playwright install, see the files) |
| `media/README.md` | The brief for the stills and videos |
| `media/placeholder/` | The placeholder sources |
| `site.config.json` | Site address, game address, repository, game version |

## Working on it

```sh
node src/build.mjs            # write site/ from src/
node scripts/check.mjs        # check the built pages
node scripts/media.mjs        # after changing sources in src/media.mjs (then build again)
```

Node.js 20 or newer. There is nothing to install. `package.json` only names the scripts.

Copy changes go into `src/content/*.mjs`, then build. **Every factual statement on the page comes
from the game repository** (its README, `docs/PRD.md`, `docs/design/tour/`, the Codex notes in
`content/bible/07-codex.md`, the content note in `src/systems/story/strings.ts`). Keep it that
way: no invented quotes, reviews, numbers or features. The game version on the page is
`gameVersion` in `site.config.json`.

## What the page guarantees

- No requests to other hosts: fonts, pictures and videos are served from the site itself; no CDN,
  no analytics, no cookies, no embeds. `scripts/check.mjs` fails the build output if that changes.
- It reads, and the play link works, without JavaScript. The script only upgrades the hero
  poster to the silent loop and keeps the top bar in view.
- The hero loop never starts under `prefers-reduced-motion`, with data saver on, or when the
  browser refuses autoplay; the poster stays. It loads after the page's `load` event and pauses
  off screen. A button pauses it.
- The trailer is a plain `<video controls>` with a captions track and `preload="none"`.

## Before this goes online

1. **Impressum and Datenschutz.** `site/impressum/`, `site/datenschutz/`, `site/en/legal-notice/`
   and `site/en/privacy/` are placeholders that say what has to be filled in. They carry
   `noindex`. The texts live in `src/content/*.mjs` under `legal`.
2. **The address.** `siteUrl` in `site.config.json` is a placeholder (`karlsberg-quest.example`).
   Canonical links, `hreflang`, the social card address, `robots.txt` and `sitemap.xml` use it.
   Set it, set `siteUrlIsPlaceholder` to `false`, build.
3. **The media** (phase 2): replace the placeholders, see `media/README.md`.
4. **A licence for this repository**, if it is to be public. The game is MIT; this project has no
   licence file yet.

## Credits

- Typefaces: IM Fell English by Igino Marini and Barlow by The Barlow Project Authors, SIL Open
  Font License 1.1. Licence texts in `src/fonts/` and, on the site, in `assets/fonts/`.
- The lantern icon and the placeholder stills come from the Karlsberg Quest repository (MIT,
  © 2026 Karlsberg Quest contributors). The stills show the game, and with it terrain data
  © GeoBasis-DE/LVGL-SL (2026), dl-de/by-2-0, data processed; map data © OpenStreetMap
  contributors, ODbL 1.0; and a palace reconstruction whose floor plans partly follow the 2006
  site plan from schloss-carlsberg.de, CC BY-SA 2.0 DE. The page's footer carries these credits.
