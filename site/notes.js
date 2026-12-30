// Reads the text files of the project: memory/*.md and sets/*/set.md. No screen needed, the check uses it too. The format stands in memory/README.md
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// `key: value` lines -> { key: value }
const pairs = l => Object.fromEntries(l.map(t => [t.slice(0, t.indexOf(':')), t.slice(t.indexOf(':') + 1).trim()]));
// -> { title, about, entries: [{ id, title, meta, body, part }], parts: { heading: the words right under it } }. part: the last heading of the first order above it
export function notes(text) {
  const [head, ...rest] = text.split(/^(?=##? )/m).filter(Boolean), out = { title: head.match(/^# (.*)/)?.[1], about: head.replace(/^# .*\n/, '').trim(), entries: [], parts: {} }; let part = '';
  for (const t of rest) {
    if (t.startsWith('# ')) { part = t.slice(2).split('\n')[0]; out.parts[part] = t.slice(t.indexOf('\n') + 1).trim(); continue; }
    const [first, ...l] = t.trimEnd().split('\n'), m = first.match(/^## (?:([A-Z]\d+|[A-Z]-[\w-]+) )?(.*)/); let n = 0; while (/^[\w ]+: /.test(l[n] ?? '')) n++;
    out.entries.push({ id: m[1], title: m[2], meta: pairs(l.slice(0, n)), body: l.slice(n).join('\n').trim(), part });
  }
  return out;
}
export const holds = e => !/^(replaced|answered|rests)/.test(e.meta.status ?? ''), rests = e => /^rests/.test(e.meta.status ?? '');
// a set: what stands between the two --- lines, its first sentence, and its sections by heading
export function set(text) {
  const [, top, body] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/), [line, ...parts] = body.split(/^## /m);
  return { ...pairs(top.split('\n')), line: line.trim(), parts: Object.fromEntries(parts.map(p => [p.slice(0, p.indexOf('\n')), p.slice(p.indexOf('\n') + 1).trim()])) };
}
export const bullets = t => (t ?? '').split('\n').filter(l => l.startsWith('- ')).map(l => l.slice(2));
// the quick looks at one set, from tests/runs.json, in the form of its own runs.json
export const quick = (J, id) => ({ quick: true, groups: [{ name: 'Quick look', note: `The worst of ${J.loads} kinds of storm and snow.`, runs: J.forms.filter(f => f.form.startsWith(`sets/${id}/form.js#`)).map(f => ({ id: f.form.split('#')[1], what: f.name.replace(/^[^,]*, (.)/, (_, c) => c.toUpperCase()), share: f.worst.share, mm: f.moves, most: f.most, rest: f.runs.every(r => r.rest) })) }] });
// { set: its quick looks } for every set that has some
export const quicks = J => Object.fromEntries([...new Set(J.forms.map(f => f.form.match(/^sets\/([\w-]+)\/form\.js#/)?.[1]).filter(Boolean))].map(id => [id, quick(J, id)]));
// { hive/into over } -> the number of that run
export const said = (t, runs) => t.replace(/\{([\w-]+)\/([\w-]+) (\w+)\}/g, (_, s, id, what) => {
  const r = runs[s]?.groups.flatMap(g => g.runs).find(r => r.id === id), f = r && { share: () => `${Math.round(r.share * 100)}%`, over: () => `${Math.round(r.share * 100) - 100}%`, mm: () => `${r.mm.toFixed(1)} mm`, extra: () => `${Math.round(r.mm - r.most)} mm` }[what]; if (!f) throw new Error(`no run ${s}/${id} ${what}`); return f(); });
// a little markdown -> html: paragraphs, both kinds of list, tables, bold, code, links. to(id): [address, words] of an entry
export function html(t, to = id => ['#', id]) {
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>').replace(/\[\[([\w-]+)\]\]/g, (_, id) => { const [u, w] = to(id); return `<a href="${u}">${w}</a>`; }).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, w, u) => (u.startsWith('#') ? `<a href="${u}">${w}</a>` : `<a href="${u}" target="_blank" rel="noreferrer">${w}</a>`));
  // | a | b | lines -> a table. A second line |---| makes the first one its head. With two columns label and value stay side by side on a phone, with more each value then says what it is
  const table = l => { const rows = l.map(x => x.slice(1, -1).split('|').map(c => c.trim())), head = /^\|[-| ]+\|$/.test(l[1] ?? '') ? rows.splice(0, 2)[0] : null, two = rows[0].length === 2; return `<div class="table said${two ? ' two' : ''}"><table>${head ? `<tr class="head">${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => (i ? `<td${head?.[i] && !two ? ` data-t="${head[i]}"` : ''}>${inline(c)}</td>` : `<td><b>${inline(c)}</b></td>`)).join('')}</tr>`).join('')}</table></div>`; };
  return !t ? '' : t.split(/\n{2,}/).map(p => { const l = p.split('\n'); if (l.every(x => /^\|.*\|$/.test(x))) return table(l); const list = (re, tag) => l.every(x => re.test(x)) && `<${tag}>${l.map(x => `<li>${inline(x.replace(re, ''))}</li>`).join('')}</${tag}>`; return list(/^- /, 'ul') || list(/^\d+\. /, 'ol') || `<p>${inline(l.join(' '))}</p>`; }).join('');
}
