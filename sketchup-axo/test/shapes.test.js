// Shapes, and painting a pavement that is a group of its own.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert'), fs = require('fs'), out = path.join(__dirname, 'out');
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1200, height: 760 } }), errs = [];
  p.on('pageerror', e => errs.push(e.message)); await p.goto('file://' + path.join(__dirname, '../dist/demo.html') + '?n=3'); await p.waitForFunction(() => window.AXO && AXO.debug.S);
  const bx = await p.locator('#over').boundingBox(), at = async (x, y, z = .1) => { const q = await p.evaluate(([x, y, z]) => { const { R } = AXO.debug; return R.project(R.toLocal([x * .94 - y * .34, x * .34 + y * .94, z])); }, [x, y, z]); return [q[0] + bx.x, q[1] + bx.y]; };
  const paint = () => p.evaluate(() => AXO.debug.S.schemes[0].paint), shapes = () => p.evaluate(() => AXO.debug.S.schemes[0].items.filter(i => i.kind === 'shape')), tool = n => p.click(`#tools [aria-label="${n}"]`), btn = t => p.click(`#panel button:text-is("${t}")`);
  // One click colours the whole pavement of a block, in either mode; bare ground explains itself.
  await tool('צביעת גוף/משטח'); await p.mouse.click(...await at(52, 23)); assert.equal((await paint())['pave4-4'].t, '#e2553d');
  assert(await p.evaluate(() => { const { R, model, S } = AXO.debug, f = model.faces.map((f, i) => [f, i]).filter(([f]) => model.parts[f.part].key === 'pave4-4'); return f.length && f.every(([f, i]) => R.look(f.part, i, S.schemes[0].paint).t === '#e2553d'); }), 'all of it');
  await btn('קבוצה שלמה'); await btn('לפי ייעוד'); await p.click('[aria-label="בחירת ציבורי"]'); await p.mouse.click(...await at(52, 23)); assert.equal((await paint())['pave4-4'].t, 'pub'); assert.equal((await paint()).proj.t, 'com', 'buildings untouched');
  await p.mouse.click(...await at(80, -60)); assert(/משטח הקרקע/.test(await p.textContent('#note'))); await p.keyboard.press('Escape');
  // A flat shape lines up with what it stands on; then a solid one on a roof.
  await tool('צורות'); assert.equal(await p.locator('.shapes button').count(), 6); await p.click('.shapes [aria-label="משושה"]'); await p.mouse.click(...await at(-40, 3)); let s = await shapes(); assert.equal(s.length, 1); assert.equal(s[0].shape, 'hex'); assert(!s[0].solid && Math.abs(s[0].rot - 19.9) < .3, 'turned with the block ' + s[0].rot);
  await btn('תלת־ממד'); await p.click('.shapes [aria-label="עיגול"]'); await p.mouse.click(...await at(71, -17, 15)); s = await shapes(); assert(s[1].solid && Math.abs(s[1].pts[0][2] - 15) < .1, 'on the roof ' + s[1].pts);
  const size = () => p.evaluate(() => { const { S, R } = AXO.debug, it = S.schemes[0].items.filter(i => i.kind === 'shape').pop(), m = R.marks.children.find(o => o.userData.id === it.id); m.geometry.computeBoundingBox(); const q = m.geometry.boundingBox; return [q.max.x - q.min.x, q.max.y - q.min.y].map(v => Math.round(v * 10) / 10); });
  assert.deepEqual(await size(), [s[1].w, s[1].h]);
  // Every outline in every form builds clean geometry.
  const bad = await p.evaluate(() => { const { S, R } = AXO.debug, it = S.schemes[0].items.filter(i => i.kind === 'shape').pop(), keep = { ...it }, bad = []; for (const shape of ['rect', 'circle', 'tri', 'hex', 'half', 'cross']) for (const top of ['flat', 'point', 'dome', null]) { Object.assign(it, { shape, solid: !!top, top }); R.buildMarks(S); const m = R.marks.children.find(o => o.userData.id === it.id), a = m.geometry.attributes.position, n = m.geometry.attributes.normal; if (!a.count || [...a.array, ...n.array].some(v => !Number.isFinite(v))) bad.push(shape + top); let vol = 0; const d = m.geometry.index; if (top && !d) for (let i = 0; i < a.count; i += 3) { const y = (a.getY(i) + a.getY(i + 1) + a.getY(i + 2)) / 3, ny = n.getY(i); if (y > it.pts[0][2] + it.h * .99 && top === 'flat' && ny < .9) bad.push('cap ' + shape); } } Object.assign(it, keep); R.buildMarks(S); return bad; }); assert.deepEqual(bad, []);
  // Select, edit, colours, transparent and still selectable, delete.
  await p.keyboard.press('Escape'); await p.mouse.click(...await at(71, -17, 15 + s[1].h)); assert.equal(await p.locator('.shapes').count(), 1); await btn('כיפה'); assert.equal((await shapes())[1].top, 'dome');
  await p.locator('[aria-label="צבע המילוי"]').fill('#3366cc'); await p.locator('[aria-label="צבע קו המתאר"]').fill('#cc0000'); s = await shapes(); assert.deepEqual([s[1].fill, s[1].line], ['#3366cc', '#cc0000']); await p.waitForFunction(() => AXO.debug.R.n >= 3); await p.screenshot({ path: out + '/shapes.png' });
  await p.click('[data-none=fill]'); await p.keyboard.press('Escape'); assert.equal(await p.locator('.shapes').count(), 0); await p.mouse.click(...await at(71, -17, 15 + s[1].h * .8)); assert.equal(await p.locator('.shapes').count(), 1, 'see-through shape can be picked');
  await btn('דו־ממד'); assert(!(await shapes())[1].solid); await p.keyboard.press('Delete'); assert.equal((await shapes()).length, 1); await p.click('#undo'); assert.equal((await shapes()).length, 2);
  assert.deepEqual(errs, []); console.log('shapes ok'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
