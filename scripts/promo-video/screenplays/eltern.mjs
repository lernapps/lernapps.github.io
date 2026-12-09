// The film for parents: a child does not understand a topic, and you cannot help.
// It follows the situations of the page /parents/. Check the clicks with a shoot.
export default {
  title: 'Wenn dein Kind ein Thema nicht versteht',
  lang: 'de',
  page: '/parents/',
  take: [
    { scene: 'finden', layout: 'desktop', kicker: 'Finden', title: 'Eine App zu [[genau dem Thema]].', sub: 'Du wählst Thema und Klasse.',
      still: { desktop: 'scripts/promo-video/stills/katalog-prozent-desktop.webp' }, url: 'lernapps.net/apps/' },
    { say: 'Dein Kind sitzt an der Prozentrechnung und kommt nicht weiter. Bei dir ist das Thema lange her.' },
    { browse: '/apps/' },
    { fill: 'css=#thema', text: 'Prozent', hold: 1.2 },
    { say: 'Im Katalog findest du eine App zu genau diesem Thema.' },
    { click: 'Loslegen', hold: 1.5 },

    { scene: 'erklaeren', layout: 'both', kicker: 'Erklären', title: 'Schritt für Schritt, [[mit Bild]].', sub: 'Du musst den Stoff nicht selbst können.',
      still: { desktop: 'src/media/apps/mathe-arithmetik-desktop.webp', phone: 'src/media/apps/mathe-arithmetik-phone.webp' }, url: 'lernapps.net/apps/start/mathe-arithmetik/' },
    { say: 'Die App erklärt Schritt für Schritt, mit Bildern, Übungen und Rückmeldung.' },
    { browse: '/apps/start/mathe-arithmetik/' },
    { browse: '/apps/start/mathe-arithmetik/', on: 'phone' },
    { say: 'Du musst den Stoff nicht selbst können.' },
    { scroll: 420, on: 'phone', hold: 1.5 },

    { scene: 'arbeit', layout: 'desktop', kicker: 'Vor der Arbeit', title: 'Aus dem Arbeitsblatt wird eine [[Übung]].', sub: 'In wenigen Minuten, genau zum Stoff.',
      still: { desktop: 'scripts/promo-video/stills/ueben-desktop.webp' }, url: 'lernapps.net/practice/' },
    { say: 'Bald ist die Arbeit? Fotografiere die Arbeitsblätter. Dein KI-Assistent macht daraus eine Übung, genau zum Stoff.' },
    { browse: '/practice/', hold: 2 },
    { say: 'Die Fotos gehen nur an deinen Assistenten.' },

    { scene: 'vertrauen', layout: 'desktop', kicker: 'Vertrauen', title: 'Kostenlos. [[Auch später]].', sub: 'Keine Werbung, kein Abo, keine Anmeldung.',
      still: { desktop: 'scripts/promo-video/stills/prinzipien-desktop.webp' }, url: 'lernapps.net/features/' },
    { say: 'Alle Apps folgen denselben Regeln: keine Werbung, kein Abo, keine Anmeldung. Du musst keine fremde Seite beurteilen.' },
    { browse: '/features/', hold: 1 },
    { scroll: 'Die Prinzipien', hold: 1.5 },

    { scene: 'serie', layout: 'desktop', kicker: 'Serie', title: 'Ein Fach, [[von Klasse 5 bis 10]].', sub: 'App für App, eine baut auf der anderen auf.',
      still: { desktop: 'scripts/promo-video/stills/serie-app-desktop.webp' }, url: 'lernapps.net/apps/englisch-saetze-bauen/' },
    { say: 'Manche Apps gehören zu einer Serie. Sie begleitet dein Kind durch ein ganzes Fach. Nach jeder App sieht es, welche als Nächste passt.' },
    { browse: '/apps/englisch-saetze-bauen/', hold: 1.5 },
    { click: 'Serie Millbrook', hold: 2 },

    { scene: 'allein', layout: 'phone', kicker: 'Allein weiter', title: 'Ein [[Lesezeichen]] genügt.', sub: 'Dein Kind kommt wieder, so oft es braucht.',
      still: { phone: 'scripts/promo-video/stills/katalog-phone.webp' }, url: 'lernapps.net/apps/' },
    { say: 'Dein Kind kommt wieder, so oft es braucht, und findet die nächste App selbst.' },
    { browse: '/apps/', hold: 2.5 },
  ],
  film: {
    posterAt: 14,
    intro: {
      hook: ['„Ich versteh das nicht.“', 'Und du kannst [[nicht helfen]].'],
      say: [{ text: 'Dein Kind versteht ein Thema nicht. Und du kannst gerade nicht helfen.' }, { text: 'lernapps.net. Hilfe für dein Kind, wo du nicht weiterkommst.' }],
      tagline: 'Hilfe für dein Kind, wo du nicht weiterkommst.',
    },
    outro: {
      claim: ['Erklärt geduldig.', 'Kostet nichts.', '[[Sammelt nichts]].'],
      say: [{ text: 'Geduldig erklärt, kostenlos und ohne Daten.' }, { text: 'Such die App für dein Kind.' }],
      label: 'Such die App für dein Kind auf',
      link: 'lernapps.net/apps',
    },
  },
};
