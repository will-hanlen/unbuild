// What has to be found only once for each pattern: the order of the unknowns, and where every number of the factor goes. Plain JavaScript, no numbers of the matrix needed.
// K: symmetric, lower half by columns (p, i), unknowns in blocks of b (6 for a node: three moves, three turns)

// Minimum degree on the graph of nodes (Amestoy, Davis, Duff 1996): always take out next the node with about the fewest neighbors. What is taken out becomes an "element", a list of its neighbors
export function order(n, ptr, adj) {
  const vars = [], els = [], deg = new Int32Array(n), dead = new Uint8Array(n), size = new Int32Array(n).fill(1), mark = new Int32Array(n).fill(-1), w = new Int32Array(n), seen = new Int32Array(n).fill(-1), next = new Int32Array(n), prev = new Int32Array(n), head = new Int32Array(n + 1).fill(-1), kids = Array.from({ length: n }, () => null), out = [];
  const put = v => { const d = deg[v]; next[v] = head[d]; prev[v] = -1; if (head[d] >= 0) prev[head[d]] = v; head[d] = v; }, take = v => { if (prev[v] >= 0) next[prev[v]] = next[v]; else head[deg[v]] = next[v]; if (next[v] >= 0) prev[next[v]] = prev[v]; };
  for (let v = 0; v < n; v++) { vars[v] = Array.from(adj.subarray(ptr[v], ptr[v + 1])); els[v] = []; deg[v] = vars[v].length; put(v); }
  const elem = []; let left = n, low = 0, tick = 0;                       // dead: 1 taken out, 2 joined to a twin; elem[e]: living neighbors of element e
  while (left > 0) {
    while (head[low] < 0) low++;
    const p = head[low]; take(p); dead[p] = 1; mark[p] = p; const L = [];
    for (const v of vars[p]) if (!dead[v] && mark[v] !== p) { mark[v] = p; L.push(v); }
    for (const e of els[p]) { if (!elem[e]) continue; for (const v of elem[e]) if (!dead[v] && mark[v] !== p) { mark[v] = p; L.push(v); } elem[e] = null; }
    out.push(p); left -= size[p]; elem[p] = L; vars[p] = els[p] = null; let all = 0; for (const v of L) all += size[v];
    for (const v of L) for (const e of els[v]) { if (!elem[e]) continue; if (seen[e] !== tick) { seen[e] = tick; let s = 0; elem[e] = elem[e].filter(u => !dead[u] && (s += size[u], true)); w[e] = s; } w[e] -= size[v]; }
    tick++; const same = new Map();
    for (const v of L) {
      take(v); let d = all - size[v], h = 0; const E = [p], V = [];
      for (const e of els[v]) if (elem[e] && e !== p) { if (w[e] > 0) { d += w[e]; E.push(e); h += e; } else if (w[e] === 0) elem[e] = null; }
      for (const u of vars[v]) if (!dead[u] && mark[u] !== p) { d += size[u]; V.push(u); h += u; }
      els[v] = E; vars[v] = V; deg[v] = Math.min(d, left - size[v], deg[v] + all - size[v]); const k = h % 1e6, l = same.get(k); l ? l.push(v) : same.set(k, [v]);
    }
    for (const l of same.values()) for (let a = 0; a < l.length; a++) { const v = l[a]; if (dead[v]) continue; for (let c = a + 1; c < l.length; c++) { const u = l[c]; if (dead[u] || els[u].length !== els[v].length || vars[u].length !== vars[v].length) continue; const S = new Set([...els[v], ...vars[v].map(q => ~q)]); if (els[u].every(q => S.has(q)) && vars[u].every(q => S.has(~q))) { dead[u] = 2; size[v] += size[u]; (kids[v] ??= []).push(u); deg[v] = Math.max(0, deg[v] - size[u]); } } }
    elem[p] = L.filter(v => !dead[v]); for (const v of elem[p]) { put(v); if (deg[v] < low) low = deg[v]; }
  }
  const perm = [], walk = v => { perm.push(v); if (kids[v]) kids[v].forEach(walk); }; out.forEach(walk); return Int32Array.from(perm);
}

