// What is hidden in a view, as things that can be brought back one by one: a layer of the model, a group, a face or a drawn element.
import { layerTest, isHidden, drawnKey, NONE } from './layers.js';
import { altTest } from './alts.js';
import { faceKey } from './render.js';

// `at[face]`: the number of the thing the face belongs to, plus one.
export function hiddenThings(model, sc, info, layerNames, names) {
  const hide = sc.hide || {}, off = layerTest(model, hide), other = altTest(model, sc.alt), list = [], byKey = new Map(), at = new Uint32Array(model.faces.length), single = Object.keys(sc.paint).some(k => k.startsWith('f:'));
  const put = (k, name, more) => { let n = byKey.get(k); if (n === undefined) { byKey.set(k, n = list.length); list.push({ k, name, ...more }); } return n + 1; };
  const cause = (P, f) => { // a layer comes first: what it holds cannot show without it
    if (off(P, f.layer)) { const own = f.layer >= 0 && hide['m:' + model.layers[f.layer]] ? f.layer : P.layers.find(i => hide['m:' + model.layers[i]]), k = own === undefined ? NONE : 'm:' + model.layers[own]; return put('L' + k, `שכבה: ${(layerNames.find(q => q[0] === k) || [, k.slice(2)])[1]}`, { layer: k }); }
    const chain = P.alias ? P.alias : P.key.split('/').map((_, i, a) => a.slice(0, i + 1).join('/')), all = single ? [...chain, faceKey(P, f)] : chain; let last = ''; for (const k of all) if (sc.paint[k] && sc.paint[k].m !== undefined) last = k;
    return put('P' + last, last.startsWith('f:') ? 'משטח' : P.alias ? 'גוף' : names[last] || 'קבוצה', { paint: last });
  };
  const known = new Map(); model.faces.forEach((f, i) => { if (info[i].mode !== 'h' || other(model.parts[f.part])) return; const key = f.part + ' ' + f.layer; let n = single ? undefined : known.get(key); if (n === undefined) known.set(key, n = cause(model.parts[f.part], f)); at[i] = n; const t = list[n - 1]; if (t.face === undefined) t.face = i; });
  return { list, at };
}
// Shows the chosen things in the view `sc`. `look(part, face, paint)`: what the entries say about a face.
export function unhide(model, sc, things, items, look) {
  if (sc.hide) sc.hide = { ...sc.hide }; const drop = k => { const q = sc.paint[k]; if (!q) return; delete q.m; if (!Object.keys(q).length) delete sc.paint[k]; };
  for (const t of things) if (t.layer !== undefined) delete sc.hide[t.layer]; else drop(t.paint);
  for (const t of things) if (t.paint && look(model.faces[t.face].part, t.paint.startsWith('f:') ? t.face : null, sc.paint).m === 'h') sc.paint[t.paint] = { ...sc.paint[t.paint], m: '' }; // the group around it stays hidden
  // One element out of a hidden kind: the kind shows again, and the others of it are hidden one by one.
  const on = new Set(items), kinds = new Set(sc.items.filter(i => on.has(i.id)).map(drawnKey).filter(k => sc.hide && sc.hide[k]));
  for (const i of sc.items) if (on.has(i.id)) delete i.off; else if (kinds.has(drawnKey(i))) i.off = true;
  for (const k of kinds) delete sc.hide[k];
}
export const hiddenItems = sc => sc.items.filter(i => isHidden(i, sc.hide));
