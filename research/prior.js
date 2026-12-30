// Drawings for memory/sources.md, by the word after `drawing:`. Simple drawings of the principle: no real building is copied, sizes are rough. Units: holes of 38 mm
import { T, G, bar, ground, line, mat, person } from '../draw/base.js';
import { edges } from '../draw/edges.js';

const OAK = 0xc99a5b, PINE = 0xe3c48f, DARK = 0x8a5a34, RED = 0xc94f2e, BLUE = 0x5b8fa8, CLOTH = 0xefe6d2, GREY = 0x8d979b;
const { sin, cos, PI, hypot } = Math, plus = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), cut = (e, a, b) => Math.min(1, Math.max(0, (e - a) / (b - a)));
let moving = [];
const own = (m, go, when = [0, 1]) => (go && moving.push([m, m.position.clone(), (Array.isArray(go[0]) ? go : [[...when, go]]).map(([a, b, d]) => [new T.Vector3(...d), a, b])]), m);
// go: how far it goes within `when`, or a way in steps: [[from, to, [x, y, z]], ...]
// a straight piece from a to b, w wide and d deep. go: where the slider moves it
function stick(a, b, w, d, c, go, when) {
  const flat = Math.abs(a[0] - b[0]) + Math.abs(a[2] - b[2]) < 1e-6; // an upright piece needs a hair of slant, or it has no sideways direction
  const m = bar({ from: a, to: flat ? plus(b, [1e-4, 0, 0]) : b, w, d, color: c });
  return own(m, go, when);
}
function shape(geometry, c, at = [0, 0, 0], go, when) {
  const m = new T.Mesh(geometry, mat(c));
  m.add(new T.LineSegments(edges(geometry, 20), line));
  m.position.set(...at);
  G.add(m);
  return own(m, go, when);
}
const block = (at, s, c, go, when) => shape(new T.BoxGeometry(...s), c, at, go, when),
  disc = (at, r, h, c, go, when) => shape(new T.CylinderGeometry(r, r, h, 40), c, at, go, when);
