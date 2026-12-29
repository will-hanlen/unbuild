// The published site has a page for each address, set/hive/, made by tools/addresses.mjs with all its words in it. Browsers load, scroll and go back by themselves, and what stands here only brings the page to life.
// The project itself and the single packed file have one page. There the address after # says what is on the screen, #set/hive, and the page is made here
import { drawings, module } from './files.js';
const $ = id => document.getElementById(id), page = $('page'), nav = $('menu'), button = $('fold'), HOME = document.documentElement.dataset.home, MOVED = { research: 'prior-art', next: 'roadmap', 'organismic-architecture': 'vision', 'vision/draft': 'vision', engine: 'simulator', 'set/brackets': 'research/dropped', 'set/ribs': 'research/dropped', 'set/grooves': 'research/dropped', 'set/belt': 'research/dropped', 'set/settle': 'research/dropped', 'set/feet': 'research/dropped', 'set/star': 'research/dropped', 'set/laths': 'research/dropped', 'set/plates': 'research/dropped', constraints: 'overview' }; // old addresses
const hash = () => { const at = decodeURIComponent(location.hash.slice(1)); return MOVED[at] ?? at; }, address = at => (HOME ? new URL(at === 'overview' ? HOME : HOME + at + '/', location.href).href : '#' + at);
// the menu on a phone. While it is open, the page behind it can be neither reached nor scrolled
const open = () => document.body.classList.contains('menu'), fold = (on, back = true) => { if (on === open()) return; document.body.classList.toggle('menu', on); button.setAttribute('aria-expanded', on); button.setAttribute('aria-label', on ? 'Close menu' : 'Menu'); page.inert = on; if (on) { reveal(); nav.focus({ preventScroll: true }); } else if (back) button.focus({ preventScroll: true }); };
const reveal = () => { const a = nav.querySelector('[aria-current]'); if (a && a.offsetTop + a.offsetHeight > nav.clientHeight) nav.scrollTop = a.offsetTop - nav.clientHeight / 2; };
button.onclick = () => fold(!open()); nav.onclick = e => fold(false, !e.target.closest('a')); addEventListener('keydown', e => e.key === 'Escape' && fold(false)); addEventListener('resize', () => button.offsetWidth || fold(false, false));
// what draws is large, so it is fetched only when a drawing is not far away. The shapes of the first one come at the same time
const near = el => new Promise(go => { const s = new IntersectionObserver(l => { const d = l.find(d => d.isIntersecting); if (!d) return; s.disconnect(); drawings(d.target.dataset.view.split('/')[0]).catch(() => {}); go(); }, { rootMargin: '1000px' }); for (const d of el.querySelectorAll('[data-view]')) s.observe(d); });
// what moves on a page: where it is, which file knows how, and how to begin. Some give back how to end. On the published site the moodboard is laid by a script inside its page
let ends = []; const PARTS = [['[data-view]', 'embed', (m, el) => m.wire(el), near], ['.board', 'board', (m, el) => m.hang(el)], ['#test', 'test', (m, el) => m.test(el.querySelector('#test'))], ['[data-run]', 'again', (m, el) => m.again(el)]];
function live(el) {
  for (const [q, f, begin, when] of PARTS) if (el.querySelector(q) && !(HOME && f === 'board')) Promise.resolve(when?.(el)).then(() => module(`site/${f}.js`)).then(async m => { const end = el.isConnected && (await begin(m, el)); if (end) el.isConnected ? ends.push(end) : end(); });
  el.querySelector('.states')?.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const on = b.getAttribute('aria-pressed') !== 'true'; el.querySelectorAll('.states button').forEach(o => o.setAttribute('aria-pressed', on && o === b)); el.querySelectorAll('[data-is]').forEach(a => (a.hidden = on && a.dataset.is !== b.dataset.state)); });
}
// one drawing on the whole screen, #view/hive/hill. It lies over the page, which stays as it is. inside: it was opened from this page, so closing it is going back
let stage, name = document.title;
async function look(at, inside) {
  const d = (stage = document.createElement('dialog')), set = at.split('/')[1], back = address(set === 'others' ? 'prior-art' : `set/${set}`), leave = e => { e.preventDefault(); inside ? history.back() : location.assign(back); };
  d.className = 'stage'; d.oncancel = leave; d.onclick = e => { if (e.target.closest('.close')) return leave(e); const a = e.target.closest('a[href^="#view/"]'); if (a) { e.preventDefault(); location.replace(a.hash); } }; /* from drawing to drawing, and Close leads back to the page */ page.append(d); d.showModal();
  const title = await (await module('site/embed.js')).whole(d, at.slice(5), back, address).catch(() => false); if (stage !== d) return; if (title === false) return location.replace(address('overview')); document.title = `${title} | Unbuild`; window.ready = at;
}
let here; async function go(e) {
  const at = hash(); stage?.close(); stage?.remove(); stage = null; document.title = name; if (at.startsWith('view/')) return look(at, !!e);
  if (!HOME) return show(at || 'overview'); window.ready = 'page';
  if (at) { const to = address(at); if ((await fetch(to, { method: 'HEAD' })).ok) location.replace(to); } // an old link
}
// only where there is one page for all: a new page starts at the top, and back leads to where one was
let later; async function show(at) {
  if (at === here) return (window.ready = at); clearTimeout(later); const y = history.state?.y ?? 0, { crumbs, menu, PAGES, titled } = await module('site/pages.js'), [kind, ...rest] = at.split('/'), el = document.createElement('article');
  let html; try { html = await PAGES[kind]?.(...rest); } catch (e) { console.error(e); html = `<h1>This page did not load</h1><p>${e.message}</p>`; } if ((hash() || 'overview') !== at) return; if (!html) return location.replace('#overview');
  for (const end of ends.splice(0)) end(); here = at; el.innerHTML = html; const h1 = el.querySelector('h1'); nav.innerHTML = menu(at); $('way').innerHTML = crumbs(at, h1.innerHTML); page.replaceChildren(el); document.title = name = titled(kind, h1.textContent); live(el); reveal(); scrollTo(0, y); window.ready = at;
}
// a drawing that was still loading when the page was left stays empty when the browser brings the page back as it was
if (HOME) { live(page); reveal(); addEventListener('pageshow', e => e.persisted && [...page.querySelectorAll('[data-view]')].some(d => d.failed) && location.reload()); } else { history.scrollRestoration = 'manual'; addEventListener('scroll', () => { clearTimeout(later); later = setTimeout(() => history.replaceState({ y: scrollY }, ''), 100); }); }
addEventListener('hashchange', go); go();
