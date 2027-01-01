// Reads files of the project for the pages. In the single packed file they come from a table (see tools/pack.mjs), else from beside the page
import { set } from './notes.js';
export const touch = () => matchMedia('(pointer: coarse)').matches;
const root = globalThis.PACKED ? null : new URL('../', import.meta.url), once = new Map(), get = (f, how) => { if (!once.has(f)) once.set(f, how()); return once.get(f); };
// on the published site a page brings a list of its files, each with a mark that changes when the file changes (tools/addresses.mjs). Without it a browser may mix an old file it has kept with new ones, and drawings stay empty
const list = globalThis.document?.querySelector('script[type=importmap]'), marked = new Map(list ? Object.entries(JSON.parse(list.textContent).imports).map(l => l.map(u => new URL(u, document.baseURI).href)) : []), where = f => { const u = new URL(f, root).href; return marked.get(u) ?? u; };
const ask = async f => { const r = await fetch(where(f)); if (!r.ok) throw new Error(`${f}: ${r.status}`); return r; };
export const text = f => get(f, async () => globalThis.PACKED?.text[f] ?? (await ask(f)).text());
export const json = async f => JSON.parse(await text(f));
export const bytes = f => get('bytes ' + f, async () => globalThis.PACKED?.bytes(f) ?? (await ask(f)).arrayBuffer());
export const picture = f => globalThis.PACKED?.picture(f) ?? new URL(f, root).href; // the address of an image
export const module = f => (globalThis.PACKED ? import(PACKED.module(f)) : import(where(f)));
export const worker = f => (globalThis.PACKED ? new Worker(PACKED.module(f)) : new Worker(where(f), { type: 'module' })); // the packed one is a single plain script
// all sets: { id, name, state, line, parts .. }
export const sets = () => get('sets', async () => Promise.all((await json('sets/order.json')).map(async id => ({ id, ...set(await text(`sets/${id}/set.md`)) }))));
// the drawings of one set, by the word in their address. Buildings and pieces have a way for the camera (draw/tour.js), locks are seen from one side only. A drawing with `tour` of its own keeps it, null is none
export const drawings = id => get('views ' + id, async () => {
  const others = id === 'others', at = `sets/${id}/`, [{ around, past }, { pieceView, taken }, { views }, own, list, drawn, things, shapes] = await Promise.all([module('draw/tour.js'), module('draw/piece.js'), module(others ? 'research/prior.js' : at + 'draw.js'), others ? {} : text(at + 'set.md').then(set), others ? [] : id === 'hive' ? module(at + 'pieces.js').then(m => m.CARDS) : json(at + 'pieces.json'), others ? {} : json('sets/drawn.json').then(d => d[id]), json('sets/things.json'), others ? {} : json(at + 'shapes.json')]), tours = (l, way = around) => { for (const v of l) if (v.tour === undefined) v.tour = way; return l; }; // all at once, not one after the other
  const locks = others || own.locks === 'none' ? [] : (await module(at + 'locks.js')).views, seen = p => { const draw = p.draw ?? (shapes[p.name] && taken(shapes[p.name])); return draw && Object.assign(pieceView({ ...p, draw }), { id: 'piece-' + p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') }); }, sized = l => (l.length > 3 ? `${l.length} sizes, such as ${l[0]}` : l.join(' or ')), pieces = list.map(p => ({ ...p, size: p.size ?? (sized(drawn[p.name]?.sizes ?? []) || undefined), view: seen(p) }));
  tours(views, id === 'fungus' || id === 'mangrove' ? past() : around); tours(pieces.map(p => p.view).filter(Boolean)); // what the drawings show and nobody has described yet. Nobody keeps this list: it is what is left over
  const known = new Set([...list.map(p => p.name), ...things['alive or loose'], ...things['of another set']]), plain = Object.entries(drawn).filter(([n]) => !known.has(n)).map(([name, q]) => ({ name, sketch: true, size: sized(q.sizes), view: seen({ name }), ...q })); tours(plain.map(p => p.view).filter(Boolean)); for (const p of pieces) { p.unseen = !others && !drawn[p.name]; }
  return { draw: views, locks, pieces, plain, all: new Map([...views, ...locks, ...[...pieces, ...plain].map(p => p.view).filter(Boolean)].map(v => [v.id, v])) };
});
