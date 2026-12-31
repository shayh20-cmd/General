// Texts and icons keep one size on the page; switched on, they grow with the model as one comes closer. Switching does not move anything.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert'), fs = require('fs'), out = path.join(__dirname, 'out');
(async () => {
  fs.mkdirSync(out, { recursive: true }); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1200, height: 860 } }), errs = []; p.on('pageerror', e => errs.push(e.stack));
  await p.goto('file://' + path.join(process.env.DIST || path.join(__dirname, '../dist'), 'demo.html') + '?flat&n=2'); await p.waitForFunction(() => window.AXO && AXO.debug.S);
  await p.evaluate(() => { const { S } = AXO.debug, w = (x, y, z) => [x * .94 - y * .34, x * .34 + y * .94, z], t = { kind: 'text', text: 'רחוב', size: 3, color: '#222222', n: [0, 0, 1] };
    S.schemes[0].items = [{ ...t, id: 'lie', pts: [w(-60, -30, 0), w(-40, -30, 0)] }, { ...t, id: 'up', up: true, pts: [w(-60, 0, 0), w(-40, 0, 0)] }, { ...t, id: 'stand', stand: true, pts: [w(-50, 30, 0)] }, { id: 'pin', kind: 'pin', icon: 'person', color: '#2f7f9e', pts: [w(-20, 20, 0)] }]; AXO.useState(JSON.stringify(S)); });
  const ids = ['lie', 'up', 'stand', 'pin'], item = id => p.evaluate(id => AXO.debug.S.schemes[0].items.find(i => i.id === id), id), size = id => p.evaluate(id => { const { S, R } = AXO.debug, e = R.extent(S.schemes[0].items.find(i => i.id === id)); return e[2] - e[0]; }, id), sizes = async () => { const l = []; for (const i of ids) l.push(await size(i)); return l; };
  const near = (a, b, e, why) => assert(Math.abs(a / b - 1) < e, `${why}: ${a} is not ${b}`), zoom = k => p.evaluate(k => { const { R } = AXO.debug, c = { ...R.camData }; if (c.persp) { c.eye = c.eye.map((v, i) => c.target[i] + (v - c.target[i]) / k); } else c.height /= k; R.setCamera(c); R.buildMarks(AXO.debug.S); }, k);
  const spot = id => p.evaluate(id => { const { S, R } = AXO.debug, e = R.extent(S.schemes[0].items.find(i => i.id === id)), o = document.querySelector('#over').getBoundingClientRect(); return [o.x + (e[0] + e[2]) / 2, o.y + (id === 'pin' ? e[1] + (e[2] - e[0]) / 2 : (e[1] + e[3]) / 2)]; }, id);
  const pick = async id => { await p.keyboard.press('Escape'); await p.mouse.click(...await spot(id)); assert.deepEqual(await p.evaluate(() => AXO.debug.chosen()), [id]); }, box = () => p.locator('#panel label:has-text("הגודל משתנה עם הזום") input');
  const a = await sizes(); await zoom(2); let q = await sizes(); ids.forEach((id, i) => near(q[i], a[i], .02, id + ' keeps its size')); await zoom(.5);
  for (const id of ids) { await pick(id); assert.equal(await box().isChecked(), false, 'off at first'); await box().check(); } q = await sizes(); ids.forEach((id, i) => near(q[i], a[i], .01, id + ' does not jump'));
  await zoom(1.6); q = await sizes(); ids.forEach((id, i) => near(q[i], a[i] * 1.6, .02, id + ' grows')); await p.waitForTimeout(200); await p.screenshot({ path: out + '/zoom.png' }); await pick('pin'); await pick('stand');
  await box().uncheck(); near(await size('stand'), a[2] * 1.6, .02, 'the size of the moment stays'); assert(!('fix' in await item('stand'))); await p.click('#undo'); assert((await item('stand')).fix > 0);
  await zoom(1 / 3.2); q = await sizes(); near(q[3], a[3] / 2, .02, 'small from afar'); await pick('pin');
  // The next one is made as the tool says, and the choice is kept in the file.
  await p.click('#tools [data-t=pin]'); await box().check(); const o = await p.locator('#over').boundingBox(); await p.mouse.click(o.x + o.width / 2, o.y + o.height / 2); const last = () => p.evaluate(() => AXO.debug.S.schemes[0].items[4]); assert((await last()).fix > 0); await p.evaluate(() => AXO.useState(JSON.stringify(AXO.debug.S))); assert((await last()).fix > 0);
  // Perspective: the size at its own depth.
  await p.keyboard.press('Escape'); await p.click('#persp'); await p.waitForTimeout(700); await p.evaluate(() => AXO.debug.R.buildMarks(AXO.debug.S)); q = await sizes(); await zoom(1.3); const z = await sizes(); ids.forEach((id, i) => assert(z[i] > q[i] * 1.12, id + ' in perspective ' + z[i] / q[i]));
  assert.deepEqual(errs, []); console.log('zoom ok'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
