// The groups of the model as a tree in the layers tab, as in the Outliner: opening, search, picking, and hiding in one view only.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert'), fs = require('fs'), out = path.join(__dirname, 'out');
(async () => {
  fs.mkdirSync(out, { recursive: true }); const DIST = process.env.DIST || path.join(__dirname, '../dist');
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1200, height: 860 } }), errs = []; p.on('pageerror', e => errs.push(e.stack));
  await p.goto('file://' + DIST + '/demo.html?flat&n=2'); await p.waitForFunction(() => window.AXO && AXO.debug.S);
  const S = (f, a) => p.evaluate(f, a), names = () => p.locator('.groups .pick').allTextContents(), caret = n => p.click(`.groups .caret[aria-label="פתיחת ${n}"]`), eye = n => p.click(`.groups .eye[aria-label="הצגת ${n}"]`), pick = (n, o) => p.click(`.groups .pick:text-is("${n}")`, o);
  const seen = () => S(() => { const { R, model } = AXO.debug, q = new Set(); R.info.forEach((f, i) => { if (f.mode !== 'h') q.add(model.parts[model.faces[i].part].key); }); return [...q].filter(k => k.startsWith('proj')).sort().join(); }), paint = i => S(i => JSON.stringify(AXO.debug.S.schemes[i].paint), i), units = () => S(() => AXO.debug.units().map(u => u.k).join());
  await p.click('[data-tab=layers]'); await p.click('button:text-is("קבוצות")'); const top = await names(); assert(top.some(n => /^הפרויקט$/.test(n)) && top.some(n => /^קבוצה \d+$/.test(n)), top.join());
  const all = await seen(), before = [await paint(0), await paint(1)];
  // Down the tree, hide one group and then the whole; the one stays hidden when the whole comes back, and one alone can show inside a hidden whole.
  await caret('הפרויקט'); assert((await names()).includes('המגדל')); await eye('המגדל'); assert.equal(await seen(), all.split(',').filter(k => k !== 'proj/tower').join());
  await eye('הפרויקט'); assert.equal(await seen(), ''); await eye('הפרויקט'); assert.equal(await seen(), all.split(',').filter(k => k !== 'proj/tower').join()); await eye('המגדל'); assert.equal(await seen(), all); assert.equal(await paint(0), before[0], 'nothing is left behind');
  await eye('הפרויקט'); await eye('המגדל'); assert.equal(await seen(), 'proj/tower'); assert.equal(await paint(1), before[1], 'other views are not touched');
  await p.click('#tabs .card:nth-child(2)'); assert.equal(await seen(), all); await p.click('#tabs .card:nth-child(1)'); await p.click('button:text-is("הצגת כל הקבוצות")'); assert.equal(await seen(), all);
  // A name picks in the picture and the tree stays; Shift adds. What is picked in the picture opens its branch.
  await pick('המגדל'); assert.equal(await units(), 'proj/tower'); assert.equal(await p.locator('.groups .pick[aria-pressed=true]').textContent(), 'המגדל'); await pick('בניין צד', { modifiers: ['Shift'] }); assert.equal(await units(), 'proj/tower,proj/side'); await pick('המגדל', { modifiers: ['Shift'] }); assert.equal(await units(), 'proj/side');
  await caret('הפרויקט'); await p.click('[data-tab=edit]'); await p.click('[data-tab=layers]'); assert(!(await names()).includes('המגדל'), 'a branch that was closed stays closed');
  // Many things of one name are one row, with the first of them when it is opened.
  const fold = (await names()).find(n => /^קבוצה \d+$/.test(n)), many = +fold.match(/\d+/)[0]; await p.locator('.groups .pick', { hasText: fold }).click(); assert.equal((await names()).filter(n => /^קבוצה \d+$/.test(n)).length, 61); await p.click('.groups .more'); assert.equal((await names()).filter(n => /^קבוצה \d+$/.test(n)).length, 121); assert(many > 200);
  const n0 = await S(() => AXO.debug.R.info.filter(q => q.mode !== 'h').length); await p.locator('.groups .eye[aria-label="הצגת קבוצה"]').click(); assert(await S(() => AXO.debug.R.info.filter(q => q.mode !== 'h').length) < n0 / 2); await p.click('#undo'); assert.equal(await S(() => AXO.debug.R.info.filter(q => q.mode !== 'h').length), n0);
  // By name.
  await p.fill('.find-group', 'מגדל'); assert.deepEqual(await names(), ['המגדל · הפרויקט']); await p.locator('.groups .pick').click(); assert.equal(await units(), 'proj/tower'); await p.fill('.find-group', 'אין כזה'); assert(/אין קבוצה/.test(await p.textContent('.groups'))); await p.fill('.find-group', '');
  // The designs of a site: the eye chooses which one the view shows.
  await p.click('#alts'); await p.click('[data-tab=layers]'); await eye('חצר פתוחה'); const alt = () => S(() => { const { R, model } = AXO.debug, q = new Set(); R.info.forEach((f, i) => { if (f.mode !== 'h') q.add(model.parts[model.faces[i].part].key.split('/')[0]); }); return ['proj', 'altb', 'altc'].filter(k => q.has(k)).join(); }); assert.equal(await alt(), 'altb');
  await p.waitForTimeout(300); await p.screenshot({ path: out + '/groups.png' }); assert.deepEqual(errs, []); console.log('groups ok'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
