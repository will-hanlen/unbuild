// A finished drawing that is put together section by section: each section comes straight down from above the picture, the lowest first. Nothing below it has to move, and tools/through.mjs looks at the ways like at all others
import { G, T, UNIT } from './base.js';
// section(piece): the number of the section a piece belongs to, or null for what stands there from the beginning. piece: { name, low, mid }, millimeters
export const assemble = (view, id, section, { label = 'Build it' } = {}) => ({ ...view, id, slide: [label, 1], built: [1], frame: 'end', get counts() { return view.counts; }, build() {
  view.build()?.(0); G.updateMatrixWorld(true); const own = [], all = new T.Box3(), one = new T.Matrix4(), box = new T.Box3(), mid = new T.Vector3();
  for (const m of G.children) { if (!m.isMesh || m.userData.ground) continue; const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox();
    for (let i = 0; i < (m.isInstancedMesh ? m.count : 1); i++) { if (m.isInstancedMesh) m.getMatrixAt(i, one); else one.copy(m.matrixWorld); box.copy(g.boundingBox).applyMatrix4(one); all.union(box); const q = m.isInstancedMesh ? m.userData.of[i] : m.userData.piece, s = section({ name: q?.name ?? q?.shape, low: box.min.y * UNIT, mid: box.getCenter(mid).clone().multiplyScalar(UNIT) }); if (s !== null) own.push({ m, i, s, y: one.elements[13] }); } }
  const order = [...new Set(own.map(p => p.s))].sort((a, b) => a - b), n = order.length, high = all.getSize(mid).length() * 0.9, LONG = 1.6; for (const p of own) p.n = order.indexOf(p.s);
  // a section starts when the one before it has gone most of its way
  return e => { for (const { m, i, n: k, y } of own) { const x = Math.max(0, Math.min(1, (e * (n - 1 + LONG) - k) / LONG)), up = y + high * (1 - x) ** 2; if (m.isInstancedMesh) m.instanceMatrix.array[i * 16 + 13] = up; else m.position.y = up; if (m.isInstancedMesh) m.instanceMatrix.needsUpdate = true; } };
} });
