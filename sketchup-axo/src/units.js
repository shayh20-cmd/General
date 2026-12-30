// Units of the model, as they were built in SketchUp: a group or a component at any depth, a single face, or a connected loose body.
// Clicking picks the outermost one; opening a unit (`ctx`) makes its parts the ones to pick, as in SketchUp.
import { faceKey } from './render.js';
import { isCap } from './section.js';
// The groups around a thing, from the one that is open outwards, up to the first that holds the thing too.
export const openFor = (ctx, P) => { while (ctx && !(P.key === ctx || P.key.startsWith(ctx + '/'))) ctx = ctx.includes('/') ? ctx.slice(0, ctx.lastIndexOf('/')) : ''; return P.alias ? '' : ctx; };

// `had`: the unit from the last time, given back when it is still the one.
export function unitAt(model, h, ctx = '', had = null) {
  const P = model.parts[h.part], keep = (k, make) => (had && had.k === k && had.m === model ? had : Object.assign(make(), { m: model })), face = () => { const k = faceKey(P, model.faces[h.face]); return keep(k, () => unit(model, k, 'face', [h.face])); };
  if (P.alias || model.faces[h.face].cap) return face(); // the face of a cut is picked by itself, at once
  const inside = ctx && (P.key === ctx || P.key.startsWith(ctx + '/')); if (inside && P.key === ctx) return face();
  const from = inside ? ctx.length + 1 : 0, next = P.key.indexOf('/', from), k = next < 0 ? P.key : P.key.slice(0, next);
  return keep(k, () => group(model, k));
}
export const looseBody = (model, part) => unit(model, model.parts[part].key, 'body', model.faces.flatMap((f, i) => (f.part === part ? [i] : [])), [part]);
export function group(model, k) {
  const parts = [], on = new Uint8Array(model.parts.length), faces = []; model.parts.forEach((P, i) => { if (!P.alias && (P.key === k || P.key.startsWith(k + '/'))) { parts.push(i); on[i] = 1; } });
  model.faces.forEach((f, i) => { if (on[f.part]) faces.push(i); }); return unit(model, k, 'group', faces, parts);
}
// `tris` is what the outline on the screen is drawn from.
function unit(model, k, kind, faces, parts = []) {
  const caps = []; // the faces of cuts are painted by themselves, but the outline runs around them too
  if (kind !== 'face') faces = faces.filter(f => !model.faces[f].cap || (caps.push(f), false)); const on = new Uint8Array(model.faces.length), tris = []; for (const f of caps) on[f] = 1; for (const f of faces) on[f] = 1; for (let t = 0; t < model.tris; t++) if (on[model.triFace[t]]) tris.push(t);
  return { m: model, k, kind, faces, parts, part: model.faces[faces[0]] ? model.faces[faces[0]].part : parts[0], tris };
}
// Keys painted inside a unit.
const within = (model, u, q) => {
  if (u.kind === 'face') return q === u.k; if (isCap(q)) return false; if (u.kind === 'group') return q === u.k || q.startsWith(u.k + '/') || q.startsWith(`f:${u.k}:`) || q.startsWith(`f:${u.k}/`);
  const P = model.parts[u.part]; return P.alias.includes(q) || u.faces.some(i => faceKey(P, model.faces[i]) === q);
};
// brush: 'type' changes the colour only, 'fill' also how much shows through ({ t, a }), 'alpha' only that. 'solid', 'x' see-through, 'h' hidden, 'none' as in the model.
// `seen`: how a face shows with a given entry; `look`: what the entries around it say together.
export function paintUnit(model, paint, u, brush, value, look) {
  const own = paint, clear = brush === 'alpha' || (brush === 'fill' && value.a < 1), drop = { type: ['t'], fill: ['t', 'm', 'a'], alpha: ['m', 'a'], x: ['m', 'a'], h: ['m'], solid: ['m', 'a'], none: ['t', 'm', 'a', 'k', 'o'] }[brush];
  // Parts inside that were hidden stay hidden whatever is done to the whole.
  const gone = {}; for (const q of Object.keys(own)) if (within(model, u, q)) { own[q] = { ...own[q] }; if (own[q].m === 'h' && q !== u.k && (u.kind !== 'body' || q.startsWith('f:')) && brush !== 'none') gone[q] = own[q].m; for (const d of drop) if (!(gone[q] && d === 'm')) delete own[q][d]; if (!Object.keys(own[q]).length) delete own[q]; }
  const put = v => { own[u.k] = { ...own[u.k], ...v }; }, seen = { ...own }; for (const q in gone) { seen[q] = { ...own[q] }; delete seen[q].m; }
  const left = look(u.part, u.kind === 'face' ? u.faces[0] : null, seen);
  if (brush === 'type') return put({ t: value }); if (brush === 'fill') put({ t: value.t }); if (brush === 'h') return put({ m: 'h' }); if (brush === 'x') return put({ m: 'x' }); if (clear) return put({ m: 'x', a: brush === 'fill' ? value.a : value });
  // What a wider unit gives is overridden here only; its other parts keep it. Solid paint on a thing of glass covers the glass; on a building it leaves the windows.
  const glass = u.faces.some(f => model.faces[f].alpha < .995); if (brush === 'none') { if (left.t) put({ t: '' }); if (left.m) put({ m: 'n' }); } else if (left.m || (glass && (brush === 'solid' || u.faces.every(f => model.faces[f].alpha < .995)))) put({ m: '' });
}
// The box around a unit, turned the way most of its lines run, as its twelve edges.
export function boxOf(model, tris) {
  const p = model.pos; let c = 0, s = 0; for (const t of tris) for (let v = 0; v < 3; v++) { const a = t * 9 + v * 3, b = t * 9 + (v + 1) % 3 * 3, x = p[b] - p[a], z = p[b + 2] - p[a + 2], l = Math.hypot(x, z); if (l < 1e-4 || Math.abs(p[b + 1] - p[a + 1]) > l * .02) continue; const w = Math.atan2(z, x) * 4; c += Math.cos(w) * l * l; s += Math.sin(w) * l * l; }
  const w = Math.atan2(s, c) / 4, C = Math.cos(w), Z = Math.sin(w), lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  for (const t of tris) for (let i = t * 9; i < t * 9 + 9; i += 3) { const q = [p[i] * C + p[i + 2] * Z, p[i + 1], p[i + 2] * C - p[i] * Z]; for (let k = 0; k < 3; k++) { if (q[k] < lo[k]) lo[k] = q[k]; if (q[k] > hi[k]) hi[k] = q[k]; } }
  const at = n => { const x = n & 1 ? hi[0] : lo[0], y = n & 2 ? hi[1] : lo[1], z = n & 4 ? hi[2] : lo[2]; return [x * C - z * Z, y, x * Z + z * C]; }, out = []; for (let n = 0; n < 8; n++) for (const b of [1, 2, 4]) if (!(n & b)) out.push([at(n), at(n | b)]); return out;
}
