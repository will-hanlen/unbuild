// The moodboard: walls of pictures and nothing else. What hangs where, and the words for people who cannot see it, stand in memory/moodboard.md
import { picture, text } from './files.js';
import { notes } from './notes.js';
const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'), icon = d => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const BACK = icon('M15 5l-7 7 7 7'), ON = icon('M9 5l7 7-7 7'), SHUT = icon('M5 5l14 14M19 5L5 19'), bars = n => icon(Array.from({ length: n }, (_, i) => { const w = (18 - 3 * (n - 1)) / n, x = 3 + i * (w + 3); return `M${x} 5h${w}v14h${-w}z`; }).join(''));
// a heading of the first order is a wall: `Its name | its address`. `file: address width × height color`
export async function walls() {
  const { parts, entries } = notes(await text('memory/moodboard.md'));
  return Object.keys(parts).map(head => { const [name, id] = head.split(' | '); return { name, id, pictures: entries.filter(e => e.part === head).map(e => { const [f, w, , h, tone] = e.meta.file.split(' '); return { ...e.meta, file: f, w: +w, h: +h, tone, title: e.title, alt: `${e.body} ${e.title}, ${e.meta.who ? e.meta.who + ', ' : ''}${e.meta.when}.` }; }) }; });
}
const img = (p, alt = p.alt) => `<img src="${esc(picture(p.file))}" alt="${esc(alt)}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async">`, shape = p => `style="--r:${(p.w / p.h).toFixed(4)};--tone:${p.tone}"`;
// the large view says what the alt text says, and the name of the file. A picture whose license asks for it also links to the license and to where it comes from; who made it stands in the text
const link = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noreferrer">${esc(t)}</a>`, credit = p => { const [, name, url] = p.license.match(/^(CC BY\S* \S+) (https:\S+)$/) ?? []; return name ? `${link(url, name)} · ${link(p.from, 'Source')}${p.cropped ? ' · Cropped' : ''}` : ''; };
export async function board(id) {
  const W = await walls(), at = W.findIndex(w => w.id === id), wall = W[at], next = W[(at + 1) % W.length]; if (id && !wall) return null;
  if (globalThis.PACKED && !PACKED.picture(W[0].pictures[0].file)) return '<h1>Moodboard</h1><p class="lead">The pictures of the moodboard are too heavy for this single file. They hang on the published site.</p>';
  if (!id) return `<h1 class="unseen">Moodboard</h1><div class="board doors-of" data-door>${W.map(w => `<a class="hang" href="#moodboard/${w.id}" ${shape(w.pictures[0])}>${img(w.pictures[0])}<b>${w.name}</b></a>`).join('')}</div>`;
  return `<h1 class="unseen">${wall.name}</h1><div class="board-bar"><div role="group" aria-label="How many pictures in a row">${['Few', 'Some', 'Many'].map((t, i) => `<button data-many="${i}" aria-label="${t} in a row" aria-pressed="${i === 1}">${bars(i + 1)}</button>`).join('')}</div></div>
  <div class="board">${wall.pictures.map(p => `<button class="hang" ${shape(p)}${credit(p) && ` data-credit="${esc(credit(p))}"`}>${img(p)}</button>`).join('')}</div>
  <a class="hang onward" href="#moodboard/${next.id}" ${shape(next.pictures[0])} aria-label="The next wall: ${next.name}. ${esc(next.pictures[0].alt)}">${img(next.pictures[0])}<i>${ON}</i></a>
  <dialog class="alone" aria-label="One picture"><div><img alt=""></div><button data-go="-1" aria-label="The picture before">${BACK}</button><button data-go="1" aria-label="The next picture">${ON}</button><button data-go="0" aria-label="Close">${SHUT}</button><p><span aria-hidden="true"></span><small></small></p></dialog>`;
}
// Rows of equal height that fill the width exactly. The breaks are chosen for the whole wall at once, so that every row comes as near as possible to the same height and the last one is no exception. Without this the style sheet makes rows that are nearly as good
export function rows(R, width, gap, height) {
  const n = R.length, cost = [0], from = [0];
  for (let j = 1; j <= n; j++) { cost[j] = Infinity; for (let i = j - 1, sum = 0; i >= 0; i--) { sum += R[i]; const h = (width - gap * (j - 1 - i)) / sum, c = cost[i] + Math.log(h / height) ** 2 * (j - i); if (c < cost[j]) { cost[j] = c; from[j] = i; } if (h < height / 3) break; } }
  const out = []; for (let j = n; j > 0; j = from[j]) out.unshift([from[j], j]); return out.map(([i, j]) => ({ i, j, h: (width - gap * (j - 1 - i)) / R.slice(i, j).reduce((a, b) => a + b, 0) }));
}
const KEY = 'moodboard in a row'; let many = 1; try { many = +(localStorage.getItem(KEY) ?? 1); } catch {}
const phone = w => w < 600, IN = w => (phone(w) ? [1, 2, 3] : w < 1000 ? [2, 3, 5] : [2, 4, 6]);
export function hang(el) {
  const B = el.querySelector('.board'); if (!B) return null; const H = [...B.children], R = H.map(h => +h.style.getPropertyValue('--r')), door = 'door' in B.dataset, buttons = [...el.querySelectorAll('[data-many]')]; let had = 0;
  const lay = again => { const w = B.clientWidth; if (!w || (w === had && !again)) return; had = w; const n = door ? (phone(w) ? 1 : w < 1000 ? 2 : 3) : IN(w)[many], gap = parseFloat(getComputedStyle(B).columnGap), mid = R.map(r => Math.min(r, 2.2)).reduce((a, b) => a + b, 0) / R.length;
    for (const { i, j, h } of rows(R, w - 0.5, gap, w / n / mid)) for (let k = i; k < j; k++) H[k].style.cssText = `--r:${R[k]};--tone:${H[k].style.getPropertyValue('--tone')};flex:0 0 ${(R[k] * h).toFixed(3)}px`; };
  const show = () => buttons.forEach(b => b.setAttribute('aria-pressed', +b.dataset.many === many)); show(); lay();
  const seen = new ResizeObserver(() => lay()); seen.observe(B);
  // the picture in the middle of the screen stays there when the rows change
  for (const b of buttons) b.onclick = () => { const mid = innerHeight / 2, k = H.map(h => h.getBoundingClientRect()).reduce((a, r, i, l) => (Math.abs(r.top + r.bottom - 2 * mid) < Math.abs(l[a].top + l[a].bottom - 2 * mid) ? i : a), 0), top = B.getBoundingClientRect().top >= 0; many = +b.dataset.many; try { localStorage.setItem(KEY, many); } catch {} show(); lay(true); if (!top) H[k].scrollIntoView({ block: 'center' }); };
  const D = el.querySelector('dialog'); if (!D) return () => seen.disconnect();
  const big = D.querySelector('img'), [said, from] = D.querySelector('p').children; let k = 0;
  const go = i => { k = (i + H.length) % H.length; const s = H[k].querySelector('img'); big.removeAttribute('src'); big.width = s.getAttribute('width'); big.height = s.getAttribute('height'); big.alt = s.alt; said.textContent = s.alt; from.innerHTML = s.getAttribute('src').split('/').pop() + (H[k].dataset.credit ? ' · ' + H[k].dataset.credit : ''); big.style.setProperty('--r', R[k]); big.style.background = H[k].style.getPropertyValue('--tone'); big.src = s.src; for (const d of [1, -1]) new Image().src = H[(k + d + H.length) % H.length].querySelector('img').src; };
  H.forEach((h, i) => (h.onclick = () => { go(i); D.showModal(); })); D.onclose = () => { H[k].scrollIntoView({ block: 'nearest' }); H[k].focus({ preventScroll: true }); };
  D.onclick = e => { const d = e.target.closest('button')?.dataset.go; if (d === undefined ? e.target === D : d === '0') D.close(); else if (d) go(k + +d); };
  D.onkeydown = e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); go(k + d); } };
  let x = null, y; D.onpointerdown = e => { x = e.isPrimary && e.pointerType !== 'mouse' ? e.clientX : null; y = e.clientY; }; D.onpointercancel = () => (x = null); D.onpointerup = e => { if (x === null) return; const dx = e.clientX - x, dy = e.clientY - y; x = null; if (Math.abs(dx) > 40 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(k - Math.sign(dx)); };
  return () => { seen.disconnect(); D.open && D.close(); };
}
