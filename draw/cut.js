// Draws a view from flat pieces cut to an outline: each shape once, all its copies together, so hundreds are light. Millimeters here
import { T, G, UNIT, from, ground, line, mat } from './base.js';
import { edges, outlines } from './edges.js';
const K = 1 / UNIT;
const shape = ([a, ...holes]) => { const s = new T.Shape(a.map(p => new T.Vector2(...p))); s.holes = holes.map(h => new T.Path(h.map(p => new T.Vector2(...p)))); return s; };
// userData.solids: from which corner on, and how many, one of the solids that were joined. userData.cells: which corners lie over which, so that tools/through.mjs knows the solid between them, whatever is done to the corners afterwards
export const slab = (rings, z0, z1) => { const g = new T.ExtrudeGeometry(shape(rings), { depth: z1 - z0, bevelEnabled: false }).translate(0, 0, z0), n = g.groups[0].count / 6, f = Array.from({ length: n }, (_, i) => 3 * i); g.userData.cells = [{ from: 0, count: g.attributes.position.count, lo: f.map(i => [i, i + 1, i + 2]), hi: f.map(i => [3 * n + i + 2, 3 * n + i + 1, 3 * n + i]) }]; return g; };
export const join = L => { const g = new T.BufferGeometry(); for (const n of ['position', 'normal']) { const A = L.map(x => (x.index ? x.toNonIndexed() : x).attributes[n].array), b = new Float32Array(A.reduce((t, a) => t + a.length, 0)); let o = 0; for (const a of A) { b.set(a, o); o += a.length; } g.setAttribute(n, new T.BufferAttribute(b, 3)); } let at = 0; g.userData.solids = []; g.userData.cells = L.flatMap(x => { const o = at, n = (x.index ?? x.attributes.position).count; g.userData.solids.push(...(x.userData.solids ?? [[0, n]]).map(([a, b]) => [a + o, b])); at += (x.index ?? x.attributes.position).count; return (x.userData.cells ?? []).map(c => ({ ...c, from: c.from + o })); }); return g; };
// parts(): { geo: shapes by name, list: [{ shape, name, color, base: Matrix4, move(e): Vector3, or a Matrix4 where it also turns }] }. fresh: the shapes themselves change with the slider. built: where on the slider the drawing shows a finished building, [0] if not said: tools/through.mjs lets nothing run through anything else in between
// on: measure how far the picture reaches, for the stage. A program that only asks where the pieces are switches it off
export const REACH = { on: true };
export const view = (id, name, text, parts, { slide, look = [40, 24], near = 0.9, kind = 'flex', start = 0, floor = true, fresh, built } = {}) => {
  const v = { id, name, text, kind, near, fresh, built, slide: slide && [slide, start], cam: from(look), counts: {}, build() {
    if (floor) ground(0);
    let made = []; const own = G; // G is always the drawing begun last, and by the time this one is moved that may be another
    const make = e => {
      const { geo, list } = parts(e), by = {}, C = (v.counts = {}), whole = new T.Box3(); for (const g of made) (own.remove(g), g.geometry.dispose()); made = [];
      list.forEach((q, i) => { if (fresh) q.id ??= i; }); for (const q of list) { (by[q.shape + q.color] ??= []).push(q); if (q.name) (C[q.name] ??= { n: 0, color: q.color }).n++; }
      const sets = Object.values(by).map(l => { const g = geo[l[0].shape].clone(), m = new T.InstancedMesh(g, mat(l[0].color), l.length), rim = edges(g, 25), L = outlines(m, rim, line); m.frustumCulled = false; m.userData.of = l; m.userData.shape = geo[l[0].shape]; own.add(m, L); made.push(m, L); g.computeBoundingBox();
        // the points that may stick out furthest: all of a simple shape, else the corners of the box around it
        const a = rim.attributes.position.array, b = g.boundingBox.clone(), far = a.length * l.length < 60000 ? a : [b.min.x, b.max.x].flatMap(x => [b.min.y, b.max.y].flatMap(y => [b.min.z, b.max.z].flatMap(z => [x, y, z]))); return { m, l, far, mid: b.getCenter(new T.Vector3()) }; });
      const seen = {}, spots = []; for (const q of list) if (q.name && (seen[q.name] = (seen[q.name] ?? 0) + 1) % Math.ceil(C[q.name].n / 30) === 0) spots.push((q.spot = { name: q.name, at: [0, 0, 0], away: [0, 0, 0], r: 3 }));
      const m4 = new T.Matrix4(), step = new T.Matrix4(), size = new T.Matrix4().makeScale(K, K, K), p = new T.Vector3(); let now = null;
      const put = t => { if (t === now) return; now = t; whole.makeEmpty();
        for (const { m, l, far, mid } of sets) { l.forEach((q, i) => { m4.copy(q.base); if (q.move) { const d = q.move(t); m4.premultiply(d.isMatrix4 ? d : step.makeTranslation(d.x, d.y, d.z)); } m4.premultiply(size); m.setMatrixAt(i, m4); if (q.spot) q.spot.of = [m, i]; if (REACH.on) for (let j = 0; j < far.length; j += 3) whole.expandByPoint(p.set(far[j], far[j + 1], far[j + 2]).applyMatrix4(m4)); if (q.spot) q.spot.at = p.copy(mid).applyMatrix4(m4).toArray(); }); m.instanceMatrix.needsUpdate = true; m.boundingBox = whole; m.boundingSphere = null; } };                  // the stage frames the picture by this
      if (sets.length) sets[0].m.userData.spots = spots; return put;
    };
    let put = make(start); put(start);
    return e => { if (fresh) put = make(e); put(slide ? e : 0); };
  } };
  return v;
};
export const lift = (x, y, z) => new T.Vector3(x, y, z);
