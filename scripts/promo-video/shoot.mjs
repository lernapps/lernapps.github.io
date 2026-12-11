// The shoot: plays the take of a screenplay in real time against the site and films it. The
// result is the footage: screenshots of two "cameras" (a desktop browser and a phone) with their
// times, and footage.json with what happened when.
//
//   node shoot.mjs <screenplay>            the shoot
//   node shoot.mjs <screenplay> --plan     the times of the take, without a shoot
//   node shoot.mjs <screenplay> --stills   footage from the still pictures of the scenes, without
//                                          a browser session: a storyboard of the film
//
// PROMO_VIDEO_BASE is the site to film: https://lernapps.net by default, or "local" for the
// site built in _site/ (npm run build), which has the pages of this repository only.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { load, paths, argName, launchOptions, CAMERAS, LAYOUTS, REPO } from './lib/screenplay.mjs';
import { CPS, CHAT_CPS } from './lib/schedule.mjs';
import { clipOf, complete } from './lib/voice.mjs';

const name = argName();
const sp = await load(name);
const P = paths(name);

function fail(msg) {
  console.error(`shoot: ${msg}`);
  process.exit(1);
}

if (process.argv.includes('--plan')) {
  for (const b of sp.take) {
    const what = b.scene ? `── ${b.kicker}: ${b.title}` : b.say ? `   „${b.say}“` : `   ${JSON.stringify(Object.fromEntries(Object.entries(b).filter(([k]) => k !== 'at')))}`;
    console.log(`${b.at.toFixed(1).padStart(6)}  ${what}`);
  }
  console.log(`plan: intro ${sp.film.intro.seconds} s, take ${sp.takeSeconds} s, outro ${sp.film.outro.seconds} s: ${sp.seconds} s; ${complete(sp) ? 'with the real lengths of the speech clips' : 'with guessed lengths ("node voices.mjs" makes the speech clips)'}`);
  process.exit(0);
}

// The site to film. "local" serves _site/ from this computer.
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.json': 'application/json', '.txt': 'text/plain', '.ico': 'image/x-icon', '.vtt': 'text/vtt' };
async function site() {
  const base = process.env.PROMO_VIDEO_BASE || 'https://lernapps.net';
  if (base !== 'local') return { base: base.replace(/\/$/, ''), close() {} };
  const root = path.join(REPO, '_site');
  if (!fs.existsSync(root)) fail('there is no _site/; run "npm run build" first');
  const server = http.createServer((req, res) => {
    let file = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!file.startsWith(root)) return res.writeHead(403).end();
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) return res.writeHead(404).end('not found');
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  return { base: `http://127.0.0.1:${server.address().port}`, close: () => server.close() };
}

// The places of a screenplay besides the site: a folder of the repository that the shoot serves, with the address the
// film shows for it. places: { chat: { dir: 'scripts/promo-video/stage', label: 'KI-Assistent' } }; a beat browses
// "chat:/chat.html".
const placeServers = {};
async function place(id) {
  if (placeServers[id]) return placeServers[id];
  const root = path.join(REPO, sp.places[id].dir);
  if (!fs.existsSync(root)) fail(`the folder ${sp.places[id].dir} of the place "${id}" is missing`);
  const server = http.createServer((req, res) => {
    let file = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!file.startsWith(root)) return res.writeHead(403).end();
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) return res.writeHead(404).end('not found');
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  return (placeServers[id] = { base: `http://127.0.0.1:${server.address().port}`, label: sp.places[id].label, server });
}
// The address of a browse beat and what the film shows as its address.
async function address(browse) {
  const m = /^([a-z]+):(.*)$/.exec(browse);
  if (!m) return { url: S.base + browse, label: null };
  const p = await place(m[1]);
  return { url: p.base + m[2], label: p.label };
}

