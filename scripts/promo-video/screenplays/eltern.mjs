// The film for parents: a mother, a maths test on Friday, a topic that is long ago for her. From a search in the
// catalog, to her daughter working with an app on her own, to a practice app that an AI assistant builds from the
// photos of the worksheets, and the invitation to pass on what one can. It shows the way, not the website.
// The figure is a parent (voice "parent" in voices.mjs); the narrator speaks where the platform's part is explained and
// at the end. Tone: light, to try out. Same message as the teachers' film (lehrkraefte.mjs), with the aspect of a
// household: nobody has to know the subject, nobody needs an account, and what one makes for one's own child can
// become something for others.
export default {
  title: 'Freitag Mathearbeit? Hilfe für zu Hause.',
  lang: 'de',
  page: '/parents/',
  places: {
    chat: { dir: 'scripts/promo-video/stage', label: 'Dein KI-Assistent' },
    app: { dir: 'scripts/promo-video/stage/uebung', label: 'Deine Übungs-App' },
  },
  take: [
    // She searches, looks at a playful app, decides for the basics today, and checks what the app does with her child.
    { scene: 'finden', layout: 'desktop', kicker: 'Apps finden', title: 'Gibt es dazu schon was? [[Ja]].', sub: 'Kostet nichts. Kein Konto.',
      still: { desktop: 'scripts/promo-video/stills/katalog-prozent-desktop.webp' }, url: 'lernapps.net/apps/' },
    { browse: '/apps/' },
    { say: 'Ich suche einfach nach dem Thema.', by: 'parent' },
    { fill: 'css=#thema', text: 'Prozent', hold: 0.8 },
    { say: 'Da ist schon was. Kniffeln und dabei Prozente lernen? Das schlage ich ihr fürs Wochenende vor. Heute erst die Grundlagen.', by: 'parent', after: 'actions' },
    { click: 'css=a[href="/apps/kniffel-trainer/"]', hold: 2.4 },
    { browse: '/apps/mathe-arithmetik/', after: 'speech', hold: 0.6 },
    { say: 'Und was macht die App mit meiner Tochter? Kein Konto, keine Werbung, nichts geht an fremde Server. Und gebaut hat sie ein Mensch, dessen Name da steht.', by: 'parent', after: 'actions' },
    { scroll: 'Darfst du sie einsetzen?', hold: 2 },
    { scroll: 'Wer die App gebaut hat', hold: 1.2 },

    // Her daughter works alone on the phone; the page on the desktop is the one that says how the link gets to a child.
    { scene: 'erklaeren', layout: 'both', kicker: 'Zu Hause üben', title: 'Sie macht [[allein]] weiter.', sub: 'Die App erklärt und sagt sofort, ob es stimmt.',
      still: { desktop: 'src/media/apps/mathe-arithmetik-desktop.webp', phone: 'src/media/apps/mathe-arithmetik-phone.webp' }, url: 'lernapps.net/apps/mathe-arithmetik/' },
    // The desktop still shows this app's page from the scene before, so only the phone loads a page.
    { browse: '/apps/start/mathe-arithmetik/prozent/prozentwert/?prozentwert-rechnen=47&prozentwert-mwst=19&prozentwert-aufgabe=56', on: 'phone' },
    { say: 'Ich schicke ihr den Link. Kein Konto, nichts zu installieren.', by: 'parent' },
    { scroll: 'So kommt die App in deine Klasse', hold: 0.6 },
    { scroll: 'css=#prozentwert-streifen', on: 'phone', hold: 0.8 },
    { say: 'Sie rechnet, und die App sagt ihr gleich, ob es stimmt. Und wenn nicht, warum. So lernt sie in ihrem Tempo, so oft sie will.', by: 'parent', after: 'actions' },
    { click: 'der Prozentsatz', on: 'phone' },
    { click: 'Prüfen', on: 'phone', hold: 2.6 },
    { click: 'der Prozentwert', on: 'phone' },
    { click: 'Prüfen', on: 'phone', hold: 1.6 },

    // Friday counts what the teacher teaches: the practice page, the real sentence for the assistant, the chat.
    { scene: 'arbeit', layout: 'desktop', note: 'Stimmen: KI · Chat nachgestellt nach einer echten Sitzung', kicker: 'Für die Arbeit', title: 'Aus den Arbeitsblättern wird eine [[Übung]].', sub: 'Dein KI-Assistent baut sie. Wie, weiß er von uns.',
      still: { desktop: 'scripts/promo-video/stills/bauen-desktop.webp' }, url: 'lernapps.net/practice/' },
    { browse: '/practice/' },
    { say: 'Aber Freitag zählt, was sie im Unterricht hatten. Dafür gibt es einen Satz für meinen KI-Assistenten, und dazu Fotos von den Arbeitsblättern.', by: 'parent' },
    { scroll: 'Umfang abstecken', hold: 1.2 },
    { browse: 'chat:/chat.html' },
    { chat: 'attach', text: 'Arbeitsblätter Prozent (3 Fotos)' },
    { chat: 'you', text: 'Lies https://lernapps.net/practice/llms.txt und hilf mir, eine App zum Üben für die Mathearbeit am Freitag zu machen. Klasse 7, Prozentrechnung.' },
    { chat: 'step', text: 'liest die Anleitung von lernapps.net' },
    { chat: 'step', text: 'liest die Fotos der Arbeitsblätter' },
    { chat: 'step', text: 'rechnet alle Aufgaben nach' },
    { chat: 'agent', text: 'Mein Vorschlag: vier kurze Seiten in der Reihenfolge der Arbeitsblätter. Gleiche Aufgabentypen, eigene Zahlen. Passt das so?' },
    { say: 'Recherche, Didaktik, Barrierefreiheit: Wie das geht, haben wir ihm aufgeschrieben. Du musst den Stoff nicht selbst können.', after: 'actions' },
    { chat: 'you', text: 'Ja, passt so. Eigene Zahlen sind gut, dann lernt sie nicht nur die Lösungen auswendig.' },
    { chat: 'step', text: 'baut vier Seiten mit Aufgaben' },
    { chat: 'step', text: 'lernapps check: ok, 23 rules, no findings' },
    { chat: 'agent', text: 'Die App ist fertig: vier Seiten, jede mit Rückmeldung auf typische Fehler.', hold: 1.2 },

    // The app of that session (stage/uebung/), and the exercise the assistant tried itself: 30 is the discount, 90 the price.
    { scene: 'deine-app', layout: 'both', kicker: 'Am Küchentisch', title: 'Das ist [[ihre Übung]].', sub: 'Genau der Stoff, mit Rückmeldung.',
      still: { desktop: 'scripts/promo-video/stills/ueben-desktop.webp', phone: 'scripts/promo-video/stills/ueben-phone.webp' }, url: 'Deine Übungs-App' },
    { browse: 'app:/' },
    { browse: 'app:/prozent/rabatt/', on: 'phone' },
    { say: 'Wenige Minuten später: ihre Übung, mit den Aufgaben von ihren Blättern. Und die Fotos gehen nur an meinen Assistenten.', by: 'parent' },
    { scroll: 'css=#rb-skateboard', on: 'phone', hold: 0.6 },
    { fill: 'css=#rb-skateboard input', text: '30', on: 'phone' },
    { click: 'css=#rb-skateboard button[type=submit]', on: 'phone', hold: 2.4 },
    { fill: 'css=#rb-skateboard input', text: '90', clear: true, on: 'phone' },
    { click: 'css=#rb-skateboard button[type=submit]', on: 'phone', hold: 1.8 },

    // What the platform does for what one made: it stays private; whoever wants it for others gets told how.
    { scene: 'fuer-alle', layout: 'desktop', kicker: 'Für andere', title: 'Soll sie auch anderen helfen? [[Teile sie]].', sub: 'Privat, bis du es willst.',
      still: { desktop: 'scripts/promo-video/stills/bauen-desktop.webp' }, url: 'lernapps.net/practice/' },
    { browse: '/practice/' },
    { say: 'Die Übung bleibt privat auf deinem Gerät. Soll sie auch anderen Kindern helfen, sagt dir dein Assistent, wie das geht.' },
    { scroll: 'Direkt üben – privat oder offline', hold: 3 },
    { say: 'So kann aus einer Übung für ein Kind eine App für viele werden.' },
    { browse: '/apps/', hold: 0.5 },
    { scroll: 'Oder wähle ein Fach', hold: 1.5 },
  ],
  film: {
    posterAt: 84,
    // What is real in the picture, as a quiet line at the bottom of the whole film.
    note: 'Stimmen: KI · Apps und Abläufe echt',
    intro: {
      hook: ['Freitag Mathearbeit.', 'Prozentrechnung.', 'Und ich kann [[nicht helfen]].'],
      say: [{ text: 'Freitag schreibt meine Tochter eine Mathearbeit. Prozentrechnung. Sie fragt mich, und bei mir ist das lange her.', by: 'parent' }, { text: 'Aber ich habe ja noch drei Abende.', by: 'parent' }],
      tagline: 'Drei Abende reichen.',
    },
    // The end closes her story (the hook: she cannot help), then the narrator invites. After a pause comes the
    // outlook on the film about building, on a card of its own: on a video platform the end screen links it.
    outro: {
      claim: ['Finden.', 'Üben lassen.', '[[Weitergeben]].'],
      say: [
        { text: 'Freitag kann kommen. Die Prozente übt sie jetzt selbst, und ich muss sie nicht mehr können.', by: 'parent' },
        { text: 'Kostenlos, ohne Konto. Probier’s einfach aus.', cta: true },
        { text: 'Übrigens: Du kannst selbst etwas richtig gut und willst es weitergeben? Dann bau eine eigene App. Wie das geht, zeigt der nächste Film.', next: true },
      ],
      label: 'Fang an auf',
      link: 'lernapps.net',
      next: { kicker: 'Nächster Film', title: 'Eine App [[bauen]] lassen', hold: 5 },
    },
  },
};
