// Runs every form through every kind of weather and writes tests/runs.json, with a mark of what made it. Only forms that changed, or all if the engine did. node tools/run.mjs (two at a time; all of them take about nine minutes)
import { existsSync, readFileSync as R, writeFileSync } from 'node:fs'; import { isMainThread, parentPort, Worker } from 'node:worker_threads'; import { load, mark, wasm as fast, FORMS, HANDS } from './mark.mjs'; import { Look, LOADS } from '../engine/look.js';
const at = f => new URL('../' + f, import.meta.url);
if (!isMainThread) { const wasm = fast(); let name, look; parentPort.on('message', async ([f, l]) => { if (f !== name) { look = new Look(await load(f), { wasm }); name = f; } const r = look.run(l); parentPort.postMessage({ load: l, rest: r.rest, share: +r.share.toFixed(4), mm: +r.moves.toFixed(2) }); }); }
else {
  const file = at('tests/runs.json'), old = existsSync(file) ? JSON.parse(R(file)).forms : [], keep = f => old.find(o => o.form === f && o.mark === mark(f)), got = new Map(), todo = FORMS.filter(f => !keep(f)).flatMap(f => LOADS.map((l, i) => [f, l, i]));
  // each worker stays with its part of the weather, so it builds a form only once
  await Promise.all(HANDS.map(k => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url)), mine = todo.filter(t => t[2] % HANDS.length === k); let n = 0; const next = () => (n < mine.length ? w.postMessage(mine[n]) : (w.terminate(), ok())); w.on('error', no).on('message', r => { const [f, , i] = mine[n++]; (got.get(f) ?? got.set(f, []).get(f))[i] = r; next(); }); next(); })));
  const forms = []; for (const f of FORMS) { if (!got.has(f)) { forms.push(keep(f)); continue; } const runs = got.get(f), { name, most } = await load(f); forms.push({ form: f, name, most, mark: mark(f), worst: runs.reduce((p, q) => (q.share > p.share ? q : p)), moves: Math.max(...runs.map(r => r.mm)), runs }); console.log(name, forms.at(-1).worst, forms.at(-1).moves); }
  writeFileSync(file, JSON.stringify({ by: 'node tools/run.mjs', loads: LOADS.length, forms }, null, 1).replace(/\{\s+("load"[^{}]*?)\s+\}/g, (_, x) => `{ ${x.replace(/\s*\n\s*/g, ' ')} }`) + '\n');
}
