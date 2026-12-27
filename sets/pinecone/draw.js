// Houses in this skin
import { T } from '../../draw/base.js';
import { ease, FACE, STEP, view, WALL } from './kit.js';
const I = new T.Matrix4(), V = (x, y, z) => new T.Vector3(x, y, z), each = (n, f, a = 0) => { for (let i = a; i < n; i++) f(i); }, N = 11, S = 4400, B = 6, FIRST = 160, OUTSIDE = 78; // under the eave the scales begin one hole lower, so that the highest can still be lifted off under the rafters
// the four sides of a house of 11 strips: where a wall begins. Each line of ribs starts 8 cm outside one corner and ends 32 cm outside the next, like a pinwheel, so that the ribs of two walls never cross
const SIDES = [new T.Matrix4().makeTranslation(-OUTSIDE, 0, 0), WALL.left(S, OUTSIDE), new T.Matrix4().makeRotationY(Math.PI).setPosition(S + OUTSIDE, 0, -S), WALL.right(0, -S - OUTSIDE)];
const OUT = [V(0, 0, 1), V(1, 0, 0), V(0, 0, -1), V(-1, 0, 0)];
export const rooms = {
  // From the top down, as one would do it: corners and ridge caps, the scales of the roof, its ribs, the gills in the gables, and then the walls. A scale goes up off its pins, and out. The pins stay in the ribs and go with them.
  // At each corner of the house the last rib of one wall stands before the first of the next, so it goes first
  house(k) {
    const door = [2, 3];
    k.lid(N, 2402);
    SIDES.forEach((at, s) => { const low = s % 2 ? FIRST : FIRST - 80, win = s === 0 ? [[4, 8]] : s === 1 ? [[1, 2], [3, 6]] : [];
      k.go = undefined; k.wall(at); each(N, i => { if (!(s === 0 && i > 3 && i < 7) && !win.some(w => w[1] === i)) k.put('strip', I, OUTSIDE + 400 * i + 2, 0, -80); });
      k.go = k.way([0.88, 1, [0, 0, 700]]); each(B, b => each(2, r => { if (!(s === 0 && door.includes(b)) && !win.some(w => w[0] === b)) k.fat(b, 60 + 1370 * r, b === B - 1 ? 'Slim insulation' : 'Insulation'); else if (win.some(w => w[0] === b) && r === 0) k.fat(b, 60); }));
      const free = (b, c) => !(s === 0 && door.includes(b) && c < 4); const last = k.way([0.7, 0.84, [0, 0, 1200]]), others = k.way([0.8, 0.94, [0, 0, 1200]]); each(B + 1, i => { k.go = i === B ? last : others; if (!(s === 0 && i === 3)) k.ribs(i, i); each(5, c => { if (i === B || free(i, c) || (i && free(i - 1, c))) for (const h of [280, 600]) k.pin(i, low + STEP * c + h, FACE + 120); }); });
      const t = s % 2 ? 0.5 : 0.42; each(B, b => { const w = win.find(w => w[0] === b); each(5, c => { k.go = k.way([t, t + 0.04, [0, 36, 0]], [t + 0.04, t + 0.24, [0, -100, 1900]]); if (free(b, c)) k.scale(b, low + STEP * c, FACE, true, w && c > 1 && c < 4 ? 'Glass scale' : 'Scale'); }); });
      if (s === 0) for (const b of door) k.put('Hood', I, b * 800 + 5, 1900, 262);
      k.go = k.way([0.02, 0.4, s % 2 ? [700, 0, 2600] : [2600, 0, 700]]); each(2, r => k.corner(4866, 110 + 1290 * r, 373)); });
    // the roof: two slopes, each on ribs that lie on posts
    k.wall(SIDES[0]); [0, 2].forEach(side => { k.wall(SIDES[side]); k.go = k.way([0.88, 1, [0, 500, 0]]); each(B, b => each(side ? 1 : 2, r => k.put(b === B - 1 ? 'Slim insulation' : 'Insulation', new T.Matrix4().makeBasis(V(1, 0, 0), V(0, 0, -1), V(0, 1, 0)), b * 800 + 13, 2802, -1370 * r - (side ? 180 : 110))));
      each(B, i => { for (const [z, L] of [[-780, 480], [-1548, 800]]) k.plank(i, 0, z, 2800, L); }, 1);
      const raft = k.way([0.28, 0.48, [0, 1200, 0]]), top = k.way([0.16, 0.6, [0, 2100, 0]]), end = s => k.way([0, 0.16, [s * 400, 700, 0]], [0.12, 0.6, [s * 300, 1900, 0]]), ends = [end(1), end(-1)];
      k.slope(I, () => { const hook = k.way([0.13, 0.16, [0, 36, 0]]); k.go = raft; k.ribs(0, B, { rib: 0, stones: false }); each(B, b => each(6, c => k.hang(b, -240 + STEP * c, 0))); k.go = e => hook(e).add(top(e)); each(B, b => each(6, c => k.scale(b, -240 + STEP * c, 0, true))); each(3, r => { k.go = ends[0]; k.corner(4866 + r * 27, -300 + 880 * r, 273 + 34, { roof: 1, lean: 0.027 }); k.go = ends[1]; k.corner(OUTSIDE - 397 - r * 27, -300 + 880 * r, 273 + 34, { roof: -1, lean: 0.027 }); }); }); });
    k.wall(SIDES[0]); k.go = k.way([0.04, 0.18, [0, 900, 0]], [0.12, 0.6, [0, 2100, 0]]); each(B + 1, b => k.put('Ridge cap', new T.Matrix4().makeBasis(V(0, 0, 1), V(0, 1, 0), V(-1, 0, 0)).multiply(new T.Matrix4().makeRotationX(-0.031)), b * 800 + 420 + OUTSIDE, 3948, -S / 2 - 225));
    // gills in the gables
    for (const g of [1, 3]) { k.wall(SIDES[g]); k.go = k.way([0.38, 0.54, [0, 0, 1900]]); const lie = new T.Matrix4().makeRotationX(-0.6), NAME = { 1600: 'Long arm', 1280: 'Middle plank', 800: 'Arm', 480: 'Low plank' };
      [[1600, 480], [1600, 480], [1600], [1600], [1280], [800], [480]].forEach((l, r) => { let x = 0; for (const L of l) { for (const side of [2400 + x, 2400 - x - L]) k.put(NAME[L], r ? lie : I, side + OUTSIDE - 200, r ? 2764 + 120 * r : 2720, r ? 313 : 310.8); x += L; } }); }
    k.go = undefined; k.wall(I); return k.people([1000, 3400, -60], [2300, -900], [7600, -900, -60]);
  },
  // the scales of one bay and one wall strip leave. The ribs stand between the strips here. On the house above every second strip lies across a rib and needs two bays open
  leave(k) {
    const b = 1;
    // the strip leans out at the top until it is free of the lid, goes up over the stones, then to the middle of the bay and out between the ribs
    const lean = e => { const t = ease(e, 0.6, 0.67) - ease(e, 0.72, 0.77), foot = 50 * ease(e, 0.6, 0.67) + 42 * ease(e, 0.72, 0.77) + 1900 * ease(e, 0.84, 1); return new T.Matrix4().makeTranslation(-200 * ease(e, 0.77, 0.84), 66 * ease(e, 0.67, 0.72), foot).multiply(new T.Matrix4().makeTranslation(0, 60, 0)).multiply(new T.Matrix4().makeRotationX(0.022 * t)).multiply(new T.Matrix4().makeTranslation(0, -60, 0)); };
    each(8, i => { k.go = i === 3 ? lean : undefined; k.put('strip', I, 400 * i + 2, 0, -80); }); k.go = undefined;
    k.ribs(0, 4); each(4, x => each(2, r => { if (x !== b) k.fat(x, 60 + 1370 * r); }));
    // the pins of the scales stick into the bay on both sides, so a mat is squeezed until it fits between them
    each(2, r => each(2, l => { const t = 0.32 + 0.05 * (1 - l) + 0.03 * (1 - r); const go = k.way([t + 0.03, t + 0.13, [0, 0, 700 + 160 * l]], [t + 0.11, t + 0.22, [-2100, 0, 0]]), mid = b * 800 + 401; k.go = e => { const w = 1 - 0.22 * (ease(e, t, t + 0.03) - ease(e, t + 0.13, t + 0.16)); return new T.Matrix4().makeTranslation(go(e)).multiply(new T.Matrix4().makeTranslation(mid, 0, 0)).multiply(new T.Matrix4().makeScale(w, 1, 1)).multiply(new T.Matrix4().makeTranslation(-mid, 0, 0)); }; k.put('Insulation', I, b * 800 + 13, 60 + 1370 * r, 90 * l); })); k.go = undefined;
    // the scales leave from the top down: each covers the upper third of the one below it
    each(4, x => each(5, c => { if (x === b) { const t = (4 - c) * 0.05; k.go = k.way([t, t + 0.03, [0, 36, 0]], [t + 0.03, t + 0.13, [0, 0, 500 + 110 * c]], [t + 0.12, t + 0.24, [2600, -36, 0]]); } k.scale(x, FIRST + STEP * c, FACE, true); k.go = undefined; k.hang(x, FIRST + STEP * c); }));
    return k.people([4300, 2900, -60]);
  },
  // the balcony of the mangrove stands before the skin. Its ties go through between two scales
  balcony(k, e) {
    const n = 4; k.wall(new T.Matrix4().makeTranslation(0, 0, 180)).house(n, 2, ['1.4', '1.5']); k.wall(I).ribs(0, n); k.ribs(0, n, { stones: false, from: 2880 });
    each(n, b => { each(4, r => { if (r < 2 || b !== 2) k.fat(b, 60 + 1370 * r + (r > 1 ? 60 : 0)); }); each(11, c => { if (b === 2 && c > 5 && c < 10) return; k.scale(b, FIRST + STEP * c, FACE, false, c === 4 ? 'Notched scale' : c > 6 && c < 9 && b === 0 ? 'Glass scale' : 'Scale'); }); });
    const go = e => V(0, 0, 1500 * ease(e, 0.35, 1)); k.go = go; k.loose = () => V(0, 0, 0); k.wall(new T.Matrix4().makeTranslation(0, 0, 520)).posts(0, n); each(n, b => k.deck(b).rail(b)); k.fill(0, n).ends(0, n); k.wall(I).pull(go, 0, 0.35); k.people([2000, 1300, 2750]); k.go = undefined;
    return k.people([600, 4400, -60]);
  },
};
export const views = [
  view('house', 'One room in its skin', 'A room of the barnacle, covered on all sides. The slider takes the layers off: first the scales, then the ribs, then the insulation, until the bones stand bare. The door itself is not drawn, and the glass is left out.', rooms.house, { slide: 'Take the layers off', look: [38, 18] }),
  view('balcony', 'With a balcony in front', 'The balcony of the mangrove stands on its own posts, 52 cm from the wall. Only its ties go through the skin, between notched scales. When their pins are pulled, the balcony can leave and the ties stay in the house. One bay is open as a door, and another has a window made of glass scales.', rooms.balcony, { slide: 'Pull the balcony away', look: [38, 12] }),
  view('leave', 'A bay is opened, then a wall strip leaves', 'The scales of one bay leave from the top down, because each covers the upper third of the one below. The neighboring bays stay. Then four mats of insulation are squeezed out between the pins. Then the wall strip comes out between two ribs, which stay where they are. A strip that lies across a rib needs two bays open.', rooms.leave, { slide: 'Open the bay, then the wall', look: [28, 14] }),
];
