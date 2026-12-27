// Height of a volume in one view: `paint[key].k` multiplies it upwards from the bottom of its group. The model itself is not touched.
export const chain = P => (P.alias ? P.alias : P.key.split('/').reduce((l, s) => { l.push(l.length ? l[l.length - 1] + '/' + s : s); return l; }, []));
// Every group, with the numbers of its parts and its bottom and top.
export function tree(model) {
  if (model.tree) return model.tree; const t = new Map();
  model.parts.forEach((P, i) => { for (const k of P.alias ? [P.key] : chain(P)) { let g = t.get(k); if (!g) t.set(k, g = { parts: [], y0: Infinity, y1: -Infinity }); g.parts.push(i); g.y0 = Math.min(g.y0, P.y0); g.y1 = Math.max(g.y1, P.y1); } });
  return (model.tree = t);
}
const isSet = q => q && q.k > 0 && q.k !== 1;
export const heightKey = paint => Object.keys(paint).filter(k => isSet(paint[k])).sort().map(k => k + '=' + paint[k].k).join('|');
// [a, b] for each part: its new height is a * y + b. An inner group is changed first, then the ones around it.
export function heights(model, paint) {
  if (!heightKey(paint)) return model.parts.map(() => [1, 0]); const t = tree(model);
  return model.parts.map(P => {
    let a = 1, b = 0; if (P.y1 < P.y0) return [a, b];
    for (const k of P.alias ? [P.key] : chain(P).reverse()) if (isSet(paint[k])) { const f = paint[k].k, y = t.get(k).y0; a *= f; b = b * f + y * (1 - f); }
    return [a, b];
  });
}
export function deform(model, how) {
  const pos = model.pos.slice(), min = [...model.min], max = [...model.max]; min[1] = Infinity; max[1] = -Infinity;
  for (let t = 0; t < model.tris; t++) { const [a, b] = how[model.faces[model.triFace[t]].part]; for (let v = t * 9 + 1; v < t * 9 + 9; v += 3) { const y = pos[v] = pos[v] * a + b; if (y < min[1]) min[1] = y; if (y > max[1]) max[1] = y; } }
  const parts = model.parts.map((P, i) => { const [a, b] = how[i]; return a === 1 && !b ? P : { ...P, y0: P.y0 * a + b, y1: P.y1 * a + b, edges: P.edges.map((v, j) => (j % 3 === 1 ? v * a + b : v)) }; });
  return { ...model, pos, parts, min, max, tree: null, lines: null, frames: null };
}
// Height of a picked unit, in metres: as built, and in the view.
export function unitHeight(model, paint, u) {
  const how = heights(model, paint); let a = Infinity, b = -Infinity, c = Infinity, d = -Infinity;
  for (const i of u.parts) { const P = model.parts[i], [k, m] = how[i]; if (P.y1 < P.y0) continue; a = Math.min(a, P.y0); b = Math.max(b, P.y1); c = Math.min(c, P.y0 * k + m); d = Math.max(d, P.y1 * k + m); }
  return { built: Math.max(0, b - a), now: Math.max(0, d - c) };
}
export function setHeight(model, paint, u, h) {
  const { built, now } = unitHeight(model, paint, u); if (built < .05) return; const was = (paint[u.k] && paint[u.k].k) || 1, k = Math.round(was * h / now * 1e5) / 1e5, q = { ...paint[u.k], k };
  if (Math.abs(k - 1) < 1e-4) delete q.k; if (Object.keys(q).length) paint[u.k] = q; else delete paint[u.k];
}
