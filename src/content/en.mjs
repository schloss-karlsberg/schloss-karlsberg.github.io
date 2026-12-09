// English copy. Written as English, not translated line by line from the German page.
// Every factual statement goes back to the game repository (README, docs/PRD.md,
// docs/design/tour/, content/bible/07-codex.md, src/systems/story/strings.ts). See README.md.
//
// German names of places, people and game terms stay German (Karlsbergquelle, Bannlicht, Meute):
// that is what the player reads and hears in the game.

export default {
  lang: 'en',
  ogLocale: 'en_GB',
  dir: 'en/',
  other: { lang: 'de', dir: '', label: 'Deutsch', short: 'DE', aria: 'Diese Seite auf Deutsch lesen' },
  self: { short: 'EN', aria: 'English (current language)' },

  ids: { journey: 'journey', doing: 'game', trailer: 'trailer', place: 'place', play: 'controls', open: 'contribute', faq: 'questions' },

  meta: {
    title: 'Karlsberg Quest – a free action RPG in your browser',
    description:
      'On 28 July 1793 Schloss Karlsberg near Homburg burned. Karlsberg Quest is a free 3D action RPG for the browser: a guided walk through today’s forest and a journey back to the 1790s. No account, no install. The game is in German.',
    ogTitle: 'Karlsberg Quest',
    ogDescription:
      'A palace that burned in 1793 and a forest that remembers. A free 3D action RPG for the browser, set on the real terrain of the Karlsberg in Saarland, Germany.',
    ogImageAlt: 'Karlsberg Quest: the palace on the Karlsberg on a winter night, every window lit.',
  },

  nav: {
    skip: 'Skip to content',
    home: 'Karlsberg Quest, back to top',
    label: 'Sections',
    items: [
      { href: '#journey', text: 'The journey' },
      { href: '#trailer', text: 'Trailer' },
      { href: '#place', text: 'The place' },
      { href: '#controls', text: 'Controls' },
      { href: '#contribute', text: 'Contribute' },
    ],
    play: 'Play now',
    langLabel: 'Language',
  },

  hero: {
    title: 'Karlsberg Quest',
    lead: 'On 28 July 1793 the palace on the Karlsberg burned. A forest stands there now, and it remembers.',
    play: 'Play now',
    playNote: 'A 3D action RPG. Runs in your browser: free, no account, no install. The game is in German.',
    trailer: 'Watch the trailer',
    pause: 'Pause background video',
    resume: 'Play background video',
  },

  intro: {
    heading: 'What Karlsberg Quest is',
    sentences: [
      'Karlsberg Quest is a 3D action RPG that runs in the browser, free and open source.',
      'You join a guided tour of the Karlsberg one November afternoon, touch the water at the Karlsbergquelle, and find yourself in the summer of 1789, in front of a palace that no longer exists.',
      'From there the story runs through the night the duke fled and the day the palace burned, to the ruin of 1796: you take on errands for the people you meet, fight invented spectres, and stay out of the way of a pack of hounds that nobody ever called off.',
    ],
    factsTitle: 'At a glance',
    facts: [
      ['Playtime', 'about two hours'],
      ['Length', 'five chapters, three endings'],
      ['Language', 'German, text and voices'],
      ['Played', 'in the browser, with keyboard and mouse, or by touch in landscape'],
      ['Price', 'none'],
      ['Licence', 'open source, code under MIT'],
      ['Age', '16 and over, by the game’s own content note'],
    ],
  },

  journey: {
    heading: 'Five times, one hill',
    lead: 'Every era is the same place, seen again. The journey starts and ends at the Karlsbergquelle, the spring below the palace.',
    chapter: 'Chapter',
    eras: [
      {
        id: 'today',
        plate: 'Today',
        title: 'Die Führung',
        gloss: 'The guided tour',
        wide: 'eraHeute',
        detail: 'eraHeuteDetail',
        body: [
          'The group meets at the hikers’ car park on the edge of the forest. Fifteen people set off: along the Felsenpfad, past the Karlsbergweiher, up to the Karlsbergquelle. On the way you learn to walk, listen, sneak and take photos. There is no fighting here.',
          'A roe doe and her fawn stand among the beeches. Two dogs bolt barking into the undergrowth. At the pond Marlene, the forester, lends you her surveyor’s staff. At the spring the group walks on ahead, and in the trough lies a brass compass. It talks.',
        ],
        notes: [
          { label: 'Fact', text: 'The rock path, the pond, the spring and the brook lie in the game where they lie on the ground.' },
          { label: 'Fiction', text: 'The group, the forester, the talking compass.' },
        ],
      },
      {
        id: 'summer-1789',
        plate: 'Summer 1789',
        title: 'Der Hof',
        gloss: 'The court',
        wide: 'era1789',
        detail: 'era1789Detail',
        body: [
          'One touch, and the brook runs backwards. The forest gives way to an open hill. At the top stands the palace at its height: pale façades, flags at the gate, and a court that costs more than the country earns.',
          'You find yourself a coat so as not to stand out. You listen to Hanne, a stonemason’s widow still waiting for her husband’s wages. At dusk you walk into the Karlslust, where the menagerie stands, and hear the pack for the first time.',
        ],
        notes: [
          { label: 'Fact', text: 'According to the Allgemeine Deutsche Biographie, building and running the Karlsberg cost almost 14 million Gulden. The duchy took in about 800,000 a year.' },
          { label: 'Fiction', text: 'Hanne. The palace in the game is a reconstruction, which makes it a hypothesis.' },
        ],
      },
      {
        id: 'february-1793',
        plate: 'February 1793',
        title: 'Die Flucht',
        gloss: 'The flight',
        wide: 'era179302',
        detail: 'era179302Detail',
        body: [
          'Frost, fog, moonlight on snow. A farmer from Rohrbach has climbed the park fence to warn the duke: French riders are looking for a way to the palace by night. You follow his trail with a lantern.',
          'The lantern is the problem. Whoever carries a light is seen, and the duke’s hounds go on hunting although nobody calls them any more. You do not fight them. You crouch, put out the light and wait until the horn moves away.',
        ],
        notes: [
          { label: 'Fact', text: 'The farmer’s warning and the duke’s departure at about ten at night, as told in the memoirs of the court painter Mannlich.' },
          { label: 'Disputed', text: 'The date: 9 February, 3 February or late February, depending on the source. The game follows 9 February.' },
        ],
      },
      {
        id: 'july-1793',
        plate: '28 July 1793',
        title: 'Der Nachmittag',
        gloss: 'The afternoon',
        wide: 'era179307',
        detail: 'era179307Detail',
        body: [
          'Straw carts stand in the court of honour. The picture gallery is empty; paler rectangles on the green damask show where the paintings hung. Under its floor somebody has hidden a book.',
          'Then the fire starts. You climb through the smoke to the ballroom and can save exactly one object. After that you have to get out.',
        ],
        notes: [
          { label: 'Fact', text: 'On 28 July 1793 withdrawing French troops set fire to the palace. Mannlich had moved the paintings out beforehand; they became part of the founding stock of the Alte Pinakothek in Munich.' },
          { label: 'Fiction', text: 'The hidden book, and whatever rises from the straw in the courtyard.' },
        ],
      },
      {
        id: 'ruin-1796',
        plate: '1796',
        title: 'Der Steinbruch',
        gloss: 'The quarry',
        wide: 'era1796',
        detail: 'era1796Detail',
        body: [
          'The ruin has lost its roof, and carts stand in the yard. Homburg is taking the stones, just as the palace once took the stones of the Hohenburg. While you search, walls come apart, and something large gets up out of the rubble.',
          'In the end you stop running. You face the pack and decide what becomes of the chronicle: the museum, the fire, or your own keeping. Afterwards the tour group is waiting on the plateau, with cake, mulled wine and a string of lights.',
        ],
        notes: [
          { label: 'Fact', text: 'By the early 19th century the palace had been taken down to its foundations. Stone for building it had come from the rubble of the Hohenburg.' },
          { label: 'Fiction', text: 'The chronicle, the “Steinfraß” that eats the stones, and the pack as a haunting.' },
        ],
      },
    ],
  },

  doing: {
    heading: 'What you do',
    items: [
      {
        slot: 'doWalk',
        title: 'Walk',
        text: 'The ground is real: an elevation model from Saarland’s open laser-scan data, one measured point per metre. Paths, pond and spring are where you would find them outdoors.',
      },
      {
        title: 'Photograph',
        text: 'In the present you carry your phone. Good photos fill an album and unlock cards in the Codex. In the past you have no signal.',
      },
      {
        slot: 'doSneak',
        title: 'Sneak',
        text: 'You escape the pack; you do not beat it. Crouch, keep to hollow ways and cover, put out the lantern, cross water. The horn tells you what the hounds are doing.',
      },
      {
        slot: 'doFight',
        title: 'Fight',
        text: 'The surveyor’s staff strikes; hold the attack and it becomes a heavy blow. A roll gets you out of the way. The lantern’s Bannlicht opens what otherwise stays shut. Every enemy is invented: mist creatures, unpaid decrees on the wing, stone eaters, and four large ones, among them a ledger of debts as big as a door.',
      },
      {
        slot: 'doChoose',
        title: 'Choose',
        text: 'In the end the chronicle is in your hands. The museum, the fire, or keep it: no ending is the right one, and each closes with a party.',
      },
    ],
  },

  trailer: {
    heading: 'The trailer',
    play: 'Play the trailer',
    note: (duration, big, small) =>
      `${duration} minutes, with sound. German voice, English captions. The video is hosted on this site and loads only when you start it: ${big} MB, or ${small} MB on small screens.`,
    music: 'Music: “The Leviathan” by Eldritch Grim, CC0.',
    allCredits: 'All credits',
    fallback: 'Your browser cannot play this video.',
    download: 'Download the trailer (MP4)',
    label: 'Karlsberg Quest trailer',
  },

  place: {
    heading: 'The hill is real',
    paras: [
      'On 27 July 1777 Karl II. August, Duke of Pfalz-Zweibrücken, bought the Louisenhof farm on the Buchenberg near Homburg. Within a few years it had become Schloss Karlsberg, with an orangery, a picture gallery and a menagerie, and with a kennel that Mannlich, his court painter and director of building, was told to build “for a thousand hounds”.',
      'On a February night in 1793 the duke fled from French troops; a farmer had warned him. On 28 July 1793 the palace was plundered and set on fire. The ruin then served as a quarry, and by the early 19th century it had been taken down to its foundations.',
      'Today the Karlsberg is forest. You can still see the remains of the orangery, the clearing of the court of honour, ponds and fountains. The hill is a protected archaeological monument, so the rule in the game is the rule outdoors: look, do not dig. The game shows no find spots and gives no digging tips.',
    ],
    thenNow: { today: 'The view from the Karlsbergquelle towards the palace hill, today', then: 'The same view in the game, 1789' },
    legendHeading: 'What is documented and what is not',
    legend: [
      {
        label: 'Fact',
        text: 'Documented, with a source. The game’s Codex holds 48 cards, each with a label and its sources.',
      },
      {
        label: 'Disputed',
        text: 'Where the sources disagree, the game says so: on the date of the flight, the price paid for the Louisenhof, the place where the duke died.',
      },
      {
        label: 'Fiction',
        text: 'Invented: the surveyor Quirin Laub and his compass, Marlene the forester, Hanne, the clerk Soll, the kennel boy Jost, the chronicle, the pack as a haunting, and every enemy. Historical figures say only what the record hands down. The duke is never seen.',
      },
      {
        label: 'Hypothesis',
        text: 'The palace of 1789 is a reconstruction, and the terrain of that time is derived from today’s. This is how it may have looked.',
      },
    ],
    sourcesHeading: 'Sources for this section',
    sources: [
      { text: 'J. C. von Mannlich, memoirs (German edition of 1910)', href: 'https://archive.org/details/eindeutschermale00mann', lang: 'de' },
      { text: 'City of Homburg: Schloss Karlsberg', href: 'https://www.homburg.de/leben-in-homburg/touristisches/sehenswertes/schloss-karlsberg/', lang: 'de' },
      { text: 'schloss-karlsberg.de: history of the palace', href: 'https://schloss-karlsberg.de/schloss-karlsberg-3/', lang: 'de' },
      { text: 'Allgemeine Deutsche Biographie: Karl II. August', href: 'https://de.wikisource.org/wiki/ADB:Karl_II._(Herzog_von_Pfalz-Zweibr%C3%BCcken)', lang: 'de' },
      { text: 'Wikipedia: Karlsberg Castle', href: 'https://en.wikipedia.org/wiki/Karlsberg_Castle' },
      { text: 'J. Schwan, “Schloss Carlsberg bei Homburg-Saar”, Burgen und Schlösser 53 (2012)', href: 'https://journals.ub.uni-heidelberg.de/index.php/bus/article/download/53625/47240', lang: 'de' },
    ],
    sourcesNote: 'The full list is in the game, under „Lizenzen & Quellen“ and on every Codex card. Most sources are in German.',
  },

  play: {
    heading: 'How to play',
    keyboard: {
      heading: 'Keyboard and mouse',
      caption: 'The keys you need most',
      colAction: 'Action',
      colKeys: 'Key',
      rows: [
        ['Move, sprint', '<kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>, <kbd>Shift</kbd>'],
        ['Look around', 'mouse'],
        ['Talk, interact', '<kbd>E</kbd>'],
        ['Sneak', '<kbd>C</kbd>'],
        ['Phone camera (in the present)', '<kbd>N</kbd>'],
        ['Attack, hold for the heavy blow', 'left mouse button or <kbd>K</kbd>'],
        ['Dodge', '<kbd>Space</kbd>'],
        ['Bannlicht', 'right mouse button or <kbd>G</kbd>'],
        ['Lantern', '<kbd>L</kbd>'],
        ['Balsam, heals', '<kbd>H</kbd>'],
        ['Shift era, hold to return to the spring', '<kbd>Q</kbd>'],
        ['Map', '<kbd>M</kbd>'],
        ['Pause, save', '<kbd>Esc</kbd>'],
      ],
      note: 'The combat keys only arrive with the time travel. The game explains each key when you need it.',
    },
    touch: {
      heading: 'Touch',
      text: 'On phones and tablets you play in landscape: a stick to walk, swipe to look, tap to talk. Stance, phone, era shift and pause have buttons of their own, and the survey tools sit under „Erkunden“.',
    },
    browser: {
      heading: 'What your browser needs',
      items: [
        'A current browser with WebGL 2. Tested in Chrome; Edge and Firefox should work, Safari is untested.',
        'A dedicated or a recent integrated GPU. On weak hardware the game lowers its quality by itself.',
        'About 55 MB for the whole game. Terrain and models load per area and era.',
        'Your progress is saved in the browser’s local storage. Gamepads are not supported yet.',
      ],
    },
  },

  open: {
    heading: 'Open to anyone who wants to build',
    paras: [
      'Karlsberg Quest is a free project. The code and the project’s own writing are under the MIT licence; third-party 3D models and textures are CC0. The game is built with Vite, TypeScript and three.js.',
      'Open community tasks and reported bugs live in the repository as Markdown files. The contributing guide covers setup, rules and the way to a pull request. The guide is in English; everything the player sees in the game is German.',
    ],
    links: [
      { text: 'Browse the source', key: 'repo' },
      { text: 'Read the contributing guide', key: 'contributing' },
      { text: 'Open tasks', key: 'tasks' },
      { text: 'What’s new in each version (German)', key: 'news' },
    ],
  },

  faq: {
    heading: 'Questions people ask',
    items: [
      {
        q: 'Is there an English version of the game?',
        a: 'No. The game’s text and voices are German. This page exists in English; the game does not.',
      },
      {
        q: 'Does it cost anything?',
        a: 'No. There is no shop, no in-game currency and no account. The game is a static website, and everything runs in your browser.',
      },
      {
        q: 'How long does it take?',
        a: 'About two hours for the five chapters. You can save from the pause menu at any time and pick up later with „Weiter“ (continue).',
      },
      {
        q: 'Does it run on a phone?',
        a: 'Yes, by touch in landscape, on phones and tablets. Development targets the desktop first. On weaker devices the game turns its graphics down by itself.',
      },
      {
        q: 'Where is my progress stored?',
        a: 'In your browser’s local storage, on your device. If you clear your browser data or switch devices, you start again.',
      },
      {
        q: 'Is this history or fiction?',
        a: 'Both, and the game always says which is which. What is documented sits in the Codex with its source. What is invented carries the label „Fiktion“. The spectres and the frame story are made up; there is no documented ghost or treasure legend for the Karlsberg.',
      },
      {
        q: 'Who is it for?',
        a: 'Adults and teenagers from 16. A content note comes before the start: there are frights, fights against invented spectres, a chase by the pack and a scene in a burning building. Violence against people is only implied, and no blood is shown. The settings offer a gentle mode („Sanfter Modus“) and a reduced-motion option.',
      },
      {
        q: 'Who makes it?',
        a: 'An independent open-source project. Its contributors are listed in the repository’s history. It is not affiliated with or endorsed by the city of Homburg or the WaldPark Schloss Karlsberg.',
      },
    ],
  },

  closing: {
    line: 'The tour starts at the edge of the forest.',
    sub: 'Everything else starts at the spring.',
    play: 'Play now',
    note: 'Runs in your browser. Free, no account, no install. The game is in German.',
  },

  footer: {
    heading: 'Licences, sources, legal',
    licenceHeading: 'Licence',
    licence: [
      'The game’s code and own content: MIT licence, © 2026 Karlsberg Quest contributors.',
      'Third-party 3D models and textures: CC0 1.0. Every file is listed with its author and source in the game’s LICENSES.json.',
    ],
    creditsHeading: 'Picture credits and data',
    credits: [
      'All pictures and videos on this page were captured in the game.',
      'Terrain and historic maps: © GeoBasis-DE/LVGL-SL (2026), Data licence Germany – attribution – version 2.0; data processed.',
      'Paths, water and places: © OpenStreetMap contributors, ODbL 1.0.',
    ],
    palaceNote: 'The palace of 1789 is a hypothesis. The line applies to the trailer, the video at the top of the page and every picture that shows the palace.',
    fontsHeading: 'Typefaces',
    fonts: 'IM Fell English by Igino Marini and Barlow by The Barlow Project Authors, both under the SIL Open Font License 1.1 and served from this site.',
    fontLicences: 'Licence texts',
    linksHeading: 'More',
    links: {
      play: 'Start the game',
      repo: 'Source code',
      licences: 'The game’s licences (LICENSES.json)',
      news: 'What’s new (German)',
      credits: 'All credits',
      imprint: 'Legal notice',
      privacy: 'Privacy',
    },
    version: (v, date) => `This page describes game version ${v} of ${date}.`,
    versionDate: '9 December 2026',
    privacyLine: 'This page sets no cookies, counts no visits and loads nothing from third parties.',
    disclaimer:
      'Trademarks belong to their owners. Karlsberg Quest is an independent fan project and is not affiliated with or endorsed by the city of Homburg, the WaldPark Schloss Karlsberg, or any brewery.',
  },

  credits: {
    slug: 'credits',
    title: 'Credits',
    metaTitle: 'Credits – Karlsberg Quest',
    metaDescription: 'Pictures, videos, music, sounds, data and typefaces of the Karlsberg Quest page: authors, sources and licences.',
    intro: 'What you see and hear on this site, where it comes from and under which licence.',
    back: 'Back to the home page',
    sections: {
      pictures: {
        heading: 'Pictures and videos',
        paras: [
          'All pictures and videos on this site were captured in the game, on its highest graphics tier. The game’s code and own content are under the MIT licence, © 2026 Karlsberg Quest contributors.',
        ],
      },
      palace: {
        heading: 'Palace reconstruction',
        paras: [
          'The palace of 1789 in the game is a hypothesis. Its model is CC BY-SA 2.0 DE, not MIT. The following line applies to the trailer, both videos at the top of the page and every picture that shows the palace:',
        ],
      },
      data: {
        heading: 'Terrain, maps, paths',
        items: [
          ['Terrain, vegetation height, point cloud and historic maps', '© GeoBasis-DE/LVGL-SL (2026), data processed', 'Data licence Germany – attribution – version 2.0', 'https://www.govdata.de/dl-de/by-2-0'],
          ['Paths, water and places', '© OpenStreetMap contributors', 'ODbL 1.0', 'https://www.openstreetmap.org/copyright'],
          ['3D models and textures', 'Poly Haven, poly.pizza (Kenney, Quaternius and others), own models', 'CC0 1.0; every file is listed in the game’s LICENSES.json', 'LICENSES'],
        ],
      },
      trailer: {
        heading: 'Trailer: music, voice, sounds',
        music: 'Music',
        voice: 'Voice',
        voiceText: 'Quirin Laub, the talking compass: recordings from the game. The voice is synthetic (MOSS-TTS-v1.5), not a real person, and is CC0 1.0.',
        sounds: 'Sounds',
        soundsIntro: 'All CC0 1.0, from Freesound:',
        gameSounds: 'The hunting horn, the pack, the era shift and the collapse were recorded from the game itself, which synthesises its sound at runtime (MIT, like the game’s code).',
        by: 'by',
      },
      fonts: {
        heading: 'Typefaces',
        text: 'IM Fell English by Igino Marini and Barlow by The Barlow Project Authors, both under the SIL Open Font License 1.1.',
        licences: 'Licence texts',
      },
    },
  },

  legal: {
    banner: 'Placeholder. The operator of this site must fill in this page before publishing.',
    back: 'Back to the home page',
    imprint: {
      slug: 'legal-notice',
      title: 'Legal notice',
      metaTitle: 'Legal notice – Karlsberg Quest',
      intro:
        'There is no legal notice here yet. Whoever publishes this site has to enter the details below. The list is a reminder, not legal advice; the German page („Impressum“) is the one that counts under German law.',
      todoHeading: 'For the operator to fill in',
      todo: [
        'Name and postal address of the provider (section 5 of the German Digital Services Act, DDG). A PO box is not enough.',
        'A way to make contact quickly by electronic means, usually an e-mail address.',
        'For an association or a company: legal form, authorised representatives, register and registration number.',
        'If the site carries journalistic or editorial content: the person responsible under section 18(2) of the Interstate Media Treaty (MStV).',
        'Have it checked whether a private, non-commercial project needs a legal notice at all.',
      ],
      knownHeading: 'What is already certain about this site',
      known: [
        'It is a static site with no advertising, no shop and no user accounts.',
        'It links to the game and to the game’s public source repository.',
      ],
    },
    privacy: {
      slug: 'privacy',
      title: 'Privacy',
      metaTitle: 'Privacy – Karlsberg Quest',
      intro:
        'There is no privacy policy here yet. Whoever publishes this site has to write one, or have one written. The list below names what belongs in it and what can be said about the site technically.',
      todoHeading: 'For the operator to fill in',
      todo: [
        'Name and contact details of the controller (Article 13 GDPR).',
        'The hosting provider, which access data it logs (such as IP address, time, requested file), on what legal basis and for how long.',
        'Whether a data processing agreement with the hosting provider is in place, and whether data is transferred to a third country.',
        'The rights of data subjects (access, rectification, erasure, restriction, objection, complaint to a supervisory authority).',
        'A note on the link to the game: it is hosted on another domain by another provider, whose privacy policy applies there.',
      ],
      knownHeading: 'What is technically certain (as of the source code)',
      known: [
        'The site sets no cookies and uses no local storage.',
        'It contains no analytics, advertising or tracking scripts.',
        'Fonts, pictures and videos are served from the same domain. There are no embeds from video platforms and no requests to third parties.',
        'External links (to the game, the source code, the sources) are only requested when clicked.',
      ],
    },
  },

};
