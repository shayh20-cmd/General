// Visual check on a dense made-up city: node test/city.js [style] [samples]
const { chromium } = require('playwright'), path = require('path');
const style = process.argv[2] || 'מאקט', n = process.argv[3] || 60;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1360, height: 860 } }); p.on('pageerror', e => console.log(e.message));
  await p.goto('file://' + path.join(__dirname, '../plugin/axo_diagrams/ui/index.html') + '?n=' + n);
  const t0 = Date.now();
  await p.evaluate(() => {
    let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647, I = 39.3701, defs = [], inst = []; let pid = 1;
    const b64 = a => { const u = new Uint8Array(a.buffer); let q = ''; for (const c of u) q += String.fromCharCode(c); return btoa(q); };
    const rot = (x, y) => [x * .94 - y * .34, x * .34 + y * .94];
    const solid = (key, boxes) => { const P = [], F = [], E = [], fp = []; const quad = q => { [0, 1, 2, 0, 2, 3].forEach(i => P.push(...q[i])); F.push(fp.length, fp.length); fp.push(pid++); };
      for (const [x0, x1, y0, y1, h] of boxes) { const c = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(q => rot(...q).map(v => v * I)), H = h * I; if (h) quad(c.map(q => [...q, H])); else quad(c.map(q => [...q, 0]));
        if (h) c.forEach((a, i) => { const d = c[(i + 1) % 4]; quad([[...a, 0], [...d, 0], [...d, H], [...a, H]]); E.push(...a, H, ...d, H, ...a, 0, ...a, H); }); if (key === 'proj') for (let z = 3; z < h; z += 3) c.forEach((a, i) => { const d = c[(i + 1) % 4]; E.push(...a, z * I, ...d, z * I); }); }
      defs.push({ o: [0, 0, 0], p: b64(new Float32Array(P)), f: b64(new Uint32Array(F)), fp, fc: fp.map(() => -1), e: b64(new Float32Array(E)) }); inst.push({ d: defs.length - 1, t: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], k: key, c: -1 }); };
    const roads = [], X = [-330, -250, -175, -88, 0, 84, 175, 250, 330], Y = [-330, -265, -190, -120, -45, 30, 105, 170, 250, 330]; let k = 0;
    roads.push([88 - 2, 104, -340, 340, .05], [-340, 340, -48 - 9, -48 + 4, .06], [-104, -90, -340, 340, .05]); solid('roads', roads);
    for (let i = 0; i < X.length - 1; i++) for (let j = 0; j < Y.length - 1; j++) {
      const x0 = X[i] + (X[i] === 84 ? 24 : 5), x1 = X[i + 1] - (X[i + 1] === -88 ? 18 : 4), y0 = Y[j] + (Y[j] === -45 ? 5 : 4), y1 = Y[j + 1] - (Y[j + 1] === -45 ? 16 : 4);
      if (i === 4 && j === 4) { solid('proj', [[8, 30, -38, -16, 45], [30, 46, -38, -22, 33]]); solid('n', [[52, 80, -38, -12, 14], [8, 30, -8, 22, 17], [34, 80, 0, 22, 12]]); continue; }
      const base = 9 + r() * 10, dep = 11 + r() * 4;
      for (const [ax, bx, ay, by, along] of [[x0, x1, y0, y0 + dep, 0], [x0, x1, y1 - dep, y1, 0], [x0, x0 + dep, y0 + dep, y1 - dep, 1], [x1 - dep, x1, y0 + dep, y1 - dep, 1]]) {
        let a = along ? ay : ax; const e = along ? by : bx; while (e - a > 3) { const w = Math.min(e - a, 9 + r() * 11), h = base + r() * 7 - 2, q = r() * 3; if (r() > .06) { const B = along ? [ax + q * .4, bx - q, a, a + w, h] : [a, a + w, ay + q * .4, by - q, h]; const L = [B]; if (r() > .5) L.push([B[0] + 2.5, B[1] - 2.5, B[2] + 2.5, B[3] - 2.5, h + 2.8]); solid('b' + k++, L); } a += w; } }
      for (let q = 0; q < 2; q++) { const cx = x0 + dep + 5 + r() * Math.max(1, x1 - x0 - 2 * dep - 20), cy = y0 + dep + 4 + r() * Math.max(1, y1 - y0 - 2 * dep - 16); solid('b' + k++, [[cx, cx + 8, cy, cy + 8, 4 + r() * 4]]); }
    }
    const d = { origin: [0, 0, 0], cam: { eye: [9000, -16000, 15000], target: [20 * I, 10 * I, 0], up: [0, 0, 1], persp: false, height: 230 * I, w: 1500, h: 1000 }, defs, inst };
    AXO.begin('scene'); AXO.chunk(JSON.stringify(d)); AXO.end();
    const { S, R } = AXO.debug; S.schemes[0].paint = { proj: { t: 'com' }, roads: { t: 'road' } }; S.fillTypes[1].color = '#d2512c'; S.style.legend = false; R.buildBase(S);
    const g = (x, y) => [...rot(x, y), .06], tr = (id, a, b, o) => ({ id, kind: 'scatter', what: 'tree', gap: 9, h: 8, color: '#5f8f86', pts: [g(...a), g(...b)], ...o }), man = { what: 'man', gap: 4, h: 1.9, color: '#3c4247' };
    S.schemes[0].items = [{ id: 't1', kind: 'text', text: 'רחוב הרצל', size: 3, color: '#ffffff', pts: [g(95, 20), g(95, 90)] }, { id: 't2', kind: 'text', text: 'שדרות בן גוריון', size: 3, color: '#ffffff', pts: [g(-97, 20), g(-97, 90)] },
      tr('a', [107, -110], [107, 170]), tr('b', [-87, -120], [-87, 170]), tr('c', [-30, 60], [40, 60], { gap: 13 }), tr('p', [86, -100], [86, 150], man), tr('q', [0, -42], [80, -42], man), tr('r', [40, -10], [82, -6], { gap: 7 })];
    R.buildMarks(S);
  });
  await p.click(`button:text-is("${style}")`); await p.waitForFunction(n => AXO.debug.R.n >= n, +n, { timeout: 110000 });
  await p.screenshot({ path: path.join(__dirname, `out/city-${process.argv[4] || 'model'}.png`) }); console.log(style, await p.evaluate(() => AXO.debug.model.tris), Date.now() - t0); await b.close();
})();
