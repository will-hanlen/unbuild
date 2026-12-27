// All drawings of the hive
import { G, T } from '../../draw/base.js';
import { join, slab, view } from '../../draw/cut.js';
import d from './rooms.json' with { type: 'json' };
import { KIND, rooms } from './rooms.js';
import { GLASS, mega, ring } from './mega.js';
import { layer } from './layer.js';
// ---- the hill once more, with greenhouses, beds and rain water set on top of the drawing. An aim: none of these pieces belongs to the set yet
const { PI, cos, sin, sqrt, max, hypot, atan2 } = Math, BED = ['Planted bed', 0x2f6b3a], TANK = ['Water tank', 0x3b62d6], PIPE = ['Water pipe', 0x5aa2ff], FRAME = ['Greenhouse frame', 0xf7efe2];
const STEP = 2 * hypot(d.faces[0][2][0], d.faces[0][2][2]) + d.thick, UP = 2990, EDGE = STEP / 2, SIDES = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]]; // side i looks to 30 + 60 i degrees
const at = (q, r) => [STEP * q * cos(PI / 6), STEP * (r + q / 2)], high = (q, r) => (ring(q, r) > 4 ? 0 : 5 - max(1, ring(q, r))), way = i => ((30 + 60 * i) * PI) / 180, onLine = (q, r) => SIDES.slice(0, 3).some(([a, b]) => q === a * ring(q, r) && r === b * ring(q, r));
const box = (w, h, l, x = 0, y = 0, z = 0) => new T.BoxGeometry(w, h, l).translate(x, y, z).toNonIndexed();
// roofed: the cells of the hill that have a roof, as "q,r"
const grown = roofed => {
  const list = [], put = ([name, color], shape, [x, z], y, i = 0, r = 0, s = 0, size = [1, 1, 1]) => { const a = way(i), m = new T.Matrix4().makeRotationY(PI / 2 - a); m.setPosition(x + r * cos(a) - s * sin(a), y, z + r * sin(a) + s * cos(a)); list.push({ shape, name, color, base: m.multiply(new T.Matrix4().makeScale(...size)) }); };
  const IN = 1520, WIDE = (2 * IN) / sqrt(3), TALL = 1800, PEAK = 1000, PANE = WIDE / 4, long = hypot(PEAK, WIDE), tilt = atan2(PEAK, IN); // a greenhouse: six low walls and six triangles of glass, with room to walk between it and the railing
  const geo = { bed: join([box(1900, 420, 560, 0, 210), ...[-700, -240, 230, 690].map((x, i) => new T.IcosahedronGeometry(250 + 50 * (i % 2), 1).translate(x, 540, 0))]), tank: new T.CylinderGeometry(620, 620, 1500, 14).translate(0, 750, 0), big: new T.CylinderGeometry(1500, 1500, 2000, 20).translate(0, 1000, 0), pipe: box(190, 190, 1, 0, 0, 0.5), down: box(190, 1, 190, 0, 0.5),
    pane: box(PANE - 50, TALL - 100, 40, 0, TALL / 2), roof: slab([[[-WIDE / 2 + 70, 60], [WIDE / 2 - 70, 60], [0, hypot(PEAK, IN) - 90]]], -20, 20).rotateX(tilt - PI / 2).translate(0, TALL, IN), post: box(100, TALL, 100, 0, TALL / 2), sill: box(WIDE, 100, 100, 0, TALL), rib: box(80, 80, long).rotateX(atan2(PEAK, WIDE)).translate(0, TALL + PEAK / 2, WIDE / 2) };
  for (let q = -4; q <= 4; q++) for (let r = -4; r <= 4; r++) {
    const n = ring(q, r), h = high(q, r), c = at(q, r), y = h * UP; if (n < 2 || n > 4 || roofed.has(`${q},${r}`)) continue;
    if (n > 2 && c[1] > 3000 && !onLine(q, r)) { for (let i = 0; i < 6; i++) { for (let k = 0; k < 4; k++) if (i !== 1 || k !== 2) put(GLASS, 'pane', c, y, i, IN, (k - 1.5) * PANE); put(GLASS, 'roof', c, y, i); put(FRAME, 'sill', c, y, i, IN); put(FRAME, 'post', c, y, i + 0.5, WIDE); put(FRAME, 'rib', c, y, i + 0.5); } continue; }
    SIDES.forEach(([a, b], i) => { if (high(q + a, r + b) < h && !(onLine(q, r) && a * n === q && b * n === r)) put(BED, 'bed', c, y, i, EDGE - 480); });
  }
  // the rain: from the high roofs into a small tank, from terrace to terrace, and at the foot of the hill into a large one
  SIDES.slice(0, 3).forEach(([a, b], i) => { for (let n = 2; n <= 5; n++) { const c = at(a * n, b * n), y = high(a * n, b * n) * UP, drop = n === 2 ? UP - 500 : UP; put(PIPE, 'down', c, y, i, 190 - EDGE, 0, [1, drop, 1]); if (n === 2) put(TANK, 'tank', c, y, i, -700); if (n < 5) put(PIPE, 'pipe', c, y + 130, i, 150 - EDGE, 0, [1, 1, STEP]); else { put(TANK, 'big', c, y, i, 500); put(PIPE, 'pipe', c, y + 130, i, 150 - EDGE, 0, [1, 1, 1200]); } } });
  for (let q = -5; q <= 5; q++) for (let r = -5; r <= 5; r++) { const c = at(q, r); if (ring(q, r) === 5 && c[1] > 6000 && !onLine(q, r)) for (const k of [-1, 0, 1]) put(BED, 'bed', c, 0, 1, 700 + k * 1250); }
  return { geo, list };
};
const hill = mega.find(v => v.id === 'hill'), green = view('green', 'The hive as a garden', 'A hill of rooms as we would like it to live: greenhouses on the sunny side, beds on the terraces, and rain led from the roofs to tanks beside the beds. This drawing is an aim. Nothing in it is calculated, and the greenhouses, beds, pipes and tanks are not part of the set yet.', null, { look: [20, 34], near: 0.68 });
green.build = () => {
  hill.build(); const roofed = new Set(), m = new T.Matrix4(), p = new T.Vector3(); // which rooms have a roof is read from the drawing of the hill: the large red pieces
  for (const o of G.children) if (o.isInstancedMesh && o.material.color.getHex() === KIND.triangle[1] && o.geometry.boundingBox.min.x < -600) for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); p.setFromMatrixPosition(m).multiplyScalar(38.1); for (let q = -4; q <= 4; q++) for (let r = -4; r <= 4; r++) { const [x, z] = at(q, r); if (hypot(p.x - x, p.z - z) < EDGE) roofed.add(`${q},${r}`); } }
  const more = view('', '', '', () => grown(roofed), { floor: false }); more.build(); green.counts = { ...hill.counts, ...more.counts, [GLASS[0]]: { n: hill.counts[GLASS[0]].n + more.counts[GLASS[0]].n, color: GLASS[1] } };
};
export const views = [...mega, green, ...rooms, ...layer];
