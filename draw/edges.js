// The lines along the edges of a shape, as T.EdgesGeometry finds them, but with numbers in place of texts: several times faster.
import * as T from '../lib/three.js';
export function edges(geometry, angle = 1) {
  const P = geometry.attributes.position.array, I = geometry.index?.array, n = I ? I.length : P.length / 3, limit = Math.cos((angle * Math.PI) / 180);
  // every place gets a number: a table with open places
  const size = 1 << Math.ceil(Math.log2(Math.max(8, (P.length / 3) * 2))), table = new Int32Array(size).fill(-1), R = new Float64Array(P.length), id = new Int32Array(P.length / 3);
  for (let i = 0; i < P.length; i++) R[i] = Math.round(P[i] * 1e4) + 0;
  for (let v = 0, k = 0; v < id.length; v++, k += 3) {
    let h = (Math.imul(R[k] | 0, 73856093) ^ Math.imul(R[k + 1] | 0, 19349663) ^ Math.imul(R[k + 2] | 0, 83492791)) >>> 0; h = (h ^ (h >>> 15)) & (size - 1);
    for (;;) { const o = table[h]; if (o < 0) { table[h] = id[v] = v; break; } if (R[o * 3] === R[k] && R[o * 3 + 1] === R[k + 1] && R[o * 3 + 2] === R[k + 2]) { id[v] = o; break; } h = (h + 1) & (size - 1); }
  }
  const N = new Float64Array(n), open = new Map(), many = id.length, out = [], push = (a, b) => out.push(P[a * 3], P[a * 3 + 1], P[a * 3 + 2], P[b * 3], P[b * 3 + 1], P[b * 3 + 2]);
  for (let i = 0; i < n; i += 3) {
    const t = I ? [I[i], I[i + 1], I[i + 2]] : [i, i + 1, i + 2], [a, b, c] = t, q = [id[a], id[b], id[c]]; if (q[0] === q[1] || q[1] === q[2] || q[2] === q[0]) continue;
    const ux = P[c * 3] - P[b * 3], uy = P[c * 3 + 1] - P[b * 3 + 1], uz = P[c * 3 + 2] - P[b * 3 + 2], wx = P[a * 3] - P[b * 3], wy = P[a * 3 + 1] - P[b * 3 + 1], wz = P[a * 3 + 2] - P[b * 3 + 2];
    let x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx; const l = Math.sqrt(x * x + y * y + z * z); if (l > 0) { x /= l; y /= l; z /= l; } N[i] = x; N[i + 1] = y; N[i + 2] = z;
    for (let j = 0; j < 3; j++) { const e = (j + 1) % 3, back = q[e] * many + q[j], here = q[j] * many + q[e], o = open.get(back);
      if (o) { if (x * N[o.i] + y * N[o.i + 1] + z * N[o.i + 2] <= limit) push(t[j], t[e]); open.set(back, null); } else if (!open.has(here)) open.set(here, { a: t[j], b: t[e], i }); }
  }
  for (const o of open.values()) if (o) push(o.a, o.b);
  return new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(out, 3));
}
// the lines of one shape, drawn wherever a crowd of copies has it. The graphics chip moves them along with the copies
let ink;
export function outlines(crowd, geometry, line) { const L = new T.LineSegments(geometry, (ink ??= line.clone())); L.isInstancedMesh = true; L.count = crowd.count; L.instanceMatrix = crowd.instanceMatrix; L.instanceColor = L.morphTexture = null; L.frustumCulled = false; return L; }
