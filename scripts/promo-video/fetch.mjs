// Fetches the videos of the films for a build of the site: for every screenplay whose video is
// not in src/media/films/, it asks the release "promo-videos" of the repository. A film that is
// not published yet, or a build without network, is fine: the site then shows the still picture.
// PROMO_VIDEO_FETCH=0 skips the fetch.
import fs from 'node:fs';
import path from 'node:path';
import { names, REPO } from './lib/screenplay.mjs';

const RELEASE = process.env.PROMO_VIDEO_RELEASE || 'https://github.com/lernapps/lernapps.github.io/releases/download/promo-videos';
const media = path.join(REPO, 'src', 'media', 'films');
if (process.env.PROMO_VIDEO_FETCH !== '0') {
  for (const name of names()) {
    const file = path.join(media, `${name}.mp4`);
    if (fs.existsSync(file)) continue;
    try {
      const res = await fetch(`${RELEASE}/${name}.mp4`, { signal: AbortSignal.timeout(60000) });
      if (!res.ok) {
        console.log(`films: ${name} is not published yet (${res.status}); the site shows its still picture`);
        continue;
      }
      fs.mkdirSync(media, { recursive: true });
      fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
      console.log(`films: fetched ${name}.mp4 (${(fs.statSync(file).size / 1e6).toFixed(1)} MB)`);
    } catch (e) {
      console.log(`films: the release is not reachable (${e.cause?.code || e.name}); the site shows still pictures`);
      break;
    }
  }
}
