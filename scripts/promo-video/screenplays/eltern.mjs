// The film for parents: a father, a maths test on Friday. He knows the topic, but not how to explain it well, and he has no time. From a search in the
// catalog, to his daughter working with an app on her own, to a practice app that an AI assistant builds from the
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
    // He searches, looks at a playful app, decides for the basics today, and asks what a parent asks: an account, data?
    { scene: 'finden', layout: 'desktop', kicker: 'Apps finden', title: 'Gibt es dazu schon was? [[Ja]].', sub: 'Kostet nichts. Kein Konto.',
      still: { desktop: 'scripts/promo-video/stills/katalog-prozent-desktop.webp' }, url: 'lernapps.net/apps/' },
    { browse: '/apps/' },
    { say: 'Ich suche einfach nach dem Thema, um das es geht.', by: 'parent' },
    { fill: 'css=#thema', text: 'Prozent', hold: 0.8 },
    { say: 'Da gibt es schon etwas. Kniffeln und dabei Prozente lernen? Das klingt spannend, vielleicht ist das ja etwas fürs Wochenende. Heute fangen wir aber mit den Grundlagen an.', by: 'parent', after: 'actions' },
    { click: 'css=a[href="/apps/kniffel-trainer/"]', hold: 2.4 },
    { browse: '/apps/mathe-arithmetik/', after: 'speech', hold: 0.6 },
    { say: 'Muss ich mich da irgendwo anmelden oder irgendwelche Daten abgeben? Nein: Es gibt kein Konto und keine Werbung, und nichts geht an fremde Server.', by: 'parent', after: 'actions' },
    { scroll: 'Darfst du sie einsetzen?', hold: 3 },

    // His daughter works alone on the phone; the page on the desktop is the one that says how the link gets to a child.
    { scene: 'erklaeren', layout: 'both', kicker: 'Zu Hause üben', title: 'Sie macht [[allein]] weiter.', sub: 'Die App erklärt und sagt sofort, ob es stimmt.',
      still: { desktop: 'src/media/apps/mathe-arithmetik-desktop.webp', phone: 'src/media/apps/mathe-arithmetik-phone.webp' }, url: 'lernapps.net/apps/mathe-arithmetik/' },
    // The desktop still shows this app's page from the scene before, so only the phone loads a page.
    { browse: '/apps/start/mathe-arithmetik/prozent/prozentwert/?prozentwert-rechnen=47&prozentwert-mwst=19&prozentwert-aufgabe=56', on: 'phone' },
    { say: 'Ich schicke ihr einfach den Link, denn sie braucht kein Konto und muss nichts installieren.', by: 'parent' },
    { scroll: 'So kommt die App in deine Klasse', hold: 0.6 },
    { scroll: 'css=#prozentwert-streifen', on: 'phone', hold: 0.8 },
    { say: 'Sie rechnet, und die App sagt ihr gleich, ob es stimmt, und wenn nicht, auch warum. So lernt sie in ihrem Tempo und so oft sie will.', by: 'parent', after: 'actions' },
    { click: 'der Prozentsatz', on: 'phone' },
    { click: 'Prüfen', on: 'phone', hold: 2.6 },
    { click: 'der Prozentwert', on: 'phone' },
    { click: 'Prüfen', on: 'phone', hold: 1.6 },

    // Friday counts what the teacher teaches: the practice page, the real sentence for the assistant, the chat.
    { scene: 'arbeit', layout: 'desktop', note: 'Stimmen: KI · Chat nachgestellt nach einer echten Sitzung', kicker: 'Für die Arbeit', title: 'Aus den Arbeitsblättern wird eine [[Übung]].', sub: 'Dein KI-Assistent baut sie. Wie, weiß er von uns.',
      still: { desktop: 'scripts/promo-video/stills/bauen-desktop.webp' }, url: 'lernapps.net/practice/' },
    { browse: '/practice/' },
    { say: 'Am Freitag zählt aber, was sie im Unterricht hatten. Mit nur einem kurzen Satz von der Homepage von lernapps.net kann ich mit meinem KI-Assistenten ganz schnell eine Übung aus dem Material machen.', by: 'parent' },
    { scroll: 'Umfang abstecken', hold: 1.2 },
    { browse: 'chat:/chat.html' },
    { chat: 'attach', text: 'Arbeitsblätter Prozent (3 Fotos)' },
    { chat: 'you', text: 'Lies https://lernapps.net/practice/llms.txt und hilf mir, eine App zum Üben für die Mathearbeit am Freitag zu machen. Klasse 7, Prozentrechnung.' },
    { chat: 'step', text: 'liest die Anleitung von lernapps.net' },
    { chat: 'step', text: 'liest die Fotos der Arbeitsblätter' },
    { chat: 'step', text: 'rechnet alle Aufgaben nach' },
    { chat: 'agent', text: 'Mein Vorschlag: vier kurze Seiten in der Reihenfolge der Arbeitsblätter. Gleiche Aufgabentypen, eigene Zahlen. Passt das so?' },
    { say: 'Wie man recherchiert, gut erklärt und richtig üben lässt? Das haben wir ihm schon aufgeschrieben! Du musst das alles nicht wissen.', after: 'actions' },
    { chat: 'you', text: 'Ja, passt so. Eigene Zahlen sind gut, dann lernt sie nicht nur die Lösungen auswendig.' },
    { chat: 'step', text: 'baut vier Seiten mit Aufgaben' },
    { chat: 'step', text: 'lernapps check: ok, 23 rules, no findings' },
    { chat: 'agent', text: 'Die App ist fertig: vier Seiten, jede mit Rückmeldung auf typische Fehler.', hold: 1.2 },

    // The app of that session (stage/uebung/), and the exercise the assistant tried itself: 30 is the discount, 90 the price.
    { scene: 'deine-app', layout: 'both', kicker: 'Am Küchentisch', title: 'Das ist [[ihre Übung]].', sub: 'Genau der Stoff, mit Rückmeldung.',
      still: { desktop: 'scripts/promo-video/stills/ueben-desktop.webp', phone: 'scripts/promo-video/stills/ueben-phone.webp' }, url: 'Deine Übungs-App' },
    { browse: 'app:/' },
    { browse: 'app:/prozent/rabatt/', on: 'phone' },
    { say: 'Wenige Minuten später ist die App schon fertig, mit genau den Aufgabentypen von ihren Blättern.', by: 'parent' },
    { scroll: 'css=#rb-skateboard', on: 'phone', hold: 0.6 },
    { fill: 'css=#rb-skateboard input', text: '30', on: 'phone' },
    { click: 'css=#rb-skateboard button[type=submit]', on: 'phone', hold: 2.4 },
    { fill: 'css=#rb-skateboard input', text: '90', clear: true, on: 'phone' },
    { click: 'css=#rb-skateboard button[type=submit]', on: 'phone', hold: 1.8 },

    // Passing an exercise on needs no account: the practice page saves it as one HTML file.
    { scene: 'fuer-alle', layout: 'desktop', kicker: 'Für andere', title: 'Hilft sie auch anderen? [[Gib sie weiter]].', sub: 'Als eine Datei, ohne Konto.',
      still: { desktop: 'scripts/promo-video/stills/bauen-desktop.webp' }, url: 'lernapps.net/practice/' },
    { browse: '/practice/' },
    { say: 'Die Übung bleibt privat auf deinem Gerät. Du kannst sie aber auch als eine Datei speichern und weitergeben, zum Beispiel an die anderen Eltern der Klasse.' },
    { scroll: 'Direkt üben – privat oder offline', hold: 3 },
    { browse: '/practice/open/', hold: 1 },
    { say: 'So hilft eine Übung für ein Kind gleich vielen.' },
    { scroll: 'Als einzelne HTML-Datei speichern', hold: 2 },
  ],
  film: {
    posterAt: 84,
    // What is real in the picture, as a quiet line at the bottom of the whole film.
    note: 'Stimmen: KI · Apps und Abläufe echt',
    intro: {
      hook: ['Freitag Mathearbeit.', 'Prozentrechnung.', 'Und wer [[erklärt]] es ihr?'],
      say: [{ text: 'Freitag schreibt meine Tochter eine Mathearbeit über Prozentrechnung. Natürlich kann ich Prozentrechnung, aber wie man das gut erklärt, das weiß ich nicht unbedingt.', by: 'parent' }, { text: 'Und gerade habe ich auch keine Zeit, wenn ich ehrlich bin.', by: 'parent' }],
      tagline: 'Hilfe für zu Hause.',
    },
    // The end closes his story (the hook: who explains it to her), then the narrator invites. After a pause comes the
    // outlook on the film about building, on a card of its own: on a video platform the end screen links it.
    outro: {
      claim: ['Finden.', 'Üben lassen.', '[[Weitergeben]].'],
      say: [
        { text: 'Freitag kann kommen: Meine Tochter übt jetzt selbst, und zwar genau das, was drankommt.', by: 'parent' },
        { text: 'Kostenlos, ohne Konto. Probier’s einfach aus.', cta: true },
        { text: 'Übrigens: Du kannst selbst etwas richtig gut und möchtest es weitergeben? Dann bau doch eine eigene App. Wie das geht, zeigt der nächste Film.', next: true },
      ],
      label: 'Fang an auf',
      link: 'lernapps.net',
      next: { kicker: 'Nächster Film', title: 'Eine App [[bauen]] lassen', hold: 5 },
    },
  },
};
