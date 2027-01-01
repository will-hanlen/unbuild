// What stands on each page. The words come from memory/ and sets/, only headings are written here
import { board } from './board.js';
import { figure, photo, still, tile } from './embed.js';
import { drawings, json, module, picture, sets, text } from './files.js';
import { bullets, holds, html, notes, quicks, rests, said } from './notes.js';
export const STATES = { 'most promising': 0x2f7d4f, 'passes some tests': 0xeda64c, 'fails some tests': 0xc94f2e, 'only sketched': 0xfff2dc, 'not for houses': 0x6d777b }, css = c => '#' + c.toString(16).padStart(6, '0');
// the layers of a building, as those of a body: the word in `part:` of a set.md, its name, what it is in a body, what it does. A set without `part` is structure
export const LAYERS = [['structure', 'Structure', 'The bones', 'Carries everything else, in storm and snow.'], ['weathering', 'Weathering', 'The skin', 'Keeps out rain, wind and sun. Wears out first.'], ['interior', 'Interior', 'The organs', 'Places to sit, sleep, cook, work and store things.'], ['gardening', 'Gardening', 'The leaves', 'Take in sun and rain, and grow food.']], layer = s => s.part ?? 'structure';
const state = s => `<span class="state"><i style="background:${css(STATES[s.state])}"></i>${s.state[0].toUpperCase() + s.state.slice(1)}</span>`, mark = (c, t) => `<span class="mark ${c}">${t}</span>`, top = s => s.top.split(', '), whole = S => S.filter(s => !s.part), parts = S => S.filter(s => s.part);
const front = S => S.filter(s => !s.learned); // the sets we work on. The others have a line `learned:` and stand in the archive
const memory = async f => notes(await text(`memory/${f}.md`)), RUNS = async () => ({ hive: await json('sets/hive/runs.json'), ...quicks(await json('tests/runs.json')) });
// where an entry of the memory stands on the site, and its words
const PLACE = { F: 'findings', Q: 'roadmap', W: 'roadmap', C: 'overview', D: 'research/dropped', I: 'research/ideas', A: 'prior-art', L: 'prior-art', P: 'prior-art', E: 'simulator' }, FILES = { F: 'findings', Q: 'questions', W: 'plan', C: 'constraints', D: 'dropped', I: 'ideas', A: 'prior-art', L: 'prior-art', P: 'prior-art', E: 'numbers' };
async function linker(...letters) { const by = new Map(); for (const f of new Set(letters.map(l => FILES[l]))) for (const e of (await memory(f)).entries) for (const id of [e.id, ...(e.meta.also?.split(', ') ?? [])]) by.set(id, e); return id => { const e = by.get(id), old = e && holds(e) ? id[0] === 'F' && !e.meta.front : e && rests(e); return [`#${old ? 'research/archive' : PLACE[id[0]]}`, e?.title ?? id]; }; }
const HOW = { calculated: ['ok', 'Calculated'], 'by hand': ['open', 'By hand'], seen: ['ok', 'Seen in real buildings'], read: ['open', 'Read'], judgment: ['open', 'Our judgment'], guess: ['bad', 'A guess'] };

