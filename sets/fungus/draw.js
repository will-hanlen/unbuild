// Rooms and walls from this set. Shelf, seat, bed, table and bench are the same few pieces at other heights
import { T } from '../../draw/base.js';
import { assembled, changing, Kit, view, WALL } from './kit.js';
const some = (k, bays, tops, o) => { for (const b of bays) for (const y of tops) k.shelf(b, y, 320, o); return k; };
// a seat 80 cm deep, soft. back: with a pad to lean on
const seat = (k, bays, back = true) => { for (const b of bays) { k.deep(b, 320, 320).pad(b, 350, 0).pad(b, 350, 400); if (back) k.pad(b, 450, 235, { lean: 0.3 }); } return k; };
const desk = (k, bays, top = 720, o) => { for (const b of bays) k.deep(b, top, top > 720 ? 800 : 720, o?.(b)); return k; };
const bed = (k, bays) => { for (const b of bays) { k.shelf(b, 160, 1600); for (const z of [0, 400, 800, 1200]) k.pad(b, 190, z); } return k; };
const bench = (k, x, z) => k.wall(WALL.back(x, z)).table(1, 320, 320, 320);
const shop = school => {
  const k = new Kit().floor(-400, 0, 5, 5).strips(9, [], -110, -200).uprights(0, 4);
  some(k, [0, 1, 2, 3], [320, 1440, 1760]); some(k, [0, 3], [2080]);
  if (school) { for (const b of [0, 1, 2]) for (const y of [880, 1040]) k.side(b, y, 160); } else some(k, [0, 1, 2], [800, 1120]);
  for (const z of [1300, 2700]) k.wall(WALL.back(school ? 800 : z === 1300 ? 300 : 1300, z)).table(2, 720, 720);
  if (school) for (const z of [2180, 3580]) for (const x of [760, 1640]) bench(k, x, z); else { bench(k, 2500, 1350); bench(k, 300, 2900); }
  k.wall(WALL.back(0, 0)); k.people([3500, 2400], [-900, 1900]);
  return k;
};
// how the shop is rebuilt. Six shelves in the bays 0 to 2, at 80 and 112 cm, are taken apart. All times in 128ths of the slider
const small = q => /^(Pin|Long pin|Key|Ring)$/.test(q.shape);
// pins, keys and rings leave their holes, the lowest row first, for it is in the way of the keys above. t: when it begins, 3 for each row. back: the same the other way round, and the last step is the first
const pull = (q, row, t, rings, inner) => q.shape === 'Key' ? [[t + 3 * row, t + 3 * row + 1, [0, row || inner ? -75 : -62, 0]], [t + 3 * row + 1, t + 3 * row + 2, [q.away * 200, 0, 0]]] : q.shape === 'Ring' ? [[rings, rings + 1, [(inner ?? 1) * q.away * 80, 0, 0]]] : [[t + 3 * row + 1, t + 3 * row + 3, [q.away * 420, 0, 0]]];
// the same steps from the end to the beginning: the piece waits where they would have taken it, and end is when it is in its place
const back = (l, end) => l.map(([a, b, v]) => [end - b, end - a, v.map(x => -x)]).reverse();
function weekend({ a, b, middle, move }) {
  const at = new Map([...a, ...b].map(q => [q, middle(q)])), wait = (q, l, end, after = []) => { const s = back(l, end), all = l.reduce((v, [, , d]) => v.add(new T.Vector3(...d)), new T.Vector3()); for (const [, , d] of after) all.sub(new T.Vector3(...d)); move({ ...q, base: new T.Matrix4().setPosition(all).multiply(q.base) }, [...s, ...after]); };
  // tables and benches that are there already
  const groups = [[c => c.z > 2600 && c.x < 1250, [[0, 4, [0, 0, 680]], [122, 128, [460, 0, 0]]]], [c => c.z > 1200 && c.z < 2200 && c.x > 2430, [[0, 4, [0, 0, 830]], [122, 128, [-860, 0, 0]]]], [c => c.z > 1200 && c.z < 2200, [[4, 9, [500, 0, 0]]]], [c => c.z > 2600, [[4, 9, [-500, 0, 0]]]]], done = new Set(), near = (p, q) => Math.abs(p.x - q.x) + Math.abs(p.y - q.y) + Math.abs(p.z - q.z) < 2;
  const shelf = []; for (const q of a) { const c = at.get(q), g = groups.find(([is]) => is(c)); if (!g) { shelf.push(q); continue; } move(q, g[1]); const end = g[1].reduce((v, [, , d]) => v.add(new T.Vector3(...d)), c.clone()), to = b.find(p => p.shape === q.shape && !done.has(p) && near(at.get(p), end)); if (to) done.add(to); }
  const fresh = b.filter(q => !done.has(q)), high = q => at.get(q).y > 1000, line = x => Math.abs(x - 800 * Math.round(x / 800)) < 14;
  // the pins of the shelves, laid down in front of them
  for (const q of shelf) if (small(q)) { const c = at.get(q), up = high(q), t = up ? 6 : 40, row = Math.round((c.y - (up ? 1060 : 740)) / 80); move(q, [...pull(q, row, t, t + 6, line(c.x) ? 0 : 1), [t + 7, t + 10, [0, 0, up ? 600 : 820]], [t + 10, t + 13, [0, up ? -900 : -600, 0]]]); }
  const boards = shelf.filter(q => q.shape === 'Board'), planks = shelf.filter(q => q.shape === 'Short arm'), bay = q => Math.floor(at.get(q).x / 800), of = (l, n, up) => l.filter(q => bay(q) === n && high(q) === up).sort((p, q) => at.get(p).x - at.get(q).x || at.get(p).z - at.get(q).z);
  // the new places: two benches, and boards on edge
  // a bench is put together on the table beside its place, for on the floor there is no room under the lowest keys. Then it is carried down
  const down = [[115, 118, [0, 0, 680]], [118, 122, [0, -870, 0]]], bench = [0, 1].map(n => fresh.filter(q => at.get(q).z > 1000 && (at.get(q).z > 3000) === !!n)), wood = n => bench[n].filter(q => !small(q)), sides = fresh.filter(q => at.get(q).z < 1000);
  // from where it is after the first steps to its new place: over there at the height y, turned on the way, then down. off: how far in front of its place it comes down
  const carry = (q, to, first, t, y, off = 0) => { const p = first.reduce((v, [, , d]) => v.add(new T.Vector3(...d)), at.get(q).clone()), e = at.get(to).clone().add(new T.Vector3(0, 870, -680)); move(q, [...first, [t, t + 1, [0, y - p.y, 0]], [t + 1, t + 4, [e.x - p.x, 0, e.z + off - p.z], true], [t + 4, t + 6, [0, e.y - y, 0]], ...(off ? [[t + 6, t + 8, [0, 0, -off]]] : []), ...down], to); };
  const legs = (n, row) => wood(n).filter(q => q.shape !== 'Board' && Math.abs(q.base.elements[1]) > 0.5).sort((p, q) => at.get(p).z - at.get(q).z || at.get(p).x - at.get(q).x).slice(2 * row, 2 * row + 2), arms = n => wood(n).filter(q => q.shape !== 'Board' && Math.abs(q.base.elements[1]) < 0.5).sort((p, q) => at.get(p).x - at.get(q).x);
  [[0, true, legs(0, 0), 24], [1, true, legs(0, 1), 32], [2, true, legs(1, 0), 40], [1, false, legs(1, 1), 58], [0, false, arms(0), 66], [2, false, arms(1), 74]].forEach(([n, up, to, t]) => of(planks, n, up).forEach((q, i) => carry(q, to[i], [[t, t + 2, [0, 0, 700]]], t + 2, 1700)));
  // boards: out, up, and there they wait until their place is ready
  const flat = q => Math.abs(q.base.elements[5]) > 0.5, tops = n => wood(n).filter(q => q.shape === 'Board' && flat(q)).sort((p, q) => at.get(p).z - at.get(q).z), edge = n => wood(n).find(q => q.shape === 'Board' && !flat(q)), hold = [[54, 56, [0, 0, 900]], [56, 58, [0, 1500, 0]]];
  [0, 1].forEach(n => { of(boards, 2 * n, false).forEach((q, i) => carry(q, tops(n)[i], hold, 93, at.get(q).y + 1500)); carry(of(boards, 1, false)[n], edge(n), hold, 84, 2335 + 300 * n, 280); });
  for (const n of [0, 1, 2]) of(boards, n, true).forEach((q, i) => { const c = at.get(q), to = sides.filter(p => p.shape === 'Board' && bay(p) === n).sort((p, r) => at.get(r).y - at.get(p).y)[i], e = at.get(to), y = i ? 700 : 900; move(q, [[20, 22, [0, 0, 350]], [22, 24, [0, y, 0]], [86, 88, [0, 0, 0], true], [88, 92, [0, e.y - c.y - y, 500 - c.z - 350]], [92, 95, [0, 0, e.z - 500]]], to); });
  // the pins of the new places. Behind the boards on edge they come up from below
  for (const q of sides) if (small(q)) { const c = at.get(q), row = Math.round((c.y - 980) / 80); wait(q, [...pull(q, row, 0, 12, Math.abs(c.x - 800 * Math.round(c.x / 800)) < 30 ? 0 : 1), [13, 16, [0, -450, 0]], [16, 19, [0, 0, 1000]], [19, 21, [0, -300, 0]]], 118); }
  bench.forEach(l => l.filter(small).forEach(q => { const c = at.get(q), row = Math.round((c.y - 100) / 80); const inside = Math.sign((c.x < 1600 ? 1160 : 2040) - c.x) === q.away; if (q.shape === 'Ring') wait(q, [[0, 1, [q.away * 80, 0, 0]]], 83, down); else wait(q, [...pull(q, row, 0, 0), ...(q.shape === 'Key' && inside ? [[12, 13, [0, 0, (c.z - 180) % 1400 > 760 ? 400 : -250]]] : [])], 114, down); }));
}
export const rooms = {
  // a deep seat runs around the corner, books behind it, a desk at the window
  evening(k) {
    k.floor(-240, 0, 5, 5).strips(11, [], -110, -350).uprights(0, 5); seat(k, [0, 1, 2]); some(k, [0, 1, 2], [1280, 1600, 1920]); some(k, [3, 4], [320, 640, 960, 1280, 1600, 1920]); k.lamp(2, 1080, 160).people([2050, 400, 455, 'sits']);
    k.wall(WALL.left(-240, 4000)).strips(10, [4, 5, 6, 7], -110, 0).uprights(0, 4); seat(k, [2, 3], false); desk(k, [0, 1]); some(k, [0, 1], [1440, 1760, 2080]); some(k, [2, 3], [2080]); k.lamp(1, 1240, 160).people([2420, 520, 450, 'lies', 180]);
    return k.wall(WALL.back(1500, 1900)).table(2, 320, 320).wall(WALL.back(0, 0)).people([3700, 650]);
  },
  // one wall, from standing to lying
  grows(k) {
    k.floor(-400, 0, 9, 3).strips(19, [11, 12], -110, -200).uprights(0, 9);
    desk(k, [0, 1], 880, b => ({ basin: b === 1 })); some(k, [0], [240, 560]); some(k, [0, 1], [1440, 1760, 2080]); desk(k, [2, 3]); some(k, [2, 3], [1440, 1760]); seat(k, [4, 5]); some(k, [4], [1440]); bed(k, [6, 7, 8]); some(k, [7, 8], [800, 1120]);
    return k.lamp(3, 1240, 160).lamp(5, 1240, 0).people([800, 1150], [4400, 480, 455, 'sits'], [6100, 800, 295, 'lies']);
  },
  // a bench along the wall, one to stand at from both sides, and shelves that divide the room
  workshop(k) {
    k.floor(-240, 0, 6, 5).strips(12, [], -110, -240).uprights(0, 5); desk(k, [0, 1, 2, 3, 4], 880, b => ({ basin: b === 4 })); some(k, [0, 1, 2, 3], [320]); some(k, [0, 1, 4], [1440, 1760, 2080]); some(k, [2, 3], [2080]); for (const b of [2, 3]) for (const y of [1200, 1360, 1520]) k.side(b, y, 160);
    k.lamp(1, 1240, 160).lamp(0, 1240, 160);
    k.wall(WALL.left(-240, 4000)).uprights(0, 3); some(k, [0, 1, 2], [160, 480, 800, 1120, 1440, 1760], { z: -80 });
    for (const x of [900, 2700]) k.wall(WALL.back(x, 2100)).table(x < 1000 ? 2 : 1, 880, 800);
    return k.wall(WALL.back(0, 0)).people([1900, 1300], [3000, 3300], [600, 3300]);
  },
  // a wall piece goes out, everything inside stays
  behind(k, e = 0) {
    k.floor(-400, -200, 5, 2).uprights(0, 4); some(k, [0, 1], [320, 640, 960, 1280, 1600, 1920]); desk(k, [2, 3], 880, b => ({ basin: b === 3 })); some(k, [2, 3], [1440, 1760, 2080]);
    k.put('drain', new T.Matrix4().makeScale(3300, 1, 1), -100, 520, -70);
    k.strips(9, [3, 4], -200, -200); k.go = t => new T.Vector3(0, 0, -1300 * t); k.strips(5, [0, 1, 2], -200, -200); k.go = undefined; return k.people([2500, 1050]);
  },
  shop: () => shop(false), school: () => shop(true),
};
// the room for the evening puts itself together: the same pieces as in rooms.evening, in the order in which they can be put in.
// The seats meet in the corner. The one on the left wall comes first, the one at the back is let down beside it, and its pins come from below. The table stands so low that its keys only go in before it stands on the floor: it comes finished
function putTogether(k) {
  const behind = (q, c) => q.shape === 'Ring' && Math.abs(c.x - 800 * Math.round(c.x / 800)) < 4 && c.z > 160; // a ring behind a leg: past the leg, then sideways and up
  const corner = (c, lag) => (c.z > 720 ? [[0, -3600, 0], [0, 0, 100]] : [[0, -3600 - c.y - 400 * lag, 0]]), out = [[0, 0, -Infinity]], inCorner = (q, c) => c.x < 100 && q.away < 0 && /in$/.test(q.shape);
  const under = (q, c, lag) => (inCorner(q, c) ? corner(c, lag) : behind(q, c) ? [...out, [-260, 0, 0], [0, c.y - 95, 0]] : [...out, [0, c.y - (q.shape === 'Key' ? 75 : 0) - (c.y > 300 ? 180 : 95), 0]]), shelf = (q, c, lag) => (inCorner(q, c) ? corner(c, lag) : out);
  k.floor(-240, 0, 5, 5).strips(11, [], -110, -350).when(2).uprights(0, 5);
  // the second seat comes in above the desk. Its pins: along the floor under the first seat, then up. Behind the corner post there is no way out to the front, there the pins come from above
  k.when(22, 'over', { high: 760, pins: under }); for (const b of [0, 1, 2]) k.deep(b, 320, 320);
  some(k.when(24, 'out', { far: 1400, pins: under }), [3, 4], [320]); some(k.when(31), [3, 4], [640]); some(k.when(36), [3, 4], [960]); [1280, 1600, 1920].forEach((y, i) => some(k.when(41 + 5 * i, 'out', { pins: shelf }), [0, 1, 2, 3, 4], [y]));
  k.when(76, 'over', { high: 400 }); for (const b of [0, 1, 2]) k.pad(b, 350, 0).pad(b, 350, 400); k.when(82, 'over', { high: 280, far: 600 }); for (const b of [1, 2]) k.pad(b, 450, 235, { lean: 0.3 });
  k.when(84, 'out', { steps: () => [[0, 2, [0, 0, -27000]], [2, 4, [-800, 0, 0]], [4, 5, [0, -60, -450]]] }).pad(0, 450, 235, { lean: 0.3 }); // the one in the corner comes in beside the desk
  k.when(86, 'whole').lamp(2, 1080, 160).when(104, 'over', { high: 60 }).people([2050, 400, 455, 'sits']);
  k.wall(WALL.left(-240, 4000)).when(null).strips(10, [4, 5, 6, 7], -110, 0).when(7).uprights(0, 4).when(12); for (const b of [0, 1]) k.deep(b, 720, 720); k.when(17); for (const b of [2, 3]) k.deep(b, 320, 320);
  // one pin in the corner sits where the pins of the second seat have to pass. It goes in after them, from above
  k.when(37, 'out', { pins: q => (q.shape === 'Key' ? out : [[0, -7000, 0], [q.shape === 'Ring' && q.away > 0 ? -240 : -80, 0, 0]]) }).pin(4, 280, 120);
  [[1440, [0, 1]], [1760, [0, 1]], [2080, [0, 1, 2, 3]]].forEach(([y, b], i) => some(k.when(56 + 5 * i), b, [y]));
  k.when(79, 'over', { high: 400 }); for (const b of [2, 3]) k.pad(b, 350, 0).pad(b, 350, 400);
  k.when(86, 'whole').lamp(1, 1240, 160).when(97, 'out', { steps: () => [[0, 3, [0, 0, -20000]], [3, 5, [-250, 0, 0]], [5, 6, [0, -20, 0]]] }).people([2420, 520, 450, 'lies', 180]);
  return k.wall(WALL.back(1500, 1900)).when(109, 'whole', { long: 6 }).table(2, 320, 320).wall(WALL.back(0, 0)).when(117).people([3700, 650]);
}
export const parts = k => { const d = putTogether(k).done(); assembled(d.list); return d; };
export const assembly = { ...view('assembly', 'A room for the evening', 'It puts itself together, one part after the other.', k => ({ done: () => parts(k) }), { look: [30, 20], near: 1, slide: 'Build it', start: 1, built: [1] }), frame: 'end' };
export const views = [
  view('evening', 'A room for the evening', 'A deep seat runs around the corner and is wide enough to sleep on. Books stand behind it, a desk stands at the window. Everything here is made of planks, boards, pins and pads.', rooms.evening, { look: [30, 20], near: 1 }),
  view('grows', 'One wall, from standing to lying', 'A kitchen bench with a basin, a desk, a seat and a wide bed. The same board lies at a height of 91, 75, 35 and 19 cm.', rooms.grows, { look: [22, 18] }),
changing('weekend', 'A shop becomes a classroom', 'Six shelves become two benches and a low wall to pin things on. No board or plank is left over and none is missing. First the pins of a shelf come out, then its boards, then its planks. The benches are put together on the tables and carried down. The pins for the new places wait where they will be needed.', () => [shop(false), shop(true)], weekend, { slide: 'Rebuild it', look: [28, 26], loose: (q, c) => small(q) && c.z < 300 && c.y > 1100 && c.y < 1180 && c.x < 2480 }),
  view('workshop', 'A workshop', 'Benches to stand at, boards on edge to hang tools on, and shelves that divide the room and open to both sides.', rooms.workshop, { look: [28, 24] }),
  view('behind', 'A wall piece leaves, the shelf stays', 'Seen from outside. The shelves stand on their own frame and never touch the wall, so wall pieces can slide out while the shelves are full. Pipes run in the gap.', rooms.behind, { slide: 'Pull out two wall pieces', look: [212, 18] }),
];
