// The groups of the model as a tree, as in the Outliner of SketchUp: what is in what, by name, and what a view hides of it.
// Hiding is written in the paint of the view (`m: 'h'`), as when a group is hidden in the picture.
const kept = new WeakMap(), MANY = 5; // so many of one name go into a folder
const order = new Intl.Collator('he', { numeric: true }), up = k => (k.includes('/') ? k.slice(0, k.lastIndexOf('/')) : '');
export const parents = k => { const l = []; for (let q = up(k); q; q = up(q)) l.unshift(q); return l; };
// { all: Map(key: { k, name, kids }), top, count }. In `kids` a node of its own has `k`, a folder of things of one name has `fold` and `list`.
export function outline(model) {
  let t = kept.get(model); if (t) return t; const all = new Map(), root = { k: '', kids: [] }, get = k => { let n = all.get(k); if (!n) { all.set(k, n = { k, name: model.names[k] || 'קבוצה', kids: [] }); (k.includes('/') ? get(up(k)) : root).kids.push(n); } return n; };
  for (const P of model.parts) if (!P.alias && P.key !== 'r-edges') get(P.key);
  for (const n of [root, ...all.values()]) {
    const by = new Map(); for (const q of n.kids.sort((a, b) => order.compare(a.name, b.name))) by.set(q.name, [...(by.get(q.name) || []), q]);
    n.kids = [...by].flatMap(([name, l]) => { if (l.length < MANY) return l; l.forEach((q, i) => { q.nr = i + 1; q.fold = `${n.k}|${name}`; }); return [{ fold: `${n.k}|${name}`, name, list: l, kids: l }]; });
  }
  kept.set(model, t = { all, top: root.kids, count: all.size }); return t;
}
// The last word about showing, from the outside in, as the picture reads it.
export function isOff(paint, k) { let m; for (const q of [...parents(k), k]) if (paint[q] && paint[q].m !== undefined) m = paint[q].m; return m === 'h'; }
export function hideGroups(paint, keys) {
  const on = new Set(keys); // What was made solid or see-through inside goes with the whole; what was hidden inside stays hidden when it comes back.
  for (const q of Object.keys(paint)) { const face = q.startsWith('f:'), k = face ? q.slice(2, q.lastIndexOf(':')) : q; if (paint[q].m === undefined || paint[q].m === 'h' || !(parents(k).some(p => on.has(p)) || (face && on.has(k)))) continue; const { m, a, ...r } = paint[q]; if (Object.keys(r).length) paint[q] = r; else delete paint[q]; }
  for (const k of on) paint[k] = { ...paint[k], m: 'h' };
}
// Inside a group that is hidden only this one comes back.
export function showGroups(paint, keys) { for (const k of keys) { if (paint[k]) { const { m, ...r } = paint[k]; if (Object.keys(r).length) paint[k] = r; else delete paint[k]; } if (isOff(paint, k)) paint[k] = { ...paint[k], m: 'n' }; } }
