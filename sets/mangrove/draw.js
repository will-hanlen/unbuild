// Galleries from this set: a frame on two rows of posts in front of a house, and what hangs on it
import { T } from '../../draw/base.js';
import { moving } from '../fungus/kit.js';
import { DECK, FRONT, Out, RAIL, view, WALL } from './kit.js';
const each = (n, f, a = 0) => { for (let i = a; i < n; i++) f(i); }, TOP = 5400; // the hole in a front post that holds the roof
const rain = (k, n, y, x = 0) => { for (let b = 0; b + 1 < n; b += 2) k.put('Gutter', new T.Matrix4(), 800 * b + x, y - 230, FRONT + 215); return k; };
const barrel = (k, x, y) => k.put('Barrel', new T.Matrix4(), x - 310, -60, FRONT + 215).put('rope', new T.Matrix4().makeScale(1, y - 1150, 1), x, 900, FRONT + 285);
// the same frame in two seasons
const year = winter => {
  const k = new Out().house(4, 2, ['1.2', '1.3', '1.4', '1.5']).posts(0, 4); each(4, b => k.deck(b).rail(b).arms(b, winter ? 0 : FRONT).troughs(b, RAIL, (winter ? 0 : FRONT) + 240));
  k.roof(0, 4, TOP, b => { k.glass(b, 0).glass(b, 800); if (!winter) k.mat('roof', b * 800 + 40, 192, 0); }); rain(k, 4, TOP); barrel(k, 3000, TOP);
  if (winter) { each(4, b => { each(3, i => k.pane(b, DECK + 80 + 800 * i)); }); for (const x of [-100, 3320]) for (const z of [0, 720]) k.mat('end', x, 4360, z).mat('end', x - 25, z ? 5320 : 5880, z); }
  else each(4, b => { k.mat('hangs', b * 800 + 40, 2540, FRONT + 170); });
  k.ends(0, 4).fill(0, 4); for (const y of [4360, 4680, 5000]) for (const b of [0, 2]) k.rod(b, y);
  if (!winter) for (const b of [0, 2]) for (const y of [4360, 4680, 5000]) k.put('beans', new T.Matrix4(), b * 800 + 90 + (y % 3) * 60, y, FRONT + 40);
  k.people(...(winter ? [[2100, 980, DECK + 30], [900, 3000, -60]] : [[1200, 700, DECK + 30], [2700, 800, DECK + 30], [700, 2300, -60]]));
  for (const z of [3000, 4900]) k.wall(WALL.back(400, z)).bed(3, !winter);
  return k.wall(WALL.back(0, 0));
};
export const rooms = {
  summer: () => year(false), winter: () => year(true),
  // a long front, each part used in its own way
  street(k) {
    k.house(8, 2, ['0.2', '0.3', '1.4', '1.5', '1.8', '1.9', '0.10', '0.11', '1.12', '1.13']).posts(0, 8).ends(0, 8); each(8, b => k.deck(b).rail(b));
    k.roof(0, 8, TOP, b => { k.glass(b, 0).glass(b, 800); if (b < 2 || b === 7) k.mat('roof', b * 800 + 40, 192, 0); }); rain(k, 8, TOP); barrel(k, 200, TOP); barrel(k, 6200, TOP);
    for (const b of [0, 1, 2, 5, 6, 7]) k.arms(b, FRONT).troughs(b, RAIL, FRONT + 240); for (const b of [3, 4]) each(3, i => k.pane(b, DECK + 80 + 800 * i)); k.fill(0, 8);
    for (const b of [0, 6]) for (const y of [4360, 4680, 5000]) { k.rod(b, y); each(2, i => k.put('beans', new T.Matrix4(), (b + i) * 800 + 90 + (y % 3) * 60, y, FRONT + 40)); }
    for (const b of [2, 3]) k.mat('hangs', b * 800 + 40, 2540, FRONT + 170);
    k.people([1500, 700, DECK + 30], [5000, 800, DECK + 30], [3300, 700, DECK + 30], [1100, 2100, -60], [4900, 2300, -60], [5400, 600, -60]);
    return k.wall(WALL.back(3300, 1900)).table(2, 880, 800);
  },
  // a wall strip comes out below, and another one onto the balcony
  leave(k) {
    const step = (e, a, b) => { const t = Math.min(1, Math.max(0, (e - a) / (b - a))); return t * t * (3 - 2 * t); }, way = far => e => new T.Vector3(200 * step(e, 0.15, 0.3), 0, 110 * step(e, 0, 0.15) + (far - 110) * step(e, 0.3, 1));
    k.house(4, 2, ['0.2', '1.4']).posts(0, 4).ends(0, 4); each(4, b => k.deck(b).rail(b).arms(b, FRONT).troughs(b, RAIL, FRONT + 240)); k.fill(0, 4); k.roof(0, 4, TOP, b => k.glass(b, 0).glass(b, 800)); rain(k, 4, TOP);
    k.go = way(2700); k.put('strip', new T.Matrix4(), 802, 0, -260); k.go = way(900); k.put('strip', new T.Matrix4(), 1602, 2800, -260); k.go = undefined; return k.people([1900, 2300, -60]);
  },
  // one storey: a market in front of a shop, or a place to work outside a school
  market(k) {
    k.house(5, 1, ['0.2', '0.3', '0.6', '0.7']).posts(0, 5, false); k.roof(0, 5, 2680, b => { k.glass(b, 0).glass(b, 800); if (b % 2 === 0) k.mat('roof', b * 800 + 40, 192, 0); }); rain(k, 4, 2680); barrel(k, 200, 2680);
    k.rod(3, 2200).rod(3, 1880).rod(3, 1560); for (const y of [1560, 1880, 2200]) each(2, i => k.put('beans', new T.Matrix4(), (3 + i) * 800 + 90 + (y % 3) * 60, y, FRONT + 40));
    k.people([1900, 700, -60], [3400, 2500, -60], [1200, 3150, -60]);
    k.wall(WALL.back(400, 1900)).table(2, 880, 800); k.wall(WALL.back(2300, 2100)).table(1, 880, 800); k.wall(WALL.back(500, 2150)); return k.wall(WALL.back(0, 3600)).bed(3, true).wall(WALL.back(0, 0));
  },
};
export const views = [
  moving('seasons', 'A balcony in summer, a greenhouse in winter', 'Move the slider. In summer the bays are open, with mats for shade, beans on sticks and earth in troughs in front of the railing. In winter the windows from the garden beds close the front, the mats close the ends, and the troughs come inside. No board, plank or window is left over.', () => [year(false), year(true)], { slide: 'From summer to winter', look: [28, 20] }),
  view('street', 'A front that people changed bay by bay', 'Eight bays of the same frame, 80 cm each. Some hold beans and flowers, two are glazed, some have shade. Rain runs from the glass roof into barrels on the ground.', rooms.street, { look: [24, 14] }),
  view('leave', 'A wall piece comes out', 'Everything heavy hangs on the front row of posts. So a piece of the wall can slide out between two posts, below or onto the balcony, while the troughs stay full.', rooms.leave, { slide: 'Pull out two wall pieces', look: [40, 16] }),
  view('market', 'A market in front of a shop', 'One storey of the same frame shades the front of a shop. In another place it could be where a school does its work outside. Tables and garden beds use the same boards.', rooms.market, { look: [30, 20] }),
];
