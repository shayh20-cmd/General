import * as T from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const V = (x, y, z) => new T.Vector3(x, y, z);

// Straight segments, addressed by arc length like a three.js curve.
function polyline(P) {
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + P[i].distanceTo(P[i - 1]));
  const len = L[L.length - 1], seg = u => { let i = 1; while (i < P.length - 1 && L[i] <= u * len) i++; return i; };
  return {
    getLength: () => len,
    getPointAt: u => { const i = seg(u); return P[i - 1].clone().lerp(P[i], (u * len - L[i - 1]) / (L[i] - L[i - 1])); },
    getTangentAt: u => { const i = seg(u); return P[i].clone().sub(P[i - 1]).normalize(); },
  };
}

// Corner kind is kept on the point itself, as a fourth number: 1 sharp, 2 rounded.
// Arrows are rounded unless told otherwise, areas are sharp.
export const isSharp = (it, i) => it.straight || (it.pts[i][3] ? it.pts[i][3] === 1 : it.kind === 'area');
// Straight runs joined by rounded corners. `round` 1 cuts to the middle of the shorter side, which gives one flowing curve.
export function outline(pts, sharp, round, closed) {
  const n = pts.length, out = [];
  pts.forEach((p, i) => {
    if (sharp[i] || !round || n < 3 || (!closed && (!i || i === n - 1))) return out.push(p);
    const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], d = Math.min(p.distanceTo(a), p.distanceTo(b)) / 2 * round; if (d < 1e-3) return out.push(p);
    const A = p.clone().addScaledVector(a.clone().sub(p).normalize(), d), B = p.clone().addScaledVector(b.clone().sub(p).normalize(), d);
    for (let k = 0; k <= 16; k++) { const t = k / 16; out.push(A.clone().multiplyScalar((1 - t) * (1 - t)).addScaledVector(p, 2 * t * (1 - t)).addScaledVector(B, t * t)); }
  });
  return out.filter((p, i) => !i || p.distanceTo(out[i - 1]) > 1e-3);
}

// Flat ribbon with arrow heads. `ds` = distance along / across in arrow widths, and 1 on heads.
export function arrowGeometry({ pts: P, w, heads, from, to, flat, lift, grow = 0 }) {
  if (P.length < 2) return null;
  const path = polyline(P), len = path.getLength(), hw = Math.min(w * 1.25, len * .3), hl = hw * 1.75, s0 = heads === 2 ? hl : 0, s1 = heads ? len - hl : len, half = w / 2 + grow;
  const pos = [], col = [], ds = [], idx = [], c = new T.Color(), up = V(0, 1, 0);
  const across = t => { if (flat) return flat.clone(); const s = t.clone().cross(up).setY(0); return s.lengthSq() < 1e-8 ? V(1, 0, 0) : s.normalize(); };
  const row = (s, h, head, sd) => {
    const u = T.MathUtils.clamp(s / len, 0, 1), t = path.getTangentAt(u), p = path.getPointAt(u).addScaledVector(t, s - u * len); p.y += lift; sd = sd || across(t);
    c.lerpColors(from, to, Math.min(1, (heads === 2 ? Math.abs(u - .5) * 2 : u) * 1.2));
    for (const k of [-1, 1]) { pos.push(p.x + sd.x * h * k, p.y + sd.y * h * k, p.z + sd.z * h * k); col.push(c.r, c.g, c.b); ds.push((s - s0) / w, k * h / w, head ? 1 : 0); }
  };
  const strip = rows => { const a = pos.length / 3; rows.forEach(r => row(...r)); for (let i = 1; i < rows.length; i++) { const j = a + i * 2; idx.push(j - 2, j - 1, j, j - 1, j + 1, j); } };
  // One mitred row at every vertex; plain rows too close to a corner would fold over it, so they are left out.
  const S = [], turns = []; let d = 0;
  for (let i = 1; i < P.length - 1; i++) {
    d += P[i].distanceTo(P[i - 1]); if (d <= s0 || d >= s1) continue;
    const a = across(P[i].clone().sub(P[i - 1]).normalize()), b = across(P[i + 1].clone().sub(P[i]).normalize()), m = a.clone().add(b), cos = Math.sqrt(Math.max(0, (1 + a.dot(b)) / 2));
    if (cos < .3) { S.push([d - 1e-3, half, false, a], [d + 1e-3, half, false, b]); turns.push([d, half]); continue; } // hairpin: cut flat
    S.push([d, half, false, m.normalize().multiplyScalar(1 / cos)]); turns.push([d, half * Math.sqrt(1 - cos * cos) / cos]);
  }
  const free = s => turns.every(([d, r]) => Math.abs(s - d) > r + 1e-3);
  for (let i = 0; i <= 40; i++) { const s = s0 + (s1 - s0) * i / 40; if (!i || i === 40 || free(s)) S.push([s, half, false]); }
  if (grow) { if (!heads) S.push([len + grow, half, false]); if (heads !== 2) S.push([-grow, half, false]); }
  strip(S.sort((a, b) => a[0] - b[0]));
  if (heads) strip([[s1 - grow, hw + grow * 1.9, true], [len + grow * 2, .001, true]]);
  if (heads === 2) strip([[-grow * 2, .001, true], [s0 + grow, hw + grow * 1.9, true]]);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setAttribute('ds', new T.Float32BufferAttribute(ds, 3)); g.setIndex(idx); return g;
}

