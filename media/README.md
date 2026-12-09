# Media slots

What the landing page needs from the game: 20 stills, one silent hero loop, one trailer per
language. This file is the brief for whoever captures them. The slot map in code is
[`src/media.mjs`](../src/media.mjs); `scripts/media.mjs` cuts the responsive sizes.

Until the real media arrive, every slot holds a placeholder: a storyboard still from the game
repository (`docs/storyboard/img/`, 1280 × 720) in [`placeholder/`](placeholder/), and two
slideshow videos made from them. Each placeholder carries a yellow tag on the page with its slot
label, so the slots are easy to find in a browser.

## Rules for every still

- **Captured in the game**, on a real GPU at the highest quality tier. No mock-ups, no retouching
  that adds things the game does not show.
- **No HUD**, no prompts, no debug overlays, no subtitles, no mouse pointer. Two exceptions are
  named below (D2, and effects in D4).
- **Deliver 16:9 at 2560 × 1440** (minimum 1920 × 1080), PNG or JPEG at quality 92 or better, sRGB.
  The page crops each still to its slot's aspect ratio around a focus point. Compose for the crop
  named in the table and give the focus point in `stills.json` (`focus: [x, y]`, each 0 to 1,
  default `[0.5, 0.5]`). A still delivered in the slot's own aspect ratio is fine too.
- **Light and colour carry the era.** The page gives each era a ground colour and fades the wide
  still into it. The stills should sit in the same light: golden afternoon for today, bright
  summer for 1789, blue moonlight and one warm lantern for February 1793, fire glow under a dark
  sky for July 1793, cold dusty sun for 1796.
- The player figure (red jacket, green backpack) may be in the picture; from behind or in three
  quarter view reads best. It ties the stills together.

`stills.json`, one entry per file, is most useful like this:

```json
{ "file": "era-1789-wide.png", "slot": "J2", "shows": "…", "focus": [0.5, 0.45],
  "alt": { "de": "…", "en": "…" } }
```

Alt texts describe what is visible, in one sentence, without "Bild von" / "picture of".

## Hero

| Slot | Shows | Crop | Composition |
| --- | --- | --- | --- |
| **H1** hero poster | The one picture that says "a palace that is gone, and you in front of it". Suggested: the palace of 1789 or of the February night seen from below, lantern light, the figure small. It must be the **first frame of the hero loop**, pixel for pixel, so the swap from poster to video is invisible. | 16:9, full screen behind the headline (`object-fit: cover`) | The headline, the lead and the button stand in the **lower left**: roughly the left 60 % of the width and the lower 55 % of the height, under a dark scrim. Keep that area calm and not bright. Put the subject in the **upper half, between 50 % and 72 % of the width**. Overall rather dark than bright: the text is light. The top 8 % lies under the navigation bar. |
| **H2** hero poster, portrait (optional) | The same subject for portrait phones. | 4:5, min. 1080 × 1350 | Subject in the upper two thirds; the lower third fades to the page's ground. Without H2 the page crops H1 to its central 45 % of the width, which is why the H1 subject should sit between 50 % and 72 %. |

**Hero loop** (silent, behind the headline):

- 8 to 15 seconds, **seamless** (last frame leads into the first), one slow camera move or a
  still camera with moving light, snow, smoke or leaves. No cuts, no text, no HUD, no audio track.
- `hero-loop-1080.mp4` and `hero-loop-720.mp4`: H.264, `yuv420p`, `+faststart`, 25 or 30 fps.
  `hero-loop-1080.webm` and `hero-loop-720.webm`: VP9 or AV1.
- Target size: 720p at most about 2.5 MB, 1080p at most about 6 MB. The loop is decoration; it may
  be compressed hard. The scrim hides artefacts in the lower left.
- Poster frames: `hero-poster-1080.jpg` (and `.png` if available), the exact first frame.
- Optional: a portrait cut `hero-loop-portrait-720.mp4/.webm` (4:5, 720 × 900). Without it the
  phone layout shows the central 45 % of the landscape loop.
- The page never autoplays it under `prefers-reduced-motion`, with data saver on, or when autoplay
  is refused: then the poster stays. So the poster must stand on its own.

## The journey: one wide still and one detail per era

The wide still spans the page from the staff to the right edge. Its **lower 40 % fades into the
era's ground colour** and the chapter title stands on its **lower left corner**: keep that corner
quiet. On very wide screens the picture is cut to about 2.3:1 from the centre, so keep the subject
in the **central 75 % of the height**.

The detail (4:3, shown at up to 430 px wide; min. 1200 × 900 after the crop) is a close view: an
object, a face, a creature. It stands beside the text.

