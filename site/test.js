// The strength test on the page: the form that is calculated is also the form that is drawn
import { T, G, UNIT, from, ground, line } from '../draw/base.js';
import { edges } from '../draw/edges.js';
import { Picture } from '../draw/stage.js';
import { turnable } from '../draw/turn.js';
import { bytes, json, module, touch, worker } from './files.js';
export const FORMS = ['sets/hive/room.json', 'sets/cuttlebone/form.js#room', 'forms/box.json', 'forms/shed.json'], LEAN = 20;
const load1 = async f => { const [u, n] = f.split('#'); return n ? (await module(u)).forms[n]() : json(u); };
const KINDS = [['presses', 'Storm that presses'], ['lifts', 'Storm that lifts'], ['snow', 'Snow all over'], ['half', 'Snow on one half']];
const PLACE = { seam: 'The seam between two plates', foot: 'A foot on the ground', skin: 'The face of a plate', joint: 'A joint between two sticks', 'joint turns': 'A joint that turns', stick: 'A stick', buckles: 'A stick that bows out' };
// light: hardly used. dark: close to breaking. Nearly black: broken
const STOPS = [[0, 0xf4e8cf], [0.35, 0xeda64c], [0.7, 0xc94f2e], [1, 0x7a1d10], [1.001, 0x240606]], shade = s => { let k = 1; while (k < STOPS.length - 1 && s > STOPS[k][0]) k++; const [a, c] = STOPS[k - 1], [b, d] = STOPS[k]; return new T.Color(c).lerp(new T.Color(d), Math.min(1, Math.max(0, (s - a) / (b - a)))); };
const V = p => new T.Vector3(...p).divideScalar(UNIT), WORDS = { strip: 'Strip', triangle: 'Triangle', bar: 'Side of a folded bar', wall: 'Wall plate', deck: 'Roof plate', ceiling: 'Ceiling tile', floor: 'Floor tile', roof: 'Roof tile', web: 'Short strip', edge: 'Short strip', post: 'Post', beam: 'Beam', brace: 'Slanted stick', cover: 'Cloth' };
function drawn(form) {
  const at = Object.values({ ...form.plates, ...form.sticks }).flatMap(p => p.at), size = Math.max(...at.map(p => Math.hypot(p[0], p[2]))), mid = [0, 2].map(k => (Math.min(...at.map(p => p[k])) + Math.max(...at.map(p => p[k]))) / 2), piece = new Map(), arrow = new T.Group();
  const put = (g, name, kind) => { const m = new T.Mesh(g, new T.MeshLambertMaterial({ color: 0xf4e8cf, side: T.DoubleSide })), l = new T.LineSegments(edges(g, 25), line); m.add(l); m.userData = { name, kind }; piece.set(name, m); G.add(m); };
  const view = { cam: from([35, 26]), near: 0.98, counts: {}, piece, arrow, reach: size, build() {
    ground(0); for (const [n, p] of Object.entries(form.plates ?? {})) { const k = form.kinds[p.kind], t = (k.deep ?? 30) / UNIT, P = p.at.map(V), x = P[1].clone().sub(P[0]).normalize(), z = new T.Vector3(); for (let i = 1; i + 1 < P.length; i++) z.add(P[i].clone().sub(P[0]).cross(P[i + 1].clone().sub(P[0]))); z.normalize(); const y = z.clone().cross(x), c = P.reduce((s, q) => s.add(q), new T.Vector3()).divideScalar(P.length);
      const g = new T.ExtrudeGeometry(new T.Shape(P.map(q => { const d = q.clone().sub(c); return new T.Vector2(d.dot(x) * 0.985, d.dot(y) * 0.985); })), { depth: t, bevelEnabled: false }).translate(0, 0, -t / 2).applyMatrix4(new T.Matrix4().makeBasis(x, y, z).setPosition(c)); put(g, n, p.kind); }
    for (const [n, s] of Object.entries(form.sticks ?? {})) { const [w, h] = form.kinds[s.kind].size, a = V(s.at[0]), b = V(s.at[1]), x = b.clone().sub(a), L = x.length(); x.normalize(); const y = new T.Vector3(...(Math.abs(x.y) < 0.9 ? [0, 1, 0] : [1, 0, 0])).cross(x).normalize(); put(new T.BoxGeometry(L, w / UNIT, h / UNIT).applyMatrix4(new T.Matrix4().makeBasis(x, y, x.clone().cross(y)).setPosition(a.add(b).multiplyScalar(0.5))), n, s.kind); }
    const blue = new T.MeshLambertMaterial({ color: 0x9fd0e8 }), l = size / UNIT * 0.42; arrow.add(new T.Mesh(new T.CylinderGeometry(1, 1, l, 12).rotateZ(Math.PI / 2).translate(l / 2 + 6, 0, 0), blue), new T.Mesh(new T.ConeGeometry(3.2, 8, 16).rotateZ(Math.PI / 2).translate(3, 0, 0), blue)); arrow.traverse(m => (m.userData.ground = true)); G.add(arrow);
    return () => {}; } };
  view.point = (deg, on) => { arrow.visible = on; const a = (deg * Math.PI) / 180, r = (size * 1.12) / UNIT; arrow.position.set(mid[0] / UNIT + r * Math.cos(a), 34, mid[1] / UNIT - r * Math.sin(a)); arrow.rotation.y = a; };
  return view;
}
// el: where it goes. With data-form it shows that one building and no list
export async function test(el) {
  const list = el.dataset.form ? [el.dataset.form] : FORMS, forms = await Promise.all(list.map(load1)), wasm = await bytes('engine/numbers.wasm'), before = el.dataset.form && (await json('tests/best.json')); let w = worker('engine/worker.js'), n = 0, busy = false, again = false, view, p, form, name, gone = [], kind = 'presses', deg = 30, first;
  el.innerHTML = `<div class="test"><div><div class="picture"><canvas aria-label="The building, colored by load"></canvas></div><div class="ramp" style="background:linear-gradient(90deg,${STOPS.slice(0, 4).map(([s, c]) => `#${c.toString(16)} ${s * 100}%`)})"></div><div class="ends"><span>Hardly used</span><span>About to break</span></div></div><div>${list.length > 1 ? `<h3 style="margin-top:0">Building</h3><select aria-label="Building">${forms.map((f, i) => `<option value="${i}">${f.name}</option>`).join('')}</select><h3>Weather</h3>` : '<h3 style="margin-top:0">Weather</h3>'}<div class="choices">${KINDS.map(([k, t]) => `<button data-kind="${k}">${t}</button>`).join('')}</div><label class="slide"><span>Comes from</span><input type="range" min="0" max="350" step="10" value="${deg}"></label><div class="verdict" aria-live="polite"></div><div class="filter gone"></div><p class="soft">${touch() ? 'Tap' : 'Click'} a piece to take it out.</p></div></div>`;
  const $ = q => el.querySelector(q), say = $('.verdict'), canvas = $('canvas'), word = i => `${WORDS[(form.plates?.[i] ?? form.sticks?.[i] ?? { kind: 'cover' }).kind] ?? i}`;
  const paint = r => { for (const [i, m] of view.piece) { m.visible = !gone.includes(i); m.material.color.copy(shade(r?.pieces?.[i] ?? 0)); } view.point(deg, kind !== 'snow'); p.draw(); };
  const answer = r => {
    if (r.error) { say.className = 'verdict bad'; say.innerHTML = `<b>No answer</b>${r.error}`; return; }
    const [what, t] = Object.entries(r.top).sort((a, b) => b[1].share - a[1].share)[0] ?? ['', { share: 0 }], bad = !r.rest || r.share > 1 || r.moves > LEAN;
    say.className = 'verdict ' + (bad ? 'bad' : 'ok'); say.innerHTML = `<b>${!r.rest ? 'It falls' : r.share > 1 ? 'Too weak' : r.moves > LEAN ? 'Moves too much' : 'It stands'}</b>${r.rest ? `Weakest: ${(PLACE[what] ?? what).toLowerCase()}, ${Math.round(t.share * 100)}% of its strength.<br>It moves ${r.moves.toFixed(1)} mm. We allow ${LEAN}.` : 'It finds no place to rest.'}<br><span class="soft">${r.known ? 'We calculated this one before.' : `Calculated just now, in ${r.ms < 100 ? 'less than 0.1' : (r.ms / 1000).toFixed(1)} s.`}</span>`; paint(r);
  };
  const known = () => { const r = !gone.length && before?.runs[`${kind} ${kind === 'snow' ? 0 : deg}`]; return r && { ...r, known: true, top: { [r.what]: { share: r.share } }, pieces: Object.fromEntries(before.names.map((m, i) => [m, r.pieces[i] / 100])) }; };
  const run = () => { const r = known(); if (r) { n++; again = false; answer(r); window.tested = r; return; } if (busy) { again = true; return; } busy = true; say.className = 'verdict'; say.innerHTML = `<b>Calculating…</b>${before ? 'Your browser works out the whole building again without that piece. This takes about 15 seconds.' : ''}`; w.postMessage({ n: ++n, name, form, gone, load: `${kind} ${kind === 'snow' ? 0 : deg}`, wasm }); };
  w.onmessage = ({ data }) => { busy = false; if (again) { again = false; return run(); } if (data.n === n) answer(data); window.tested = data; }; w.onerror = e => answer({ error: e.message || 'The calculation did not start in this browser.' });
  const chips = () => { el.querySelectorAll('[data-kind]').forEach(b => b.setAttribute('aria-pressed', b.dataset.kind === kind)); $('label.slide').hidden = kind === 'snow'; $('.gone').innerHTML = gone.map(i => `<button data-back="${i}">Put back: ${word(i)}</button>`).join(''); };
  const load = i => { form = forms[i]; name = list[i]; gone = []; view = drawn(form); p = new Picture(view, canvas); p.draw(); turnable(p, { tap: e => { const b = canvas.getBoundingClientRect(), hit = p.pick(e.clientX - b.left, e.clientY - b.top); let m = hit?.object; if (!m?.userData.name || !m.visible) return; gone = [...gone, m.userData.name]; chips(); paint(); run(); } }); chips(); paint(); run(); };
  el.onclick = e => { const { kind: k, back } = e.target.closest('button')?.dataset ?? {}; if (k) kind = k; else if (back) gone = gone.filter(i => i !== back); else return; chips(); paint(); run(); };
  if ($('select')) $('select').onchange = e => load(+e.target.value); $('input').oninput = e => { deg = +e.target.value; view.point(deg, true); p.draw(); clearTimeout(first); if (known()) run(); else first = setTimeout(run, 150); };
  const sized = new ResizeObserver(() => p?.draw()); sized.observe(canvas); load(0); return () => { w.terminate(); sized.disconnect(); };
}
