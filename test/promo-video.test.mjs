// The parts of the film tool that need no browser: the clock, the form of a screenplay, the
// subtitles. And every screenplay in scripts/promo-video/screenplays/ must be valid.
import test from 'node:test';
import assert from 'node:assert/strict';
import { schedule, HOLD } from '../scripts/promo-video/lib/schedule.mjs';
import { problems, time, chapters, transcript, names, load } from '../scripts/promo-video/lib/screenplay.mjs';
import { vtt, guess } from '../scripts/promo-video/lib/voice.mjs';

const film = () => ({ intro: { hook: ['Eine Frage.'], say: [{ text: 'Eine Frage.' }, { text: 'Eine Antwort.' }] }, outro: { claim: ['Fertig.'], say: [{ text: 'Fertig.' }] } });
const take = () => [
  { scene: 'a', layout: 'desktop', kicker: 'Finden', title: 'Eine App finden.' },
  { say: 'Du suchst eine App.' },
  { browse: '/apps/' },
  { click: 'Mathematik', hold: 1 },
  { scene: 'b', layout: 'both', kicker: 'Handy', title: 'Auch auf dem Handy.' },
  { say: 'Sie läuft auch auf dem Handy.' },
  { browse: '/apps/', on: 'phone' },
];

test('the clock: an action starts with the sentence before it, a scene when both lanes are done', () => {
  const t = take();
  const end = schedule(t, () => 2);
  assert.equal(t[0].at, 0);
  assert.equal(t[1].at, 0.4);
  assert.equal(t[2].at, 0.9, 'the page opens half a second into the sentence');
  assert.ok(t[3].at >= t[2].at + 1.6, 'one action after the other');
  assert.ok(t[4].at >= t[3].at + 1.3 + 1 * HOLD, 'the scene waits for the click and the kept share of its hold');
  assert.ok(t[5].at > t[4].at);
  assert.ok(end > t[6].at + 1.6);
  for (let i = 1; i < t.length; i++) assert.ok(t[i].at >= t[i - 1].at, `beat ${i} is not before beat ${i - 1}`);
});

test('the clock: a longer sentence moves everything after it', () => {
  const a = take();
  const b = take();
  schedule(a, () => 2);
  schedule(b, text => (text.startsWith('Du') ? 8 : 2));
  assert.ok(b[4].at >= a[4].at + 3);
});

test('the clock: "after" makes a sentence wait for the actions and an action for the speech', () => {
  const t = [{ scene: 'a' }, { browse: '/', hold: 3 }, { say: 'Jetzt.', after: 'actions' }, { click: 'x', after: 'speech' }];
  schedule(t, () => 2);
  assert.ok(t[2].at >= t[1].at + 1.6 + 3 * HOLD);
  assert.ok(t[3].at >= t[2].at + 2);
});

test('a screenplay: the form is checked', () => {
  assert.deepEqual(problems({ title: 'Film', take: take(), film: film() }), []);
  const bad = problems({ take: [{ say: 'x' }, { scene: 'a', layout: 'wide' }, { browse: '/', click: 'x' }, { scene: 'b', layout: 'desktop', kicker: 'k', title: 't' }, { click: 'x', on: 'phone' }], film: {} });
  for (const part of ['no title', 'must start with a scene', 'needs a layout', 'exactly one of', 'is not in the layout', 'intro.hook', 'outro.claim']) assert.ok(bad.some(p => p.includes(part)), `missing: ${part}\n${bad.join('\n')}`);
});

test('a screenplay: times, chapters and the text version', () => {
  const sp = time({ title: 'Film', take: take(), film: film() });
  assert.ok(sp.film.intro.seconds > guess('Eine Frage.') + guess('Eine Antwort.'));
  assert.ok(sp.film.intro.brandAt > 0 && sp.film.intro.brandAt < sp.film.intro.seconds);
  assert.equal(sp.seconds, Math.round((sp.film.intro.seconds + sp.takeSeconds + sp.film.outro.seconds) * 100) / 100);
  const ch = chapters(sp);
  assert.deepEqual(ch.map(c => c.label), ['Finden', 'Handy']);
  assert.equal(ch[0].t, Math.round(sp.film.intro.seconds));
  assert.ok(ch[1].t > ch[0].t);
  const text = transcript(sp);
  assert.deepEqual(text.map(p => p.title), [null, 'Eine App finden.', 'Auch auf dem Handy.', null]);
  assert.deepEqual(text[1].lines, ['Du suchst eine App.']);
});

test('the subtitles: a cue ends when the next one starts at the latest', () => {
  const out = vtt({ said: [{ t: 0.4, dur: 3, text: 'Eins.' }, { t: 3.5, dur: 2, text: 'Zwei.' }], duration: 5.2 });
  assert.equal(out, 'WEBVTT\n\n00:00:00.400 --> 00:00:03.500\nEins.\n\n00:00:03.500 --> 00:00:05.200\nZwei.\n');
});

test('every screenplay is valid and names still pictures that exist', async () => {
  const fs = await import('node:fs');
  for (const name of names()) {
    const sp = await load(name);
    assert.ok(sp.seconds > 10, `${name} is too short`);
    for (const b of sp.take) for (const src of Object.values(b.still || {})) assert.ok(fs.existsSync(new URL(`../${src}`, import.meta.url)), `${name}: ${src} is missing`);
  }
});
