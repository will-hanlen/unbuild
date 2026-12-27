// ring and band: 19 curved pieces of 1 m make sill and top plate, so there is one radius only, 3.02 m. Slats 244 long, so there is one wall height only
import { box, stick, plate, band, bent, people, sketch, WOOD, DARK, LOCK, range, mix } from '../../draw/sketch.js';
const { sin, cos, PI, abs, sqrt, round } = Math;
const YURT = 19 / (2 * PI);
function yurt(x, z, { tiers = 1, open = () => false, part = 0 } = {}) {
  const R = YURT, on = (t, y, r = R) => [x + r * cos(t), y, z + r * sin(t)], arc = (t0, t1, y0, y1, r, k) => range(k + 1, i => on(mix(t0, t1, i / k), mix(y0, y1, i / k), r)), clear = 1.72, run = sqrt(2.44 ** 2 - clear ** 2), n = 64, up = k => (part ? { go: [0, k * part, 0], when: [0.2, 1] } : {});
  const ring = (y, o) => { for (let i = 0; i < 19; i++) bent('Sill, top plate', DARK, arc((i * 2 * PI) / 19, ((i + 1) * 2 * PI) / 19, y, y, R, 4), 0.16, 0.08, o); };
  ring(0.04, {}); let y = 0.08;
  for (let s = 0; s < tiers; s++) { for (let i = 0; i < n; i++) for (const k of [1, -1]) { const r = R + k * 0.0085, t0 = (i * 2 * PI) / n, t1 = t0 + (k * run) / r; if (s || !range(9, q => mix(t0, t1, q / 8)).some(open)) bent('Slat', WOOD, arc(t0, t1, y, y + clear, r, 8), 0.015, 0.06); } y += clear + 0.08; ring(y - 0.04, {}); for (const h of [0.02, 0.06]) band('Belt', range(28, i => on((i * PI) / 14, y - h, R + 0.094)), 0.012, { closed: true }); }
  const a = PI / 6, c = 0.5, N = 38, top = r => y + 0.045 / cos(a) + (R - r) * Math.tan(a); // the pole lies on the middle of the plate and ends at the crown
  for (let i = 0; i < N; i++) { const t = (i * 2 * PI) / N, o = c + 0.1 + 3.4 * cos(a), q = up(0.9); if (part) q.go = [cos(t) * 0.5 * part, 0.9 * part, sin(t) * 0.5 * part]; stick('Pole', WOOD, on(t, top(o), o), on(t, top(c + 0.1), c + 0.1), 0.04, 0.09, q); }
  for (let i = 0; i < 8; i++) bent('Crown part', DARK, arc((i * PI) / 4, ((i + 1) * PI) / 4, top(c + 0.1), top(c + 0.1), c, 3), 0.2, 0.12, up(1.9));
}
const facing = (a, b, w) => t => { const d = abs(((t - Math.atan2(b[1] - a[1], b[0] - a[0]) + 9 * PI) % (2 * PI)) - PI); return d < w; };
export const views = [
  sketch('room', 'One round room', 'A lattice wall, two belts, a crown ring. The roof pushes outwards, the belts hold it. Beside the door, small triangles stay open, because no slat is cut.', () => { yurt(0, 0, { open: facing([0, 0], [0, 1], 0.15), part: 1 }); people([0, 0.4], [0.4, 4.3]); }, { kind: 'test', slide: 'Lift the roof off', look: [20, 20] }),
  sketch('village', 'Village of rooms', 'Rooms touch only through short dry necks. The gaps between them become courts. All rooms are equally wide, because the curved pieces come in one size. One room is two walls high.', () => { const D = 2 * YURT + 1.36, h = D * sqrt(0.75), C = [[0, 0], [D, 0], [1.5 * D, h], [D / 2, h], [-D / 2, h]], E = [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4]]; C.forEach((c, i) => yurt(...c, { tiers: i === 4 ? 2 : 1, open: t => E.filter(e => e.includes(i)).some(e => facing(c, C[e[0] === i ? e[1] : e[0]], 0.15)(t)) })); for (const [a, b] of E) { const A = C[a], B = C[b], u = [(B[0] - A[0]) / D, (B[1] - A[1]) / D], ry = Math.atan2(-u[1], u[0]); for (const s of [0.18, 0.65, 1.12]) { const q = [A[0] + u[0] * (YURT + s), A[1] + u[1] * (YURT + s)]; for (const k of [-0.5, 0.5]) box('Neck frame', LOCK, [q[0] - u[1] * k, 0.8, q[1] + u[0] * k], [0.07, 1.6, 0.07], { ry }); box('Neck frame', LOCK, [q[0], 1.635, q[1]], [0.07, 0.07, 1.07], { ry }); } } people([3.7, 3], [10.8, 3.4], [1, -4.2]); }, { look: [22, 34] }),
];
