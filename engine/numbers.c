// The part that takes the time: L L' = K, block by block (left-looking, supernodal), and the solve. No library, no memory of its own: the caller says where everything lies.
// tools/numbers.sh makes two files from it: numbers.wasm runs in every browser, numbers-fused.wasm multiplies and adds in one go, faster, for the tools
typedef double v2 __attribute__((vector_size(16), aligned(8)));
#ifndef OUT
#define OUT(name) __attribute__((export_name(#name)))
#endif
#define SQRT __builtin_sqrt
enum { KC = 192, NB = 24 };
#ifdef RELAXED
#include <wasm_simd128.h>
#define MA(c, a, b) (v2)wasm_f64x2_relaxed_madd((v128_t)(a), (v128_t)(b), (v128_t)(c))
#else
#define MA(c, a, b) ((c) + (a) * (b))
#endif
// c (4x4, by columns) = a b', both packed four rows side by side
static inline void four(int k, const double *a, const double *b, double *c) {
  v2 c0 = {0}, c1 = {0}, c2 = {0}, c3 = {0}, c4 = {0}, c5 = {0}, c6 = {0}, c7 = {0};
  for (int l = 0; l < k; l++, a += 4, b += 4) { v2 x = *(v2 *)a, y = *(v2 *)(a + 2), s;
    s = (v2){b[0], b[0]}; c0 = MA(c0, x, s); c1 = MA(c1, y, s); s = (v2){b[1], b[1]}; c2 = MA(c2, x, s); c3 = MA(c3, y, s);
    s = (v2){b[2], b[2]}; c4 = MA(c4, x, s); c5 = MA(c5, y, s); s = (v2){b[3], b[3]}; c6 = MA(c6, x, s); c7 = MA(c7, y, s); }
  v2 *o = (v2 *)c; o[0] = c0; o[1] = c1; o[2] = c2; o[3] = c3; o[4] = c4; o[5] = c5; o[6] = c6; o[7] = c7;
}
// c (8x4, by columns) = a b', a: two strips of four rows one after the other. Sixteen sums at once keep the processor busy
static inline void eight(int k, const double *a, const double *b, double *c) {
  const double *d = a + 4L * k; v2 s0[4] = {{0}}, s1[4] = {{0}}, s2[4] = {{0}}, s3[4] = {{0}};
  for (int l = 0; l < k; l++, a += 4, d += 4, b += 4) { v2 x = *(v2 *)a, y = *(v2 *)(a + 2), z = *(v2 *)d, w = *(v2 *)(d + 2), s;
#define COL(t, q) s = (v2){b[q], b[q]}; t[0] = MA(t[0], x, s); t[1] = MA(t[1], y, s); t[2] = MA(t[2], z, s); t[3] = MA(t[3], w, s);
    COL(s0, 0) COL(s1, 1) COL(s2, 2) COL(s3, 3) }
  v2 *o = (v2 *)c; for (int r = 0; r < 4; r++) { o[r] = s0[r]; o[4 + r] = s1[r]; o[8 + r] = s2[r]; o[12 + r] = s3[r]; }
}
static void pack(int m, int k, const double *a, int lda, double *o) {
  for (int i = 0; i < m; i += 4) for (int l = 0; l < k; l++) { const double *q = a + i + (long)l * lda; int e = m - i < 4 ? m - i : 4; for (int r = 0; r < 4; r++) *o++ = r < e ? q[r] : 0; }
}
// P[ri[i], ri[j]] -= (a a')[i, j] for j < q, i >= j (in strips of four)
static void less(int M, int q, int k, const double *a, int lda, double *P, int h, const int *ri, double *work) {
  double c[32];
  for (int k0 = 0; k0 < k; k0 += KC) { int kk = k - k0 < KC ? k - k0 : KC; pack(M, kk, a + (long)k0 * lda, lda, work);
    for (int j = 0; j < q; j += 4) { int je = q - j < 4 ? q - j : 4; const double *bj = work + (long)j * kk;
      for (int i = j; i < M;) { int two = i + 8 <= M, st = two ? 8 : 4; if (two) eight(kk, work + (long)i * kk, bj, c); else four(kk, work + (long)i * kk, bj, c);
        for (int o = 0; o < st; o += 4, i += 4) { int ie = M - i < 4 ? M - i : 4;
          if (ie == 4 && ri[i + 3] == ri[i] + 3) for (int g = 0; g < je; g++) { v2 *t = (v2 *)(P + ri[i] + (long)ri[j + g] * h); t[0] -= *(v2 *)(c + st * g + o); t[1] -= *(v2 *)(c + st * g + o + 2); }
          else for (int g = 0; g < je; g++) { double *t = P + (long)ri[j + g] * h; for (int r = 0; r < ie; r++) t[ri[i + r]] -= c[st * g + o + r]; } } } } }
}
// gives 0, or 1 + the column where the matrix stops being positive
OUT(factor) int factor(int m, int b, const int *sn, const int *rp, const int *rows, const int *lp, const int *up, const int *u, double *L, double *work, int *rel, int *ri) {
  for (int J = 0; J < m; J++) { int w = (sn[J + 1] - sn[J]) * b, h = (rp[J + 1] - rp[J]) * b; double *P = L + lp[J];
    for (int q = rp[J]; q < rp[J + 1]; q++) rel[rows[q]] = (q - rp[J]) * b;
    for (int e = up[J]; e < up[J + 1]; e++) { int d = u[3 * e], s = u[3 * e + 1], q = u[3 * e + 2], hd = (rp[d + 1] - rp[d]), wd = (sn[d + 1] - sn[d]) * b; int M = (hd - s) * b;
      for (int x = 0; x < hd - s; x++) { int g = rel[rows[rp[d] + s + x]]; for (int y = 0; y < b; y++) ri[x * b + y] = g + y; }
      less(M, q * b, wd, L + lp[d] + s * b, hd * b, P, h, ri, work); }
    for (int j = 0; j < w; j += NB) { int nb = w - j < NB ? w - j : NB; if (j) { for (int x = 0; x < h - j; x++) ri[x] = j + x; less(h - j, nb, j, P + j, h, P, h, ri, work); }
      for (int c = j; c < j + nb; c++) { double *C = P + (long)c * h; for (int k = j; k < c; k++) { const double *A = P + (long)k * h; double f = A[c]; for (int r = c; r < h; r++) C[r] -= f * A[r]; }
        double d = C[c]; if (!(d > 0)) return 1 + sn[J] * b + c; d = 1 / SQRT(d); for (int r = c; r < h; r++) C[r] *= d; } } }
  return 0;
}
OUT(solve) void solve(int m, int b, const int *sn, const int *rp, const int *rows, const int *lp, const double *L, double *x) {
  for (int J = 0; J < m; J++) { int f = sn[J] * b, w = (sn[J + 1] - sn[J]) * b, h = (rp[J + 1] - rp[J]) * b; const double *P = L + lp[J]; const int *R = rows + rp[J];
    for (int c = 0; c < w; c++) { const double *C = P + (long)c * h; double v = x[f + c] /= C[c]; for (int r = c + 1; r < w; r++) x[f + r] -= v * C[r]; for (int g = w / b; g < h / b; g++) { double *y = x + R[g] * b; const double *Q = C + g * b; for (int r = 0; r < b; r++) y[r] -= v * Q[r]; } } }
  for (int J = m - 1; J >= 0; J--) { int f = sn[J] * b, w = (sn[J + 1] - sn[J]) * b, h = (rp[J + 1] - rp[J]) * b; const double *P = L + lp[J]; const int *R = rows + rp[J];
    for (int c = w - 1; c >= 0; c--) { const double *C = P + (long)c * h; double v = x[f + c]; for (int r = c + 1; r < w; r++) v -= x[f + r] * C[r]; for (int g = w / b; g < h / b; g++) { const double *y = x + R[g] * b, *Q = C + g * b; for (int r = 0; r < b; r++) v -= y[r] * Q[r]; } x[f + c] = v / C[c]; } }
}
