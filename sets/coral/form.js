// Coral, one description for the test and for the drawings. A closed light box, two cells long, laid like bricks: it is wall, floor and roof. Millimeters, y up
export const CELL = 400, LONG = 2, PLY = 8; // side of a cell; cells in a long box; its sheets
const GLUE = { both: false, play: 0, pull: [300, 1e3], push: [300, 1e3], slide: [300, 1e3], out: [300, 1e3] };
// where the boxes lie: [{ at, size: in cells, open: [axis, side] the way its lid looks }]. N: cells along the outside, odd. storeys: walls of six layers and a floor or roof of `roof` layers each, the second across the first. door: how wide, in cells
export function boxes({ N = 13, storeys = 1, high = 6, door = 3, roof = 1, long: L = LONG } = {}) {
  const out = [], put = (at, size, open) => out.push({ at, size, open }), m = (N - door) / 2;
  for (let s = 0; s < storeys; s++) { const base = s * (high + roof), top = base + high;
    // four arms of a pinwheel, turned the other way in every second layer, so that no seam runs through two layers
    for (let y = base; y < top; y++) for (let i = 0; i < N - 1; i += L) { const t = y % 2, cut = i + t < m + door && i + t + L > m && y < base + 5;
      if (!cut) put([i + t, y, 0], [L, 1, 1], [2, 1]); else for (let x = i + t; x < i + t + L; x++) if (x < m || x >= m + door) put([x, y, 0], [1, 1, 1], [2, 1]); // short boxes beside the door
      put([N - 1, y, i + t], [1, 1, L], [0, 0]); put([i + 1 - t, y, N - 1], [L, 1, 1], [2, 0]); put([0, y, i + 1 - t], [1, 1, L], [0, 1]); }
    for (let r = 0; r < roof; r++) for (let z = 0; z < N; z++) { const lay = (x, l) => put(r % 2 ? [z, top + r, x] : [x, top + r, z], r % 2 ? [1, 1, l] : [l, 1, 1], [1, 0]); for (let x = 0; x < N - 1; x += L) lay(x + (z % 2), L); lay(z % 2 ? 0 : N - 1, 1); } }
  const full = new Set(); for (const { at, size } of out) for (let x = 0; x < size[0]; x++) for (let z = 0; z < size[2]; z++) { const c = [at[0] + x, at[1], at[2] + z].join(); if (full.has(c)) throw new Error('two boxes in one place: ' + c); full.add(c); }
  return out;
}
// two pieces that touch with whole sides, on plain pins: nothing holds them when they are pulled straight apart. For `apart` in engine/look.js. The sides of one box are glued, upright strips have ears
// Where two boxes touch along a rim, two sheets of each end there, so the engine ties four pairs of sheets along one line; a wall strip and a box two pairs. One real joint is shared among them
export const shared = (n, lock) => Object.fromEntries(Object.entries(lock).map(([k, v]) => [k, Array.isArray(v) ? v.map(x => x / n) : v]));
export const straight = plates => { const own = k => k.replace(/\.[xyz][01]$/, ''), B = {}; for (const [k, { at }] of Object.entries(plates)) for (const p of at) { const b = (B[own(k)] ??= [[...p], [...p], own(k) !== k]); p.forEach((v, i) => { b[0][i] = Math.min(b[0][i], v); b[1][i] = Math.max(b[1][i], v); }); }
  return (i, j) => { const a = B[own(i)], b = B[own(j)], out = []; if (a === b || !(a[2] || b[2])) return out; for (const k of a[2] && b[2] ? [0, 1, 2] : [1]) for (const s of [1, -1]) if (Math.abs(s > 0 ? a[1][k] - b[0][k] : b[1][k] - a[0][k]) < 2) out.push([0, 1, 2].map(m => (m === k ? s : 0))); return out; }; }; // a strip only stands under a box or on it
// lid: how thick a whole sheet would be that is as stiff as the front of a wall box, which has an opening; roofLid: the same for the roof. lock: part of 15 kN a meter that the pins of one rim hold. 1/4 is one or two oak pins for a long rim. play: mm. most: how far it may move
export function build(name, o = {}, { ply = PLY, lid = 5, roofLid = lid, lock = 1 / 4, play = 0.3, most = 20 } = {}) {
  const plates = {}, kinds = {}, locks = {}, B = boxes(o), size = (o.N ?? 13) * CELL, tops = Math.max(...B.map(b => b.at[1])) + 1, tie = [8 * lock, 15 * lock];
  B.forEach(({ at, size: d, open }, n) => { const own = [];
    for (let a = 0; a < 3; a++) for (const s of [0, 1]) { const [u, v] = [0, 1, 2].filter(k => k !== a), P = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([x, y]) => { const p = [...at]; p[a] += s * d[a]; p[u] += x * d[u]; p[v] += y * d[v]; return p.map(q => q * CELL); }), k = `b${n}.${'xyz'[a]}${s}`, y = P[0][1];
      const sky = a === 1 ? s === 1 && y === tops * CELL : P.every(p => p[a] === (s ? size : 0)), floor = a === 1 && s === 1 && at[1] % ((o.high ?? 6) + (o.roof ?? 1)) === (o.high ?? 6) + (o.roof ?? 1) - 1 && !sky; plates[k] = { at: P, kind: k }; own.push(k); const th = a === open[0] && s === open[1] ? (a === 1 ? roofLid : lid) : ply; kinds[k] = { solid: true, deep: th, skin: th / 2, ...(floor ? { floor: true } : sky ? {} : { bare: true }) }; }
    for (const p of own) for (const q of own) if (p < q) locks[p + '|' + q] = GLUE; });
  return { name, most, fine: 300, plates, kinds, locks, inside: [size / 2, 1200, size / 2], apart: straight(plates), lock: shared(4, { both: false, play, pull: tie, push: [8, 33], slide: tie, out: tie }), foot: { up: [30, 54], play } };
}
export const forms = {
  room: () => build('Coral, one room, 4.4 m wide'),
  wide: () => build('Coral, one wide room, 6 m wide', { N: 17 }),
  up: () => build('Coral, two storeys', { storeys: 2 }, { most: 40 }),
  loose: () => build('Coral, one room with loose joints', {}, { play: 1 }),
};