// Repeatable random numbers, so a row of trees looks the same after every update.
const seeded = id => { let h = 2166136261; for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x9e3779b9 | 0; return (h >>> 0) / 4294967296; }; };

// Trees stand on the line at even steps; people are spread loosely around it.
export function scatter(it, pts) {
  const r = seeded(it.id), tree = it.what === 'tree', out = [], path = pts.length > 1 ? polyline(pts.filter((p, i) => !i || p.distanceTo(pts[i - 1]) > 1e-3)) : null;
  const len = path ? path.getLength() : 0, n = len ? Math.min(1500, Math.max(1, Math.round(len / it.gap))) : 0;
  for (let i = 0; i <= n; i++) {
    const p = n ? path.getPointAt(i / n) : pts[0].clone(), k = n ? it.gap : 0;
    if (tree) { p.x += (r() - .5) * k * .15; p.z += (r() - .5) * k * .15; } else { p.x += (r() - .5) * k * 1.6; p.z += (r() - .5) * k * 1.6; }
    out.push(new T.Matrix4().compose(p, new T.Quaternion().setFromAxisAngle(V(0, 1, 0), r() * 6.28), V(1, 1, 1).multiplyScalar(it.h * (tree ? .8 + r() * .4 : .93 + r() * .14))));
  }
  // Shapes are one metre tall: [geometry, use the item's colour]
  const ball = (x, y, z, s) => new T.IcosahedronGeometry(s, 2).translate(x, y, z);
  const limb = (x, y, a, b, h, tilt) => new T.CylinderGeometry(a, b, h, 7).rotateX(tilt * 3).translate(x, y, 0);
  const parts = tree ? [[new T.CylinderGeometry(.022, .026, .5, 8).translate(0, .25, 0), false], [new T.SphereGeometry(.29, 22, 16).translate(0, .71, 0), true]]
    : [[limb(-.055, .24, .032, .024, .48, .05), true], [limb(.055, .24, .032, .024, .48, -.05), true], [new T.CylinderGeometry(.1, .068, .37, 10).scale(1, 1, .62).translate(0, .645, 0), true], [ball(0, .845, 0, .082).scale(1, 1, .62).translate(0, -.03, 0), true], [ball(0, .93, 0, .062), true], [limb(-.118, .64, .026, .02, .36, -.06), true], [limb(.118, .64, .026, .02, .36, .06), true]];
  return parts.map(([g, own]) => { const m = new T.InstancedMesh(g, new T.MeshLambertMaterial({ color: own ? it.color : '#5d524a' }), out.length); out.forEach((x, i) => m.setMatrixAt(i, x)); m.castShadow = m.receiveShadow = true; return m; });
}

