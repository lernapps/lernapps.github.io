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
    // She searches, looks at a playful app, and decides for the basics today.
    { scene: 'finden', layout: 'desktop', kicker: 'Apps finden', title: 'Ein Kollege hat schon was gebaut? [[Super]]!', sub: 'Kostet nichts. Kein Konto.',
      still: { desktop: 'scripts/promo-video/stills/katalog-prozent-desktop.webp' }, url: 'lernapps.net/apps/' },
    { browse: '/apps/' },
    { say: 'Einfach suchen, worum es gehen soll.', by: 'figure' },
    { fill: 'css=#thema', text: 'Prozent', hold: 0.8 },
    { say: 'Da ist schon was. Gebaut von einem Kollegen, der sein Fach versteht.', by: 'figure', after: 'actions' },
    { click: 'css=a[href="/apps/kniffel-trainer/"]', hold: 1.2 },
    { say: 'Kniffeln und dabei rechnen? Merk ich mir fürs nächste Mal. Heute erst die Grundlagen.', by: 'figure', after: 'actions' },
    { scroll: 300, hold: 1.2 },
    { browse: '/apps/mathe-arithmetik/', after: 'speech', hold: 0.6 },

    { scene: 'klasse', layout: 'class', kicker: 'In die Klasse', title: 'QR-Code an die Wand. [[Los]].', sub: 'Niemand muss sich anmelden.',
      still: { desktop: 'scripts/promo-video/stills/katalog-prozent-desktop.webp', tablet: 'src/media/apps/mathe-arithmetik-phone.webp' }, url: 'lernapps.net/apps/mathe-arithmetik/' },
    { scroll: 'So kommt die App in deine Klasse' },
    { say: 'QR-Code an die Wand, Tablets raus. Kein Konto, kein Passwort, kein Zettel mit Zugangsdaten.', by: 'figure' },
    { browse: '/apps/start/mathe-arithmetik/prozent/prozentwert/?prozentwert-rechnen=47&prozentwert-mwst=19&prozentwert-aufgabe=56', on: 'tablet' },
    { scroll: 'css=#prozentwert-streifen', on: 'tablet', hold: 0.8 },
    { say: 'Die Kinder können selbstständig arbeiten, oder wir machen es gemeinsam an der digitalen Tafel. Und wenn mal was nicht stimmt? Die App erklärt, warum.', by: 'figure', after: 'actions' },
    { click: 'der Prozentsatz', on: 'tablet' },
    { click: 'Prüfen', on: 'tablet', hold: 2.6 },
    { click: 'der Prozentwert', on: 'tablet' },
    { click: 'Prüfen', on: 'tablet', hold: 1.4 },
    { say: 'Jeder Schüler lernt in seinem Tempo. Und habt ihr an der Schule einen KI-Assistenten, dann hilft er jedem einzeln.', by: 'figure', after: 'actions' },

    { scene: 'bauen', layout: 'desktop', note: 'Stimmen: KI · Chat nachgestellt nach einer echten Sitzung', kicker: 'Selbst bauen lassen', title: 'Fehlt was? [[Bau es selbst]].', sub: 'Dein KI-Assistent baut. Wie es geht, weiß er von uns.',
      still: { desktop: 'scripts/promo-video/stills/bauen-desktop.webp' }, url: 'Dein KI-Assistent' },
    { browse: 'chat:/chat.html' },
    { say: 'Für mein Arbeitsblatt fehlt noch was. Das lasse ich bauen: Ich gebe es meinem KI-Assistenten. Ein Satz genügt.', by: 'figure' },
    { chat: 'attach', text: 'Arbeitsblatt Prozentrechnung.pdf' },
    { chat: 'you', text: 'Lies lernapps.net/practice/llms.txt und bau mir Übungen zu meinem Arbeitsblatt. Klasse 7, für morgen.' },
    { chat: 'step', text: 'liest die Anleitung von lernapps.net' },
    { chat: 'step', text: 'rechnet alle Aufgaben nach' },
    { chat: 'agent', text: 'Mein Vorschlag: vier kurze Seiten in der Reihenfolge des Arbeitsblatts. Gleiche Aufgabentypen, eigene Zahlen. Passt das so?' },
    { say: 'Wie man recherchiert, gut erklärt und niemanden ausschließt? Das haben wir ihm aufgeschrieben. Darum musst du dich nicht kümmern.', after: 'actions' },
    { chat: 'you', text: 'Ja, passt so. Eigene Zahlen sind gut, dann schreibt keiner ab.' },
    { chat: 'step', text: 'baut vier Seiten mit Aufgaben' },
    { chat: 'step', text: 'lernapps check: ok, 23 rules, no findings' },
    { chat: 'agent', text: 'Die App ist fertig: vier Seiten, jede mit Rückmeldung auf typische Fehler.', hold: 1.2 },

    // The app of that session (stage/uebung/), and the exercise the assistant tried itself: 30 is the discount, 90 the price.
    { scene: 'deine-app', layout: 'both', kicker: 'Zehn Minuten später', title: 'Das ist [[meine App]].', sub: 'Meine Aufgaben, mit Rückmeldung.',
      still: { desktop: 'scripts/promo-video/stills/ueben-desktop.webp', phone: 'scripts/promo-video/stills/ueben-phone.webp' }, url: 'Deine Übungs-App' },
    { browse: 'app:/' },
    { browse: 'app:/prozent/rabatt/', on: 'phone' },
    { say: 'Zehn Minuten später ist meine App fertig. Sie sagt den Kindern, was sie falsch gemacht haben.', by: 'figure' },
    { scroll: 'css=#rb-skateboard', on: 'phone', hold: 0.6 },
    { fill: 'css=#rb-skateboard input', text: '30', on: 'phone' },
    { click: 'css=#rb-skateboard button[type=submit]', on: 'phone', hold: 2.4 },
    { fill: 'css=#rb-skateboard input', text: '90', clear: true, on: 'phone' },
    { click: 'css=#rb-skateboard button[type=submit]', on: 'phone', hold: 1.8 },

    // What the platform does after the building: the page "Bau eine Lern-App" says it in its last part.
    { scene: 'fuer-alle', layout: 'desktop', kicker: 'Für alle', title: 'Aus deiner Übung wird eine App [[für alle]].', sub: 'Verteilen und aktuell halten: Das machen wir.',
      still: { desktop: 'scripts/promo-video/stills/bauen-desktop.webp' }, url: 'lernapps.net/apps/build/' },
    { browse: '/apps/build/' },
    { say: 'Und jetzt kommt der Witz: Das muss nicht nur eine App für dich bleiben. Veröffentliche sie auf lernapps.net. Dein Agent sagt dir, wie das geht. Wir verteilen sie und halten sie aktuell.' },
    { scroll: 'Und dann: raus in die Welt', hold: 4 },
    { say: 'So wird aus deiner Übung für die 7b eine App für alle.' },
    { browse: '/apps/', hold: 0.5 },
    { scroll: 'Oder wähle ein Fach', hold: 1.5 },
  ],
  film: {
    posterAt: 24,
    // What is real in the picture, as a quiet line at the bottom of the whole film.
    note: 'Stimmen: KI · Apps und Abläufe echt',
    intro: {
      hook: ['Morgen Vertretung. 7b.', 'Prozentrechnung.', '[[Zehn Minuten]] Zeit.'],
      say: [{ text: 'Morgen Vertretung in der 7b. Mein Kollege sagte nur: „Wir machen gerade Prozentrechnung.“ Und ich habe doch nur noch zehn Minuten.', by: 'figure' }, { text: 'Aber das reicht.', by: 'figure' }],
      tagline: 'Zehn Minuten reichen.',
    },
    // The end closes her story (the ten minutes of the beginning), then the narrator invites. After a pause comes
    // the outlook on the next film, on a card of its own: on a video platform the end screen links it.
    outro: {
      claim: ['Finden.', 'Bauen lassen.', '[[Teilen]].'],
      say: [
        { text: 'Zehn Minuten. Die Stunde steht. Und beim nächsten Mal hat vielleicht schon eine Kollegin etwas davon.', by: 'figure' },
        { text: 'Kostenlos, ohne Konto. Probier’s einfach aus.', cta: true },
        { text: 'Übrigens: Eine App passt fast, aber nicht ganz? Lass sie anpassen. Oder bau gleich eine eigene. Wie das geht, zeigt der nächste Film.', next: true },
      ],
      label: 'Fang an auf',
      link: 'lernapps.net',
      next: { film: 'app-bauen', kicker: 'Nächster Film', title: 'Eine App [[bauen]] lassen', hold: 3 },
    },
  },
};
