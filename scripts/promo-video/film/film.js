// The film as a function of time. window.film.init(data) takes the footage and the texts;
// window.film.seek(t) draws the picture of second t and resolves when it is ready for a
// screenshot. The same t always gives the same picture.
'use strict';

(() => {
  const BAR = 40; // height of the address bar of the desktop window, in its own pixels
  const EDGE = 10; // border of the phone, in its own pixels

  // Where the windows are in each layout: left, top and width on the 1920 x 1080 picture. The
  // height follows from the camera.
  const LAYOUTS = {
    desktop: { desktop: { x: 370, y: 222, w: 1180 } },
    phone: { phone: { x: 772, y: 216, w: 376 } },
    both: { desktop: { x: 72, y: 222, w: 1180 }, phone: { x: 1400, y: 232, w: 376 } },
    // A classroom: the desktop is the projector, and three learners hold a tablet.
    class: { desktop: { x: 48, y: 262, w: 760 }, tablet: { x: 850, y: 270, w: 326 }, tablet2: { x: 1204, y: 232, w: 326 }, tablet3: { x: 1558, y: 284, w: 326 } },
  };
  const ORDER = ['desktop', 'phone', 'tablet', 'tablet2', 'tablet3'];
  // The second and third tablet show what the tablet camera filmed, a moment later: not everyone is equally fast.
  const COPIES = { tablet2: { of: 'tablet', delay: 0.7 }, tablet3: { of: 'tablet', delay: 1.5 } };
  const held = kind => kind !== 'desktop'; // a device in a hand: a frame around the picture, no address bar
  const MOVE = 0.9; // seconds that the windows take to move to a new layout

  const $ = id => document.getElementById(id);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, p) => a + (b - a) * p;
  const ease = p => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const easeOut = p => 1 - Math.pow(1 - p, 3);
  const ramp = (t, a, b) => clamp((t - a) / (b - a)); // 0 before a, 1 after b
  const span = (t, a, b, d = 0.4) => Math.min(ramp(t, a, a + d), 1 - ramp(t, b - d, b)); // 1 between a and b
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // A word in [[double brackets]] gets the highlighter, as in the headings of the site.
  const marked = s => esc(s).replace(/\[\[(.+?)\]\]/g, '<mark>$1</mark>');
  // the last entry of a list sorted by t that is not after t
  function at(list, t) {
    let found = null;
    for (const e of list) {
      if (e.t <= t) found = e;
      else break;
    }
    return found;
  }

  let D = null;
  const win = {};
  let intro = 0;
  let takeLen = 0;
  let said = []; // every sentence of the narrator, in the time of the film

  function init(data) {
    D = data;
    intro = D.film.intro.seconds;
    takeLen = D.footage.duration;
    film.duration = intro + takeLen + D.film.outro.seconds;
    said = [
      ...(D.film.intro.say || []).map(s => ({ t: s.at, dur: s.dur, text: s.text })),
      ...(D.footage.narration || []).map(n => ({ t: intro + n.t, dur: n.dur, text: n.text })),
      ...(D.film.outro.say || []).map(s => ({ t: intro + takeLen + s.at, dur: s.dur, text: s.text })),
    ];

    for (const name of ORDER) {
      const copy = COPIES[name];
      const kind = copy ? copy.of : name;
      const cam = D.footage.cameras[kind];
      if (!cam || (copy && !D.footage.scenes.some(s => LAYOUTS[s.layout] && LAYOUTS[s.layout][name]))) continue;
      const el = document.createElement('div');
      el.className = `window ${kind}`;
      const edge = held(kind) ? EDGE : 0;
      el.style.width = `${cam.width + 2 * edge}px`;
      el.innerHTML = `<div class="bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="label"></span></div><img width="${cam.width}" height="${cam.height}" alt=""><div class="loading" style="top:${held(kind) ? 0 : BAR}px;left:0;width:${cam.width}px;height:${cam.height}px"><i></i></div>`;
      $('windows').appendChild(el);
      win[name] = { el, cam, kind, delay: copy ? copy.delay : 0, img: el.querySelector('img'), veil: el.querySelector('.loading'), label: el.querySelector('.label'), shown: '', top: held(kind) ? EDGE : BAR, left: edge, native: { w: cam.width + 2 * edge, h: cam.height + (held(kind) ? 2 * EDGE : BAR) } };
    }

    $('hook').innerHTML = D.film.intro.hook.map(l => `<div>${marked(l)}</div>`).join('');
    $('tagline').textContent = D.film.intro.tagline || '';
    $('claim').innerHTML = D.film.outro.claim.map(l => `<div>${marked(l)}</div>`).join('');
    $('cta-label').textContent = D.film.outro.label || '';
    $('link').textContent = D.film.outro.link || 'lernapps.net';
    $('next-kicker').textContent = (D.film.outro.next || {}).kicker || '';
    $('next-title').innerHTML = marked((D.film.outro.next || {}).title || '');
    return film.duration;
  }

  // The place of a window at take time tt: between the layout of the scene before and the
  // layout of this scene while the windows move.
  function place(name, tt) {
    const scenes = D.footage.scenes;
    let i = -1;
    scenes.forEach((s, k) => { if (s.t <= tt) i = k; });
    if (i < 0) return null;
    const cur = (LAYOUTS[scenes[i].layout] || {})[name];
    const prev = i > 0 ? (LAYOUTS[scenes[i - 1].layout] || {})[name] : null;
    const p = ease(ramp(tt, scenes[i].t, scenes[i].t + MOVE));
    if (cur && prev) return { x: lerp(prev.x, cur.x, p), y: lerp(prev.y, cur.y, p), w: lerp(prev.w, cur.w, p), o: 1 };
    if (cur) return { x: cur.x, y: cur.y + (1 - p) * 40, w: cur.w, o: p };
    if (prev) return { x: prev.x, y: prev.y + p * 30, w: prev.w, o: 1 - p };
    return null;
  }

  async function seek(t) {
    const tt = t - intro; // the time of the take
    const pending = [];
    $('glow').style.transform = `translate(${700 + 160 * Math.cos(t * 0.08)}px, ${-900 + 80 * Math.sin(t * 0.1)}px)`;

    // The windows. They leave when the outro starts.
    const leave = 1 - ramp(tt, takeLen - 0.2, takeLen + 0.5);
    const takeT = clamp(tt, 0, takeLen);
    const placed = {};
    for (const name of ORDER) {
      const w = win[name];
      if (!w) continue;
      const pl = tt >= 0 ? place(name, takeT) : null;
      if (!pl || pl.o * leave <= 0.001) {
        w.el.style.opacity = 0;
        continue;
      }
      pl.scale = pl.w / w.native.w;
      placed[name] = pl;
      w.el.style.opacity = pl.o * leave;
      w.el.style.transform = `translate(${pl.x}px, ${pl.y}px) scale(${pl.scale})`;
      const camT = Math.max(0, takeT - w.delay); // the time of this window's pictures
      const frame = at(w.cam.frames, camT);
      // While its page loads, a window shows that, instead of the page it leaves.
      const load = (D.footage.loads || []).find(l => l.cam === w.kind && camT >= l.t0 - 0.15 && camT < l.t1 + 0.25);
      w.veil.style.opacity = load ? span(camT, load.t0 - 0.15, load.t1 + 0.25, 0.2) : 0;
      if (frame && frame.f !== w.shown) {
        w.shown = frame.f;
        w.img.src = `${D.dir}/${frame.f}`;
        pending.push(w.img.decode().catch(() => {}));
      }
      w.label.textContent = (at(D.footage.urls.filter(u => u.cam === w.kind), camT) || {}).url || 'lernapps.net';
    }

    // The headline of the scene.
    const scenes = D.footage.scenes;
    let si = -1;
    scenes.forEach((s, k) => { if (s.t <= tt) si = k; });
    const head = $('headline');
    if (si >= 0 && tt < takeLen) {
      const s = { ...scenes[si], ...(D.scenes || {})[scenes[si].id] };
      const end = si + 1 < scenes.length ? scenes[si + 1].t : takeLen;
      if (head.dataset.scene !== s.id) {
        head.dataset.scene = s.id;
        $('kicker').textContent = s.kicker || '';
        $('title').innerHTML = marked(s.title || '');
        $('sub').textContent = s.sub || '';
      }
      head.style.opacity = span(tt, s.t + 0.15, end, 0.45);
      head.style.transform = `translateY(${(1 - easeOut(ramp(tt, s.t + 0.15, s.t + 0.75))) * 18}px)`;
      $('sub').style.opacity = ramp(tt, s.t + 0.5, s.t + 1.0);
    } else {
      head.style.opacity = 0;
    }
    // The note: what is real in this picture. A scene can say its own.
    const noteText = (si >= 0 && tt < takeLen && ({ ...scenes[si], ...(D.scenes || {})[scenes[si].id] }).note) || D.film.note || '';
    if ($('note').textContent !== noteText) $('note').textContent = noteText;
    $('note').style.opacity = noteText ? 0.85 * Math.min(ramp(t, 0.6, 1.4), 1 - ramp(t, film.duration - 1.2, film.duration - 0.4)) : 0;
    $('board').style.opacity = D.footage.stills && tt >= 0 && tt < takeLen ? 1 : 0;

    // The subtitles.
    const line = said.find(s => t >= s.t - 0.15 && t < s.t + s.dur + 0.35);
    $('caption').style.opacity = line ? span(t, line.t - 0.15, line.t + line.dur + 0.35, 0.2) : 0;
    if (line && $('caption-text').textContent !== line.text) $('caption-text').textContent = line.text;

    // The mouse on the desktop: it moves to each place before it clicks there.
    const cursor = $('cursor');
    const clicks = D.footage.clicks.filter(c => c.cam === 'desktop');
    const pd = placed.desktop;
    if (clicks.length && pd && tt > clicks[0].t - 1.6 && tt < clicks[clicks.length - 1].t + 2.5) {
      let k = clicks.findIndex(c => tt < c.t);
      if (k < 0) k = clicks.length;
      const next = clicks[Math.min(k, clicks.length - 1)];
      const from = k > 0 ? clicks[k - 1] : { x: next.x + 260, y: next.y + 240 };
      const p = k < clicks.length ? ease(ramp(tt, next.t - 1.0, next.t - 0.15)) : 1;
      cursor.style.opacity = Math.min(ramp(tt, clicks[0].t - 1.6, clicks[0].t - 1.2), 1 - ramp(tt, clicks[clicks.length - 1].t + 2.0, clicks[clicks.length - 1].t + 2.5)) * pd.o * leave;
      cursor.style.transform = `translate(${pd.x + lerp(from.x, next.x, p) * pd.scale}px, ${pd.y + (BAR + lerp(from.y, next.y, p)) * pd.scale}px)`;
    } else {
      cursor.style.opacity = 0;
    }
    // A ring where a click or a tap of a finger lands.
    const hit = at(D.footage.clicks, tt);
    const ring = $('ripple');
    const pw = hit && placed[hit.cam];
    if (hit && pw && tt < hit.t + 0.5) {
      const r = ramp(tt, hit.t, hit.t + 0.5);
      const w = win[hit.cam];
      ring.style.opacity = (1 - r) * leave;
      ring.style.transform = `translate(${pw.x + (w.left + hit.x) * pw.scale}px, ${pw.y + (w.top + hit.y) * pw.scale}px) scale(${0.35 + r})`;
    } else {
      ring.style.opacity = 0;
    }

    // The title cards.
    const I = D.film.intro;
    const introEl = $('intro');
    introEl.style.display = t < I.seconds ? '' : 'none';
    introEl.style.opacity = 1 - ramp(t, I.seconds - 0.7, I.seconds);
    const hook = $('hook').children;
    $('hook').style.opacity = 1 - ramp(t, I.brandAt - 0.7, I.brandAt - 0.2);
    for (let k = 0; k < hook.length; k++) {
      const a = 0.4 + k * I.hookStep;
      hook[k].style.opacity = ramp(t, a, a + 0.6);
      hook[k].style.transform = `translateY(${(1 - easeOut(ramp(t, a, a + 0.7))) * 22}px)`;
    }
    $('brand').style.opacity = ramp(t, I.brandAt, I.brandAt + 0.7);
    $('brand').style.transform = `scale(${0.96 + 0.04 * easeOut(ramp(t, I.brandAt, I.brandAt + 1.3))})`;
    $('tagline').style.opacity = ramp(t, I.brandAt + 0.8, I.brandAt + 1.5);

    const to = t - intro - takeLen; // the time of the outro
    const outro = $('outro');
    outro.style.display = to > -0.1 ? '' : 'none';
    outro.style.opacity = ramp(to, 0, 0.7);
    const claim = $('claim').children;
    for (let k = 0; k < claim.length; k++) {
      const a = 0.5 + k * 0.7;
      claim[k].style.opacity = ramp(to, a, a + 0.6);
      claim[k].style.transform = `translateY(${(1 - easeOut(ramp(to, a, a + 0.7))) * 24}px)`;
    }
    const cta = D.film.outro.ctaAt;
    $('cta').style.opacity = ramp(to, cta, cta + 0.7);
    $('cta').style.transform = `translateY(${(1 - easeOut(ramp(to, cta, cta + 0.8))) * 20}px)`;
    // The outlook: the end of the film leaves, the card of the next film comes.
    const nx = D.film.outro.nextAt;
    if (nx !== undefined) {
      const gone = 1 - ramp(to, nx - 0.6, nx);
      $('claim').style.opacity = gone;
      $('cta').style.opacity = Math.min(Number($('cta').style.opacity), gone);
      $('next').style.opacity = ramp(to, nx, nx + 0.7);
      $('next').style.transform = `translateY(${(1 - easeOut(ramp(to, nx, nx + 0.8))) * 20}px)`;
    }

    $('progress').style.width = `${(clamp(tt / takeLen) * 100).toFixed(3)}%`;
    $('progress').style.opacity = tt > 0 && tt < takeLen ? 0.9 : 0;
    await Promise.all(pending);
  }

  // The player: plays the film in the browser by the clock, with a few controls.
  function play(data) {
    init(data);
    document.documentElement.lang = data.lang || 'de';
    document.title = `${data.title} – lernapps.net`;
    document.body.classList.add('player');
    const fit = () => {
      const k = Math.min(innerWidth / 1920, (innerHeight - 52) / 1080);
      $('film').style.transform = `scale(${k}) translate(-50%, -50%)`;
    };
    addEventListener('resize', fit);
    fit();
    for (const cam of Object.values(D.footage.cameras)) for (const f of cam.frames) new Image().src = `${D.dir}/${f.f}`;

    let t = 0;
    let playing = false;
    let last = 0;
    const bar = $('seek');
    bar.max = film.duration;
    const marks = D.footage.scenes.map(s => {
      const a = document.createElement('a');
      a.textContent = ((D.scenes || {})[s.id] || {}).kicker || s.id;
      a.onclick = () => { t = intro + s.t; draw(); };
      $('chapters').appendChild(a);
      return { a, t: intro + s.t };
    });
    const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    // The sound follows the clock of the player.
    const sound = D.sound ? new Audio(D.sound) : null;
    const syncSound = () => {
      if (!sound) return;
      if (Math.abs(sound.currentTime - t) > 0.25) sound.currentTime = t;
      if (playing && sound.paused) sound.play().catch(() => {});
      if (!playing && !sound.paused) sound.pause();
    };
    function draw() {
      seek(t);
      syncSound();
      bar.value = t;
      $('clock').textContent = `${clock(t)} / ${clock(film.duration)}`;
      marks.forEach((m, k) => m.a.classList.toggle('on', t >= m.t && (k + 1 === marks.length || t < marks[k + 1].t) && t < intro + takeLen));
    }
    function tick(now) {
      if (!playing) return;
      t += (now - last) / 1000;
      last = now;
      if (t >= film.duration) { t = film.duration; set(false); }
      draw();
      requestAnimationFrame(tick);
    }
    function set(on) {
      playing = on;
      if (on && t >= film.duration) t = 0;
      $('play').textContent = on ? '❚❚' : '▶';
      syncSound();
      if (on) { last = performance.now(); requestAnimationFrame(tick); }
    }
    $('play').onclick = () => set(!playing);
    bar.oninput = () => { t = Number(bar.value); draw(); };
    addEventListener('keydown', e => {
      if (e.target !== document.body) return;
      if (e.key === ' ') { e.preventDefault(); set(!playing); }
      if (e.key === 'ArrowRight') { t = Math.min(film.duration, t + 5); draw(); }
      if (e.key === 'ArrowLeft') { t = Math.max(0, t - 5); draw(); }
    });
    draw();
    set(false);
  }

  const film = { init, seek, play, duration: 0 };
  window.film = film;
})();
