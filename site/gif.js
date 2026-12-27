// Writes a moving picture as a GIF, here in the browser. 255 colors for all frames, and what does not change from one frame to the next is left out
const bin = (d, i) => ((d[i] >> 3) << 10) | ((d[i + 1] >> 3) << 5) | (d[i + 2] >> 3);
// the colors: all that appear are sorted into boxes, and the box with the widest spread is cut in two until there are enough
export function colors(frames, most = 255) {
  const n = new Float64Array(32768), sum = [0, 1, 2].map(() => new Float64Array(32768)); for (const d of frames) for (let i = 0; i < d.length; i += 4) { const b = bin(d, i); n[b]++; for (let c = 0; c < 3; c++) sum[c][b] += d[i + c]; }
  const all = []; for (let b = 0; b < 32768; b++) if (n[b]) all.push({ b, n: n[b], c: sum.map(s => s[b] / n[b]) });
  const box = l => { let worst = 0, k = 0; const t = l.reduce((s, p) => s + p.n, 0), mean = [0, 1, 2].map(c => l.reduce((s, p) => s + p.c[c] * p.n, 0) / t); for (let c = 0; c < 3; c++) { const v = l.reduce((s, p) => s + (p.c[c] - mean[c]) ** 2 * p.n ** 0.6, 0); if (v > worst) { worst = v; k = c; } } return { l, k, worst, mean }; }, boxes = [box(all)];
  while (boxes.length < most) { const w = boxes.reduce((a, b) => (b.worst > a.worst ? b : a)); if (w.worst < 1) break; const { k, mean } = w; boxes.splice(boxes.indexOf(w), 1, box(w.l.filter(p => p.c[k] <= mean[k])), box(w.l.filter(p => p.c[k] > mean[k]))); }
  const table = boxes.map(b => b.mean.map(Math.round)), near = new Int16Array(32768).fill(-1); boxes.forEach((b, i) => { for (const p of b.l) near[p.b] = i; });
  return { table, of: (d, i) => { const b = bin(d, i); if (near[b] < 0) { let best = Infinity; table.forEach((t, j) => { const e = (t[0] - d[i]) ** 2 + (t[1] - d[i + 1]) ** 2 + (t[2] - d[i + 2]) ** 2; if (e < best) { best = e; near[b] = j; } }); } return near[b]; } };
}
export class Gif {
  constructor(w, h, palette) { Object.assign(this, { w, h, palette, out: new Uint8Array(1 << 20), n: 0, was: null, next: new Uint16Array(4096 * 256) }); const two = v => [v & 255, v >> 8]; this.put(...[...'GIF89a'].map(c => c.charCodeAt(0)), ...two(w), ...two(h), 0xf7, 0, 0); for (let i = 0; i < 256; i++) this.put(...(palette.table[i] ?? [0, 0, 0])); this.put(0x21, 0xff, 11, ...[...'NETSCAPE2.0'].map(c => c.charCodeAt(0)), 3, 1, 0, 0, 0); }
  put(...b) { if (this.n + b.length + 300 > this.out.length) { const o = new Uint8Array(this.out.length * 2); o.set(this.out); this.out = o; } for (const v of b) this.out[this.n++] = v; }
  // d: the pixels, wait: hundredths of a second. 255 is the color that lets the last frame show through
  add(d, wait) {
    const { w, h, palette, was } = this, now = new Uint8Array(w * h), px = new Uint8Array(w * h); for (let i = 0; i < now.length; i++) { now[i] = palette.of(d, i * 4); px[i] = was && was[i] === now[i] ? 255 : now[i]; } this.was = now;
    this.put(0x21, 0xf9, 4, was ? 5 : 4, wait & 255, wait >> 8, 255, 0, 0x2c, 0, 0, 0, 0, w & 255, w >> 8, h & 255, h >> 8, 0, 8);
    let bits = 9, code = 258, hold = 0, held = 0, at = this.n++, len = 0; const { next } = this; next.fill(0);
    const byte = v => { if (this.n + 300 > this.out.length) this.put(); this.out[this.n++] = v; if (++len === 255) { this.out[at] = 255; at = this.n++; len = 0; } }, send = c => { hold |= c << held; held += bits; while (held >= 8) { byte(hold & 255); hold >>>= 8; held -= 8; } };
    send(256); let cur = px[0]; for (let i = 1; i < px.length; i++) { const k = cur * 256 + px[i], t = next[k]; if (t) { cur = t; continue; } send(cur); if (code < 4096) { next[k] = code; if (code === 1 << bits) bits++; code++; } else { send(256); next.fill(0); bits = 9; code = 258; } cur = px[i]; }
    send(cur); send(257); if (held) byte(hold & 255); if (len) { this.out[at] = len; this.out[this.n++] = 0; } else this.out[at] = 0;
  }
  done() { this.put(0x3b); return new Blob([this.out.subarray(0, this.n)], { type: 'image/gif' }); }
}