// Lettering lying on the ground, centred between two points and turned to read from the viewer's side.
export function groundText(it, a, b, right, height) {
  const c = document.createElement('canvas'), x = c.getContext('2d'), px = 160, font = `600 ${px}px "Segoe UI",Arial,sans-serif`;
  x.font = font; c.width = Math.min(8000, Math.ceil(x.measureText(it.text).width) + 40); c.height = px * 1.4;
  x.font = font; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = /[\u0590-\u06ff]/.test(it.text) ? 'rtl' : 'ltr'; x.fillStyle = '#fff'; x.fillText(it.text, c.width / 2, c.height / 2, c.width);
  const r = b.clone().sub(a).setY(0); if (r.lengthSq() < 1e-6) return null; r.normalize(); if (r.dot(right) < 0) r.negate();
  const n = V(0, 1, 0), t = new T.CanvasTexture(c); t.anisotropy = 8;
  // The letters are the alpha channel, so their colour stays exact at the edges.
  const m = new T.Mesh(new T.PlaneGeometry(height * 1.4 * c.width / c.height, height * 1.4), new T.MeshLambertMaterial({ map: t, color: it.color, transparent: true, depthWrite: false }));
  m.matrixAutoUpdate = false; m.matrix.makeBasis(r, n.clone().cross(r), n).setPosition(a.clone().lerp(b, .5)); m.receiveShadow = true; return m;
}

