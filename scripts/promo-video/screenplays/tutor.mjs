// The film about the tutor: the learner's own AI assistant accompanies them through an explainer
// app. The scenes are the five steps of the page /tutor/. The conversation with the assistant is
// not filmed in a real chat: the film shows the example conversation of the page /tutor/, and the
// narrator says so. Check the clicks inside the app with a shoot.
export default {
  title: 'So lernst du mit deinem Tutor',
  lang: 'de',
  page: '/tutor/',
  take: [
    { scene: 'stand', layout: 'desktop', kicker: 'Wo stehst du?', title: 'Finde heraus, [[wo du stehst]].', sub: 'Die Selbsteinschätzung der App.',
      still: { desktop: 'src/media/apps/mathe-arithmetik-desktop.webp' }, url: 'lernapps.net/apps/start/mathe-stochastik/' },
    { say: 'Du lernst Wahrscheinlichkeit. Zuerst machst du die Selbsteinschätzung der App.' },
    { browse: '/apps/start/mathe-stochastik/' },
    { say: 'Danach weißt du für jede Seite, ob du sie schon kannst. Das Ergebnis bleibt auf deinem Gerät.' },
    { scroll: 400, hold: 1.5 },

    { scene: 'assistent', layout: 'both', kicker: 'Dein Assistent', title: 'Nimm den Assistenten, [[den du schon hast]].', sub: 'Claude, ChatGPT, Mistral Vibe oder jeden anderen.',
      still: { desktop: 'src/media/apps/mathe-arithmetik-desktop.webp', phone: 'src/media/apps/mathe-arithmetik-phone.webp' }, url: 'lernapps.net/apps/start/mathe-stochastik/' },
    { say: 'Dann nimmst du deinen KI-Assistenten. Den, den du schon hast, mit deinem Konto.' },
    { say: 'Ein Klick kopiert dein Ergebnis und den Auftrag an ihn. Du kannst vorher lesen, was er bekommt.' },
    { browse: '/apps/start/mathe-stochastik/', on: 'phone' },
    { scroll: 'Mit einem KI-Tutor lernen', hold: 2 },

    { scene: 'fuehren', layout: 'desktop', kicker: 'Führen lassen', title: 'Er schickt dich zur [[richtigen Seite]].', sub: 'Du musst nicht selbst suchen.',
      still: { desktop: 'scripts/promo-video/stills/tutor-gespraech-desktop.webp' }, url: 'lernapps.net/tutor/' },
    { say: 'Dein Tutor kennt jede Seite und jede Aufgabe der App. Er schickt dich gezielt zu den Seiten, die noch nicht sitzen.' },
    { browse: '/tutor/' },
    { scroll: 'Hilfe genau bei deiner Aufgabe', hold: 2 },
    { say: 'Hier siehst du ein Beispiel für ein solches Gespräch.', after: 'actions' },

    { scene: 'hilfe', layout: 'both', kicker: 'Wenn es hakt', title: 'Hinweise statt [[Lösungen]].', sub: '„Warum?“ gibt ihm die Aufgabe und deine Eingabe.',
      still: { desktop: 'scripts/promo-video/stills/tutor-gespraech-desktop.webp', phone: 'src/media/apps/mathe-arithmetik-phone.webp' }, url: 'lernapps.net/tutor/' },
    { say: 'Eine Antwort ist falsch? Mit „Warum?“ bekommt dein Tutor die Aufgabe, deine Eingabe und die Meldung der App.' },
    { browse: '/apps/start/mathe-stochastik/', on: 'phone' },
    { say: 'Er verrät keine Lösung. Er fragt nach und führt dich weiter. Gelöst wird in der App.' },
    { scroll: 500, on: 'phone', hold: 2 },

    { scene: 'gelernt', layout: 'desktop', kicker: 'Gelernt', title: 'Sieh, was du [[dazugelernt]] hast.', sub: 'Eine neue Runde zeigt es dir.',
      still: { desktop: 'src/media/apps/mathe-arithmetik-desktop.webp' }, url: 'lernapps.net/apps/start/mathe-stochastik/' },
    { say: 'Sitzt ein Kapitel, machst du eine neue Runde. Dann siehst du, was du jetzt kannst.' },
    { browse: '/apps/start/mathe-stochastik/', hold: 2 },

    { scene: 'daten', layout: 'desktop', kicker: 'Deine Daten', title: 'Keine KI in [[lernapps.net]].', sub: 'App, ein Klick, dein Assistent. Kein Server dazwischen.',
      still: { desktop: 'scripts/promo-video/stills/tutor-daten-desktop.webp' }, url: 'lernapps.net/tutor/' },
    { say: 'Und lernapps.net? Erfährt von alldem nichts. Die App sendet nichts. Alles geschieht zwischen dir und deinem Assistenten.' },
    { browse: '/tutor/' },
    { scroll: 'Keine KI in lernapps.net', hold: 2 },
  ],
  film: {
    posterAt: 30,
    intro: {
      hook: ['Dein Tutor.', '[[Nicht unserer]].'],
      say: [{ text: 'Ein Tutor, der Geduld hat und immer da ist. Und der dir gehört.' }, { text: 'lernapps.net. Lern mit dem KI-Assistenten, den du schon hast.' }],
      tagline: 'Lern mit dem KI-Assistenten, den du schon hast.',
    },
    outro: {
      claim: ['Er erklärt.', 'Du denkst.', '[[Die App prüft]].'],
      say: [{ text: 'Er erklärt, du denkst, die App prüft.' }, { text: 'Probier die Selbsteinschätzung aus.' }],
      label: 'Probier es aus auf',
      link: 'lernapps.net/tutor',
    },
  },
};
