// The right button: copy, cut, paste to the same place, delete. A right drag still turns the view.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert'), fs = require('fs'), out = path.join(__dirname, 'out');
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1200, height: 760 } }), errs = [];
  p.on('pageerror', e => errs.push(e.message)); await p.goto('file://' + path.join(__dirname, '../dist/demo.html') + '?n=2'); await p.waitForFunction(() => window.AXO && AXO.debug.S);
  const bx = await p.locator('#over').boundingBox(), cars = i => p.evaluate(i => AXO.debug.S.schemes[i].items.filter(q => q.icon === 'car').map(q => ({ id: q.id, pts: q.pts, color: q.color })), i), tab = n => p.click(`#tabs button:nth-child(${n})`), menu = () => p.locator('#menu button span').allTextContents(), act = t => p.click(`#menu button:has(span:text-is("${t}"))`);
  // The head of the pin, above its point.
  const spot = async () => { const q = await p.evaluate(() => { const { R, S } = AXO.debug, it = S.schemes[2].items.find(q => q.icon === 'car'), [x, y] = R.project(R.toLocal(it.pts[0])); for (let d = 0; d < 120; d += 3) if (R.markAt(x, y - d, S.schemes[2].items) === it.id && R.markAt(x, y - d - 6, S.schemes[2].items) === it.id) return [x, y - d - 3]; }); return [q[0] + bx.x, q[1] + bx.y]; };
  const right = (x, y) => p.mouse.click(x, y, { button: 'right' }), empty = [bx.x + 12, bx.y + 12];
  await right(...empty); assert.equal(await p.locator('#menu').count(), 0, 'nothing to offer'); await tab(3); const at = await spot(), [src] = await cars(2);
  await right(...at); assert.deepEqual(await menu(), ['העתקה', 'גזירה', 'מחיקה']); assert.equal(await p.locator('h2:text-is("אייקון נבחר")').count(), 1); await p.screenshot({ path: out + '/menu.png' });
  await p.keyboard.press('Escape'); assert.equal(await p.locator('#menu').count(), 0); assert.equal(await p.locator('h2:text-is("אייקון נבחר")').count(), 1, 'still selected');
  // Copy, then paste elsewhere: the place is that of the source, not of the pointer.
  await right(...at); await act('העתקה'); await tab(1); await right(...empty); assert.deepEqual(await menu(), ['הדבקה']); await act('הדבקה'); const [made] = await cars(0); assert.deepEqual([made.pts, made.color], [src.pts, src.color]); assert.notEqual(made.id, src.id);
  // Cut takes it out and paste puts it back, in another view too; undo returns it.
  await tab(3); await right(...at); assert.deepEqual(await menu(), ['העתקה', 'גזירה', 'הדבקה', 'מחיקה']); await act('גזירה'); assert.equal((await cars(2)).length, 0); await tab(4); await right(...empty); await act('הדבקה'); assert.deepEqual((await cars(3))[0].pts, src.pts); await p.click('#undo'); assert.equal((await cars(3)).length, 0); await p.click('#undo'); assert.equal((await cars(2)).length, 1);
  // Keyboard: Ctrl+X and Ctrl+V; arrows and Enter inside the menu; Delete.
  await tab(3); await p.mouse.click(...at); await p.keyboard.press('Control+x'); assert.equal((await cars(2)).length, 0); await p.keyboard.press('Control+v'); assert.deepEqual((await cars(2))[0].pts, src.pts);
  await right(...at); await p.keyboard.press('ArrowUp'); await p.keyboard.press('Enter'); assert.equal((await cars(2)).length, 0); await p.keyboard.press('Control+v');
  // The same by the icons of the panel, above those of the order.
  await p.mouse.click(...at); const y = async s => (await p.locator(s).boundingBox()).y; assert(await y('[data-clip=copy]') < await y('[data-order=front]')); await p.click('[data-clip=copy]'); await p.screenshot({ path: out + '/clip.png' }); await p.click('[data-clip=cut]'); assert.equal((await cars(2)).length, 0); await p.keyboard.press('Control+v'); assert.equal((await cars(2)).length, 1); await p.click('[data-clip=paste]'); assert.equal((await cars(2)).length, 2); await p.click('#undo');
  // With another tool in hand the element is picked first. A click outside closes the menu; near the edge it stays inside the window.
  await p.click('#tools [data-t=paint]'); await right(...at); assert.equal(await p.getAttribute('#tools [data-t=select]', 'aria-pressed'), 'true'); await p.click('header', { position: { x: 500, y: 10 } }); assert.equal(await p.locator('#menu').count(), 0);
  await right(bx.x + 20, bx.y + bx.height - 3); const m = await p.locator('#menu').boundingBox(); assert(m.x >= 0 && m.y + m.height <= 760); await p.keyboard.press('Escape');
  // A right drag turns the view and opens nothing. While drawing, the right button ends the shape.
  const eye = () => p.evaluate(() => AXO.debug.R.camData.eye[0]), e0 = await eye(); await p.mouse.move(...at); await p.mouse.down({ button: 'right' }); await p.mouse.move(at[0] + 80, at[1] + 10, { steps: 4 }); await p.mouse.up({ button: 'right' }); await p.waitForTimeout(100); assert.notEqual(await eye(), e0); assert.equal(await p.locator('#menu').count(), 0);
  await tab(1); const n = () => p.evaluate(() => AXO.debug.S.schemes[0].items.length), n0 = await n(); await p.click('#tools [data-t=area]'); for (const [x, y] of [[300, 200], [400, 200], [400, 300]]) await p.mouse.click(bx.x + x, bx.y + y); await right(bx.x + 300, bx.y + 300); assert.equal(await n(), n0 + 1); assert.equal(await p.locator('#menu').count(), 0);
  assert.deepEqual(errs, []); await b.close(); console.log('menu ok');
})().catch(e => { console.error(e); process.exit(1); });
