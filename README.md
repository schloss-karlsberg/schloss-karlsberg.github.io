# Karlsberg Quest: landing page

The landing page for [Karlsberg Quest](https://schloss-karlsberg.github.io/karlsberg-quest/), a
free, open-source 3D action RPG for the browser, set on the real terrain of Schloss Karlsberg near
Homburg (Saarland). German at `/`, English at `/en/`.

A static site: hand-written HTML, CSS and a little vanilla JavaScript. No framework, no runtime
dependencies, no third-party requests. The built pages are committed in [`site/`](site/); that
folder can be served as it is.

> **Status: ready except for the legal pages and the address.** Pictures, hero loop and trailer
> are the real ones, captured in the game. Impressum and Datenschutz are still placeholders, and
> the site address in `site.config.json` is one too: see
> [Before this goes online](#before-this-goes-online). Nothing here is deployed.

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

## The hero: night or fire

Two silent loops are built in, the same camera on two nights. One line in `site.config.json`
picks the one the page uses:

```json
"heroLoop": "night"
```

`"night"` is the February night of 1793 with the lit palace (the default); `"fire"` is the night
of 28 July 1793. Change it, then `node src/build.mjs` and, for the social cards,
`node scripts/cards.mjs`.

## Layout of the project

| Path | What |
| --- | --- |
| `site/` | The built site (committed). `index.html`, `en/index.html`, the credits pages, the legal placeholders, `404.html`, `assets/` and `media/` |
| `src/content/de.mjs`, `src/content/en.mjs` | All copy, written natively per language |
| `src/template.mjs` | The page templates (plain functions returning HTML) |
| `src/styles.css`, `src/site.js` | The stylesheet and the script, copied to `site/assets/` |
| `src/media.mjs` | The media slots: which source fills which slot, focus points, alt texts, video sources, the attribution line |
| `src/credits.mjs` | Music and sound credits of the trailer |
| `src/build.mjs` | Builds `site/` from the above |
| `scripts/media.mjs` | Cuts the responsive pictures (needs `ffmpeg`, `ffprobe`, `cwebp`) |
| `scripts/check.mjs` | Checks the built pages: no foreign hosts, no broken links, alt texts, headings |
| `scripts/serve.mjs` | Local preview server |
| `scripts/shots.mjs`, `scripts/cards.mjs` | Screenshots for review; social cards and PNG icons (need a Playwright install, see the files) |
| `media/` | Sources of the pictures and what fills which slot ([`media/README.md`](media/README.md)) |
| `site.config.json` | Site address, game address, repository, game version, hero loop |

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
  no analytics, no cookies, no storage writes and no embeds. `scripts/check.mjs` checks the generated resource URLs.
- It reads, and the play link works, without JavaScript. The script only upgrades the hero
  poster to the silent loop, keeps the top bar in view where space allows, preserves the current section when switching language, and enhances the trailer controls.
- The hero loop never starts under `prefers-reduced-motion`, with data saver reported by the browser, or when the
  browser refuses autoplay. The poster stays visible until playback begins. It loads after the page's `load` event and pauses
  off screen. A button pauses it. Small screens get the 720p file, large ones the 1080p; MP4 is
  tried first, WebM where H.264 is missing, and if neither plays the poster stays. The poster is
  the loop's first frame.
- The trailer has native controls, a captions track and a description of its scenes. The player
  uses `preload="none"` and defaults to 720p. On wide screens with a fine pointer, JavaScript
  selects 1080p on play if the browser reports no data-saving preference. Both pages link to the
  1080p download.
- Pictures come as AVIF, WebP and JPEG in several widths, with width and height set and lazy
  loading below the first screen.

## Weight

Measured on the built page, uncompressed as stored (HTML, CSS and JS shrink from about 95 KiB to
about 25 KiB with gzip):

| | First load, still hero | With the hero loop | Whole page scrolled, no video |
| --- | --- | --- | --- |
| 1280 px wide, 1× | 462 KiB, 11 requests | + 3.7 MB (1080p) | 826 KiB |
| 390 px wide, 3× | 624 KiB, 11 requests | + 1.6 MB (720p) | 1.5 MB |

The German and the English page weigh the same within a few KiB. The hero picture is 96 KiB
(AVIF, 1920 px) on both. The trailers each run 1:15: the 720p files are about 18 MB, the 1080p
files 49–50 MB, and nothing of them loads before play.

Video and caption file names carry a content hash, so a host may cache them for good. The build
reuses the tracked media, social cards and icons: a clean checkout rebuilds without the optional
media tools.

## Where the palace credit stands

The palace reconstruction is CC BY-SA 2.0 DE, and its attribution line has to be on every page
that shows it. The page prints the line, with the licence linked, in four places and nowhere
else: once at the head of the journey (for its stills and every other picture of the palace on
the page), under the trailer, in the footer of every page, and on the credits pages. The social
cards carry it in the picture. It does not sit under each still: there the chapter titles stand
on the pictures, and a caption per picture would break that. `scripts/check.mjs` fails if one of
the places loses the line.

## Before this goes online

1. **Impressum and Datenschutz.** `site/impressum/`, `site/datenschutz/`, `site/en/legal-notice/`
   and `site/en/privacy/` are placeholders that say what has to be filled in. They carry
   `noindex`. The texts live in `src/content/*.mjs` under `legal`.
2. **The address.** `siteUrl` in `site.config.json` is a placeholder (`karlsberg-quest.example`).
   Canonical links, `hreflang`, the social card address, `robots.txt` and `sitemap.xml` use it.
   Set it, set `siteUrlIsPlaceholder` to `false`, build.
3. **Hosting.** Serve `site/` from the address and path in the config. Serve `404.html` with a
   404 status for missing pages and support HTTP byte ranges for video seeking.
4. **A licence for this repository**, if it is to be public. The game is MIT; this project has no
   licence file yet. The pictures and videos that show the palace are bound by CC BY-SA 2.0 DE.

## Credits

- Typefaces: IM Fell English by Igino Marini and Barlow by The Barlow Project Authors, SIL Open
  Font License 1.1. Licence texts in `src/fonts/` and, on the site, in `assets/fonts/`.
- The lantern icon comes from the Karlsberg Quest repository (MIT, © 2026 Karlsberg Quest
  contributors).
- Pictures and videos are captured in the game. They show terrain data © GeoBasis-DE/LVGL-SL
  (2026), dl-de/by-2-0, data processed; map data © OpenStreetMap contributors, ODbL 1.0; and the
  palace reconstruction: „Schlossrekonstruktion: Grundrisse teils nach Lageplan 2006,
  schloss-carlsberg.de · CC BY-SA 2.0 DE“. That line is required wherever the trailer, a hero
  loop or a picture of the palace is shown; see `media/README.md`.
- Trailer music: “The Leviathan” by Eldritch Grim, CC0. Sounds and voice: see the credits pages
  (`site/nachweise/`, `site/en/credits/`) and `media/CREDITS-export.md`.
