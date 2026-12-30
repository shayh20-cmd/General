// The page in Chromium 64, the browser inside SketchUp 2019 to 2021.0. Not part of run.sh: it needs that browser (snapshot 520842) and puppeteer@1.0.0.
//   OLD=<folder with chrome-linux/ and node_modules/> node test/old.js [plugin|still|film|mp4]
const path = require('path'), assert = require('assert'), fs = require('fs'), OLD = process.env.OLD, out = path.join(__dirname, 'out'), part = process.argv[2] || 'still'; const puppeteer = require(OLD + '/node_modules/puppeteer');
(async () => {
  fs.mkdirSync(out, { recursive: true }); const b = await puppeteer.launch({ executablePath: OLD + '/chrome-linux/chrome', args: ['--no-sandbox', '--use-gl=swiftshader', '--ignore-gpu-blacklist'] }), p = await b.newPage(), errs = []; await p.setViewport({ width: 1340, height: 820 });
  p.on('pageerror', e => errs.push(String(e.message).slice(0, 600))); p.on('console', m => ['error', 'warning'].includes(m.type()) && errs.push(m.text().slice(0, 1200))); const shot = n => p.screenshot({ path: `${out}/old-${n}.png` }), wait = (f, ...a) => p.waitForFunction(f, { timeout: 40000 }, ...a);
  if (part === 'plugin') { // the page of the plugin, with what the real Ruby code sends
    const sent = JSON.parse(require('child_process').execFileSync('ruby', [path.join(__dirname, 'bridge.rb'), 'send'], { maxBuffer: 1 << 28 }).toString());
    await p.evaluateOnNewDocument(() => { window.calls = []; window.sketchup = new Proxy({}, { get: (_, n) => (...a) => { calls.push(n); const o = a[a.length - 1]; if (o && o.onCompleted) setTimeout(o.onCompleted, 0); } }); });
    await p.goto('file://' + path.join(__dirname, '../plugin/axo_diagrams/ui/index.html') + '?n=12'); await wait(() => calls.includes('ready')).catch(e => { console.log(errs); throw e; }); for (const c of sent) await p.evaluate(c); await wait(() => AXO.debug.S && AXO.debug.R.n >= AXO.debug.R.max); await shot('plugin');
    await p.click('#film-mode'); await wait(() => document.querySelector('.step') && document.querySelector('#busy').hidden); assert.deepEqual(errs, []); console.log('old ok plugin'); return b.close();
  }
  await p.goto('file://' + path.join(__dirname, '../dist/demo.html') + '?flat&n=' + (part === 'still' ? 12 : 3)); try { await wait(() => window.AXO && AXO.debug.S && AXO.debug.R.n >= AXO.debug.R.max); } catch (e) { console.log(errs); throw e; }
  if (part === 'still') {
    for (let i = 0; i < 4; i++) { await p.evaluate(i => document.querySelectorAll('#tabs button')[i].click(), i); await new Promise(r => setTimeout(r, 300)); await wait(() => AXO.debug.R.n >= AXO.debug.R.max); await shot('view' + (i + 1)); }
    await p.evaluate(() => { const { S, R } = AXO.debug, q = S.schemes[0]; document.querySelector('#tabs button').click(); q.paint.proj = { t: '#e2893d', m: 'x', a: .5, o: { c: '#1f2a33', w: 4, d: 'dashed' } }; q.items.push({ id: 'z1', kind: 'shape', shape: 'circle', w: 30, d: 30, fill: 'tx:hatch:#2f5f8f:#ffffff:4', line: '#d2232a', lw: 3, dash: 'dashed', a: .8, n: [0, 0, 1], pts: [[-60, 5, .1]], z: 99 }); R.buildBase(S); R.buildMarks(S); }); await wait(() => AXO.debug.R.n >= AXO.debug.R.max); await shot('paint');
    await p.evaluate(() => { document.querySelector('#tools [data-t=text]') && document.querySelector('#tools [data-t=text]').click(); }); await shot('tool');
  } else {
    if (part === 'mp4') await p.evaluate(() => { const { S } = AXO.debug; S.schemes.splice(2); S.schemes.forEach(s => { s.vid = { dur: .2 }; }); });
    await p.click('#film-mode'); await wait(() => document.querySelector('.track') && document.querySelector('#busy').hidden);
    if (part === 'film') for (const [n, t, v] of [['a', 2.5], ['b', 6, { explode: [{ key: 'proj', w: 2.4 }], sun: { a: 8, b: 17, s: 'equal' } }], ['c', 10.5, { fx: { sign: 'type', arrow: 'flow' }, focus: { keys: ['proj'], w: .7 }, waves: [{ key: 'a', pt: [-30, -20, .1], color: '#2f7f9e', w: 60 }] }], ['d', 15.9]]) { await p.evaluate((t, v) => { const { S, film } = AXO.debug; if (v) { S.schemes[Math.floor(t / 4)].vid = v; film.refresh(); } film.seek(t); }, t, v); await wait(() => AXO.debug.R.n >= AXO.debug.R.max); await shot('film-' + n); }
    else { await p.select('#film-size', 'draft'); await p.click('#film-export'); await wait(() => document.querySelector('#preview').open || document.querySelector('#note').textContent); const s = await p.evaluate(() => [document.querySelector('#note').textContent, document.querySelector('#preview').open]); await shot('mp4'); assert(s[1], s[0]); const d = await p.evaluate(async () => { const r = await fetch(document.querySelector('#shots video').src).then(r => r.arrayBuffer()).catch(() => null); if (!r) return ''; let t = ''; for (const c of new Uint8Array(r)) t += String.fromCharCode(c); return btoa(t); }); fs.writeFileSync(out + '/old.mp4', Buffer.from(d, 'base64')); }
  }
  assert.deepEqual(errs, []); console.log('old ok', part); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