fs.rmSync(P.footage, { recursive: true, force: true });
fs.mkdirSync(P.footage, { recursive: true });
const footage = {
  base: null, stills: false, scenes: [], narration: [], clicks: [], urls: [], loads: [],
  cameras: Object.fromEntries(Object.entries(CAMERAS).map(([cam, c]) => [cam, { width: c.width, height: c.height, frames: [] }])),
  duration: 0,
};
const used = new Set(sp.take.filter(b => b.scene).flatMap(b => LAYOUTS[b.layout]));
for (const cam of Object.keys(footage.cameras)) if (!used.has(cam)) delete footage.cameras[cam];
const narrate = () => { for (const b of sp.take) if (b.say) footage.narration.push({ t: b.at, dur: Math.round(clipOf(sp, b.say).seconds * 100) / 100, text: b.say }); };

if (process.argv.includes('--stills')) {
  // A storyboard: every scene shows its still pictures (scene.still = {desktop, phone}: a file of
  // the repository). The times are the plan. No page is opened, so this works without the site.
  footage.stills = true;
  for (const b of sp.take) {
    if (!b.scene) continue;
    footage.scenes.push({ t: b.at, id: b.scene, layout: b.layout });
    for (const cam of LAYOUTS[b.layout]) {
      const src = b.still && b.still[cam];
      if (!src) fail(`the scene "${b.scene}" has no still picture for the camera ${cam}`);
      const from = path.join(REPO, src);
      if (!fs.existsSync(from)) fail(`the still picture ${src} of the scene "${b.scene}" is missing`);
      const f = `${cam}-${b.scene}.jpg`;
      const c = CAMERAS[cam];
      // Fit the picture to the camera: full width, cut at the bottom.
      execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', from, '-vf', `scale=${c.width * c.scale}:-2,crop=${c.width * c.scale}:min(ih\\,${c.height * c.scale}):0:0,pad=${c.width * c.scale}:${c.height * c.scale}:0:0:white`, '-q:v', '3', path.join(P.footage, f)]);
      footage.cameras[cam].frames.push({ t: b.at, f });
      if (b.url) footage.urls.push({ t: b.at, cam, url: b.url });
    }
  }
  narrate();
  footage.duration = sp.takeSeconds;
  fs.writeFileSync(path.join(P.footage, 'footage.json'), JSON.stringify(footage, null, 1));
  console.log(`shoot: a storyboard of ${footage.scenes.length} scenes in ${P.footage}`);
  process.exit(0);
}

const { chromium } = createRequire(import.meta.url)('playwright');
const S = await site();
footage.base = S.base;
const browser = await chromium.launch(launchOptions());
const pages = {};
for (const cam of Object.keys(footage.cameras)) {
  const c = CAMERAS[cam];
  const context = await browser.newContext({
    viewport: { width: c.width, height: c.height }, deviceScaleFactor: c.scale, locale: sp.lang === 'en' ? 'en-GB' : 'de-DE',
    colorScheme: 'light', reducedMotion: 'no-preference', permissions: ['clipboard-read', 'clipboard-write'], // the button "Hilfe" copies text ...(cam !== 'desktop' ? { isMobile: true, hasTouch: true } : {}),
  });
  pages[cam] = await context.newPage();
  // The button "Hilfe" opens the assistant's site in a new tab. The film never shows it: close it at once.
  context.on('page', p => p.close().catch(() => {}));
  await pages[cam].setContent('<body style="background:#fff"></body>');
}

let t0 = 0;
let running = true;
const now = () => (Date.now() - t0) / 1000;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async at => { const ms = (at - now()) * 1000; if (ms > 0) await sleep(ms); };

