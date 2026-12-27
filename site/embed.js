// Live drawings in a page: each is drawn when it comes near the screen, one at a time, the nearest first
import { Picture } from '../draw/stage.js';
import { turnable } from '../draw/turn.js';
import { drawings, picture, touch } from './files.js';
const icon = d => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, OPEN = icon('M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5');
const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
// a drawing with its name. at: set/view
export const figure = (at, v, { wide, title = `<b>${v.name}</b>`, text = v.text, more = '' } = {}) => `<figure${wide ? ' class="wide"' : ''}><div class="picture" data-view="${at}"><canvas aria-label="Drawing: ${esc(v.name)}"></canvas><a class="full" href="#view/${at}" aria-label="Full screen: ${esc(v.name)}">${OPEN}</a></div>${v.slide ? `<label class="slide">${v.slide[0]}<input type="range" min="0" max="1" step="0.01" value="${v.slide[1] ?? 0}"></label>` : ''}<figcaption>${title}${text ?? ''}${more}</figcaption></figure>`;
// a picture that does not move, 2000 × 1250 like all of them: the page keeps its place free before it has come (tools/check.mjs looks at the size)
export const still = (src, shows, words) => `<figure class="wide"><img src="${esc(src)}" alt="${esc(shows)}" width="2000" height="1250" loading="lazy" decoding="async"><figcaption>${esc(words).replace(/</g, '&lt;')}</figcaption></figure>`;
// a photograph by somebody else, with who made it, under which license, and where it comes from. m: the lines of an entry in memory/prior-art.md
export const photo = m => { const [f, w, , h] = m.picture.split(' '), at = m.license.indexOf(' http'), lic = at < 0 ? m.license : `<a href="${esc(m.license.slice(at + 1))}" target="_blank" rel="noreferrer">${m.license.slice(0, at)}</a>`; return `<img src="${esc(picture(f))}" alt="${esc(m.shows)}" width="${w}" height="${h}" loading="lazy" decoding="async"><p class="credit">Picture: <a href="${esc(m.from)}" target="_blank" rel="noreferrer">${m.by}</a>, ${lic}${m.cropped ? ', cropped' : ''}</p>`; };
// a drawing that leads to a page. It cannot be turned
export const tile = (at, href, name, more = '') => `<a class="tile" href="${href}"><div class="picture" data-view="${at}"><canvas></canvas></div><figcaption><b>${name}</b>${more}</figcaption></a>`;
let all = [], busy = false; const size = el => `${el.clientWidth} ${el.clientHeight}`, off = el => { const b = el.getBoundingClientRect(); return Math.abs(b.top + b.bottom - innerHeight); };
const next1 = () => all.filter(el => el.near && !el.failed && el.isConnected && (!el.picture || el.stale)).sort((a, b) => off(a) - off(b))[0];
async function next() { if (busy) return; busy = true; for (let el; (el = next1()); ) { try { if (el.picture) { el.stale = false; el.size = size(el); el.picture.draw(); } else await fill(el); } catch (e) { el.failed = true; console.error(el.dataset.view, e); } await new Promise(r => setTimeout(r)); } busy = false; }
async function fill(el) {
  const [set, id] = el.dataset.view.split('/'), v = (await drawings(set)).all.get(id); if (!v) throw new Error('no such drawing'); const p = new Picture(v, el.firstElementChild); p.draw(); el.picture = p; el.size = size(el); if (el.closest('a')) return;
  // a finger that only taps opens the drawing on the whole screen
  const again = turnable(p, { tap: e => { if (e.pointerType === 'touch') location.hash = '#view/' + el.dataset.view; } }), slider = el.parentElement.querySelector('input[type=range]'); if (slider) slider.oninput = () => { p.e = +slider.value; again(); };
}
const near = new IntersectionObserver(l => { for (const { target, isIntersecting } of l) target.near = isIntersecting; next(); }, { rootMargin: '300px' });
const sized = new ResizeObserver(l => { for (const { target: t } of l) if (t.picture && t.clientWidth && t.size !== size(t)) t.stale = true; next(); });
// the pictures of the page before give their memory back at once: a phone has little
export function wire(root) { for (const el of all) el.firstElementChild.width = 0; all = [...root.querySelectorAll('[data-view]')]; near.disconnect(); sized.disconnect(); for (const el of all) { near.observe(el); sized.observe(el); } }
// one drawing on the whole screen
export async function whole(el, at, back) {
  const [set, id] = at.split('/'), v = (await drawings(set)).all.get(id); if (!v) return false; const NOT = set === 'others' ? '' : '<p class="soft">A sketch of an idea. Not calculated as a whole.</p>';
  el.innerHTML = `<div class="stage-grid"><div class="picture"><canvas aria-label="Drawing: ${esc(v.name)}"></canvas><div class="tools"><button data-do="labels" aria-pressed="false">Names</button><button data-do="out" aria-label="Zoom out">−</button><button data-do="in" aria-label="Zoom in">+</button><button data-do="home">Reset</button></div></div><div class="side"><a class="close" href="${back}">Close</a><h1>${v.name}</h1><p>${v.text ?? ''}</p>${v.slide ? `<label class="slide">${v.slide[0]}<input type="range" min="0" max="1" step="0.01" value="${v.slide[1] ?? 0}"></label>` : ''}<div class="key"></div>${v.own ? `<p class="soft">${v.own}</p>` : NOT}<p class="soft">${touch() ? 'Drag to turn. Pinch to zoom. Use two fingers to move.' : 'Drag to turn. Scroll or pinch to zoom. Hold shift, or use two fingers, to move.'}</p></div></div>`;
  const box = el.querySelector('.picture'), p = new Picture(v, box.firstElementChild), slider = el.querySelector('input'); p.draw(); const again = turnable(p, { free: true });
  el.querySelector('.key').innerHTML = Object.entries(v.counts ?? {}).sort((a, b) => b[1].n - a[1].n).map(([n, c]) => `<span><i style="background:#${c.color.toString(16).padStart(6, '0')}"></i>${Math.round(c.n).toLocaleString('en-US')} × ${n}</span>`).join('');
  const names = el.querySelector('[data-do=labels]'), show = () => names.setAttribute('aria-pressed', p.labels); show(); names.hidden = !Object.keys(v.counts ?? {}).length;
  if (slider) slider.oninput = () => { p.e = +slider.value; again(); };
  el.querySelector('.tools').onclick = e => { const d = e.target.dataset.do; if (d === 'labels') { p.labels = !p.labels; show(); } if (d === 'in') p.zoom *= 1.25; if (d === 'out') p.zoom /= 1.25; if (d === 'home') p.home(); if (d) p.draw(); };
  new ResizeObserver(() => p.draw()).observe(box); return v.name;
}
