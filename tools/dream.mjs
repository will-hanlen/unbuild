// Makes the imagined picture of the essay: node tools/dream.mjs -> site/dream.jpg (about ten seconds). Needs playwright and its webkit; if they are not found, put NODE_PATH=their folder in front. A quick look: node tools/dream.mjs out/look.jpg 1000 40
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url'; import { dirname, resolve } from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url)), [to = root + 'site/dream.jpg', wide = 2000, passes = 320, scene = 'tools/dream/place.js', zoom = ''] = process.argv.slice(2);
const { webkit } = createRequire(import.meta.url)('playwright'), browser = await webkit.launch();
try {
  const page = await browser.newPage(); page.on('pageerror', e => console.error(e.message)); page.on('console', m => console.log(m.text()));
  // the page reads its files straight from this folder, no server is needed
  await page.route('http://dream/**', r => { const f = new URL(r.request().url()).pathname.slice(1); return r.fulfill(f ? { body: readFileSync(resolve(root, f)), contentType: 'text/javascript' } : { body: '<canvas></canvas>', contentType: 'text/html' }); }); await page.goto('http://dream/');
  const url = await page.evaluate(async ([scene, w, passes, zoom]) => { const c = document.querySelector('canvas'), t = Date.now(), { picture } = await import('/' + scene); const said = picture(c, w, passes, zoom && zoom.split(',').map(Number)); let q = 0.9, u; do u = c.toDataURL('image/jpeg', (q -= 0.03)); while (u.length > 780000 && q > 0.3); console.log(`${said}, quality ${q.toFixed(2)}, ${((Date.now() - t) / 1000).toFixed(0)} seconds`); return u; }, [scene, +wide, +passes, zoom]);
  mkdirSync(dirname(resolve(to)), { recursive: true }); const b = Buffer.from(url.split(',')[1], 'base64'); writeFileSync(to, b); console.log(to.replace(root, ''), Math.round(b.length / 1024), 'KB');
} finally { await browser.close(); }
