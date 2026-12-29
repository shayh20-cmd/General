// The outer outline of chosen things, as lines with a length, so that it can be dashed evenly. It is read from a picture in which
// every pixel holds a number (`px`, four bytes for each, rows from the bottom up); `on[number]` says which belong to the thing.
export function contours(px, w, h, on) {
  const at = (x, y) => x >= 0 && y >= 0 && x < w && y < h && on[px[(y * w + x) * 4]], seen = new Set(), out = [];
  for (let y = 0, i = 0; y < h; y++) for (let x = 0, was = 0; x < w; x++, i += 4) {
    const v = on[px[i]]; if (!v || was) { was = v; continue; } was = v; if (seen.has(y * w + x)) continue;
    // Along the edges of the pixels, with the thing on one side all the way round.
    const P = []; let X = x, Y = y, d = 1, area = 0; // 0 right, 1 up, 2 left, 3 down
    do {
      if (d === 1) seen.add(Y * w + X); const dx = d === 0 ? 1 : d === 2 ? -1 : 0, dy = d === 1 ? 1 : d === 3 ? -1 : 0; P.push([X + dx / 2, Y + dy / 2]); area += X * dy - Y * dx; X += dx; Y += dy;
      const [a, b] = d === 0 ? [at(X, Y), at(X, Y - 1)] : d === 1 ? [at(X - 1, Y), at(X, Y)] : d === 2 ? [at(X - 1, Y - 1), at(X - 1, Y)] : [at(X, Y - 1), at(X - 1, Y - 1)]; // ahead: across the edge, and on the side of the thing
      d = !b ? (d + 3) % 4 : a ? (d + 1) % 4 : d;
    } while (X !== x || Y !== y || d !== 1);
    if (area < 0 && P.length > 24) out.push(...runs(P, w, h)); // the other way round it is a hole
  }
  return out;
}
// Where the thing goes on outside the picture there is no edge to draw.
function runs(P, w, h) {
  const edge = p => p[0] < .1 || p[1] < .1 || p[0] > w - .1 || p[1] > h - .1, from = P.findIndex(edge); if (from < 0) return [{ closed: true, pts: straight(P, true) }];
  const out = []; let run = []; for (let i = 1; i <= P.length; i++) { const p = P[(from + i) % P.length]; if (!edge(p)) run.push(p); else { if (run.length > 6) out.push({ closed: false, pts: straight(run) }); run = []; } } return out;
}
const off = (p, a, b) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y); return l < 1e-9 ? Math.hypot(p[0] - a[0], p[1] - a[1]) : Math.abs((p[0] - a[0]) * y - (p[1] - a[1]) * x) / l; };
// Steps of pixels become straight lines: the corners are found first, then each side is laid through the middle of its own points
// and the corners move to where the sides meet.
function straight(P, closed) {
  if (closed) { let far = 0, d = -1; P.forEach((p, i) => { const q = Math.hypot(p[0] - P[0][0], p[1] - P[0][1]); if (q > d) { d = q; far = i; } }); P = [...P.slice(far), ...P.slice(0, far)]; P.push(P[0]); }
  const keep = new Uint8Array(P.length), todo = [[0, P.length - 1]]; keep[0] = keep[P.length - 1] = 1;
  while (todo.length) {
    const [a, b] = todo.pop(); let best = .95, at = -1; const same = P[a] === P[b]; for (let i = a + 1; i < b; i++) { const d = same ? Math.hypot(P[i][0] - P[a][0], P[i][1] - P[a][1]) : off(P[i], P[a], P[b]); if (d > best) { best = d; at = i; } }
    if (at > 0) { keep[at] = 1; todo.push([a, at], [at, b]); }
  }
  const k = []; keep.forEach((v, i) => { if (v) k.push(i); }); const side = [];
  for (let j = 1; j < k.length; j++) {
    const a = k[j - 1] + 1, b = k[j] - 1, n = b - a + 1; if (n < 8) { side.push(null); continue; }
    let x = 0, y = 0, xx = 0, xy = 0, yy = 0; for (let i = a; i <= b; i++) { x += P[i][0]; y += P[i][1]; } x /= n; y /= n; for (let i = a; i <= b; i++) { const u = P[i][0] - x, v = P[i][1] - y; xx += u * u; xy += u * v; yy += v * v; }
    const t = Math.atan2(2 * xy, xx - yy) / 2; side.push([x, y, Math.cos(t), Math.sin(t)]);
  }
  const drop = (p, s) => { const t = (p[0] - s[0]) * s[2] + (p[1] - s[1]) * s[3]; return [s[0] + s[2] * t, s[1] + s[3] * t]; }, m = k.length - 1, out = [];
  for (let j = 0; j < (closed ? m : m + 1); j++) {
    const p = P[k[j]], a = j ? side[j - 1] : closed ? side[m - 1] : null, b = j < m ? side[j] : null; let q = p;
    if (a && b) { const c = a[2] * b[3] - a[3] * b[2]; if (Math.abs(c) > .06) { const t = ((b[0] - a[0]) * b[3] - (b[1] - a[1]) * b[2]) / c; q = [a[0] + a[2] * t, a[1] + a[3] * t]; } else { const u = drop(p, a), v = drop(p, b); q = [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2]; } } else if (a || b) q = drop(p, a || b);
    out.push(Math.hypot(q[0] - p[0], q[1] - p[1]) < 4 ? q : p);
  }
  return out;
}
// Only the first part of a line, for the film.
export function part(pts, share) {
  if (share >= 1) return pts; const len = i => Math.hypot(...pts[i].map((v, k) => v - pts[i - 1][k])); let all = 0; for (let i = 1; i < pts.length; i++) all += len(i); all *= share; const out = [pts[0]];
  for (let i = 1; i < pts.length; i++) { const d = len(i); if (d >= all) { const t = d ? all / d : 0; out.push(pts[i].map((v, k) => pts[i - 1][k] + (v - pts[i - 1][k]) * t)); break; } out.push(pts[i]); all -= d; }
  return out;
}
