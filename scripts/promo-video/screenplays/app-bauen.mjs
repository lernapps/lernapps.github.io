// The film about building. The sentences are revised by the editor (good German as the skill says); each is a beat of its own, so
// a single one can be replaced.
// The film for makers: an English teacher knows her subject, takes an explainer app of the series Millbrook that fits
// almost, has it adapted with her AI assistant in three small ways (two open tasks more on a page, one chapter out,
// one new page that deepens a topic) and sees the result. Then the platform's part after the building, in one scene.
// What is real: the pages of lernapps.net, the live app "Zeiten auf dem Zeitstrahl", and a session with the tooling of
// lernapps.net (log: stage/bauen-session.md). stage/englisch-zeiten/ is the app as that session built it (without its
// audio files). The teacher's answers in the chat were played. Publishing was NOT carried out: the film says only what
// the page /apps/build/ says about it.
// The figure ("maker") tells in the first person; the narrator speaks where the platform's part is explained and at the end.
export default {
  title: 'Eine App bauen lassen',
  lang: 'de',
  page: '/join/',
  places: {
    chat: { dir: 'scripts/promo-video/stage', label: 'Dein KI-Assistent' },
    app: { dir: 'scripts/promo-video/stage/englisch-zeiten', label: 'Zeiten auf dem Zeitstrahl, angepasst' },
  },
  take: [
    // She finds the app in the catalog: it almost fits. A chapter her class has not had, and a page with one open task only.
    { scene: 'finden', layout: 'desktop', kicker: 'Apps finden', title: 'Da gibt es schon [[etwas]].', sub: 'Kostet nichts. Kein Konto.',
      still: { desktop: 'scripts/promo-video/stills/serie-app-desktop.webp' }, url: 'lernapps.net/apps/start/englisch-zeiten/' },
    { browse: '/apps/series/millbrook/' },
    { say: 'Im Katalog gibt es die Serie Millbrook für Englisch.', by: 'maker' },
    { scroll: 500, hold: 1 },
    { say: 'Die App „Zeiten auf dem Zeitstrahl“ passt fast zu meiner Klasse.', by: 'maker', after: 'actions' },
    { browse: '/apps/start/englisch-zeiten/', after: 'speech' },
    { scroll: 'Pläne, Fahrpläne und Zeitpunkte', hold: 1.4 },
    { say: 'Aber dieses Kapitel hatten wir noch nicht. Es würde die Kinder nur verwirren.', by: 'maker', after: 'actions' },
    { browse: '/apps/start/englisch-zeiten/immer-oder-jetzt/present-progressive/', after: 'speech' },
    { click: '4. Selbst sagen und schreiben', hold: 0.6 },
    { scroll: 'css=#present-progressive-karte', hold: 1.2 },
    { say: 'Und beim present progressive gibt es nur eine freie Aufgabe. Meine Schüler sollen mehr selbst schreiben.', by: 'maker', after: 'actions' },

    // She has the app adapted: a real session with the tooling, shortened. The platform's part is told once, by the narrator.
    { scene: 'anpassen', layout: 'desktop', note: 'Stimmen: KI · Chat nachgestellt nach einer echten Sitzung', kicker: 'Anpassen lassen', title: 'Passt fast? [[Lass es anpassen]].', sub: 'Dein KI-Assistent ändert die App. Wie, weiß er von uns.',
      still: { desktop: 'scripts/promo-video/stills/bauen-desktop.webp' }, url: 'Dein KI-Assistent' },
    { browse: 'chat:/chat.html' },
    { say: 'Also lasse ich die App ändern. Das macht mein KI-Assistent. Ich sage ihm nur, was ich brauche.', by: 'maker' },
    { chat: 'you', text: 'Lies lernapps.net/tooling/llms.txt. Ich möchte die App „Zeiten auf dem Zeitstrahl“ für meine Klasse anpassen. Der Quellcode liegt auf github.com/lernapps/englisch-zeiten.' },
    { chat: 'step', text: 'liest die Anleitung von lernapps.net' },
    { chat: 'step', text: 'holt den Quellcode der App' },
    { chat: 'step', text: 'legt den Plan an: lernapps plan new' },
    { chat: 'agent', text: 'Drei Vorschläge: zwei freie Aufgaben beim present progressive, das Kapitel „Pläne, Fahrpläne und Zeitpunkte“ raus, eine neue Seite zu once, twice und three times a week. Passt das so?' },
    { say: 'Wie er vorgeht, haben wir ihm aufgeschrieben: Er fragt, plant, baut und prüft. Und an festen Punkten entscheidest du.' },
    { say: 'Dort steht auch, wie man recherchiert, gut erklärt und niemanden ausschließt.', after: 'actions' },
    { chat: 'you', text: 'Ja, passt so. Alle drei.' },
    { chat: 'step', text: 'schreibt zwei freie Aufgaben' },
    { chat: 'step', text: 'nimmt das Kapitel heraus' },
    { chat: 'step', text: 'schreibt die neue Seite' },
    { chat: 'step', text: 'lernapps check: eine Seite braucht einen Verweis' },
    { chat: 'step', text: 'ergänzt den Verweis, prüft erneut: bestanden' },
    { chat: 'agent', text: 'Fertig: zwei freie Aufgaben mehr, ein Kapitel weniger, eine neue Seite. Die Prüfung ist bestanden.', hold: 1.2 },

    // The app as that session built it (stage/englisch-zeiten/): the chapters, an open task in use, the new page.
    { scene: 'deine-app', layout: 'desktop', kicker: 'Meine Fassung', title: 'Genau [[meine Klasse]].', sub: 'Dieselbe App, nur so, wie ich sie brauche.',
      still: { desktop: 'scripts/promo-video/stills/serie-app-desktop.webp' }, url: 'Zeiten auf dem Zeitstrahl, angepasst' },
    { browse: 'app:/immer-oder-jetzt/present-progressive/' },
    { say: 'In der Liste fehlt jetzt das Kapitel mit den Plänen.', by: 'maker' },
    { click: '4. Selbst sagen und schreiben', hold: 1.2 },
    { scroll: 'css=#present-progressive-klassenzimmer', hold: 0.8 },
    { say: 'Dafür gibt es zwei neue freie Aufgaben. Die Kinder schreiben ihre Sätze selbst.', by: 'maker', after: 'actions' },
    { click: 'css=#present-progressive-klassenzimmer >> text=Hier tippen' },
    { fill: 'css=#present-progressive-klassenzimmer-text', text: 'Ben is writing in his book. Lena is looking at the board.', hold: 0.6 },
    { click: 'css=#present-progressive-klassenzimmer >> button:has-text("Vergleichen")', hold: 2.4 },
    { say: 'Danach vergleichen sie mit der Musterlösung und haken ab, was gestimmt hat.', by: 'maker', after: 'actions' },
    { browse: 'app:/immer-oder-jetzt/haeufigkeit-zeitangaben/', after: 'speech' },
    { say: 'Und eine neue Seite erklärt once, twice und three times a week.', by: 'maker', after: 'actions' },
    { click: '2. Einmal, zweimal, dreimal', hold: 1.6 },

    // What the platform does after the building: the page "App bauen". Nothing is published in the film.
    { scene: 'raus', layout: 'desktop', kicker: 'Raus in die Welt', title: 'Deine App finden [[andere]].', sub: 'Verteilen und aktuell halten: Das machen wir.',
      still: { desktop: 'scripts/promo-video/stills/bauen-desktop.webp' }, url: 'lernapps.net/apps/build/' },
    { browse: '/apps/build/' },
    { scroll: 'Und dann: raus in die Welt', hold: 1.5 },
    { say: 'Dann geht deine App raus in die Welt. Dein Assistent sagt dir, wann du etwas klicken musst.' },
    { say: 'Wir nehmen sie in den Katalog auf. Und wenn du willst, hält ein Helfer sie aktuell.', after: 'actions' },
    { wait: 1.5 },
  ],
  film: {
    posterAt: 40,
    note: 'Stimmen: KI · Apps und Abläufe echt',
    intro: {
      hook: ['Meine Klasse lernt Englisch.', 'Es gibt schon eine App.', 'Sie passt [[fast]].'],
      say: [{ text: 'Meine Klasse lernt gerade die englischen Zeitformen.', by: 'maker' }, { text: 'Dafür gibt es schon eine App. Sie passt nur fast.', by: 'maker' }],
      tagline: 'Passt fast? Pass sie an.',
    },
    // The end closes her story, the narrator invites, after a pause the outlook on the film about the tutor.
    outro: {
      claim: ['Anpassen.', 'Selbst bauen.', '[[Teilen]].'],
      say: [
        { text: 'Jetzt passt die App zu meiner Klasse. Meine Fassung gebe ich weiter. Vielleicht braucht sie auch eine Kollegin.', by: 'maker' },
        { text: 'Kostenlos, ohne Konto. Probier’s einfach aus.', cta: true },
        { text: 'Übrigens: Dein KI-Assistent kann auch Tutor sein, wenn du mit einer App lernst. Wie das geht, zeigt der nächste Film.', next: true },
      ],
      label: 'Fang an auf',
      link: 'lernapps.net',
      next: { kicker: 'Nächster Film', title: 'Lernen mit dem eigenen [[Tutor]]', hold: 5 },
    },
  },
};
