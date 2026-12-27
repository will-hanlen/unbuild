// Fingers and mouse on a picture: drag turns it. free: the picture has the screen to itself, so dragging up, zooming and moving work too
export function turnable(p, { free = false, tap } = {}) {
  const c = p.canvas, on = new Map(); let due = 0, still = 0, moved = 0, wide = 0, many = false; c.style.touchAction = free ? 'none' : 'pan-y pinch-zoom'; c.style.cursor = 'grab';
  const redraw = () => { due ||= requestAnimationFrame(() => { due = 0; p.draw(false); }); clearTimeout(still); still = setTimeout(rest, 180); }, rest = () => { if (!on.size) p.draw(); };
  c.onpointerdown = e => { p.held = true; on.set(e.pointerId, [e.clientX, e.clientY]); c.setPointerCapture(e.pointerId); wide = 0; if (on.size === 1) { moved = 0; many = false; } else many = true; };
  c.onpointermove = e => { const q = on.get(e.pointerId); if (!q) return; const dx = e.clientX - q[0], dy = e.clientY - q[1]; on.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy); if (!dx && !dy) return;
    if (free && on.size === 2) { const [a, b] = [...on.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (wide) p.zoom = Math.max(0.3, Math.min(12, (p.zoom * d) / wide)); wide = d; slide(dx / 2, dy / 2); } else if (free && (e.shiftKey || e.buttons & 2)) slide(dx, dy);
    else { p.round -= dx * 0.008; if (free || e.pointerType === 'mouse') p.over -= dy * 0.006; } redraw(); };
  const slide = (dx, dy) => { p.move[0] -= dx / c.clientHeight; p.move[1] += dy / c.clientHeight; };
  c.onpointerup = c.onpointercancel = e => { clearTimeout(still); still = setTimeout(rest, 180); const had = on.delete(e.pointerId); p.held = on.size > 0; if (had && moved < (e.pointerType === 'mouse' ? 5 : 12) && !many && e.type === 'pointerup') tap?.(e); };
  if (free) { c.oncontextmenu = e => e.preventDefault(); c.onwheel = e => { e.preventDefault(); p.zoom = Math.max(0.3, Math.min(12, p.zoom * Math.exp(-e.deltaY * 0.0015))); redraw(); }; }
  return redraw;
}
