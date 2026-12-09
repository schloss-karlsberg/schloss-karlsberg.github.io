// The media slots of the page: one entry per picture or video the layout shows.
//
// `src` is the source file (relative to the project root). `scripts/media.mjs` crops it to the
// slot's aspect ratio around `focus`, writes the responsive sizes to `site/media/` and records
// what it wrote in `src/media.generated.json`; the build reads that file and emits the <picture>
// markup. If a lossless master with the same name lies in `media/masters/` (git-ignored), the
// script encodes from it instead of the JPEG.
//
// `focus: [x, y]` (0 to 1) is used twice: for the crop to the slot's aspect ratio, and as the
// CSS `object-position` where the layout cuts the picture further (the era stills on wide
// screens, the hero everywhere).
//
// All pictures are stills captured in the game; what each one shows is in `media/README.md`.
// `palace: true` marks a picture that shows the palace reconstruction: it needs the attribution
// line (see `attribution` below), which the page prints under the trailer, once in the journey,
// in every footer and on the credits pages.

const S = 'media/stills';

const WIDE = [640, 960, 1280, 1920, 2560];
const TILE = [480, 800, 1200, 1600];
const SMALL = [400, 640, 960, 1280];

export const slots = {
  // --- Hero: the first frame of each hero loop, pixel for pixel --------------------------------
  hero: {
    label: 'H1',
    aspect: [16, 9],
    widths: [640, 960, 1280, 1920],
    src: 'media/hero/hero-poster-1080.png',
    focus: [0.6, 0.42],
    palace: true,
    alt: {
      de: 'Schneenacht im Februar 1793: Zwischen den Torhäusern leuchten alle Fenster des Schlosses. Davor steht eine kleine Gestalt in roter Jacke im Schnee.',
      en: 'A snowy night in February 1793: between the gate houses every window of the palace is lit. A small figure in a red jacket stands in the snow before it.',
    },
  },
  heroFire: {
    label: 'H1 (fire)',
    aspect: [16, 9],
    widths: [640, 960, 1280, 1920],
    src: 'media/hero/hero-fire-poster-1080.png',
    focus: [0.78, 0.42],
    palace: true,
    alt: {
      de: 'Die Brandnacht im Juli 1793: Hinter den Torhäusern steht das Schloss in Flammen, Rauch füllt den Himmel. Davor eine kleine Gestalt in roter Jacke.',
      en: 'The night of the fire in July 1793: behind the gate houses the palace stands in flames, smoke fills the sky. A small figure in a red jacket stands before it.',
    },
  },

  // --- The journey: one wide still and one detail per era ---------------------------------------
  eraHeute: {
    label: 'J1',
    aspect: [16, 9],
    widths: WIDE,
    src: `${S}/j1-heute-wide.jpg`,
    focus: [0.5, 0.55],
    alt: {
      de: 'Eine Wandergruppe geht im goldenen Novemberlicht einen Waldweg zwischen Buchen entlang, von hinten gesehen.',
      en: 'A group of walkers follows a forest path between beech trees in golden November light, seen from behind.',
    },
  },
  eraHeuteDetail: {
    label: 'J1b',
    aspect: [4, 3],
    widths: SMALL,
    src: `${S}/j1b-heute-trog.jpg`,
    focus: [0.5, 0.5],
    alt: {
      de: 'Ein steinerner Brunnentrog im Wald mit dem Schild „Karlsbergquelle“. Im Wasser glänzt etwas aus Messing.',
      en: 'A stone trough in the woods with the sign “Karlsbergquelle”. Something brass glints in the water.',
    },
  },
  era1789: {
    label: 'J2',
    aspect: [16, 9],
    widths: WIDE,
    src: `${S}/j2-1789-wide.jpg`,
    focus: [0.5, 0.4],
    palace: true,
    alt: {
      de: 'Der Ehrenhof von Schloss Karlsberg im Sommer 1789, die helle Front im Abendlicht. Rechts geht eine Gestalt in roter Jacke mit einem Messstab.',
      en: 'The court of honour of Schloss Karlsberg in the summer of 1789, the pale front in evening light. On the right a figure in a red jacket walks with a surveyor’s staff.',
    },
  },
  era1789Detail: {
    label: 'J2b',
    aspect: [4, 3],
    widths: SMALL,
    src: `${S}/j2b-1789-hanne.jpg`,
    focus: [0.55, 0.5],
    alt: {
      de: 'Hanne, die Witwe eines Steinhauers, steht mit einem Korb an einem Baugerüst.',
      en: 'Hanne, a stonemason’s widow, stands with a basket beside scaffolding.',
    },
  },
  era179302: {
    label: 'J3',
    aspect: [16, 9],
    widths: WIDE,
    src: `${S}/j3-1793-02-wide.jpg`,
    focus: [0.58, 0.42],
    palace: true,
    alt: {
      de: 'Das Schloss in einer Schneenacht unter Sternen. In der Mitte leuchten die Fenster des Hauptbaus, davor steht eine kleine Gestalt im Schnee.',
      en: 'The palace on a snowy night under the stars. In the middle the windows of the main building are lit; a small figure stands in the snow before it.',
    },
  },
  era179302Detail: {
    label: 'J3b',
    aspect: [4, 3],
    widths: SMALL,
    src: `${S}/j3b-1793-02-meute.jpg`,
    focus: [0.45, 0.5],
    alt: {
      de: 'Hunde aus Rauch mit glühenden Augen stehen dicht im Frostnebel.',
      en: 'Hounds made of smoke with glowing eyes stand close together in the frost fog.',
    },
  },
  era179307: {
    label: 'J4',
    aspect: [16, 9],
    widths: WIDE,
    src: `${S}/j4-1793-07-wide.jpg`,
    focus: [0.6, 0.42],
    palace: true,
    alt: {
      de: 'Das Schloss brennt unter schwarzem Himmel. Flammen schlagen aus den Fenstern, Rauchsäulen und Funken steigen auf.',
      en: 'The palace burns under a black sky. Flames come out of the windows; columns of smoke and sparks rise.',
    },
  },
  era179307Detail: {
    label: 'J4b',
    aspect: [4, 3],
    widths: SMALL,
    src: `${S}/j4b-1793-07-festsaal.jpg`,
    focus: [0.5, 0.5],
    palace: true,
    alt: {
      de: 'Im Festsaal brennt es vor den hohen Fenstern. An der Decke hängt ein Kronleuchter.',
      en: 'Fire burns in front of the tall windows of the ballroom. A chandelier hangs from the ceiling.',
    },
  },
  era1796: {
    label: 'J5',
    aspect: [16, 9],
    widths: WIDE,
    src: `${S}/j5-1796-wide.jpg`,
    focus: [0.3, 0.45],
    palace: true,
    alt: {
      de: 'Der Schlosshof 1796: kahler Boden und Mauerstümpfe im fahlen Licht, links eine kleine Gestalt in roter Jacke.',
      en: 'The palace court in 1796: bare ground and stumps of walls in pale light, a small figure in a red jacket on the left.',
    },
  },
  era1796Detail: {
    label: 'J5b',
    aspect: [4, 3],
    widths: SMALL,
    src: `${S}/j5b-1796-steinfresser.jpg`,
    focus: [0.42, 0.55],
    alt: {
      de: 'Zwei Wesen aus Steinquadern mit glühenden Fugen stehen in einem roten Ring im Gras.',
      en: 'Two creatures made of stone blocks with glowing seams stand in a red ring in the grass.',
    },
  },

  // --- What you do -------------------------------------------------------------------------------
  doWalk: {
    label: 'D1',
    aspect: [21, 9],
    widths: WIDE,
    src: `${S}/d1-heute-weg.jpg`,
    focus: [0.5, 0.62],
    alt: {
      de: 'Ein Weg führt am Karlsbergweiher entlang durch den Herbstwald. Darauf geht, ganz klein, eine Gestalt in roter Jacke.',
      en: 'A path runs along the Karlsbergweiher pond through the autumn wood. On it, very small, walks a figure in a red jacket.',
    },
  },
  doSneak: {
    label: 'D3',
    aspect: [4, 3],
    widths: TILE,
    src: `${S}/d3-1793-02-schleichen.jpg`,
    focus: [0.4, 0.5],
    alt: {
      de: 'Geduckt im Schnee, den Messstab auf dem Rücken. Wenige Schritte voraus steht ein Hund aus Rauch mit glühenden Augen.',
      en: 'Crouched in the snow, the surveyor’s staff on the back. A few steps ahead stands a hound of smoke with glowing eyes.',
    },
  },
  doFight: {
    label: 'D4',
    aspect: [16, 9],
    widths: TILE,
    src: `${S}/d4-kampf-schuldbuch.jpg`,
    focus: [0.5, 0.5],
    alt: {
      de: 'Ein riesiges aufgeschlagenes Buch mit Flügeln aus Seiten schwebt in der Dämmerung. Davor steht eine Gestalt in roter Jacke, um die Funken stieben.',
      en: 'A giant open book with wings of pages hovers at dusk. In front of it stands a figure in a red jacket in a spray of sparks.',
    },
  },
  doChoose: {
    label: 'D5',
    aspect: [16, 9],
    widths: TILE,
    src: `${S}/d5-1793-07-wahl.jpg`,
    focus: [0.5, 0.5],
    palace: true,
    alt: {
      de: 'Im brennenden Festsaal wartet rechts Hanne. Am Boden markieren helle Ringe drei Gegenstände, von denen sich einer retten lässt.',
      en: 'Hanne waits on the right of the burning ballroom. Bright rings mark three objects on the floor. You can save one of them.',
    },
  },

  // --- Trailer poster (carries the film's 2.39:1 bars, like the trailer itself) ------------------
  trailerPoster: {
    label: 'T1',
    aspect: [16, 9],
    widths: [640, 960, 1280, 1920],
    src: 'media/trailer/trailer-poster.jpg',
    palace: true,
    alt: { de: '', en: '' }, // decorative: the play button names the video
  },

  // --- The real place: the same camera today and in 1789 ----------------------------------------
  placeToday: {
    label: 'O1',
    aspect: [3, 2],
    widths: [480, 800, 1200],
    src: `${S}/o1-quelle-heute.jpg`,
    focus: [0.5, 0.5],
    alt: {
      de: 'Blick von der Karlsbergquelle zum Schlossberg heute: dichter Wald, Stamm an Stamm.',
      en: 'The view from the Karlsbergquelle towards the palace hill today: dense wood, trunk after trunk.',
    },
  },
  place1789: {
    label: 'O2',
    aspect: [3, 2],
    widths: [480, 800, 1200],
    src: `${S}/o2-quelle-1789.jpg`,
    focus: [0.62, 0.5],
    palace: true,
    alt: {
      de: 'Derselbe Blick 1789: ein offener Hang, oben die hellen Gebäude des Schlosses.',
      en: 'The same view in 1789: an open slope with the pale palace buildings on top.',
    },
  },
};

