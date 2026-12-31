// Alternatives: several designs for one site, that stand in the model side by side, or on one another by layers. A view shows one of each set, and all of them on the same place.
// They are set up in SketchUp: a group whose name starts with "חלופות" holds one group for each design (extract.rb), and the names and the list follow the model.
// state.alts = [{ id, name, at, opts: [{ id, name, keys, tag, pt, gone }] }]. `id`: the key of the group; `gone`: not in the model now, kept with its place in case it comes back. Sets with another id were made by hand in version 0.47, where `tag`, a layer of the model, could stand for `keys`. `pt`: a point of the design, that comes to lie on the point `at`
// of the site (metres, up is third); a design without one stays where it is. view.alt = { set: option }, '' for none of them; without a word a view shows the first.
import { inside } from './topo.js';
export const live = set => set.opts.filter(o => !o.gone);
export const shownOpt = (set, view) => { const v = (view.alt || {})[set.id], l = live(set); return v === '' ? null : l.find(o => o.id === v) || l[0] || null; };
// The groups around a part, from the outside in. The one that only holds alternatives is not a thing of its own: a click on a design is not a click on all of them.
export const around = (m, P) => { if (P.alias) return [P.key]; const l = P.key.split('/').map((_, i, a) => a.slice(0, i + 1).join('/')); return m.holders && m.holders.size ? l.filter(k => k === P.key || !m.holders.has(k)) : l; };
// The sets as they are in the model now, with what was decided here about each. Gives the same list back when nothing changed.
export function synced(raw, sets = []) {
  const letter = i => 'חלופה ' + ('אבגדהוזחטיכלמנ'[i] || i + 1), known = new Set(raw.altSets.map(f => f.k)), mark = (o, on) => { const { gone, ...r } = o; return on ? r : { ...r, gone: true }; };
  const list = raw.altSets.map(f => {
    const a = sets.find(s => s.id === f.k), all = f.o.map((o, i) => ({ ...o, n: o.n || letter(i) })).sort((p, q) => p.n.localeCompare(q.n, 'he', { numeric: true })), seen = all.filter(o => o.v), order = !a && seen.length === 1 ? [seen[0], ...all.filter(o => !o.v)] : all; // the only one that is open in SketchUp comes first
    return { ...a, id: f.k, name: f.n || 'חלופות', opts: [...(a ? a.opts.map(o => { const n = all.find(q => q.k === o.id); return { ...mark(o, n), ...(n ? { name: n.n } : {}) }; }) : []), ...order.filter(o => !a || !a.opts.some(q => q.id === o.k)).map(o => ({ id: o.k, name: o.n, keys: [o.k] }))] };
  }).filter(s => s.opts.length);
  const out = [...list, ...sets.filter(s => !known.has(s.id)).map(s => ({ ...s, opts: s.opts.map(o => mark(o, !(o.keys && o.id === o.keys[0]) && raw.parts.some(P => holds(raw, o, P)))) }))]; return JSON.stringify(out) === JSON.stringify(sets) ? sets : out;
}
export const moveOf = (set, o) => (set.at && o.pt ? set.at.map((v, i) => v - o.pt[i]) : null);
export const holds = (model, o, P) => (o.keys || []).some(k => (P.alias ? P.alias.includes(k) : inside(P, k))) || (o.tag !== undefined && P.layers.some(i => 'm:' + model.layers[i] === o.tag));
export const altKey = sets => JSON.stringify((sets || []).map(s => [s.id, live(s).map(o => [o.id, o.keys, o.tag, moveOf(s, o)])]));
// The model with every design on the site; each part knows the set and the option it belongs to. The model itself is not touched.
export function placed(raw, sets) {
  if (!sets || !sets.length) return raw; const go = [], parts = raw.parts.map((P, i) => {
    for (const s of sets) for (const o of live(s)) if (holds(raw, o, P)) { const d = moveOf(s, o), q = { ...P, alt: [s.id, o.id] }; if (d && d.some(v => Math.abs(v) > 1e-6)) { const [x, y, z] = go[i] = [d[0], d[2], -d[1]]; q.y0 += y; q.y1 += y; q.edges = P.edges.map((v, j) => v + (j % 3 === 0 ? x : j % 3 === 1 ? y : z)); } return q; }
    return P;
  });
  const pos = go.length ? raw.pos.slice() : raw.pos, min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let t = 0; t < raw.tris; t++) { const d = go[raw.faces[raw.triFace[t]].part]; for (let i = t * 9; i < t * 9 + 9; i++) { const k = i % 3; if (d) pos[i] += d[k]; if (pos[i] < min[k]) min[k] = pos[i]; if (pos[i] > max[k]) max[k] = pos[i]; } }
  // What turns to the viewer is turned in place in these lists, so they are never those of the model itself.
  return { ...raw, pos: go.length ? pos : raw.pos.slice(), parts: parts.map(P => (P.alt && P.edges ? P : { ...P, edges: raw.turners.length ? P.edges.slice() : P.edges })), min, max, turners: raw.turners.map(q => { const d = go[q.p0]; return d ? { ...q, x: q.x + d[0], z: q.z + d[2] } : { ...q }; }), alts: sets.map(s => ({ id: s.id, opts: s.opts.map(o => ({ id: o.id, ...(o.gone ? { gone: true } : {}) })) })), tree: null, lines: null, frames: null, lands: null, glass: null, likeLand: null };
}
// Is a part of a design that the view does not show?
export function altTest(model, alt) {
  if (!model.alts) return () => false; const on = new Map(model.alts.map(s => { const o = shownOpt(s, { alt }); return [s.id, o && o.id]; })); return P => !!P.alt && on.get(P.alt[0]) !== P.alt[1];
}
