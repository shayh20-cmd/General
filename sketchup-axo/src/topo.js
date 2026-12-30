// Land: a group that the user said is topography. The surface is smoothed (if asked), cut at the heights of the contour lines, and every
// strip between two of them becomes a face of its own, so strips and lines always agree. The model that came from SketchUp is not touched.
export const STEPS = [.1, .2, .25, .5, 1, 2, 2.5, 5, 10, 20, 25, 50, 100];
export const RAMPS = { green: ['ירוק', '#4d6a45', '#dcebc6'], earth: ['אדמה', '#7a5a3e', '#f1e3c8'], grey: ['אפור', '#6f7478', '#f2f2f0'], blue: ['כחול', '#2f5f8f', '#dcebf4'], warm: ['חם', '#a5432f', '#fbe3b5'] };
export const landDefaults = step => ({ smooth: .3, step, line: { c: '#3b4a35', w: 1, d: 'solid' }, bold: false, fill: 'plain', from: RAMPS.green[1], to: RAMPS.green[2], side: '#a9c98a' });
export const inside = (P, key) => !P.alias && (P.key === key || P.key.startsWith(key + '/'));
const shape = L => [L.smooth, L.step, !!L.own]; // what the surface depends on; the rest is only colours
export const landKey = land => JSON.stringify(Object.keys(land || {}).sort().map(k => [k, ...shape(land[k])]));

// Parts that are land by their form: many sloped faces that look up, over a place much wider than it is high. `step` is the usual size of a face.
export function landParts(m) {
  const q = m.parts.map(() => ({ n: 0, up: 0, all: 0, e: 0, b: [Infinity, -Infinity, Infinity, -Infinity, Infinity, -Infinity] })), P = m.pos, out = new Map();
  for (let t = 0; t < m.tris; t++) {
    const i = t * 9, o = q[m.faces[m.triFace[t]].part], ax = P[i + 3] - P[i], ay = P[i + 4] - P[i + 1], az = P[i + 5] - P[i + 2], bx = P[i + 6] - P[i], by = P[i + 7] - P[i + 1], bz = P[i + 8] - P[i + 2], nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx, l = Math.hypot(nx, ny, nz) || 1, u = Math.abs(ny) / l;
    o.all += l; if (u > .3) { o.up += l; if (u < .9999) { o.n++; o.e += Math.hypot(ax, az); } } for (let k = 0; k < 9; k += 3) for (let c = 0; c < 3; c++) { const v = P[i + k + c]; if (v < o.b[c * 2]) o.b[c * 2] = v; if (v > o.b[c * 2 + 1]) o.b[c * 2 + 1] = v; }
  }
  q.forEach((o, i) => { const w = Math.min(o.b[1] - o.b[0], o.b[5] - o.b[4]), h = o.b[3] - o.b[2]; if (o.n >= 12 && o.up > o.all * .45 && w > h * 2) out.set(i, { step: o.e / o.n }); }); if (m.topo) for (const T of m.topo.values()) out.set(T.part, { step: T.cell }); return out;
}

