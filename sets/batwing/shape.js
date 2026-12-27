// The outline of the cloths, seen along a rib: points [along the wall, away from it] in mm, where 0 is the middle of a rib and 300 the place where the cloth is held. The drawings and the sums both take them from here
export const BAY = 1600, HOLD = 72, STEP = 400, LONG = 2960, STOREY = 2800, Z = 300, TOP = 420, THICK = 4; // from rib to rib; how far beside a rib the cloth is held; from loop to loop; a sheet; a storey; where the cloth is held; the outer edge of a rib
export const lines = {
  // the left side goes up over the rib, under the neighbor. The right side goes over the next rib and lies on the next sheet
  sheet: [[-26, TOP + 4], [28, TOP + 4], [HOLD, Z], [BAY - HOLD, Z], [BAY - 34, TOP + 15], [BAY + 36, TOP + 15], [BAY + 76, Z + 24]],
  // the corner of the house: over the last rib of one wall, straight across, over the first rib of the next
  strip: [[-68, 352], [-38, 447], [38, 447], [325, 160], [325, 84], [230, 54]],
  // the end of the roof: over the last rafter, then down over the gable
  edge: [[-68, 352], [-38, 447], [38, 447], [372, 330], [372, 80]],
};
const far = P => P.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - P[i][0], p[1] - P[i][1]), 0);
export const WIDE = Math.round(far(lines.sheet)), STRIP = Math.round(far(lines.strip)), LAP = { rib: TOP + 4 - lines.sheet.at(-1)[1], corner: TOP + 4 - lines.strip[0][1] + 15 }; // how high water would have to climb. The strip lies on the cloth that covers the rib, 15 mm above it
// a line of points becomes flat pieces of cloth, each a shape without inward corners
export const ribbon = (P, t = THICK) => P.slice(1).map((q, i) => { const p = P[i], d = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [-(q[1] - p[1]) / d * t / 2, (q[0] - p[0]) / d * t / 2]; return [[p[0] - n[0], p[1] - n[1]], [q[0] - n[0], q[1] - n[1]], [q[0] + n[0], q[1] + n[1]], [p[0] + n[0], p[1] + n[1]]]; });
const stick = (x, z) => [[x, z], [x + 30, z], [x + 30, z + 30], [x, z + 30]];
export const profile = { sheet: [...ribbon(lines.sheet), stick(BAY + 80, Z + 6)], strip: ribbon(lines.strip), edge: ribbon(lines.edge) };
