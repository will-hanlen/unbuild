// Rooms and walls from this set. Shelf, seat, bed, table and bench are the same few pieces at other heights
import { T } from '../../draw/base.js';
import { Kit, moving, view, WALL } from './kit.js';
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
  k.wall(WALL.back(0, 0)); if (school) k.people([400, 700], [1160, 2320, 350, 'sits', 180], [2040, 2320, 350, 'sits', 180], [1160, 3720, 350, 'sits', 180]); else k.people([2700, 800], [1100, 2250]);
  return k;
};
export const rooms = {
  // a deep seat runs around the corner, books behind it, a desk at the window
  evening(k) {
    k.floor(-240, 0, 5, 5).strips(11, [], -110, -350).uprights(0, 5); seat(k, [0, 1, 2]); some(k, [0, 1, 2], [1280, 1600, 1920]); some(k, [3, 4], [320, 640, 960, 1280, 1600, 1920]); k.lamp(2, 1080, 160).people([2050, 400, 455, 'sits']);
    k.wall(WALL.left(-240, 4000)).strips(10, [4, 5, 6, 7], -110, 0).uprights(0, 4); seat(k, [2, 3], false); desk(k, [0, 1]); some(k, [0, 1], [1440, 1760, 2080]); some(k, [2, 3], [2080]); k.lamp(1, 1240, 160).people([2350, 520, 450, 'lies', 180]);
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
export const views = [
  view('evening', 'A room for the evening', 'A deep seat runs around the corner and is wide enough to sleep on. Books stand behind it, a desk stands at the window. Everything here is made of planks, boards, pins and pads.', rooms.evening, { look: [30, 20], near: 1 }),
  view('grows', 'One wall, from standing to lying', 'A kitchen bench with a basin, a desk, a seat and a wide bed. The same board lies at a height of 91, 75, 35 and 19 cm.', rooms.grows, { look: [22, 18] }),
  moving('weekend', 'A shop becomes a classroom', 'Six shelves become two benches and a low wall to pin things on. No board or arm is left over and none is missing.', () => [shop(false), shop(true)], { slide: 'Rebuild it', look: [28, 26] }),
  view('workshop', 'A workshop', 'Benches to stand at, boards on edge to hang tools on, and shelves that divide the room and open to both sides.', rooms.workshop, { look: [28, 24] }),
  view('behind', 'A wall piece leaves, the shelf stays', 'Seen from outside. The shelves stand on their own frame and never touch the wall, so wall pieces can slide out while the shelves are full. Pipes run in the gap.', rooms.behind, { slide: 'Pull out two wall pieces', look: [212, 18] }),
];
