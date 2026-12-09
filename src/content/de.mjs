// German copy. Written as German, not translated from the English page.
// Every factual statement goes back to the game repository (README, docs/PRD.md,
// docs/design/tour/, content/bible/07-codex.md, src/systems/story/strings.ts). See README.md.

export default {
  lang: 'de',
  ogLocale: 'de_DE',
  dir: '', // the German pages sit at the site root
  other: { lang: 'en', dir: 'en/', label: 'English', short: 'EN', aria: 'Read this page in English' },
  self: { short: 'DE', aria: 'Deutsch (aktuelle Sprache)' },

  ids: { journey: 'reise', doing: 'spiel', trailer: 'trailer', place: 'ort', play: 'steuerung', open: 'mitmachen', faq: 'fragen' },

  meta: {
    title: 'Karlsberg Quest – kostenloses Action-Rollenspiel im Browser',
    description:
      'Am 28. Juli 1793 brannte Schloss Karlsberg bei Homburg. Karlsberg Quest ist ein kostenloses 3D-Action-Rollenspiel im Browser: eine Führung durch den Wald von heute und eine Zeitreise in die 1790er. Ohne Konto, ohne Installation.',
    ogTitle: 'Karlsberg Quest',
    ogDescription:
      'Ein Schloss, das 1793 abbrannte, und ein Wald, der sich erinnert. Kostenloses 3D-Action-Rollenspiel im Browser, auf dem echten Gelände des Karlsbergs bei Homburg.',
  },

  nav: {
    skip: 'Zum Inhalt springen',
    home: 'Karlsberg Quest, zum Seitenanfang',
    label: 'Abschnitte',
    items: [
      { href: '#reise', text: 'Die Reise' },
      { href: '#trailer', text: 'Trailer' },
      { href: '#ort', text: 'Der Ort' },
      { href: '#steuerung', text: 'Steuerung' },
      { href: '#mitmachen', text: 'Mitmachen' },
    ],
    play: 'Jetzt spielen',
    langLabel: 'Sprache',
  },

  hero: {
    title: 'Karlsberg Quest',
    lead: 'Am 28. Juli 1793 brannte das Schloss auf dem Karlsberg. Heute steht dort Wald, und der erinnert sich.',
    play: 'Jetzt spielen',
    playNote: 'Ein Action-Rollenspiel in 3D. Läuft direkt im Browser: kostenlos, ohne Konto, ohne Installation.',
    trailer: 'Trailer ansehen',
    pause: 'Hintergrundvideo anhalten',
  },

  intro: {
    heading: 'Was Karlsberg Quest ist',
    sentences: [
      'Karlsberg Quest ist ein Action-Rollenspiel in 3D, das im Browser läuft, kostenlos und quelloffen.',
      'Du nimmst an einem Novembernachmittag an einer Führung über den Karlsberg teil, berührst an der Karlsbergquelle das Wasser und stehst im Sommer 1789 vor einem Schloss, das es nicht mehr gibt.',
      'Von dort führt die Geschichte durch die Nacht der Flucht und den Tag des Brandes bis in die Ruine von 1796: mit Aufträgen von den Leuten, die du triffst, mit Kämpfen gegen erfundene Spukgestalten und mit einer Meute, die nie abgeblasen wurde.',
    ],
    factsTitle: 'Steckbrief',
    facts: [
      ['Spielzeit', 'laut Spielkonzept etwa zwei bis drei Stunden'],
      ['Umfang', 'fünf Kapitel, drei Enden'],
      ['Sprache', 'Texte und Stimmen auf Deutsch'],
      ['Gespielt wird', 'im Browser, mit Tastatur und Maus oder per Touch im Querformat'],
      ['Preis', 'kostenlos'],
      ['Lizenz', 'Open Source, Code unter MIT'],
      ['Altersempfehlung', 'ab 16 Jahren laut Inhaltshinweis im Spiel'],
    ],
  },

  journey: {
    heading: 'Fünf Zeiten, ein Berg',
    lead: 'An der Karlsbergquelle unterhalb des Schlosses beginnt die Zeitreise. In jeder Epoche kehrst du an denselben Ort zurück.',
    chapter: 'Kapitel',
    eras: [
      {
        id: 'heute',
        plate: 'Heute',
        title: 'Die Führung',
        wide: 'eraHeute',
        detail: 'eraHeuteDetail',
        body: [
          'Treffpunkt ist der Wanderparkplatz am Waldrand. Die fünfzehnköpfige Gruppe zieht los: über den Felsenpfad, am Karlsbergweiher entlang, hinauf zur Karlsbergquelle. Unterwegs lernst du, wie du dich bewegst, zuhörst, schleichst und fotografierst. Auf dem Waldspaziergang gibt es keine Kämpfe.',
          'Zwischen den Buchen stehen eine Ricke und ihr Kitz. Zwei Hunde rennen bellend ins Unterholz. Am Weiher leiht dir die Försterin Marlene ihren Messstab. An der Quelle geht die Gruppe voraus, und im Trog liegt eine Bussole aus Messing. Sie spricht.',
        ],
        notes: [
          { label: 'Fakt', text: 'Felsenpfad, Weiher, Quelle und Bach liegen im Spiel dort, wo sie im Gelände liegen.' },
          { label: 'Fiktion', text: 'Die Gruppe, die Försterin, die sprechende Bussole.' },
        ],
      },
      {
        id: 'sommer-1789',
        plate: 'Sommer 1789',
        title: 'Der Hof',
        wide: 'era1789',
        detail: 'era1789Detail',
        body: [
          'Eine Berührung, und der Bach läuft rückwärts. Der Wald weicht einem offenen Berg. Oben steht das Schloss auf seiner Höhe: helle Fassaden, Fahnen am Tor und der Betrieb eines kostspieligen Hofs.',
          'Du besorgst dir einen Rock, um nicht aufzufallen. Du hörst Hanne zu, der Witwe eines Steinhauers, die auf den Lohn ihres Mannes wartet. In der Dämmerung gehst du in die Karlslust, wo die Menagerie steht, und hörst die Meute zum ersten Mal.',
        ],
        notes: [
          { label: 'Fakt', text: 'Bau und Betrieb des Karlsbergs kosteten nach der Allgemeinen Deutschen Biographie fast 14 Millionen Gulden. Die Einleitung zu Mannlichs Erinnerungen nennt rund 800 000 Gulden Jahreseinnahmen für das Herzogtum.' },
          { label: 'Fiktion', text: 'Hanne ist erfunden.' },
          { label: 'Hypothese', text: 'Das Schloss im Spiel ist eine Rekonstruktion.' },
        ],
      },
      {
        id: 'februar-1793',
        plate: 'Februar 1793',
        title: 'Die Flucht',
        wide: 'era179302',
        detail: 'era179302Detail',
        body: [
          'Frost, Nebel, Mondlicht auf Schnee. Ein Bauer aus Rohrbach ist über den Parkzaun geklettert, um den Herzog zu warnen: Französische Reiter suchen nachts einen Weg zum Schloss. Du folgst seiner Spur mit der Laterne.',
          'Die Laterne ist das Problem. Wer Licht macht, wird gesehen, und die Hunde des Herzogs jagen weiter, obwohl niemand mehr ruft. Gegen sie kämpfst du nicht. Du duckst dich, löschst das Licht und wartest, bis das Horn sich entfernt.',
        ],
        notes: [
          { label: 'Fakt', text: 'Die Warnung des Bauern und die Abfahrt des Herzogs gegen zehn Uhr abends, überliefert in den Lebenserinnerungen des Hofmalers Mannlich.' },
          { label: 'Strittig', text: 'Das Datum: 9. Februar, 3. Februar oder Ende Februar, je nach Quelle. Das Spiel folgt dem 9. Februar.' },
        ],
      },
      {
        id: 'juli-1793',
        plate: '28. Juli 1793',
        title: 'Der Nachmittag',
        wide: 'era179307',
        detail: 'era179307Detail',
        body: [
          'Im Ehrenhof stehen Strohwagen. Die Bildergalerie ist leer; hellere Rechtecke auf dem grünen Damast zeigen, wo die Bilder hingen. Unter ihrem Boden hat jemand ein Buch versteckt.',
          'Dann brennt es. Du steigst durch den Rauch in den Festsaal hinauf und kannst genau einen Gegenstand retten. Danach musst du hinaus.',
        ],
        notes: [
          { label: 'Fakt', text: 'Am 28. Juli 1793 zündeten abziehende französische Truppen das Schloss an. Die Gemälde hatte Mannlich vorher fortgebracht; sie wurden ein Grundstock der Alten Pinakothek in München.' },
          { label: 'Fiktion', text: 'Das versteckte Buch und alles, was im Hof aus dem Stroh aufsteht.' },
        ],
      },
      {
        id: 'ruine-1796',
        plate: '1796',
        title: 'Der Steinbruch',
        wide: 'era1796',
        detail: 'era1796Detail',
        body: [
          'Die Ruine hat kein Dach mehr, im Hof stehen Karren. Homburg holt sich die Steine, so wie sich das Schloss einst die Steine der Hohenburg geholt hat. Während du suchst, lösen sich Mauern auf, und aus dem Schutt erhebt sich etwas Großes.',
          'Am Ende läufst du nicht mehr weg. Du stellst dich der Meute und entscheidest, was aus der Chronik wird. Du gibst sie ins Museum, verbrennst sie oder behältst sie. Danach wartet die Führung auf dem Plateau, mit Kuchen, Glühwein und Lichterkette.',
        ],
        notes: [
          { label: 'Fakt', text: 'Anfang des 19. Jahrhunderts war das Schloss bis auf die Fundamente abgetragen. Für seinen Bau hatte man Steine aus den Trümmern der Hohenburg geholt.' },
          { label: 'Fiktion', text: 'Die Chronik, der Steinfraß und die Meute als Spuk.' },
        ],
      },
    ],
  },

  doing: {
    heading: 'Was du tust',
    items: [
      {
        slot: 'doWalk',
        title: 'Gehen',
        text: 'Das Gelände ist echt: ein Geländemodell aus den offenen Laserscan-Daten des Saarlands, ein Raster von 1 m. Wege, Weiher und Quelle liegen dort, wo du sie auch draußen findest.',
      },
      {
        title: 'Fotografieren',
        text: 'In der Gegenwart hast du ein Handy dabei. Gute Fotos landen im Album und können Karten im Codex freischalten.',
      },
      {
        slot: 'doSneak',
        title: 'Schleichen',
        text: 'Der Meute entkommst du, du besiegst sie nicht: ducken, Hohlwege und Deckung nutzen, die Laterne löschen, durchs Wasser gehen. Das Horn verrät, was sie gerade tut.',
      },
      {
        slot: 'doFight',
        title: 'Kämpfen',
        text: 'Du kämpfst mit dem Messstab. Hältst du die Angriffstaste gedrückt, führst du einen Wuchthieb aus. Mit einer Rolle weichst du aus. Das Bannlicht der Laterne macht manche Gegner verwundbar, etwa das riesige Schuldbuch. Auch Nebellinge, Mahnbriefe und Steinfresser sind erfunden.',
      },
      {
        slot: 'doChoose',
        title: 'Entscheiden',
        text: 'Am Ende liegt die Chronik bei dir. Museum, verbrennen oder behalten: Kein Ende ist das richtige, und jedes schließt mit einem Fest.',
      },
    ],
  },

  trailer: {
    heading: 'Der Trailer',
    play: 'Trailer abspielen',
    note: (duration, big, small) =>
      `Laufzeit ${duration}, mit deutschem Ton und deutschen Untertiteln. Die kleinere Fassung hat ${small} MB, die größere ${big} MB.`,
    description: 'Eine Wandergruppe zieht durch den Herbstwald zur Karlsbergquelle. Aus dem Brunnentrog spricht Quirin Laub, eine Bussole aus Messing. Das Wasser führt in den Sommer 1789 zum Schloss. Es folgen eine verschneite Nacht mit einer geisterhaften Meute, das brennende Schloss und ein Kampf in der Ruine von 1796. Zum Schluss kehrt der Film zur Quelle zurück. Der Abspann zeigt den Titel des Spiels und lädt zum kostenlosen Spielen im Browser ein.',
    music: 'Musik: „The Leviathan“ von Eldritch Grim, CC0.',
    allCredits: 'Alle Nachweise',
    fallback: 'Dein Browser spielt das Video nicht ab.',
    download: 'Trailer in 1080p herunterladen (MP4)',
    label: 'Trailer zu Karlsberg Quest',
  },

  place: {
    heading: 'Den Berg gibt es wirklich',
    paras: [
      'Am 27. Juli 1777 kaufte Herzog Karl II. August von Pfalz-Zweibrücken den Louisenhof auf dem Buchenberg bei Homburg. In wenigen Jahren wurde daraus Schloss Karlsberg, mit Orangerie, Bildergalerie und Menagerie und mit einem Zwinger, den der Hofmaler und Baudirektor Mannlich „für tausend Hunde“ bauen sollte.',
      'In einer Februarnacht 1793 floh der Herzog vor französischen Truppen; ein Bauer hatte ihn gewarnt. Am 28. Juli 1793 wurde das Schloss geplündert und angezündet. Die Ruine diente danach als Steinbruch, und Anfang des 19. Jahrhunderts war sie bis auf die Fundamente abgetragen.',
      'Heute ist der Karlsberg Wald. Zu sehen sind die Reste der Orangerie, die Lichtung des Ehrenhofs, Weiher und Brunnen. Der Berg ist ein geschütztes Bodendenkmal, und deshalb gilt im Spiel wie draußen: schauen, nicht graben. Das Spiel zeigt keine Fundstellen und gibt keine Grabtipps.',
    ],
    thenNow: { today: 'Der Blick von der Karlsbergquelle zum Schlossberg, heute', then: 'Derselbe Blick im Spiel, 1789' },
    legendHeading: 'Was belegt ist und was nicht',
    legend: [
      {
        label: 'Fakt',
        text: 'Belegt, mit Quelle. Im Codex des Spiels findest du Karten mit Quellenangaben zu historischen Ereignissen und Orten.',
      },
      {
        label: 'Strittig',
        text: 'Wo sich die Quellen widersprechen, steht das dabei: beim Datum der Flucht, beim Kaufpreis des Louisenhofs, beim Sterbeort des Herzogs.',
      },
      {
        label: 'Fiktion',
        text: 'Erfunden sind der Geometer Quirin Laub und seine Bussole, die Försterin Marlene, Hanne, der Kanzlist Soll, der Hundejunge Jost, die Chronik, die Meute als Spuk und alle Gegner. Historische Personen sprechen überlieferte Zeilen.',
      },
      {
        label: 'Hypothese',
        text: 'Das Schloss von 1789 ist eine Rekonstruktion, das Gelände jener Zeit aus dem heutigen abgeleitet. So könnte es ausgesehen haben.',
      },
    ],
    sourcesHeading: 'Quellen für diesen Abschnitt',
    sources: [
      { text: 'J. C. von Mannlich, Lebenserinnerungen (deutsche Ausgabe 1910)', href: 'https://archive.org/details/eindeutschermale00mann' },
      { text: 'Stadt Homburg: Schloss Karlsberg', href: 'https://www.homburg.de/leben-in-homburg/touristisches/sehenswertes/schloss-karlsberg/' },
      { text: 'schloss-karlsberg.de: Geschichte des Schlosses', href: 'https://schloss-karlsberg.de/schloss-karlsberg-3/' },
      { text: 'Allgemeine Deutsche Biographie: Karl II. August', href: 'https://de.wikisource.org/wiki/ADB:Karl_II._(Herzog_von_Pfalz-Zweibr%C3%BCcken)' },
      { text: 'Wikipedia: Schloss Karlsberg', href: 'https://de.wikipedia.org/wiki/Schloss_Karlsberg' },
      { text: 'J. Schwan, „Schloss Carlsberg bei Homburg-Saar“, Burgen und Schlösser 53 (2012)', href: 'https://journals.ub.uni-heidelberg.de/index.php/bus/article/download/53625/47240' },
    ],
    sourcesNote: 'Weitere Quellen findest du im Spiel unter „Lizenzen & Quellen“ und in den Codex-Karten.',
  },

  play: {
    heading: 'So spielst du',
    keyboard: {
      heading: 'Tastatur und Maus',
      caption: 'Die wichtigsten Tasten',
      colAction: 'Aktion',
      colKeys: 'Taste',
      rows: [
        ['Gehen, rennen', '<kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>, <kbd>Umschalt</kbd>'],
        ['Umsehen', 'Maus'],
        ['Sprechen, benutzen', '<kbd>E</kbd>'],
        ['Schleichen', '<kbd>C</kbd>'],
        ['Handykamera (in der Gegenwart)', '<kbd>N</kbd>'],
        ['Angriff, halten für den Wuchthieb', 'linke Maustaste oder <kbd>K</kbd>'],
        ['Ausweichen', '<kbd>Leertaste</kbd>'],
        ['Bannlicht', 'rechte Maustaste oder <kbd>G</kbd>'],
        ['Laterne', '<kbd>L</kbd>'],
        ['Heilen mit Balsam', '<kbd>H</kbd>'],
        ['Zeitwechsel, halten für die Rückkehr zur Quelle', '<kbd>Q</kbd>'],
        ['Karte', '<kbd>M</kbd>'],
        ['Pausenmenü öffnen', '<kbd>Esc</kbd>'],
      ],
      note: 'Die Tabelle zeigt die Standardbelegung. Die Kampftasten kommen nach dem ersten Zeitsprung dazu. Du speicherst im Pausenmenü.',
    },
    touch: {
      heading: 'Touch',
      text: 'Auf Handy und Tablet spielst du im Querformat: ein Stick zum Gehen, wischen zum Umsehen, antippen zum Sprechen. Haltung, Handy, Epochenwechsel und Pause haben eigene Tasten, die Vermessungswerkzeuge liegen unter „Erkunden“.',
    },
    browser: {
      heading: 'Was dein Browser braucht',
      items: [
        'Einen aktuellen Browser mit WebGL 2. Getestet ist Chrome; Edge und Firefox sollten laufen, Safari ist ungetestet.',
        'Eine dedizierte oder neuere integrierte Grafikkarte wird empfohlen. Auf schwacher Hardware senkt das Spiel die Qualität von selbst.',
        'Etwa 55 MB für das ganze Spiel. Gelände und Modelle laden je Gebiet und Epoche nach.',
        'Der Spielstand liegt im lokalen Speicher deines Browsers. Gamepads werden noch nicht unterstützt.',
      ],
    },
  },

  open: {
    heading: 'Offen für alle, die mitbauen wollen',
    paras: [
      'Karlsberg Quest ist ein freies Projekt. Der Code und die eigenen Texte stehen unter der MIT-Lizenz, die 3D-Modelle und Texturen Dritter sind CC0. Gebaut ist das Spiel mit Vite, TypeScript und three.js.',
      'Im Repository findest du offene Aufgaben für die Community. Die englische Anleitung erklärt die Einrichtung und wie du einen Pull Request einreichst. Fehler kannst du über das Formular im Repository melden.',
    ],
    links: [
      { text: 'Quellcode ansehen', key: 'repo' },
      { text: 'Anleitung zum Mitmachen (CONTRIBUTING)', key: 'contributing' },
      { text: 'Offene Aufgaben', key: 'tasks' },
      { text: 'Neuigkeiten zu jeder Version', key: 'news' },
    ],
  },

  faq: {
    heading: 'Häufige Fragen',
    items: [
      {
        q: 'Kostet das Spiel etwas?',
        a: 'Nein. Es gibt keinen Shop, keine Spielwährung und kein Konto. Das Spiel ist eine statische Website; alles läuft in deinem Browser.',
      },
      {
        q: 'Wie lange dauert ein Durchgang?',
        a: 'Für die fünf Kapitel sind etwa zwei bis drei Stunden vorgesehen. Im Pausenmenü kannst du speichern und später über „Weiter“ fortsetzen.',
      },
      {
        q: 'Gibt es das Spiel auch auf Englisch?',
        a: 'Nein. Texte und Stimmen sind deutsch. Diese Seite gibt es auf Englisch, das Spiel selbst nicht.',
      },
      {
        q: 'Läuft es auf dem Handy?',
        a: 'Ja, per Touch im Querformat, auf Handys und Tablets. Entwickelt wird zuerst für den Desktop. Auf schwächeren Geräten stellt das Spiel die Grafik selbst herunter.',
      },
      {
        q: 'Wo liegt mein Spielstand?',
        a: 'Im lokalen Speicher deines Browsers, auf deinem Gerät. Wer die Browserdaten löscht oder das Gerät wechselt, fängt neu an.',
      },
      {
        q: 'Ist das Geschichte oder erfunden?',
        a: 'Beides, und das Spiel sagt immer, was was ist. Belegtes steht mit Quelle im Codex. Erfundenes trägt das Etikett „Fiktion“. Die Spukgestalten und die Rahmenhandlung sind erfunden.',
      },
      {
        q: 'Für wen ist das Spiel gedacht?',
        a: 'Für Erwachsene und Jugendliche ab 16 Jahren, laut Inhaltshinweis im Spiel. Vor dem Start steht ein Inhaltshinweis: Es gibt Schreckmomente, Kämpfe gegen erfundene Spukgestalten, eine Verfolgung durch die Meute und eine Szene in einem brennenden Gebäude. Zur Sprache kommen auch Armut, ausstehende Löhne, ein tödlicher Unfall, Plünderung und Zerstörung. Gewalt gegen Menschen wird nur angedeutet, Blut ist nicht zu sehen. In den Einstellungen gibt es einen sanften Modus und die Option „Weniger Bewegung“.',
      },
      {
        q: 'Wer steckt dahinter?',
        a: 'Ein unabhängiges Open-Source-Projekt. Wer daran mitarbeitet, steht in der Versionsgeschichte des Repositorys. Es ist nicht mit der Stadt Homburg oder dem WaldPark Schloss Karlsberg verbunden und wird von ihnen nicht unterstützt.',
      },
    ],
  },

  closing: {
    line: 'Die Führung beginnt am Waldrand.',
    sub: 'Der Rest beginnt an der Quelle.',
    play: 'Jetzt spielen',
    note: 'Läuft direkt im Browser. Kostenlos, ohne Konto, ohne Installation.',
  },

  footer: {
    heading: 'Lizenzen, Quellen, Rechtliches',
    licenceHeading: 'Lizenz',
    licence: [
      'Code und eigene Inhalte des Spiels: MIT-Lizenz, © 2026 Karlsberg Quest contributors.',
      '3D-Modelle und Texturen Dritter: CC0 1.0. Jede Datei ist mit Urheber und Quelle in der Datei LICENSES.json des Spiels aufgeführt.',
    ],
    creditsHeading: 'Bildnachweis und Daten',
    credits: [
      'Alle Bilder und Videos dieser Seite sind Aufnahmen aus dem Spiel.',
      'Gelände und historische Karten: © GeoBasis-DE/LVGL-SL (2026), Datenlizenz Deutschland – Namensnennung – Version 2.0; Daten verändert.',
      'Wege, Gewässer und Orte: © OpenStreetMap-Mitwirkende, ODbL 1.0.',
    ],
    palaceNote: 'Das Schloss von 1789 ist eine Hypothese. Die Zeile gilt für den Trailer, das Video am Seitenanfang und alle Bilder, die das Schloss zeigen.',
    fontsHeading: 'Schriften',
    fonts: 'IM Fell English von Igino Marini und Barlow von The Barlow Project Authors, beide unter der SIL Open Font License 1.1 und von dieser Seite selbst ausgeliefert.',
    fontLicences: 'Lizenztexte',
    linksHeading: 'Mehr',
    links: {
      play: 'Spiel starten',
      repo: 'Quellcode',
      licences: 'Lizenzen des Spiels (LICENSES.json)',
      news: 'Neuigkeiten',
      credits: 'Alle Nachweise',
      imprint: 'Impressum',
      privacy: 'Datenschutz',
    },
    version: (v, date) => `Stand dieser Seite: Spielversion ${v} vom ${date}.`,
    versionDate: '9. Dezember 2026',
    privacyLine: 'Diese Seite setzt keine Cookies, zählt keine Besuche und lädt nichts von Dritten.',
    disclaimer:
      'Marken gehören ihren Inhabern. Karlsberg Quest ist ein unabhängiges Fanprojekt und steht in keiner Verbindung zur Stadt Homburg, zum WaldPark Schloss Karlsberg oder zu einer Brauerei.',
  },

  credits: {
    slug: 'nachweise',
    title: 'Nachweise',
    metaTitle: 'Nachweise – Karlsberg Quest',
    metaDescription: 'Bilder, Videos, Musik, Geräusche, Daten und Schriften der Karlsberg-Quest-Seite: Urheber, Quellen und Lizenzen.',
    intro: 'Was auf dieser Seite zu sehen und zu hören ist, woher es stammt und unter welcher Lizenz es steht.',
    back: 'Zurück zur Startseite',
    sections: {
      pictures: {
        heading: 'Bilder und Videos',
        icon: 'Laternen-Symbol aus dem Spiel, © 2026 Karlsberg Quest contributors.',
        paras: [
          'Alle Bilder und Videos dieser Seite sind Aufnahmen aus dem Spiel, in seiner höchsten Grafikstufe. Der Code und die eigenen Inhalte des Spiels stehen unter der MIT-Lizenz, © 2026 Karlsberg Quest contributors.',
        ],
      },
      palace: {
        heading: 'Schlossrekonstruktion',
        paras: [
          'Das Schloss von 1789 ist im Spiel eine Hypothese. Sein Modell steht unter CC BY-SA 2.0 DE, nicht unter MIT. Die folgende Zeile gilt für den Trailer, die beiden Videos des Seitenanfangs und jedes Bild, das das Schloss zeigt:',
        ],
      },
      data: {
        heading: 'Gelände, Karten, Wege',
        items: [
          ['Gelände, Vegetationshöhe und Punktwolke', '© GeoBasis-DE/LVGL-SL (2026), Daten verändert', 'Datenlizenz Deutschland – Namensnennung – Version 2.0', 'https://www.govdata.de/dl-de/by-2-0'],
          ['Historische Karten', 'Geoportal Saarland, © GeoBasis-DE/LVGL-SL (2026), Daten verändert', 'Datenlizenz Deutschland – Namensnennung – Version 2.0', 'https://www.govdata.de/dl-de/by-2-0'],
          ['Wege, Gewässer und Orte', '© OpenStreetMap-Mitwirkende', 'ODbL 1.0', 'https://www.openstreetmap.org/copyright'],
          ['3D-Modelle und Texturen', 'Poly Haven, poly.pizza (Kenney, Quaternius und andere)', 'CC0 1.0; jede Datei steht in der LICENSES.json des Spiels', 'LICENSES'],
        ],
      },
      trailer: {
        heading: 'Trailer: Musik, Stimme, Geräusche',
        music: 'Musik',
        voice: 'Stimme',
        voiceText: 'Quirin Laub, die sprechende Bussole: Aufnahmen aus dem Spiel. Die mit MOSS-TTS-v1.5 von OpenMOSS erzeugten Aufnahmen stehen unter CC0 1.0. Das Sprachmodell steht unter Apache-2.0.',
        sounds: 'Geräusche',
        soundsIntro: 'Alle unter CC0 1.0, von Freesound:',
        gameSounds: 'Jagdhorn, Meute, Zeitwechsel und Einsturz sind aus dem Spiel selbst aufgenommen, das seinen Ton zur Laufzeit erzeugt (MIT, wie der Code des Spiels).',
        by: 'von',
      },
      fonts: {
        heading: 'Schriften',
        text: 'IM Fell English von Igino Marini und Barlow von The Barlow Project Authors, beide unter der SIL Open Font License 1.1.',
        licences: 'Lizenztexte',
      },
    },
  },

  legal: {
    banner: 'Platzhalter. Diese Seite muss vor der Veröffentlichung vom Betreiber ausgefüllt werden.',
    back: 'Zurück zur Startseite',
    imprint: {
      slug: 'impressum',
      title: 'Impressum',
      metaTitle: 'Impressum – Karlsberg Quest',
      intro:
        'Der Betreiber ergänzt hier die Angaben zum Anbieter.',
      todoHeading: 'Vom Betreiber einzutragen',
      todo: [
        'Name und Anschrift des Anbieters.',
        'Kontakt für eine schnelle elektronische Kontaktaufnahme, in der Regel eine E-Mail-Adresse.',
        'Bei einem Verein oder einer Gesellschaft: Rechtsform, Vertretungsberechtigte, Register und Registernummer.',
        'Gegebenenfalls die verantwortliche Person für redaktionelle Inhalte.',
        'Prüfen, welche Angaben für diese Seite erforderlich sind.',
      ],
      knownHeading: 'Was über diese Seite schon feststeht',
      known: [
        'Sie ist eine statische Seite ohne Werbung, ohne Shop und ohne Nutzerkonten.',
        'Sie verlinkt auf das Spiel und auf dessen öffentliches Quellcode-Repository.',
      ],
    },
    privacy: {
      slug: 'datenschutz',
      title: 'Datenschutz',
      metaTitle: 'Datenschutz – Karlsberg Quest',
      intro:
        'Der Betreiber ergänzt hier die Datenschutzerklärung für die veröffentlichte Website.',
      todoHeading: 'Vom Betreiber einzutragen',
      todo: [
        'Name und Kontaktdaten des Verantwortlichen.',
        'Der Hosting-Anbieter, welche Zugriffsdaten er protokolliert (etwa IP-Adresse, Zeitpunkt, abgerufene Datei), auf welcher Rechtsgrundlage und wie lange.',
        'Ob mit dem Hosting-Anbieter ein Vertrag zur Auftragsverarbeitung besteht und ob Daten in ein Drittland übermittelt werden.',
        'Die Rechte der Betroffenen (Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch, Beschwerde bei einer Aufsichtsbehörde).',
        'Informationen zum externen Link auf das Spiel.',
      ],
      knownHeading: 'Was technisch feststeht (Stand des Quelltexts)',
      known: [
        'Die Seite setzt keine Cookies und nutzt keinen lokalen Speicher.',
        'Sie enthält keine Analyse-, Werbe- oder Tracking-Skripte.',
        'Schriften, Bilder und Videos werden von derselben Domain ausgeliefert. Es gibt keine eingebetteten Inhalte von Videoplattformen und keine Anfragen an Dritte.',
        'Externe Links (zum Spiel, zum Quellcode, zu den Quellen) werden erst beim Anklicken aufgerufen.',
      ],
    },
  },

};
