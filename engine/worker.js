// Runs quick looks beside the page, so that it stays smooth. In: { n, form, gone, load, wasm }. Out: { n, .. } or { n, error }
import { Look } from './look.js';
let key, look;
onmessage = ({ data: { n, name, form, gone, load, wasm } }) => {
  try { const k = name + gone.join(); if (k !== key) { look = new Look(form, { gone, wasm }); key = k; } const { U, ...r } = look.run(load); postMessage({ n, ...r }); } catch (e) { key = null; postMessage({ n, error: e.message }); }
};
