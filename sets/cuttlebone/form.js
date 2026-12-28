// The cuttlebone, one description for the test and for the drawings. Thin floors, and between them walls that stand because they never run straight.
// Floor, ceiling and roof are one five-sided tile with equal sides. Under any seam of a floor a wall strip can stand. Millimeters, y up
const { acos, cos, sin, floor, round, abs, hypot, PI, SQRT2 } = Math;
export const EDGE = 640, WALL = 2400, DEEP = 800, STOREY = WALL + DEEP; // side of the tile; height of a wall; depth of a floor
const a45 = acos(-0.5 / SQRT2) - PI / 4, C = cos(a45), S = sin(a45);
export const TILE = [[-0.5, 0], [0.5, 0], [0.5 + C, S], [0, S + C], [-0.5 - C, S]]; // corners 114, 90 and 131 degrees
const middle = q => [0, 1].map(k => q.reduce((s, p) => s + p[k], 0) / q.length);
// all tiles near a box: a quarter turn about a right corner and a half turn about the foot side fill the whole plane
function tiles(lo, hi) {
  const turn = (q, [x, z], a) => q.map(([u, v]) => [(u - x) * cos(a) - (v - z) * sin(a) + x, (u - x) * sin(a) + (v - z) * cos(a) + z]), have = new Set(), out = [], todo = [TILE.map(p => p.map(v => v * EDGE))], by = 3 * EDGE;
  while (todo.length) {
    const q = todo.pop(), m = middle(q), [i, j] = m.map(v => floor(round(v) / 5)); if (m.some((v, k) => v < lo[k] - by || v > hi[k] + by) || [-1, 0, 1].some(a => [-1, 0, 1].some(b => have.has(`${i + a},${j + b}`)))) continue;
    have.add(`${i},${j}`); out.push(q); todo.push(turn(q, q[2], PI / 2), turn(q, q[4], PI / 2), turn(q, [(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2], PI));
  }
  return out;
}
const all = (pull, push = pull) => ({ pull, push, slide: pull, out: pull }), kg = { tile: 7.99, wall: 9.72, strip: 4.91 };
const KINDS = { brace: { skin: 3, deep: 50, web: 0.4, kg: kg.wall, bare: true }, wall: { skin: 3, deep: 50, web: 0.4, kg: kg.wall }, ceiling: { skin: 4, deep: 60, web: 0.6, kg: kg.tile, bare: true }, floor: { skin: 4, deep: 60, web: 0.6, kg: kg.tile, floor: true }, roof: { skin: 4, deep: 60, web: 0.6, kg: kg.tile }, web: { skin: 3, deep: 50, kg: kg.strip, bare: true }, edge: { skin: 3, deep: 50, kg: kg.strip } };
// rooms: { name: [storey, x0, z0, x1, z1] } in meters. open: pairs of rooms without a wall between them, or [room, x, z, wide] for a door. void: boxes [storey, x0, z0, x1, z1] without a floor above
// braces: one more wall strip across, wherever a wall runs straight on or ends at a door
// play: how loose the joints are, mm; ears: the same for upright seams, which no wedge can tighten. full: a key and a peg in every tongue, for wide rooms; else in every second one. most: how far it may move
export function build(name, rooms, { open = [], voids = [], play = 0.3, ears = play, full = false, most = 20, braces = true } = {}) {
  const third = { ...all([2.5 / 3, 5 / 3]), play: ears }, short = { ...all([3.75, 7.5]), play: ears }, some = full ? [8, 15] : [4, 7.5], flat = { pull: [8, 15], push: [8, 33], slide: [8, 15], out: some }; // two tiles side by side: all tongues hold them sideways, the keys hold them down
  const B = Object.entries(rooms), m = v => v * 1000, lo = [1, 2].map(k => m(Math.min(...B.map(([, b]) => b[k])))), hi = [3, 4].map(k => m(Math.max(...B.map(([, b]) => b[k])))), T = tiles(lo, hi), mid = T.map(middle), within = (t, [, x0, z0, x1, z1]) => mid[t][0] >= m(x0) && mid[t][1] >= m(z0) && mid[t][0] < m(x1) && mid[t][1] < m(z1);
  const cells = []; for (const [n, b] of B) T.forEach((_, t) => within(t, b) && cells.push([b[0], t, n]));
  const pts = [], pid = p => { let k = pts.findIndex(q => abs(q[0] - p[0]) < 2 && abs(q[1] - p[1]) < 2); if (k < 0) k = pts.push(p) - 1; return k; }, ids = {}; for (const t of [...new Set(cells.map(c => c[1]))].sort((a, b) => a - b)) ids[t] = T[t].map(pid);
  const at = (p, y) => [p[0], y, p[1]], plates = {}, sides = t => ids[t].map((a, i) => { const b = ids[t][(i + 1) % 5]; return a < b ? [a, b] : [b, a]; }), add = (E, e, v) => { const k = e.join('.'); (E.get(k) ?? E.set(k, { e, in: [] }).get(k)).in.push(v); };
  const up = (a, b, y0, y1) => [at(pts[a], y0), at(pts[b], y0), at(pts[b], y1), at(pts[a], y1)], joined = (a, b) => a === b || open.some(o => o.length === 2 && o.includes(a) && o.includes(b)), doors = open.filter(o => o.length === 4);
  for (const s of [...new Set(cells.map(c => c[0]))].sort()) {
    const y = s * STOREY, here = cells.filter(c => c[0] === s), above = new Set(cells.filter(c => c[0] === s + 1).map(c => c[1])), E = new Map(), F = new Map(), ends = new Map();
    for (const [, t, n] of here) for (const e of sides(t)) add(E, e, n);
    for (const { e: [a, b], in: n } of E.values()) {
      const x = (pts[a][0] + pts[b][0]) / 2, z = (pts[a][1] + pts[b][1]) / 2; if ((n.length === 2 && joined(...n)) || doors.some(([r, u, v, w]) => n.includes(r) && hypot(x - m(u), z - m(v)) < w * 500)) continue;
      plates[`w${s}.${a}.${b}`] = { at: up(a, b, y, y + WALL), kind: 'wall' }; for (const [p, q] of [[a, b], [b, a]]) ends.set(p, [...(ends.get(p) ?? []), q]);
    }
    // Two strips in one line, or the last one at a door, bow in the wind like a loose board. There the same strip stands across, into the room, under the seam that is most across, if there is one
    const cosine = (p, q, r) => abs([0, 1].reduce((n, k) => n + (pts[q][k] - pts[p][k]) * (pts[r][k] - pts[p][k]), 0)) / EDGE ** 2, bent = (p, [q, r]) => cosine(p, q, r) < 0.95;
    if (braces) for (const [p, to] of ends) {
      if (to.length > 2 || (to.length === 2 && bent(p, to))) continue; const along = e => Math.max(...to.map(r => cosine(p, e[0] === p ? e[1] : e[0], r)));
      const [best] = [...E.values()].filter(({ e, in: n }) => e.includes(p) && n.length === 2 && joined(...n)).map(({ e }) => e).filter(e => along(e) < 0.7).sort((e, f) => along(e) - along(f)); if (best) plates[`x${s}.${best.join('.')}`] = { at: up(...best, y, y + WALL), kind: 'brace' };
    }
    for (const [, t] of here) if (!voids.some(v => v[0] === s && within(t, v))) { plates[`c${s}.${t}`] = { at: T[t].map(p => at(p, y + WALL)), kind: 'ceiling' }; plates[`t${s}.${t}`] = { at: T[t].map(p => at(p, y + STOREY)), kind: above.has(t) ? 'floor' : 'roof' }; for (const e of sides(t)) add(F, e, t); }
    for (const { e: [a, b], in: n } of F.values()) plates[`b${s}.${a}.${b}`] = { at: up(a, b, y + WALL, y + STOREY), kind: n.length === 1 ? 'edge' : 'web' };
  }
  return { name, most, plates, kinds: KINDS, inside: [(lo[0] + hi[0]) / 2, 1200, (lo[1] + hi[1]) / 2],
    // Stiffness is a guess: 10 kN a mm for a tongue, 1.5 for an ear, halved for tongues because the look ties each pair of plates in a line. Tested: fewer ears on tall seams or weaker feet fail, see PARTS
    // A brace shares the pin and the ears of the two strips it stands behind. The look ties every pair of plates, so its seams get a third, else the same ears would count twice
    lock: { both: false, play, ...all(some, [8, 33]) }, locks: { 'ceiling|ceiling': flat, 'floor|floor': flat, 'floor|roof': flat, 'roof|roof': flat, 'wall|wall': { ...all([2.5, 5]), play: ears }, 'brace|wall': third, 'brace|brace': third, 'edge|edge': short, 'edge|web': short, 'web|web': short }, foot: { up: [30, 54], side: [20, 18], play } }; // foot: the lock of the wall's head again. Up: two pegs in each of four tongues, 12 kN a tongue where all are cut twice, 54 of 75 used. Sideways: four pegs cut once, 12 kN on 0.64 m
}
const door = (r, x, z) => [r, x, z, 1.3], A = [0, 0, 0, 4.2, 4.2]; // a door belongs where both ends of the wall have a seam behind them for a brace: at 1.17, 0.32 and at 1.17, 4.35
// the buildings that are tested. Results in tests/runs.json
// what holds one edge of one plate: how many loose parts, and how many kN there are for each of them across the line, along it, and up and down. One key 3.2, one peg or ear 3, and one tongue 4.9: two tongues for each key and each peg
export const PARTS = { tile: { n: 1, kN: [9.8, 9.8, 3.2] }, wall: { n: 2, kN: [3, 9.8, 3] }, 'tall seam': { n: 4, kN: [3, 3, 3] }, 'short seam': { n: 2, kN: [3, 3, 3] } };
export const forms = {
  room: () => build('Cuttlebone, one room, 4.2 m wide', { A }, { open: [door('A', 1.17, 0.32)] }),
  apart: () => build('Cuttlebone, two rooms side by side, closed', { A, B: [0, 4.2, 0, 8.4, 4.2] }, { open: [door('A', 1.17, 0.32)] }),
  three: () => build('Cuttlebone, three rooms open to each other', { A, B: [0, 4.2, 0, 8.4, 4.2], C: [0, 4.2, 4.2, 8.4, 8.4] }, { open: [door('A', 1.17, 0.32), ['A', 'B'], ['B', 'C']], full: true }),
  up: () => build('Cuttlebone, two storeys', { A, B: [1, 0, 0, 4.2, 4.2] }, { open: [door('A', 1.17, 0.32), door('B', 1.17, 4.35)], most: 40 }),
  big: () => build('Cuttlebone, one big room, 6.2 m wide', { A: [0, 0, 0, 6.2, 6.2] }, { open: [door('A', 3.1, 0)], full: true }),
  balcony: () => build('Cuttlebone, a high room with a balcony all round', { A: [0, 0, 0, 6.2, 6.2], B: [1, 0, 0, 6.2, 6.2] }, { voids: [[0, 1.4, 1.4, 4.8, 4.8]], open: [door('A', 3.1, 0)], full: true, most: 40 }),
  loose: () => build('Cuttlebone, one room with loose joints', { A }, { open: [door('A', 1.17, 0.32)], play: 1 }),
  ears: () => build('Cuttlebone, one room, only the upright seams loose', { A }, { open: [door('A', 1.17, 0.32)], ears: 1 }),
};
