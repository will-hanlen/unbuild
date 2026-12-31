// What makes the house a home: stove, kitchen, bath, dry toilet, beds, a table. Two homes, nearly mirror images. Millimeters, as in house.js
import { GRID as G, STOREY as H } from './form.js';
const T = 80, L4 = 4 * G, LOW = 80, UP = H + 125; // the floors
// plates of the frame that make way for the smoke: from the stove into the trunk
export const OPEN = ['t0.1.0.1.1.1', 't0.3.0.3.1.1'];
export function home(put0, { skip }) {
  for (const m of [1, -1]) { const X = x => (m > 0 ? x : L4 - x), put = (n, [x, y, z], s, o = {}) => put0(n, [X(x), y, z], s, { part: 'home', ...o }), near = (a, b, d = 5) => Math.abs(a - b) < d;
    // stove: in the niche to the north of the living room, beside the trunk that takes its smoke. 15 cm from all wood. Its bricks stand on sills, not on the floor
    const sx = G + 1310, fz = m > 0 ? 260 : -260, ROWS = 19; for (const x of [560 * 2.5, 560 * 3.5]) skip('Floor board', p => near(p.c[1], 57.5) && near(p.c[2], 0) && near(p.c[0], X(G + 600 + x - 560)));
    for (let y = 0; y < ROWS; y++) for (let a = 0; a < 3; a++) for (let c = 0; c < 6; c++) { if (y > 2 && y < 12 && a === 1 && c > 0 && c < 5) continue; if (y > 2 && y < 7 && a === 1 && c === 5) continue; put('Brick', [sx + 125 + a * 250, 72 + y * 72, (c - 2.5) * 125], [240, 71, 115]); } // hollow for the fire, open to the room
    const top = 36 + ROWS * 72, fy = top + 670; put('Flue', [sx + 375, top + 280, fz], [220, 560, 220]); for (let k = 0; k < 3; k++) put('Flue', [sx + 485 - 280 - 560 * k, fy, fz], [560, 220, 220]);
    for (let k = 0; k < 13; k++) put('Flue', [G, fy - 110 + 220 + 280 + 560 * k, fz], [220, 560, 220]);
    // the roof there: a steel collar in place of the shingles
    let cy = 0, n = 0; for (;;) { try { skip('Shingle', p => near(p.c[0], X(G)) && p.c[2] < 2000 && Math.abs(p.c[2] - fz) < 325 && (cy += p.c[1], ++n)); } catch { break; } } put('Flue collar', [G, H * 2 + (fz + 560) * 0.5 + 297, fz], [1140, 1, 860], { rx: -Math.atan(0.5) });
    // table and two benches. A bench is three plates and a mat
    { const x = G + 2280, z = 2500; for (const e of [-1, 0, 1]) put('Plate', [x + e * 1000, LOW + 280, z], [T, 560, 1120]); for (const k of [0, 1]) for (let q = 0; q < 4; q++) put('Plate', [x + (q - 1.5) * 560, LOW + 560 + 40 + 80 * k, z], [560, T, 1120]); for (const s of [-1, 1]) for (const e of [-560, 560]) { for (let k = 0; k < 3; k++) put('Plate', [x + e, LOW + 40 + 80 * k, z + s * 950], [1120, T, 560]); put('Wool mat', [x + e, LOW + 240 + 100, z + s * 950], [1120, 200, 560]); } }
    // kitchen: at the wall between the two homes. Upright plates with shelves between them, the top at 90 cm, and a tub as the sink
    { const x = m > 0 ? 2 * G - 600 - 280 : L4 - (2 * G - 520 + 280), z0 = 1165; for (const z of [40, 1240, 1880]) put('Plate', [x, LOW + 560, z0 + z], [560, 1120, T]); for (const y of [300, 860]) put('Plate', [x, LOW + y, z0 + 640], [560, T, 1120]); put('Half plate', [x, LOW + 300, z0 + 1560], [560, T, 560]); put('Tub', [x, LOW + 800, z0 + 1560], [520, 200, 520]);
      for (let k = 0; k < 5; k++) put('Pipe', [2 * G - 300, 200 + 1120 * (k + 0.5), m > 0 ? 200 : -200], [40, 1120, 40]); }
    // bath: the niche to the north beside the stairs, closed by plates and a door. A shower, a basin, a dry toilet
    { const x = 1160, z = 560; for (let c = 0; c < 5; c++) for (const q of [0, 1]) { if (q === 1 && c < 4) continue; put(c === 4 ? 'Long step plate' : 'Plate', [x + 560 + 1120 * q, 560 * (c + 0.5), z], [1120, 560, T]); } for (const k of [0, 1]) put('Half door', [x + 1680, 578 + 1060 * k, z], [1110, 1055, 60]); for (const h of [22.5, 2217]) put('Threshold', [x + 1680, h, z], [1120, 45, 78]);
      put('Tub', [930, LOW + 125, 200], [520, 200, 520]); for (const e of [-1, 1]) put('Half plate', [2000 + e * 240, LOW + 280, -200], [T, 560, 560]); put('Tub', [2000, LOW + 460, -200], [400, 200, 520], { squeezed: true });
      for (const e of [-1, 1]) put('Half plate', [2900 + e * 310, LOW + 280, -230], [T, 560, 560]); put('Tub', [2900, LOW + 120, -230], [520, 200, 520]); put('Half plate', [2900, LOW + 600, -230], [560, T, 560]);
      for (let k = 0; k < 5; k++) put('Pipe', [300, 200 + 1120 * (k + 0.5), 200], [40, 1120, 40]); }
    // upstairs: a bed for two in each niche to the north, two layers of plates and two of wool. A wall and a door between the two rooms
    for (const b of [0, 1]) for (const a of [0, 1]) for (const c of [0, 1]) { const at = [b * G + 1720 + 1120 * a, 0, -240 + 560 * c]; for (const k of [0, 1]) put('Plate', [at[0], UP + 40 + 80 * k, at[2]], [1120, T, 560]); put('Wool mat', [at[0], UP + 260, at[2]], [1120, 200, 560]); }
    { const x = G + 560; for (const q of [0]) { skip('Threshold', p => near(p.c[0], X(x)) && near(p.c[2], 1720) && p.c[1] > H); for (let c = 0; c < 4; c++) put(c ? 'Plate' : 'Long step plate', [x, H + 560 * (c + 0.5), 1720], [T, 560, 1120]); put('Long step plate', [x, H + 2520, 2280], [T, 560, 1120]); } for (const k of [0, 1]) put('Half door', [x, UP + 528 + 1056 * k, 2840], [60, 1055, 1110]); }
  }
  for (const n of OPEN) skip('Plate', p => p.id === n);
}
