// Reads a screenplay, checks its form and sets its times. This file needs no browser and no
// ffmpeg for a film without speech clips, so the site and the tests can use it.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { schedule } from './schedule.mjs';
import { clipOf } from './voice.mjs';

export const TOOL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const REPO = path.resolve(TOOL, '..', '..');

// The cameras of a shoot: a browser window on a desktop and one on a phone, in CSS pixels.
export const CAMERAS = {
  desktop: { width: 1280, height: 800, scale: 1.5 },
  phone: { width: 390, height: 780, scale: 2 },
  tablet: { width: 600, height: 800, scale: 2 }, // upright, as learners hold it in class
};
// Which cameras a layout shows. The first one is the camera of a beat that names none.
// "class" is a classroom: the desktop as the projector and the tablet three times, as the learners' devices.
export const LAYOUTS = { desktop: ['desktop'], phone: ['phone'], both: ['desktop', 'phone'], class: ['desktop', 'tablet'] };

// chat: what happens in the chat with an assistant (stage/chat.html): { chat: 'you' | 'sent' | 'agent' | 'step' | 'attach', text }.
const ACTIONS = ['browse', 'click', 'fill', 'scroll', 'press', 'chat', 'list', 'pick', 'play'];

// The names of all screenplays.
export function names() {
  return fs.readdirSync(path.join(TOOL, 'screenplays')).filter(f => f.endsWith('.mjs') && f !== 'voices.mjs').map(f => f.replace(/\.mjs$/, '')).sort();
}

// The mistakes in the form of a screenplay, as sentences. An empty list means it is fine.
export function problems(sp) {
  const out = [];
  if (!sp.title) out.push('the screenplay has no title');
  if (!Array.isArray(sp.take) || !sp.take.length) return [...out, 'the screenplay has no take'];
  if (!sp.take[0].scene) out.push('the take must start with a scene');
  const ids = new Set();
  let layout = null;
  sp.take.forEach((b, i) => {
    const where = `beat ${i + 1}`;
    const kinds = ['scene', 'say', 'wait', ...ACTIONS].filter(k => b[k] !== undefined);
    if (kinds.length !== 1) out.push(`${where} must be exactly one of scene, say, wait, ${ACTIONS.join(', ')}`);
    if (b.scene) {
      if (ids.has(b.scene)) out.push(`${where}: the scene "${b.scene}" is there twice`);
      ids.add(b.scene);
      if (!LAYOUTS[b.layout]) out.push(`${where}: the scene "${b.scene}" needs a layout: ${Object.keys(LAYOUTS).join(', ')}`);
      if (!b.kicker || !b.title) out.push(`${where}: the scene "${b.scene}" needs a kicker and a title`);
      layout = b.layout;
    }
    if (b.on && !(LAYOUTS[layout] || []).includes(b.on)) out.push(`${where}: the camera "${b.on}" is not in the layout "${layout}"`);
    if (b.fill && typeof b.text !== 'string') out.push(`${where}: fill needs a text`);
    if (b.chat && (!['you', 'sent', 'agent', 'step', 'attach'].includes(b.chat) || typeof b.text !== 'string')) out.push(`${where}: chat is you, sent, agent, step or attach, with a text`);
    if (typeof b.browse === 'string' && /^[a-z]+:/.test(b.browse) && !(sp.places || {})[b.browse.split(':')[0]]) out.push(`${where}: the place "${b.browse.split(':')[0]}" is not in places`);
  });
  const film = sp.film || {};
  if (!film.intro || !Array.isArray(film.intro.hook)) out.push('film.intro.hook is missing');
  if (!film.outro || !Array.isArray(film.outro.claim)) out.push('film.outro.claim is missing');
  return out;
}

// Loads a screenplay by name, with the voices of all films, and sets its times.
export async function load(name) {
  const file = path.join(TOOL, 'screenplays', `${name}.mjs`);
  if (!fs.existsSync(file)) throw new Error(`there is no screenplay "${name}"; see scripts/promo-video/screenplays/`);
  const sp = structuredClone((await import(pathToFileURL(file).href)).default);
  const voices = path.join(TOOL, 'screenplays', 'voices.mjs');
  sp.name = name;
  sp.voices = fs.existsSync(voices) ? (await import(pathToFileURL(voices).href)).default : null;
  // Who says what: a sentence with "by" belongs to that voice of voices.mjs, any other to the narrator.
  sp.speakers = {};
  for (const s of [...(sp.film?.intro?.say || []), ...(sp.film?.outro?.say || [])]) if (s.by) sp.speakers[s.text] = s.by;
  for (const b of sp.take || []) if (b.say && b.by) sp.speakers[b.say] = b.by;
  const bad = problems(sp);
  if (bad.length) throw new Error(`the screenplay "${name}" is not valid:\n- ${bad.join('\n- ')}`);
  return time(sp);
}

