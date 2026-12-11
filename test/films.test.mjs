// The films on the pages: src/_data/films.js (from the screenplays), src/_data/filmPlaces.js (where each film
// stands) and the component _includes/film.njk in the built pages. Run after "npm run build".
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import filmsData from '../src/_data/films.js';
import places from '../src/_data/filmPlaces.js';
import de from '../src/_data/de.js';
import en from '../src/_data/en.js';

const films = await filmsData();
const page = path => fs.readFileSync(new URL(`../_site/${path}index.html`, import.meta.url), 'utf8');
const count = (html, re) => (html.match(re) || []).length;

test('every place names a film that exists', () => {
  const named = [places.tutor, places.maker, ...Object.values(places.roles).flatMap(r => [r.film, r.build])].filter(Boolean);
  for (const name of named) assert.ok(films[name], `film "${name}"`);
});

test('a role names one chapter of its film per situation, in both languages', () => {
  for (const [role, place] of Object.entries(places.roles)) {
    const ids = films[place.film].chapters.map(c => c.id);
    for (const t of [de, en]) assert.equal(place.chapters.length, t.roles[role].use.items.length, `${role}: one chapter per situation`);
    for (const id of place.chapters.filter(Boolean)) assert.ok(ids.includes(id), `${role}: chapter "${id}" is in the film ${place.film}`);
  }
});

test('every film has a still picture, chapters in order and a text version', () => {
  for (const f of Object.values(films)) {
    assert.ok(fs.existsSync(new URL(`../src${f.poster}`, import.meta.url)), `${f.name}: ${f.poster}`);
    assert.ok(f.chapters.length >= 3, `${f.name}: chapters`);
    assert.deepEqual(f.chapters.map(c => c.t), [...f.chapters.map(c => c.t)].sort((a, b) => a - b), `${f.name}: chapters in order`);
    assert.ok(f.transcript.every(p => p.text), `${f.name}: text version`);
    if (f.video) assert.ok(f.vtt, `${f.name}: a published film has subtitles`);
  }
});

// The built pages: without _site/ (npm run build first) these tests are skipped, as in home.test.mjs.
const skip = fs.existsSync(new URL('../_site/index.html', import.meta.url)) ? false : 'run npm run build first';
for (const root of ['', 'en/']) {
  const lang = root ? 'en' : 'de';
  test(`films (${lang}): each page shows its films`, { skip }, () => {
    // Home: one film per role, the tutor and the makers. A role page: its film, and the makers' film where it has a part "build".
    const expected = { '': 5, 'teachers/': 2, 'parents/': 2, 'students/': 1, 'tutor/': 1, 'features/': 1, 'join/': 1 };
    for (const [path, n] of Object.entries(expected)) assert.equal(count(page(root + path), /<figure class="film/g), n, `${root + path || '/'}: films`);
  });

  test(`films (${lang}): a film says what it is, loads nothing before a click and works without JavaScript`, { skip }, () => {
    const html = page(root);
    assert.equal(count(html, /<video/g), 0, 'no video element in the HTML');
    for (const fig of html.match(/<figure class="film[\s\S]*?<\/figure>/g)) {
      assert.match(fig, /class="film-tag"/);
      // Published: a link to the video file. Not yet: the still picture says that the film follows.
      assert.ok(/<a class="film-play" href="[^"]+\.mp4"/.test(fig) || fig.includes(lang === 'de' ? de.film.soon : en.film.soon));
      if (lang === 'en') assert.match(fig, /lang="de"/, 'a German film on an English page is marked as German');
    }
  });
}

test('a film that announces a next film names one that exists and has a page', () => {
  for (const film of Object.values(films).filter(f => f.next)) {
    assert.ok(films[film.next], `${film.name}: next film "${film.next}"`);
    assert.match(films[film.next].page, /^\/.+\/$/, `${film.next}: page`);
    assert.ok(film.nextAt > 0 && film.nextAt < film.seconds, `${film.name}: the outlook begins within the film`);
  }
});

test('the subtitles in other languages are those of the film, sentence by sentence', async () => {
  const { translate } = await import('../scripts/promo-video/subtitles.mjs');
  const fs = await import('node:fs');
  const media = new URL('../src/media/films/', import.meta.url);
  for (const film of Object.values(films).filter(f => f.vtt)) {
    for (const [lang, file] of Object.entries(film.subs)) {
      const lines = (await import(`../scripts/promo-video/subtitles/${lang}.mjs`)).default;
      const want = translate(fs.readFileSync(new URL(`${film.name}.vtt`, media), 'utf8'), lines);
      assert.equal(fs.readFileSync(new URL(file.split('/').pop(), media), 'utf8'), want, `${film.name}: subtitles in ${lang}`);
    }
    assert.ok(film.subs.en, `${film.name}: English subtitles`);
  }
});

test('every film with a video has its text version in English', () => {
  for (const film of Object.values(films).filter(f => f.vtt)) {
    assert.ok(film.transcripts.en, `${film.name}: a heading or a sentence has no English version`);
    assert.ok(film.titles.en, `${film.name}: the title has no English version`);
  }
});
