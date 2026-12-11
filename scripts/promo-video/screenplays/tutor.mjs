// The film about the tutor, for learners: a schoolboy, a maths test the day after tomorrow, a topic he cannot do yet. He
// finds the app in the catalog, gets stuck on an exercise, switches on his own AI assistant, which asks instead of
// telling, and he solves the exercise himself, in the app. It shows the way, not the website: the live catalog and
// exercise with the app's real messages, the switching-on of the tutor, and a chat after the log of a real session
// (stage/tutor-session.md). All scenes are in desktop format. The figure is a schoolboy (voice "student" in
// voices.mjs); the narrator speaks where the platform's part is explained and at the end. The sentences are the
// owner's editor's: do not reword them.
const STILL = 'scripts/promo-video/stills/katalog-desktop.webp';
export default {
  title: 'Festhängen? Dein Tutor fragt nach.',
  lang: 'de',
  page: '/tutor/',
  places: {
    chat: { dir: 'scripts/promo-video/stage', label: 'Dein KI-Assistent' },
  },
  take: [
    // The catalog search "Mathe Wahrscheinlichkeit" lists the app as the third hit ("Mathe" alone does not list it).
    // "Loslegen" opens a new tab, so the shoot goes straight to the page Laplace-Formel and its exercise.
    { scene: 'finden', layout: 'desktop', kicker: 'Finden', title: 'Tatsächlich: [[Da ist eine]].', sub: 'Kostet nichts. Kein Konto.',
      still: { desktop: 'scripts/promo-video/stills/katalog-desktop.webp' }, url: 'lernapps.net/apps/' },
    { browse: '/apps/' },
    { say: 'Im Katalog suche ich nach Mathe und finde gleich eine App zur Wahrscheinlichkeitsrechnung.', by: 'student' },
    { fill: 'css=#thema', text: 'Mathe Wahrscheinlichkeit' },
    { click: 'css=a[href="/apps/mathe-stochastik/"]:visible' },
    { browse: '/apps/start/mathe-stochastik/zufall/laplace/?laplace-urne=28&laplace-zaehlen=23', after: 'speech', gap: 0.1 },
    { say: 'Laplace-Formel: Die kapiere ich nicht. Also ran.', by: 'student' },
    { scroll: 'css=#laplace-urne' },

    // He enters a wrong answer to the urn exercise (3 blue of 13 balls; he divides by the 10 others) and the app
    // answers with its real message for that mistake.
    { scene: 'festhaengen', layout: 'desktop', kicker: 'Festhängen', title: 'Falsch. Und [[warum]]?',
      still: { desktop: STILL }, url: 'lernapps.net/apps/start/mathe-stochastik/zufall/laplace/' },
    { fill: 'css=#laplace-urne input', text: '0,30' },
    { click: 'css=#laplace-urne .question-check' },
    { say: 'Ich lese die Aufgabe und auch die Begründung, warum meine Antwort nicht stimmt. Aber kapieren tue ich es immer noch nicht.', by: 'student' },
    { say: 'Ist halt nicht mein Lieblingsfach.', by: 'student' },

    // He switches on his tutor under the title of the page. A native select does not show its options in a
    // screenshot, so for one moment the select gets a size and its real options stand as a list ("list"), then he
    // picks one. After "Einschalten" the button "Warum?" is at the exercise, and the click on it is seen.
    { scene: 'tutor-dazu', layout: 'desktop', kicker: 'Tutor dazuschalten', title: 'Ich schalte meinen [[Tutor]] dazu.', sub: 'Mit dem KI-Assistenten, den ich schon habe.',
      still: { desktop: STILL }, url: 'lernapps.net/apps/start/mathe-stochastik/zufall/laplace/' },
    { say: 'Also schalte ich meinen eigenen KI-Tutor dazu.', by: 'student' },
    { scroll: 0, hold: 0.1 },
    { click: 'Mit einem KI-Tutor lernen', hold: 0.2 },
    { say: 'Das ist einfach der KI-Assistent, den ich sowieso benutze.', by: 'student', after: 'actions' },
    { list: 'css=select.explainer-tutor-select', hold: 0.7 },
    { pick: 'css=select.explainer-tutor-select', value: 'Claude', hold: 0.2 },
    { click: 'Einschalten', hold: 0.2 },
    { scroll: 'css=#laplace-urne', hold: 0.2 },
    // Only now, with the exercise in the picture again, he speaks of the button.
    { say: 'An meiner Aufgabe erscheint jetzt ein neuer Knopf.', by: 'student', after: 'actions' },
    { say: 'Ein Klick an der Aufgabe sagt meinem KI-Assistenten, woran ich hänge.', by: 'student', gap: 0.2 },
    // One click: the app opens the assistant with the message in it (its new tab is closed by the shoot, never filmed).
    { click: 'css=#laplace-urne .explainer-help', after: 'speech', hold: 0.5 },

    // The chat after the log of a real session; the first message is what the app passes on with one click (not typed).
    { scene: 'tutor-fragt', layout: 'desktop', note: 'Stimmen: KI · Chat nachgestellt nach einer echten Sitzung', kicker: 'Der Tutor fragt nach', title: 'Er rechnet nicht [[für mich]].',
      still: { desktop: 'scripts/promo-video/stills/tutor-gespraech-desktop.webp' }, url: 'Dein KI-Assistent' },
    { browse: 'chat:/chat.html' },
    { say: 'Ehrlich gesagt habe ich Aufgaben schon mal einfach von der KI lösen lassen und abgeschrieben.', by: 'student' },
    { chat: 'sent', text: 'Lade https://lernapps.net/apps/start/mathe-stochastik/zufall/laplace/tutor/?laplace-zaehlen=23&laplace-urne=28&uebung=laplace-urne&abschnitt=uebung und hilf mir bei Aufgabe laplace-urne, Nr. 28. Ich komme nicht weiter.\nIch habe 0,30 eingegeben (1 Versuch).\nDie App sagt: „Im Nenner stehen alle Kugeln, auch die blauen – nicht nur die übrigen.“' },
    { chat: 'step', text: 'lädt die Tutor-Seite von lernapps.net' },
    { say: 'Aber was hier passiert, ist anders: Er verrät mir die Lösung nicht. Er fragt nach, bis ich selbst darauf komme.', by: 'student', after: 'actions' },
    { chat: 'agent', gap: 3.5, text: 'Bei deiner 0,30 hast du die 3 blauen Kugeln durch die 10 Kugeln geteilt, die nicht blau sind. Im Nenner müssen aber alle Kugeln stehen, die du ziehen könntest.\n\nWie viele Kugeln liegen bei dir insgesamt in der Urne?', hold: 1 },
    { chat: 'you', text: '13. Ach so, die blauen habe ich beim Teilen nicht mitgezählt.' },
    { chat: 'agent', text: 'Genau, 13 stimmt. Teile jetzt die 3 blauen durch die 13 und runde auf zwei Nachkommastellen. Tippe es dann in die App ein.', hold: 0.6 },
    { say: 'Das ist kein Zufall. So haben wir es ihm aufgeschrieben, für jede Seite. Und was er von der App bekommt, kann jeder nachlesen.', after: 'actions' },

    // Back in the app (the address carries the task): he calculates again, and the app says "Richtig!".
    { scene: 'selbst-geloest', layout: 'desktop', kicker: 'Selbst gelöst', title: 'Gelöst wird [[in der App]].',
      still: { desktop: STILL }, url: 'lernapps.net/apps/start/mathe-stochastik/zufall/laplace/' },
    { browse: '/apps/start/mathe-stochastik/zufall/laplace/?laplace-urne=28&laplace-zaehlen=23' },
    { say: 'Zurück in der App prüfe ich meine Rechnung noch einmal. Passt. Und ich habe es kapiert.', by: 'student' },
    { scroll: 'css=#laplace-urne' },
    { fill: 'css=#laplace-urne input', text: '0,23', clear: true },
    { click: 'css=#laplace-urne .question-check', hold: 1.5 },
  ],
  film: {
    posterAt: 36,
    note: 'Stimmen: KI · Apps und Abläufe echt',
    intro: {
      hook: ['Übermorgen Mathetest.', 'Wahrscheinlichkeit.', 'Und ich [[hänge fest]].'],
      say: [
        { text: 'Übermorgen ist Mathetest: Wahrscheinlichkeitsrechnung. Und die kann ich noch nicht.', by: 'student' },
        { text: 'Ich habe gehört, auf lernapps.net gibt es Apps, die einem so etwas beibringen.', by: 'student' },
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
      next: { film: 'app-bauen', kicker: 'Nächster Film', title: 'Eine App [[bauen]] lassen', hold: 3 },
    },
  },
};
