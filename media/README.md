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

The delivered videos and captions are in `site/media/` under content-hashed names (the first 12
hex digits of the file's SHA-256 before the extension). `src/video.json` maps each logical name
(`trailer-de.mp4`) to its stored name; `scripts/video.mjs` writes both:

```sh
node scripts/video.mjs trailer-de.mp4 trailer-de-720.mp4 trailer-de.vtt   # add or replace by name
node scripts/video.mjs --prefix uc- gehen-720.mp4                         # the clips carry the prefix uc-
node scripts/video.mjs --list
```

Replacing a file removes the old copy; `scripts/check.mjs` fails if a name and its content
disagree or if `site/media/` holds a video the manifest does not know. The two 720p trailers were
encoded locally from the delivered 1080p trailers:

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
| U1 | What you do: walk (a band across the page, 21:9 on wide screens) | `uc-gehen-*`, first frame `usecases/uc-gehen.jpg` | The visitor walks through the clearing where the palace stood |
| U2 | What you do: photograph | `uc-fotografieren-*`, `usecases/uc-fotografieren.jpg` | The phone's viewfinder with the roe doe and her fawn |
| U3 | What you do: sneak | `uc-schleichen-*`, `usecases/uc-schleichen.jpg` | Crouched in the snow while a hound of smoke trots past |
| U4 | What you do: fight (shown enlarged 1.25× around its focus) | `uc-kaempfen-*`, `usecases/uc-kaempfen.jpg` | The Schuldbuch's red ring, the roll out of it, the Bannlicht |
| U5 | What you do: choose | `uc-waehlen-*`, `usecases/uc-waehlen.jpg` | Hanne in the burning ballroom, three things marked on the floor |
| T1 | Trailer, before playback | `trailer/trailer-poster.jpg` | The burning palace, with the film's 2.39:1 bars |
| O1 / O2 | The real place (3:2) | `o1-quelle-heute.jpg`, `o2-quelle-1789.jpg` | The same camera at the spring, today and in 1789 |

Not used: `h1-hero-1440` (the hero uses the loop's own first frame, so the swap to video cannot be
seen), `hero-poster-portrait.jpg` (on portrait screens the page cuts the same first frame around
its focus point, for the same reason), `trailer-first-frame`, `trailer-en-subtitled.mp4`.

The five clips of "What you do" are silent, seamless loops of about six seconds, 16:9, delivered
as 1080p, 720p and 540p MP4 and 720p WebM (`usecases-export.json` has the details of each, among
them how its seam was closed). The picture under each clip is its first frame, taken from the
1080p file (`ffmpeg -i <clip>-1080.mp4 -frames:v 1 uc-<clip>.png`) and cut by `scripts/media.mjs`
like every other picture: a new clip needs its new first frame, or the start will show.

The stills D1 to D5 that this section showed before the clips are no longer on the page.

## How the pictures are cut

Each slot has an aspect ratio and a focus point `[x, y]` in `src/media.mjs`. The focus point is
used twice: for the crop to the slot's ratio, and as the CSS `object-position` where the layout
cuts further:

- the hero covers the screen (16:9 on wide screens, a 4:5 box on portrait screens);
- the wide journey stills are capped at 72 % of the screen height on wide screens and shown 4:3
  on phones;
- the walking clip is a 21:9 band on wide screens and 16:9 on phones.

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
to every picture and clip of the palace on the page; the clips "fight" and "choose" show it), below the trailer, in the footer of every page and
on the credits pages. The social cards carry it as part of the image. `scripts/check.mjs` fails
if one of these places loses it. The music and sound credits of the trailer are in
`src/credits.mjs`, taken from `CREDITS-export.md`.
