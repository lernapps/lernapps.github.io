// The sound of a film: its voices, as speech clips. A film has a narrator and can have a figure who tells her own
// story (a sentence names its voice with "by"; without it the narrator speaks). A clip is an MP3 file in voices/, named
// after its voice and its text, so a changed sentence gets a new clip and an unchanged one is
// never made twice. voices.mjs makes the clips with ElevenLabs. The shoot and the render only
// read them: without clips, the film is silent and shows its text as subtitles only.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const TOOL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DIR = path.join(TOOL, 'voices');

// What the voice gets for a sentence: the text with the spellings of voices.mjs ("say"), so that a name is spoken
// as people say it. The film and its subtitles keep the text as written.
export function spokenText(sp, text) {
  return (sp.voices.say || []).reduce((t, [written, spoken]) => t.split(written).join(spoken), text);
}

// The voice of a sentence: sp.speakers (set when the screenplay is loaded) knows who says what.
export function voiceOf(sp, text) {
  const key = (sp.speakers || {})[text] || 'narrator';
  if (!sp.voices[key]) throw new Error(`screenplays/voices.mjs has no voice "${key}"`);
  return sp.voices[key];
}

function fileOf(sp, text) {
  const v = voiceOf(sp, text);
  const hash = crypto.createHash('sha1').update(`${sp.voices.model}\n${v.id}\n${JSON.stringify(sp.voices.settings || null)}\n${spokenText(sp, text)}`).digest('hex').slice(0, 12);
  return path.join(DIR, `${v.name.toLowerCase()}-${hash}.mp3`);
}

// Every sentence that a film speaks: [{text, file}].
export function lines(sp) {
  if (!sp.voices || !sp.voices.narrator) throw new Error('screenplays/voices.mjs names no narrator');
  const texts = [...(sp.film.intro.say || []).map(s => s.text), ...sp.take.filter(b => b.say).map(b => b.say), ...(sp.film.outro.say || []).map(s => s.text)];
  return texts.map(text => ({ text, file: fileOf(sp, text) }));
}

// The length of a clip. Without ffprobe (the build of the site on a machine without ffmpeg) it is null, and the
// caller takes a guess.
export function seconds(file) {
  try {
    return Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim());
  } catch {
    return null;
  }
}

// A guess for a sentence without a clip, on the long side, so that a plan made without clips
// still holds with them.
export const guess = text => Math.max(1.2, 0.5 + 0.075 * text.length);

// The clip of a sentence: {file, seconds, real}. Without a clip, file is null and seconds a guess.
export function clipOf(sp, text) {
  if (sp.voices && sp.voices.narrator) {
    const file = fileOf(sp, text);
    if (fs.existsSync(file)) {
      const s = seconds(file);
      return { file, seconds: s ?? guess(text), real: s !== null };
    }
  }
  return { file: null, seconds: guess(text), real: false };
}

// True when every sentence of the film has its clip.
export const complete = sp => Boolean(sp.voices && sp.voices.narrator) && lines(sp).every(l => fs.existsSync(l.file));

// What the film says when: [{t, dur, text, file}] in the time of the film. footage.narration has
// the real times of the take.
export function spoken(sp, footage) {
  const intro = sp.film.intro.seconds;
  const out = [];
  const add = (t, text) => {
    const c = clipOf(sp, text);
    out.push({ t: Math.round(t * 100) / 100, dur: Math.round(c.seconds * 100) / 100, text, file: c.file });
  };
  for (const s of sp.film.intro.say || []) add(s.at, s.text);
  for (const n of footage.narration || []) add(intro + n.t, n.text);
  for (const s of sp.film.outro.say || []) add(intro + footage.duration + s.at, s.text);
  return { said: out.sort((a, b) => a.t - b.t), duration: intro + footage.duration + sp.film.outro.seconds };
}

// The subtitles of a film as WebVTT. A cue ends when the next one starts at the latest.
export function vtt({ said, duration }) {
  const stamp = t => {
    const ms = Math.round(t * 1000);
    const p = (n, l = 2) => String(n).padStart(l, '0');
    return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)}.${p(ms % 1000, 3)}`;
  };
  const cues = said.map((s, i) => {
    const end = Math.min(s.t + s.dur + 0.4, i + 1 < said.length ? said[i + 1].t : duration);
    return `${stamp(s.t)} --> ${stamp(end)}\n${s.text}`;
  });
  return `WEBVTT\n\n${cues.join('\n\n')}\n`;
}

// Mixes the clips into one sound file as long as the film, over the music of the screenplay if
// it has one. The music plays for the whole film, fades in and out, and steps back while the
// narrator speaks. Returns false when there is nothing to hear.
export function mix({ said, duration }, file, music) {
  const plan = said.filter(s => s.file);
  const bed = music && fs.existsSync(path.join(TOOL, music.file)) ? path.join(TOOL, music.file) : null;
  if (!plan.length && !bed) return false;
  const D = duration.toFixed(3);
  const args = ['-loglevel', 'error', '-y'];
  for (const p of plan) args.push('-i', p.file);
  if (bed) args.push('-stream_loop', '-1', '-i', bed);
  const chains = plan.map((p, i) => `[${i}:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${Math.round(p.t * 1000)}:all=1[a${i}]`);
  chains.push(`anullsrc=r=48000:cl=stereo,atrim=0:${D}[base]`);
  chains.push(`[base]${plan.map((p, i) => `[a${i}]`).join('')}amix=inputs=${plan.length + 1}:normalize=0,atrim=0:${D}[speech]`);
  if (bed) {
    const out = Math.max(0, duration - music.fadeOut).toFixed(3);
    chains.push('[speech]asplit=2[say][key]');
    chains.push(`[${plan.length}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:${D},volume=${music.level},afade=t=in:d=${music.fadeIn},afade=t=out:st=${out}:d=${music.fadeOut}[bed]`);
    chains.push(`[bed][key]sidechaincompress=threshold=${music.duck.threshold}:ratio=${music.duck.ratio}:attack=${music.duck.attack}:release=${music.duck.release}[under]`);
    chains.push(`[say][under]amix=inputs=2:normalize=0,atrim=0:${D}[out]`);
  } else {
    chains.push('[speech]anull[out]');
  }
  execFileSync('ffmpeg', [...args, '-filter_complex', chains.join(';'), '-map', '[out]', '-c:a', 'aac', '-b:a', '192k', file], { stdio: 'inherit' });
  return true;
}
