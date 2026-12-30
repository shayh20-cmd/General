// Writing with a body, standing on a surface. The outlines are traced from the letters the browser itself draws,
// so the font is the one of the lying text, and Hebrew, numbers and Latin come in the right order with no font file.
import * as T from 'three';

const PX = 160, H = Math.round(PX * 1.4), FONT = `600 ${PX}px "Segoe UI",Arial,sans-serif`, isRtl = s => /[\u0590-\u06ff]/.test(s), store = new Map();
// The edges of what is drawn, as closed lines with the ink always on the same side. A grey pixel tells how far the edge is inside it.
function trace(a, w, h) {
  const next = new Map(), at = (x, y) => a[(y * w + x) * 4 + 3], pt = new Map();
  const edge = (x0, y0, x1, y1) => { const k = (y0 * w + x0) * 2 + (x0 === x1 ? 1 : 0); if (!pt.has(k)) { const p = at(x0, y0), q = at(x1, y1), t = (127.5 - p) / (q - p); pt.set(k, [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]); } return k; };
  for (let y = 0; y < h - 1; y++) for (let x = 0; x < w - 1; x++) {
    const n = (at(x, y) > 127 ? 1 : 0) | (at(x + 1, y) > 127 ? 2 : 0) | (at(x + 1, y + 1) > 127 ? 4 : 0) | (at(x, y + 1) > 127 ? 8 : 0); if (!n || n === 15) continue;
    const t = () => edge(x, y, x + 1, y), r = () => edge(x + 1, y, x + 1, y + 1), b = () => edge(x, y + 1, x + 1, y + 1), l = () => edge(x, y, x, y + 1), go = (p, q) => next.set(p(), q());
    ({ 1: () => go(l, t), 2: () => go(t, r), 3: () => go(l, r), 4: () => go(r, b), 5: () => { go(l, t); go(r, b); }, 6: () => go(t, b), 7: () => go(l, b), 8: () => go(b, l), 9: () => go(b, t), 10: () => { go(t, r); go(b, l); }, 11: () => go(b, r), 12: () => go(r, l), 13: () => go(r, t), 14: () => go(t, l) })[n]();
  }
  const loops = []; while (next.size) { const [first] = next.keys(), l = []; let k = first; while (next.has(k)) { l.push(pt.get(k)); const q = next.get(k); next.delete(k); k = q; } if (l.length > 5) loops.push(l); } return loops;
}
// Leaves out points that lie on the way between others.
function thin(l, eps) {
  const far = (i, j) => { const [ax, ay] = l[i], [bx, by] = l[j % l.length], d = Math.hypot(bx - ax, by - ay); let m = 0, n = -1; for (let k = i + 1; k < j; k++) { const [x, y] = l[k], q = d < 1e-6 ? Math.hypot(x - ax, y - ay) : Math.abs((bx - ax) * (ay - y) - (ax - x) * (by - ay)) / d; if (q > m) { m = q; n = k; } } return [m, n]; };
  const keep = new Set([0]), cut = (i, j) => { const [m, n] = far(i, j); if (m > eps) { keep.add(n); cut(i, n); cut(n, j); } }; let o = 0, d = 0; l.forEach((p, i) => { const q = Math.hypot(p[0] - l[0][0], p[1] - l[0][1]); if (q > d) { d = q; o = i; } }); keep.add(o); cut(0, o); cut(o, l.length); return [...keep].sort((a, b) => a - b).map(i => l[i]);
}
// The body of `s`, one em high and one thick, around the middle of the writing `full`. `typed`: `s` begins where `full` begins.
function body(full, s, typed) {
  const key = JSON.stringify([full, s, typed]); if (store.has(key)) return store.get(key);
  const q = document.createElement('canvas'), g = q.getContext('2d', { willReadFrequently: true }), rtl = isRtl(full); g.font = FONT; const w = q.width = Math.min(6000, Math.ceil(g.measureText(full).width) + 40); q.height = H;
  g.font = FONT; g.textBaseline = 'middle'; g.direction = rtl ? 'rtl' : 'ltr'; g.textAlign = typed ? (rtl ? 'right' : 'left') : 'center'; g.fillText(s, typed ? (rtl ? w - 20 : 20) : w / 2, H / 2, w - 24);
  const area = l => T.ShapeUtils.area(l), within = (p, l) => { let c = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) if ((l[i].y > p.y) !== (l[j].y > p.y) && p.x < (l[j].x - l[i].x) * (p.y - l[i].y) / (l[j].y - l[i].y) + l[i].x) c = !c; return c; };
  const L = trace(g.getImageData(0, 0, w, H).data, w, H).map(l => thin(l, .25)).filter(l => l.length > 2).map(l => l.map(([x, y]) => new T.Vector2((x + .5 - w / 2) / PX, (H / 2 - y - .5) / PX))).map(l => ({ l, a: Math.abs(area(l)), holes: [] })).sort((p, q) => q.a - p.a), outer = [];
  L.forEach((q, i) => { const round = L.slice(0, i).filter(o => within(q.l[0], o.l)); q.deep = round.length; if (q.deep % 2) { const o = round.reverse().find(o => o.deep % 2 === 0); if (o) o.holes.push(q); } else outer.push(q); });
  // One letter can have several pieces, one over the other.
  const letters = []; for (const q of outer) { q.x = [Math.min(...q.l.map(p => p.x)), Math.max(...q.l.map(p => p.x))]; const at = letters.find(o => Math.min(o.x[1], q.x[1]) - Math.max(o.x[0], q.x[0]) > .5 * Math.min(o.x[1] - o.x[0], q.x[1] - q.x[0])); if (at) { at.l.push(q); at.x = [Math.min(at.x[0], q.x[0]), Math.max(at.x[1], q.x[1])]; } else letters.push({ x: [...q.x], l: [q] }); }
  letters.sort((p, q) => (rtl ? q.x[1] - p.x[1] : p.x[0] - q.x[0]));
  const P = [], N = [], K = [], put = (p, n, k) => { P.push(...p); N.push(...n); K.push(k); };
  letters.forEach((letter, k) => letter.l.forEach(({ l, holes }) => {
    const turn = (l, up) => (area(l) > 0 === up ? l : [...l].reverse()), rims = [turn(l, true), ...holes.map(h => turn(h.l, false))], all = rims.flat();
    for (const t of T.ShapeUtils.triangulateShape(rims[0], rims.slice(1))) { const [a, b, c] = t.map(i => all[i]); for (const p of [a, b, c]) put([p.x, p.y, .5], [0, 0, 1], k); for (const p of [a, c, b]) put([p.x, p.y, -.5], [0, 0, -1], k); }
    for (const r of rims) { // the sides: round where the letter is round, with a sharp edge at its corners
      const m = r.length, side = r.map((p, i) => { const q = r[(i + 1) % m], d = Math.hypot(q.x - p.x, q.y - p.y) || 1; return [(q.y - p.y) / d, (p.x - q.x) / d]; }), soft = (i, j) => { const [a, b] = [side[i], side[j]]; if (a[0] * b[0] + a[1] * b[1] < .8) return a; const x = a[0] + b[0], y = a[1] + b[1], d = Math.hypot(x, y); return [x / d, y / d]; };
      r.forEach((p, i) => { const q = r[(i + 1) % m], a = [...soft(i, (i + m - 1) % m), 0], b = [...soft(i, (i + 1) % m), 0]; for (const [v, z, n] of [[p, .5, a], [p, -.5, a], [q, -.5, b], [p, .5, a], [q, -.5, b], [q, .5, b]]) put([v.x, v.y, z], n, k); });
    }
  }));
  let low = 0; if (s === full && !typed) { low = Infinity; for (let i = 1; i < P.length; i += 3) low = Math.min(low, P[i]); if (!isFinite(low)) low = 0; } else low = body(full, full, false).low;
  if (store.size > 60) store.delete(store.keys().next().value); let top = -Infinity; for (let i = 1; i < P.length; i += 3) top = Math.max(top, P[i]); const out = { P, N, K, n: letters.length, low, top }; store.set(key, out); return out;
}
// The writing as one mesh, its foot on `c`, reading along x, up along y, facing z. `hang`: it is the top that touches the surface, for a wall that is seen from above.
export function standing(it, c, [x, y, z], h, hang) {
  const g = new T.BufferGeometry(), deep = h * (it.deep ?? 20) / 100, whole = body(it.text, it.text, false), foot = hang ? whole.top : whole.low, back = v => (v >= 1 ? 1 : v <= 0 ? 0 : 1 + 2.1 * (v - 1) ** 3 + 1.1 * (v - 1) ** 2); let now = null;
  const lay = grown => { const { P, K } = now, Q = g.attributes.position.array; for (let i = 0; i < P.length; i += 3) { const s = grown ? grown[K[i / 3]] : 1, a = P[i] * h, b = (P[i + 1] - foot) * h * s, d = s ? P[i + 2] * deep : 0; Q[i] = c.x + x.x * a + y.x * b + z.x * d; Q[i + 1] = c.y + x.y * a + y.y * b + z.y * d; Q[i + 2] = c.z + x.z * a + y.z * b + z.z * d; } g.attributes.position.needsUpdate = true; };
  const write = (s, typed = false) => {
    now = body(it.text, s, typed); const { P, N } = now, D = new Float32Array(N.length); for (let i = 0; i < N.length; i += 3) for (let k = 0; k < 3; k++) D[i + k] = x.getComponent(k) * N[i] + y.getComponent(k) * N[i + 1] + z.getComponent(k) * N[i + 2];
    g.dispose(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(P.length), 3)); g.setAttribute('normal', new T.BufferAttribute(D, 3)); g.boundingSphere = null; lay();
  }; write(it.text);
  const m = new T.Mesh(g, new T.MeshLambertMaterial({ color: it.color, transparent: true })); m.castShadow = m.receiveShadow = true; m.frustumCulled = false;
  // For the film. `rise`: the letters come up one after the other.
  m.userData.write = write; m.userData.solid = { x, up: hang ? y.clone().negate() : y, deep, rise: p => lay(p >= 1 ? null : Array.from({ length: now.n }, (_, k) => back((p - (now.n > 1 ? k / (now.n - 1) * .6 : 0)) / (now.n > 1 ? .4 : 1)))) }; return m;
}
