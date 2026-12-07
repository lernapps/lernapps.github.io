# Handbuch: eine Coding-Sitzung in das Office bringen

Der Weg einer Sitzung hat fünf Schritte. Zu jedem stehen hier die Befehle und die Fallen. Die
Vorlagen für die Agenten liegen in `prompts/`. Die Pfade darin sind Platzhalter: Ersetze sie.

`<Skill>` steht für den Ordner dieses Skills, `<Arbeit>` für deinen Arbeitsordner außerhalb des
Repositories (das Scratchpad der Sitzung). Lege dort je Sitzung eigene Ordner an.

## 0. Einrichten

`office-web` ist ein Wrapper um `bin/office` mit dem Schlüssel des Agenten `claude-web` für den Hub
`https://office.no-panic.org`. Die Umgebung hält den Schlüssel in `CLAUDE_WEB_OFFICE_ADMIN_KEY`.
Gib ihn nie aus.

1. Klone `mrsimpson/agentic-office` nur lesend (anonymes Klonen reicht; Oliver muss zustimmen,
   wenn die Berechtigungsprüfung `add_repo` ablehnt).
2. Lies `.claude/hooks/session-start.sh` des Klons und führe es dann aus:
   `CLAUDE_CODE_REMOTE=true CLAUDE_PROJECT_DIR=<Klon> bash <Klon>/.claude/hooks/session-start.sh`.
   Es baut whisper.cpp und `bin/office` (einige Minuten) und schreibt `~/.local/bin/office-web`.
   Die Releases auf GitHub wären schneller, sind aus der Cloud-Umgebung aber nicht erreichbar,
   solange `github.com` nicht in den erlaubten Hosts steht.
3. `export PATH=$HOME/.local/bin:$PATH` und `export OFFICE_WEB_TENANT=lernapps`.
4. Prüfe: `office-web whoami` und `office-web session list`. Die Antwort `not_found: no such tenant`
   heißt: Der Mandant fehlt, oder `claude-web` ist kein Mitglied. Umgehe das nicht; sage Oliver,
   was fehlt.

Flags wie `--tenant` stehen hinter dem Befehl: `office-web session list --tenant lernapps`.

## 1. Holen

- **Sitzungen finden:** `list_sessions` mit `mine: true`, mit `after_id` weiterblättern, bis keine
  Seite mehr kommt. Wähle die Sitzungen zu den lernapps-Repositories (Titel, Repository im Kontext
  aus `get_session`). Ordne sie nach `created_at`.
- **Seiten laden:** nur über das Werkzeug `list_events`. Ein Haiku-Agent macht das mit
  [prompts/extract.md](prompts/extract.md). Er ruft `list_events` mit `limit: 100` und **ohne
  `kinds`** auf. Dann ist jede Seite so groß, dass der Harness sie als Datei speichert, und
  `scripts/save_page.py` legt sie ab und nennt den Cursor für die nächste Seite.
- **Staffel bei großen Sitzungen:** `list_events` kann nur ein Modell aufrufen, kein Skript. Jeder
  Aufruf lässt etwa tausend Token im Kontext des Agenten zurück, auch wenn er die Seite nicht
  liest; nach rund 400 Seiten ist ein Haiku-Kontext voll. Gib jedem Agenten höchstens 150 Seiten
  und starte den nächsten mit dem letzten Cursor und demselben Seiten-Ordner. Die größte Sitzung
  bisher hatte 765 Seiten (37.577 Ereignisse, 906 Äußerungen).
- **Import-Datei bauen:**
  `python3 -I <Skill>/scripts/events2office.py <Seiten-Ordner> <Sitzungs-ID> "<Titel>" > conversation.json`.
  Das Skript nennt auf stderr die Zahl der Äußerungen je Sprecher, die Zahl der maskierten Stellen
  und alle übrigen Links. Sieh die Links durch, bevor du importierst.
