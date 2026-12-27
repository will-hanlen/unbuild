// The address after # says which page is on the screen: #set/hive, #view/hive/hill, #findings ..
import { wire, whole } from './embed.js';
import { menu, PAGES } from './pages.js';
import { sets } from './files.js';
import { test } from './test.js';
import { again } from './again.js';
const $ = id => document.getElementById(id), page = $('page'), nav = $('menu'), kept = new Map(), scroller = () => (innerWidth > 860 ? page : document.scrollingElement); let here = null, stop = null, turn = 0;
async function go() {
  const now = ++turn, at = decodeURIComponent(location.hash.slice(1)) || 'overview', [kind, ...rest] = at.split('/'), el = document.createElement('article'); let title;
  if (here && !document.body.classList.contains('stage')) kept.set(here, scroller().scrollTop); stop?.(); stop = null; document.body.classList.remove('menu'); $('fold').setAttribute('aria-expanded', false);
  if (kind === 'view') {
    page.replaceChildren(el); document.body.classList.add('stage'); title = await whole(el, rest.join('/'), '#' + (here && !here.startsWith('view') ? here : rest[0] === 'others' ? 'research' : `set/${rest[0]}`));
    if (title === false) { location.replace('#overview'); return; } if (innerWidth <= 860) scrollTo(0, 0);
  } else {
    const make = PAGES[kind] ?? PAGES.overview; let html; try { html = await make(...rest); } catch (e) { console.error(e); html = `<h1>This page did not load</h1><p>${e.message}</p>`; } if (now !== turn) return; html ??= await PAGES.overview();
    el.innerHTML = html; document.body.classList.remove('stage'); page.replaceChildren(el); wire(el); scroller().scrollTop = kept.get(at) ?? 0; title = el.querySelector('h1').textContent; here = at;
    const t = el.querySelector('#test'); if (t) stop = await test(t); else if (el.querySelector('[data-run]')) stop = again(el);
    el.querySelector('.states')?.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const on = b.getAttribute('aria-pressed') !== 'true'; el.querySelectorAll('.states button').forEach(o => o.setAttribute('aria-pressed', on && o === b)); el.querySelectorAll('[data-is]').forEach(a => (a.hidden = on && a.dataset.is !== b.dataset.state)); });
  }
  document.title = title === 'Unbuild' ? title : `${title}, Unbuild`; const mark = kind === 'view' ? here : at; for (const a of nav.children) a.hash === '#' + mark ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); nav.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' }); window.ready = at;
}
$('fold').onclick = () => $('fold').setAttribute('aria-expanded', document.body.classList.toggle('menu'));
addEventListener('keydown', e => { if (e.key === 'Escape') page.querySelector('.close')?.click(); });
addEventListener('hashchange', go); sets(); go(); nav.innerHTML = await menu(); for (const a of nav.children) if (a.hash === (location.hash || '#overview')) a.setAttribute('aria-current', 'page');
