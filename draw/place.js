// Where the names go: small, in the free space left and right of the drawing, so that they never lie on a piece while there is room.
// points: [{ x, y, text }] in pixels. wide: [left, right], how far the drawing reaches. -> the same points with side, X (where the text starts) and Y
export function place(points, w, h, [left, right], size, widthOf) {
  const line = size + 4,
    top = 46 + line / 2, // below the buttons
    low = h - line / 2 - 4,
    middle = w / 2,
    room = Math.max(1, Math.floor((low - top) / line) + 1),
    sides = [[], []];
  for (const p of [...points].sort((p, q) => Math.abs(q.x - middle) - Math.abs(p.x - middle))) {
    const own = p.x < middle ? 0 : 1;
    // names near the middle go where there are fewer
    const side = Math.abs(p.x - middle) < w * 0.08 && sides[own].length > sides[1 - own].length ? 1 - own : own;
    if (sides[side].length < room) sides[side].push(p);
    else if (sides[1 - side].length < room) sides[1 - side].push(p);
  }
  return sides.flatMap((list, side) => {
    list.sort((p, q) => p.y - q.y);
    const Y = list.map(p => Math.max(top, Math.min(low, p.y)));
    for (let i = 1; i < Y.length; i++) Y[i] = Math.max(Y[i], Y[i - 1] + line);
    for (let i = Y.length - 1; i >= 0; i--) Y[i] = Math.min(Y[i], i === Y.length - 1 ? low : Y[i + 1] - line);
    return list.map((p, i) => {
      const W = widthOf(p.text),
        X = side ? Math.min(w - W - 6, right + 12) : Math.max(W + 6, left - 12);
      return { ...p, side, X, Y: Y[i], W };
    });
  });
}
