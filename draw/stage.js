// Puts drawings on the screen. One graphics chip draws them all, one after the other, and each picture is copied to the canvas of its place on the page
import { T, begin } from './base.js';
import { choose, write } from './labels.js';
let r, scene, sun, wait; const MISSED = new Set(); const cam = new T.PerspectiveCamera(32, 1, 4, 9000), v = new T.Vector3(), READY = new Map(), KEEP = 14;
function start() {
  r = new T.WebGLRenderer({ antialias: true, powerPreference: 'low-power' }); r.debug.checkShaderErrors = false; r.setPixelRatio(1);
  r.domElement.addEventListener('webglcontextrestored', later);
  scene = new T.Scene(); scene.background = new T.Color(0x143b4d); sun = new T.DirectionalLight(0xffffff, 2.4); scene.add(new T.HemisphereLight(0xffffff, 0x8f8a80, 2), sun, sun.target);
}
// a phone may take the graphics chip away. Pictures already on the page stay, the others are drawn when it is back, or with a new start
function later() { clearTimeout(wait); wait = setTimeout(() => { if (!MISSED.size) return; if (r.getContext().isContextLost()) { r.domElement.removeEventListener('webglcontextrestored', later); r.dispose(); r = null; } const l = [...MISSED]; MISSED.clear(); for (const p of l) if (p.canvas.isConnected) p.draw(); }, r.getContext().isContextLost() ? 1500 : 0); }
// the shapes of a view, built once and kept for a while
function shapes(view) {
  let q = READY.get(view); if (q) { READY.delete(view); READY.set(view, q); return q; }
  const G = begin(), tick = view.build() ?? (() => {}); q = { G, tick, e: null }; READY.set(view, q);
  if (READY.size > KEEP) { const [old, { G: gone }] = READY.entries().next().value; READY.delete(old); gone.traverse(m => { m.geometry?.dispose(); m.dispose?.(); }); }
  return q;
}
export const forget = view => READY.delete(view);
// the corners of all pieces, without the ground: what has to be in the picture
function corners(G) {
  const out = [], one = new T.Matrix4(), all = new T.Matrix4(); G.updateMatrixWorld(true);
  G.traverse(m => { if (!m.isMesh || m.userData.ground) return; const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox(); const { min, max } = g.boundingBox;
    for (let n = 0; n < (m.isInstancedMesh ? m.count : 1); n++) { all.copy(m.matrixWorld); if (m.isInstancedMesh) (m.getMatrixAt(n, one), all.multiply(one)); for (let i = 0; i < 8; i++) out.push(v.set(i & 1 ? max.x : min.x, i & 2 ? max.y : min.y, i & 4 ? max.z : min.z).applyMatrix4(all).toArray()); } });
  return out;
}
// the nearest place to stand and the point to look at, so that all corners are seen. to: from which side, a: width of the picture for each height
function stand(P, to, right, up, tan, a) {
  const Q = P.map(p => [right, up, to].map(d => p[0] * d.x + p[1] * d.y + p[2] * d.z)), c = [0, 1, 2].map(k => { let lo = Infinity, hi = -Infinity; for (const q of Q) { lo = Math.min(lo, q[k]); hi = Math.max(hi, q[k]); } return (lo + hi) / 2; }); let far = 0;
  for (let n = 0; n < 6; n++) { far = 0; for (const q of Q) far = Math.max(far, q[2] - c[2] + Math.max(Math.abs(q[1] - c[1]) / tan, Math.abs(q[0] - c[0]) / tan / a));
    for (const k of [0, 1]) { let lo = Infinity, hi = -Infinity; for (const q of Q) { const s = (q[k] - c[k]) / (far - q[2] + c[2]); lo = Math.min(lo, s); hi = Math.max(hi, s); } c[k] += ((lo + hi) / 2) * far; } }
  let size = 0; for (const q of Q) size = Math.max(size, Math.hypot(q[0] - c[0], q[1] - c[1], q[2] - c[2]));
  return { far, size, mid: new T.Vector3().addScaledVector(right, c[0]).addScaledVector(up, c[1]).addScaledVector(to, c[2]) };
}
// the same for the way of the camera (draw/tour.js): far enough away for all of it. The point to look at lies on the line the camera goes around
function along(tour, P, first, tan, a) {
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity]; for (const p of P) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], p[k]); hi[k] = Math.max(hi[k], p[k]); }
  const x = (lo[0] + hi[0]) / 2, z = (lo[2] + hi[2]) / 2, N = 48, Q = [], step = (hi[1] - lo[1]) / N || 1, far = new Float64Array(N); for (const p of P) { const i = Math.min(N - 1, Math.floor((p[1] - lo[1]) / step)); far[i] = Math.max(far[i], Math.hypot(p[0] - x, p[2] - z)); }
  if (tour.all) far.forEach((r, i) => { if (r) for (let t = 0; t < 24; t++) for (const y of [i, i + 1]) Q.push([x + r * Math.cos((t * Math.PI) / 12), lo[1] + y * step, z + r * Math.sin((t * Math.PI) / 12)]); });
  else for (let i = 0; i < 12; i++) { const g = (-tour(i / 12)[0] * Math.PI) / 180, c = Math.cos(g), s = Math.sin(g); for (const p of P) Q.push([x + (p[0] - x) * c + (p[2] - z) * s, p[1], z - (p[0] - x) * s + (p[2] - z) * c]); }
  // seen from the lowest and from the highest place of the way
  const [A, B] = [0, tour.up].map(d => { const h = Math.min(1.5, Math.asin(first.y) + (d * Math.PI) / 180), flat = Math.hypot(first.x, first.z), to = new T.Vector3((first.x / flat) * Math.cos(h), Math.sin(h), (first.z / flat) * Math.cos(h)), right = new T.Vector3(to.z, 0, -to.x).normalize(), s = stand(Q, to, right, new T.Vector3().crossVectors(to, right), tan, a), k = ((s.mid.x - x) * to.x + (s.mid.z - z) * to.z) / Math.cos(h) ** 2; s.mid.addScaledVector(to, -k); s.far += k; return s; });
  return { far: Math.max(A.far, B.far), size: Math.max(A.size, B.size), mid: A.mid.lerp(B.mid, 0.5) };
}
// A picture of a view on a canvas, that can be turned. t: how far the camera is on its way. wide: 0 fits the first look, 1 fits the whole way
export class Picture {
  constructor(view, canvas) { Object.assign(this, { view, canvas, e: view.slide?.[1] ?? 0, t: 0, wide: 0, labels: !!view.labels }); this.home(); }
  // the camera goes on. In the first part of its way it also moves back
  go(t) { this.t = t; this.wide = Math.max(this.wide, Math.min(1, t * 10)); }
  home() { Object.assign(this, { t: 0, wide: 0, round: 0, over: 0, zoom: 1, move: [0, 0], names: null }); }
  // where the camera stands: far enough away to see all of it. The frame grows with the slider
  look(w, h) {
    const { view } = this, q = shapes(view);
    const s = new T.Spherical().setFromVector3(v.set(...view.cam).normalize()), first = v.clone(), tan = Math.tan((cam.fov * Math.PI) / 360), right = new T.Vector3(first.z, 0, -first.x).normalize(), up = new T.Vector3().crossVectors(first, right);
    if (q.shape !== w / h) { q.shape = w / h; q.fit = (view.frame === 'end' ? [1] : view.slide ? [0, 1] : [0]).map(e => { q.tick(e); q.e = e; const P = corners(q.G); return [stand(P, first, right, up, tan, w / h), view.tour ? along(view.tour, P, first, tan, w / h) : null]; }); }
    const mix = (a, b, t) => ({ mid: a.mid.clone().lerp(b.mid, t), size: a.size + (b.size - a.size) * t, far: a.far + (b.far - a.far) * t }), [A, B = A] = q.fit.map(([a, b]) => (b ? mix(a, b, this.wide) : a)), { mid, size, far: near } = mix(A, B, this.e), far = (near * (this.labels ? 1.35 : 1.12)) / this.zoom; const [side, high] = view.tour?.(this.t) ?? [0, 0]; s.theta += this.round + (side * Math.PI) / 180; s.phi = Math.max(0.05, Math.min(1.55, s.phi + this.over - (high * Math.PI) / 180));
    const to = v.setFromSpherical(s).clone(); right.set(to.z, 0, -to.x).normalize(); up.crossVectors(to, right);
    mid.addScaledVector(right, this.move[0] * far * tan * 2).addScaledVector(up, this.move[1] * far * tan * 2);
    cam.aspect = w / h; cam.near = Math.max(0.2, Math.min(4, size / 10)); cam.updateProjectionMatrix(); cam.position.copy(mid).addScaledVector(to, far); cam.lookAt(mid);
    sun.target.position.copy(mid); sun.position.copy(mid).add(v.set(70, 130, 110).applyAxisAngle(new T.Vector3(0, 1, 0), Math.atan2(first.x, first.z) - 0.5)); // over the left shoulder of the first view
    return q;
  }
  // settled: names are chosen again, which takes a moment, so not while turning
  // size: [width, height] in pixels, for a picture that is not on the page
  draw(settled = true, size) {
    if (!r) start(); const { canvas } = this, w = size?.[0] ?? canvas.clientWidth, h = size?.[1] ?? canvas.clientHeight; if (!w || !h) return; if (r.getContext().isContextLost()) { MISSED.add(this); return later(); }
    const k = size ? 1 : Math.min(devicePixelRatio, w < 500 ? 2 : 1.5), // a small picture on a phone may be sharper
      W = Math.round(w * k), H = Math.round(h * k);
    const q = this.look(w, h), S = r.domElement; if (S.width < W || S.height < H) r.setSize(Math.max(S.width, W), Math.max(S.height, H), false);
    if (q.e !== this.e) { q.tick(this.e); q.e = this.e; }
    r.setViewport(0, 0, W, H); r.setScissor(0, 0, W, H); r.setScissorTest(true); scene.add(q.G); r.render(scene, cam); scene.remove(q.G);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; } const x = canvas.getContext('2d'); x.drawImage(S, 0, S.height - H, W, H, 0, 0, W, H);
    this.q = q; if (!this.labels) return; if (settled || !this.names) this.names = choose(q.G, cam);
    if (q.at !== this.e) { q.at = this.e; q.P = corners(q.G); } // the same while it is only turned
    const at = p => (v.set(...p).project(cam), [((v.x + 1) / 2) * w, ((1 - v.y) / 2) * h]), X = q.P.map(p => at(p)[0]).reduce(([a, b], x) => [Math.min(a, x), Math.max(b, x)], [Infinity, -Infinity]);
    x.save(); x.scale(k, k); write(x, this.names.map(n => { const [a, b] = at(n.at); return { x: a, y: b, text: n.name }; }), w - (this.inset ?? 0), h, X); x.restore();
  }
  // which mesh, and which copy of it, lies under a point of the canvas
  pick(px, py) { const { clientWidth: w, clientHeight: h } = this.canvas; const { G } = this.look(w, h); cam.updateMatrixWorld(); const ray = new T.Raycaster(); ray.setFromCamera(new T.Vector2((px / w) * 2 - 1, 1 - (py / h) * 2), cam); const all = []; G.traverse(m => m.isMesh && !m.userData.ground && all.push(m)); return ray.intersectObjects(all, false)[0]; }
}
