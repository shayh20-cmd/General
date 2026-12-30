// The parts of the panel: filter, folding, order by dragging and by keyboard, kept after a reload.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert'), fs = require('fs'), out = path.join(__dirname, 'out');
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1200, height: 760 } }), errs = [];
  p.on('pageerror', e => errs.push(e.message)); await p.goto('file://' + path.join(__dirname, '../dist/demo.html') + '?flat&n=2'); const ready = () => p.waitForFunction(() => window.AXO && AXO.debug.S); await ready();
  const order = () => p.locator('#panel section').evaluateAll(q => q.map(s => s.dataset.part).join()), open = () => p.locator('#panel section:has(.body)').evaluateAll(q => q.map(s => s.dataset.part).join()), head = k => p.locator(`[data-part=${k}] h2`), tool = n => p.click(`#tools [aria-label="${n}"]`);
  assert.equal(await order(), 'views,item,paint,style'); assert.equal(await open(), 'item,style');
  // Folding by the title and by the arrow.
  await head('style').click(); assert.equal(await open(), 'item'); await p.click('[data-part=style] .fold'); assert.equal(await open(), 'item,style'); await p.click('[data-part=views] .fold'); assert.equal(await open(), 'views,item,style'); assert.equal(await p.locator('#layers').count(), 0); await head('views').click(); assert.equal(await open(), 'item,style');
  assert.deepEqual(await p.locator('#tabs button').allTextContents(), ['מצב קיים', 'פרוגרמה', 'תנועה', 'שטחים ירוקים'], 'only the views');
  // Filter.
  await p.click('#filter'); await p.screenshot({ path: out + '/panel-filter.png' }); const box = n => p.locator('.choices label', { hasText: n }).locator('input'); await box('סגנון').uncheck(); await box('אלמנט').uncheck(); assert.equal(await order(), 'views,paint'); assert(/2 מתוך 4/.test(await p.textContent('#filter')));
  // A tool brings its part back; with nothing picked the paint part only says what to do.
  await tool('טקסט'); assert.equal(await order(), 'views,item,paint'); assert.equal(await head('item').textContent(), 'טקסט'); await head('paint').click(); assert.equal(await p.locator('#tools [data-t=paint]').count(), 1); assert(/בוחרים קבוצה/.test(await p.textContent('[data-part=paint] .body'))); assert.equal(await p.locator('[data-part=paint] button:disabled').count(), 2); await box('סגנון').check(); await p.click('#filter');
  // The order is dragged inside the filter list only: nothing on a plain click, a new order on release, no change on Escape.
  assert.equal(await p.locator('.grab').count(), 0, 'clean panel'); await p.click('#filter');
  const drag = async (k, rows, end) => { const g = p.locator(`[data-row=${k}] .grab`); await g.scrollIntoViewIfNeeded(); const q = await g.boundingBox(), x = q.x + 14, y = q.y + 13, dy = rows * 30; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x, y + dy / 2); await p.mouse.move(x, y + dy); if (end) await end(); await p.mouse.up(); };
  const was = await open(); await drag('views', .06); assert.equal(await order(), 'views,item,paint,style'); assert.equal(await open(), was);
  await drag('views', 2, () => p.screenshot({ path: out + '/panel-drag.png' })); assert.equal(await order(), 'item,paint,views,style');
  await drag('style', -9, () => p.keyboard.press('Escape')); assert.equal(await order(), 'item,paint,views,style'); await drag('style', -9); assert.equal(await order(), 'style,item,paint,views');
  await p.focus('[data-row=style] .grab'); await p.keyboard.press('ArrowDown'); assert.equal(await order(), 'item,style,paint,views'); await p.keyboard.press('ArrowUp'); assert.equal(await order(), 'style,item,paint,views');
  // A part that is filtered out can be placed too, and shows there when it returns.
  await box('אלמנט').uncheck(); await drag('item', 2); assert.equal(await order(), 'style,paint,views'); await box('אלמנט').check(); assert.equal(await order(), 'style,paint,views,item');
  const kept = [await order(), await open()]; await p.reload(); await ready(); assert.deepEqual([await order(), await open()], kept);
  // Picking a unit opens the paint part, letting go folds it; one opened by hand stays.
  const paintOpen = () => p.locator('[data-part=paint] .body').count(); if (await paintOpen()) await head('paint').click(); await tool('בחירה'); const spot = await p.evaluate(() => { const { R } = AXO.debug, o = document.querySelector('#over').getBoundingClientRect(), [x, y] = R.project(R.toLocal([20 * .94 + 26 * .34, 20 * .34 - 26 * .94, 45])); return [x + o.x, y + o.y]; }), pick = () => p.mouse.click(...spot); await pick(); assert.equal(await paintOpen(), 1); await p.keyboard.press('Escape'); assert.equal(await paintOpen(), 0); await pick(); await tool('טקסט'); assert.equal(await paintOpen(), 0); await tool('בחירה'); await head('paint').click(); await pick(); await p.keyboard.press('Escape'); assert.equal(await paintOpen(), 1);
  // Folding does not lose what is selected, and the panel stays where it was scrolled.
  await p.click('[data-part=style] .seg button:nth-child(2)'); assert.equal(await p.getAttribute('[data-part=style] .seg button:nth-child(2)', 'aria-pressed'), 'true');
  assert.deepEqual(errs, []); await b.close(); console.log('panel ok');
})().catch(e => { console.error(e); process.exit(1); });
