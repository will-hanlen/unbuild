// Buildings from the banyan set, drawn from the same description that is calculated (form.js). There plates meet in their middle planes. Here the four walls of a trunk run around it like a pinwheel, so every plate keeps its full size
import { assemble, man } from '../../draw/assembly.js';
import { box, people, sketch } from '../../draw/sketch.js';
import { block, build, GRID, hill, LONG, SHAPES, SHORT, STOREY, T, W } from './form.js';
const m = v => v / 1000, gap = 6, WOOD = 0xb98549, FLOOR = 0xefe6d2, GREEN = 0x7d9b5a, EARTH = 0x8c6a4a;
// go(name): where the slider takes a plate, and when. floors: how high it lifts them. garden: on every terrace
function put(high, { go = () => undefined, floors, garden = true, walls, limbs } = {}) {
  const f = build('', high, { walls, limbs }), has = (s, i, j) => (high[i]?.[j] ?? 0) > s, bay = (s, i, j) => has(s, i, j) && has(s, i + 1, j) && has(s, i, j + 1) && has(s, i + 1, j + 1);
  const plate = (name, at, size) => box('Plate', WOOD, at.map(m), size.map(v => m(v - gap)), go(name) ?? {});
  for (const [name, { at, role }] of Object.entries(f.plates)) { if (role === 'half trunk' && !(limbs && name.endsWith('.low'))) continue; // drawn with its other half; under limbs the lower one is a half plate of its own
    const c = [0, 1, 2].map(k => at.reduce((s, p) => s + p[k], 0) / 4), big = [0, 1, 2].map(k => Math.max(...at.map(p => p[k])) - Math.min(...at.map(p => p[k])) || T), d = [0, 2].map(k => Math.sign(at[1][k] - at[0][k]));
    if (['lid', 'bottom', 'middle'].includes(role)) { const [, line, j, n] = name.split('.'), turn = line[0] === 'z', i = turn ? +j : +line.slice(1), a = turn ? 2 : 0; c[a] = i * GRID + W / 2 + T / 2 + LONG * (+n + 0.5); big[a] = LONG; if (role !== 'middle') c[1] += (role === 'lid' ? 1 : -1) * T / 2; plate(name, c, big); continue; }
    if (role === 'wall') { const [, line, j, n] = name.split('.'), turn = line[0] === 'z', a = turn ? 2 : 0; c[a] = (turn ? +j : +line.slice(1)) * GRID + W / 2 + T / 2 + SHORT * (+n + 0.5); big[a] = SHORT; plate(name, c, big); continue; }
    // walls, and sides that run on from them: moved on by half the thickness. A plate that runs through a corner is one piece; an upright plate at the end keeps its width
    [0, 2].forEach((k, q) => { c[k] += d[q] * (T / 2 - (role === 'end' ? T / 2 : role === 'half side' ? SHORT / 2 : 0)); if (d[q]) big[k] = role === 'half side' ? LONG : role === 'end' ? SHORT : big[k]; }); plate(name, c, big); }
  // limbs: plates that lean from a trunk up to a band
  for (const { name, a, b, plates: n } of f.limbs) { const [, , , dx, dz, e] = name.split('.').map(Number), up = Math.atan2(b[1] - a[1], Math.abs(b[0] - a[0]) + Math.abs(b[2] - a[2])), c = a.map((v, k) => (v + b[k]) / 2); c[dx ? 2 : 0] -= e * SHORT / 2; for (let q = 0; q < n; q++) box('Plate', WOOD, [c[0] + dx * Math.sin(up) * q * T, c[1] - Math.cos(up) * q * T, c[2] + dz * Math.sin(up) * q * T].map(m), (dx ? [LONG, T, SHORT] : [SHORT, T, LONG]).map(v => m(v - gap)), { rz: dx * up, rx: -dz * up, ...(go(name) ?? {}) }); }
  for (let s = 0; s < Math.max(...high.flat()); s++) for (let i = 0; i < high.length; i++) for (let j = 0; j < high[0].length; j++) {
    const y = m((s + 1) * STOREY);
    // where a trunk ends below a terrace, four more lying plates hold the ends of the lids. Not calculated
    if (has(s, i, j) && !has(s + 1, i, j) && garden) for (const [a, b, u, v] of [[-1, 0, 0, -1], [1, 0, 0, 1], [0, -1, 1, 0], [0, 1, -1, 0]]) box('Plate', WOOD, [m(i * GRID + a * W / 2 + u * T / 2), y + m(SHORT / 2), m(j * GRID + b * W / 2 + v * T / 2)], [a ? T : LONG, SHORT, b ? T : LONG].map(v => m(v - gap)));
    if (!bay(s, i, j)) continue; const x = m((i + 0.5) * GRID), z = m((j + 0.5) * GRID), way = floors ? { go: [0, floors, 0] } : {}; // floors lie between the sides of the bands
    for (const k of [-1, 0, 1]) box('Floor', FLOOR, [x, y - m(T) / 2, z + k * m(LONG)], [m(3 * LONG - gap), m(T) - 0.004, m(LONG - gap)], way);
    if (garden && !bay(s + 1, i, j)) for (const k of [-1, 1]) { box('Garden box', EARTH, [x, y + 0.16, z + k * 1.05], [2.86, 0.31, 0.9], way); for (let q = 0; q < 6; q++) box('Plants', GREEN, [x - 1.25 + q * 0.5, y + 0.42 + 0.06 * ((q * 7 + i + j) % 3), z + k * 1.05], [0.36, 0.2 + 0.12 * ((q * 7 + i + j) % 3), 0.6], way); } }
}
// furniture in the niches under the bands, from the same plate. A niche: where its middle is, which way it opens. Local: a along the wall, b out into the room. Heights: 56 cm on edge + 8 for the top = 64, two tops = 72
const P = 0.08, LL = 1.12, SS = 0.56;
function niche(x, z, turn, what) {
  const at = (a, y, b) => (turn === 0 ? [x + a, y, z + b] : turn === 1 ? [x + b, y, z + a] : turn === 2 ? [x - a, y, z - b] : [x - b, y, z - a]), size = (a, y, b) => (turn % 2 ? [b, y, a] : [a, y, b]).map(v => v - 0.006), put = (a, y, b, s, name = 'Plate', color = WOOD) => box(name, color, at(a, y, b), size(...s));
  const top = (a, y, b, along = true) => put(a, y + P / 2, b, along ? [LL, P, SS] : [SS, P, LL]), leg = (a, b, y = 0, h = SS) => put(a, y + h / 2, b, [P, h, h === SS ? LL : SS]), glass = (a, w, y0, y1) => put(a, (y0 + y1) / 2, -0.52, [w, y1 - y0, 0.05], 'Window', 0x9cc4cf), wool = (a, y, b, s) => put(a, y, b, s, 'Cushion', 0xb5543c);
  const wall = (a0, a1, y1) => { for (let a = a0; a < a1 - 0.01; a += SS) for (let y = 0; y < y1 - 0.01; y += LL) put(a + SS / 2, y + LL / 2, -0.52, [SS, LL, P]); };
  if (what === 'bed') { for (const a of [-1.6, -0.56, 0.48]) leg(a, 0); for (const a of [-1.08, 0.04]) for (const b of [-0.28, 0.28]) top(a, SS, b); wool(-0.52, SS + P + 0.08, 0, [2.2, 0.16, 1.06]); wool(-1.4, SS + P + 0.22, 0, [0.4, 0.12, 0.8]); for (let k = 0; k < 4; k++) { if (k < 3) for (const a of [0.68, 1.6]) leg(a, -0.2, k * (SS + P), SS); } for (const y of [SS, 2 * SS + P, 3 * SS + 2 * P]) top(1.14, y, -0.2); glass(-0.5, 2.24, 0.9, 2.1); wall(-1.68, 1.68, 0.5); }
  if (what === 'desk') { for (const a of [-1.6, -0.5, 0.6]) leg(a, 0); for (const a of [-1.08, 0.04]) for (const b of [-0.28, 0.28]) { top(a, SS, b); top(a, SS + P, b); } glass(-0.5, 2.24, 0.75, 2.1); for (const k of [0, 1, 2]) for (const a of [0.72, 1.62]) leg(a, -0.2, k * (SS + P), SS); for (const y of [SS, 2 * SS + P, 3 * SS + 2 * P]) top(1.16, y, -0.2); wall(0.56, 1.68, 2.1); }
  if (what === 'seat') { for (const a of [-1.12, 0, 1.12]) for (const b of [-0.28, 0.28]) { top(a, 0, b); top(a, P, b); } for (const a of [-1.6, 1.6]) leg(a, 0, 2 * P); for (const a of [-1.12, 0, 1.12]) top(a, SS + 2 * P - 0.16, -0.24); for (const a of [-1.12, 0, 1.12]) wool(a, SS + 2 * P - 0.03, -0.24, [1.04, 0.1, 0.52]); glass(0, 3.3, 0.75, 2.1); }
}
const G = m(GRID), H = m(STOREY), up = m(T);
export const views = [
  assemble(sketch('hill', 'A hill of trunks', 'Three storeys, 35 rooms, a garden on every terrace. All of it is one shape of plate, 4128 times. The sides of the bands run through the corners of the trunks. Floors and gardens are plugged in.', () => { put(hill(6, 6, 3)); people([G * 0.5, G * 5 + 1.6], [G * 2.6, G * 5 + 2.2], [G * 0.5, G * 2.5, H + up], [G * 3.5, G * 4.5, H + up], [G * 2.5, G * 3.5, 2 * H + up], [G * 2.5, G * 2.5, 3 * H + up]); }, { look: [32, 24] }), ({ name, low, mid }) => {
    if (man(name)) return low < 1000 ? null : Math.floor((low - 1000) / STOREY) * 10 + 9; if (name !== 'Plate') return Math.floor((mid.y - 1000) / STOREY) * 10 + (name === 'Floor' ? 7 : 8);
    const y = mid.y - 100, s = Math.floor(y / STOREY), v = y - s * STOREY; return s * 10 + (v < LONG ? 0 : v < 2 * LONG ? 1 : v < STOREY - SHORT ? 2 : v < STOREY - 100 ? 3 : 4); }),
  sketch('bay', 'A bay open to the sun', '37 rooms, up to three storeys. Terraces step down around a garden. Some niches have walls that hold it all against storms.', () => { put(SHAPES.bay.high, SHAPES.bay); }, { look: [300, 32] }),
  sketch('niche', 'Walls to live in', 'A band is as deep as a bed is wide. Under every band there is a niche between two trunks: for a bed, a desk, a seat at the window. The furniture is made from the same plate. The front of the room is left out here.', () => { put([[1, 1, 1], [1, 0, 0]], { garden: false }); for (let k = 0; k < 6; k++) box('Floor', FLOOR, [G / 2 + 0.56, 0.01, 0.84 + k * 1.12], [LL * 3, 0.03, LL - 0.006]); niche(G / 2, 0, 0, 'seat'); niche(0, G / 2, 1, 'bed'); niche(0, G * 1.5, 1, 'desk'); people([G * 0.52, G * 0.45], [G * 0.3, G * 1.42]); }, { look: [40, 12] }),
  sketch('court', 'Around a court', '17 rooms and open arches in a ring.', () => { put(SHAPES.court.high, SHAPES.court); }, { look: [32, 28] }),
  sketch('bridge', 'Two hills and a bridge', '29 rooms. They cross from one hill to the other.', () => { put(SHAPES.bridge.high); }, { look: [70, 26] }),
  sketch('limbs', 'Trunks with limbs', 'x', () => { put(SHAPES.three.high, SHAPES.three); }, { look: [32, 24] }),
  sketch('fork', 'Under the limbs', 'x', () => { put(block(2, 2, 1), { limbs: true, floors: 0, garden: false }); people([G * 0.5, G * 0.5], [G * 0.5, 0.1]); }, { look: [32, 8] }),
  sketch('room', 'Under the bands', 'Four trunks, joined by hollow bands. One walks through under a band at 2.16 m. The room between them is 3.3 m high.', () => { put(block(2, 2, 1), { floors: 2.6, garden: false, go: n => (n[0] === 'd' ? { go: [0, 1.4, 0] } : undefined) }); people([G * 0.5, G * 0.5], [G * 0.5, 0.1], [G + 1.3, G * 0.62]); }, { slide: 'Lift the floor', look: [32, 16] }),
  sketch('leave', 'One plate leaves', 'A trunk is a closed tube. Pipes and cables can run up inside, and a person fits in.', () => { put([[2]], { go: n => (n === 't0.0.0.1.1.1' ? { go: [1.1, 0, 0] } : undefined) }); people([1.9, 0.9]); }, { slide: 'Take out a plate', look: [48, 12] }),
];
