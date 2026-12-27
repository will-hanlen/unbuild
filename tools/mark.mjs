// A short mark of everything that decides a result: the engine and the form. If one of them changes, results made before are out of date
import { createHash } from 'node:crypto'; import { readFileSync } from 'node:fs';
export const FORMS = ['sets/hive/room.json', 'forms/box.json', 'forms/shed.json'], ENGINE = ['look.js', 'delaunay.js', 'rest.js', 'chol.js', 'plan.js', 'numbers.c', 'numbers.js', 'numbers.wasm'].map(f => 'engine/' + f);
export const mark = form => { const h = createHash('sha256'); for (const f of [...ENGINE, form]) h.update(readFileSync(new URL('../' + f, import.meta.url))); return h.digest('hex').slice(0, 12); };
