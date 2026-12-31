// Section cuts. A cut is a plane that takes away what is on one side of it; what it goes through is closed with a face of its own colour, which can be painted.
// state.cuts: { id, name, kind: 'v' | 'h', a: angle of the side that goes, flip, pt: a point on the plane (metres, up is third), color, only: groups or null }: one place for all the views.
// scheme.cuts: { id: true or how it is painted in this view: { color, fill, groups, floors } }. fill: nothing for one colour, 'group' for that of each group, 'free' for those in `groups`: { group: colour }.
import { ShapeUtils, Vector2 } from 'three';
import { divide, slabs } from './pieces.js';
import { landParts } from './topo.js';
import { around } from './alts.js';

export const CUT_COLOR = '#3d464e', MOST = 4;
export const cutsIn = (state, sc) => (sc.cuts && state.cuts ? state.cuts.filter(c => sc.cuts[c.id]).slice(0, MOST).map(c => ({ ...c, color: CUT_COLOR, ...(sc.cuts[c.id] === true ? {} : sc.cuts[c.id]) })) : []);
// Towards the side that is taken away.
export const normalOf = c => { const s = c.flip ? -1 : 1, a = (c.a || 0) * Math.PI / 180; return c.kind === 'h' ? [0, s, 0] : [Math.cos(a) * s, 0, Math.sin(a) * s]; };
const touches = (P, keys) => !keys || keys.some(k => (P.alias ? P.alias.includes(k) || P.key === k : P.key === k || P.key.startsWith(k + '/')));
// The colour that was given to the group of a part, or to the nearest one around it; undefined for none.
export function ownColor(c, P) { const g = c.groups; if (c.fill !== 'free' || !g) return undefined; if (P.alias) return g[P.key] || P.alias.map(k => g[k]).find(Boolean); for (let k = P.key; k; k = k.slice(0, Math.max(0, k.lastIndexOf('/')))) if (g[k]) return g[k]; }
// The material that covers most of each part, or -1.
const covers = new WeakMap();
export function materials(m) {
  let l = covers.get(m.triFace); if (l) return l; const by = m.parts.map(() => new Map()), p = m.pos;
  for (let t = 0; t < m.tris; t++) { const f = m.faces[m.triFace[t]]; if (!f || f.cap) continue; const o = t * 9, u = [p[o + 3] - p[o], p[o + 4] - p[o + 1], p[o + 5] - p[o + 2]], v = [p[o + 6] - p[o], p[o + 7] - p[o + 1], p[o + 8] - p[o + 2]], q = by[f.part]; q.set(f.color, (q.get(f.color) || 0) + Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0])); }
  l = by.map(q => { let c = -1, a = 0; for (const [k, s] of q) if (k >= 0 && s > a) { a = s; c = k; } return c; }); covers.set(m.triFace, l); return l;
}
export function planeOf(m, c, toLocal) { const n = normalOf(c), p = toLocal(c.pt); return { id: c.id, n, d: n[0] * p.x + n[1] * p.y + n[2] * p.z, flat: c.kind === 'h', floors: !!c.floors && c.kind !== 'h', inner: !!c.floors, on: Uint8Array.from(m.parts, P => +touches(P, c.only)), all: !c.only }; }
export const cutKey = cuts => cuts.map(c => [c.id, c.kind, c.a, c.flip ? 1 : 0, c.pt, c.only || 0, c.floors ? 1 : 0].join()).join('|');
export const far = (q, x, y, z) => q.n[0] * x + q.n[1] * y + q.n[2] * z - q.d;
// Is a point of the model taken away? `part`: whose it is; without one, only cuts through everything count.
export const gone = (planes, x, y, z, part) => planes.some(q => (part === undefined ? q.all : q.on[part]) && far(q, x, y, z) > .002);
// What is left of a line, as [x, y, z, x, y, z], or null.
export function trim(planes, l, part) {
  let a = 0, b = 1; const at = t => [0, 1, 2].map(k => l[k] + (l[k + 3] - l[k]) * t);
  for (const q of planes) { if (!q.on[part]) continue; const s = far(q, l[0], l[1], l[2]), e = far(q, l[3], l[4], l[5]); if (s > 1e-5 && e > 1e-5) return null; if (s > 1e-5) a = Math.max(a, s / (s - e)); else if (e > 1e-5) b = Math.min(b, s / (s - e)); }
  return b - a < 1e-6 ? null : a === 0 && b === 1 ? l : [...at(a), ...at(b)];
}

