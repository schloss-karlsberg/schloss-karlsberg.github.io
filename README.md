# Karlsberg Quest: landing page

The landing page for [Karlsberg Quest](https://schloss-karlsberg.github.io/karlsberg-quest/), a
free, open-source 3D action RPG for the browser, set on the real terrain of Schloss Karlsberg near
Homburg (Saarland). German at `/`, English at `/en/`.

**Live:** https://schloss-karlsberg.github.io/ (served from this repository by GitHub Pages; the
game itself stays at [`/karlsberg-quest/`](https://schloss-karlsberg.github.io/karlsberg-quest/)).

Related repositories:

- [schloss-karlsberg/karlsberg-quest](https://github.com/schloss-karlsberg/karlsberg-quest): the game.
- [schloss-karlsberg/karlsberg-quest-trailer](https://github.com/schloss-karlsberg/karlsberg-quest-trailer):
  the intro trailer, hero loops and stills shown here (a HyperFrames project). The final video
  files are served from this repository's `site/media/`.

A static site: hand-written HTML, CSS and a little vanilla JavaScript. No framework, no runtime
dependencies, no third-party requests. The built pages are committed in [`site/`](site/); that
folder is deployed as it is by [`.github/workflows/pages.yml`](.github/workflows/pages.yml) on
every push to `main` (the workflow runs `scripts/check.mjs` first and builds nothing).

> **Status:** pictures, hero loop and trailer are the real ones, captured in the game. Impressum
> and Datenschutz are still placeholders: see
> [Before you call this finished](#before-you-call-this-finished).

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
- **Motion is the game, shown, and the lantern.** The hero loop and the five clips of "Was du
  tust" play only where they are welcome; the lantern takes the light of the era it stands in;
  nothing slides in. The rules are below.

## Motion rules

1. Three things move by themselves: the hero loop, the five clips of "Was du tust", and the
   lantern's glow, which swells once when it enters an era. Nothing fades or slides in on scroll.
2. Every video starts from a picture that is its own first frame, starts only after the page has
   loaded and only while it is in view, pauses out of view and in a hidden tab, and has a visible,
   keyboard-operable control that pauses it. Phones decode at most two clips at once.
3. Under `prefers-reduced-motion: reduce` and with data saving on, nothing plays, eases or swells
   by itself: the pictures stay, and a clip starts only when the visitor asks for it.
4. One easing (`--ease`) and three durations: `--t-fast` (150 ms) answers pointer and focus,
   `--t-state` (300 ms) is a change of state (the bar's ground, a clip starting, the lantern's
   colour), `--t-swap` (1200 ms) is the hero's swap from picture to video.
5. Only opacity, colour and transform change, never layout: nothing on the page moves another
   thing out of its place.

## The page, top to bottom

1. **Hero:** the name, one sentence, two actions ("Jetzt spielen" and "Trailer ansehen" with the
   trailer's length) and, in the lower right corner like the title block of a survey sheet, four
   plain facts (playtime, length, language, age).
2. **Trailer:** the second screen. The frame is as large as the screen under the bar allows, so
   the whole film is in view; its size note, description, captions and the palace credit stand
   under it. The hero's trailer link jumps here and starts the film.
3. **Was du tust:** the walking band and four clips.
4. **The journey:** the story in two sentences, then the five eras along the staff, each with one
   wide still, its text with the Fakt/Fiktion notes as footnotes, and one large detail still.
5. **The real place** (the paper sheet), **how to play**, **open source**, **questions**, the
   closing line and the footer.

`scripts/check.mjs` fails if the sections leave this order or the trailer no longer follows the
hero.

Type sizes are tokens at the top of `src/styles.css` (`--fs-era`, `--fs-h2`, `--fs-h3`,
`--fs-lead`, `--fs-serif`, `--fs-sans`, `--fs-ui`, `--fs-small`, `--fs-label`); sections share one
vertical rhythm (`--section`). Use them instead of new one-off sizes.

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
| `src/video.json`, `scripts/video.mjs` | The manifest of every video and captions file (logical name to content-hashed file), and the script that adds or replaces one |
| `src/credits.mjs` | Music and sound credits of the trailer |
| `src/build.mjs` | Builds `site/` from the above |
| `scripts/media.mjs` | Cuts the responsive pictures (needs `ffmpeg`, `ffprobe`, `cwebp`) |
| `scripts/check.mjs` | Checks the built pages: no foreign hosts, no broken links, alt texts, headings |
| `scripts/serve.mjs` | Local preview server |
| `scripts/verify-live.sh` | After a deploy: fails unless the live site serves `site/` byte for byte (`bash scripts/verify-live.sh https://schloss-karlsberg.github.io/ 0` checks once) |
| `scripts/shots.mjs`, `scripts/cards.mjs` | Screenshots for review; social cards and PNG icons (need a Playwright install, see the files) |
| `media/` | Sources of the pictures and what fills which slot ([`media/README.md`](media/README.md)) |
| `site.config.json` | Site address, game address, repository, game version, hero loop |
| `.github/workflows/pages.yml` | Checks `site/`, deploys it to GitHub Pages, then fetches the live pages and fails unless they serve this very build |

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
  1080p download. The hero's "Trailer ansehen" link is a plain link to the trailer's section; with
  JavaScript the same click also starts the film with sound and puts the keyboard focus on it;
  Back from there pauses the film.
  A new cut is a small swap: `node scripts/video.mjs` with the new files (same names), the
  duration and poster in `src/media.mjs`, the description in `src/content/*.mjs` (`trailer`), a
  build. The length on the hero's link, on the play button and in the note all come from that
  one `duration`, and `scripts/check.mjs` fails when it differs from the length in the files'
  own headers by more than a second.
- The five clips of "Was du tust" are each a lazy picture (the clip's first frame) with a video
  over it. A clip gets a file and plays only while it is in view; phones get 540p and at most two
  clips at once, tablets and desktops 720p (WebM where it is clearly smaller and the browser
  plays VP9, MP4 otherwise and as the fallback), 1080p only where a clip is shown wide
  (wider than 1280 CSS pixels, or from 900 CSS pixels on a dense screen: the walking band on a
  laptop). One button pauses or plays the section, and each clip is its own button.
  Under reduced motion and data saving no clip loads until it is asked for. Without JavaScript
  each clip is a plain player with native controls.
- Pictures come as AVIF, WebP and JPEG in several widths, with width and height set and lazy
  loading below the first screen. The first frames of the five clips are encoded a step softer
  (`quality: 'frame'` in `src/media.mjs`): they come out of a compressed video and give way to it.

## Weight

Measured on the built page, uncompressed as stored (HTML, CSS and JS shrink from about 121 KiB
to about 31 KiB with gzip):

| | First load, still hero | With the hero loop | "Was du tust", when scrolled through |
| --- | --- | --- | --- |
| 1280 px wide, 1× | 483 KiB, 14 requests | + 3.7 MB (1080p) | + 3.8 MB of clips (720p) |
| 390 px wide, 3× | 533 KiB, 14 requests | + 1.6 MB (720p) | + 2.8 MB of clips (540p) |

The first load now includes the trailer's poster (34 KiB) and the first frames of the five clips
(about 110 KiB at 1280 px, 190 KiB at 390 px), because both stand right under the hero and the
browser's lazy loading fetches them ahead.

On a dense laptop screen (1280 px wide, 2×) the walking band takes its 1080p file, so the clips
come to about 5.5 MB there instead of 3.8 MB.

The German and the English page weigh the same within a few KiB. The hero picture is 96 KiB
(AVIF, 1920 px) on both. No clip's video loads before it nears the screen, and none at all under reduced
motion or data saving. The trailers (third cut) each run 1:33 (93.5 s): the 720p files are about 11 MB,
the 1080p files 28 MB, and nothing of them loads before play.

Video and caption file names carry a content hash, so a host may cache them for good. The build
reuses the tracked media, social cards and icons: a clean checkout rebuilds without the optional
media tools.

## Where the palace credit stands

The palace reconstruction is CC BY-SA 2.0 DE, and its attribution line has to be on every page
that shows it. The page prints the line, with the licence linked, in four places and nowhere
else: once at the head of the journey (for its stills and every other picture or clip of the
palace on the page, among them the clips "Kämpfen" and "Entscheiden"), under the trailer, in the footer of every page, and on the credits pages. The social
cards carry it in the picture. It does not sit under each still: there the chapter titles stand
on the pictures, and a caption per picture would break that. `scripts/check.mjs` fails if one of
the places loses the line.

## Before you call this finished

1. **Impressum and Datenschutz.** `site/impressum/`, `site/datenschutz/`, `site/en/legal-notice/`
   and `site/en/privacy/` are public placeholders: a short "this page will be completed" line and
   the technical facts (static page, no cookies, no tracking, no third-party requests, hosted on
   GitHub Pages, which processes visitors' IP addresses). They carry `noindex`. The texts live in
   `src/content/*.mjs` under `legal`. Still to be written by the operator:
   - **Impressum / legal notice:** name and postal address of the provider; a way to make contact
     quickly by electronic means (usually an e-mail address); for an association or a company:
     legal form, authorised representatives, register and registration number; if applicable,
     the person responsible for editorial content; confirm which details this site needs.
   - **Datenschutz / privacy:** name and contact details of the controller; the hosting provider
     (GitHub Pages), which access data it logs (IP address, time, requested file), on what legal
     basis and for how long; whether a data processing agreement exists and whether data is
     transferred to a third country; the rights of data subjects (access, rectification,
     erasure, restriction, objection, complaint to a supervisory authority); a note on the
     external link to the game.

   Once they are written, remove the placeholder banner (`legal.banner` and the `legal__banner`
   check in `scripts/check.mjs`) and build.
2. **A licence for this repository** (see [Licence](#licence)).
3. **The hero loop:** `"night"` or `"fire"` in `site.config.json` (see above).

## Hosting

`site/` is served by GitHub Pages as the organisation site of `schloss-karlsberg`, so
`robots.txt`, `sitemap.xml` and `404.html` sit at the domain root. `404.html` is self-contained
and links to `/` and `/en/`; GitHub Pages serves it with a 404 status for missing pages outside
the project sites (the game at `/karlsberg-quest/` is its own project site and is not affected).
`siteUrl` in `site.config.json` is the address used for canonical links, `hreflang`, the social
card address, `robots.txt` and `sitemap.xml`; change it and build if the site ever moves.

## Credits

- Typefaces: IM Fell English by Igino Marini and Barlow by The Barlow Project Authors, SIL Open
  Font License 1.1. Licence texts in `src/fonts/` and, on the site, in `assets/fonts/`.
- The lantern icon comes from the Karlsberg Quest repository (MIT, © 2026 Karlsberg Quest
  contributors; `src/LICENSE-lantern.txt`).
- Pictures and videos are captured in the game. They show terrain data © GeoBasis-DE/LVGL-SL
  (2026), dl-de/by-2-0, data processed; map data © OpenStreetMap contributors, ODbL 1.0; and the
  palace reconstruction: „Schlossrekonstruktion: Grundrisse teils nach Lageplan 2006,
  schloss-carlsberg.de · CC BY-SA 2.0 DE“. That line is required wherever the trailer, a hero
  loop or a picture of the palace is shown; see `media/README.md`.
- Trailer music: “The Leviathan” by Eldritch Grim, CC0. Sounds and voice (the game's synthetic,
  CC0 voice clips of Quirin Laub): see the credits pages (`site/nachweise/`, `site/en/credits/`)
  and [`media/CREDITS-export.md`](media/CREDITS-export.md).

## Licence

No licence has been chosen for this repository yet; third-party material keeps its own licence
as listed in the credits above, on the credits pages and in `media/CREDITS-export.md`. The
required attribution lines (above all the palace reconstruction, CC BY-SA 2.0 DE) stay on the
page as they are.
