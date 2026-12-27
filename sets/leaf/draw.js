// Palm leaf: one deep wave of thin pressed sheet, 60 cm wide. Leaf and knee, floor knee and floor leaf. Meters
import { people, sheet, sketch, stick, WOOD, DARK, LOCK, WOOL, STONE } from '../../draw/sketch.js';
const { cos, sin, tan, PI, hypot, min } = Math;
export const WIDE = 0.6, AMP = 0.12, THIN = 0.0035, LIP = 0.035, SPAN = 3.6, LEAF = 1.3108, ARM = 1.0392, LAP = 0.34, OVER = 0.01, NARROW = 0.005, SIDE = 0.003, EAVE = LEAF + ARM, FIRST = 2.9, END = 0.34, PITCH = SPAN + 0.28; // each tunnel has its own two walls: knees from both sides cannot share one
const add = (a, b, t = 1) => a.map((v, i) => v + b[i] * t), sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], un = v => v.map(x => x / hypot(...v));
// the flat parts of a wave that runs along the line P. W: along its width. out: for each stretch, where the crest looks. shift: outwards, where it lies over another. slim: how much narrower on each side. top: a slanted upper end, height at a place across
function wave(P, W, out, shift = 0, slim = 0, top) {
  const half = WIDE / 2 - SIDE - slim, n = 8, parts = [], dir = P.slice(1).map((p, i) => un(sub(p, P[i]))), prof = Array.from({ length: n + 1 }, (_, k) => [half * (2 * k / n - 1), AMP * cos(PI * (2 * k / n - 1)) + shift]);
  prof.unshift([-half, -AMP - LIP + shift]); prof.push([half, -AMP - LIP + shift]);
  // a line along the piece at (w across, o outwards): at a bend it ends in the plane that halves the corner
  const at = (j, i, [w, o]) => { // corner i of the line, seen from stretch j
    let p = add(add(P[i], W, w), out[j], o); const other = i === j ? j - 1 : j + 1; if (i > 0 && i < P.length - 1) { const m = un(add(dir[j], dir[other])); p = add(p, dir[j], dot(sub(P[i], p), m) / dot(dir[j], m)); } if (top && i === P.length - 1) p = [p[0], top(p), p[2]]; return p; };
  for (let j = 0; j + 1 < P.length; j++) for (let k = 0; k + 1 < prof.length; k++) parts.push([at(j, j, prof[k]), at(j, j + 1, prof[k]), at(j, j + 1, prof[k + 1]), at(j, j, prof[k + 1])]);
  return parts;
}
// all pieces of a house: { name, parts, go }. storeys, tunnels side by side, strips along each, a wall across after every `cross` strips. doors: (e, m, f) => is there a door in that wall
export function house({ storeys = 1, tunnels = 1, strips = 6, cross = 6, at = [0, 0], turn = 0, doors = (e, m, f) => !f && e === 0, part = 0 } = {}) {
  const out = [], buttons = [], X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], N = 2 * storeys - 1, Y0 = 0.1, eave = Y0 + N * LEAF + ARM, rise = tan(PI / 6), T = (tunnels - 1) * PITCH + SPAN, walls = [...new Set([0, ...Array.from({ length: strips }, (_, s) => s).filter(s => s && s % cross === 0), strips])];
  const zOf = s => (s + 0.5) * WIDE + walls.filter(w => w > 0 && w <= s).length * END, put = (name, parts, way, far = 0.5, [a, b] = [0, 1]) => out.push({ name, parts, go: part ? way.map(v => v * far * part) : undefined, way, when: [a, b] });
  const long = zOf(strips - 1) + WIDE / 2, mid = [T / 2, long / 2], c = cos(turn), s_ = sin(turn), floors = Array.from({ length: storeys - 1 }, (_, k) => FIRST + k * 2 * LEAF);
  for (let s = 0; s < strips; s++) {
    const z = zOf(s), p = (x, y) => [x, y, z];
    for (let w = 0; w < 2 * tunnels; w++) { const x = (w >> 1) * PITCH + (w % 2) * SPAN, o = w % 2 ? X : [-1, 0, 0]; for (let j = 0; j < N; j++) { const odd = j % 2, y = Y0 + j * LEAF; put('Wall leaf', wave([p(x, j ? y - LAP / 2 : y), p(x, y + LEAF + LAP / 2)], Z, [o], odd ? 0 : OVER, odd ? NARROW : 0), o, odd ? 0.28 : 0.56, odd ? [0.35, 1] : [0, 0.7]); } }
    for (let m = 0; m < tunnels; m++) {
      const x0 = m * PITCH, x1 = x0 + SPAN, n = [-0.5, cos(PI / 6), 0], n2 = [0.5, cos(PI / 6), 0];
      put('Knee', wave([p(x0, eave - ARM - LAP / 2), p(x0, eave), p(x0 + (ARM + LAP / 2) * cos(PI / 6), eave + (ARM + LAP / 2) / 2)], Z, [[-1, 0, 0], n], 0, NARROW), un([0.87, -0.5, 0]));
      put('Knee', wave([p(x1 - (ARM + LAP / 2) * cos(PI / 6), eave + (ARM + LAP / 2) / 2), p(x1, eave), p(x1, eave - ARM - LAP / 2)], Z, [n2, X], 0, NARROW), un([-0.87, -0.5, 0]));
      const r = p(x0 + SPAN / 2, eave + (SPAN / 2) * rise), q = ARM + LAP / 2; put('Knee', wave([p(r[0] - q * cos(PI / 6), r[1] - q / 2), r, p(r[0] + q * cos(PI / 6), r[1] - q / 2)], Z, [n, n2], OVER), Y);
      for (const f of floors) { const y = Y0 + f, a = 0.9 + LAP / 2; put('Floor knee', wave([p(x0 + AMP + 0.05, y + 0.3), p(x0 + AMP + 0.05, y), p(x0 + a, y)], Z, [[-1, 0, 0], [0, -1, 0]], 0), [1, 0, 0]); put('Floor knee', wave([p(x1 - a, y), p(x1 - AMP - 0.05, y), p(x1 - AMP - 0.05, y + 0.3)], Z, [[0, -1, 0], X], 0), [-1, 0, 0]); put('Floor leaf', wave([p(x0 + 0.9 - LAP / 2, y), p(x1 - 0.9 + LAP / 2, y)], Z, [[0, -1, 0]], -OVER, NARROW), Y); }
    }
  }
  walls.forEach(e => { const first = e === 0, last = e === strips, z = first ? -END / 2 : last ? zOf(strips - 1) + WIDE / 2 + END / 2 : zOf(e) - WIDE / 2 - END / 2, O = first ? [0, 0, -1] : Z;
    for (let m = 0; m < tunnels; m++) for (let g = 0; g < 6; g++) { const x = m * PITCH + (g + 0.5) * WIDE, rel = X_ => min(X_ - m * PITCH, m * PITCH + SPAN - X_), roof = X_ => eave + rel(X_) * rise - 0.16;
      for (let f = 0; f < storeys; f++) { if ((g === 2 || g === 3) && doors(e, m, f)) continue; const lo = Y0 + (f ? floors[f - 1] + 0.13 : 0), hi = Y0 + (floors[f] ?? 0) - 0.17, seam = lo + LEAF; put('Wall leaf', wave([[x, lo, z], [x, seam + LAP / 2, z]], X, [O], 0, NARROW), O, 0.28, [0.35, 1]); put('End leaf', f === storeys - 1 ? wave([[x, seam - LAP / 2, z], [x, roof(x), z]], X, [O], OVER, 0, q => roof(q[0])) : wave([[x, seam - LAP / 2, z], [x, hi, z]], X, [O], OVER), O, 0.56, [0, 0.7]); } } });
  const place = q => { const x = q[0] - mid[0], z = q[2] - mid[1]; return [at[0] + x * c + z * s_, q[1], at[1] - x * s_ + z * c]; }, dirn = v => v && [v[0] * c + v[2] * s_, v[1], -v[0] * s_ + v[2] * c];
  return out.map(o => ({ ...o, parts: o.parts.map(P => P.map(place)), go: dirn(o.go), way: dirn(o.way) }));
}
const COLOR = { 'Wall leaf': WOOD, Knee: DARK, 'End leaf': 0xe9d3a3, 'Floor knee': LOCK, 'Floor leaf': WOOL };
export const show = o => { for (const q of house(o)) sheet(q.name, COLOR[q.name], q.parts, THIN, { go: q.go, when: q.when }); };
export const views = [
  sketch('room', 'One room, one door', 'Thirteen square meters. Six arches of five pieces, and two end walls. The corner is inside the knee, and the same knee makes eave and ridge.', () => { show({ part: 1 }); people([0, 0.6], [0.2, -3.2]); }, { kind: 'test', slide: 'Pull the leaves apart', look: [148, 16] }),
  sketch('two', 'Two storeys', 'The same leaves once more, and two pieces for a floor.', () => { show({ storeys: 2, part: 1 }); people([0, -3.2]); }, { slide: 'Pull the leaves apart', look: [148, 12] }),
  sketch('house', 'Thirty-six rooms', 'Three rows of three storeys, four rooms long: 467 square meters. Each row has its own walls. Stairs and the cover over the valleys between the roofs are not designed yet.', () => { show({ storeys: 3, tunnels: 3, strips: 24, cross: 6, doors: (e, m, f) => (e ? e < 24 : !f) }); people([0, -9], [3.9, -9.4]); }, { look: [148, 18] }),
];