- **Fallen:**
  - Mit dem Filter `kinds` sind die Seiten klein genug, um direkt im Kontext des Agenten zu landen.
    Dann kann er sie nicht speichern, ohne sie abzutippen, und eine große Sitzung passt nicht in
    seinen Kontext. Deshalb ohne Filter.
  - Eine kleine Seite (meist die älteste, mit dem Anfang der Sitzung) kommt trotzdem direkt zurück
    und fehlt dann. Hole sie als große Seite nach: Rufe `list_events` mit `before_id` = der ID
    eines Ereignisses auf, das etwa 80 Ereignisse nach dem Anfang liegt. Die Seite reicht dann
    bis zum ersten Ereignis und wird als Datei gespeichert. `scripts/check_start.py` prüft, ob der
    Anfang da ist, und nennt den Cursor. Führe es vor jedem Import aus: Zwei Agenten haben die
    Seite nicht nachgeholt, und ihren Importen fehlt Olivers erste Nachricht.
  - Eine Sitzung mit weniger als etwa 50 Ereignissen passt ganz in eine direkt gelieferte Seite.
    Dafür gibt es keinen Weg über Dateien. Frage Oliver, ob sie einen eigenen Import wert ist,
    oder nimm eine Export-Datei.
  - Rückmeldungen von Sub-Agenten („Another Claude session sent a message“) und Task-Hinweise sehen
    aus wie Nachrichten eines Menschen. Das Skript erkennt sie an `origin`, `isSynthetic` und der
    fehlenden `client_platform`.
  - Eine Sitzung kann mit `elevated_session_untrusted_device` gesperrt sein: Dann versuche nichts.
    Oliver öffnet sie auf dem vertrauten Gerät oder exportiert sie.
  - Speichere keine Share-Links und keine privaten Artefakt-Links.

### Export-Datei

Wenn sich eine Sitzung nicht direkt lesen lässt:

1. Oliver exportiert die Sitzung als JSON der Form
   `{entries:[{input, previousAssistantOutput:{time,text}, time}]}`.
2. `python3 -I <Skill>/scripts/export2office.py <export.json> "<Titel>" "<Quelle>" > conversation.json`.
   Die Antwort nach der letzten Nachricht ist nicht Teil des Exports.
3. Importiere das Ergebnis (Schritt 2).

## 2. Importieren

- `office-web session import conversation.json --session ccr-<erste 12 Zeichen der ID nach "session_">`
  (Beispiel: `session_01XH9va3kk4VfE1qaUNPraF2` wird `ccr-01XH9va3kk4V`). Acht Zeichen reichen
  nicht: Die Sitzungen ab November 2026 beginnen alle mit `016Nmpw`. Die ersten vier Sitzungen
  tragen noch Namen mit acht Zeichen.
- Hole dann das Log mit Ereignis-IDs:
  `python3 <Skill>/scripts/log2md.py ccr-<ID> <Arbeit>/log-<ID>.md <Arbeit>/events-<ID>.json`.
  Die IDs der Äußerungen gehören in die `Source:`-Zeilen der Notizen und an die Punkte des
  Protokolls.
- Die Import-Datei nennt zu jeder Äußerung ihre `time`. Daraus leitet der Hub den ursprünglichen
  Zeitraum der Sitzung und das Feld `originalTime` ihrer Einträge ab. Die Skripte hier setzen
  `time` immer.
- **Falle:** Wenn der Hub das Schema der Sitzungen ändert, setzt er alte Sitzungen nicht fort.
  Baue `office-web` dann neu aus `main`.

## 3. Schreiben

- **Notizen:** ein Haiku-Agent mit [prompts/notes.md](prompts/notes.md). Er schreibt die Notizen als
  Dateien und trägt sie mit `note add` ein.
- **Protokoll:** ein zweiter Haiku-Agent mit [prompts/minutes.md](prompts/minutes.md). Er schreibt
  nur die Datei. Beide Agenten laufen parallel, jeder in eigenem Worktree und eigenem Ordner.
- **Sehr lange Sitzungen:** Passt das Log nicht in den Kontext eines Haiku-Agenten (mehr als etwa
  250.000 Zeichen), teile es an Tagesgrenzen in Teile von etwa 150.000 Zeichen. Je Teil schreibt
  ein Agent fünf bis sechs Notizen und einen Protokoll-Abschnitt ohne Kopf, mit eigenen
  Abschnitten für Entscheidungen, Aufgaben und offene Punkte. Du fügst die Abschnitte zusammen,
  schreibst den Kopf und führst die drei Schlussabschnitte zusammen: Was ein späterer Teil
  erledigt hat, ist nicht mehr offen.
