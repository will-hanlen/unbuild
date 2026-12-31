// Buildings from the banyan set, drawn from the same description that is calculated (form.js). There plates meet in their middle planes. Here the four walls of a trunk run around it like a pinwheel, so every plate keeps its full size
import { assemble, man } from '../../draw/assembly.js';
import { box, people, sketch } from '../../draw/sketch.js';
import { past } from '../../draw/tour.js';
import { round } from './round.js';
import { turned } from './turned.js';
import { frame } from './place.js';
import { house } from './house.js';
import { joist, show } from './homeview.js';
import { block, GRID, hill, LONG, SHAPES, SHORT, STOREY, T, W } from './form.js';
const m = v => v / 1000, gap = 6, WOOD = 0xb98549;
// go(name): where the slider takes a plate, and when. floors: how high it lifts them. garden: on every terrace
const boxed = box;
// a plate is named by its size, so no drawing can use one that has no name of its own: meters, any order
export const called = size => { const [a, b] = [...size].sort((x, y) => y - x), is = (v, w) => Math.abs(v - w) < 0.012; if (is(b, 0.56) && is(a, 1.12)) return 'Plate'; if (is(b, 0.56) && is(a, 0.56)) return 'Half plate'; throw new Error(`a plate of ${a} by ${b} m is not in this set`); };
function put(high, { go = () => undefined, floors, tops = true, deck = true, walls, front, hall, steps, bare = [], cut } = {}) {
  const has = (s, i, j) => (high[i]?.[j] ?? 0) > s && s >= (hall?.[`${i}.${j}`] ?? 0), bay = (s, i, j) => has(s, i, j) && has(s, i + 1, j) && has(s, i, j + 1) && has(s, i + 1, j + 1);
  const box = (n, c, at, ...o) => (cut?.(at) ? null : boxed(n, c, at, ...o)); // cut: what is left out, to look inside
  const plate = (name, at, size) => box(called(size.map(m)), WOOD, at.map(m), size.map(v => m(v - gap)), go(name) ?? {});
  for (const { name, role, c, big } of frame(high, { walls, front, hall, steps })) { if (role === 'shelf') { big[big[0] > 700 ? 0 : 2] = 1040; box('Shelf', WOOD, c.map(m), big.map(v => m(v - gap))); } else plate(name, c, big); }
  for (let s = 0; s < Math.max(...high.flat()); s++) for (let i = 0; i < high.length; i++) for (let j = 0; j < high[0].length; j++) {
    const y = m((s + 1) * STOREY);
    // where a trunk ends below a terrace, four more lying plates hold the ends of the lids. Not calculated
    if (has(s, i, j) && !has(s + 1, i, j) && tops) for (const [a, b, u, v] of [[-1, 0, 0, -1], [1, 0, 0, 1], [0, -1, 1, 0], [0, 1, -1, 0]]) box('Plate', WOOD, [m(i * GRID + a * W / 2 + u * T / 2), y + m(SHORT / 2), m(j * GRID + b * W / 2 + v * T / 2)], [a ? T : LONG, SHORT, b ? T : LONG].map(v => m(v - gap)));
    if (!bay(s, i, j)) continue; const x = m((i + 0.5) * GRID), z = m((j + 0.5) * GRID), way = floors ? { go: [0, floors, 0] } : {};
    if (!deck || bare.includes(`${s}.${i}.${j}`)) continue; // a floor: joists from band to band, plates on them
    for (const u of [598, 674, 1082, 1158, 2202, 2278, 2686, 2762]) joist([x + m(u - 1680), y - 0.075, z], 2, way);
    for (let a = -1; a < 2; a++) for (let c = 0; c < 6; c++) box('Plate', WOOD, [x + a * 1.12, y + 0.085, z + (c - 2.5) * 0.56], [1.114, 0.074, 0.554], way); }
}
const G = m(GRID), H = m(STOREY), HOME = house();
const order = ({ name, low, mid }) => { if (man(name)) return low < 1000 ? null : Math.floor((low - 1000) / STOREY) * 10 + 9; const y = mid.y - 100, s = Math.floor(y / STOREY), v = y - s * STOREY; return name === 'Joist' ? Math.floor((mid.y - 1000) / STOREY) * 10 + 7 : s * 10 + (v < LONG ? 0 : v < 2 * LONG ? 1 : v < 2600 ? 2 : v < STOREY - 100 ? 3 : 4); };
export const views = [
  sketch('house', 'A house for eight', 'Two homes side by side, two storeys, one room deep, so every room has windows on both sides. Every piece in this drawing is in the kit, with its weight and the way it is held.', () => { show(HOME); people([5.4, 6.8], [9.9, 7.6]); }, { look: [28, 14] }),
  sketch('open', 'The same house, open', 'Without its roof and its south side. Each home has a stair along its end wall. A closed wall stands between the two homes.', () => { show(HOME, { only: p => p.part !== 'roof' && p.c[1] < 6700 && !(p.part === 'skin' && p.c[2] > 4600) && p.part !== 'water and sun' }); people([2.6, 2.6, 0.08], [7.2, 2.2, 3.49], [11.4, 2.9, 0.08]); }, { look: [24, 30] }),
  sketch('living', 'Living in it', 'The ground floor from above. In the middle the wall between the two homes, with a kitchen on each side. Next to it a table for eight and a stove of loose bricks, whose smoke goes up inside a trunk. At the ends the stairs, and behind them a bath with a dry toilet. All of it is made from the same plates, with five more kinds of pieces.', () => { show(HOME, { only: p => p.c[1] < 2500 && p.c[1] > -60 && (p.part === 'home' || (p.part === 'frame' && p.c[1] < 2300) || p.part === 'floors' || (p.part === 'stairs' && p.c[1] < 2500) || (p.part === 'skin' && p.c[1] < 1200)) && !(p.part === 'floors' && p.c[1] > 300) }); people([G + 1.7, 1.55, 0.44], [G + 2.9, 1.55, 0.44], [G + 3.3, 0.35, 0.08], [2 * G + 1.5, 2.2, 0.08], [3 * G - 1.8, 3.45, 0.44]); }, { look: [12, 58], close: 0.8 }),
  sketch('sleeping', 'Upstairs', 'Two rooms in each home, with a bed for two in the niche to the north, a wall and a door between them. Doors in the south side open above a railing: the way out in a fire.', () => { show(HOME, { only: p => p.c[1] > 3300 && p.c[1] < 5900 && p.part !== 'water and sun' && !(p.part === 'skin' && p.c[2] > 4500) }); people([2.6, 2.4, 3.49], [G * 1 + 2.2, 2.9, 3.49]); }, { look: [18, 48], close: 0.85 }),
  sketch('layers', 'Layer by layer', 'Roof, outer skin and floors come off without touching the frame.', () => { const far = { roof: [0, 6, 0] }; show(HOME, { only: p => !/^Flue/.test(p.n), go: p => (p.part === 'skin' ? { go: [p.c[0] < -500 ? -3 : p.c[0] > 18700 ? 3 : 0, 0, p.c[2] > 4500 ? 4 : p.c[2] < -500 ? -4 : 0] } : p.n === 'Barrel' || p.n === 'Down pipe' ? { go: [0, 0, p.c[2] > 0 ? 6 : -6] } : p.n === 'Solar panel' ? { go: [0, 8, 0] } : p.n === 'Gutter' ? { go: [0, 4, p.c[2] > 0 ? 6 : -6] } : far[p.part] ? { go: far[p.part] } : {}) }); }, { slide: 'Take it apart', look: [30, 18], close: 1.25 }),
  assemble(sketch('hill', 'A hill of trunks', 'Only the frame of a larger building: three storeys, 35 rooms.', () => { put(hill(6, 6, 3), { deck: false }); people([G * 0.5, G * 5 + 1.6], [G * 2.6, G * 5 + 2.2]); }, { look: [32, 24] }), order),
  sketch('bay', 'A bay open to the sun', 'Frame and floors of 37 rooms, up to three storeys. Six niches have walls that hold it all against storms.', () => { put(SHAPES.bay.high, SHAPES.bay); }, { look: [300, 32] }),
  sketch('hall', 'A hall inside a hill', 'Only the frame. A hall of 12.6 by 12.6 m in the middle of a hill with three storeys. It does not stand yet: some keys above the hall are pulled too hard. The hill is cut open here.', () => { put(SHAPES.hall.high, { ...SHAPES.hall, cut: ([, , z]) => z > 3.62 * G }); people(...[0.1, 0.9, 2.2, 3.1, 4.6, 5.3, 6.9].map((a, k) => [G * 2.5 + a, G * 3.1 + (k % 2 ? 0.95 : -0.95)])); }, { look: [12, 11], close: 0.8 }),
  Object.assign(sketch('round', 'A round hall', 'Only the frame. A hall 14 m wide and 8.4 m high. 16 hollow walls stand around it like the spokes of a wheel. Higher up each one reaches further in, until they press against each other. The rings between the walls need extra sizes of plate. Cut open here.', round, { look: [10, 16], close: 1.02 }), { tour: past(30, 8) }), // seen from the side that is cut open
  sketch('turned', 'A turned square', 'Only the frame. A roof over a hall of 8 m, after the houses of the Pamir mountains. Two rings of hollow beams lie on each other, each turned by an eighth of a turn. The roof is calculated, the walls below it are not yet.', () => { put([[2, 2, 2], [2, 0, 2], [2, 2, 2]], { tops: false, deck: false }); turned(G, 2 * H + m(T), G, called); people([G * 0.8, G * 0.9], [G * 1.1, G * 1.15], [G * 1.3, G * 0.8]); }, { look: [26, 34] }),
  sketch('court', 'Around a court', 'Frame and floors of 17 rooms and open arches in a ring.', () => { put(SHAPES.court.high, SHAPES.court); }, { look: [32, 28] }),
  sketch('bridge', 'Two hills and a bridge', 'Frame and floors of 29 rooms. They cross from one hill to the other.', () => { put(SHAPES.bridge.high); }, { look: [70, 26] }),
  sketch('room', 'Under the bands', 'Four trunks, joined by hollow bands. Upright plates carry the ends of every band: jambs. A shelf holds each pair of them together. The passage between them is 2.24 m wide and 2.72 m high.', () => { put(block(2, 2, 1), { floors: 2.6, go: n => (n[0] === 'd' ? { go: [0, 1.4, 0] } : undefined) }); people([G * 0.5, G * 0.5], [G * 0.5, 0.1], [G + 1.3, G * 0.62]); }, { slide: 'Lift the floor', look: [32, 16] }),
  sketch('arch', 'From room to room', 'Between two rooms the top plate of each jamb is longer and reaches further under the band. It makes an arch: 2.72 m high in the middle, 2.16 m at the sides.', () => { put([[1], [1], [1]]); people([G * 0.5, 0.2], [G * 1.5, 0.9]); }, { look: [24, 10] }),
  sketch('leave', 'One plate leaves', 'A trunk is a closed tube. Pipes and cables can run up inside, and a person fits in.', () => { put([[2]], { go: n => (n === 't0.0.0.1.1.1' ? { go: [1.1, 0, 0] } : undefined) }); people([1.9, 0.9]); }, { slide: 'Take out a plate', look: [48, 12] }),
];
