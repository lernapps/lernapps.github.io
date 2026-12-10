// The film about building an app of one's own with an AI assistant. The sentences are the owner's, one `say` beat each,
// so that a single one can be replaced.
//
// WHAT IS REAL AND WHAT IS NOT (the film's note says "Chat nachgestellt"):
// - The figure, a teacher (voice "maker"), is invented. She tells a colleague what she did.
// - The Typonaut is the OWNER'S OWN app. It is real: it is in the catalog (/apps/typonaut/) and runs live at
//   /apps/start/typonaut/. The CHAT about how it came to be is INVENTED, a rough conversation made up at the owner's
//   request ("wie der Typonaut entstanden ist"). It is not the log of a real session.
// - The apps of the first scene, the pages of lernapps.net and the page /apps/build/ are live and shown in use.
// - "Nicht bei null": the adapted app (stage/englisch-zeiten/) comes from a REAL session with the tooling of
//   lernapps.net, in which an assistant adapted "Zeiten auf dem Zeitstrahl" (log: stage/bauen-session.md). The teacher's
//   answers there were played. Publishing was NOT carried out; the film says only what /apps/build/ says about it.
// The Typonaut needs a real keyboard: the shoot plays it on the desktop and types the words that fly by.
export default {
  title: 'Eine App bauen lassen',
  lang: 'de',
  page: '/join/',
  places: {
    chat: { dir: 'scripts/promo-video/stage', label: 'Dein KI-Assistent' },
    app: { dir: 'scripts/promo-video/stage/englisch-zeiten', label: 'Zeiten auf dem Zeitstrahl, angepasst' },
  },
  take: [
    // The catalog is full already: explainers along the curriculum, quizzes. Her idea, a game, was missing.
    { scene: 'idee', layout: 'desktop', kicker: 'Deine Idee', title: 'Viele Apps gibt es schon. [[Deine]] fehlt noch.', sub: 'Erklären, abfragen, spielen.',
      still: { desktop: 'scripts/promo-video/stills/katalog-desktop.webp' }, url: 'lernapps.net/apps/' },
    { browse: '/apps/' },
    { say: 'Im Katalog gibt es schon eine ganze Menge Apps: viele Erklär-Apps, die sich am Lehrplan orientieren, und auch Quizze.', by: 'maker' },
    { scroll: 'Oder wähle ein Fach', hold: 1 },
    { scroll: 'css=#alle', hold: 1 },
    { browse: '/apps/start/mathe-arithmetik/prozent/prozentwert/?prozentwert-rechnen=47&prozentwert-mwst=19&prozentwert-aufgabe=56' },
    { scroll: 'css=#prozentwert-streifen', hold: 0.4 },
    { click: 'der Prozentsatz' },
    { click: 'Prüfen', hold: 1 },
    { browse: '/apps/start/naturwunder-quiz/?seed=2&n=25' },
    { say: 'Aber ich wollte das Zehnfingerschreiben nicht nur erklären. Die Kinder sollten es im Spiel erleben.', by: 'maker' },
    { click: 'css=label:has-text("Vietnam")' },
    { click: 'Prüfen', hold: 1 },

    // The page with the sentence for the assistant, then the chat: invented, a rough "how the Typonaut came to be".
    { scene: 'assistent', layout: 'desktop', note: 'Stimmen: KI · Chat nachgestellt', kicker: 'Dein KI-Assistent baut', title: 'Ein Satz, und dein KI-Assistent [[legt los]].', sub: 'Du entscheidest. Er baut.',
      still: { desktop: 'scripts/promo-video/stills/bauen-desktop.webp' }, url: 'lernapps.net/apps/build/' },
    { browse: '/apps/build/' },
    { say: 'Ich kopiere einen Satz von lernapps.net und erzähle meinem KI-Assistenten von meiner Idee.', by: 'maker' },
    { scroll: 'Auftrag für deinen Assistenten', hold: 2.4 },
    { browse: 'chat:/chat.html', after: 'speech' },
    { chat: 'sent', text: 'Bau mit mir eine Lern-App für lernapps.net. Lies zuerst lernapps.net/tooling/llms.txt. Frag mich dann, was die App lehren soll.' },
    { chat: 'step', text: 'liest die Anleitung von lernapps.net' },
    { chat: 'agent', text: 'Gern. Was sollen die Kinder danach können?' },
    { say: 'Er fragt nach, bis klar ist, was die App tun soll. Dann sage ich Ja, und er baut allein weiter.', by: 'maker' },
    { chat: 'you', text: 'Mit zehn Fingern tippen, ohne auf die Tasten zu schauen.' },
    { chat: 'agent', text: 'Für welche Klassen? Und soll es eher erklären oder ein Spiel sein?' },
    { chat: 'you', text: 'Ab Klasse 3. Ein Spiel: Wörter fliegen durchs All, und wer sie richtig tippt, schießt sie ab.' },
    { chat: 'agent', text: 'Mein Plan: Kapitel für Kapitel kommen neue Tasten dazu, von der Grundreihe bis zur ganzen Tastatur. Passt das so?' },
    { chat: 'you', text: 'Ja, genau so.' },
    { say: 'Wir leiten deinen KI-Assistenten an: wie man recherchiert, gut erklärt und attraktive Übungen erstellt. So kommt schnell etwas Gutes heraus.', after: 'actions' },
    { chat: 'step', text: 'baut das Spiel' },
    { chat: 'step', text: 'prüft die App' },
    { chat: 'agent', text: 'Fertig: Der Typonaut fliegt.', hold: 1 },

    // The real Typonaut, live, played: the shoot types the words that fly by.
    { scene: 'deine-app', layout: 'desktop', kicker: 'Deine App', title: 'Das ist [[deine App]].', sub: 'Die Wörter zerfallen zu Sternenstaub.',
      still: { desktop: 'scripts/promo-video/stills/ueben-desktop.webp' }, url: 'lernapps.net/apps/start/typonaut/' },
    { browse: '/apps/start/typonaut/app/#de' },
    { say: 'Und dann fliegt er: der Typonaut. Meine Idee, als App.', by: 'maker' },
    { click: 'START' },
    { play: 'css=.comet', seconds: 6 },
    { say: 'Sie gehört mir. Und will ich etwas ändern, sage ich es einfach meinem KI-Assistenten.', by: 'maker' },

    // What the platform does after the building: the page "App bauen", then the Typonaut in the catalog.
    { scene: 'raus', layout: 'desktop', kicker: 'Raus in die Welt', title: 'Deine App finden [[andere]].', sub: 'Verteilen und aktuell halten: Das machen wir.',
      still: { desktop: 'scripts/promo-video/stills/bauen-desktop.webp' }, url: 'lernapps.net/apps/typonaut/' },
    { browse: '/apps/build/' },
    { scroll: 'Und dann: raus in die Welt', hold: 1 },
    { say: 'Ist deine App fertig, nehmen wir sie in den Katalog auf. Wir verteilen sie und halten sie aktuell.' },
    { browse: '/apps/typonaut/', hold: 1 },
    // Her story closes here; what follows is an afterthought.
    { say: 'Ich habe keine Zeile programmiert. Und trotzdem lernen jetzt Kinder mit meiner App.', by: 'maker' },

    // One need not start from zero: the adapted app of the real session (stage/englisch-zeiten/).
    { scene: 'nicht-bei-null', layout: 'desktop', kicker: 'Nicht bei null', title: 'Du musst nicht bei [[null]] anfangen.', sub: 'Passt eine App fast, lass sie anpassen.',
      still: { desktop: 'scripts/promo-video/stills/serie-app-desktop.webp' }, url: 'Zeiten auf dem Zeitstrahl, angepasst' },
    { say: 'Du musst auch nicht bei null anfangen. Passt eine App schon ziemlich gut, aber nicht perfekt, lässt du sie anpassen.', by: 'maker' },
    { browse: 'app:/immer-oder-jetzt/present-progressive/' },
    { click: '4. Selbst sagen und schreiben', hold: 0.5 },
    { scroll: 'css=#present-progressive-klassenzimmer', hold: 0.5 },
    { say: 'Mir fehlten in einer Englisch-App freie Aufgaben und eine Seite zu once, twice, three times. Mein KI-Assistent hat die App aus dem Katalog genommen und beides ergänzt.', by: 'maker' },
    { click: 'css=#present-progressive-klassenzimmer >> text=Hier tippen' },
    { fill: 'css=#present-progressive-klassenzimmer-text', text: 'Ben is writing in his book. Lena is looking at the board.', hold: 0.4 },
    { click: 'css=#present-progressive-klassenzimmer >> button:has-text("Vergleichen")', hold: 2.6 },
    { browse: 'app:/immer-oder-jetzt/haeufigkeit-zeitangaben/' },
    { click: '2. Einmal, zweimal, dreimal', hold: 1.2 },
    { say: 'Deine Verbesserung kannst du einbringen. Dann haben alle etwas davon.' },
  ],
  film: {
    posterAt: 62,
    // What is real in the picture, as a quiet line at the bottom of the whole film.
    note: 'Stimmen: KI · Apps und Abläufe echt',
    intro: {
      hook: ['Ich hatte eine Idee.', 'Aber programmieren kann ich nicht.', '[[Kein Problem]].'],
      say: [
        { text: 'Meine Schüler sollten endlich mit zehn Fingern tippen lernen. Nur vom Programmieren verstehe ich nichts.', by: 'maker' },
        { text: 'Das war kein Problem.', by: 'maker' },
      ],
      tagline: 'Deine Idee. Dein KI-Assistent.',
    },
    // Her story has closed before the adapting; here the narrator invites, after a pause the outlook on the film about the tutor.
    outro: {
      claim: ['Deine Idee.', 'Dein KI-Assistent.', '[[Für alle]].'],
      say: [
        { text: 'Kostenlos, ohne Konto. Probier’s einfach aus.', cta: true },
        { text: 'Übrigens: Dein KI-Assistent kann auch Tutor sein, wenn du mit einer App lernst. Wie das geht, zeigt der nächste Film.', next: true },
      ],
      label: 'Fang an auf',
      link: 'lernapps.net',
      next: { kicker: 'Nächster Film', title: 'Lernen mit dem eigenen [[Tutor]]', hold: 5 },
    },
  },
};