// ---------- the face that closes a cut volume
const SNAP = .004;
// Lines of the section, as pairs of points in the plane, become areas: [{ out, holes }]. A room inside walls stays open, whatever is closed by a single surface inside a volume does not.
// `up`: the section stands, so what is open below is closed there: a volume without a bottom straight across, and a sheet of ground (`sole`: a height) down to that height.
function areas(segs, up, sole) {
  const P = [], cell = new Map(), key = (x, y) => x * 73856093 ^ y * 19349663;
  const node = p => { const x = Math.floor(p[0] / SNAP), y = Math.floor(p[1] / SNAP); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const l = cell.get(key(x + i, y + j)); if (l) for (const n of l) if (Math.abs(P[n][0] - p[0]) < SNAP && Math.abs(P[n][1] - p[1]) < SNAP) return n; } const k = key(x, y), l = cell.get(k); if (l) l.push(P.length); else cell.set(k, [P.length]); P.push(p); return P.length - 1; };
  const N = [], at = n => N[n] || (N[n] = new Set()), link = (a, b) => { if (a !== b) { at(a).add(b); at(b).add(a); } }, cutOff = (a, b) => { N[a].delete(b); N[b].delete(a); };
  for (const [a, b] of segs) link(node(a), node(b)); if (!P.length) return { list: [], lines: [] };
  const loose = () => P.map((_, i) => i).filter(i => N[i] && N[i].size === 1), gap = (a, b) => Math.hypot(P[a][0] - P[b][0], P[a][1] - P[b][1]);
  { const l = loose(); if (l.length < 400) for (const a of l) if (N[a].size === 1) { const b = l.filter(q => q !== a && N[q].size === 1 && gap(a, q) < .04).sort((p, q) => gap(a, p) - gap(a, q))[0]; if (b !== undefined) link(a, b); } }
  if (up) {
    const seen = new Set(); for (const s of loose()) { if (seen.has(s)) continue; const all = [s], ends = []; seen.add(s); for (let i = 0; i < all.length; i++) { if (N[all[i]].size === 1) ends.push(all[i]); for (const q of N[all[i]]) if (!seen.has(q)) { seen.add(q); all.push(q); } } if (ends.length < 2) continue;
      ends.sort((p, q) => P[p][0] - P[q][0]); const feet = ends.filter(q => { const [o] = N[q], x = Math.abs(P[o][0] - P[q][0]), y = P[o][1] - P[q][1]; return y > x * 1.5; }); if (feet.length > 1) { for (let i = 1; i < feet.length; i++) link(feet[i - 1], feet[i]); continue; } if (sole === null) continue; const a = ends[0], b = ends[ends.length - 1]; if (P[b][0] - P[a][0] < 4 || Math.max(...all.slice(0, 5000).map(q => P[q][1])) - sole < .05) continue; const A = node([P[a][0], sole]), B = node([P[b][0], sole]); link(a, A); link(b, B); link(A, B); }
  }
  for (let l = loose(); l.length; l = loose()) for (const a of l) if (N[a].size === 1) cutOff(a, [...N[a]][0]);
  P.forEach((p, i) => { if (!N[i] || N[i].size !== 2) return; const [a, b] = N[i], x = P[a], y = P[b], u = [y[0] - x[0], y[1] - x[1]], l = Math.hypot(...u); if (l < 1e-6 || Math.abs((p[0] - x[0]) * u[1] - (p[1] - x[1]) * u[0]) / l > .0015 || (p[0] - x[0]) * u[0] + (p[1] - x[1]) * u[1] < 0 || (p[0] - y[0]) * u[0] + (p[1] - y[1]) * u[1] > 0) return; cutOff(i, a); cutOff(i, b); link(a, b); });
  // Round every node the lines are put in order; going round then gives each area once, and the outside of every connected piece once.
  const turn = [], comp = new Int32Array(P.length).fill(-1); let pieces = 0; P.forEach((p, i) => { if (N[i] && N[i].size) turn[i] = [...N[i]].sort((a, b) => Math.atan2(P[a][1] - p[1], P[a][0] - p[0]) - Math.atan2(P[b][1] - p[1], P[b][0] - p[0])); });
  P.forEach((_, i) => { if (!turn[i] || comp[i] >= 0) return; const l = [i]; comp[i] = pieces; for (let k = 0; k < l.length; k++) for (const q of turn[l[k]]) if (comp[q] < 0) { comp[q] = pieces; l.push(q); } pieces++; });
  const done = new Set(), inner = [], outer = [], lines = []; const area = l => { let s = 0; for (let i = 0; i < l.length; i++) { const p = P[l[i]], q = P[l[(i + 1) % l.length]]; s += p[0] * q[1] - q[0] * p[1]; } return s / 2; };
  P.forEach((_, i) => { if (turn[i]) for (const j of turn[i]) { if (i < j) lines.push([P[i], P[j]]); let a = i, b = j, l = []; while (!done.has(a * P.length + b)) { done.add(a * P.length + b); l.push(a); const t = turn[b], k = t.indexOf(a), c = t[(k + t.length - 1) % t.length]; a = b; b = c; } if (l.length < 3) continue; const s = area(l); if (s > 1e-3) inner.push({ l, s, c: comp[i] }); else if (s < -1e-3) outer[comp[i]] = { l, s: -s, c: comp[i] }; } });
  const within = (p, l) => { let c = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) { const a = P[l[i]], b = P[l[j]]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const O = outer.filter(Boolean).sort((a, b) => b.s - a.s), deep = new Map(), of = new Map(); for (const q of inner) of.set(q.c, [...(of.get(q.c) || []), q]);
  O.forEach((q, i) => { const p = P[q.l[0]]; deep.set(q.c, O.length > 600 ? 0 : O.slice(0, i).filter(o => within(p, o.l)).length); });
  const list = []; for (const q of inner) if (deep.get(q.c) % 2 === 0) list.push({ out: q.l.map(i => P[i]), l: q.l, s: q.s, d: deep.get(q.c), holes: [] });
  for (const o of O) if (deep.get(o.c) % 2) { const p = P[o.l[0]], w = list.filter(q => q.d === deep.get(o.c) - 1 && within(p, q.l)).sort((a, b) => a.s - b.s)[0]; if (w) w.holes.push(o.l.map(i => P[i]).reverse()); }
  return { list, lines };
}
const axes = q => (q.flat ? [p => p[0], p => p[2], (u, v, d) => [u, d, v]] : [p => p[2] * q.n[0] - p[0] * q.n[2], p => p[1], (u, v, d) => [q.n[0] * d - q.n[2] * u, v, q.n[2] * d + q.n[0] * u]]);
// Heights at which the storeys of a part end: those of the whole group it is in, so that they run on through all of it.
function storeys(m, part) {
  const t = m.storeys || (m.storeys = new Map()), P = m.parts[part], k = around(m, P)[0]; if (t.has(k)) return t.get(k);
  const l = P.alias ? [part] : m.parts.flatMap((q, i) => (!q.alias && (q.key === k || q.key.startsWith(k + '/')) && q.y1 >= q.y0 ? [i] : [])), a = Math.min(...l.map(i => m.parts[i].y0)), b = Math.max(...l.map(i => m.parts[i].y1)), y = b - a > 4 && isFinite(b - a) ? divide(m, l, a, b).y : []; t.set(k, y); return y;
}
// The triangles of the model, by part, with how far each goes along the direction of a cut; asked for again and again while the cut moves.
export function reach(m, q) {
  const by = new Map(), p = m.pos, still = new Uint8Array(m.parts.length); for (const t of m.turners || []) still.fill(1, t.p0, t.p1);
  for (let t = 0; t < m.tris; t++) { const part = m.faces[m.triFace[t]].part; if (!q.on[part] || still[part]) continue; let lo = Infinity, hi = -Infinity; for (let v = t * 9; v < t * 9 + 9; v += 3) { const s = q.n[0] * p[v] + q.n[1] * p[v + 1] + q.n[2] * p[v + 2]; if (s < lo) lo = s; if (s > hi) hi = s; } let e = by.get(part); if (!e) by.set(part, e = { lo: Infinity, hi: -Infinity, t: [], r: [] }); e.t.push(t); e.r.push(lo, hi); if (lo < e.lo) e.lo = lo; if (hi > e.hi) e.hi = hi; }
  return by;
}
// The closing faces of one cut at `d`: [{ part, floor, tris: [[p, p, p], …], lines: [[p, p], …] }]
export function closing(m, q, by, d = q.d) {
  const [U, W, up] = axes(q), out = [], p = m.pos, lands = m.lands || (m.lands = landParts(m)), hair = Math.max(.002, Math.min(.02, Math.hypot(...m.max.map((v, i) => v - m.min[i])) * 1.5e-5));
  for (const [part, e] of by) {
    if (e.lo >= d || e.hi <= d) continue; const segs = [], s = [0, 0, 0], v = [null, null, null];
    for (let i = 0; i < e.t.length; i++) {
      if (e.r[i * 2] > d || e.r[i * 2 + 1] <= d) continue; const o = e.t[i] * 9, c = []; for (let k = 0; k < 3; k++) { v[k] = [p[o + k * 3], p[o + k * 3 + 1], p[o + k * 3 + 2]]; s[k] = q.n[0] * v[k][0] + q.n[1] * v[k][1] + q.n[2] * v[k][2] - d; }
      for (let k = 0; k < 3; k++) { const j = (k + 1) % 3; if ((s[k] <= 0) === (s[j] <= 0)) continue; const [a, b] = s[k] <= 0 ? [k, j] : [j, k], w = s[a] / (s[a] - s[b]), x = v[a].map((z, n) => z + (v[b][n] - z) * w); c.push([U(x), W(x)]); } if (c.length === 2) segs.push(c);
    }
    const P = m.parts[part], sheet = !q.flat && (lands.has(part) || e.hi - e.lo > (P.y1 - P.y0) * 6), { list, lines } = areas(segs, !q.flat, sheet ? m.min[1] : null); if (!list.length) continue;
    const box = [Infinity, -Infinity, Infinity, -Infinity]; let size = 0; for (const a of list) { size += a.s; for (const [x, y] of a.out) { box[0] = Math.min(box[0], x); box[1] = Math.max(box[1], x); box[2] = Math.min(box[2], y); box[3] = Math.max(box[3], y); } }
    out.push({ part, list, lines, box, size: sheet ? Infinity : size });
  }
  // Where two of them lie over each other the smaller one is in front, by a hair.
  out.sort((a, b) => b.size - a.size); const all = [];
  out.forEach((g, i) => {
    g.level = 1; const X = g.box; for (let j = Math.max(0, i - 300); j < i; j++) { const Y = out[j].box; if (out[j].level >= g.level && Y[0] < X[1] && Y[1] > X[0] && Y[2] < X[3] && Y[3] > X[2]) g.level = Math.min(6, out[j].level + 1); }
    const D = d + hair * g.level, ys = q.floors ? storeys(m, g.part) : [], by = new Map(), of = f => { let r = by.get(f); if (!r) by.set(f, r = { part: g.part, floor: f, tris: [], lines: [] }); return r; }, on = c => up(c[0], c[1], D);
    for (const a of g.list) {
      const pts = [...a.out, ...a.holes.flat()]; let I = []; try { I = ShapeUtils.triangulateShape(a.out.map(c => new Vector2(...c)), a.holes.map(h => h.map(c => new Vector2(...c)))); } catch (x) { /* what cannot be filled stays open */ }
      for (const t of I) { const f = t.map(k => pts[k]); if (!ys.length) of(0).tris.push(f.map(on)); else for (const [r, n] of slabs(f, c => c[1], ys)) for (let k = 2; k < r.length; k++) of(n).tris.push([r[0], r[k - 1], r[k]].map(on)); }
      if (q.inner) for (const [n, y] of ys.entries()) { const x = []; for (const l of [a.out, ...a.holes]) for (let k = 0; k < l.length; k++) { const s = l[k], e = l[(k + 1) % l.length]; if ((s[1] > y) !== (e[1] > y)) x.push(s[0] + (e[0] - s[0]) * (y - s[1]) / (e[1] - s[1])); } x.sort((s, e) => s - e); for (let k = 1; k < x.length; k += 2) if (x[k] - x[k - 1] > .02) of(n).lines.push([on([x[k - 1], y]), on([x[k], y])]); }
    }
    for (const l of g.lines) if (!ys.length) of(0).lines.push(l.map(on)); else for (const [r, n] of slabs(l, c => c[1], ys)) of(n).lines.push(r.map(on));
    for (const r of by.values()) { for (const t of r.tris) { const [x, y, z] = t, a = y.map((v, k) => v - x[k]), b = z.map((v, k) => v - x[k]); if ((a[1] * b[2] - a[2] * b[1]) * q.n[0] + (a[2] * b[0] - a[0] * b[2]) * q.n[1] + (a[0] * b[1] - a[1] * b[0]) * q.n[2] < 0) t.reverse(); } if (r.tris.length) all.push(r); }
  });
  return all;
}
export const capPid = (q, floor) => `cut-${q.id}${q.floors ? '-' + floor : ''}`, isCap = k => k.includes(':cut-');
const layerOf = m => { const l = new Int32Array(m.parts.length).fill(-1), had = new Uint8Array(m.parts.length); m.faces.forEach(f => { if (!had[f.part]) { had[f.part] = 1; l[f.part] = f.layer; } }); return l; };
// The faces that cuts may need, without their form: for the film, where the form changes all the time. `at(cut, part, floor)`: the number of a face.
export function withFaces(m, slots) {
  const faces = m.faces.slice(), at = new Map(), layer = layerOf(m);
  slots.forEach(q => { for (const part of q.by.keys()) { const n = q.floors ? storeys(m, part).length : 0; for (let f = 0; f <= n; f++) { const id = `${part}:${capPid(q, f)}`; if (at.has(id)) continue; at.set(id, faces.length); faces.push({ part, pid: capPid(q, f), layer: layer[part], color: -1, alpha: 1, cap: q.id }); } } });
  return { m: { ...m, faces, glass: null }, at: (q, part, floor) => at.get(`${part}:${capPid(q, floor)}`) };
}
// The model without what the cuts take away, and with the faces that close it. Faces and parts keep their numbers, the new faces come after them.
export function slice(m, planes) {
  const p = m.pos, whole = new Int8Array(m.parts.length), kind = new Uint8Array(m.tris), more = []; let n = 0;
  for (const t of m.turners || []) whole.fill(planes.some(q => q.on[t.p0] && far(q, t.x, m.parts[t.p0].y0, t.z) > 0) ? -1 : 1, t.p0, t.p1); // a flat tree is there or not
  for (let t = 0; t < m.tris; t++) {
    const part = m.faces[m.triFace[t]].part; if (whole[part]) { if (whole[part] > 0) { kind[t] = 1; n++; } continue; } let out = false, cross = false;
    for (const q of planes) { if (!q.on[part]) continue; let hi = -Infinity, lo = Infinity; for (let v = t * 9; v < t * 9 + 9; v += 3) { const s = far(q, p[v], p[v + 1], p[v + 2]); if (s > hi) hi = s; if (s < lo) lo = s; } if (lo > -1e-5 && hi > 1e-5) { out = true; break; } if (hi > 1e-5) cross = true; }
    if (out) continue; if (!cross) { kind[t] = 1; n++; continue; }
    let l = [0, 3, 6].map(v => [p[t * 9 + v], p[t * 9 + v + 1], p[t * 9 + v + 2]]);
    for (const q of planes) if (q.on[part] && l.length) { const r = []; l.forEach((a, i) => { const b = l[(i + 1) % l.length], s = far(q, ...a), e = far(q, ...b); if (s <= 0) r.push(a); if ((s < 0 && e > 0) || (s > 0 && e < 0)) r.push(a.map((v, k) => v + (b[k] - v) * s / (s - e))); }); l = r; }
    for (let i = 2; i < l.length; i++) more.push([m.triFace[t], l[0], l[i - 1], l[i]]);
  }
  const faces = m.faces.slice(), layer = layerOf(m), caps = [];
  for (const q of planes) { const rest = planes.filter(o => o !== q); for (const c of closing(m, q, reach(m, q))) {
    const f = faces.length; let any = false; for (const t of c.tris) { let l = t; for (const o of rest) if (o.on[c.part] && l.length) { const r = []; l.forEach((a, i) => { const b = l[(i + 1) % l.length], s = far(o, ...a), e = far(o, ...b); if (s <= 0) r.push(a); if ((s < 0 && e > 0) || (s > 0 && e < 0)) r.push(a.map((v, k) => v + (b[k] - v) * s / (s - e))); }); l = r; } for (let i = 2; i < l.length; i++) { any = true; more.push([f, l[0], l[i - 1], l[i]]); } }
    if (!any) continue; faces.push({ part: c.part, pid: capPid(q, c.floor), layer: layer[c.part], color: -1, alpha: 1, cap: q.id }); const L = []; for (const l of c.lines) { const r = rest.length ? trim(rest, l.flat(), c.part) : l.flat(); if (r) L.push(...r); } caps.push({ id: q.id, face: f, lines: L });
  } }
  const tris = n + more.length, pos = new Float32Array(tris * 9), triFace = new Uint32Array(tris); let i = 0; for (let t = 0; t < m.tris; t++) if (kind[t]) { pos.set(p.subarray(t * 9, t * 9 + 9), i * 9); triFace[i++] = m.triFace[t]; } for (const [f, a, b, c] of more) { pos.set(a, i * 9); pos.set(b, i * 9 + 3); pos.set(c, i * 9 + 6); triFace[i++] = f; }
  const parts = m.parts.map((P, k) => {
    if (whole[k] > 0 || !P.edges.length) return P; if (whole[k] < 0) return { ...P, edges: [], edgeIds: [], edgeLayers: P.edgeLayers && [] }; const mine = planes.filter(q => q.on[k]); if (!mine.length) return P; const edges = [], edgeIds = [], edgeLayers = P.edgeLayers && [];
    for (let e = 0; e < P.edges.length; e += 6) { const l = trim(mine, P.edges.slice(e, e + 6), k); if (!l) continue; for (const v of l) edges.push(v); edgeIds.push(P.edgeIds[e / 6]); if (edgeLayers) edgeLayers.push(P.edgeLayers[e / 6]); } return { ...P, edges, edgeIds, edgeLayers };
  });
  return { ...m, pos, triFace, tris, faces, parts, turners: [], planes, caps, tree: null, lines: null, frames: null, glass: null };
}
// Drawn elements that stand on what was taken away. One that was drawn while the cut was open stays (`it.free`).
export const cutAway = (it, planes, toLocal) => !!planes && planes.length > 0 && !it.free && it.pts.every(p => { const q = toLocal(p); return planes.some(o => o.all && far(o, q.x, q.y, q.z) > .05); });
