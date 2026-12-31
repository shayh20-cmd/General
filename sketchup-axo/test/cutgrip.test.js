// The arrow of a section cut stands on the edge of the cut, over what was clicked and in the picture; the cut follows it while it is dragged.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1200, height: 860 } }), errs = []; p.on('pageerror', e => errs.push(e.stack));
  await p.goto('file://' + path.join(process.env.DIST || path.join(__dirname, '../dist'), 'demo.html') + '?flat&n=1'); await p.waitForFunction(() => window.AXO && AXO.debug.S);
  const o = await p.locator('#over').boundingBox(), mid = [o.width / 2, o.height / 2], foot = () => p.evaluate(() => { const f = document.querySelector('.cutfoot'), g = document.querySelector('.cutgrip'); return [+f.getAttribute('cx'), +f.getAttribute('cy'), +g.getAttribute('cx'), +g.getAttribute('cy')]; }), tris = () => p.evaluate(() => AXO.debug.R.m.tris);
  const inside = f => f[0] > 20 && f[0] < o.width - 20 && f[1] > 20 && f[1] < o.height - 20;
  await p.click('#tools [data-t=cut]'); await p.mouse.click(o.x + mid[0], o.y + mid[1]); let f = await foot(); assert(Math.hypot(f[0] - mid[0], f[1] - mid[1]) < 110, 'by the click ' + f);
  // The foot is on the model: just below it there is something of what was cut.
  assert(await p.evaluate(([x, y]) => [3, 8, 14].some(d => AXO.debug.R.hit(x, y + d)), f), 'on the edge');
  const t0 = await tris(); await p.mouse.move(o.x + f[2], o.y + f[3]); await p.mouse.down(); await p.mouse.move(o.x + f[2] - 2, o.y + f[3] - 25, { steps: 4 }); await p.waitForFunction(t => AXO.debug.R.m.tris !== t, t0, { timeout: 8000 }); await p.mouse.up(); assert(inside(await foot()));
  await p.click('#panel button:text-is("אופקי")'); assert(inside(await foot())); assert.equal(await p.locator('.cutplane.patch').count(), 1); await p.click('#panel button:text-is("אנכי")');
  // Close to another corner the arrow comes along with the picture.
  await p.evaluate(() => { const { R } = AXO.debug, c = { ...R.camData }, q = AXO.debug.S.cuts[0], u = R.camData; c.height /= 3; const d = [60 * u.up[1], 0, 0]; c.eye = c.eye.map((v, i) => v + d[i] * 39.37); c.target = c.target.map((v, i) => v + d[i] * 39.37); R.setCamera(c); }); await p.click('#panel .cutrow input'); await p.mouse.move(o.x + 5, o.y + 300); f = await foot(); assert(inside(f), 'in the picture ' + f);
  assert.deepEqual(errs, []); console.log('cutgrip ok'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
