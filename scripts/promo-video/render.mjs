// The render: draws the film picture by picture from the footage of the shoot and encodes it
// with ffmpeg. Several browser pages draw parts of the film at the same time.
//
//   node render.mjs <screenplay>                 the whole film: _films/<name>.mp4 and <name>.vtt
//   node render.mjs <screenplay> --captions      the film with the subtitles drawn into the picture
//   node render.mjs <screenplay> --still 12,40   single pictures, as PNG files, to check the look
//   node render.mjs <screenplay> --web           the film as a web page that plays in a browser
//   node render.mjs <screenplay> --sound         a new mix of the sound for the video that is there
//   node render.mjs <screenplay> --site          what the site shows: the still picture in
//                                                src/media/films/ and, if the film is rendered, a
//                                                smaller copy of the video and its subtitles
import { write as writeSubtitles } from './subtitles.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { load, paths, argName, launchOptions, chapters, TOOL } from './lib/screenplay.mjs';
import * as voice from './lib/voice.mjs';

const name = argName();
const sp = await load(name);
const P = paths(name);
const FPS = sp.film.fps || 30;
const has = flag => process.argv.includes(flag);
const ff = args => execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });

if (!fs.existsSync(path.join(P.footage, 'footage.json'))) {
  console.error(`render: no footage in ${P.footage}; run the shoot first`);
  process.exit(1);
}
const footage = JSON.parse(fs.readFileSync(path.join(P.footage, 'footage.json'), 'utf8'));

// The texts of the film. They come from the screenplay, not from the footage: after a change of
// a headline, render again; a new shoot is not needed.
function data(dir, sound = null) {
  const scenes = {};
  for (const b of sp.take) if (b.scene) scenes[b.scene] = { kicker: b.kicker, title: b.title, sub: b.sub, note: b.note };
  return { title: sp.title, lang: sp.lang || 'de', film: sp.film, scenes, footage, dir, sound };
}

async function openFilm(browser) {
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto(pathToFileURL(path.join(TOOL, 'film', 'film.html')).href);
  const duration = await page.evaluate(d => window.film.init(d), data(pathToFileURL(P.footage).href));
  await page.evaluate(() => document.fonts.ready.then(() => true));
  // Subtitles are a track of the player on the site (the .vtt file). --captions draws them into the picture too,
  // for a film that is shown where no track can be given.
  if (!has('--captions')) await page.evaluate(() => document.body.classList.add('nocaption'));
  return { page, duration };
}
const chromium = () => createRequire(import.meta.url)('playwright').chromium.launch(launchOptions());

// poster: without subtitles, progress and the mark of a storyboard, for the still picture of the site.
async function stills(times, poster = false) {
  const browser = await chromium();
  const { page } = await openFilm(browser);
  if (poster) await page.evaluate(() => document.body.classList.add('poster'));
  const files = [];
  for (const t of times) {
    await page.evaluate(x => window.film.seek(x), Number(t));
    const file = path.join(P.out, `still-${t}.png`);
    await page.screenshot({ path: file });
    files.push(file);
  }
  await browser.close();
  return files;
}

// Draws the frames first..last-1 and writes them as one video file.
async function renderPart(browser, first, last, file, onFrame) {
  const { page } = await openFilm(browser);
  const enc = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS), file], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((resolve, reject) => enc.on('close', code => (code === 0 ? resolve() : reject(new Error(`ffmpeg ended with ${code}`)))));
  for (let i = first; i < last; i++) {
    await page.evaluate(t => window.film.seek(t), i / FPS);
    const jpeg = await page.screenshot({ type: 'jpeg', quality: 96 });
    if (!enc.stdin.write(jpeg)) await new Promise(r => enc.stdin.once('drain', r));
    onFrame();
  }
  enc.stdin.end();
  await done;
  await page.context().close();
}

