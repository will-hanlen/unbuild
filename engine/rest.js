// Where does a building come to rest? Nodes with six ways to move (three moves, three turns), wood that bends (fixed numbers), and joints that do nothing until their play is used up and then push back.
// Newton's method: guess, see which joints push, solve, look how far to go, again. Same steps as the Python program it replaces (engine/quick.py)
import { Chol } from './chol.js';
export class NotFirm extends Error {}
export class System {
  // blocks: pairs of nodes that share a number, flat [a, b, a, b ...]. X: where the nodes are
  constructor(N, blocks, wasm, X) {
    this.X = X; const n = this.n = 6 * N; this.N = N; const has = new Set(); for (let k = 0; k < N; k++) has.add(k * N + k); for (let k = 0; k < blocks.length; k += 2) { const a = blocks[k], b = blocks[k + 1]; has.add(Math.min(a, b) * N + Math.max(a, b)); }
    const all = Float64Array.from(has).sort(), p = this.p = new Int32Array(n + 1), cols = Array.from({ length: N }, () => []); for (const q of all) cols[Math.floor(q / N)].push(q % N); this.at = new Map(); let e = 0;
    for (let c = 0; c < N; c++) { const len = cols[c].length; for (let q = 0; q < 6; q++) { p[6 * c + q] = e; e += 6 * len - q; } cols[c].forEach((r, k) => this.at.set(c * N + r, k)); } p[n] = e;
    const i = this.i = new Int32Array(e); for (let c = 0, k = 0; c < N; c++) for (let q = 0; q < 6; q++) for (const r of cols[c]) for (let s = r === c ? q : 0; s < 6; s++) i[k++] = 6 * r + s;
    this.K0 = new Float64Array(e); this.K = new Float64Array(e); this.wasm = wasm; this.rows = null; this.chol = null; this.solved = 0;
  }
  slot(r, c) { if (r < c) [r, c] = [c, r]; const R = r / 6 | 0, C = c / 6 | 0, q = c % 6, k = this.at.get(C * this.N + R); return this.p[c] + (k ? 6 - q + 6 * (k - 1) + r % 6 : r % 6 - q); }
  // a square of numbers M (m x m, all of it) between the ways d
  add(d, M) { const m = d.length; for (let a = 0; a < m; a++) for (let b = 0; b <= a; b++) this.K0[this.slot(d[a], d[b])] += M[a * m + b]; }
  // springs: ptr, idx, val: which ways each one feels and how much. lim: [play+, stiffness+, strength+, play-, stiffness-, strength-] for each
  springs(ptr, idx, val, lim) {
    this.gp = ptr; this.gi = idx; this.gv = val; this.lim = lim; const m = this.m = ptr.length - 1; let t = 0; for (let r = 0; r < m; r++) { const l = ptr[r + 1] - ptr[r]; t += l * (l + 1) / 2; } const S = this.gs = new Int32Array(t); t = 0;
    for (let r = 0; r < m; r++) for (let a = ptr[r]; a < ptr[r + 1]; a++) for (let b = ptr[r]; b <= a; b++) S[t++] = this.slot(idx[a], idx[b]);
  }
  times(x, o) { const { p, i, K0, n } = this; o.fill(0); for (let c = 0; c < n; c++) { let k = p[c]; const v = x[c]; let s = K0[k++] * v; for (; k < p[c + 1]; k++) { const w = K0[k], r = i[k]; o[r] += w * v; s += w * x[r]; } o[c] += s; } return o; }
  // force and stiffness of every spring when moved by U. Gives the energy in them
  law(U, F, k) { const { gp, gi, gv, lim, m } = this; let e = 0; for (let r = 0; r < m; r++) { let g = 0; for (let a = gp[r]; a < gp[r + 1]; a++) g += gv[a] * U[gi[a]]; const l = 6 * r, a = Math.max(g - lim[l], 0), b = Math.max(-g - lim[l + 3], 0); F[r] = lim[l + 1] * a - lim[l + 4] * b; if (k) k[r] = (a > 0 ? lim[l + 1] : 0) + (b > 0 ? lim[l + 4] : 0); e += (lim[l + 1] * a * a + lim[l + 4] * b * b) / 2; } return e; }
  factor(k, more) { const { gp, gv, gs, m, K, p, n } = this; K.set(this.K0); let t = 0; for (let r = 0; r < m; r++) for (let a = gp[r]; a < gp[r + 1]; a++) { const w = k[r] * gv[a]; for (let b = gp[r]; b <= a; b++) K[gs[t++]] += w * gv[b] * (this.gi[a] === this.gi[b] && a !== b ? 2 : 1); } for (let c = 0; c < n; c++) K[p[c]] += more; this.chol ??= new Chol(n, p, this.i, this.wasm, this.X); this.chol.factor(K); this.solved++; }
  // from: where it stood under nearly the same forces, so it needs only a few steps.
  // f: forces. tol: how much may be left over on any node, N. extra: a small stiffness for every spring
  rest(f, { tol = 1, extra = 0, most = 120, from } = {}) {
    const { n, m, gp, gi, gv } = this; let U = from ? Float64Array.from(from) : new Float64Array(n), T = new Float64Array(n); const F = new Float64Array(m), k = new Float64Array(m), r = new Float64Array(n), q = new Float64Array(n), dot = (a, b) => { let s = 0; for (let j = 0; j < n; j++) s += a[j] * b[j]; return s; }, energy = x => dot(x, this.times(x, q)) / 2 - dot(f, x) + this.law(x, F); let e0 = energy(U), ok = false, it = 0, left = 0;
    for (; it < most; it++) { this.law(U, F, k); this.times(U, q); for (let j = 0; j < n; j++) r[j] = f[j] - q[j]; for (let s = 0; s < m; s++) if (F[s]) for (let a = gp[s]; a < gp[s + 1]; a++) r[gi[a]] -= gv[a] * F[s]; left = 0; for (let j = 0; j < n; j++) if (j % 6 < 3) left = Math.max(left, Math.abs(r[j])); if (it && left < tol) { ok = true; break; }
      const soft = 30 * 0.4 ** (from ? it + 12 : it) + extra; for (let s = 0; s < m; s++) k[s] += soft; this.factor(k, 1e-3); const d = this.chol.solve(r), g = dot(r, d); let h = 1, e1; const go = () => { for (let j = 0; j < n; j++) T[j] = U[j] + h * d[j]; return energy(T); }; while ((e1 = go()) > e0 - 1e-4 * h * g + 1e-9 && h > 1e-7) h /= 2; [U, T] = [T, U]; e0 = e1; }
    this.law(U, F); return { U, F, ok, steps: it, left };
  }
}
