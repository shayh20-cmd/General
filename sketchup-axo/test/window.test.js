// The diagrams in a window of their own: the page in a browser, connected to the real Ruby code.
const { chromium } = require('playwright'), assert = require('assert'), path = require('path'), { spawn } = require('child_process'), readline = require('readline');
const serve = async (...file) => {
  const c = spawn('ruby', [path.join(__dirname, 'serve.rb'), ...file], { stdio: ['pipe', 'pipe', 'inherit'] }), rows = readline.createInterface({ input: c.stdout }), got = [], wait = []; rows.on('line', l => wait.length ? wait.shift()(l) : got.push(l));
  const next = () => got.length ? Promise.resolve(got.shift()) : new Promise(r => wait.push(r)); return { url: await next(), say: async s => { c.stdin.write(s + '\n'); return next(); }, stop: () => new Promise(r => { c.on('exit', r); c.stdin.end(); }) };
};
const T0 = Date.now(), step = n => process.env.STEPS && console.log(((Date.now() - T0) / 1000).toFixed(1), n);
(async () => {
  let s = await serve(); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'], env: { ...process.env, LC_ALL: 'C.UTF-8' } }), ctx = await b.newContext({ viewport: { width: 1100, height: 700 }, acceptDownloads: true }), errs = [];
  await ctx.addInitScript(() => { window.showSaveFilePicker = window.showDirectoryPicker = undefined; }); // these open a native window
  const open = async url => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); await p.goto(url); await p.waitForFunction(() => window.AXO && AXO.debug.S); return p; };
  const saved = async (f, why) => { for (let i = 0; i < 60; i++) { const t = await s.say('state'); if (t && f(JSON.parse(t))) return; await new Promise(r => setTimeout(r, 100)); } assert.fail(why); }, bar = p => p.textContent('#link'), shown = (p, t) => p.waitForFunction(t => !document.querySelector('#link').hidden && document.querySelector('#link').textContent.includes(t), t);
  step('launched'); const p = await open(s.url), tris = () => p.evaluate(() => AXO.debug.model.tris), eye = () => p.evaluate(() => AXO.debug.R.camData.eye.join());
  assert(await tris() > 0); assert(await p.isHidden('#link')); step('loaded'); await p.click('#film-mode'); step('film'); await p.click('#still-mode');

  step('open');
  // Another site, or anyone without the secret part of the address, gets nothing.
  const at = new URL(s.url), code = async (u, o) => (await fetch(u, o)).status; assert.equal(await code(at.origin + '/'), 403); assert.equal(await code(s.url), 200); assert.equal(await code(s.url + 'main.rb'), 404); assert.equal(await code(s.url + '../../main.rb'), 403);
  assert.equal(await code(s.url + 'call/ready?c=x', { method: 'POST', body: '' }), 403); assert.equal(await code(s.url + 'call/ready?c=x', { method: 'POST', body: '', headers: { Origin: 'http://evil.example' } }), 403); assert.equal(await code(s.url.replace('127.0.0.1', 'localhost')).catch(() => 403), 403);

  step('access');
  // Turning, then reading the model again: the new building is there, the angle and the diagrams stay.
  const box = await p.locator('#over').boundingBox(), c = [box.x + box.width / 2, box.y + box.height / 2]; await p.mouse.move(...c); await p.mouse.down({ button: 'right' }); await p.mouse.move(c[0] + 120, c[1] + 40, { steps: 6 }); await p.mouse.up({ button: 'right' }); await p.waitForTimeout(300);
  await p.evaluate(() => { AXO.debug.S.schemes[0].name = 'מהחלון'; }); await p.click('#tabs button'); const e0 = await eye(), n0 = await tris(); await s.say('grow'); await p.click('#refresh'); await p.waitForFunction(n => AXO.debug.model.tris > n, n0); assert.equal(await eye(), e0); assert.equal(await p.evaluate(() => AXO.debug.S.schemes[0].name), 'מהחלון');
  const add = async n => { await p.evaluate(n => { AXO.debug.S.schemes[0].name = n; AXO.useState(JSON.stringify(AXO.debug.S)); }, n); };
  await add('נשמר'); await saved(q => q.schemes[0].name === 'נשמר', 'saved in the model');

  step('refresh');
  // The picture is saved by the browser.
  await p.evaluate(() => { AXO.debug.R.samples = 6; }); await p.click('#out-open'); await p.selectOption('#size', '1920'); const [d] = await Promise.all([p.waitForEvent('download', { timeout: 25000 }), p.click('#one')]).catch(async e => { console.log(await p.textContent('#note'), '|', await p.textContent('#busy'), await p.evaluate(() => AXO.debug.R.n)); throw e; }); assert(d.suggestedFilename().endsWith('.png'), d.suggestedFilename()); assert(require('fs').statSync(await d.path()).size > 20000);

  step('export');
  // Only one window writes. The other says so.
  const p2 = await open(s.url); assert.equal(await p2.evaluate(() => AXO.debug.S.schemes[0].name), 'נשמר'); step('second open'); await shown(p, 'בחלון אחר'); await add('אסור'); await p.waitForTimeout(500); await saved(q => q.schemes[0].name === 'נשמר', 'an old window does not write'); await p2.close(); step('second done');
  await Promise.all([p.waitForNavigation(), p.click('#link button')]); await p.waitForFunction(() => window.AXO && AXO.debug.S); step('back'); await s.say('other'); await shown(p, 'קובץ אחר'); await Promise.all([p.waitForNavigation(), p.click('#link button')]); await p.waitForFunction(() => window.AXO && AXO.debug.S); assert(await p.isHidden('#link'));

  step('save');
  // Saving the SKP file: the last change is in it. A file without a place asks for one, and the answer reaches the page.
  const kept = async () => JSON.parse(await s.say('opened'))[1]; await add('לשמירה'); await p.keyboard.press('Control+s'); await p.waitForFunction(() => /נשמר בקובץ/.test(document.querySelector('#note').textContent)); assert.equal(await kept(), 1); assert.equal(JSON.parse(await s.say('state')).schemes[0].name, 'לשמירה');
  const home = await s.say('path'); await s.say('unsaved'); await s.say('pick cancel'); await p.click('#save'); await p.waitForFunction(() => /השמירה בוטלה/.test(document.querySelector('#note').textContent), null, { timeout: 8000 }); assert.equal(await kept(), 1); await s.say('pick yes'); await p.click('#save'); await p.waitForFunction(() => /נשמר בקובץ/.test(document.querySelector('#note').textContent), null, { timeout: 8000 }); assert.equal(await kept(), 2); assert.equal(await s.say('path'), 'C:/עבודה/נשמר.skp');
  // The diagrams in a file of their own, and back; another file is refused.
  { const f = require('path').join(__dirname, 'out/work.json'); await p.click('#save-more'); const [w] = await Promise.all([p.waitForEvent('download', { timeout: 10000 }), p.click('#menu button:nth-child(1)')]); assert(/^סכימות.*\.json$/.test(w.suggestedFilename())); await w.saveAs(f); const q = JSON.parse(require('fs').readFileSync(f, 'utf8')); assert.equal(q.state.schemes[0].name, 'לשמירה');
    const load = async x => { await p.click('#save-more'); const [c] = await Promise.all([p.waitForEvent('filechooser'), p.click('#menu button:nth-child(2)')]); await c.setFiles(x); }; await add('אחר'); await load(f); await p.waitForFunction(() => AXO.debug.S.schemes[0].name === 'לשמירה'); await p.click('#note button'); assert.equal(await p.evaluate(() => AXO.debug.S.schemes[0].name), 'אחר');
    await load(require('path').join(__dirname, '../package.json')); await p.waitForFunction(() => /לא קובץ סכימות/.test(document.querySelector('#note').textContent)); }

  step('another file');
  // Another file from here: a cancelled choice or question leaves all as it was; a yes saves first, and the page moves over by itself.
  const opened = async () => JSON.parse(await s.say('opened')), press = async w => { await s.say('pick ' + w); await p.click('#open'); await p.waitForTimeout(700); };
  await press('cancel'); assert.deepEqual((await opened())[0], []); await press('stay'); { const o = await opened(); assert.deepEqual([o[0], o[1]], [[], 2]); assert(/לשמור את/.test(o[2])); } assert(await p.isHidden('#link'));
  await add('לפני המעבר'); await s.say('pick yes'); await Promise.all([p.waitForNavigation({ timeout: 15000 }), p.click('#open')]); await p.waitForFunction(() => window.AXO && AXO.debug.S); { const o = await opened(); assert.equal(o[0].length, 1); assert.equal(o[1], 3); } assert(await p.isHidden('#link')); assert.notEqual(await p.evaluate(() => AXO.debug.S.schemes[0].name), 'לפני המעבר', 'the other file has its own diagrams'); assert(await p.textContent('#file'));

  step('one window');
  // SketchUp closes: work goes on, and the next window offers what was not saved.
  await s.stop(); await shown(p, 'אין חיבור'); await p.screenshot({ path: path.join(__dirname, 'out/window-off.png') }); await add('בלי חיבור'); await p.waitForTimeout(500); await p.click('#refresh'); await p.waitForFunction(() => /אין חיבור/.test(document.querySelector('#note').textContent) && document.querySelector('#busy').hidden); await p.close();
  s = await serve('C:/עבודה/חדש.skp'); const p3 = await ctx.newPage(); let asked = ''; p3.on('dialog', q => { asked = q.message(); q.accept(); }); await p3.goto(s.url); await p3.waitForFunction(() => window.AXO && AXO.debug.S && AXO.debug.S.schemes[0].name === 'בלי חיבור'); assert(/לשחזר/.test(asked)); await saved(q => q.schemes[0].name === 'בלי חיבור', 'recovered');
  assert.deepEqual(errs, []); await b.close(); await s.stop(); console.log('window ok');
})().catch(e => { console.error(e); process.exit(1); });
