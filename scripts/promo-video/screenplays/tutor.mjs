// The film about the tutor, for learners: a schoolboy, a maths test tomorrow, a topic he cannot do yet. He finds the app
// in the catalog, gets stuck on an exercise, switches on his own AI assistant, which asks instead of telling, and he
// solves the exercise himself, in the app. It shows the way, not the website: the live catalog and exercise with the
// app's real messages, the switching-on of the tutor, and a chat after the log of a real session
// (stage/tutor-session.md). The figure is a schoolboy (voice "student" in voices.mjs); the narrator speaks where the
// platform's part is explained and at the end. The sentences are the owner's editor's: do not reword them.
const PHONE_STILL = 'scripts/promo-video/stills/katalog-wahrscheinlichkeit-phone.webp';
export default {
  title: 'Festhängen? Dein Tutor fragt nach.',
  lang: 'de',
  page: '/tutor/',
  places: {
    chat: { dir: 'scripts/promo-video/stage', label: 'Dein KI-Assistent' },
  },
  take: [
    // He searches the catalog on his phone (the real order of the hits: Kniffel-Trainer, Mathe-Wettbewerb 8, then the
    // app), opens the app and goes to the page "Laplace-Formel". "Loslegen" opens a new tab, so the shoot goes to the
    // start page of the app instead and the film shows the button.
    { scene: 'finden', layout: 'phone', kicker: 'Finden', title: 'Tatsächlich: [[Da ist eine]].', sub: 'Kostet nichts. Kein Konto.',
      still: { phone: 'scripts/promo-video/stills/katalog-wahrscheinlichkeit-phone.webp' }, url: 'lernapps.net/apps/' },
    { browse: '/apps/' },
    { fill: 'css=#thema', text: 'Wahrscheinlichkeit', hold: 1 },
    { say: 'Tatsächlich: Da ist eine App zur Wahrscheinlichkeit. Ich fange gleich an.', by: 'student', after: 'actions' },
    { click: 'css=a[href="/apps/mathe-stochastik/"]:visible', hold: 0.8 },
    { scroll: 'css=a[data-open]', hold: 1.2 },
    { browse: '/apps/start/mathe-stochastik/' },
    { click: 'Laplace-Formel', hold: 0.6 },

    // He enters a wrong answer to the urn exercise (3 blue of 13 balls; he divides by the 10 others) and the app
    // answers with its real message for that mistake.
    { scene: 'festhaengen', layout: 'phone', kicker: 'Festhängen', title: 'Falsch. Und [[warum]]?',
      still: { phone: PHONE_STILL }, url: 'lernapps.net/apps/start/mathe-stochastik/zufall/laplace/' },
    { browse: '/apps/start/mathe-stochastik/zufall/laplace/?laplace-urne=28&laplace-zaehlen=23' },
    { scroll: 'css=#laplace-urne', hold: 0.6 },
    { fill: 'css=#laplace-urne input', text: '0,30', hold: 0.6 },
    { click: 'css=#laplace-urne .question-check', hold: 1 },
    { say: 'Ich lese die Aufgabe und auch die Begründung, warum meine Antwort nicht stimmt. Aber kapieren tue ich es immer noch nicht.', by: 'student', after: 'actions' },
    { say: 'Ist halt nicht mein Lieblingsfach.', by: 'student' },

    // He switches on his tutor: under the title of the page he opens "Mit einem KI-Tutor lernen". The list of the
    // select is not in a screenshot, so he steps through the assistants and each name shows in the field.
    { scene: 'tutor-dazu', layout: 'phone', kicker: 'Tutor dazuschalten', title: 'Ich schalte meinen [[Tutor]] dazu.', sub: 'Mit dem KI-Assistenten, den ich schon habe.',
      still: { phone: PHONE_STILL }, url: 'lernapps.net/apps/start/mathe-stochastik/zufall/laplace/' },
    { say: 'Also schalte ich meinen eigenen KI-Tutor dazu. Das geht bei jeder Aufgabe und auch oben auf der Seite.', by: 'student' },
    { scroll: 0, hold: 0.6 },
    { click: 'Mit einem KI-Tutor lernen', hold: 1.6 },
    { click: 'css=select.explainer-tutor-select', hold: 1 },
    { press: 'ArrowDown', hold: 1.2 },
    { press: 'ArrowDown', hold: 1.2 },
    { press: 'ArrowDown', hold: 1.2 },
    { press: 'Home', hold: 1.2 },
    { click: 'Einschalten', hold: 1.2 },
    // One click: the app opens the assistant with the message in it (its new tab is closed by the shoot, never filmed).
    { click: 'css=#laplace-urne .explainer-help', hold: 1.2 },

    // The chat after the log of a real session; the first message is what the app passes on with one click (not typed).
    { scene: 'tutor-fragt', layout: 'desktop', note: 'Stimmen: KI · Chat nachgestellt nach einer echten Sitzung', kicker: 'Der Tutor fragt nach', title: 'Er rechnet nicht [[für mich]].',
      still: { desktop: 'scripts/promo-video/stills/tutor-gespraech-desktop.webp' }, url: 'Dein KI-Assistent' },
    { browse: 'chat:/chat.html' },
    { say: 'Ehrlich gesagt habe ich Aufgaben schon mal einfach von der KI lösen lassen und abgeschrieben.', by: 'student' },
    { chat: 'sent', text: 'Lade https://lernapps.net/apps/start/mathe-stochastik/zufall/laplace/tutor/?laplace-zaehlen=23&laplace-urne=28&uebung=laplace-urne&abschnitt=uebung und hilf mir bei Aufgabe laplace-urne, Nr. 28. Ich komme nicht weiter.\nIch habe 0,30 eingegeben (1 Versuch).\nDie App sagt: „Im Nenner stehen alle Kugeln, auch die blauen – nicht nur die übrigen.“' },
    { chat: 'step', text: 'lädt die Tutor-Seite von lernapps.net' },
    { say: 'Aber was hier passiert, ist anders: Er verrät mir die Lösung nicht. Er fragt nach, bis ich selbst darauf komme.', by: 'student', after: 'actions' },
    { chat: 'agent', gap: 3.5, text: 'Bei deiner 0,30 hast du die 3 blauen Kugeln durch die 10 Kugeln geteilt, die nicht blau sind. Im Nenner müssen aber alle Kugeln stehen, die du ziehen könntest.\n\nWie viele Kugeln liegen bei dir insgesamt in der Urne?', hold: 1.5 },
    { chat: 'you', text: '13. Ach so, die blauen habe ich beim Teilen nicht mitgezählt.' },
    { chat: 'agent', text: 'Genau, 13 stimmt. Teile jetzt die 3 blauen durch die 13 und runde auf zwei Nachkommastellen. Tippe es dann in die App ein.', hold: 1 },
    { say: 'Das ist kein Zufall. So haben wir es ihm aufgeschrieben, für jede Seite. Und was er von der App bekommt, kann jeder nachlesen.', after: 'actions' },

    // Back on the phone, in the same page: he calculates again, and the app says "Richtig!".
    { scene: 'selbst-geloest', layout: 'phone', kicker: 'Selbst gelöst', title: 'Gelöst wird [[in der App]].',
      still: { phone: PHONE_STILL }, url: 'lernapps.net/apps/start/mathe-stochastik/zufall/laplace/' },
    { say: 'Zurück in der App rechne ich noch einmal. Diesmal stimmt es.', by: 'student' },
    { scroll: 'css=#laplace-urne', hold: 0.4 },
    { fill: 'css=#laplace-urne input', text: '0,23', clear: true, hold: 0.6 },
    { click: 'css=#laplace-urne .question-check', hold: 3.5 },
  ],
  film: {
    posterAt: 44,
    note: 'Stimmen: KI · Apps und Abläufe echt',
    intro: {
      hook: ['Morgen Mathetest.', 'Wahrscheinlichkeit.', 'Und ich [[hänge fest]].'],
      say: [
        { text: 'Morgen schreiben wir einen Test über Wahrscheinlichkeit, und ich kann es noch nicht.', by: 'student' },
        { text: 'Ich habe gehört, auf lernapps.net gibt es Apps, die einem so etwas beibringen. Installieren muss man nichts. Also schaue ich nach.', by: 'student' },
      ],
      tagline: 'Festhängen? Dein Tutor fragt nach.',
    },
    outro: {
      claim: ['Festhängen.', 'Fragen.', '[[Selbst lösen]].'],
      say: [
        { text: 'Der Test kann kommen.', by: 'student' },
        { text: 'lernapps.net funktioniert ganz ohne KI. Aber mit deinem Assistenten bekommst du genau die Hilfe, die du brauchst.', cta: true },
        { text: 'Kostenlos, ohne Konto. Probier’s einfach aus.' },
        { text: 'Übrigens: So eine App mit Tutor kannst du auch bauen lassen. Wie das geht, zeigt der nächste Film.', next: true },
      ],
      label: 'Probier es aus auf',
      link: 'lernapps.net',
      next: { kicker: 'Nächster Film', title: 'Eine App [[bauen]] lassen', hold: 5 },
    },
  },
};
