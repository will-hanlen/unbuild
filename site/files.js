// Reads files of the project for the pages. In the single packed file they come from a table (see tools/pack.mjs), else from beside the page
import { set } from './notes.js';
export const touch = () => matchMedia('(pointer: coarse)').matches;
const root = globalThis.PACKED ? null : new URL('../', import.meta.url), once = new Map(), get = (f, how) => { if (!once.has(f)) once.set(f, how()); return once.get(f); };
const ask = async f => { const r = await fetch(new URL(f, root)); if (!r.ok) throw new Error(`${f}: ${r.status}`); return r; };
export const text = f => get(f, async () => globalThis.PACKED?.text[f] ?? (await ask(f)).text());
export const json = async f => JSON.parse(await text(f));
export const bytes = f => get('bytes ' + f, async () => globalThis.PACKED?.bytes(f) ?? (await ask(f)).arrayBuffer());
export const picture = f => globalThis.PACKED?.picture(f) ?? new URL(f, root).href; // the address of an image
export const module = f => (globalThis.PACKED ? import(PACKED.module(f)) : import(new URL(f, root)));
export const worker = f => (globalThis.PACKED ? new Worker(PACKED.module(f)) : new Worker(new URL(f, root), { type: 'module' })); // the packed one is a single plain script
// all sets: { id, name, state, line, parts .. }
export const sets = () => get('sets', async () => Promise.all((await json('sets/order.json')).map(async id => ({ id, ...set(await text(`sets/${id}/set.md`)) }))));
// the drawings of one set, by the word in their address. Buildings and pieces have a way for the camera (draw/tour.js), locks are seen from one side only. A drawing with `tour` of its own keeps it, null is none
export const drawings = id => get('views ' + id, async () => {
  const { around, past } = await module('draw/tour.js'), tours = (l, way = around) => { for (const v of l) if (v.tour === undefined) v.tour = way; return l; };
  if (id === 'others') { const views = tours((await module('research/prior.js')).views); return { draw: views, locks: [], pieces: [], all: new Map(views.map(v => [v.id, v])) }; }
  if (id === 'built') { const views = tours((await module('site/built.js')).views); return { draw: views, locks: [], pieces: [], all: new Map(views.map(v => [v.id, v])) }; }
  const { pieceView } = await module('draw/piece.js'), own = (await sets()).find(s => s.id === id), { views } = await module(`sets/${id}/draw.js`), locks = own.locks === 'none' ? [] : (await module(`sets/${id}/locks.js`)).views;
  const list = id === 'hive' ? (await module('sets/hive/pieces.js')).CARDS : await json(`sets/${id}/pieces.json`), pieces = list.map(p => ({ ...p, view: p.draw && Object.assign(pieceView(p), { id: 'piece-' + p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') }), get size() { return p.size; } }));
  tours(views, id === 'fungus' || id === 'mangrove' ? past() : around); tours(pieces.map(p => p.view).filter(Boolean)); return { draw: views, locks, pieces, all: new Map([...views, ...locks, ...pieces.map(p => p.view).filter(Boolean)].map(v => [v.id, v])) };
});
