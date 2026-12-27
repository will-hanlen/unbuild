// The fast way to rest (engine/once.js) against the judge (engine/rest.js), on sets with tight and with loose joints. node tools/check-once.mjs, about half a minute. Names of forms after it: only those
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads'; import { load, wasm } from './mark.mjs'; import { Look } from '../engine/look.js'; import { once } from '../engine/once.js';
// limits, set before the first run: strength used, and the largest movement in mm
const SHARE = 0.01, MM = 0.1, ALL = ['cuttlebone/form.js#room', 'cuttlebone/form.js#loose', 'coral/form.js#room', 'barnacle/form.js#loose'], LOADS = ['presses 0', 'lifts 45', 'snow 0'];
if (!isMainThread) for (const name of workerData) {
  const form = await load('sets/' + name), look = new Look(form, { wasm: wasm(), fine: form.fine }), judge = look.sys.rest, fast = once(look.sys);
  for (const l of LOADS) {
    look.sys.rest = judge; const a = look.run(l); look.sys.rest = fast; const b = look.run(l), far = [Math.abs(a.share - b.share), Math.abs(a.moves - b.moves)], good = a.rest && b.rest && far[0] < SHARE && far[1] < MM;
    parentPort.postMessage({ good, text: `${good ? 'ok   ' : 'WRONG'} ${name.padEnd(26)} ${l.padEnd(10)} strength ${far[0].toFixed(5)} apart, ${far[1].toFixed(3)} mm apart, ${(a.ms / 1000).toFixed(1)} s and ${(b.ms / 1000).toFixed(1)} s${a.rest ? '' : ', the judge finds no rest'}${b.rest ? '' : ', the fast way finds no rest'}` });
  }
} else {
  const todo = process.argv.length > 2 ? process.argv.slice(2) : ALL, hands = [[], []]; let bad = 0, n = 0; todo.forEach((f, i) => hands[i % 2].push(f));
  await Promise.all(hands.filter(h => h.length).map(h => new Promise((ok, no) => new Worker(new URL(import.meta.url), { workerData: h }).on('message', r => { n++; bad += !r.good; console.log(r.text); }).on('error', no).on('exit', ok))));
  console.log(bad || n !== todo.length * LOADS.length ? `WRONG: ${bad} of ${n}` : `all good, ${n} compared`); process.exitCode = bad || n !== todo.length * LOADS.length ? 1 : 0;
}
