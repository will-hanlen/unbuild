// Buildings from the banyan set, drawn from the same description that is calculated (form.js). There plates meet in their middle planes. Here the four walls of a trunk run around it like a pinwheel, so every plate keeps its full size
import { assemble, man } from '../../draw/assembly.js';
import { box, people, sketch } from '../../draw/sketch.js';
import { past } from '../../draw/tour.js';
import { round } from './round.js';
import { porch, village } from './village.js';
import { block, build, GRID, hill, LONG, SHAPES, SHORT, STOREY, T, W } from './form.js';
const m = v => v / 1000, gap = 6, WOOD = 0xb98549, FLOOR = 0xefe6d2, GREEN = 0x7d9b5a, EARTH = 0x8c6a4a;
// go(name): where the slider takes a plate, and when. floors: how high it lifts them. garden: on every terrace
const boxed = box;
// a plate is named by its size, so no drawing can use one that has no name of its own: meters, any order
export const called = size => { const [a, b] = [...size].sort((x, y) => y - x), is = (v, w) => Math.abs(v - w) < 0.012; if (is(b, 0.56) && is(a, 1.12)) return 'Plate'; if (is(b, 0.56) && is(a, 0.56)) return 'Half plate'; throw new Error(`a plate of ${a} by ${b} m is not in this set`); };
function put(high, { go = () => undefined, floors, garden = true, tops = garden, walls, front, hall, steps, bare = [], cut } = {}) {
  const f = build('', high, { walls, front, hall, steps }), has = (s, i, j) => (high[i]?.[j] ?? 0) > s && s >= (hall?.[`${i}.${j}`] ?? 0), bay = (s, i, j) => has(s, i, j) && has(s, i + 1, j) && has(s, i, j + 1) && has(s, i + 1, j + 1);
  const box = (n, c, at, ...o) => (cut?.(at) ? null : boxed(n, c, at, ...o)); // cut: what is left out, to look inside
  const plate = (name, at, size) => box(called(size.map(m)), WOOD, at.map(m), size.map(v => m(v - gap)), go(name) ?? {});
  for (const [name, { at, role }] of Object.entries(f.plates)) { if (role === 'half trunk' && !name.endsWith('.low')) continue; // drawn with its other half. The lower one is a half plate of its own
    const c = [0, 1, 2].map(k => at.reduce((s, p) => s + p[k], 0) / 4), big = [0, 1, 2].map(k => Math.max(...at.map(p => p[k])) - Math.min(...at.map(p => p[k])) || T), d = [0, 2].map(k => Math.sign(at[1][k] - at[0][k]));
    if (['lid', 'bottom', 'middle'].includes(role)) { const [, line, j, n] = name.split('.'), turn = line[0] === 'z', i = turn ? +j : +line.slice(1), a = turn ? 2 : 0; c[a] = i * GRID + W / 2 + T / 2 + LONG * (+n + 0.5); big[a] = LONG; if (role !== 'middle') c[1] += (role === 'lid' ? 1 : -1) * T / 2; plate(name, c, big); continue; }
    if (role === 'shelf') { const [, line, j, n] = name.split('.'), turn = line[0] === 'z', a = turn ? 2 : 0; c[a] = (turn ? +j : +line.slice(1)) * GRID + W / 2 + T / 2 + SHORT * (+n + 0.5); big[a] = SHORT; plate(name, c, big); continue; }
    if (role === 'wall') { const [, line, j, n] = name.split('.'), turn = line[0] === 'z', a = turn ? 2 : 0; const wide = big[a] > 800, at = Math.round((c[a] - big[a] / 2 - (turn ? +j : +line.slice(1)) * GRID - W / 2) / ((GRID - W) / 6)); c[a] = (turn ? +j : +line.slice(1)) * GRID + W / 2 + T / 2 + SHORT * (at + (wide ? 1 : 0.5)); big[a] = wide ? LONG : SHORT; plate(name, c, big); continue; }
    // walls, and sides that run on from them: moved on by half the thickness. A plate that runs through a corner is one piece; an upright plate at the end keeps its width
    [0, 2].forEach((k, q) => { c[k] += d[q] * (T / 2 - (role === 'end' ? T / 2 : role === 'half side' ? SHORT / 2 : 0)); if (d[q]) big[k] = role === 'half side' ? LONG : role === 'end' ? SHORT : big[k]; }); plate(name, c, big); }
  for (let s = 0; s < Math.max(...high.flat()); s++) for (let i = 0; i < high.length; i++) for (let j = 0; j < high[0].length; j++) {
    const y = m((s + 1) * STOREY);
    // where a trunk ends below a terrace, four more lying plates hold the ends of the lids. Not calculated
    if (has(s, i, j) && !has(s + 1, i, j) && tops) for (const [a, b, u, v] of [[-1, 0, 0, -1], [1, 0, 0, 1], [0, -1, 1, 0], [0, 1, -1, 0]]) box('Plate', WOOD, [m(i * GRID + a * W / 2 + u * T / 2), y + m(SHORT / 2), m(j * GRID + b * W / 2 + v * T / 2)], [a ? T : LONG, SHORT, b ? T : LONG].map(v => m(v - gap)));
    if (!bay(s, i, j)) continue; const x = m((i + 0.5) * GRID), z = m((j + 0.5) * GRID), way = floors ? { go: [0, floors, 0] } : {}; // floors lie between the sides of the bands
    if (bare.includes(`${s}.${i}.${j}`)) { box('Glass roof', 0x9cc4cf, [x, y + 0.5, z], [3.36, 0.05, 3.36]); continue; }
    for (const k of [-1, 0, 1]) box('Floor', FLOOR, [x, y - m(T) / 2, z + k * m(LONG)], [m(3 * LONG - gap), m(T) - 0.004, m(LONG - gap)], way);
    if (garden && !bay(s + 1, i, j)) for (const k of [-1, 1]) { box('Garden box', EARTH, [x, y + 0.16, z + k * 1.05], [2.86, 0.31, 0.9], way); for (let q = 0; q < 6; q++) box('Plants', GREEN, [x - 1.25 + q * 0.5, y + 0.42 + 0.06 * ((q * 7 + i + j) % 3), z + k * 1.05], [0.36, 0.2 + 0.12 * ((q * 7 + i + j) % 3), 0.6], way); } }
}
// furniture in the niches under the bands, from the same plate. A niche: where its middle is, which way it opens. Local: a along the wall, b out into the room. Heights: 56 cm on edge + 8 for the top = 64, two tops = 72
const P = 0.08, LL = 1.12, SS = 0.56;
function niche(x, z, turn, what) {
  const at = (a, y, b) => (turn === 0 ? [x + a, y, z + b] : turn === 1 ? [x + b, y, z + a] : turn === 2 ? [x - a, y, z - b] : [x - b, y, z - a]), size = (a, y, b) => (turn % 2 ? [b, y, a] : [a, y, b]).map(v => v - 0.006), put = (a, y, b, s, name = called(s), color = WOOD) => box(name, color, at(a, y, b), size(...s));
  const top = (a, y, b, along = true) => put(a, y + P / 2, b, along ? [LL, P, SS] : [SS, P, LL]), leg = (a, b, y = 0, h = SS) => put(a, y + h / 2, b, [P, h, h === SS ? LL : SS]), glass = (a, w, y0, y1) => put(a, (y0 + y1) / 2, -0.52, [w, y1 - y0, 0.05], 'Window', 0x9cc4cf), wool = (a, y, b, s) => put(a, y, b, s, 'Cushion', 0xb5543c);
  const wall = (a0, a1, y1) => { for (let a = a0; a < a1 - 0.01; a += SS) for (let y = 0; y < y1 - 0.01; y += LL) put(a + SS / 2, y + LL / 2, -0.52, [SS, LL, P]); };
  // between the jambs a niche is two plates wide
  const back = y0 => { wall(-LL, LL, LL); glass(0, 2 * LL, y0, 2.66); }, legs = (y = 0) => { for (const a of [-1.07, 0, 1.07]) leg(a, 0, y); }, over = y => { for (const a of [-SS, SS]) for (const b of [-0.28, 0.28]) top(a, y, b); };
  if (what === 'bed') { legs(); over(SS); wool(0, SS + P + 0.08, 0, [2.16, 0.16, 1.02]); wool(-0.86, SS + P + 0.22, 0, [0.4, 0.12, 0.8]); back(LL); }
  if (what === 'desk') { legs(); over(SS); over(SS + P); back(LL); put(0.7, SS + 2 * P + 0.14, -0.3, [0.36, 0.28, 0.24], 'Books', 0x5b8fa8); }
  if (what === 'seat') { over(0); over(P); legs(2 * P); over(2 * P + SS); for (const a of [-SS, SS]) wool(a, 3 * P + SS + 0.05, 0, [1.04, 0.1, 1]); back(LL); }
}
const G = m(GRID), H = m(STOREY), up = m(T);
export const views = [
  assemble(sketch('hill', 'A hill of trunks', 'Three storeys, 35 rooms, a garden on every terrace. All of it is one shape of plate, whole or half. The bands stand on jambs, like the top of a door frame. Floors and gardens are plugged in.', () => { put(hill(6, 6, 3)); people([G * 0.5, G * 5 + 1.6], [G * 2.6, G * 5 + 2.2], [G * 0.5, G * 2.5, H + up], [G * 3.5, G * 4.5, H + up], [G * 2.5, G * 3.5, 2 * H + up], [G * 2.5, G * 2.5, 3 * H + up]); }, { look: [32, 24] }), ({ name, low, mid }) => {
    if (man(name)) return low < 1000 ? null : Math.floor((low - 1000) / STOREY) * 10 + 9; if (!/plate$/i.test(name)) return Math.floor((mid.y - 1000) / STOREY) * 10 + (name === 'Floor' ? 7 : 8);
    const y = mid.y - 100, s = Math.floor(y / STOREY), v = y - s * STOREY; return s * 10 + (v < LONG ? 0 : v < 2 * LONG ? 1 : v < 2600 ? 2 : v < STOREY - 100 ? 3 : 4); }),
  assemble(sketch('village', 'A village on a hill of trunks', '84 rooms on four storeys, about 10,000 plates of one shape. The frame stands in every storm and snow we simulate, with wet soil on every terrace. What lives on it is a drawing.', () => { const { high, walls } = SHAPES.four; put(high, { garden: false, tops: true, walls }); village(high, walls ?? []); }, { look: [28, 23], close: 0.86, aim: 0.05 }), ({ name, low, mid }) => {
    const E = 7 * GRID + 900, out = mid.x < -900 || mid.z < -900 || mid.x > E || mid.z > E; if (out) return null; if (man(name)) return low < 1000 ? null : 50 + Math.floor((low - 1000) / STOREY); if (name === 'Meadow') return null; if (!/plate$/i.test(name) && name !== 'Floor') { const s = porch(SHAPES.four.high, mid.clone().divideScalar(1000)); if (s >= 0) return s * 10 + 2; } if (!/plate$/i.test(name) && name !== 'Floor') return low < 20 && mid.y < 60 ? null : 50 + Math.floor((mid.y - 100) / STOREY);
    const y = mid.y - 100, s = Math.floor(y / STOREY); return s * 10 + (name === 'Floor' ? 7 : y - s * STOREY < 2600 ? 0 : 3); }),
  sketch('bay', 'A bay open to the sun', '37 rooms, up to three storeys. Terraces step down around a garden. Six niches have walls that hold it all against storms.', () => { put(SHAPES.bay.high, SHAPES.bay); }, { look: [300, 32] }),
  sketch('niche', 'Walls to live in', 'A band is as deep as a bed is wide. Under every band there is a niche between two jambs, just as long as a bed. It takes a bed, a desk or a seat at the window. The shelf at each end holds the jambs together. The furniture is made from the same plate. The front of the room is left out here.', () => { put([[1, 1, 1], [1, 0, 0]], { garden: false, front: true }); for (let k = 0; k < 6; k++) box('Floor', FLOOR, [G / 2 + 0.56, 0.01, 0.84 + k * 1.12], [LL * 3, 0.03, LL - 0.006]); niche(G / 2, 0, 0, 'seat'); niche(0, G / 2, 1, 'bed'); niche(0, G * 1.5, 1, 'desk'); people([G * 0.52, G * 0.45], [G * 0.3, G * 1.42]); }, { look: [40, 12] }),
  sketch('hall', 'A hall inside a hill', 'A hall of 12.6 by 12.6 m in the middle of a hill with three storeys. It does not stand yet: some keys above the hall are pulled too hard. No trunk stands in it. It is 6.7 m high under the great walls and 10 m between them. These walls carry gardens and a glass roof. Steps of plates reach out under them, so the weight is pressed to the sides, as in an arch. The hill is cut open here.', () => { put(SHAPES.hall.high, { ...SHAPES.hall, cut: ([, , z]) => z > 3.62 * G });
    for (let k = 0; k < 6; k++) for (const j of [0, 1]) box('Floor', FLOOR, [G * 2.12 + W / 2000 + 0.95 + k * 2.1, 0.01, G * 2.45 + j * 2.7], [2.08, 0.03, 2.66]);
    for (let k = 0; k < 4; k++) { box('Table', WOOD, [G * 2.62 + k * 2.3, 0.72, G * 3.1], [2.2, 0.08, 1.1]); for (const b of [-0.95, 0.95]) box('Bench', WOOD, [G * 2.62 + k * 2.3, 0.44, G * 3.1 + b], [2.2, 0.06, 0.36]); }
    people(...[0.1, 0.9, 2.2, 3.1, 4.6, 5.3, 6.9].map((a, k) => [G * 2.5 + a, G * 3.1 + (k % 2 ? 0.95 : -0.95)]), [G * 4.6, G * 2.6], [G * 4.7, G * 2.72], [G * 2.4, G * 2.4], [G * 1.5, G * 3.4, H + up], [G * 5.6, G * 3.3, H + up], [G * 2.3, G * 2.4, 3 * H + up], [G * 4.6, G * 2.6, 3 * H + up]); }, { look: [12, 11], close: 0.8 }),
  Object.assign(sketch('round', 'A round hall in a hollow hill', 'A hall 14 m wide and 8.4 m high. 16 hollow walls stand around it like the spokes of a wheel. Higher up each one reaches further in, until they press against each other around a skylight. Gardens cover the roof, 48 rooms stand around the hall. The rings between the walls need extra sizes of plate. Cut open here.', round, { look: [10, 16], close: 1.02 }), { tour: past(30, 8) }), // seen from the side that is cut open
  sketch('court', 'Around a court', '17 rooms and open arches in a ring.', () => { put(SHAPES.court.high, SHAPES.court); }, { look: [32, 28] }),
  sketch('bridge', 'Two hills and a bridge', '29 rooms. They cross from one hill to the other.', () => { put(SHAPES.bridge.high); }, { look: [70, 26] }),
  sketch('room', 'Under the bands', 'Four trunks, joined by hollow bands. Upright plates carry the ends of every band: jambs. A shelf holds each pair of them together. The passage between them is 2.24 m wide and 2.72 m high, the room 3.3 m high.', () => { put(block(2, 2, 1), { floors: 2.6, garden: false, go: n => (n[0] === 'd' ? { go: [0, 1.4, 0] } : undefined) }); people([G * 0.5, G * 0.5], [G * 0.5, 0.1], [G + 1.3, G * 0.62]); }, { slide: 'Lift the floor', look: [32, 16] }),
  sketch('arch', 'From room to room', 'Between two rooms the top plate of each jamb is longer and reaches further under the band. It makes an arch: 2.72 m high in the middle, 2.16 m at the sides.', () => { put([[1], [1], [1]], { garden: false }); people([G * 0.5, 0.2], [G * 1.5, 0.9]); }, { look: [24, 10] }),
  sketch('leave', 'One plate leaves', 'A trunk is a closed tube. Pipes and cables can run up inside, and a person fits in.', () => { put([[2]], { go: n => (n === 't0.0.0.1.1.1' ? { go: [1.1, 0, 0] } : undefined) }); people([1.9, 0.9]); }, { slide: 'Take out a plate', look: [48, 12] }),
];
