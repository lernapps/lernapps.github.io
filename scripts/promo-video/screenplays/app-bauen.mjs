// DRAFT of the film about building: the owner's editor revises the sentences afterwards (each is a beat of its own, so
// a single one can be replaced).
// The film for makers: a teacher knows her subject, finds an app that fits almost, has it adapted with her AI assistant
// and sees the result. Then the way for an idea of her own, and what the platform takes off her hands: guiding the
// assistant, research, didactics, accessibility before; distribution and keeping an app current after.
// What is real: the pages of lernapps.net, the live app Geo Quizzer, and a session with the tooling of lernapps.net
// (log: stage/bauen-session.md). In that session the assistant adapted Geo Quizzer (rounds of five tasks instead of ten);
// stage/geo-quizzer/ is the app as that session built it. The teacher's answers in the chat were played. Publishing was
// NOT carried out: the film shows that step by the pages that describe it and says only what they say.
// The figure ("maker") tells in the first person; the narrator speaks where the platform's part is explained and at the end.
export default {
  title: 'Eine App bauen lassen',
  lang: 'de',
  page: '/join/',
  places: {
    chat: { dir: 'scripts/promo-video/stage', label: 'Dein KI-Assistent' },
    karte: { dir: 'scripts/promo-video/stage/geo-quizzer', label: 'Geo Quizzer, angepasst' },
  },
  take: [
    // She looks for her subject in the catalog and finds the app that almost fits: ten tasks per round are too many.
    { scene: 'finden', layout: 'desktop', kicker: 'Apps finden', title: 'Da gibt es schon [[etwas]].', sub: 'Kostet nichts. Kein Konto.',
      still: { desktop: 'scripts/promo-video/stills/katalog-desktop.webp' }, url: 'lernapps.net/apps/subject/erdkunde/' },
    { browse: '/apps/subject/erdkunde/' },
    { say: 'Zuerst schaue ich im Katalog, was es zu Erdkunde schon gibt.', by: 'maker' },
    { scroll: 400, hold: 1 },
    { say: 'Der Geo Quizzer übt die Länder Europas auf einer Karte. Das passt fast.', by: 'maker', after: 'actions' },
    { browse: '/apps/start/geo-quizzer/app/#stufe-1', after: 'speech' },
    { click: 'Runde starten', hold: 1.4 },
    { say: 'Aber zehn Aufgaben am Stück sind für meine Fünftklässler zu viel.', by: 'maker', after: 'actions' },

    // She has the app adapted: a real session with the tooling, shortened. The platform's part is told once, by the narrator.
    { scene: 'anpassen', layout: 'desktop', note: 'Stimmen: KI · Chat nachgestellt nach einer echten Sitzung', kicker: 'Anpassen lassen', title: 'Passt fast? [[Lass es anpassen]].', sub: 'Dein KI-Assistent ändert die App. Wie, weiß er von uns.',
      still: { desktop: 'scripts/promo-video/stills/bauen-desktop.webp' }, url: 'Dein KI-Assistent' },
    { browse: 'chat:/chat.html' },
    { say: 'Also lasse ich die App ändern. Das macht mein KI-Assistent, ich sage ihm nur, was ich brauche.', by: 'maker' },
    { chat: 'you', text: 'Lies lernapps.net/tooling/llms.txt. Ich möchte den Geo Quizzer anpassen: Meine 5. Klasse braucht kürzere Runden. Der Quellcode liegt auf github.com/mrsimpson/geo-quizzer.' },
    { chat: 'step', text: 'liest die Anleitung von lernapps.net' },
    { chat: 'step', text: 'holt den Quellcode der App' },
    { chat: 'step', text: 'legt den Plan an: lernapps plan new' },
    { chat: 'agent', text: 'Mein Vorschlag: Nur die Länge der Runde ändert sich, fünf statt zehn Aufgaben. Aufgaben, Sterne und Rückmeldungen bleiben. Passt das so?' },
    { say: 'Wie er dabei vorgeht, haben wir ihm aufgeschrieben: Er fragt, plant, baut und prüft. An festen Punkten entscheidest du mit.' },
    { say: 'Auch wie man recherchiert, gut erklärt und barrierefrei baut, steht darin.', after: 'actions' },
    { chat: 'you', text: 'Ja, passt so. Fünf Aufgaben pro Runde.' },
    { chat: 'step', text: 'ändert die Länge der Runde' },
    { chat: 'step', text: 'passt Texte und Durchläufe an' },
    { chat: 'step', text: 'lernapps check: bestanden' },
    { chat: 'agent', text: 'Fertig: Eine Runde hat jetzt fünf Aufgaben. Ich habe eine Runde durchgespielt.', hold: 1.2 },

    // The app as that session built it (stage/geo-quizzer/): a round of five.
    { scene: 'deine-app', layout: 'desktop', kicker: 'Meine Fassung', title: 'Fünf Aufgaben. [[Genau richtig]].', sub: 'Dieselbe App, nur die Runde ist kürzer.',
      still: { desktop: 'scripts/promo-video/stills/app-textcheck-desktop.webp' }, url: 'Geo Quizzer, angepasst' },
    { browse: 'karte:/app/?seed=5#stufe-1' },
    { say: 'Jetzt hat eine Runde nur noch fünf Aufgaben. Genau richtig für meine Klasse.', by: 'maker' },
    { click: 'Runde starten', hold: 1.2 },
    { press: '1', hold: 1.6 },
    { say: 'Die Karte zeigt gleich, ob es stimmt. Und wenn nicht, wo es richtig gewesen wäre.', by: 'maker', after: 'actions' },
    { say: 'Der Geo Quizzer steht unter einer offenen Lizenz. Darum darf ich ihn ändern und meine Fassung weitergeben.', by: 'maker' },

    // Next time she builds her own: the learning map shows what is missing.
    { scene: 'luecke', layout: 'desktop', kicker: 'Eine eigene Idee', title: 'Was fehlt, [[baust du]].', sub: 'Die Lernlandkarte zeigt die Lücken.',
      still: { desktop: 'scripts/promo-video/stills/serie-desktop.webp' }, url: 'lernapps.net/apps/map/erdkunde/' },
    { browse: '/apps/map/erdkunde/#luecken' },
    { say: 'Beim nächsten Mal baue ich selbst eine App. Auf der Lernlandkarte sehe ich, was in Erdkunde noch fehlt, und davon gibt es viel.', by: 'maker' },
    { scroll: 500, hold: 1.5 },
    { say: 'Dann gebe ich meinem Assistenten einen Satz von lernapps.net, und er fängt mit mir an.', by: 'maker', after: 'actions' },

    // What the platform brings, from the page "App bauen".
    { scene: 'plattform', layout: 'desktop', kicker: 'Was wir mitbringen', title: 'Du kennst dein Fach. Wir [[den Rest]].', sub: 'Vorlagen, Regeln, Prüfungen.',
      still: { desktop: 'scripts/promo-video/stills/bauen-desktop.webp' }, url: 'lernapps.net/apps/build/' },
    { browse: '/apps/build/' },
    { say: 'Du bringst mit, was deine Lernenden brauchen: welcher Stoff drankommt und wo es hakt.' },
    { scroll: 'Wer was mitbringt', hold: 1 },
    { say: 'Die KI bringt das Fachwissen und das Programmieren mit. Und wir bringen Vorlagen, Regeln und Prüfungen mit, damit die App gut wird.', after: 'actions' },
    { scroll: 'Ohne Installation bauen', hold: 1.5 },
    { say: 'Du musst nicht einmal etwas installieren: Du kannst im Browser bauen, in einem GitHub-Codespace.', after: 'actions' },

    // Out into the world: the pages that describe it. Nothing is published in the film.
    { scene: 'raus', layout: 'desktop', kicker: 'Raus in die Welt', title: 'Deine App finden [[andere]].', sub: 'Verteilen und aktuell halten: Das machen wir.',
      still: { desktop: 'scripts/promo-video/stills/mitmachen-desktop.webp' }, url: 'lernapps.net/features/' },
    { browse: '/apps/build/' },
    { scroll: 'Und dann: raus in die Welt', hold: 1.5 },
    { say: 'Dann geht deine App raus in die Welt. Du veröffentlichst sie über GitHub, kostenlos und unter deiner eigenen Adresse. Dein Assistent sagt dir, wenn du etwas klicken musst.' },
    { browse: '/features/', after: 'speech' },
    { click: 'Wie eine App in den Katalog kommt', hold: 3 },
    { say: 'Eine automatische Prüfung öffnet die App wie ein Lernender. Stimmt alles, nimmt lernapps.net sie auf und liefert eine Kopie aus.', after: 'actions' },
    { browse: '/tooling/github/updates/', after: 'speech' },
    { say: 'Und aktuell hält sie ein Helfer: Er bringt jeden Tag die neuesten Versionen in deine App, wenn du ihn installierst.', after: 'actions' },
    { wait: 1.5 },
  ],
  film: {
    posterAt: 40,
    note: 'Stimmen: KI · Apps und Abläufe echt',
    intro: {
      hook: ['Meine Fünftklässler.', 'Europa.', 'Eine App, die [[fast]] passt.'],
      say: [{ text: 'Meine Fünftklässler sollen die Länder Europas lernen.', by: 'maker' }, { text: 'Dafür gibt es schon eine App. Sie passt nur fast.', by: 'maker' }],
      tagline: 'Passt fast? Pass sie an.',
    },
    // The end closes her story, the narrator invites, after a pause the outlook on the film about the tutor.
    outro: {
      claim: ['Anpassen.', 'Selbst bauen.', '[[Teilen]].'],
      say: [
        { text: 'Fünf Aufgaben statt zehn: genau richtig für meine Klasse. Meine Fassung gebe ich weiter, vielleicht braucht sie auch eine Kollegin.', by: 'maker' },
        { text: 'Kostenlos, ohne Konto. Probier’s einfach aus.', cta: true },
        { text: 'Übrigens: Dein KI-Assistent kann auch Tutor sein, wenn du mit einer App lernst. Wie das geht, zeigt der nächste Film.', next: true },
      ],
      label: 'Fang an auf',
      link: 'lernapps.net',
      next: { kicker: 'Nächster Film', title: 'Lernen mit dem eigenen [[Tutor]]', hold: 5 },
    },
  },
};
