// Six shapes that pulling makes, calculated and then photographed. For the wall Pulled tight of the moodboard. Each takes under a minute:
//   node tools/dream.mjs out/rings.jpg 1200 300 'tools/tension/shapes.js?rings'      or: wire, tent, net, wool, tree
// The page says in one line how well the shape is in balance. Centimeters; x to the right, y up, z towards the one who looks
import * as T from '../../lib/three.js';
import { matte, photo } from '../dream/light.js';
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, R = (a, b) => a + (b - a) * rnd(), V = (x, y, z) => new T.Vector3(x, y, z), TAU = 2 * Math.PI, range = (n, f) => Array.from({ length: n }, (_, i) => f(i));

// ---- calculating
// A soap film pulls equally in all directions, so it is as small as its edge allows. Each point moves to where its triangles pull it equally from all sides, again and again (Pinkall and Polthier 1993). Returns the largest pull left, as a share of the film's own
function film(P, faces, fixed, rounds = 60) {
  const cot = (a, b, c) => { const u = b.clone().sub(a), v = c.clone().sub(a); return u.dot(v) / Math.max(1e-9, u.cross(v).length()); }; let left = 0;
  for (let r = 0; r <= rounds; r++) {
    const near = P.map(() => new Map()), add = (i, j, w) => { near[i].set(j, (near[i].get(j) ?? 0) + w); near[j].set(i, (near[j].get(i) ?? 0) + w); };
    for (const [a, b, c] of faces) { add(b, c, cot(P[a], P[b], P[c]) / 2); add(c, a, cot(P[b], P[c], P[a]) / 2); add(a, b, cot(P[c], P[a], P[b]) / 2); }
    left = 0; P.forEach((p, i) => { if (fixed[i]) return; const f = V(0, 0, 0); let all = 0; for (const [j, w] of near[i]) { f.addScaledVector(P[j], w).addScaledVector(p, -w); all += Math.abs(w) * p.distanceTo(P[j]); } left = Math.max(left, f.length() / all); }); if (r === rounds) break;
    for (let k = 0; k < 60; k++) P.forEach((p, i) => { if (fixed[i]) return; const m = V(0, 0, 0); let sum = 0; for (const [j, w0] of near[i]) { const w = Math.max(w0, 1e-4); m.addScaledVector(P[j], w); sum += w; } p.lerp(m.divideScalar(sum), 1.6); });
  }
  return left;
}
// A net of cords: every knot goes to where its cords and its load are in balance. A cord of strength q pulls with q for each centimeter of its length (Schek 1974). Returns the largest force left at a knot
function balance(P, cords, fixed, load = 0, rounds = 6000) {
  const near = P.map(() => []); for (const [a, b, q] of cords) { near[a].push([b, q]); near[b].push([a, q]); } let left = 0;
  for (let r = 0; r <= rounds; r++) { left = 0; P.forEach((p, i) => { if (fixed[i] || !near[i].length) return; let s = 0; const m = V(0, -load, 0); for (const [j, q] of near[i]) { m.addScaledVector(P[j], q); s += q; } m.divideScalar(s); left = Math.max(left, m.distanceTo(p) * s); p.lerp(m, 1.85); }); if (left < 1e-7) break; }
  return left;
}

