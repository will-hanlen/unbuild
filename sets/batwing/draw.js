// Houses in this skin
import { T } from '../../draw/base.js';
import { build } from '../cuttlebone/form.js';
import { BAY, color, cutTop, drape, ease, I, LID, LONG, OUT, profile, ribbon, RIDGE, rise, shape, V, view, WALL } from './kit.js';
const Z0 = 300, each = (n, f, a = 0) => { for (let i = a; i < n; i++) f(i); }, S = 4556, ALONG = [V(0, 0, 1), V(1, 0, 0), V(0, 0, -1), V(-1, 0, 0)], UP = V(0, 1, 0);
const ROWS = [280, 1080, 1880, 2640], RAFT = [240, 880, 1360, 1880, 2360], HEM = -140, ROW = 100, HIGH = 2900, OVER = 6, MIDDLE = BAY / 2, off = (d, far, a, b) => e => d.clone().multiplyScalar(far * ease(e, a, b)), ONE = [[2880]], TWO = [[2880, 2880], [1600, 2880, 1280]], PEAK = [1600, 1120, 1120], BEGIN = 80;
// one bay whose sheet is opened upward for the day, on two props that stand on the ground
const awning = (k, b, y) => { const foot = -60 - k.low, d = 2200, a = -Math.acos((y + 2374 - foot - 2300) / d); k.put('top', I, b * BAY, y + 2380, 0).wedges(b, y, 7, 6).put('flat', new T.Matrix4().makeRotationX(a), b * BAY, y + 2380 + Z0 * Math.sin(a), 356 - Z0 * Math.cos(a)); for (const x of [60, BAY - 90]) k.put('Prop', I, b * BAY + x, foot, 340 - d * Math.sin(a) - 15); return k; };
const gone = Object.assign((k, b, y) => k.put('top', I, b * BAY, y + 2380, 0).put('rolled', I, b * BAY + MIDDLE, y + 2330, Z0 + 70).wedges(b, y, 7, 6), {});
// the gable: a cloth over the wall sheets. The outer planks of the two ribs behind it go up into it. y: the lid
const gable = (k, y, z = 452) => k.put('Gable', I, 1.5 * BAY - 2600, y - 100, z);
// two slopes over a house of n bays along the ridge. go: what moves with the slider
const roof = (k, F, n, y, { cloth, wood } = {}) => { for (const s of [0, 2]) { k.go = wood; k.wall(F[s]); each(n + 1, i => k.posts(i, 3, y, n));
  k.onRoof(y, () => { k.go = wood; each(n + 1, i => k.rib(i, BEGIN, ONE[0])); each(n, b => k.spread(b, RAFT)); k.go = cloth; each(n, b => k.sheet(b, HEM, 'Sheet eave', 0, 1)); k.put('edge', I, n * BAY, HEM, 0).put('edgeL', I, 0, HEM, 0); [[0, 1200], [1000, n * BAY - 1000], [n * BAY - 1200, 0]].forEach(([a, b], j) => { const id = `ridge${n}.${s}.${j}`, from = j ? a : -345, to = j < 2 ? b : n * BAY + 345; shape(id, s ? null : 'Strip', 'Strip', () => rise(drape(from, to), RIDGE - 378, RIDGE)); k.put(id, I, 0, 0, 14 + 12 * (j % 2)); }); }); } return k; };
