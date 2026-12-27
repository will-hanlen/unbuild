// Joins points in a plane to triangles, so that none lies inside the circle of another triangle (Bowyer and Watson, 1981). -> [[a, b, c]], all turning left
export function delaunay(P) {
  const n = P.length, X = P.map(p => p[0]), Y = P.map(p => p[1]), x0 = Math.min(...X), y0 = Math.min(...Y), d = Math.max(Math.max(...X) - x0, Math.max(...Y) - y0), Q = [...P.map(([x, y], k) => [(x - x0) / d + 1e-7 * ((k * 7919) % 101) / 101, (y - y0) / d + 1e-7 * ((k * 104729) % 97) / 97]), [-50, -50], [51, -50], [0.5, 90]]; // a hair of disorder: points on one line or circle have no single answer
  let T = [circle(n, n + 1, n + 2)];
  function circle(a, b, c) { const [ax, ay] = Q[a], bx = Q[b][0] - ax, by = Q[b][1] - ay, cx = Q[c][0] - ax, cy = Q[c][1] - ay, D = 2 * (bx * cy - by * cx), b2 = bx * bx + by * by, c2 = cx * cx + cy * cy, x = (cy * b2 - by * c2) / D, y = (bx * c2 - cx * b2) / D; return { t: [a, b, c], x: ax + x, y: ay + y, r: x * x + y * y }; }
  for (let k = 0; k < n; k++) { const [x, y] = Q[k], keep = [], rim = new Map(); for (const t of T) { if ((t.x - x) ** 2 + (t.y - y) ** 2 >= t.r) { keep.push(t); continue; } const [a, b, c] = t.t; for (const [p, q] of [[a, b], [b, c], [c, a]]) if (!rim.delete(q + ' ' + p)) rim.set(p + ' ' + q, [p, q]); } T = keep; for (const [p, q] of rim.values()) T.push(circle(p, q, k)); }
  return T.map(t => t.t).filter(t => t.every(a => a < n)).map(([a, b, c]) => ((P[b][0] - P[a][0]) * (P[c][1] - P[a][1]) - (P[b][1] - P[a][1]) * (P[c][0] - P[a][0]) > 0 ? [a, b, c] : [a, c, b]));
}
