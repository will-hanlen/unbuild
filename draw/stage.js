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
// the corners of all pieces, without the ground: what has to be in the picture. x, y, z one after the other: there are up to a hundred thousand, so plain numbers and no objects
function corners(G) {
  const all = [], one = new T.Matrix4(); G.updateMatrixWorld(true); let n = 0;
  G.traverse(m => { if (!m.isMesh || m.userData.ground) return; const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox(); all.push(m); n += m.isInstancedMesh ? m.count : 1; }); const out = new Float64Array(n * 24); let o = 0;
  for (const m of all) { const { min, max } = m.geometry.boundingBox; for (let i = 0; i < (m.isInstancedMesh ? m.count : 1); i++) { if (m.isInstancedMesh) (m.getMatrixAt(i, one), one.premultiply(m.matrixWorld)); else one.copy(m.matrixWorld); const E = one.elements;
    for (let c = 0; c < 8; c++) { const x = c & 1 ? max.x : min.x, y = c & 2 ? max.y : min.y, z = c & 4 ? max.z : min.z; for (let k = 0; k < 3; k++) out[o++] = E[k] * x + E[k + 4] * y + E[k + 8] * z + E[k + 12]; } } }
  return out;
}
// the nearest place to stand and the point to look at, so that all corners are seen. to: from which side, a: width of the picture for each height
function stand(P, to, right, up, tan, a) {
  const Q = new Float64Array(P.length), lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity], D = [right, up, to]; for (let k = 0; k < 3; k++) { const { x, y, z } = D[k]; for (let i = 0; i < P.length; i += 3) { const s = (Q[i + k] = P[i] * x + P[i + 1] * y + P[i + 2] * z); if (s < lo[k]) lo[k] = s; if (s > hi[k]) hi[k] = s; } }
  const c = lo.map((v, k) => (v + hi[k]) / 2); let far = 0, size = 0;
  for (let n = 0; n < 6; n++) { const [x, y, z] = c; far = 0; for (let i = 0; i < Q.length; i += 3) { const s = Q[i + 2] - z + Math.max(Math.abs(Q[i + 1] - y) / tan, Math.abs(Q[i] - x) / tan / a); if (s > far) far = s; }
    for (let k = 0; k < 2; k++) { let l = Infinity, h = -Infinity; for (let i = 0; i < Q.length; i += 3) { const s = (Q[i + k] - c[k]) / (far - Q[i + 2] + z); if (s < l) l = s; if (s > h) h = s; } c[k] += ((l + h) / 2) * far; } }
  for (let i = 0; i < Q.length; i += 3) size = Math.max(size, (Q[i] - c[0]) ** 2 + (Q[i + 1] - c[1]) ** 2 + (Q[i + 2] - c[2]) ** 2);
  return { far, size: Math.sqrt(size), mid: new T.Vector3().addScaledVector(right, c[0]).addScaledVector(up, c[1]).addScaledVector(to, c[2]) };
}
// the same for the way of the camera (draw/tour.js): far enough away for all of it. The point to look at lies on the line the camera goes around
function along(tour, P, first, tan, a) {
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity]; P.forEach((v, i) => { const k = i % 3; if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v; });
  const x = (lo[0] + hi[0]) / 2, z = (lo[2] + hi[2]) / 2, N = 48, step = (hi[1] - lo[1]) / N || 1, turns = tour.all ? 24 : 12; const Q = [];
  if (tour.all) { const far = new Float64Array(N); for (let i = 0; i < P.length; i += 3) { const n = Math.min(N - 1, Math.floor((P[i + 1] - lo[1]) / step)); far[n] = Math.max(far[n], Math.hypot(P[i] - x, P[i + 2] - z)); }
    far.forEach((r, i) => { if (r) for (let t = 0; t < turns; t++) for (const y of [i, i + 1]) Q.push(x + r * Math.cos((t * Math.PI) / 12), lo[1] + y * step, z + r * Math.sin((t * Math.PI) / 12)); }); }
  else { // of each layer only the points that lie furthest out, on 24 sides: enough for every turn, to within a hundredth
    const best = new Set(); for (let d = 0; d < 24; d++) { const c = Math.cos((d * Math.PI) / 12), s = Math.sin((d * Math.PI) / 12), far = new Float64Array(N).fill(-Infinity), who = []; for (let i = 0; i < P.length; i += 3) { const n = Math.min(N - 1, Math.floor((P[i + 1] - lo[1]) / step)), r = P[i] * c + P[i + 2] * s; if (r > far[n]) { far[n] = r; who[n] = i; } } for (const i of who) if (i !== undefined) best.add(i); }
    for (let i = 0; i < turns; i++) { const g = (-tour(i / turns)[0] * Math.PI) / 180, c = Math.cos(g), s = Math.sin(g); for (const j of best) { const u = P[j] - x, w = P[j + 2] - z; Q.push(x + u * c + w * s, P[j + 1], z - u * s + w * c); } } }
  // seen from the lowest and from the highest place of the way
  const [A, B] = [0, tour.up].map(d => { const h = Math.min(1.5, Math.asin(first.y) + (d * Math.PI) / 180), flat = Math.hypot(first.x, first.z), to = new T.Vector3((first.x / flat) * Math.cos(h), Math.sin(h), (first.z / flat) * Math.cos(h)), right = new T.Vector3(to.z, 0, -to.x).normalize(), s = stand(Q, to, right, new T.Vector3().crossVectors(to, right), tan, a), k = ((s.mid.x - x) * to.x + (s.mid.z - z) * to.z) / Math.cos(h) ** 2; s.mid.addScaledVector(to, -k); s.far += k; return s; });
  return { far: Math.max(A.far, B.far), size: Math.max(A.size, B.size), mid: A.mid.lerp(B.mid, 0.5) };
}
// Lines around pieces that are only a few points large in this picture would cover them, so they are left out: less to draw and easier to read. px: points for each unit of length
const lines = (G, px) => { for (const L of G.children) if (L.isLineSegments && L.isInstancedMesh) { if (!L.userData.size) { L.geometry.computeBoundingSphere(); const A = L.instanceMatrix.array; let s = 0; for (let i = 0; i < A.length; i += 16) for (let k = i; k < i + 12; k += 4) s = Math.max(s, A[k] ** 2 + A[k + 1] ** 2 + A[k + 2] ** 2); L.userData.size = 2 * L.geometry.boundingSphere.radius * Math.sqrt(s); } L.visible = L.userData.size * px > 6; } };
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
    if (q.shape !== w / h) { q.shape = w / h; q.fit = (view.frame === 'end' ? [1] : view.slide ? [0, 1] : [0]).map(e => { q.tick(e); q.e = e; const P = corners(q.G); return { P, a: stand(P, first, right, up, tan, w / h) }; }); }
    if (view.tour && this.wide) for (const f of q.fit) f.b ??= along(view.tour, f.P, first, tan, w / h); // the way of the camera is measured when the camera first goes on it
    const mix = (a, b, t) => ({ mid: a.mid.clone().lerp(b.mid, t), size: a.size + (b.size - a.size) * t, far: a.far + (b.far - a.far) * t }), [A, B = A] = q.fit.map(({ a, b }) => (b ? mix(a, b, this.wide) : a)), { mid, size, far: near } = mix(A, B, this.e), far = (near * (this.labels ? 1.35 : 1.12) * (view.close ?? 1)) / this.zoom; const [side, high] = view.tour?.(this.t) ?? [0, 0]; s.theta += this.round + (side * Math.PI) / 180; s.phi = Math.max(0.05, Math.min(1.55, s.phi + this.over - (high * Math.PI) / 180));
    const to = v.setFromSpherical(s).clone(); right.set(to.z, 0, -to.x).normalize(); up.crossVectors(to, right);
    if (view.aim) mid.addScaledVector(up, view.aim * far * tan * 2);
    mid.addScaledVector(right, this.move[0] * far * tan * 2).addScaledVector(up, this.move[1] * far * tan * 2);
    cam.aspect = w / h; cam.near = Math.max(0.2, Math.min(4, size / 10), far / 1500); cam.far = Math.max(9000, far * 2.5); cam.updateProjectionMatrix(); cam.position.copy(mid).addScaledVector(to, far); cam.lookAt(mid);
    sun.target.position.copy(mid); sun.position.copy(mid).add(v.set(70, 130, 110).applyAxisAngle(new T.Vector3(0, 1, 0), Math.atan2(first.x, first.z) - 0.5)); // over the left shoulder of the first view
    lines(q.G, h / (2 * far * tan)); return q;
  }
  build() { shapes(this.view); }
  // settled: it stands still. Then it is sharp and the names are chosen again. While it moves, fewer points are enough
  // size: [width, height] in pixels, for a picture that is not on the page
  draw(settled = true, size) {
    if (!r) start(); const { canvas } = this, w = size?.[0] ?? canvas.clientWidth, h = size?.[1] ?? canvas.clientHeight; if (!w || !h) return; if (r.getContext().isContextLost()) { MISSED.add(this); return later(); }
    const k = size ? 1 : Math.min(devicePixelRatio, (w < 500 ? 2 : 1.5) - (settled ? 0 : 0.5)), // a small picture on a phone may be sharper
      W = Math.round(w * k), H = Math.round(h * k);
    const q = this.look(w, h), S = r.domElement; if (S.width < W || S.height < H) r.setSize(Math.max(S.width, W), Math.max(S.height, H), false);
    if (q.e !== this.e) { q.tick(this.e); q.e = this.e; }
    r.setViewport(0, 0, W, H); r.setScissor(0, 0, W, H); r.setScissorTest(true); scene.add(q.G); r.render(scene, cam); scene.remove(q.G);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; } const x = canvas.getContext('2d'); x.drawImage(S, 0, S.height - H, W, H, 0, 0, W, H);
    this.q = q; if (!this.labels) return; if (settled || !this.names) this.names = choose(q.G, cam);
    if (q.at !== this.e) { q.at = this.e; q.P = corners(q.G); } // the same while it is only turned
    const at = p => (v.set(...p).project(cam), [((v.x + 1) / 2) * w, ((1 - v.y) / 2) * h]), X = [Infinity, -Infinity]; for (let i = 0; i < q.P.length; i += 3) { const x = at([q.P[i], q.P[i + 1], q.P[i + 2]])[0]; X[0] = Math.min(X[0], x); X[1] = Math.max(X[1], x); }
    x.save(); x.scale(k, k); write(x, this.names.map(n => { const [a, b] = at(n.at); return { x: a, y: b, text: n.name }; }), w - (this.inset ?? 0), h, X); x.restore();
  }
  // which mesh, and which copy of it, lies under a point of the canvas
  pick(px, py) { const { clientWidth: w, clientHeight: h } = this.canvas; const { G } = this.look(w, h); cam.updateMatrixWorld(); const ray = new T.Raycaster(); ray.setFromCamera(new T.Vector2((px / w) * 2 - 1, 1 - (py / h) * 2), cam); const all = []; G.traverse(m => m.isMesh && !m.userData.ground && all.push(m)); return ray.intersectObjects(all, false)[0]; }
}
