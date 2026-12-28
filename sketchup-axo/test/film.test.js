// The film screen: steps worked out from the views, time, timing bars, heights per view, and the way back to stills.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert'), fs = require('fs'), out = path.join(__dirname, 'out');
const open = async (n = 3) => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1000, height: 760 } }), errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text().slice(0, 700))); await p.goto('file://' + path.join(__dirname, '../dist/demo.html') + '?n=' + n); await p.waitForFunction(() => window.AXO && AXO.debug.S); return { b, p, errs }; };
const film = p => p.click('#film-mode').then(() => p.waitForFunction(() => AXO.debug.film.debug.clips.length && document.querySelector('.step') && document.querySelector('#busy').hidden, null, { timeout: 60000 }));
const seek = async (p, t) => { await p.evaluate(t => AXO.debug.film.seek(t), t); await p.waitForFunction(() => AXO.debug.R.n >= AXO.debug.R.max); }, has = (p, i) => p.evaluate(i => AXO.debug.film.debug.clips[i].has, i);
const color = (p, x, y, z) => p.evaluate(([x, y, z]) => { const { R } = AXO.debug, c = document.createElement('canvas'), g = c.getContext('2d'), k = R.cv.width / R.W; c.width = R.cv.width; c.height = R.cv.height; g.drawImage(R.cv, 0, 0); const [u, v] = R.project(R.toLocal([x * .94 - y * .34, x * .34 + y * .94, z])); return [...g.getImageData(u * k, v * k, 1, 1).data].slice(0, 3); }, [x, y, z]);
const red = c => c[0] - c[2] > 60, grey = c => Math.max(...c) - Math.min(...c) < 25;
async function main() {
  const { b, p, errs } = await open(), S = () => p.evaluate(() => JSON.parse(JSON.stringify(AXO.debug.S))), paint = i => S().then(s => s.schemes[i].paint);
  // Another height in one view, set in the still mode. Only that view changes, and the model stays as it is.
  const bx = await p.locator('#over').boundingBox(), at = async (x, y, z) => { const q = await p.evaluate(([x, y, z]) => { const { R } = AXO.debug; return R.project(R.toLocal([x * .94 - y * .34, x * .34 + y * .94, z])); }, [x, y, z]); return [q[0] + bx.x, q[1] + bx.y]; };
  await p.click('#tabs button:nth-child(2)'); await p.mouse.click(...await at(20, -26, 45)); await p.mouse.dblclick(...await at(20, -26, 45)); const bar = p.locator('[aria-label="גובה הנפח במבט הזה"]'); assert.equal(+await bar.inputValue(), 39); await bar.fill('78'); assert.equal((await paint(1))['proj/tower'].k, 2); assert.equal((await paint(0))['proj/tower'], undefined);
  const top = () => p.evaluate(() => { const { R, model } = AXO.debug; return [Math.max(...R.m.parts.filter(q => q.key === 'proj/tower').map(q => q.y1)), Math.max(...model.parts.map(q => q.y1))].map(Math.round); }); assert.deepEqual(await top(), [84, 45]);
  const hit = await at(20, -26, 84); assert.equal(await p.evaluate(([x, y]) => { const { R, model } = AXO.debug, h = R.hit(x, y); return model.parts[h.part].key; }, [hit[0] - bx.x, hit[1] - bx.y]), 'proj/tower', 'picked at its new height');
  await p.click('button:text-is("חזרה לגובה המקורי")'); assert.equal((await paint(1))['proj/tower'].k, undefined); await p.click('#undo'); assert.equal((await paint(1))['proj/tower'].k, 2); await p.click('#tabs button:nth-child(1)'); assert.deepEqual(await top(), [45, 45]);
  await p.waitForFunction(() => AXO.debug.R.n >= 3); const still = await p.evaluate(() => AXO.debug.R.cv.toDataURL()), was = await S();
  // The film: a separate screen, one step for each view; what all views share does not move.
  await film(p); assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('#over')).pointerEvents), 'none'); for (const q of ['#tools', '#bar', '#one']) assert(!await p.isVisible(q), q); assert.equal(await p.locator('.step').count(), 4);
  assert.deepEqual(await has(p, 0), ['vol', 'paint']); assert.deepEqual(await has(p, 1), ['size', 'paint']); assert.deepEqual(await has(p, 2), ['size', 'paint', 'arrow', 'sign']); assert.deepEqual(await has(p, 3), ['out', 'paint', 'plant', 'sign', 'line']); 
  await seek(p, 0); assert(grey(await color(p, 14, -30, 45))); await seek(p, 3.95); assert(red(await color(p, 20, -26, 45)), 'risen and painted'); await p.screenshot({ path: out + '/film.png' });
  await seek(p, 1.4); assert(grey(await color(p, 20, -26, 45)), 'first the volume, then the colour');
  await seek(p, 7.95); assert(red(await color(p, 20, -26, 84)), 'orange roof at its new height');
  // Timing: a bar is moved, stretched, and undone; the length of the step; back to automatic.
  await p.click('.step:nth-child(2)'); const t = () => S().then(s => s.schemes[1].vid), r = await p.locator('[data-bar=size]').boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + 8); await p.mouse.down(); await p.mouse.move(r.x + r.width / 2 - 60, r.y + 8, { steps: 3 }); await p.mouse.up(); const a = (await t()).t.size; assert(a[0] > .08);
  const r2 = await p.locator('[data-bar=size]').boundingBox(); assert(Math.abs(r2.x - r.x + 60) < 2 && Math.abs(r2.width - r.width) < 2); await p.mouse.move(r2.x + 3, r2.y + 8); await p.mouse.down(); await p.mouse.move(r2.x + 63, r2.y + 8, { steps: 3 }); await p.mouse.up(); const c = (await t()).t.size; assert.equal(c[0], a[0]); assert(c[1] < a[1] - .05);
  await p.click('#undo'); assert.deepEqual((await t()).t.size, a); await p.locator('#panel input[type=range]').fill('2'); assert.equal((await t()).dur, 2); assert.equal(await p.evaluate(() => AXO.debug.film.debug.total()), 14); await p.click('button:text-is("החזרת התזמון האוטומטי")'); assert.equal((await t()).t, undefined);
  // Settings: no arrows, no outline at the end.
  assert(await p.evaluate(() => AXO.debug.film.debug.clips[0].arrows.length) >= 3); await p.click('text=חץ מלווה כל נפח שגדל או קטן'); assert.equal(await p.evaluate(() => AXO.debug.film.debug.clips[0].arrows.length), 0); await p.click('text=קו מתאר נסגר סביב הפרויקט'); assert(!(await has(p, 3)).includes('line')); await p.click('#undo'); assert((await has(p, 3)).includes('line'));
  // Playing one step stops at its end; the space bar plays and stops.
  await p.click('button:text-is("ניגון השלב הזה")'); await p.waitForFunction(() => { const d = AXO.debug.film.debug; return !d.playing && d.T > 5.9 && d.T < 6; }, null, { timeout: 30000 }); await p.click('#panel h2'); await p.evaluate(() => document.activeElement.blur()); await p.keyboard.press('Space'); assert(await p.evaluate(() => AXO.debug.film.debug.playing)); await p.keyboard.press('Space'); assert(!await p.evaluate(() => AXO.debug.film.debug.playing));
  // Back: the same picture as before, and the views untouched.
  await p.click('#still-mode'); assert(await p.isVisible('#tools')); await p.waitForFunction(() => AXO.debug.R.n >= 3); assert.equal(await p.evaluate(() => AXO.debug.R.cv.toDataURL()), still); const now = await S(); assert.deepEqual(now.schemes.map(s => s.paint), was.schemes.map(s => s.paint)); assert.deepEqual(now.schemes.map(s => s.items.length), was.schemes.map(s => s.items.length));
  await p.waitForTimeout(400); await p.reload(); await p.waitForFunction(() => window.AXO && AXO.debug.S); const kept = await S(); assert.equal(kept.schemes[1].vid.dur, 2); assert.equal(kept.video.arrow, false); assert.deepEqual(errs, []); await b.close();
}
// Hidden, see-through and textured volumes, polygons, a hand-drawn style, perspective, and a model of loose geometry.
async function odd() {
  const { b, p, errs } = await open();
  await p.evaluate(() => { const { S, R } = AXO.debug, [a, c, d] = S.schemes; a.paint = { 'proj/tower': { t: 'com', k: .4 }, 'proj/mid': { t: 'tx:brick:#7a3a22:#e8d8c4:3' } }; c.paint = { 'proj/tower': { t: 'res' }, 'proj/mid': { m: 'x', t: 'off' }, 'proj/side': { m: 'h' }, park: { m: 'h' } }; d.paint = { 'proj/tower': { t: '#3366cc', k: .5 } }; d.hide = { 'm:כבישים': true }; d.items.push({ id: 'q', kind: 'area', type: 'grn', pts: [[-60, -40, .1], [-30, -30, .1], [-40, 10, .1]] }, { id: 'w', kind: 'shape', shape: 'rect', w: 20, d: 20, fill: '#f2b26b', line: '#1f2a33', lw: 1, pts: [[-60, 30, .1]] }); S.style.sketch = .6; S.style.sil = 3; S.cut = { 'proj/side': [0, 1, 2] }; R.buildBase(S); });
  await p.click('#persp'); await film(p); assert.deepEqual(await has(p, 1), ['out', 'size', 'paint']); assert((await has(p, 2)).includes('area')); for (const t of [1, 4.5, 6, 7.9, 9, 10.5, 15.8]) await seek(p, t); await p.screenshot({ path: out + '/film-odd.png' });
  await p.click('#still-mode'); await p.evaluate(() => { // two loose boxes, one view, nothing painted
    const P = [], F = [], E = [], fp = []; let id = 1; for (const [x, y, h] of [[0, 0, 400], [900, 0, 700]]) { const w = 500, c = [[x, y], [x + w, y], [x + w, y + w], [x, y + w]], q = (...v) => { [0, 1, 2, 0, 2, 3].forEach(i => P.push(...v[i])); F.push(fp.length, fp.length); fp.push(id++); }; q(...c.map(v => [...v, h])); c.forEach((a, i) => { const b = c[(i + 1) % 4]; q([...a, 0], [...b, 0], [...b, h], [...a, h]); E.push(...a, 0, ...a, h, ...a, h, ...b, h, ...a, 0, ...b, 0); }); }
    const b64 = a => btoa(String.fromCharCode(...new Uint8Array(a.buffer))), cam = { eye: [-3000, -4000, 4000], target: [700, 250, 200], up: [0, 0, 1], persp: false, fov: 35, height: 2500, w: 1500, h: 1000 };
    const d = { v: 1, title: '', layers: [], origin: [700, 250, 0], defs: [{ o: [0, 0, 0], p: b64(new Float32Array(P)), f: b64(new Uint32Array(F)), fp, fc: fp.map(() => -1), e: b64(new Float32Array(E)) }], inst: [{ d: 0, t: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], k: '', c: -1 }], cam, state: null };
    AXO.begin('scene'); AXO.chunk(JSON.stringify(d)); AXO.end();
  });
  await film(p); assert.deepEqual(await has(p, 0), []); assert.match(await p.textContent('#film .dim:not(span)'), /אין מה להנפיש/); await p.click('#still-mode');
  await p.mouse.dblclick(...await p.evaluate(() => { const { R } = AXO.debug, b = document.querySelector('#over').getBoundingClientRect(), q = R.project(R.toLocal([1150 * .0254, 250 * .0254, 700 * .0254])); return [q[0] + b.x, q[1] + b.y]; })); await p.click('[data-part=paint] button:text-is("צבע חופשי")'); await p.locator('[data-part=paint] [aria-label="בחירת צבע"]').fill('#cc4422'); await p.locator('[aria-label="גובה הנפח במבט הזה"]').fill('30');
  assert.equal(Math.round(await p.evaluate(() => AXO.debug.R.m.max[1] - AXO.debug.R.m.min[1])), 30); await film(p); assert.deepEqual(await has(p, 0), ['vol', 'paint', 'line']); await seek(p, 1.2); await p.screenshot({ path: out + '/film-loose.png' }); await seek(p, 4);
  assert.deepEqual(errs, []); await b.close();
}
// The library: an effect for a layer, for one thing in it, for all steps, and a style for the whole film.
async function library() {
  const { b, p, errs } = await open(3), fx = i => p.evaluate(i => (AXO.debug.S.schemes[i].vid || {}).fx, i), idle = () => p.waitForFunction(() => !AXO.debug.film.debug.playing, null, { timeout: 40000 }), T = () => p.evaluate(() => AXO.debug.film.debug.T), on = () => p.locator('.lib [aria-pressed=true]').getAttribute('data-fx');
  await film(p); assert.equal(await p.textContent('.which'), 'נפחים'); assert.equal(await p.locator('.lib button').count(), 8); assert.equal(await on(), 'rise');
  // Choosing shows it at once, only in this step.
  await p.evaluate(() => { window.was = AXO.debug.film.debug.clips; }); await p.click('.lib [data-fx=fade]'); assert(await p.evaluate(() => AXO.debug.film.debug.playing)); assert(await p.evaluate(() => window.was === AXO.debug.film.debug.clips), 'nothing is built again'); assert.deepEqual(await fx(0), { vol: 'fade' }); assert.equal(await fx(1), undefined); await p.click('#film .play'); await idle();
  // One volume of a layer: opened, named as in the model, pointed at, given its own effect and its own time.
  await seek(p, 0); await p.click('.track .caret'); assert.equal(await p.locator('.track.sub').count(), 5); await p.hover('.track.sub:has-text("המגדל")'); assert.equal(await p.locator('#over .unit').count(), 1); await p.click('.track.sub .nm:text-is("המגדל")'); assert.equal(await p.textContent('.which'), 'נפחים › המגדל'); assert.equal(await on(), 'fade', 'as the layer until it gets its own');
  await p.click('.lib [data-fx=drop]'); assert.deepEqual(await fx(0), { vol: 'fade', 'vol/proj/tower': 'drop' }); await idle(); assert(await T() < 4); assert.match(await p.textContent('.track:not(.sub) .fx'), /כמה אפקטים/); await p.screenshot({ path: out + '/film-library.png' });
  const key = '[data-bar="vol/proj/tower"]', w0 = await p.locator('[data-bar="vol/proj/mid"]').boundingBox(); await p.focus(key); await p.keyboard.press('ArrowLeft'); const t = await p.evaluate(() => AXO.debug.S.schemes[0].vid.t); assert.deepEqual(Object.keys(t), ['vol/proj/tower']); assert.deepEqual(await p.locator('[data-bar="vol/proj/mid"]').boundingBox(), w0, 'the others stay');
  await p.click('button:has-text("כמו שאר השכבה")'); assert.deepEqual(await fx(0), { vol: 'fade' });
  // All steps, undo, the style of the film, and clearing what was chosen by hand.
  await p.click('.track:not(.sub) .nm:has-text("צביעה")'); assert.equal(await p.locator('.lib button').count(), 5); await p.click('.lib [data-fx=center]'); await p.click('button:has-text("בכל השלבים")'); for (const i of [0, 1, 2, 3]) assert.equal((await fx(i)).paint, 'center'); await p.click('#undo'); assert.equal(await fx(1), undefined);
  await p.click('#panel button:text-is("נחיתה")'); await p.click('button:has-text("ביטול כל האפקטים")'); assert.equal(await on(), 'down'); await p.click('.track:not(.sub) .nm:has-text("נפחים")'); assert.equal(await on(), 'drop');
  assert.deepEqual(errs, []); await b.close();
}
// Choosing 'gradual' exchanges the colours evenly.
async function fade() {
  const { b, p, errs } = await open(6); await film(p);
  // Fading: halfway the roof is between the ground and itself, and the picture holds no grid of dots.
  const mid = async (x, y, z) => p.evaluate(([x, y, z]) => { const { R } = AXO.debug, c = document.createElement('canvas'), g = c.getContext('2d'), k = R.cv.width / R.W; c.width = R.cv.width; c.height = R.cv.height; g.drawImage(R.cv, 0, 0); const [u, v] = R.project(R.toLocal([x * .94 - y * .34, x * .34 + y * .94, z])), d = g.getImageData((u - 4) * k, (v - 4) * k, 8, 8).data; let s = 0, q = 0; for (let i = 0; i < d.length; i += 4) { s += d[i + 2] / 64; q += d[i + 2] ** 2 / 64; } return [s, Math.sqrt(q - s * s)]; }, [x, y, z]);
  await p.evaluate(() => { const { S } = AXO.debug; S.schemes[1].vid = { fx: { paint: 'fade' }, t: { paint: [0, 1], 'paint/proj/tower': [0, 1] } }; AXO.debug.R.max = AXO.debug.R.samples = 24; }); await seek(p, 4); const x0 = await mid(20, -26, 45); await seek(p, 6); const x1 = await mid(20, -26, 45); await seek(p, 7.9); const x2 = await mid(20, -26, 45); assert(x1[0] > x0[0] + 8 && x1[0] < x2[0] - 8, JSON.stringify([x0, x1, x2])); assert(x1[1] < 8, 'smooth'); await p.evaluate(() => { AXO.debug.R.max = AXO.debug.R.samples = 3; });
  assert.deepEqual(errs, []); await b.close();
}
async function styles() {
  const { b, p, errs } = await open(3); await film(p);
  // Every effect of every layer draws without a fault, also in the other styles.
  for (const s of ['draw', 'land', 'calm']) { await p.evaluate(s => { AXO.debug.S.video = { ...AXO.debug.S.video, style: s }; AXO.debug.R.max = AXO.debug.R.samples = 3; }, s); for (const t of [1.2, 3, 5.5, 9.8, 12.4, 14.4, 15.5]) await seek(p, t); }
  await p.waitForTimeout(100); await p.click('#still-mode'); assert.equal(await p.locator('#over .unit').count(), 0); assert.deepEqual(errs, []); await b.close();
}
({ odd, library, fade, styles }[process.argv[2]] || main)().then(() => console.log('film ok', process.argv[2] || '')).catch(e => { console.error(e); process.exit(1); });
