// One piece of a set as a small drawing to turn. The big drawings and these take the same shapes where a set has exact ones
// draw: solids in cm, an outline p with holes, pushed from `from` to `to`: in 'z' (outline x, y), 'y' (outline x, z) or 'x' (outline z, y). slant: the far end is smaller by this much on every side. Or a function that gives ready shapes in mm: { geo, list }, see hive/scene.js
import { T } from './base.js';
import { join, slab, view } from './cut.js';
const mm = r => r.map(p => p.map(v => v * 10));
const slanted = (R, a, b, by) => { const g = slab(R, a, b), P = g.attributes.position, m = [0, 1].map(i => (Math.min(...R[0].map(p => p[i])) + Math.max(...R[0].map(p => p[i]))) / 2); for (let i = 0; i < P.count; i++) if (P.getZ(i) > (a + b) / 2) P.setXY(i, P.getX(i) - Math.sign(P.getX(i) - m[0]) * by, P.getY(i) - Math.sign(P.getY(i) - m[1]) * by); g.computeVertexNormals(); return g; };
const shape = draw => join(draw.map(s => { const R = [s.p, ...(s.holes ?? [])].map(mm), a = (s.from ?? 0) * 10, b = s.to * 10; if (s.slant) return slanted(R, a, b, s.slant * 10).rotateX(-Math.PI / 2); return s.in === 'z' ? slab(R, a, b) : s.in === 'x' ? slab(R.map(r => r.map(([z, y]) => [-z, y])), a, b).rotateY(Math.PI / 2) : slab(R.map(r => r.map(([x, z]) => [x, -z])), a, b).rotateX(-Math.PI / 2); }));
const made = piece => { if (typeof piece.draw === 'function') return piece.draw(); const by = new Map(); for (const s of piece.draw) { const c = s.color ?? piece.color; by.set(c, [...(by.get(c) ?? []), s]); }
  const geo = {}, list = [...by].map(([c, l], i) => ((geo[i] = shape(l)), { shape: i, color: c, base: new T.Matrix4() })); return { geo, list }; };
// length, height and depth in cm, longest first, as drawn while the piece is closed
export function box(piece) { const { geo, list } = made(piece), b = new T.Box3(); for (const q of list) b.union(new T.Box3().setFromBufferAttribute(geo[q.shape].attributes.position).applyMatrix4(q.base)); return b.getSize(new T.Vector3()).toArray().map(v => v / 10).sort((x, y) => y - x); }
export const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const pieceView = piece => view(slug(piece.name), piece.name, '', () => made(piece), { floor: false, look: piece.look ?? [32, 26], slide: piece.slide, near: 0.95 });
