// How two pieces of this set lock, piece by piece, with the way they come apart. Millimeters, y up. Closed when the slider is at its start
import { L, S, box, part, pairOf, locks } from '../../draw/lock.js';
import pieces from './pieces.json' with { type: 'json' };
export const views = locks(pieces, [
  L('pair', 'Two wedges in a hole', 'Two wedges past each other', 'A plate between two layers of planks. Where the square holes meet, two wedges go in from both sides and past each other until they fill the hole along the plank. To open: a blow on each thin end.', () => {
    const o = [], rows = [-100, 100], ring = (x0, x1, y0, y1, hx, hy, z0, z1) => { const r = []; let y = y0; for (const h of hy) { r.push(box(x0, x1, y, h - 20, z0, z1)); let x = x0; for (const k of hx) { r.push(box(x, k - 20.5, h - 20, h + 20, z0, z1)); x = k + 20.5; } r.push(box(x, x1, h - 20, h + 20, z0, z1)); y = h + 20; } r.push(box(x0, x1, y, y1, z0, z1)); return r; };
    o.push(part('Rung plate', ring(-270, 270, -140, 140, [-175, 175], rows, -12, 12))); for (const x of [-175, 175]) for (const s of [-1, 1]) o.push(part('Plank', ring(x - 95, x + 95, -300, 300, [x], rows, ...(s < 0 ? [-36, -12] : [12, 36])), [[0.55, 1, [0, 0, s * 130]]], S));
    for (const x of [-175, 175]) for (const y of rows) o.push(...pairOf('x', [-70, 70], [y - 20, y + 20], [x - 20, x + 20], 330, [0, 0.5])); return o; }, { look: [35, 18] }),
]);
