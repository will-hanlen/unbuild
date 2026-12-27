// A short mark of everything that decides a result: the engine and the form. If one of them changes, results made before are out of date
import { createHash } from 'node:crypto'; import { readFileSync } from 'node:fs';
// a form is a file, or a name in a file that describes several: sets/cuttlebone/form.js#room
export const FORMS = ['sets/hive/room.json', 'forms/box.json', 'forms/shed.json', ...['room', 'apart', 'three', 'up', 'big', 'balcony', 'loose', 'ears'].map(n => 'sets/cuttlebone/form.js#' + n), ...['room', 'up', 'wide', 'loose'].map(n => 'sets/coral/form.js#' + n)], ENGINE = ['look.js', 'wood.js', 'delaunay.js', 'rest.js', 'chol.js', 'plan.js', 'numbers.c', 'numbers.js', 'numbers.wasm', 'numbers-fused.wasm'].map(f => 'engine/' + f);
// the fast part of the engine, for the tools: the fused one where this node knows it
export const wasm = () => { const [fast, plain] = ['-fused', ''].map(f => readFileSync(new URL(`../engine/numbers${f}.wasm`, import.meta.url))); return WebAssembly.validate(fast) ? fast : plain; };
// how many calculate at once: two, so that a laptop stays cool. More: AT_ONCE=4 node tools/run.mjs
export const HANDS = Array.from({ length: Math.max(1, +process.env.AT_ONCE || 2) }, (_, k) => k);
export const mark = form => { const h = createHash('sha256'); h.update(form.split('#')[1] ?? ''); for (const f of [...ENGINE, form.split('#')[0]]) h.update(readFileSync(new URL('../' + f, import.meta.url))); return h.digest('hex').slice(0, 12); };
export const load = async form => { const [f, n] = form.split('#'), at = new URL('../' + f, import.meta.url); return n ? (await import(at)).forms[n]() : JSON.parse(readFileSync(at)); };
export const markHive = () => { const h = createHash('sha256'); for (const f of ['engine/wood.js', 'engine/detail.js', ...ENGINE, 'sets/hive/strength.js', 'sets/hive/floor.js']) h.update(readFileSync(new URL('../' + f, import.meta.url))); h.update(JSON.stringify(JSON.parse(readFileSync(new URL('../sets/hive/runs.json', import.meta.url))).groups.flatMap(g => g.runs.map(r => r.room ?? r.floor)))); return h.digest('hex').slice(0, 12); };
