// Editing drawn elements in the browser demo: Esc, grips, adding / moving / removing points, sharp and rounded corners.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert'), fs = require('fs'), out = path.join(__dirname, 'out');
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1360, height: 860 } }), errs = [];
  p.on('pageerror', e => { errs.push(e.message); console.error(e.stack.slice(0, 400)); }); await p.goto('file://' + path.join(__dirname, '../dist/demo.html') + '?n=3'); await p.waitForFunction(() => window.AXO && AXO.debug.S);
  const near = (a, q, d = 3) => Math.hypot(a[0] - q[0], a[1] - q[1]) < d, count = q => p.locator(q).count(), settle = () => p.waitForFunction(() => AXO.debug.R.n >= 3, null, { timeout: 30000 });
  const items = k => p.evaluate(k => { const { S, R } = AXO.debug, o = document.querySelector('#over').getBoundingClientRect(); return S.schemes[2].items.filter(i => i.kind === k).map(i => ({ n: i.pts.length, c: i.pts.map(q => q[3] || 0), z: i.pts.map(q => q[2]), at: i.pts.map(q => { const a = R.project(R.toLocal(q)); return [a[0] + o.x, a[1] + o.y]; }) })); }, k);
  const arrow = async () => (await items('arrow'))[2], box = () => p.locator('#over').boundingBox();
  const drag = async (a, d) => { await p.mouse.move(...a); await p.mouse.down(); await p.mouse.move(a[0] + d[0], a[1] + d[1], { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(450); };
  await p.click('#tabs button:nth-child(3)'); const b0 = await box();
  // Every tool leaves the picture where it was, and Esc goes back to selecting - also in the middle of drawing.
  for (let i = 1; i <= await count('#tools button'); i++) { const t = p.locator(`#tools button:nth-child(${i})`); if (await t.isEnabled()) await t.click(); assert.deepEqual(await box(), b0, 'picture moved with tool ' + i); }
  await p.click('#tools button[aria-label="חץ"]'); await p.mouse.click(700, 300); await p.keyboard.press('Escape'); assert.equal(await p.evaluate(() => document.querySelector('#tools .on, #tools [aria-pressed=true]').getAttribute('aria-label')), 'בחירה'); assert.equal((await items('arrow')).length, 3);
  // Select at the very tip, then add a point with the plus and place it in the same drag.
  let a = await arrow(); const start = a; assert.equal(a.n, 5); await p.mouse.click(...a.at[0]); assert.equal(await count('.grip'), 5); assert.equal(await count('.plus'), 4);
  const m = [(a.at[0][0] + a.at[1][0]) / 2, (a.at[0][1] + a.at[1][1]) / 2]; await drag(m, [15, 45]);
  a = await arrow(); assert.equal(a.n, 6); assert(near(a.at[1], [m[0] + 15, m[1] + 45]), 'new point ' + a.at[1]); assert(near(a.at[0], start.at[0]) && near(a.at[2], start.at[1]), 'other points stay');
  await p.keyboard.press('Control+z'); assert.equal((await arrow()).n, 5, 'one undo step'); assert.equal(await count('.grip'), 5, 'still selected after undo'); await drag(m, [15, 45]);
  // Move a point; its height stays.
  await drag(a.at[1], [-20, 10]); let c = await arrow(); assert(near(c.at[1], [a.at[1][0] - 20, a.at[1][1] + 10])); assert(Math.abs(c.z[1] - a.z[1]) < .01);
  // Sharp and back by double click, then through the panel for one point and for all of them.
  await p.mouse.dblclick(...c.at[1]); assert.equal((await arrow()).c[1], 1); assert.equal(await count('rect.grip'), 1); await settle(); await p.screenshot({ path: out + '/edit.png' });
  await p.waitForTimeout(450); await p.mouse.dblclick(...c.at[1]); assert.equal((await arrow()).c[1], 2);
  await p.click('button:text-is("חדה")'); assert.equal((await arrow()).c[1], 1); await p.click('button:text-is("חדות")'); assert.deepEqual((await arrow()).c.slice(1, 5), [1, 1, 1, 1]); await p.click('button:text-is("מעוגלות")'); assert.deepEqual((await arrow()).c.slice(1, 5), [2, 2, 2, 2]);
  // Remove: right click, Delete on the chosen point. The arrow itself stays, and never drops below two points.
  await p.mouse.click(...c.at[1], { button: 'right' }); assert.equal((await arrow()).n, 5);
  for (let i = 0; i < 5; i++) { a = await arrow(); await p.waitForTimeout(450); await p.mouse.click(...a.at[1]); await p.keyboard.press('Delete'); } assert.equal((await arrow()).n, 2);
  // Esc lets go of the point, then of the arrow. Dragging the body moves all of it.
  await p.keyboard.press('Escape'); assert.equal(await count('.grip.on'), 0); assert.equal(await count('.grip'), 2); await p.keyboard.press('Escape'); assert.equal(await count('.grip'), 0);
  a = (await items('arrow'))[0]; const q = [a.at[0][0] * .8 + a.at[1][0] * .2, a.at[0][1] * .8 + a.at[1][1] * .2]; await drag(q, [30, -25]); c = (await items('arrow'))[0]; assert(near(c.at[0], [a.at[0][0] + 30, a.at[0][1] - 25]) && near(c.at[1], [a.at[1][0] + 30, a.at[1][1] - 25]), 'whole arrow moves');
  await p.keyboard.press('Delete'); assert.equal((await items('arrow')).length, 2);
  // Files from earlier versions, where one switch made the whole arrow straight.
  await p.evaluate(() => { const { S, R } = AXO.debug; S.schemes[2].items.find(i => i.kind === 'arrow').straight = true; R.buildMarks ? R.buildMarks(S, 2) : 0; });
  // Icon colours: fill and outline apart, either one transparent; the sign never disappears.
  const pin = () => p.evaluate(() => AXO.debug.S.schemes[2].items.find(i => i.kind === 'pin')), tex = () => p.evaluate(() => { const c = AXO.debug.R.marks.children.find(o => o.isSprite).material.map.image, x = c.getContext('2d'), at = (a, b) => [...x.getImageData(a, b, 1, 1).data]; return { fill: at(128, 30), ring: at(128, 15), sign: at(128, 125) }; });
  { const at = await p.evaluate(() => { const { S, R } = AXO.debug, o = document.querySelector('#over').getBoundingClientRect(), it = S.schemes[2].items.find(i => i.kind === 'pin'), e = R.extent(it); return [(e[0] + e[2]) / 2 + o.x, e[1] + 14 + o.y]; }); await p.mouse.click(...at); }
  const grp = n => p.locator(`#panel [role=group][aria-label="${n}"]`); await grp('מילוי').locator('input[type=color]').fill('#ffee00'); await grp('קו מתאר').locator('input[type=color]').fill('#aa0011');
  let k = await tex(); assert.deepEqual([k.fill.slice(0, 3), k.ring.slice(0, 3), k.sign.slice(0, 3)], [[255, 238, 0], [170, 0, 17], [170, 0, 17]]); await grp('מילוי').locator('input[type=checkbox]').check(); k = await tex(); assert.equal(k.fill[3], 0); assert.equal(k.sign[3], 255); await settle(); await p.screenshot({ path: out + '/pin.png' });
  await grp('קו מתאר').locator('input[type=checkbox]').check(); k = await tex(); assert.equal(k.ring[3], 0); assert.equal(k.sign[3], 255); await grp('מילוי').locator('input[type=checkbox]').uncheck(); k = await tex(); assert.deepEqual(k.fill, [255, 238, 0, 255], 'colour kept'); assert.equal((await pin()).noLine, true); await p.keyboard.press('Escape');
  // Order: an area brought over an arrow covers it, step by step and all the way; undo, disabled ends and picking follow.
  await p.evaluate(() => { const { S, R } = AXO.debug, sc = S.schemes[2], a = sc.items.find(i => i.kind === 'arrow' && !i.vertical), [p, q] = [a.pts[0], a.pts[a.pts.length - 1]], m = [0, 1, 2].map(k => (p[k] + q[k]) / 2); delete a.straight;
    const mk = (id, type, d) => ({ id, kind: 'area', type, pts: [[-d, -d], [d, -d], [d, d], [-d, d]].map(v => [m[0] + v[0], m[1] + v[1], m[2]]) });
    const h = { ...a, id: 'A', pts: [[m[0] - 40, m[1], m[2] + 60], [m[0] + 40, m[1], m[2] + 60]] }; m[2] += 60; sc.items = [h, mk('X', S.fillTypes[0].id, 12), mk('Y', S.fillTypes[1].id, 12), { id: 'T', kind: 'scatter', what: 'tree', h: 12, gap: 5, color: '#4d8a7d', pts: [[m[0] - 9, m[1], m[2]], [m[0] + 9, m[1], m[2]]] }]; R.buildMarks(S); window.M = m; });
  const order = () => p.evaluate(() => [...AXO.debug.S.schemes[2].items].sort((a, b) => a.z - b.z).map(i => i.id).join(''));
  const pix = async (dx, dy) => { await p.waitForTimeout(60); await settle(); return p.evaluate(([dx, dy]) => { const { R } = AXO.debug, c = document.createElement('canvas'); c.width = R.cv.width; c.height = R.cv.height; const x = c.getContext('2d'); x.drawImage(R.cv, 0, 0); const q = R.project(R.toLocal([M[0] + dx, M[1] + dy, M[2]])), k = c.width / R.W; return [...x.getImageData(q[0] * k, q[1] * k, 1, 1).data.slice(0, 3)]; }, [dx, dy]); };
  const spot = await p.evaluate(() => { const { R } = AXO.debug, o = document.querySelector('#over').getBoundingClientRect(), q = R.project(R.toLocal([M[0] - 30, M[1], M[2]])); return [q[0] + o.x, q[1] + o.y]; }), far = (a, b) => Math.max(...a.map((v, i) => Math.abs(v - b[i]))), btn = h => p.locator(`[data-order=${h}]`);
  await pix(0, 0); assert.equal(await order(), 'XYAT', 'areas under arrows under trees'); await p.mouse.click(...spot); assert.equal(await count('[data-order]'), 4);
  const over = await pix(-11, 0); await p.screenshot({ path: out + '/order-1.png' });
  await btn('down').click(); assert.equal(await order(), 'XAYT'); const under = await pix(-11, 0); assert(far(over, under) > 30, 'area covers the arrow ' + over + ' / ' + under);
  await btn('back').click(); assert.equal(await order(), 'AXYT'); assert(await btn('back').isDisabled() && await btn('down').isDisabled()); await p.keyboard.press('Control+z'); assert.equal(await order(), 'XAYT');
  await btn('up').click(); assert.equal(await order(), 'XYAT');
  await p.keyboard.press('Control+Shift+BracketRight'); assert.equal(await order(), 'XYTA'); assert(await btn('front').isDisabled()); await p.waitForTimeout(100); await settle(); await p.screenshot({ path: out + '/order-2.png' });
  assert.deepEqual(errs, []); console.log('edit ok'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
