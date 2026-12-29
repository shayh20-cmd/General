// A model as people really build them: ground faces that look down (SketchUp draws them so), one site group that holds
// everything flat, a detailed building of nested groups, plain neighbours. `floors` sets how heavy it is. Runs in the page.
module.exports = (floors = 3, persp = true) => {
  const I = 39.37, b64 = a => { const u = new Uint8Array(a.buffer); let q = ''; for (let i = 0; i < u.length; i += 8192) q += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(q); }, defs = [], inst = [];
  const def = (boxes, flat = [], lines = []) => {
    const P = [], F = [], fp = [], E = [], quad = (...c) => { for (const i of [0, 1, 2, 0, 2, 3]) P.push(...c[i].map(v => v * I)); F.push(fp.length, fp.length); fp.push(fp.length + 1); };
    for (const [x, y, z, w, d, h] of boxes) { const q = [[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z], [x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]; for (const f of [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]) quad(...f.map(i => q[i])); for (let i = 0; i < 4; i++) for (const [a, b] of [[i, i + 4], [i, (i + 1) % 4], [i + 4, (i + 1) % 4 + 4]]) E.push(...q[a].map(v => v * I), ...q[b].map(v => v * I)); }
    for (const [x, y, z, w, d] of flat) quad([x, y, z], [x, y + d, z], [x + w, y + d, z], [x + w, y, z]);
    for (const l of lines) E.push(...l.map(v => v * I)); const n = E.length / 6;
    defs.push({ o: [0, 0, 0], p: b64(new Float32Array(P)), f: b64(new Uint32Array(F)), fp, fc: fp.map(() => -1), fl: fp.map(() => -1), e: b64(new Float32Array(E)), el: Array(n).fill(-1), ep: Array.from({ length: n }, (_, i) => i + 1) }); return defs.length - 1;
  };
  const put = (d, k, x = 0, y = 0, z = 0) => inst.push({ d, t: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x * I, y * I, z * I, 1], k, c: -1, l: [] });
  const park = []; for (let r = 0; r < 6; r++) for (let i = 0; i < 40; i++) park.push([-90 + i * 2.5, -30 - r * 11, .02, -90 + i * 2.5, -25 - r * 11, .02]);
  put(def([], [[-400, -400, 0, 800, 800]], park), 'site');
  const win = def([[0, 0, 0, 1.2, .3, 2], [.1, -.05, .1, .45, .1, 1.8], [.65, -.05, .1, .45, .1, 1.8]]), slab = def([[0, 0, 0, 70, 20, .4], [.4, .4, .4, 69.2, 19.2, 3.1]]), fin = def([[0, 0, 0, .1, .4, 3]]);
  for (let f = 0; f < floors; f++) { put(slab, `house/f${f}`, 0, 0, f * 3.5); for (let i = 0; i < 40; i++) { put(win, `house/f${f}/w${i}`, 1 + i * 1.7, -.2, f * 3.5 + 1); put(win, `house/f${f}/v${i}`, 1 + i * 1.7, 20, f * 3.5 + 1); } for (let i = 0; i < 120; i++) put(fin, `house/f${f}/n${i}`, 1 + i * .56, -.8, f * 3.5 + .4); }
  put(def([[0, 0, 0, 30, 25, 12]]), 'left', -60, 40); put(def([[0, 0, 0, 40, 60, 14]]), 'right', 95, 20);
  const t = [35 * I, 10 * I, 0], cam = { eye: [t[0] - 45 * I, t[1] - 85 * I, 62 * I], target: t, up: [0, 0, 1], persp, fov: 35, height: 70 * I, w: 1500, h: 760 };
  AXO.begin('scene'); AXO.chunk(JSON.stringify({ v: 1, title: 'site', origin: [0, 0, 0], cam, defs, inst, layers: [], names: {}, state: null, office: null })); AXO.end(); return AXO.debug.model.tris;
};