- **Prüfen, bevor etwas als fertig gilt:**
  1. `python3 -I <Skill>/scripts/check_records.py notes <Log> <Notizen…>` und
     `python3 -I <Skill>/scripts/check_records.py minutes <Log> <Protokoll> <Obergrenze>`.
  2. Lies jede Notiz und das ganze Protokoll selbst. Schlage zu jeder Aussage, die dir auffällt,
     die Quelle im Log nach (Zahlen, Zeitangaben, wer etwas entschieden hat, Überschriften, die
     mehr sagen als der Text). Berichtige mit `note change`.
  3. Suche nach unerklärten Fachwörtern und Kürzeln und schreibe sie um.
- **Protokoll hochladen:** `office-web meeting join S --no-browser`, dann
  `office-web minutes update --session S --file F`. Kein `meeting leave`, kein `meeting end`.
- **Leitlinien:** Schlage Oliver die Kandidaten vor (siehe SKILL.md). Trage nur ein, was er
  bestätigt.
- **Vorschau:** `office-web stage link --session S` und `office-web portal link`.
- **Fallen:**
  - Eine harte Zeichengrenze treibt den Agenten in den Telegrammstil. Ohne Richtwert schreibt er
    eine Nacherzählung (161.000 Zeichen für ein Log von 235.000). Gib die Spanne aus SKILL.md vor.
  - Ein Agent liest seine Notizen nach dem Schreiben nicht zurück: Prüfe sie selbst.
  - Der Stop-Hook der Umgebung meldet den Ordner `.claude/worktrees/` als ungetrackte Datei.
    Schließe ihn lokal in `.git/info/exclude` aus; committe ihn nicht.

### Viele Sitzungen ohne Rückfrage

Wenn Oliver viele Sitzungen am Stück abarbeiten lässt, verarbeitet je ein Haiku-Agent eine Sitzung
von Anfang bis Ende mit [prompts/session.md](prompts/session.md): prüfen, ob sie zu lernapps
gehört, holen, importieren, schreiben, in die Vorstufe laden. Er schreibt eine Zeile nach
`results.tsv` und Vorschläge für Leitlinien in eine Datei. Starte etwa sechs Agenten zugleich, nach
Alter. Du liest nicht mehr jedes Ergebnis: Prüfe Stichproben und sage Oliver, was ungeprüft ist.
Nichts wird beendet, freigegeben oder als Entscheidung eingetragen, bevor er es sagt.

## 4. Freigeben

- Das Ende einer Sitzung gibt alles frei, wenn kein angemeldeter Mensch teilnahm. Mit einem
  Menschen läuft eine Frist von 24 Stunden. Freigegebene Notizen und Protokolle ändern sich nie
  mehr (eine Berichtigung ist eine neue Notiz).
- Nur auf Olivers Anweisung: `office-web meeting join S --no-browser` und
  `office-web meeting end --session S`. Oder Oliver führt `scripts/release-all.sh` mit seinem
  Schlüssel aus.
- **Falle:** Wer eine Sitzung beendet, gibt auch frei, was in ihr noch in der Vorstufe liegt.
- Gib in der Reihenfolge der Gespräche frei, das älteste zuerst. `scripts/release-all.sh` ordnet
  selbst nach `originalStartedAt`.
- Vor der Freigabe muss jede Notiz die richtige `originalTime` tragen; danach lässt sie sich nicht
  mehr ändern. Der Hub setzt von sich aus das Ende der Sitzung, und lange Sitzungen laufen über
  Tage. Datiere die Notizen deshalb auf ihre Zitate: `python3 -I scripts/original_time.py S`
  (`--dry-run` zeigt nur, was sich ändern würde). Das Skript nutzt
  `note change --original-time` (ab Office v0.4.15). Das Protokoll bekommt das Ende der Sitzung,
  wenn der Hub es beim Ende speichert.

## 5. Pflegen

