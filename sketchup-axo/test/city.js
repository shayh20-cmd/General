// The browser demo: checks that it works, and saves a picture of every scheme.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert'), fs = require('fs'), out = path.join(__dirname, 'out');
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), errs = [], part = process.argv[2] || 'use', n = process.argv[3] || 12; // parts: look, use, size
  const open = async (c, size) => { const p = await c.newPage(); await p.setViewportSize(size); p.on('pageerror', e => errs.push(e.message)); await p.goto('file://' + path.join(__dirname, '../dist/demo.html') + '?n=' + n); await p.waitForFunction(() => AXO.debug.S); return p; };
  if (part !== 'size') {
  const c = await b.newContext(), p = await open(c, { width: 1360, height: 860 }), settle = () => p.waitForFunction(() => AXO.debug.R.n >= AXO.debug.R.max, null, { timeout: 90000 }), S = () => p.evaluate(() => JSON.parse(JSON.stringify(AXO.debug.S)));
  if (part === 'look') for (const [i, t] of ['מצב קיים', 'פרוגרמה', 'תנועה', 'שטחים ירוקים'].entries()) { await p.click(`#tabs button:text-is("${t}")`); await settle(); await p.screenshot({ path: `${out}/demo-${i + 1}.png` }); }
  else {
  assert.equal(await p.evaluate(() => { const { R, model, S } = AXO.debug; return model.faces.filter((f, i) => R.look(f.part, i, S.schemes[3].paint).t === 'grn').length; }), 5, 'painted faces found');
  // The model changes and the painting stays.
  const top = () => p.evaluate(() => AXO.debug.model.max[1]); const h = await top(); await p.click('#refresh'); await p.waitForFunction(h => AXO.debug.model.max[1] > h + 10, h); assert(!/לא נמצאו/.test(await p.textContent('#note')), 'nothing lost');
  // Line settings live behind the line icon; the sketchy bar bends the strokes, repeatably, and off means straight again.
  assert.equal(await p.locator('label:has-text("עובי קווים")').count(), 0); await p.click('#lines'); assert.equal(await p.locator('.lines .row').count(), 3);
  const strokes = () => p.evaluate(() => AXO.debug.R.base.children.filter(o => o.isLineSegments2).map(o => { const g = o.geometry.attributes.instanceStart; let h = 0; for (let i = 0; i < g.count; i += 7) h += g.getX(i) * (i % 13 + 1); return [g.count, Math.round(h)]; }));
  const bar = p.locator('.lines label:has-text("סקיצתי") input'), s0 = await strokes(); await bar.fill('0.5'); const s1 = await strokes(); assert(s1[0][0] >= s0[0][0] * 3 && s1.length === s0.length + 1, 'bent ' + s0 + ' / ' + s1); await bar.fill('0.8'); assert.notDeepEqual(await strokes(), s1); await bar.fill('0.5'); assert.deepEqual(await strokes(), s1); await bar.fill('0'); assert.deepEqual(await strokes(), s0); await p.click('#lines'); assert.equal(await p.locator('.lines').count(), 0);
  // The model's own colours sit with the colour of the volumes.
  assert.equal(await p.locator('label:has-text("צבעים מקוריים")').count(), 0); await p.click('#solids'); await p.locator('.lines label:has-text("צבעים מקוריים") input').check(); assert.equal(await p.evaluate(() => AXO.debug.S.style.materials), true); await p.screenshot({ path: out + '/solids.png', clip: { x: 1050, y: 300, width: 310, height: 520 } }); await p.locator('.lines label:has-text("צבעים מקוריים") input').uncheck(); await p.click('#solids');
  // Background: ground, and a bar that fades the edges without rendering again.
  assert.equal(await p.locator('label:has-text("משטח קרקע")').count(), 0); await p.click('#ground'); assert.equal(await p.locator('.lines label:has-text("משטח קרקע")').count(), 1); await settle();
  const edge = p.locator('.lines label:has-text("דהייה בשוליים") input'), spots = () => p.evaluate(() => { const { R } = AXO.debug, c = document.createElement('canvas'), w = c.width = R.cv.width, h = c.height = R.cv.height; R.present(); const x = c.getContext('2d'); x.drawImage(R.cv, 0, 0); return [[.02, .02], [.15, .5], [.5, .5]].map(q => x.getImageData(w * q[0] | 0, h * q[1] | 0, 1, 1).data[0]); });
  const e0 = await spots(), left = await p.evaluate(() => AXO.debug.R.n); await edge.fill('0.5'); assert.equal(await p.evaluate(() => AXO.debug.R.n), left, 'not rendered again'); const e5 = await spots(); await edge.fill('1'); const e1 = await spots(); await p.screenshot({ path: out + '/fade.png' }); assert(e0[0] < 250 && e5[0] === 255 && e5[1] === e0[1] && e1[1] > 250 && e1[2] === e0[2], 'fade ' + [e0, e5, e1].join(' / ')); await edge.fill('0'); assert.deepEqual(await spots(), e0); await p.click('#ground');
  // Painting with a plain colour, or with a type; only types reach the legend.
  { await p.click('#tools [aria-label="צביעת גוף/משטח"]'); await p.locator('[aria-label="בחירת צבע"]').fill('#12ab34');
    const spot = await p.evaluate(() => { const { R, model } = AXO.debug, o = document.querySelector('#over').getBoundingClientRect(); for (let y = R.H * .75; y < R.H * .95; y += 6) for (let x = 60; x < R.W * .5; x += 6) { const h = R.hit(x, y); if (h && !model.parts[h.part].key.startsWith('proj') && model.parts[h.part].y1 - model.parts[h.part].y0 > 8) return [x + o.x, y + o.y]; } });
    const kinds = () => p.evaluate(() => Object.values(AXO.debug.S.schemes[0].paint).map(q => q.t)), k0 = await kinds(); await p.mouse.click(...spot); assert.deepEqual((await kinds()).filter(t => !k0.includes(t)), ['#12ab34']);
    assert.equal(await p.evaluate(() => { const { R, model, S } = AXO.debug; return model.faces.some((f, i) => R.look(f.part, i, S.schemes[0].paint).t === '#12ab34'); }), true);
    await p.click('#tools [aria-label="צביעת פוליגון"]'); assert.equal(await p.locator('.chip').count(), 1); await p.click('#tools [aria-label="צביעת גוף/משטח"]'); await settle(); await p.screenshot({ path: out + '/plain.png' });
    await p.click('button:text-is("לפי ייעוד")'); assert(await p.locator('.type').count() > 4); await p.mouse.click(...spot); assert(!(await kinds()).includes('#12ab34'), 'type replaces the colour'); await p.click('#undo'); await p.click('#undo'); assert.deepEqual(await kinds(), k0); await p.keyboard.press('Escape'); }
  // A road just above the ground stays visible in a small window too.
  await p.click('#refresh'); await p.setViewportSize({ width: 700, height: 600 }); await settle();
  const road = await p.evaluate(() => { const { R } = AXO.debug, c = document.createElement('canvas'); c.width = R.cv.width; c.height = R.cv.height; const x = c.getContext('2d'); x.drawImage(R.cv, 0, 0); let dark = 0, n = 0; for (let t = -60; t <= 60; t += 4) { const [a, b] = [89, t], q = R.project(R.toLocal([a * .94 - b * .34, a * .34 + b * .94, .05])); if (x.getImageData(q[0], q[1], 1, 1).data[0] < 150) dark++; n++; } return dark / n; });
  assert(road > .6, 'road visible: ' + road); await p.setViewportSize({ width: 1360, height: 860 }); await p.waitForTimeout(300);
  // Right drag turns, wheel zooms, view resets.
  const cam = () => p.evaluate(() => AXO.debug.R.camData), box = await p.locator('#over').boundingBox(), x = box.x + 300, y = box.y + 300, c0 = await cam();
  await p.mouse.move(x, y); await p.mouse.down({ button: 'right' }); await p.mouse.move(x + 90, y + 30, { steps: 4 }); await p.mouse.up({ button: 'right' }); await p.mouse.wheel(0, 300); await p.waitForTimeout(300); const c1 = await cam(); assert(Math.abs(c1.eye[0] - c0.eye[0]) > 100 && c1.height > c0.height);
  await p.click('#view'); await p.waitForTimeout(300); assert.equal((await cam()).height, c0.height); await p.click('#persp'); await p.waitForTimeout(300); assert((await cam()).persp); await p.click('#persp');
  // Work survives a reload; the export opens on the page.
  await p.fill('#panel input[type=text]', 'בדיקה'); await p.keyboard.press('Tab'); await p.waitForFunction(() => (localStorage.getItem('axo-demo-v1') || '').includes('בדיקה'), null, { timeout: 8000 }); await p.reload(); await p.waitForFunction(() => AXO.debug.S); assert.equal((await S()).schemes[0].name, 'בדיקה');
  await p.selectOption('#size', '1920'); await p.click('#one'); await p.waitForSelector('#preview[open] img', { timeout: 60000 }); await p.click('#preview button'); await p.click('#restart'); assert.equal((await S()).schemes[0].name, 'מצב קיים');
  }
  } else for (const [w, k] of [[720, 'pane'], [390, 'phone']]) { const q = await open(await b.newContext(), { width: w, height: 800 }); await q.waitForTimeout(2500); assert(await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no sideways scroll at ' + w); await q.screenshot({ path: `${out}/demo-${k}.png` }); await q.close(); }
  assert.deepEqual(errs, []); console.log('demo ok:', part); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
