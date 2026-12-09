// The film for makers: from a worksheet to an app in the catalog, with your own AI assistant.
// The work of the assistant is not filmed: the film shows the pages that guide it (/apps/build/)
// and the result. Check the clicks with a shoot.
export default {
  title: 'Vom Arbeitsblatt zur App',
  lang: 'de',
  page: '/join/',
  take: [
    { scene: 'idee', layout: 'desktop', kicker: 'Idee', title: 'Du bringst die [[Idee]].', sub: 'Stoff und Erfahrung aus Klasse und Küchentisch.',
      still: { desktop: 'scripts/promo-video/stills/mitmachen-desktop.webp' }, url: 'lernapps.net/join/' },
    { say: 'Du hast ein Arbeitsblatt, das funktioniert. Als App könnten viele Kinder damit lernen.' },
    { browse: '/join/' },
    { say: 'Du brauchst dafür keine Programmierkenntnisse. Du brauchst deinen KI-Assistenten.' },
    { scroll: 360, hold: 1 },

    { scene: 'auftrag', layout: 'desktop', kicker: 'Auftrag', title: 'Ein Text für deinen [[Assistenten]].', sub: 'Kopieren, einfügen, loslegen.',
      still: { desktop: 'scripts/promo-video/stills/bauen-desktop.webp' }, url: 'lernapps.net/apps/build/' },
    { say: 'Auf lernapps.net kopierst du einen Auftrag und gibst ihn deinem Assistenten.' },
    { browse: '/apps/build/' },
    { scroll: 'Auftrag für deinen Assistenten', hold: 2 },

    { scene: 'bauen', layout: 'desktop', kicker: 'Bauen', title: 'Er fragt, plant und [[baut]].', sub: 'Mit Grundgerüsten, Regeln und Prüfungen von lernapps.net.',
      still: { desktop: 'scripts/promo-video/stills/tooling-desktop.webp' }, url: 'lernapps.net/apps/build/' },
    { say: 'Er fragt dich, was die App lehren soll, und schreibt mit dir den Plan. Dann baut er sie, mit unseren Grundgerüsten.' },
    { browse: '/tooling/' },
    { say: 'Prüfungen sagen ihm, was noch fehlt: Barrierefreiheit, Datenschutz, Lesbarkeit.' },
    { scroll: 480, hold: 1.5 },

    { scene: 'vorschau', layout: 'both', kicker: 'Vorschau', title: 'Probier sie aus. [[Auch am Handy]].', sub: 'Bevor irgendjemand sie sieht.',
      still: { desktop: 'src/media/apps/textcheck-desktop.webp', phone: 'src/media/apps/textcheck-phone.webp' }, url: 'lernapps.net/apps/start/textcheck/' },
    { say: 'Du probierst die App aus, am Rechner und am Handy, und sagst, was besser werden soll.' },
    { browse: '/apps/start/textcheck/' },
    { browse: '/apps/start/textcheck/', on: 'phone', hold: 2 },

    { scene: 'katalog', layout: 'desktop', kicker: 'Im Katalog', title: 'Andere [[finden]] sie.', sub: 'Die App bleibt deine.',
      still: { desktop: 'scripts/promo-video/stills/app-textcheck-desktop.webp' }, url: 'lernapps.net/apps/textcheck/' },
    { say: 'Dein Assistent schlägt die App für den Katalog vor. Wir sehen sie uns an, und dann finden andere sie.' },
    { browse: '/apps/' },
    { say: 'Sie liegt weiter bei dir, unter deiner Lizenz. Und wer sie nutzt, kann dir Danke sagen.' },
    { click: 'Details, Eignung & QR-Code', hold: 2 },
  ],
  film: {
    posterAt: 16,
    intro: {
      hook: ['Dein Arbeitsblatt', 'kann [[mehr]].'],
      say: [{ text: 'Dein bestes Arbeitsblatt liegt in einem Ordner. Es kann mehr.' }, { text: 'lernapps.net. Du bringst die Idee. Wir bringen das Fundament.' }],
      tagline: 'Du bringst die Idee. Wir bringen das Fundament.',
    },
    outro: {
      claim: ['Deine Idee.', 'Dein Assistent.', '[[Deine App]].'],
      say: [{ text: 'Deine Idee, dein Assistent, deine App.' }, { text: 'Bau die App, die fehlt.' }],
      label: 'Fang an auf',
      link: 'lernapps.net/join',
    },
  },
};
