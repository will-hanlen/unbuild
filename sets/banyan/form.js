// The banyan: many hollow trunks, joined by deep hollow bands. One description for the test and for the drawings. Rooms, skin, furniture and gardens are plugged in and carry nothing. Millimeters, y up
// One plate of 56 x 112 x 8 cm makes all of it. A trunk is as wide as a plate is long, a storey three such lengths high. Trunks stand three lengths apart. Plates touch: walls stand on walls. A band is a length deep: three sides, lids and bottoms
export const KG = 8.5, T = 80, SHORT = 560, LONG = 1120, W = LONG, STOREY = 3 * LONG, GRID = 4 * LONG + T;
// how many keys one meter of a seam really gets, when a hand and a mallet must reach them and no two slots may meet. Counted from the place of every key. Lids and bottoms touch a side with half of its edge: half the grip
export const KEYS = { corner: 6.1, upright: 6.1, level: 4.9, 'corner at a band': 2.7, 'end of a side': 2.7, 'end of the middle': 1.8, 'in the wall there': 3.6, sides: 5.4, 'lid to side': 2.45, 'bottom to side': 3.1, 'lids, long': 6.2, 'lids, short': 5.4, 'lid to trunk': 2.6, 'bottom to trunk': 1.9 };
// one key that only touches, not clamped: play in mm, then kN a mm and kN. Pull and slide from tools/joint.mjs. Along the key only friction holds: a guess
export const KEY = { play: 0, pull: [19, 7.2], slide: [3.4, 7.2], out: [2.4, 2.4] };
// how stiff two plates are where they are pressed together, kN a mm for one meter. By hand: spruce rails, 370 N/mm2 across the grain, 80 mm wide, 2 x 30 mm thick, half of the edge cut away for keys: 247. Low guess, because edges never touch everywhere
const TOUCH = 100;
// two plates that meet along u: how many keys on a meter, and whether they may turn freely. Three plates on one line share the keys of one seam. Infinity: two halves of one plate, which runs through a corner
export function seam(plates, i, j, u) {
  const A = plates[i], B = plates[j], R = [A.role, B.role], has = r => R.includes(r), along = p => Math.abs(p.at[1][0] - p.at[0][0]) > 1, flat = along(A) === along(B), upright = Math.abs(u[1]) > 0.9;
  if (has('wall')) return { keys: R[0] === R[1] ? KEYS[upright ? 'upright' : 'level'] : KEYS['corner at a band'] }; // a third plate on a line that others use too
  if (has('lid') || has('bottom')) { const n = has('lid') ? 'lid' : 'bottom'; if (R[0] === R[1]) return { keys: KEYS[Math.abs(u[i.split('.')[1][0] === 'z' ? 2 : 0]) > 0.9 ? 'lids, long' : 'lids, short'] }; return { keys: KEYS[`${n} to ${has('side') || has('half side') || has('end') || has('middle') ? 'side' : 'trunk'}`], turns: true }; }
  if (!upright) return { keys: R.every(r => ['side', 'half side', 'end', 'middle'].includes(r)) ? KEYS.sides : KEYS.level };
  if (has('trunk')) return { keys: flat ? KEYS.upright : KEYS.corner };
  if (A.line && A.line === B.line) return { keys: has('half trunk') && has('half side') ? Infinity : KEYS[has('start') ? 'in the wall there' : 'sides'] };
  if (has('middle')) return { keys: R[0] === R[1] ? KEYS.sides : KEYS['end of the middle'] / 2 };
  if (flat) return { keys: 0 };
  return { keys: KEYS[has('end') ? 'end of a side' : 'corner at a band'] / (has('half trunk') || has('half side') ? 2 : 1) };
}
export const block = (nx, nz, n) => Array.from({ length: nx }, () => Array(nz).fill(n));
// a hill: `edge` storeys at the rim, `step` more with every trunk further in, at most `top`
export function hill(nx, nz, top, edge = 1, step = 1) { return Array.from({ length: nx }, (_, i) => Array.from({ length: nz }, (_, j) => Math.min(top, edge + step * Math.min(i, j, nx - 1 - i, nz - 1 - j)))); }
// high: how many storeys each trunk has, seen from above. walls: backs of niches that hold the building against wind, see below
export const SHAPES = {
  bridge: { high: [[1, 2, 2, 1, 0, 0, 0, 0], [2, 3, 3, 1, 0, 0, 1, 1], [2, 3, 2, 2, 2, 2, 2, 1], [1, 2, 2, 2, 2, 3, 3, 2], [0, 1, 1, 0, 0, 2, 3, 2], [0, 0, 0, 0, 0, 1, 2, 1]] },
  bay: { high: [[1, 1, 0, 0, 0, 0, 1], [2, 2, 1, 0, 0, 1, 1], [2, 2, 2, 1, 1, 2, 2], [2, 2, 2, 2, 2, 2, 2], [2, 2, 3, 3, 2, 2, 2], [1, 2, 3, 3, 2, 2, 1]], walls: [['x4.2', -1], ['x4.3', 1], ['z5.2', 1], ['z3.3', -1], ['x2.0', -1], ['x2.5', 1], ['x3.1', 1], ['x3.4', 1], ['x4.1', -1], ['x4.4', 1]] },
  court: { high: [[1, 2, 3, 2, 2, 1], [2, 3, 3, 3, 2, 1], [2, 3, 0, 0, 2, 1], [1, 2, 0, 0, 1, 1], [1, 2, 2, 1, 1, 0], [1, 1, 1, 1, 0, 0]], walls: [['x0.2', 1], ['x1.3', 1], ['x3.4', 1], ['z1.0', -1], ['z1.3', -1], ['z4.1', 1]] },
  four: { high: hill(8, 8, 4), walls: [['x2.3', -1], ['x4.3', -1], ['x2.4', 1], ['x4.4', 1], ['z3.2', -1], ['z3.4', -1], ['z4.2', 1], ['z4.4', 1]] },
};
// high: how many storeys each trunk has. soil: kg/m² on every terrace, floor: kg/m² of all that is plugged in. foot: skin of the plates of a trunk with three storeys on it, mm, others have skin. key: as KEY
export function build(name, high, { soil = 350, floor = 60, skin = 7.5, foot = 8, key = KEY, walls = [] } = {}) {
  const plates = {}, covers = {}, nx = high.length, nz = high[0].length, x = i => i * GRID, h = W / 2, top = Math.max(...high.flat()), has = (s, i, j) => i >= 0 && j >= 0 && i < nx && j < nz && high[i][j] > s, bay = (s, i, j) => has(s, i, j) && has(s, i + 1, j) && has(s, i, j + 1) && has(s, i + 1, j + 1); let area = 0;
  const wall = (n, p, q, y0, y1, kind, role, line) => { plates[n] = { at: [[p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]]], kind, role, ...(line && { line }) }; }, lie = (n, [x0, z0], [x1, z1], y, role) => { plates[n] = { at: [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], kind: 'plate', role }; };
  const web = skin => ({ skin, deep: T, web: 0.3, bare: true, kg: KG + (skin - 6.5) * 0.853 }), kinds = { plate: web(skin), foot: web(foot) };
  // a plate with kg hung on it, or half a plate
  const kind = (k, more, part = 1) => { const id = `${k}${part < 1 ? ' half' : ''} ${Math.round(more)}`; kinds[id] ??= { ...kinds[k], kg: kinds[k].kg * part + more }; return id; };
  for (let s = 0; s < top; s++) { const y = s * STOREY, t = y + STOREY, c = t - LONG, low = (i, j) => (high[i][j] - s >= 3 ? 'foot' : 'plate');
    // the quick look counts the weight of plates only: floors between the bands, inner walls and earth hang on the outer sides of the bands around them
    const load = (i, j) => (bay(s, i, j) ? (GRID * GRID / 1e6) * (floor + (bay(s + 1, i, j) ? 0 : soil)) / 4 : 0);
    // one side of a band and the wall of the trunk it starts in, 4.48 m: an upright plate, three lying lengths in two courses, an upright plate. The first lying length runs through the corner of the trunk, so it is drawn as two halves. each: kg on 56 cm of one course
    const run = (i, j, k, x0, z0, dx, dz) => { const P = u => [x0 + dx * u, z0 + dz * u], line = `${s}.${i}.${j}.${k}`, [i1, j1] = [Math.min(i, i + dx), Math.min(j, j + dz)], n = dx ? `x${i1}.${j}` : `z${i}.${j1}`, e = (dx ? z0 - x(j) : x0 - x(i)) > 0 ? h : -h, up = dx + dz > 0, each = (dx ? load(i1, j) + load(i1, j - 1) : load(i, j1) + load(i - 1, j1)) / 24;
      wall(`b${line}.u`, P(0), P(SHORT), c, t, low(i, j), 'start', line); wall(`g${s}.${n}.${up ? 3 : 0}.v.${e}`, P(4 * LONG - SHORT), P(GRID), c, t, kind('plate', 2 * each), 'end', line);
      for (const f of ['up', 'low']) { const y1 = t - (f === 'low' ? SHORT : 0), y0 = y1 - SHORT, g = m => `g${s}.${n}.${up ? m : 3 - m}.${f}.${e}`; wall(`r${line}.${f}`, P(SHORT), P(LONG), y0, y1, kind(low(i, j), 0, 0.5), 'half trunk', line); wall(g(0), P(LONG), P(LONG + SHORT), y0, y1, kind('plate', each, 0.5), 'half side', line); for (const m of [1, 2]) wall(g(m), P(SHORT + m * LONG), P(SHORT + (m + 1) * LONG), y0, y1, kind('plate', 2 * each), 'side', line); } };
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) if (has(s, i, j)) [[-1, -1, 1, 0], [1, -1, 0, 1], [1, 1, -1, 0], [-1, 1, 0, -1]].forEach(([p, q, dx, dz], k) => { const x0 = x(i) + p * h, z0 = x(j) + q * h, P = u => [x0 + dx * u, z0 + dz * u];
      for (const m of [0, 1]) for (const v of [0, 1]) wall(`t${s}.${i}.${j}.${k}.${m}.${v}`, P(m * SHORT), P((m + 1) * SHORT), y + v * LONG, y + (v + 1) * LONG, low(i, j), 'trunk');
      if (has(s, i + dx, j + dz)) run(i, j, k, x0, z0, dx, dz); else for (const [n, y0] of [['b', c], ['r', c + SHORT]]) wall(`${n}${s}.${i}.${j}.${k}`, P(0), P(LONG), y0, y0 + SHORT, low(i, j), 'ring'); });
    // the third side in the middle of a band, lids and bottoms
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) for (const [n, on, turn] of [[`x${i}.${j}`, has(s, i, j) && has(s, i + 1, j), false], [`z${i}.${j}`, has(s, i, j) && has(s, i, j + 1), true]]) if (on) { const long = (GRID - W) / 3, a = x(turn ? j : i), b = x(turn ? i : j); for (let m = 0; m < 3; m++) { const u = a + h + m * long, P = (u, v) => (turn ? [v, u] : [u, v]);
      for (const [f, y0] of [['up', c + SHORT], ['low', c]]) wall(`g${s}.${n}.${m}.${f}.0`, P(u, b), P(u + long, b), y0, y0 + SHORT, 'plate', 'middle'); for (const v of [0, 1]) { const p = P(u, b - h + v * h), q = P(u + long, b + v * h); lie(`d${s}.${n}.${m}.${v}`, p, q, t, 'lid'); lie(`c${s}.${n}.${m}.${v}`, p, q, c, 'bottom'); } } }
    // walls: [band, side of it, lowest storey, storeys]. The back of a niche: plates from trunk to trunk under one side of a band, standing on the same side of the band below
    for (const [n, e, s0 = 0, more = 9] of walls) { const turn = n[0] === 'z', [i, j] = n.slice(1).split('.').map(Number); if (s < s0 || s >= s0 + more || !has(s, i, j) || !has(s, i + !turn, j + turn)) continue; const a = x(turn ? j : i) + h, b = x(turn ? i : j) + e * h, P = u => (turn ? [b, u] : [u, b]), long = (GRID - W) / 6; for (let m = 0; m < 6; m++) for (const v of [0, 1]) wall(`w${s}.${n}.${m}.${v}`, P(a + m * long), P(a + (m + 1) * long), y + v * LONG, y + (v + 1) * LONG, 'plate', 'wall'); }
    // wind on every outside, people on every floor with a room above, snow on the terraces
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) if (bay(s, i, j)) { area += GRID * GRID / 1e6; const [L, R, N, S] = [bay(s, i - 1, j), bay(s, i + 1, j), bay(s, i, j - 1), bay(s, i, j + 1)], x0 = x(i) - (L ? 0 : h), x1 = x(i + 1) + (R ? 0 : h), z0 = x(j) - (N ? 0 : h), z1 = x(j + 1) + (S ? 0 : h), put = (n, at, kind = 'side') => { covers[`${n}${s}.${i}.${j}`] = { at, kind }; }, side = (n, a, b) => put(n, [[a[0], y, a[1]], [b[0], y, b[1]], [b[0], t, b[1]], [a[0], t, a[1]]]);
      put('o', [[x0, t, z0], [x1, t, z0], [x1, t, z1], [x0, t, z1]], bay(s + 1, i, j) ? 'people' : 'side'); if (!L) side('w', [x0, z0], [x0, z1]); if (!R) side('e', [x1, z0], [x1, z1]); if (!N) side('n', [x0, z0], [x1, z0]); if (!S) side('s', [x0, z1], [x1, z1]); } }
  const lock = (i, j, u) => { const { keys: n, turns } = seam(plates, i, j, u), m = ([k, c]) => [k * Math.min(n, 1e3), c * Math.min(n, 1e3)]; return n ? { play: n === Infinity ? 0 : key.play, pull: m(key.pull), slide: m(key.slide), out: m(key.out), push: [Math.max(TOUCH, m(key.pull)[0]), 120], both: !turns, keys: Math.min(n, 1e3) } : { play: 0, pull: [0, 1], slide: [0, 1], out: [0, 1], push: [TOUCH, 120], both: true, keys: 0 }; };
  return { name, most: 20 * top, storeys: top, area, high, fine: 400, plates, covers, kinds: { ...kinds, people: { floor: true }, side: {} }, inside: [x(nx - 1) / 2, STOREY * 0.4, x(nz - 1) / 2], lock: { both: true, play: key.play, pull: [100, 45], push: [100, 120], slide: [20, 45], out: [15, 15] }, seam: lock, foot: { play: 0.1, up: [30, 50], side: [30, 30], down: [100, 300] } };
}
