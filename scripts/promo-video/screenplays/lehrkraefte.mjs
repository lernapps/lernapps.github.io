// The film for teachers: from "cover lesson tomorrow" to an app in class, to an app of your own, in a few minutes.
// It shows the way, not the website: a real app from the catalog in class, a real session with an AI assistant that
// builds a practice app from a worksheet (stage/uebung/ is what it built; the chat shows steps of that session), and
// the invitation to carry on. Tone: light. Try it, it costs nothing.
export default {
  title: 'Morgen Vertretung? Probier’s aus.',
  lang: 'de',
  page: '/teachers/',
  places: {
    chat: { dir: 'scripts/promo-video/stage', label: 'Dein KI-Assistent' },
    app: { dir: 'scripts/promo-video/stage/uebung', label: 'Deine Übungs-App' },
  },
  take: [
    { scene: 'finden', layout: 'desktop', kicker: 'Finden', title: 'Thema tippen. [[Fertig]].', sub: 'Kostet nichts. Kein Konto.',
      still: { desktop: 'scripts/promo-video/stills/katalog-prozent-desktop.webp' }, url: 'lernapps.net/apps/' },
    { browse: '/apps/' },
    { say: 'Tipp einfach das Thema ein.' },
    { fill: 'css=#thema', text: 'Prozentrechnung', hold: 0.8 },
    { say: 'Da ist schon was.', after: 'actions' },
    { browse: '/apps/mathe-arithmetik/', hold: 0.6 },

    { scene: 'klasse', layout: 'class', kicker: 'In die Klasse', title: 'QR-Code an die Wand. [[Los]].', sub: 'Niemand meldet sich an.',
      still: { desktop: 'scripts/promo-video/stills/katalog-prozent-desktop.webp', phone: 'src/media/apps/mathe-arithmetik-phone.webp' }, url: 'lernapps.net/apps/mathe-arithmetik/' },
    { scroll: 'So kommt die App in deine Klasse' },
    { say: 'QR-Code an die Wand, Handys raus. Kein Konto, kein Passwort, kein Zettel mit Zugangsdaten.' },
    { browse: '/apps/start/mathe-arithmetik/prozent/prozentwert/?prozentwert-rechnen=47&prozentwert-mwst=19&prozentwert-aufgabe=56', on: 'phone' },
    { scroll: 'css=#prozentwert-streifen', on: 'phone', hold: 0.8 },
    { say: 'Falsch getippt? Die App sagt, warum. Dann einfach noch mal.', after: 'actions' },
    { click: 'der Prozentsatz', on: 'phone' },
    { click: 'Prüfen', on: 'phone', hold: 2.2 },
    { click: 'der Prozentwert', on: 'phone' },
    { click: 'Prüfen', on: 'phone', hold: 1.6 },
    { say: 'Jedes Kind in seinem Tempo. Und du hast Zeit für die, die dich gerade brauchen.', after: 'actions' },

    { scene: 'bauen', layout: 'desktop', kicker: 'Selbst bauen lassen', title: 'Passt nicht ganz? [[Lass eine bauen]].', sub: 'Aus deinem Arbeitsblatt. Mit dem KI-Assistenten, den du schon hast.',
      still: { desktop: 'scripts/promo-video/stills/bauen-desktop.webp' }, url: 'Dein KI-Assistent' },
    { browse: 'chat:/chat.html' },
    { say: 'Du hast ein eigenes Arbeitsblatt? Gib es deinem KI-Assistenten. Ein Satz genügt.' },
    { chat: 'attach', text: 'Arbeitsblatt Prozentrechnung.pdf' },
    { chat: 'you', text: 'Lies lernapps.net/practice/llms.txt und bau mir eine Übung für morgen: Vertretungsstunde, Klasse 7, Prozentrechnung. Mein Arbeitsblatt hängt an.' },
    { chat: 'step', text: 'liest lernapps.net/practice/llms.txt' },
    { chat: 'agent', text: 'Vier Aufgabentypen sehe ich: Prozentwert, Prozentsatz, Grundwert und eine Sachaufgabe. Soll ich genau die üben lassen?' },
    { say: 'Er fragt kurz nach, baut und prüft sich selbst. Du holst dir solange einen Kaffee.', after: 'actions' },
    { chat: 'you', text: 'Ja, passt so.' },
    { chat: 'step', text: 'baut die Seiten und Aufgaben' },
    { chat: 'step', text: 'prüft: barrierefrei, ohne Tracking, Lösungen stimmen' },
    { chat: 'agent', text: 'Fertig. Deine Übung läuft im Browser. Öffne sie und sag mir, was anders soll.', hold: 1.2 },

    { scene: 'deine-app', layout: 'both', kicker: 'Ein paar Minuten später', title: 'Das ist [[deine App]].', sub: 'Deine Aufgaben, mit Rückmeldung.',
      still: { desktop: 'scripts/promo-video/stills/ueben-desktop.webp', phone: 'scripts/promo-video/stills/ueben-phone.webp' }, url: 'Deine Übungs-App' },
    { browse: 'app:/' },
    { browse: 'app:/', on: 'phone' },
    { say: 'Und da ist sie: deine Aufgaben, mit Rückmeldung. Nicht perfekt? Sag ihm, was anders soll.' },
    { scroll: 500, hold: 1.5 },
    { scroll: 400, on: 'phone', hold: 1 },

    { scene: 'mitmachen', layout: 'desktop', kicker: 'Mitmachen', title: 'Das hier ist [[erst der Anfang]].', sub: 'Gebaut von Menschen, die ihr Fach kennen.',
      still: { desktop: 'scripts/promo-video/stills/katalog-desktop.webp' }, url: 'lernapps.net/apps/' },
    { browse: '/apps/' },
    { say: 'Die Apps hier sind ein Anfang. Gebaut von Menschen, die ihr Fach kennen.' },
    { scroll: 'Oder wähle ein Fach', hold: 1.5 },
    { say: 'Du kennst deins. Mach von hier aus weiter. Damit jedes Kind seinen Stoff lernen kann: wann es will und so schnell es will.' },
    { click: 'Für andere Fächer bauen', hold: 2 },
  ],
  film: {
    posterAt: 17,
    intro: {
      hook: ['Morgen Vertretung. 7b.', 'Prozentrechnung.', '[[Zehn Minuten]] Zeit.'],
      say: [{ text: 'Morgen Vertretung in der 7b. Prozentrechnung. Und du hast zehn Minuten.' }, { text: 'lernapps.net. Reicht.' }],
      tagline: 'Zehn Minuten reichen.',
    },
    outro: {
      claim: ['Kostet nichts.', 'Braucht kein Konto.', '[[Probier’s einfach aus]].'],
      say: [{ text: 'Kostet nichts. Braucht kein Konto.' }, { text: 'Probier’s einfach aus.' }],
      label: 'Fang an auf',
      link: 'lernapps.net',
    },
  },
};
