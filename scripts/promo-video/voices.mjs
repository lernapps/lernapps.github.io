// Makes the speech clips of the films with ElevenLabs: one MP3 file per sentence in voices/.
// It makes only the clips that are missing, so run it again after a change of a text.
//
//   ELEVENLABS_API_KEY=... node voices.mjs              every film
//   ELEVENLABS_API_KEY=... node voices.mjs lehrkraefte  one film
//   node voices.mjs --list                              what is there and what is missing; calls nobody
//
// The key needs the permission "Text to Speech" and nothing else. Without ELEVENLABS_API_KEY the
// call goes out without a key: that works where a network proxy adds it.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { load, names } from './lib/screenplay.mjs';
import { DIR, lines, seconds, spokenText, voiceOf } from './lib/voice.mjs';

const asked = process.argv.slice(2).filter(a => !a.startsWith('-'));
const listOnly = process.argv.includes('--list');
fs.mkdirSync(DIR, { recursive: true });
let made = 0;
let missing = 0;
let chars = 0;
for (const film of asked.length ? asked : names()) {
  const sp = await load(film);
  for (const l of lines(sp)) {
    if (fs.existsSync(l.file)) {
      if (listOnly) console.log(`${film}  ${seconds(l.file).toFixed(1).padStart(5)} s  ${l.text}`);
      continue;
    }
    missing++;
    chars += l.text.length;
    if (listOnly) {
      console.log(`${film}  missing  ${l.text}`);
      continue;
    }
    const body = JSON.stringify({ text: spokenText(sp, l.text), model_id: sp.voices.model, voice_settings: voiceOf(sp, l.text).settings || { stability: 0.5, similarity_boost: 0.75 } });
    const tmp = `${l.file}.part`;
    const code = execFileSync('curl', [
      '-sS', '-m', '120', '-o', tmp, '-w', '%{http_code}', '-X', 'POST',
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceOf(sp, l.text).id}?output_format=mp3_44100_128`,
      '-H', `xi-api-key: ${process.env.ELEVENLABS_API_KEY || 'proxy-injected'}`,
      '-H', 'Content-Type: application/json', '-d', body,
    ]).toString();
    if (code !== '200') {
      const answer = fs.readFileSync(tmp, 'utf8').slice(0, 600);
      fs.rmSync(tmp);
      console.error(`voices: ElevenLabs answered ${code} for "${l.text}":\n${answer}`);
      process.exit(1);
    }
    fs.renameSync(tmp, l.file);
    made++;
    console.log(`voices: ${seconds(l.file).toFixed(1)} s: ${l.text}`);
  }
}
if (listOnly) console.log(`voices: ${missing} clips are missing (${chars} characters)`);
else console.log(`voices: made ${made} clips in ${DIR}`);
