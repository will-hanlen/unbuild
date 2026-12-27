// The address after # says which page is on the screen: #set/hive, #view/hive/hill, #findings ..
// The published site has a real address for each page, set/hive/, already filled with its words (tools/addresses.mjs). There only #view/.. stays behind a #
import { wire, whole } from './embed.js';
import { menu, PAGES, titled } from './pages.js';
import { phone, sets } from './files.js';
import { test } from './test.js';
import { again } from './again.js';
import { hang } from './board.js';
const fold = on => { document.body.classList.toggle('menu', on); $('fold').setAttribute('aria-expanded', on); $('fold').textContent = on ? 'Close menu' : 'Menu'; };
// marks the page in the menu. A set stands there only while it is open, below Piece sets
let marked; const current = async at => {
  marked = at; const s = (await sets()).find(s => at === `set/${s.id}`); if (marked !== at) return; const find = u => [...nav.children].find(a => a.getAttribute('href') === address(u)), all = find('sets'); if (!all) return;
  for (const a of [...nav.children]) if (a.getAttribute('href').includes('set/') && a !== find(at)) a.remove();
  if (s && !find(at)) { const a = document.createElement('a'); a.className = 'sub'; a.href = address(at); a.textContent = s.name; all.after(a); }
  const on = find(at.startsWith('moodboard/') ? 'moodboard' : at); for (const a of nav.children) a === on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); on?.scrollIntoView({ block: 'nearest' });
};
const $ = id => document.getElementById(id), page = $('page'), nav = $('menu'), kept = new Map(), scroller = () => (phone() ? document.scrollingElement : page); history.scrollRestoration = 'manual'; let here = null, stop = null, turn = 0;
const HOME = document.documentElement.dataset.home && new URL(document.documentElement.dataset.home, location.href), address = (at = 'overview') => (HOME && !at.startsWith('view/') ? new URL(at === 'overview' ? '' : at + '/', HOME).pathname : '#' + at);
const MOVED = { research: 'prior-art' }; // old addresses
const where = () => (at => MOVED[at] ?? at)(decodeURIComponent(location.hash.slice(1)) || (HOME && location.pathname.slice(HOME.pathname.length).replace(/(index\.html)?\/*$/, '')) || 'overview'), real = el => { if (HOME) for (const a of el.querySelectorAll('a[href^="#"]')) a.setAttribute('href', address(a.getAttribute('href').slice(1) || 'overview')); };
let seen; const moved = () => { if (seen !== location.href) go(); };
async function go() {
  if (HOME && location.hash && !location.hash.startsWith('#view/')) history.replaceState(null, '', address(where())); seen = location.href; // an old link
  if (!HOME && MOVED[location.hash.slice(1)]) { history.replaceState(null, '', address(where())); seen = location.href; }
  const now = ++turn, at = where(), [kind, ...rest] = at.split('/'), el = document.createElement('article'); let title;
  if (here && !document.body.classList.contains('stage')) kept.set(here, scroller().scrollTop); stop?.(); stop = null; fold(false);
  if (kind === 'view') {
    page.replaceChildren(el); document.body.classList.add('stage'); title = await whole(el, rest.join('/'), address(here && !here.startsWith('view') ? here : rest[0] === 'others' ? 'prior-art' : `set/${rest[0]}`));
    if (title === false) { history.replaceState(null, '', address()); go(); return; } if (phone()) scrollTo(0, 0);
  } else {
    let html; try { html = await PAGES[kind]?.(...rest); } catch (e) { console.error(e); html = `<h1>This page did not load</h1><p>${e.message}</p>`; } if (now !== turn) return; if (!html) { history.replaceState(null, '', address()); go(); return; } // no such page
    if (!here && page.firstElementChild) kept.set(at, scroller().scrollTop); el.innerHTML = html; real(el); document.body.classList.remove('stage'); page.replaceChildren(el); wire(el); if (kind === 'moodboard') stop = hang(el); scroller().scrollTop = kept.get(at) ?? 0; title = el.querySelector('h1').textContent; here = at;
    const t = el.querySelector('#test'); if (t) stop = await test(t); else if (el.querySelector('[data-run]')) stop = again(el);
    el.querySelector('.states')?.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const on = b.getAttribute('aria-pressed') !== 'true'; el.querySelectorAll('.states button').forEach(o => o.setAttribute('aria-pressed', on && o === b)); el.querySelectorAll('[data-is]').forEach(a => (a.hidden = on && a.dataset.is !== b.dataset.state)); });
  }
  document.title = titled(kind, title); const mark = kind === 'view' ? here ?? (rest[0] === 'others' ? 'prior-art' : `set/${rest[0]}`) : at; await current(mark); if (now === turn) window.ready = at;
}
$('fold').onclick = () => fold(!document.body.classList.contains('menu')); nav.onclick = e => e.target.closest('a') && fold(false);
addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (document.body.classList.contains('menu')) fold(false); else page.querySelector('.close')?.click(); });
addEventListener('hashchange', moved); addEventListener('popstate', moved);
// a link to another page of the published site changes only what is on the screen
if (HOME) addEventListener('click', e => { const a = e.target.closest?.('a[href]'); if (!a || a.target || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.origin !== HOME.origin || !a.pathname.startsWith(HOME.pathname) || a.hash) return; e.preventDefault(); if (a.href !== location.href) history.pushState(null, '', a.href); go(); });
// the picture at the end of a wall leads to the top of the next one, also when that has been seen before
page.addEventListener('click', e => { const a = e.target.closest('a[data-top]'); if (a) kept.delete(a.dataset.top); });
sets(); go(); nav.innerHTML = await menu(); real(nav); current(marked ?? where());