const strips = (k, w, y, skip = [], x = OUT) => { each(w, i => { if (!skip.includes(i)) k.put('strip', I, x + 400 * i + 2, y, -80); }); return k; };
const lid = (k, F, y, x = 0) => k.wall(WALL.back(x + 78, -78)).lid(11, y);
export const rooms = {
  // the cloth of the roof goes first, then the gables, the strips at the corners, the sheets, and what they are stretched on
  house(k) {
    const F = k.sides(S, S), top = [0, 0.4], gables = [0.16, 0.44], sheets = [0.42, 0.68], bones = [0.52, 0.8], fur = [0.62, 1]; lid(k, F, 2402);
    F.forEach((at, s) => { const d = ALONG[s]; k.go = undefined; k.wall(at); strips(k, 11, 0, s === 0 ? [4, 5, 6] : s === 1 ? [5, 6] : []);
      k.go = off(d, 900, ...fur); each(6, b => { if (!(s === 0 && (b === 2 || b === 3)) && !(s === 1 && b === 3)) k.fatten(b, 0, b === 5); });
      k.go = off(d, 1500, ...bones); each(4, i => k.rib(i, 0, ONE[0], s % 2 && i % 3 ? PEAK : ONE[0]).stone(i, 0)); each(3, b => k.spread(b, s === 0 && b === 1 ? [2640] : ROWS)); for (const i of s % 2 ? [1, 2] : [0, 1, 2, 3]) k.tie(i, i ? -1 : 1, LID, s % 2);
      k.go = off(d, 2700, ...sheets); each(3, b => (s === 0 && b === 1 ? awning(k, b, ROW) : k.sheet(b, ROW, s === 1 && b === 1 ? 'Clear sheet' : 'Sheet')));
      k.peel(3, ROW, 0, 'corner', e => ease(e, 0.28, 0.36), off(d, 3300, 0.34, 0.6)); if (s % 2) { k.go = off(d, 3300, ...gables); gable(k, LID); } });
    k.wall(I); k.go = off(UP, 500, ...fur); k.wool(S, S, LID + 2); roof(k, F, 3, LID, { cloth: off(UP, 2100, ...top), wood: off(UP, 1100, 0.4, 0.75) }); k.go = undefined; return k.wall(I).people([2300, 1300, -60], [500, 3300, -60]);
  },
  // one sheet is changed. The edges that lie over each other on both its ribs are folded back first. The new sheet waits at the side
  leave(k) {
    const n = 3, turn = (a, b) => e => ease(e, a, b) - ease(e, 1 - b, 1 - a), first = turn(0, 0.12), second = turn(0.08, 0.2), way = (...l) => e => l.reduce((v, [a, b, d]) => v.addScaledVector(V(...d), ease(e, a, b)), V(0, 0, 0)), AWAY = 4900;
    strips(k.wall(I), 12, 0, [], 2); each(n + 1, i => k.rib(i, 0, ONE[0]).stone(i, 0)); each(n, b => { k.spread(b, ROWS); k.fatten(2 * b, 0).fatten(2 * b + 1, 0); });
    const still = b => { for (let i = 0; i < 7; i++) k.pry(b + 1, 1, ROW + 400 * i, () => 0).pry(b, -1, ROW + 80 + 400 * i, () => 0); }; still(0); still(2);
    k.folding(0, ROW, 'Sheet', { right: first }).folding(1, ROW, 'Sheet', { left: second, right: first, go: way([0.28, 0.38, [0, 0, 1300]], [0.36, 0.58, [AWAY, 0, 0]]) }).folding(2, ROW, 'Sheet', { left: second });
    k.folding(1, ROW, 'Cotton sheet', { left: second, right: first, go: e => way([0.42, 0.64, [AWAY, 0, 0]], [0.62, 0.72, [0, 0, -1300]])(e).add(V(-AWAY, 0, 1300)) });
    // the wedges of this sheet: away from the rib, and out
    for (let i = 0; i < 7; i++) for (const s of [1, -1]) k.pry(s > 0 ? 2 : 1, s, ROW + 400 * i + (s > 0 ? 0 : 80), e => ease(e, 0.19, 0.29) - ease(e, 0.71, 0.81));
    return k.people([2300, 3300, -60]);
  },
  // a strip of the wall is changed. The sheet, the wedges on both ribs, three spreaders and both stacks of wool go first: the strip lies behind both
  behind(k) {
    const n = 3, way = (...l) => e => l.reduce((v, [a, b, d]) => v.addScaledVector(V(...d), ease(e, a, b)), V(0, 0, 0)), one = e => ease(e, 0, 0.07), two = e => ease(e, 0.05, 0.12); k.wall(I); each(12, i => { k.go = i === 6 ? way([0.9, 1, [0, 0, 1700]]) : undefined; k.put('strip', I, 400 * i + 2, 0, -80); }); k.go = undefined;
    each(n + 1, i => k.rib(i, 0, ONE[0]).stone(i, 0)); each(n, b => { if (b !== 1) k.spread(b, ROWS).fatten(2 * b, 0).fatten(2 * b + 1, 0); });
    k.folding(0, ROW, 'Sheet', { right: one }).folding(1, ROW, 'Sheet', { left: two, right: one, go: way([0.18, 0.27, [0, 0, 2900]], [0.25, 0.38, [3400, 0, 0]]) }).folding(2, ROW, 'Sheet', { left: two });
    // the wedges that hold the neighbors lie under the sheet, so they come after it
    for (let i = 0; i < 7; i++) for (const line of [1, 2]) for (const s of [1, -1]) { const under = line === 1 ? s > 0 : s < 0, y = ROW + 400 * i + (s > 0 ? 0 : 80), side = line === 1 ? -1 : 1; k.pry(line, s, y, under ? e => ease(e, 0.28, 0.38) : e => ease(e, 0.11, 0.19), under ? way([0.37, 0.42, [side * 250, 0, 0]]) : way([0.29, 0.34, [side * 500, 0, 0]])); }
    k.spread(1, [2640]); ROWS.slice(0, 3).forEach((y, j) => { k.go = way([0.42, 0.46, [0, -20, 0]], [0.45, 0.54, [0, 0, 1300 + 200 * j]], [0.52, 0.62, [-3200, 170 - y + 190 * j, 0]]); k.spread(1, [y]); });
    // the lower mats first, then the upper ones come down from behind the last spreader
    [[0, 0.6], [1, 0.67]].forEach(([right, t]) => { const slide = right ? [t, t + 0.03, [-80, 0, 0]] : [t, t + 0.03, [20, 0, 0]], side = right ? [2300, 0, 0] : [-1000, 0, 0]; for (const l of [0, 90]) {
      k.go = way(slide, [t + 0.02, t + 0.07, [0, 0, 1300]], [t + 0.06, t + 0.12, side]); k.put('Wool', I, 1650 + 800 * right, 60, l);
      k.go = way([t + 0.13, t + 0.16, [0, -200, 0]], right ? [t + 0.13, t + 0.16, [-80, 0, 0]] : slide, [t + 0.16, t + 0.21, [0, 0, 1300]], [t + 0.2, t + 0.23, [0, 200, 0]], [t + 0.22, t + 0.28, side]); k.put('Wool', I, 1650 + 800 * right, 1430, l); } });
    k.go = undefined; return k.people([5400, 2600, -60]);
  },
  // a high room between two low ones. The low roofs lean on it, and the space under them is as high as a room
  row(k) {
    k.low = 80; const P = S + 244, W = 3 * P - 244, F = k.sides(W, S), H = [WALL.right(P, -S - OUT), WALL.left(P + S, OUT)], under = (z, m) => 3234 - (z + 69) / 2.4 - m;
    each(3, h => lid(k, F, 2402, P * h)); lid(k, F, 5202, P);
    for (const s of [0, 2]) { k.wall(F[s]); each(3, h => strips(k, 11, 0, s === 0 ? [[4, 5, 6], [0, 1, 4, 5, 6], [4, 5, 6]][h] : [], OUT + P * h)); strips(k, 11, 2800, s ? [] : [4, 5, 6], OUT + P);
      each(10, i => { const up = i > 2 && i < 7, far = Math.min(i, 9 - i); if (up) k.rib(i, -80, ...TWO); else if (far) k.rib(i, 0, ...(far === 1 ? [[2880, 800], [1600, 1600, 480]] : [[2880, 1280], [1600, 1280, 1280]])); else k.rib(i, 0, ONE[0]); k.stone(i, up ? -80 : 0); });
      each(9, b => { const open = s === 0 && [1, 4, 7].includes(b); k.spread(b, open ? [2640] : ROWS); if (b > 2 && b < 6) k.spread(b, [3440, 4240, 5040, 5440]); });
      each(9, b => (s === 0 && (b === 1 || b === 7) ? awning(k, b, ROW) : s === 0 && b === 4 ? gone(k, b, ROW) : k.sheet(b, ROW, b < 3 ? 'Cotton sheet' : s === 0 && b === 3 ? 'Clear sheet' : 'Sheet')));
      each(3, b => k.sheet(b + 3, HIGH, s === 0 && b === 1 ? 'Clear sheet' : 'Sheet', OVER)); k.corner(9, ROW).corner(6, 5170, 0, 'cornerTop');
      // beside the leaning roofs: clear sheets, cut off by the line of the roof in the drawing. The spare is folded in
      for (const [side, b] of [[0, 0], [0, 1], [0, 2], [1, 6], [1, 7], [1, 8]]) { const id = `slant${b}`, far = x => under(side ? x + b * BAY - OUT - W : OUT - b * BAY - x, 70); shape(id, 'Clear sheet', 'Clear sheet', () => cutTop(profile.sheet, 0, x => far(x) - HIGH)); k.put(id, I, b * BAY, HIGH, OVER); }
    }
    // the outer walls, the walls of the high room above the low roofs, and the leaning roofs
    [[F[3], H[0], 'Cotton sheet'], [F[1], H[1], 'Clear sheet']].forEach(([wall, high, cloth], side) => {
      k.wall(wall); strips(k, 11, 0); each(4, i => k.rib(i, 0, ONE[0]).stone(i, 0)); each(3, b => k.spread(b, ROWS).sheet(b, ROW, side ? 'Sheet' : cloth)); k.corner(3, ROW);
      each(4, i => { k.posts(i, 5).tie(i, i ? -1 : 1); });
      k.onRoof(LID, () => { each(4, i => k.rib(i, BEGIN, [2880, 1280, 800], [1600, 2880, 480])); each(3, b => { k.spread(b, [...RAFT, 2880, 3400, 3960, 4400]); k.sheet(b, HEM, cloth + ' eave', 0, 1).sheet(b, 2580, cloth + ' high', OVER); }); for (const [n, y, z] of [['', HEM, 0], ['2', 2580, 14]]) k.put('edge' + n, I, 3 * BAY + 4 * (z > 0), y, z).put(`edge${n}L`, I, -4 * (z > 0), y, z); });
      k.wall(high); strips(k, 11, 2800); each(4, i => k.rib(i, 2800, [2880], i % 3 ? PEAK : [1600, 1280])); each(3, b => { k.spread(b, [5040, 5440]); k.put('low', I, b * BAY, 5060, 0).put(cloth + ' end', I, b * BAY, 5062, -14); }); k.corner(3, 5170, 0, 'cornerTop'); gable(k, 5600, 460); });
    const R = k.sides(S, S).map(m => new T.Matrix4().makeTranslation(P, 0, 0).multiply(m)); roof(k, R, 3, 5600);
    return k.wall(I).people([2300, 1500, -140], [3300, 2300, -140], [7100, 1200, -140], [11900, 1700, -140], [13300, 3000, -140]);
  },
  // the same sheets on another set: two storeys of the cuttlebone, on 21 tiles
  cuttlebone(k) {
    k.low = 80; const f = build('', { up: [1, 0.6, 0, 4.5, 4.2], down: [0, 0.6, 0, 4.5, 4.2] }), all = Object.values(f.plates).flatMap(p => p.at), lo = [0, 2].map(j => Math.min(...all.map(p => p[j]))), hi = [0, 2].map(j => Math.max(...all.map(p => p[j]))), dx = S / 2 - (lo[0] + hi[0]) / 2, dz = -S / 2 - (lo[1] + hi[1]) / 2;
    for (const [id, name, tone, kinds, deep] of [['cwalls', 'Wall of the house', 0x4f7f97, ['wall'], 50], ['cedges', 'Floor of the house', 0x2f6379, ['edge'], 50], ['ctiles', 'Floor of the house', 0x2f6379, ['ceiling', 'floor', 'roof'], 60]]) shape(id, name, tone, () => plates(Object.values(f.plates).filter(p => kinds.includes(p.kind)), deep));
    for (const id of ['cwalls', 'cedges', 'ctiles']) k.put(id, I, dx, -30, dz);
    const F = k.sides(S, S), top = 6400, stack = [[2880, 2880, 800], [1600, 2880, 1600, 480]], tall = [1600, 2880, 800, 1120, 1120], far = off(UP, 1500, 0, 0.45); F.forEach((at, s) => { const d = off(ALONG[s], 1700, 0.55, 1), peel = j => [e => ease(e, 0.28 + 0.07 * j, 0.35 + 0.07 * j), off(ALONG[s], 2300, 0.34 + 0.07 * j, 0.72 + 0.07 * j)]; k.wall(at); k.go = off(ALONG[s], 600, 0.7, 1); each(4, i => k.rib(i, -80, stack[0], s % 2 && i % 3 ? tall : stack[1]).stone(i, -80)); each(3, b => k.spread(b, [...ROWS, 3440, 4240, 5040, 5840, 6240]));
      k.go = d; each(3, b => { k.sheet(b, ROW, s === 0 && b === 0 ? 'Clear sheet' : 'Sheet').sheet(b, HIGH, s === 0 && b < 2 ? 'Clear sheet' : 'Sheet', OVER).sheet(b, 5220, 'Half sheet', 2 * OVER, 1); }); k.peel(3, ROW, 0, 'corner', ...peel(2)).peel(3, HIGH, OVER, 'corner high', ...peel(1)).peel(3, 5220, 2 * OVER, 'shortCorner', ...peel(0)); if (s % 2) { k.go = off(ALONG[s], 2300, 0.14, 0.45); gable(k, top, 466); } });
    roof(k, F, 3, top, { cloth: far, wood: off(UP, 700, 0.5, 1) }); k.go = undefined; return k.wall(I).people([2300, 2700, -140]);
  },
};
// flat plates of another set, each as thick as it is there
function plates(list, deep) { const G = list.map(({ at }) => { const P = at.map(p => V(...p)), u = P[1].clone().sub(P[0]).normalize(), n = u.clone().cross(P.at(-1).clone().sub(P[0])).normalize(), w = n.clone().cross(u), s = new T.Shape(P.map(p => { const d = p.clone().sub(P[0]); return new T.Vector2(d.dot(u), d.dot(w)); })); return new T.ExtrudeGeometry(s, { depth: deep, bevelEnabled: false }).translate(0, 0, -deep / 2).applyMatrix4(new T.Matrix4().makeBasis(u, w, n).setPosition(P[0])); }); const p = new Float32Array(G.reduce((s, g) => s + g.attributes.position.array.length, 0)); let o = 0; for (const g of G) { p.set(g.attributes.position.array, o); o += g.attributes.position.array.length; } const g = new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(p, 3)); g.computeVertexNormals(); return g; }
export const views = [
  view('house', 'One room in its skin', 'A room of the barnacle under cloth. The sheet in front of the door is opened upward on two props, as a roof for the day. The slider takes the layers off: first the cloth, then the ribs, then the wool. The door is not drawn. The clear sheet is a window.', rooms.house, { slide: 'Take the layers off', look: [32, 20] }),
  view('leave', 'One sheet is changed', 'The edges over both ribs are folded back, the wedges come out of the loops, and the old sheet is taken away. The new one goes on the same way. The two neighbors stay stretched on their own wedges. The sticks and cords of the flaps are not drawn.', rooms.leave, { slide: 'Change the middle sheet', look: [24, 16], built: [0, 1] }),
  view('behind', 'A strip of the wall behind it', 'With one sheet gone, three spreaders and two stacks of wool come out, and then a strip of the wall can leave between two ribs. The neighbors must be loosened first, because the spreaders hold against their pull.', rooms.behind, { slide: 'Take a strip of the wall out', look: [28, 18] }),
  view('row', 'A high room between two low ones', 'Three rooms of the barnacle side by side. The low roofs lean on the high room. The space under them is up to two meters high, and with clear sheets it can be a greenhouse. In fine weather the front is opened.', rooms.row, { look: [24, 16] }),
  view('cuttlebone', 'The same sheets on another set', 'Two storeys of the cuttlebone, with floors 80 cm deep. The cloth hangs straight in front of the folded walls. A row of half sheets makes up for the greater height. The wool between is not drawn.', rooms.cuttlebone, { slide: 'Take the skin off', look: [34, 14] }),
];
