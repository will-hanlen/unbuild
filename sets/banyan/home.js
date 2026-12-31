// What makes the house a home: stove, kitchen, bath, dry toilet, beds, a table. Two homes, nearly mirror images. Millimeters, as in house.js
import { GRID as G, STOREY as H } from './form.js';
const T = 80, L4 = 4 * G, LOW = 80, UP = H + 125; // the floors
// plates of the frame that make way for the smoke: from the stove into the trunk
export const OPEN = ['t0.1.0.1.1.1', 't0.3.0.3.0.1'];
const near = (a, b, d = 5) => Math.abs(a - b) < d;
// a stove in the niche to the north, beside a trunk that takes its smoke. 15 cm from all wood. Its bricks stand on sills, bedded in clay, which water opens again. m: 1 beside the second trunk, -1 beside the last but one
// 75 by 75 cm, 1.37 m high, 19 courses. Below a hearth of 25 by 62 cm, open to the room. Behind its front a shaft goes up to the flue. Two bricks reach in over the hearth, so the next ones can lie across
function stove(put0, skip, m, storeys) { const X = x => (m > 0 ? x : L4 - x), put = (n, [x, y, z], s, o = {}) => put0(n, [X(x), y, z], s, { part: 'home', ...o }), sx = G + 1310, z0 = 115, fz = 240, ROWS = 19;
  for (const x of [560 * 2.5, 560 * 3.5]) skip('Floor board', p => near(p.c[1], 57.5) && near(p.c[2], 0) && near(p.c[0], X(G + 600 + x - 560)));
  for (const z of [-210, -70, 70, 210]) put0('Sill', [X(sx + 375), -10, z], [1100, 90, 140], { part: 'ground' });
  for (let y = 0; y < ROWS; y++) { const at = (n, x, c, s) => put(n, [sx + x, 72 + y * 72, z0 + c * 125 - 375], s), long = (x, c) => at('Brick', x, c + 0.5, [240, 71, 115]), deep = (i, c) => at('Brick', i * 125 + 62.5, c + 1, [115, 71, 240]), half = (x, c) => at('Brick', x, c + 0.5, [115, 71, 115]), six = [0, 1, 2, 3, 4, 5], fire = y > 2 && y < 6, open = c => (fire && c > 0) || (y > 2 && (c === 3 || c === 4));
    for (const c of six) if (!open(c) && !(y % 2 && y !== 5 && (c === 0 || c === 5))) long(375, c);
    if (y === 5 || y === ROWS - 1) { for (const c of six) { const u = y === 5 ? (c ? 60 : 0) : c === 3 || c === 4 ? 40 : 0; long(125 + u, c); long(625 - u, c); } continue; }
    if (y % 2 === 0) { for (const i of [0, 1, 4, 5]) for (const c of [0, 2, 4]) deep(i, c); continue; }
    for (const i of [0, 1, 4, 5]) for (const c of [1, 3]) deep(i, c);
    for (const c of [0, 5]) if (fire && c) { long(125, c); long(625, c); } else { half(62.5, c); long(250, c); long(500, c); half(687.5, c); } }
  const top = 36 + ROWS * 72, fy = top + 670; put('Flue', [sx + 375, top + 280, fz], [220, 560, 220]); for (let k = 0; k < 3; k++) put('Flue', [sx + 485 - 280 - 560 * k, fy, fz], [560, 220, 220]);
  for (let k = 0; k < 1 + 6 * storeys; k++) put('Flue', [G, fy - 110 + 220 + 280 + 560 * k, fz], [220, 560, 220]);
  // the opening in the trunk is walled up around the flue: 11.5 cm, on the plate below, level with it toward the room
  const from = m > 0 ? 40 : -40, lay = (y, tall, z0, z1, first) => { if (z1 === 600) { z1 = 516; put('Brick', [G + 560, y + tall / 2, 558], [78, tall - 4, 76]); } /* beside the next wall of the trunk */ for (let z = z0, w = first; z < z1 - 20; z += w, w = 240) { if (z1 - z - w < 60) w = Math.min(w, z1 - z); if (z1 - z < w) w = z1 - z; put('Brick', [G + 542.5, y + tall / 2, z + w / 2], [115, tall - 4, w - 4]); } };
  for (let k = 0; k < 11; k++) lay(1120 + 72 * k, 72, from, from + 560, k % 2 ? 120 : 240); lay(1912, 48, from, from + 560, 120);
  for (let k = 0; k < 3; k++) { lay(1960 + 76 * k, 75, from, fz - 112, 240); lay(1960 + 76 * k, 75, fz + 112, from + 560, 240); } lay(2188, 50, from, from + 560, fz - 120 - from);
  // the roof there: a steel collar in place of the shingles
  let n = 0; for (;;) { try { skip('Shingle', p => near(p.c[0], X(G)) && p.c[2] < 2000 && Math.abs(p.c[2] - fz) < 325 && ++n); } catch { break; } } put('Flue collar', [G, H * storeys + (fz + 500) * 0.5 + 297, fz - 60], [1140, 1, 860], { rx: -Math.atan(0.5) });
}
const table = (put, x, z) => { for (const e of [-1, 0, 1]) put('Plate', [x + e * 1000, LOW + 280, z], [T, 560, 1120]); for (const k of [0, 1]) for (const a of [-560, 560]) for (const b of [-280, 280]) put('Plate', [x + a, LOW + 560 + 40 + 80 * k, z + b], [1120, T, 560]); for (const s of [-1, 1]) for (const e of [-560, 560]) { for (let k = 0; k < 3; k++) put('Plate', [x + e, LOW + 40 + 80 * k, z + s * 950], [1120, T, 560]); put('Wool mat', [x + e, LOW + 240 + 100, z + s * 950], [1120, 200, 560]); } };
// a kitchen counter along z: upright plates with shelves between them, the top at 90 cm, and a tub as the sink
const counter = (put, x, z0) => { for (const z of [40, 1240, 1880]) put('Plate', [x, LOW + 560, z0 + z], [560, 1120, T]); for (const y of [300, 860]) put('Plate', [x, LOW + y, z0 + 640], [560, T, 1120]); put('Half plate', [x, LOW + 660, z0 + 1560], [560, T, 560]); put('Tub', [x, LOW + 800, z0 + 1560], [520, 200, 520]); put('Hand pump', [x, LOW + 900 + 160, z0 + 1130], [140, 320, 140]); };
// a bath in the niche to the north, closed by plates and a door: a shower, a basin, a dry toilet. A hose from the shower and the basin leads into the pipe below the floor
const bath = put => { const x = 1160, z = 560; for (let c = 0; c < 5; c++) for (const q of [0, 1]) { if (q === 1 && c < 4) continue; put(c === 4 ? 'Long step plate' : 'Plate', [x + 560 + 1120 * q, 560 * (c + 0.5), z], [1120, 560, T]); } for (const k of [0, 1]) put('Half door', [x + 1680, 578 + 1060 * k, z], [1090, 1055, 60]); for (const h of [25, 2217]) put('Board', [x + 1680, h, z], [1120, 40, 78]);
      put('Tub', [930, LOW + 100, 200], [520, 200, 520]); for (const e of [-1, 1]) put('Half plate', [2000 + e * 320, LOW + 280, -200], [T, 560, 560]); put('Half plate', [2000, LOW + 320, -200], [560, T, 560]); put('Tub', [2000, LOW + 460, -200], [520, 200, 520]);
      for (const e of [-1, 1]) put('Half plate', [2950 + e * 320, LOW + 280, -230], [T, 560, 560]); put('Tub', [2950, LOW + 100, -230], [520, 200, 520]); put('Half plate', [2950, LOW + 440, -230], [560, T, 560]); };
