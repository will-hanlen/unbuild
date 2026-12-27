// Galleries from this set: a frame on two rows of posts in front of a house, and what hangs on it
import { T } from '../../draw/base.js';
import { assembled, changing } from '../fungus/kit.js';
import { DECK, FRONT, Out, RAIL, view, WALL } from './kit.js';
const each = (n, f, a = 0) => { for (let i = a; i < n; i++) f(i); }, TOP = 5400; // the hole in a front post that holds the roof
const rain = (k, n, y, x = 0) => { for (let b = 0; b + 1 < n; b += 2) k.put('Gutter', new T.Matrix4(), 800 * b + x, y - 230, FRONT + 215); return k; };
const barrel = (k, x, y) => k.put('Barrel', new T.Matrix4(), x - 310, -60, FRONT + 215).put('rope', new T.Matrix4().makeScale(1, y - 1150, 1), x, 900, FRONT + 285);
// the same frame in two seasons
const year = winter => {
  const k = new Out().house(4, 2, ['1.2', '1.3', '1.4', '1.5']).posts(0, 4); each(4, b => k.deck(b).rail(b).arms(b, winter ? 0 : FRONT).troughs(b, RAIL, (winter ? 0 : FRONT) + 240));
  k.roof(0, 4, TOP, b => { k.glass(b, 0).glass(b, 800); if (!winter) k.mat('roof', b * 800 + 40, 192, 0); }); rain(k, 4, TOP); barrel(k, 3270, TOP);
  if (winter) { each(4, b => { each(3, i => k.pane(b, DECK + 80 + 800 * i)); }); for (const x of [-100, 3320]) for (const z of [0, 720]) k.mat('end', x, 4360, z).mat('end', x - 25, z ? 5320 : 5880, z); }
  else each(4, b => { k.mat('hangs', b * 800 + 40, 2540, FRONT + 170); });
  k.ends(0, 4).fill(0, 4); for (const y of [4360, 4680, 5000]) for (const b of [0, 2]) k.rod(b, y);
  if (!winter) for (const b of [0, 2]) for (const y of [4360, 4680, 5000]) k.put('beans', new T.Matrix4(), b * 800 + 90 + (y % 3) * 40, y, FRONT + 40);
  k.people([-700, 3600, -60]);
  for (const z of [3000, 4900]) k.wall(WALL.back(400, z)).bed(3, !winter);
  return k.wall(WALL.back(0, 0));
};
// from summer to winter, in 128ths of the slider. y as in the drawing, 60 above the ground stones
const small = q => /^(Pin|Long pin|Key|Ring)$/.test(q.shape), V = (x, y, z) => new T.Vector3(x, y, z), sum = l => l.reduce((v, [, , d]) => v.add(V(...d)), V(0, 0, 0)), back = (l, end) => l.map(([a, b, v]) => [end - b, end - a, v.map(x => -x)]).reverse();
// what is in the same place in both seasons, but has to be pulled in between: the pins of blocks and arms, and at both ends those that go through the side of a window
const loose = (q, c) => small(q) && ((c.y > 3640 && c.y < 3720 && ((c.z > 80 && c.z < 170) || (c.z > 1290 && c.z < 1350))) || (c.y > 3560 && c.y < 3640 && ((c.z > 5 && c.z < 60) || (c.z > 1290 && c.z < 1350))) || (q.shape !== 'Ring' && c.z > 1370 && c.z < 1430 && c.y > 2850 && c.y < 3960 && (c.x < 120 || c.x > 3200)));
function turnOfYear({ a, b, middle, move }) {
  const at = new Map([...a, ...b].map(q => [q, middle(q)])), only = (l, n) => l.filter(q => q.shape === n), GAP = 4520; // GAP: between two bean sticks
  const row = q => Math.round((at.get(q).y - 2892) / 80) * 80 + 2880, IN = 109; // row: the height of its hole. IN: when the winter pins go in
  // a key needs 5 cm below its pin. Where another pin sits 8 cm lower, that one has to be out: the lower row is pulled first and put back last
  const upper = q => [2960, 3680, 3920, 4480].includes(row(q)), late = q => (upper(q) ? 0 : 4);
  // out of its hole: the key down, up again beside the pin, the pin back, the rings aside. Four ticks
  const pull = (q, t) => { const drop = at.get(q).z < 2000 && at.get(q).y < 2920 ? 62 : 75; const down = V(0, 1, 0).transformDirection(q.base), side = Math.abs(at.get(q).x - 800 * Math.round(at.get(q).x / 800)); return q.shape === 'Key' ? [[t, t + 1, down.clone().multiplyScalar(-drop).toArray()], [t + 1, t + 2, [q.away * (at.get(q).z < 2000 && late(q) ? (at.get(q).x > 3200 ? 260 : 230) : 200), 0, 0]], [t + 2, t + 3, down.clone().multiplyScalar(drop).toArray()]] : q.shape === 'Ring' ? [[t + 3, t + 4, [side > 30 && side < 75 ? q.away * (q.away > 0 && at.get(q).z < 2000 && late(q) ? (at.get(q).x > 3200 ? 250 : 0) : 80) : 0, 0, 0]]] : [[t + 1, t + 3, [q.away * 420, 0, 0]]]; };
  const wait = (q, l, end) => { const s = back(l, end); move({ ...q, base: new T.Matrix4().setPosition(sum(l)).multiply(q.base) }, s); };
  // what is in the same place in both seasons and only in the way: pulled, and put back
  const stay = q => loose(q, at.get(q));
  // the pins of winter lie on the floor of the balcony, a row for each height. First the low ones: over the railing and down between railing and window, the lowest first
  for (const q of b.filter(q => small(q) && !stay(q))) { const c = at.get(q), y = row(q), low = [2880, 3600, 3680, 3840].indexOf(y), high = [4160, 4400, 4480, 5200].indexOf(y), behind = c.z < 500, w = behind ? 0 : late(q), p = pull(q, 0);
    const lane = 1180 - 48 * (behind ? (c.z < 200 ? 8 : 9) : low >= 0 ? low : 4 + high), dz = lane - (behind ? (c.z < 200 ? 20 : 340) : 1380), floor = 2850 - y;
    if (behind) wait(q, [...p, [4, 6, [0, 0, dz]], [6, 8, [0, floor, 0]]], c.z < 200 ? 54 : 62);
    else if (low >= 0) wait(q, [...p, [w + 7 - low, w + 9 - low, [0, 4200 - y, 0]], [w + 9 - low, w + 10 - low, [0, 0, dz]], [w + 10 - low, w + 12 - low, [0, 2850 - 4200, 0]]], IN + 4 + w);
    else { const under = y === 4400 ? -60 : 0; wait(q, [...p, ...(under ? [[w + 4, w + 5, [0, under, 0]]] : []), [w + 5, w + 6, [0, 0, dz]], [w + 6, w + 8, [0, floor - under, 0]]], IN + 8 + w); } }
  // the pins of summer go down to the ground in front, a row for each height
  const rows = new Map(); for (const q of a.filter(small)) { const c = at.get(q);
    if (stay(q)) { move(q, [...pull(q, 14 - late(q)), ...back(pull(q, 0), (c.z > 1370 ? IN + 4 : c.z < 60 ? 54 : 48) + late(q))]); continue; }
    if (c.z > 2000) { move(q, [...pull(q, 40), ...back(pull(q, 0), 112)]); continue; } // of the beds: pulled, and put back when the window is gone
    const out = c.z > 1500, k = out ? 0 : row(q); if (!rows.has(k)) rows.set(k, rows.size); const z = 2150 + 60 * rows.get(k), y = out ? 3680 : k;
    if (out) move(q, [...pull(q, 0), [4, 5, [0, -500, 0]], [5, 7, [0, 0, z - 1620]], [7, 9, [0, 590 - y, 0]]]); else move(q, [...pull(q, 14 - late(q)), [18, 20, [0, 0, z - 1380]], [20, 22, [0, 90 - y, 0]]]); }
  // the beans are cut and laid down beside the house
  only(a, 'beans').forEach(q => { const c = at.get(q); move(q, [[0, 2, [0, 0, 1000]], [2, 4, [3900, 0, 0]], [4, 6, [0, 100 + 190 * Math.round((c.y - 4400) / 320) - c.y, 0]]]); });
  // the troughs with their earth: up, out, around the end of the balcony, and in over the railing there
  for (const n of ['Trough', 'green']) for (const q of only(a, n)) { const c = at.get(q), s = c.x < 1600 ? -1 : 1; move(q, [[9, 10, [0, 500, 0]], [10, 12, [0, 0, 700]], [12, 15, [s * 2100, 0, 0]], [15, 18, [0, 0, -1740]], [57 - 12, 57 - 8, [-s * 2100, 0, 0]], [57 - 8, 57 - 7, [0, 0, -240]], [57 - 7, 53, [0, -500, 0]]]); }
  // blocks and arms change places
  const slot = c => (c.x - 800 * Math.round(c.x / 800) > 0 ? 1 : -1); for (const q of only(a, 'Block')) { const c = at.get(q), s = slot(c) * 200; move(q, [[26, 27, [0, 0, 320]], [27, 28, [s, 0, 0]], [28, 30, [0, GAP - c.y, 0]], [30, 33, [0, 0, 1380]], [33, 35, [0, c.y - GAP, 0]], [41, 42, [-s, 0, 0]], [42, 44, [0, 0, -420]]]); }
  for (const q of only(a, 'Arm')) { const c = at.get(q), s = slot(c) * 200; move(q, [[26, 28, [0, 0, 900]], [28, 29, [s, 0, 0]], [33, 35, [0, GAP - c.y, 0]], [35, 39, [0, 0, -1860]], [39, 41, [0, c.y - GAP, 0]], [41, 42, [-s, 0, 0]], [42, 43, [0, 0, -320]]]); }
  // the windows, the highest first. They come in a little lower, under the gutter, and are pushed up
  const old = only(a, 'Pane').sort((p, q) => at.get(p).z - at.get(q).z), place = only(b, 'Pane').sort((p, q) => at.get(q).y - at.get(p).y || at.get(p).x - at.get(q).x);
  old.forEach((q, i) => { const c = at.get(q), e = at.get(place[i]), t = 58 + 4 * i, dy = i < 8 ? 100 : 0; move(q, [[t, t + 1, [0, 1500, 0]], [t + 1, t + 3, [e.x - c.x, e.y - dy - c.y - 1500, 2000 - c.z], true], [t + 3, t + 4, [0, 0, e.z - 2000]], ...(dy ? [[t + 4, t + 5, [0, dy, 0]]] : [])], place[i]); });
  // the mats: two for each end from the roof, two from the front
  const mats = only(a, 'Mat').sort((p, q) => at.get(p).x - at.get(q).x), ends = only(b, 'Mat'); for (const s of [-1, 1]) { const from = mats.filter(q => (at.get(q).x < 1600) === (s < 0)).sort((p, q) => at.get(p).y - at.get(q).y || s * (at.get(q).x - at.get(p).x)), to = ends.filter(q => (at.get(q).x < 1600) === (s < 0)).sort((p, q) => s * (at.get(p).x - at.get(q).x));
    from.forEach((q, i) => { const c = at.get(q), e = at.get(to[i]), t = 116 + 2 * i, X = 1600 + s * 3000, roof = c.y > 4000; move(q, [[t, t + 1, roof ? [0, 500, 0] : [0, 0, 600]], [t + 1, t + 2, [X - c.x, 0, 0]], [t + 2, t + 4, [0, e.y - c.y - (roof ? 500 : 0), e.z - c.z - (roof ? 0 : 600)], true], [t + 4, t + 5, [e.x - X, 0, 0]]], to[i]); }); }
}
// a long front, each part used in its own way. It puts itself together: posts, deck, what lies on the arms, railing, roof, and last what hangs on it
// The ties and their pins sit in the floor of the house from the beginning: how to reach them is an open question
function street(k) {
  const out = [0, 0, -Infinity], line = c => Math.abs(c.x - 800 * Math.round(c.x / 800)) < 4;
  // a ring between two arms, in front of a post or behind it: past the post, then sideways and up from below
  const beside = (q, c) => (q.shape === 'Ring' && line(c) && (c.z < 0 || (c.z > 160 && c.z < 1280)) ? [out, [-300, 0, 0], [0, 350, 0]] : [out]);
  const below = (q, c) => q.shape === 'Ring' && line(c) ? [[0, -20000, 0]] : [out, [0, 800, -1500], [0, 110, 0]], through = (q, c) => { const h = (c.y - 60 - DECK - 80) % 800, key = q.shape === 'Key' ? 62 : 0; return h > 100 && h < 700 ? [out, [0, -100, 0]] : [out, [0, h < 400 ? -75 - key : 70, 0]]; };
  // the ties and their pins sit in the floor of the house from the beginning: how to reach them is an open question
  // the lowest pins sit so close above the stone that there is no room for their keys: they come with the post
  k.house(8, 2, ['0.2', '0.3', '1.4', '1.5', '1.8', '1.9', '0.10', '0.11', '1.12', '1.13']).ties(0, 8).posts(0, 8, true, false, (z, y) => k.when(z ? (y < 3000 && y !== 3120 ? 11 : y < 3600 ? 27 : 47) : y < 2640 ? 5 : 27, (q, c) => (small(q) && c.y < 200 ? 'whole' : c.z < 600 && c.y > 2640 && !small(q) ? 'down' : 'out')));
  // the boards are wider than the room between two posts, so they come from above, as long as there are no pins above them and no roof
  k.when(q => (/arm/i.test(q.shape) ? 17 : 20), q => (/arm/i.test(q.shape) ? 'out' : 'down'), { pins: beside, n: 20 }); each(8, b => k.deck(b));
  k.when(33).ends(0, 8); for (const b of [0, 1, 2, 5, 6, 7]) k.arms(b, FRONT); k.fill(0, 8);
  k.when(41, 'down'); each(8, b => k.rail(b));
  k.when(53, 'down', { pins: below, level: true }).roof(0, 8, TOP, b => { k.when(59, 'down', { pins: below, level: true }).glass(b, 0).glass(b, 800); if (b === 0 || b === 7) k.pin(b && 8, 40, 40); /* below a pin of the glass, so after it */ if (b < 2 || b === 7) k.when(66, 'down').mat('roof', b * 800 + 40, 192, 0); k.when(53, 'down', { pins: below, level: true }); });
  k.when(72, 'out', { pins: through }); each(3, i => { for (const b of [3, 4]) k.pane(b, DECK + 80 + 800 * i); });
  rain(k.when(84), 8, TOP); for (const b of [0, 1, 2, 5, 6, 7]) k.when(86 + (b % 5)).troughs(b, RAIL, FRONT + 240);
  [4360, 4680, 5000].forEach((y, n) => { for (const b of [0, 6]) { k.when(92 + n, 'out', { steps: () => [[0, 4, [b ? -14000 : 14000, 0, 0]]] }).rod(b, y); each(2, i => k.when(98 + n).put('beans', new T.Matrix4(), (b + i) * 800 + 90 + (y % 3) * 40, y, FRONT + 40)); } });
  k.when(102); for (const b of [2, 3]) k.mat('hangs', b * 800 + 40, 2540, FRONT + 170);
  barrel(k.when(105), 2440, TOP); barrel(k, 6470, TOP);
  // people: those on the balcony come out of the house, one after the other
  const walk = (t, x, z, y, ...steps) => k.when(t, 'out', { steps: () => steps }).people([x, z, y]);
  walk(110, 1500, 700, DECK + 30, [0, 2, [1300, 0, 0]], [2, 5, [0, 0, 2000]], [5, 7, [-500, 0, 0]], [7, 8, [0, -70, 0]]); walk(112, 3440, 700, DECK + 30, [0, 2, [900, 0, 0]], [2, 5, [0, 0, 2000]], [5, 6, [0, -70, 0]]); walk(114, 5080, 800, DECK + 30, [0, 2, [900, 0, 0]], [2, 5, [0, 0, 2100]], [5, 6, [0, -70, 0]]);
  walk(113, 1100, 2100, -60, [0, 5, [0, 0, -30000]]); walk(115, 5200, 2300, -60, [0, 5, [0, 0, -30000]]); walk(111, 5400, 600, -60, [0, 4, [0, 0, -30000]], [4, 5, [200, 0, 0]]);
  return k.wall(WALL.back(3300, 1900)).when(107, 'whole', { long: 6 }).table(2, 880, 800).wall(WALL.back(0, 0));
}
export const rooms = {
  summer: () => year(false), winter: () => year(true),
  street,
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
changing('seasons', 'A balcony in summer, a greenhouse in winter', 'Move the slider. In summer the bays are open, with mats for shade, beans on sticks and earth in troughs in front of the railing. In winter the windows from the garden beds close the front, the mats close the ends, and the troughs stand inside. No board, plank or window is left over. The pins for winter lie ready on the floor of the balcony, those of summer end on the ground.', () => [year(false), year(true)], turnOfYear, { slide: 'From summer to winter', look: [28, 20], loose }),
  { ...view('street', 'A front that people changed bay by bay', 'Eight bays of the same frame, 80 cm each. Some hold beans and flowers, two are glazed, some have shade. Rain runs from the glass roof into barrels on the ground.', k => ({ done() { const d = rooms.street(k).done(); assembled(d.list); return d; } }), { look: [24, 14], slide: 'Build it', start: 1, built: [1] }), frame: 'end' },
  view('leave', 'A wall piece comes out', 'Everything heavy hangs on the front row of posts. So a piece of the wall can slide out between two posts, below or onto the balcony, while the troughs stay full.', rooms.leave, { slide: 'Pull out two wall pieces', look: [40, 16] }),
  view('market', 'A market in front of a shop', 'One storey of the same frame shades the front of a shop. In another place it could be where a school does its work outside. Tables and garden beds use the same boards.', rooms.market, { look: [30, 20] }),
];
