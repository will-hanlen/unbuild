// "Calculate again" beside a result: runs the same detailed test here, in the browser
import { bytes, json, worker } from './files.js';
export function again(el) {
  let w, now; const stop = () => { w?.terminate(); w = null; if (now) { now.disabled = false; now.textContent = 'Calculate again'; now = null; } };
  el.addEventListener('click', async e => {
    const b = e.target.closest('[data-run]'); if (!b) return; stop(); now = b; b.disabled = true; b.textContent = 'Calculating…'; const [set, g, r] = b.dataset.run.split('/'), say = t => { stop(); b.nextElementSibling.textContent = t; }; let run, wasm;
    try { run = (await json(`sets/${set}/runs.json`)).groups[g].runs[r]; wasm = await bytes('engine/numbers.wasm'); } catch (x) { if (now === b) say(x.message); return; } if (now !== b) return;
    w = worker(`sets/${set}/worker.js`); w.onerror = x => say(x.message || 'It did not start in this browser.');
    w.onmessage = ({ data: d }) => { window.repeated = d; say(d.error ?? (d.rest ? `${Math.round(d.share * 100)}%, ${d.mm.toFixed(1)} mm, in ${(d.ms / 1000).toFixed(1)} s` : 'It finds no place to rest.')); }; w.postMessage({ room: run.room, floor: run.floor, wasm });
  }); return stop;
}
