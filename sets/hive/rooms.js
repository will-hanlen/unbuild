// Jigsaw rooms: outlines from sim/explore/jigsaw_draw.py. Each room keeps its own frame; a new one stands back to back with the old
import { T } from '../../draw/base.js';
import d from './rooms.json' with { type: 'json' };
import { lift, slab, view } from '../../draw/cut.js';
export const KIND = { lid: ['Strip, tongues out', 0xeda64c], frame: ['Strip, tongues in', 0xb9682f], triangle: ['Triangle', 0xc94f2e], bar: ['Folded bar', 0xf0dcc8], key: ['Corner key', 0x2f9e8f] };
// a bar with the pockets for its corner keys: where a key crosses the slanted end, its half on this side is cut out
export const pocketed = (m, ring) => { const keys = Object.values(d.layout[m]).filter(([k]) => k === 'key').map(([, o]) => o); return ring.flatMap((a, i) => {
  const b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], along = p => (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1], off = p => (p[1] - a[1]) * u[0] - (p[0] - a[0]) * u[1];
  const turn = Math.sign(ring.reduce((t, p, j) => { const q = ring[(j + 1) % ring.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)), cut = keys.map(o => o.filter(p => off(p) * turn > -1)).find(l => l.length === 4 && l.filter(p => Math.abs(off(p)) < 1).length === 2 && l.every(p => along(p) > 0 && along(p) < L));
  if (!cut) return [a]; const waist = cut.filter(p => Math.abs(off(p)) < 1).sort((p, q) => along(p) - along(q)), ends = cut.filter(p => Math.abs(off(p)) >= 1).sort((p, q) => along(p) - along(q)); return [a, waist[0], ...ends, waist[1]]; }); };
let geo;
const shapes = () => (geo ??= Object.fromEntries(Object.entries(d.layout).flatMap(([m, l]) => Object.entries(l).map(([n, [k, o]]) => { const t = d.thick + (k === 'key' ? 6 : 0); return [m + n, slab([k === 'bar' ? pocketed(m, o) : o], -t / 2, t / 2)]; }))));
const V = c => lift(...c), step = j => { const [x, , z] = d.faces[j][2], v = lift(x, 0, z); return v.setLength(2 * v.length() + d.thick); }, AT = [lift(0, 0, 0), step(0), step(1)];
const ease = (e, a, b) => { const x = Math.min(1, Math.max(0, (e - a) / (b - a))); return x * x * (3 - 2 * x); };
const wall = j => d.faces[j][1] === 'wall';
// how: 'apart' the rooms slide apart, 'roof' the plates of the roofs are lifted, 'pieces' every piece but the frame leaves its face
function parts(n, how) {
  const at = AT.slice(0, n), mid = at.reduce((s, v) => s.add(v), lift(0, 0, 0)).divideScalar(n), geo = shapes(), list = [];
  const shared = (r, j) => wall(j) && at.some((a, s) => s !== r && d.faces.some((f, h) => wall(h) && V(f[2]).add(a).distanceTo(V(d.faces[j][2]).add(at[r])) < d.thick + 1));
  at.forEach((a, r) => d.faces.forEach(([m, , c, t], j) => {
    const turn = new T.Matrix4().set(t[0], t[1], t[2], c[0] + a.x - mid.x, t[3], t[4], t[5], c[1], t[6], t[7], t[8], c[2] + a.z - mid.z, 0, 0, 0, 1), out = lift(t[2], t[5], t[8]), open = shared(r, j);
    for (const [name, [k]] of Object.entries(d.layout[m])) {
      if (open && name.startsWith('plate')) continue;
      // the frame stays: folded bars go around an edge, from one face to the next. A plate leaves straight out of its face, for its tongues hold it in every other direction. A roof plate then rises, the triangles last: between two rooms they face strips, and there is room for one at a time
      const t = k === 'triangle' ? 0.4 : 0, far = { lid: 1400, triangle: 1400, frame: 950, key: 1750, bar: 0 }[k], still = k === 'bar' || (how === 'roof' && (wall(j) || k === 'key')), way = how === 'apart' ? a.clone().sub(mid).multiplyScalar(0.7) : out.clone().multiplyScalar(still ? 0 : how === 'roof' ? 140 : far), up = how === 'roof' && !still ? (k === 'triangle' ? 3200 : 3800) : 0;
      list.push({ shape: m + name, name: k === 'bar' ? null : KIND[k][0], color: KIND[k][1], base: turn, move: how === 'roof' ? e => way.clone().multiplyScalar(ease(e, t, t + 0.14)).add(lift(0, up * ease(e, t + 0.14, 1), 0)) : e => way.clone().multiplyScalar(e) });
    }
  }));
  // a folded bar is drawn as its two sides, so it is counted by its edges: 27 in a room
  const bars = view => { view.counts['Folded bar'] = { n: 27 * n, color: KIND.bar[1] }; };
  return { geo, list, bars };
}
const room = (id, name, text, n, how, o) => { const v = view(id, name, text, () => parts(n, how), o), build = v.build; v.build = () => { const f = build(); parts(n, how).bars(v); return f; }; return v; };
export const rooms = [
  room('three', 'Three rooms joined into one', 'There are no walls between them, only one post in the middle. Each room keeps its own frame, so adding another does not weaken the first.', 3, 'apart', { slide: 'Slide the rooms apart', look: [45, 28] }),
  room('inside', 'Look inside', 'The same three rooms with the roofs lifted.', 3, 'roof', { slide: 'Lift the roofs', look: [45, 38], start: 0.6 }),
  room('one', 'One room', 'Six walls, each 2.4 m long, about 15 m² of floor. Any plate can come out alone while the frame stays standing.', 1, 'pieces', { slide: 'Take it apart', look: [40, 22], kind: 'test' }),
];
