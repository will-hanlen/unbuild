// towers with laths
import { box, stick, people, sketch, WOOD, DARK, LOCK, WOOL } from '../../draw/sketch.js';
function tower(x, z, storeys, { part = 0 } = {}) { const n = 9; for (let s = 0; s < storeys; s++) { const y = s * 2.79; for (let i = 0; i < n; i++) box('Drum', i % 2 ? DARK : WOOD, [x, y + 0.15 + i * 0.3, z], [0.4, 0.29, 0.4], { go: part ? [0, part * (i + s * n) * 0.07, 0] : undefined }); box('Tower plate', LOCK, [x, y + 2.73, z], [0.52, 0.03, 0.52], { go: part ? [0, part * (n + s * n) * 0.07, 0] : undefined }); } for (const a of [-0.07, 0.07]) for (const b of [-0.07, 0.07]) box('Lath', LOCK, [x + a, storeys * 1.395 + 0.1, z + b], [0.09, storeys * 2.79 + 0.1, 0.025]); }
const cross = (a, b, y) => { for (const [p, q] of [[a, b], [b, a]]) stick('Strut', DARK, [p[0], y + 0.1, p[1]], [q[0], y + 2.6, q[1]], 0.09, 0.15); }, girder = (a, b, y) => stick('Beam', WOOD, [a[0], y + 2.84, a[1]], [b[0], y + 2.84, b[1]], 0.08, 0.19);
// one tree of the forest hall, the measures of models/towers/tree.py. n: drums
function crown(x, z, n) {
  const P = 0.35, top = n * 0.3, y0 = top + 0.036, R = [0.525, 0.875, 1.225, 1.575], row = r => Array.from({ length: Math.round((2 * r) / P) + 1 }, (_, i) => i * P - r);
  for (let i = 0; i < n; i++) box('Drum', WOOD, [x, i * 0.3 + 0.15, z], [0.48, 0.3, 0.48]);
  box('Plate', DARK, [x, top + 0.018, z], [0.54, 0.036, 0.54]); box('Pad', DARK, [x, y0 + 0.218, z], [0.53, 0.036, 0.28]);
  for (let k = 0; k < 8; k++) { const l = 2 * R[k >> 1] + 0.12, lie = [...(k ? row(R[(k - 1) >> 1]) : [-0.175, 0.175]), ...(k < 2 ? [-0.235, 0.235] : []), ...(k === 1 || k === 2 ? [-0.465, 0.465] : [])]; for (const v of lie) box(k < 2 ? 'Core stick' : 'Stick', k < 2 ? DARK : WOOL, k % 2 ? [x + v, y0 + k * 0.1 + 0.05, z] : [x, y0 + k * 0.1 + 0.05, z + v], [l, 0.12, 0.06], { ry: k % 2 ? Math.PI / 2 : 0 }); }
  for (const s of [-0.095, 0.095]) { box('Bar', LOCK, [x, y0 + 0.286, z + s], [0.29, 0.1, 0.04]); for (const u of [-0.125, -0.045, 0.045, 0.125]) box('Lath', LOCK, [x + u, (y0 + 0.516) / 2 - 0.08, z + s], [0.025, y0 + 0.516, 0.09]); }
}
export const views = [
  sketch('forest', 'Forest hall', 'Sixteen trees over a court of 13 by 13 meters. The low ones around the edge each stand alone. The four tall ones in the middle hold each other.', () => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) crown(i * 3.27, j * 3.27, i % 3 && j % 3 ? 13 : 9); people([1.6, 5], [4.9, 6.2], [5.6, 4.6], [8.4, 10.6], [11.5, 8]); }, { look: [28, 1.5] }),
];