const dot = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const cut = (c, d) => c.fill(new Path2D(d), 'evenodd'), pen = (c, d, w) => { c.lineWidth = w; c.lineJoin = 'round'; c.stroke(new Path2D(d)); };
const sign = (c, t) => { let k = 62; const f = () => { c.font = `700 ${k}px "Segoe UI",Arial,sans-serif`; return c.measureText(t); }; let m = f(); if (m.width > 78) { k *= 78 / m.width; m = f(); } c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(t, 0, (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); };
// Pictures the user added, by id. A one-colour picture on a clear background is tinted like the built-in signs; any other fills the disc as it is.
const pictures = {};
export const loadIcons = list => Promise.all((list || []).filter(q => !pictures[q.id]).map(q => new Promise(done => { const i = new Image(); i.onload = () => { pictures[q.id] = { i, tint: q.tint }; done(); }; i.onerror = done; i.src = q.src; })));
export async function readIcon(file) {
  const src = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(file); });
  const i = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; }), n = 160, c = document.createElement('canvas'), x = c.getContext('2d'), w = i.naturalWidth || n, h = i.naturalHeight || n, k = n / Math.max(w, h); c.width = c.height = n;
  x.drawImage(i, (n - w * k) / 2, (n - h * k) / 2, w * k, h * k); const p = x.getImageData((n - w * k) / 2, (n - h * k) / 2, Math.max(1, Math.floor(w * k)), Math.max(1, Math.floor(h * k))).data; let clear = 0, lo = [255, 255, 255], hi = [0, 0, 0];
  for (let j = 0; j < p.length; j += 4) { if (p[j + 3] < 30) clear++; else if (p[j + 3] > 200) for (let v = 0; v < 3; v++) { lo[v] = Math.min(lo[v], p[j + v]); hi[v] = Math.max(hi[v], p[j + v]); } }
  return { name: file.name.replace(/\.[^.]*$/, '').slice(0, 40), src: c.toDataURL('image/png'), tint: clear > p.length / 4 * .05 && hi.every((v, j) => v - lo[j] < 40) };
}
function picture(c, { i, tint }, color) {
  if (!tint) { c.beginPath(); c.arc(0, 0, 53, 0, 7); c.clip(); c.drawImage(i, -53, -53, 106, 106); return; }
  const q = document.createElement('canvas'), x = q.getContext('2d'); q.width = q.height = 160; x.drawImage(i, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = color; x.fillRect(0, 0, 160, 160); c.drawImage(q, -36, -36, 72, 72);
}
export const ICONS = {
  person: ['אדם', c => { dot(c, 0, -24, 9); dot(c, 0, -3, 10); c.fillRect(-10, -3, 20, 17); c.fillRect(-8, 8, 7, 26); c.fillRect(1, 8, 7, 26); }],
  car: ['רכב', c => { c.beginPath(); [[-31, 12], [-31, -1], [-20, -4], [-11, -17], [12, -17], [21, -4], [31, 0], [31, 12]].forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.fill(); dot(c, -17, 13, 7.5); dot(c, 17, 13, 7.5); }],
  tree: ['עץ', c => { dot(c, 0, -16, 14); dot(c, -12, -3, 12); dot(c, 12, -3, 12); c.fillRect(-3, 2, 6, 28); }],
  sun: ['שמש', c => { dot(c, 0, 0, 13); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; c.beginPath(); c.moveTo(20 * Math.cos(a), 20 * Math.sin(a)); c.lineTo(29 * Math.cos(a), 29 * Math.sin(a)); c.stroke(); } }],
  wind: ['רוח', c => { for (const [y, l, r] of [[-9, 12, 9], [3, 20, 9]]) { c.beginPath(); c.moveTo(-28, y); c.lineTo(l, y); c.arc(l, y - r, r, Math.PI / 2, -Math.PI * .8, true); c.stroke(); } c.beginPath(); c.moveTo(-28, 15); c.lineTo(8, 15); c.arc(8, 23, 8, -Math.PI / 2, Math.PI * .7); c.stroke(); }],
  entry: ['כניסה', c => { c.beginPath(); [[-22, -13], [0, 20], [22, -13]].forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fill(); }],
  bus: ['אוטובוס', c => { cut(c, 'M-27-19H27a4 4 0 0 1 4 4V13H-31V-15a4 4 0 0 1 4-4zM-25-13V-1H-11V-13zM-7-13V-1H7V-13zM11-13V-1H25V-13z'); dot(c, -17, 14, 6.5); dot(c, 17, 14, 6.5); }],
  train: ['רכבת', c => { cut(c, 'M-11-29H11a9 9 0 0 1 9 9V9a9 9 0 0 1-9 9H-11a9 9 0 0 1-9-9V-20a9 9 0 0 1 9-9zM-13-20V-4H13V-20zM-14 7a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0zM7 7a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0z'); pen(c, 'M-9 20L-17 30M9 20L17 30M-13 25H13', 4); }],
  bike: ['אופניים', c => pen(c, 'M-30 9a11 11 0 1 0 22 0a11 11 0 1 0-22 0zM8 9a11 11 0 1 0 22 0a11 11 0 1 0-22 0zM-19 9L-9-9H12L0 9H-19M-11-15L0 9M19 9L10-18H18M-16-16H-6', 4)],
  moto: ['אופנוע', c => { pen(c, 'M-29 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0zM11 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0zM20 12L8-19H0', 5); cut(c, 'M-30-7H-9L-3-12H11L15 0L5 12H-8L-15 1H-26z'); }],
  leaf: ['עלה', c => { cut(c, 'M-17 19C-32-10-6-27 27-27C28 6 10 28-12 20L9-7z'); pen(c, 'M-13 18L-23 29', 5); }],
  building: ['בניין', c => cut(c, 'M-18-29H18V28H5V15H-5V28H-18zM-11-22V-15H-4V-22zM4-22V-15H11V-22zM-11-10V-3H-4V-10zM4-10V-3H11V-10zM-11 2V9H-4V2zM4 2V9H11V2z')],
  star: ['כוכב', c => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 13 : 32; c.lineTo(r * Math.cos(a), 2 + r * Math.sin(a)); } c.closePath(); c.fill(); }],
  money: ['כסף', c => sign(c, '₪')],
  letter: ['אות', (c, o) => sign(c, o.letter || 'א')],
};
// Colours of an icon. Until a colour is chosen the style decides; the sign inside always stays readable.
const light = c => { const n = parseInt(c.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 > 170; };
export function iconColors(it, solid) {
  const fill = it.fill || (solid ? it.color : '#ffffff'), line = it.line || (solid ? '#ffffff' : it.color), dark = [!it.noFill && fill, !it.noLine && line, it.color, '#1f2a33'].find(c => c && !light(c));
  return { fill, line, sign: it.noFill || light(fill) ? (!it.noLine && !light(line) ? line : dark) : '#ffffff', stem: dark };
}
export function drawIcon(c, kind, { fill, line, sign, letter }) {
  c.save(); c.translate(c.canvas.width / 2, c.canvas.height / 2); c.scale(c.canvas.width / 128, c.canvas.width / 128);
  c.beginPath(); c.arc(0, 0, 57, 0, 7); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.lineWidth = 4; c.strokeStyle = line; c.stroke(); }
  c.fillStyle = c.strokeStyle = sign; c.lineWidth = 5; c.lineCap = 'round'; if (ICONS[kind]) ICONS[kind][1](c, { letter }); else if (pictures[kind]) picture(c, pictures[kind], sign); c.restore();
}