| Slot | Era, ground colour | Wide still (16:9) | Detail (4:3) |
| --- | --- | --- | --- |
| **J1** / **J1b** | Today, November afternoon. `#2a1b10` | The tour group on the forest path in golden backlight, autumn beeches, the guide ahead. Alternatives: the Felsenpfad, the Karlsbergweiher. | The trough of the Karlsbergquelle with the brass compass in the water. Alternative: the roe doe and her fawn. |
| **J2** / **J2b** | Summer 1789, the court. `#1c2e22` | The palace at its height: the gate with its flags and the court of honour behind, or the palace front from the slope, bright summer light. | A person of the court: Hanne, or the registry with its shelves. Alternative: the menagerie houses of the Karlslust at dusk. |
| **J3** / **J3b** | Night of 9 February 1793. `#141c33` | Snow, moonlight, the palace with every window lit, the lantern as the one warm light. | The pack: eyes in the fog, or the hounds close in the snow. Alternative: the huntsman (Pikeur) on horseback. |
| **J4** / **J4b** | 28 July 1793, the fire. `#2b1418` | The palace burning under a dark sky, seen from the spring or the slope; or the court of honour with the straw carts in the last light. | The ballroom in smoke with the chandelier; or the empty picture gallery with the pale rectangles on the damask. |
| **J5** / **J5b** | 1796, the ruin as a quarry. `#2b2a2b` | The roofless ruin and the stone yard, low cold sun; the Steinbrecher may stand in it. | Walls coming apart (Steinfraß), grains rising; or the carts with cut stone. |

## What you do: five stills

Shown in a mosaic: D1 and D2 share a row, D3 and D4 share a row, D5 runs full width.

| Slot | Shows | Crop | Notes |
| --- | --- | --- | --- |
| **D1** walk | The real terrain: a long view along a path, the pond, the rocks; the figure small in the landscape. | 16:9, shown up to 700 px wide | Present day. Depth matters more than detail. |
| **D2** photograph | The phone camera in use: the viewfinder with the doe and her fawn in it. | 4:3, shown up to 520 px wide | **The viewfinder frame of the photo mode stays in**: it shows the mechanic. Centre the animals; the crop cuts both sides of a 16:9 capture. |
| **D3** sneak | Night, crouched, the lantern low or out, the hounds or the huntsman near. | 4:3 | Dark is fine, but the figure and the threat must read at 400 px width. |
| **D4** fight | A fight in motion: the staff mid-swing or the Bannlicht cone, against Nebellinge, Mahnbriefe or a Steinfresser. A boss (the Schuldbuch) is welcome. | 16:9 | Attack rings and effects stay in. No health bars, no tracker. |
| **D5** choose | The party on the plateau at dusk, fairy lights, the table, the group. Alternative: the moment of the choice. | **21:9**, full width, cut from the middle of a 16:9 capture (focus about `[0.5, 0.42]`) | Everything important in the central 55 % of the height. |

## The real place: the same view twice

| Slot | Shows | Crop |
| --- | --- | --- |
| **O1** | A spot in the present day: the Karlsbergquelle with its trough, or the clearing of the court of honour. | 3:2, shown up to 480 px wide |
| **O2** | **The same camera position and direction in 1789**: the well house at the spring with the palace on the hill, or the court of honour with the palace around it. | 3:2 |

The pair only works if position, direction and focal length match. The page sets them one above
the other on a sheet of paper; both should be daylight pictures.

## Trailer

- `trailer-de.mp4` and `trailer-en.mp4`: 1920 × 1080, H.264 + AAC, `yuv420p`, `+faststart`.
  Optional `trailer-de.webm` / `trailer-en.webm`.
- `trailer-de.vtt` and `trailer-en.vtt`: WebVTT captions for everything spoken and for sounds that
  matter (`[Horn]`). The English page plays `trailer-en.mp4` with the English captions switched on.
  If the English trailer keeps the German voices, the English captions are its translation.
- **T1** `trailer-poster.jpg`, 16:9, 1920 × 1080: the frame shown before playback. If the poster
  carries a title, deliver `trailer-poster-de.jpg` and `trailer-poster-en.jpg`.
- The duration of each trailer (the page prints it), in `manifest.json`.
- The trailer is not preloaded; it loads when the visitor presses play.

## Social card

The 1200 × 630 card is rendered from H1 with the page's own type (`scripts/cards.mjs`). Nothing to
deliver, but H1 must survive a crop to 1.9:1 with the title in the lower left.

## Summary of files

```text
stills.json, manifest.json
hero-poster-1080.jpg                      H1 (first frame of the loop)
hero-poster-portrait.jpg                  H2, optional
hero-loop-1080.mp4/.webm, hero-loop-720.mp4/.webm
era stills                                J1 J1b J2 J2b J3 J3b J4 J4b J5 J5b
activity stills                           D1 D2 D3 D4 D5
then and now                              O1 O2
trailer-de.mp4, trailer-en.mp4, trailer-de.vtt, trailer-en.vtt, trailer-poster.jpg (T1)
```
