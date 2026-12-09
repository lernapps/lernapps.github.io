// The film for teachers: a lesson to cover tomorrow, in a subject that is not yours.
// It follows the situations of the page /teachers/. The clicks inside the catalog and the app
// follow the pages as they were when this was written: check them with "--plan" and a shoot.
export default {
  title: 'Eine Vertretungsstunde mit lernapps.net',
  lang: 'de',
  page: '/teachers/',
  take: [
    { scene: 'finden', layout: 'desktop', kicker: 'Finden', title: 'In Minuten die [[passende App]].', sub: 'Du wählst Fach, Thema und Klasse.',
      still: { desktop: 'scripts/promo-video/stills/katalog-lesen-desktop.webp' }, url: 'lernapps.net/apps/' },
    { say: 'Morgen übernimmst du die 7b in Deutsch. Du brauchst etwas, das sofort funktioniert.' },
    { browse: '/apps/' },
    { say: 'Im Katalog wählst du Fach und Klasse.' },
    { fill: 'css=#thema', text: 'genau lesen', hold: 1.2 },
    { say: 'Jede App erklärt selbst, was zu tun ist. Auch wenn es nicht dein Fach ist.' },
    { click: 'Loslegen', hold: 1.5 },

    { scene: 'einsetzen', layout: 'both', kicker: 'Einsetzen', title: 'Ein [[Link]] genügt.', sub: 'Am Beamer, auf Tablets oder am Handy.',
      still: { desktop: 'src/media/apps/textcheck-desktop.webp', phone: 'src/media/apps/textcheck-phone.webp' }, url: 'lernapps.net/apps/start/textcheck/' },
    { say: 'Du gibst den Link in die Klasse. Die App läuft im Browser, auf den Geräten, die deine Schule hat.' },
    { browse: '/apps/start/textcheck/' },
    { browse: '/apps/start/textcheck/', on: 'phone', hold: 1.5 },

    { scene: 'selbst-tun', layout: 'desktop', kicker: 'Selbst tun', title: 'Deine Klasse [[probiert aus]].', sub: 'Mit sofortiger Rückmeldung.',
      still: { desktop: 'src/media/apps/textcheck-desktop.webp' }, url: 'lernapps.net/apps/start/textcheck/' },
    { say: 'Deine Schüler lesen, entscheiden und prüfen. Sie sehen sofort, ob es stimmt.' },
    { scroll: 320, hold: 2 },

    { scene: 'ohne-daten', layout: 'desktop', kicker: 'Ohne Daten', title: 'Datenschutz ist hier [[kein Thema]].', sub: 'Kein Konto, keine Cookies, kein Tracking.',
      still: { desktop: 'scripts/promo-video/stills/datenschutz-desktop.webp' }, url: 'lernapps.net/privacy/' },
    { say: 'Die Apps sammeln keine Daten. Es gibt kein Konto, keine Cookies und kein Tracking.' },
    { browse: '/privacy/' },
    { say: 'So fällt es dir leicht, sie einzusetzen.' },
    { scroll: 'Keine Cookies, kein Tracking', hold: 1 },

    { scene: 'haende-frei', layout: 'both', kicker: 'Hände frei', title: 'Zeit für die Kinder, die [[dich]] brauchen.', sub: 'Die App begleitet die Klasse beim Üben.',
      still: { desktop: 'src/media/apps/textcheck-desktop.webp', phone: 'src/media/apps/textcheck-phone.webp' }, url: 'lernapps.net/apps/start/textcheck/' },
    { say: 'Die App begleitet die Klasse, jedes Kind in seinem Tempo. Du hast die Hände frei für die Kinder, die dich gerade brauchen.' },
    { browse: '/apps/start/textcheck/', hold: 2 },

    { scene: 'serie', layout: 'desktop', kicker: 'Serie', title: 'Ein Fach, [[Schritt für Schritt]].', sub: 'Du siehst, worauf eine App aufbaut und was danach passt.',
      still: { desktop: 'scripts/promo-video/stills/serie-app-desktop.webp' }, url: 'lernapps.net/apps/englisch-saetze-bauen/' },
    { say: 'Für Englisch, Mathe und Informatik gibt es Serien von Klasse 5 bis 10. Die Reihenfolge folgt dem Aufbau des Stoffs. Du siehst, was vorher sitzen sollte und was danach passt.' },
    { browse: '/apps/englisch-saetze-bauen/', hold: 1.5 },
    { click: 'Serie Millbrook', hold: 2 },

    { scene: 'eigene-uebung', layout: 'desktop', kicker: 'Eigene Übung', title: 'Fehlt eine Übung? [[Lass sie machen]].', sub: 'Aus deinem Material, genau zu deinem Stoff.',
      still: { desktop: 'scripts/promo-video/stills/ueben-desktop.webp' }, url: 'lernapps.net/practice/' },
    { say: 'Und wenn für deine Stunde nichts passt: Dein KI-Assistent macht aus deinem Material eine Übung, genau zu deinem Stoff.' },
    { browse: '/practice/', hold: 2 },
  ],
  film: {
    posterAt: 12,
    intro: {
      hook: ['Vertretung in der 7b.', 'Morgen. [[Fachfremd]].'],
      say: [{ text: 'Morgen Vertretung. Und es ist nicht dein Fach.' }, { text: 'lernapps.net. Apps, mit denen deine Schüler selbst lernen.' }],
      tagline: 'Apps, mit denen deine Schüler selbst lernen.',
    },
    outro: {
      claim: ['Kostenlos.', 'Ohne Konto.', '[[Für morgen]].'],
      say: [{ text: 'Kostenlos, ohne Konto, für morgen.' }, { text: 'Finde deine App im Katalog.' }],
      label: 'Finde deine App auf',
      link: 'lernapps.net/apps',
    },
  },
};
