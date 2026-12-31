// Draws the list of house.js. Nothing is added but people
import { box, people, plate, sketch } from '../../draw/sketch.js';
import { hill } from './form.js'; import { flat, pieces } from './house.js'; import { COURT, WINDING } from './shapes.js';
const M = 1000, COL = { Plate: 0xb98549, 'Half plate': 0xb98549, Lid: 0xe0b56e, Post: 0x8c5a3c }, { atan2, hypot, max, min } = Math;
// go(p): where the slider takes a piece. true: posts in their true outline, else as square bars, so that a big building loads fast
function show(rooms, { o = {}, go = () => undefined, only = () => true, exact = false } = {}) { for (const p of pieces(rooms, o).list) { if (!only(p)) continue; const g = go(p) ?? {}, y = (p.y0 + p.y1) / 2 / M, P = p.poly, c = [0, 1].map(k => (p.c ? p.c[k] : P.reduce((s, q) => s + q[k], 0) / P.length) / M);
  if (p.n === 'Post') { if (exact) plate('Post', COL.Post, P.map(q => [q[0] / M, y, q[1] / M]), 0.556, { ...g, out: [0, 1, 0] }); else box('Post', COL.Post, [c[0], y, c[1]], [0.13, 0.556, 0.13], { ...g, ry: -p.way, whole: { at: [c[0], y, c[1]], size: [0.179, 0.56, 0.169] } }); continue; }
  const a = [P[1][0] - P[0][0], P[1][1] - P[0][1]], b = [P[2][0] - P[1][0], P[2][1] - P[1][1]]; box(p.n, COL[p.n], [c[0], y, c[1]], [(hypot(...a) - 5) / M, (p.y1 - p.y0 - 5) / M, (hypot(...b) - 5) / M], { ...g, ry: -atan2(a[1], a[0]) }); } }
const one = { '0,0': 1 }, inside = p => p.role === 'bottom';
export const views = [
  sketch('hill', 'A hill of six-sided rooms', 'Twenty-seven rooms in three storeys, bare wood. Every room is 4.2 m wide and opens to six neighbors. Calculated in 19 kinds of weather.', () => { show(hill(2, 3), { only: p => !inside(p) }); people([12.6, 8.4], [13.4, 7.6]); }, { kind: 'test', look: [35, 24] }),
  sketch('winding', 'A house that winds', 'Twenty-eight rooms along a bent line, up to three storeys. No odd pieces at the bends. Walls close two of three outer niches. Calculated in 19 kinds of weather.', () => show(WINDING, { o: { open: 3 }, only: p => !inside(p) }), { kind: 'test', look: [20, 34] }),
  sketch('court', 'Around a court', 'Sixty-one rooms. High at the back, lower toward the sun, one corner open. Walls close two of three outer niches. Calculated in 19 kinds of weather.', () => show(COURT, { o: { open: 3 }, only: p => !inside(p) }), { kind: 'test', look: [-20, 40] }),
  sketch('room', 'One room', 'Six trunks of three plates, six bands between them. Under every band is a niche, deep enough for a bed or a kitchen, with a way through. The slider lifts the lids.', () => { show(one, { exact: true, go: p => (p.role === 'lid' ? { go: [0, 1.6, 0] } : undefined) }); people([0.5, 0.3], [-0.8, -0.4]); }, { slide: 'Lift the lids', look: [25, 42] }),
  sketch('wide', 'Wider rooms', 'The same trunks one plate further apart: rooms 6.1 m wide. They carry thin planting, not deep soil. Calculated in 19 kinds of weather.', () => { show(hill(1, 2), { o: { long: 3 }, only: p => !inside(p) }); people([12, 6], [12.8, 5.2]); }, { kind: 'test', look: [30, 26] }),
];
