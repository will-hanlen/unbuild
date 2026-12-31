// The turned square of jumps/five: two rings of hollow beams, one on the other, each turned by 45 degrees. The plates are those of the test. Meters, y up. x, z: middle of the hall, y: top of its walls
import { build } from '../../jumps/five/form.js'; import { box } from '../../draw/sketch.js';
const WOOD = 0xb98549, T = 0.08, { atan2, hypot } = Math;
export const ROOF = { rings: [[6.5, 4], [4.5, 2]], bays: 2 };
export function turned(x, y, z, called) {
  const f = build(ROOF), y0 = f.base[0] / 1000, put = p => [p[0] / 1000 + x, p[1] / 1000 - y0 + y, p[2] / 1000 + z];
  for (const { at } of Object.values(f.plates)) { const [a, b, d] = at.map(put), e = put(at[3]), c = [0, 1, 2].map(k => (a[k] + b[k] + d[k] + e[k]) / 4), w = hypot(...a.map((v, k) => v - b[k])), h = hypot(...b.map((v, k) => v - d[k])), lies = Math.abs(a[1] - d[1]) < 0.01; box(called([w, h]), WOOD, c, lies ? [w - 0.006, T - 0.006, h - 0.006] : [w - 0.006, h - 0.006, T - 0.006], { ry: -atan2(b[2] - a[2], b[0] - a[0]) }); }
}