export function home(put0, { skip }) {
  for (const m of [1, -1]) { const X = x => (m > 0 ? x : L4 - x), put = (n, [x, y, z], s, o = {}) => put0(n, [X(x), y, z], s, { part: 'home', ...o }); stove(put0, skip, m, 2);
    for (const z of [3000, 3583]) for (const k of [0, 1]) put('Barrel', [1172, 80 + 465 + 931 * k, z], [580, 930, 580]); // under the stairs, for days when the water outside is ice: 880 liters a home
    table(put, G + 2228, 2500);
    // kitchen: at the wall between the two homes. Upright plates with shelves between them, the top at 90 cm, and a tub as the sink
    { counter(put, 2 * G - 600 - 280 - 50, 1232); /* 5 cm off the wall, there is clay on it */ put('Barrel', [2 * G - 960, LOW + 465, 930], [580, 930, 580]); // filled with sand: what drips through it is to drink
      }
    bath(put);
    // upstairs: a bed for two in each niche to the north, a layer of plates and one of wool. A wall and a door between the two rooms
    for (const b of [0, 1]) for (const a of [0, 1]) for (const c of [0, 1]) { const at = [b * G + 1720 + 1120 * a, 0, -240 + 560 * c]; put('Plate', [at[0], UP + 40, at[2]], [1120, T, 560]); put('Wool mat', [at[0], UP + 180, at[2]], [1120, 200, 560]); }
    { const x = G + 560; for (const q of [0]) { skip('Board', p => near(p.c[0], X(x)) && near(p.c[2], 1720) && p.c[1] > H); for (let c = 0; c < 4; c++) put(c ? 'Plate' : 'Long step plate', [x, H + 560 * (c + 0.5), 1720], [T, 560, 1120]); put('Long step plate', [x, H + 2520, 2280], [T, 560, 1120]); } for (const k of [0, 1]) put('Half door', [x, UP + 528 + 1056 * k, 2840], [60, 1055, 1090]); }
  }
  for (const n of OPEN) skip('Plate', p => p.id === n);
}
// the common house: a kitchen at one end, three tables, two stoves, a bath and a workbench at the other end
export function common(put0, { skip }) {
  const put = (n, c, s) => put0(n, c, s, { part: 'home' }), far = (n, [x, y, z], s) => put0(n, [L4 - x, y, z], s, { part: 'home' }); for (const m of [1, -1]) stove(put0, skip, m, 1);
  for (const d of [0, 1]) counter(put, -180, d * G + 1165); for (const z of [1700, G + 1700]) counter(put, 2700, z - 700); // along the end wall, and two in the middle of the room
  table(put, G + 2280, 2500); table(put, G + 2280, G + 2280); table(put, 2 * G + 2280, G + 2280); bath(far);
  for (const z of [G + 1100, G + 2900]) { put('Plate', [3 * G + 2280, LOW + 280, z + 320], [1120, 560, T]); for (const e of [-520, 520]) put('Half plate', [3 * G + 2280 + e, LOW + 280, z], [T, 560, 560]); for (const k of [0, 1, 2]) put('Plate', [3 * G + 2280, LOW + 600 + 80 * k, z], [1120, T, 560]); }
  for (const n of OPEN) skip('Plate', p => p.id === n);
}
// the storehouse. The first room has five bins of plates for potatoes and roots, three courses high, 1.8 m³ each, four walls like a pinwheel as in a trunk. The second has barrels for grain, beans and seeds, where no mouse gets in, two high. The other two are for firewood
export function store(put0) { const put = (n, c, s) => put0(n, c, s, { part: 'home' });
  for (const [x, z] of [[1210, 1330], [1210, 2540], [3340, 1330], [3340, 2540], [2280, 118]]) for (let k = 0; k < (z > 200 ? 3 : 2); k++) for (const [a, b, along] of [[-40, -560, 1], [560, -40, 0], [40, 560, 1], [-560, 40, 0]]) put('Plate', [x + a, LOW + 280 + 560 * k, z + b], along ? [1120, 560, T] : [T, 560, 1120]);
  const barrel = (x, z, k, y = LOW) => put('Barrel', [G + x, y + 465 + 935 * k, z], [580, 930, 580]);
  for (const k of [0, 1]) for (const x of [910, 1990, 2572, 3650]) for (let q = 0; q < 5; q++) barrel(x, 1030 + 620 * q, k); for (const [x, z] of [[1500, 405], [3060, 405], [2990, G + 150]]) for (const k of [0, 1]) barrel(x, z, k); /* one at the end of each aisle, one beside the door */
}
