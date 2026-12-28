// Takes a volume apart for the effects that build it up: storeys, and each storey into blocks.
// Only the film uses the pieces. Put together they are exactly the surfaces of the model.
import * as T from 'three';

// Cuts a convex polygon [[x, y, z], …] at the values `at` of `f`: [[polygon, index of the slab], …]
export function slabs(poly, f, at) {
  const out = []; let rest = poly, i = 0; const lo = Math.min(...poly.map(f)), hi = Math.max(...poly.map(f));
  while (i < at.length && at[i] <= lo) i++;
  for (; i < at.length && at[i] < hi && rest.length > 1; i++) {
    const d = at[i], under = [], over = [], n = rest.length;
    for (let k = 0; k < n; k++) {
      const p = rest[k], q = rest[(k + 1) % n], a = f(p) - d, b = f(q) - d; (a <= 0 ? under : over).push(p); if (n === 2 && k) break;
      if (a * b < 0) { const t = a / (a - b), x = p.map((v, j) => v + (q[j] - v) * t); under.push(x); over.push(x); }
    }
    if (n === 2 && over.length === 2 && f(over[0]) > f(over[1])) over.reverse();
    if (under.length > 1) out.push([under, i]); rest = over;
  }
  if (rest.length > 1) out.push([rest, i]); return out;
}

// The section of closed surfaces with a plane, as triangles. `tris` are polygons of three points; u and v span the plane.
function section(tris, f, d, u, v, lift) {
  const key = p => Math.round(p[0] * 200) + ',' + Math.round(p[1] * 200), next = new Map(), link = (a, b) => { const k = key(a); if (!next.has(k)) next.set(k, []); next.get(k).push(b); };
  for (const t of tris) {
    const c = [], s = t.map(p => f(p) - d); if (s.every(x => x <= 0) || s.every(x => x > 0)) continue;
    for (let i = 0; i < 3; i++) { const a = s[i], b = s[(i + 1) % 3]; if ((a <= 0) !== (b <= 0)) { const k = a / (a - b), p = t[i].map((x, j) => x + (t[(i + 1) % 3][j] - x) * k); c.push([u(p), v(p)]); } }
    if (c.length === 2 && key(c[0]) !== key(c[1])) { link(c[0], c[1]); link(c[1], c[0]); }
  }
  const loops = [];
  for (const [k0, l0] of next) while (l0.length) {
    const loop = []; let k = k0, ok = false; for (let n = 0; n < 5000; n++) { const l = next.get(k); if (!l || !l.length) break; const p = l.pop(), kp = key(p), back = next.get(kp), i = back ? back.findIndex(q => key(q) === k) : -1; if (i >= 0) back.splice(i, 1); loop.push(new T.Vector2(...p)); k = kp; if (k === k0) { ok = true; break; } }
    if (ok && loop.length > 2) loops.push(loop);
  }
  const area = l => Math.abs(T.ShapeUtils.area(l)), inside = (p, l) => { let c = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) if ((l[i].y > p.y) !== (l[j].y > p.y) && p.x < (l[j].x - l[i].x) * (p.y - l[i].y) / (l[j].y - l[i].y) + l[i].x) c = !c; return c; };
  const L = loops.map(l => ({ l, a: area(l), holes: [] })).filter(q => q.a > .01).sort((p, q) => q.a - p.a).slice(0, 300), out = [];
  L.forEach((q, i) => { const m = q.l[0].clone().lerp(q.l[1], .5), around = L.slice(0, i).filter(o => inside(m, o.l)); q.depth = around.length; if (q.depth % 2) { const o = around.reverse().find(o => o.depth % 2 === 0); if (o) o.holes.push(q.l); } });
  for (const q of L) if (q.depth % 2 === 0) { const all = [...q.l, ...q.holes.flat()]; let I = []; try { I = T.ShapeUtils.triangulateShape(q.l, q.holes); } catch (e) { /* a section that cannot be filled stays open */ } for (const t of I) out.push(t.map(i => lift(all[i].x, all[i].y))); }
  return out;
}

