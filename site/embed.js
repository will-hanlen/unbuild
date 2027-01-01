// Live drawings in a page: each is drawn when it comes near the screen, one at a time, the nearest first
import { Picture } from '../draw/stage.js';
import { turnable } from '../draw/turn.js';
import { drawings, module, picture, touch } from './files.js';
const icon = d => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, OPEN = icon('M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5');
const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const PLAY = icon('M8 5v14l11-7z'), STOP = icon('M8 5v14M16 5v14');
// what can be dragged: e, how far the drawing has moved, and t, how far the camera is on its way. Each can also play by itself
const drag = (on, name, at) => `<div class="slide"><button data-play="${on}" aria-pressed="false" aria-label="Play: ${esc(name)}">${PLAY}</button><label>${name}<input type="range" min="0" max="1" step="0.002" value="${at}" data-on="${on}"></label></div>`;
// the camera has a slider only on the whole screen. In a page a drawing is turned by dragging it
const drags = (v, whole) => (v.slide ? drag('e', v.slide[0], v.slide[1] ?? 0) : '') + (whole && v.tour ? drag('t', 'Camera', 0) : '');
// a drawing with its name. at: set/view. plays: e or t begins by itself. bare: without anything to drag
export const figure = (at, v, { wide, title = `<b>${v.name}</b>`, text = v.text, more = '', plays = '', bare } = {}) => `<figure${wide ? ' class="wide"' : ''}><div class="picture" data-view="${at}"${plays ? ` data-plays="${plays}"` : ''}><canvas aria-label="Drawing: ${esc(v.name)}"></canvas><a class="full" href="#view/${at}" aria-label="Full screen: ${esc(v.name)}">${OPEN}</a></div>${bare ? '' : drags(v)}<figcaption>${title}${text ?? ''}${more}</figcaption></figure>`;
// a picture that does not move, 2000 × 1250 like all of them: the page keeps its place free before it has come (tools/check.mjs looks at the size)
export const still = (src, shows, words) => `<figure class="wide"><img src="${esc(src)}" alt="${esc(shows)}" width="2000" height="1250" loading="lazy" decoding="async"><figcaption>${esc(words).replace(/</g, '&lt;')}</figcaption></figure>`;
// a photograph by somebody else, with who made it, under which license, and where it comes from. m: the lines of an entry in memory/prior-art.md
export const photo = m => { const [f, w, , h] = m.picture.split(' '), at = m.license.indexOf(' http'), lic = at < 0 ? m.license : `<a href="${esc(m.license.slice(at + 1))}" target="_blank" rel="noreferrer">${m.license.slice(0, at)}</a>`; return `<img src="${esc(picture(f))}" alt="${esc(m.shows)}" width="${w}" height="${h}" loading="lazy" decoding="async"><p class="credit">Picture: <a href="${esc(m.from)}" target="_blank" rel="noreferrer">${m.by}</a>, ${lic}${m.cropped ? ', cropped' : ''}</p>`; };
// a drawing that leads to a page. It cannot be turned
export const tile = (at, href, name, more = '') => `<a class="tile" href="${href}"><div class="picture" data-view="${at}"><canvas></canvas></div><figcaption><b>${name}</b>${more}</figcaption></a>`;
let all = [], busy = false; const size = el => `${el.clientWidth} ${el.clientHeight}`, off = el => { const b = el.getBoundingClientRect(); return Math.abs(b.top + b.bottom - innerHeight); };
const next1 = () => all.filter(el => el.near && !el.failed && el.isConnected && (!el.picture || el.stale)).sort((a, b) => off(a) - off(b))[0];
async function next() { if (busy) return; busy = true; for (let el; (el = next1()); ) { try { if (el.picture) { el.stale = false; el.size = size(el); el.picture.draw(); } else await fill(el); } catch (e) { el.failed = true; el.dataset.is = 'failed'; console.error(el.dataset.view, e); } await new Promise(r => setTimeout(r)); } busy = false; }
async function fill(el) {
  const [set, id] = el.dataset.view.split('/'), v = (await drawings(set)).all.get(id); if (!v) throw new Error('no such drawing'); const p = new Picture(v, el.firstElementChild); p.build(); await new Promise(r => setTimeout(r)); /* the page can answer in between */ p.draw(); el.picture = p; el.dataset.is = 'drawn'; el.size = size(el); if (el.closest('a')) return;
  // a finger that only taps opens the drawing on the whole screen
  const again = turnable(p, { tap: e => { if (e.pointerType === 'touch') location.hash = '#view/' + el.dataset.view; } }); alive(el, el.parentElement, v, p, again);
  if (!calm()) { if (el.dataset.plays === 't') el.plays.t = true; if (el.dataset.plays === 'e') el.shy = true; } run();
}
// ---- what moves by itself. Only what can be seen, in turns, and never more than a small part of the time of the computer
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, ease = x => x * x * (3 - 2 * x), ROUND = 26;
// the way there and back, with a rest at both ends. x: seconds. A building that is put together begins finished
const parts = v => (v.frame === 'end' ? [[2.5, 1, 1], [5, 1, 0], [0.6, 0, 0], [12, 0, 1]] : [[5, 0, 1], [1.2, 1, 1], [5, 1, 0], [1.2, 0, 0]]);
const there = (v, x) => { const P = parts(v); x %= P.reduce((s, p) => s + p[0], 0); for (const [d, a, b] of P) { if (x < d) return a + (b - a) * (v.frame === 'end' ? x / d : ease(x / d)); x -= d; } };
// what is dragged and played in one figure, on the page or on the whole screen
function alive(el, root, v, p, again) {
  el.v = v; el.plays = { e: false, t: false }; el.x = 0; el.drag = {}; el.show = () => { for (const b of root.querySelectorAll('[data-play]')) { const on = el.plays[b.dataset.play]; if (b.ariaPressed !== String(on)) { b.setAttribute('aria-pressed', on); b.innerHTML = on ? STOP : PLAY; } } };
  for (const i of root.querySelectorAll('[data-on]')) { const k = i.dataset.on; el.drag[k] = i; i.oninput = () => { el.plays[k] = el.shy = false; el.show(); k === 'e' ? (p.e = +i.value) : p.go(+i.value); again(); }; }
  for (const b of root.querySelectorAll('[data-play]')) b.onclick = () => { const k = b.dataset.play; el.plays[k] = !el.plays[k]; el.shy = false; if (k === 'e' && el.plays.e) el.x = from(v, p.e); el.show(); again(); run(); };
  el.show();
}
// where on the way there and back the slider stands now
const from = (v, e) => { const all = parts(v).reduce((s, p) => s + p[0], 0); let best = 0, far = Infinity; for (let x = 0; x < all; x += 0.05) { const d = Math.abs(there(v, x) - e); if (d < far - 1e-3) { far = d; best = x; } } return best; };
let top = null, turning = 0, making = false;
function run() { turning ||= requestAnimationFrame(tick); }
function tick(now) {
  turning = 0; if (top && !top.isConnected) top = null; if (making) return;
  // of the drawings that build themselves up only the one nearest to the middle of the screen does
  const seen = (top ? [top] : all).filter(el => el.picture && el.plays && (top || el.seen)), shy = seen.filter(el => el.shy).sort((a, b) => off(a) - off(b))[0];
  for (const el of seen) if (el.shy && el.plays.e !== (el === shy)) { el.plays.e = el === shy; el.show(); if (!el.plays.e) el.picture.draw(); }
  const L = seen.filter(el => el.plays.e || el.plays.t), start = performance.now(); if (!L.length) return;
  const pause = Math.max(30, L.reduce((s, el) => s + (el.cost ?? 2), 0) / 0.2); // the more there is to draw, the fewer pictures a second: a fifth of the time at most
  for (const el of L) if (!(now - el.at < 400)) el.at = now - 33; // it was out of sight for a while and goes on where it was
  for (const el of L.sort((a, b) => a.at - b.at)) { const past = now - el.at; if (past < pause) continue; const begun = performance.now(); if (begun - start > 7) break; el.at = now; const { picture: p, drag } = el; if (p.held) continue;
    if (el.plays.t) { p.go((p.t + past / 1000 / ROUND) % 1); if (drag.t) drag.t.value = p.t; } if (el.plays.e) { el.x += past / 1000; p.e = there(el.v, el.x); if (drag.e) drag.e.value = p.e; } p.draw(false); el.cost = (el.cost ?? 2) * 0.9 + (performance.now() - begun) * 0.1; }
  run();
}
const sight = new IntersectionObserver(l => { for (const { target, isIntersecting } of l) target.seen = isIntersecting; run(); });
const near = new IntersectionObserver(l => { for (const { target, isIntersecting } of l) target.near = isIntersecting; next(); }, { rootMargin: '300px' });
const sized = new ResizeObserver(l => { for (const { target: t } of l) if (t.picture && t.clientWidth && t.size !== size(t)) t.stale = true; next(); });
// the pictures of the page before give their memory back at once: a phone has little
export function wire(root) { for (const el of all) el.firstElementChild.width = 0; all = [...root.querySelectorAll('[data-view]')]; near.disconnect(); sized.disconnect(); sight.disconnect(); for (const el of all) { near.observe(el); sized.observe(el); sight.observe(el); } }
// one drawing on the whole screen, with everything it leads to. address: turns set/hive into a link
export async function whole(el, at, back, address) {
  const [set, id] = at.split('/'), v = (await drawings(set)).all.get(id); if (!v) return false; const { around } = await module('site/ways.js'), ways = await around(set, id, v);
  el.innerHTML = `<div class="stage-grid"><div class="picture"><canvas aria-label="Drawing: ${esc(v.name)}"></canvas><div class="tools"><button data-do="labels" aria-pressed="false">Names</button><button data-do="out" aria-label="Zoom out">−</button><button data-do="in" aria-label="Zoom in">+</button><button data-do="home">Reset</button></div></div><div class="side"><a class="close" href="${back}">Close</a><h1>${ways.name ?? v.name}</h1>${ways.text}${drags(v, true)}<h3>Download</h3><div class="take"><button data-take="png">Picture</button>${v.tour ? `<details><summary><b>GIF</b></summary><form>${v.slide ? pick('What moves', 'moves', ['Both', 'Camera', 'Building']) : ''}${pick('Speed', 'speed', ['Slow', 'Medium', 'Fast'], 1)}${pick('Length', 'length', ['3 s', '6 s', '12 s'], 1)}<button data-take="gif">Make the GIF</button></form></details>` : ''}<p class="soft" role="status"></p></div><div class="key"></div>${v.own ? `<p class="soft">${v.own}</p>` : ''}${ways.more}
    <p class="soft">${touch() ? 'Drag to turn. Pinch to zoom. Use two fingers to move.' : 'Drag to turn. Scroll or pinch to zoom. Hold shift, or use two fingers, to move.'}</p></div></div>`;
  for (const a of el.querySelectorAll('.side a[href^="#"]:not([href^="#view/"], .close)')) a.href = address(a.getAttribute('href').slice(1));
  const box = el.querySelector('.picture'), p = new Picture(v, box.firstElementChild), side = el.querySelector('.side'); p.draw(); const again = turnable(p, { free: true }); box.picture = p; alive(box, side, v, p, again); top = box;
  const D = set === 'others' ? null : await drawings(set), link = n => { const q = D?.pieces.find(q => q.name === n && q.view); return q && q.view.id !== id ? `<a href="#view/${set}/${q.view.id}">${n}</a>` : n; };
  el.querySelector('.key').innerHTML = Object.entries(v.counts ?? {}).sort((a, b) => b[1].n - a[1].n).map(([n, c]) => `<span><i style="background:#${c.color.toString(16).padStart(6, '0')}"></i>${Math.round(c.n).toLocaleString('en-US')} × ${link(n)}</span>`).join('');
  const names = el.querySelector('[data-do=labels]'), show = () => names.setAttribute('aria-pressed', p.labels); show(); names.hidden = !Object.keys(v.counts ?? {}).length;
  el.querySelector('.tools').onclick = e => { const d = e.target.dataset.do; if (d === 'labels') { p.labels = !p.labels; show(); } if (d === 'in') p.zoom *= 1.25; if (d === 'out') p.zoom /= 1.25; if (d === 'home') { p.home(); box.plays.t = false; if (box.drag.t) box.drag.t.value = 0; box.show(); } if (d) p.draw(); };
  side.addEventListener('click', e => { const b = e.target.closest('[data-take]'); if (!b) return; e.preventDefault(); take(b, side, v, p, `unbuild-${set}-${id}`); });
  new ResizeObserver(() => p.draw()).observe(box); return v.name;
}
const pick = (name, id, l, on = 0) => `<fieldset><legend>${name}</legend>${l.map((t, i) => `<label><input type="radio" name="${id}" value="${i}"${i === on ? ' checked' : ''}>${t}</label>`).join('')}</fieldset>`;
// ---- pictures and moving pictures to take along, made here. Both show the drawing as it is turned now
const save = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); };
const copy = (v, p) => { const q = new Picture(v, document.createElement('canvas')); for (const k of ['round', 'over', 'zoom', 'move', 't', 'wide', 'e']) q[k] = p[k]; return q; };
async function take(button, side, v, p, name) {
  const said = side.querySelector('[role=status]'), q = copy(v, p); if (making) return;
  if (button.dataset.take === 'png') { q.labels = p.labels; q.draw(true, [1600, 1200]); return q.canvas.toBlob(b => save(b, name + '.png')); }
  making = true; button.disabled = true; try {
    const { colors, Gif } = await module('site/gif.js'), get = n => +(side.querySelector(`[name=${n}]:checked`)?.value ?? 1), moves = v.slide ? get('moves') : 1, long = [3, 6, 12][get('length')], wait = [4, 5, 8][get('length')], rounds = long / [12, 6, 3][get('speed')], n = Math.round((long * 100) / wait), W = 640, H = 480, { t, e } = p; q.wide = moves < 2 ? 1 : q.wide;
    // it ends as it began, so it can go on for ever: whole rounds, or, where the time is too short for one, a part of the way and back. A building is taken apart and put together once, whichever comes first
    const turn = x => (rounds >= 1 ? t + rounds * x : t + (rounds / 2) * ease(1 - Math.abs(1 - 2 * x))), first = v.frame === 'end' || e > 0.5 ? 1 : 0, slide = x => { const y = ease(Math.min(1, Math.max(0, (1 - Math.abs(1 - 2 * x)) * 1.24 - 0.12))); return first ? 1 - y : y; };
    const pen = q.canvas; pen.width = W; pen.height = H; const ink = pen.getContext('2d', { willReadFrequently: true }), frame = i => { const x = i / n; if (moves < 2) q.t = turn(x) % 1; if (moves !== 1) q.e = slide(x); q.draw(false, [W, H]); return ink.getImageData(0, 0, W, H).data; };
    const some = []; for (let i = 0; i < 6; i++) some.push(frame(Math.floor((i * n) / 6))); const g = new Gif(W, H, colors(some));
    for (let i = 0; i < n; i++) { g.add(frame(i), wait); if (!side.isConnected) return; said.textContent = `Making it: ${Math.round((100 * (i + 1)) / n)}%`; await new Promise(r => setTimeout(r)); }
    const b = g.done(); save(b, name + '.gif'); said.textContent = `${name}.gif, ${(b.size / 1e6).toFixed(1)} MB`;
  } catch (x) { said.textContent = 'It did not work: ' + x.message; console.error(x); } finally { making = false; button.disabled = false; if (side.isConnected) p.draw(); run(); }
}
