// The films of the site, read from their screenplays (scripts/promo-video/screenplays/): one source for the film and
// for the page that shows it. Per film: title, language, length, chapters (one per scene) and the text version (what
// the narrator says). "video" and "vtt" are set when the files are in src/media/films/: the video comes from the
// release "promo-videos" (scripts/promo-video/fetch.mjs, not in git), the subtitles are committed. Without a video a
// page shows the still picture and says that the film follows.
// After a render, "render.mjs --site" writes <name>.json with the real times; until then the times are the plan.
import fs from "node:fs";
import { names, load, chapters, transcript } from "../../scripts/promo-video/lib/screenplay.mjs";

const media = new URL("../media/films/", import.meta.url);
const has = (file) => fs.existsSync(new URL(file, media));
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.round(s) % 60).padStart(2, "0")}`;
const plain = (s) => s.replace(/\[\[(.+?)\]\]/g, "$1");

export default async function () {
  const films = {};
  for (const name of names()) {
    const sp = await load(name);
    const real = has(`${name}.json`) ? JSON.parse(fs.readFileSync(new URL(`${name}.json`, media), "utf8")) : {};
    const seconds = real.seconds ?? sp.seconds;
    films[name] = {
      name,
      title: sp.title,
      page: sp.page,
      // The film that this one announces at its end (outro.next.film) and the second from which the page links it.
      next: sp.film.outro.next?.film || null,
      nextAt: Math.floor(real.nextAt ?? sp.nextAt ?? seconds),
      lang: sp.lang || "de",
      seconds,
      length: clock(seconds),
      poster: `/media/films/${name}.webp`,
      video: has(`${name}.mp4`) ? `/media/films/${name}.mp4` : null,
      vtt: has(`${name}.vtt`) ? `/media/films/${name}.vtt` : null,
      // Subtitles in other languages (scripts/promo-video/subtitles.mjs): language → file.
      subs: Object.fromEntries(fs.readdirSync(media).filter((f) => f.startsWith(`${name}.`) && /^[^.]+\.[a-z]+\.vtt$/.test(f)).map((f) => [f.split(".")[1], `/media/films/${f}`])),
      chapters: chapters(sp).map((c) => {
        const t = real.chapters?.[c.id] ?? c.t;
        return { id: c.id, t, time: clock(t), label: c.label, title: plain(c.title) };
      }),
      transcript: transcript(sp).map((p) => ({ title: p.title && plain(p.title), text: p.lines.join(" ") })),
    };
  }
  return films;
}