function plate(P, c, thick, go) {
  const mid = P.reduce((s, p) => plus(s, p, 1 / P.length), [0, 0, 0]), n = hypot(...mid), out = mid.map(v => v / n), N = P.length, v = [];
  const In = P.map(p => plus(plus(mid, plus(p, mid, -1), 0.95), out, -thick)), Out = P.map(p => plus(mid, plus(p, mid, -1), 0.96));
  const tri = (...t) => t.forEach(p => v.push(...p));
  for (let i = 0; i < N; i++) { const j = (i + 1) % N; if (i && j) { tri(Out[0], Out[i], Out[j]); tri(In[0], In[j], In[i]); } tri(Out[i], In[i], In[j]); tri(Out[i], In[j], Out[j]); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals();
  const m = shape(g, c, [0, 0, 0], go && out.map(k => k * go)); m.material = m.material.clone(); m.material.side = T.DoubleSide; return m;
}

function itakura() {
  const W = 72, H = 64;
  for (const [x, z] of [[0, 0], [W, 0], [0, W], [W, W]]) stick([x, 0, z], [x, H, z], 4, 4, OAK);
  for (const [a, b] of [[[0, 0], [W, 0]], [[W, 0], [W, W]], [[0, W], [0, 0]]]) {
    const at = (t, y) => [a[0] + (b[0] - a[0]) * t, y, a[1] + (b[1] - a[1]) * t];
    stick(at(0, 2), at(1, 2), 4, 4, OAK);
    for (let i = 0; i < 8; i++) stick(at(0.035, 7.6 + i * 7.2), at(0.965, 7.6 + i * 7.2), 1.2, 7, PINE, [0, 62, 0], [0.3 + (7 - i) * 0.07, 0.51 + (7 - i) * 0.07]);
    stick(at(-0.05, H + 2.2), at(1.05, H + 2.2), 4, 4.4, OAK, [0, 66, 0], [0, 0.3]);
  }
  person(36, 46);
}
function yurt() {
  const R = 58, H = 40, n = 44, turn = 2 * PI / n, on = (i, y, r = R) => [r * cos(i * turn), y, r * sin(i * turn)], door = i => ((i % n) + n) % n < 5;
  for (let i = 0; i < n; i++) for (const k of [1, -1]) {
    let last = on(i, 0, R + k * 0.4);
    for (let s = 1; s <= 4; s++) { const next = on(i + k * s, H * s / 4, R + k * 0.4); if (!door(i + k * s) && !door(i + k * (s - 1))) stick(last, next, 0.6, 1.2, k > 0 ? OAK : PINE); last = next; }
  }
  for (const y of [H - 3, H - 5]) for (let i = 0; i < n; i++) stick(on(i, y, R + 1.6), on(i + 1, y, R + 1.6), 0.4, 1.2, RED);
  for (const i of [0, 4]) stick(on(i, 0), on(i, H + 1), 2.4, 2.4, DARK);
  stick(on(0, H), on(4, H), 2.4, 2.4, DARK);
  for (let i = 0; i < n; i += 1) stick(on(i, H - 0.5), on(i, H + 26, 12), 0.9, 0.9, PINE, [[0.35, 0.7, [0, 26, 0]], [0.65, 1, on(i, 0, 12)]]);
  own(shape(new T.TorusGeometry(12, 1.3, 10, 44).rotateX(PI / 2), RED, [0, H + 26, 0]), [0, 52, 0], [0, 0.7]);
  person(20, 10);
}
// a football: 12 fives, 20 sixes, three plates at every corner
export function football(R) {
  const f = (1 + 5 ** 0.5) / 2, V = [], even = (a, b, c) => { for (const x of a ? [a, -a] : [0]) for (const y of b ? [b, -b] : [0]) for (const z of c ? [c, -c] : [0]) V.push([x, y, z], [y, z, x], [z, x, y]); };
  even(0, 1, 3 * f); even(1, 2 + f, 2 * f); even(f, 2, 2 * f + 1);
  const L = hypot(...V[0]), P = V.map(v => v.map(k => k / L * R)), faces = [], ico = [];
  for (const a of [1, -1]) for (const b of [f, -f]) ico.push([0, a, b], [a, b, 0], [b, 0, a]);
  const dir = [...ico]; // fives lie over the 12 corners of an icosahedron, sixes over its 20 faces
  for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) if ([[i, j], [j, k], [i, k]].every(([p, q]) => Math.abs(hypot(...plus(ico[p], ico[q], -1)) - 2) < 1e-6)) dir.push(plus(plus(ico[i], ico[j]), ico[k]));
  for (const d of dir) {
    const n = hypot(...d), u = d.map(k => k / n), h = P.map(p => p[0] * u[0] + p[1] * u[1] + p[2] * u[2]), top = Math.max(...h), F = P.filter((_, i) => top - h[i] < 1e-6 * R);
    const mid = F.reduce((s, p) => plus(s, p, 1 / F.length), [0, 0, 0]), a = plus(F[0], mid, -1), b = [u[1] * a[2] - u[2] * a[1], u[2] * a[0] - u[0] * a[2], u[0] * a[1] - u[1] * a[0]], ang = p => { const q = plus(p, mid, -1), dot = v => q[0] * v[0] + q[1] * v[1] + q[2] * v[2]; return Math.atan2(dot(b), dot(a)); };
    faces.push(F.sort((p, q) => ang(p) - ang(q)));
  }
  return faces;
}
function plates() {
  const R = 95, F = football(R), low = F.map(P => Math.min(...P.map(p => p[1]))), base = [...new Set(low.map(v => +v.toFixed(3)))].sort((a, b) => a - b).find(v => v > -0.45 * R);
  F.forEach((P, i) => { const mid = P.reduce((s, p) => plus(s, p, 1 / P.length), [0, 0, 0]); if (low[i] < base - 0.01 || (mid[2] > 60 && mid[1] < 30)) return; const m = plate(P, P.length === 5 ? RED : PINE, 5, 34); m.position.y -= base; moving.at(-1)[1].y -= base; });
  person(10, 30); person(-22, 20);
}
function weave() {
  const n = 8, R = 150, A = 0.92, at = (i, z, up = 0) => { const t = -A + 2 * A * i / n; return [(R + up) * sin(t), (R + up) * cos(t) - R * cos(A) + 4, z]; };
  for (let k = 0; k < 11; k++) { const z = -30 + k * 6, s = k % 2; for (let i = s; i < n; i += 2) if (i + 2 <= n) stick(at(i, z), at(i + 2, z), 4.4, 4.4, s ? OAK : PINE); if (s) { stick(at(0, z), at(1, z), 4.4, 4.4, OAK); stick(at(n - 1, z), at(n, z), 4.4, 4.4, OAK); } }
  for (let i = 1; i < n; i++) stick(at(i, -36, 4.6), at(i, 36, 4.6), 4, 4, RED);
  for (const i of [0, n]) block(plus(at(i, 0), [i ? 6 : -6, -2, 0]), [16, 12, 74], GREY);
  person(0, 8, R - R * cos(A) + 12); person(26, -10, R - R * cos(A) + 9.5);
}
function reciprocal() {
  const n = 12, R = 88, r = 24, H = 46;
  for (let i = 0; i < n; i++) {
    const t = i * 2 * PI / n, a = [R * cos(t), H, R * sin(t)], q = t + 1.75, b = [r * cos(q), H + 40, r * sin(q)];
    stick([a[0] * 0.94, 0, a[2] * 0.94], [a[0] * 0.94, H - 1, a[2] * 0.94], 4, 4, DARK);
    stick(a, plus(b, plus(b, a, -1), 0.06), 3.4, 3.4, i ? OAK : RED, i ? null : plus([0, 0, 0], plus(b, a, -1), -0.75));
    const u = (i + 1) * 2 * PI / n; stick([a[0] * 0.94, H - 2, a[2] * 0.94], [R * 0.94 * cos(u), H - 2, R * 0.94 * sin(u)], 3, 3, PINE);
  }
  person(0, 10); person(-30, 26);
}
// squares of beams, each turned by an eighth of a turn, its corners on the middles below. Posts, and a window to the sky
function lantern() {
  let c = 92, y = 62; for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) stick([x * c, 0, z * c], [x * c, y - 5, z * c], 9, 9, DARK);
  for (let n = 0; n < 4; n++) { const t = n * PI / 4, on = (u, v, h) => [u * cos(t) - v * sin(t), h, u * sin(t) + v * cos(t)], d = 10 - n, up = n ? [0, 16 * n, 0] : null; for (let k = 0; k < 4; k++) { const s = k % 2, e = k < 2 ? -c : c, w = c + d / 2; stick(s ? on(-w, e, y) : on(e, -w, y + d * 0.5), s ? on(w, e, y) : on(e, w, y + d * 0.5), d, d, [OAK, PINE, OAK, RED][n], up); } y += d * 1.5; c /= Math.SQRT2; }
  person(0, 10); person(-34, 30);
}
function lamella() {
  const n = 10, m = 9, R = 92, step = 26, at = (i, j) => { const t = PI * (0.04 + 0.92 * i / n); return [-R * cos(t), R * sin(t) - R * sin(PI * 0.04), j * step - m * step / 2]; };
  for (let i = 0; i < n; i++) for (let j = 0; j <= m; j++) for (const k of [1, -1]) if (!((i + j) % 2) && j + k >= 0 && j + k <= m) {
    const a = at(i, j), b = at(i + 1, j + k); stick(a, b, 1.4, 7, k > 0 ? OAK : PINE);
  }
  for (const i of [0, n]) stick(at(i, -0.3), at(i, m + 0.3), 5, 4, DARK);
  person(0, 60); person(24, 20); person(-30, -30);
}
function gridshell() {
  const W = 110, D = 80, f = (x, z) => { const u = x / W, v = z / D; return Math.max(0, 74 * (1 - u * u) * (1 - v * v) * (1 + 0.35 * cos(3 * u))); }, K = 17;
  for (let i = 1; i < K; i++) for (const k of [0, 1]) {
    const s = -1 + 2 * i / K, N = 26; let last = null;
    for (let q = 0; q <= N; q++) { const t = -1 + 2 * q / N, x = (k ? t : s) * W, z = (k ? s : t) * D, p = [x, f(x, z) + k * 1.2 + 0.6, z]; if (last) stick(last, p, 1.6, 1, k ? PINE : OAK); last = p; }
  }
  for (const s of [-1, 1]) { stick([-W, 1, s * D], [W, 1, s * D], 3, 2, DARK); stick([s * W, 1, -D], [s * W, 1, D], 3, 2, DARK); }
  person(10, 10); person(-24, 0);
}
function dome() {
  const R = 78, g = new T.IcosahedronGeometry(R, 2), p = g.attributes.position, seen = new Set(), V = i => [p.getX(i), p.getY(i), p.getZ(i)];
  for (let i = 0; i < p.count; i += 3) for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) { const A = V(i + a), B = V(i + b), k = [A, B].map(q => q.map(v => v.toFixed(1)).join()).sort().join('|'); if (seen.has(k) || Math.min(A[1], B[1]) < -8) continue; seen.add(k); stick(plus(A, [0, 8, 0]), plus(B, [0, 8, 0]), 1.8, 1.8, OAK); }
  person(8, 10);
}
function brackets() {
  const col = (x, z) => {
    disc([x, 28, z], 4.4, 56, RED);
    let y = 58;
    for (let l = 1; l <= 4; l++) {
      const L = 9 * l + 4, go = [0, l * 13, 0];
      block([x, y, z], [l === 1 ? 11 : 7, 4, l === 1 ? 11 : 7], DARK, go);
      for (const k of [0, 1]) block([x, y + 4 + k * 0.02, z], k ? [2 * L, 4, 4] : [4, 4, 2 * L], k ? BLUE : OAK, go);
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) block([x + a * (L - 3), y + 7.6, z + b * (L - 3)], [6, 3.2, 6], DARK, go);
      y += 11;
    }
  };
  for (const x of [-45, 45]) for (const z of [-45, 45]) col(x, z);
  for (const z of [-84, -45, 0, 45, 84]) stick([-92, 104, z], [92, 104, z], 5, 5, PINE, [0, 64, 0]);
  person(0, 6);
}
function scaffold() {
  disc([0, 40, 0], 2.6, 80, GREY);
  for (const y of [16, 56]) {
    disc([0, y, 0], 7, 0.9, GREY);
    for (let i = 0; i < 4; i++) {
      const t = i * PI / 2 + 0.0001, u = [cos(t), 0, sin(t)], w = i * 0.12 + (y > 20 ? 0 : 0.06), g = [[w + 0.18, w + 0.4, [u[0] * 16, 0, u[2] * 16]], [w + 0.38, w + 0.52, [0, 8, 0]]]; // the wedge up, the bar out, then away
      stick(plus([0, y, 0], u, 8), plus([0, y, 0], u, 64), 3.4, 3.4, PINE, g);
      stick(plus([0, y, 0], u, 3.4), plus([0, y, 0], u, 9), 3, 6, DARK, g);
      stick(plus([0, y - 5, 0], u, 5.4), plus([0, y + 6, 0], u, 5.4), 1.3, 2, RED, [[w, w + 0.2, [0, 16, 0]]]);
    }
  }
}
function chidori() {
  const p = 13, w = 1.6, X = 6, Y = 6, Z = 4, inside = (x, y, z) => x > 0 && x < 5 && y < 4 && z > 1;
  for (let i = 0; i <= X; i++) for (let j = 0; j <= Y; j++) for (let k = 0; k <= Z; k++) {
    if (inside(i, j, k)) continue;
    const a = [(i - X / 2) * p, j * p + 2, (k - Z / 2) * p];
    if (i < X && !inside(i + 1, j, k)) stick(a, plus(a, [p, 0, 0]), w, w, PINE);
    if (j < Y && !inside(i, j + 1, k)) stick(plus(a, [w, 0, 0]), plus(a, [w, p, 0]), w, w, OAK);
    if (k < Z && !inside(i, j, k + 1)) stick(plus(a, [0, w, 0]), plus(a, [0, w, p]), w, w, DARK);
  }
  person(0, 14, 2);
}
function isaacs() {
  const S = 64, t = 2, c = OAK;
  for (const x of [0, S]) for (const z of [0, S]) stick([x, 0, z], [x, S + 6, z], t, t, c);
  for (const y of [8, 40, S]) { for (const z of [0, S]) stick([-3, y, z + (z ? t : -t)], [S + 3, y, z + (z ? t : -t)], t, t, PINE); for (const x of [0, S]) stick([x + (x ? t : -t), y + t, -3], [x + (x ? t : -t), y + t, S + 3], t, t, DARK); }
  for (let i = 0; i < 9; i++) stick([-1, 43.4, 3.5 + i * 3.6], [S + 1, 43.4, 3.5 + i * 3.6], 3.3, 0.8, PINE);
  block([32, 46, 18], [58, 4, 28], RED);
  block([32, 22, 10], [40, 1.4, 20], PINE);
  for (const x of [14, 50]) block([x, 15, 10], [1.4, 13, 18], DARK);
  person(40, 40, 0);
}
function segal() {
  const W = 72, n = 4, B = 52, up = 14, H = 62;
  for (let i = 0; i <= n; i++) {
    const x = i * B;
    for (const z of [0, W, 2 * W]) { stick([x, 0, z], [x, up + H + 6, z], 4, 4, OAK); block([x, 0.8, z], [12, 1.6, 12], GREY); }
    for (const y of [up, up + H + 2]) for (const k of [-1, 1]) stick([x + k * 3, y, -14], [x + k * 3, y, 2 * W + 14], 1.6, 6, DARK);
  }
  for (let z = -10; z <= 2 * W + 10; z += 16.4) stick([-10, up + 4, z], [n * B + 10, up + 4, z], 15.6, 1.4, PINE);
  for (let i = 0; i < n; i++) for (const z of [0, W * 2]) for (let k = 0; k < 3; k++) if (z || i !== 1) block([i * B + 9.4 + k * 16.4, up + 5 + H / 2 - 2, z], [15.6, H - 6, 2], z && k === 1 ? BLUE : CLOTH, i === 2 ? [0, 0, z ? 40 : -40] : null, [0.1 + k * 0.2, 0.5 + k * 0.2]);
  for (let z = -10; z <= 2 * W + 10; z += 16.4) stick([-14, up + H + 6.6, z], [n * B + 14, up + H + 6.6, z], 16, 1.6, GREY);
  person(1.5 * B, 2 * W + 40);
}
// cities that grow: small models, one storey about 48 holes, so that a person fits
function habitat() {
  const B = [92, 46, 44], hill = [[-2, 0, 0], [-1, 0, 0], [0, 0, 0], [1, 0, 0], [2, 0, 0], [-1.5, 1, -0.5], [-0.5, 1, -0.4], [0.5, 1, -0.6], [1.5, 1, -0.5], [-1, 2, -1.1], [0, 2, -1], [1, 2, -1.2], [-0.5, 3, -1.7], [0.5, 3, -1.6]];
  hill.forEach(([x, l, z], i) => {
    const at = [x * 96, 23 + l * 46, z * 60 + (i % 2) * 14], up = i === 13 ? [0, 120, 0] : null;
    block(at, B, l % 2 ? GREY : CLOTH, up);
    block([at[0] - 18, at[1], at[2] + 22.4], [30, 26, 1], BLUE, up);
    if (l < 3) block([at[0] + 20, at[1] + 24.5, at[2] + 10], [34, 3, 18], 0x7f9a5a);
    if (l) block([at[0], at[1] - 20, at[2] - 40], [80, 6, 40], GREY, up);
  });
  person(-20, 60); person(100, 62);
}
// a pod hangs on brackets and must be lifted off them, so all above it go first (Docomomo Journal 65)
function pods() {
  const lift = { 6: [220, 0, 0.35], 5: [180, 0.2, 0.55], 4: [140, 0.4, 0.75], 3: [70, 0.72, 1] };
  for (const x of [-34, 34]) block([x, 190, 0], [30, 380, 30], GREY);
  for (let l = 0; l < 7; l++) for (const [k, x] of [-34, 34].entries()) for (const [a, b] of [[0, 1], [0, -1], [k ? 1 : -1, 0]]) {
    const at = [x + a * 48, 62 + l * 44 + (b > 0 ? 6 : 0), b * 52], up = k === 1 && b === 1 && lift[l], go = up && [[up[1], up[1] + 0.05, [0, 3, 0]], [up[1] + 0.05, up[1] + 0.12, [0, 0, 8]], [up[1] + 0.12, up[2], [0, up[0] - 3, 0]]]; // off the brackets, out, up
    block(at, a ? [62, 38, 40] : [40, 38, 62], !up ? CLOTH : l === 3 ? RED : OAK, go);
    const w = shape(new T.CylinderGeometry(10, 10, 1.2, 28).rotateX(PI / 2).rotateY(a ? PI / 2 : 0), BLUE, [at[0] + a * 31.4, at[1], at[2] + b * 31.4], go);
  }
  person(0, 130);
}
function support() {
  const W = 84, H = 52, D = 80, paint = [RED, BLUE, PINE, CLOTH, OAK, 0x7f9a5a];
  for (let i = 0; i <= 3; i++) for (const z of [0, D]) stick([i * W, 0, z], [i * W, 3 * H + 4, z], 7, 7, GREY);
  for (let l = 0; l <= 3; l++) block([1.5 * W, l * H + 2, D / 2], [3 * W + 30, 4, D + 40], GREY);
  for (let l = 0; l < 3; l++) for (let i = 0; i < 3; i++) {
    const c = paint[(i * 2 + l * 3) % 6], mine = i === 1 && l === 1, z = [8, 22, 0][(i + l) % 3], go = mine && [0, 0, 120], y = l * H + 4;
    for (let k = 0; k < 4; k++) if (k !== (i + l) % 4) block([i * W + 13 + k * 19.4, y + 23.5, D - z], [18.6, 46, 2.4], c, go, [k * 0.12, 0.6 + k * 0.12]);
    block([i * W + W / 2, y + 23.5, D / 2 - 20], [2.4, 46, 40], c, go, [0.3, 1]);
  }
  person(1.5 * W + 12, D + 50); person(0.4 * W, D + 14, 2 * H + 4);
}
function half() {
  const W = 58, H = 48, D = 70, paint = [RED, PINE, BLUE, OAK];
  for (let i = 0; i < 4; i++) {
    const x = i * 2 * W;
    for (let l = 0; l < 3; l++) { block([x, l * H + H / 2, 0], [W, H - 1, D], CLOTH); block([x, l * H + 26, D / 2 + 0.6], [20, 20, 1], BLUE); }
    if (i < 3) for (let l = 0; l < 3; l++) if (l < 2 || i !== 1) {
      const go = [0, 0, 110 + l * 30], c = paint[(i + l) % 4], deep = D - 8 + (i === 2 && l === 0 ? 40 : 0);
      block([x + W, l * H + H / 2, (deep - D) / 2], [W - 2, H - 3, deep], c, go, [0.2 * (2 - l), 0.6 + 0.2 * (2 - l)]);
    }
  }
  block([3 * W, 3 * H + 2, 0], [7 * W + 6, 4, D + 6], GREY);
  person(0, 78);
}
function walled() {
  let r = 7; const next = () => (r = (r * 16807) % 2147483647) / 2147483647, paint = [CLOTH, GREY, PINE, 0xb9b3a4, 0xcbb79a];
  for (let i = 0; i < 6; i++) for (let k = 0; k < 4; k++) {
    const n = 6 + Math.floor(next() * 6);
    for (let l = 0; l < n; l++) {
      const w = 50 + next() * 10, d = 50 + next() * 10, at = [(i - 2.5) * 53 + next() * 4, l * 40 + 20, (k - 1.5) * 53 + next() * 4];
      block(at, [w, 39.4, d], paint[Math.floor(next() * 5)]);
      if (k === 3) block([at[0], at[1] + 2, at[2] + d / 2 + 3], [34, 18, 6], next() > 0.4 ? BLUE : DARK);
      if (i === 5) block([at[0] + w / 2 + 3, at[1] + 2, at[2]], [6, 18, 34], next() > 0.4 ? BLUE : DARK);
    }
  }
  person(-60, 150); person(40, 140);
}
function pagoda() {
  let y = 6; const ring = (r, h, c, go) => shape(new T.CylinderGeometry(r, r, h, 8).rotateY(PI / 8), c, [0, y + h / 2, 0], go);
  block([0, 3, 0], [230, 6, 230], GREY);
  for (let l = 0; l < 5; l++) {
    const R = 84 - l * 7, up = l * 24, go = l && [0, up, 0], on = (i, r, h) => { const t = (i + 0.5) * PI / 4; return [r * cos(t), h, r * sin(t)]; };
    for (let i = 0; i < 8; i++) stick(on(i, R, y), on(i, R, y + 44), 5, 5, RED, go);
    ring(R - 12, 44, CLOTH, go); y += 44;
    for (let k = 0; k < 3; k++) { for (let i = 0; i < 16; i++) { const t = (i + 0.5) * PI / 8, r = R * 0.94; stick([(r - 12) * cos(t), y + 2 + k * 4, (r - 12) * sin(t)], [(r + 6 + k * 6) * cos(t), y + 2 + k * 4, (r + 6 + k * 6) * sin(t)], 4, 3.4, k % 2 ? OAK : DARK, go); } }
    y += 13;
    shape(new T.CylinderGeometry(R - (l === 4 ? 78 - 28 : 8), R + 34, l === 4 ? 40 : 15, 8).rotateY(PI / 8), GREY, [0, y + (l === 4 ? 20 : 7.5), 0], go);
    y += l === 4 ? 40 : 15;
  }
  person(0, 128); person(40, 122);
}
// nets knotted between trees: thick ropes from trunk to trunk, thin cord between them like the web of a spider
function treenet() {
  const TREES = [[-92, -50], [8, -88], [98, -28], [72, 72], [-52, 78]], N = 80, RINGS = 13, lines = [];
  for (const [i, [x, z]] of TREES.entries()) { shape(new T.CylinderGeometry(4.6, 7.5, 190, 14), DARK, [x, 95, z]); for (let k = 0; k < 5; k++) { const a = i + k * 1.3, y = 142 + 9 * k; stick([x, y, z], [x + 30 * cos(a), y + 22, z + 30 * sin(a)], 2.4, 2.4, DARK); } }
  // pick: the trees that hold the net, y: height of its rim at each of them, low: how far its middle hangs down, hole: the open part in the middle
  const net = (pick, Y, low, hole) => {
    const P = pick.map((k, i) => [TREES[k][0], Y[i], TREES[k][1]]), mid = P.reduce((s, p) => plus(s, p, 1 / P.length), [0, 0, 0]), at = t => { const u = ((t % 1) + 1) % 1 * P.length, i = Math.floor(u), f = u - i, a = P[i], b = P[(i + 1) % P.length], q = a.map((v, k) => v + (b[k] - v) * f), pull = 0.62 * f * (1 - f); return plus(q, plus(mid, q, -1), pull); };
    const point = (t, r) => { const e = at(t); return [mid[0] + (e[0] - mid[0]) * r, e[1] * r + mid[1] * (1 - r) - low * (1 - r * r), mid[2] + (e[2] - mid[2]) * r]; }, M = P.length * 10;
    for (let i = 0; i < M; i++) stick(point(i / M, 1), point((i + 1) / M, 1), 1.1, 1.1, RED); if (hole) for (let i = 0; i < 30; i++) stick(point(i / 30, hole), point((i + 1) / 30, hole), 0.9, 0.9, RED);
    for (let i = 0; i < N; i++) for (let k = 0; k < RINGS; k++) { const r = hole + (1 - hole) * k / RINGS, s = hole + (1 - hole) * (k + 1) / RINGS; if (k || hole || i % 4 === 0) lines.push(...point(i / N, r), ...point(i / N, s)); if (r) lines.push(...point(i / N, r), ...point((i + 1) / N, r)); }
    return point;
  };
  const deck = net([0, 1, 2, 3, 4], [58, 64, 58, 62, 56], 15, 0.13), high = net([1, 2, 3], [116, 108, 114], 13, 0);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(lines, 3)); G.add(new T.LineSegments(g, new T.LineBasicMaterial({ color: CLOTH })));
  for (const [t, r] of [[0.08, 0.5], [0.62, 0.55]]) { const [x, y, z] = deck(t, r); person(x, z, y); } { const [x, y, z] = high(0.4, 0.3); person(x, z, y); }
}
// a room that is a computer: programs are cards on a table and on the wall, a camera and a lamp above see them and answer with light
function dynamicland() {
  const GREEN = 0x6d9a5b, INK = 0x33465a, dots = [RED, BLUE, GREEN, 0xeda64c], lines = [], T0 = 19;
  block([0, 18, 0], [76, 2, 40], OAK); for (const x of [-34, 34]) for (const z of [-16, 16]) block([x, 8.5, z], [2.4, 17, 2.4], DARK);
  for (const x of [-52, 52]) block([x, 34, -46], [3, 68, 3], DARK); block([0, 66.5, -46], [107, 3, 3], DARK); block([0, 38, -46], [101, 44, 1], CLOTH); // the wall with the cards the system itself is made of
  for (const x of [-52, 52]) stick([x, 66.5, -46], [x, 66.5, 1.5], 3, 3, DARK); stick([-52, 66.5, 0], [52, 66.5, 0], 3, 3, DARK);
  const card = (at, w, h, i, up) => { block(at, up ? [w, h, 0.4] : [w, 0.3, h], 0xfbf6ea); for (let k = 0; k < 4; k++) { const a = (k % 2 ? 1 : -1) * (w / 2 - 1), b = (k > 1 ? 1 : -1) * (h / 2 - 1); block(up ? [at[0] + a, at[1] + b, at[2] + 0.3] : [at[0] + a, at[1] + 0.25, at[2] + b], up ? [1.3, 1.3, 0.3] : [1.3, 0.3, 1.3], dots[(i * 3 + k * (1 + (i % 3))) % 4]); } for (let k = 0; k < 3; k++) { const l = w * (0.62 - 0.13 * ((i + k) % 3)), y = (k - 1) * h * 0.2; block(up ? [at[0] - (w * 0.62 - l) / 2, at[1] - y, at[2] + 0.3] : [at[0] - (w * 0.62 - l) / 2, at[1] + 0.25, at[2] + y], up ? [l, 0.5, 0.2] : [l, 0.2, 0.5], INK); } };
  for (let i = 0; i < 9; i++) for (let k = 0; k < 4; k++) card([-44 + i * 11, 23 + k * 10, -45.2], 8, 7.4, i * 4 + k, true);
  const L = [[-27, -8], [-14, 6], [-2, -9], [11, 5], [25, -7], [27, 9], [-29, 10]]; L.forEach(([x, z], i) => card([x, T0 + 0.2, z], 9, 7, i + 5));
  block([0, 61, 0], [11, 5, 8], GREY); shape(new T.CylinderGeometry(1.8, 1.8, 2, 20), INK, [0, 57.6, 0]); block([10, 62, 0], [4, 3.6, 4], INK);
  for (const [x, z] of [[-38, -20], [38, -20], [38, 20], [-38, 20]]) lines.push(0, 56.6, 0, x, T0, z); for (const [[a, b], [c, d]] of [[L[0], L[1]], [L[1], L[2]], [L[2], L[3]], [L[3], L[4]], [L[3], L[5]]]) block([(a + c) / 2, T0 + 0.1, (b + d) / 2], [2, 0.2, 2], 0xeda64c);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(lines, 3)); G.add(new T.LineSegments(g, new T.LineBasicMaterial({ color: 0xf6d98a })));
  person(-22, 30); person(16, 31); person(50, 2); person(-18, -32);
}
const view = (id, [x, y, z, a, b, c], build, slide) => ({ id, name: id, cam: [x - a, y - b, z - c], slide: slide && [slide], counts: {}, build() { moving = []; ground(0); build(); const all = moving; return e => all.forEach(([m, o, way]) => { m.position.copy(o); for (const [d, a, b] of way) m.position.addScaledVector(d, cut(e, a, b)); }); } });
export const views = [
  view('boards', [150, 92, 190, 36, 42, 30], itakura, 'Lift the boards out'),
  view('treenet', [290, 200, 215, 0, 84, 0], treenet),
  view('dynamicland', [95, 95, 165, 0, 34, -8], dynamicland),
  view('yurt', [150, 95, 135, 0, 34, 0], yurt, 'Open the roof'),
  view('plates', [150, 100, 260, 0, 50, 0], plates, 'Pull the plates apart'),
  view('weave', [120, 105, 260, 0, 34, 0], weave),
  view('circle', [130, 175, 170, 0, 42, 0], reciprocal, 'Take one away'),
  view('lantern', [150, 150, 210, 0, 44, 0], lantern, 'Lift the squares apart'),
  view('lamella', [130, 95, 270, 0, 38, 0], lamella),
  view('bent', [170, 125, 220, 0, 28, 0], gridshell),
  view('dome', [130, 85, 170, 0, 42, 0], dome),
  view('brackets', [190, 95, 250, 0, 66, 0], brackets, 'Lift the layers'),
  view('scaffold', [95, 85, 125, 0, 38, 0], scaffold, 'Knock out and lift off'),
  view('chidori', [95, 75, 165, 0, 40, 0], chidori),
  view('isaacs', [130, 85, 170, 32, 34, 30], isaacs),
  view('segal', [310, 130, 400, 104, 36, 72], segal, 'Take panels out'),
  view('habitat', [330, 250, 560, 0, 84, -20], habitat, 'Lift one box'),
  view('pods', [330, 300, 480, 0, 180, 0], pods, 'Take out the red pod'),
  view('support', [330, 210, 470, 126, 78, 40], support, 'Take one home out'),
  view('half', [360, 200, 460, 174, 70, 0], half, 'Before the families built'),
  view('walled', [420, 330, 600, 0, 170, 0], walled),
  view('pagoda', [380, 260, 520, 0, 180, 0], pagoda, 'Lift the floors'),
];
