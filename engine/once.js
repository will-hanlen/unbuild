// The fast way to rest: one factorization for a building, then only solves, for every load. engine/rest.js does a factorization for every step, and stays the judge
//   look.sys.rest = once(look.sys)
// Every spring gets a fixed stiffness, and a force beside it that makes up for what the real spring does with its gap. Solve, see how far each spring moved, correct, again (known as ADMM).
// Two things make it quick: it goes a bit further than the correction says (relax), and it learns from the last few rounds where they lead (Anderson)
// ok only when less than tol is left over on every node, the same rule as for the judge. stop: may end earlier, to drop a loser. Then ok stays false
export function once(sys, { stop = 0, most = 2000 } = {}) {
  const { n, m, gp, gi, gv, lim } = sys, relax = 1.6, back = 8, stiff = new Float64Array(m);
  for (let s = 0; s < m; s++) stiff[s] = 0.3 * Math.max(lim[6 * s + 1], lim[6 * s + 4]);
  let mine = -1; // which factorization is ours: the judge may have made another one since

  // how far the real spring moves when the fixed one beside it asks for v
  const real = (s, v) => {
    const k = 6 * s, w = stiff[s];
    if (v > lim[k]) return (w * v + lim[k + 1] * lim[k]) / (w + lim[k + 1]);
    if (v < -lim[k + 3]) return (w * v - lim[k + 4] * lim[k + 3]) / (w + lim[k + 4]);
    return v;
  };
  const pull = (o, s, v) => { for (let c = gp[s]; c < gp[s + 1]; c++) o[gi[c]] += gv[c] * v; };
  const moved = (U, s) => { let v = 0; for (let c = gp[s]; c < gp[s + 1]; c++) v += gv[c] * U[gi[c]]; return v; };
  const dot = (a, b) => { let v = 0; for (let s = 0; s < m; s++) v += stiff[s] * a[s] * b[s]; return v; };

  return (f, { tol = 1 } = {}) => {
    if (sys.solved !== mine) { sys.factor(stiff, 0); mine = sys.solved; }
    const b = new Float64Array(n), q = new Float64Array(n), F = new Float64Array(m), z = new Float64Array(m), past = [];
    let x = new Float64Array(m), last = null, U, left = Infinity, steps = 0; // x: one number for each spring, carried from round to round

    // the force left over on the worst node, with the real springs
    const over = () => {
      sys.law(U, F); sys.times(U, q);
      for (let j = 0; j < n; j++) q[j] = f[j] - q[j];
      for (let s = 0; s < m; s++) if (F[s]) pull(q, s, -F[s]);
      let v = 0; for (let j = 0; j < n; j++) if (j % 6 < 3) v = Math.max(v, Math.abs(q[j]));
      return v;
    };

    while (steps < most) {
      steps++; b.set(f);
      for (let s = 0; s < m; s++) { z[s] = real(s, x[s]); const v = stiff[s] * (2 * z[s] - x[s]); if (v) pull(b, s, v); }
      U = sys.chol.solve(b);
      if (steps % 10 === 0 && (left = over()) < Math.max(tol, stop)) break;
      const go = new Float64Array(m), next = new Float64Array(m); for (let s = 0; s < m; s++) { go[s] = relax * (moved(U, s) - z[s]); next[s] = x[s] + go[s]; }
      if (last) { past.push({ x: x.map((v, s) => v - last.x[s]), go: go.map((v, s) => v - last.go[s]) }); if (past.length > back) past.shift(); }
      const much = weights(past.map(p => past.map(o => dot(p.go, o.go))), past.map(p => dot(p.go, go)));
      past.forEach((p, i) => { for (let s = 0; s < m; s++) next[s] -= much[i] * (p.x[s] + p.go[s]); });
      last = { x, go }; x = next;
    }
    sys.law(U, F); return { U, F, ok: left < tol, steps, left };
  };
}
// solves A w = y for a few numbers. A little on the diagonal keeps rounds that are nearly alike from upsetting it
function weights(A, y) {
  const h = y.length, more = 1e-8 * A.reduce((v, r, i) => v + r[i], 0); A.forEach((r, i) => (r[i] += more));
  if (!more) return y.fill(0);
  for (let i = 0; i < h; i++) for (let k = i + 1; k < h; k++) { const r = A[k][i] / A[i][i]; for (let c = i; c < h; c++) A[k][c] -= r * A[i][c]; y[k] -= r * y[i]; }
  for (let i = h - 1; i >= 0; i--) { for (let c = i + 1; c < h; c++) y[i] -= A[i][c] * y[c]; y[i] /= A[i][i]; }
  return y;
}
