// Lets the wind come from 36 directions and not only from eight: node tools/turns.mjs sets/cuttlebone/form.js#three. Prints every weather in which the building fails. Two at a time, about ten minutes for a large form
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads'; import { load, wasm as fast, HANDS } from './mark.mjs'; import { Look } from '../engine/look.js';
const MOST = 20, all = [...['presses', 'lifts', 'half'].flatMap(k => Array.from({ length: 36 }, (_, i) => `${k} ${i * 10}`)), 'snow 0'];
if (!isMainThread) { const form = await load(workerData), look = new Look(form, { wasm: fast(), fine: form.fine }); parentPort.on('message', l => { const r = look.run(l); parentPort.postMessage([l, r.rest, r.share, r.moves]); }); parentPort.postMessage(null); }
else {
  const form = process.argv[2]; if (!form) throw new Error('which form? See tools/mark.mjs'); const todo = [...all], got = [];
  await Promise.all(HANDS.map(() => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: form }); w.on('error', no).on('message', m => { if (m) got.push(m); const l = todo.shift(); l ? w.postMessage(l) : (w.terminate(), ok()); }); })));
  const bad = got.filter(([, rest, share, mm]) => !rest || share > 1 || mm > MOST); for (const [l, rest, share, mm] of bad) console.log(l.padEnd(12), rest ? `${Math.round(share * 100)}% ${mm.toFixed(1)} mm` : 'falls'); console.log(`${got.length - bad.length} of ${got.length} pass, at most ${Math.round(100 * Math.max(...got.map(g => g[2])))}% and ${Math.max(...got.map(g => g[3])).toFixed(1)} mm`);
}
