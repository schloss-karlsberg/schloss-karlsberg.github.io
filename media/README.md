# Media

Everything the page shows was captured in the game (after v0.15.2, highest graphics tier) and
delivered by the trailer project on 2026-12-09. This file says what fills which slot and how to
swap a picture or a video. The slot map in code is [`src/media.mjs`](../src/media.mjs).

| Folder | What | In git |
| --- | --- | --- |
| `stills/` | The 17 stills as 2560 × 1440 JPEG: the committed sources | yes |
| `masters/` | The same stills as lossless PNG (122 MB). `scripts/media.mjs` encodes from these when they are there, otherwise from `stills/` | no |
| `hero/` | The first frames of the two hero loops, lossless | yes |
| `trailer/` | The trailer poster | yes |
| `CREDITS-export.md`, `stills-export.json`, `manifest-export.json` | The delivery's own credits and descriptions, kept as the record | yes |

The delivered videos and captions are in `site/media/`. Their filenames carry the first 12
hex digits of their SHA-256 digest before the extension (`shasum -a 256 <file> | cut -c1-12`).
When replacing a file, recompute its digest, rename the file and update its path in
`src/media.mjs`; `scripts/check.mjs` fails if name and content disagree. The two 720p trailers were encoded locally from the
delivered 1080p trailers:

```sh
ffmpeg -i trailer-de.mp4 -vf scale=1280:720:flags=lanczos -c:v libx264 -profile:v high -pix_fmt yuv420p \
  -preset medium -crf 25 -maxrate 2400k -bufsize 4800k -c:a aac -b:a 128k -movflags +faststart trailer-de-720.mp4
```

## What fills each slot

| Slot | Where on the page | Source | Shows |
| --- | --- | --- | --- |
| H1 | Hero, behind the headline | `hero/hero-poster-1080.png` | February night 1793: the lit palace between the gate houses, the visitor in the snow. First frame of `hero-loop-*` |
| H1 (fire) | Hero, if `heroLoop` is `"fire"` | `hero/hero-fire-poster-1080.png` | The same camera on the night of the fire. First frame of `hero-fire-*` |
| J1 / J1b | Journey, today | `stills/j1-heute-wide.jpg`, `j1b-heute-trog.jpg` | The tour group on the forest path; the trough of the Karlsbergquelle |
| J2 / J2b | Journey, summer 1789 | `j2-1789-wide.jpg`, `j2b-1789-hanne.jpg` | The court of honour; Hanne at the building site |
| J3 / J3b | Journey, February 1793 | `j3-1793-02-wide.jpg`, `j3b-1793-02-meute.jpg` | The palace in the snow night; the pack |
| J4 / J4b | Journey, 28 July 1793 | `j4-1793-07-wide.jpg`, `j4b-1793-07-festsaal.jpg` | The palace burning; the ballroom |
| J5 / J5b | Journey, 1796 | `j5-1796-wide.jpg`, `j5b-1796-steinfresser.jpg` | The court as a stone yard; Steinfresser |
| D1 | What you do: walk and photograph (21:9, full width) | `d1-heute-weg.jpg` | The path along the Karlsbergweiher |
| D3 | What you do: sneak (4:3) | `d3-1793-02-schleichen.jpg` | Crouched in the snow, a hound close |
| D4 | What you do: fight (16:9) | `d4-kampf-schuldbuch.jpg` | The Schuldbuch and the Bannlicht |
| D5 | What you do: choose (16:9) | `d5-1793-07-wahl.jpg` | The choice in the burning ballroom |
| T1 | Trailer, before playback | `trailer/trailer-poster.jpg` | The burning palace, with the film's 2.39:1 bars |
| O1 / O2 | The real place (3:2) | `o1-quelle-heute.jpg`, `o2-quelle-1789.jpg` | The same camera at the spring, today and in 1789 |

Not used: `h1-hero-1440` (the hero uses the loop's own first frame, so the swap to video cannot be
seen), `hero-poster-portrait.jpg` (on portrait screens the page cuts the same first frame around
its focus point, for the same reason), `trailer-first-frame`, `trailer-en-subtitled.mp4`.

There is no D2 (the phone camera with the deer): "photograph" has no picture of its own. Its text
stands under D1 beside "walk", because both belong to the present-day wood that D1 shows. A still
of the photo mode would be the one worthwhile addition.

## How the pictures are cut

Each slot has an aspect ratio and a focus point `[x, y]` in `src/media.mjs`. The focus point is
used twice: for the crop to the slot's ratio, and as the CSS `object-position` where the layout
cuts further:

- the hero covers the screen (16:9 on wide screens, a 4:5 box on portrait screens);
- the wide journey stills are capped at 72 % of the screen height on wide screens and shown 4:3
  on phones;
- D1 is shown 16:9 on phones.

The chapter title stands on the lower left corner of each wide journey still, and the lower 40 %
of the still fades into the era's ground colour.

## Swapping a picture

1. Put the new source into `stills/` (and, if you have one, a PNG with the same base name into
   `masters/`).
2. Point the slot at it in `src/media.mjs`; set `focus`, the alt texts in both languages and
   `palace: true` if it shows the palace.
3. `node scripts/media.mjs <slot>`, then `node src/build.mjs` and `node scripts/check.mjs`.
4. If it is the hero picture: `node scripts/cards.mjs` renders the social cards again.

A new hero loop needs its exact first frame as the hero picture, or the swap from picture to video
will show.

## Attribution

The trailer, both hero loops and every picture marked `palace: true` show the palace
reconstruction, which is CC BY-SA 2.0 DE. This line has to stay wherever they are shown:

> Schlossrekonstruktion: Grundrisse teils nach Lageplan 2006, schloss-carlsberg.de · CC BY-SA 2.0 DE

The page prints the linked credit once at the head of the journey (it says there that it applies
to every picture of the palace on the page), below the trailer, in the footer of every page and
on the credits pages. The social cards carry it as part of the image. `scripts/check.mjs` fails
if one of these places loses it. The music and sound credits of the trailer are in
`src/credits.mjs`, taken from `CREDITS-export.md`.
