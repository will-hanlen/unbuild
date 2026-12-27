// Names on a drawing: one for each kind of piece, at the nearest piece of that kind which is not hidden
import { T } from './base.js';
import { place } from './place.js';
const v = new T.Vector3(), put = new T.Matrix4(), ray = new T.Raycaster();
const where = (s, mesh) => { if (!s.of) return new T.Vector3(...s.at).applyMatrix4(mesh.matrixWorld); return new T.Vector3(...s.at); };
export function choose(G, cam) {
  const by = new Map(), solid = [], out = []; G.updateMatrixWorld(true); cam.updateMatrixWorld();
  G.traverse(m => { if (!m.isMesh) return; if (!m.userData.ground) solid.push(m);
    for (const s of m.userData.spots ?? []) { const at = where(s, m), far = at.distanceTo(cam.position); v.copy(at).project(cam); if (Math.abs(v.x) > 0.97 || Math.abs(v.y) > 0.97 || v.z > 1) continue; by.set(s.name, [...(by.get(s.name) ?? []), { s, at, far }]); } });
  for (const [name, l] of by) {
    // try the middle of a piece, then places towards its corners, and put the dot where the piece itself is seen
    for (const { s, at, far } of l.sort((p, q) => p.far - q.far).slice(0, 8)) {
      let to = null; const [mesh, n] = s.of ?? [], tries = [at];
      if (mesh) { mesh.getMatrixAt(n, put); const b = mesh.geometry.boundingBox ?? (mesh.geometry.computeBoundingBox(), mesh.geometry.boundingBox); for (const i of [0.2, 0.8]) for (const j of [0.2, 0.8]) for (const k of [0.2, 0.8]) tries.push(new T.Vector3(i, j, k).multiply(b.getSize(v)).add(b.min).applyMatrix4(put)); }
      for (const p of tries) { ray.set(cam.position, p.clone().sub(cam.position).normalize()); const hit = ray.intersectObjects(solid, false)[0]; if (mesh ? hit?.object === mesh && hit.instanceId === n : !hit || hit.distance > far - 3) { to = hit?.point ?? p; break; } }
      if (to) { out.push({ name, at: to.toArray() }); break; }
    }
  }
  return out;
}
const FONT = "px 'Avenir Next', 'Segoe UI', Ubuntu, sans-serif";
// points: [{ x, y, text }] in pixels. wide: how far the drawing reaches, left and right
export function write(x, points, w, h, wide) {
  const size = w < 700 ? 11 : 13; x.font = `600 ${size}${FONT}`; x.textBaseline = 'middle'; x.lineJoin = 'round';
  const all = place(points, w, h, wide, size, t => x.measureText(t).width);
  for (const d of all) { x.strokeStyle = 'rgba(255, 255, 255, .7)'; x.lineWidth = 0.75; x.beginPath(); x.moveTo(d.X + (d.side ? -3 : 3), d.Y); x.lineTo(d.x, d.y); x.stroke(); x.fillStyle = '#fff'; x.beginPath(); x.arc(d.x, d.y, 1.75, 0, 7); x.fill(); }
  for (const d of all) { x.textAlign = d.side ? 'left' : 'right'; x.strokeStyle = 'rgba(16, 37, 46, .85)'; x.lineWidth = 3; x.strokeText(d.text, d.X, d.Y); x.fillStyle = '#fff'; x.fillText(d.text, d.X, d.Y); }
}
