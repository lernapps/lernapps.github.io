// The film about the tutor, for learners: a schoolgirl, a maths test tomorrow, one exercise she cannot solve. She uses
// the button "Hilfe" of the app, her AI assistant asks instead of telling, and she solves the exercise herself, in the
// app. It shows the way, not the website: the live exercise of "Mathe: Stochastik" with its real messages, what the
// app copies for the assistant, a chat after the log of a real session (stage/tutor-session.md), and the pages that
// say what the tutor gets and that lernapps.net contains no AI.
// The figure is a schoolgirl (voice "student" in voices.mjs); the narrator speaks where the platform's part is
// explained and at the end. The sentences of the screenplay are the owner's editor's: do not reword them.
export default {
  title: 'Festhängen? Dein Tutor fragt nach.',
  lang: 'de',
  page: '/tutor/',
  places: {
    chat: { dir: 'scripts/promo-video/stage', label: 'Dein KI-Assistent' },
  },
  take: [
    // She enters a wrong answer to the urn exercise (3 blue of 13 balls; she divides by the 10 others) and the app
    // answers with its real message for that mistake.
    { scene: 'festhaengen', layout: 'phone', kicker: 'Festhängen', title: 'Falsch. Und [[warum]]?',
      still: { phone: 'scripts/promo-video/stills/katalog-wahrscheinlichkeit-phone.webp' }, url: 'lernapps.net/apps/start/mathe-stochastik/zufall/laplace/' },
    { browse: '/apps/start/mathe-stochastik/zufall/laplace/?laplace-urne=28&laplace-zaehlen=23' },
    { scroll: 'css=#laplace-urne', hold: 0.6 },
    { say: 'Die App sagt: falsch. Sie gibt mir sogar einen Hinweis. Aber wo mein Fehler liegt, sehe ich immer noch nicht.', by: 'student' },
    { fill: 'css=#laplace-urne input', text: '0,30', hold: 0.6 },
    { click: 'css=#laplace-urne .question-check', hold: 3.5 },

    // The button "Hilfe" appears once an assistant is chosen (the choice is made on the start page or under the title
    // of a page), and what it copies is shown in the chat of the next scene.
    { scene: 'klick', layout: 'both', kicker: 'Ein Klick', title: 'Ein Klick [[genügt]].', sub: 'Mit dem KI-Assistenten, den du schon hast.',
      still: { desktop: 'scripts/promo-video/stills/tutor-daten-desktop.webp', phone: 'scripts/promo-video/stills/katalog-wahrscheinlichkeit-phone.webp' }, url: 'lernapps.net/apps/start/mathe-stochastik/' },
    { browse: '/apps/start/mathe-stochastik/', on: 'desktop' },
    // The button reads "Hilfe" before an answer and "Warum?" after a wrong one, so the sentence names neither.
    { say: 'An jeder Aufgabe sitzt ein Knopf für Hilfe. Er gibt meine Aufgabe an meinen KI-Assistenten weiter, samt dem, was ich getippt habe. Abschreiben muss ich nichts.', by: 'student' },
    { scroll: 'css=.explainer-tutor-choice', on: 'desktop', hold: 0.6 },
    { scroll: 0, on: 'phone' },
    { click: 'Mit einem KI-Tutor lernen', on: 'phone' },
    { click: 'css=select.explainer-tutor-select', on: 'phone' },
    { press: 'ArrowDown', on: 'phone' },
    { press: 'ArrowDown', on: 'phone' },
    { press: 'ArrowDown', on: 'phone' },
    { click: 'Einschalten', on: 'phone' },
    { click: 'css=#laplace-urne .explainer-help', on: 'phone', hold: 2 },

    // The chat after the log of a real session; the first message is what the app copied.
    { scene: 'tutor-fragt', layout: 'desktop', note: 'Stimmen: KI · Chat nachgestellt nach einer echten Sitzung', kicker: 'Der Tutor fragt nach', title: 'Er rechnet nicht [[für mich]].',
      still: { desktop: 'scripts/promo-video/stills/tutor-gespraech-desktop.webp' }, url: 'Dein KI-Assistent' },
    { browse: 'chat:/chat.html' },
    { chat: 'you', text: 'Lade https://lernapps.net/apps/start/mathe-stochastik/zufall/laplace/tutor/?laplace-zaehlen=23&laplace-urne=28&uebung=laplace-urne&abschnitt=uebung und hilf mir bei Aufgabe laplace-urne, Nr. 28. Ich komme nicht weiter.\nIch habe 0,30 eingegeben (1 Versuch).\nDie App sagt: „Im Nenner stehen alle Kugeln, auch die blauen – nicht nur die übrigen.“', hold: 2.4 },
    { chat: 'step', text: 'lädt die Tutor-Seite von lernapps.net' },
    { say: 'Ich dachte, er nennt mir jetzt einfach das Ergebnis. Stattdessen zeigt er mir, wo ich falsch gezählt habe, und fragt: Wie viele Kugeln liegen insgesamt in der Urne? Dreizehn. Den Rest rechne ich selbst.', by: 'student', after: 'actions' },
    { chat: 'agent', gap: 3.5, text: 'Bei deiner 0,30 hast du die 3 blauen Kugeln durch die 10 Kugeln geteilt, die nicht blau sind. Im Nenner müssen aber alle Kugeln stehen, die du ziehen könntest.\n\nWie viele Kugeln liegen bei dir insgesamt in der Urne?', hold: 1.5 },
    { chat: 'you', text: '13. Ach so, die blauen habe ich beim Teilen nicht mitgezählt.' },
    { chat: 'agent', text: 'Genau, 13 stimmt. Teile jetzt die 3 blauen durch die 13 und runde auf zwei Nachkommastellen. Tippe es dann in die App ein.', hold: 1 },
    { say: 'Das ist kein Zufall. Er gibt Hinweise und keine Lösungen, weil es so für ihn aufgeschrieben ist: Seite für Seite, von jemandem, der das Fach kennt.', after: 'actions' },

    // Back on the phone, in the same page: she calculates again, and the app says "Richtig!".
    { scene: 'selbst-geloest', layout: 'phone', kicker: 'Selbst gelöst', title: 'Gelöst wird [[in der App]].',
      still: { phone: 'scripts/promo-video/stills/katalog-wahrscheinlichkeit-phone.webp' }, url: 'lernapps.net/apps/start/mathe-stochastik/zufall/laplace/' },
    { say: 'Zurück in der App rechne ich noch einmal. Diesmal stimmt es. Und das Beste: Ich bin selbst darauf gekommen.', by: 'student' },
    { scroll: 'css=#laplace-urne', on: 'phone', hold: 0.4 },
    { fill: 'css=#laplace-urne input', text: '0,23', clear: true, on: 'phone', hold: 0.6 },
    { click: 'css=#laplace-urne .question-check', on: 'phone', hold: 3.5 },

    // What stands behind it: the page that shows what the tutor gets, then the page about the data.
    { scene: 'dahinter', layout: 'desktop', kicker: 'Was dahinter steckt', title: 'Dein Gespräch bleibt [[bei dir]].',
      still: { desktop: 'scripts/promo-video/stills/tutor-daten-desktop.webp' }, url: 'lernapps.net/tutor/' },
    { browse: '/apps/start/mathe-stochastik/zufall/laplace/' },
    { say: 'In lernapps.net steckt keine KI. Von eurem Gespräch erfahren wir nichts. Und was der Tutor von der App bekommt, kann jeder nachlesen: du, deine Eltern, deine Lehrerin.' },
    { click: 'Mit einem KI-Tutor lernen' },
    { click: 'Ansehen, was dein Tutor zu dieser Seite bekommt', hold: 2 },
    { browse: '/tutor/' },
    { scroll: 'Kein Server von lernapps.net dazwischen.', hold: 3 },
  ],
  film: {
    posterAt: 44,
    note: 'Stimmen: KI · Apps und Abläufe echt',
    intro: {
      hook: ['Morgen Mathetest.', 'Wahrscheinlichkeit.', 'Und ich [[hänge fest]].'],
      say: [{ text: 'Morgen schreiben wir einen Test über Wahrscheinlichkeit. Das meiste kann ich. Nur an einer Aufgabe hänge ich seit zehn Minuten fest, und fragen kann ich gerade niemanden.', by: 'student' }],
      tagline: 'Festhängen? Dein Tutor fragt nach.',
    },
    outro: {
      claim: ['Festhängen.', 'Fragen.', '[[Selbst lösen]].'],
      say: [
        { text: 'Der Test kann kommen. Die Aufgabe habe ich am Ende selbst gelöst. So soll es sein.', by: 'student' },
        { text: 'Kostenlos, ohne Konto. Probier’s einfach aus.', cta: true },
        { text: 'Übrigens: So eine App mit Tutor kannst du auch bauen lassen. Wie das geht, zeigt der nächste Film.', next: true },
      ],
      label: 'Probier es aus auf',
      link: 'lernapps.net',
      next: { kicker: 'Nächster Film', title: 'Eine App [[bauen]] lassen', hold: 5 },
    },
  },
};
