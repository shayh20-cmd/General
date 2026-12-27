// The lines of the model, for the clean-up tool. A line that is removed is only not drawn; the volumes stay as they are.
// Every line has a number, in the order of the parts; `cut` keeps the SketchUp ids of the removed ones, by group.
export const owner = P => (P.alias ? '' : P.key); // loose geometry shares one list
export const cutSets = cut => { const s = {}; for (const k in cut || {}) s[k] = new Set(cut[k]); return s; };

export function lineTable(model) {
  if (model.lines) return model.lines;
  let n = 0; for (const P of model.parts) { P.e0 = n; n += P.edges.length / 6; }
  const pos = new Float32Array(n * 6), part = new Uint32Array(n);
  model.parts.forEach((P, i) => { const m = P.edges.length; for (let k = 0; k < m; k++) pos[P.e0 * 6 + k] = P.edges[k]; part.fill(i, P.e0, P.e0 + m / 6); });
  return (model.lines = { n, pos, part, id: i => { const P = model.parts[part[i]]; return P.edgeIds[i - P.e0]; } });
}
export function setCut(model, cut, list, on) {
  const L = lineTable(model), by = {}; for (const i of list) { const k = owner(model.parts[L.part[i]]); (by[k] = by[k] || []).push(L.id(i)); }
  const out = { ...cut }; for (const k in by) { const s = new Set(out[k]); for (const id of by[k]) on ? s.add(id) : s.delete(id); if (s.size) out[k] = [...s]; else delete out[k]; }
  return out;
}

// Points become numbers: to a millimetre, and the sum of two is the same from either end.
const mix = (a, b) => { a = Math.imul(a ^ b, 0x9e3779b1); return a ^ (a >>> 15); };
const spot = (p, i, seed = 0) => {
  const x = Math.round(p[i] * 1000), y = Math.round(p[i + 1] * 1000), z = Math.round(p[i + 2] * 1000);
  return (mix(mix(mix(seed + 17, x), y), z) >>> 6) * 67108864 + (mix(mix(mix(seed + 9176, z), x), y) >>> 6);
};
const ends = (p, i, seed) => spot(p, i * 6, seed) + spot(p, i * 6 + 3, seed);
const vec = (p, i) => { const x = p[i * 6 + 3] - p[i * 6], y = p[i * 6 + 4] - p[i * 6 + 1], z = p[i * 6 + 5] - p[i * 6 + 2], l = Math.hypot(x, y, z) || 1e-9; return [x / l, y / l, z / l, l]; };

// A table from such numbers to 0, 1, 2…, in flat arrays: models have hundreds of thousands of lines.
function numbers(size) {
  let cap = 16; while (cap < size * 2) cap *= 2; const keys = new Float64Array(cap), ids = new Int32Array(cap).fill(-1); let n = 0;
  const slot = k => { let h = (k % 4294967291) & (cap - 1); while (ids[h] >= 0 && keys[h] !== k) h = (h + 1) & (cap - 1); return h; };
  return { get: k => ids[slot(k)], add: k => { const h = slot(k); if (ids[h] < 0) { keys[h] = k; ids[h] = n++; } return ids[h]; } };
}
// Lines that meet at each point, inside one part: `end` gives the point of a line's end, `head` and `next` run over the ends that meet there.
function joints(L) {
  if (L.end) return L; const n = L.n * 2, t = numbers(n); L.end = new Int32Array(n); L.head = new Int32Array(n).fill(-1); L.next = new Int32Array(n);
  for (let v = 0; v < n; v++) { const p = t.add(spot(L.pos, v * 3, L.part[v >> 1])); L.end[v] = p; L.next[v] = L.head[p]; L.head[p] = v; } return L;
}
// Everything that goes on from a line: straight on, or along a curve where nothing else meets.
export function chain(L, i, ok = () => true) {
  const p = joints(L).pos, out = [i], seen = new Set(out);
  for (const e0 of [0, 1]) {
    let cur = i, e = e0;
    for (;;) {
      let next = -1, best = -2, n = 0; const o = cur * 6, s = e ? 1 : -1, dx = (p[o + 3] - p[o]) * s, dy = (p[o + 4] - p[o + 1]) * s, dz = (p[o + 5] - p[o + 2]) * s, dl = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-9;
      for (let v = L.head[L.end[cur * 2 + e]]; v >= 0; v = L.next[v]) {
        const j = v >> 1; if (j === cur || !ok(j)) continue; n++; const q = j * 6, w = v & 1 ? -1 : 1, x = (p[q + 3] - p[q]) * w, y = (p[q + 4] - p[q + 1]) * w, z = (p[q + 5] - p[q + 2]) * w, c = (dx * x + dy * y + dz * z) / (dl * (Math.sqrt(x * x + y * y + z * z) || 1e-9)); if (c > best) { best = c; next = v; }
      }
      if (next < 0 || best < (n === 1 ? .855 : .9999) || seen.has(next >> 1)) break; cur = next >> 1; e = next & 1 ? 0 : 1; seen.add(cur); out.push(cur);
    }
  }
  return out;
}
// Other lines drawn over the given ones, whole or in part of them, so that nothing is left behind.
export function under(L, list, all) {
  const out = new Set(list);
  for (const i of list.slice(0, 60)) {
    const p = L.pos, a = i * 6, d = vec(p, i);
    for (const j of all) {
      if (out.has(j)) continue; let on = true;
      for (const b of [j * 6, j * 6 + 3]) { const x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], t = x * d[0] + y * d[1] + z * d[2]; if (t < -.002 || t > d[3] + .002 || Math.hypot(x - t * d[0], y - t * d[1], z - t * d[2]) > .002) { on = false; break; } }
      if (on) out.add(j);
    }
  }
  return [...out];
}
export function twins(L, list, all) {
  const k = new Set(list.map(i => ends(L.pos, i))), out = new Set(list); for (const j of all) if (k.has(ends(L.pos, j))) out.add(j); return [...out];
}

