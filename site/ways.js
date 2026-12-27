// What stands beside a drawing on the whole screen: its words, with links to everything it has to do with
import { drawings, sets, text } from './files.js';
import { html, notes } from './notes.js';
const list = (h, l) => (l.length ? `<h3>${h}</h3><ul class="ways">${l.map(([to, t]) => `<li><a href="#${to}">${t}</a></li>`).join('')}</ul>` : '');
export async function around(at, id, v) {
  const S = await sets(), prior = notes(await text('memory/prior-art.md')).entries, plain = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  // names of sets, and what is said about sums, lead to their pages
  const links = (t, own) => { let l = plain(t); const done = new Set(); l = l.replace(new RegExp(`\\b(${S.map(s => s.name).join('|')})s?\\b`, 'gi'), w => { const s = S.find(s => w.toLowerCase().startsWith(s.name.toLowerCase())); if (s.id === own || done.has(s.id) || (w[0] === w[0].toLowerCase() && !/^(hive|cuttlebone|barnacle|mangrove|pinecone|batwing|fungus)$/.test(w))) return w; done.add(s.id); return `<a href="#set/${s.id}">${w}</a>`; }); return l.replace(/\b([Nn]ot|[Nn]othing in it is) calculated\b/, w => `<a href="#simulator">${w}</a>`); };
  if (at === 'others') { const e = prior.find(e => e.meta.drawing?.split(', ').includes(id)); return { name: e?.title, text: e ? html(e.body.split('\n\n').filter(p => !p.startsWith('Read more')).join('\n\n')) : v.text ? `<p>${links(v.text)}</p>` : '', more: list('See also', [['prior-art', 'All prior art'], ...prior.filter(o => o !== e && e && o.part === e.part && o.meta.drawing).slice(0, 6).map(o => ['view/others/' + o.meta.drawing.split(', ')[0], o.title])]) }; }
  const [set, view] = at === 'built' ? [id.split('-')[0], id.slice(id.indexOf('-') + 1)] : [at, id], s = S.find(s => s.id === set), D = await drawings(set), piece = D.pieces.find(p => p.view?.id === id), item = l => l.filter(o => o.id !== view && o.id !== id).map(o => [`view/${set}/${o.id}`, o.name]);
  const learned = prior.filter(e => e.body.includes(`(#set/${set})`)).map(e => ['prior-art', e.title]), kin = S.filter(o => o !== s && (o.part ?? '') === (s.part ?? '')).slice(0, 5).map(o => ['set/' + o.id, o.name]);
  return { text: `<p>${piece ? 'A piece' : 'A drawing'} of <a href="#set/${set}">${s.name}</a>. ${links(s.line, set)}</p>${v.text ? `<p>${links(v.text, set)}</p>` : ''}${piece || /calculated/i.test(v.text ?? '') ? '' : '<p class="soft">A sketch of an idea. <a href="#simulator">Not calculated</a> as a whole.</p>'}`,
    more: list('Buildings', item(D.draw)) + list('How it locks', item(D.locks)) + list('Learned from', learned) + list('Other sets', [...kin, ['sets', 'All sets']]) };
}