// --- Video ----------------------------------------------------------------------------------------
// Paths are relative to `site/`. The files are copied there as delivered (see media/README.md).

/**
 * The two silent hero loops. Which one the page uses is `heroLoop` in `site.config.json`
 * ("night" or "fire"). Sources are tried in this order: per size MP4 first (every browser that
 * plays video plays it, and here it is the smaller file), WebM as the fallback where H.264 is
 * missing. `minWidth` is the viewport width in CSS pixels from which a source is used.
 */
const loop = (files) => files.map((file) => ({
  src: `media/${file}`,
  type: file.endsWith('.mp4') ? 'video/mp4' : 'video/webm',
  minWidth: file.includes('-1080.') ? 1024 : 0,
}));
export const heroLoops = {
  night: { poster: 'hero', sources: loop([
    'hero-loop-1080.71cca1223ce1.mp4',
    'hero-loop-1080.9405d68f0399.webm',
    'hero-loop-720.32ccc31a5a8f.mp4',
    'hero-loop-720.73ff290cb606.webm',
  ]) },
  fire: { poster: 'heroFire', sources: loop([
    'hero-fire-1080.115e05bd5a31.mp4',
    'hero-fire-1080.ba982af21f03.webm',
    'hero-fire-720.e45ed75a2aa1.mp4',
    'hero-fire-720.f08a9e50434f.webm',
  ]) },
};

export const trailer = {
  width: 1920,
  height: 1080,
  duration: '1:15',
  de: {
    src: 'media/trailer-de.2ae5a364694e.mp4',
    small: 'media/trailer-de-720.8d0089eb6987.mp4', // native default; wide desktops can request 1080p
    // German sound, German captions: available, not switched on.
    captions: [{ src: 'media/trailer-de.98d2c646cb6c.vtt', srclang: 'de', label: 'Deutsch', default: false }],
  },
  en: {
    src: 'media/trailer-en.8416c4acc42f.mp4',
    small: 'media/trailer-en-720.22889360099c.mp4',
    // English titles, German voice: the English captions are switched on.
    captions: [{ src: 'media/trailer-en.6a00f5663bd3.vtt', srclang: 'en', label: 'English', default: true }],
  },
};

/** The line that must accompany the trailer, the hero loops and every `palace: true` picture. */
export const attribution = {
  de: 'Schlossrekonstruktion: Grundrisse teils nach Lageplan 2006, schloss-carlsberg.de · CC BY-SA 2.0 DE',
  en: 'Palace reconstruction: floor plans partly after the 2006 site plan, schloss-carlsberg.de · CC BY-SA 2.0 DE',
  licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.0/de/',
};
