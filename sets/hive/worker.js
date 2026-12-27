// One detailed run beside the page. In: { room or floor, wasm }. Out: { rest, share, mm } or { error }
import { test } from './strength.js';
import { testFloor } from './floor.js';
onmessage = ({ data: { room, floor, wasm } }) => { const t = performance.now(); try { const r = room ? test(room, wasm) : testFloor(floor, wasm); postMessage({ rest: r.rest, share: r.share, mm: Math.max(r.moves, r.all ?? 0), ms: performance.now() - t }); } catch (e) { postMessage({ error: e.message }); } };
