// Where the films are shown. Per role page: its film, the film of its part "build an app", and for each situation of
// the part "use apps" (roles.<role>.use.items in de.js and en.js, same order) the chapter of the film that shows it,
// or null. test/films.test.mjs checks that the lists fit the texts and the screenplays.
export default {
  roles: {
    teachers: { film: "lehrkraefte", build: "app-bauen", chapters: ["finden", "eigene-uebung", "selbst-tun", "ohne-daten", "haende-frei", "serie"] },
    parents: { film: "eltern", build: "app-bauen", chapters: ["erklaeren", "arbeit", "vertrauen", "allein", "serie"] },
    students: { film: "schueler", build: null, chapters: ["erklaeren", "arbeit", "tutor", "thema", "spielen", "serie"] },
  },
  tutor: "tutor",
  maker: "app-bauen",
};
