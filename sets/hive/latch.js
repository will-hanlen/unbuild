// The lever latch, seen from the room with the inner skins off. Numbers from sim/explore/latch.py, mm. x: across the seam (the panel at x > 0), y: along it, z: towards the room
import { T } from '../../draw/base.js';
import { join, slab, view, lift } from '../../draw/cut.js';
const { PI, cos, sin, min, max, sqrt, abs } = Math, A = 34, OPEN = 60, P0 = 186, H = 380, SWING = 72, rad = a => (a * PI) / 180;
export const LATCH = { panel: ['Strip, tongues out', 0xeda64c], bar: ['Folded bar', 0xf0dcc8], bow: ['Bow', 0x8fb35a], wedge: ['Wedge board', 0xd9c14a], crank: ['Lever', 0xc94f2e], link: ['Link', 0x5f86b3], tongue: ['Loose tongue', 0x7d5a9c], pin: ['Oak pin', 0x6b4a2f] };
// lever `a` degrees from open: it first takes up the slack (6), then the seam (5), then bends the bows (6)
export const state = a => { const th = OPEN - a, u = A / 2 - A * (1 - cos(rad(th))); return { th, idle: min(6, u), seam: min(5, max(0, u - 6)), bow: max(0, u - 11) }; };
const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], round = (x, y, r) => Array.from({ length: 28 }, (_, i) => [x + r * cos((i / 14) * PI), y + r * sin((i / 14) * PI)]);
const bows = (P, d) => { const L = 280, t = s => max(7, 20 * sqrt(max(0, 1 - abs(s) / L))), w = s => { const v = min(1, abs(s) / L); return -d * (1 - 1.5 * v * v + 0.5 * v * v * v); }, up = [], lo = []; for (let s = -292; s <= 292; s += 8) { const c = 152 + w(s), b = abs(s) < 28 ? 8 - abs(s) / 7 : 0; up.push([c + t(s) + b, s]); lo.unshift([c - t(s), s]); } return [...up, ...lo]; };
function parts(e) {
  const s = state(SWING * e), g = 5 - s.seam, X = q => q + g, f = 35, geo = {}, list = [], base = new T.Matrix4().makeTranslation(-90, H + 60, 0);
  const put = (kind, name, p, z0, z1) => { const id = `${kind}${list.length}`; geo[id] = slab([p], z0, z1); list.push({ shape: id, name: name && LATCH[kind][0], color: LATCH[kind][1], base }); };
  const line = [[-30, -H]]; for (let k = -2; k < 2; k++) { const m = 200 * k + 100; for (const v of [[-30, m - 64], [30, m - 64], [30, m + 64], [-30, m + 64]]) line.push([v[0], min(H, max(-H, v[1]))]); } line.push([-30, H]);
  put('bar', 1, [[-190, -H], ...line, [-190, H]], 0, 8); put('bar', 0, box(-54, -H, 18, 2 * H), 8, 80);
  put('panel', 1, [[X(33), -H], [X(33), -200 - f], [X(-27), -200 - f], [X(-27), -200 + f], [X(33), -200 + f], [X(33), 200 - f], [X(-27), 200 - f], [X(-27), 200 + f], [X(33), 200 + f], [X(33), H], [X(400), H], [X(400), -H]], 0, 8);
  put('panel', 0, box(X(96), -H, 24, H - 32), 8, 80); put('panel', 0, box(X(96), 32, 24, H - 32), 8, 80); put('panel', 0, box(X(280), -H, 12, 2 * H), 8, 80);
  for (const u of [-1, 1]) put('wedge', u < 0, [[X(120), 306 * u], [X(145), 306 * u], [X(145), 256 * u], [X(125), 240 * u], [X(125), 34 * u], [X(120), 34 * u]], 10, 70);
  put('wedge', 0, box(X(120), -34, 5, 68), 10, 50); // the link passes over this bridge, so both ends are one board
  const P = X(P0) - s.bow, h = [P + A * cos(rad(s.th)), A * sin(rad(s.th))], t = -27 - 0.4 * (6 - s.idle), u = [cos(rad(s.th)), sin(rad(s.th))], pt = (a, b) => [P + u[0] * a - u[1] * b, u[1] * a + u[0] * b];
  put('tongue', 1, [[t, -61], [t + 58, -34], [X(92), -34], [X(92), 34], [t + 58, 34], [t, 61]], 14, 40);
  put('bow', 1, bows(P, s.bow).map(([q, y]) => [X(q), y]), 14, 50);
  put('link', 1, [[t + 30, -14], [h[0], h[1] - 20], [h[0] + 24, h[1]], [h[0], h[1] + 20], [t + 30, 14]], 52, 64);
  put('crank', 1, [pt(-24, -20), pt(-10, -26), pt(38, -23), pt(54, -12), pt(57, 0), pt(54, 12), pt(38, 23), pt(-10, 26), pt(-24, 20)], 66, 84);
  const b = rad(s.th + 102 - 180), d = [cos(b), sin(b)], z = (a, c) => [P + d[0] * a - d[1] * c, d[1] * a + d[0] * c]; put('crank', 0, [z(-32, -20), z(-20, -36), z(20, -36), z(60, -25), z(335, -25), z(350, -12), z(350, 12), z(335, 25), z(60, 25), z(20, 36), z(-20, 36), z(-32, 20)], 84, 100);
  put('pin', 1, round(P, 0, 20), 10, 108); put('pin', 0, round(h[0], h[1], 14), 50, 90); put('pin', 0, round(t + 44, 0, 11), 12, 70);
  return { geo, list };
}
// one part by itself, as it is in the drawing
export const one = (kind, most = 9) => { const { geo, list } = parts(0); return join(list.filter(q => q.shape.replace(/\d+$/, '') === kind).slice(0, most).map(q => geo[q.shape])); };
export const latch = [view('latch', 'The lever that presses the wall tight', 'It works like the clip on a preserving jar. Swing it down and two wooden bows bend, press the seams of the wall together and keep the lever shut. Shown from inside the room, without the inner board.', parts, { slide: 'Swing the lever', look: [18, 14], fresh: true, built: [1], floor: false, near: 0.85 })];
