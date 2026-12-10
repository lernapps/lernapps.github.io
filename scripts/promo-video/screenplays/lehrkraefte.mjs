// The film for teachers: from "cover lesson tomorrow" to an app in class, to an app of your own, in a few minutes.
// It shows the way, not the website: a real app from the catalog in class, a real session with an AI assistant that
// builds a practice app from a worksheet (stage/uebung/ is what it built; the chat shows steps of that session), and
// the invitation to carry on. Tone: light. Try it, it costs nothing.
// The message: this is no fixed offer of apps but a platform where everyone can and should join in. Assistants make
// that easy, because lernapps.net has solved what a teacher should not have to care about: guiding the assistant,
// research, didactics, accessibility, and then distribution and keeping an app current.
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
    { say: 'Da ist schon was. Gebaut von einem Menschen, nicht von einer Firma.', after: 'actions' },
    { browse: '/apps/mathe-arithmetik/', hold: 0.4 },

    { scene: 'klasse', layout: 'class', kicker: 'In die Klasse', title: 'QR-Code an die Wand. [[Los]].', sub: 'Niemand meldet sich an.',
      still: { desktop: 'scripts/promo-video/stills/katalog-prozent-desktop.webp', tablet: 'src/media/apps/mathe-arithmetik-phone.webp' }, url: 'lernapps.net/apps/mathe-arithmetik/' },
    { scroll: 'So kommt die App in deine Klasse' },
    { say: 'QR-Code an die Wand, Handys raus. Kein Konto, kein Passwort, kein Zettel mit Zugangsdaten.' },
    { browse: '/apps/start/mathe-arithmetik/prozent/prozentwert/?prozentwert-rechnen=47&prozentwert-mwst=19&prozentwert-aufgabe=56', on: 'tablet' },
    { scroll: 'css=#prozentwert-streifen', on: 'tablet', hold: 0.8 },
    { say: 'Falsch getippt? Die App sagt, warum. Dann einfach noch mal.', after: 'actions' },
    { click: 'der Prozentsatz', on: 'tablet' },
    { click: 'Prüfen', on: 'tablet', hold: 2.2 },
    { click: 'der Prozentwert', on: 'tablet' },
    { click: 'Prüfen', on: 'tablet', hold: 1.4 },

    { scene: 'bauen', layout: 'desktop', kicker: 'Selbst bauen lassen', title: 'Fehlt was? [[Bau es selbst]].', sub: 'Dein KI-Assistent baut. Wie es geht, weiß er von uns.',
      still: { desktop: 'scripts/promo-video/stills/bauen-desktop.webp' }, url: 'Dein KI-Assistent' },
    { browse: 'chat:/chat.html' },
    { say: 'Fehlt dir was? Dann bau es selbst. Gib deinem KI-Assistenten dein Arbeitsblatt. Ein Satz genügt.' },
    { chat: 'attach', text: 'Arbeitsblatt Prozentrechnung.pdf' },
    { chat: 'you', text: 'Lies lernapps.net/practice/llms.txt und bau mir Übungen zu meinem Arbeitsblatt. Klasse 7, für morgen.' },
    { chat: 'step', text: 'liest die Anleitung von lernapps.net' },
    { chat: 'step', text: 'rechnet alle Aufgaben nach' },
    { chat: 'agent', text: 'Mein Vorschlag: vier kurze Seiten in der Reihenfolge des Arbeitsblatts. Gleiche Aufgabentypen, eigene Zahlen. Passt das so?' },
    { say: 'Recherche, Didaktik, Barrierefreiheit: Wie das geht, haben wir ihm aufgeschrieben. Darum musst du dich nicht kümmern.', after: 'actions' },
    { chat: 'you', text: 'Ja, passt so. Eigene Zahlen sind gut, dann schreibt keiner ab.' },
    { chat: 'step', text: 'baut vier Seiten mit Aufgaben' },
    { chat: 'step', text: 'lernapps check: ok, 23 rules, no findings' },
    { chat: 'agent', text: 'Die App ist fertig: vier Seiten, jede mit Rückmeldung auf typische Fehler.', hold: 1.2 },

    // The app of that session (stage/uebung/), and the exercise the assistant tried itself: 30 is the discount, 90 the price.
    { scene: 'deine-app', layout: 'both', kicker: 'Zehn Minuten später', title: 'Das ist [[deine App]].', sub: 'Deine Aufgaben, mit Rückmeldung.',
      still: { desktop: 'scripts/promo-video/stills/ueben-desktop.webp', phone: 'scripts/promo-video/stills/ueben-phone.webp' }, url: 'Deine Übungs-App' },
    { browse: 'app:/' },
    { browse: 'app:/prozent/rabatt/', on: 'phone' },
    { say: 'Zehn Minuten später: deine App. Mit Rückmeldung auf typische Fehler.' },
    { scroll: 'css=#rb-skateboard', on: 'phone', hold: 0.6 },
    { fill: 'css=#rb-skateboard input', text: '30', on: 'phone' },
    { click: 'css=#rb-skateboard button[type=submit]', on: 'phone', hold: 2.4 },
    { fill: 'css=#rb-skateboard input', text: '90', clear: true, on: 'phone' },
    { click: 'css=#rb-skateboard button[type=submit]', on: 'phone', hold: 1.8 },

    // What the platform does after the building: the page "Bau eine Lern-App" says it in its last part.
    { scene: 'fuer-alle', layout: 'desktop', kicker: 'Für alle', title: 'Aus deiner Übung wird eine App [[für alle]].', sub: 'Verteilen und aktuell halten: Das machen wir.',
      still: { desktop: 'scripts/promo-video/stills/bauen-desktop.webp' }, url: 'lernapps.net/apps/build/' },
    { browse: '/apps/build/' },
    { say: 'Und jetzt kommt der Witz: Stell sie in den Katalog. Ums Verteilen und Aktuellhalten kümmern wir uns.' },
    { scroll: 'Und dann: raus in die Welt', hold: 2.5 },
    { say: 'So wird aus deiner Übung für die 7b eine App für alle.' },
    { browse: '/apps/', hold: 0.5 },
    { scroll: 'Oder wähle ein Fach', hold: 1.5 },
  ],
  film: {
    posterAt: 17,
    intro: {
      hook: ['Morgen Vertretung. 7b.', 'Prozentrechnung.', '[[Zehn Minuten]] Zeit.'],
      say: [{ text: 'Morgen Vertretung in der 7b. Prozentrechnung. Zehn Minuten Zeit.' }, { text: 'Reicht.' }],
      tagline: 'Zehn Minuten reichen.',
    },
    outro: {
      claim: ['Kein fertiges Angebot.', 'Eine Plattform [[zum Mitmachen]].', 'Kostenlos. Ohne Konto.'],
      say: [{ text: 'lernapps.net ist kein fertiges Angebot. Es ist eine Plattform zum Mitmachen. Kostenlos und ohne Konto.' }, { text: 'Probier’s einfach aus.' }],
      label: 'Fang an auf',
      link: 'lernapps.net',
    },
  },
};