// For large buildings: cut the building in two with a flat cut, as few nodes on it as possible, each half again, and so on. The nodes on the cuts come last. Often needs less arithmetic than the way above, for the largest building half. X: where each node is
export function cuts(n, ptr, adj, X, leaf = 80) {
  const side = new Int8Array(n).fill(-1), id = new Int32Array(n), few = l => { const q = [0], a = []; l.forEach((v, k) => { id[v] = k; side[v] = 2; }); for (const v of l) { for (let e = ptr[v]; e < ptr[v + 1]; e++) if (side[adj[e]] === 2) a.push(id[adj[e]]); q.push(a.length); } for (const v of l) side[v] = -1; return Array.from(order(l.length, Int32Array.from(q), Int32Array.from(a)), k => l[k]); };
  // the fewest nodes that touch every line from side 0 to side 1 (Konig: as many as there are pairs)
  const between = l => {
    const of = new Map(), to = new Map(), A = l.filter(v => { if (side[v] === 0) for (let e = ptr[v]; e < ptr[v + 1]; e++) if (side[adj[e]] === 1) return true; return false; });
    const pair = (v, seen) => { for (let e = ptr[v]; e < ptr[v + 1]; e++) { const u = adj[e]; if (side[u] !== 1 || seen.has(u)) continue; seen.add(u); if (!of.has(u) || pair(of.get(u), seen)) { of.set(u, v); to.set(v, u); return true; } } return false; }; for (const v of A) pair(v, new Set());
    const a = new Set(A.filter(v => !to.has(v))), b = new Set(), todo = [...a]; while (todo.length) { const v = todo.pop(); for (let e = ptr[v]; e < ptr[v + 1]; e++) { const u = adj[e]; if (side[u] === 1 && !b.has(u)) { b.add(u); const w = of.get(u); if (!a.has(w)) { a.add(w); todo.push(w); } } } } return [...A.filter(v => !a.has(v)), ...b];
  };
  const go = l => {
    if (l.length <= leaf) return few(l); let best = null;
    for (const w of [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 0, -1]]) { const far = new Map(l.map(v => [v, X[v][0] * w[0] + X[v][1] * w[1] + X[v][2] * w[2]])), o = Float64Array.from(far.values()).sort();
      for (const t of [0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7]) { const c = o[Math.floor(l.length * t)] - 1e-6; let a = 0; for (const v of l) a += side[v] = far.get(v) < c ? 0 : 1; if (a < l.length / 4 || a > l.length * 3 / 4) continue; const cut = between(l); for (const v of cut) a -= side[v]; const cost = cut.length * (1 + 0.3 * Math.abs(l.length - cut.length - 2 * a) / l.length); if (!best || cost < best.cost) best = { cost, cut, far, c }; } }
    for (const v of l) side[v] = -1; if (!best) return few(l); const { cut, far, c } = best, on = new Set(cut), half = s => l.filter(v => !on.has(v) && far.get(v) < c === s); return [...go(half(true)), ...go(half(false)), ...few(cut)];
  };
  return Int32Array.from(go(Array.from({ length: n }, (_, v) => v)));
}