// ---- making things to look at
const geometry = (p, faces) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p.flatMap(v => [v.x, v.y, v.z]), 3)); g.setIndex(faces.flat()); g.computeVertexNormals(); return g; };
// a round stick or cord through points, thick(t) wide, t from 0 to 1
const cord = (points, thick, around = 10) => { const n = points.length, r = typeof thick === 'function' ? thick : () => thick, p = [], f = []; let side = V(0.31, 0.12, 0.94);
  points.forEach((q, i) => { const along = points[Math.min(n - 1, i + 1)].clone().sub(points[Math.max(0, i - 1)]).normalize(); side = side.clone().addScaledVector(along, -side.dot(along)).normalize(); const up = along.clone().cross(side); for (let k = 0; k < around; k++) { const a = (k / around) * TAU, w = r(i / (n - 1)); p.push(q.clone().addScaledVector(side, Math.cos(a) * w).addScaledVector(up, Math.sin(a) * w)); } });
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < around; k++) { const a = i * around + k, b = i * around + ((k + 1) % around); f.push([a, b, a + around], [b, b + around, a + around]); } for (const [o, d] of [[0, 1], [(n - 1) * around, -1]]) for (let k = 1; k < around - 1; k++) f.push(d > 0 ? [o, o + k + 1, o + k] : [o, o + k, o + k + 1]); return geometry(p, f); };
const loop = (f, n) => range(n + 1, i => f((i / n) * TAU)), smooth = (l, n) => new T.CatmullRomCurve3(l, false, 'centripetal').getPoints(n);
// colors that are never quite even: wood with its grain, plaster, linen
const paper = (draw, w = 1024, h = 1024) => { const c = new OffscreenCanvas(w, h), x = c.getContext('2d'); draw(x, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t; };
const spots = (color, dark, n, big) => paper((x, w, h) => { x.fillStyle = color; x.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const a = R(0, w), b = R(0, h), r = big * R(0.2, 1), g = x.createRadialGradient(a, b, 0, a, b, r); g.addColorStop(0, rnd() < 0.5 ? dark : 'rgba(255,250,235,.02)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(a - r, b - r, 2 * r, 2 * r); } });
const grain = (color, dark) => paper((x, w, h) => { x.fillStyle = color; x.fillRect(0, 0, w, h); for (let i = 0; i < 520; i++) { x.strokeStyle = dark; x.globalAlpha = R(0.03, 0.2); x.lineWidth = R(0.5, 3); const y = R(0, h), a = R(2, 14), s = R(0, 6); x.beginPath(); for (let k = 0; k <= w; k += 32) x.lineTo(k, y + a * Math.sin((k / w) * TAU + s)); x.stroke(); } });

// the film itself: nearly clear. It mirrors a bright window, and its thickness colors the light. It is thinner at the top, because the water in it sinks
const soap = (low, high) => new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, uniforms: { low: { value: low }, high: { value: high } },
  vertexShader: 'varying vec3 at, n; void main() { at = position; n = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `varying vec3 at, n; uniform float low, high;
    float pane(vec3 d, vec3 c, float w, float h) { vec3 s = normalize(cross(vec3(0., 1., 0.), c)), u = cross(c, s); float f = dot(d, c); vec2 q = vec2(dot(d, s), dot(d, u)) / max(f, .01); vec2 e = smoothstep(vec2(w, h) * 1.12, vec2(w, h) * .9, abs(q)); float bar = smoothstep(.012, .035, abs(q.x)) * smoothstep(.012, .035, abs(q.y - h * .25)); return f > 0. ? e.x * e.y * bar : 0.; }
    void main() { vec3 e = normalize(cameraPosition - at), m = normalize(n); if (dot(m, e) < 0.) m = -m; float c = dot(m, e), ci = sqrt(1. - (1. - c * c) / 1.77), t = clamp((at.y - low) / (high - low), 0., 1.);
      float thick = mix(760., 190., pow(t, .8)) + 34. * sin(at.x * .5 + at.y * .9 + 1.3 * sin(at.z * .6)) + 16. * sin(at.x * 1.7 - at.y * .6 + at.z * 1.1);
      vec3 wave = vec3(610., 545., 460.), s = sin(6.28318 * 1.33 * thick * ci / wave), glint = s * s * (.075 + .92 * pow(1. - c, 4.)); vec3 r = reflect(-e, m);
      glint = mix(vec3(dot(glint, vec3(.33))), glint, .62); vec3 room = vec3(.62, .5, .38) * (.5 + .5 * smoothstep(-.5, 1., r.y)) + vec3(1., .93, .8) * (15. * pane(r, normalize(vec3(-.75, .5, .55)), .38, .52) + 5. * pane(r, normalize(vec3(.9, .3, -.35)), .3, .5));
      gl_FragColor = vec4(room * glint * 1.5, .05 + .3 * pow(1. - c, 3.)); }` });

const scenes = {
  // two rings, and the film between them. The waist is not drawn: it is where the pull around and the pull along are equal
  rings({ add, wood }) {
    const n = 96, m = 48, r = 9, h = 11, y0 = 5, P = [], F = [], fixed = []; for (let j = 0; j <= m; j++) for (let i = 0; i < n; i++) { const a = (i / n) * TAU; P.push(V(Math.cos(a) * r, y0 + (h * j) / m, Math.sin(a) * r)); fixed.push(j === 0 || j === m); if (j < m) { const a = j * n + i, b = j * n + ((i + 1) % n); F.push([a, a + n, b], [b, a + n, b + n]); } }
    const left = film(P, F, fixed); let c = 8; for (let k = 0; k < 200; k++) c = 0.5 * c + 0.5 * (r / Math.cosh(h / 2 / c)); const off = Math.max(...P.map(p => Math.abs(Math.hypot(p.x, p.z) - c * Math.cosh((p.y - y0 - h / 2) / c))));
    add(geometry(P, F), soap(y0, y0 + h)); for (const y of [y0, y0 + h]) add(cord(loop(a => V(Math.cos(a) * r, y, Math.sin(a) * r), 160), 0.17, 12), 'brass');
    add(cord([V(-13, 0, -3), V(-13, 21, -3)], 0.32), 'brass'); for (const y of [y0, y0 + h]) add(cord([V(-13, y, -3), V(-8.55, y, -2.8)], 0.15), 'brass'); wood(V(-1.5, 0.5, -0.5), 31, 1, 23);
    return { said: `waist ${(2 * c).toFixed(2)} of ${2 * r} cm, at most ${(off * 10).toFixed(3)} mm from the exact catenoid, pull left ${left.toExponential(1)}`, eye: V(7, 19, 60), look: V(-1.9, 9.8, 0), shape: 1.04, fov: 25, table: 'oak' };
  },
  // one bent wire, one film
  wire({ add, wood }) {
    const n = 144, m = 40, edge = a => V(Math.cos(a) * 9.5, 13.5 + 5.2 * Math.cos(3 * a + 0.5), Math.sin(a) * 9.5), P = [V(0, 13.5, 0)], F = [], fixed = [false]; for (let j = 1; j <= m; j++) for (let i = 0; i < n; i++) { const e = edge((i / n) * TAU), k = j / m; P.push(V(e.x * k, 13.5 + (e.y - 13.5) * k, e.z * k)); fixed.push(j === m); const q = (j, i) => 1 + (j - 1) * n + (i % n); if (j === 1) F.push([0, q(1, i + 1), q(1, i)]); else F.push([q(j - 1, i), q(j - 1, i + 1), q(j, i)], [q(j - 1, i + 1), q(j, i + 1), q(j, i)]); }
    const left = film(P, F, fixed); add(geometry(P, F), soap(8, 19)); add(cord(loop(edge, 240), 0.17, 12), 'brass'); const low = edge((Math.PI - 0.5) / 3); add(cord([V(low.x, 0, low.z), low], 0.17), 'brass'); add(new T.CylinderGeometry(4.2, 4.4, 1.1, 64).translate(low.x, 0.55, low.z), 'wood');
    return { said: `pull left ${left.toExponential(1)}`, eye: V(-8, 27, 50), look: V(0.2, 10.4, 0), shape: 1.12, fov: 28, table: 'oak' };
  },
  // a net with high and low points. Its edge is a stronger cord, and every knot is in balance
  tent({ add }) {
    const n = 45, m = 31, at = (i, j) => j * n + i, P = [], fixed = [], C = []; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { P.push(V(i - 22, 5, j - 15)); fixed.push(false); }
    const pins = [[0, 0, -26, 0.4, -17], [22, 0, -1, 0.4, -21], [44, 0, 25, 0.4, -18], [0, 30, -25, 0.4, 16], [16, 30, -8, 0.4, 19], [30, 30, 9, 0.4, 19.5], [44, 30, 26, 0.4, 15], [0, 15, -28, 3.6, -1], [44, 14, 29, 3.2, -2]], masts = [[12, 12, -10.5, 15.5, -3.5], [30, 17, 9, 12, 2.5], [37, 7, 16, 9, -8]]; for (const [i, j, x, y, z] of pins) { P[at(i, j)].set(x, y, z); fixed[at(i, j)] = true; }
    // a mast does not touch the net in one point, it holds a ring
    const ring = new Set(); for (const [i, j, x, y, z] of masts) for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const k = at(i + a, j + b), t = Math.atan2(b, a); P[k].set(x + (a || b ? Math.cos(t) * 0.8 : 0), y, z + (a || b ? Math.sin(t) * 0.8 : 0)); fixed[k] = true; ring.add(k); }
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { if (i < n - 1) C.push([at(i, j), at(i + 1, j), j === 0 || j === m - 1 ? 9 : 1]); if (j < m - 1) C.push([at(i, j), at(i, j + 1), i === 0 || i === n - 1 ? 9 : 1]); }
    const left = balance(P, C, fixed); for (const [a, b, q] of C) if (!ring.has(a) || !ring.has(b)) add(cord([P[a], P[b]], q > 1 ? 0.13 : 0.055, 6), q > 1 ? 'rope' : 'thread');
    for (const [, , x, y, z] of masts) { add(cord([V(x * 0.97, 0, z), V(x, y + 0.9, z)], t => 0.17 + 0.16 * Math.sin(Math.PI * Math.min(1, t + 0.08)), 14), 'wood'); add(cord(loop(a => V(x + Math.cos(a) * 0.8, y, z + Math.sin(a) * 0.8), 40), 0.12), 'brass'); }
    for (const [, , x, y, z] of pins) { if (y > 1) { add(cord([V(x * 0.97, 0, z), V(x, y + 0.4, z)], 0.2, 12), 'wood'); add(cord([V(x, y, z), V(x * 1.17, 0.1, z * 1.1)], 0.08), 'rope'); } else add(cord([V(x * 0.995, 0.9, z * 0.99), V(x * 1.01, -0.4, z * 1.02)], 0.24, 10), 'wood'); }
    return { said: `${P.length} knots, force left ${left.toExponential(1)}`, eye: V(-19, 31, 76), look: V(0, 4.2, 0), shape: 1.72, fov: 27.5, table: 'oak' };
  },
  // a net that hangs from four corners by its own weight, and below it the same shape turned over. What only pulled above only presses below
  net({ add, wood }) {
    const n = 21, at = (i, j) => j * n + i, P = [], fixed = [], C = [], a = 9.6; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { P.push(V((i / (n - 1) * 2 - 1) * a, 24, (j / (n - 1) * 2 - 1) * a)); fixed.push((i === 0 || i === n - 1) && (j === 0 || j === n - 1)); if (i < n - 1) C.push([at(i, j), at(i + 1, j), j === 0 || j === n - 1 ? 7 : 1]); if (j < n - 1) C.push([at(i, j), at(i, j + 1), i === 0 || i === n - 1 ? 7 : 1]); }
    const left = balance(P, C, fixed, 0.115), turned = P.map(p => V(p.x, 24.9 - p.y, p.z)); for (const [i, j, q] of C) add(cord([P[i], P[j]], q > 1 ? 0.085 : 0.05, 6), 'thread'); P.forEach((p, i) => { if (!fixed[i]) add(new T.SphereGeometry(0.15, 12, 8).translate(p.x, p.y - 0.12, p.z), 'brass'); });
    const line = (i, j, di, dj) => range(n, k => turned[at(i + di * k, j + dj * k)]); for (let k = 0; k < n; k++) for (const l of [line(0, k, 1, 0), line(k, 0, 0, 1)]) add(cord(smooth(l, 80), k % (n - 1) ? 0.115 : 0.24, 8), 'wood');
    for (const x of [-a, a]) for (const z of [-a, a]) { wood(V(x, 0.45, z), 1.5, 0.9, 1.5); add(cord([V(x * 1.13, 0, z * 1.13), V(x * 1.13, 24.6, z * 1.13)], 0.3, 14), 'wood'); add(cord([V(x, 24, z), V(x * 1.13, 24.35, z * 1.13)], 0.08), 'thread'); }
    for (const s of [-1, 1]) { add(cord([V(-11.6, 24.4, s * 10.85), V(11.6, 24.4, s * 10.85)], 0.27, 14), 'wood'); add(cord([V(s * 10.85, 24.4, -11.6), V(s * 10.85, 24.4, 11.6)], 0.27, 14), 'wood'); }
    return { said: `sags ${(24 - Math.min(...P.map(p => p.y))).toFixed(1)} cm, force left ${left.toExponential(1)}`, eye: V(-25, 21, 76), look: V(0.2, 11.6, 0), shape: 0.9, fov: 25, table: 'clay' };
  },
  // threads with a little slack, stretched across a ring and dipped into water. Wet threads stick where they come close, so many paths become few, and each way is only a little longer than the straight one
  wool({ add }) {
    const N = 66, M = 72, r = 14, thick = 0.14, reach = 1.5, L = [], ends = range(N, i => { const a = ((i + R(-0.2, 0.2)) / N) * TAU, b = a + Math.PI + R(-1.15, 1.15); return [a, b]; }); for (const [a, b] of ends) { const p = V(Math.cos(a) * r, 0, Math.sin(a) * r), q = V(Math.cos(b) * r, 0, Math.sin(b) * r); L.push(range(M, k => p.clone().lerp(q, k / (M - 1)).add(V(k && k < M - 1 ? R(-0.01, 0.01) : 0, 0, k && k < M - 1 ? R(-0.01, 0.01) : 0)))); }
    const rest = L.map(l => (l[0].distanceTo(l[M - 1]) * 1.07) / (M - 1)), move = L.map(l => l.map(() => V(0, 0, 0)));
    for (let step = 0; step < 900; step++) {
      const cells = new Map(); L.forEach((l, i) => l.forEach((p, k) => { const c = Math.floor(p.x / reach) * 1000 + Math.floor(p.z / reach); (cells.get(c) ?? cells.set(c, []).get(c)).push([p, i, k]); }));
      L.forEach((l, i) => { for (let k = 1; k < M - 1; k++) { const p = l[k], f = move[i][k].multiplyScalar(0.5), cx = Math.floor(p.x / reach), cz = Math.floor(p.z / reach); let sx = 0, sz = 0, s = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const [q, j] of cells.get((cx + a) * 1000 + cz + b) ?? []) { if (j === i) continue; const dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz) + 1e-6; if (d > reach) continue; const w = d < thick ? -(thick - d) * 1.6 : 0.042 * (1 - d / reach); sx += (dx / d) * w; sz += (dz / d) * w; s++; } if (s) { f.x += sx / Math.sqrt(s + 3); f.z += sz / Math.sqrt(s + 3); } } for (let k = 1; k < M - 1; k++) l[k].addScaledVector(move[i][k], 0.35); });
      for (let r = 0; r < 20; r++) L.forEach((l, i) => { for (let k = 0; k < M - 1; k++) { const a = l[k], b = l[k + 1], d = a.distanceTo(b), e = ((d - rest[i]) / d) * (d > rest[i] ? 0.5 : 0.02), u = b.clone().sub(a).multiplyScalar(e); if (k) a.add(u); if (k < M - 2) b.sub(u); } });
    }
    const way = l => l.slice(1).reduce((s, p, k) => s + p.distanceTo(l[k]), 0), longer = Math.max(...L.map(l => way(l) / l[0].distanceTo(l[M - 1]))); const WOOL = ['wool', 'wool', 'wool', 'wool2', 'wool3'];
    L.forEach((l, i) => { const q = smooth(l.map((p, k) => V(p.x, 1.2 + 0.07 * Math.sin(i * 2.4 + k * 0.23), p.z)), 260), c = WOOL[i % 5]; for (const s of [0, 1]) add(cord(q.map((p, k) => p.clone().add(V(Math.cos(k * 0.55 + s * Math.PI) * 0.05, Math.sin(k * 0.55 + s * Math.PI) * 0.05, Math.sin(k * 0.55 + s * Math.PI) * 0.05))), 0.062, 6), c); for (let k = 0; k < 90; k++) { const p = q[Math.floor(R(2, 258))], d = V(R(-1, 1), R(-0.4, 1), R(-1, 1)).multiplyScalar(R(0.12, 0.34)); add(cord([p, p.clone().addScaledVector(d, 0.6), p.clone().add(d).add(V(R(-0.08, 0.08), 0, R(-0.08, 0.08)))], 0.008, 3), c); } });
    add(cord(loop(a => V(Math.cos(a) * (r + 0.25), 1.1, Math.sin(a) * (r + 0.25)), 200), 0.42, 16), 'wood'); for (const [a, b] of ends) for (const t of [a, b]) add(cord(loop(u => V(Math.cos(t) * (r + 0.25 + Math.cos(u) * 0.47), 1.1 + Math.sin(u) * 0.47, Math.sin(t) * (r + 0.25 + Math.cos(u) * 0.47)), 20), 0.07, 6), 'wool');
    return { said: `${N} threads, the longest way ${Math.round(longer * 100 - 100)}% longer than straight`, eye: V(0, 66, 17), look: V(0, 0, 0.2), shape: 1.06, fov: 27.5, table: 'plaster' };
  },
  // columns that branch so that every stem is only pressed, never bent. How high each fork stands is chosen; where it stands follows from the balance of all that rests on it
  tree({ add, wood }) {
    const G = 8, top = 19, load = []; for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) load.push(V((i - 3.5) * 4.3 + R(-0.8, 0.8), top, (j - 3.5) * 2.9 + R(-0.5, 0.5)));
    const trunks = [[0, 3, 0, 5], [3, 8, 0, 4], [0, 4, 5, 8], [4, 8, 4, 8], [3, 4, 4, 5]], used = new Set(); let worst = 0, stems = 0;
    // a stem that carries n points of the roof presses down with n. Sideways it presses with n times its slope, and at each fork these must cancel out
    for (const [i0, i1, j0, j1] of trunks.slice(0, 4)) { const mine = []; for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) if (!used.has(j * G + i) && i >= i0 && i < i1 + (i1 === 3 ? 1 : 0) && j >= j0 && j < j1 + (j1 === 4 || j1 === 5 ? 1 : 0)) { used.add(j * G + i); mine.push(load[j * G + i]); }
      const split = (l, depth) => { if (l.length === 1) return { at: l[0], n: 1, up: [] }; const wx = Math.max(...l.map(p => p.x)) - Math.min(...l.map(p => p.x)), wz = Math.max(...l.map(p => p.z)) - Math.min(...l.map(p => p.z)), k = wx > wz ? 'x' : 'z', s = [...l].sort((a, b) => a[k] - b[k]), h = Math.ceil(s.length / 2), up = l.length <= 3 ? l.map(p => ({ at: p, n: 1, up: [] })) : [split(s.slice(0, h), depth + 1), split(s.slice(h), depth + 1)]; return { at: V(0, [8.2, 11.6, 14.2, 16.3][Math.min(3, depth)] + R(-0.5, 0.5), 0), n: l.length, up }; };
      const root = split(mine, 0), forks = [], walk = (f, down) => { f.down = down; if (f.up.length) forks.push(f); f.up.forEach(u => walk(u, f)); }; walk(root, null); for (let r = 0; r < 4000; r++) { worst = 0; for (const f of forks) { let x = 0, z = 0, s = 0; for (const [o, n] of [...f.up.map(u => [u, u.n]), ...(f.down ? [[f.down, f.n]] : [])]) { const w = n / Math.abs(o.at.y - f.at.y); x += o.at.x * w; z += o.at.z * w; s += w; } worst = Math.max(worst, Math.hypot(x / s - f.at.x, z / s - f.at.z) * s); f.at.x = x / s; f.at.z = z / s; } }
      const w = n => 0.125 * Math.sqrt(n), stem = (a, b, n, foot) => { stems++; add(cord([a, b], t => w(n) * (foot ? 1.25 - 0.25 * Math.min(1, t * 3) : 1), 18), 'wood'); add(new T.SphereGeometry(w(n) * 1.02, 20, 14).translate(b.x, b.y, b.z), 'wood'); }; stem(V(root.at.x, 0, root.at.z), root.at, root.n, true); for (const f of forks) for (const u of f.up) stem(f.at, u.at, u.n); }
    // the roof is a grid of laths, so that light falls through
    for (let i = 0; i < 25; i++) wood(V(-18 + i * 1.5, top + 0.75, 0), 0.34, 0.5, 25.4); for (let j = 0; j < 17; j++) wood(V(0, top + 0.28, -12 + j * 1.5), 37, 0.5, 0.34);
    return { said: `${stems} stems, ${used.size} points held, force left ${worst.toExponential(1)}`, eye: V(-19, 9.5, 74), look: V(0, 10.2, 0), shape: 1.72, fov: 22.5, table: 'plaster' };
  },
};

const made = which => { const things = [], add = (g, m) => things.push([g, m]), wood = (c, x, y, z) => add(new T.BoxGeometry(x, y, z).translate(c.x, c.y, c.z), 'wood'); return { ...scenes[which]({ add, wood }), things }; };
export function picture(canvas, w, passes) {
  const which = new URL(import.meta.url).search.slice(1) || 'rings', S = new T.Scene(), { said, eye, look, shape, fov, table, things } = made(which), dark = table === 'oak', wall = new T.Color({ oak: 0x33291f, clay: 0xa08c78, plaster: 0xddd5c6 }[table]), mist = { color: wall, reach: [0, 0, 30, 120] }; S.background = wall;
  const oak = grain('#c4a47c', '#6d4a2c'), M = { wood: matte(mist, { map: oak }), brass: matte(mist, { color: 0xb08443 }), thread: matte(mist, { color: 0xf6f0e2 }), rope: matte(mist, { color: 0xe6d9bf }), wool: matte(mist, { color: 0x9c3f2c }), wool2: matte(mist, { color: 0xb86a44 }), wool3: matte(mist, { color: 0x7f3128 }) };
  for (const [g, m] of things) { if (!g.attributes.uv) { const p = g.attributes.position, uv = []; for (let i = 0; i < p.count; i++) uv.push((p.getX(i) + p.getY(i) * 1.3) * 0.05, (p.getZ(i) + p.getX(i) * 0.1 + p.getY(i) * 0.07) * 0.21); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); } const o = new T.Mesh(g, typeof m === 'string' ? M[m] : m); o.castShadow = o.receiveShadow = typeof m === 'string'; o.frustumCulled = false; S.add(o); }
  canvas.width = w; canvas.height = Math.round(w / shape);
  // the table: one large sheet, warm and a little uneven, that fades into the wall behind it
  const cloth = dark ? grain('#4d3a2b', '#1b110a') : spots(table === 'clay' ? '#b09a84' : '#e4dccd', 'rgba(110,85,60,.012)', 2600, 70); cloth.repeat.set(6, 9); const floor = new T.Mesh(new T.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), matte(mist, { map: cloth })); floor.receiveShadow = true; S.add(floor);
  S.add(new T.HemisphereLight(0x000000, table === 'plaster' ? 0xe0cfb8 : 0x9a836a, 0.7)); // what the table throws back
  const cam = new T.PerspectiveCamera(fov, shape, 1, 600), far = eye.distanceTo(look); let k = 0; cam.position.copy(eye); cam.lookAt(look); cam.updateMatrixWorld();
  // a lens is not a point: what lies before or behind the middle is a little soft
  const right = V(1, 0, 0).applyQuaternion(cam.quaternion), up = V(0, 1, 0).applyQuaternion(cam.quaternion), set = cam.setViewOffset; cam.up.copy(up); cam.setViewOffset = function (...a) { set.apply(this, a); const t = k * 2.39996, r = far * 0.0065 * Math.sqrt((k++ % 97) / 97); this.position.copy(eye).addScaledVector(right, Math.cos(t) * r).addScaledVector(up, Math.sin(t) * r); this.lookAt(look); this.updateMatrixWorld(); };
  photo(canvas, S, cam, { target: look.toArray(), passes, sun: { from: [-0.75, 0.85, 0.42], color: 0xffedd2, power: 2.5, wide: 0.09 }, sky: { color: 0xf1efea, low: 0xd8c8b2, power: dark ? 1 : 1.5 }, span: 42, at: [0, 8, 0] }); return `${which}: ${said}`;
}
