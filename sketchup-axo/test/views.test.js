// Every view can keep its own angle; views are renamed and deleted in the tree.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert'), fs = require('fs'), { execFileSync } = require('child_process'), out = path.join(__dirname, 'out');
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1200, height: 860 } }), errs = [];
  p.on('pageerror', e => errs.push(e.message)); await p.goto('file://' + path.join(__dirname, '../dist/demo.html') + '?flat&n=6'); await p.waitForFunction(() => window.AXO && AXO.debug.S);
  const S = (f, a) => p.evaluate(f, a), tab = i => p.click(`#tabs button:nth-child(${i})`), cam = () => S(() => { const c = AXO.debug.R.camData; return [...c.eye, ...c.target, c.persp ? -c.fov : c.height].map(v => Math.round(v)); }), box = await p.locator('#over').boundingBox();
  const turn = async (dx, dy) => { await p.mouse.move(box.x + 300, box.y + 300); await p.mouse.down({ button: 'right' }); await p.mouse.move(box.x + 300 + dx, box.y + 300 + dy, { steps: 4 }); await p.mouse.up({ button: 'right' }); await p.waitForTimeout(150); };
  const near = (a, b) => a.every((v, i) => Math.abs(v - b[i]) <= 3), state = async () => (await drift()) ? 'שונתה' : (await S(() => AXO.debug.S.schemes[AXO.debug.S.cur].cam)) ? 'שמורה' : 'משותפת', drift = () => p.locator('#cam-save').isVisible();
  const home = await cam(); await p.click('[data-tab=layers]'); assert.equal(await state(), 'משותפת');
  if (process.argv[2] !== 'names') { // two parts, run side by side: angles, names
  // The camera bar: the name of the view; turning offers to save; the name turns back. Leaving a view without saving drops the turn.
  const bar = () => p.locator('#cam-view span').last().textContent(), pick = async t => { await p.click('#cam-more'); await p.click(`#menu button:has(span:text-is("${t}"))`); };
  assert.equal(await bar(), 'מצב קיים'); assert.equal(await drift(), false); await turn(60, 0); assert(!near(await cam(), home)); assert.equal(await drift(), true); assert.equal(await state(), 'שונתה'); { const q = await p.locator('#cam-save').boundingBox(), c = await p.locator('#cam-view').boundingBox(); assert(Math.abs(q.x - c.x - c.width) < 8 && q.width < 50, 'an icon beside the camera'); await p.hover('#cam-save'); await p.waitForTimeout(100); await p.screenshot({ path: out + '/save.png' }); } await p.click('#cam-view'); assert(near(await cam(), home)); assert.equal(await drift(), false);
  await turn(60, 0); await tab(2); assert(near(await cam(), home)); assert.equal(await bar(), 'פרוגרמה');
  // Set for all the views that have none of their own.
  await turn(60, 0); const shared = await cam(); await pick('שמירה כזווית המשותפת'); assert.equal(await drift(), false); await tab(1); assert(near(await cam(), shared)); await tab(2);
  // Keep one for this view, turn away, come back, update.
  assert.equal(await p.locator('#panel [aria-label="זווית"]').count(), 0, 'only in the bar'); await turn(100, 60); await p.click('#cam-save'); const own = await cam(); assert.equal(await state(), 'שמורה'); assert.equal(await drift(), false);
  await tab(1); const free = await cam(); assert(near(free, shared), 'others keep the shared angle'); await tab(2); assert(near(await cam(), own), 'its own angle returns');
  // The list shows another angle without changing what is saved, until it is saved.
  await p.click('#cam-more'); await p.waitForFunction(() => AXO.debug.R.n >= 6); await p.screenshot({ path: out + '/camera.png' }); assert.deepEqual(await p.locator('#menu span').allTextContents(), ['הזווית המשותפת', 'פרוגרמה']); await p.click('#cam-more'); assert.equal(await p.locator('#menu').count(), 0);
  await pick('הזווית המשותפת'); assert(near(await cam(), free)); assert.equal(await drift(), true); await p.click('#cam-view'); assert(near(await cam(), own));
  await tab(1); await pick('פרוגרמה'); assert(near(await cam(), own)); await p.click('#cam-save'); await tab(2); await tab(1); assert(near(await cam(), own)); await p.click('#undo'); assert(near(await cam(), free));
  await tab(2); await turn(40, 0); assert.equal(await drift(), true); assert.equal(await state(), 'שונתה'); await p.waitForFunction(() => AXO.debug.R.n >= 6); await p.screenshot({ path: out + '/angle.png' }); await p.click('#cam-view'); assert(near(await cam(), own)); assert.equal(await drift(), false);
  await turn(40, 0); const own2 = await cam(); await p.click('#cam-save'); assert.equal(await drift(), false); await tab(1); await tab(2); assert(near(await cam(), own2)); await p.click('#undo'); assert(near(await cam(), own), 'undo turns back'); assert.equal(await drift(), false);
  // Turning goes on from the saved angle, not from the last one of the mouse.
  await turn(4, 0); const c = await cam(); assert(c.every((v, i) => Math.abs(v - own[i]) < 1500), 'no jump ' + c + ' / ' + own); await p.click('#cam-view');
  // Copy to another view; perspective is part of the angle.
  await p.click('#persp'); await p.waitForTimeout(150); await p.click('#cam-save'); const persp = await cam(); assert(persp[6] < 0); await tab(3); assert(near(await cam(), free)); assert.equal(await p.getAttribute('#persp', 'aria-pressed'), 'false'); await pick('פרוגרמה'); await p.click('#cam-save'); assert(near(await cam(), persp)); assert.equal(await p.getAttribute('#persp', 'aria-pressed'), 'true');
  // Export takes every view from its own angle, at one size, and leaves the screen as it was.
  await S(() => { const R = AXO.debug.R, was = R.buildMarks.bind(R); window.used = []; R.buildMarks = s => { used.push([s.cur, R.camData.persp]); was(s); }; document.querySelector('#size').value = '1920'; R.samples = 3; }); const sizes = await S(async () => { const l = await AXO.debug.exportPng(true); return l.map(s => { const u = atob(s.slice(0, 40)); return u.charCodeAt(18) * 256 + u.charCodeAt(19) + 'x' + (u.charCodeAt(22) * 256 + u.charCodeAt(23)); }); });
  assert.equal(new Set(sizes).size, 1, sizes.join()); assert.deepEqual((await S(() => used)).slice(0, 4), [[0, false], [1, true], [2, true], [3, false]]); assert(near(await cam(), persp)); await p.keyboard.press('Escape');
  // It survives a reload, and can go back to the shared one.
  await p.waitForTimeout(400); await p.reload(); await p.waitForFunction(() => window.AXO && AXO.debug.S && AXO.debug.R.n); assert(near(await cam(), persp)); await pick('הזווית המשותפת'); await p.click('#cam-save'); assert(near(await cam(), free), 'the shared angle is kept too'); assert.equal(await state(), 'משותפת');
  } else {
  // Reading the model again leaves the angle alone, saved or not yet.
  await turn(60, 0); await p.click('#cam-save'); const mine = await cam(), sync = async () => { await p.click('#refresh'); await p.waitForTimeout(400); }; await sync(); assert(near(await cam(), mine)); assert.equal(await drift(), false); await turn(30, 0); const now = await cam(); await sync(); assert(near(await cam(), now)); assert.equal(await drift(), true); await p.click('#undo'); await tab(3);
  // Rename: Enter keeps, Esc drops, an empty name is ignored. The tab follows.
  assert.equal(await p.locator('#panel h2:text-is("סכימה")').count(), 0); const name = i => p.locator(`#tabs button:nth-child(${i})`).textContent(), pen = n => p.click(`.act[aria-label="שינוי השם של ${n}"]`);
  await pen('פרוגרמה'); await p.fill('.rename', 'שימושים'); await p.keyboard.press('Enter'); await p.waitForTimeout(50); assert.equal(await name(2), 'שימושים'); await pen('שימושים'); await p.fill('.rename', 'לא'); await p.keyboard.press('Escape'); await p.waitForTimeout(50); assert.equal(await name(2), 'שימושים'); await pen('שימושים'); await p.fill('.rename', '  '); await p.keyboard.press('Enter'); assert.equal(await name(2), 'שימושים'); assert.equal(await S(() => AXO.debug.S.cur), 2, 'stayed in place');
  // New and duplicate, from the panel: the new one opens, the copy stands next to its source with its content.
  { const names = () => S(() => AXO.debug.S.schemes.map(s => s.name)), at = () => S(() => AXO.debug.S.cur), before = await names(), part = t => p.click(`#strip button:has(span:text-is("${t}"))`); await p.screenshot({ path: out + '/views.png' });
  await part('שכפול מבט'); assert.deepEqual(await names(), [...before.slice(0, 3), before[2] + ' (עותק)', before[3]]); assert.equal(await at(), 3); assert(await S(() => { const [a, b] = AXO.debug.S.schemes.slice(2); return a.items.length === b.items.length && a.items[0].id !== b.items[0].id && JSON.stringify(a.paint) === JSON.stringify(b.paint); }));
  await part('מבט חדש'); assert.equal((await names()).length, 6); assert.equal(await at(), 5); assert.equal(await S(() => AXO.debug.S.schemes[5].items.length), 0); await p.click('#undo'); await p.click('#undo'); assert.deepEqual(await names(), before); await tab(3); }
  // Delete asks first; another view, then the current one; undo brings back.
  const n = () => S(() => AXO.debug.S.schemes.length), bin = t => p.click(`.act[aria-label="מחיקת ${t}"]`);
  await bin('שימושים'); assert(/למחוק את המבט "שימושים"/.test(await p.textContent('#sure'))); await p.screenshot({ path: out + '/sure.png' }); await p.keyboard.press('Enter'); assert.equal(await n(), 4, 'the safe button is first'); await bin('שימושים'); await p.keyboard.press('Escape'); assert.equal(await n(), 4);
  await bin('שימושים'); await p.click('#sure button[value=yes]'); await p.waitForFunction(() => AXO.debug.S.schemes.length === 3); assert.equal(await S(() => AXO.debug.S.schemes[AXO.debug.S.cur].name), 'תנועה'); await bin('תנועה'); await p.click('#sure button[value=yes]'); await p.waitForFunction(() => AXO.debug.S.schemes.length === 2); await p.click('#undo'); await p.click('#undo'); assert.equal(await n(), 4); assert.equal(await name(2), 'שימושים');
  // Copy in one view, paste in another: a new element with the same points and look, selected; the layer shows; undo takes it out.
  await S(() => sketchup.refresh_view()); await p.waitForTimeout(200); await tab(3); await p.click('.view.on [aria-label="פתיחת אייקונים"]'); await p.click('.view.on .pick:text-is("רכב")'); await p.keyboard.press('Control+c'); assert(/הועתק/.test(await p.textContent('#note')));
  await tab(4); await p.click('[data-tab=layers]'); await p.locator('.view.on .layer[aria-label="אייקונים"]').click(); await p.keyboard.press('Control+v'); const two = await S(() => { const f = i => AXO.debug.S.schemes[i].items.filter(q => q.icon === 'car').pop(); return [f(2), f(3)]; }); assert(two[1] && two[0].id !== two[1].id); assert.deepEqual([two[1].pts, two[1].color], [two[0].pts, two[0].color]); assert.equal(await p.locator('h2:text-is("אייקון נבחר")').count(), 1); await p.click('[data-tab=layers]'); assert.equal(await p.locator('.view.on .layer[aria-label="אייקונים"]').getAttribute('aria-pressed'), 'true'); await p.click('[data-tab=edit]');
  const pins = () => S(() => AXO.debug.S.schemes[AXO.debug.S.cur].items.filter(q => q.kind === 'pin').length), k = await pins(); await p.click('#undo'); assert.equal(await pins(), k - 1); await tab(1); await p.locator('#panel button', { hasText: 'באותו מיקום' }).click(); assert.equal(await pins(), 1); await p.click('[data-clip=paste]'); assert(/מעל אותו אלמנט/.test(await p.textContent('#note'))); assert.equal(await pins(), 2);
  // Ctrl+V inside a text field stays with the field.
  await p.click('[data-tab=layers]'); await p.click('.act[aria-label="שינוי השם של מצב קיים"]'); await p.keyboard.press('Control+v'); assert.equal(await pins(), 2); await p.keyboard.press('Escape');
  }
  assert.deepEqual(errs, []); await b.close();
  // The plugin turns the SketchUp window to a saved angle and reads the same one back.
  for (const c of [{ eye: [100, -200, 300], target: [10, 20, 30], up: [0, 0, 1], persp: true, fov: 28 }, { eye: [100, -200, 300], target: [10, 20, 30], up: [0, 0, 1], persp: false, height: 4000 }]) {
    const sent = JSON.parse(execFileSync('ruby', [path.join(__dirname, 'bridge.rb'), 'turn', 'x', JSON.stringify(c)])), d = JSON.parse(sent.filter(s => /chunk/.test(s)).map(s => JSON.parse('[' + s.match(/\((.*)\)/s)[1] + ']')[0]).join(''));
    assert.deepEqual([d.eye.map(Math.round), d.target.map(Math.round), d.persp], [c.eye, c.target, c.persp]); assert(Math.abs(c.persp ? d.fov - c.fov : d.height - c.height) < .01, JSON.stringify(d));
  }
  console.log('views ok ' + (process.argv[2] || 'angles'));
})().catch(e => { console.error(e); process.exit(1); });
