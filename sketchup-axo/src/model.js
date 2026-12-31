// Turns the payload from Ruby into flat arrays in metres, Y up, around the model centre.
const IN = 0.0254;
const bytes = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a.buffer; };

export function loadModel(d) {
  const [ox, oy, oz] = d.origin;
  const defs = d.defs.map(q => ({ ...q, p: new Float32Array(bytes(q.p)), f: new Uint32Array(bytes(q.f)), e: new Float32Array(bytes(q.e)) }));
  let T = 0; for (const i of d.inst) T += defs[i.d].f.length;
  const pos = new Float32Array(T * 9), triFace = new Uint32Array(T), faces = [], parts = [], turners = [];
  let t = 0;
  for (const ins of d.inst) {
    const q = defs[ins.d], m = ins.t, o = q.o;
    const put = (a, i, out, j) => {
      const x = a[i] + o[0], y = a[i + 1] + o[1], z = a[i + 2] + o[2], w = m[15] || 1;
      const X = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w - ox, Y = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w - oy, Z = (m[2] * x + m[6] * y + m[10] * z + m[14]) / w - oz;
      out[j] = X * IN; out[j + 1] = Z * IN; out[j + 2] = -Y * IN;
    };
    const f0 = faces.length, t0 = t;
    // Loose geometry at the root is split into connected volumes; groups stay whole.
    const comp = ins.k ? null : components(q);
    const p0 = parts.length;
    const mk = k => parts.push({ key: k, y0: Infinity, y1: -Infinity, edges: [], edgeIds: [], alias: null, layers: ins.l || [], edgeLayers: q.el ? [] : null });
    if (comp) for (let c = 0; c < comp.n; c++) { mk('r'); parts[p0 + c].alias = []; } else mk(ins.k);
    q.fp.forEach((pid, i) => {
      const part = p0 + (comp ? comp.face[i] : 0);
      if (comp) parts[part].alias.push('r' + pid);
      faces.push({ part, pid, layer: q.fl ? q.fl[i] : -1, color: q.fc[i] >= 0 ? q.fc[i] : ins.c, alpha: q.fc[i] >= 0 ? (q.fa ? q.fa[i] : 1) : ins.a ?? 1 });
    });
    if (comp) for (let c = p0; c < parts.length; c++) { const a = parts[c].alias; parts[c].key = a.length ? a[0] : 'r-edges'; }
    for (let i = 0; i < q.f.length; i++, t++) {
      for (let v = 0; v < 3; v++) put(q.p, (i * 3 + v) * 3, pos, t * 9 + v * 3);
      triFace[t] = f0 + q.f[i];
      const P = parts[faces[triFace[t]].part];
      for (let v = 1; v < 9; v += 3) { P.y0 = Math.min(P.y0, pos[t * 9 + v]); P.y1 = Math.max(P.y1, pos[t * 9 + v]); }
    }
    for (let i = 0; i < q.e.length; i += 6) {
      const s = [0, 0, 0, 0, 0, 0]; put(q.e, i, s, 0); put(q.e, i + 3, s, 3);
      const c = comp ? comp.at(q.e, i) : 0;
      const P = parts[p0 + c]; P.edges.push(...s); P.edgeIds.push(q.ep ? q.ep[i / 6] : i / 6); if (P.edgeLayers) P.edgeLayers.push(q.el[i / 6]);
    }
    if (ins.r) turners.push({ t0, t1: t, p0, p1: parts.length, x: (ins.r[0] - ox) * IN, z: -(ins.r[1] - oy) * IN });
  }
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < pos.length; i++) { const k = i % 3; if (pos[i] < min[k]) min[k] = pos[i]; if (pos[i] > max[k]) max[k] = pos[i]; }
  const look = d.cam ? [d.cam.target[0] - d.cam.eye[0], d.cam.target[1] - d.cam.eye[1]] : [0, 1];
  return { turners, yaw: Math.atan2(look[1], look[0]), names: d.names || {}, altSets: d.alts || [], holders: new Set((d.alts || []).map(a => a.k)), layers: d.layers || [], pos, triFace, faces, parts, min, max, tris: T, origin: [ox * IN, oy * IN, oz * IN] };
}

// Things that always face the viewer, like flat trees and people, came turned to the camera of SketchUp. Here they are turned on by an angle, each around the place where it stands.
export function turn(m, by) {
  const c = Math.cos(by), s = Math.sin(by), go = (a, i, q) => { const x = a[i] - q.x, z = a[i + 2] - q.z; a[i] = q.x + c * x + s * z; a[i + 2] = q.z - s * x + c * z; };
  for (const q of m.turners) { for (let i = q.t0 * 9; i < q.t1 * 9; i += 3) go(m.pos, i, q); for (let p = q.p0; p < q.p1; p++) { const e = m.parts[p].edges; for (let i = 0; i < e.length; i += 3) go(e, i, q); } }
  m.lines = m.frames = null;
}

function components(q) {
  const id = new Map(), up = [];
  const key = (a, i) => `${Math.round(a[i] * 1000)},${Math.round(a[i + 1] * 1000)},${Math.round(a[i + 2] * 1000)}`;
  const vert = k => { let v = id.get(k); if (v === undefined) { v = up.length; up.push(v); id.set(k, v); } return v; };
  const find = v => { while (up[v] !== v) { up[v] = up[up[v]]; v = up[v]; } return v; };
  const join = (a, b) => { up[find(a)] = find(b); };
  const faceV = new Array(q.fp.length).fill(-1);
  for (let i = 0; i < q.f.length; i++) {
    const a = vert(key(q.p, i * 9)), b = vert(key(q.p, i * 9 + 3)), c = vert(key(q.p, i * 9 + 6));
    join(a, b); join(b, c);
    if (faceV[q.f[i]] < 0) faceV[q.f[i]] = a; else join(faceV[q.f[i]], a);
  }
  for (let i = 0; i < q.e.length; i += 6) join(vert(key(q.e, i)), vert(key(q.e, i + 3)));
  const num = new Map(), n = v => { const r = find(v); if (!num.has(r)) num.set(r, num.size); return num.get(r); };
  const face = faceV.map(v => n(v < 0 ? vert('none') : v));
  const at = (a, i) => n(vert(key(a, i)));
  for (let i = 0; i < q.e.length; i += 6) at(q.e, i);
  return { face, at, n: num.size };
}
