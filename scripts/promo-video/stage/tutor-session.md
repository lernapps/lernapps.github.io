# The session behind the film "Tutor"

A real session, played on 2026-12-10 against the live app https://lernapps.net. The assistant is a fresh AI session
(Claude, started without any other context) that got only what the app gives it. The boy's replies are written by the
film maker (short, plausible). The chat of the film (`screenplays/tutor.mjs`, `stage/chat.html`) shows this log,
shortened. Cuts are marked in [brackets].

## What the boy does in the app

Page `/apps/start/mathe-stochastik/zufall/laplace/?laplace-urne=28&laplace-zaehlen=23`, exercise "laplace-urne", no. 28:
"In einer Urne liegen 6 rote, 3 blaue und 4 gelbe Kugeln. Du ziehst blind eine Kugel. Wie groß ist die
Wahrscheinlichkeit, eine blaue Kugel zu ziehen? Gib sie als Dezimalzahl an, auf zwei Nachkommastellen gerundet."

- He enters 0,30 (3 blue divided by the 10 others). The app answers: "Leider nicht richtig. Im Nenner stehen alle
  Kugeln, auch die blauen – nicht nur die übrigen."
- He chooses an assistant under the title of the page ("Mit einem KI-Tutor lernen") and presses the button ("Warum?" after a wrong answer, else "Hilfe"). With the
  choice "Ein anderer: Text kopieren" the app copies the lines below and the whole tutor brief (27 KB, the page
  `.../zufall/laplace/tutor/`). With "Claude" or "ChatGPT" the assistant gets only the first three lines and loads the
  brief from the address in them. The session below got the three lines.

## What the app copied (the first lines)

    Lade https://lernapps.net/apps/start/mathe-stochastik/zufall/laplace/tutor/?laplace-zaehlen=23&laplace-urne=28&uebung=laplace-urne&abschnitt=uebung und hilf mir bei Aufgabe laplace-urne, Nr. 28. Ich komme nicht weiter.
    Ich habe 0,30 eingegeben (1 Versuch).
    Die App sagt: „Im Nenner stehen alle Kugeln, auch die blauen – nicht nur die übrigen.“

    # Laplace-Formel – für deinen KI-Tutor
    Du hilfst einem Kind beim Lernen. [...]

## Run B (used in the film)

The assistant loaded the page itself (curl, then a browser) and answered:

**Tutor:** Bei deiner 0,30 hast du die 3 blauen Kugeln durch die 10 Kugeln geteilt, die nicht blau sind (6 rote + 4 gelbe). Im Nenner müssen aber alle Kugeln stehen, die du ziehen könntest, und da gehören die blauen selbst dazu. Im Beispiel der Seite mit 3 roten, 2 blauen und 1 gelben Kugel ist es genauso: P(blau) = 2/6, nicht 2/4.

Wie viele Kugeln liegen bei dir insgesamt in der Urne?

Teile dann die blauen durch diese Zahl, runde auf zwei Nachkommastellen und tippe das Ergebnis in die App ein: https://lernapps.net/apps/start/mathe-stochastik/zufall/laplace/?laplace-urne=28&via=tutor#laplace-urne

**Boy:** 13. Ach so, die blauen habe ich beim Teilen nicht mitgezählt.

**Tutor:** Genau, 13 stimmt: Die blauen Kugeln gehören zu allen möglichen Ergebnissen dazu. Teile jetzt die 3 blauen durch die 13 und runde auf zwei Nachkommastellen. Ist dein Ergebnis größer oder kleiner als die 0,30 von vorhin, und warum passt das? Tippe es dann in die App ein: https://lernapps.net/apps/start/mathe-stochastik/zufall/laplace/?laplace-urne=28&via=tutor#laplace-urne

(The boy then enters 0,23 in the app: "Richtig!". Not played with the assistant.)

Remark: the assistant noticed that the boy's reply came from another session (the replies were sent by tool, not
typed) and answered anyway.

## Run A (not used, for the record)

Same first message. **Tutor:** "Bei 0,30 hast du die 3 blauen Kugeln durch 10 geteilt, also nur durch die roten und gelben zusammen. Du kannst beim Ziehen aber jede Kugel erwischen, die in der Urne liegt, auch eine blaue. Deshalb gehören die blauen unten im Bruch mit dazu. Wie viele Kugeln liegen insgesamt in der Urne, wenn du 6 rote, 3 blaue und 4 gelbe zusammenzählst? Rechne damit neu und tippe dein Ergebnis in der App ein: [link]"

**Boy:** "13. Ach so, ich hatte unten nur die roten und die gelben gezählt, die blauen habe ich vergessen. Muss ich jetzt 3 durch 13 rechnen?"

**Tutor:** "Ja, genau: 13 Kugeln sind es insgesamt, und 3 davon sind blau, also rechnest du 3 durch 13. Runde das Ergebnis auf zwei Nachkommastellen und tippe es in der App ein: [link] Ist dein neues Ergebnis größer oder kleiner als 0,30, und warum passt das?"

(The boy's question led him to name the calculation, so this run was not used.)

## What the film's chat shows, and what is cut

- First message: the three lines the app passes on, in full. Nobody types it: with a named assistant the click opens
  the assistant with the message in it, so the film puts it into the chat at once (`chat: 'sent'`).
- Tutor, first answer: the first sentence without "(6 rote + 4 gelbe)", the question about the number of balls, and
  "Tippe es dann in die App ein". Cut: the sentence about the page's example (2/6, not 2/4), "Teile dann die blauen
  durch diese Zahl, runde auf zwei Nachkommastellen" and the link.
- Boy: unchanged (he types this reply himself).
- Tutor, second answer: "Genau, 13 stimmt: [...] Teile jetzt die 3 blauen durch die 13 und runde auf zwei
  Nachkommastellen. [...] Tippe es dann in die App ein." Cut: the sentence "Die blauen Kugeln gehören zu allen
  möglichen Ergebnissen dazu", the question comparing with 0,30, and the link.
- The steps of the chat ("lädt die Tutor-Seite von lernapps.net") are what the assistant really did first.