// The triangles of the land, seen from above, turned so that its longest sides run along the grid.
function read(m, tris, cells) {
  const P = m.pos, n = tris.length, q = new Float64Array(n * 9), flat = new Uint8Array(n); let c = 0, s = 0; // 0 wall, 1 slope, 2 level
  tris.forEach((t, i) => {
    const o = t * 9, ax = P[o + 3] - P[o], ay = P[o + 4] - P[o + 1], az = P[o + 5] - P[o + 2], bx = P[o + 6] - P[o], by = P[o + 7] - P[o + 1], bz = P[o + 8] - P[o + 2], nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx, l = Math.hypot(nx, ny, nz) || 1, u = Math.abs(ny) / l; flat[i] = u < .15 ? 0 : u < .99995 ? 1 : 2;
    if (!flat[i]) { const w = Math.atan2(nx, nz) * 4; c += Math.cos(w) * l; s += Math.sin(w) * l; }
  });
  if (Math.hypot(c, s) < 1e-6) { // an open surface has no walls: its rim gives the direction
    const rim = new Map(), k3 = o => Math.round(P[o] * 500) + ',' + Math.round(P[o + 2] * 500); tris.forEach(t => { for (let v = 0; v < 3; v++) { const a = t * 9 + v * 3, b = t * 9 + (v + 1) % 3 * 3, x = k3(a), y = k3(b), k = x < y ? x + '|' + y : y + '|' + x; rim.set(k, rim.has(k) ? null : [P[b] - P[a], P[b + 2] - P[a + 2]]); } });
    for (const e of rim.values()) if (e) { const w = Math.atan2(-e[1], e[0]) * 4, l = Math.hypot(...e); c += Math.cos(w) * l; s += Math.sin(w) * l; }
  }
  const w = Math.atan2(s, c) / 4, C = Math.cos(w), Z = -Math.sin(w), b = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
  tris.forEach((t, i) => { for (let v = 0; v < 9; v += 3) { const x = P[t * 9 + v], y = P[t * 9 + v + 1], z = P[t * 9 + v + 2], r = [x * C + z * Z, z * C - x * Z, y]; for (let k = 0; k < 3; k++) { q[i * 9 + v + k] = r[k]; if (r[k] < b[k]) b[k] = r[k]; if (r[k] > b[k + 3]) b[k + 3] = r[k]; } } });
  const W = b[3] - b[0], H = b[4] - b[1], cell = Math.max(W, H) / cells || 1, nx = Math.max(2, Math.round(W / cell)), ny = Math.max(2, Math.round(H / cell)), du = W / nx, dv = H / ny, near = Array.from({ length: nx * ny }, () => []), raw = new Float64Array((nx + 1) * (ny + 1)).fill(-Infinity), lim = (v, n) => Math.max(0, Math.min(n - 1, v));
  const bary = (o, u, v) => { const x0 = q[o], y0 = q[o + 1], ax = q[o + 3] - x0, ay = q[o + 4] - y0, bx = q[o + 6] - x0, by = q[o + 7] - y0, d = ax * by - ay * bx; if (Math.abs(d) < 1e-10) return null; const e = 1e-6, g = ((u - x0) * by - (v - y0) * bx) / d, h = ((v - y0) * ax - (u - x0) * ay) / d; return g >= -e && h >= -e && g + h <= 1 + e ? q[o + 2] + g * (q[o + 5] - q[o + 2]) + h * (q[o + 8] - q[o + 2]) : null; };
  for (let i = 0; i < n; i++) {
    if (!flat[i]) continue; const o = i * 9, u0 = Math.min(q[o], q[o + 3], q[o + 6]), u1 = Math.max(q[o], q[o + 3], q[o + 6]), v0 = Math.min(q[o + 1], q[o + 4], q[o + 7]), v1 = Math.max(q[o + 1], q[o + 4], q[o + 7]), g = 1e-4;
    for (let y = lim(Math.floor((v0 - b[1]) / dv - g), ny); y <= lim(Math.floor((v1 - b[1]) / dv + g), ny); y++) for (let x = lim(Math.floor((u0 - b[0]) / du - g), nx); x <= lim(Math.floor((u1 - b[0]) / du + g), nx); x++) near[y * nx + x].push(o);
    for (let y = Math.max(0, Math.ceil((v0 - b[1]) / dv - g)); y <= Math.min(ny, Math.floor((v1 - b[1]) / dv + g)); y++) for (let x = Math.max(0, Math.ceil((u0 - b[0]) / du - g)); x <= Math.min(nx, Math.floor((u1 - b[0]) / du + g)); x++) { const h = bary(o, b[0] + x * du, b[1] + y * dv), k = y * (nx + 1) + x; if (h !== null && h > raw[k]) raw[k] = h; }
  }
  const top = (u, v) => { const x = Math.floor((u - b[0]) / du), y = Math.floor((v - b[1]) / dv); if (u < b[0] - 1e-6 || v < b[1] - 1e-6 || u > b[3] + 1e-6 || v > b[4] + 1e-6) return null; let y1 = null; for (const o of near[lim(y, ny) * nx + lim(x, nx)]) { const h = bary(o, u, v); if (h !== null && (y1 === null || h > y1)) y1 = h; } return y1; };
  return { q, flat, n, b, nx, ny, du, dv, raw, top, back: (u, v, y) => [u * C - v * Z, y, u * Z + v * C] };
}
// How much of a triangle is seen from above, by a few places in it: the layers of a site model go on below one another.
const PLACES = []; for (let i = 0; i < 5; i++) for (let j = 0; i + j < 5; j++) PLACES.push([(i + .2) / 4.6, (j + .2) / 4.6]);
function open(G, i) { const q = G.q, o = i * 9; let n = 0; for (const [a, b] of PLACES) { const c = 1 - a - b, f = k => q[o + k] * c + q[o + 3 + k] * a + q[o + 6 + k] * b, h = G.top(f(0), f(1)); if (h === null || f(2) > h - .002) n++; } return n / PLACES.length; }
// Steps, as of layers of a site model: most of it is level, at several heights. `rise` is the usual height of a step.
function terraces(G) {
  let level = 0, all = 0; const at = new Map(); for (let i = 0; i < G.n; i++) { if (!G.flat[i]) continue; const o = i * 9, a = Math.abs((G.q[o + 3] - G.q[o]) * (G.q[o + 7] - G.q[o + 1]) - (G.q[o + 4] - G.q[o + 1]) * (G.q[o + 6] - G.q[o])); const s = a * open(G, i); if (!s) continue; all += s; if (G.flat[i] === 2) { level += s; const k = Math.round(G.q[o + 2] * 100); at.set(k, (at.get(k) || 0) + s); } }
  const h = [...at].filter(v => v[1] > all * .002).map(v => v[0] / 100).sort((a, b) => a - b); if (h.length < 3 || level < all * .7) return 0; const d = h.slice(1).map((v, i) => v - h[i]).sort((a, b) => a - b); return d[d.length >> 1];
}
// A soft average over `s` cells. The general slope is taken off first, or the rims would be pulled to the middle.
function soften(G, s) {
  const { nx, ny, raw } = G, w = nx + 1, h = ny + 1, on = raw.map(v => (v > -Infinity ? 1 : 0)); let n = 0, S = [0, 0, 0, 0, 0, 0, 0, 0];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (on[y * w + x]) { const u = x - nx / 2, v = y - ny / 2, z = raw[y * w + x]; n++; S = [S[0] + u, S[1] + v, S[2] + z, S[3] + u * u, S[4] + u * v, S[5] + v * v, S[6] + u * z, S[7] + v * z]; } if (!n) return raw;
  const [su, sv, sz] = S.map(v => v / n), uu = S[3] / n - su * su, uv = S[4] / n - su * sv, vv = S[5] / n - sv * sv, uz = S[6] / n - su * sz, vz = S[7] / n - sv * sz, d = uu * vv - uv * uv || 1, a = (uz * vv - vz * uv) / d, b = (vz * uu - uz * uv) / d, plane = (x, y) => sz + a * (x - nx / 2 - su) + b * (y - ny / 2 - sv);
  const r = Math.max(2, Math.ceil(s * 2.8)), K = Array.from({ length: r * 2 + 1 }, (_, i) => Math.exp(-((i - r) ** 2) / (2 * s * s))); let A = new Float64Array(w * h), M = Float64Array.from(on); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (on[y * w + x]) A[y * w + x] = raw[y * w + x] - plane(x, y);
  for (const [len, gap, rows, by] of [[w, 1, h, w], [h, w, w, 1]]) { const A2 = new Float64Array(w * h), M2 = new Float64Array(w * h); for (let j = 0; j < rows; j++) for (let i = 0; i < len; i++) { let p = 0, q = 0; for (let k = -r; k <= r; k++) { const c = i + k; if (c < 0 || c >= len) continue; const o = j * by + c * gap; p += K[k + r] * A[o]; q += K[k + r] * M[o]; } A2[j * by + i * gap] = p; M2[j * by + i * gap] = q; } A = A2; M = M2; }
  return A.map((v, i) => (M[i] > 1e-12 ? v / M[i] : 0) + plane(i % w, Math.floor(i / w)));
}
// The smooth surface as triangles, up to the exact rim of the land, and the rim itself.
function skin(G, F, floor) {
  const { b, nx, ny, du, dv, raw, top, q } = G, w = nx + 1, on = (x, y) => raw[y * w + x] > -Infinity, at = (u, v) => { const X = Math.max(0, Math.min(nx, (u - b[0]) / du)), Y = Math.max(0, Math.min(ny, (v - b[1]) / dv)), x = Math.min(nx - 1, Math.floor(X)), y = Math.min(ny - 1, Math.floor(Y)), s = X - x, t = Y - y, o = y * w + x; return Math.max(floor, (F[o] * (1 - s) + F[o + 1] * s) * (1 - t) + (F[o + w] * (1 - s) + F[o + w + 1] * s) * t); };
  const P = (u, v) => [u, v, at(u, v)], tris = [], rim = [], cut = new Map(), node = new Map(), N = (x, y) => { const k = y * w + x; let p = node.get(k); if (!p) node.set(k, p = P(b[0] + x * du, b[1] + y * dv)); return p; };
  // Where the rim crosses a side of a cell.
  const cross = (x, y, X, Y) => { const k = x + y < X + Y ? [x, y, X, Y].join() : [X, Y, x, y].join(); let p = cut.get(k); if (p) return p; let a = on(x, y) ? [x, y] : [X, Y], c = on(x, y) ? [X, Y] : [x, y]; for (let i = 0; i < 14; i++) { const m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]; if (top(b[0] + m[0] * du, b[1] + m[1] * dv) !== null) a = m; else c = m; } p = P(b[0] + a[0] * du, b[1] + a[1] * dv); cut.set(k, p); return p; };
  // Corners of the rim that fall inside a cell.
  const corner = new Map(), seen = new Set(); for (let i = 0; i < G.n; i++) if (G.flat[i]) for (let v = 0; v < 9; v += 3) {
    const u = q[i * 9 + v], z = q[i * 9 + v + 1], k = Math.round(u * 1000) + ',' + Math.round(z * 1000); if (seen.has(k)) continue; seen.add(k); const x = Math.floor((u - b[0]) / du), y = Math.floor((z - b[1]) / dv); if (x < 0 || y < 0 || x >= nx || y >= ny || (on(x, y) && on(x + 1, y) && on(x, y + 1) && on(x + 1, y + 1))) continue;
    let n = 0; for (let d = 0; d < 24; d++) if (top(u + Math.cos(d * Math.PI / 12 + .07) * du * .03, z + Math.sin(d * Math.PI / 12 + .07) * du * .03) !== null) n++; if (n && n < 24 && Math.abs(n - 12) > 1) { const o = y * nx + x, was = corner.get(o); if (!was || Math.abs(n - 12) > was.n) corner.set(o, { n: Math.abs(n - 12), p: P(u, z) }); }
  }
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    const c = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], s = c.map(v => on(...v)), n = s.filter(Boolean).length; if (!n) continue;
    if (n === 4) { const p = c.map(v => N(...v)); if (Math.abs(p[0][2] - p[2][2]) < Math.abs(p[1][2] - p[3][2])) tris.push([p[0], p[1], p[2]], [p[0], p[2], p[3]]); else tris.push([p[0], p[1], p[3]], [p[1], p[2], p[3]]); }
    else { const ring = [], gaps = []; for (let k = 0; k < 4; k++) { const [a, d] = [c[k], c[(k + 1) % 4]]; if (s[k]) ring.push(N(...a)); if (s[k] !== s[(k + 1) % 4]) { ring.push(cross(...a, ...d)); if (s[k]) gaps.push(ring.length - 1); } } const e = corner.get(y * nx + x); let from = gaps[0]; if (e && gaps.length === 1) { ring.splice(from + 1, 0, e.p); from++; } for (const g of gaps) { const a = ring[g], d = ring[(g + 1) % ring.length]; if (a !== d) rim.push([a, d]); if (e && gaps.length === 1) rim.push([d, ring[(g + 2) % ring.length]]); } for (let k = 1; k + 1 < ring.length; k++) tris.push([ring[from], ring[(from + k) % ring.length], ring[(from + k + 1) % ring.length]]); }
    for (const [k, out] of [[0, y === 0], [1, x === nx - 1], [2, y === ny - 1], [3, x === 0]]) if (out && s[k] && s[(k + 1) % 4]) rim.push([N(...c[k]), N(...c[(k + 1) % 4])]); else if (out && s[k] !== s[(k + 1) % 4]) rim.push([s[k] ? N(...c[k]) : N(...c[(k + 1) % 4]), cross(...c[k], ...c[(k + 1) % 4])]);
  }
  return { tris, rim };
}
// Lines where the surface breaks: its rim, and folds sharper than `deg`. `tris`: [p, q, r] with points [x, y, z].
function folds(tris, deg = 40) {
  const e = new Map(), id = p => p.map(v => Math.round(v * 500)).join(), C = Math.cos(deg * Math.PI / 180), out = [];
  for (const t of tris) { const [a, b, c] = t, u = b.map((v, i) => v - a[i]), v = c.map((w, i) => w - a[i]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n); if (l < 1e-9) continue; for (let k = 0; k < 3; k++) { const p = t[k], q = t[(k + 1) % 3], i = id(p), j = id(q); if (i === j) continue; const key = i < j ? i + '|' + j : j + '|' + i, w = n.map(x => x / l), was = e.get(key); if (was) was.n.push(w); else e.set(key, { p, q, n: [w] }); } }
  for (const { p, q, n } of e.values()) if (n.length === 1 || n.some((a, i) => i && Math.abs(a[0] * n[0][0] + a[1] * n[0][1] + a[2] * n[0][2]) < C)) out.push(...p, ...q); return out;
}
// Cuts a triangle at the levels: put(strip, points). Lines along a level go to `mark`. Points are [x, y, z], y up.
function slice(t, level, from, put, mark) {
  let ring = t; const lo = Math.min(t[0][1], t[1][1], t[2][1]), hi = Math.max(t[0][1], t[1][1], t[2][1]);
  for (let k = from(lo); ; k++) {
    const L = level(k + 1); if (L >= hi) { if (ring.length > 2) put(k, ring); return; } const low = [], high = [], edge = [];
    ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length], a = p[1] - L, b = q[1] - L; (a < 0 ? low : high).push(p); if (a < 0 !== b < 0) { const [m, n] = p[0] < q[0] || (p[0] === q[0] && p[2] < q[2]) ? [p, q] : [q, p], s = (L - m[1]) / (n[1] - m[1]), c = [m[0] + (n[0] - m[0]) * s, L, m[2] + (n[2] - m[2]) * s]; low.push(c); high.push(c); edge.push(c); } });
    if (low.length > 2) put(k, low); if (edge.length === 2 && mark) mark(k + 1, edge[0], edge[1]); ring = high;
  }
}
// Loose bits joined into long lines, so that dashes run on evenly.
function join(list) {
  const id = p => Math.round(p[0] * 1000) + ',' + Math.round(p[2] * 1000), at = new Map(), seen = new Set(), S = []; for (const [p, q] of list) { const a = id(p), b = id(q); if (a === b) continue; const k = a < b ? a + '|' + b : b + '|' + a; if (seen.has(k)) continue; seen.add(k); const s = { a, b, p, q }; S.push(s); for (const e of [a, b]) { if (!at.has(e)) at.set(e, []); at.get(e).push(s); } }
  const done = new Set(), out = [], walk = (s, e) => { const l = [e === s.a ? s.p : s.q]; let cur = s, from = e; while (cur && !done.has(cur)) { done.add(cur); const on = from === cur.a; l.push(on ? cur.q : cur.p); from = on ? cur.b : cur.a; cur = at.get(from).find(v => !done.has(v)); } return l; };
  for (const s of S) if (!done.has(s)) for (const e of [s.a, s.b]) if (!done.has(s) && at.get(e).length !== 2) out.push(walk(s, e)); for (const s of S) if (!done.has(s)) out.push(walk(s, s.a)); return out;
}
const length = l => { let n = 0; for (let i = 1; i < l.length; i++) n += Math.hypot(l[i][0] - l[i - 1][0], l[i][2] - l[i - 1][2]); return n; };
// How far apart the lines should be to begin with: about ten strips.
export function firstStep(m, key) { let a = Infinity, b = -Infinity; for (const P of m.parts) if (inside(P, key) && P.y1 >= P.y0) { a = Math.min(a, P.y0); b = Math.max(b, P.y1); } return STEPS.find(s => (b - a) / s <= 12) || 100; }
// Distances that make sense for a height: from a few lines to very many.
export const stepsFor = tall => { const l = STEPS.filter(s => tall / s <= 90 && tall / s >= 1.5); return l.length ? l : [STEPS.find(s => tall / s <= 90) || 100]; };

