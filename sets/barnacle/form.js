// Barnacle, one description for the test and for the drawings. Upright strips stand in a ring, and a lid of light boxes lies on them. Millimeters, y up
import { boxes, CELL, shared, straight } from '../coral/form.js';
export const WALL = 2400, STOREY = WALL + CELL, DEEP = 80; // how high a strip is; strip and lid; how thick a strip is
const PLY = 8, HAND = 5; // the sheets of a box; how thick a whole sheet would be that is as stiff as the one with holes for the hands, which looks down
const GLUE = { both: false, play: 0, pull: [300, 1e3], push: [300, 1e3], slide: [300, 1e3], out: [300, 1e3] };
export const lid = N => boxes({ N, storeys: 1, high: 0, door: 0 });
// where the strips stand: [{ side, at: [[x, z], [x, z]] }]. A door is a gap of three strips
export function strips(N, door = 3) { const out = [], S = N * CELL, m = (N - door) / 2; for (let i = 0; i < N; i++) { const a = i * CELL, b = a + CELL; if (i < m || i >= m + door) out.push({ side: 's', at: [[a, 0], [b, 0]] }); out.push({ side: 'n', at: [[a, S], [b, S]] }, { side: 'w', at: [[0, a], [0, b]] }, { side: 'e', at: [[S, a], [S, b]] }); } return out; }
// N: cells along the outside, odd. ears: play of the upright seams, mm. tall: how many times two oak ears hold an upright seam. most: how far it may move, mm
export function build(name, { N = 11, storeys = 1, play = 0.3, ears = play, tall = 1, most = 20 } = {}) {
  const plates = {}, kinds = { wall: { skin: 4, deep: DEEP, web: 0.4 } }, locks = {}, size = N * CELL, at = {}, ear = [2.5 * tall, 5 * tall], pin = [4, 7.5], head = [8, 15]; // pin: one oak pin for each 40 cm. head: two for each strip
  for (let s = 0; s < storeys; s++) { const y0 = s * STOREY;
    strips(N).forEach(({ side, at: [a, b] }, i) => { plates[`w${s}.${side}${i}`] = { kind: 'wall', at: [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y0 + WALL, b[1]], [a[0], y0 + WALL, a[1]]] }; });
    lid(N).forEach(({ at: c, size: d }, n) => { const own = []; for (let a = 0; a < 3; a++) for (const e of [0, 1]) { const [u, v] = [0, 1, 2].filter(k => k !== a), P = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([x, y]) => { const p = [...c]; p[a] += e * d[a]; p[u] += x * d[u]; p[v] += y * d[v]; return [p[0] * CELL, y0 + WALL + p[1] * CELL, p[2] * CELL]; }), k = `b${s}-${n}.${'xyz'[a]}${e}`, deep = a === 1 && !e ? HAND : PLY, up = a === 1 && e === 1, rim = a !== 1 && P.every(p => p[a] === (e ? size : 0));
      plates[k] = { at: P, kind: k }; own.push(k); kinds[k] = { solid: true, deep, skin: deep / 2, ...(up ? (s < storeys - 1 ? { floor: true } : {}) : rim ? {} : { bare: true }) }; }
      for (const p of own) { locks[[p, 'wall'].sort().join('|')] = shared(2, { pull: head, push: [8, 33], slide: head, out: head }); for (const q of own) if (p < q) locks[p + '|' + q] = GLUE; } }); }
  locks['wall|wall'] = { pull: ear, push: ear, slide: ear, out: ear, play: ears };
  return { name, most, fine: 300, plates, kinds, locks, inside: [size / 2, 1200, size / 2], apart: straight(plates), lock: shared(4, { both: false, play, pull: pin, push: [8, 33], slide: pin, out: pin }), foot: { up: [30, 54], side: [20, 18], play } }; // foot: that of the cuttlebone
}
export const forms = {
  room: () => build('Barnacle, one room, 4.4 m wide'),
  up: () => build('Barnacle, two storeys, twice as many ears', { storeys: 2, tall: 2, most: 40 }),
  wide: () => build('Barnacle, one wide room, 6 m wide', { N: 15 }),
  ears: () => build('Barnacle, one room, only the upright seams loose', { ears: 1 }),
  loose: () => build('Barnacle, one room with loose joints', { play: 1 }),
};
// for tools/leave.mjs: what stands where. Pins and ears are pulled. A strip can only go straight into the room or out, for ears hold its sides
export const solids = (one, { flat, box }) => { const { N, storeys } = { room: { N: 11, storeys: 1 }, up: { N: 11, storeys: 2 }, wide: { N: 15, storeys: 1 } }[one], out = [], S = N * CELL, E = 45, in_ = v => Math.min(S - E, Math.max(E, v)); for (let s = 0; s < storeys; s++) { const y = s * STOREY;
  strips(N).forEach(({ side, at }, i) => { const [a, b] = at.map(([x, z]) => ('sn'.includes(side) ? [in_(x), z] : [x, in_(z)])), q = flat(`w${s}.${side}${i}`, [[a[0], y, a[1]], [b[0], y, b[1]], [b[0], y + WALL, b[1]], [a[0], y + WALL, a[1]]], DEEP); out.push({ ...q, ways: [q.N[0], q.N[0].map(v => -v)] }); });
  lid(N).forEach(({ at, size }, n) => out.push(box(`b${s}-${n}`, [at[0] * CELL, y + WALL, at[2] * CELL], size.map(v => v * CELL)))); } return out; };
