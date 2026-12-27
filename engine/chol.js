// new Chol(n, p, i, wasm) once for a pattern; .factor(v) and .solve(r) as often as needed. wasm: bytes of numbers.wasm, or nothing for plain JavaScript. X: where the nodes are, if known: large buildings then go faster
import { plan } from './plan.js';
import * as plain from './numbers.js';
export class Chol {
  constructor(n, p, i, wasm, X, b = 6) {
    const s = this.s = plan(n, p, i, b, X), lists = ['sn', 'rp', 'rows', 'lp', 'up', 'u']; let at = 1 << 16; const room = (len, by) => { at = (at + 15) & ~15; const o = at; at += len * by; return o; };
    if (wasm) { const o = {}; for (const k of lists) o[k] = room(s[k].length, 4); o.rel = room(s.N, 4); o.ri = room(s.tall + 8, 4); o.x = room(n, 8); o.work = room((s.tall + 8) * 200, 8); o.L = room(s.size, 8); const memory = new WebAssembly.Memory({ initial: Math.ceil(at / 65536) + 1 }), e = new WebAssembly.Instance(new WebAssembly.Module(wasm), { env: { memory } }).exports, B = memory.buffer;
      for (const k of lists) new Int32Array(B, o[k], s[k].length).set(s[k]); this.L = new Float64Array(B, o.L, s.size); this.x = new Float64Array(B, o.x, n); this.go = () => e.factor(s.m, b, o.sn, o.rp, o.rows, o.lp, o.up, o.u, o.L, o.work, o.rel, o.ri); this.back = () => e.solve(s.m, b, o.sn, o.rp, o.rows, o.lp, o.L, o.x); this.bytes = B.byteLength;
    } else { this.L = new Float64Array(s.size); this.x = new Float64Array(n); const work = new Float64Array((s.tall + 8) * 200), rel = new Int32Array(s.N), ri = new Int32Array(s.tall + 8); this.go = () => plain.factor(s.m, b, s.sn, s.rp, s.rows, s.lp, s.up, s.u, this.L, work, rel, ri); this.back = () => plain.solve(s.m, b, s.sn, s.rp, s.rows, s.lp, this.L, this.x); this.bytes = 8 * s.size; }
  }
  factor(v) { const { to } = this.s, L = this.L; L.fill(0); for (let k = 0; k < v.length; k++) L[to[k]] += v[k]; const bad = this.go(); if (bad) throw new Error('not firm'); return this; }
  solve(r) { const { perm, N, b } = this.s, x = this.x, o = new Float64Array(r.length); for (let k = 0; k < N; k++) for (let c = 0; c < b; c++) x[k * b + c] = r[perm[k] * b + c]; this.back(); for (let k = 0; k < N; k++) for (let c = 0; c < b; c++) o[perm[k] * b + c] = x[k * b + c]; return o; }
}
