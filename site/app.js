// The address after # says which page is on the screen: #set/hive, #view/hive/hill, #findings ..
import { wire, whole } from './embed.js';
import { menu, PAGES } from './pages.js';
import { phone, sets } from './files.js';
import { test } from './test.js';
import { again } from './again.js';
const fold = on => { document.body.classList.toggle('menu', on); $('fold').setAttribute('aria-expanded', on); $('fold').textContent = on ? 'Close menu' : 'Menu'; };
const $ = id => document.getElementById(id), page = $('page'), nav = $('menu'), kept = new Map(), scroller = () => (phone() ? document.scrollingElement : page); history.scrollRestoration = 'manual'; let here = null, stop = null, turn = 0;
async function go() {
  const now = ++turn, at = decodeURIComponent(location.hash.slice(1)) || 'overview', [kind, ...rest] = at.split('/'), el = document.createElement('article'); let title;
  if (here && !document.body.classList.contains('stage')) kept.set(here, scroller().scrollTop); stop?.(); stop = null; fold(false);
  if (kind === 'view') {
    page.replaceChildren(el); document.body.classList.add('stage'); title = await whole(el, rest.join('/'), '#' + (here && !here.startsWith('view') ? here : rest[0] === 'others' ? 'research' : `set/${rest[0]}`));
    if (title === false) { location.replace('#overview'); return; } if (phone()) scrollTo(0, 0);
  } else {
    const make = PAGES[kind] ?? PAGES.overview; let html; try { html = await make(...rest); } catch (e) { console.error(e); html = `<h1>This page did not load</h1><p>${e.message}</p>`; } if (now !== turn) return; html ??= await PAGES.overview();
    el.innerHTML = html; document.body.classList.remove('stage'); page.replaceChildren(el); wire(el); scroller().scrollTop = kept.get(at) ?? 0; title = el.querySelector('h1').textContent; here = at;
    const t = el.querySelector('#test'); if (t) stop = await test(t); else if (el.querySelector('[data-run]')) stop = again(el);
    el.querySelector('.states')?.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const on = b.getAttribute('aria-pressed') !== 'true'; el.querySelectorAll('.states button').forEach(o => o.setAttribute('aria-pressed', on && o === b)); el.querySelectorAll('[data-is]').forEach(a => (a.hidden = on && a.dataset.is !== b.dataset.state)); });
  }
  document.title = title === 'Unbuild' ? title : `${title}, Unbuild`; const mark = kind === 'view' ? here : at; for (const a of nav.children) a.hash === '#' + mark ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); nav.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' }); window.ready = at;
}
$('fold').onclick = () => fold(!document.body.classList.contains('menu')); nav.onclick = e => e.target.closest('a') && fold(false);
addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (document.body.classList.contains('menu')) fold(false); else page.querySelector('.close')?.click(); });
addEventListener('hashchange', go); sets(); go(); nav.innerHTML = await menu(); for (const a of nav.children) if (a.hash === (location.hash || '#overview')) a.setAttribute('aria-current', 'page');