// What is probably left over: `free` borders no face, `flat` splits a surface that goes on in the same plane and colour, `len` is the length of the whole run.
export function survey(model) {
  const L = lineTable(model); if (L.kind) return L; const n = L.n, p = model.pos, t0 = numbers(n), id = new Int32Array(n), first = new Int32Array(n).fill(-1), count = new Uint8Array(n), nor = new Float32Array(n * 3), same = new Uint8Array(n);
  for (let i = 0; i < n; i++) id[i] = t0.add(ends(L.pos, i, L.part[i]));
  const last = new Int32Array(n).fill(-1), v = [0, 0, 0];
  for (let t = 0; t < model.tris; t++) {
    const o = t * 9, f = model.triFace[t], F = model.faces[f]; let done = false, x, y, z; for (let k = 0; k < 3; k++) v[k] = spot(p, o + k * 3, F.part);
    for (let k = 0; k < 3; k++) {
      const q = t0.get(v[k] + v[(k + 1) % 3]); if (q < 0 || last[q] === f || first[q] === f) continue; last[q] = f;
      if (!done) { done = true; const ax = p[o + 3] - p[o], ay = p[o + 4] - p[o + 1], az = p[o + 5] - p[o + 2], bx = p[o + 6] - p[o], by = p[o + 7] - p[o + 1], bz = p[o + 8] - p[o + 2]; x = ay * bz - az * by; y = az * bx - ax * bz; z = ax * by - ay * bx; const l = Math.sqrt(x * x + y * y + z * z) || 1e-9; x /= l; y /= l; z /= l; }
      if (!count[q]) { first[q] = f; nor[q * 3] = x; nor[q * 3 + 1] = y; nor[q * 3 + 2] = z; } else if (count[q] === 1) same[q] = +(model.faces[first[q]].color === F.color && Math.abs(nor[q * 3] * x + nor[q * 3 + 1] * y + nor[q * 3 + 2] * z) > .99999);
      if (count[q] < 3) count[q]++;
    }
  }
  const kind = new Uint8Array(n), len = new Float32Array(n), done = new Uint8Array(n); for (let i = 0; i < n; i++) { const q = id[i]; kind[i] = !count[q] ? 1 : count[q] === 2 && same[q] ? 2 : 0; }
  for (let i = 0; i < n; i++) if (!done[i]) { const c = chain(L, i); let s = 0; for (const j of c) s += vec(L.pos, j)[3]; for (const j of c) if (!done[j]) { done[j] = 1; len[j] = s; } }
  L.kind = kind; L.len = len; return L;
}
