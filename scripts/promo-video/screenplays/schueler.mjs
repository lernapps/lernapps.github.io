// The film for students: practise at your own pace, and nobody watches. Mostly on the phone.
// It follows the situations of the page /students/. Check the clicks with a shoot.
export default {
  title: 'Üben, ohne dass jemand zuschaut',
  lang: 'de',
  page: '/students/',
  take: [
    { scene: 'thema', layout: 'phone', kicker: 'Dein Thema', title: 'Such dein Thema. [[Leg los]].', sub: 'Ohne Anmeldung.',
      still: { phone: 'scripts/promo-video/stills/katalog-wahrscheinlichkeit-phone.webp' }, url: 'lernapps.net/apps/' },
    { say: 'Du verstehst ein Thema noch nicht? Such es im Katalog und öffne die App.' },
    { browse: '/apps/' },
    { fill: 'css=#thema', text: 'Wahrscheinlichkeit', hold: 1 },
    { say: 'Du brauchst kein Konto.' },

    { scene: 'erklaeren', layout: 'phone', kicker: 'Erklären', title: 'So oft, [[wie du willst]].', sub: 'Schritt für Schritt.',
      still: { phone: 'src/media/apps/mathe-arithmetik-phone.webp' }, url: 'lernapps.net/apps/start/mathe-stochastik/' },
    { say: 'Die App erklärt Schritt für Schritt. Du kannst es dir so oft ansehen, wie du willst.' },
    { browse: '/apps/start/mathe-stochastik/' },
    { scroll: 480, hold: 1.5 },

    { scene: 'arbeit', layout: 'both', kicker: 'Vor der Arbeit', title: 'Üb genau das, [[was drankommt]].', sub: 'Bis es sitzt.',
      still: { desktop: 'scripts/promo-video/stills/ueben-desktop.webp', phone: 'scripts/promo-video/stills/ueben-phone.webp' }, url: 'lernapps.net/practice/' },
    { say: 'Bald ist die Arbeit? Üb genau den Stoff, der drankommt. Findest du keine App, macht dein KI-Assistent dir eine aus deinen Arbeitsblättern.' },
    { browse: '/practice/' },
    { browse: '/practice/', on: 'phone', hold: 2 },

    { scene: 'tutor', layout: 'both', kicker: 'Dein Tutor', title: 'Tipps statt [[Lösungen]].', sub: 'Auch abends, auch mit der kostenlosen KI.',
      still: { desktop: 'scripts/promo-video/stills/tutor-gespraech-desktop.webp', phone: 'scripts/promo-video/stills/tutor-gespraech-phone.webp' }, url: 'lernapps.net/tutor/' },
    { say: 'Du hängst an einer Aufgabe? Gib sie an deinen KI-Assistenten. Er gibt dir Tipps, bis du es selbst schaffst.' },
    { browse: '/tutor/' },
    { browse: '/tutor/', on: 'phone' },
    { scroll: 'Hilfe genau bei deiner Aufgabe', hold: 2 },

    { scene: 'serie', layout: 'both', kicker: 'Serie', title: 'Fertig? [[Weiter]] mit der nächsten App.', sub: 'Die Apps einer Serie bauen aufeinander auf.',
      still: { desktop: 'scripts/promo-video/stills/serie-desktop.webp', phone: 'scripts/promo-video/stills/serie-phone.webp' }, url: 'lernapps.net/apps/series/millbrook/' },
    { say: 'Du bist fertig und willst weitermachen? In einer Serie siehst du, welche App als Nächste passt. Fang vorne an oder such dir deine Klasse aus.' },
    { browse: '/apps/series/millbrook/' },
    { browse: '/apps/series/millbrook/', on: 'phone' },
    { click: 'Klasse 7/8', hold: 2 },

    { scene: 'spielen', layout: 'both', kicker: 'Spielen', title: 'Lernen beim [[Kniffeln]].', sub: 'Manche Apps sind Spiele.',
      still: { desktop: 'src/media/apps/kniffel-trainer-desktop.webp', phone: 'src/media/apps/kniffel-trainer-phone.webp' }, url: 'lernapps.net/apps/start/kniffel-trainer/' },
    { say: 'Und manchmal lernst du nebenbei: zum Beispiel Wahrscheinlichkeit beim Kniffeln.' },
    { browse: '/apps/start/kniffel-trainer/' },
    { browse: '/apps/start/kniffel-trainer/', on: 'phone', hold: 2 },
  ],
  film: {
    posterAt: 22,
    intro: {
      hook: ['Kein Konto.', 'Keine Note.', '[[Keiner schaut zu]].'],
      say: [{ text: 'Kein Konto, keine Note, und keiner schaut zu.' }, { text: 'lernapps.net. Lern in deinem Tempo, bis es sitzt.' }],
      tagline: 'Lern in deinem Tempo, bis es sitzt.',
    },
    outro: {
      claim: ['Fehler sind erlaubt.', '[[So lernst du]].'],
      say: [{ text: 'Fehler sind erlaubt. So lernst du.' }, { text: 'Such dein Thema.' }],
      label: 'Such dein Thema auf',
      link: 'lernapps.net/apps',
    },
  },
};
