// Units of the model, as they were built in SketchUp: a group or a component at any depth, a single face, or a connected loose body.
// Clicking picks the outermost one; opening a unit (`ctx`) makes its parts the ones to pick, as in SketchUp.
import { faceKey } from './render.js';

export function unitAt(model, h, ctx = '') {
  const P = model.parts[h.part], face = () => unit(model, faceKey(P, model.faces[h.face]), 'face', [h.face]);
  if (P.alias) return face();
  const inside = ctx && (P.key === ctx || P.key.startsWith(ctx + '/')); if (inside && P.key === ctx) return face();
  const from = inside ? ctx.length + 1 : 0, next = P.key.indexOf('/', from), k = next < 0 ? P.key : P.key.slice(0, next);
  return group(model, k);
}
export const looseBody = (model, part) => unit(model, model.parts[part].key, 'body', model.faces.flatMap((f, i) => (f.part === part ? [i] : [])), [part]);
export function group(model, k) {
  const parts = model.parts.flatMap((P, i) => (!P.alias && (P.key === k || P.key.startsWith(k + '/')) ? [i] : [])), on = new Set(parts);
  return unit(model, k, 'group', model.faces.flatMap((f, i) => (on.has(f.part) ? [i] : [])), parts);
}
// `tris` is what the outline on the screen is drawn from.
function unit(model, k, kind, faces, parts = []) {
  const on = new Set(faces), tris = []; for (let t = 0; t < model.tris; t++) if (on.has(model.triFace[t])) tris.push(t);
  return { k, kind, faces, parts, part: model.faces[faces[0]] ? model.faces[faces[0]].part : parts[0], tris };
}
// Keys painted inside a unit.
const within = (model, u, q) => {
  if (u.kind === 'face') return q === u.k; if (u.kind === 'group') return q === u.k || q.startsWith(u.k + '/') || q.startsWith(`f:${u.k}:`) || q.startsWith(`f:${u.k}/`);
  const P = model.parts[u.part]; return P.alias.includes(q) || u.faces.some(i => faceKey(P, model.faces[i]) === q);
};
// brush: 'type' with a value, 'x' see-through, 'h' hidden, 'solid' neither, 'none' as in the model.
export function paintUnit(model, paint, u, brush, value, look) {
  const own = paint, drop = { type: ['t'], x: ['m'], h: ['m'], solid: ['m'], none: ['t', 'm'] }[brush];
  for (const q of Object.keys(own)) if (within(model, u, q)) { own[q] = { ...own[q] }; for (const d of drop) delete own[q][d]; if (!Object.keys(own[q]).length) delete own[q]; }
  if (brush === 'type') own[u.k] = { ...own[u.k], t: value }; else if (brush === 'x' || brush === 'h') own[u.k] = { ...own[u.k], m: brush };
  // What a wider unit gives is overridden here only; its other parts keep it.
  else { const left = look(u.part, u.kind === 'face' ? u.faces[0] : null, own); for (const d of drop) if (left[d]) own[u.k] = { ...own[u.k], [d]: '' }; }
}
