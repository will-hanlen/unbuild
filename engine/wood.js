// What a small piece of wood does when it is pushed and bent: a flat triangle of a plate, a stick. And the few sums with arrows that everything here needs
const { abs, hypot, max, min } = Math;
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const plus = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]];
export const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = a => hypot(a[0], a[1], a[2]);
export const unit = a => mul(a, 1 / len(a));
export const mean = l => mul(l.reduce((s, p) => plus(s, p), [0, 0, 0]), 1 / l.length);
// A flat triangle that stretches (membrane, below) and bends (DKT). old: with constant strain, as the Python program had it, only for comparing with that. x: three corners in its plane, C and D: stretching and bending already turned to the grain. -> 18 x 18, area, strains from the moves
export function triangle(x, C, D, old) {
  const [[x1, y1], [x2, y2], [x3, y3]] = x, A2 = (x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1), A = A2 / 2, K = new Float64Array(324), b = [(y2 - y3) / A2, (y3 - y1) / A2, (y1 - y2) / A2], c = [(x3 - x2) / A2, (x1 - x3) / A2, (x2 - x1) / A2];
  if (old) { for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const Bi = [[b[i], 0, c[i]], [0, c[i], b[i]]], Bj = [[b[j], 0, c[j]], [0, c[j], b[j]]]; for (let r = 0; r < 2; r++) for (let s = 0; s < 2; s++) { let t = 0; for (let p = 0; p < 3; p++) for (let q = 0; q < 3; q++) t += Bi[r][p] * C[p][q] * Bj[s][q]; K[(6 * i + r) * 18 + 6 * j + s] = A * t; } } }
  else { const M = membrane(x, C), w = k => 6 * (k / 3 | 0) + [0, 1, 5][k % 3]; for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) K[w(i) * 18 + w(j)] += M[9 * i + j]; }
  const d = [[x2 - x3, y2 - y3], [x3 - x1, y3 - y1], [x1 - x2, y1 - y2]], L = d.map(([u, v]) => u * u + v * v), [P4, P5, P6] = d.map((v, k) => -6 * v[0] / L[k]), [t4, t5, t6] = d.map((v, k) => -6 * v[1] / L[k]), [q4, q5, q6] = d.map((v, k) => 3 * v[0] * v[1] / L[k]), [r4, r5, r6] = d.map((v, k) => 3 * v[1] ** 2 / L[k]), [x31, y31] = d[1], [x12, y12] = d[2], Kb = new Float64Array(81);
  for (const [s, m] of [[0.5, 0], [0.5, 0.5], [0, 0.5]]) {
    const a = 1 - 2 * s, e = 1 - 2 * m;
    const Hxs = [P6*a+(P5-P6)*m, q6*a-(q5+q6)*m, -4+6*(s+m)+r6*a-m*(r5+r6), -P6*a+m*(P4+P6), q6*a-m*(q6-q4), -2+6*s+r6*a+m*(r4-r6), -m*(P5+P4), m*(q4-q5), -m*(r5-r4)];
    const Hys = [t6*a+m*(t5-t6), 1+r6*a-m*(r5+r6), -q6*a+m*(q5+q6), -t6*a+m*(t4+t6), -1+r6*a+m*(r4-r6), -q6*a-m*(q4-q6), -m*(t4+t5), m*(r4-r5), -m*(q4-q5)];
    const Hxn = [-P5*e-s*(P6-P5), q5*e-s*(q5+q6), -4+6*(s+m)+r5*e-s*(r5+r6), s*(P4+P6), s*(q4-q6), -s*(r6-r4), P5*e-s*(P4+P5), q5*e+s*(q4-q5), -2+6*m+r5*e+s*(r4-r5)];
    const Hyn = [-t5*e-s*(t6-t5), 1+r5*e-s*(r5+r6), -q5*e+s*(q5+q6), s*(t4+t6), s*(r4-r6), -s*(q4-q6), t5*e-s*(t4+t5), -1+r5*e+s*(r4-r5), -q5*e-s*(q4-q5)];
    const B = [Hxs.map((h, k) => (y31 * h + y12 * Hxn[k]) / A2), Hys.map((h, k) => (-x31 * h - x12 * Hyn[k]) / A2), Hxs.map((h, k) => (-x31 * h - x12 * Hxn[k] + y31 * Hys[k] + y12 * Hyn[k]) / A2)], DB = D.map(r => B[0].map((_, k) => r[0] * B[0][k] + r[1] * B[1][k] + r[2] * B[2][k]));
    for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) Kb[9 * i + j] += A / 3 * (B[0][i] * DB[0][j] + B[1][i] * DB[1][j] + B[2][i] * DB[2][j]);
  }
  const w = k => 6 * (k / 3 | 0) + 2 + k % 3; let trace = 0; for (let i = 0; i < 9; i++) { trace += Kb[10 * i]; for (let j = 0; j < 9; j++) K[w(i) * 18 + w(j)] += Kb[9 * i + j]; } if (old) for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) K[(6 * i + 5) * 18 + 6 * j + 5] += 1e-3 * trace / 9 * (i === j ? 1 : -0.5);
  return { K, A, b, c };
}
// The plate in its own plane: a triangle whose corners can also turn (Felippa 2003, "A study of optimal membrane triangles with drilling freedoms", the one called OPT). Exact for a pull that is the same everywhere, and nearly exact for bending in the plane, where the constant strain triangle is far too stiff. free: 0.5 makes pure bending right to 0.2% with two triangles across, also for plywood. -> 9 x 9: x, y, turn of each corner
const OPT = [1, 2, 1, 0, 1, -1, -1, -1, -2];
export function membrane([[x1, y1], [x2, y2], [x3, y3]], C, free = 0.5) {
  const x12 = x1 - x2, x23 = x2 - x3, x31 = x3 - x1, y12 = y1 - y2, y23 = y2 - y3, y31 = y3 - y1, A = (x31 * y12 - x12 * y31) / 2, l21 = x12 * x12 + y12 * y12, l32 = x23 * x23 + y23 * y23, l13 = x31 * x31 + y31 * y31;
  const mix = (P, M, k, K) => { const m = P.length, n = P[0].length; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { let s = 0; for (let p = 0; p < m; p++) for (let q = 0; q < m; q++) s += P[p][i] * M[p][q] * P[q][j]; K[i * n + j] += k * s; } return K; }, square = (a, n) => Array.from({ length: n }, (_, r) => Array.from(a.slice(r * n, r * n + n)));
  // the even part: forces at the corners from an even stress
  const side = (ya, xa, yb, yc, xb, xc) => [[ya, 0, xa], [0, xa, ya], [ya * (yb - yc) / 4, xa * (xb - xc) / 4, (xb * yb - xc * yc) / 2]], L = [...side(y23, -x23, -y31, -y12, x31, x12), ...side(y31, -x31, -y12, -y23, x12, x23), ...side(y12, -x12, -y23, -y31, x23, x31)], K = mix([0, 1, 2].map(p => L.map(r => r[p])), C, 1 / (4 * A), new Float64Array(81));
  // the bending part: only felt when the corners turn more than the triangle as a whole
  const T = [0, 1, 2].map(c => [-x23, -y23, 0, -x31, -y31, 0, -x12, -y12, 0].map((v, k) => (k % 3 === 2 ? +(k === 3 * c + 2) : v / 4 / A)));
  const N = [[-y23 * y31 * l21, -y31 * y12 * l32, -y12 * y23 * l13], [-x23 * x31 * l21, -x31 * x12 * l32, -x12 * x23 * l13], [(y23 * x31 + x23 * y31) * l21, (y31 * x12 + x31 * y12) * l32, (y12 * x23 + x12 * y23) * l13]].map(r => r.map(v => v / 4 / A / A)), Cn = square(mix(N, C, 1, new Float64Array(9)), 3);
  const [b1, b2, b3, b4, b5, b6, b7, b8, b9] = OPT, q = rows => rows.map((r, k) => r.map(b => 2 * A / 3 * b / [l21, l32, l13][k])), Q = [q([[b1, b2, b3], [b4, b5, b6], [b7, b8, b9]]), q([[b9, b7, b8], [b3, b1, b2], [b6, b4, b5]]), q([[b5, b6, b4], [b8, b9, b7], [b2, b3, b1]])], Kt = new Float64Array(9);
  for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) mix(Q[a].map((r, i) => r.map((v, j) => (v + Q[b][i][j]) / 2)), Cn, A, Kt); return mix(T, square(Kt, 3), 0.75 * free, K);
}
// K in the axes R (three rows) to the axes of the world, three ways at a time
export function turned(K, m, R) { const T = new Float64Array(m * m), O = new Float64Array(m * m); for (let i = 0; i < m; i++) for (let j = 0; j < m; j += 3) for (let s = 0; s < 3; s++) T[i * m + j + s] = K[i * m + j] * R[0][s] + K[i * m + j + 1] * R[1][s] + K[i * m + j + 2] * R[2][s]; for (let i = 0; i < m; i += 3) for (let j = 0; j < m; j++) for (let s = 0; s < 3; s++) O[(i + s) * m + j] = R[0][s] * T[i * m + j] + R[1][s] * T[(i + 1) * m + j] + R[2][s] * T[(i + 2) * m + j]; return O; }
// a straight stick. k: { size: [wide, high], E, G }
export function beam(p, q, k) {
  const d = sub(q, p), L = len(d), x = mul(d, 1 / L), y = unit(cross(abs(x[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], x)), R = [x, y, cross(x, y)], K = new Float64Array(144), [b, h] = k.size, lo = min(b, h), hi = max(b, h), Es = k.E; // y lies flat: turning about it bends the height
  for (const [a, v] of [[0, Es * b * h / L], [3, k.G * 0.2 * hi * lo ** 3 / L]]) { K[a * 13] += v; K[(a + 6) * 13] += v; K[a * 12 + a + 6] -= v; K[(a + 6) * 12 + a] -= v; }
  for (const [v, t, s, I] of [[1, 5, 1, h * b ** 3 / 12], [2, 4, -1, b * h ** 3 / 12]]) { const w = [v, t, v + 6, t + 6], M = [[12, s * 6 * L, -12, s * 6 * L], [s * 6 * L, 4 * L * L, -s * 6 * L, 2 * L * L], [-12, -s * 6 * L, 12, -s * 6 * L], [s * 6 * L, 2 * L * L, -s * 6 * L, 4 * L * L]]; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) K[w[i] * 12 + w[j]] += Es * I / L ** 3 * M[i][j]; }
  return { local: K, K: turned(K, 12, R), R, L };
}
