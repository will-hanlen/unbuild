// Is everything still true and in its place? node tools/check.mjs (about ten seconds). It must pass before anything is published
import { createHash } from 'node:crypto'; import { readdirSync, readFileSync, existsSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
import { mark, FORMS } from './mark.mjs'; import { notes, set, said } from '../site/notes.js'; import * as Engine from '../engine/look.js';
const root = fileURLToPath(new URL('../', import.meta.url)), R = f => readFileSync(root + f, 'utf8'), J = f => JSON.parse(R(f)), wrong = [], ok = (c, t) => { if (!c) wrong.push(t); return c; }, say = t => console.log(t);
const files = readdirSync(root, { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => (f.parentPath + '/' + f.name).replace(/\/+/g, '/').slice(root.length)).filter(f => !/^(\.git|out)\//.test(f));

// ---- nothing private. The words themselves are not written here, only their marks
const SECRET = ["a8b738ab67781981","d1e954db64bc2318","6d6a3b0830efbaff"], hash = w => createHash('sha256').update(w).digest('hex').slice(0, 16);
for (const f of files.filter(f => /\.(md|js|mjs|json|html|css|c)$/.test(f) && f !== 'lib/three.js')) {
  const t = R(f); ok(!/[\w.+-]+@[\w-]+\.\w{2,}/.test(t), f + ': an email address'); ok(!/\/(Users|home)\/\w+/.test(t), f + ': a path of somebody\'s computer'); ok(!/\bWill(:|'s\b| (says|said|wants|asked|likes)\b)/.test(t), f + ': a name');
  for (const w of new Set(t.toLowerCase().match(/[a-z][a-z-]{4,}/g))) ok(!SECRET.includes(hash(w)), f + ': a private word');
}
// ---- memory: form, ids, links, numbers
const STATUS = /^(holds|open|dropped|replaced by [A-Z]\d+|answered by [A-Z]\d+|worth a closer look|tested, does not work yet|maybe|not now)$/, runs = { hive: J('sets/hive/runs.json') }, ids = new Map(), all = [];
const MEMORY = ['findings', 'questions', 'constraints', 'decisions', 'dropped', 'ideas', 'sources', 'numbers'];
for (const f of MEMORY) for (const e of notes(R(`memory/${f}.md`)).entries) { all.push([f, e]); ok(e.id, `${f}: no id: ${e.title}`); ok(!ids.has(e.id), `${f}: ${e.id} twice`); ids.set(e.id, e); if (f !== 'sources') ok(STATUS.test(e.meta.status ?? ''), `${f} ${e.id}: status "${e.meta.status}"`); if (f === 'findings') ok(/^(calculated|seen|read|judgment|guess)$/.test(e.meta.how), `${e.id}: how "${e.meta.how}"`); ok(e.body, `${e.id}: empty`); }
for (const [f, e] of all) { const to = e.meta.status?.match(/by ([A-Z]\d+)/)?.[1]; if (to) ok(ids.has(to), `${e.id}: replaced by ${to}, which does not exist`); }
for (const f of files.filter(f => f.endsWith('.md') && f !== 'memory/README.md')) { const t = R(f); for (const [, id] of t.matchAll(/\[\[([\w-]+)\]\]/g)) if (ok(ids.has(id), `${f}: link to ${id}, which does not exist`)) ok(!/^replaced/.test(ids.get(id).meta.status ?? ''), `${f}: link to ${id}, which is replaced`); try { said(t, runs); } catch (e) { ok(false, `${f}: ${e.message}`); } }
for (const [name, e] of all.filter(([f]) => f === 'numbers').map(([, e]) => [e.meta.name, e])) ok(JSON.stringify(Engine[name]) === JSON.stringify(JSON.parse(e.meta.value)), `numbers.md ${e.id}: ${name} is not what engine/look.js says`);
for (const d of notes(R('memory/log.md')).entries) { ok(/^\d{4}-\d\d-\d\d$/.test(d.title), 'log: day ' + d.title); for (const l of d.body.split('\n')) ok(/^- (step|dead end|mistake): /.test(l), 'log: ' + l.slice(0, 60)); }
say(`memory: ${ids.size} entries`);
// ---- sets: their text, and every drawing is built once
const { begin } = await import('../draw/base.js'), { pieceView, box } = await import('../draw/piece.js'), order = J('sets/order.json'); let drawn = 0;
ok(String(readdirSync(root + 'sets').filter(f => f !== 'order.json' && !f.startsWith('.')).sort()) === String([...order].sort()), 'sets/order.json and the folders in sets/ differ');
const build = (at, v) => { try { begin(); const t = v.build(); t?.(0); t?.(1); drawn++; } catch (e) { ok(false, `${at}: ${e.message}`); } };
for (const id of order) { const s = set(R(`sets/${id}/set.md`)), at = `sets/${id}`, { views } = await import(`../${at}/draw.js`), have = views.map(v => v.id);
  for (const k of ['name', 'state', 'shape', 'holds by', 'top', 'line']) ok(s[k], `${at}: no ${k}`); for (const k of ['The idea', 'Does it work?', 'Pieces']) ok(s.parts[k], `${at}: no part "${k}"`); for (const t of s.top.split(', ')) ok(have.includes(t), `${at}: no drawing ${t}`);
  const locks = s.locks === 'none' ? [] : (await import(`../${at}/locks.js`)).views, pieces = id === 'hive' ? (await import('../sets/hive/pieces.js')).CARDS : J(at + '/pieces.json'), every = [...views, ...locks]; ok(new Set(every.map(v => v.id)).size === every.length, at + ': two drawings with one name'); for (const v of every) build(`${at} ${v.id}`, v);
  for (const p of pieces) { if (p.draw) build(`${at} ${p.name}`, pieceView(p)); const kg = parseFloat(String(p.kg ?? '').match(/[\d.]+/)?.[0]); if (kg > 10.5) ok(false, `${at} ${p.name}: ${kg} kg`);
    // the drawing and the size in words must say the same, longest side first. without: what the size in words leaves out
    const said = p.draw && !p.without && id !== 'hive' && /^[\d.]+ × [\d.]+ × [\d.]+$/.test(p.size ?? '') && p.size.split(' × ').map(Number).sort((a, b) => b - a), b = said && box(p); if (said) ok(said.every((v, i) => Math.abs(v - b[i]) <= Math.max(1.5, v * 0.06)), `${at} ${p.name}: ${p.size} in words, ${b.map(v => +v.toFixed(1)).join(' × ')} drawn`); } }
for (const v of (await import('../research/prior.js')).views) build('others ' + v.id, v); for (const e of notes(R('memory/sources.md')).entries) if (e.meta.drawing) ok((await import('../research/prior.js')).views.some(v => v.id === e.meta.drawing), `${e.id}: no drawing`);
say(`drawings: ${drawn} built`);
// ---- the engine: the same answers as the Python program it came from, and results that are not older than what made them
const wasm = readFileSync(root + 'engine/numbers.wasm'); let far = 0, storms = 0;
for (const [f, c] of Object.entries(J('tests/python.json'))) { const L = new Engine.Look(J(f), { nets: c.nets, wasm }); for (const q of c.runs) { const r = L.run(q.load); storms++; far = Math.max(far, Math.abs(r.share - q.share), Math.abs(r.moves - q.moves) / 10); ok(r.rest === q.rest, `${f} ${q.load}: rest`); } }
ok(far < 1e-9, `engine: ${far.toExponential(1)} away from Python`); say(`engine: ${storms} storms, at most ${far.toExponential(0)} away from Python`);
for (const { form, mark: m } of J('tests/runs.json').forms) ok(m === mark(form), `tests/runs.json: ${form} or the engine has changed since. Run node tools/run.mjs`); ok(J('tests/runs.json').forms.length === FORMS.length, 'tests/runs.json: a form is missing');
ok(files.filter(f => f.endsWith('.js')).every(f => existsSync(root + f)), 'files'); if (wrong.length) { console.log('\nWRONG\n' + wrong.map(w => '- ' + w).join('\n')); process.exit(1); } say('all good');
