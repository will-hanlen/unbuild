// Runs every form through every kind of weather and writes tests/runs.json, with a mark of what made it. node tools/run.mjs (two at a time, a quarter of a minute)
import { readFileSync as R, writeFileSync } from 'node:fs'; import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads'; import { mark, FORMS } from './mark.mjs'; import { Look, LOADS } from '../engine/look.js';
const at = f => new URL('../' + f, import.meta.url), read = f => JSON.parse(R(at(f)));
if (!isMainThread) { const wasm = R(at('engine/numbers.wasm')); parentPort.postMessage(FORMS.map(f => { const L = new Look(read(f), { wasm }); return LOADS.map((l, i) => { if (i % 2 !== workerData) return null; const r = L.run(l); return { load: l, rest: r.rest, share: +r.share.toFixed(4), mm: +r.moves.toFixed(2) }; }); })); }
else {
  const [a, b] = await Promise.all([0, 1].map(k => new Promise((ok, no) => new Worker(new URL(import.meta.url), { workerData: k }).on('message', ok).on('error', no))));
  const forms = FORMS.map((f, k) => { const runs = LOADS.map((_, i) => a[k][i] ?? b[k][i]), worst = runs.reduce((p, q) => (q.share > p.share ? q : p)); return { form: f, name: read(f).name, mark: mark(f), worst, moves: Math.max(...runs.map(r => r.mm)), runs }; });
  writeFileSync(at('tests/runs.json'), JSON.stringify({ by: 'node tools/run.mjs', loads: LOADS.length, forms }, null, 1).replace(/\{\s+("load"[^{}]*?)\s+\}/g, (_, x) => `{ ${x.replace(/\s*\n\s*/g, ' ')} }`) + '\n'); for (const f of forms) console.log(f.name, f.worst);
}