// Simple shapes: outlines one unit wide, counter-clockwise, star-shaped around the middle.
const ngon = (n, a = 0) => Array.from({ length: n }, (_, i) => [Math.cos(a + i * 2 * Math.PI / n) / 2, Math.sin(a + i * 2 * Math.PI / n) / 2]);
export const SHAPES = {
  rect: ['מלבן', [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]]],
  circle: ['עיגול', ngon(72)],
  tri: ['משולש', [[-.5, -.433], [.5, -.433], [0, .433]]],
  hex: ['משושה', ngon(6)],
  half: ['חצי עיגול', Array.from({ length: 37 }, (_, i) => [Math.cos(i * Math.PI / 36) / 2, Math.sin(i * Math.PI / 36) / 2 - .2])],
  cross: ['פלוס', [[-.17, -.5], [.17, -.5], [.17, -.17], [.5, -.17], [.5, .17], [.17, .17], [.17, .5], [-.17, .5], [-.17, .17], [-.5, .17], [-.5, -.17], [-.17, -.17]]],
};
export const TOPS = { flat: 'ישר', point: 'מחודד', dome: 'כיפה' };
// Faces and outline of a shape standing at `c`. `eye(p)`: direction from the viewer to p, for the contour of round bodies.
export function shapeGeometry(it, c, lift, eye) {
  const a = (it.rot || 0) * Math.PI / 180, cos = Math.cos(a), sin = Math.sin(a), O = SHAPES[it.shape][1].map(([x, y]) => { x *= it.w; y *= it.d; return [x * cos - y * sin, x * sin + y * cos]; }), n = O.length;
  const at = (i, k, h) => V(c.x + O[i % n][0] * k, c.y + h, c.z - O[i % n][1] * k), tri = T.ShapeUtils.triangulateShape(O.map(p => new T.Vector2(...p)), []), P = [], L = [], put = (A, ...q) => q.forEach(p => A.push(p.x, p.y, p.z));
  const levels = !it.solid ? [[1, lift]] : it.top === 'point' ? [[1, 0], [0, it.h]] : it.top === 'dome' ? Array.from({ length: 13 }, (_, i) => [Math.cos(i * Math.PI / 24), Math.sin(i * Math.PI / 24) * it.h]) : [[1, 0], [1, it.h]];
  const [topK, topH] = levels[levels.length - 1];
  if (topK > .01) for (const t of tri) put(P, ...t.map(i => at(i, topK, topH)));
  for (let i = 0; i < n; i++) { put(L, at(i, 1, levels[0][1]), at(i + 1, 1, levels[0][1])); if (it.solid && topK > .01) put(L, at(i, topK, topH), at(i + 1, topK, topH)); }
  if (it.solid) {
    const seen = []; // which wall panels face the viewer
    for (let l = 0; l < levels.length - 1; l++) { const [k0, h0] = levels[l], [k1, h1] = levels[l + 1]; seen.push(O.map((_, i) => { const A = at(i, k0, h0), B = at(i + 1, k0, h0), C1 = at(i + 1, k1, h1), D = at(i, k1, h1); put(P, A, B, D); if (k1 > .01) put(P, B, C1, D); const m = B.clone().sub(A).cross(D.clone().sub(A)); return m.dot(eye(A)) < 0; })); }
    for (let i = 0; i < n; i++) {
      const p = O[(i + n - 1) % n], q = O[i], r = O[(i + 1) % n], u = [q[0] - p[0], q[1] - p[1]], v = [r[0] - q[0], r[1] - q[1]], corner = Math.abs(Math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1])) > .4;
      seen.forEach((s, l) => { if (corner || s[i] !== s[(i + n - 1) % n]) put(L, at(i, ...levels[l]), at(i, ...levels[l + 1])); if (l && s[i] !== seen[l - 1][i]) put(L, at(i, ...levels[l]), at(i + 1, ...levels[l])); });
    }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); return { body: toCreasedNormals(g, .5), lines: L };
}
