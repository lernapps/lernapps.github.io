# The promotion films

This tool films the promotion videos of lernapps.net. It plays a screenplay against the real site in a browser, takes
pictures and cuts a film from them. Run it again and you get the same film with the current look of the site.

It is development tooling in Node.js. It is not part of the site: the site only shows what the tool made. The idea and
most of the parts come from the demo videos of the [agentic office](https://github.com/mrsimpson/agentic-office)
(`scripts/demo-video`).

## Why this way

- **A film stays true.** A recording made by hand is out of date after the next change of a page. This one is made
  again with a few commands, from the pages as they are.
- **The story is text.** A new sentence, another order or a new scene is a change in one file that a reviewer can read.
- **One source for film and page.** The site reads the title, the chapters and the text version of a film from its
  screenplay (`src/_data/films.js`).

## Make a film

```sh
cd scripts/promo-video
npm install && npx playwright install chromium   # once
node shoot.mjs lehrkraefte                       # the shoot: plays the take against https://lernapps.net
node render.mjs lehrkraefte                      # the film: _films/lehrkraefte.mp4 and its subtitles
node render.mjs lehrkraefte --site               # what the site shows: src/media/films/lehrkraefte.{webp,mp4,vtt,json}
./publish.sh                                     # uploads the videos to the release "promo-videos"
```

A film of one minute takes about one minute to shoot and about two minutes to render. You need Node.js 22 or newer,
`ffmpeg` and `curl`, and the font Inter for the intended look. Without it the film uses a font of your system.

Commit the still picture (`.webp`), the subtitles (`.vtt`) and the real times (`.json`: length and chapters, which the pages show). The picture of a film carries no subtitles: the page gives them as a track; `--captions` draws them into the picture for other places. The videos are **not** in the repository: every version
would stay in the git history. They live in the release `promo-videos`, a pre-release with a fixed tag. `npm run build`
fetches them from there (`fetch.mjs`). A film that is not published yet shows its still picture on the site.

## Before the shoot: plan and storyboard

```sh
node shoot.mjs lehrkraefte --plan       # when what happens, without a shoot
node shoot.mjs lehrkraefte --stills     # a storyboard: every scene shows its still picture
node render.mjs lehrkraefte --web       # the film as a web page: _films/lehrkraefte-web/index.html
node render.mjs lehrkraefte --still 6   # one picture of the film, second 6, as a PNG file
```

A storyboard needs no site and no network: each scene names a picture of the repository (`still`). The film marks
itself as "Storyboard". Use it to check the story, the texts and the times before anyone films.

## How it works

```text
screenplay ──▶ clock ──▶ shoot ──▶ footage ──▶ film page ──▶ render ──▶ video, web page, still picture
                           ▲                                   ▲
                 the site in a browser                 sound (speech clips)
```

1. **The screenplay** (`screenplays/<name>.mjs`) holds the whole story: the take and the texts of the title cards. The
   take is a list of beats in the order in which they happen. It gives no times.
2. **The clock** (`lib/schedule.mjs`) sets the times from the order of the beats and the length of every spoken
   sentence. Speech and actions run in two lanes: an action after a sentence starts with that sentence, and a scene
   starts when both lanes are done. So a film has no dead air, and a changed sentence moves everything after it.
3. **The shoot** (`shoot.mjs`) opens two browsers, a desktop (1280 × 800) and a phone (390 × 780), and plays the take
   in real time. Two cameras take screenshots as fast as they can and keep a picture only when it differs from the one
   before. The result is the footage: the pictures and `footage.json`, which says what happened when.
4. **The film page** (`film/`) draws the picture of any second from the footage: the windows, the headline of the
   scene, the subtitles, the mouse pointer and the title cards. Nothing on the page moves by itself, so the same second
   always gives the same picture.
5. **The render** (`render.mjs`) asks the film page for thirty pictures per second and encodes them with `ffmpeg`. It
   mixes the sound from the speech clips and writes the subtitles as WebVTT.

What is real and what is staged: the pages and everything that happens on them are real. The mouse pointer is drawn
later, at the places where the shoot clicked. The voice is synthetic.

## Write or change a screenplay

```js
export default {
  title: 'Eine Vertretungsstunde mit lernapps.net',   // the name of the film on the site
  lang: 'de',
  take: [
    { scene: 'finden', layout: 'desktop', kicker: 'Finden', title: 'In Minuten die [[passende App]].', sub: '…',
      still: { desktop: 'src/media/apps/textcheck-desktop.webp' } },
    { say: 'Du übernimmst morgen eine Klasse.' },      // the narrator
    { browse: '/apps/' },                               // open a page
    { click: 'Deutsch', hold: 1.2 },                    // click a link, a button or a text
    { fill: 'css=input[type=search]', text: 'Prozent' },
    { scroll: 'Aufgaben' },                             // to an element, or to a number of pixels
    { press: 'Enter' },
    { wait: 1 },
  ],
  film: {
    posterAt: 6,                                        // the second of the take that becomes the still picture
    intro: { hook: ['Vertretung in der 7b.', 'Morgen. [[Fachfremd]].'], say: [{ text: '…' }], tagline: '…' },
    outro: { claim: ['…'], say: [{ text: '…' }], label: 'Finde deine App auf', link: 'lernapps.net/apps' },
  },
};
```

- A scene has a `layout`: `desktop`, `phone` or `both`. An action runs on the first camera of the layout, or on the one
  it names with `on: 'phone'`.
- The `kicker` of a scene is also the name of its chapter (`chapter` gives another name).
- A word in `[[double brackets]]` gets the highlighter, as in the headings of the site.
- `gap`, `after` and `hold` on a beat change the pace at that place (see `lib/schedule.mjs`).
- A click is the visible name of a link or a button, a text on the page, or `css=` and a selector.
- `npm test` checks the form of every screenplay.

More than pages of the site:

- `layout: 'class'` is a classroom: the desktop as the projector and three tablets (camera `tablet`) that show the
  same shoot a moment apart.
- `places` names folders of the repository that the shoot serves, with the address the film shows:
  `places: { chat: { dir: 'scripts/promo-video/stage', label: 'Dein KI-Assistent' } }`, then `{ browse: 'chat:/chat.html' }`.
- `stage/chat.html` is the chat with an assistant: `{ chat: 'attach' | 'you' | 'sent' | 'agent' | 'step', text }`. `you` types a message into the field and sends it; `sent` puts it into the log at once, for a message that the app's button "Hilfe" passed on without typing.
- `{ list: 'css=select' }` shows the options of a select as a standing list (a screenshot does not catch a native open select); `{ pick: 'css=select', value }` picks one and closes the list.
- `{ fill: …, text: …, clear: true }` types over what a field holds.
- A sentence names its voice with `by: 'figure'`; without it the narrator speaks. Also in `intro.say` and `outro.say`.
- `film.note` is a quiet line at the bottom of the picture; a scene can set its own `note`.
- In `outro.say`, `cta: true` marks the sentence that brings the call to action and `next: true` the one that opens
  the outlook `outro.next: { kicker, title, hold }`, a card after the end.
- What a film must say and how it is made with the owner: the skill `.claude/skills/promo-video/`.

`PROMO_VIDEO_BASE` names the site to film. The default is `https://lernapps.net`. `local` films the site built in
`_site/`, which has the pages of this repository only (not the catalog and not the apps).

## The voice

The films have two voices of ElevenLabs (`screenplays/voices.mjs`): a narrator and a figure, each with its own settings. `say` there lists how a name is spoken ("lernapps.net"). The music (`music` there) is one file in `music/`, not in the repository: `publish.sh` puts it into the release, `node fetch.mjs --music` gets it. Every spoken sentence is one MP3 file in `voices/`,
named after its voice and its text. So a changed sentence gets a new clip, and an unchanged one is never made twice.
The clips are committed: nobody needs a key to make the films as they are.

```sh
node voices.mjs --list                    # what is there and what is missing; calls nobody
ELEVENLABS_API_KEY=... node voices.mjs    # makes the missing clips
```

The key needs the permission "Text to Speech" only. ElevenLabs refuses its free plan behind a proxy or VPN, for example
in a cloud session. A film with a missing clip is silent, and its times are guesses. It still has its subtitles.

| Variable | Default | Meaning |
|---|---|---|
| `PROMO_VIDEO_BASE` | `https://lernapps.net` | The site to film; `local` for `_site/` |
| `PROMO_VIDEO_DIR` | `_films` | Where the footage and the films go |
| `PROMO_VIDEO_JOBS` | number of CPUs minus one | Browser pages that render at the same time |
| `PROMO_VIDEO_CHROMIUM` | the browser of Playwright | Another Chromium to use |
| `PROMO_VIDEO_FETCH` | on | `0`: the build does not fetch the videos |
