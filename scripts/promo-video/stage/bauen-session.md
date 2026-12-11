# What is real in the film "Eine App bauen lassen"

Three parts, kept apart:

1. **The chat about the Typonaut is invented.** The owner asked for a rough conversation "wie der Typonaut entstanden
   ist". It is not the log of a session. The film marks it: "Stimmen: KI · Chat nachgestellt".
2. **The Typonaut is real.** It is an app of the owner's own, in the catalog (https://lernapps.net/apps/typonaut/) and live at
   https://lernapps.net/apps/start/typonaut/. The film plays it live: the shoot clicks START and types the words that
   fly by (it reads each word from the page, presses the keys with a short pause, and sends the key events for ö, ä, ü
   that a US keyboard layout cannot press). The apps of the first scene (Kniffel-Trainer, "Mathe: Arithmetik",
   Naturwunder-Quiz) are live and used by the shoot as well.
3. **The adaptation is a real session** with the tooling of lernapps.net: the part "Nicht bei null" shows the app that
   this session built (`stage/englisch-zeiten/`), logged below. The teacher in it was played.

Nothing was published: no GitHub repository, no listing, no pull request, no push of the adapted app.

Below: the log of the real session (part 3).

## The start of a new app (tried, not carried on)

The page https://lernapps.net/apps/build/ tells an assistant: read `https://lernapps.net/tooling/llms.txt`, start the
app in an empty folder with `npx --yes @lernapps/tooling init <name>`, ask the creator what the app should teach and
write the plan with them. I read the guide whole and ran `npx --yes @lernapps/tooling init bruchrechnen` in an empty
folder (20 seconds): it wrote the plan, `AGENTS.md`, 12 skills and a git repository. I stopped there. The film shows
nothing from this part.

## Adapting an existing app

The app: "Zeiten auf dem Zeitstrahl" (https://lernapps.net/apps/englisch-zeiten/), app 3 of 17 of the series Millbrook,
an explainer (chapters of pages with exercises). Source: https://github.com/lernapps/englisch-zeiten, licence MIT.
Chosen because it is an explainer of the English series, its source clones, its licence allows changes, and its
chapters and pages show all three changes well.

The tooling's guide says under "Change a published app": in the app's repo, `npx --no -- lernapps plan new <name>`
starts the plan of the next piece of work.

The wishes of the played teacher:
- Free writing: "Meine Klasse braucht beim present progressive mehr freies Schreiben. Es gibt nur eine freie Aufgabe, die
  Kinder wollen mehr eigene Sätze schreiben."
- Chapter: "Das Kapitel ‚Pläne, Fahrpläne und Zeitpunkte‘ hatten wir noch nicht. Es verwirrt die Klasse, nehmt es raus."
- New page: "Meine Klasse schreibt immer ‚two times a week‘ und stellt die Häufigkeit falsch. Bitte eine Seite zu once, twice
  und three times a week, hinter den Häufigkeitswörtern."

Steps, in order (machine clock 17:46 to about 17:59):

1. `git clone --depth 1 https://github.com/lernapps/englisch-zeiten`, `npm ci`.
2. Read the explainer README of the tooling (what the archetype can do: `open-task`, `language-task`, tabs per section),
   the content guide `.agents/skills/app-content/SKILL.md` and the page `haeufigkeit.yaml` as a model.
3. `npx --no -- lernapps plan new eigene-klasse` on the branch `increment/05-eigene-klasse`: the plan
   `.vibe/plans/05-eigene-klasse.md`. Explore: interview with the three answers above; Goal and Notes written by the
   assistant. The research task and the task for a new kind of exercise were skipped with `plan skip` (reasons given);
   checkpoint "research" answered with "Ja, das passt so: zwei freie Aufgaben, Kapitel raus, eine neue Seite." Plan: three
   slices added (`plan add --at slices`), "Content method" written, no sketch; checkpoint "confirm the plan" answered with
   "Ja, passt so. Bitte alle drei Änderungen." Plan committed.
4. Code:
   - `npx --yes @lernapps/tooling@latest update` and `npm install`: tooling and runtime current; only the GitHub actions
     were rewritten (committed alone).
   - Slice 1, **open tasks**: two `open-task` blocks added to the page `immer-oder-jetzt/present-progressive`
     (`present-progressive-klassenzimmer`: three sentences about three people nearby; `present-progressive-bild`: four
     sentences about the picture on the page), each with three points to tick and a model solution.
   - Slice 2, **chapter out**: folder `src/plaene/` removed (pages `present-fuer-zukunft`, `future-progressive-perfect`), the
     chapter taken out of `chapters` in `src/app.yaml` and of its intro and scope text, the content guide, and one sentence at
     the end of `dauer/dynamic-stative` that led on to it.
   - Slice 3, **new page**: `immer-oder-jetzt/haeufigkeit-zeitangaben` ("Wie oft pro Woche? Once, twice, three times"),
     after the page on always and never, with the sections of every page (einstieg, neu, uebung, anwenden, weiter): two
     single-choice questions, two language tasks with typical mistakes and an open task; it uses a figure that was in
     the app already. It is in the chapter and in its self-assessment, and in the content guide.
   - `lernapps check`, five runs:
     1. After slice 1: passed, only hints.
     2. After all three slices: **one warning**, rule `prerequisites-in-order`: the page `ueberblick/zeiten-ueberblick`
        requires the competency `present-fuer-zukunft` of the removed chapter. The assistant added a sentence with a link to
        that competency's page on the learning map (the way the rule names).
     3. Format error in `chapter.yaml` (the check's report said "format, lint, type check failed"): fixed with
        `npx vp check --fix`.
     4. and 5. (after the intro text of the app was adapted): **passed**: 0 errors, 0 warnings, 14 hints
        (`explainer-text-load`, for pages that were over the text limit before; `present-progressive` is one of them, after
        the second new task).
   - Looked at the built app in a browser at 1280 x 800 and 360 x 740: the sidebar lists the chapters without "Pläne,
     Fahrpläne und Zeitpunkte"; the two new tasks take typed text and answer with "Was steht in deiner Antwort?" (three
     points to tick), then the model solution; the new page reads on a phone.
   - Commits on the scratch branch: "chore: plan for the changes of one class", "chore: update the actions of
     lernapps/tooling", "feat: open tasks, no plans chapter, a page on once and twice a week", "chore: plan ticks up to the
     commit phase" (the hooks ran).
5. Commit phase: **not done** (push, preview pull request, publish, pull request to the catalog). The plan stands at the
   first task of Commit.

Time: about 13 minutes of the machine's clock for the adaptation, with five runs of the check (a minute each).

The built app is copied into `stage/englisch-zeiten/` (4.6 MB, the contents of `dist/` without its `audio/` folder, which
holds the MP3 files of dictations and would be 2 MB more; the three pages the film shows have no audio of their own).

## What the film shortens or stages

- The whole Typonaut conversation is invented (see the top). Its sentence to the assistant is the one on /apps/build/,
  shortened to its first lines.
- The film shows only the adapted app's new open task (one typed answer, the app's real reaction: points to tick, then the
  model solution) and the new page. The two other changes of the session are not shown: the film neither shows nor
  mentions the chapter that was taken out.
- The teacher of the adapted app, her wishes and her checkpoint answers were played.
- The Typonaut round is played by the shoot, not by a child: the words are typed correctly and quickly (a few seconds
  of a round), so the score climbs.
- The chat window is a neutral picture of any assistant (`stage/chat.html`).
- The adapted app runs from `stage/englisch-zeiten/`, built by the session (without audio files).
