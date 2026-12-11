---
name: promo-video
description: "Use when a promotion film of lernapps.net is written, changed, shot or cut (scripts/promo-video/), or when a text is written that has to carry the same message, such as a page of the site. Holds what a film must say, how it tells it, the voices, what must stay true, the way of working with the owner, and the traps."
---

# Promotion films of lernapps.net

The tool and its commands: [`scripts/promo-video/README.md`](../../../scripts/promo-video/README.md). This skill is about
what a film says and how it is made with the owner. The teachers' film (`screenplays/lehrkraefte.mjs`) is the model:
read it before you write another.

## The message

lernapps.net is no fixed offer of apps. It is a platform where everyone can and should join in, above all teachers
who carry on from what is there, so that every learner can work through content at any time and at their own pace.
With an AI assistant that is easy, because the platform has solved what a teacher or a parent should not have to care
about:

- before the building: guiding the assistant, research, didactics, accessibility;
- after it: distribution and keeping an app current.

So software for one household or one class becomes something that serves everyone. It costs nothing and needs no
account. Each film carries this message with its own aspect; none is a tour of the website.

## Principles

1. **One person tells.** A figure with a real occasion, in the first person ("Morgen Vertretung in der 7b …"). No
   narrator who explains a product.
2. **The figure decides.** She weighs things as in everyday life: today the basics, the game next time.
3. **Show variety.** At least two different apps, playful and explaining. One app reads as a fixed offer.
4. **A person who knows the subject stands behind every app.** "Gebaut von einem Kollegen, der sein Fach versteht."
5. **Say what is possible.** Invite, do not draw a line ("kein fertiges Angebot" sounded negative).
6. **Adapting is the easiest way in.** Taking an app and having it adapted belongs to the film about building; other
   films point to it.
7. **Real lessons decide the picture.** Tablets, the digital board, alone or together.
8. **Say what learners gain.** "Jeder Schüler kann in seinem Tempo lernen" is in the text, not only in the picture.
9. **The assistant helps, the platform carries.** Also for the next step: "Dein Agent sagt dir, wie das geht."
10. **From one's own to the common.** Every film ends with one's own use becoming something for others, by a way
    that exists (see "What can become public").
