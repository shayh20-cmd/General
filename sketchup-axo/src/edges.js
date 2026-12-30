// How the edges of the volumes are drawn: in a dark tone of the volume itself, the lines of storeys thinner than the outline,
// and never wider than the room there is, so that a narrow wall full of lines stays a wall and does not turn black.
import { Color, InstancedBufferAttribute } from 'three';
import { lineTable } from './lines.js';

const known = new WeakMap(), R5 = v => Math.round(v * 20), NEAR = .15, STOREY = 8;
const hash = (...v) => { let a = 0x9e3779b1, b = 0x85ebca6b; for (const q of v) { a = Math.imul(a ^ q, 0x9e3779b1); a ^= a >>> 15; b = Math.imul(b ^ q, 0xc2b2ae35); b ^= b >>> 13; } return (a >>> 0) * 1048576 + (b >>> 12); };
// Per line of the model: the way to the nearest line that runs beside it, and is it one of a stack of storeys. Per part: its largest face.
// `like`: the same model before heights were changed in a view; its answer is close enough, and at once.
export function edgeFacts(m, like) {
  let f = known.get(m); if (f) return f; if (like && like !== m && lineTable(like).n === lineTable(m).n && like.faces.length === m.faces.length) { known.set(m, f = edgeFacts(like)); return f; } const { n, pos } = lineTable(m), near = new Float32Array(n * 3), storey = new Uint8Array(n), up = new Map(), side = new Map(), D = new Float32Array(n * 4), put = (t, k, i) => { const l = t.get(k); if (l) l.push(i); else t.set(k, [i]); };
  const mid = (i, k) => (pos[i * 6 + k] + pos[i * 6 + 3 + k]) / 2;
  for (let i = 0; i < n; i++) {
    let x = pos[i * 6 + 3] - pos[i * 6], y = pos[i * 6 + 4] - pos[i * 6 + 1], z = pos[i * 6 + 5] - pos[i * 6 + 2]; const l = Math.hypot(x, y, z); if (l < .01) continue; x /= l; y /= l; z /= l;
    if (x < -.01 || (Math.abs(x) <= .01 && (z < -.01 || (Math.abs(z) <= .01 && y < 0)))) { x = -x; y = -y; z = -z; } D.set([x, y, z, l], i * 4);
    const d = [Math.round(x * 50), Math.round(y * 50), Math.round(z * 50), R5(l)]; if (Math.abs(y) < .9) put(up, hash(...d, R5(mid(i, 0)), R5(mid(i, 2))), i); put(side, hash(...d, R5(mid(i, 1))), i);
  }
  const best = new Float32Array(n).fill(Infinity), v = [0, 0, 0], meet = (i, j) => { // `v`: the way from one to the other, square to both
    for (let k = 0; k < 3; k++) v[k] = mid(j, k) - mid(i, k); const o = i * 4, a = v[0] * D[o] + v[1] * D[o + 1] + v[2] * D[o + 2]; if (Math.abs(a) > D[o + 3]) return; for (let k = 0; k < 3; k++) v[k] -= D[o + k] * a;
    const w = Math.hypot(...v); if (w < NEAR) return; if (w < best[i]) { best[i] = w; near.set(v, i * 3); } if (w < best[j]) { best[j] = w; near.set([-v[0], -v[1], -v[2]], j * 3); }
  };
  for (const l of up.values()) if (l.length > 1) {
    l.sort((a, b) => mid(a, 1) - mid(b, 1)); const lev = []; for (const i of l) { const y = mid(i, 1); if (!lev.length || y - lev[lev.length - 1][0] > NEAR) lev.push([y, [i]]); else lev[lev.length - 1][1].push(i); }
    lev.forEach(([y, q], k) => { const a = lev[k - 1], b = lev[k + 1]; if (b) for (const i of q) meet(i, b[1][0]); if (a) for (const i of q) meet(i, a[1][0]); if (a && b && y - a[0] < STOREY && b[0] - y < STOREY) for (const i of q) if (Math.abs(D[i * 4 + 1]) < .02) storey[i] = 1; });
  }
  for (const l of side.values()) if (l.length > 1) { const s = new Map(l.map(i => [i, mid(i, 0) * .731 + mid(i, 2) * .682])); l.sort((a, b) => s.get(a) - s.get(b)); for (let k = 0; k < l.length; k++) for (let j = k + 1; j < Math.min(l.length, k + 5); j++) meet(l[k], l[j]); }
  const big = new Float32Array(m.parts.length), main = new Int32Array(m.parts.length).fill(-1), area = new Float32Array(m.faces.length), p = m.pos;
  for (let t = 0; t < m.tris; t++) { const o = t * 9, a = p[o + 3] - p[o], b = p[o + 4] - p[o + 1], c = p[o + 5] - p[o + 2], d = p[o + 6] - p[o], e = p[o + 7] - p[o + 1], g = p[o + 8] - p[o + 2]; area[m.triFace[t]] += Math.hypot(b * g - c * e, c * d - a * g, a * e - b * d); }
  m.faces.forEach((q, i) => { if (!q.cap && area[i] > big[q.part]) { big[q.part] = area[i]; main[q.part] = i; } });
  known.set(m, f = { near, storey, main }); return f;
}
// The colour and the width of the lines of every part. `info`: how each face looks.
export function partInks(m, info, st, glass) {
  const { main } = edgeFacts(m), edge = new Color(st.edge), base = new Color(st.base), lum = c => .2126 * c.r + .7152 * c.g + .0722 * c.b, k = Math.min(.3, Math.max(.07, lum(edge) * 1.15)), out = new Float32Array(m.parts.length * 4), c = new Color(), white = new Color(1, 1, 1);
  for (let i = 0; i < m.parts.length; i++) {
    const q = main[i] < 0 ? null : info[main[i]], own = q && st.edgeTone !== false && !q.top.equals(base); if (own) c.copy(q.top).multiplyScalar(k); else c.copy(edge); if (glass) c.lerp(white, st.edgeTone === false ? .45 : own ? .12 : .3);
    c.toArray(out, i * 4); out[i * 4 + 3] = own ? 1.35 : 1;
  }
  return out;
}
// Gives a set of lines the colours and widths. `ids`: the number of the line in the model that each one comes from. `from`: in the film, the colours before the step.
export function dress(l, m, ids, inks, st, from) {
  const f = edgeFacts(m), { part } = lineTable(m), n = ids.length, g = l.geometry, had = g.attributes.aInk, tone = st.edgeTone !== false, ink = had ? had.array : new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { const e = ids[i], o = part[e] * 4; ink[i * 4] = inks[o]; ink[i * 4 + 1] = inks[o + 1]; ink[i * 4 + 2] = inks[o + 2]; ink[i * 4 + 3] = tone ? inks[o + 3] * (f.storey[e] ? .5 : 1) : 1; }
  if (had) { had.needsUpdate = true; return l; }
  const near = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const e = ids[i] * 3; near[i * 3] = f.near[e]; near[i * 3 + 1] = f.near[e + 1]; near[i * 3 + 2] = f.near[e + 2]; }
  g.setAttribute('aInk', new InstancedBufferAttribute(ink, 4)); g.setAttribute('aNear', new InstancedBufferAttribute(near, 3));
  if (from) { const q = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const o = part[ids[i]] * 4; for (let k = 0; k < 3; k++) q[i * 3 + k] = from[o + k]; } g.setAttribute('aInk0', new InstancedBufferAttribute(q, 3)); }
  const mt = l.material; mt.vertexShader = 'attribute vec4 aInk;attribute vec3 aNear;varying vec3 vInk;' + (from ? 'attribute vec3 aInk0;' : '') + '\n' + mt.vertexShader.replace('offset *= linewidth;', `float wide=linewidth*aInk.w;vInk=${from ? 'mix(aInk0,aInk.rgb,aRow(aL.x,2).x)' : 'aInk.rgb'};
if(dot(aNear,aNear)>0.){vec4 a=projectionMatrix*modelViewMatrix*vec4((instanceStart+instanceEnd)*.5,1.),b=projectionMatrix*modelViewMatrix*vec4((instanceStart+instanceEnd)*.5+aNear,1.);if(a.w>0.&&b.w>0.){vec2 q=(b.xy/b.w-a.xy/a.w)*resolution*.5;vec2 r=ndcEnd.xy-ndcStart.xy;r.x*=aspect;float s=length(r);if(s>1e-6)wide=min(wide,max(.02,abs(q.x*r.y-q.y*r.x)/s*.26));}}
offset *= wide;`);
  mt.fragmentShader = 'varying vec3 vInk;\n' + mt.fragmentShader.replace('vec4( diffuse, alpha )', 'vec4( vInk, alpha )'); mt.needsUpdate = true; return l;
}
