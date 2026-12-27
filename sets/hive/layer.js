// The deep layer between storeys: outlines from sim/explore/hive_layer_draw.py. In a hexagon the corner is as far from the middle as from the next corner, so twelve beams are all alike
import { T } from '../../draw/base.js';
import d from './layer.json' with { type: 'json' };
import { join, slab, view } from '../../draw/cut.js';
const { PI, cos, sin, sqrt, atan2 } = Math, AX = d.axis, LV = d.lever, s = d.shapes, half = d.t / 2, F = half + d.floor, LA = half + 15, UP = 2924;
export const KIND = { beam: ['Beam', 0xeda64c], hub: ['Hub plate', 0xc94f2e], corner: ['Corner plate', 0x2f9e8f], star: ['Star', 0x7d5ba6], neck: ['Neck of a post', 0xf0dcc8], tile: ['Floor triangle', 0x9eb770], tilecut: ['Floor triangle, tip cut', 0x7f9a55], ceiling: ['Ceiling triangle', 0xb9d3dc], seam: ['Seam board', 0x5f8a5a], wedge: ['Wedge', 0xd98fa5], latch: ['Flat latch', 0xe8c94f], post: ['Post', 0xd8c4ae] };
const side = (r, w) => slab(r, -w / 2, w / 2).rotateX(PI / 2), box = (x, y, z0, z1, a = 0) => new T.BoxGeometry(x, y, z1 - z0).translate(0, 0, (z0 + z1) / 2).rotateZ(a).toNonIndexed();
let geo;
export function shapes() {
  if (geo) return geo;
  const hand = z => [slab(s.hand[0], z - 20, z + 20), slab(s.hand[0], z - 20, z + 20).rotateZ(PI).translate(AX, 0, 0)], cut = (g, a, b) => slab(g[0], a, b), a = AX / 2 - 6, h = (a * sqrt(3)) / 2, tri = [[-a / 2, -h / 3], [a / 2, -h / 3], [0, (2 * h) / 3]], tip = (2 * h) / 3 - 95, trap = [tri[0], tri[1], [95 / sqrt(3), tip], [-95 / sqrt(3), tip]], top = 51.5;
  return (geo = {
    beam: join([...s.chords.map(x => side(x, 60)), ...s.slopes.map(x => side(x, 45)), ...s.blades.map(x => side(x, 18)), ...s.gussets.flatMap(x => [side(x, 9).translate(0, 34.5, 0), side(x, 9).translate(0, -34.5, 0)]), ...hand(0), ...hand(-LV), new T.CylinderGeometry(90, 90, 12, 32).rotateX(PI / 2).translate(AX / 2, 0, 26)]),
    hub: join([cut(s.hub, -LA, half), cut(s.hubfloor, half, F)]), corner: join([cut(s.corner, -half, LA), cut(s.cornerfloor, -F, -half)]), star: cut(s.star, -F - d.star, -F),
    neck: join([box(120, 120, -570, half, PI / 4), ...[0, -LV].flatMap(z => [0, 1, 2, 3].map(i => new T.BoxGeometry(25, 105, 90).translate(72.5, 0, z - F - d.star - 45).rotateZ(PI / 4 + (i * PI) / 2).toNonIndexed()))]),
    post: box(120, 120, -UP, -572, PI / 4), tile: slab([tri], top, top + 50), tilecut: slab([trap], top, top + 50), ceiling: slab([tri], -LV - 34, -LV - 24), seam: box(196, 2000, top, top + 50), wedge: cut(s.wedge, -half, half), latch: new T.BoxGeometry(54, 160, 15).translate(167, 0, half + 7.8).toNonIndexed() });
}
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), dir = (n, r = 1) => V(r * cos((n * PI) / 180), r * sin((n * PI) / 180)), CELL = [V(), ...[0, 1, 2, 3, 4, 5].map(k => dir(30 + 60 * k, d.grid * sqrt(3)))], STAND = new T.Matrix4().makeRotationX(-PI / 2).setPosition(0, UP, 0); // z is up in here
const ease = (e, a, b) => { const t = Math.min(1, Math.max(0, (e - a) / (b - a))); return t * t * (3 - 2 * t); };
// How the floor comes apart. First the boards on top. Then at each post: latch up, wedge up. The beams of the ring rise until their diagonals are out of the upper plate, and leave to the outside.
// Then the six spokes rise the same way, together with the plate in the middle: there the beams come from below, so it lies on them like a lid. Last the posts step away. Each post keeps its plates and stars, and the ceiling lies on the stars.
// Where floors join, there is no room beside the ring, so the beams only rise. `free`: a corner without a post under it hangs on the beams and rises with them
const RISE = 235;
function parts(v, plates) {
  const list = [], cells = v === 'cell' ? [0] : v === 'wide' ? [0, 1, 2] : [0, 1, 2, 3, 4, 5, 6], big = v !== 'cell', stars = new Set(), seams = new Set(), mid = v === 'wide' ? dir(60, d.grid) : V();
  const put = (k, at, turn, steps = [], over) => { if (!plates && ['tile', 'tilecut', 'ceiling', 'seam'].includes(k)) return; const m = new T.Matrix4().makeRotationZ((turn * PI) / 180); if (over) m.premultiply(new T.Matrix4().makeRotationX(PI)); m.setPosition(at.clone().sub(mid)); m.premultiply(STAND);
    list.push({ shape: k, name: KIND[k][0], color: KIND[k][1], base: m, move: steps.length ? e => steps.reduce((w, [a, b, [x, y, z]]) => { const t = ease(e, a, b); w.x += x * t; w.y += z * t; w.z -= y * t; return w; }, V()) : undefined }); };
  const top = [[0, 0.3, [0, 0, 500]], [0.3, 1, [0, 0, big ? 400 : 800]]], ring = [[0.45, 0.6, [0, 0, RISE]]], spoke = [[0.65, 0.78, [0, 0, RISE]], ...(big ? [] : [[0.9, 1, [0, 0, 150]]])], hung = [[0.45, 0.6, [0, 0, RISE]]];
  for (const n of cells) {
    const o = CELL[n], add = (k, p, t, w, over) => put(k, p.clone().add(o), t, w, over), floors = v !== 'gone' || n < 3, lift = v === 'wide' ? hung : spoke;
    for (const z of [0, -LV]) add('hub', V(0, 0, z), 0, lift);
    for (let i = 0; i < 6; i++) {
      const k = dir(60 * i, AX), gone = (v === 'gone' && n === 0) || (v === 'wide' && [[0, 1], [1, 3], [2, 5]].some(([a, b]) => a === n && b === i)), free = v === 'wide' && gone, u = dir(60 * i, 700), e = dir(60 * i + 30, 800);
      const stay = big ? (free ? hung : []) : [[0.76, 1, [u.x, u.y, 0]]];
      add('beam', V(), 60 * i, lift); add('beam', k, 60 * i + 120, big ? ring : [...ring, [0.58, 0.72, [e.x, e.y, 0]]]);
      for (const z of [0, -LV]) {
        add('corner', k.clone().setZ(z), 60 * i + 180, stay, free);
        const at = dir(60 * i, d.grid).add(o), key = [Math.round(at.x), Math.round(at.y), z].join(); if (!stars.has(key)) { stars.add(key); put('star', at.setZ(z), 60 * i + 180, stay); }
        add('wedge', V(0, 0, z), 60 * i, lift); add('latch', V(0, 0, z), 60 * i, lift, true);
        for (const s of [0, -1, 1]) { const p = k.clone().setZ(z), t = 60 * i + 180 + 60 * s; if (free) { add('wedge', p, t, stay); add('latch', p, t, stay, true); continue; }
          // up between the two hands of the beam, which then rises below it
          add('latch', p, t, [[0.26, 0.38, [0, 0, 255]], ...stay]); add('wedge', p, t, [[0.34, 0.44, [0, 0, 60]], ...stay]); }
      }
      add('neck', k, 60 * i + 180, stay); if (!gone) add('post', k, 60 * i + 180, stay);
      if (!floors) continue;
      const B = dir(60 * i + 60, AX), c = V().add(k).add(B).divideScalar(3), a = (p, q) => (atan2(p.y - q.y, p.x - q.x) * 180) / PI - 90;
      for (const kind of ['tile', 'ceiling']) { const w = kind === 'tile' ? top : []; for (const [p, q] of [[V(), 'tile'], [k, 'tilecut'], [B, 'tilecut']]) add(kind === 'tile' ? q : kind, c.clone().add(p.clone().sub(c).multiplyScalar(0.5)), a(p, c), w); add(kind, c, a(c, V()), w); }
      const g = dir(60 * i + 30, (d.grid * sqrt(3)) / 2).add(o), key = [Math.round(g.x), Math.round(g.y)].join(); if (big && !seams.has(key) && cells.some(q => q !== n && (v === 'wide' || q < 3) && CELL[q].distanceTo(g) < d.grid)) { seams.add(key); put('seam', g, 60 * i + 30, top); }
    }
  }
  return { geo: shapes(), list };
}
export const layer = [
  view('layer', 'The floor between storeys', 'Twelve equal beams form a ring with six spokes. The space between them is 58 cm deep, enough for pipes, wires and storage.', () => parts('cell', true), { slide: 'Take it apart', look: [35, 20], start: 0.35, kind: 'test' }),
  view('gone', 'Leaving out a room below', 'The middle room on the ground floor is gone, and its neighbors carry the floor above. This works for one storey above, with slightly too much sag, but not for two.', () => parts('gone', true), { slide: 'Take the floor apart', look: [35, 26], kind: 'test' }),
  view('wide', 'One room, more than 8 m wide', 'Three rooms joined into one, without a post in the middle. The floor above is exactly at its limit.', () => parts('wide', false), { slide: 'Take the floor apart', look: [30, 26] }),
];