// Sets the times of the title cards and of the take. Each line of a title card starts when the
// one before has ended; the name of the site appears with the last line of the intro.
export function time(sp) {
  const len = text => clipOf(sp, text).seconds;
  const r = t => Math.round(t * 100) / 100;
  const intro = sp.film.intro;
  let t = 0.4;
  const said = intro.say || [];
  said.forEach((s, i) => {
    if (i === said.length - 1 && said.length > 1) intro.brandAt = r(t - 0.3);
    s.at = r(t);
    s.dur = r(len(s.text));
    t += s.dur + 0.45;
  });
  intro.hookStep = intro.hookStep ?? 1.1;
  if (intro.brandAt === undefined) intro.brandAt = r(Math.max(t - 0.3, 0.4 + intro.hook.length * intro.hookStep + 0.8));
  intro.seconds = r(Math.max(t + 0.4, intro.brandAt + 2.2));
  const outro = sp.film.outro;
  t = 0.5;
  // The sentence with ctaAt: true brings the call to action (without one: the second sentence). A sentence with
  // next: true opens the outlook after the end of the film (outro.next: a card of its own, after a pause).
  const cta = Math.max(1, (outro.say || []).findIndex(s => s.cta));
  (outro.say || []).forEach((s, i) => {
    if (s.next) {
      t += 1.3;
      outro.nextAt = r(t - 0.5);
    }
    if (i === cta) outro.ctaAt = r(t - 0.3);
    s.at = r(t);
    s.dur = r(len(s.text));
    t += s.dur + 0.5;
  });
  outro.ctaAt = outro.ctaAt ?? 2.4;
  outro.seconds = r(Math.max(t + 1.4, outro.ctaAt + 3) + (outro.nextAt !== undefined ? (outro.next?.hold ?? 4) : 0));
  sp.takeSeconds = schedule(sp.take, len);
  sp.seconds = r(intro.seconds + sp.takeSeconds + outro.seconds);
  // When the outlook on the next film begins, in the seconds of the film: the site shows its link from then on.
  if (outro.nextAt !== undefined) sp.nextAt = r(intro.seconds + sp.takeSeconds + outro.nextAt);
  return sp;
}

// The chapters of a film: one per scene, with its planned time in the film.
export function chapters(sp) {
  return sp.take.filter(b => b.scene).map(b => ({ id: b.scene, t: Math.round(sp.film.intro.seconds + b.at), label: b.chapter || b.kicker, title: b.title }));
}

// The text version of a film: what the narrator says, scene by scene.
export function transcript(sp) {
  const parts = [{ title: null, lines: (sp.film.intro.say || []).map(s => s.text) }];
  for (const b of sp.take) {
    if (b.scene) parts.push({ title: b.title, lines: [] });
    if (b.say) parts[parts.length - 1].lines.push(b.say);
  }
  parts.push({ title: null, lines: (sp.film.outro.say || []).map(s => s.text) });
  return parts.filter(p => p.lines.length);
}

// Where the files of a film are.
export function paths(name) {
  const root = path.resolve(process.env.PROMO_VIDEO_DIR || path.join(REPO, '_films'));
  const out = path.join(root, name);
  return { root, out, footage: path.join(out, 'footage'), video: path.join(root, `${name}.mp4`), web: path.join(root, `${name}-web`), media: path.join(REPO, 'src', 'media', 'films') };
}

// Playwright finds its own browser. PROMO_VIDEO_CHROMIUM names another one.
export function launchOptions() {
  const exe = process.env.PROMO_VIDEO_CHROMIUM;
  return exe ? { executablePath: exe, args: ['--no-sandbox'] } : {};
}

// The screenplay that a command works on: the first argument that is not a flag.
export function argName() {
  const name = process.argv.slice(2).find(a => /^[a-z][a-z0-9-]*$/.test(a));
  if (!name) {
    console.error(`name a screenplay: ${names().join(', ') || '(there is none yet)'}`);
    process.exit(2);
  }
  return name;
}
