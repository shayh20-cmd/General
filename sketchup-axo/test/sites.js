// Sites for the tests of topography, as they come from SketchUp: a rough block, a model of layers, an open sheet with an odd outline.
module.exports = (kind) => {
  const I = 1 / .0254, P = [], F = [], E = [], fp = []; let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647, turn = .3, rot = (x, y, z) => [(x * Math.cos(turn) - y * Math.sin(turn)) * I, (x * Math.sin(turn) + y * Math.cos(turn)) * I, z * I];
  const tri = (...p) => { p.forEach(q => P.push(...rot(...q))); F.push(fp.length); fp.push('f' + fp.length); for (let i = 0; i < 3; i++) for (let k = 0; k < (kind === 'rough' ? 2 : 1); k++) E.push(...rot(...p[i]), ...rot(...p[(i + 1) % 3])); }, quad = (a, b, c, d) => { tri(a, b, c); tri(a, c, d); };
  const high = (x, y) => 4 + x * .22 + 3 * Math.sin(y / 17) * Math.min(1, x / 30) + 2 * Math.cos((x + y) / 21);
  if (kind === 'steps') { // layers one on another, each a solid slab with a jagged edge
    for (let k = 0; k < 14; k++) { const at = y => Math.max(0, (k - 2.5 * Math.sin(y / 15)) * 5 + (r() - .5) * 1.6), ys = Array.from({ length: 31 }, (_, i) => i * 2), xs = ys.map(at), z0 = k, z1 = k + 1; for (let i = 0; i < 30; i++) { const [y0, y1, x0, x1] = [ys[i], ys[i + 1], Math.min(79, xs[i]), Math.min(79, xs[i + 1])]; quad([x0, y0, z1], [80, y0, z1], [80, y1, z1], [x1, y1, z1]); quad([x0, y0, z0], [x1, y1, z0], [x1, y1, z1], [x0, y0, z1]); quad([80, y0, z0], [80, y1, z0], [80, y1, z1], [80, y0, z1]); if (!i) quad([x0, 0, z0], [80, 0, z0], [80, 0, z1], [x0, 0, z1]); if (i === 29) quad([x1, 60, z0], [80, 60, z0], [80, 60, z1], [x1, 60, z1]); } }
  } else {
    const n = 32, m = 24, H = [], on = (i, j) => kind !== 'odd' || !(i > 18 && j > 12) && i + j > 5; for (let i = 0; i <= n; i++) { H.push([]); for (let j = 0; j <= m; j++) H[i].push(high(i * 2.5, j * 2.5) + (r() - .5) * (kind === 'rough' ? 1.8 : .2)); }
    const at = (i, j) => [i * 2.5, j * 2.5, H[i][j]], low = p => [p[0], p[1], -3];
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if (on(i, j) && on(i + 1, j) && on(i, j + 1) && on(i + 1, j + 1)) quad(at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1));
    if (kind === 'rough') { for (let i = 0; i < n; i++) for (const j of [0, m]) quad(at(i, j), at(i + 1, j), low(at(i + 1, j)), low(at(i, j))); for (let j = 0; j < m; j++) for (const i of [0, n]) quad(at(i, j), at(i, j + 1), low(at(i, j + 1)), low(at(i, j))); }
  }
  const b64 = a => Buffer.from(a.buffer).toString('base64'), c = rot(40, 30, 5), box = []; for (const [a, b, d, e] of [[30, 25, 44, 38]]) { const z = 24, z0 = 6, q = [[a, b], [d, b], [d, e], [a, e]]; for (let i = 0; i < 4; i++) { const [p, s] = [q[i], q[(i + 1) % 4]]; box.push([[...p, z0], [...s, z0], [...s, z]], [[...p, z0], [...s, z], [...p, z]]); } box.push([[a, b, z], [d, b, z], [d, e, z]], [[a, b, z], [d, e, z], [a, e, z]]); }
  const one = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], bp = box.flat().flatMap(q => rot(...q)), be = box.flatMap(t => [...rot(...t[0]), ...rot(...t[1])]);
  return { v: 1, title: kind, names: { site: 'מגרש', house: 'בית' }, layers: [], origin: [0, 0, 0], state: '', defs: [
    { o: [0, 0, 0], p: b64(new Float32Array(P)), f: b64(new Uint32Array(F)), fp, fc: fp.map(() => -1), fa: fp.map(() => 1), e: b64(new Float32Array(E)), ep: Array.from({ length: E.length / 6 }, (_, i) => i) },
    { o: [0, 0, 0], p: b64(new Float32Array(bp)), f: b64(new Uint32Array(box.map((_, i) => i))), fp: box.map((_, i) => 'h' + i), fc: box.map(() => -1), fa: box.map(() => 1), e: b64(new Float32Array(be)), ep: be.filter((_, i) => i % 6 === 0).map((_, i) => i) }],
  inst: [{ d: 0, t: one, k: 'site', c: 0xd8d2c4, a: 1, l: [] }, { d: 1, t: one, k: 'house', c: 0xffffff, a: 1, l: [] }], cam: { eye: [c[0] - 4000, c[1] - 5200, c[2] + 4200], target: c, up: [0, 0, 1], persp: false, height: 3600, w: 1500, h: 1000 } };
};