// the drawings at the end of the front page
const SHOWN = ['basalt/court', 'banyan/living', 'batwing/row', 'fungus/weekend', 'mangrove/street'];
async function overview() {
  const S = await sets(), gone = (await memory('dropped')).entries;
  const show = async (at, wide) => { const [id, name] = at.split('/'), v = (await drawings(id)).all.get(name); if (!v) throw new Error('no drawing ' + at); const up = wide === 'part' && v.frame === 'end'; return figure(at, v, { bare: !up, plays: up ? 'e' : 't', title: `Set: <a href="#set/${id}">${S.find(s => s.id === id).name}</a>`, text: '' }); }, part = async (h, words, at) => `<section class="beside"><div><h2>${h}</h2>${words}</div>${await show(at, 'part')}</section>`;
  const musts = (await memory('constraints')).entries.filter(holds), parts = (await text('memory/overview.md')).trim().split(/^## /m).slice(1).map(t => t.replace('{drawn}', S.length + gone.length).replace('{dropped}', gone.length));
  return `<h1>Unbuild</h1><p class="lead">Research on radically modular buildings</p>
  <p class="lead">Designing a “lego” for off-grid mega-structures</p>
  ${await part('The constraints', `<div class="musts">${[...new Set(musts.map(e => e.part))].map(part => `<section><h3>${part}</h3><ul>${musts.filter(e => e.part === part).map(e => `<li>${e.title.replace(/(\d) /g, '$1&nbsp;')}</li>`).join('')}</ul></section>`).join('')}</div>`, 'banyan/round')}
  ${(await Promise.all(parts.map(async t => { const [h, ...l] = t.trim().split(/\n{2,}/), at = l.pop().match(/^drawing: (\S+)$/)?.[1]; if (!at) throw new Error(`${h}: no drawing at its end`); return part(h, html(l.join('\n\n')).replace(/<p>(<a )([^>]*>[^<]*<\/a><\/p>)/g, '<p>$1class="go" $2'), at); }))).join('')}
  <h2>Examples</h2><div class="pair small">${(await Promise.all(SHOWN.map(at => show(at)))).join('')}</div>`;
}
// an essay: headings, paragraphs, and lines `drawing: set/view`, each a small drawing. After it, if its own words do not fit here: ` | name | text`. And lines `picture: site/dream.jpg | what it shows, for people who cannot see it | caption`, a picture that does not move
async function essay(more) {
  if (more) return;
  const [head, ...parts] = (await text('memory/organism.md')).trim().split(/^## /m), [title, lead, ...start] = head.split(/\n{2,}/);
  const show = async l => (await Promise.all(l.map(async p => { if (p.startsWith('picture:')) { const [f, shows, words, ...no] = p.slice(8).split('|').map(t => t.trim()); if (!words || no.length) throw new Error('a picture needs a file, what it shows, and a caption'); return `<div class="pair aside">${still(picture(f), shows, words)}</div>`; } const at = p.match(/^drawing: (([\w-]+)\/([\w-]+))(?: \| (.+?) \| (.+))?$/); if (!at) return html(p); const v = (await drawings(at[2])).all.get(at[3]); if (!v) throw new Error('no drawing ' + at[1]); return `<div class="pair aside">${figure(at[1], at[4] ? { ...v, name: at[4], text: at[5] } : v, { wide: true })}</div>`; }))).join('');
  return `<h1>${title.slice(2).split(' | ')[0]}</h1><p class="sub">${title.split(' | ')[1]}</p>${html(lead).replace('<p>', '<p class="lead">')}${await show(start)}${(await Promise.all(parts.map(async t => { const [h, ...l] = t.trim().split(/\n{2,}/); return `<h2>${h}</h2>${await show(l)}`; }))).join('')}`;
}
async function all() {
  const all = await sets(), S = front(all);
  return `<h1>Piece sets</h1><p class="lead">A piece set is like a box of toy bricks: a few shapes, and a way to lock them together.</p>${LAYERS.map(([id, name, body, does]) => { const own = S.filter(s => layer(s) === id); return `<h2>${name}</h2><p><b>${body}.</b> ${does}${own.length ? '' : ' No set yet: <a href="#roadmap">roadmap</a>.'}</p>${own.length ? `<div class="wall">${own.map(s => tile(`${s.id}/${top(s)[0]}`, `#set/${s.id}`, s.name, `<span class="soft">${s.line}</span>${state(s)}`)).join('')}</div>` : ''}`; }).join('')}
  <h2>Archive</h2><p>${all.length - S.length} sets that we do not work on now, and what we learned from each: <a href="#research/archive">archive</a>.</p>`;
}
const judge = r => (r.share > 1 ? 'fails' : r.mm > r.most ? 'over' : r.share > 0.99 || r.mm > 0.99 * r.most ? 'edge' : 'ok'), SAY = { ok: ['ok', 'Passes'], edge: ['open', 'At the limit'], over: ['bad', 'Moves too much'], fails: ['bad', 'Too weak'] };
const tally = R => { const l = R.groups.flatMap(g => g.runs).map(judge), n = k => l.filter(v => v === k).length; return { all: l.length, ok: n('ok'), edge: n('edge') }; };
const table = (R, id) => `<div class="table runs"><table>${R.groups.map((g, i) => `<tr><th>${g.name}<div class="soft">${g.note}</div></th><th>Strength used</th><th>Movement</th><th></th><th></th></tr>${g.runs.map((r, k) => `<tr><td>${r.what}</td><td data-t="Strength used">${Math.round(r.share * 100)}%</td><td data-t="Movement">${r.mm.toFixed(1)} of ${r.most} mm</td><td>${mark(...SAY[judge(r)])}</td><td>${R.quick ? '' : `<button class="again" data-run="${id}/${i}/${k}">Calculate again</button><div class="soft" aria-live="polite"></div>`}</td></tr>`).join('')}`).join('')}</table></div>`;
const more = (title, note, body, open) => `<details${open ? ' open' : ''}><summary><b>${title}</b><span>${note}</span></summary><div class="in">${body}</div></details>`, many = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;
// all pieces of a list, each with a drawing to turn. in: the buildings that show a piece nobody has described
const wall = (l, at, D) => `<div class="wall">${l.map(p => { const more = `<span class="soft">${[p.size && p.size + (p.without ? ` without ${p.without}` : ''), p.kg && p.kg + ' kg', p.wood, p.note && p.note[0].toUpperCase() + p.note.slice(1), p.unseen && 'In no drawing of a building yet', p.in && 'Seen in: ' + p.in.slice(0, 2).map(v => D.all.get(v)).map(v => `<a href="#view/${at(v)}">${v.name}</a>`).join(', ')].filter(Boolean).join('<br>')}</span>`; return p.view ? figure(at(p.view), { name: p.name, slide: p.slide && [p.slide] }, { more }) : `<figure><figcaption><b>${p.name}</b><br>${more}<br><span class="soft">No drawing yet</span></figcaption></figure>`; }).join('')}</div>`;
async function one(id) {
  const s = (await sets()).find(q => q.id === id); if (!s) return null; const away = s.learned ? `<p><b>In the <a href="#research/archive">archive</a>.</b> What we learned: ${s.learned}</p>` : ''; const D = await drawings(id), P = s.parts, to = await linker('F', 'Q', 'P', 'C'), runs = await RUNS(), say = t => html(said(t, runs), to), at = v => `${id}/${v.id}`;
  // first a few drawings of buildings, at the end only those that have not been shown
  const first = [...new Set([...top(s).map(t => D.draw.find(v => v.id === t)).filter(Boolean), ...D.draw])].slice(0, 3), rest = D.draw.filter(v => !first.includes(v) && !(P['From key to building'] ?? '').includes(`drawing: ${v.id}\n`)), R = runs[id];
  // a set may tell how it goes together, step by step, each with its drawing. Then these drawings are not shown again
  const story = (P['From key to building'] ?? '').split(/^### /m).slice(1).map(t => { const [h, ...r] = t.trim().split('\n'), l = r.join('\n').trim().split(/\n{2,}/), d = l.at(-1).match(/^drawing: (\S+)$/)?.[1]; if (d) l.pop(); const v = d && D.all.get(d); if (d && !v) throw new Error(`${id}: no drawing ${d}`); return { h, v, t: l.join('\n\n') }; }), told = story.map(s => s.v), locks = D.locks.filter(v => !told.includes(v));
  // the first table of "Does it work?" is always seen, each part under a ### is folded. So is everything after it
  const [sum, ...folds] = P['Does it work?'].split(/^### /m).map(p => p.trim()), cut = p => [p.slice(0, p.indexOf('\n')), p.slice(p.indexOf('\n') + 1).trim()], none = k => D.pieces.filter(p => !p[k]).map(p => p.name.toLowerCase()), bare = none('size').filter(n => none('kg').includes(n)), miss = [['No size and weight yet', bare], ['No size yet', none('size').filter(n => !bare.includes(n))], ['Not weighed', none('kg').filter(n => !bare.includes(n))]].filter(([, l]) => l.length);
  const tests = R && more(R.quick ? 'Quick looks' : 'All tests', `passes ${tally(R).ok} of ${tally(R).all}`, `<p class="soft">Limit: 100% of strength.${R.quick ? (id === 'cuttlebone' ? ' Test the single room yourself: <a href="#simulator">How we test</a>.' : '') : ' "Calculate again" runs in your browser: about ten seconds for one room, a minute for three.'}</p>${table(R, id)}`);
  return `<h1>${s.name}</h1><p class="lead">${s.line}</p><p class="soft">${LAYERS.find(l => l[0] === layer(s)).slice(1, 3).join(': ').replace(': The', ', the')} of a building</p>${state(s)}${away}
  <h2>Examples</h2><div class="pair">${first.map((v, i) => figure(at(v), v, { wide: !i })).join('')}</div>
  ${story.length ? `<h2>From key to building</h2><ol class="story">${story.map(({ h, v, t }) => `<li${v ? '' : ' class="bare"'}><div><h3>${h}</h3>${say(t)}</div>${v ? figure(at(v), v, { title: '', text: '', plays: v.slide ? 'e' : '' }) : ''}</li>`).join('')}</ol>` : ''}
  <h2>${story.length ? 'Lock and unlock' : 'How it locks'}</h2>${story.length && !locks.length ? '' : locks.length ? `<div class="pair">${locks.map(v => figure(at(v), v)).join('')}</div>` : '<p>No moving drawing: the lock is not decided.</p>'}${P['To lock'] ? `<div class="hands"><div><h3>To lock</h3>${say(P['To lock'])}</div><div><h3>To unlock</h3>${say(P['To unlock'])}</div></div>` : ''}
  <h2>The pieces</h2><p>${many(D.pieces.length + D.plain.length, 'kind')}${D.plain.length ? `: ${D.pieces.length} described, ${D.plain.length} only sketched so far` : ''}. Sizes in centimeters.${miss.map(([t, l]) => ` ${t}: ${l.join(', ')}.`).join('')}</p>${wall(D.pieces, at, D)}
  ${D.plain.length ? `<h3>Only sketched so far</h3><p>They stand in the drawings. How they are made, what they weigh and how they lock is open.</p>${wall(D.plain, at, D)}` : ''}
  <h2>Does it work?</h2>${say(sum)}${tests || ''}${folds.map(cut).map(([t, b]) => more(t, '', say(b))).join('')}
  <h2>More about it</h2>${[['The idea', ''], ['Open questions', bullets(P['Open questions']).length], ['Not decided yet', bullets(P['Not decided yet']).length], ['Where it comes from', '']].filter(([k]) => P[k]).map(([k, n]) => more(k, n, say(P[k]))).join('')}
  ${rest.length ? `<h2>More drawings</h2><div class="pair">${rest.map(v => figure(at(v), v)).join('')}</div>` : ''}`;
}
async function engine() {
  const how = await memory('method'), { textbook, LIMIT } = await module('engine/textbook.js'), sums = textbook(), pc = v => (Math.abs(v) < 5e-4 ? '0.0%' : `${v < 0 ? '−' : '+'}${Math.abs(100 * v).toFixed(1)}%`);
  const { entries } = await memory('numbers'), tried = (await memory('trust')).entries, to = await linker('Q'), R = await json('tests/runs.json'), show = v => Object.entries(v).map(([k, x]) => `${k} ${Array.isArray(x) ? x.join(' / ') : x === null ? 'none' : x === true ? 'yes' : x}`).join(', ');
  return `<h1>How we test</h1><p class="lead">A program that takes a building, loads it with storm or snow, and shows which piece breaks first. It runs here, in your browser.</p><div id="test"></div>
  <h2>How far to trust it</h2><p><b>Good enough to compare ideas, not to say that a building is safe.</b> Most joint strengths are guesses. <a href="#set/hive">Hive</a> also has a finer calculation.</p>
  <div class="hands"><div><h3>Counted</h3><ul><li>plates and sticks that bend</li><li>joints with a little play</li><li>wind from eight directions</li><li>the extra push of weight on a building that leans</li><li>snow</li></ul></div><div><h3>Not counted</h3><ul><li>plates that buckle</li><li>holes in the wood, uneven plates</li><li>friction, aging</li><li>earthquakes, fire</li><li>mistakes made while building</li><li>whether the ground can carry the building</li></ul></div></div>
  <h2>${how.title}</h2>${html(how.about, to)}${how.entries.map(e => `<h3>${e.title}</h3>${html(e.body, to)}`).join('')}
  <h2>Compared with exact answers</h2><p>Problems that can also be solved on paper. The limit of ${100 * LIMIT}% was set before the first try.</p><div class="table"><table><tr class="head"><th>Problem</th><th>On paper</th><th>Simulator</th><th>Difference</th></tr>${sums.map(c => `<tr><td><b>${c.name}</b><div class="soft">Tests ${c.what}. On paper: ${c.paper}</div></td><td data-t="On paper">${c.exact.toFixed(2)} mm</td><td data-t="Simulator">${c.got.toFixed(2)} mm</td><td data-t="Difference">${mark(Math.abs(c.off) < LIMIT ? 'ok' : 'bad', pc(c.off))}</td></tr>`).join('')}</table></div><p>Short, deep plates still come out too stiff. With triangles half as wide the difference is below 5%. The movement of whole buildings hardly changes with a finer net, because most of it comes from the joints. <b>The strength used can rise by up to a quarter with a finer net,</b> so a result just below 100% is not a pass. See <a href="#findings">Findings</a>.</p>
  <h2>What we test</h2><div class="table"><table>${(await memory('constraints')).entries.filter(holds).map(e => `<tr><td><b>${e.title}</b></td><td>${mark(...{ yes: ['ok', 'Yes'], partly: ['open', 'Partly'], 'not yet': ['bad', 'Not yet'] }[e.meta.tested])}<div class="soft">${html(e.body.split('How: ')[1], to)}</div></td></tr>`).join('')}</table></div>
  <h2>Compared with real experiments</h2><p>Eight published experiments. The first six were calculated with our older program, which worked differently. <b>Today’s program has tried the last two. It missed the frame. For the wall, the strength came out a fifth too low, but real joints gave way much more than ours.</b></p><div class="table"><table>${tried.map(e => `<tr><td><h3>${e.title}</h3>${html(e.body, to)}<span class="soft">${html(e.meta.read, to).replace(/<\/?p>/g, '')}</span></td><td>${mark({ good: 'ok', fair: 'open', poor: 'bad' }[e.meta.verdict], { good: 'Close', fair: 'Partly right', poor: 'Wrong' }[e.meta.verdict])}</td></tr>`).join('')}</table></div>
  <h2>Worst of ${R.loads} kinds of weather</h2><div class="table"><table><tr class="head"><th>Building</th><th>Worst weather</th><th>Strength used</th><th>Movement</th></tr>${R.forms.map(f => `<tr><td><b>${f.name}</b></td><td data-t="Worst weather">${f.worst.load.replace(/^presses (\d+)/, 'Storm that presses, from $1°').replace(/^lifts (\d+)/, 'Storm that lifts, from $1°').replace(/^snow.*/, 'Snow all over').replace(/^half.*/, 'Snow on one half')}</td><td data-t="Strength used">${mark(f.worst.share > 1 ? 'bad' : 'ok', Math.round(f.worst.share * 100) + '%')}</td><td data-t="Movement">${mark(f.moves > 20 ? 'bad' : 'ok', f.moves.toFixed(0) + ' mm')}</td></tr>`).join('')}</table></div>
  <h2>The numbers it starts from</h2><div class="small">${entries.filter(holds).map(e => more(e.title, HOW[e.meta.how]?.[1] ?? e.meta.how, `<p><code>${show(JSON.parse(e.meta.value))}</code></p>${html(e.body, to)}`)).join('')}</div>`;
}
async function findings() {
  const [F, runs] = await Promise.all([memory('findings'), RUNS()]), to = await linker('F', 'Q', 'C'), E = F.entries.filter(e => holds(e) && e.meta.front);
  return `<h1>Findings</h1><p>Nothing has been built. How far to trust a calculation: <a href="#simulator">How we test</a>. Older findings: <a href="#research/archive">archive</a>.</p>
  ${Object.entries(F.parts).filter(([p]) => E.some(e => e.part === p)).map(([p, about]) => `<h2>${p}</h2>${html(about, to)}<div class="table"><table>${E.filter(e => e.part === p).map(e => `<tr><td><h3>${e.title}</h3>${html(said(e.body, runs), to)}</td><td>${mark(...HOW[e.meta.how])}</td></tr>`).join('')}</table></div>`).join('')}`;
}
// the plan, and the open questions, each with the part of the plan that works on it
async function next() {
  const [W, Q, S, runs] = await Promise.all([memory('plan'), memory('questions'), sets(), RUNS()]), to = await linker('F', 'Q', 'C'), E = W.entries.filter(holds);
  return `<h1>Roadmap</h1>
  ${Object.entries(W.parts).filter(([p]) => E.some(e => e.part === p)).map(([p, about]) => `<h2>${p}</h2>${html(about, to)}<div class="table"><table>${E.filter(e => e.part === p).map(e => { const [what, done] = said(e.body, runs).split('\n\nEnough when: '); return `<tr><td><h3>${e.title}</h3>${html(what, to)}<div class="soft">${html('**Done when** ' + done, to)}</div></td></tr>`; }).join('')}</table></div>`).join('')}
  <h2>Open questions</h2><div class="hands">${Q.entries.filter(holds).map(q => { const by = E.filter(e => e.meta.answers?.split(', ').includes(q.id)); return `<div><h3>${q.title}</h3>${html(q.body, to)}${by.length ? `<p class="soft">Roadmap: ${by.map(e => e.title).join('; ')}.</p>` : ''}</div>`; }).join('')}</div><p style="margin-top:20px">Questions of each set: ${front(S).filter(s => s.parts['Open questions']).map(s => `<a href="#set/${s.id}">${s.name}</a>`).join(', ')}.</p>`;
}
async function log() {
  const L = await memory('log'), to = await linker('F', 'Q', 'C'), KIND = { step: ['ok', 'Step'], 'dead end': ['bad', 'Dead end'], mistake: ['open', 'Mistake'] };
  return `<h1>Log</h1><p>Newest first. Lines are never rewritten, so later ones may correct earlier ones.</p>${L.entries.map((d, i) => { const l = bullets(d.body).map(t => { const [k, ...r] = t.split(': '); return [k, r.join(': ')]; }); return more(new Date(d.title + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), Object.keys(KIND).map(k => [k, l.filter(x => x[0] === k).length]).filter(([, n]) => n).map(([k, n]) => many(n, k)).join(', '), `<div class="table"><table>${l.map(([k, r]) => `<tr><td style="width:110px">${mark(...KIND[k])}</td><td>${html(r, to)}</td></tr>`).join('')}</table></div>`, !i); }).join('')}`;
}
async function research(part) {
  const to = await linker('F', 'Q', 'D');
  // what we do not work on now: sets, findings, plans. Nothing here is wrong, it only does not lead the way
  if (part === 'archive') {
    const [S, F, W, runs, link] = await Promise.all([sets(), memory('findings'), memory('plan'), RUNS(), linker('F', 'Q', 'C')]), old = S.filter(s => s.learned), E = F.entries.filter(e => holds(e) && !e.meta.front);
    return `<h1>Archive</h1><p class="lead">What we do not work on now, and what we learned from it.</p>
  <h2>Sets</h2><div class="wall">${old.map(s => tile(`${s.id}/${top(s)[0]}`, `#set/${s.id}`, s.name, `<span class="soft">${s.learned}</span>`)).join('')}</div>
  <p style="margin-top:28px">Sketches further back: <a href="#research/dropped">sets we dropped</a>, <a href="#research/ideas">ideas we tried</a>.</p>
  <h2>Findings</h2>${Object.keys(F.parts).filter(p => E.some(e => e.part === p)).map(p => `<h3>${p}</h3><div class="small">${E.filter(e => e.part === p).map(e => more(e.title, HOW[e.meta.how][1], html(said(e.body, runs), link))).join('')}</div>`).join('')}
  <h2>Plans</h2><div class="small">${W.entries.filter(rests).map(e => more(e.title, '', html(said(e.body, runs), link))).join('')}</div>`;
  }
  if (part === 'ideas') { const { entries, about } = await memory('ideas'), by = {}; for (const e of entries) (by[e.meta.status] ??= []).push(e); return `<h1>Ideas we tried</h1><p>${entries.length} ideas, one sum by hand for each: the same small room, the same storm, the place that looked weakest. A good result means a closer look, not that it would stand.</p>${Object.entries(by).map(([k, l]) => `<h2>${k[0].toUpperCase() + k.slice(1)}: ${l.length}</h2><div class="small">${l.map(e => more(e.title, e.meta.share ? `${Math.round(e.meta.share * 100)}% of strength` : '', html(e.body, to))).join('')}</div>`).join('')}`; }
  if (part === 'dropped') { const { entries } = await memory('dropped'); return `<h1>Sets we dropped</h1><div class="table gone"><table><tr class="head"><th>What it was</th><th>Why we dropped it</th><th>What we kept</th></tr>${entries.toReversed().map(e => { const [what, why, kept] = e.body.split(/\n\n(?:Why|Kept): /); return `<tr><td>${e.meta.picture ? `<img src="${picture(`site/dropped/${e.meta.picture}.jpg`)}" alt="Drawing of ${e.title}" width="640" height="336" loading="lazy">` : ''}<b>${e.title}</b>${html(what, to)}</td><td class="long" data-t="Why we dropped it">${html(why, to)}</td><td class="long" data-t="What we kept">${html(kept, to)}</td></tr>`; }).join('')}</table></div>`; }
}
// what shaped our pieces. The body of an entry: the story, then paragraphs that begin with one of the words below. Every entry looks the same: picture left, words right, one below the other. A drawing beside a photograph waits in the fold
const TELLS = { took: 'We took: ', not: 'We do not copy: ', again: 'Comes apart again? ', more: 'Read more: ' };
// the scale at the end of Prior art: how close a design is to never changing again
async function kelvin() {
  const { about, entries, parts } = await memory('kelvin'), g = Object.keys(parts), of = p => entries.filter(e => e.part === p);
  return `<section class="kelvin"><h2>Zero kelvin</h2>${html(about)}<div class="scale">${g.map(p => `<div><h3>${p.replace(/, (.*)/, '<span>$1</span>')}</h3><ul>${of(p).map(e => `<li><b>${e.title}</b>${html(e.body)}</li>`).join('')}</ul></div>`).join('')}</div></section>`;
}
// style.css shows every picture here as 4 : 3, and the credit has to say so
const trimmed = m => { const [, w, , h] = m.picture.split(' '); return Math.abs(w / h - 4 / 3) < 0.01 ? m : { ...m, cropped: 'yes' }; };
async function prior() {
  const { about, entries, parts } = await memory('prior-art'), O = await drawings('others'), to = await linker('F', 'Q', 'D'), [lead, ...rest] = about.split('\n\n');
  const one = e => {
    const say = { story: [] }; for (const p of e.body.split('\n\n')) { const k = Object.keys(TELLS).find(k => p.startsWith(TELLS[k])); if (k) say[k] = html(p.slice(TELLS[k].length), to); else say.story.push(p); }
    const m = e.meta, drawn = (m.drawing?.split(', ') ?? []).map(d => figure(`others/${d}`, { ...O.all.get(d), name: '' }, { text: '' })).join(''), fold = (m.picture ? drawn : '') + (say.again ? `<p><b>Comes apart again?</b> ${say.again.slice(3)}` : '');
    return `<section class="prior"><div class="see">${m.picture ? photo(trimmed(m)) : drawn}</div><div class="tell"><h3>${e.title}</h3>${html(say.story.join('\n\n'), to)}${say.took ? `<div class="took"><b>Learned</b>${say.took}</div>` : ''}${say.not ? `<div class="not"><b>Different</b>${say.not}</div>` : ''}${fold ? `<details><summary><b>${m.picture && drawn ? 'How it is made' : 'Comes apart again?'}</b></summary><div class="in">${m.picture ? fold : say.again}</div></details>` : ''}<div class="soft">Read: ${say.more.slice(3)}</div></div></section>`;
  };
  return `<h1>Prior art</h1><p class="lead">${lead}</p>${html(rest.join('\n\n'))}${Object.entries(parts).map(([g, words]) => `<h2>${g}</h2>${words && html(words)}<div class="priors">${entries.filter(e => e.part === g).map(one).join('')}</div>`).join('')}${await kelvin()}`;
}
// where to find us and the whole project
const REPO = 'https://github.com/will-hanlen/unbuild', X = 'https://x.com/migrev_dolseg', out = (u, t) => `<a href="${u}" target="_blank" rel="noreferrer">${t}</a>`;
function collaborate() {
  return `<h1>Collaborate</h1><p class="lead">Look around, try it, and tell us what you think.</p>
  <h2>Talk to us</h2><p>On X: ${out(X, '@migrev_dolseg')}</p>
  <h2>Run it yourself</h2><p>The whole project is on GitHub: ${out(REPO, 'will-hanlen/unbuild')}. The site, the drawings and the simulator run on your own computer, with nothing to install.</p><p>${out(REPO + '#run-it', 'How to run it')}</p>
  <h2>License</h2><p>${out(REPO + '/blob/main/LICENSE', 'MIT')}: use it, change it and share it freely. Photographs by others keep their own licenses, named beside them.</p>`;
}
export const PAGES = { overview, vision: essay, sets: all, set: one, simulator: engine, findings, roadmap: next, log, research, 'prior-art': prior, moodboard: board, collaborate };
// what stands on the tab, and in a list of search results
// the name of a page in the browser, in search results and beside shared links
const LONG = { 'Piece sets': 'Piece sets for modular wooden buildings', Findings: 'Findings on modular wooden buildings', 'How we test': 'How we test: simulating a wooden building', Roadmap: 'Roadmap: what we will try next', Archive: 'Archive: sets of building pieces we set aside', 'Prior art': 'Prior art: what influenced our building pieces', 'Ideas we tried': 'Ideas we tried for modular wooden buildings', 'Sets we dropped': 'Sets of building pieces we dropped', Log: 'Research log', Moodboard: 'Moodboard: pictures of a living world', Vision: 'Vision: organismic architecture', Collaborate: 'Collaborate on modular wooden buildings' };
export const titled = (kind, name) => (kind === 'overview' ? 'Unbuild: research on radically modular buildings' : kind === 'set' ? `${name}: a set of wooden building pieces | Unbuild` : `${LONG[name] ?? name}${kind === 'moodboard' && !LONG[name] ? ', a wall of the moodboard' : ''} | Unbuild`);
// the way to a page, shown above it: Unbuild / Piece sets / Hive. The menu stays the same on every page
const ABOVE = { vision: ['vision', 'Vision'], set: ['sets', 'Piece sets'], simulator: ['findings', 'Findings'], research: ['findings', 'Findings'], log: ['findings', 'Findings'], moodboard: ['moodboard', 'Moodboard'] };
export const way = at => [['overview', 'Unbuild'], ...[ABOVE[at.split('/')[0]]].filter(u => u && u[0] !== at)];
export const crumbs = (at, name) => `<ol>${at === 'overview' ? '' : way(at).map(([u, t]) => `<li><a href="#${u}">${t}</a></li>`).join('')}<li aria-current="page">${at === 'overview' ? 'Unbuild' : name}</li></ol>`;
// the pages, and those that belong to the one above them. at: the page that is open. A set counts as part of Piece sets, a wall as part of the moodboard
// under Piece sets stands the first set of every layer, checked by tools/check.mjs
export const MENU = [['overview', 'Overview'], ['vision', 'Vision'], ['sets', 'Piece sets'], ['set/basalt', 'Basalt', 'sub'], ['set/batwing', 'Batwing', 'sub'], ['set/fungus', 'Fungus', 'sub'], ['set/mangrove', 'Mangrove', 'sub'], ['findings', 'Findings'], ['simulator', 'How we test', 'sub'], ['research/archive', 'Archive', 'sub'], ['log', 'Log', 'sub'], ['roadmap', 'Roadmap'], ['prior-art', 'Prior art'], ['moodboard', 'Moodboard'], ['collaborate', 'Collaborate']];
export const menu = (at = '') => { const on = MENU.some(([u]) => u === at) ? at : { set: 'sets', moodboard: 'moodboard' }[at.split('/')[0]]; return MENU.map(([u, t, c]) => `<a href="#${u}"${c ? ` class="${c}"` : ''}${u === on ? ' aria-current="page"' : ''}>${t}</a>`).join(''); };
