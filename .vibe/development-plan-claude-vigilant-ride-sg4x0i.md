# Development Plan: lernapps.github.io (claude/vigilant-ride-sg4x0i branch)

*Generated on 2026-12-09 by Vibe Feature MCP*
*Workflow: [epcc](https://codemcp.github.io/workflows/workflows/epcc)*

## Goal
Promotion-Filme für lernapps.net und Seiten mit weniger Text. Die Filme entstehen wie in agentic-office aus einem Drehbuch: ein Werkzeug spielt es gegen die echten Seiten, nimmt Bilder auf und schneidet daraus den Film. Die Startseite und die Seiten, die von ihr erreichbar sind (Rollen, Tutor, Features, Mitmachen), zeigen je einen Film und nur noch kurze Texte.

Reihenfolge des Nutzers (2026-12-09), ein Commit je Schritt:
1. Video-Infrastruktur
2. Drehbücher
3. je Film ein Standbild als Platzhalter
4. die neuen Seiten

Gefilmt wird erst, nachdem der Nutzer die Vorschau der Seiten gesehen hat.

## Key Decisions
- Das Werkzeug liegt in `scripts/promo-video/` und ist eine angepasste Kopie von `agentic-office/scripts/demo-video` (gleicher Eigentümer). Kein gemeinsames Paket: Der Dreh ist dort an Hub, Terminals und Mikrofon gebunden, hier braucht er nur Browser.
- Übernommen: Drehbuch als Liste von Beats ohne Zeiten, die Uhr, Sprechclips mit ElevenLabs (Datei je Satz, im Repository), Filmseite als Funktion der Zeit, Render mit ffmpeg, Film auch als Webseite.
- Neu: zwei Kameras (Desktop 1280 × 800, Handy 390 × 780), Untertitel im Bild und als WebVTT, Textfassung aus dem Drehbuch, Aussehen von lernapps.net (Tokens, Systemschrift).
- Die Drehbücher sind ES-Module. So liest die Site (`src/_data/films.js`) Titel, Kapitel und Textfassung direkt aus dem Drehbuch: eine Quelle für Film und Seite.
- Videos kommen nicht ins Repository. Sie liegen im Release `promo-videos`; der Build holt sie. Standbilder (`src/media/films/*.webp`) sind eingecheckt. Solange ein Video fehlt, zeigt die Seite das Standbild mit dem Hinweis „Film folgt“.
- Ein Film lädt erst nach einem Klick (wie das Katzenvideo), hat Untertitel und eine Textfassung. Ohne JavaScript bleibt alles lesbar.
- Entwurf der Seiten: Canvas „lernapps.net – Neugestaltung mit Videos“ mit den Kommentaren des Nutzers: Reiter für die Rollen bleiben im Kopf der Startseite, Text links, Film der Rolle rechts; Datenschutz positiv formuliert; Features: „Entworfen für den einfachen Einsatz“.
- Annahmen (Nutzer hat noch nicht geantwortet): Filme mit Sprecher, zuerst nur Deutsch. Die englischen Seiten zeigen denselben Film mit dem Hinweis, dass er deutsch ist.
- „Über uns“, Datenschutz und Impressum bleiben Text.

## Notes
- Plattform-Design: Die Filme dienen dem Einstieg der Nutzer (Lehrkräfte, Eltern, Lernende) und der Macher; sie ändern keine Rolle und keinen Ablauf der Plattform. Architektur: Entwicklungswerkzeug dieses Repositories, kein neuer Baustein der Plattform; die Regeln der Seiten bleiben (keine fremden Anfragen, lesbar ohne JavaScript, WCAG 2.1 AA, 360 px).
- Aus dieser Cloud-Sitzung ist `lernapps.net` nicht erreichbar. Der Dreh gegen die echten Apps braucht eine Freigabe im Netz der Umgebung oder läuft auf einem anderen Rechner. Die Platzhalter entstehen aus der lokal gebauten Site und den vorhandenen Screenshots in `src/media/apps/`.
- ElevenLabs: Der freie Plan wird aus einer Cloud-Sitzung abgelehnt; es braucht einen Schlüssel eines bezahlten Plans.
- Der `workflows`-Server lief hier über die Shell (stdio), weil die MCP-Werkzeuge in der Sitzung fehlen.

## Explore
### Tasks

### Completed
- [x] Created development plan file
- [x] `agentic-office/scripts/demo-video` gelesen (Uhr, Stimmen, Filmseite, Render, Dreh)
- [x] Seiten dieser Site gebaut und angesehen; Texte je Seite gezählt (rund 4.500 Wörter deutsch)
- [x] Mock-up mit dem Nutzer abgestimmt (vier Kommentare eingearbeitet)

## Plan
### Phase Entrance Criteria
- [x] Das Vorbild ist verstanden, der Umfang ist mit dem Nutzer abgestimmt.

### Tasks

### Completed
- [x] Aufbau des Werkzeugs, Ablage der Videos und Einbau in die Seiten entschieden (siehe Key Decisions)

## Code
### Phase Entrance Criteria
- [x] Reihenfolge und Entscheidungen stehen im Plan.

### Tasks
- [x] Schritt 3: Jede Szene nennt ein Standbild (`still`): Screenshots der lokal gebauten Sites (Startseite, Katalog aus `lernapps/apps`, Üben aus `lernapps/practice`) in `scripts/promo-video/stills/` und die vorhandenen App-Screenshots. `shoot.mjs --stills` macht daraus ein Storyboard, `render.mjs --site` das Standbild je Film in `src/media/films/`. Beim Aufnehmen fiel auf: Im Katalog heißt der Link „Loslegen“, nicht der Name der App; die Drehbücher sind angepasst.
- [x] Schritt 4: neue Seiten in Deutsch und Englisch. Startseite: Rollen-Tabs bleiben oben, je Rolle Text links und Film rechts; Tutor- und Bauen-Film neben dem bisherigen Text. Rollenseiten: Film mit Kapiteln im Kopf, die Situationen als Karten mit Sprung ins Kapitel. Tutor, Features, Mitmachen: Film im Kopf oder im Abschnitt, Einzelheiten zum Aufklappen. Solange kein Video veröffentlicht ist, zeigt jeder Film sein Standbild und „Film folgt“. Tests (`test/films.test.mjs`) und README angepasst; geprüft bei 1280 und 360 Pixel Breite, kein Querscrollen.

### Completed
- [x] Schritt 1: `scripts/promo-video/` (Uhr, Stimmen, Dreh, Filmseite, Render, Veröffentlichen, README), Test der Uhr. Geprüft mit einem Probe-Drehbuch gegen die lokal gebaute Site: Dreh 13,5 s wie geplant, Film als MP4 und als Webseite, Untertitel als WebVTT.
- [x] Schritt 2: Drehbücher `lehrkraefte` (85 s), `eltern` (78 s), `schueler` (63 s), `tutor` (102 s), `app-bauen` (84 s); Längen mit geschätzten Sprechzeiten. Die Klicks in Katalog und Apps sind nach den Quelltexten geschrieben und erst beim Dreh geprüft. Der Tutor-Film zeigt das Beispielgespräch der Seite `/tutor/`, kein echtes Chatfenster; der Film zum Bauen zeigt die Seiten, die den Assistenten führen, nicht seine Arbeit.

## Commit
### Phase Entrance Criteria
- [x] Schritt 5 (Nachtrag): Serien des Katalogs. Je eine Szene `serie` in den Filmen für Lehrkräfte, Eltern und Schüler und je eine Karte auf den Rollenseiten. Standbilder von der Live-Site (`/apps/series/millbrook/`, `/apps/englisch-saetze-bauen/`). Geprüft am 9.12.: Die Katalogseite der App zeigt Serie, „Baut auf“ und „Danach passt“; die App selbst (auch die Kopie unter `/apps/start/`) liest `/apps/next/<id>.json` noch nicht. Darum zeigen die Szenen den Katalog, nicht den Übergang in der App. `lernapps.net` ist aus dieser Sitzung jetzt erreichbar.
- [x] Alle vier Schritte sind eingecheckt, `npm test`, `npm run build` und `npm run check` laufen.

### Tasks
- [x] Branch pushen, dem Nutzer die Vorschau zeigen (Entwurfs-PR #154)
- [x] Gefilmt am 9.12. gegen lernapps.net, mit Sprecherstimme (64 Clips). Längen: Lehrkräfte 1:19, Eltern, Schüler 1:04, Tutor, App bauen je rund eine Minute. Beim Dreh korrigiert: Handy in Szenen mit beiden Geräten, zwei Klicks, Datenschutz-Szene. Untertitel sind eine Spur des Players, nicht im Bild.
- [x] Rückmeldung des Nutzers zur ersten Fassung (10.12.): zu dröge, zeigt nur Webseite und fertige Apps, kein Prozess; Stimme langweilig, „lernapps.net“ falsch gesprochen. Neue Richtung, am Lehrkräfte-Film als Pilot: eine Geschichte (Vertretung morgen), echte Aufgabe in der Klasse (Beamer, drei Handys), Chat mit dem Assistenten nach einer echten Sitzung mit `lernapps practice`, die dabei gebaute App (`stage/uebung/`), Einladung zum Mitmachen.
- [x] Kernbotschaft laut Nutzer, in fast jedem Film mit eigenem Aspekt: kein festes Angebot an Apps, sondern eine Plattform, auf der jeder mitmachen kann und soll; dank Agenten ist das leicht. Gelöst sind das Anleiten der Agenten, Recherche, Didaktik, Barrierefreiheit und danach Verteilung und Aktualität. So wird aus Software für den eigenen Haushalt etwas, das allen nützt.
- [x] Stimme entschieden: „Jessica“; die Aussprache „Lern-Äpps Punkt Net“ passt.
- [x] Prinzipien für alle Filme mit dem Nutzer abgestimmt (10.12.), sie stehen im Drehbuch-Dokument: eine Figur erzählt in Ich-Form und entscheidet; Vielfalt zeigen; ein Mensch vom Fach hinter jeder App; positiv einladen; Anpassen als leichtester Einstieg (im Film „App bauen“, sonst als Hinweis); echter Unterricht (Tablets, Tafel); Nutzen für die Kinder aussprechen; der Agent hilft, die Plattform trägt; vom Eigenen zum Gemeinsamen; gesprochene Sprache.
- [x] Zwei Stimmen: Jessica ist die Figur (`by: 'figure'`), Will der Erzähler von lernapps.net in allen Filmen. Eine Stimme je Szene. Für Eltern und Schüler braucht es je eine weitere Figurenstimme.
- [x] Erzähler entschieden: Will, in einem Zug gesprochen, Tempo 0,92, ohne Nachbearbeitung (eine dunklere Stimme brauchte Höhenanhebung und Pausenmarken, beides gab Artefakte). Im Bild steht unten ein Hinweis: „Stimmen: KI · alles andere echt“; in der Chat-Szene „Chat nachgestellt nach einer echten Sitzung“.
- [x] Lehrkräfte-Film nach dem Drehbuch des Nutzers neu gedreht (2:08, zwei Stimmen, Tablets, Kniffel-Trainer als Abwägung).
- [x] Schluss neu, wie mit dem Nutzer abgestimmt: Abschluss der Geschichte (Jessica), Einladung (Will), nach einer Pause der Ausblick auf den nächsten Film auf eigener Tafel (für den Endbildschirm auf YouTube).
- [x] Musik: gezupfte Gitarre und Marimba (ElevenLabs Music), ein Stück für alle Filme, unter den Stimmen leiser. Die Datei liegt nicht im Repository, sondern kommt wie die Videos ins Release. Laut Nutzer braucht Musik keine KI-Kennzeichnung; der Hinweis im Bild heißt jetzt „Stimmen: KI · Apps und Abläufe echt“.
- [x] Vierte Fassung des Lehrkräfte-Films vom Nutzer gutgeheißen (10.12.). Die Prinzipien stehen als Skill in `.claude/skills/promo-video/`.
- [x] Ausblick am Filmende korrigiert: „Nächster Film: Eine App bauen lassen“; Will nennt Anpassen und Bauen.
- [x] Für die vier noch nicht neu gemachten Filme zeigen die Seiten nur das Standbild und „Film folgt“, ohne Kapitel und Textfassung.
- [ ] Die vier anderen Filme nach dem Skill neu schreiben (Eltern, Schüler, Tutor, App bauen mit Anpassen); je Drehbuch als Dokument, Hörprobe, dann Dreh. Für Eltern und Schüler je eine Figurenstimme wählen lassen.
- [ ] Seitentexte an die Botschaft anpassen (Startseite zuerst).
- [ ] Veröffentlichen erst nach Freigabe: Videos und Musik ins Release `promo-videos`; Entwurfs-PR #154 zeigt bis dahin „Film folgt“.
- [ ] Videos veröffentlichen (Release `promo-videos`): wartet auf die Freigabe des Nutzers; bis dahin zeigt die PR-Vorschau „Film folgt“

### Completed
*None yet*

---
*This plan is maintained by the LLM. Tool responses provide guidance on which section to focus on and what tasks to work on.*
