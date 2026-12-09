// The media slots of the page: one entry per picture or video the layout shows.
//
// `src` is the source file (relative to the project root). `scripts/media.mjs` crops it to the
// slot's aspect ratio, writes the responsive sizes to `site/media/` and records what it wrote in
// `src/media.generated.json`; the build reads that file and emits the <picture> markup.
//
// PHASE 1: every `src` points at a placeholder (a storyboard still from the game repository,
// 1280 x 720). `placeholder: true` draws a visible tag on the picture. Phase 2 swaps the sources
// for the exported stills, sets `placeholder: false` and writes the final alt texts.

const P = 'media/placeholder';

/** Widths are capped at the source width by the media script. */
const WIDE = [640, 960, 1280, 1920, 2560];
const MID = [480, 800, 1200, 1600];
const SMALL = [400, 640, 960];

export const slots = {
  // --- Hero -------------------------------------------------------------------------------
  hero: {
    label: 'H1',
    aspect: [16, 9],
    widths: [640, 960, 1280, 1920],
    src: `${P}/k2-schloss.jpg`,
    placeholder: true,
    alt: {
      de: 'Platzhalter: Das Schloss in einer Winternacht, alle Fenster erleuchtet; davor eine Gestalt in roter Jacke im Schnee.',
      en: 'Placeholder: the palace on a winter night, every window lit; a figure in a red jacket stands in the snow before it.',
    },
  },
  heroPortrait: {
    label: 'H2',
    aspect: [4, 5],
    widths: [480, 800, 1080],
    src: `${P}/k2-schloss.jpg`,
    focus: [0.5, 0.5],
    placeholder: true,
    alt: { de: '', en: '' }, // same subject as H1; H1 carries the alt text
  },

  // --- The journey: one wide still and one detail per era -----------------------------------
  eraHeute: {
    label: 'J1',
    aspect: [16, 9],
    widths: WIDE,
    src: `${P}/t9-quelle-gruppe.jpg`,
    placeholder: true,
    alt: {
      de: 'Platzhalter: Herbstwald im Gegenlicht, die Gruppe der Führung auf dem Weg zur Karlsbergquelle.',
      en: 'Placeholder: autumn forest against the light, the tour group on the path to the Karlsbergquelle.',
    },
  },
  eraHeuteDetail: {
    label: 'J1b',
    aspect: [4, 3],
    widths: SMALL,
    src: `${P}/t10-bussole.jpg`,
    placeholder: true,
    alt: {
      de: 'Platzhalter: Der steinerne Trog der Karlsbergquelle mit dem Schild „Karlsbergquelle“.',
      en: 'Placeholder: the stone trough of the Karlsbergquelle with its name plate.',
    },
  },
  era1789: {
    label: 'J2',
    aspect: [16, 9],
    widths: WIDE,
    src: `${P}/k1-ankunft.jpg`,
    placeholder: true,
    alt: {
      de: 'Platzhalter: Das Schlosstor im Sommer 1789, Fahnen an den Pfeilern, dahinter die hellen Flügel des Schlosses.',
      en: 'Placeholder: the palace gate in the summer of 1789, flags on the pillars, the pale wings of the palace behind.',
    },
  },
  era1789Detail: {
    label: 'J2b',
    aspect: [4, 3],
    widths: SMALL,
    src: `${P}/k1-registratur.jpg`,
    placeholder: true,
    alt: {
      de: 'Platzhalter: Die Registratur, Regale voller Akten, am Fenster eine blasse Gestalt.',
      en: 'Placeholder: the registry, shelves full of files, a pale figure by the window.',
    },
  },
  era179302: {
    label: 'J3',
    aspect: [16, 9],
    widths: WIDE,
    src: `${P}/k2-abfahrt.jpg`,
    placeholder: true,
    alt: {
      de: 'Platzhalter: Februarnacht 1793, das Schloss über dem verschneiten Hang, alle Fenster erleuchtet.',
      en: 'Placeholder: a February night in 1793, the palace above the snowy slope, every window lit.',
    },
  },
  era179302Detail: {
    label: 'J3b',
    aspect: [4, 3],
    widths: SMALL,
    src: `${P}/c-meute.jpg`,
    placeholder: true,
    alt: {
      de: 'Platzhalter: Die Meute im Schnee, dunkle Hunde zwischen Schlossmauer und Laternenlicht.',
      en: 'Placeholder: the pack in the snow, dark hounds between the palace wall and the lantern light.',
    },
  },
  era179307: {
    label: 'J4',
    aspect: [16, 9],
    widths: WIDE,
    src: `${P}/pl-quelle-1793-07.jpg`,
    placeholder: true,
    alt: {
      de: 'Platzhalter: Die Quelle in der Nacht des 28. Juli 1793, über dem Hang brennt das Schloss.',
      en: 'Placeholder: the spring on the night of 28 July 1793; the palace burns above the slope.',
    },
  },
  era179307Detail: {
    label: 'J4b',
    aspect: [4, 3],
    widths: SMALL,
    src: `${P}/k3-festsaal.jpg`,
    placeholder: true,
    alt: {
      de: 'Platzhalter: Der Festsaal im Rauch, ein Kronleuchter, an den Wänden helle Stellen.',
      en: 'Placeholder: the ballroom in smoke, a chandelier, pale patches on the walls.',
    },
  },
  era1796: {
    label: 'J5',
    aspect: [16, 9],
    widths: WIDE,
    src: `${P}/k4-steinbrecher.jpg`,
    placeholder: true,
    alt: {
      de: 'Platzhalter: Der Ehrenhof 1796 als Steinplatz, am Rand ein Riese aus Mauerblöcken.',
      en: 'Placeholder: the court of honour in 1796 as a stone yard, a giant of wall blocks at its edge.',
    },
  },
  era1796Detail: {
    label: 'J5b',
    aspect: [4, 3],
    widths: SMALL,
    src: `${P}/pl-quelle-1796.jpg`,
    placeholder: true,
    alt: {
      de: 'Platzhalter: Die Quelle 1796, die Brunnenstube halb abgetragen, Rauch über dem Hang.',
      en: 'Placeholder: the spring in 1796, the well house half dismantled, smoke over the slope.',
    },
  },

  // --- What you do ---------------------------------------------------------------------------
  doWalk: {
    label: 'D1',
    aspect: [16, 9],
    widths: MID,
    src: `${P}/t7-weiher.jpg`,
    placeholder: true,
    alt: {
      de: 'Platzhalter: Blick durch Kiefern und Farn auf den Karlsbergweiher im Herbst.',
      en: 'Placeholder: view through pines and ferns to the Karlsbergweiher in autumn.',
    },
  },
  doPhoto: {
    label: 'D2',
    aspect: [4, 3],
    widths: MID,
    src: `${P}/t6-reh-foto.jpg`,
    placeholder: true,
    alt: {
      de: 'Platzhalter: Ricke und Kitz im Sucher der Handykamera.',
      en: 'Placeholder: the roe doe and her fawn in the phone camera’s viewfinder.',
    },
  },
  doSneak: {
    label: 'D3',
    aspect: [4, 3],
    widths: MID,
    src: `${P}/k2-pikeur.jpg`,
    placeholder: true,
    alt: {
      de: 'Platzhalter: Winternacht, die Laterne in der Hand, am Hang der Pikeur zu Pferd.',
      en: 'Placeholder: winter night, lantern in hand, the huntsman on horseback on the slope.',
    },
  },
  doFight: {
    label: 'D4',
    aspect: [16, 9],
    widths: MID,
    src: `${P}/c-mahnbriefe.jpg`,
    placeholder: true,
    alt: {
      de: 'Platzhalter: Kampf im Ehrenhof gegen einen Schwarm Mahnbriefe.',
      en: 'Placeholder: a fight in the court of honour against a swarm of Mahnbriefe.',
    },
  },
  doChoose: {
    label: 'D5',
    aspect: [21, 9],
    widths: WIDE,
    src: `${P}/e-museum-fest.jpg`,
    focus: [0.5, 0.42],
    placeholder: true,
    alt: {
      de: 'Platzhalter: Das Fest auf dem Plateau in der Dämmerung, Lichterketten zwischen den Bäumen, ein gedeckter Tisch.',
      en: 'Placeholder: the party on the plateau at dusk, fairy lights between the trees, a laid table.',
    },
  },

  // --- Trailer poster -------------------------------------------------------------------------
  trailerPoster: {
    label: 'T1',
    aspect: [16, 9],
    widths: [960, 1280, 1920],
    formats: ['jpg'], // the poster attribute takes one file
    src: `${P}/k3-nachmittag.jpg`,
    placeholder: true,
    alt: { de: '', en: '' },
  },

  // --- The real place: the same view today and in 1789 ---------------------------------------
  placeToday: {
    label: 'O1',
    aspect: [3, 2],
    widths: MID,
    src: `${P}/t10-allein.jpg`,
    placeholder: true,
    alt: {
      de: 'Platzhalter: Die Karlsbergquelle heute, ein gemauerter Trog am Hang im Herbstwald.',
      en: 'Placeholder: the Karlsbergquelle today, a walled trough on the slope in the autumn forest.',
    },
  },
  place1789: {
    label: 'O2',
    aspect: [3, 2],
    widths: MID,
    src: `${P}/t11-brunnenstube.jpg`,
    placeholder: true,
    alt: {
      de: 'Platzhalter: Derselbe Hang 1789, eine Brunnenstube an der Quelle, oben auf dem Berg das Schloss.',
      en: 'Placeholder: the same slope in 1789, a well house at the spring, the palace on the hill above.',
    },
  },
};

// --- Video --------------------------------------------------------------------------------------
// Paths are relative to `site/`. An empty list means "not there yet": the hero then stays a
// still picture and the trailer section shows its poster with a note.
export const video = {
  placeholder: true,
  heroLoop: [
    // Largest first; `minWidth` is the viewport width from which a source is used.
    { src: 'media/hero-loop-720.webm', type: 'video/webm', minWidth: 0 },
    { src: 'media/hero-loop-720.mp4', type: 'video/mp4', minWidth: 0 },
  ],
  trailer: {
    width: 1280,
    height: 720,
    de: {
      sources: [{ src: 'media/trailer-de.mp4', type: 'video/mp4' }],
      captions: [{ src: 'media/trailer-de.vtt', srclang: 'de', label: 'Deutsch', default: true }],
      duration: null, // e.g. '1:30' once the trailer exists
    },
    en: {
      sources: [{ src: 'media/trailer-en.mp4', type: 'video/mp4' }],
      captions: [{ src: 'media/trailer-en.vtt', srclang: 'en', label: 'English', default: true }],
      duration: null,
    },
  },
};
