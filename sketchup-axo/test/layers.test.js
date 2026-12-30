// Layers per diagram, the icon library with a letter and an added file, and the line where walls meet the ground.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert'), fs = require('fs'), { execFileSync } = require('child_process'), out = path.join(__dirname, 'out');
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1200, height: 860 } }), errs = [];
  p.on('pageerror', e => errs.push(e.message)); const url = 'file://' + path.join(__dirname, '../dist/demo.html') + '?flat&n=6'; await p.goto(url); await p.waitForFunction(() => window.AXO && AXO.debug.S);
  const bx = await p.locator('#over').boundingBox(), at = async (x, y, z = .1) => { const q = await p.evaluate(([x, y, z]) => { const { R } = AXO.debug; return R.project(R.toLocal([x * .94 - y * .34, x * .34 + y * .94, z])); }, [x, y, z]); return [q[0] + bx.x, q[1] + bx.y]; };
  const layer = n => p.locator(`.view.on .layer[aria-label="${n}"]`), tab = i => p.click(`#tabs button:nth-child(${i})`), S = f => p.evaluate(f);
  const shown = () => S(() => { const { R, model } = AXO.debug, q = {}; R.info.forEach((f, i) => { if (f.mode !== 'h') { const k = model.parts[model.faces[i].part].key.replace(/[\d/-].*/, ''); q[k] = 1; } }); return Object.keys(q).sort().join(); });
  // Walls end in a line on the pavement.
  assert(await S(() => { const P = AXO.debug.model.parts.find(q => q.key === 'b0'), y = P.y0; let n = 0; for (let i = 0; i < P.edges.length; i += 6) if (Math.abs(P.edges[i + 1] - y) < 1e-3 && Math.abs(P.edges[i + 4] - y) < 1e-3) n++; return n >= 4; }), 'bottom edges');
  // Hiding a layer of the model touches this diagram only, and comes back after a reload.
  await tab(3); await p.click('[data-tab=layers]'); assert.equal(await p.locator('.layer[aria-pressed]').count(), 5 + 5); assert.equal(await shown(), 'b,park,pave,proj,roads');
  await layer('בניינים קיימים').click(); assert.equal(await shown(), 'park,pave,proj,roads'); const e = await S(() => AXO.debug.R.base.children.filter(o => o.isLineSegments2)[0].geometry.attributes.instanceStart.count); assert(e < 1000, 'its edges go too ' + e);
  assert(!await S(() => { const { R } = AXO.debug, h = R.hit(...R.project(R.toLocal([-200 * .94, -200 * .34, 5]))); return h && /^b/.test(AXO.debug.model.parts[h.part].key); }), 'cannot be clicked');
  await tab(1); assert.equal(await shown(), 'b,park,pave,proj,roads'); await tab(3); assert.equal(await shown(), 'park,pave,proj,roads');
  // Drawn elements: gone from the picture, the legend and the pointer; a new one brings its layer back.
  const drawnIds = () => S(() => new Set(AXO.debug.R.marks.children.map(o => o.userData.id).filter(Boolean)).size), ink = () => S(() => { const c = document.querySelector('#legend'); return c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some(v => v); });
  const n0 = await drawnIds(); assert(await ink()); await layer('חצים').click(); assert.equal(await drawnIds(), n0 - 3); assert(!await ink(), 'legend follows');
  await layer('עצים').click(); await p.waitForFunction(() => AXO.debug.R.n >= 6); await p.screenshot({ path: out + '/layers.png' });
  await p.click('#tools [aria-label="חץ אנכי"]'); await p.mouse.click(...await at(-40, 3)); const q = await at(-40, 3); await p.mouse.click(q[0], q[1] - 90); assert(/הוצגה מחדש/.test(await p.textContent('#note'))); await p.click('[data-tab=layers]'); assert.equal(await layer('חצים').getAttribute('aria-pressed'), 'true');
  await p.waitForTimeout(400); await p.reload(); await p.waitForFunction(() => window.AXO && AXO.debug.S); await tab(3); await p.click('[data-tab=layers]'); assert.equal(await shown(), 'park,pave,proj,roads'); assert.equal(await layer('עצים').getAttribute('aria-pressed'), 'false');
  await p.click('button:text-is("החלה על כל המבטים")'); await tab(1); assert.equal(await shown(), 'park,pave,proj,roads'); await p.click('button:text-is("הצגת הכול")'); assert.equal(await shown(), 'b,park,pave,proj,roads'); await tab(3); assert.equal(await shown(), 'park,pave,proj,roads'); await p.click('button:text-is("הצגת הכול")');
  // The tree: open icons to single ones, hide one of them, copy it to another view, move between views.
  const pins = i => p.evaluate(i => AXO.debug.S.schemes[i].items.filter(q => q.kind === 'pin').map(q => !!q.off), i), sprites = () => S(() => AXO.debug.R.marks.children.filter(o => o.isSprite).length);
  assert.equal(await p.locator('.view').count(), 4); await p.click('.view.on [aria-label="פתיחת אייקונים"]'); assert.deepEqual(await p.locator('.one .pick').allTextContents(), ['אדם', 'רכב']); assert.equal(await sprites(), 2);
  await p.click('[aria-label="הצגת אדם"]'); assert.deepEqual(await pins(2), [true, false]); assert.equal(await sprites(), 1); assert.equal(await layer('אייקונים').locator('small').textContent(), '1 מתוך 2');
  await p.click('.pick:text-is("רכב")'); await p.click('[data-tab=edit]'); assert.equal(await p.locator('h2:text-is("אייקון נבחר")').count(), 1); await p.selectOption('[aria-label="העתקה למבט"]', { label: 'פרוגרמה' }); assert.equal((await pins(1)).length, 1); assert.equal((await pins(2)).length, 2);
  await p.click('[data-tab=layers]'); await p.click('.view [aria-label="פתיחת פרוגרמה"]'); assert.equal(await p.locator('.view .layer[aria-label="אייקונים"]').count(), 2, 'two views side by side'); await p.locator('.view').nth(1).locator('.layer[aria-label="כבישים"]').click(); assert(await S(() => AXO.debug.S.cur === 2 && AXO.debug.S.schemes[1].hide['m:כבישים']), 'changed without moving there');
  await p.waitForFunction(() => AXO.debug.R.n >= 6); await p.screenshot({ path: out + '/tree.png' });
  await p.click('.view .name:text-is("פרוגרמה")'); assert.equal(await S(() => AXO.debug.S.cur), 1); assert.equal(await shown(), 'park,pave,proj'); assert.equal(await sprites(), 1); await tab(3); await p.click('button:text-is("הצגת הכול")'); assert.equal(await sprites(), 2);
  await p.click('[data-tab=edit]'); assert.equal(await p.locator('.layer').count(), 0);
  // Icons: each one draws something of its own; a letter; a file, tinted when it has one colour, kept after a reload.
  await p.click('#tools [aria-label="אייקון"]'); const pics = () => p.$$eval('.icons canvas', l => l.map(c => c.toDataURL())); let l = await pics(); assert.equal(l.length, 15); assert.equal(new Set(l).size, 15);
  let i = 0; for (const n of ['אוטובוס', 'רכבת', 'אופניים', 'עלה', 'בניין', 'אופנוע', 'כוכב', 'כסף', 'אות']) { await p.click(`.icons [aria-label="${n}"]`); if (n === 'אות') { await p.fill('.row input[type=text]', 'B2'); await p.locator('.row input[type=text]').blur(); } await p.mouse.click(...await at(-74 + i % 5 * 17, 22 - Math.floor(i / 5) * 32)); i++; }
  assert.equal(await S(() => AXO.debug.S.schemes[2].items.filter(i => i.kind === 'pin').pop().letter), 'B2');
  fs.writeFileSync(out + '/one.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M4 4h16v16H4z M9 9v6h6V9z" fill-rule="evenodd"/></svg>');
  await p.setInputFiles('.icons input[type=file]', out + '/one.svg'); await p.waitForFunction(() => AXO.debug.S.icons.length === 1); assert.equal(await S(() => AXO.debug.S.icons[0].tint), true); assert.equal(await p.locator('.icons canvas').count(), 16); await p.mouse.click(...await at(3, -45));
  const jpg = await S(() => { const c = document.createElement('canvas'); c.width = 300; c.height = 200; const x = c.getContext('2d'); x.fillStyle = '#e03030'; x.fillRect(0, 0, 150, 200); x.fillStyle = '#3060e0'; x.fillRect(150, 0, 150, 200); return c.toDataURL('image/jpeg').split(',')[1]; }); fs.writeFileSync(out + '/two.jpg', Buffer.from(jpg, 'base64'));
  await p.setInputFiles('.icons input[type=file]', out + '/two.jpg'); await p.waitForFunction(() => AXO.debug.S.icons.length === 2); assert.equal(await S(() => AXO.debug.S.icons[1].tint), false); assert((await S(() => JSON.stringify(AXO.debug.S.icons).length)) < 60000, 'small enough for the SKP');
  fs.writeFileSync(out + '/bad.png', 'no'); await p.setInputFiles('.icons input[type=file]', out + '/bad.png'); await p.waitForFunction(() => /לא הצלחתי/.test(document.querySelector('#note').textContent));
  l = await pics(); assert.equal(new Set(l).size, 17); await p.waitForTimeout(400); await p.reload(); await p.waitForFunction(() => window.AXO && AXO.debug.S); await tab(3); await p.click('#tools [aria-label="אייקון"]'); await p.waitForFunction(n => new Set([...document.querySelectorAll('.icons canvas')].map(c => c.toDataURL())).size === n, 17);
  await p.waitForFunction(() => AXO.debug.R.n >= 6); await p.screenshot({ path: out + '/icons.png' });
  assert.deepEqual(errs, []); console.log('layers ok'); await b.close();
  // The plugin reports the layers of groups, nested groups and loose edges, and nothing that is switched off.
  const sent = JSON.parse(execFileSync('ruby', [path.join(__dirname, 'bridge.rb'), 'send'], { maxBuffer: 1e9 })), d = JSON.parse(sent.filter(s => /chunk/.test(s)).map(s => JSON.parse('[' + s.match(/\((.*)\)/s)[1] + ']')[0]).join(''));
  assert.deepEqual([...d.layers].sort(), ['גג', 'מגדל', 'מגרש', 'קווי עזר'].sort()); assert(d.inst.some(i => i.l.length === 2), 'nested'); assert(d.defs.every(q => q.fl.length === q.fp.length && q.el.length === Buffer.from(q.e, 'base64').length / 24)); console.log('plugin layers ok');
})().catch(e => { console.error(e); process.exit(1); });
