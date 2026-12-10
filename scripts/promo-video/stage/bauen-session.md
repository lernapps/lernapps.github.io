# The session behind the film "Eine App bauen lassen"

The chat scene (`stage/chat.html`) and the app in `stage/geo-quizzer/` come from this session. It is the log of what
was really done. The session ran with the tooling of lernapps.net (`@lernapps/tooling`, from npm, 2026-12-10) in a
scratch folder. Nothing was published: no GitHub repository, no listing, no pull request.

Who did what: the assistant was Claude Code. The creator (a teacher) was **played**: the answers below are short,
plausible words written for the film, not the words of a teacher.

## Part 1: the start of a new app (not carried on)

The page https://lernapps.net/apps/build/ tells an assistant: read `https://lernapps.net/tooling/llms.txt`, start the
app in an empty folder with `npx --yes @lernapps/tooling init <name>`, ask the creator what the app should teach, write
the plan with them.

- Read `https://lernapps.net/tooling/llms.txt` whole. It lists entry criteria (a shell, Node 22.18 or newer, `npx` may
  run, an empty folder).
- Ran `npx --yes @lernapps/tooling init bruchrechnen` in an empty folder: 20 seconds. It wrote the plan
  `.vibe/plans/01-bruchrechnen.md`, `AGENTS.md`, `CLAUDE.md`, 12 skills, a git repository on the branch `work`.
- Read the plan: four phases (Explore, Plan, Code, Commit); Explore starts with an interview (goal, learners, model
  app, hurdles, content, amount, languages, look, terms, search words) and ends with a checkpoint for the creator.
- **Stopped here.** No interview was held, no app was built. The film shows no app from this part; it shows the first
  steps of the chat (init, the plan) only as the way an assistant starts, as far as it really went.

## Part 2: adapting an existing app

The tooling's page says under "Change a published app": in the app's repo, `npx --no -- lernapps plan new <name>`
starts the plan of the next piece of work. The app chosen: Geo Quizzer (https://lernapps.net/apps/geo-quizzer/, source
https://github.com/mrsimpson/geo-quizzer, licence MIT).

The wish (the played teacher): "Zwei fünfte Klassen. Nach etwa fünf Aufgaben lässt die Konzentration nach, zehn
schaffen viele nicht." The app has rounds of ten tasks.

Steps, in order:

1. `git clone --depth 1 https://github.com/mrsimpson/geo-quizzer` (1 second), `npm ci` (7 seconds).
2. `npx --no -- lernapps plan new kurze-runden`: the plan `.vibe/plans/04-kurze-runden.md` from the increment template
   (an earlier try with the name `nachbarn` was deleted before any work). Branch `increment/04-kurze-runden`.
3. Explore: read the content guide `.agents/skills/app-content/SKILL.md`. Interview, answers of the played creator:
   - "Ich habe zwei fünfte Klassen. Nach etwa fünf Aufgaben lässt die Konzentration nach, zehn schaffen viele nicht."
   - "Nur die Länge der Runde. Dieselben Aufgaben, nichts Neues. Ich will die App sonst nicht umbauen."
   The assistant wrote Goal, Notes (scope: `ROUND_SIZE`, one text, one playthrough, the guide) and skipped the research
   task and the task for a new kind of exercise (`plan skip`, with reasons). Checkpoint "research": answered with
   "Ja, das passt. Nur kürzere Runden, sonst nichts."
4. Plan: one task added (`plan add --at slices`), "Content method" written, no sketch (nothing new on screen).
   Checkpoint "confirm the plan": answered with "Ja, passt so. Fünf Aufgaben pro Runde." Plan committed.
5. Code:
   - `npx --yes @lernapps/tooling@latest update` and `npm install`: everything was current ("unchanged"), nothing to
     commit.
   - Changed `ROUND_SIZE` in `src/core/tasks.ts` from 10 to 5 and the text "Eine Runde hat zehn Aufgaben" in
     `src/messages/de.json` and `src/app.yaml`; the content guide and one arc42 page said "ten tasks" and were changed
     too (the rule "a remark holds for every place").
   - First `lernapps check`: **failed**. Five playthroughs (`src/playthroughs/*.yaml`) expected the tasks of a round
     of ten: with five tasks the same seed picks other tasks (`phase is "asking" after action "start", action "answer"
     "land-frankreich", the playthrough expects "feedback"`). A script (node, the app's own `start` and `step`) searched
     seeds that give the old first tasks (2663, 3075, 1341, 50558), the playthrough of a whole round was cut to five
     answers (new seed-7 tasks: Tschechien, Belarus, Schweiz, Nordmazedonien, Moldau) and "von 10" became "von 5".
   - Second `lernapps check`: **passed**, 21 seconds, with one warning that was there before: the repository of the app
     tracks its `node_modules/` (4855 files, rule `no-committed-dependencies`). Not touched.
   - Opened the built app (`dist/`) in a browser, desktop 1280 x 800 and phone 360 x 740, and played one round with
     the keyboard: "Aufgabe 1 von 5" to "Aufgabe 5 von 5", then "Runde geschafft! 1 von 5 Aufgaben hast du gleich beim
     ersten Mal richtig gelöst." (the keys answered at random). Checkpoint "pattern page": answered with "Ja, sieht gut
     aus: Aufgabe 1 von 5, am Ende die Zusammenfassung. Weiter."
   - On the phone in portrait the app asks to turn the device to landscape ("Bitte drehe dein Gerät ins
     Querformat."). That is how the app is made (its "So geht's" says it); the film shows the app on the desktop.
   - Commits on the branch: "chore: plan for shorter rounds", "feat: rounds of five tasks" (the hooks ran).
6. Commit phase: **stopped before it** (the trial's rule: nothing is published). Not done: push, preview pull request,
   publish, pull request to the catalog. The plan stands at "Commit, task 1: push the branch".

Time: the whole of part 2 took about 6 minutes of the machine's clock (16:50 to 16:56), part 1 about 1 minute.

The built app is copied into `stage/geo-quizzer/` (444 kB, the contents of `dist/`, unchanged).

## What the film shortens or stages

- The chat shows seven steps of about forty (the plan tasks, ticks, the check output).
- The played teacher's words are written for the film.
- The chat window is a neutral picture of any assistant (`stage/chat.html`), not the interface that was used.
- The text sent to the assistant in the chat is a sentence of the film's teacher; the session started from the page
  of the tooling ("Change a published app") with a wish of the same content.