// The model with its land made ready. Faces keep their numbers; the new ones come after them.
export function withLand(raw, land) {
  const keys = Object.keys(land || {}).filter(k => raw.parts.some(P => inside(P, k))); if (!keys.length) return raw; const like = raw.likeLand || (raw.likeLand = landParts(raw)), gone = new Uint8Array(raw.tris), faces = raw.faces.slice(), parts = raw.parts.slice(), add = [], topo = new Map(), took = new Set();
  for (const key of keys) {
    let own = raw.parts.flatMap((P, i) => (inside(P, key) && !took.has(i) ? [i] : [])); const real = own.filter(i => like.has(i)); if (real.length) own = real; const on = new Set(own), tris = []; for (let t = 0; t < raw.tris; t++) if (on.has(raw.faces[raw.triFace[t]].part)) tris.push(t); if (!tris.length) continue; own.forEach(i => took.add(i));
    const L = land[key], G = read(raw, tris, 150), rise = terraces(G), base = G.b[2], size = Math.sqrt((G.b[3] - G.b[0]) * (G.b[4] - G.b[1])), cell = Math.max(G.du, G.dv), oy = raw.origin[2], T3 = (o, f) => [0, 3, 6].map(v => f(G.q[o + v], G.q[o + v + 1], G.q[o + v + 2]));
    // Colours: what most of the top and most of the sides have.
    const count = [new Map(), new Map()]; let walls = 0; tris.forEach((t, i) => { const o = i * 9, q = G.q, f = raw.triFace[t], a = Math.hypot((q[o + 4] - q[o + 1]) * (q[o + 8] - q[o + 2]) - (q[o + 5] - q[o + 2]) * (q[o + 7] - q[o + 1]), (q[o + 5] - q[o + 2]) * (q[o + 6] - q[o]) - (q[o + 3] - q[o]) * (q[o + 8] - q[o + 2]), (q[o + 3] - q[o]) * (q[o + 7] - q[o + 1]) - (q[o + 4] - q[o + 1]) * (q[o + 6] - q[o])); if (!G.flat[i] && Math.min(q[o + 2], q[o + 5], q[o + 8]) < base + (G.b[5] - base) * .05 + .01) walls += a / 2; count[G.flat[i] ? 0 : 1].set(f, (count[G.flat[i] ? 0 : 1].get(f) || 0) + a); });
    const most = c => [...c].reduce((s, v) => (v[1] > s[1] ? v : s), [-1, 0])[0], f0 = most(count[0]), f1 = most(count[1]), topFace = raw.faces[f0 < 0 ? f1 : f0], sideFace = raw.faces[f1 < 0 ? f0 : f1], part = own[0], bands = new Map(), make = (n, F) => { let i = bands.get(n); if (i === undefined) { i = faces.length; bands.set(n, i); faces.push({ ...F, part, pid: n === 'side' ? 'side' : 'h' + n, land: key, band: n === 'side' ? -1 : n }); } return i; };
    // The levels are round heights of the model. On a stepped model a line belongs at the foot of its step, half a step lower on the smooth surface.
    const step = Math.max(L.step, (G.b[5] - base) / 150), drop = rise ? (L.smooth ? rise / 2 : 1e-3) : 1e-4, level = k => k * step - oy - drop, from = y => Math.floor((y + oy + drop) / step + 1e-9), marks = new Map(), mark = (k, p, q) => { if (!marks.has(k)) marks.set(k, []); marks.get(k).push([p, q]); }, put = (n, l, F) => { const f = make(n, F); for (let i = 2; i < l.length; i++) add.push([l[0], l[i - 1], l[i], f]); };
    let edges, dev = 0; const whole = [], shown = new Set();
    if (L.smooth > 0) {
      const s = Math.max(.9, L.smooth ** 1.5 * .1 * size / cell, rise ? stepWidth(G, size) * .55 / cell : 0), F = soften(G, s), { tris: S, rim } = skin(G, F, base), up = p => G.back(p[0], p[1], p[2]), solid = walls > size * .02 * (G.b[5] - base) && G.b[5] - base > .02; G.raw.forEach((v, i) => { if (v > -Infinity) dev = Math.max(dev, Math.abs(Math.max(base, F[i]) - v)); });
      for (const t of S) slice(t.map(up), level, from, (n, l) => { shown.add(n); put(n, l, topFace); }, mark);
      const down = p => G.back(p[0], p[1], base), sides = []; if (solid) for (const [p, q] of rim) sides.push([up(p), up(q), down(q)], [up(p), down(q), down(p)]); for (const t of sides) put('side', t, sideFace); edges = [];
      const ends = new Map(); for (const [p, q] of rim) { edges.push(...up(p), ...up(q)); if (solid) edges.push(...down(p), ...down(q)); for (const [a, c] of [[p, q], [q, p]]) { const k = Math.round(a[0] * 1000) + ',' + Math.round(a[1] * 1000); if (!ends.has(k)) ends.set(k, { p: a, d: [] }); const u = c[0] - a[0], v = c[1] - a[1], l = Math.hypot(u, v); if (l > 1e-5) ends.get(k).d.push([u / l, v / l]); } }
      if (solid) for (const { p, d } of ends.values()) if (d.length === 2 && d[0][0] * d[1][0] + d[0][1] * d[1][1] > -.85) edges.push(...up(p), ...down(p));
    } else {
      // As it was built. A wall with land on both sides is a step in the land, one with land on a single side is the outside.
      for (let i = 0; i < G.n; i++) {
        const o = i * 9, q = G.q, t = T3(o, (u, v, y) => G.back(u, v, y)); let side = false; whole.push(t);
        if (!G.flat[i]) { const ax = q[o + 3] - q[o], ay = q[o + 4] - q[o + 1], bx = q[o + 6] - q[o], by = q[o + 7] - q[o + 1], [x, y] = Math.hypot(ax, ay) > Math.hypot(bx, by) ? [ax, ay] : [bx, by], l = Math.hypot(x, y) || 1, e = cell * .05, u = (q[o] + q[o + 3] + q[o + 6]) / 3, v = (q[o + 1] + q[o + 4] + q[o + 7]) / 3, h = Math.max(q[o + 2], q[o + 5], q[o + 8]), a = G.top(u - y / l * e, v + x / l * e), c = G.top(u + y / l * e, v - x / l * e); side = a === null || c === null; if (!side && Math.min(a, c) > h + .001) side = true; }
        const seen = !G.flat[i] || open(G, i) > 0; // the underside, or a layer below another: any colour will do, but it says nothing about the range
        if (side) put('side', t, sideFace); else slice(t, level, from, (n, l) => { if (seen) shown.add(n); put(n, l, topFace); }, seen ? mark : null);
      }
      edges = L.own ? null : folds(whole);
    }
    tris.forEach(t => { gone[t] = 1; }); const lines = []; for (const [k, l] of marks) for (const pts of join(l)) if (!L.smooth || length(pts) > cell * 14) lines.push({ k, pts }); // tiny rings are noise
    const n = shown.size ? [...shown] : [0], all = own.flatMap(i => raw.parts[i].edges), ids = own.flatMap(i => raw.parts[i].edgeIds); own.forEach((i, j) => { parts[i] = { ...raw.parts[i], edges: j ? [] : edges || all, edgeIds: j ? [] : edges ? Array.from({ length: edges.length / 6 }, (_, e) => -1 - e) : ids, edgeLayers: raw.parts[i].edgeLayers && !edges && !j ? own.flatMap(q => raw.parts[q].edgeLayers || []) : null }; });
    topo.set(key, { part, lines, dev, rise, cell, tall: G.b[5] - base, lo: Math.min(...n), hi: Math.max(...n) });
  }
  const left = raw.tris - gone.reduce((a, b) => a + b, 0), tris = left + add.length, pos = new Float32Array(tris * 9), triFace = new Uint32Array(tris), place = new Uint32Array(raw.tris + 1); let t = 0;
  for (let i = 0; i < raw.tris; i++) { place[i] = t; if (gone[i]) continue; pos.set(raw.pos.subarray(i * 9, i * 9 + 9), t * 9); triFace[t++] = raw.triFace[i]; } place[raw.tris] = t;
  for (const [a, b, c, f] of add) { pos.set(a, t * 9); pos.set(b, t * 9 + 3); pos.set(c, t * 9 + 6); triFace[t++] = f; }
  for (const T of topo.values()) { const P = parts[T.part]; P.y0 = Infinity; P.y1 = -Infinity; } const on = new Set([...topo.values()].map(T => T.part)), min = [...raw.min], max = [...raw.max];
  for (let i = left; i < tris; i++) { const p = faces[triFace[i]].part; if (on.has(p)) for (let v = i * 9 + 1; v < i * 9 + 9; v += 3) { parts[p].y0 = Math.min(parts[p].y0, pos[v]); parts[p].y1 = Math.max(parts[p].y1, pos[v]); } }
  return { ...raw, pos, triFace, faces, parts, tris, min, max, topo, turners: raw.turners.map(q => ({ ...q, t0: place[q.t0], t1: place[q.t1] })), tree: null, lines: null, frames: null, lands: null, glass: null, raw };
}
// The usual width of a step in plan: the area over the length of the risers.
function stepWidth(G, size) { let l = 0; for (let i = 0; i < G.n; i++) if (!G.flat[i]) { const q = G.q, o = i * 9, a = Math.hypot(q[o + 3] - q[o], q[o + 4] - q[o + 1]), b = Math.hypot(q[o + 6] - q[o], q[o + 7] - q[o + 1]), c = Math.hypot(q[o + 6] - q[o + 3], q[o + 7] - q[o + 4]); l += Math.max(a, b, c) / 2; } return Math.min(size / 8, size * size / Math.max(l - size * 4, size)); }
// The colour of a strip, from the lowest to the highest.
export const shareOf = (T, k) => (T.hi > T.lo ? Math.max(0, Math.min(1, (k - T.lo) / (T.hi - T.lo))) : .5);
