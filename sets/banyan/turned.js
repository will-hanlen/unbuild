// The turned square of jumps/five: two rings of hollow beams, one on the other, each turned by 45 degrees. The plates are those of the test. Meters, y up. x, z: middle of the hall, y: top of its walls
import { build } from '../../jumps/five/form.js'; import { box, plate } from '../../draw/sketch.js';
const WOOD = 0xb98549, GLASS = 0x9cc4cf, T = 0.08, { atan2, hypot } = Math;
export const ROOF = { rings: [[6.5, 4], [4.5, 2]], bays: 2 };
export function turned(x, y, z, called) {
  const f = build(ROOF), y0 = f.base[0] / 1000, put = p => [p[0] / 1000 + x, p[1] / 1000 - y0 + y, p[2] / 1000 + z];
  for (const { at } of Object.values(f.plates)) { const [a, b, d] = at.map(put), e = put(at[3]), c = [0, 1, 2].map(k => (a[k] + b[k] + d[k] + e[k]) / 4), w = hypot(...a.map((v, k) => v - b[k])), h = hypot(...b.map((v, k) => v - d[k])), lies = Math.abs(a[1] - d[1]) < 0.01; box(called([w, h]), WOOD, c, lies ? [w - 0.006, T - 0.006, h - 0.006] : [w - 0.006, h - 0.006, T - 0.006], { ry: -atan2(b[2] - a[2], b[0] - a[0]) }); }
  // glass over the middle, and between the two rings
  const [r0, r1] = f.mid, h0 = y + 4 * 0.56 + 0.07, h1 = h0 + 2 * 0.56, k = r0 * Math.SQRT2, on = (u, v, h) => [x + u, h, z + v];
  plate('Skylight', GLASS, [on(-r1, -r1, h1), on(r1, -r1, h1), on(r1, r1, h1), on(-r1, r1, h1)], 0.04);
  for (const [u, v] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { const q = r1 + 0.28, s = k - 0.4 - q; plate('Skylight', GLASS, [on(u * q - v * s, v * q + u * s, h0), on(u * q + v * s, v * q - u * s, h0), on(u * (k - 0.4), v * (k - 0.4), h0)], 0.04); }
}