if (has('--still')) {
  for (const f of await stills(process.argv[process.argv.indexOf('--still') + 1].split(','))) console.log(f);
} else if (has('--web')) {
  // The film as a folder for a web server or for a double click: the page, the footage and
  // data.js, which starts the player. No video file, no render.
  fs.rmSync(P.web, { recursive: true, force: true });
  fs.mkdirSync(path.join(P.web, 'footage'), { recursive: true });
  for (const f of ['film.css', 'film.js']) fs.copyFileSync(path.join(TOOL, 'film', f), path.join(P.web, f));
  fs.copyFileSync(path.join(TOOL, 'film', 'film.html'), path.join(P.web, 'index.html'));
  for (const f of new Set(Object.values(footage.cameras).flatMap(c => c.frames.map(x => x.f)))) fs.copyFileSync(path.join(P.footage, f), path.join(P.web, 'footage', f));
  const sound = voice.mix(voice.spoken(sp, footage), path.join(P.web, 'sound.m4a'), sp.voices && sp.voices.music);
  fs.writeFileSync(path.join(P.web, 'data.js'), `window.film.play(${JSON.stringify(data('footage', sound ? 'sound.m4a' : null))});\n`);
  console.log(`render: ${path.join(P.web, 'index.html')}${sound ? '' : ' (silent: speech clips are missing)'}`);
} else if (has('--site')) {
  // The still picture of the film is committed, so the site shows it before the film exists.
  fs.mkdirSync(P.media, { recursive: true });
  const [png] = await stills([sp.film.intro.seconds + (sp.film.posterAt ?? 3)], true);
  ff(['-i', png, '-vf', 'scale=1280:-2', '-c:v', 'libwebp', '-quality', '80', path.join(P.media, `${name}.webp`)]);
  fs.rmSync(png);
  console.log(`render: ${path.join(P.media, `${name}.webp`)}`);
  if (fs.existsSync(P.video) && !footage.stills) {
    const copy = path.join(P.media, `${name}.mp4`);
    ff(['-i', P.video, '-vf', 'scale=1280:-2', '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', copy]);
    fs.writeFileSync(path.join(P.media, `${name}.vtt`), voice.vtt(voice.spoken(sp, footage)));
    await writeSubtitles(); // the same in other languages (subtitles/<lang>.mjs)
    // The real times of the film, for the pages: the build of the site then needs neither the clips nor ffprobe.
    const seconds = Math.round(Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', copy]).toString()));
    const real = { seconds, chapters: Object.fromEntries(chapters(sp).map(c => [c.id, c.t])), ...(sp.nextAt !== undefined ? { nextAt: sp.nextAt } : {}) };
    fs.writeFileSync(path.join(P.media, `${name}.json`), JSON.stringify(real, null, 2) + '\n');
    console.log(`render: ${copy} (${(fs.statSync(copy).size / 1e6).toFixed(1)} MB) and its subtitles; "publish.sh" uploads the video`);
  } else {
    console.log(footage.stills ? 'render: the footage is a storyboard, so the site gets the still picture only' : `render: there is no ${P.video} yet, so the site gets the still picture only`);
  }
} else if (has('--sound')) {
  // A new mix for the video that is there: the pictures stay as they are.
  if (!fs.existsSync(P.video)) {
    console.error(`render: there is no ${P.video} yet; render the film first`);
    process.exit(1);
  }
  const soundFile = path.join(P.out, 'sound.m4a');
  const pictures = path.join(P.out, 'pictures.mp4');
  if (!voice.mix(voice.spoken(sp, footage), soundFile, sp.voices && sp.voices.music)) {
    console.log('render: nothing to hear');
  } else {
    ff(['-i', P.video, '-an', '-c', 'copy', pictures]);
    ff(['-i', pictures, '-i', soundFile, '-c', 'copy', '-movflags', '+faststart', P.video]);
    fs.rmSync(pictures);
    console.log(`render: ${P.video} with a new mix`);
  }
} else {
  const browser = await chromium();
  const { page, duration } = await openFilm(browser);
  await page.context().close();
  const frames = Math.ceil(duration * FPS);
  const jobs = Math.max(1, Math.min(Number(process.env.PROMO_VIDEO_JOBS) || os.cpus().length - 1, 6));
  console.log(`render: ${duration.toFixed(1)} seconds, ${frames} pictures, ${jobs} at a time`);
  let drawn = 0;
  const started = Date.now();
  const tick = () => {
    drawn++;
    if (drawn % 300 === 0 || drawn === frames) console.log(`render: ${drawn} of ${frames} (${((Date.now() - started) / 1000).toFixed(0)} s)`);
  };
  const parts = [];
  const work = [];
  for (let j = 0; j < jobs; j++) {
    const file = path.join(P.out, `part-${j}.mp4`);
    parts.push(file);
    work.push(renderPart(browser, Math.floor((frames * j) / jobs), Math.floor((frames * (j + 1)) / jobs), file, tick));
  }
  await Promise.all(work);
  await browser.close();
  const list = path.join(P.out, 'parts.txt');
  fs.writeFileSync(list, parts.map(f => `file '${f}'\n`).join(''));
  // The sound: the narrator, mixed at the times of the take. Without speech clips the film is silent.
  const said = voice.spoken(sp, footage);
  const soundFile = path.join(P.out, 'sound.m4a');
  const sound = voice.mix(said, soundFile, sp.voices && sp.voices.music);
  ff(['-f', 'concat', '-safe', '0', '-i', list, ...(sound ? ['-i', soundFile] : []), '-c', 'copy', '-movflags', '+faststart', P.video]);
  for (const f of [...parts, list]) fs.rmSync(f);
  fs.writeFileSync(P.video.replace(/\.mp4$/, '.vtt'), voice.vtt(said));
  console.log(sound ? 'render: with sound' : 'render: silent, because speech clips are missing ("node voices.mjs" makes them)');
  console.log(`render: ${P.video}`);
}