11. **Spoken language.** As said to a colleague: light, to try out, never perfectionist. Whole, flowing sentences,
    not a row of fragments ("Wenige Minuten später ist die App schon fertig", not "Wenige Minuten später: ihre
    Übung.").
13. **The figure is capable and honest.** Not helpless: "Natürlich kann ich Prozentrechnung, aber wie man das gut
    erklärt, weiß ich nicht unbedingt. Und gerade habe ich auch keine Zeit, wenn ich ehrlich bin."
14. **Name what this audience cares about.** Parents care about research, didactics and ways to practise, less
    about accessibility. Do not recite the platform's list; pick from it.
15. **No lists of nouns in speech.** "Recherche, Didaktik, Barrierefreiheit: …" was sleepy. A question with its
    answer has melody: "Wie man recherchiert, gut erklärt und richtig üben lässt? Das haben wir ihm schon
    aufgeschrieben!"
16. **Ask what the person would really ask.** "Muss ich mich da irgendwo anmelden oder irgendwelche Daten abgeben?",
    not an abstract "Was macht die App mit meinem Kind?". Leave out what nobody asked (who built it, where photos go).
12. **Show the way, not pages.** Someone searches, a class solves a real exercise (wrong, then right), an assistant
    builds, the result is used. Scrolling over a page is no scene.

## The German of the films

Good German as Wolf Schneider teaches it. The owner's editor revises every text by these rules before it is spoken:

- **Main things in main clauses.** One thought, one sentence. No nested clauses; a subordinate clause follows its
  main clause, it does not sit inside it.
- **Verbs, not nouns.** "Die App sagt ihr, was falsch war", not "Rückmeldung auf typische Fehler". No words on
  -ung, -heit, -keit where a verb can do the work.
- **Concrete, short, everyday words.** "hilft jedem einzeln", not "unterstützt individuell". No foreign word where
  a German one says it; no "dieser", "welcher", "erfolgen", "ermöglichen".
- **Active voice, and a person who acts.** "Wir verteilen sie", not "Um die Verteilung kümmern wir uns".
- **No filler.** Cut "eigentlich", "irgendwie", "sozusagen", "im Grunde"; keep a filler only where the figure would
  truly say it.
- **What belongs together stays together.** At most a few words between subject and verb, between the halves of a
  verb, between article and noun. No chains of prepositions ("von der Homepage von …").
- **Whole sentences, not fragments.** Short is good; a row of verbless scraps is not. Vary the length: a short
  sentence after two longer ones lands.
- **For the ear.** The text is heard once. Read it aloud in your head: no word the listener has to spell, the
  important word at the end of the sentence.

## Shape of a film

- Hook (the occasion, in the figure's words) → scenes of the way → the platform's part → end.
- The end has three steps: the figure closes her story (takes up the hook), the narrator invites ("Kostenlos, ohne
  Konto. Probier’s einfach aus."), and after a pause an outlook on the next film on a card of its own
  (`outro.next`; its lower half stays free for the end screen of a video platform). `outro.next.film` names the next
  film: from the second the outlook begins, the site lays a link to that film's page over the player (`src/film.js`).
  Every film announces one: the films for teachers, parents and the tutor point to the film about building, that one
  to the tutor.
- Length follows the story; the teachers' film is 2:21. Cut what repeats before you cut a step of the way.

## Voices and sound

- Two voices (`screenplays/voices.mjs`). The **figure** tells and says "ich" (`by: 'figure'`, Jessica). The
  **narrator** (Will) is the voice of lernapps.net in every film, says "du", and speaks only where the platform's
  part is explained and at the end. The narrator may speak once inside a scene of the figure; they never alternate
  sentence by sentence. A film with another figure needs another figure voice; the narrator stays. Add it as a key
  in `voices.mjs` and name it with `by: '<key>'` (the parents' film: `parent`, Eric, a father). The tool needs no
  change, and a sentence that two films share is one clip.
- Voices the owner has chosen: Jessica `cgSgspJ2msm6clMCkdW9` (teacher), Will `bIHbv24MWmeRgasZH58o` (narrator),
  Eric `cjVigY5qzO86Huf0OWal` (father). The key cannot list voices; a sample is a direct call of the text-to-speech
  address with a voice id.
- All voices are set lively (little stability, much style; see `voices.mjs`): a calm narrator and a calm father
  were "schlafmützig". The speed setting of ElevenLabs barely changes the length; the liveliness comes from
  stability and style.
- The pace of the picture is brisk (`lib/schedule.mjs`: short pauses, a hold counts 70 %). A slower film was tiring.
- A lively voice sometimes invents a filler ("äähm") or misses a stress. The owner names the place; make three or
  four takes of that sentence, let him pick, and put the take in place of the clip (same file name). Capitals stress
  a word for the voice: a pair in `say` of `voices.mjs` ("für dich" → "für DICH").
- Choose a voice that is bright by itself. A darker one needed treble and pause marks, and both gave artefacts.
- "lernapps.net" is given to the voice as "Lern-Äpps Punkt Net" (`say` in `voices.mjs`); picture and subtitles keep
  the written form.
- One piece of music under all films (plucked guitar, marimba), quieter under the voices. The file is not in the
  repository; it goes into the release with the videos.
- You cannot hear. Every choice of voice, speed, pause, music and mix is the owner's: send short samples of the same
  text, measure what can be measured (length, share of treble, pauses), and say that you could not listen.

## What must stay true

- Everything in the picture exists: live pages of lernapps.net, real exercises with their real feedback, an app that
  an assistant really built (`stage/uebung/`, built with lernapps practice in about ten minutes).
- The chat with the assistant is re-enacted in a neutral chat window (`stage/chat.html`), after the log of a real
  session, shortened. Change it only within what such a session does.
- A quiet line in the picture says it: "Stimmen: KI · Apps und Abläufe echt"; in the chat scene "Chat nachgestellt
  nach einer echten Sitzung". Music needs no label (owner's decision).
- Claim nothing you cannot show: who built an app, how long something takes, what the platform does. A shortened
  way (an exercise of lernapps practice lives two weeks; the catalog needs the way "App bauen") is named to the
  owner.
- Subtitles are a track of the player, not in the picture.

## What can become public

- An exercise made with lernapps practice (from a worksheet, for an occasion) stays private on the device. It is
  passed on as one HTML file, saved on `/practice/open/`: no account, no upload. That is the right way for exercises.
- An app for the catalog goes the way "App bauen" (`/apps/build/`): the assistant guides, the platform distributes
  and keeps it current. Do not let a film say that an exercise from school material goes into the catalog.

## Working with the owner

1. Agree on the principles and the figure before any shoot. A first version that only showed pages was rejected
   whole.
2. Write the screenplay as a document the owner can edit (a Claude Doc): per scene the headline, what is seen, who
   says what. Lay your changes to his text as suggestions.
3. Let him hear it before it is filmed: one audio file of all sentences in order.
4. Shoot, cut, and look at a frame of every scene yourself before you send the film.
5. In a job without the owner at hand: shoot a provisional version, mark every choice that is his (voice, wording,
   what is staged), and give the audio file and voice samples with it.
6. Publish nothing without his word. Videos and music go into the release `promo-videos`; until then a page shows
   the still picture and "Film folgt".

## Traps

- The live site differs from a local build and changes: probe selectors and search results on lernapps.net before
  you write a beat (the catalog search for "Prozent" lists the Kniffel-Trainer first and the percentage app last).
- A scene with two devices loads the page on both, or the second shows the page of an earlier scene. Do not
  `browse` again on a device that already holds the right page: it only delays the other.
- The scene ids are the chapters of the film. `src/_data/filmPlaces.js` names one chapter (or `null`) per card of
  the role page, by position; `npm test` checks it. Change it with the screenplay.
- `render.mjs --still` counts in seconds of the film, `shoot.mjs --plan` in seconds of the take: film second =
  `intro.seconds` + take second.
- `browse` first, then `say`: otherwise the old page stays under the new headline while the sentence starts.
- A changed sentence, voice or setting makes a new clip; old clips stay as files until you remove them.
- An app's exercise is reproducible when its address carries the task (`?…-aufgabe=56`).
- After a change of the end or the sound only, cut again; a new shoot is not needed.