// X: where the nodes are, if known: then both orders are counted and the one with less arithmetic is taken
export function plan(n, p, i, b = 6, X) { const a = layout(n, p, i, b); if (!X || a.N < 1000) return a; const c = layout(n, p, i, b, X); return c.flops < a.flops ? c : a; }
function layout(n, p, i, b, X) {
  const N = n / b, t0 = performance.now(), last = new Int32Array(N).fill(-1), cnt = new Int32Array(N + 1), pairs = [];
  for (let c = 0; c < N; c++) for (let k = p[c * b]; k < p[c * b + b]; k++) { const r = i[k] / b | 0; if (r !== c && last[r] !== c) { last[r] = c; pairs.push(r, c); cnt[r + 1]++; cnt[c + 1]++; } }
  for (let c = 0; c < N; c++) cnt[c + 1] += cnt[c]; const ptr = cnt.slice(), adj = new Int32Array(pairs.length); { const at = cnt.slice(); for (let k = 0; k < pairs.length; k += 2) { adj[at[pairs[k]]++] = pairs[k + 1]; adj[at[pairs[k + 1]]++] = pairs[k]; } }
  let perm = X ? cuts(N, ptr, adj, X) : order(N, ptr, adj), inv = new Int32Array(N); const t1 = performance.now(), invert = () => perm.forEach((v, k) => inv[v] = k); invert();
  // the tree: who must wait for whom. Then an order in which every branch stands together
  const parent = new Int32Array(N).fill(-1), anc = new Int32Array(N).fill(-1); for (let k = 0; k < N; k++) for (let q = ptr[perm[k]]; q < ptr[perm[k] + 1]; q++) for (let r = inv[adj[q]]; r < k && r !== -1;) { const nx = anc[r]; anc[r] = k; if (nx === -1) { parent[r] = k; break; } if (nx === k) break; r = nx; }
  const first = new Int32Array(N).fill(-1), sib = new Int32Array(N).fill(-1), post = []; for (let v = N - 1; v >= 0; v--) if (parent[v] >= 0) { sib[v] = first[parent[v]]; first[parent[v]] = v; }
  for (let r = 0; r < N; r++) if (parent[r] < 0) { const st = [r]; while (st.length) { const v = st[st.length - 1], c = first[v]; if (c >= 0) { first[v] = sib[c]; st.push(c); } else { post.push(v); st.pop(); } } }
  const np = new Int32Array(N); post.forEach((v, k) => np[v] = k); const par = new Int32Array(N); post.forEach((v, k) => par[k] = parent[v] < 0 ? -1 : np[parent[v]]); perm = Int32Array.from(post, v => perm[v]); invert();
  // rows of every column of the factor, then columns with the same rows become one block; nearly the same ones too
  const rows = [], kidsOf = Array.from({ length: N }, () => []), mk = new Int32Array(N).fill(-1); par.forEach((q, k) => q >= 0 && kidsOf[q].push(k));
  for (let k = 0; k < N; k++) { const l = []; mk[k] = k; for (let q = ptr[perm[k]]; q < ptr[perm[k] + 1]; q++) { const r = inv[adj[q]]; if (r > k && mk[r] !== k) { mk[r] = k; l.push(r); } } for (const c of kidsOf[k]) for (const r of rows[c]) if (r > k && mk[r] !== k) { mk[r] = k; l.push(r); } rows.push(l); }
  let S = []; const own = new Int32Array(N); for (let k = 0; k < N; k++) { const s = S[S.length - 1]; if (s && par[k - 1] === k && rows[k - 1].length === rows[k].length + 1 && kidsOf[k].length === 1) s.to = k + 1; else S.push({ from: k, to: k + 1, zeros: 0 }); }
  const st = []; for (const s of S) { for (;;) { const c = st[st.length - 1]; if (!c || c.to !== s.from || par[c.to - 1] !== s.from) break; const wc = c.to - c.from, ws = s.to - s.from, hc = rows[c.to - 1].length, hs = ws + rows[s.to - 1].length, z = c.zeros + s.zeros + wc * (hs - hc), W = wc + ws, tot = W * (W + 1) / 2 + W * rows[s.to - 1].length, f = z / tot; if (!(W * b <= 24 || (W * b <= 48 && f < .5) || (W * b <= 96 && f < .12) || f < .05)) break; st.pop(); s.from = c.from; s.zeros = z; } st.push(s); } S = st;
  const m = S.length, sn = new Int32Array(m + 1), rp = new Int32Array(m + 1), lp = new Float64Array(m + 1), R = []; let flops = 0, tall = 0;
  S.forEach((s, k) => { sn[k] = s.from; for (let v = s.from; v < s.to; v++) { own[v] = k; R.push(v); } const l = rows[s.to - 1].sort((x, y) => x - y); for (const r of l) R.push(r); rp[k + 1] = R.length; const h = (rp[k + 1] - rp[k]) * b, w = (s.to - s.from) * b; lp[k + 1] = lp[k] + h * w; tall = Math.max(tall, h); for (let q = 0; q < w; q++) flops += (h - q) ** 2; }); sn[m] = N;
  const ups = Array.from({ length: m }, () => []); for (let d = 0; d < m; d++) for (let q = rp[d] + sn[d + 1] - sn[d]; q < rp[d + 1];) { const J = own[R[q]], from = q; while (q < rp[d + 1] && own[R[q]] === J) q++; ups[J].push(d, from - rp[d], q - from); }
  const up = new Int32Array(m + 1); ups.forEach((l, k) => up[k + 1] = up[k] + l.length / 3); const u = Int32Array.from(ups.flat());
  // where each number of K goes
  const to = new Int32Array(p[n]), pos = new Int32Array(N), byBlock = Array.from({ length: m }, () => []); for (let c = 0; c < N; c++) byBlock[own[inv[c]]].push(c);
  const put = (k, r, c, J) => { to[k] = lp[J] + pos[r / b | 0] * b + r % b + (c - sn[J] * b) * (rp[J + 1] - rp[J]) * b; };
  const later = Array.from({ length: m }, () => []); for (let c = 0; c < n; c++) { const C = inv[c / b | 0] * b + c % b; for (let k = p[c]; k < p[c + 1]; k++) { const Q = inv[i[k] / b | 0] * b + i[k] % b, lo = Math.min(C, Q), hi = Math.max(C, Q); later[own[lo / b | 0]].push(k, hi, lo); } }
  for (let J = 0; J < m; J++) { for (let q = rp[J]; q < rp[J + 1]; q++) pos[R[q]] = q - rp[J]; const l = later[J]; for (let q = 0; q < l.length; q += 3) put(l[q], l[q + 1], l[q + 2], J); }
  return { n, b, N, m, perm, sn, rp, rows: Int32Array.from(R), lp: Int32Array.from(lp), up, u, to, size: lp[m], flops, tall, ms: { order: t1 - t0, rest: performance.now() - t1 } };
}
