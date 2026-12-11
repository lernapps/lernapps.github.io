// The subtitles of the films in other languages: reads src/media/films/<name>.vtt (written by "render.mjs --site",
// in the language of the film) and subtitles/<lang>.mjs, and writes src/media/films/<name>.<lang>.vtt
// with the same times.
//   node subtitles.mjs            all films, all languages
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TOOL = path.dirname(fileURLToPath(import.meta.url));
const MEDIA = path.join(TOOL, '../../src/media/films');

// The cues of a WebVTT text with every sentence replaced by its translation. Throws on a sentence without one.
export function translate(vtt, lines) {
  return vtt.split('\n').map((line) => {
    if (!line || line === 'WEBVTT' || line.includes('-->')) return line;
    if (!lines[line]) throw new Error(`no translation for: ${line}`);
    return lines[line];
  }).join('\n');
}

export async function write() {
  const written = [];
  for (const file of fs.readdirSync(path.join(TOOL, 'subtitles')).filter(f => /^[a-z]+\.mjs$/.test(f))) {
    const lang = file.split('.')[0];
    const lines = (await import(path.join(TOOL, 'subtitles', file))).default;
    for (const vtt of fs.readdirSync(MEDIA).filter(f => /^[^.]+\.vtt$/.test(f))) {
      const out = path.join(MEDIA, vtt.replace(/\.vtt$/, `.${lang}.vtt`));
      fs.writeFileSync(out, translate(fs.readFileSync(path.join(MEDIA, vtt), 'utf8'), lines));
      written.push(out);
    }
  }
  return written;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) for (const f of await write()) console.log(`subtitles: ${f}`);