- **Der Kurator** macht aus den freigegebenen Quellen Wiki-Seiten auf Deutsch. Den Team-Agenten
  `curator` darf nur ein Mensch starten (`scripts/run-curator.sh`). Startet ihn kein Mensch, läuft
  die Rolle aus `python3 -I scripts/role.py curator` als Sub-Agent unter `claude-web`, in eigenem Worktree.
- Er schreibt die Seiten unter `documents/<Bereich>/`: ein Lauf je Bereich
  ([prompts/curator-area.md](prompts/curator-area.md)), danach ein Lauf für Übersicht, Querverweise
  und Prüfung ([prompts/curator-lint.md](prompts/curator-lint.md)).
- Bereiche für lernapps (Vorschlag, bis das Wiki eine eigene Ordnung hat): `plattformdesign`,
  `produkt`, `apps`, `tooling`, `betrieb`, `governance`, `prozess`.
- **Der Hook** `scripts/sync.sh` (Ereignis `Stop` in `.claude/settings.json`) bringt die laufende
  Sitzung nach jedem Zug in das Office (`cc2-<ID>`). Ist die Sitzung beendet oder lässt sie sich
  nicht fortsetzen, beginnt er `-2`, dann `-3`. Er wirkt nur, wenn die Umgebung `office-web`
  bereitstellt (Schritt 0).
- Der Kurator ordnet Quellen aus importierten Sitzungen nach `original_time` (so heißt
  `originalTime` in den Dateien). Widersprechen sich zwei Quellen, gilt die mit der späteren
  ursprünglichen Zeit. So steht es auch in der Rolle des Hubs.
- Quellen findet der Kurator in einem Klon des Mandanten (`office sync init`) oder über
  `note list`, `minutes list` und `decision list`.

## Fallen auf einen Blick

| Falle | Folge | Gegenmittel |
|---|---|---|
| `list_events` mit `kinds`-Filter | Seiten landen im Kontext, nicht als Datei | ohne Filter laden, `save_page.py` |
| Rückmeldungen von Sub-Agenten als Text | falsche Nachrichten „von Oliver“ | `events2office.py` filtert nach Herkunft |
| Fachwörter aus dem Log übernommen | Notiz ohne Sitzung unverständlich | erklären oder umschreiben, selbst gegenlesen |
| Notizen als Chronik („Am 17. Oktober bestätigte Oliver …, PR #2 gemergt“) | der Kurator kann daraus keine Seite machen; 45 Prozent der Titel nannten ein Datum, einen Pull Request oder einen Merge | Titel = Aussage ohne Datum und Sprecher; Stände sind keine Notiz; keine Mindestzahl ([prompts/notes.md](prompts/notes.md)); Bestand überarbeiten mit [prompts/notes-revise.md](prompts/notes-revise.md) |
| Nachricht mit angehängtem Bild fehlt im Import | erste Äußerung stammt von Claude statt von Oliver | `events2office.py` behält sie seit Dezember 2026; ältere Importe brauchen einen zweiten Import |
| Harte Zeichengrenze für das Protokoll | Telegrammstil | Spanne statt Grenze, verdichten statt abkürzen |
| Keine Vorgabe zur Länge | Nacherzählung | Vorrang für Olivers Aussagen, Claude auf den Kern |
| Sitzung ohne Menschen beenden | sofortige Freigabe | nur auf Anweisung, vorher Protokoll schreiben |
| Gemeinsames Arbeitsverzeichnis | vertauschte Dateien | jeder Agent in eigenem Worktree und eigenem Ordner |
| Freigegebene Notiz ändern | Fehler `released and never changes` | neue Notiz, die auf die alte zeigt |
| Team-Agenten starten oder ändern | `permission_denied` | ein Mensch startet und ändert ihn |
| Gesperrte Sitzung | `elevated_session_untrusted_device` | Oliver öffnet oder exportiert sie |
| Flag vor dem Befehl (`office-web --tenant X …`) | `unknown command` | Flags hinter den Befehl, oder `OFFICE_WEB_TENANT` |
| Nach `time` oder Nummer geordnet | Reihenfolge des Imports statt der Gespräche | nach `originalTime` und `originalStartedAt` ordnen; fehlt das Feld, `scripts/original_time.py` |