// How a group of parts is divided: where its storeys end (on lines of the model when there are such), and blocks along its main direction.
export function divide(m, list, a, b) {
  const flat = new Map(), turn = new Map();
  for (const i of list) { const E = m.parts[i].edges; for (let e = 0; e < E.length; e += 6) { const x = E[e + 3] - E[e], z = E[e + 5] - E[e + 2], len = Math.hypot(x, z); if (Math.abs(E[e + 4] - E[e + 1]) > .02 || len < 1) continue; const y = Math.round(E[e + 1] * 20) / 20, w = Math.round((((Math.atan2(z, x) * 180 / Math.PI) % 90) + 90) % 90) % 90; flat.set(y, (flat.get(y) || 0) + len); turn.set(w, (turn.get(w) || 0) + len); } }
  const lines = [...flat.keys()], H = b - a, every = 3.2 * Math.max(1, Math.ceil(H / 3.2 / 30)), y = []; let at = a;
  while (b - at > every * 1.5) { const want = at + every, near = lines.filter(v => v > at + every * .7 && v < at + every * 1.5).sort((p, q) => Math.abs(p - want) - Math.abs(q - want))[0]; at = near ?? want; if (b - at < 1.4) break; y.push(at + .01); }
  const w = ([...turn].sort((p, q) => q[1] - p[1])[0] || [0])[0] * Math.PI / 180, c = Math.cos(w), s = Math.sin(w); let U = p => p[0] * c + p[2] * s, W = p => p[2] * c - p[0] * s;
  const r = [Infinity, -Infinity, Infinity, -Infinity]; for (const i of list) { const E = m.parts[i].edges; for (let e = 0; e < E.length; e += 3) { const p = [E[e], 0, E[e + 2]], u = U(p), v = W(p); r[0] = Math.min(r[0], u); r[1] = Math.max(r[1], u); r[2] = Math.min(r[2], v); r[3] = Math.max(r[3], v); } }
  if (!isFinite(r[0])) r.fill(0); const n1 = Math.min(6, Math.max(1, Math.round((r[1] - r[0]) / 9))), n2 = Math.min(4, Math.max(1, Math.round((r[3] - r[2]) / 9))), steps = (lo, hi, n) => Array.from({ length: n - 1 }, (_, i) => lo + (hi - lo) * (i + 1) / n + .0137);
  return { y, u: steps(r[0], r[1], n1), w: steps(r[2], r[3], n2), U, W, c, s, floors: y.length + 1, blocks: (y.length + 1) * n1 * n2, order: (f, i, j) => (f * n2 + j) * n1 + i };
}
const Y = p => p[1];
// Every piece of one polygon or line, with its storey and its block: put(points, storey, block)
export function pieces(q, poly, put) { for (const [p, f] of slabs(poly, Y, q.y)) for (const [r, i] of slabs(p, q.U, q.u)) for (const [t, j] of slabs(r, q.W, q.w)) put(t, f, q.order(f, i, j)); }
// The faces that close the pieces while they are apart: the top of each storey and the sides between blocks.
export function caps(q, tris, put) {
  const inUW = (u, w, y) => [u * q.c - w * q.s, y, u * q.s + w * q.c];
  // Each faces out of the piece it closes, like the surfaces of the model.
  const out = (p, n) => { const a = p[1].map((v, i) => v - p[0][i]), b = p[2].map((v, i) => v - p[0][i]); return (a[1] * b[2] - a[2] * b[1]) * n[0] + (a[2] * b[0] - a[0] * b[2]) * n[1] + (a[0] * b[1] - a[1] * b[0]) * n[2] < 0 ? [...p].reverse() : p; }, un = [q.c, 0, q.s], wn = [-q.s, 0, q.c], back = n => n.map(v => -v);
  q.y.forEach((d, f) => { for (const t of section(tris, Y, d, q.U, q.W, (u, w) => inUW(u, w, d))) for (const [r, i] of slabs(out(t, [0, 1, 0]), q.U, q.u)) for (const [p, j] of slabs(r, q.W, q.w)) put(p, f, q.order(f, i, j)); });
  q.u.forEach((d, i) => { for (const t of section(tris, q.U, d, q.W, Y, (w, y) => inUW(d, w, y))) for (const [n, k] of [[un, 0], [back(un), 1]]) for (const [r, f] of slabs(out(t, n), Y, q.y)) for (const [p, j] of slabs(r, q.W, q.w)) put(p, f, q.order(f, i + k, j)); });
  q.w.forEach((d, j) => { for (const t of section(tris, q.W, d, q.U, Y, (u, y) => inUW(u, d, y))) for (const [n, k] of [[wn, 0], [back(wn), 1]]) for (const [r, f] of slabs(out(t, n), Y, q.y)) for (const [p, i] of slabs(r, q.U, q.u)) put(p, f, q.order(f, i, j + k)); });
}
