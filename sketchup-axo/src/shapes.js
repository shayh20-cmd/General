import * as T from 'three';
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

// Flat ribbon with arrow heads. `ds` = distance along / across in arrow widths, and 1 on heads.
export function arrowGeometry({ pts, w, heads, from, to, curve, flat, lift, grow = 0 }) {
  const P = pts.filter((p, i) => !i || p.distanceTo(pts[i - 1]) > 1e-3); if (P.length < 2) return null;
  let path;
  if (curve && P.length > 2) path = new T.CatmullRomCurve3(P, false, 'centripetal');
  else path = polyline(P);
  path.arcLengthDivisions = 400;
  const len = path.getLength(), hw = Math.min(w * 1.25, len * .3), hl = hw * 1.75, s0 = heads === 2 ? hl : 0, s1 = heads ? len - hl : len;
  const pos = [], col = [], ds = [], idx = [], c = new T.Color(), up = V(0, 1, 0);
  const side = u => { const t = path.getTangentAt(u); let s = flat ? flat.clone() : t.clone().cross(up).setY(0); if (s.lengthSq() < 1e-8) s = V(1, 0, 0); return [s.normalize(), t]; };
  const row = (s, h, head) => {
    const u = T.MathUtils.clamp(s / len, 0, 1), [sd, t] = side(u), p = path.getPointAt(u).addScaledVector(t, s - u * len); p.y += lift;
    c.lerpColors(from, to, Math.min(1, (heads === 2 ? Math.abs(u - .5) * 2 : u) * 1.2));
    for (const k of [-1, 1]) { pos.push(p.x + sd.x * h * k, p.y + sd.y * h * k, p.z + sd.z * h * k); col.push(c.r, c.g, c.b); ds.push((s - s0) / w, k * h / w, head ? 1 : 0); }
  };
  const strip = rows => { const a = pos.length / 3; rows.forEach(r => row(...r)); for (let i = 1; i < rows.length; i++) { const j = a + i * 2; idx.push(j - 2, j - 1, j, j - 1, j + 1, j); } };
  // Straight paths need a row at every corner; curves are sampled evenly.
  const at = new Set([s0, s1]); const n = curve ? 120 : 24; for (let i = 1; i < n; i++) at.add(s0 + (s1 - s0) * i / n);
  if (!(curve && P.length > 2)) { let d = 0; for (let i = 1; i < P.length - 1; i++) { d += P[i].distanceTo(P[i - 1]); if (d > s0 && d < s1) { at.add(d - 1e-3); at.add(d + 1e-3); } } }
  const S = [...at].sort((a, b) => a - b).map(s => [s, w / 2 + grow, false]);
  if (grow) { if (!heads) S.push([len + grow, w / 2 + grow, false]); if (heads !== 2) S.unshift([-grow, w / 2 + grow, false]); }
  strip(S);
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
  const parts = tree ? [[new T.CylinderGeometry(.022, .03, .45, 6).translate(0, .22, 0), false], [ball(0, .68, 0, .27), true], [ball(.15, .55, .08, .2), true], [ball(-.14, .53, -.07, .21), true], [ball(-.02, .84, -.04, .17), true]]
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
export const ICONS = {
  person: ['אדם', c => { dot(c, 0, -24, 9); dot(c, 0, -3, 10); c.fillRect(-10, -3, 20, 17); c.fillRect(-8, 8, 7, 26); c.fillRect(1, 8, 7, 26); }],
  car: ['רכב', c => { c.beginPath(); [[-31, 12], [-31, -1], [-20, -4], [-11, -17], [12, -17], [21, -4], [31, 0], [31, 12]].forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.fill(); dot(c, -17, 13, 7.5); dot(c, 17, 13, 7.5); }],
  tree: ['עץ', c => { dot(c, 0, -16, 14); dot(c, -12, -3, 12); dot(c, 12, -3, 12); c.fillRect(-3, 2, 6, 28); }],
  sun: ['שמש', c => { dot(c, 0, 0, 13); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; c.beginPath(); c.moveTo(20 * Math.cos(a), 20 * Math.sin(a)); c.lineTo(29 * Math.cos(a), 29 * Math.sin(a)); c.stroke(); } }],
  wind: ['רוח', c => { for (const [y, l, r] of [[-9, 12, 9], [3, 20, 9]]) { c.beginPath(); c.moveTo(-28, y); c.lineTo(l, y); c.arc(l, y - r, r, Math.PI / 2, -Math.PI * .8, true); c.stroke(); } c.beginPath(); c.moveTo(-28, 15); c.lineTo(8, 15); c.arc(8, 23, 8, -Math.PI / 2, Math.PI * .7); c.stroke(); }],
  entry: ['כניסה', c => { c.beginPath(); [[-22, -13], [0, 20], [22, -13]].forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fill(); }],
};
export function drawIcon(c, kind, color, solid) {
  c.save(); c.translate(c.canvas.width / 2, c.canvas.height / 2); c.scale(c.canvas.width / 128, c.canvas.width / 128);
  c.beginPath(); c.arc(0, 0, 57, 0, 7); c.fillStyle = solid ? color : '#fff'; c.fill(); c.lineWidth = 4; c.strokeStyle = solid ? '#fff' : color; c.stroke();
  c.fillStyle = c.strokeStyle = solid ? '#fff' : color; c.lineWidth = 5; c.lineCap = 'round'; ICONS[kind][1](c); c.restore();
}
