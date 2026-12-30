// Moving around the model, and what must stay right on a wide site and in a big model.
const { chromium } = require('playwright'), assert = require('assert'), path = require('path'), site = require('./site.js');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1000, height: 640 } }), errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.join(__dirname, '../dist/demo.html') + '?flat&n=1'); await p.waitForFunction(() => window.AXO && AXO.debug.S); await p.evaluate(() => { AXO.debug.R.max = 3; }); // the picture is not looked at here
  const box = await p.locator('#over').boundingBox(), at = [0, 0], on = [0, 0], idle = () => p.waitForTimeout(350);
  const grab = async () => { const q = await p.evaluate(() => { const { R } = AXO.debug; for (let i = 0; i < 200; i++) { const x = Math.round(R.W * (.5 + .01 * (i % 20))), y = Math.round(R.H * (.45 + .01 * Math.floor(i / 20))), h = R.hit(x, y); if (h) { window.held = h.point.clone(); return [x, y]; } } }); assert(q, 'something to hold'); [at[0], at[1]] = q; on[0] = box.x + q[0]; on[1] = box.y + q[1]; }, where = () => p.evaluate(() => { const q = AXO.debug.R.project(held); return [q[0], q[1]]; }), cam = () => p.evaluate(() => AXO.debug.R.camData);
  const stays = async (why, far = 1.5) => { const q = await where(); assert(Math.hypot(q[0] - at[0], q[1] - at[1]) < far, `${why}: ${q} instead of ${at}`); };
  const pull = async (button, dx, dy) => { await p.mouse.move(...on); await p.mouse.down({ button }); await p.mouse.move(on[0] + dx, on[1] + dy, { steps: 5 }); await p.mouse.up({ button }); await idle(); };
  for (const kind of ['parallel', 'perspective']) {
    if (kind === 'perspective') { await p.click('#whole'); await p.click('#persp'); await idle(); assert.equal(await p.getAttribute('#persp', 'aria-pressed'), 'true'); assert((await cam()).persp); assert(await p.isVisible('#persp .pe') && !await p.isVisible('#persp .ax')); }
    await grab(); const c0 = await cam(); await pull('right', 90, 30); await stays(kind + ' orbit'); assert.notDeepEqual((await cam()).eye, c0.eye);
    await pull('middle', -60, -20); await stays(kind + ' orbit with the wheel button');
    await p.mouse.move(...on); await p.mouse.wheel(0, -300); await idle(); await stays(kind + ' zoom');
    await p.keyboard.down('Shift'); await pull('right', 50, -35); await p.keyboard.up('Shift'); const q = await where(); assert(Math.hypot(q[0] - at[0] - 50, q[1] - at[1] + 35) < 2, `${kind} pan ${q}`);
    for (let i = 0; i < 25; i++) await p.mouse.wheel(0, -400); await idle(); await p.click('#whole'); await idle();
    const out = await p.evaluate(() => { const { R, model: m } = AXO.debug; let n = 0; for (let i = 0; i < 8; i++) { const q = R.project(held.clone().set(i & 1 ? m.max[0] : m.min[0], i & 2 ? m.max[1] : m.min[1], i & 4 ? m.max[2] : m.min[2])); if (q[0] < -1 || q[1] < -1 || q[0] > R.W + 1 || q[1] > R.H + 1) n++; } return n; }); assert.equal(out, 0, kind + ': all of it in the picture');
  }
  console.log('moving ok');
  await p.click('#persp'); await idle(); assert(!(await cam()).persp); assert.equal(await p.getAttribute('#persp', 'aria-pressed'), 'false'); assert(await p.isVisible('#persp .ax') && !await p.isVisible('#persp .pe'));
  // A line half drawn stays while the picture turns.
  await p.click('[data-t=area]'); await p.mouse.click(...on); await p.mouse.click(on[0] + 60, on[1]); await pull('right', 40, 0); assert.equal(await p.locator('#over polygon.draft').count(), 1); await p.keyboard.press('Escape');

  // New colours alone give the same picture as building it all again.
  const same = await p.evaluate(() => { const { R, S } = AXO.debug, all = () => R.built.made.filter(Boolean).map(a => a.array.slice()); S.schemes.forEach(s => { s.items = []; }); R.buildBase(S); const first = R.built, st = S.style; S.schemes[S.cur].paint = { proj: { t: S.fillTypes[0].id }, ...S.schemes[S.cur].paint }; st.base = '#c0d0e0'; R.buildBase(S); const quick = all(), kept = R.built === first; R.built = null; R.buildBase(S); const full = all(); return { kept, same: quick.every((a, i) => a.every((v, k) => Math.abs(v - full[i][k]) < 1e-6)) }; });
  assert.deepEqual(same, { kept: true, same: true });

  console.log('colours ok');
  // A corner of a site a kilometre wide: the light is worked out around what the picture shows.
  const wide = await p.evaluate(() => {
    const I = 39.37, b64 = a => btoa(String.fromCharCode(...new Uint8Array(a.buffer))), P = [], F = [], fp = [], w = 12 * I, h = 18 * I, q = [[0, 0, 0], [w, 0, 0], [w, w, 0], [0, w, 0], [0, 0, h], [w, 0, h], [w, w, h], [0, w, h]];
    for (const f of [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]) { for (const i of [0, 1, 2, 0, 2, 3]) P.push(...q[f[i]]); F.push(fp.length, fp.length); fp.push(fp.length + 1); }
    const defs = [{ o: [0, 0, 0], p: b64(new Float32Array(P)), f: b64(new Uint32Array(F)), fp, fc: fp.map(() => -1), fl: fp.map(() => -1), e: '', el: [], ep: [] }], inst = []; for (let x = 0; x < 30; x++) for (let y = 0; y < 30; y++) inst.push({ d: 0, t: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x * 34 * I, y * 34 * I, 0, 1], k: `g${x}_${y}`, c: -1, l: [] });
    const t = [80 * I, 80 * I, 0], cam = { eye: [t[0] - 135 * I, t[1] - 180 * I, 198 * I], target: t, up: [0, 0, 1], persp: false, fov: 35, height: 110 * I, w: 1500, h: 1000 };
    AXO.begin('scene'); AXO.chunk(JSON.stringify({ v: 1, title: '', origin: [0, 0, 0], cam, defs, inst, layers: [], names: {}, state: null, office: null })); AXO.end(); const { R } = AXO.debug, z = R.toWorld(R.focus)[2]; return { z, note: document.querySelector('#note').textContent };
  });
  assert(wide.z > -30 && wide.z < 40, `the picture looks at the buildings: ${JSON.stringify(wide)}`);
  // In a big model the picture is light while it moves, and complete after.
  await p.evaluate(() => { AXO.debug.R.max = 6; }); await p.waitForFunction(() => AXO.debug.R.n === 6); await p.evaluate(() => { AXO.debug.R.quick = true; AXO.debug.R.reset(); }); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => AXO.debug.R.n), 0); await p.screenshot({ path: path.join(__dirname, 'out/nav-quick.png') });
  await p.mouse.move(...on); await p.mouse.wheel(0, 100); await p.waitForFunction(() => !AXO.debug.R.quick && AXO.debug.R.n === 6, null, { timeout: 15000 }); await p.screenshot({ path: path.join(__dirname, 'out/nav-rest.png') });
  // Ground that looks down, as SketchUp draws it, is lit and takes shadows.
  await p.evaluate(() => { AXO.debug.R.max = 9; }); await p.evaluate(`(${site})(3)`); await p.waitForFunction(() => AXO.debug.R.n === 9); await p.screenshot({ path: path.join(__dirname, 'out/nav-site.png') });
  const light = await p.evaluate(() => { const { R } = AXO.debug, c = document.createElement('canvas'); c.width = R.cv.width; c.height = R.cv.height; const x = c.getContext('2d'); x.drawImage(R.cv, 0, 0); let lit = 0, dark = 0; const d = x.getImageData(0, 0, c.width, c.height).data; for (let i = 0; i < d.length; i += 4) d[i] > 205 ? lit++ : d[i] < 175 && dark++; return [lit, dark].map(v => v / d.length * 4); });
  assert(light[0] > .6 && light[1] > .02, `lit and shaded parts ${light}`);
  // Picking a whole tower costs the pointer nothing, and the line around it goes along when the picture turns.
  await p.evaluate(`(${site})(20)`); await idle(); const o = await p.locator('#over').boundingBox(); await p.mouse.click(o.x + o.width / 2, o.y + o.height / 2); assert.equal(await p.evaluate(() => AXO.debug.units()[0].k), 'house');
  const cost = await p.evaluate(() => { const o = document.querySelector('#over'), b = o.getBoundingClientRect(), t = performance.now(); for (let i = 0; i < 100; i++) o.dispatchEvent(new PointerEvent('pointermove', { clientX: b.x + 100 + i, clientY: b.y + 100, bubbles: true })); return (performance.now() - t) / 100; }); assert(cost < 3, `a move of the pointer takes ${cost} ms`);
  await p.evaluate(() => { const { R } = AXO.debug; R.quick = true; R.reset(); }); await p.waitForTimeout(500); await p.screenshot({ path: path.join(__dirname, 'out/nav-tower.png') }); await p.mouse.wheel(0, 100); await p.waitForFunction(() => !AXO.debug.R.quick && AXO.debug.R.n > 3, null, { timeout: 20000 }); await p.screenshot({ path: path.join(__dirname, 'out/nav-tower2.png') });
  assert.deepEqual(errs, []); await b.close(); console.log('nav ok');
})().catch(e => { console.error(e); process.exit(1); });
