// Cairn: trunks that stand by their own load, like a stack of stones, and beams that only lie on them. No joint carries bending. Millimeters, y up
// The trunk is a tube of lying plates, 112 x 56 cm, four walls. bond: two of the walls are set half a plate higher, like bricks: no level cut goes through all four walls
// Level seams only press and hold against sliding (a loose tongue). They open when pulled. Corners: keys of the banyan, turning freely, so they carry sliding and pull but no bending
// beams: one kind, 348 cm long, 36 cm high, two flanges 45 x 38 mm of spruce and a web of 6.5 mm plywood, 9.7 kg. They lie side by side on the trunk walls
import { hill } from '../../sets/banyan/form.js'; export { hill };
export const T = 80, H = 560, STOREY = 3360, CLEAR = 3360;
export const BEAM = { long: 3480, span: 3.42, deep: 360, b: 45, h: 38, web: 6.5 };
BEAM.kg = (2 * BEAM.b * BEAM.h * 450 + BEAM.web * (BEAM.deep - 2 * BEAM.h) * 680) * BEAM.long * 1e-9; BEAM.arm = BEAM.deep - BEAM.h; // mm
BEAM.M = 9 * BEAM.b * BEAM.h * BEAM.arm / 1e6; BEAM.w = 8 * BEAM.M / BEAM.span ** 2; BEAM.EI = 11000 * 2 * BEAM.b * BEAM.h * (BEAM.arm / 2) ** 2; // kNm; kN/m; Nmm2
export const TERRACE = { soil: 350, floor: 60 };
export const need = (soil, floor, snow, people) => 1.35 * ((soil + floor + 15) * 0.00981 + 0.35) + 1.5 * Math.max(snow ? 1.2 : 0, people ? 2 : 0); // kN/m2 with safety
const KEYS = 6.1, KEY = { pull: [19, 7.2], slide: [3.4, 7.2], out: [2.4, 2.4] };
export function build(high, { soil = 350, floor = 60, skin = 6.5, foot = skin, W = 1120, bond = true, soft = 1, play = 0.3, up = 0, rod = 0, hook = 10, lids = 1, gone = [] } = {}) {
  const plates = {}, sticks = {}, covers = {}, GRID = W + CLEAR + T, nx = high.length, nz = high[0].length, h = W / 2, top = Math.max(...high.flat()), x = i => i * GRID, has = (s, i, j) => i >= 0 && j >= 0 && i < nx && j < nz && high[i][j] > s, bay = (s, i, j) => has(s, i, j) && has(s, i + 1, j) && has(s, i, j + 1) && has(s, i + 1, j + 1);
  const kinds = { people: { floor: true }, side: {} }, pk = (s, area) => { const id = `trunk${s}|${area.toFixed(2)}`; kinds[id] ??= { skin: s, deep: T, web: 0.3, bare: true, kg: 8.5 * area / 0.6272 + (s - 6.5) * 1.36 * area }; return id; }; let area = 0, beams = 0, joists = 0, pieces = 0;
  const wide = W > 1200 ? 2 : 1; // a wider trunk has walls of two plates, side by side
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) if (high[i][j]) { const Y = high[i][j] * STOREY; for (let k = 0; k < 4; k++) { const C = [[1, -1], [1, 1], [-1, 1], [-1, -1]], a = C[k], b = C[(k + 1) % 4], P = (c, d, u) => [x(i) + h * (c[0] + (d[0] - c[0]) * u), x(j) + h * (c[1] + (d[1] - c[1]) * u)], odd = k % 2; // k even: wall across x
      const cuts = [0]; for (let y = bond && odd ? H / 2 : H; y < Y - 1; y += H) cuts.push(y); cuts.push(Y);
      for (let m = 0; m + 1 < cuts.length; m++) for (let v = 0; v < wide; v++) { const [p, q] = [P(a, b, v / wide), P(a, b, (v + 1) / wide)], [y0, y1] = [cuts[m], cuts[m + 1]], n = `t${i}.${j}.${k}.${m}.${v}`; plates[n] = { at: [[p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]]], kind: pk(high[i][j] >= 3 && y0 < STOREY ? foot : skin, W / wide * (y1 - y0) / 1e6), wall: k, tree: `${i}.${j}` }; pieces++; } }
    // a lid of two halves in the trunk at every storey keeps the four walls square: the corners alone would let it fold like a box without a bottom
    if (lids) for (let y = lids === 2 ? H * 3 : STOREY; y <= Y + 1; y += lids === 2 ? H * 3 : STOREY) for (const v of [0, 1]) { const a = x(i) - h + v * h, b = x(j); plates[`l${i}.${j}.${y}.${v}`] = { at: [[a, y, b - h], [a + h, y, b - h], [a + h, y, b + h], [a, y, b + h]], kind: pk(skin, W * W / 2e6), lid: true }; pieces++; }
    if (rod) for (const [n, p, q] of [['a', 1, 1], ['b', 1, -1], ['c', -1, 1], ['d', -1, -1]]) sticks[`rod${i}.${j}.${n}`] = { at: [[x(i) + p * h * 0.5, 0, x(j) + q * h], [x(i) + p * h * 0.5, Y, x(j) + q * h]], kind: 'rod' }; }
  if (rod) kinds.rod = { size: [rod, rod] };
  for (let s = 0; s < top; s++) { const t = (s + 1) * STOREY; const kgOn = {}, load = {};
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) if (bay(s, i, j)) { const A = GRID * GRID / 1e6, roof = !bay(s + 1, i, j), m = floor + (roof ? soil : 0), across = (i + j + s) % 2, w = need(roof ? soil : 0, floor, roof, !roof); area += A;
      // joists lie on two sides of a bay, turned by a quarter from bay to bay. The strip between two trunks lies on the beams beside it. d: 0 beams along x, 1 along z; side: which of the two bundles of a band
      const carry = (d, a, b, side, main) => { const id = `${d}.${a}.${b}.${side}`, r = (main ? CLEAR / 2 : 0) + h; load[id] = (load[id] ?? 0) + w * r / 1e3; kgOn[id] = (kgOn[id] ?? 0) + m * A * (main ? CLEAR + 2 * h : 2 * h) / 2 / (CLEAR + 4 * h); };
      carry(0, i, j, 1, !across); carry(0, i, j + 1, 0, !across); carry(1, i, j, 1, across); carry(1, i + 1, j, 0, across); joists += Math.ceil(CLEAR / 1e3 * w / BEAM.w);
      const [L, R, N, S] = [bay(s, i - 1, j), bay(s, i + 1, j), bay(s, i, j - 1), bay(s, i, j + 1)], y = s * STOREY, x0 = x(i) - (L ? 0 : h), x1 = x(i + 1) + (R ? 0 : h), z0 = x(j) - (N ? 0 : h), z1 = x(j + 1) + (S ? 0 : h), put = (n, at, kind = 'side') => { covers[`${n}${s}.${i}.${j}`] = { at, kind, kg: 0 }; }, side = (n, a, b) => put(n, [[a[0], y, a[1]], [b[0], y, b[1]], [b[0], t, b[1]], [a[0], t, a[1]]]);
      put('o', [[x0, t, z0], [x1, t, z0], [x1, t, z1], [x0, t, z1]], roof ? 'side' : 'people'); if (!L) side('w', [x0, z0], [x0, z1]); if (!R) side('e', [x1, z0], [x1, z1]); if (!N) side('n', [x0, z0], [x1, z0]); if (!S) side('s', [x0, z1], [x1, z1]); }
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) for (const d of [0, 1]) if (has(s, i, j) && (d ? has(s, i, j + 1) : has(s, i + 1, j))) for (const side of [0, 1]) { const id = `${d}.${i}.${j}.${side}`, n = Math.max(2, Math.ceil((load[id] ?? 0) / BEAM.w - 0.02)), c = side ? h / 2 : -h / 2, y = t - (d && bond ? H / 2 : 0), kind = `beams ${n} ${Math.round(kgOn[id] ?? 0)}`; beams += n;
      kinds[kind] = { size: [300, 300], kg: n * BEAM.kg + (kgOn[id] ?? 0), E: n * BEAM.EI / (300 ** 4 / 12), G: 690 }; const a = x(d ? j : i) + h, b = x(d ? i : j) + c, P = u => (d ? [b, y, u] : [u, y, b]); sticks[`b${s}.${id}`] = { at: [P(a), P(a + CLEAR + T)], kind, n, w: load[id] ?? 0 }; } }
  for (const g of gone) { if (!(g in plates) && !(g in sticks)) throw new Error('not found ' + g); delete plates[g]; delete sticks[g]; }
  const two = (k, n) => [k[0] * n * soft, k[1] * n], TOUCH = 100;
  const seam = (i, j, u) => (plates[i].lid || plates[j].lid ? { play: 0.3, pull: two([10, 9], 1), push: [TOUCH, 120], slide: two([10, 9], 1), out: two([10, 9], 1), both: false } : Math.abs(u[1]) > 0.9 ? { play: 0, pull: two(KEY.pull, KEYS), push: [Math.max(TOUCH, 19 * KEYS * soft), 120], slide: two(KEY.slide, KEYS), out: two(KEY.out, KEYS), both: false } : { play, pull: [0, 1], push: [TOUCH, 120], slide: [10 * soft, 9], out: [10 * soft, 9], both: true });
  return { plates, sticks, covers, kinds, seam, GRID, W, area, count: { plates: pieces, beams, joists }, storeys: top, high, inside: [x(nx - 1) / 2, STOREY * 0.4, x(nz - 1) / 2], fine: 280, joint: { play: 0.5, hold: [hook, 20], turn: null }, foot: { play: 0.1, up: [up, 50], side: [30, 30], down: [100, 300] } };
}
