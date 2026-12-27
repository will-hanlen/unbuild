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
function parts(v, plates) {
  const list = [], cells = v === 'cell' ? [0] : v === 'wide' ? [0, 1, 2] : [0, 1, 2, 3, 4, 5, 6], big = v !== 'cell', stars = new Set(), seams = new Set(), mid = v === 'wide' ? dir(60, d.grid) : V();
  const put = (k, at, turn, away, cell, over) => { if (!plates && ['tile', 'tilecut', 'ceiling', 'seam'].includes(k)) return; const m = new T.Matrix4().makeRotationZ((turn * PI) / 180); if (over) m.premultiply(new T.Matrix4().makeRotationX(PI)); m.setPosition(at.clone().sub(mid)); m.premultiply(STAND);
    const w = V(...away).multiply(V(big ? 0.35 : 1, big ? 0.35 : 1, 1)); if (big) w.add(CELL[cell].clone().sub(mid).multiplyScalar(0.22)); const go = V(w.x, w.z, -w.y); list.push({ shape: k, name: KIND[k][0], color: KIND[k][1], base: m, move: e => go.clone().multiplyScalar(e) }); };
  for (const n of cells) {
    const o = CELL[n], add = (k, p, t, w, over) => put(k, p.clone().add(o), t, w, n, over), floors = v !== 'gone' || n < 3;
    for (const [z, up] of [[0, 1], [-LV, -1]]) add('hub', V(0, 0, z), 0, [0, 0, up * 420]);
    for (let i = 0; i < 6; i++) {
      const u = dir(60 * i), k = dir(60 * i, AX), far = 380, gone = (v === 'gone' && n === 0) || (v === 'wide' && [[0, 1], [1, 3], [2, 5]].some(([a, b]) => a === n && b === i)), free = v === 'wide' && gone, out = [u.x * far * 1.5, u.y * far * 1.5], e = dir(60 * i + 30, far * 1.5);
      add('beam', V(), 60 * i, [u.x * far * 0.5, u.y * far * 0.5, 0]); add('beam', k, 60 * i + 120, [e.x, e.y, 0]);
      for (const z of [0, -LV]) {
        add('corner', k.clone().setZ(z), 60 * i + 180, [...out, z ? -330 : 330], free);
        const at = dir(60 * i, d.grid).add(o), key = [Math.round(at.x), Math.round(at.y), z].join(); if (!stars.has(key)) { stars.add(key); put('star', at.setZ(z), 60 * i + 180, big ? [0, 0, z ? -650 : -110] : [...out, z ? -650 : -110], n); }
        for (const [p, t] of [[V(0, 0, z), 60 * i], [k.clone().setZ(z), 60 * i + 180], [k.clone().setZ(z), 60 * i + 120], [k.clone().setZ(z), 60 * i + 240]]) { const hub = !p.x && !p.y, w = hub ? [0, 0, z ? -300 : 560] : [...out, z ? -230 : 480]; add('wedge', p, t, w); add('latch', p, t, w, hub || free); }
      }
      add('neck', k, 60 * i + 180, [...out, -160]); if (!gone) add('post', k, 60 * i + 180, [...out, big ? -160 : -160]);
      if (!floors) continue;
      const B = dir(60 * i + 60, AX), c = V().add(k).add(B).divideScalar(3), a = (p, q) => (atan2(p.y - q.y, p.x - q.x) * 180) / PI - 90;
      for (const kind of ['tile', 'ceiling']) { const w = [e.x * 0.5, e.y * 0.5, kind === 'tile' ? 1000 : -700]; for (const [p, q] of [[V(), 'tile'], [k, 'tilecut'], [B, 'tilecut']]) add(kind === 'tile' ? q : kind, c.clone().add(p.clone().sub(c).multiplyScalar(0.5)), a(p, c), w); add(kind, c, a(c, V()), w); }
      const g = dir(60 * i + 30, (d.grid * sqrt(3)) / 2).add(o), key = [Math.round(g.x), Math.round(g.y)].join(); if (big && !seams.has(key) && cells.some(q => q !== n && (v === 'wide' || q < 3) && CELL[q].distanceTo(g) < d.grid)) { seams.add(key); put('seam', g, 60 * i + 30, [0, 0, 1000], n); }
    }
  }
  return { geo: shapes(), list };
}
export const layer = [
  view('layer', 'The floor between storeys', 'Twelve equal beams form a ring with six spokes. The space between them is 58 cm deep, enough for pipes, wires and storage.', () => parts('cell', true), { slide: 'Take it apart', look: [35, 20], start: 0.35, kind: 'test' }),
  view('gone', 'Leaving out a room below', 'The middle room on the ground floor is gone, and its neighbors carry the floor above. This works for one storey above, with slightly too much sag, but not for two.', () => parts('gone', true), { slide: 'Take the floor apart', look: [35, 26], kind: 'test' }),
  view('wide', 'One room, more than 8 m wide', 'Three rooms joined into one, without a post in the middle. The floor above is exactly at its limit.', () => parts('wide', false), { slide: 'Take the floor apart', look: [30, 26] }),
];
