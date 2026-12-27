// The same as numbers.c in plain JavaScript, without wasm: slower, readable, needs nothing
const KC = 192, NB = 24, c = new Float64Array(16);
function pack(m, k, a, at, lda, o) { let w = 0; for (let i = 0; i < m; i += 4) { const e = Math.min(4, m - i); for (let l = 0; l < k; l++) { const q = at + i + l * lda; for (let r = 0; r < 4; r++) o[w++] = r < e ? a[q + r] : 0; } } }
function four(k, W, a, b) {
  let c0 = 0, c1 = 0, c2 = 0, c3 = 0, c4 = 0, c5 = 0, c6 = 0, c7 = 0, c8 = 0, c9 = 0, d0 = 0, d1 = 0, d2 = 0, d3 = 0, d4 = 0, d5 = 0;
  for (let l = 0; l < k; l++, a += 4, b += 4) { const p = W[a], q = W[a + 1], r = W[a + 2], s = W[a + 3], x = W[b], y = W[b + 1], z = W[b + 2], w = W[b + 3]; c0 += p * x; c1 += q * x; c2 += r * x; c3 += s * x; c4 += p * y; c5 += q * y; c6 += r * y; c7 += s * y; c8 += p * z; c9 += q * z; d0 += r * z; d1 += s * z; d2 += p * w; d3 += q * w; d4 += r * w; d5 += s * w; }
  c[0] = c0; c[1] = c1; c[2] = c2; c[3] = c3; c[4] = c4; c[5] = c5; c[6] = c6; c[7] = c7; c[8] = c8; c[9] = c9; c[10] = d0; c[11] = d1; c[12] = d2; c[13] = d3; c[14] = d4; c[15] = d5;
}
function less(M, q, k, L, a, lda, P, h, ri, work) {
  for (let k0 = 0; k0 < k; k0 += KC) { const kk = Math.min(KC, k - k0); pack(M, kk, L, a + k0 * lda, lda, work); for (let j = 0; j < q; j += 4) { const je = Math.min(4, q - j); for (let i = j; i < M; i += 4) { const ie = Math.min(4, M - i); four(kk, work, i * kk, j * kk); for (let g = 0; g < je; g++) { const t = P + ri[j + g] * h; for (let r = 0; r < ie; r++) L[t + ri[i + r]] -= c[4 * g + r]; } } } }
}
export function factor(m, b, sn, rp, rows, lp, up, u, L, work, rel, ri) {
  for (let J = 0; J < m; J++) { const w = (sn[J + 1] - sn[J]) * b, h = (rp[J + 1] - rp[J]) * b, P = lp[J]; for (let q = rp[J]; q < rp[J + 1]; q++) rel[rows[q]] = (q - rp[J]) * b;
    for (let e = up[J]; e < up[J + 1]; e++) { const d = u[3 * e], s = u[3 * e + 1], q = u[3 * e + 2], hd = rp[d + 1] - rp[d], wd = (sn[d + 1] - sn[d]) * b; for (let x = 0; x < hd - s; x++) { const g = rel[rows[rp[d] + s + x]]; for (let y = 0; y < b; y++) ri[x * b + y] = g + y; } less((hd - s) * b, q * b, wd, L, lp[d] + s * b, hd * b, P, h, ri, work); }
    for (let j = 0; j < w; j += NB) { const nb = Math.min(NB, w - j); if (j) { for (let x = 0; x < h - j; x++) ri[x] = j + x; less(h - j, nb, j, L, P + j, h, P, h, ri, work); }
      for (let c = j; c < j + nb; c++) { const C = P + c * h; for (let k = j; k < c; k++) { const A = P + k * h, f = L[A + c]; for (let r = c; r < h; r++) L[C + r] -= f * L[A + r]; } let d = L[C + c]; if (!(d > 0)) return 1 + sn[J] * b + c; d = 1 / Math.sqrt(d); for (let r = c; r < h; r++) L[C + r] *= d; } } }
  return 0;
}
export function solve(m, b, sn, rp, rows, lp, L, x) {
  for (let J = 0; J < m; J++) { const f = sn[J] * b, w = (sn[J + 1] - sn[J]) * b, h = (rp[J + 1] - rp[J]) * b, P = lp[J], R = rp[J]; for (let c = 0; c < w; c++) { const C = P + c * h, v = x[f + c] /= L[C + c]; for (let r = c + 1; r < w; r++) x[f + r] -= v * L[C + r]; for (let g = w / b; g < h / b; g++) { const y = rows[R + g] * b, Q = C + g * b; for (let r = 0; r < b; r++) x[y + r] -= v * L[Q + r]; } } }
  for (let J = m - 1; J >= 0; J--) { const f = sn[J] * b, w = (sn[J + 1] - sn[J]) * b, h = (rp[J + 1] - rp[J]) * b, P = lp[J], R = rp[J]; for (let c = w - 1; c >= 0; c--) { const C = P + c * h; let v = x[f + c]; for (let r = c + 1; r < w; r++) v -= x[f + r] * L[C + r]; for (let g = w / b; g < h / b; g++) { const y = rows[R + g] * b, Q = C + g * b; for (let r = 0; r < b; r++) v -= x[y + r] * L[Q + r]; } x[f + c] = v / L[C + c]; } }
}
