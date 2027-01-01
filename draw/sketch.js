// Quick sketches for the piece sets. Meters here. All straight pieces of a sketch are drawn together, so thousands are light.
// A piece has a name and one color; `go` is where the slider takes it, `when` in which part of the way
import { T, G, UNIT, from, ground, line, mat, person } from './base.js';
import { edges, outlines } from './edges.js';
export const M = 1000 / UNIT;
const { floor, sin } = Math;
export const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)), mix = (a, b, t) => a + (b - a) * t;
export const some = (i, j = 0, k = 0) => { const v = sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return v - floor(v); }; // the same dice every time
export const WOOD = 0xd9b27c, DARK = 0xb98549, LOCK = 0xc94f2e, SKIN = 0x5b8fa8, WOOL = 0xefe6d2, STONE = 0x8f8678;
// one color for each piece, whatever the sketch asks for
export const NAMES = { Post: WOOD, Beam: 0xe9d3a3, Plate: DARK, Wedge: LOCK, 'Slanted stick': 0x8c5a3c, 'Floor mat': WOOL, 'Wall panel': SKIN, Shelf: 0x86a88f, Foot: STONE, 'Crossed stick': 0x8c5a3c, Arm: 0xe0b56e, Block: LOCK, 'Roof tray': SKIN, Strap: 0x2c2a28,
  Box: WOOD, 'Half box': DARK, 'Floor box': WOOL, 'Taper plate': DARK, 'Sill board': DARK, 'Wedge pair': LOCK, 'Ridge plate': 0xd9925a, Band: LOCK, 'Plate with six sides': WOOD, 'Plate with five sides': 0xe9d3a3, Tongue: DARK, 'Hook plate': LOCK, Lath: WOOD, 'Half lath': WOOD, 'Foot shoe': STONE, Slat: WOOD, Pole: 0xe0b56e, Belt: LOCK, 'Crown part': 0x8c5a3c, 'Sill, top plate': DARK, 'Neck frame': SKIN, 'Floor board': WOOL, Mattress: SKIN, 'Lying stick': WOOD, 'Seat board': SKIN,
  Plank: WOOD, 'Half plank': DARK, 'Cross stick': LOCK, Rafter: 0xe9d3a3, Rail: 0x8c5a3c, 'Roof sheet': SKIN, 'Rung plate': 0x8c5a3c, 'Knee plate': LOCK, 'Foot block': STONE, Board: WOOD, 'Foot board': DARK, 'Cross board': 0x8c5a3c, 'Bag of gravel': STONE, 'Leg plank': WOOD, Prop: LOCK, 'Rafter plank': 0xe9d3a3, Lid: WOOL, 'Foot box': WOOD,
  Sill: DARK, 'Borrowed rafter': SKIN, 'Brick from inside': WOOD, 'Brick from outside': DARK, 'Window brick': SKIN, 'Top beam': WOOL, Drum: WOOD, 'Wall lath': LOCK, Stringer: DARK, 'Tower plate': DARK, 'Tower lath': LOCK, Strut: 0x8c5a3c, 'Wall box': SKIN, Step: WOOL, 'Rail post': 0x8c5a3c, Deck: WOOL };
