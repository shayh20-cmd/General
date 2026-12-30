const { chromium } = require('playwright'), { execFileSync: run } = require('child_process'), fs = require('fs'), path = require('path'), assert = require('assert');
const out = path.join(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
const persp = process.argv[2] === 'persp', ruby = (...a) => run('ruby', [path.join(__dirname, 'bridge.rb'), ...a], { maxBuffer: 1e9 }).toString();
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1360, height: 860 } }), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.addInitScript(() => { window.calls = []; window.sketchup = new Proxy({}, { get: (_, n) => (...a) => { const o = a[a.length - 1], cb = o && o.onCompleted; if (cb) a.pop(); calls.push([n, ...a]); if (cb) setTimeout(cb, 0); if (n === 'export_begin') setTimeout(() => AXO.exportReady(true), 0); } }); });
  await p.goto('file://' + path.join(__dirname, '../plugin/axo_diagrams/ui/index.html') + '?n=12');
  const settle = () => p.waitForFunction(() => AXO.debug.R.n >= 12, null, { timeout: 60000 });
  if (persp) { // Perspective camera: horizontal field of view becomes vertical.
    for (const q of JSON.parse(ruby('send', 'persp'))) await p.evaluate(q); await settle(); await p.screenshot({ path: out + '/5-persp.png' });
    const v = await p.evaluate(() => AXO.debug.R.cam.fov); assert(Math.abs(v - 2 * Math.atan(Math.tan(35 * Math.PI / 360) * 9 / 16) * 180 / Math.PI) < 1e-6);
    // Low view with sky above the ground: no visible step between ground and background, and icons keep one size.
    const low = await p.evaluate(async () => {
      const { R, S } = AXO.debug, I = 39.3701, X = 180000 * I, Y = 660000 * I; S.style.vignette = false; S.style.legend = false;
      S.schemes[0].items = [[-60, -60], [60, 90]].map(([x, y], i) => ({ id: 'p' + i, kind: 'pin', icon: 'car', color: '#a03030', pts: [[180000 + x, 660000 + y, 0]] })); S.schemes[0].items.push({ id: 'm', kind: 'scatter', what: 'man', gap: 9, h: 6, color: '#737b82', pts: [[180000 - 40, 660000 - 50, 0], [180000 + 45, 660000 - 50, 0]] });
      AXO.begin('camera'); AXO.chunk(JSON.stringify({ eye: [X + 20 * I, Y - 260 * I, 60 * I], target: [X, Y, 25 * I], up: [0, 0, 1], persp: true, fov: 35, w: 1600, h: 900 })); AXO.end(); R.buildBase(S);
      while (R.n < 12) await new Promise(r => setTimeout(r, 20));
      const c = document.createElement('canvas'); c.width = R.cv.width; c.height = R.cv.height; const x = c.getContext('2d'); x.drawImage(R.cv, 0, 0); const d = x.getImageData(4, 0, 1, c.height).data; let step = 0; for (let i = 4; i < d.length; i += 4) step = Math.max(step, Math.abs(d[i] - d[i - 4]));
      return { step, pins: R.marks.children.filter(o => o.isSprite).map(o => { const a = o.position.clone(), b = a.clone(); b.y += o.scale.y; return Math.abs(R.project(a)[1] - R.project(b)[1]); }) };
    });
    await p.screenshot({ path: out + '/7-low.png' }); assert(low.step <= 2, 'horizon step ' + low.step); assert(Math.abs(low.pins[0] / low.pins[1] - 1) < .06, 'icon sizes ' + low.pins);
    // 1,500 instances x 200 triangles: load time and drawing.
    const r = await p.evaluate(() => {
      const n = 200, P = [], F = [], E = [], f32 = a => { const u = new Uint8Array(new Float32Array(a).buffer); let s = ''; for (const c of u) s += String.fromCharCode(c); return btoa(s); };
      for (let i = 0; i < n; i++) { const a = i * 6.28 / n, b = (i + 1) * 6.28 / n; P.push(Math.cos(a) * 90, Math.sin(a) * 90, 0, Math.cos(b) * 90, Math.sin(b) * 90, 0, Math.cos(a) * 90, Math.sin(a) * 90, 400); F.push(i); E.push(...P.slice(-9, -3)); }
      const inst = []; for (let i = 0; i < 1500; i++) inst.push({ d: 0, t: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, (i % 40 - 20) * 300, (Math.floor(i / 40) - 19) * 300, 0, 1], k: String(i), c: -1 });
      const u = new Uint8Array(new Uint32Array(F).buffer); let fs = ''; for (const c of u) fs += String.fromCharCode(c);
      const d = { origin: [0, 0, 200], cam: { eye: [6000, -6000, 6000], target: [0, 0, 0], up: [0, 0, 1], persp: false, height: 9000, w: 1600, h: 900 }, defs: [{ o: [0, 0, 0], p: f32(P), f: btoa(fs), fp: F, fc: F.map(() => -1), e: f32(E) }], inst };
      const t = performance.now(); AXO.begin('scene'); AXO.chunk(JSON.stringify(d)); AXO.end(); const load = Math.round(performance.now() - t), t1 = performance.now(); document.querySelector('#tools [data-t=clean]').click(); const b = document.querySelector('#busy'); return new Promise(ok => { const w = () => (b.hidden && AXO.debug.model.lines.ms ? ok({ tris: AXO.debug.model.tris, load, find: AXO.debug.model.lines.ms, withDrawing: Math.round(performance.now() - t1), lines: AXO.debug.model.lines.n }) : setTimeout(w, 5)); w(); });
    });
    assert.equal(r.tris, 300000); console.log('large model', r); assert(r.load < 10000 && r.find < 5000); assert.deepEqual(errs, []); return b.close();
  }
  for (const s of JSON.parse(ruby('send'))) await p.evaluate(s);
  const model = await p.evaluate(() => { const m = AXO.debug.model; return { min: [...m.min], max: [...m.max], tris: m.tris, parts: m.parts.length, edges: m.parts.reduce((s, q) => s + q.edges.length / 6, 0) }; });
  // Tower 30 m + 2 m box scaled x2 = 34 m, centre z = 19 m; hidden 90 m group is skipped.
  assert(Math.abs(model.max[1] - 15) < .01, 'uniform scale / hidden tag: ' + model.max); assert(Math.abs(model.min[0] + 80) < .02 && Math.abs(model.max[0] - 80) < .02, 'x range ' + model.min + model.max);
  assert.equal(model.tris, 9 * 12 + 2 + 2); assert.equal(model.parts, 7 + 2 + 1 + 1); assert.equal(model.edges, 9 * 12 - 1);
  assert(await p.evaluate(() => AXO.debug.model.parts.every(q => q.edgeIds.length === q.edges.length / 6 && q.edgeIds.every(i => i > 100))), 'lines carry their SketchUp ids');
  // World metres -> page pixel, through the same camera.
  const px = (x, y, z) => p.evaluate(w => { const R = AXO.debug.R, q = R.project(R.toLocal([w[0] + 180000, w[1] + 660000, w[2]])), b = document.querySelector('#over').getBoundingClientRect(); return [q[0] + b.left, q[1] + b.top]; }, [x, y, z]);
  const click = async (...w) => p.mouse.click(...await px(...w)), btn = t => p.click(`button:text-is("${t}")`), tool = t => p.click(`#tools button[aria-label="${t}"]`);
  const S = () => p.evaluate(() => JSON.parse(JSON.stringify(AXO.debug.S)));
  await settle(); await p.screenshot({ path: out + '/1-start.png' });
  // Ambient shading: one wall gets darker towards the ground, and evenly lit again when it is switched off.
  const wall = () => p.evaluate(() => { const { R } = AXO.debug, c = document.createElement('canvas'); c.width = R.cv.width; c.height = R.cv.height; const x = c.getContext('2d'); x.drawImage(R.cv, 0, 0); return [1.5, 15].map(z => { const q = R.project(R.toLocal([180000 - 26, 660000 - 22, z])), k = c.width / R.W; return x.getImageData(q[0] * k, q[1] * k, 1, 1).data[0]; }); });
  const w1 = await wall(); await p.evaluate(() => { const { R, S } = AXO.debug; S.style.face = 0; R.buildBase(S); }); await settle(); const w0 = await wall(); await p.evaluate(() => { const { R, S } = AXO.debug; S.style.face = .6; R.buildBase(S); });
  assert(w1[1] - w1[0] > 12 && Math.abs(w0[1] - w0[0]) < 8, 'wall shading ' + w1 + ' / ' + w0);
  // The view must match SketchUp's parallel camera: 110 m tall picture.
  const [a, c] = [await px(0, 0, 8), await px(0, 0, 18)], H = await p.evaluate(() => AXO.debug.R.H), cos = Math.hypot(150, 150) / Math.hypot(150, 150, 142);
  assert(Math.abs((a[1] - c[1]) - 10 * cos * H / 110) < .5, 'scale'); 
  // Paint: volume, whole group, single face, loose volume, transparent.
  const into = async (n, ...w) => { await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await p.waitForTimeout(450); await click(...w); for (; n; n--) { await p.waitForTimeout(450); await p.mouse.dblclick(...await px(...w)); } }, use = async n => { const t = p.locator('[data-part=paint] button:text-is("לפי ייעוד")'); if (await t.getAttribute('aria-pressed') === 'false') await t.click(); await p.click(`[data-part=paint] [aria-label="בחירת ${n}"]`); };
  await tool('בחירה'); await into(0, 20, 16, 24); await use('מסחר'); await into(0, -16, 9, 29); await use('מגורים');
  await into(1, -8, -16, 9); await use('שטח ירוק'); await into(1, 68, 0, 10); await use('ציבורי');
  await into(0, 22, -16, 12); await p.click('.looks [aria-label="שקוף"]');
  let s = await S(), keys = Object.keys(s.schemes[0].paint); assert.equal(keys.length, 5, JSON.stringify(s.schemes[0].paint)); assert(keys.some(k => k.startsWith('f:')) && keys.some(k => k.startsWith('r')));
  assert.equal(await p.evaluate(() => { const { R, model, S } = AXO.debug; return model.parts.filter((q, i) => R.look(i, null, S.schemes[0].paint).t === 'res').length; }), 2, 'group paint covers nested parts');
  // Loose geometry: a click picks the face, a double click all that is connected to it.
  const picked = () => p.evaluate(() => AXO.debug.units().map(u => [u.kind, u.k, u.faces.length])); await tool('בחירה'); await click(68, 0, 10); let u = await picked(); assert.equal(u.length, 1); assert(u[0][0] === 'face' && u[0][1].startsWith('f::'), String(u));
  await p.waitForTimeout(450); await p.mouse.dblclick(...await px(68, 0, 10)); u = await picked(); assert(u.length === 1 && u[0][0] === 'body' && u[0][2] > 1, String(u)); await p.locator('.looks [aria-label="ניקוי"]').click(); assert.equal(Object.keys((await S()).schemes[0].paint).filter(k => k.startsWith('r')).length, 0); await p.click('#undo'); assert.deepEqual((await S()).schemes[0].paint, s.schemes[0].paint);
  // Arrow drawn behind a building stays on the ground plane of its first point.
  await tool('חץ'); await p.click('[aria-label="בחירת הולכי רגל"]'); await click(9, -33, 0); await click(9, -8, 0); await click(6, 6, 0); await click(6, 30, 0); await p.keyboard.press('Enter');
  await p.click('[aria-label="בחירת רכב"]'); await click(-50, -40, 0); await click(48, -40, 0); await p.keyboard.press('Enter');
  s = await S(); const ar = s.schemes[0].items[0]; assert.equal(ar.pts.length, 4); for (const q of ar.pts) assert(Math.abs(q[2]) < .1, 'arrow height ' + q[2]); assert(Math.abs(ar.pts[3][0] - 180006) < .3 && Math.abs(ar.pts[3][1] - 660030) < .3, 'behind building ' + ar.pts[3]);
  await tool('חץ אנכי'); await click(-22, 15, 34); await click(-22, 15, 46); await tool('ציור פוליגון'); await p.click('[aria-label="בחירת שטח ירוק"]'); for (const q of [[12, 0], [6, 7], [-15, 7], [-15, -6], [6, -6]]) await click(...q, 0); await p.keyboard.press('Enter');
  await tool('אייקון'); await p.click('[aria-label="אדם"]'); await click(9, -28, 0);
  await tool('טקסט'); await p.fill('#panel input[type=text]', 'רחוב הרצל'); await click(-45, -30, 0); await click(-45, 20, 0);
  await tool('עצים ואנשים'); await click(-36, -30, 0); await click(26, -30, 0); await p.keyboard.press('Enter'); await btn('אנשים'); await click(40, -25, 0); await p.keyboard.press('Enter');
  s = await S(); assert.deepEqual(s.schemes[0].items.map(i => i.kind), ['arrow', 'arrow', 'arrow', 'area', 'pin', 'text', 'scatter', 'scatter']);
  assert.equal(s.schemes[0].items[5].text, 'רחוב הרצל'); assert.equal(s.schemes[0].items[7].what, 'man'); assert.equal(s.schemes[0].items[7].pts.length, 1);
  assert.equal(await p.evaluate(() => AXO.debug.R.marks.children.find(o => o.isInstancedMesh).count), 9, '62 m at 8 m steps'); const v = s.schemes[0].items[2]; assert(v.vertical && Math.abs(v.pts[1][2] - 46) < .3, 'vertical ' + JSON.stringify(v.pts));
  await settle(); await p.screenshot({ path: out + '/2-marked.png' });
  // This text lies behind a block, so a click there takes the block; the text is picked from the list and edited in place, and one undo brings it back.
  await tool('בחירה'); await click(-45, -5, 0); assert.equal(await p.locator('[data-part=item]').count(), 0); assert.equal(await p.locator('[data-part=paint]').count(), 1); await p.keyboard.press('Escape'); await p.click('[data-tab=layers]'); await p.click('.tree [aria-label^="פתיחת טקסט"]'); await p.click('.tree .pick:has-text("רחוב הרצל")'); await p.click('[data-tab=edit]'); await p.fill('[data-part=item] input[type=text]', 'שדרות'); await p.keyboard.press('Tab'); assert.equal((await S()).schemes[0].items[5].text, 'שדרות'); await p.click('#undo'); assert.equal((await S()).schemes[0].items[5].text, 'רחוב הרצל');
  // Select, drag a point, undo.
  await tool('בחירה'); await click(-35, -40, 0); assert.equal(await p.locator('.grip').count(), 2); await p.mouse.move(...await px(48, -40, 0)); await p.mouse.down(); await p.mouse.move(...await px(30, -44, 0), { steps: 3 }); await p.mouse.up();
  assert(Math.abs((await S()).schemes[0].items[1].pts[1][0] - 180030) < .3, 'drag'); await p.click('#undo'); assert(Math.abs((await S()).schemes[0].items[1].pts[1][0] - 180048) < .3, 'undo');
  await p.click('[data-tab=style]'); for (const [i, t] of ['קווי', 'צבע רווי'].entries()) { await p.click('#look-more'); await p.click(`#menu .to:has(span:text-is("${t}"))`); await settle(); await p.screenshot({ path: `${out}/${3 + i}-style.png` }); }
  await p.click('#look-more'); await p.click(`#menu .to:has(span:text-is("${'מאקט'}"))`); await p.click('#view-copy'); await p.click('#out-open'); await p.selectOption('#size', '1920'); await p.waitForTimeout(400);
  // Both schemes through the page and back into the real Ruby writer.
  await p.click('#many'); await p.waitForFunction(() => calls.some(c => c[0] === 'export_done'), null, { timeout: 100000 });
  const f = out + '/calls.json'; fs.writeFileSync(f, JSON.stringify(await p.evaluate(() => calls.filter(c => c[0] !== 'ready'))));
  const state = JSON.parse(ruby('replay', 'x', f, out)); assert.deepEqual(state, await S(), 'state survives the round trip');
  const dir = fs.readdirSync(out).filter(d => d.startsWith('axo_')).sort().pop(), png = fs.readdirSync(path.join(out, dir)).sort(); assert.equal(png.length, 2);
  const buf = fs.readFileSync(path.join(out, dir, png[0])); assert.equal(buf.readUInt32BE(16), 1920); fs.copyFileSync(path.join(out, dir, png[0]), out + '/6-export.png');
  assert.deepEqual(errs, []); console.log('ok'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
