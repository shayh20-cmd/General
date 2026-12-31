// How an element looks, apart from what it is and where: this is what the format painter carries, and what several elements can share.
const LINE = ['line', 'lw', 'dash', 'noLine', 'a'];
const LOOK = { area: ['type', 'noFill', 'round', ...LINE], arrow: ['type', 'own', 'round', ...LINE], shape: ['fill', 'noFill', ...LINE], pin: ['fix', 'fill', 'color', 'noFill', ...LINE], text: ['size', 'fix', 'deep', 'color', 'bg', 'plate', ...LINE], scatter: ['color', 'a'] };
// Belongs to one element alone, so a change of it is not passed on to the others that are selected.
const OWN = new Set(['id', 'kind', 'pts', 'z', 'seed', 'off', 'text', 'letter', 'what', 'n', 'turn', 'land', 'vertical', 'stand', 'up']);
const copyOf = v => (v === undefined ? v : JSON.parse(JSON.stringify(v))), same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const put = (it, k, v) => { if (v === undefined) delete it[k]; else it[k] = copyOf(v); };
export const hasLine = it => ['area', 'shape', 'pin', 'text'].includes(it.kind) && !(it.up && !it.stand);
export const takeLook = it => ({ kind: it.kind, look: copyOf(Object.fromEntries(LOOK[it.kind].map(k => [k, it[k]]))) });
// The same kind takes everything. Another kind takes what both have: the outline and how solid it is; the colour is given by the caller.
export function giveLook(it, { kind, look }) {
  if (kind === it.kind) { for (const k of LOOK[kind]) put(it, k, look[k]); return true; }
  if (hasLine(it) && ['area', 'shape', 'pin', 'text'].includes(kind)) for (const k of LINE) put(it, k, look[k]); return false;
}
// What changed in `now` since `was` is done to the others too; the own look of an arrow is passed on part by part.
export function pass(was, now, others) {
  for (const k of new Set([...Object.keys(was), ...Object.keys(now)])) if (!OWN.has(k) && !same(was[k], now[k])) for (const it of others) {
    if (k === 'own' && now.own) { const a = was.own || {}, o = { ...it.own }; for (const q in now.own) if (!same(a[q], now.own[q])) o[q] = now.own[q]; it.own = o; } else put(it, k, now[k]);
  }
}
// The movement [x, y] kept to one direction: an axis of the model, or along or across a side of `pts`.
export function along([x, y], pts = [], closed) {
  const dirs = [[1, 0], [0, 1]]; pts.forEach((p, i) => { const q = pts[i + 1] || (closed && pts[0]); if (!q) return; const a = q[0] - p[0], b = q[1] - p[1], l = Math.hypot(a, b); if (l > 1e-6) dirs.push([a / l, b / l], [-b / l, a / l]); });
  let best = [0, 0], most = -1; for (const [a, b] of dirs) { const d = x * a + y * b; if (Math.abs(d) > most + 1e-9) { most = Math.abs(d); best = [a * d, b * d]; } } return best;
}
// The nearest round number: 1, 2 or 5 with zeros.
export function round125(v) { const e = 10 ** Math.floor(Math.log10(v)), m = v / e; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * e; }
// Does the line p–q pass through the rectangle?
export function crosses([ax, ay], [bx, by], [x0, y0, x1, y1]) {
  let a = 0, b = 1; for (const [p, d, lo, hi] of [[ax, bx - ax, x0, x1], [ay, by - ay, y0, y1]]) { if (Math.abs(d) < 1e-9) { if (p < lo || p > hi) return false; continue; } const u = (lo - p) / d, v = (hi - p) / d; a = Math.max(a, Math.min(u, v)); b = Math.min(b, Math.max(u, v)); if (a > b) return false; } return true;
}
