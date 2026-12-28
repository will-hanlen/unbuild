// Buildings from the banyan set, drawn from the same description that is calculated (form.js). The four walls of a trunk run around it like a pinwheel, so every plate keeps its full size
import { assemble, man } from '../../draw/assembly.js';
import { box, people, sketch } from '../../draw/sketch.js';
import { block, build, hill, LONG, SHORT, STOREY, T, W } from './form.js';
const m = v => v / 1000, gap = 6, h = W / 2, FLOOR = 0xefe6d2, GREEN = 0x7d9b5a, EARTH = 0x8c6a4a;
// go(name): where the slider takes a plate, and when. floors: how high it lifts them. garden: on every terrace
function put(high, { go = () => undefined, floors, garden = true, options } = {}) {
  const f = build('', high, options), grid = LONG * 4 + T, has = (s, i, j) => (high[i]?.[j] ?? 0) > s, bay = (s, i, j) => has(s, i, j) && has(s, i + 1, j) && has(s, i, j + 1) && has(s, i + 1, j + 1);
  const plate = (name, at, size) => box('Plate', 0xb98549, at.map(m), size.map(v => m(v - gap)), go(name) ?? {});
  for (const [name, { at }] of Object.entries(f.plates)) {
    const c = [0, 1, 2].map(k => at.reduce((s, p) => s + p[k], 0) / 4), big = [0, 1, 2].map(k => Math.max(...at.map(p => p[k])) - Math.min(...at.map(p => p[k])));
    if ('tbr'.includes(name[0])) { const d = [0, 2].map(k => Math.sign(at[1][k] - at[0][k])); plate(name, [c[0] + d[0] * T / 2, c[1], c[2] + d[1] * T / 2], big.map((v, k) => v || T)); continue; }
    const [, line, j, n] = name.split('.'), turn = line[0] === 'z', i = turn ? +j : +line.slice(1), u = i * grid + W / 2 + T / 2 + LONG * (+n + 0.5), a = turn ? 2 : 0; c[a] = u; big[a] = LONG;
    if (!big[1]) c[1] += (name[0] === 'd' ? 1 : -1) * T / 2; plate(name, c, big.map(v => v || T)); }
  for (let s = 0; s < Math.max(...high.flat()); s++) for (let i = 0; i + 1 < high.length; i++) for (let j = 0; j + 1 < high[0].length; j++) if (bay(s, i, j)) {
    const x = m((i + 0.5) * grid), z = m((j + 0.5) * grid), y = m((s + 1) * STOREY), wide = m(grid - W), way = floors ? { go: [0, floors, 0] } : {};
    for (const k of [-1, 0, 1]) box('Floor', FLOOR, [x, y + m(T) / 2, z + k * wide / 3], [wide - 0.006, m(T) - 0.004, wide / 3 - 0.006], way);
    if (garden && !bay(s + 1, i, j)) for (const k of [-1, 1]) { box('Garden box', EARTH, [x, y + 0.24, z + k * 1.05], [wide - 0.5, 0.31, 0.9], way); for (let q = 0; q < 6; q++) box('Plants', GREEN, [x - 1.25 + q * 0.5, y + 0.5 + 0.06 * ((q * 7 + i + j) % 3), z + k * 1.05], [0.36, 0.2 + 0.12 * ((q * 7 + i + j) % 3), 0.6], way); } }
}
const G = m(4 * LONG + T), H = m(STOREY), up = m(T);
export const views = [
  assemble(sketch('hill', 'A hill of trunks', 'Three storeys, 35 rooms, a garden on every terrace. All of it is one plate, 3552 times. 96 of them are not drawn: a second layer inside the four tallest trunks, in the lowest storey. Floors and gardens are plugged in.', () => { put(hill(6, 6, 3)); people([G * 0.5, G * 5 + 1.6], [G * 2.6, G * 5 + 2.2], [G * 0.5, G * 2.5, H + up], [G * 3.5, G * 4.5, H + up], [G * 2.5, G * 3.5, 2 * H + up], [G * 2.5, G * 2.5, 3 * H + up]); }, { look: [32, 24] }), ({ name, low, mid }) => {
    if (man(name)) return low < 1000 ? null : Math.floor((low - 1000) / STOREY) * 10 + 9; if (name !== 'Plate') return Math.floor((mid.y - 1000) / STOREY) * 10 + (name === 'Floor' ? 7 : 8);
    const y = mid.y - 100, s = Math.floor(y / STOREY), v = y - s * STOREY; return s * 10 + (v < LONG ? 0 : v < 2 * LONG ? 1 : v < STOREY - SHORT ? 2 : v < STOREY - 100 ? 3 : 4); }),
  sketch('room', 'Under the bands', 'Four trunks, joined by hollow bands. One walks through under a band at 2.16 m. The room between them is 3.3 m high.', () => { put(block(2, 2, 1), { floors: 2.6, garden: false, go: n => (n[0] === 'd' ? { go: [0, 1.4, 0] } : undefined) }); people([G * 0.5, G * 0.5], [G * 0.5, 0.1], [G + 1.3, G * 0.62]); }, { slide: 'Lift the floor', look: [32, 16] }),
  sketch('leave', 'One plate leaves', 'A trunk is a closed tube. Pipes and cables can run up inside, and a person fits in.', () => { put([[2]], { go: n => (n === 't0.0.0.1.1.1' ? { go: [1.1, 0, 0] } : undefined) }); people([1.9, 0.9]); }, { slide: 'Take out a plate', look: [48, 12] }),
];