// A camera takes screenshots as fast as it can and keeps one only when the picture changed.
const last = {};
let count = 0;
async function snap(cam) {
  const t = now();
  const jpeg = await pages[cam].screenshot({ type: 'jpeg', quality: 90, animations: 'allow', caret: 'initial', timeout: 3000 });
  const hash = crypto.createHash('sha1').update(jpeg).digest('hex');
  if (hash === last[cam]) return;
  last[cam] = hash;
  const f = `${cam}-${String(count++).padStart(5, '0')}.jpg`;
  fs.writeFileSync(path.join(P.footage, f), jpeg);
  footage.cameras[cam].frames.push({ t: Number(Math.max(0, t).toFixed(3)), f });
}
const missed = {};
const shot = {}; // the screenshot that a camera is taking
const paused = {};
async function camera(cam) {
  while (running) {
    if (!paused[cam]) {
      shot[cam] = snap(cam).catch(() => { missed[cam] = (missed[cam] || 0) + 1; });
      await shot[cam];
    }
    await sleep(20);
  }
}
// A screenshot that is under way when the page changes never ends. So a camera stops for the
// moment in which its page may load another one.
// The film shows a page that loads for longer than a blink as loading (footage.loads).
async function loading(cam, act) {
  paused[cam] = true;
  await shot[cam];
  const from = now();
  try { return await act(); } finally {
    paused[cam] = false;
    if (now() - from > 0.25) footage.loads.push({ cam, t0: Number(from.toFixed(3)), t1: Number((now() + 0.15).toFixed(3)) });
  }
}
const shown = url => url.replace(/^https?:\/\//, '').replace(/^127\.0\.0\.1:\d+/, 'lernapps.net').replace(/[?#].*$/, '');

// What a click or a field means: "css=..." is a selector, anything else the visible name of a
// link or a button, or else a text on the page, or else the label of a field.
async function find(page, what) {
  if (what.startsWith('css=')) return page.locator(what.slice(4)).first();
  for (const role of ['link', 'button', 'tab']) {
    const byRole = page.getByRole(role, { name: what, exact: true }).first();
    if (await byRole.count()) return byRole;
  }
  // A text comes before a radio button or a checkbox: their input is often hidden behind its label.
  const byText = page.getByText(what, { exact: true }).first();
  if (await byText.count()) return byText;
  return page.getByLabel(what, { exact: true }).first();
}

console.log(`shoot: ${name} against ${S.base}, ${sp.takeSeconds} seconds; ${complete(sp) ? 'with speech clips' : 'without speech clips, so the times of the speech are guesses'}`);
let layout = null;
let late = 0;
const labels = {}; // the address the film shows for a camera that is at a place of the screenplay
t0 = Date.now();
const cams = Object.keys(pages).map(camera);
for (const b of sp.take) {
  await until(b.at);
  if (!b.scene && !b.say && !b.wait && now() - b.at > 0.6) {
    late++;
    console.log(`shoot: the beat at ${b.at} started ${(now() - b.at).toFixed(1)} s late`);
  }
  const cam = b.on || (layout && LAYOUTS[layout][0]);
  const page = pages[cam];
  try {
    if (b.scene) {
      layout = b.layout;
      footage.scenes.push({ t: Number(now().toFixed(3)), id: b.scene, layout });
    } else if (b.browse) {
      const to = await address(b.browse);
      await loading(cam, () => page.goto(to.url, { waitUntil: 'load', timeout: 20000 }));
      footage.urls.push({ t: now(), cam, url: to.label || shown(page.url()) });
      labels[cam] = to.label;
    } else if (b.click) {
      const target = await find(page, b.click);
      await target.scrollIntoViewIfNeeded({ timeout: 8000 });
      await sleep(350);
      const box = await target.boundingBox();
      if (!box) fail(`nothing to click for "${b.click}" on ${page.url()}`);
      footage.clicks.push({ t: Number((now() + 0.05).toFixed(3)), cam, x: box.x + Math.min(box.width / 2, 60), y: box.y + box.height / 2 });
      await loading(cam, async () => {
        await target.click({ timeout: 8000 });
        await page.waitForLoadState('load', { timeout: 20000 }).catch(() => {});
      });
      footage.urls.push({ t: now(), cam, url: labels[cam] || shown(page.url()) });
    } else if (b.chat === 'you') {
      // The creator types a message into the chat and sends it.
      await page.locator('#prompt').click();
      // A line break in the text is Shift+Enter: a plain Enter sends the message.
      const rows = b.text.split('\n');
      for (const [i, row] of rows.entries()) {
        if (i) await page.keyboard.press('Shift+Enter');
        await page.keyboard.type(row, { delay: 1000 / CHAT_CPS });
      }
      await sleep(350);
      await page.keyboard.press('Enter');
    } else if (b.chat) {
      await page.evaluate(([fn, text]) => window.stage[fn](text), [b.chat, b.text]);
    } else if (b.fill) {
      const field = await find(page, b.fill);
      const box = await field.boundingBox();
      if (!box) fail(`no field for "${b.fill}" on ${page.url()}`);
      footage.clicks.push({ t: Number((now() + 0.05).toFixed(3)), cam, x: box.x + 40, y: box.y + box.height / 2 });
      await field.click();
      if (b.clear) await page.keyboard.press('Control+A'); // what is typed replaces what is there
      await page.keyboard.type(b.text, { delay: 1000 / CPS });
    } else if (b.scroll !== undefined) {
      // To a number of pixels from the top, or to the first element that a selector or a text finds.
      const top = typeof b.scroll === 'number' ? b.scroll : await (await find(page, b.scroll)).evaluate(el => el.getBoundingClientRect().top + scrollY - 90);
      await page.evaluate(y => scrollTo({ top: y, behavior: 'smooth' }), top);
    } else if (b.list) {
      // A native select does not show its options in a screenshot: give it a size, so that they stand as a list.
      const sel = page.locator(b.list.replace(/^css=/, '')).first();
      await sel.evaluate(el => { el.size = el.options.length; });
    } else if (b.pick) {
      // Picks an option (by its value or its label) of a select and closes the list that "list" opened.
      const sel = page.locator(b.pick.replace(/^css=/, '')).first();
      const box = await sel.boundingBox();
      if (box) footage.clicks.push({ t: Number((now() + 0.05).toFixed(3)), cam, x: box.x + 60, y: box.y + 20 });
      await sel.selectOption(b.value);
      await sel.evaluate(el => { el.size = 0; el.removeAttribute('size'); });
    } else if (b.press) {
      await page.keyboard.press(b.press);
    } else if (b.play) {
      // Plays a typing game for b.seconds: types the word that the first element found by b.play shows, then waits for the next one.
      const end = now() + b.seconds;
      let last = null;
      while (now() < end) {
        const el = page.locator(b.play.replace(/^css=/, '')).first();
        const word = (await el.innerText({ timeout: 300 }).catch(() => '')).trim();
        if (word && word !== last) {
          last = word;
          for (const c of word) {
            // A character that is not on a US keyboard (ö, ä, ü, ß) cannot be pressed: send its key event.
            if (/^[\x20-\x7e]$/.test(c)) await page.keyboard.press(c);
            else await page.evaluate(k => {
              const o = { key: k, code: { ö: 'Semicolon', ä: 'Quote', ü: 'BracketLeft', ß: 'Minus' }[k] || '', bubbles: true, cancelable: true };
              document.dispatchEvent(new KeyboardEvent('keydown', o));
              document.dispatchEvent(new KeyboardEvent('keyup', o));
            }, c);
            await sleep(150);
          }
        } else await sleep(80);
        if (!word) last = null;
      }
    }
  } catch (e) {
    running = false;
    fail(`the beat ${JSON.stringify(b)} failed: ${String(e.message).split('\n')[0]}`);
  }
}
await until(sp.takeSeconds);
running = false;
await Promise.all(cams);
footage.duration = Number(now().toFixed(3));
await browser.close();
S.close();
for (const p of Object.values(placeServers)) p.server.close();
narrate();
for (const cam of Object.values(footage.cameras)) cam.frames.sort((a, b) => a.t - b.t);
for (const [cam, n] of Object.entries(missed)) if (n > 20) console.log(`shoot: the camera ${cam} missed ${n} pictures`);
fs.writeFileSync(path.join(P.footage, 'footage.json'), JSON.stringify(footage, null, 1));
console.log(`shoot: ${count} pictures, ${footage.duration} seconds${late ? `, ${late} beats started late` : ''}: ${P.footage}`);