const V = (...a) => new T.Vector3(...a), cl = (e, [a, b]) => { const x = Math.min(1, Math.max(0, (e - a) / (b - a))); return x * x * (3 - 2 * x); };
// go: how far, [x, y, z], within `when`, or a way in steps: [[from, to, [x, y, z]], ...]
const steps = (go, when) => go && (Array.isArray(go[0]) ? go.map(([a, b, d]) => [V(...d), [a, b]]) : [[V(...go), when]]), walk = (p, way, e) => { if (way) for (const [d, w] of way) p.addScaledVector(d, cl(e, w)); return p; };
let list, things, counts, last, who = 0; // who: the number of the piece that is being drawn. Parts without a name belong to the piece before them
// size in meters: every size a piece is drawn in is written down, in centimeters, rounded up, longest first. tools/pieces.mjs makes the list of pieces from it
const note = (name, color, size) => { if (name) { who++; const c = last = (counts[name] ??= { n: 0, color, sizes: {} }); c.n++; if (size) { const k = size.map(v => Math.ceil(v * 100 - 0.05)).sort((a, b) => b - a).join(' × '); c.sizes[k] = (c.sizes[k] ?? 0) + 1; } } else if (last) last.parts = true; }, tint = (name, color) => NAMES[name] ?? color;
const push = (name, color, at, size, turn, go, when = [0, 1], whole) => { color = tint(name, color); note(name, color, whole?.size ?? size); list.push({ name, piece: who, color, at, size, turn, go: steps(go, when), whole }); };
// whole: { at, size } of a piece drawn from several boxes, for the checker. The other boxes have no name
export const box = (name, color, at, size, { ry = 0, rz = 0, rx = 0, go, when, whole } = {}) => push(name, color, V(...at), size, new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), go, when, whole);
// from a to b. w: across, level. d: the other way
export function stick(name, color, a, b, w, d, { go, when, up = [0, 1, 0] } = {}) {
  const x = V(...b).sub(V(...a)), L = x.length(); x.normalize();
  let z = V().crossVectors(x, V(...up)); if (z.length() < 1e-3) z = V(0, 0, 1); z.normalize();
  push(name, color, V(...a).add(V(...b)).multiplyScalar(0.5), [L, d, w], new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x, V().crossVectors(z, x), z)), go, when);
}
// one long piece bent along points P, drawn as short straight sticks
export function bent(name, color, P, w, d, o = {}) { note(name, tint(name, color)); for (let i = 0; i + 1 < P.length; i++) stick(null, tint(name, color), P[i], P[i + 1], w, d, o); }
// the longest edge of a flat piece, how far it reaches beside that edge, how thick it is
const across = (P, thick) => { const Q = P.map(p => V(...p)), E = Q.map((q, i) => Q[(i + 1) % Q.length].clone().sub(q)), i = E.reduce((b, e, k) => (e.length() > E[b].length() + 1e-6 ? k : b), 0), u = E[i].clone().normalize(); return [E[i].length(), Math.max(...Q.map(q => { const d = q.clone().sub(Q[i]); return d.addScaledVector(u, -d.dot(u)).length(); })), thick]; };
// a flat piece with corners P, any number, thick towards `out`
export function plate(name, color, P, thick, { go, when = [0, 1], out } = {}) {
  color = tint(name, color); note(name, color, P.length > 4 ? null : across(P, thick)); const mid = P.reduce((s, p) => s.add(V(...p)), V()).divideScalar(P.length), Q = P.map(p => V(...p).sub(mid).multiplyScalar(0.96)), n = out ? V(...out) : V().crossVectors(Q[1].clone().sub(Q[0]), Q[2].clone().sub(Q[0])).normalize(), v = [];
  const up = Q.map(q => q.clone().addScaledVector(n, thick / 2)), lo = Q.map(q => q.clone().addScaledVector(n, -thick / 2)), tri = (...t) => t.forEach(p => v.push(p.x * M, p.y * M, p.z * M));
  Q.forEach((_, i) => { const j = (i + 1) % Q.length; if (i && j) { tri(up[0], up[i], up[j]); tri(lo[0], lo[j], lo[i]); } tri(up[i], lo[i], lo[j]); tri(up[i], lo[j], up[j]); });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals();
  const m = new T.Mesh(g, new T.MeshLambertMaterial({ color, side: T.DoubleSide })); m.add(new T.LineSegments(edges(g, 20), line)); solid(name, m, mid, go, when);
}
export const turned = ([x, y, z], t) => (t ? [t[1] + x * Math.cos(t[0]) - z * Math.sin(t[0]), y, t[2] + x * Math.sin(t[0]) + z * Math.cos(t[0])] : [x, y, z]);
// a piece cut from boxes and flat prisms, in millimeters: [x0, x1, y0, y1, z0, z1], or { p: outline, axis, from, to } (see locks.js). The outline may have notches. turned: [angle, x, z], the prism is turned upright by it around 0 and then set to x, z. move(e): how far it has gone, { d, r, o }: along d, turned by r upright around o
export function shaped(name, color, solids, move, whole) {
  color = tint(name, color); note(name, color);
  solids.forEach((q, i) => {
    if (Array.isArray(q)) { const at = [0, 2, 4].map(k => (q[k] + q[k + 1]) / 2000), size = [0, 2, 4].map(k => (q[k + 1] - q[k]) / 1000); return void list.push({ name: i ? null : name, piece: who, color, at: V(...at), size, turn: new T.Quaternion(), move, whole: i ? undefined : whole }); }
    const put = ([a, b], t) => V(...turned(q.axis === 'z' ? [a, b, t] : q.axis === 'y' ? [a, t, b] : [t, b, a], q.turned)).divideScalar(1000), face = T.ShapeUtils.triangulateShape(q.p.map(c => new T.Vector2(...c)), []), lo = q.p.map(c => put(c, q.from)), up = q.p.map(c => put(c, q.to)), mid = [...lo, ...up].reduce((s, c) => s.add(c), V()).divideScalar(2 * lo.length), v = [], tri = (...t) => t.forEach(c => v.push(...c.clone().sub(mid).multiplyScalar(M).toArray()));
    for (const [a, b, c] of face) { tri(up[a], up[b], up[c]); tri(lo[a], lo[c], lo[b]); } lo.forEach((_, k) => { const j = (k + 1) % lo.length; tri(up[k], lo[k], lo[j]); tri(up[k], lo[j], up[j]); });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals();
    const m = new T.Mesh(g, new T.MeshLambertMaterial({ color, side: T.DoubleSide })); m.add(new T.LineSegments(edges(g, 20), line)); solid(i ? null : name, m, mid); things.at(-1).move = move;
  });
}
const UP = new T.Vector3(0, 1, 0), far = (p, turn, f) => { const o = V(f.o[0], 0, f.o[1]); p.sub(o).applyAxisAngle(UP, f.r).add(o).add(V(...f.d)); return new T.Quaternion().setFromAxisAngle(UP, f.r).multiply(turn); };
function solid(name, m, at, go, when = [0, 1]) { m.position.copy(at).multiplyScalar(M); G.add(m); if (name) { m.geometry.computeBoundingBox(); const p = m.geometry.attributes.position, i = m.geometry.type === 'TubeGeometry' ? Math.floor(p.count / 2) : -1; m.userData.spots = [{ name, at: i < 0 ? [0, 0, 0] : [p.getX(i), p.getY(i), p.getZ(i)], away: [0, 0, 0], r: 6 }]; } m.userData.piece = { name, piece: who }; things.push({ m, at: at.clone(), go: steps(go, when) }); }
// a thin sheet bent into flat parts, each with its corners
export function sheet(name, color, parts, thick, { go, when = [0, 1] } = {}) {
  color = tint(name, color); note(name, color); const all = parts.flat(), mid = all.reduce((s, p) => s.add(V(...p)), V()).divideScalar(all.length), v = [], tri = (...t) => t.forEach(p => v.push(p.x * M, p.y * M, p.z * M));
  for (const q of parts) { const P = q.map(p => V(...p).sub(mid)); for (let i = 1; i + 1 < P.length; i++) tri(P[0], P[i], P[i + 1]); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); g.userData.parts = parts.map(q => q.map(p => V(...p).sub(mid).multiplyScalar(M).toArray())); g.userData.thick = thick * 1000;
  const m = new T.Mesh(g, new T.MeshLambertMaterial({ color, side: T.DoubleSide })); m.add(new T.LineSegments(edges(g, 50), line)); solid(name, m, mid, go, when);
}
export function band(name, points, r = 0.02, { go, when, closed = false, color = LOCK } = {}) { color = tint(name, color); note(name, color); solid(name, new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p => V(...p).multiplyScalar(M)), closed, 'centripetal'), points.length * 4, r * M, 8, closed), mat(color)), V(), go, when); }
// [x, z, height, where the slider takes the floor they stand on]
export const people = (...P) => P.forEach(([x, z, y = 0, go]) => { for (const m of person(x * M, z * M, y * M)) if (go) things.push({ m, at: m.position.clone().divideScalar(M), go: steps(go, [0, 1]) }); });
// a view for the stage. look: [from which side, how high], in degrees. draw: builds the sketch
export const sketch = (id, name, text, draw, { kind = 'flex', slide, look = [35, 18], near = 0.93, close, aim, built } = {}) => { // close: under 1 the camera steps nearer than needed for the box around everything. aim: looks higher, in parts of the picture
  const view = { id, name, text, kind, near, close, aim, built, slide: slide && [slide], counts: {},
    cam: from(look),
    build() {
      list = []; things = []; counts = {}; draw(); view.counts = counts;
      const all = list, own = things, by = {}, unit = new T.BoxGeometry(1, 1, 1), box = unit.computeBoundingBox(), rim = edges(unit), m4 = new T.Matrix4(), p = V(), s = V();
      for (const q of all) (by[q.color] ??= []).push(q);
      const mesh = Object.entries(by).map(([c, l]) => { const m = new T.InstancedMesh(unit, mat(+c), l.length); m.frustumCulled = false; m.userData.of = l; G.add(m, outlines(m, rim, line)); return [m, l]; });
      const spots = [], seen = {}; for (const q of all) if (q.name && (seen[q.name] = (seen[q.name] ?? 0) + 1) % Math.ceil(counts[q.name].n / 30) === 0) spots.push(q.spot = { name: q.name, at: [0, 0, 0], away: [0, 0, 0], r: 2 + Math.min(...q.size) * M });
      let now = null; const set = e => {
        if (!slide) e = 0; if (e === now) return; now = e;
        const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
        for (const [m, l] of mesh) { l.forEach((q, i) => { walk(p.copy(q.at), q.go, e); const turn = q.move ? far(p, q.turn, q.move(e)) : q.turn; m4.compose(p.multiplyScalar(M), turn, s.set(...q.size.map(v => v * M - 0.02))); m.setMatrixAt(i, m4); if (q.spot) { q.spot.at = [p.x, p.y, p.z]; q.spot.of = [m, i]; }
          const E = m4.elements; for (let k = 0; k < 3; k++) { const r = (Math.abs(E[k]) + Math.abs(E[k + 4]) + Math.abs(E[k + 8])) / 2, c = E[k + 12]; if (c - r < lo[k]) lo[k] = c - r; if (c + r > hi[k]) hi[k] = c + r; } }); m.instanceMatrix.needsUpdate = true; m.boundingSphere = null; }
        for (const [m] of mesh) m.boundingBox = new T.Box3(new T.Vector3(...lo), new T.Vector3(...hi)); // the stage frames the picture by this
        for (const o of own) { walk(o.m.position.copy(o.at), o.go, e); if (o.move) o.m.quaternion.copy(far(o.m.position, new T.Quaternion(), o.move(e))); o.m.position.multiplyScalar(M); }
      };
      if (mesh.length) mesh[0][0].userData.spots = spots; set(0);
      const b = mesh[0]?.[0].boundingBox, wide = b ? Math.max(...[b.min, b.max].flatMap(v => [Math.abs(v.x), Math.abs(v.z)])) * 1.4 / 4000 : 1; ground(0).scale.setScalar(Math.max(1, wide)); return set;
    } };
  return view;
};
