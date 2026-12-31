import { OLD } from './old.js';
import { loadModel } from './model.js';
import { restore, uid, STYLES, styleIn, styleOf, isPlain, SOURCE, BARE, isWord } from './state.js';
import { Renderer, faceKey } from './render.js';
import { TEXTURES, isTexture, readTexture, writeTexture } from './textures.js';
import { target, move as moveTo } from './order.js';
import { RAMPS, firstStep, inside, landDefaults, landKey, stepsFor, withLand } from './topo.js';
import { along, crosses, giveLook, hasLine, pass, round125, takeLook } from './style.js';
import { ICONS, drawIcon, iconColors, isSharp, SHAPES, loadIcons, readIcon, plane } from './shapes.js';
import { unitAt, looseBody, group, paintUnit, boxOf, openFor } from './units.js';
import { lineTable, setCut, chain, under, twins, survey } from './lines.js';
import { createH264MP4WorkerEncoder, createH264MP4Encoder } from 'h264-mp4-encoder';
import plainWasm from './h264-plain.wasm'; // for Chromium 64, which can neither unpack the one inside the encoder nor run its threads
import { createVideo } from './video.js';
import { sortCard, sorting } from './sort.js';
import { orbit, pan, zoom, flip, frame as frameAll } from './orbit.js';
import { hiddenItems, hiddenThings, unhide } from './bulb.js';
import { outline as groupTree, parents, isOff, hideGroups, showGroups } from './outline.js';
import { placed, altKey, shownOpt, moveOf, holds, live, synced, around as groupsOf } from './alts.js';
import { DRAWN, drawnKey, isHidden, modelLayers } from './layers.js';
import { CUT_COLOR, MOST, cutAway, isCap, normalOf } from './section.js';

const $ = s => document.querySelector(s), su = window.sketchup;
const el = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const k in props) k.startsWith('data-') || k.startsWith('aria-') ? e.setAttribute(k, props[k]) : e[k] = props[k]; e.append(...kids); return e; };
const call = (name, ...a) => { if (su && su[name]) su[name](...a); };
let R, model, S, tool = 'select', sel = null, draft = null, hover = null, drag = null, point = null, open = null, exporting = false, past = [], ahead = [], timer;
let fill = null, plain = '#e2553d', lastPlain = '#e2553d', arrow = null, icon = 'person', layerList = [], pinNew = { color: '#2f7f9e', letter: 'א' }, shapeNew = { shape: 'rect', stand: false, stem: true, w: 0, d: 0, fill: '#f2b26b', line: '#1f2a33', lw: 1.5 }, surface = false;
const PLANT = { tree: { what: 'tree', gap: 8, h: 7, color: '#8fa58a' }, man: { what: 'man', gap: 5, h: 1.75, color: '#737b82' }, car: { what: 'car', gap: 14, h: 1.6, color: '#e9ebec' } };
let txt = { text: 'שם הרחוב', size: 2.2, up: false, deep: 20, color: '#3a3f44', bg: '#ffffff', plate: false, stand: false, stem: true }, sca = PLANT.tree;
const scheme = () => S.schemes[S.cur], item = id => scheme().items.find(i => i.id === id), clone = v => JSON.parse(JSON.stringify(v));
// Several elements can be selected: `sel` is the one picked last, and `also` the others. They hold only as long as `sel` is the same.
let also = { of: null, ids: [] };
const inView = i => !isHidden(i, scheme().hide), chosen = () => { const m = sel && item(sel); return m ? [m, ...(also.of === sel ? also.ids.map(item).filter(i => i && i !== m && inView(i)) : [])] : []; };
function select(ids) { sel = ids.length ? ids[ids.length - 1] : null; also = { of: sel, ids: ids.slice(0, -1) }; point = null; if (sel) reveal(); }
const countOf = l => (l.length === 1 ? itemName(l[0]) : `${l.length} אלמנטים`);

// ---------- messages from Ruby
let inbox, kind;
window.AXO = {
  begin(k) { kind = k; inbox = []; }, chunk(s) { inbox.push(s); },
  end() { const d = JSON.parse(inbox.join('')); inbox = null; kind === 'scene' ? setScene(d) : setView(d); },
  error(m) { exporting = false; busy(''); note('שגיאה: ' + m, true); },
  exportReady(ok) { exportGo && exportGo(ok); },
};
function setScene(d) {
  if (film && film.on) setMode(false);
  const first = !S; altMode = ''; altLeft = []; altPins = altSeen = null;
  try { model = raw = loadModel(d); molded = '[]'; model.title = d.title || ''; } catch (e) { return AXO.error(e.message); }
  try { takeScene(d, first); } catch (e) { console.error(e); AXO.error(e.message); }
}
function takeScene(d, first) {
  const fresh = first || 'state' in d, seen = R.camData; R.setModel(model); R.setCamera(d.cam); page = { w: d.cam.w, h: d.cam.h }; if (fresh) aimed = null;
  if ('state' in d || first) { S = restore(d.state, d.office); past = []; ahead = []; fill = S.fillTypes[0].id; arrow = S.arrowTypes[0].id; for (const q of [S.style, ...S.styles.map(a => a.style), ...S.schemes.map(v => v.st).filter(Boolean)]) if (q.az === null) q.az = R.sunBearing(); worn = {}; if (S.icons.length) loadIcons(S.icons).then(() => { after('marks'); panel(); }); }
  const had = S.alts ? altSets().flatMap(live) : []; mold(); layerList = modelLayers(raw); if (fresh) free = d.cam; else look(seen); // a new model does not turn the picture
  $('#file').textContent = d.title || 'קובץ ללא שם'; $('#file').title = d.title || ''; draft = sel = null; units = []; ctx = ''; marked = new Set(); inSight.key = ''; busy(''); aim(); fit(); all();
  const lost = orphans(), sets = altSets(), was = new Set(had.map(o => o.id)), there = sets.flatMap(live), gone = had.filter(o => !there.some(q => q.id === o.id)), found = there.filter(o => !was.has(o.id)); if (gone.length || found.length) keep();
  if (!model.tris) note(model.parts.some(P => P.edges.length) ? 'במודל יש רק קווים, בלי משטחים. אפשר לסמן עליו, אבל אין מה לצבוע' : 'המודל ריק, או שהכול בו מוסתר', true);
  else if (gone.length) note(`${gone.map(o => `"${o.name}"`).join(', ')} כבר לא במודל. המבטים שהציגו אותה מציגים את החלופה הראשונה`, true);
  else if (found.length) note(`נמצאו חלופות: ${found.map(o => o.name).join(', ')}. בוחרים ביניהן בכלי "חלופות"`);
  else if (lost) note(`${lost} צביעות לא נמצאו במודל המעודכן: הנפחים נמחקו או נבנו מחדש`, true);
  else note(`נטענו ${model.tris.toLocaleString()} משולשים`);
}
AXO.useState = json => { change(() => { S = restore(json); worn = {}; }); if (S.icons.length) loadIcons(S.icons).then(() => { after('marks'); panel(); }); sel = null; all(); };
// What became of saving the SKP file.
AXO.saved = r => { if (r.title) $('#file').textContent = $('#file').title = r.title; if (r.saved) note(`נשמר בקובץ${r.title ? ` "${r.title}"` : ''}, יחד עם כל הסכימות`); else if (r.where) note('בחלון של סקצ\'אפ נפתחת בחירת מקום לשמירה'); else if (r.cancelled) note('השמירה בוטלה'); else note('הקובץ לא נשמר. ייתכן שהוא פתוח לקריאה בלבד', true); };
function saveModel() { if (exporting || !S) return; if (timer) store(); if (su && su.save_model) { note('שומר…'); call('save_model'); } }
// The diagrams in a file of their own: views, paint, elements, angles and styles, without the model.
async function saveWork() {
  if (exporting || !S) return; const name = `סכימות ${model.title || ''}`.trim(), bytes = new TextEncoder().encode(JSON.stringify({ axo: 1, title: model.title || '', state: S }));
  try { if (!await new Promise(r => { exportGo = r; call('export_begin', name, false, 'json'); })) return note('השמירה בוטלה'); await ask('export_file', name); for (let k = 0; k < bytes.length; k += 750000) await ask('export_chunk', base64(bytes.subarray(k, k + 750000))); await ask('export_write'); note('הסכימות נשמרו לקובץ'); } catch (e) { note('הקובץ לא נשמר: ' + e.message, true); } finally { exportGo = null; }
}
function loadWork() {
  if (exporting || !S) return; const i = el('input', { type: 'file', accept: '.json,application/json', onchange: () => { const f = i.files[0], r = new FileReader(); if (!f) return; r.onload = () => readWork(r.result); r.onerror = () => note('הקובץ לא נקרא', true); r.readAsText(f); } }); i.click();
}
function readWork(text) {
  let q = null; try { q = JSON.parse(text); } catch (e) { /* not ours */ } if (!q || q.axo !== 1 || !q.state || !Array.isArray(q.state.schemes) || !q.state.schemes.length) return note('זה לא קובץ סכימות', true);
  if (film.on) setMode(false); AXO.useState(JSON.stringify(q.state)); const lost = orphans(); note(`נטענו ${S.schemes.length} מבטים מהקובץ` + (lost ? `. ${lost} צביעות לא מתאימות למודל הפתוח` : ''), false, back);
}
AXO.sameState = json => JSON.stringify(restore(json)) === JSON.stringify(S);
// ---------- moving around the model
let slow = false, going = 0, busyAt = 0, queued = false; addEventListener('pointermove', () => { busyAt = performance.now(); }, true); addEventListener('pointerdown', () => { busyAt = performance.now(); }, true);
function go(c) {
  if (R.camData && c.persp !== R.camData.persp) kindOfView(c.persp);
  R.quick = slow; R.moving = true; R.setCamera({ ...angle(c), ...page }); hover = null; clearTimeout(going); going = setTimeout(rest, 160);
  if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; if (exporting || film.on) return; R.buildMarks(S); drift(); overlay(); }); }
}
function rest() { going = 0; R.moving = false; if (exporting) return; if (!film.on && R.face()) R.buildBase(S); if (R.quick || R.rim) { R.quick = false; R.reset(); } if (S.style.sketch && !film.on) R.buildBase(S); float(); } // strokes lie in the plane of the picture
const inches = p => p.map(v => v / .0254);
function under2(x, y) { const h = R.hit(x, y); return inches(R.toWorld(h ? h.point : R.focus)); }
function walk(o) {
  let held = null;
  o.addEventListener('mousedown', e => { if (e.button === 1) e.preventDefault(); });
  o.addEventListener('pointerdown', e => { if (!S || exporting || (e.button !== 2 && e.button !== 1)) return; e.preventDefault(); const p = at(e); held = { x: e.clientX, y: e.clientY, at: under2(...p) }; o.setPointerCapture(e.pointerId); });
  o.addEventListener('pointermove', e => {
    if (!held || exporting) return; const dx = e.clientX - held.x, dy = e.clientY - held.y; if (!held.on && Math.hypot(dx, dy) < 4) return; held.on = true; held.x = e.clientX; held.y = e.clientY;
    go(e.shiftKey ? pan(R.camData, held.at, dx, dy, R.H) : orbit(R.camData, held.at, dx, dy));
  });
  for (const n of ['pointerup', 'pointercancel']) o.addEventListener(n, () => { held = null; });
  o.addEventListener('wheel', e => {
    e.preventDefault(); if (!S || exporting) return; const c = R.camData, k = Math.exp(Math.max(-1, Math.min(1, e.deltaY * (e.deltaMode ? 33 : 1) / 100)) * .14), span = c.persp ? R.unit * 100 : c.height * .0254;
    if (k < 1 ? span > Math.min(.5, R.diag0 / 20) : span < Math.max(R.diag0, 10) * 8) go(zoom(c, under2(...at(e)), k));
  }, { passive: false });
}
function whole() { if (!model.tris) return; const a = model.min, b = model.max, p = [[a[0], a[1], b[2]], [b[0], b[1], a[2]]].map(q => inches(R.toWorld({ x: q[0], y: q[1], z: q[2] }))); go(frameAll(R.camData, p[0], p[1], page.w / page.h)); }
// One round of light in a frame, or a single sample where a round takes long: the mouse must never wait for the picture.
function draw(now) {
if (!R.ready()) return; const three = !slow || R.cost < 20; // a weak card gets one sample in a frame, until it shows that it can do more
  if (!slow && R.cost > 32) slow = true; else if (slow && !R.quick && R.batch > 2 && R.cost < 26) slow = false; if (R.quick) R.scale = R.costQuick > 45 ? Math.max(.45, R.scale * .85) : R.costQuick < 18 ? Math.min(1, R.scale * 1.05) : R.scale;
  if (slow && !R.quick && R.n >= 3 && now - busyAt < 250) return; // the hand comes first, the picture is finished when it rests
  let did = false; const from = R.n; if ((three && R.n % 3 === 0) || R.quick) do did = R.step() || did; while (R.n % 3 && R.n < R.max); // whole sun + sky rounds, so the picture never flickers
  else if (did = R.step(true)) { if (R.n % 3 === 0 || R.n === R.max) R.present(); }
  if (did) { R.batch = R.n - from; R.sent(); }
}
let redraw = 0;
function setView(c) {
  if (S.style.sketch) { clearTimeout(redraw); redraw = setTimeout(() => R.buildBase(S), 200); } // strokes lie in the plane of the picture
  if ($('#write')) $('#write').blur(); const o = R.camData; page = { w: c.w, h: c.h }; R.setCamera(c); if (R.face()) R.buildBase(S); R.buildMarks(S); draft = null;
  drift();
  Math.abs(o.w / o.h - c.w / c.h) > 1e-4 ? fit() : overlay(); note('הזווית עודכנה');
}
// ---------- angles: a list with names (S.angles), which views point at (scheme.ang). A view that points at none takes the main one:
// S.cam once it was set, till then the angle the model opened in.
// Turning the picture changes none of them; it is kept only by updating one or adding one.
let free, page, aimed = null;
const angle = c => ({ eye: c.eye, target: c.target, up: c.up, persp: !!c.persp, ...(c.persp ? { fov: c.fov } : { height: c.height }) });
const sameAngle = (a, b) => { const f = c => [...c.eye, ...c.target, ...c.up, c.persp ? -c.fov : c.height]; const p = f(a), q = f(b); return !!a.persp === !!b.persp && p.every((v, i) => Math.abs(v - q[i]) < 1e-3 * Math.max(1, Math.abs(v) * 1e-3)); };
const angles = () => [{ id: '', name: S.camName || 'זווית ראשית', cam: S.cam || free }, ...S.angles], angleIn = s => { const l = angles(); return l.find(a => a.id === s.ang) || l[0]; }, usersOf = a => S.schemes.filter(q => angleIn(q).id === a.id).length;
const angleOf = s => angleIn(s).cam, drifted = () => !!R.camData && !sameAngle(angleOf(scheme()), R.camData);
const look = c => R.setCamera({ ...angle(c), ...page }); // every view keeps the proportions of the page
// Turns to the angle of the view when the view or its saved angle changed; otherwise the picture stays as the user turned it.
function aim() {
  const s = scheme(), a = angleIn(s), key = s.id + JSON.stringify(a.id ? a.cam : S.cam || 0); if (key === aimed) { drift(); return false; } aimed = key; const same = sameAngle(angleOf(s), R.camData); if (same) { drift(); return false; }
  look(angleOf(s)); call('follow_view', JSON.stringify(R.camData)); drift(); return true;
}
// The icon is what is seen now: a box with parallel edges, or one whose edges run together.
function kindOfView(p) { const b = $('#persp'); b.setAttribute('aria-pressed', !!p); b.dataset.tip = p ? 'פרספקטיבה. לחיצה עוברת לאקסונומטריה' : 'אקסונומטריה. לחיצה עוברת לפרספקטיבה'; }
function drift() { const on = drifted(); kindOfView(R.camData.persp); camBar(on); }
function camBar(on) {
  const n = angleIn(scheme()).name, b = $('#cam-view'); b.children[1].textContent = n; b.title = on ? `חזרה לזווית "${n}"` : `הזווית של המבט: "${n}"`; b.setAttribute('aria-label', `זווית: ${n}. ${on ? 'חזרה למיקום השמור' : 'במיקום השמור'}`); $('#cam-save').hidden = !on; $('#cam-save').dataset.tip = `עדכון "${n}" לפי התצוגה`; $('#cam-save').setAttribute('aria-label', $('#cam-save').dataset.tip);
}
// A list of things with names that views point at: angles, styles. Choosing one gives it to this view.
// w: under which button, how the list and one of it are called, the rows, which is used here, what can be done, and more lines at the end.
// `naming`: the one whose name is open for writing.
function nameMenu(w, naming) {
  closeMenu(); const at = $(w.at), back = () => { const b = $(w.at); if (b) b.focus(); }, m = el('div', { id: 'menu', className: 'angles', role: 'dialog', 'aria-label': w.all, onkeydown: q => {
    const l = [...m.querySelectorAll('button')], k = l.indexOf(document.activeElement); q.stopPropagation();
    if (q.key === 'Escape' || q.key === 'Tab') { q.preventDefault(); closeMenu(); back(); } else if (/^Arrow(Up|Down)$/.test(q.key)) { q.preventDefault(); l[(k + (q.key === 'ArrowDown' ? 1 : l.length - 1)) % l.length].focus(); }
  } });
  const row = a => {
    if (a.id === naming) {
      let done = false; const box = el('input', { type: 'text', value: a.name, dir: 'auto', maxLength: 60, 'aria-label': 'שם ' + w.one, onkeydown: q => { q.stopPropagation(); if (q.key === 'Enter' || q.key === 'Escape') { q.preventDefault(); if (q.key === 'Escape') done = true; closeMenu(); back(); } }, onblur: () => box.keep() });
      box.keep = () => { if (done) return; done = true; const t = box.value.trim(); if (t && t !== a.name) w.rename(a, t); }; return el('div', { className: 'ang' }, box);
    }
    const k = w.uses(a), on = a.id === w.now;
    return el('div', { className: 'ang' }, el('button', { className: 'to', 'aria-pressed': on, title: on ? `${w.one} של המבט הזה` : 'שימוש במבט הזה', onclick: () => { closeMenu(); w.use(a); } }, el('span', { textContent: a.name }), ...(w.tail ? [el('small', { textContent: w.tail(a) })] : []), el('kbd', { textContent: k ? (k > 1 ? k + ' מבטים' : 'מבט אחד') : '' })),
      el('button', { className: 'act', innerHTML: PENCIL, title: 'שינוי שם', 'aria-label': `שינוי השם של ${w.one} ${a.name}`, onclick: () => nameMenu(w, a.id) }), w.canDrop(a) ? el('button', { className: 'act', innerHTML: BIN, title: 'מחיקה', 'aria-label': `מחיקת ${w.one} ${a.name}`, onclick: () => { closeMenu(); w.drop(a); } }) : el('i'));
  };
  m.append(el('div', { className: 'list' }, ...w.list.map(row)), el('hr'), ...w.acts.map(([t, fn]) => el('button', { onclick: () => { closeMenu(); fn(); } }, el('span', { textContent: t }))));
  const b = at.parentNode.getBoundingClientRect(); document.body.append(m); m.style.left = Math.max(4, Math.min(b.left, innerWidth - m.offsetWidth - 4)) + 'px'; m.style.top = Math.max(4, Math.min(b.bottom + 6, innerHeight - m.offsetHeight - 4)) + 'px';
  const f = m.querySelector('input') || m.querySelector('[aria-pressed=true]'); f.focus(); if (f.select) f.select();
}
function cameraMenu(naming) {
  const now = angleIn(scheme()); nameMenu({ at: '#cam-more', all: 'זוויות', one: 'הזווית', list: angles(), now: now.id, uses: usersOf, use: useAngle, canDrop: a => a.id, drop: dropAngle,
    rename: (a, t) => { change(() => { if (a.id) S.angles.find(q => q.id === a.id).name = t; else S.camName = t; }, 'view'); drift(); },
    acts: [['הוספת זווית חדשה', addAngle], ...(drifted() ? [[`עדכון "${now.name}" לפי התצוגה`, keepAngle]] : []), ...(su && su.set_view ? [['פתיחת הזווית בסקצ\'אפ', () => call('set_view', JSON.stringify(angle(R.camData)))]] : [])] }, typeof naming === 'string' ? naming : undefined);
}
function useAngle(a) { const s = scheme(); if (a.id === angleIn(s).id) return backToAngle(); change(() => { if (a.id) s.ang = a.id; else delete s.ang; }); drift(); note(`המבט "${s.name}" עבר לזווית "${a.name}"`); }
// A new angle in the list, from what is seen now. Called inside a change.
function newAngle(c) { let k = S.angles.length + 2; while (angles().some(a => a.name === 'זווית ' + k)) k++; const a = { id: uid(), name: 'זווית ' + k, cam: angle(c) }; S.angles.push(a); return a.id; }
function addAngle() { const s = scheme(); change(() => { s.ang = newAngle(R.camData); }); drift(); cameraMenu(s.ang); note(`זווית חדשה נוספה, והמבט "${s.name}" משתמש בה`); }
// Every view that uses the angle turns with it, and the note says so.
function keepAngle() { const s = scheme(), a = angleIn(s), k = usersOf(a), c = angle(R.camData); change(() => { if (a.id) S.angles.find(q => q.id === a.id).cam = c; else S.cam = c; }); drift(); note(`הזווית "${a.name}" עודכנה` + (k > 1 ? ` בכל ${k} המבטים שמשתמשים בה` : ''), false, ['ביטול', () => undo()]); }
function dropAngle(a) { const k = usersOf(a); change(() => { S.angles = S.angles.filter(q => q.id !== a.id); for (const s of S.schemes) if (s.ang === a.id) delete s.ang; }); drift(); note(`הזווית "${a.name}" נמחקה` + (k ? `. ${k > 1 ? k + ' מבטים חזרו' : 'מבט אחד חזר'} ל"${angles()[0].name}"` : ''), false, ['ביטול', () => undo()]); }
function backToAngle() { aimed = null; if (aim()) { R.buildBase(S); R.buildMarks(S); } drift(); overlay(); }
// ---------- styles: a list with names (S.styles), which views point at (scheme.look). What is changed in the panel belongs to this view (scheme.st)
// until the style is updated from it. S.style is a working copy of the style of the open view, for all that draws.
let worn = {};
function wear() {
  const now = JSON.stringify(S.style), was = worn.S === S && S.schemes.find(s => s.id === worn.id), s = scheme();
  if (was && now !== worn.json) { if (now === JSON.stringify(styleIn(S, was).style)) delete was.st; else was.st = clone(S.style); } // changed since: by the panel
  const to = JSON.stringify(styleOf(S, s)); if (to !== JSON.stringify(S.style)) { for (const k in S.style) delete S.style[k]; Object.assign(S.style, JSON.parse(to)); }
  S.look = styleIn(S, s).id; worn = { S, id: s.id, json: JSON.stringify(S.style) }; styleBar();
}
const wearers = a => S.schemes.filter(s => styleIn(S, s).id === a.id).length;
const baseOf = st => (STYLES[st.preset] ? `(${STYLES[st.preset].name})` : '');
// The four bases, each drawn the way it draws: lines, shading, shadow and ground.
function baseIcon(k) {
  const p = STYLES[k], id = 'bi-' + k, poly = (l, f) => `<polygon points="${l.map(q => q.join()).join(' ')}" fill="${f}"/>`, dim = { model: ['#fffdfa', '#ded8d0', '#c6bfb6'], soft: ['#ffffff', '#eef1f2', '#dde3e5'], line: ['#fff', '#fff', '#fff'], vivid: ['#ffffff', '#dfe3e7', '#c3c9cf'] }[k], hot = { model: ['#f2ddc6', '#dcbf9f', '#c5a482'], soft: ['#dcebd9', '#c5dcc1', '#b0ccab'], line: ['#fff', '#fff', '#fff'], vivid: ['#ff9d5c', '#f0702a', '#cf5213'] }[k];
  const box = (x, y, w, h, c) => poly([[x, y - h], [x + w, y - h - w / 2], [x + 2 * w, y - h], [x + w, y - h + w / 2]], c[0]) + poly([[x, y - h], [x + w, y - h + w / 2], [x + w, y + w / 2], [x, y]], c[1]) + poly([[x + 2 * w, y - h], [x + w, y - h + w / 2], [x + w, y + w / 2], [x + 2 * w, y]], c[2]);
  const shade = (x, y, w, l) => poly([[x + w, y + w / 2], [x + 2 * w, y], [x + 2 * w + l, y + l * .3], [x + w + l, y + w / 2 + l * .3]], '#000');
  return `<svg viewBox="0 0 64 44" aria-hidden="true"><defs><filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${k === 'soft' ? 1.8 : .3}"/></filter></defs><rect width="64" height="44" fill="${p.ground}"/>${k === 'line' ? '' : `<g filter="url(#${id})" opacity="${{ model: .26, soft: .2, vivid: .32 }[k]}">${shade(10, 27, 11, 16)}${shade(33, 33, 8, 13)}</g>`}<g stroke="${p.edge}" stroke-width="${{ model: .7, soft: .4, line: 1.5, vivid: 1 }[k]}" stroke-linejoin="round">${box(10, 27, 11, 17, dim)}${box(33, 33, 8, 10, hot)}</g></svg>`;
}
// A base gives its values to this view alone, like any change here; what is not part of a base, such as the direction of the shadow, stays.
const useBase = k => { change(() => { const { name, ...p } = STYLES[k]; Object.assign(S.style, p, { preset: k }); }); panel(); const b = $(`[data-base=${k}]`); if (b) b.focus({ preventScroll: true }); };
function styleBar() {
  const b = $('#look-view'); if (!b) return; const s = scheme(), n = styleIn(S, s).name, on = !!s.st; b.replaceChildren(el('span', { textContent: n }), el('small', { textContent: baseOf(S.style) })); b.title = on ? `ביטול השינויים וחזרה ל"${n}"` : `הסגנון של המבט: "${n}"`; b.setAttribute('aria-label', `סגנון: ${n}. ${on ? 'חזרה לסגנון השמור' : 'כמו שנשמר'}`);
  const v = $('#look-save'); v.hidden = !on; v.dataset.tip = `עדכון "${n}"`; v.setAttribute('aria-label', v.dataset.tip); $('#look-tip').textContent = on ? 'השינויים חלים רק על המבט הזה. אייקון השמירה מעדכן את הסגנון בכל המבטים שלו.' : 'שינוי כאן חל על המבט הזה, עד שמעדכנים את הסגנון.';
}
function styleMenu(naming) {
  const s = scheme(), now = styleIn(S, s); nameMenu({ at: '#look-more', all: 'סגנונות', one: 'הסגנון', list: S.styles, now: now.id, tail: a => baseOf(a.style), uses: wearers, use: useStyle, canDrop: () => S.styles.length > 1, drop: dropStyle,
    rename: (a, t) => { change(() => { S.styles.find(q => q.id === a.id).name = t; }, 'view'); styleBar(); },
    acts: [['הוספת סגנון חדש', addStyle], ...(s.st ? [[`עדכון "${now.name}" לפי המבט`, keepStyle]] : []), ...(S.schemes.length > 1 ? [['שימוש בסגנון הזה בכל המבטים', sameStyle]] : [])] }, typeof naming === 'string' ? naming : undefined);
}
const back = ['ביטול', () => undo()];
function useStyle(a) { const s = scheme(); if (a.id === styleIn(S, s).id) return backToStyle(); const lost = s.st; change(() => { s.look = a.id; delete s.st; dressed(); }); panel(); note(`המבט "${s.name}" עבר לסגנון "${a.name}"` + (lost ? '. השינויים שלא נשמרו הוסרו' : ''), false, back); }
function backToStyle() { const s = scheme(); if (!s.st) return; change(() => { delete s.st; dressed(); }); panel(); note(`השינויים הוסרו, והמבט חזר לסגנון "${styleIn(S, s).name}"`, false, back); }
// The working copy follows what the view was given, and is not taken for a change of the panel. Called inside a change.
const dressed = () => { worn = {}; };
function addStyle() {
  const s = scheme(), id = uid(); let k = S.styles.length + 1; while (S.styles.some(a => a.name === 'סגנון ' + k)) k++;
  change(() => { S.styles.push({ id, name: 'סגנון ' + k, style: clone(S.style) }); s.look = id; delete s.st; dressed(); }, 'view'); panel(); styleMenu(id); note(`סגנון חדש נוסף, והמבט "${s.name}" משתמש בו`);
}
function keepStyle() { const s = scheme(), a = styleIn(S, s), k = wearers(a); change(() => { a.style = clone(S.style); delete s.st; dressed(); }, 'view'); panel(); note(`הסגנון "${a.name}" עודכן` + (k > 1 ? ` בכל ${k} המבטים שמשתמשים בו` : ''), false, back); }
function sameStyle() { const s = scheme(), a = styleIn(S, s); change(() => { for (const q of S.schemes) { q.look = a.id; if (s.st) q.st = clone(s.st); else delete q.st; } }, 'view'); panel(); note(`כל המבטים בסגנון "${a.name}"`, false, back); }
function dropStyle(a) { const k = wearers(a); change(() => { S.styles = S.styles.filter(q => q.id !== a.id); for (const s of S.schemes) if (s.look === a.id) s.look = S.styles[0].id; dressed(); }); panel(); note(`הסגנון "${a.name}" נמחק` + (k ? `. ${k > 1 ? k + ' מבטים עברו' : 'מבט אחד עבר'} ל"${S.styles[0].name}"` : ''), false, back); }
function orphans() {
  const ok = new Set(); model.parts.forEach(p => { if (p.alias) p.alias.forEach(a => ok.add(a)); else p.key.split('/').reduce((a, s) => { const k = a ? a + '/' + s : s; ok.add(k); return k; }, ''); });
  model.faces.forEach(f => ok.add(faceKey(model.parts[f.part], f)));
  return new Set(S.schemes.flatMap(s => Object.keys(s.paint)).filter(k => !ok.has(k) && !isCap(k))).size;
}

// ---------- state
let joined = false; // several changes that are one step for the user
const record = json => { ahead = []; past.push(json); if (past.length > 60) past.shift(); }, snap = () => { if (!joined) record(JSON.stringify(S)); };
const together = fn => { snap(); joined = true; try { fn(); } finally { joined = false; } };
// One step back or forward. Steps that changed nothing, or only which view is shown, are passed over.
function travel(from, to) {
  const bare = q => JSON.stringify({ ...q, cur: 0, style: 0, look: 0 }), now = JSON.stringify(S), same = bare(S); let next = null; while (from.length && !next) { next = JSON.parse(from.pop()); if (bare(next) === same) next = null; }
  if (!next) return false; to.push(now); S = next; worn = {}; wear(); alive(); return true;
}
// A type that is no longer there cannot stay in the hand.
function alive() { if (!S.fillTypes.some(t => t.id === fill)) fill = S.fillTypes[0].id; if (!S.arrowTypes.some(t => t.id === arrow)) arrow = S.arrowTypes[0].id; }
function change(fn, what = 'all') { snap(); fn(); after(what); }
// The model as it came, and what the user made of its land. Another smoothness or density makes the surface anew.
let raw = null, molded = '[]';
// The alternatives follow the model: whatever state comes in, their list is that of the model now.
function follow() { if (!S) return; const l = synced(raw, S.alts); if (l === S.alts || (!l.length && !S.alts)) return; if (l.length) S.alts = l; else delete S.alts; }
function mold() {
  follow();
  const sets = altMode ? null : S.alts, key = landKey(S.land) + altKey(sets); if (key === molded) return false; molded = key; const seen = R.camData; model = withLand(placed(raw, sets), S.land); model.title = raw.title; R.setModel(model); if (seen) R.setCamera(seen); aimed2 = null; openUnit2 = null;
  units = units.flatMap(u => (u.kind === 'group' ? [group(model, u.k)] : u.kind === 'body' ? [looseBody(R.m, u.part)] : [])); return true;
}
function after(what, live) { wear(); if (what !== 'view' && what !== 'light' && mold()) what = 'all'; if (film && film.on) { film.refresh(live || what !== 'film'); keep(); return; } if (what !== 'view' && aim()) what = 'all'; if (what === 'view') { if (R.n) R.present(); } else if (what === 'light') R.relight(S); else { if (what !== 'marks') { R.buildBase(S); regroup(); } if (what !== 'base') R.buildMarks(S); } overlay(); legend(); keep(); }
const store = () => { if (exporting) return keep(); /* the export walks through the views */ clearTimeout(timer); timer = 0; call('save_state', JSON.stringify(S)); };
function keep() { stir(); clearTimeout(timer); timer = setTimeout(store, 250); }
addEventListener('pagehide', () => { if (timer) store(); });
// ---------- the film screen
let film = null;
const floor = {}; // how far back and forth the film may go: what was done in the still pictures is undone there
function setMode(on) { if (on === film.on || exporting) return; if (on) { setBulb(false); closeMenu(); if (document.activeElement) document.activeElement.blur(); draft = sel = point = null; if (tool !== 'select') setTool('select'); dropUnits(); overlay(); Object.assign(floor, { past: past[past.length - 1], ahead: ahead[ahead.length - 1] }); const s = scheme(), c = drifted() && angle(R.camData);
    film.enter(() => { if (c) note(`הזווית שסובבת אליה ב"${s.name}" לא נשמרה, ולכן בסרטון מופיעה הזווית השמורה.`, false, ['שמירה כזווית חדשה', () => { if (S.schemes.includes(s)) change(() => { s.ang = newAngle(c); }); }]); }); } else film.leave(); $('#still-mode').setAttribute('aria-pressed', !on); $('#film-mode').setAttribute('aria-pressed', on); if (on) $('#hint').textContent = 'לוחצים על בניין בתמונה או על שכבה בציר הזמן ובוחרים אפקט · גוררים פס כדי להקדים או לאחר, ואת קצותיו כדי לקצר או להאריך · גוררים שלב כדי לשנות סדר · רווח: ניגון'; }
function undo(back) { const redo = back === true, go = () => (redo ? travel(ahead, past) : travel(past, ahead)); if (film.on) { film.pause(); const l = redo ? ahead : past; if (l.length && l[l.length - 1] === (redo ? floor.ahead : floor.past)) return note(redo ? 'אין מה לבצע שוב בסרטון' : 'אין עוד מה לבטל בסרטון. שינויים שנעשו בסטילס מבטלים שם.'); if (!go()) return note(redo ? 'אין מה לבצע שוב' : 'אין מה לבטל'); film.refresh(false, true); return keep(); } if (draft) { if (redo) return; draft.pts.pop(); if (!draft.pts.length) draft = null; return overlay(); } if (!go()) return note(redo ? 'אין מה לבצע שוב' : 'אין מה לבטל'); poured = null; if (!item(sel)) sel = null; point = null; marked = new Set(); after('all'); panel(); tabs(); }
function all() { stir(); wear(); mold(); aim(); R.buildBase(S); regroup(); R.buildMarks(S); tabs(); panel(); overlay(); legend(); }

// ---------- layout
function fit() {
  if (!R.camData || exporting) return; const b = $('#stage').getBoundingClientRect(), a = R.camData.w / R.camData.h, w = Math.min(b.width - 32, (b.height - 32) * a), h = w / a;
  const f = $('#frame'); f.style.width = Math.round(w) + 'px'; f.style.height = Math.round(h) + 'px';
  R.resize(w, h, Math.min(devicePixelRatio || 1, 2)); $('#over').setAttribute('viewBox', `0 0 ${R.W} ${R.H}`); overlay(); if (film && film.on) { film.resized(); film.light(); } else legend();
}
let noted = 0;
const note = (t, bad, act) => { // over the picture, and gone after a while. `act`: a way back, [name, what it does]
  const n = $('#note'); n.textContent = t; n.className = (bad ? 'bad' : '') + (t ? ' on' : ''); if (act) n.append(' ', el('button', { textContent: act[0], onclick: () => { note(''); act[1](); } })); clearTimeout(noted); if (t) noted = setTimeout(() => n.classList.remove('on'), bad || act ? 9000 : Math.max(3500, t.length * 75));
};
const busy = t => { $('#busy').textContent = t; $('#busy').hidden = !t; };

// The angle on the screen, when it is not the saved one: a new view starts from what is seen, and leaving a view does not lose it in silence.
const turned = () => (drifted() ? { ang: newAngle(R.camData) } : {}); // inside a change
function leave(fn) { const s = scheme(), c = drifted() && angle(R.camData); fn(); if (c && s !== scheme() && S.schemes.includes(s)) note(`הזווית שסובבת אליה ב"${s.name}" לא נשמרה.`, false, ['שמירה כזווית חדשה', () => { change(() => { s.ang = newAngle(c); }); note(`הזווית "${angleIn(s).name}" נוספה למבט "${s.name}"`); }]); }
const newView = () => { change(() => { S.schemes.push({ id: uid(), name: 'מבט ' + (S.schemes.length + 1), paint: {}, items: [], look: styleIn(S, scheme()).id, ...(scheme().st ? { st: clone(scheme().st) } : {}), ...turned() }); S.cur = S.schemes.length - 1; cutTurn(); }); sel = null; tabs(); panel(); };
// What the film knows about an element by its id goes along with the copy.
const renamed = (q, a, b) => { const s = k => (k === a ? b : k.endsWith('/' + a) ? k.slice(0, -a.length) + b : k); return typeof q === 'string' ? s(q) : Array.isArray(q) ? q.map(v => renamed(v, a, b)) : q && typeof q === 'object' ? Object.fromEntries(Object.entries(q).map(([k, v]) => [s(k), renamed(v, a, b)])) : q; };
// A copy with ids of its own. It is not hidden in the film, and what is built in the view is not built again in the copy.
function twin(s) {
  const c = JSON.parse(JSON.stringify(s)); c.id = uid(); c.name += ' (עותק)'; c.items.forEach(i => { const old = i.id; i.seed = i.seed || old; i.id = uid(); if (c.vid) c.vid = renamed(c.vid, old, i.id); }); if (c.vid) { delete c.vid.off; delete c.vid.rise; } return c;
}
const copyView = () => { change(() => { const c = Object.assign(twin(scheme()), turned()); S.schemes.splice(S.cur + 1, 0, c); S.cur++; }); sel = null; tabs(); panel(); };
const cards = new Map(); // the button of each view, kept, so that a second click finds the same one
function tabs() {
  camBar(drifted()); const t = $('#tabs'), list = S.schemes.map((s, i) => { let c = cards.get(s.id); if (!c) cards.set(s.id, c = card(s.id)); c.lastChild.textContent = c.title = s.name || 'ללא שם'; c.setAttribute('aria-pressed', i === S.cur); return c; });
  for (const k of cards.keys()) if (!S.schemes.some(s => s.id === k)) { cards.delete(k); shots.delete(k); }
  if (list.length !== t.children.length || list.some((c, i) => t.children[i] !== c)) t.replaceChildren(...list);
  if (t.scrollWidth > t.clientWidth && tabs.at !== scheme().id) t.children[S.cur].scrollIntoView({ block: 'nearest', inline: 'nearest' }); tabs.at = scheme().id;
}
const indexOf = id => S.schemes.findIndex(s => s.id === id), show = i => { if (i !== S.cur && S.schemes[i]) leave(() => { S.cur = i; sel = draft = null; point = null; cutTurn(); all(); }); };
function card(id) {
  const c = el('button', { className: 'card', 'data-view': id, onclick: () => { if (!sorting()) show(indexOf(id)); }, ondblclick: () => renameCard(id), onpointerdown: e => sortCard(e, id, S.schemes.map(s => s.id), k => cards.get(k), placeView), oncontextmenu: e => { e.preventDefault(); cardMenu(id, e.clientX, e.clientY); } }, shotOf(id), el('span')); return c;
}
function placeView(id, to) { const i = indexOf(id), now = scheme(); if (to < 0 || to >= S.schemes.length || to === i) return; change(() => { S.schemes.splice(to, 0, ...S.schemes.splice(i, 1)); S.cur = S.schemes.indexOf(now); }, 'marks'); tabs(); panel(); }
function cardMenu(id, x, y) {
  const i = indexOf(id), n = S.schemes.length; showMenu('מבט', [['שינוי שם', '', () => renameCard(id)], ['שכפול', '', () => { show(indexOf(id)); copyView(); }], ...(i > 0 ? [['הזזה ימינה', '', () => placeView(id, i - 1)]] : []), ...(i < n - 1 ? [['הזזה שמאלה', '', () => placeView(id, i + 1)]] : []), ...(n > 1 ? [['מחיקה', '', () => dropView(id)]] : [])], x, y);
}
function renameCard(id) {
  const c = cards.get(id), s = S.schemes[indexOf(id)]; let done = false; const end = keep => { if (done) return; done = true; const n = f.value.trim(); c.append(name); box.replaceWith(c); c.prepend(shotOf(id)); if (keep && n && n !== s.name) change(() => { S.schemes[indexOf(id)].name = n; }, 'marks'); tabs(); panel(); };
  const name = c.lastChild, f = el('input', { type: 'text', value: s.name, 'aria-label': 'שם המבט', onkeydown: e => { e.stopPropagation(); if (e.key === 'Enter') end(true); else if (e.key === 'Escape') { e.preventDefault(); end(false); } }, onblur: () => end(true) }), box = el('div', { className: 'card' }, shotOf(id), f); c.replaceWith(box); f.focus(); f.select();
}
// ---------- the small pictures of the views. A second, small renderer makes them while the hand rests, so the large picture is never disturbed.
const shots = new Map(); let mini = null, job = null, due = 0, asked = false, pause = 900; // `due`: when something last changed. `pause`: how long to rest first; longer where a model is heavy
const shotOf = id => { let q = shots.get(id); if (!q) shots.set(id, q = { c: el('canvas', { width: 256, height: 132 }), sig: '' }); return q.c; };
const stir = () => { asked = true; due = performance.now(); job = null; };
function smallRenderer() {
  const r = new Renderer(el('canvas')), pickOwn = r.setPick; r.sun.shadow.mapSize.set(2048, 2048); r.face = () => false; // the large picture turns the trees and people
  r.setPick = function () { if (this.m !== R.m || !R.pick) return pickOwn.call(this); this.shape = (this.shape || 0) + 1; this.pick = R.pick; this.diag = R.diag; }; return r;
}
const sigOf = s => JSON.stringify([s.paint, s.items, s.hide, s.alt, s.noLand, s.cuts && [s.cuts, (S.cuts || []).filter(c => s.cuts[c.id])], angleOf(s), page, styleOf(S, s), S.land, S.cut, S.fillTypes, S.arrowTypes, S.icons.map(q => q.id)]);
function miniature(now) {
  if (!asked || altMode || mini === false || document.hidden || R.n < R.max || going || draft || pressed || now - Math.max(due, busyAt) < pause) return;
  try {
    if (!job) {
      const want = [scheme(), ...S.schemes.filter(s => s !== scheme())].map(s => [s, sigOf(s)]).find(([s, g]) => { shotOf(s.id); const q = shots.get(s.id); return q.sig !== g || q.model !== model; }); if (!want) { asked = false; return; }
      const [s, sig] = want, t = performance.now(); mini = mini || smallRenderer(); if (mini.m0 !== model) mini.setModel(model); const w = 256, h = Math.max(132, Math.round(w * page.h / page.w)); if (mini.W !== w || mini.H !== h) mini.resize(w, h, 1);
      const st = { ...S, cur: 0, schemes: [clone(s)], style: styleOf(S, s) }; mini.max = Math.min(12, R.samples); mini.setCamera({ ...angle(angleOf(s)), ...page }); mini.buildBase(st); mini.buildMarks(st); job = { s, sig, model }; pause = Math.max(900, Math.min(6000, (performance.now() - t) * 5)); return;
    }
    if (!mini.ready()) return; if (mini.n < mini.max) { mini.step(true); mini.sent(); return; }
    mini.present(); const q = shots.get(job.s.id); if (q) { const x = q.c.getContext('2d'), v = mini.cv; x.drawImage(v, 0, (v.height - 132) / 2, 256, 132, 0, 0, 256, 132); q.sig = job.sig; q.model = job.model; } job = null;
  } catch (e) { console.warn('views without pictures:', e.message); mini = false; job = null; }
}

const TOOL_ICONS = {
  select: '<path class="s" d="M6 3.5v15l4-3.6 2.6 5.6 2.4-1.1-2.6-5.5H18z"/>',
  paint: '<g transform="translate(-.5 -.5)"><path d="m10.500 3.500 9 9-8 8a1.800 1.800 0 0 1-2.500 0L3 14.500A1.800 1.800 0 0 1 3 12z"/><path class="s" d="M2.800 13h16.600l-7.700 7.300a1.700 1.700 0 0 1-2.200 0z"/><path d="M8 6 5.500 3.500"/><path class="s" d="M21.500 15.500s2 3 2 4.400a2 2 0 0 1-4 0c0-1.400 2-4.400 2-4.400z"/></g>',
  area: '<path d="M11 18.500 6 20 3.500 7.500 15 3.500l3 5" stroke-dasharray="2.800 2.300"/><g class="s"><circle cx="6" cy="20" r="1.600"/><circle cx="3.500" cy="7.500" r="1.600"/><circle cx="15" cy="3.500" r="1.600"/></g><g transform="translate(9.200 8.800) scale(.64)" stroke-width="2.400"><path d="m11 3 8 8-7.500 7.500a1.500 1.500 0 0 1-2.100 0L3.900 13a1.500 1.500 0 0 1 0-2.100z"/><path class="s" d="M3.600 12h14.400l-6.800 6.600a1.400 1.400 0 0 1-1.600 0z"/><path class="s" d="M20.500 14.500s1.700 2.600 1.700 3.800a1.700 1.700 0 0 1-3.400 0c0-1.200 1.700-3.800 1.700-3.800z"/></g>',
  shape: '<path d="M3.500 12.500h9v8h-9z"/><circle cx="16.500" cy="15.500" r="4.700"/><path d="M11 3l4.500 7h-9z"/>',
  arrow: '<path d="M4 19C5 11 10 8 18 7.500"/><path d="m14 3.500 5 4-4.500 4.500"/>',
  vert: '<path d="M12 17V4M7.500 8.500 12 4l4.500 4.500M5 20.500h14"/>',
  pin: '<path d="M12 21.500s7-6.300 7-11.500a7 7 0 0 0-14 0c0 5.200 7 11.500 7 11.500z"/><circle class="s" cx="12" cy="10" r="2.300"/>',
  text: '<path d="M5 7.500V4.500h14v3M12 4.500v15M9 19.500h6"/>',
  alt: '<path d="m12 12.500 9 4-9 4-9-4z"/><path class="s" d="M4 4h6v10.700l-3-1.400-3 1.400z"/><path d="M14 8h6v6.700l-3-1.400-3 1.400z" stroke-dasharray="2 1.700"/>',
  cut: '<path d="m11 4.500-7.500 4v8.500l7.500 4M11 4.500l3 1.600M11 12.500 3.500 8.500"/><path class="s" d="m14.500 7.500 6-3.500v12l-6 3.500z"/>',
  clean: '<path d="M3 5.500h6M3 9.500h3" stroke-dasharray="2 2"/><path d="m14.500 5 6 6-8 8h-4l-3.500-3.500a1.200 1.200 0 0 1 0-1.700zM10 9.500l6 6M12.500 19h8"/>',
  scatter: '<circle cx="8" cy="8.500" r="5"/><path d="M8 9.500v11"/><circle class="s" cx="18" cy="9.500" r="1.800"/><path d="M18 13v4.500M15.800 14h4.400M18 17.500l-1.600 3M18 17.500l1.600 3"/>',
};
const TOOLS = { select: ['בחירה', 'לחיצה בוחרת גוף או אלמנט, Shift מוסיף עוד · גרירה על שטח ריק: מסגרת בחירה · Ctrl וגרירה: עותק · חצים: הזזה · לחיצה כפולה: כניסה לקבוצה או עריכת טקסט'], paint: ['דלי צבע', 'לחיצה צובעת את הקבוצה שמתחת לסמן · לחיצה כפולה נכנסת רמה אחת פנימה וצובעת שם · Shift ולחיצה: דגימת צבע · Esc: רמה החוצה'], area: ['ציור פוליגון', 'לוחצים על פינות הפוליגון. Enter או לחיצה כפולה לסיום, Esc מבטל וחוזר לבחירה.'], shape: ['צורות', 'בוחרים צורה בפאנל ולוחצים על המשטח: קרקע, גג או קיר.'], arrow: ['חץ', 'הלחיצה הראשונה קובעת את הגובה, והשאר נשארות באותו מישור. Enter או לחיצה כפולה לסיום.'], vert: ['חץ אנכי', 'לחיצה על המודל, ואז לחיצה מעל או מתחת לקביעת האורך והכיוון.'], pin: ['אייקון', 'לחיצה על המודל מציבה אייקון.'], text: ['טקסט', 'כותבים את הטקסט בצד. על המשטח: שתי לחיצות לאורך הכיוון. מול הצופה: לחיצה אחת.'], alt: ['חלופות', 'כמה תצורות על אותו אתר, ובכל מבט רואים אחת · מגדירים אותן בסקצ\'אפ, בקבוצה בשם "חלופות"'], cut: ['חתך', 'לחיצה על בניין פותחת חתך דרכו · גוררים את החץ כדי להזיז · לחיצה במקום אחר מעבירה את החתך לשם · Esc: סיום'], clean: ['ניקוי קווים', 'מסמנים קווים מיותרים של המודל ומוחקים. Delete מוחק, Esc מבטל את הסימון.'], scatter: ['עצים ואנשים', 'לוחצים נקודות לאורך קו ו־Enter מסיים. נקודה אחת ו־Enter מציבים פריט בודד.'] };
// The letters are places on the keyboard, so they work in a Hebrew layout too. B, R, E and the space bar are as in SketchUp.
const LETTERS = { select: 'V', paint: 'B', area: 'P', shape: 'R', arrow: 'A', vert: 'U', pin: 'I', text: 'T', cut: 'C', alt: 'H', clean: 'E', scatter: 'G' }, BY_KEY = Object.fromEntries(Object.entries(LETTERS).map(([k, l]) => ['Key' + l, k]));
function setTool(t) { cutMode = ''; if (t !== 'alt' && altMode) altEnd(); if (t === 'cut' && !(cutNow() && cutOn(cutNow()))) cutId = ((S.cuts || []).find(c => cutOn(c)) || (S.cuts || [])[0] || {}).id || null; if (bulb && t !== 'select') setBulb(false); if (t !== tool) { marked = new Set(); box = null; nearLine = null; restoring = false; } tool = t; if (t === 'clean') look4(); if (t !== 'select') reveal(); draft = null; sel = t === 'select' ? sel : null; point = null; hover = null; aimed2 = null; panel(); overlay(); }

// ---------- alternatives: designs for one site, one of which shows in each view
let altMode = '', altId = null, altLeft = [], altSeen = null; // 'pin': the clicks give the common point, one for each of `altLeft`. The model stands meanwhile as it was built, side by side.
const altSets = () => (S.alts || []).filter(a => live(a).length), altNow = () => altSets().find(a => a.id === altId) || altSets()[0] || null, altKept = (what, o, make) => { const m = raw.alted || (raw.alted = new Map()), k = what + JSON.stringify([o.keys, o.tag]); if (!m.has(k)) m.set(k, make()); return m.get(k); }, altParts = o => altKept('p', o, () => raw.parts.flatMap((P, i) => (holds(raw, o, P) ? [i] : [])));
function altStart(mode) { if (!altMode) altSeen = [S.cur, R.camData]; altMode = mode; hover = null; dropUnits(); aimed2 = null; all(); }
function altEnd() { if (!altMode) return; altMode = ''; altLeft = []; altPins = hover = null; const seen = altSeen; altSeen = null; if (seen && seen[0] === S.cur) look(seen[1]); all(); }
// The room a design takes up in plan, as it was built.
const altBox = o => altKept('b', o, () => boxNow(o));
function boxNow(o) { const on = new Set(altParts(o)), b = [Infinity, Infinity, -Infinity, -Infinity, -Infinity]; for (let t = 0; t < raw.tris; t++) if (on.has(raw.faces[raw.triFace[t]].part)) for (let i = t * 9; i < t * 9 + 9; i += 3) { b[0] = Math.min(b[0], raw.pos[i]); b[1] = Math.min(b[1], raw.pos[i + 2]); b[2] = Math.max(b[2], raw.pos[i]); b[3] = Math.max(b[3], raw.pos[i + 2]); b[4] = Math.max(b[4], raw.pos[i + 1]); } return b; }
// Designs that stand elsewhere in the model and have no common point yet.
const altApart = a => { const [f, ...l] = live(a).map(altBox); return !f ? [] : live(a).slice(1).filter((o, i) => !o.pt && l[i][0] < Infinity && (l[i][0] > f[2] || l[i][2] < f[0] || l[i][1] > f[3] || l[i][3] < f[1])); };
function altClick(e, x, y) {
  if (altMode === 'pin') {
    const p = cornerAt(x, y), a = altNow(), o = a && a.opts.find(q => q.id === altLeft[0]); if (!o) return altEnd(); if (!p) return note('מתקרבים ולוחצים על פינה של המודל. נקודה על משטח לא מספיק מדויקת', true); const w = R.toWorld(p);
    altPins[o.id] = w; altLeft = altLeft.slice(1); if (altLeft.length) return altClose();
    const pins = altPins, first = live(a)[0]; altPins = null; change(() => { if (pins[first.id]) { const was = a.at, d = moveOf(a, first); a.at = pins[first.id].map((v, i) => v + (d ? d[i] : 0)); if (was) for (const q of a.opts) if (q.pt && !pins[q.id]) q.pt = q.pt.map((v, i) => v + a.at[i] - was[i]); } for (const q of a.opts) if (pins[q.id]) q.pt = pins[q.id]; });
    altEnd(); const far = a.opts.filter(q => pins[q.id] && q !== first).map(q => `${q.name}: ${metres(Math.hypot(...moveOf(a, q)))}`), high = live(a).filter(q => Math.abs((moveOf(a, q) || [0, 0, 0])[2]) > .02).map(q => q.name); return high.length ? note(`שימו לב: יש הפרש גובה ב${high.join(', ')}. אם לא נלחצה אותה פינה בדיוק, מאפסים אותו בצד`, true) : note(`כל החלופות על אותה נקודה. הוזזו בתצוגה בלבד: ${far.join(' · ')}`);
  }
  note(altNow() ? 'בוחרים בצד איזו חלופה מוצגת במבט הזה' : 'את החלופות מגדירים בסקצ\'אפ. ההסבר בצד');
}
let altPins = null; // the points given so far
function altPin(list) { altPins = {}; altLeft = list; altStart('pin'); altClose(); }
// The next design fills the picture, so that a corner can be told from the one a floor above it.
function altClose() { const o = altNow().opts.find(q => q.id === altLeft[0]), [x0, z0, x1, z1, top] = altBox(o); if (!isFinite(x0)) return; const p = [[x0, model.min[1], z1], [x1, top, z0]].map(q => inches(R.toWorld({ x: q[0], y: q[1], z: q[2] }))); go(frameAll(R.camData, p[0], p[1], page.w / page.h)); panel(); overlay(); }
// The corner of the model that is nearest to the pointer: an end of a line, close to what is under it.
function cornerAt(x, y) {
  const h = R.hit(x, y); if (!h) return null; const p = lineTable(R.m).pos, reach = R.unit * 100 / R.H * 14 * 2.5, q = h.point; let best = null, d = 14;
  for (let i = 0; i < p.length; i += 3) { const a = p[i] - q.x, b = p[i + 1] - q.y, c = p[i + 2] - q.z; if (a > reach || a < -reach || b > reach || b < -reach || c > reach || c < -reach) continue; const v = q.clone().set(p[i], p[i + 1], p[i + 2]), [u, w] = R.project(v), l = Math.hypot(u - x, w - y) + v.distanceTo(q) / reach; if (l < d) { d = l; best = v; } }
  return best;
}
function drawAlts(s) {
  const a = altNow(); for (const set of altSets()) for (const o of live(set)) {
    const b = altBox(o); if (b[0] === Infinity) continue; if (set === a) for (const k of o.keys || []) { const u = cutBody(k); if (u.tris.length) { drawBox(s, u, 'boxhalo'); drawBox(s, u, 'unitbox'); } }
    const [x, y] = R.project(R.focus.clone().set((b[0] + b[2]) / 2, b[4], (b[1] + b[3]) / 2)), next = altMode === 'pin' && altLeft[0] === o.id, t = s('text', { x, y: y - 12, class: 'altname' + (next ? ' on' : '') }); t.textContent = o.name;
  }
  if (altMode === 'pin') for (const k in altPins || {}) { const [x, y] = R.project(R.toLocal(altPins[k])); s('circle', { cx: x, cy: y, r: 6, class: 'altpin' }); }
}
const setAlt = (a, s, v) => { s.alt = { ...s.alt, [a.id]: v }; };
const altPick = (a, s, i) => { const o = shownOpt(a, s); return row(a.name, pickOne({ ...Object.fromEntries(live(a).map(q => [q.id, q.name])), '': 'ללא' }, o ? o.id : '', v => { change(() => setAlt(a, s, v)); panel(); }, `${a.name} במבט ${s.name}`)); };
function altPanel() {
  const sets = altSets(), a = altNow(), sc = scheme(), set = (fn, what = 'all') => { change(fn, what); panel(); overlay(); }, out = [];
  if (altMode === 'pin' && a) { const o = a.opts.find(q => q.id === altLeft[0]), n = Object.keys(altPins || {}).length; return sec('נקודה משותפת', el('p', { textContent: n ? 'עכשיו על אותה פינה בדיוק ב' : 'לוחצים על פינה ברורה, למשל פינת המגרש או המסד, ב' }, el('b', { textContent: `"${o ? o.name : ''}"` })), el('p', { className: 'dim', textContent: `${n + 1} מתוך ${n + altLeft.length}. הסמן נצמד לפינות של המודל. אפשר לסובב ולהתקרב בין לחיצה ללחיצה.` }), el('button', { className: 'ghost', textContent: 'ביטול', onclick: () => altEnd() })); }
  if (altMode === 'pin') return altEnd(), sec('חלופות');
  if (!a) return sec('חלופות', el('p', { textContent: 'את החלופות מגדירים בסקצ\'אפ, ב־Outliner:' }), el('ol', { className: 'how' }, el('li', { textContent: 'כל חלופה היא קבוצה עם שם.' }), el('li', { textContent: 'מקבצים את כולן יחד לקבוצה בשם "חלופות".' }), el('li', { textContent: 'לוחצים כאן "רענון מהמודל".' })), el('p', { className: 'dim', textContent: 'חלופה יכולה להיות מוסתרת בסקצ\'אפ. מה שמשותף לכולן, כמו מגרש ושכנים, נשאר מחוץ לקבוצה. לעוד מגרש: "חלופות צפון", "חלופות דרום".' }));
  if (sets.length > 1) out.push(row('אתר', pickOne(Object.fromEntries(sets.map(q => [q.id, q.name])), a.id, v => { altId = v; panel(); overlay(); }, 'אתר')));
  const l = live(a), now = shownOpt(a, sc), base = l.find(o => o.pt) || l[0];
  out.push(el('p', { className: 'dim', textContent: 'מה מוצג במבט הזה:' }), el('div', { className: 'alts', role: 'radiogroup', 'aria-label': `${a.name} במבט הזה` }, ...[...l, null].map(o => { const d = o && moveOf(a, o); return el('div', { className: 'altrow' }, el('label', {}, el('input', { type: 'radio', name: 'alt', checked: o === now, onchange: () => set(() => setAlt(a, sc, o ? o.id : '')) }), el('span', { textContent: o ? o.name : 'ללא' })),
    ...(d && Math.hypot(...d) > .001 ? [el('small', { textContent: `מוזזת בתצוגה ${metres(Math.hypot(d[0], d[1]))}` })] : []), ...(d && Math.abs(d[2]) > .02 ? [el('small', { className: 'warn' }, `${d[2] > 0 ? 'הוגבהה' : 'הונמכה'} ב־${metres(Math.abs(d[2]))} `, el('button', { className: 'link', textContent: 'איפוס הגובה', onclick: () => set(() => { o.pt = [o.pt[0], o.pt[1], a.at[2]]; }) }))] : [])); })));
  if (l.length > 1) {
    const apart = altApart(a); out.push(el('button', { id: 'alt-views', textContent: 'מבט לכל חלופה', title: 'משכפל את המבט הנוכחי לכל חלופה שאין לה עדיין מבט משלה: אותה זווית, אותם סימונים', onclick: () => altViews(a) }));
    if (apart.length) out.push(el('p', { textContent: 'החלופות עומדות זו ליד זו. כדי להניח אותן על אותו מקום לוחצים על אותה פינה בכל אחת.' }));
    if (apart.length || a.at) out.push(el('button', { id: 'alt-pin', className: apart.length ? 'main' : 'ghost', textContent: a.at ? (apart.length ? 'השלמת הנקודה המשותפת' : 'קביעת הנקודה מחדש') : 'קביעת נקודה משותפת', onclick: () => altPin((a.at && apart.length ? [base, ...apart.filter(o => o !== base)] : l).map(o => o.id)) }));
  }
  out.push(el('p', { className: 'dim', textContent: raw.holders.has(a.id) ? 'הרשימה והשמות מגיעים מה־Outliner בסקצ\'אפ ומתעדכנים ברענון.' : 'החלופות האלה סומנו ידנית בגרסה קודמת. עכשיו מגדירים אותן ב־Outliner, בקבוצה בשם "חלופות".' })); if (!raw.holders.has(a.id)) out.push(el('button', { className: 'ghost', textContent: 'הסרת ההגדרה הישנה', onclick: () => set(() => { S.alts = S.alts.filter(q => q !== a); if (!S.alts.length) delete S.alts; }) }));
  return sec('חלופות', ...out);
}
// A copy of the view for every other design that no view shows yet.
function altViews(a) { const now = shownOpt(a, scheme()), have = new Set(S.schemes.map(s => (shownOpt(a, s) || {}).id)), l = live(a).filter(o => o !== now && (!have.has(o.id))); const need = l.length ? l : []; if (!need.length) return note('לכל חלופה כבר יש מבט'); change(() => { let i = S.cur; for (const o of need) { const c = twin(scheme()); c.name = o.name; setAlt(a, c, o.id); S.schemes.splice(++i, 0, c); } }); tabs(); panel(); note(need.length === 1 ? `נוסף מבט: ${need[0].name}` : `נוספו ${need.length} מבטים`, false, ['ביטול', () => undo()]); }

// ---------- section cuts: a plane that opens the model, in the views where it is switched on
let cutId = null, cutMode = '', cutHeavy = 0; // `cutMode`: what the next click in the picture does: 'new' or 'only'
const cutNow = () => (S.cuts || []).find(c => c.id === cutId) || null, cutOn = (c, s = scheme()) => !!(s.cuts && s.cuts[c.id]);
// How a cut is painted in the open view: to read, and to write.
const cutSeen = c => { const v = (scheme().cuts || {})[c.id]; return v && v !== true ? v : {}; }, cutPaint = c => { const s = scheme(); if (!s.cuts || typeof s.cuts[c.id] !== 'object') s.cuts = { ...s.cuts, [c.id]: {} }; return s.cuts[c.id]; };
// In a view without a cut the tool is put down: what is there can be edited at once.
function cutTurn() { cutMode = ''; if (tool !== 'cut') return; const c = (S.cuts || []).find(q => cutOn(q)); if (c) { if (!cutNow() || !cutOn(cutNow())) cutId = c.id; } else tool = 'select'; }
const setCutOn = (c, s, on) => { s.cuts = { ...s.cuts }; if (on) s.cuts[c.id] = true; else delete s.cuts[c.id]; if (!Object.keys(s.cuts).length) delete s.cuts; };
const cutFull = s => Object.keys(s.cuts || {}).length >= MOST;
// Where a cut can be: the box of what it cuts, along its direction.
function cutRoom(c) {
  let a = model.min, b = model.max; if (c.only) { a = [Infinity, Infinity, Infinity]; b = a.map(v => -v); for (const k of c.only) for (const t of cutBody(k).tris) for (let i = t * 9; i < t * 9 + 9; i++) { a[i % 3] = Math.min(a[i % 3], model.pos[i]); b[i % 3] = Math.max(b[i % 3], model.pos[i]); } if (!isFinite(a[0])) { a = model.min; b = model.max; } }
  const n = normalOf({ ...c, flip: false }), t = [-n[2], 0, n[0]], all = Array.from({ length: 8 }, (_, i) => [i & 1 ? b[0] : a[0], i & 2 ? b[1] : a[1], i & 4 ? b[2] : a[2]]), of = v => all.map(p => p[0] * v[0] + p[1] * v[1] + p[2] * v[2]), D = of(n), U = of(t), q = R.toLocal(c.pt);
  return { n, t, lo: Math.min(...D), hi: Math.max(...D), u0: Math.min(...U), u1: Math.max(...U), a, b, d: n[0] * q.x + n[1] * q.y + n[2] * q.z };
}
const bodies = new Map(); const cutBody = k => { let u = bodies.get(k); if (!u || u.m !== model) bodies.set(k, u = model.parts.some(P => P.key === k && P.alias) ? looseBody(model, model.parts.findIndex(P => P.key === k)) : group(model, k)); return u; };
// The plane at `d`, in the middle of what it cuts.
function putCut(c, d) { const r = cutRoom(c), u = (r.u0 + r.u1) / 2, x = Math.min(r.hi - .01, Math.max(r.lo + .01, d)); c.pt = R.toWorld(c.kind === 'h' ? { x: (r.a[0] + r.b[0]) / 2, y: x, z: (r.a[2] + r.b[2]) / 2 } : { x: r.n[0] * x + r.t[0] * u, y: r.a[1], z: r.n[2] * x + r.t[2] * u }); }
// The picture follows the hand, in a heavy model a few times a second or when the hand rests; the frame of the plane follows at once.
let cutLast = 0, cutWait = 0;
function cutMoved(done) {
  clearTimeout(cutWait); const t = performance.now(), rest = cutHeavy > 90 ? (cutHeavy > 500 ? 250 : cutHeavy * 1.5 - (t - cutLast)) : 0; if (!done && rest > 0) { cutWait = setTimeout(() => { cutHeavy = Math.min(cutHeavy, 90); cutMoved(); }, rest); return overlay(); }
  after('all'); cutLast = performance.now(); cutHeavy = cutLast - t;
}
const freeName = () => { const l = [...'אבגדהוזחטיכלמנ']; return 'חתך ' + (l.find(x => !(S.cuts || []).some(c => c.name === 'חתך ' + x)) || (S.cuts || []).length + 1); };
function newCut(x, y) {
  const h = R.hit(x, y); if (!h) return note('לוחצים על המודל, במקום שבו עובר החתך', true); if (cutFull(scheme())) return note(`עד ${MOST} חתכים פעילים במבט אחד`, true);
  const P = model.parts[h.part], room = u => { const l = boxOf(model, u.tris).map(([a, b]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])); return l.length && Math.min(...l) > 3.5; }, inner = P.alias ? [] : groupsOf(model, P).reverse().map(k => group(model, k)), u = P.alias ? looseBody(model, h.part) : inner.find(room) || inner[inner.length - 1], at = u.tris.flatMap(t => [0, 3, 6].map(v => [model.pos[t * 9 + v], model.pos[t * 9 + v + 1], model.pos[t * 9 + v + 2]])), box = boxOf(model, u.tris), e = box[0], w = Math.atan2(e[1][2] - e[0][2], e[1][0] - e[0][0]) * 180 / Math.PI;
  // Through the smallest group under the click that is large enough to be a building or a wing of one, not a window. Along its walls, and open towards the viewer.
  const c = { id: uid(), name: freeName(), kind: 'v', a: 0, pt: R.toWorld(h.point), at: R.toWorld(h.point) }, seen = a => { const n = normalOf({ kind: 'v', a }); return -(n[0] * R.dir.x + n[2] * R.dir.z); }; c.a = [0, 90, 180, 270].map(k => Math.round((w + k + 720) % 360 * 10) / 10).sort((a, b) => seen(b) - seen(a))[0];
  const n = normalOf(c), D = at.map(p => p[0] * n[0] + p[2] * n[2]), mid = at.length ? (Math.min(...D.slice(0, 1e5)) + Math.max(...D.slice(0, 1e5))) / 2 : 0, big = isLand(u) || R.lands.has(h.part) || (P.y1 - P.y0) * 8 < box.reduce((s, q) => Math.max(s, Math.hypot(q[1][0] - q[0][0], q[1][2] - q[0][2])), 0); change(() => { putCut(c, big ? h.point.x * n[0] + h.point.z * n[2] : mid); S.cuts = [...(S.cuts || []), c]; setCutOn(c, scheme(), true); }); cutId = c.id; cutMode = ''; panel(); overlay();
}
function cutClick(e, x, y) {
  const c = cutNow(), g = c && !cutMode && cutOn(c) && cutGrip(c); if (g && Math.hypot(g[0] - x, g[1] - y) < 16) { drag = { cut: c, x, y, before: JSON.stringify(S), d: cutRoom(c).d, spot: cutArrow(c).spot }; $('#over').setPointerCapture(e.pointerId); return; }
  if (cutMode === 'only' && c) { const h = R.hit(x, y); if (!h) return; const P = model.parts[h.part], k = groupsOf(model, P)[0], had = c.only || []; change(() => { const l = e.shiftKey ? (had.includes(k) ? had.filter(q => q !== k) : [...had, k]) : [k]; if (l.length) c.only = l; else delete c.only; const r = cutRoom(c); if (r.d <= r.lo + .02 || r.d >= r.hi - .02) putCut(c, (r.lo + r.hi) / 2); }); if (!e.shiftKey) cutMode = ''; panel(); return overlay(); }
  if (cutMode === 'fill' && c && cutOn(c)) return cutFill(c, R.hit(x, y), e.shiftKey);
  if (cutMode !== 'new' && c && !cutOn(c)) return note(`"${c.name}" כבוי במבט הזה. מפעילים אותו בצד, או "+ חתך נוסף"`); if (cutMode === 'new' || !c) return newCut(x, y); const h = R.hit(x, y); if (!h) return; const n = normalOf({ ...c, flip: false }); change(() => { c.at = R.toWorld(h.point); putCut(c, h.point.x * n[0] + h.point.y * n[1] + h.point.z * n[2]); }); panel(); overlay();
}
// The colour goes to the whole group under the click, wherever the cut goes through it; with Shift only to the innermost one. '' takes a colour off.
let cutTint = '#d2512c'; const TINTS = ['#d2512c', '#e3a33b', '#6f9a5b', '#3f7fa6', '#7b5ea7', '#8d8782', CUT_COLOR, '#ffffff'], capsIn = (c, k) => R.m.faces.some(f => f.cap === c.id && holds(R.m, { keys: [k] }, R.m.parts[f.part]));
function cutFill(c, h, deep) {
  if (!h) return; const P = R.m.parts[h.part], k = deep ? P.key : groupsOf(R.m, P)[0]; if (!capsIn(c, k)) return note('הקבוצה הזו לא נחתכת. לוחצים על קבוצה שהחתך עובר בה', true);
  change(() => { const w = cutPaint(c), g = Object.fromEntries(Object.entries(w.groups || {}).filter(([q]) => q !== k && !q.startsWith(k + '/'))); if (cutTint) g[k] = cutTint; if (Object.keys(g).length) w.groups = g; else delete w.groups; }, 'base'); panel(); overlay();
}
function cutFaces(c, set) {
  const w = cutSeen(c), tint = w.color || CUT_COLOR, rest = name => el('div', { className: 'paint' }, swatch('fill', name, tint, v => { cutPaint(c).color = v; after('base'); }), ...chips([CUT_COLOR, '#d2512c', '#8d8782', '#ffffff'], name, tint, v => set(() => { cutPaint(c).color = v; }, 'base'))), out = [el('h3', { textContent: 'הפנים של החתך, במבט הזה' }), seg({ one: 'צבע אחד', group: 'לפי הקבוצה', free: 'חופשי' }, w.fill || 'one', v => { cutMode = v === 'free' && cutOn(c) ? 'fill' : ''; cutTint = cutTint || TINTS[0]; set(() => { const q = cutPaint(c); if (v === 'one') delete q.fill; else q.fill = v; }, 'base'); })];
  if (!w.fill) return [...out, rest('צבע החתך')];
  if (w.fill === 'group') return [...out, el('p', { className: 'dim', textContent: 'כל קבוצה נחתכת בצבע שלה במבט הזה. קבוצה שלא נצבעה מקבלת את צבע החומר שלה בסקצ\'אפ, ובלי חומר:' }), rest('קבוצות בלי צבע')];
  const at = cutMode === 'fill', g = Object.entries(w.groups || {}), pick = v => { cutTint = v; if (cutOn(c)) cutMode = 'fill'; panel(); overlay(); };
  out.push(el('div', { className: 'paint' }, swatch('fill', 'הצבע שצובעים בו', cutTint || CUT_COLOR, v => { cutTint = v; if (cutOn(c)) cutMode = 'fill'; }), ...chips(TINTS, 'צביעה ב', at ? cutTint : null, pick)),
    el('div', { className: 'adds' }, el('button', { textContent: 'צביעה בתמונה', disabled: !cutOn(c), 'aria-pressed': at && !!cutTint, onclick: () => { if (at && cutTint) { cutMode = ''; panel(); overlay(); } else pick(cutTint || TINTS[0]); } }), el('button', { textContent: 'הסרת צבע', disabled: !cutOn(c), 'aria-pressed': at && !cutTint, onclick: () => pick('') })),
    el('p', { className: 'dim', textContent: at ? 'לוחצים על קבוצה בתמונה. Shift ולחיצה: רק החלק הפנימי שלה. Esc לסיום.' : 'כשהצביעה כבויה, לחיצה בתמונה מזיזה את החתך.' }));
  for (const [k, v] of g) out.push(el('div', { className: 'cutrow tint' }, swatch('fill', 'צבע של ' + nameOf(k), v, n => { cutPaint(c).groups[k] = n; after('base'); }), el('span', { textContent: nameOf(k) }), el('button', { className: 'x', textContent: '×', title: 'הסרת הצבע', 'aria-label': 'הסרת הצבע של ' + nameOf(k), onclick: () => set(() => { const q = cutPaint(c); delete q.groups[k]; if (!Object.keys(q.groups).length) delete q.groups; }, 'base') })));
  return [...out, el('p', { className: 'dim', textContent: g.length ? 'שאר הקבוצות:' : 'קבוצות שעוד לא נצבעו:' }), rest('שאר הקבוצות')];
}
// The handle: an arrow in the middle of the plane, towards the side that is open.
// How high the visible model stands along the plane, in steps, and the box of what is visible. Hidden designs and groups do not count.
const STEPS = 400; let ridge = null;
function cutRidge(c, r) {
  const key = [c.kind, c.a, r.d.toFixed(3), r.u0, r.u1, c.only || ''].join(); if (ridge && ridge.key === key && ridge.m === model && ridge.info === R.info) return ridge;
  const m = model, top = new Float64Array(STEPS).fill(-Infinity), on = new Uint8Array(m.parts.length), a = [Infinity, Infinity, Infinity], b = a.map(v => -v), w = (r.u1 - r.u0) / STEPS || 1, up = c.kind === 'h'; R.info.forEach((q, i) => { if (q.mode !== 'h') on[R.m.faces[i].part] = 1; });
  if (c.only) m.parts.forEach((P, i) => { if (!c.only.some(k => P.key === k || P.key.startsWith(k + '/') || (P.alias && P.alias.includes(k)))) on[i] = 0; });
  for (let t = 0; t < m.tris; t++) { if (!on[m.faces[m.triFace[t]].part]) continue; let lo = Infinity, hi = -Infinity, u0 = Infinity, u1 = -Infinity, y = -Infinity;
    for (let i = t * 9; i < t * 9 + 9; i += 3) { const X = m.pos[i], Y = m.pos[i + 1], Z = m.pos[i + 2], d = r.n[0] * X + r.n[1] * Y + r.n[2] * Z, u = r.t[0] * X + r.t[2] * Z; if (d < lo) lo = d; if (d > hi) hi = d; if (u < u0) u0 = u; if (u > u1) u1 = u; if (Y > y) y = Y; if (X < a[0]) a[0] = X; if (X > b[0]) b[0] = X; if (Y < a[1]) a[1] = Y; if (Y > b[1]) b[1] = Y; if (Z < a[2]) a[2] = Z; if (Z > b[2]) b[2] = Z; }
    if (!up && lo <= r.d && hi >= r.d) for (let k = Math.max(0, Math.floor((u0 - r.u0) / w)), e = Math.min(STEPS - 1, Math.floor((u1 - r.u0) / w)); k <= e; k++) if (y > top[k]) top[k] = y; }
  return ridge = { key, m, info: R.info, top, w, a, b };
}
// Where the arrow holds the plane: over what was clicked, on the edge of the cut. When that is out of the picture, the nearest place that is in it.
function cutSpot(c, r) {
  if (drag && drag.cut === c && drag.spot) return drag.spot; const at = R.toLocal(c.at || c.pt), G = cutRidge(c, r), scr = p => R.project(R.toLocal(R.toWorld({ x: p[0], y: p[1], z: p[2] }))), fits = q => q[0] > 50 && q[0] < R.W - 50 && q[1] > 70 && q[1] < R.H - 50;
  const put = c.kind === 'h' ? ([x, z]) => [x, r.d, z] : u => { const h = G.top[Math.max(0, Math.min(STEPS - 1, Math.floor((u - r.u0) / G.w)))]; return isFinite(h) ? [r.n[0] * r.d + r.t[0] * u, h, r.n[2] * r.d + r.t[2] * u] : null; };
  const first = c.kind === 'h' ? [at.x, at.z] : c.at ? at.x * r.t[0] + at.z * r.t[2] : (r.u0 + r.u1) / 2, p0 = put(first); if (p0 && fits(scr(p0))) return p0;
  let best = null, far = Infinity; const goal = p0 ? scr(p0) : [R.W / 2, R.H / 2], mid = [Math.max(50, Math.min(R.W - 50, goal[0])), Math.max(70, Math.min(R.H - 50, goal[1]))], see = p => { if (!p) return; const q = scr(p), d = Math.hypot(q[0] - mid[0], q[1] - mid[1]) + (fits(q) ? 0 : 1e5); if (d < far) { far = d; best = p; } };
  if (c.kind === 'h') { const ray = R.aim(mid[0], mid[1]).ray, k = (r.d - ray.origin.y) / ray.direction.y; if (isFinite(k)) see([ray.origin.x + ray.direction.x * k, r.d, ray.origin.z + ray.direction.z * k]); } else for (let i = 0; i < STEPS; i++) see(put(r.u0 + (i + .5) * G.w));
  return best || p0 || [r.n[0] * r.d + r.t[0] * (r.u0 + r.u1) / 2, r.b[1], r.n[2] * r.d + r.t[2] * (r.u0 + r.u1) / 2];
}
function cutArrow(c) {
  const r = cutRoom(c), q = cutSpot(c, r), s = c.flip ? -1 : 1, k0 = r.d - (q[0] * r.n[0] + q[1] * r.n[1] + q[2] * r.n[2]), at = k => R.project(R.toLocal(R.toWorld({ x: q[0] + r.n[0] * (k0 + k), y: q[1] + r.n[1] * (k0 + k), z: q[2] + r.n[2] * (k0 + k) }))), a = at(0), b = at(R.unit), l = Math.hypot(b[0] - a[0], b[1] - a[1]) / R.unit; // while it is dragged the arrow keeps its height
  return { a, s, dir: [(b[0] - a[0]) / R.unit, (b[1] - a[1]) / R.unit], l, spot: q };
}
function cutGrip(c) { const { a, s, dir, l } = cutArrow(c), k = l > 1e-3 ? 34 * s / l : 0; return [a[0] + dir[0] * k, a[1] + dir[1] * k]; }
function cutDrag(x, y) { const { dir, l } = cutArrow(drag.cut); if (l < .02) return; putCut(drag.cut, drag.d + ((x - drag.x) * dir[0] + (y - drag.y) * dir[1]) / (l * l)); cutMoved(); }
function drawCut(s, c) {
  const r = cutRoom(c), G = cutRidge(c, r), [A, B] = isFinite(G.a[0]) ? [G.a, G.b] : [r.a, r.b], us = [A[0], B[0]].flatMap(x => [A[2], B[2]].map(z => x * r.t[0] + z * r.t[2])), U = [Math.min(...us), Math.max(...us)], pts = c.kind === 'h' ? [[A[0], r.d, A[2]], [B[0], r.d, A[2]], [B[0], r.d, B[2]], [A[0], r.d, B[2]]] : [[U[0], A[1]], [U[1], A[1]], [U[1], B[1]], [U[0], B[1]]].map(([u, y]) => [r.n[0] * r.d + r.t[0] * u, y, r.n[2] * r.d + r.t[2] * u]);
  const p = pts.map(q => R.project(R.toLocal(R.toWorld({ x: q[0], y: q[1], z: q[2] })))); s('polygon', { points: p.map(q => q.join()).join(' '), class: 'cutplane' + (c.kind === 'h' ? ' level' : '') }); const { a, spot: o } = cutArrow(c), g = cutGrip(c), w = Math.atan2(g[1] - a[1], g[0] - a[0]) * 180 / Math.PI;
  if (cutMode) return; // a click is about the picture now, and the arrow would be in its way
  // A level cut has its frame far away, around the whole site: a piece of the plane is shown at the arrow.
  if (c.kind === 'h') { const k = R.unit * 8; s('polygon', { points: [[-k, -k], [k, -k], [k, k], [-k, k]].map(([u, v]) => R.project(R.toLocal(R.toWorld({ x: o[0] + (c.a ? Math.cos(c.a * Math.PI / 180) * u - Math.sin(c.a * Math.PI / 180) * v : u), y: r.d, z: o[2] + (c.a ? Math.sin(c.a * Math.PI / 180) * u + Math.cos(c.a * Math.PI / 180) * v : v) }))).join()).join(' '), class: 'cutplane patch' }); }
  s('path', { d: `M${a}L${g}`, class: 'cutstem case' }); s('path', { d: `M${a}L${g}`, class: 'cutstem' }); s('circle', { cx: a[0], cy: a[1], r: 4, class: 'cutfoot' }); s('circle', { cx: g[0], cy: g[1], r: 13, class: 'cutgrip' }); s('path', { d: 'M-6 0H5M1 -4.500 5.500 0 1 4.500', transform: `translate(${g[0]} ${g[1]}) rotate(${w})`, class: 'cuthead' });
}
function cutPanel() {
  const l = S.cuts || [], c = cutNow(), sc = scheme(), set = (fn, what = 'all') => { change(fn, what); panel(); overlay(); }, live = fn => { fn(); cutMoved(); overlay(); };
  const rows = l.map(q => el('div', { className: 'cutrow' + (q === c ? ' on' : '') }, el('button', { className: 'eye layer', innerHTML: EYE, 'aria-pressed': cutOn(q), title: cutOn(q) ? 'כיבוי במבט הזה' : 'הפעלה במבט הזה', 'aria-label': `${q.name} במבט הזה`, onclick: () => { if (!cutOn(q) && cutFull(sc)) return note(`עד ${MOST} חתכים פעילים במבט אחד`, true); cutId = q.id; set(() => setCutOn(q, sc, !cutOn(q))); } }),
    el('input', { type: 'text', value: q.name, 'aria-label': 'שם החתך', onfocus: () => { if (cutId !== q.id) { cutId = q.id; cutMode = ''; panel(); overlay(); const i = $('.cutrow.on input'); if (i) i.focus(); } }, onchange: e => { const n = e.target.value.trim(); if (n) change(() => { q.name = n; }, 'marks'); else e.target.value = q.name; } }), el('button', { className: 'x', textContent: '×', title: 'מחיקת החתך', 'aria-label': 'מחיקת ' + q.name, onclick: () => { set(() => { S.cuts = l.filter(o => o !== q); if (!S.cuts.length) delete S.cuts; for (const s of S.schemes) setCutOn(q, s, false); }); if (cutId === q.id) cutId = null; panel(); overlay(); note(`"${q.name}" נמחק מכל המבטים`, false, ['ביטול', () => undo()]); } })));
  const intro = { new: 'לוחצים על בניין: החתך עובר באמצעו, במקביל לקירות שלו.', only: 'לוחצים על הקבוצה שהחתך יחתוך. Shift ולחיצה מוסיפה עוד אחת.' }[cutMode] || (l.length ? '' : 'לוחצים על בניין: החתך עובר באמצעו, במקביל לקירות שלו.');
  const out = [...(intro ? [el('p', { textContent: intro })] : []), ...rows, ...(l.length ? [el('button', { className: 'ghost', textContent: '+ חתך נוסף', 'aria-pressed': cutMode === 'new', onclick: () => { cutMode = cutMode === 'new' ? '' : 'new'; panel(); overlay(); } })] : [])];
  if (c && !cutOn(c)) out.push(el('p', { textContent: `"${c.name}" כבוי במבט הזה.` }), el('button', { id: 'cut-on', className: 'main', textContent: 'הפעלה במבט הזה', onclick: () => { if (cutFull(sc)) return note(`עד ${MOST} חתכים פעילים במבט אחד`, true); cutMode = ''; set(() => setCutOn(c, sc, true)); } }), el('p', { className: 'dim', textContent: 'המיקום זהה בכל המבטים. הצביעה היא של כל מבט לעצמו.' }));
  if (c && cutOn(c)) {
    const r = cutRoom(c), quarter = () => set(() => { c.a = ((c.a || 0) + 90) % 360; const q = cutRoom(c); putCut(c, q.d <= q.lo || q.d >= q.hi ? (q.lo + q.hi) / 2 : q.d); });
    out.push(seg({ v: 'אנכי', h: 'אופקי' }, c.kind, v => v !== c.kind && set(() => { c.kind = v; delete c.flip; const q = cutRoom(c); putCut(c, v === 'h' && c.only ? (q.lo + q.hi) / 2 : v === 'h' ? Math.min((q.lo + q.hi) / 2, q.lo + 12) : (q.lo + q.hi) / 2); })),
      row('מיקום', range(Math.round((r.d - r.lo) * 100) / 100, 0, Math.round((r.hi - r.lo) * 100) / 100, .05, v => live(() => putCut(c, r.lo + v)), ' מ\'')),
      ...(c.kind === 'v' ? [row('כיוון', range(Math.round((c.a || 0) * 2) / 2, 0, 360, .5, v => live(() => { c.a = v % 360; }), '°'))] : []),
      el('div', { className: 'adds' }, el('button', { textContent: 'היפוך צד', title: 'מה שנחתך ומה שנשאר מתחלפים', onclick: () => set(() => { if (c.flip) delete c.flip; else c.flip = true; }) }), ...(c.kind === 'v' ? [el('button', { textContent: 'רבע סיבוב', onclick: quarter })] : [])),
      ...cutFaces(c, set),
      ...(c.kind === 'v' ? [check('חלוקה לקומות', !!cutSeen(c).floors, v => set(() => { const q = cutPaint(c); if (v) q.floors = true; else delete q.floors; }, 'base'))] : []), el('p', { className: 'dim', textContent: `לצבע מהמקרא: דלי הצבע, ולחיצה על ${cutSeen(c).floors && c.kind === 'v' ? 'קומה' : 'הפנים החתוכות'}.` }),
      el('h3', { textContent: 'מה נחתך' }), el('div', { className: 'seg' }, el('button', { textContent: 'הכול', 'aria-pressed': !c.only && cutMode !== 'only', onclick: () => { cutMode = ''; if (c.only) set(() => { delete c.only; }); else { panel(); overlay(); } } }), el('button', { textContent: c.only ? (c.only.length > 1 ? `${c.only.length} קבוצות` : nameOf(c.only[0])) : 'רק קבוצה…', title: 'לחיצה, ואז בחירת הקבוצה בתמונה', 'aria-pressed': !!c.only || cutMode === 'only', onclick: () => { cutMode = cutMode === 'only' ? '' : 'only'; panel(); overlay(); } })),
      ...(S.schemes.length > 1 ? [el('h3', { textContent: 'פעיל במבטים, באותו מיקום' }), el('div', { className: 'cutviews' }, ...S.schemes.map(s => check(s.name, cutOn(c, s), v => { if (v && cutFull(s)) { panel(); return note(`עד ${MOST} חתכים פעילים במבט אחד`, true); } set(() => setCutOn(c, s, v)); })))] : []));
  }
  return sec('חתך', ...out);
}
// A cut can add faces, take faces away and turn others into new numbers: what is picked is found again.
function regroup() {
  aimed2 = aimed2 && aimed2.m !== R.m ? null : aimed2; if (!units.length || units[0].m === R.m || (!units[0].m.planes && !R.m.planes)) return;
  units = units.flatMap(u => { if (u.kind === 'group') return [group(R.m, u.k)]; if (u.kind === 'body') return [looseBody(R.m, u.part)]; const i = R.m.faces.findIndex(f => faceKey(R.m.parts[f.part], f) === u.k); return i < 0 ? [] : [unitAt(R.m, { part: R.m.faces[i].part, face: i }, R.m.parts[R.m.faces[i].part].key)]; });
}

// ---------- side panel
const row = (label, ...c) => el('label', { className: 'row' }, el('span', { textContent: label }), ...c);
// `say`: the unit after the number, or false where the row itself tells the value. A bar up to 1 is told in percents.
const range = (v, a, b, s, fn, say = b === 1 ? '%' : '') => {
  let live = false; const words = x => (say === '%' ? Math.round(x * 100) : +x.toFixed(2)) + say, i = el('input', { type: 'range', min: a, max: b, step: s, value: v, oninput: () => { if (!live) { snap(); live = true; } const x = +i.value; if (say !== false) { i.setAttribute('aria-valuetext', words(x)); tell(i, words(x)); } fn(x); }, onchange: () => { live = false; } });
  if (say !== false) i.setAttribute('aria-valuetext', words(+i.value)); return i;
};
// The number over the knob, while it moves and a moment after.
let toldAt = 0, held = false; addEventListener('pointerdown', () => { held = true; }, true); for (const k of ['pointerup', 'pointercancel']) addEventListener(k, () => { held = false; hush(700); }, true);
function hush(ms) { clearTimeout(toldAt); toldAt = setTimeout(() => { const b = $('#told'); if (b && !held) b.hidden = true; }, ms); }
function tell(i, t) {
  let b = $('#told'); if (!b) document.body.append(b = el('div', { id: 'told' })); b.setAttribute('aria-hidden', 'true'); b.textContent = t; b.hidden = false;
  const r = i.getBoundingClientRect(), k = (i.value - i.min) / (i.max - i.min || 1), x = r.right - 8 - k * (r.width - 16), w = b.offsetWidth; // 16: the knob; the bar runs from right to left
  b.style.left = Math.max(4, Math.min(x - w / 2, innerWidth - w - 4)) + 'px'; b.style.top = r.top - b.offsetHeight - 5 + 'px'; hush(900);
}
// Icons of the colour buttons; the part each one colours is drawn in the current colour.
const SWATCH = {
  texFg: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.500" y="3.500" width="17" height="17" rx="1.500" fill="#fff" stroke="#1f2a33" stroke-width="1.4"/><g style="fill:var(--c)"><circle cx="8" cy="8" r="2.300"/><circle cx="16" cy="8" r="2.300"/><circle cx="12" cy="12" r="2.300"/><circle cx="8" cy="16" r="2.300"/><circle cx="16" cy="16" r="2.300"/></g></svg>',
  texBg: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect style="fill:var(--c)" stroke="#1f2a33" stroke-width="1.4" x="3.500" y="3.500" width="17" height="17" rx="1.500"/><g fill="#fff" stroke="none"><circle cx="8" cy="8" r="2.300"/><circle cx="16" cy="8" r="2.300"/><circle cx="12" cy="12" r="2.300"/><circle cx="8" cy="16" r="2.300"/><circle cx="16" cy="16" r="2.300"/></g></svg>',
  edge: '<svg viewBox="0 0 24 24"><path class="o" d="M4 20 20 4"/><path class="c" d="M4 20 20 4"/></svg>',
  base: '<svg viewBox="0 0 24 24"><path class="f" d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path class="l" d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>',
  ground: '<svg viewBox="0 0 24 24"><path class="f" d="m12 11 10 5-10 5-10-5z"/><path class="l" d="M8.5 13V6.5L12 5l3.5 1.5V13L12 14.7z" fill="#fff"/></svg>',
  fill: '<svg viewBox="0 0 24 24"><circle class="f" cx="12" cy="12" r="9"/></svg>',
  line: '<svg viewBox="0 0 24 24"><circle class="o" cx="12" cy="12" r="8"/><circle class="c" cx="12" cy="12" r="8"/></svg>',
  noFill: '<svg viewBox="0 0 24 24"><circle class="l" cx="12" cy="12" r="9"/><path class="no" d="M5.600 18.400 18.400 5.600"/></svg>',
  noLine: '<svg viewBox="0 0 24 24"><circle class="l" cx="12" cy="12" r="9" stroke-dasharray="2.500 3.200"/><path class="no" d="M5.600 18.400 18.400 5.600"/></svg>',
  text: '<svg viewBox="0 0 24 24"><path class="l" d="M6 5.500V3.500h12v2M12 3.500V14M9.500 14h5"/><path class="f" d="M3.500 17.500h17v4h-17z"/></svg>',
  tree: '<svg viewBox="0 0 24 24"><path class="l" d="M12 14v7.500"/><circle class="f" cx="12" cy="9" r="6.500"/></svg>',
  man: '<svg viewBox="0 0 24 24"><circle class="f" cx="12" cy="5" r="2.800"/><path class="f" d="M8 10h8v6h-1.500v6h-5v-6H8z"/></svg>',
  area: '<svg viewBox="0 0 24 24"><path class="f" d="M4 7 17 4l3.500 11L9 20z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><path class="o" d="M4 19 18 6M10.500 5H19v8.500"/><path class="c" d="M4 19 18 6M10.500 5H19v8.500"/></svg>',
};
// Every colour in the panel is a button with an icon painted in that colour; its name shows on hover.
const swatch = (icon, name, v, fn) => { const b = el('label', { className: 'swatch', 'data-tip': name, innerHTML: SWATCH[icon] }), show = c => b.style.setProperty('--c', c); b.append(colorIn(v, c => { show(c); fn(c); }, name)); show(v); return b; };
const colorIn = (v, fn, label) => { let live = false; return el('input', { type: 'color', value: v, 'aria-label': label, oninput: e => { if (!live) { snap(); live = true; } fn(e.target.value); }, onchange: () => { live = false; } }); };
const check = (label, v, fn) => el('label', { className: 'chk' }, el('input', { type: 'checkbox', checked: v, onchange: e => fn(e.target.checked) }), label);
const pickOne = (o, v, fn, label) => { const s = el('select', { 'aria-label': label || '', onchange: e => fn(e.target.value) }, ...Object.entries(o).map(([k, t]) => el('option', { value: k, textContent: t }))); s.value = v; return s; };
const seg = (o, v, fn) => el('div', { className: 'seg' }, ...Object.entries(o).map(([k, t]) => el('button', { textContent: t, 'aria-pressed': k === v, onclick: () => fn(k) })));
// The same row with icons; the name shows on hover.
const LOOKS = {
  solid: ['אטום', '<path d="m12 3.500 7.500 4.200v8.600L12 20.500l-7.500-4.200V7.700z" fill="currentColor"/><path d="m4.500 7.700 7.500 4.200 7.500-4.200M12 11.900v8.600" class="cut"/>'],
  x: ['שקוף', '<path d="m12 3.500 7.500 4.200v8.600L12 20.500l-7.500-4.200V7.700zM4.500 7.700l7.500 4.200 7.500-4.200M12 11.900v8.600"/><path d="M12 3.500v8.400M4.500 16.300l7.500-4.400 7.500 4.400" stroke-dasharray="1.500 2.200" stroke-width="1.200"/>'],
  h: ['הסתרה', '<path d="M3 12s3.300-5.500 9-5.500S21 12 21 12s-3.300 5.500-9 5.500S3 12 3 12z"/><circle cx="12" cy="12" r="2.500"/><path d="m4.500 19.500 15-15"/>'],
  none: ['ניקוי', '<path d="m13.500 4.500 6 6-8.500 8.500H7.500L4 15.500a1.200 1.200 0 0 1 0-1.700zM9 9l6 6M11 19h9"/>'],
};
const lookBar = (keys, v, fn) => el('div', { className: 'seg looks', role: 'group', 'aria-label': 'מראה' }, ...keys.map(k => el('button', { innerHTML: `<svg viewBox="0 0 24 24" aria-hidden="true">${LOOKS[k][1]}</svg>`, 'data-tip': LOOKS[k][0], 'aria-label': LOOKS[k][0], 'data-look': k, 'aria-pressed': k === v, onclick: () => { fn(k); const b = $(`[data-look=${k}]`); if (b) b.focus({ preventScroll: true }); } })));

function typeRow(list, t, active, pick, extra) {
  const used = S.schemes.some(s => s.items.some(i => i.type === t.id) || Object.values(s.paint).some(p => p.t === t.id));
  return el('div', { className: 'type' + (active ? ' on' : '') },
    el('button', { className: 'use', title: 'בחירה', 'aria-label': 'בחירת ' + t.name, 'aria-pressed': active, onclick: pick }), swatch(list === S.arrowTypes ? 'arrow' : 'area', 'צבע ' + t.name, t.color, v => { t.color = v; after('all'); }),
    el('input', { type: 'text', value: t.name, 'aria-label': 'שם', onchange: e => change(() => { t.name = e.target.value; }) }),
    el('button', { className: 'x', textContent: '×', title: used ? 'הסוג בשימוש ולכן אי אפשר למחוק אותו' : 'מחיקה', disabled: used || list.length < 2, onclick: () => { change(() => { list.splice(list.indexOf(t), 1); }); fill = S.fillTypes[0].id; arrow = S.arrowTypes[0].id; panel(); } }), ...(active ? extra : []));
}
function arrowTypes(cur, pick) {
  return [...S.arrowTypes.map(t => typeRow(S.arrowTypes, t, t.id === cur, () => pick(t.id), [el('div', { className: 'sub' },
    pickOne({ solid: 'רציף', dashed: 'מקווקו', dotted: 'נקודות' }, t.dash, v => change(() => { t.dash = v; }, 'marks'), 'סוג קו'),
    pickOne({ 1: 'ראש אחד', 2: 'שני ראשים', 0: 'בלי ראש' }, t.heads, v => change(() => { t.heads = +v; }, 'marks'), 'ראשי חץ'),
    row('עובי', range(t.width, .4, 5, .1, v => { t.width = v; after('marks'); })))])),
    el('button', { className: 'ghost', textContent: '+ סוג חץ', onclick: () => { const id = uid(); change(() => S.arrowTypes.push({ id, name: 'סוג חדש', color: '#7a5bb5', width: 1.7, dash: 'solid', heads: 1 }), 'marks'); pick(id); } })];
}
// Plain colour or a type from the list. `pick(value, live)`: live while a colour is being dragged.
// Three ways to paint: a plain colour, a type with a name, or a texture. `tab`: for a selection, where changing the way paints nothing by itself. `now` is what it has.
// `ways`: which of the three to offer.
const PALETTE = ['#ffffff', '#f3eee6', '#e2d8c8', '#c9bba4', '#a08c72', '#6f6152', '#d9dcde', '#aeb4b8', '#7b8389', '#4b545b', '#1f2a33', '#000000', '#f2c14e', '#f2b26b', '#d9604c', '#a83c32', '#c98a9b', '#9a7fb8', '#5b8fc7', '#2f5f8f', '#8fc1d4', '#5f8f86', '#7fb069', '#4f7a43'];
let ofModel = null; // the colours the model itself uses most
function modelColors() { if (ofModel && ofModel.m === model) return ofModel; const n = new Map(); for (let t = 0; t < model.tris; t++) { const c = model.faces[model.triFace[t]].color; if (c >= 0) n.set(c, (n.get(c) || 0) + 1); } ofModel = [...n].sort((a, b) => b[1] - a[1]).slice(0, 16).map(q => hexOf(q[0])); ofModel.m = model; return ofModel; }
const hexOf = c => '#' + c.toString(16).padStart(6, '0');
const chips = (list, title, on, pick) => list.map(c => { const b = el('button', { className: 'chip', title, 'aria-label': `${title} ${c}`, 'aria-pressed': c === on, onclick: () => pick(c) }); b.style.background = c; return b; });
const SWAP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.500h13M14.500 5 18 8.500 14.500 12M19 15.500H6M9.500 12 6 15.500 9.500 19"/></svg>';
let lastTex = null;
const wayOf = t => (isPlain(t) || isWord(t) ? 'plain' : isTexture(t) ? 'tex' : 'type');
function paintPick(icon, cur, pick, tab, ways = ['plain', 'type', 'tex']) {
  if (!lastTex) lastTex = { p: 'dots', fg: '#8d8782', bg: '#f6f3ef', s: Math.max(.3, +(R.unit * 1.6).toPrecision(1)) };
  const way = tab ? tab.way : wayOf(cur), used = [...new Set(S.schemes.flatMap(s => [...Object.values(s.paint).map(p => p.t), ...s.items.flatMap(i => [i.type, i.fill])]).filter(isPlain))].slice(-8), list = tab ? [...new Set([lastPlain, ...used])] : used, act = tab ? tab.now : cur; if (way === 'plain' && !isPlain(cur)) cur = lastPlain;
  const names = { plain: 'צבע חופשי', type: 'לפי ייעוד', tex: 'טקסטורה' }, own = v => { lastPlain = v; pick(v); };
  return [seg(Object.fromEntries(ways.map(k => [k, names[k]])), isWord(act) && way === 'plain' ? '' : way, v => { if (v === way && !isWord(act)) return; if (tab) tab.set(v); else pick(v === 'plain' ? lastPlain : v === 'tex' ? writeTexture(lastTex) : fill); }),
    ...(way === 'plain' ? [el('div', { className: 'paint wrap' }, swatch(icon, 'בחירת צבע', cur, v => { lastPlain = v; pick(v, true); }), ...chips(list, 'צבע שכבר בשימוש', act, own)), el('div', { className: 'palette' }, ...chips(PALETTE, 'צבע מהלוח', act, own)), ...(modelColors().length ? [el('small', { className: 'dim', textContent: 'צבעי החומרים במודל' }), el('div', { className: 'palette' }, ...chips(modelColors(), 'צבע מהמודל', act, own))] : [])] : way === 'tex' ? texturePick(isTexture(act) ? readTexture(act) : null, pick) : fillTypes(act, pick))];
}
// Above the colours: the colour it had to begin with, or none.
const wordBar = (now, pick, tips) => el('div', { className: 'seg words', role: 'group', 'aria-label': 'צבע מקורי או ללא צבע' }, ...[[SOURCE, 'צבע מקורי', SOURCE_PIC], [BARE, 'ללא צבע', SWATCH.noFill]].map(([k, name, svg]) => el('button', { innerHTML: `${svg}<span>${name}</span>`, title: tips[k], 'data-word': k, 'aria-pressed': k === now, onclick: () => { pick(k); const b = $(`[data-word="${k}"]`); if (b) b.focus({ preventScroll: true }); } })));
const SOURCE_PIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="l" d="m12 3 8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/></svg>';
const ON_MODEL = { [SOURCE]: 'הצבע של החומר בסקצ\'אפ. מה שאין לו חומר נשאר בצבע הנפחים', [BARE]: 'בצבע הנפחים, כמו מאקט לבן' }, ON_ITEM = { [SOURCE]: 'הצבע שיש בסקצ\'אפ למשטח שמתחת', [BARE]: 'רק קו המתאר, בלי מילוי' };
// The colour in SketchUp of the surface under a drawn element.
function underneath(it) {
  const p = it.pts.map(q => R.toLocal(q)), c = p.reduce((s, q) => s.add(q), p[0].clone().multiplyScalar(0)).multiplyScalar(1 / p.length), h = R.hit(...R.project(c)), f = h && R.m.faces[h.face]; return f && f.color >= 0 ? hexOf(f.color) : S.style.base;
}
// Gives an element a paint of any kind. Without a fill the outline is all there is to see, so there has to be one.
function dress(it, v) { const k = it.kind === 'area' ? 'type' : 'fill'; if (v === BARE) { it.noFill = true; if (it.kind === 'area' && !it.line) Object.assign(it, { line: lastLine.c, lw: lastLine.w }); delete it.noLine; return; } delete it.noFill; it[k] = v === SOURCE ? underneath(it) : k === 'fill' && !isPlain(v) && !isTexture(v) ? (S.fillTypes.find(t => t.id === v) || S.fillTypes[0]).color : v; }
const itemWords = (it, set) => wordBar(it.noFill ? BARE : '', v => set(() => { if (v === BARE && it.noFill) delete it.noFill; else dress(it, v); }), ON_ITEM);
function texturePick(now, pick) {
  if (now) lastTex = now; const t = { ...(now || lastTex) }, cvs = Object.keys(TEXTURES).map(() => el('canvas')), show = () => R.patternPics(t.fg, t.bg, cvs), put = live => { lastTex = { ...t }; pick(writeTexture(t), live); }; show();
  const LO = Math.log(.1), HI = Math.log(30), size = v => `${v < 1 ? Math.round(v * 100) + ' ס"מ' : +v.toFixed(1) + ' מ\''}`, bar = range((Math.log(t.s) - LO) / (HI - LO), 0, 1, .01, v => { t.s = +Math.exp(LO + v * (HI - LO)).toPrecision(2); bar.previousElementSibling.textContent = `קנה מידה ${size(t.s)}`; put(true); }, false);
  bar.setAttribute('aria-label', 'קנה המידה של הטקסטורה');
  return [el('div', { className: 'icons tex' }, ...Object.entries(TEXTURES).map(([k, name], i) => el('button', { 'data-tip': name, 'aria-label': name, 'data-tex': k, 'aria-pressed': !!now && k === t.p, onclick: () => { t.p = k; put(); const b = $(`[data-tex=${k}]`); if (b) b.focus({ preventScroll: true }); } }, cvs[i]))),
    el('div', { className: 'paint' }, swatch('texFg', 'צבע הדוגמה', t.fg, v => { t.fg = v; show(); put(true); }), swatch('texBg', 'צבע הרקע של הטקסטורה', t.bg, v => { t.bg = v; show(); put(true); }), el('button', { className: 'swatch swap', innerHTML: SWAP, 'data-tip': 'החלפה בין הצבעים', 'aria-label': 'החלפה בין הצבעים', onclick: () => { [t.fg, t.bg] = [t.bg, t.fg]; put(); } })),
    row(`קנה מידה ${size(t.s)}`, bar)];
}
// ---------- clean-up: lines of the model that are not drawn, in any view. The volumes do not change.
let marked = new Set(), box = null, nearLine = null, restoring = false, shortCm = 40, inSight = { key: '', on: new Map(), t: 0 };
const lines = () => (restoring ? R.seenCut : R.seen), many = n => n.toLocaleString(), cutCount = () => Object.values(S.cut || {}).reduce((n, l) => n + l.length, 0);
function look4() { if (R.m.lines && R.m.lines.kind) return; busy('מזהה קווים…'); setTimeout(() => { const t = performance.now(); survey(R.m); busy(''); if (tool === 'clean') panel(); R.m.lines.ms = Math.round(performance.now() - t); }, 30); }
function mark(list) { marked = new Set(list); panel(); overlay(); }
const KINDS = {
  free: ['קווים תלושים', 'קווים שלא תוחמים שום משטח', (L, i) => L.kind[i] === 1],
  flat: ['קווים שחוצים משטח', 'קווים בין שני חלקים של אותו מישור, באותו צבע. כולל חלוקות מכוונות, למשל קווי קומות על חזית', (L, i) => L.kind[i] === 2],
  short: ['קווים קצרים', 'קווים שכל האורך הרציף שלהם קצר מהמידה שנבחרה', (L, i) => L.len[i] < shortCm / 100],
};
function cleanPanel() {
  const L = R.m.lines && R.m.lines.kind ? R.m.lines : null, all = lines(), n = marked.size, act = restoring ? 'החזרת' : 'מחיקת', found = Object.entries(KINDS).map(([k, [name, tip, is]]) => [k, name, tip, L && !restoring ? all.filter(i => is(L, i)) : []]);
  return sec('ניקוי קווים', seg({ cut: 'מחיקה', back: `שחזור${cutCount() ? ` (${many(cutCount())})` : ''}` }, restoring ? 'back' : 'cut', v => { restoring = v === 'back'; nearLine = null; mark([]); }),
    ...(S.style.edgeW > 0 ? [] : [el('p', { className: 'warn', textContent: 'עובי הקווים בסגנון הוא 0, ולכן קווי המודל לא מוצגים.' })]),
    el('p', { className: 'dim', textContent: restoring ? 'הקווים שנמחקו מופיעים בכחול. מסמנים את מה שרוצים להחזיר.' : 'לחיצה מסמנת קו, לחיצה כפולה את כל ההמשך שלו. מסגרת לצד ימין מסמנת קווים שלמים שבתוכה, ולצד שמאל גם כל קו שהיא נוגעת בו. Shift ומסגרת מורידים מהסימון.' }),
    ...(restoring ? [] : [el('h3', { textContent: 'זיהוי אוטומטי' }), ...found.flatMap(([k, name, tip, l]) => { const on = l.length > 0 && l.every(i => marked.has(i)); return [el('button', { className: 'find', 'data-find': k, title: tip, disabled: !l.length, 'aria-pressed': on, onclick: () => { const s = new Set(marked); for (const i of l) on ? s.delete(i) : s.add(i); mark(s); $(`[data-find=${k}]`).focus({ preventScroll: true }); } }, el('span', { textContent: name }), el('b', { textContent: L ? many(l.length) : '…' })),
      ...(k === 'short' ? [row(`עד ${shortCm} ס"מ`, el('input', { type: 'range', min: 5, max: 300, step: 5, value: shortCm, 'aria-label': 'אורך מרבי של קו קצר', oninput: e => { shortCm = +e.target.value; e.target.previousElementSibling.textContent = `עד ${shortCm} ס"מ`; $('[data-find=short] b').textContent = L ? many(lines().filter(i => KINDS.short[2](L, i)).length) : '…'; }, onchange: () => panel() }))] : [])]; })]),
    el('div', { className: 'pair' }, el('button', { className: 'main', id: 'wipe', textContent: n ? `${act} ${n === 1 ? 'קו אחד' : many(n) + ' קווים'}` : `${act} המסומנים`, title: 'Delete', disabled: !n, onclick: wipe }), el('button', { textContent: 'ביטול הסימון', title: 'Esc', disabled: !n, onclick: () => mark([]) })),
    ...(restoring ? [el('button', { className: 'ghost', textContent: 'החזרת כל מה שנמחק', disabled: !cutCount(), onclick: () => { change(() => { delete S.cut; }, 'base'); mark([]); note('כל הקווים הוחזרו'); } })] : []),
    el('p', { className: 'dim', textContent: 'המחיקה חלה על כל המבטים ועל הייצוא. התלת־ממד והקובץ בסקצ\'אפ לא משתנים.' }));
}
function wipe() {
  const n = marked.size; if (!n) return; const L = lineTable(R.m), list = twins(L, [...marked], lines()), on = !restoring; change(() => { S.cut = setCut(R.m, S.cut, list, on); if (!Object.keys(S.cut).length) delete S.cut; }, 'base');
  nearLine = null; mark([]); const w = n === 1 ? 'קו אחד' : many(n) + ' קווים'; note(on ? `${n === 1 ? 'נמחק' : 'נמחקו'} ${w}. אפשר להחזיר עם "ביטול פעולה" או בלשונית השחזור` : `${n === 1 ? 'הוחזר' : 'הוחזרו'} ${w}`);
}
function endBox() {
  if (!box) return; const b = box, L = lineTable(R.m), all = lines(), s = new Set(marked); box = null;
  if (b.moved) { const l = R.linesIn(Math.min(b.x, b.x1), Math.min(b.y, b.y1), Math.max(b.x, b.x1), Math.max(b.y, b.y1), all, b.x1 < b.x); for (const i of l) b.off ? s.delete(i) : s.add(i); return mark(s); }
  const i = R.lineAt(b.x, b.y, all); if (i === null) return overlay();
  // The second click of a double click carries on what the first one did to its line.
  if (b.twice) { const ok = new Set(all), on = s.has(i); for (const j of under(L, chain(L, i, q => ok.has(q)), all)) on ? s.add(j) : s.delete(j); }
  else { const on = !s.has(i) && !b.off; for (const j of under(L, [i], all)) on ? s.add(j) : s.delete(j); }
  mark(s);
}
// Lines behind a volume are not shown as marked. That takes a look at each, so it waits until the picture stands still.
function drawLines(s) {
  const key = R.cam.matrixWorld.elements.join() + R.cam.projectionMatrix.elements.join() + R.W, still = key === inSight.key, d = l => { let p = ''; for (const i of l) { const q = R.ends2(i); if (q) p += `M${q[0].toFixed(1)} ${q[1].toFixed(1)}L${q[2].toFixed(1)} ${q[3].toFixed(1)}`; } return p; };
  if (!still) { clearTimeout(inSight.t); inSight.t = setTimeout(() => { inSight = { key, on: new Map(), t: 0 }; if (tool === 'clean') overlay(); }, inSight.key ? 140 : 0); }
  else { const see = i => { let v = inSight.on.get(i); if (v === undefined) inSight.on.set(i, v = R.lineSeen(i)); return v; }, show = l => (l.length > 20000 ? l : l.filter(see)); if (restoring) s('path', { d: d(show(R.seenCut)), class: 'gone' }); if (marked.size) { const m = d(show([...marked])); s('path', { d: m, class: 'marked halo' }); s('path', { d: m, class: 'marked' }); } }
  if (nearLine !== null && !box) s('path', { d: d([nearLine]), class: 'nearline' });
  if (box && box.moved) s('rect', { x: Math.min(box.x, box.x1), y: Math.min(box.y, box.y1), width: Math.abs(box.x1 - box.x), height: Math.abs(box.y1 - box.y), class: 'box' + (box.x1 < box.x ? ' touch' : '') });
}

// ---------- picked units of the model
let units = [], ctx = '', unitPlain = null, bare = false, aimed2 = null; // `ctx`: the group that is open. `bare`: a colour is being chosen, so no blue lies over it. `aimed2`: what the bucket would paint
const unitCount = () => (units.length > 1 ? `נבחרו ${units.length} פריטים מהמודל` : units[0].kind === 'face' ? 'נבחר משטח אחד' : units[0].kind === 'body' ? 'נבחר גוף אחד' : 'נבחרה קבוצה או קומפוננט');
function dropUnits() { units = []; ctx = ''; unitPlain = null; bare = false; }
function setUnits(list) {
  if (!list.length) return dropUnits(); units = list; unitPlain = null; bare = false; reveal();
}
function pickUnit(x, y, more) {
  const h = R.hit(x, y); if (!h) { if (!more) dropUnits(); return; }
  const P = model.parts[h.part]; if (!more) ctx = openFor(ctx, P);
  const body = P.alias && units.find(q => q.kind === 'body' && q.part === h.part), u = body || unitAt(R.m, h, ctx), on = units.some(q => q.k === u.k && q.kind === u.kind);
  if (!more) { if (!(on && units.length === 1)) setUnits([u]); return; }
  setUnits(on ? units.filter(q => q.k !== u.k || q.kind !== u.kind) : [...units, u]);
}
// Double click: into the group that is picked, or from a loose face to all that is connected to it.
function openUnit(x, y, more) {
  const h = R.hit(x, y); if (!h) return; const P = model.parts[h.part];
  if (P.alias) { const u = looseBody(R.m, h.part); setUnits([...(more ? units.filter(q => q.part !== h.part) : []), u]); }
  else { const u = units.length === 1 && units[0]; if (more || !u || u.kind !== 'group' || !u.parts.includes(h.part)) return; ctx = u.k; setUnits([unitAt(R.m, h, ctx)]); }
  panel(); overlay();
}
function closeUnit() { const up = units.length === 1 && ctx; if (!up) return dropUnits(); ctx = up.includes('/') ? up.slice(0, up.lastIndexOf('/')) : ''; setUnits([group(R.m, up)]); }
// What all the picked units share: undefined where they differ. `shown` is the colour they have on the screen.
function unitLook() {
  const all = { t: new Set(), m: new Set(), a: new Set(), shown: new Set() }, paint = scheme().paint; const some = units.some(u => u.faces.some(i => R.info[i].mode !== 'h')); let part = -1, q; const byFace = Object.keys(paint).some(k => k.startsWith('f:'));
  for (const u of units) for (const i of u.faces) { const f = R.m.faces[i], w = R.info[i]; if (w.mode === 'h' && some) continue; if (byFace || f.part !== part) { q = R.look(f.part, i, paint); part = f.part; } all.t.add(q.t || ''); all.m.add(w.mode); all.a.add(Math.round(w.a * 100) / 100); all.shown.add(w.top); }
  const one = s => (s.size === 1 ? [...s][0] : undefined), c = new Set([...all.shown].map(v => '#' + v.getHexString())); return { t: one(all.t), m: one(all.m), a: one(all.a), shown: one(c) };
}
const brushUnit = (u, how, v) => { if (how === 'type' || how === 'fill' || how === 'none') { const k = landOf(u); if (k && S.land[k].fill === 'steps') S.land[k].fill = 'plain'; } return paintUnit(R.m, scheme().paint, u, how, v, (...a) => R.look(...a)); }; // paint of its own takes the place of the colours by height
function paintUnits(how, v, live) {
  bare = true; const go = () => { for (const u of units) brushUnit(u, how, v); }; if (live) { go(); after('base'); } else { change(go, 'base'); panel(); }
  if (how === 'h') { const was = units.map(u => u.k), sc = scheme(); note('הוסתר.', false, ['החזרה', () => { change(() => { for (const k of was) if (sc.paint[k]) { delete sc.paint[k].m; if (!Object.keys(sc.paint[k]).length) delete sc.paint[k]; } }, 'base'); panel(); }]); }
}
// ---------- fill and outline, the same rows for a part of the model and for a drawn element
const opacity = (v, put) => { const say = x => `אטימות ${Math.round(x)}%`, r = row(say(v * 100), range(Math.round(v * 100), 5, 100, 5, x => { r.firstChild.textContent = say(x); put(x / 100); }, false)); r.querySelector('input').setAttribute('aria-label', 'אטימות'); r.querySelector('input').addEventListener('change', () => { panel(); const n = $('#panel input[aria-label="אטימות"]'); if (n) n.focus({ preventScroll: true }); }); return r; };
const LINES = { none: ['בלי קו', '<path d="M5 19 19 5" stroke-width="1.200"/><circle cx="12" cy="12" r="8.500"/>'], solid: ['קו רציף', '<path d="M3 12h18" stroke-width="2.600"/>'], dashed: ['קו מקווקו', '<path d="M2.500 12h19" stroke-width="2.600" stroke-linecap="butt" stroke-dasharray="4.600 2.600"/>'], dotted: ['קו נקודות', '<path d="M2.500 12h19" stroke-width="2.600" stroke-linecap="butt" stroke-dasharray="2.600 2.900"/>'] };
let lastLine = { c: '#1f2a33', w: 2.5, d: 'solid' };
// `q`: colour, width and kind of the line, or null for none. `put(next, live)`.
function lineBox(title, q, put, kinds = Object.keys(LINES)) {
  const now = { ...(q || lastLine) }, go = (n, live) => { if (n) lastLine = { ...n }; put(n && { ...n }, live); };
  return [el('h3', { textContent: title }), el('div', { className: 'seg looks', role: 'group', 'aria-label': title }, ...kinds.map(k => el('button', { innerHTML: `<svg viewBox="0 0 24 24" aria-hidden="true">${LINES[k][1]}</svg>`, 'data-tip': LINES[k][0], 'aria-label': LINES[k][0], 'data-line': k, 'aria-pressed': k === (q ? q.d || 'solid' : 'none'), onclick: () => { go(k === 'none' ? null : { ...now, d: k }); const b = $(`[data-line=${k}]`); if (b) b.focus({ preventScroll: true }); } }))),
    ...(q ? [el('div', { className: 'paint' }, swatch('line', 'צבע קו המתאר', now.c, v => { now.c = v; go(now, true); }), ...chips(['#1f2a33', '#ffffff', '#d2232a', '#2f7f9e'], 'צבע קו', now.c, c => go({ ...now, c }))), row('עובי הקו', range(now.w, .5, 10, .25, v => { now.w = v; go(now, true); }))] : [])];
}
// The outline of a drawn element is kept on it as line, lw, dash; noLine takes it off.
const lineOf = (o, def) => (o.noLine || (!o.line && !def) ? null : { c: o.line || def.c, w: o.lw || (def ? def.w : 1.5), d: o.dash || 'solid' });
const outline = (o, q) => { if (!q) { o.noLine = true; return; } delete o.noLine; o.line = q.c; o.lw = q.w; o.dash = q.d; };
const itemLine = (title, o, def, set, live, kinds) => lineBox(title, lineOf(o, def), (q, now) => { const go = () => outline(o, q); if (now) { go(); live(); } else set(go); }, kinds);
const noFill = (o, k, set, name = 'בלי מילוי') => el('button', { className: 'swatch', innerHTML: SWATCH.noFill, 'data-tip': name, 'aria-label': name, 'data-none': 'fill', 'aria-pressed': !!o[k], onclick: () => { set(() => { if (o[k]) delete o[k]; else o[k] = true; }); $('[data-none=fill]').focus(); } });
const seeThrough = (o, def, live) => opacity(o.a ?? def, v => { o.a = v; live(); });
// Where in the groups of the model we are. A click goes back out to that level.
const nameOf = k => model.names[k] || 'קבוצה';
function levels() {
  const at = units.length === 1 && units[0].kind === 'group' && tool === 'select' ? units[0].k : ctx, ks = at ? at.split('/').reduce((l, s) => [...l, l.length ? l[l.length - 1] + '/' + s : s], []).filter(k => !model.holders.has(k)) : [];
  const go = k => { if (tool === 'paint') ctx = k; else if (!k) dropUnits(); else { ctx = k.includes('/') ? k.slice(0, k.lastIndexOf('/')) : ''; setUnits([group(R.m, k)]); } aimed2 = null; panel(); overlay(); };
  return el('div', { className: 'path', role: 'group', 'aria-label': 'רמה במודל' }, ...['', ...ks].flatMap((k, i) => [...(i ? [el('span', { textContent: '›' })] : []), el('button', { textContent: k ? nameOf(k) : 'המודל', 'aria-pressed': i === ks.length, onclick: () => go(k) })]));
}
function unitPanel() {
  const { t, m, a, shown } = unitLook(), way = unitPlain ?? (t ? wayOf(t) : 'plain'), paint = scheme().paint, one = units.length === 1 && units[0], own = one ? paint[one.k] : null, seen = shown || lastPlain;
  const o = own && own.o, solid = a === undefined ? 1 : a;
  return sec('צביעה', el('p', { textContent: unitCount() }), ...(one && one.kind !== 'body' ? [levels()] : []), el('h3', { textContent: 'מילוי' }), lookBar(['solid', 'x', 'h', 'none'], m === undefined ? '' : m || 'solid', v => paintUnits(v)),
    wordBar(t === undefined ? '' : t || (S.style.materials ? SOURCE : BARE), v => { unitPlain = null; paintUnits('type', v); }, ON_MODEL), ...paintPick('base', t && wayOf(t) === way ? t : way === 'plain' ? seen : fill, (v, live) => { takePaint(v, true); paintUnits('type', v, live); }, { way, set: v => { unitPlain = v; panel(); }, now: t || (way === 'plain' ? seen : t) }),
    ...(m === 'h' ? [] : [opacity(solid, v => paintUnits(v < 1 ? 'alpha' : 'solid', v, true))]),
    ...lineBox('קו מתאר חיצוני', units.map(u => (paint[u.k] || {}).o).find(Boolean) && (o || (paint[units.find(u => (paint[u.k] || {}).o).k]).o), (q, live) => { const go = () => { for (const u of units) { const e = { ...paint2()[u.k] }; if (q) e.o = { ...q }; else delete e.o; if (Object.keys(e).length) paint2()[u.k] = e; else delete paint2()[u.k]; } }; bare = 'line'; if (live) { go(); after('base'); } else { change(go, 'base'); panel(); } }),
    ...(one && one.kind === 'group' && !isLand(one) ? [el('button', { id: 'as-land', textContent: 'הגדרה כטופוגרפיה', title: 'קווי גובה, החלקה וצביעה לפי גובה', onclick: makeLand })] : []), el('button', { className: 'ghost', textContent: 'ביטול הבחירה', title: 'Esc', onclick: () => { dropUnits(); panel(); overlay(); } }));
}
const paint2 = () => scheme().paint;
// Takes one way of showing off everything in the view: 'h' brings back what was hidden, 'x' makes the see-through solid again.
function bring(sc, m = 'h') { for (const k in sc.paint) if (sc.paint[k].m === m) { delete sc.paint[k].m; if (m === 'x') delete sc.paint[k].a; if (!Object.keys(sc.paint[k]).length) delete sc.paint[k]; } }
// ---------- topography: a group that is land
const landOf = u => { const P = model.parts[u.part]; return u.kind === 'body' || !P || !S.land ? null : Object.keys(S.land).find(k => (u.kind === 'group' ? u.k === k || u.k.startsWith(k + '/') : inside(P, k))) || null; }, isLand = u => { const k = landOf(u); return !!k && !!model.topo && model.topo.has(k); };
function makeLand() {
  const k = units[0].k, st = S.style; change(() => { const L = landDefaults(firstStep(placed(raw, S.alts), k)); for (const q in S.land) if (q.startsWith(k + '/') || k.startsWith(q + '/')) delete S.land[q]; S.land = { ...S.land, [k]: L }; }, 'base'); reveal(); panel(); overlay();
  if (!(model.topo && model.topo.has(k))) { undo(); return note('אין בקבוצה הזו משטחים שאפשר לעשות מהם קרקע', true); } note(`"${nameOf(k)}" הוגדר כטופוגרפיה`);
}
const metres = v => (v < 1 ? `${Math.round(v * 100)} ס"מ` : `${+v.toFixed(2)} מ'`);
function landPanel(k) {
  const L = S.land[k], T = model.topo.get(k), sc = scheme(), set = (q, what = 'base') => { change(() => Object.assign(L, q), what); panel(); }, live = q => { Object.assign(L, q); after('base'); }, on = !(sc.noLand || {})[k];
  // The surface is worked out when the slider is let go; while it moves only the words change.
  const slow = (words, v, a, b, s, put) => { const say = el('span', { textContent: words(v) }), i = el('input', { type: 'range', min: a, max: b, step: s, value: v, 'aria-label': words(v), oninput: () => { say.textContent = words(+i.value); }, onchange: () => { put(+i.value); } }); return el('label', { className: 'row' }, say, i); };
  const list = stepsFor(T.tall), at = list.reduce((b, s, i) => (Math.abs(s - L.step) < Math.abs(list[b] - L.step) ? i : b), 0), n = list.length - 1;
  return sec('טופוגרפיה', check('קווי גובה וגוונים במבט הזה', on, v => { change(() => { sc.noLand = { ...sc.noLand }; if (v) delete sc.noLand[k]; else sc.noLand[k] = true; if (!Object.keys(sc.noLand).length) delete sc.noLand; }, 'base'); panel(); }),
    el('h3', { textContent: 'צורת הקרקע' }), slow(v => (v ? `החלקה ${Math.round(v * 100)}%` : 'בלי החלקה'), L.smooth, 0, 1, .05, smooth => set({ smooth })),
    el('p', { className: 'dim', textContent: L.smooth ? `המשטח המוחלק סוטה מהמודל עד ${metres(T.dev)}. הקובץ בסקצ'אפ לא משתנה.` : 'המשטח בדיוק כמו במודל.' }), ...(L.smooth ? [] : [check('הקווים המקוריים של המודל', !!L.own, own => set({ own }))]),
    ...(n ? [el('h3', { textContent: 'צפיפות קווי הגובה' }), slow(v => `כל ${metres(list[n - v])}`, n - at, 0, n, 1, v => set({ step: list[n - v] }))] : []),
    ...lineBox('קווי גובה', L.line, (q, now) => { if (now) live({ line: q }); else set({ line: q }); }), ...(L.line ? [check('כל קו חמישי מודגש', !!L.bold, bold => set({ bold }))] : []),
    el('h3', { textContent: 'צביעה' }), seg({ plain: 'רגילה', steps: 'מדורגת לפי גובה' }, L.fill, fill => set({ fill })),
    ...(L.fill === 'steps' ? [el('div', { className: 'ramps' }, ...Object.entries(RAMPS).map(([id, [name, from, to]]) => { const b = el('button', { title: name, 'aria-label': name, 'data-ramp': id, 'aria-pressed': L.from === from && L.to === to, onclick: () => set({ from, to, side: mixed(from, to, .55) }) }); b.style.background = `linear-gradient(to left, ${from}, ${to})`; return b; })),
      el('div', { className: 'paint' }, swatch('area', 'הנמוך ביותר', L.from, from => live({ from })), swatch('area', 'הגבוה ביותר', L.to, to => live({ to })), swatch('base', 'דפנות החתך', L.side, side => live({ side })), el('button', { className: 'swatch swap', innerHTML: SWAP, 'data-tip': 'היפוך הסדר', 'aria-label': 'היפוך הסדר', onclick: () => set({ from: L.to, to: L.from }) }))]
      : [el('p', { className: 'dim', textContent: 'צבע אחד לכל המשטח, כמו לכל קבוצה: תחת "צביעה" או בסרגל שליד הבחירה.' })]),
    el('button', { className: 'ghost', textContent: 'ביטול ההגדרה כטופוגרפיה', onclick: () => { change(() => { delete S.land[k]; if (!Object.keys(S.land).length) delete S.land; }, 'base'); panel(); overlay(); note('הקבוצה חזרה להיות כמו במודל'); } }));
}
const mixed = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
// ---------- the bucket
const brush = { a: 1, back: false }; // how solid; `back`: gives things the material they came with
let poured = null;
function brushPanel() {
  const cur = plain || fill;
  return sec('דלי צבע', levels(), el('p', { className: 'dim', textContent: 'לחיצה צובעת קבוצה שלמה. לחיצה כפולה נכנסת פנימה, עד למשטח הבודד. Shift ולחיצה דוגמים צבע מהתמונה.' }),
    wordBar(brush.back ? '' : cur, v => { brush.back = false; takePaint(v); }, ON_MODEL), ...paintPick('base', cur, (v, live) => { brush.back = false; takePaint(v, live); }), opacity(brush.a, v => { brush.a = v; brush.back = false; }),
    el('button', { className: 'ghost', textContent: 'הסרת הצביעה', 'aria-pressed': brush.back, title: 'הדלי מוחק את הצביעה ממה שלוחצים עליו', onclick: () => { brush.back = !brush.back; panel(); } }));
}
const flatItem = (x, y) => R.markAt(x, y, scheme().items.filter(i => (i.kind === 'area' || i.kind === 'shape') && !isHidden(i, scheme().hide)));
function openAt(h) { ctx = openFor(ctx, model.parts[h.part]); }
function pour(e) {
  const [x, y] = at(e), twice = poured && e.timeStamp - poured.t < 500 && Math.hypot(poured.x - x, poured.y - y) < 6; aimed2 = null;
  if (e.shiftKey || e.altKey) { poured = null; return dip(x, y); }
  if (twice && !poured.u) return; // a second click on a drawn thing: it has its paint
  const id = !twice && flatItem(x, y);
  if (id) { const it = item(id); poured = { x, y, t: e.timeStamp }; if (brush.back) return note('הסרת הצביעה מתאימה לחלקים של המודל. מילוי של אלמנט משנים אחרי שבוחרים אותו', true); change(() => { dress(it, plain || fill); it.a = brush.a; }, 'marks'); panel(); return overlay(); }
  const h = R.hit(x, y); if (!h) { ctx = ''; poured = null; panel(); return overlay(); }
  let u;
  if (twice && poured.u) { // the first click painted the whole group: that is taken back, and the same paint goes to the part inside it
    S = JSON.parse(past.pop()); if (poured.u.kind === 'group') { ctx = poured.u.k; u = unitAt(R.m, h, ctx); } else u = model.parts[h.part].alias ? looseBody(R.m, h.part) : poured.u; poured = null;
  } else { openAt(h); u = unitAt(R.m, h, ctx); poured = { x, y, t: e.timeStamp, u }; }
  change(() => brushUnit(u, brush.back ? 'none' : 'fill', { t: plain || fill, a: brush.a }), 'base'); aimed2 = u; bare = true; panel(); overlay();
  note(`${brush.back ? 'הצביעה הוסרה' : 'נצבע'}: ${u.kind === 'face' ? 'משטח אחד' : u.kind === 'body' ? 'גוף שלם' : nameOf(u.k)}`);
}
// Takes the paint of what is under the pointer into the bucket.
function dip(x, y) {
  const id = flatItem(x, y), it = id && item(id); let t, a = 1; if (it) { t = it.type || it.fill; a = it.a ?? (it.kind === 'area' ? .85 : .9); }
  else { const h = R.hit(x, y); if (!h) return; const q = R.info[h.face]; t = R.look(h.part, h.face, scheme().paint).t || '#' + q.top.getHexString(); a = Math.round(q.a * 100) / 100; }
  brush.a = a; brush.back = false; if (isPlain(t)) lastPlain = t; takePaint(t); note('הצבע נדגם לדלי');
}
const takePaint = (v, live) => { if (isWord(v) || isPlain(v) || isTexture(v)) plain = v; else { plain = null; fill = v; } if (!live) panel(); };
function fillTypes(cur, pick) {
  return [...S.fillTypes.map(t => typeRow(S.fillTypes, t, t.id === cur, () => pick(t.id), [el('div', { className: 'sub' }, check('גרדיאנט', t.grad, v => change(() => { t.grad = v; })), check('במקרא', !t.hide, v => change(() => { t.hide = !v; }, 'marks')))])),
    el('button', { className: 'ghost', textContent: '+ ייעוד', onclick: () => { const id = uid(); together(() => { change(() => S.fillTypes.push({ id, name: 'ייעוד חדש', color: '#c9a227', grad: false })); pick(id); }); } })];
}
const sec = (t, ...k) => ({ t, k });
// ---------- the panel has three fixed parts. What is picked or drawn is always under the first.
const DISK = $('#cam-save').innerHTML, CHEVRON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const PARTS = { edit: 'עריכה', layers: 'שכבות', style: 'סגנון' }; let part = 'edit';
const reveal = () => { part = 'edit'; };
const partBar = () => el('div', { id: 'parts', className: 'seg', role: 'tablist' }, ...Object.entries(PARTS).map(([k, n]) => el('button', { textContent: n, role: 'tab', 'data-tab': k, 'aria-selected': k === part, 'aria-pressed': k === part, onclick: () => { part = k; panel(); $('#panel').scrollTop = 0; $(`[data-tab=${k}]`).focus({ preventScroll: true }); } })));
const partView = (key, { t, k }) => el('section', { 'data-part': key }, el('div', { className: 'head' }, el('h2', { textContent: t })), el('div', { className: 'body' }, ...k));
const itemActs = list => [clipBar(), orderBar(list), ...copyTo(list), el('button', { className: 'danger', textContent: 'מחיקה', onclick: remove })];
// Elements of several kinds: what they have in common.
function mixedPanel(list) {
  const set = fn => { change(() => list.forEach(fn), 'marks'); panel(); }, live = fn => { list.forEach(fn); after('marks'); }, lined = list.filter(hasLine), c = plainOf(list[0]);
  return sec(`${list.length} אלמנטים נבחרו`, el('p', { className: 'dim', textContent: 'סוגים שונים. כאן משנים את מה שמשותף להם.' }), el('h3', { textContent: 'צבע' }), el('div', { className: 'paint wrap' }, swatch('fill', 'צבע לכולם', c, v => live(q => recolor(q, v)))), el('div', { className: 'palette' }, ...chips(PALETTE, 'צבע מהלוח', '', v => set(q => recolor(q, v)))),
    opacity(list[0].a ?? 1, v => live(q => { q.a = v; })), ...(lined.length ? lineBox('קו מתאר', lineOf(lined[0]), (q, now) => { const go = i => { if (hasLine(i)) outline(i, q); }; now ? live(go) : set(go); }) : []), ...itemActs(list));
}
function panel() {
  peek = null;
  document.querySelectorAll('#tools [data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === tool)); $('#hint').textContent = bulb ? 'לחיצה על אלמנט ורוד מסמנת אותו, ולחיצה נוספת מבטלת · "החזרת המסומנים" מציגה אותם שוב במבט הזה · Esc: סיום' : TOOLS[tool][1];
  if (units.length && (sel || tool !== 'select')) { const c = ctx; dropUnits(); if (tool === 'paint') ctx = c; } else if (!units.length && tool !== 'paint') ctx = '';
  const st = S.style, have = {}, list = tool === 'select' ? chosen() : [], it = list[0], sc = scheme(), others = list.slice(1); floatNow = ''; float(); // while drawing, the panel is for the next element and the small bar for the last one
  if (part === 'layers') have.views = (treeBy === 'groups' && groupsPanel()) || layers();
  if (it && others.some(q => q.kind !== it.kind)) have.item = mixedPanel(list);
  else if (it) {
    let was = clone(it); const spread = () => { if (!others.length) return; pass(was, it, others); was = clone(it); }; // what is done to one is done to all
    const k = [], setAll = fn => { change(() => { fn(); spread(); }, 'marks'); panel(); }, live = () => { spread(); after('marks'); }, set = (k, v) => setAll(() => { it[k] = v; }), one = !others.length;
    alone = one;
    if (it.kind === 'arrow') k.push(...arrowOpts(it, setAll, live), ...corners(list), ...(one ? landOpt(it) : []), el('button', { textContent: 'היפוך כיוון', onclick: () => setAll(() => list.forEach(q => { q.pts = [...q.pts].reverse(); })) }));
    if (it.kind === 'area') k.push(el('p', { textContent: `${one ? 'שטח' : 'שטח כולל'}: ${Math.round(list.reduce((n, q) => n + areaOf(R.areaLine(q)), 0)).toLocaleString()} מ"ר (בהיטל)` }), el('h3', { textContent: 'מילוי' }), itemWords(it, setAll), ...paintPick('area', it.type, (v, now) => { const go = () => { it.type = v; delete it.noFill; }; if (now) { go(); live(); } else setAll(go); }), ...(it.noFill ? [] : [seeThrough(it, .85, live)]), ...itemLine('קו מתאר', it, null, setAll, live), ...corners(list), ...(one ? landOpt(it) : []));
    if (it.kind === 'pin') k.push(icons(it.icon, v => set('icon', v)), ...(one ? letterOpt(it.icon, it, true) : []), zoomOpt(it, setAll), ...pinColors(it, setAll, live));
    if (it.kind === 'text') k.push(...textOpts(it, setAll, live));
    if (it.kind === 'shape') k.push(...shapeOpts(it, setAll, live));
    if (it.kind === 'scatter') k.push(...plantOpts(it, live));
    k.push(...itemActs(list)); alone = true; have.item = (sec(!one ? `${list.length} ${{ arrow: 'חצים', area: 'פוליגונים', pin: 'אייקונים', text: 'טקסטים', scatter: 'שורות', shape: 'צורות' }[it.kind]} נבחרו` : { arrow: 'חץ נבחר', area: 'פוליגון נבחר', pin: 'אייקון נבחר', text: 'טקסט נבחר', scatter: 'שורה נבחרת', shape: 'צורה נבחרת' }[it.kind], ...k));
  }
  if (tool === 'paint') have.paint = brushPanel(); else if (units.length) have.paint = unitPanel();
  if (it) { /* its own options, above */ } else if (tool === 'clean') have.item = cleanPanel(); else if (tool === 'cut') have.item = cutPanel(); else if (tool === 'alt') have.item = altPanel(); else if (tool === 'area') have.item = (sec('פוליגון', surf(), wordBar(plain, takePaint, ON_ITEM), ...paintPick('area', plain || fill, takePaint)));
  else if (tool === 'arrow' || tool === 'vert') have.item = (sec('סוג חץ', ...(tool === 'arrow' ? [surf()] : []), ...arrowTypes(arrow, v => { arrow = v; panel(); })));
  else if (tool === 'pin') have.item = (sec('אייקון', icons(icon, v => { icon = v; panel(); }), ...letterOpt(icon, pinNew), zoomOpt(pinNew, fn => { fn(); panel(); }), ...pinColors(pinNew, fn => { fn(); panel(); }, () => {})));
  else if (tool === 'shape') { sized(); have.item = (sec('צורות', ...shapeOpts(shapeNew, fn => { fn(); panel(); }, () => {}))); }
  else if (tool === 'text') have.item = (sec('טקסט', ...textOpts(txt, fn => { fn(); draft = null; panel(); overlay(); }, () => {})));
  else if (tool === 'scatter') have.item = (sec('עצים, אנשים ומכוניות', seg({ tree: 'עצים', man: 'אנשים', car: 'מכוניות' }, sca.what, v => { sca = PLANT[v]; panel(); }), ...plantOpts(sca, () => {})));
  else if (tool === 'select' && units.length === 1 && isLand(units[0])) have.item = landPanel(landOf(units[0]));
  else if (!have.paint) have.item = sec('לא נבחר דבר', el('p', { className: 'dim', textContent: 'לוחצים על בניין, משטח או אלמנט בתמונה כדי לשנות אותו, או בוחרים כלי מהסרגל.' }), ...(clip ? [el('button', { textContent: `הדבקת "${countOf(clip.its)}" באותו מיקום`, title: 'Ctrl+V', onclick: paste })] : []),
    ...[['h', 'הצגת המוסתרים', 'כל מה שהוסתר בצביעה של המבט הזה'], ['x', 'ביטול השקיפות', 'כל מה שנעשה שקוף במבט הזה חוזר להיות כמו במודל']].filter(([m]) => Object.values(sc.paint).some(q => q.m === m)).map(([m, textContent, title]) => el('button', { className: 'ghost', textContent, title, onclick: () => { change(() => bring(sc, m), 'base'); panel(); } })));
  const s = (label, k, a, b, d, w = 'base') => row(label, range(st[k], a, b, d, v => { st[k] = v; after(w); }, k === 'az' || k === 'el' ? '°' : undefined));
  if (part === 'style') have.style = (sec('סגנון', el('div', { id: 'bases', role: 'group', 'aria-label': 'בסיס גרפי' }, ...Object.entries(STYLES).map(([k, v]) => el('button', { 'data-base': k, 'data-tip': v.name, 'aria-label': `בסיס: ${v.name}`, 'aria-pressed': st.preset === k, innerHTML: baseIcon(k), onclick: () => useBase(k) }))), el('div', { id: 'look', role: 'group', 'aria-label': 'הסגנון של המבט' }, el('button', { id: 'look-view', onclick: backToStyle }), el('button', { id: 'look-save', innerHTML: DISK, hidden: true, onclick: keepStyle }), el('button', { id: 'look-more', innerHTML: CHEVRON, title: 'כל הסגנונות', 'aria-label': 'כל הסגנונות: בחירה, הוספה, שינוי שם ומחיקה', 'aria-haspopup': 'dialog', onclick: () => ($('#menu') ? closeMenu() : styleMenu()) })), el('p', { id: 'look-tip', className: 'dim' }),
    ...[['כיוון הצל', 'az', 0, 360, 1], ['גובה השמש', 'el', 15, 80, 1], ['עוצמת צל', 'shadow', 0, 1, .02], ['רכות צל', 'blur', 0, 1, .02], ['הצללה בין נפחים', 'ao', 0, 1, .02], ['הצללה על הפאות', 'face', 0, 1, .02], ['טווח ההצללה', 'reach', 2, 24, .5], ['חום האור', 'warm', 0, 1, .02]].map(q => s(...q, 'light')),
    el('div', { className: 'swatches', role: 'group', 'aria-labelledby': 'sw-title' }, el('span', { id: 'sw-title', textContent: 'צבעים' }), el('div', {},
      ...[['קווים', 'edge', 'lines'], ['נפחים', 'base', 'solids'], ['רקע', 'ground', 'ground']].map(([tip, k, id]) => {
        const b = el('button', { className: 'swatch', 'data-tip': tip, 'aria-label': tip, id, 'aria-expanded': String(open === k), innerHTML: SWATCH[k], onclick: () => { open = open === k ? null : k; panel(); $('#' + b.id).focus(); } }); b.style.setProperty('--c', st[k]); return b;
      }))), ...(open === 'edge' ? [el('div', { className: 'lines', role: 'group', 'aria-label': 'קווים' }, el('div', { className: 'paint' }, swatch('edge', 'צבע הקו', st.edge, v => { st.edge = v; $('#lines').style.setProperty('--c', v); after('base'); })),
      s('עובי קווים', 'edgeW', 0, 3, .1), check('בגוון הנפח הצבוע', st.edgeTone, v => change(() => { st.edgeTone = v; }, 'base')), el('p', { className: 'dim', textContent: 'קו מתאר חיצוני קובעים לכל קבוצה בנפרד: בוחרים אותה, תחת "עריכה".' }), s('סקיצתי', 'sketch', 0, 1, .02))] : []),
    ...(open === 'base' ? [el('div', { className: 'lines', role: 'group', 'aria-label': 'נפחים' }, el('div', { className: 'paint' }, swatch('base', 'צבע הנפחים', st.base, v => { st.base = v; $('#solids').style.setProperty('--c', v); after('base'); })),
      check('צבעים מקוריים מהמודל', st.materials, v => change(() => { st.materials = v; }, 'base')))] : []),
    ...(open === 'ground' ? [el('div', { className: 'lines', role: 'group', 'aria-label': 'רקע' }, el('div', { className: 'paint' }, swatch('ground', 'צבע הרקע', st.ground, v => { st.ground = v; $('#ground').style.setProperty('--c', v); after('base'); })),
      check('משטח קרקע', st.groundOn, v => change(() => { st.groundOn = v; }, 'base')), s('דהייה בשוליים', 'vignette', 0, 1, .02, 'view'), check('מקרא', st.legend, v => { change(() => { st.legend = v; }, 'marks'); panel(); }), ...(st.legend ? [check('שם המבט במקרא', st.legendTitle, v => change(() => { st.legendTitle = v; }, 'marks'))] : []))] : []),
  ));
  const now = part + '|' + (part === 'edit' ? [tool, ...list.map(q => q.id), ...units.map(u => u.k)].join() : ''), top = now === panelFor ? $('#panel').scrollTop : 0; panelFor = now;
  $('#panel').replaceChildren(partBar(), ...(bulb ? [bulbPanel()] : []), ...{ edit: ['item', 'paint'], layers: ['views'], style: ['style'] }[part].filter(k => have[k]).map(k => partView(k, have[k]))); $('#panel').scrollTop = top; styleBar();
}
let panelFor = '', alone = true; // `panelFor`: what the panel was last about. `alone`: false while the options are for several elements
const standOpts = (o, set, turn) => !alone ? [] : [seg({ lie: 'על המשטח', stand: 'מול הצופה' }, o.stand ? 'stand' : 'lie', v => { if ((v === 'stand') !== !!o.stand) set(() => { o.stand = v === 'stand'; if (o.id) turn(); delete o.z; }); }), ...(o.stand ? [check('קו שמחבר לקרקע', o.stem !== false, v => set(() => { o.stem = v; }))] : [])];
// A text box that counts from the first letter, with no need for Enter. `saved`: every stay in the box is one step to undo. `empty`: what to say when nothing was left; the old text then comes back.
function typing(value, saved, put, empty, more = {}) {
  let old = value, on = false; return el('input', { type: 'text', value, ...more, oninput: e => { if (saved && !on) { snap(); on = true; } put(e.target.value); }, onchange: e => { on = false; if (empty && !e.target.value.trim()) { e.target.value = old; put(old); note(empty); } old = e.target.value; } });
}
// The direction of a text on its surface, 0 to 180 degrees: a text turns itself to be read, so the other half is the same.
const textFrame = o => { const n = R.normal(o.n), [a, b] = plane(n), p = o.pts.map(q => R.toLocal(q)), d = p[1].clone().sub(p[0]); return { a, b, n, mid: p[0].clone().lerp(p[1], .5), half: d.length() / 2, deg: ((Math.round(Math.atan2(d.dot(b), d.dot(a)) * 180 / Math.PI) % 180) + 180) % 180 }; };
function turnText(o, dir) { const { a, b, n, mid, half } = textFrame(o), d = typeof dir === 'number' ? a.clone().multiplyScalar(Math.cos(dir * Math.PI / 180)).addScaledVector(b, Math.sin(dir * Math.PI / 180)) : dir.clone().addScaledVector(n, -dir.dot(n)); if (d.lengthSq() < 1e-4) return; d.normalize().multiplyScalar(half); o.pts = [mid.clone().sub(d), mid.clone().add(d)].map(q => R.toWorld(q)); }
// Either one size on the page at any distance, or a size in the model. Switching it changes nothing in the picture at that moment.
const zoomOpt = (o, set) => { const c = check('הגודל משתנה עם הזום', !!o.fix, v => set(() => {
  if (v) o.fix = o.id ? R.pageAt(o) : true; else { if (o.size && o.fix > 0 && o.fix !== true) o.size = +Math.max(.6, Math.min(o.up ? 30 : 8, o.size * o.fix / R.pageAt(o))).toFixed(2); delete o.fix; } }));
  c.title = 'מסומן: גדל וקטן יחד עם המודל. לא מסומן: אותו גודל על הדף בכל מרחק'; return c; };
function textOpts(o, set, live) {
  // Text on a surface, lying or standing, runs between two points; one that faces the viewer hangs over one.
  const up = !!o.up && !o.stand, way = o.stand ? 'stand' : up ? 'up' : 'lie';
  const turn = () => { const p = o.pts.map(q => R.toLocal(q)); if (o.stand) o.pts = [R.toWorld(p.length > 1 ? p[0].clone().lerp(p[1], .5) : p[0])]; else { const n = R.normal(o.n), r = R.facing()[0]; r.addScaledVector(n, -r.dot(n)).normalize().multiplyScalar(R.unit * 6); o.pts = [p[0].clone().sub(r), p[0].clone().add(r)].map(q => R.toWorld(q)); } point = null; };
  return [...(!alone ? [] : [row('טקסט', typing(o.text, !!o.id, v => { o.text = v; live(); }, o.id ? 'טקסט ריק לא נשמר. למחיקת הטקסט: Delete' : ''))]),
    ...(!alone ? [] : [seg({ lie: 'שוכב', up: 'עומד', stand: 'מול הצופה' }, way, v => { if (v !== way) set(() => { const was = !!o.stand; o.stand = v === 'stand'; o.up = v === 'up'; if (!o.up) o.size = Math.min(8, o.size); if (o.id && was !== o.stand) turn(); delete o.z; }); })]), ...(alone && o.stand ? [check('קו שמחבר לקרקע', o.stem !== false, v => set(() => { o.stem = v; }))] : []),
    row('גודל', range(o.size, .6, up ? 30 : 8, .1, v => { o.size = v; live(); })), zoomOpt(o, set), ...(up ? [row('עובי', range(o.deep ?? 20, 2, 100, 1, v => { o.deep = v; live(); }, '%'))] : []),
    ...(alone && o.id && !o.stand && o.pts.length > 1 ? [row('כיוון', range(textFrame(o).deg, 0, 180, 1, v => { turnText(o, v); live(); }, '°')), el('div', { className: 'adds' }, el('button', { textContent: 'מול המבט', title: 'מסובב את הטקסט לעבר הזווית הנוכחית', onclick: () => set(() => turnText(o, R.facing()[0])) }), el('button', { textContent: 'רבע סיבוב', onclick: () => set(() => turnText(o, (textFrame(o).deg + 90) % 180)) }))] : []),
    ...(alone && !o.id && !o.stand ? [el('p', { className: 'dim', textContent: 'שתי לחיצות על המשטח קובעות את המקום ואת הכיוון. אפשר לסובב אחר כך.' })] : []),
    el('div', { className: 'paint' }, swatch('text', 'צבע הטקסט', o.color, v => { o.color = v; live(); }), ...(up ? [] : [el('i'), swatch('area', 'צבע הרקע', o.bg || '#ffffff', v => { o.bg = v; o.plate = true; $('[data-none=plate]').setAttribute('aria-pressed', 'false'); live(); }),
      el('button', { className: 'swatch', innerHTML: SWATCH.noFill, 'data-tip': 'בלי רקע', 'aria-label': 'בלי רקע', 'data-none': 'plate', 'aria-pressed': !o.plate, onclick: () => { set(() => { o.plate = !o.plate; o.bg = o.bg || '#ffffff'; }); $('[data-none=plate]').focus(); } })])), ...(o.plate && !up ? [seeThrough(o, 1, live)] : []), ...(up ? [] : itemLine('מסגרת', o, null, set, live))];
}
const plantOpts = (o, done) => [row('מרווח', range(o.gap, 1.5, o.what === 'car' ? 60 : 25, .5, v => { o.gap = v; done(); }, ' מ\'')), row('גובה', range(o.h, o.what === 'tree' ? 2 : 1, o.what === 'tree' ? 18 : 5, .25, v => { o.h = v; done(); }, ' מ\'')), el('div', { className: 'paint' }, swatch(o.what === 'tree' ? 'tree' : 'man', { tree: 'צבע העצים', car: 'צבע המכוניות' }[o.what] || 'צבע האנשים', o.color, v => { o.color = v; done(); })), seeThrough(o, 1, done)];
const ORDER = {
  front: ['הבאה לקדמה', '<path class="s" d="M4 4h16v2.200H4z"/><path d="M12 20V9.500M7.500 14 12 9.500l4.500 4.500"/>'],
  up: ['קדימה', '<path d="M12 19V6M7 11l5-5 5 5"/>'],
  down: ['אחורה', '<path d="M12 5v13M7 13l5 5 5-5"/>'],
  back: ['העברה לרקע', '<path class="s" d="M4 17.800h16V20H4z"/><path d="M12 4v10.500M7.500 10l4.500 4.500 4.500-4.500"/>'],
};
const place = (it, how) => target(scheme().items, it, how, (a, b) => R.overlaps(a, b));
// Several elements move together and keep the order between them.
function reorder(how) {
  const l = chosen(), up = how === 'front' || how === 'up', ids = new Set(l.map(i => i.id)), all = scheme().items; if (!l.length) return; if (!canPlace(l, how)) return note(up ? 'אין מעליו אלמנט חופף' : 'אין מתחתיו אלמנט חופף');
  const first = how === 'front' || how === 'down' ? 1 : -1; change(() => { for (const it of [...l].sort((a, b) => (a.z - b.z) * first)) { const to = target(all, it, how, (a, b) => !ids.has(b.id) && R.overlaps(a, b)); if (to !== null) moveTo(all, it, to); } }, 'marks'); panel();
}
function canPlace(l, how) { if (l.length === 1) return place(l[0], how) !== null; const all = scheme().items, ids = new Set(l.map(i => i.id)), top = Math.max(...all.map(i => i.z)); if (how === 'front' || how === 'back') { const z = l.map(i => i.z), n = all.length - l.length; return how === 'front' ? Math.min(...z) < top - l.length + 1 : Math.max(...z) >= l.length && n > 0; } return l.some(i => target(all, i, how, (a, b) => !ids.has(b.id) && R.overlaps(a, b)) !== null); }
const orderBar = list => el('div', { className: 'order', role: 'group', 'aria-label': 'סדר' }, el('span', { textContent: 'סדר' }), ...Object.entries(ORDER).map(([how, [name, svg]]) => el('button', { innerHTML: `<svg viewBox="0 0 24 24" aria-hidden="true">${svg}</svg>`, 'data-tip': name, 'aria-label': name, 'data-order': how, disabled: !canPlace(list, how), onclick: () => { reorder(how); const b = $(`[data-order=${how}]`); if (b) b.focus(); } })));
function corners(list) {
  const it = list[0]; if (list.length > 1) { // of several, only all the corners at once
    const l = list.filter(q => !q.vertical), idx = q => q.pts.map((_, i) => i).filter(i => q.kind === 'area' || (i > 0 && i < q.pts.length - 1)), a = l.flatMap(q => idx(q).map(i => isSharp(q, i))); if (!a.length) return [];
    return [row('כל הפינות', seg({ sharp: 'חדות', round: 'מעוגלות' }, a.every(Boolean) ? 'sharp' : a.some(Boolean) ? '' : 'round', v => { change(() => l.forEach(q => setCorner(q, idx(q), v === 'sharp')), 'marks'); panel(); }))];
  }
  if (it.vertical) return []; const inner = i => it.kind === 'area' || (i > 0 && i < it.pts.length - 1), all = it.pts.map((_, i) => i).filter(inner), state = l => l.every(i => isSharp(it, i)) ? 'sharp' : l.some(i => isSharp(it, i)) ? '' : 'round';
  const make = (l, v) => { change(() => setCorner(it, l, v === 'sharp'), 'marks'); panel(); }, names = { sharp: 'חדות', round: 'מעוגלות' }, out = [];
  if (all.length) out.push(row('כל הפינות', seg(names, state(all), v => make(all, v))), ...(state(all) === 'sharp' ? [] : [row('רדיוס', range(it.round ?? .7, .05, 1, .05, v => { it.round = v; after('marks'); }))]));
  if (point !== null && inner(point)) out.push(row('הנקודה שנבחרה', seg({ sharp: 'חדה', round: 'מעוגלת' }, state([point]), v => make([point], v))));
  if (point !== null) out.push(el('button', { textContent: 'מחיקת הנקודה', disabled: it.pts.length <= least(it), onclick: () => dropPoint(point) }));
  return out;
}
function setCorner(it, list, sharp) { if (it.straight) { it.pts.forEach(p => { p[3] = 1; }); delete it.straight; } list.forEach(i => { it.pts[i][3] = sharp ? 1 : 2; }); }
const least = it => ({ area: 3, scatter: 1, pin: 1 })[it.kind] || 2, canAdd = it => ['arrow', 'area', 'scatter'].includes(it.kind) && !it.vertical;
function dropPoint(i) {
  const it = item(sel); if (!it) return; if (it.pts.length === 1) return remove(); if (!canAdd(it) || it.pts.length <= least(it)) return note(`צריך לפחות ${least(it)} נקודות. למחיקת הכול: בחירה מחדש ו־Delete`, true);
  change(() => it.pts.splice(i, 1), 'marks'); point = Math.min(i, it.pts.length - 1); panel(); overlay();
}
const surf = () => check('כל נקודה נצמדת למשטח שמתחתיה', surface, v => { surface = v; });
function pinColors(o, set, live) {
  const c = iconColors(o, S.style.pin === 'solid');
  return [el('h3', { textContent: 'מילוי' }), el('div', { className: 'paint' }, swatch('fill', 'צבע המילוי', c.fill, v => { o.fill = v; if (o.noFill) { delete o.noFill; $('[data-none=fill]').setAttribute('aria-pressed', 'false'); } live(); }), noFill(o, 'noFill', set)), ...(o.noFill ? [] : [seeThrough(o, 1, live)]), ...itemLine('קו מתאר', o, { c: c.line, w: 1.6 }, set, live)];
}
// An arrow takes its look from its type. What is changed here belongs to this arrow alone, and can be given up again.
function arrowOpts(it, set, live) {
  const t = S.arrowTypes.find(q => q.id === it.type) || S.arrowTypes[0], now = { ...t, ...it.own }, back = el('button', { className: 'ghost', textContent: `חזרה למראה של "${t.name}"`, hidden: !it.own, onclick: () => set(() => { delete it.own; }) }), put = q => { it.own = { ...it.own, ...q }; back.hidden = false; };
  return [el('h3', { textContent: alone ? 'החץ הזה' : 'החצים האלה' }), el('div', { className: 'paint' }, swatch('arrow', 'צבע החץ', now.color, v => { put({ color: v }); live(); }), pickOne({ solid: 'רציף', dashed: 'מקווקו', dotted: 'נקודות' }, now.dash, v => set(() => put({ dash: v })), 'סוג הקו של החץ'), pickOne({ 1: 'ראש אחד', 2: 'שני ראשים', 0: 'בלי ראש' }, now.heads, v => set(() => put({ heads: +v })), 'ראשי החץ')),
    row('עובי', range(now.width, .4, 5, .1, v => { put({ width: v }); live(); })), seeThrough(it, 1, live), back,
    ...(now.dash === 'solid' ? itemLine('קו מתאר', it, S.style.halo ? { c: '#ffffff', w: 2 } : null, set, live, ['none', 'solid']) : []), el('h3', { textContent: 'סוג החץ' }), el('p', { className: 'dim', textContent: 'שינוי בסוג משנה את כל החצים שלו ואת המקרא.' }), ...arrowTypes(it.type, v => set(() => { it.type = v; delete it.own; }))];
}
// New shapes start at a size that suits the view.
const sized = () => { if (!shapeNew.w) { const u = Math.max(1, Math.round(R.unit * 10)); Object.assign(shapeNew, { w: u, d: u }); } };
function shapeOpts(o, set, live) {
  const big = Math.max(o.w, o.d, Math.ceil(R.unit * 60)), bar = (name, k, a = .5, b = big, d = .5) => row(name, range(o[k] || 0, a, b, d, v => { o[k] = v; live(); }, k === 'rot' ? '°' : ' מ\''));
  const pic = p => `<svg viewBox="-.62 -.62 1.24 1.24" aria-hidden="true"><path d="M${p.map(([x, y]) => x.toFixed(3) + ' ' + (-y).toFixed(3)).join('L')}Z"/></svg>`;
  return [el('div', { className: 'icons shapes' }, ...Object.entries(SHAPES).map(([k, [name, p]]) => el('button', { innerHTML: pic(p), 'data-tip': name, 'aria-label': name, 'aria-pressed': k === o.shape, onclick: () => set(() => { o.shape = k; }) }))),
    ...standOpts(o, set, () => { o.rot = o.stand ? 0 : o.turn || 0; }), bar('רוחב', 'w'), bar(o.stand ? 'גובה' : 'אורך', 'd'), ...(o.id ? [bar('סיבוב', 'rot', 0, 360, 1)] : []), el('h3', { textContent: 'מילוי' }), itemWords(o, set), ...paintPick('fill', o.fill, (v, now) => { const go = () => { o.fill = v; delete o.noFill; }; if (now) { go(); live(); } else set(go); }, null, ['plain', 'tex']), ...(o.noFill ? [] : [seeThrough(o, o.stand ? 1 : .9, live)]), ...itemLine('קו מתאר', o, { c: '#1f2a33', w: 1.5 }, set, live)];
}
// A new element shows even when its layer was off.
function add(it) { if (it.fix === true) it.fix = R.pageAt(it); if (cutAway(it, R.m.planes, p => R.toLocal(p))) it.free = true; const sc = scheme(), key = drawnKey(it), was = isHidden(it, sc.hide); change(() => { sc.items.push(it); if (was) delete sc.hide[key]; }, 'marks'); if (was) note(`השכבה "${DRAWN[key.slice(2)]}" הייתה מוסתרת במבט הזה והוצגה מחדש`); select([it.id]); panel(); overlay(); } // what was just made stays selected
// ---------- layers: what this diagram shows
const EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle class="s" cx="12" cy="12" r="2.800"/><path class="off" d="M4 20 20 4"/></svg>';
// A tree: every view is a folder, with the layers of the model and what was drawn on it; drawn kinds open to single elements.
const treeOpen = new Set(); let treeAuto = null, treeTop = 0;
function itemName(it) {
  const type = l => (l.find(t => t.id === it.type) || (isTexture(it.type) && { name: 'טקסטורה: ' + TEXTURES[readTexture(it.type).p] }) || { name: 'צבע חופשי' }).name;
  return { pin: () => it.icon === 'letter' ? `אות ${it.letter || 'א'}` : ICONS[it.icon] ? ICONS[it.icon][0] : (S.icons.find(q => q.id === it.icon) || { name: 'אייקון' }).name, text: () => it.text, arrow: () => type(S.arrowTypes), area: () => type(S.fillTypes), shape: () => SHAPES[it.shape][0], scatter: () => it.pts.length > 1 ? 'שורה' : 'בודד' }[it.kind]();
}
function goTo(i, id = null) { leave(() => shift(i, id)); }
function shift(i, id) { if (altMode) altEnd(); if (id) setBulb(false); S.cur = i; tool = 'select'; draft = null; point = null; sel = id && item(id) && !isHidden(item(id), scheme().hide) ? id : null; all(); }
const PENCIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 19.500l1-4.500L16 4.500l3.500 3.500L9 18.500zM13.500 7l3.500 3.500"/></svg>', BIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 7h15M9 7V4.500h6V7M6.500 7l1 13h9l1-13M10 10.500v6M14 10.500v6"/></svg>';
let renaming = null;
function rename(k) { renaming = k; panel(); const f = $('.rename'); f.focus(); f.select(); }
async function dropView(k) {
  const s = S.schemes.find(q => q.id === k), n = s.items.length, p = Object.keys(s.paint).length, what = [...(n ? [n === 1 ? 'אלמנט אחד שסומן' : `${n} אלמנטים שסומנו`] : []), ...(p ? [p === 1 ? 'צביעה אחת' : `${p} צביעות`] : [])];
  $('#sure h2').textContent = `למחוק את המבט "${s.name}"?`; $('#sure p').textContent = (what.length ? `יימחקו גם ${what.join(' ו־')}. ` : '') + 'אפשר לשחזר עם "ביטול פעולה".';
  const d = $('#sure'); d.returnValue = ''; d.showModal(); await new Promise(r => d.addEventListener('close', r, { once: true })); if (d.returnValue !== 'yes') return;
  const i = S.schemes.findIndex(q => q.id === k); if (i < 0 || S.schemes.length < 2) return; if (i === S.cur) { sel = draft = null; point = null; }
  change(() => { S.schemes.splice(i, 1); if (i < S.cur || (i === S.cur && i > 0)) S.cur--; }); tabs(); panel(); note(`המבט "${s.name}" נמחק`, false, ['ביטול', () => undo()]);
}
const CAM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.500h4l1.700-2.500h6.600L17 7.500h4v11.500H3z"/><circle cx="12" cy="13" r="3.600"/></svg>';
function layers() {
  if (treeAuto !== scheme().id) { treeOpen.delete(treeAuto); treeAuto = scheme().id; treeOpen.add(treeAuto); }
  const again = k => { panel(); const b = document.querySelector(`[data-k="${CSS.escape(k)}"]`); if (b) b.focus({ preventScroll: true }); };
  const put = (k, what, fn) => { change(() => { fn(); const it = sel && item(sel); if (it && isHidden(it, scheme().hide)) { sel = null; point = null; } }, what); again(k); };
  const eye = (k, on, name, fn, text, cls = 'layer') => el('button', { className: cls, innerHTML: EYE, 'data-k': k, 'aria-pressed': on, 'aria-label': name, title: on ? 'הסתרה' : 'הצגה', onclick: fn }, ...(text ? [el('span', { textContent: text })] : []));
  const caret = (k, name) => el('button', { className: 'caret', innerHTML: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>', 'data-k': '>' + k, 'aria-expanded': treeOpen.has(k), 'aria-label': 'פתיחת ' + name, onclick: () => { treeOpen.has(k) ? treeOpen.delete(k) : treeOpen.add(k); again('>' + k); } });
  const views = S.schemes.map((s, i) => {
    const hide = s.hide || {}, k = s.id, flip = (key, what) => put(`${k}|${key}`, what, () => { s.hide = { ...s.hide }; if (s.hide[key]) delete s.hide[key]; else s.hide[key] = true; }), out = [];
    if (treeOpen.has(k)) {
      for (const a of altSets()) out.push(el('div', { className: 'leaf' }, altPick(a, s, i)));
      for (const c of S.cuts || []) out.push(el('div', { className: 'leaf' }, eye(`${k}|cut:${c.id}`, cutOn(c, s), c.name, () => { if (!cutOn(c, s) && cutFull(s)) return note(`עד ${MOST} חתכים פעילים במבט אחד`, true); put(`${k}|cut:${c.id}`, 'all', () => setCutOn(c, s, !cutOn(c, s))); }, c.name)));
      for (const [key, name] of layerList) out.push(el('div', { className: 'leaf' }, eye(`${k}|${key}`, !hide[key], name, () => flip(key, 'all'), name)));
      for (const [kind, name] of Object.entries(DRAWN)) {
        const key = 'd:' + kind, own = s.items.filter(q => drawnKey(q) === key), g = `${k}|${key}`, seen = {}, off = own.filter(q => q.off).length; if (!own.length) continue;
        const b = eye(g, !hide[key], name, () => flip(key, 'marks'), name); b.append(el('small', { textContent: off && !hide[key] ? `${own.length - off} מתוך ${own.length}` : own.length })); out.push(el('div', { className: 'leaf' }, caret(g, name), b));
        if (treeOpen.has(g)) for (const it of own) {
          const n = itemName(it), many = own.filter(q => itemName(q) === n).length > 1, label = many ? `${n} ${seen[n] = (seen[n] || 0) + 1}` : n, ik = k + '|' + it.id;
          out.push(el('div', { className: 'one' + (hide[key] ? ' dim' : '') }, eye(ik, !it.off, 'הצגת ' + label, () => put(ik, 'marks', () => { if (it.off) delete it.off; else it.off = true; }), '', 'eye'), el('button', { className: 'pick', textContent: label, 'aria-pressed': it.id === sel, title: 'בחירה בתמונה', onclick: () => goTo(i, it.id) })));
        }
      }
    }
    return el('div', { className: 'view' + (i === S.cur ? ' on' : '') }, el('div', { className: 'folder' }, caret(k, s.name), ...(renaming === k ? [el('input', { type: 'text', className: 'rename', value: s.name, 'aria-label': 'שם המבט', onkeydown: e => { e.stopPropagation(); if (e.key === 'Enter') e.target.blur(); else if (e.key === 'Escape') { renaming = null; again('=' + k); } }, onblur: e => {
      if (renaming !== k) return; renaming = null; const n = e.target.value.trim(); if (n && n !== s.name) change(() => { s.name = n; }, 'marks'); tabs(); setTimeout(() => again('=' + k)); } })]
      : [el('button', { className: 'name', textContent: s.name || 'ללא שם', title: 'מעבר למבט', 'aria-pressed': i === S.cur, onclick: () => goTo(i), ondblclick: () => rename(k) }),
        el('button', { className: 'act', innerHTML: PENCIL, 'data-k': '=' + k, 'aria-label': 'שינוי השם של ' + s.name, title: 'שינוי שם', onclick: () => rename(k) }),
        el('button', { className: 'act', innerHTML: BIN, 'aria-label': 'מחיקת ' + s.name, title: S.schemes.length < 2 ? 'חייב להישאר מבט אחד' : 'מחיקה', disabled: S.schemes.length < 2, onclick: () => dropView(k) })])), ...out);
  });
  const sc = scheme(), any = Object.keys(sc.hide || {}).length || sc.items.some(q => q.off) || Object.values(sc.paint).some(q => q.m === 'h'), tree = el('div', { className: 'tree', onscroll: e => { treeTop = e.target.scrollTop; } }, ...views); requestAnimationFrame(() => { tree.scrollTop = treeTop; });
  return sec('מה מוצג בכל מבט', ...treeSeg(), tree, el('div', { className: 'pair' },
    el('button', { textContent: 'הצגת הכול', title: 'במבט הנוכחי: שכבות, אלמנטים וחלקים של המודל', disabled: !any, onclick: () => put('', 'all', () => { delete sc.hide; bring(sc); sc.items.forEach(q => { delete q.off; }); }) }),
    el('button', { textContent: 'החלה על כל המבטים', title: 'מעתיק את מצב השכבות של המבט הנוכחי', disabled: S.schemes.length < 2, onclick: () => { change(() => S.schemes.forEach(s => { s.hide = { ...sc.hide }; })); note(`אותן שכבות מוצגות עכשיו בכל ${S.schemes.length} המבטים`); panel(); } })));
}
// The groups of the model in the open view, as in the Outliner. A row under the pointer is marked in the picture, a click picks the group, Shift adds to it.
const groupOpen = new Set(), groupMore = new Map(); let groupFind = '', groupTop = 0, groupLast = '', peek = null, treeBy = 'layers';
const treeSeg = () => (groupTree(raw).count ? [seg({ layers: 'מבטים ושכבות', groups: 'קבוצות' }, treeBy, v => { treeBy = v; panel(); })] : []);
const visible = () => { if (R.info !== visible.of) { const on = visible.on = new Set(); visible.of = R.info; R.info.forEach((q, i) => { const P = R.m.parts[R.m.faces[i].part]; if (q.mode !== 'h' && !P.alias) on.add(P.key); }); for (const k of [...on]) for (const p of parents(k)) on.add(p); } return visible.on; };
function groupsPanel() {
  const t = groupTree(raw), sc = scheme(); if (!t.count) return null;
  const picked = new Set(units.filter(u => u.kind === 'group').map(u => u.k)), last = units.length && units[units.length - 1].kind === 'group' ? units[units.length - 1].k : ''; let show = '';
  if (last !== groupLast) { groupLast = last; if (last && t.all.has(last)) { show = last; for (const k of [...parents(last), last]) { const n = t.all.get(k); if (k !== last) groupOpen.add(k); if (n.fold) { groupOpen.add(n.fold); if (n.nr > (groupMore.get(n.fold) || 60)) groupMore.set(n.fold, n.nr); } } } }
  const box = el('div', { className: 'tree groups', onscroll: e => { groupTop = e.target.scrollTop; }, onmouseleave: () => { if (peek) { peek = null; overlay(); } } }), row = (at, fn) => { fill(); const b = box.querySelector(`[data-k="${CSS.escape(at)}"]`); if (b) b.focus({ preventScroll: true }); if (fn) fn(); };
  const put = (at, fn) => { change(fn, 'all'); panel(); const b = document.querySelector(`.groups [data-k="${CSS.escape(at)}"]`); if (b) b.focus({ preventScroll: true }); };
  const design = k => { for (const a of altSets()) { const o = live(a).find(q => q.id === k); if (o) return [a, o]; } return null; };
  const pick = (k, more) => { if (tool !== 'select') setTool('select'); sel = null; const u = group(R.m, k); ctx = parents(k).pop() || ''; setUnits(!more ? [u] : picked.has(k) ? units.filter(q => q.k !== k) : [...units, u]); part = 'layers'; panel(); overlay(); const b = document.querySelector(`.groups [data-k="${CSS.escape('=' + k)}"]`); if (b) b.focus({ preventScroll: true }); };
  const line = (n, deep, flat) => {
    const id = n.list ? n.fold : n.k, keys = n.list ? n.list.map(q => q.k) : [n.k], label = n.list ? n.name : n.nr && !flat ? `${n.name} ${n.nr}` : n.name, open = groupOpen.has(id), alt = !n.list && design(n.k), holder = !n.list && raw.holders.has(n.k), off = alt ? shownOpt(alt[0], sc) !== alt[1] : keys.every(k => isOff(sc.paint, k)), there = keys.some(k => visible().has(k));
    const eye = holder ? el('span', { className: 'eye' }) : el('button', { className: 'eye', innerHTML: EYE, 'data-k': 'e' + id, 'aria-pressed': !off, 'aria-label': `הצגת ${label}`, title: alt ? (off ? 'הצגת החלופה הזו במקום האחרת' : 'החלופה שמוצגת במבט הזה') : off ? 'הצגה' : 'הסתרה', onclick: () => put('e' + id, () => { if (alt) setAlt(alt[0], sc, off ? alt[1].id : ''); else (off ? showGroups : hideGroups)(sc.paint, keys); }) });
    return el('div', { className: 'group' + (there ? '' : ' dim'), style: `padding-inline-start:${deep * 14}px`, onmouseenter: () => { peek = n.list || holder || !there ? null : group(R.m, n.k); overlay(); } },
      n.kids.length && !flat ? el('button', { className: 'caret', innerHTML: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>', 'data-k': '>' + id, 'aria-expanded': open, 'aria-label': 'פתיחת ' + label, onclick: () => { open ? groupOpen.delete(id) : groupOpen.add(id); row('>' + id); } }) : el('span', { className: 'caret' }), eye,
      el('button', { className: 'pick', 'data-k': '=' + id, 'aria-pressed': picked.has(n.k), title: n.list || holder ? 'פתיחה' : there ? 'בחירה בתמונה' : off ? 'מוסתר במבט הזה' : 'לא נראה במבט הזה: מוסתר דרך שכבה, חלופה או קבוצה', onclick: e => { if (n.list || holder) { open ? groupOpen.delete(id) : groupOpen.add(id); return row('=' + id); } if (!there) return note(`"${label}" לא מוצג במבט הזה`); pick(n.k, e.shiftKey); } }, label, ...(n.list ? [el('small', { textContent: ` ${n.list.length}` })] : []), ...(flat && parents(n.k).length ? [el('small', { textContent: ' · ' + parents(n.k).map(k => t.all.get(k).name).join(' › ') })] : [])));
  };
  const walk = (l, deep) => l.flatMap(n => { const out = [line(n, deep)], id = n.list ? n.fold : n.k; if (n.kids.length && groupOpen.has(id)) { const max = n.list ? groupMore.get(id) || 60 : Infinity; out.push(...walk(n.kids.slice(0, max), deep + 1)); if (n.kids.length > max) out.push(el('button', { className: 'more', textContent: `עוד ${Math.min(60, n.kids.length - max)} מתוך ${n.kids.length - max}`, onclick: () => { groupMore.set(id, max + 60); fill(); } })); } return out; });
  const fill = () => { const q = groupFind.trim().toLowerCase(), hits = q && [...t.all.values()].filter(n => n.name.toLowerCase().includes(q)), top = groupTop; box.replaceChildren(...(q ? [...hits.slice(0, 80).map(n => line(n, 0, true)), ...(hits.length ? hits.length > 80 ? [el('p', { className: 'dim', textContent: `ועוד ${hits.length - 80}. כדאי לדייק את החיפוש` })] : [] : [el('p', { className: 'dim', textContent: 'אין קבוצה בשם הזה' })])] : walk(t.top, 0))); box.scrollTop = top; };
  fill(); requestAnimationFrame(() => { box.scrollTop = groupTop; const b = show && box.querySelector(`[data-k="${CSS.escape('=' + show)}"]`); if (b) { const d = b.offsetTop - box.offsetTop; if (d < box.scrollTop || d > box.scrollTop + box.clientHeight - 30) box.scrollTop = d - box.clientHeight / 2; } });
  return sec(`מה מוצג במבט "${sc.name}"`, ...treeSeg(), el('p', { className: 'dim', textContent: 'הקבוצות של סקצ\'אפ, כמו ב־Outliner. העין מסתירה במבט הזה בלבד, ולחיצה על שם בוחרת בתמונה.' }), ...(t.count > 12 ? [el('input', { type: 'search', className: 'find-group', placeholder: 'חיפוש לפי שם', 'aria-label': 'חיפוש קבוצה לפי שם', value: groupFind, oninput: e => { groupFind = e.target.value; groupTop = 0; fill(); } })] : []), box, el('button', { textContent: 'הצגת כל הקבוצות', title: 'במבט הנוכחי', disabled: !Object.values(sc.paint).some(q => q.m === 'h'), onclick: () => { change(() => bring(sc), 'all'); panel(); } }));
}
// Copy and paste of an element, between views too; it lands exactly where it was.
let clip = null;
const byHeight = l => [...l].sort((a, b) => a.z - b.z);
function copy() { const l = byHeight(chosen()); if (!l.length) return false; clip = { its: clone(l) }; note(`הועתק: ${countOf(l)}. עוברים למבט אחר ומדביקים עם Ctrl+V`); return true; }
function paste() {
  if (!clip) return; const its = clip.its.map(fresh), here = its.every(c => scheme().items.some(i => i.kind === c.kind && JSON.stringify(i.pts) === JSON.stringify(c.pts) && i.icon === c.icon && i.text === c.text && i.shape === c.shape));
  tool = 'select'; draft = null; point = null; together(() => its.forEach(add)); select(its.map(i => i.id)); panel(); overlay(); note(here ? 'הודבק בדיוק מעל אותו אלמנט. אפשר לגרור אותו הצידה' : `הודבק במבט "${scheme().name}", באותו מיקום`);
}
// A copy with a name of its own. Trees and people keep the variety of the source.
function fresh(it) { const c = clone(it); delete c.z; delete c.off; c.seed = c.seed || c.id; c.id = uid(); return c; }
const shiftBy = (it, d) => { it.pts = it.pts.map(p => [p[0] + d[0], p[1] + d[1], p[2] + d[2], ...p.slice(3)]); seat(it); };
// Ctrl+D. The first copy lands a little aside; once it was moved, the next ones go on by the same step.
let dup = null;
function duplicate() {
  const l = byHeight(chosen()); if (!l.length) return; const ids = l.map(i => i.id), k = round125(R.unit * 4), on = dup && dup.to.join() === ids.join() && item(dup.to[0]), a = on && on.pts[0], [r, u] = compass(), d = on ? a.slice(0, 3).map((v, i) => v - dup.at[i]) : r.map((v, i) => (v - u[i]) * k), at = l[0].pts[0].slice(0, 3);
  const its = l.map(fresh); its.forEach(c => shiftBy(c, d)); if (tool !== 'select') setTool('select'); together(() => its.forEach(add)); select(its.map(i => i.id)); dup = { to: its.map(i => i.id), at }; panel(); overlay(); note(on ? 'שוכפל באותו מרווח' : 'שוכפל. אחרי הזזה, Ctrl+D נוסף ימשיך באותו מרווח');
}
// Right and up of the screen, as level directions of the model. On a wall they lie in the wall.
function compass(n) {
  const [f, g, h] = R.facing(), N = R.normal(n), flat = v => v.clone().addScaledVector(N, -v.dot(N)); let u = flat(g); if (u.length() < .15) u = flat(h).multiplyScalar(-1); const o = R.toWorld(f.clone().set(0, 0, 0)), w = v => R.toWorld(v.normalize()).map((q, i) => q - o[i]); return [w(flat(f)), w(u)];
}
let nudged = null;
function nudge(e) {
  const l = chosen(); if (!l.length) return false; const wall = l.length === 1 && l[0].n && ['text', 'shape'].includes(l[0].kind) ? l[0].n : undefined, [r, u] = compass(wall), k = round125(R.unit * .8) * (e.shiftKey ? 10 : 1) / (e.ctrlKey || e.metaKey ? 10 : 1), v = { ArrowRight: r, ArrowLeft: r.map(q => -q), ArrowUp: u, ArrowDown: u.map(q => -q) }[e.key], ids = l.map(i => i.id).join();
  if (!(nudged && nudged.ids === ids && e.timeStamp - nudged.t < 900 && nudged.past === past.length)) snap(); nudged = { ids, t: e.timeStamp, past: past.length }; l.forEach(i => shiftBy(i, v.map(q => q * k))); after('marks'); note(`הזזה של ${k < 1 ? +(k * 100).toFixed(1) + ' ס"מ' : +k.toFixed(2) + ' מ\''}. Shift: פי 10, Ctrl: עשירית`); return true;
}
function cut() { if (!copy()) return false; const name = countOf(clip.its); remove(); overlay(); note(`נגזר: ${name}. ההדבקה תחזיר אותו לאותו מיקום, בכל מבט`); return true; }
// The menu of the right button. On an element: its actions. Elsewhere: paste, when there is something to paste.
function closeMenu() { const m = $('#menu'), f = m && m.querySelector('input'); if (f) f.keep(); if (m) m.remove(); }
function openMenu(e) {
  if (tool === 'clean' || bulb) return;
  closeMenu(); if (!S || exporting) return; if (draft) return finish(); stylus = null; popped = null;
  const [x, y] = at(e), l0 = chosen(), was = l0.length === 1 && tool === 'select' && l0[0], g = was && grip(was, x, y), id = g ? sel : R.markAt(x, y, scheme().items.filter(inView));
  if (id) { if (tool !== 'select') setTool('select'); if (!l0.some(i => i.id === id)) select([id]); point = g && !g.add ? g.i : null; panel(); overlay(); }
  const it = id && item(id), acts = [], many = it && chosen().length > 1;
  if (!it && tool === 'select') { const h = R.hit(x, y); if (h) { if (!units.some(u => u.faces.includes(h.face))) { sel = null; pickUnit(x, y); panel(); overlay(); } if (units.length) { const see = unitLook().m === 'x'; acts.push([see ? 'אטום' : 'שקוף', '', () => paintUnits(see ? 'solid' : 'x')], ['הסתרה', '', () => paintUnits('h')], ['הסרת הצביעה', '', () => paintUnits('none')]); if (units.length === 1 && units[0].kind === 'group' && !isLand(units[0])) acts.push(['הגדרה כטופוגרפיה', '', makeLand]); } } }
  if (it) acts.push(['העתקה', 'Ctrl+C', () => { copy(); panel(); }], ['גזירה', 'Ctrl+X', cut]);
  if (clip) acts.push(['הדבקה', 'Ctrl+V', paste]);
  if (it) acts.push(['שכפול', 'Ctrl+D', duplicate], ['העתקת עיצוב', 'Ctrl+Shift+C', copyLook]); if (it && lookOf) acts.push(['הדבקת עיצוב', 'Ctrl+Shift+V', pasteLook]); if (it && !many && it.kind === 'text') acts.push(['עריכת הטקסט', 'Enter', () => writeAt(null, id)]);
  if (it && point !== null && it.pts.length > least(it) && canAdd(it)) { const i = point; acts.push(['מחיקת הנקודה', '', () => dropPoint(i)]); }
  if (it) acts.push(['מחיקה', point === null ? 'Delete' : '', () => { remove(); overlay(); }]);
  if (acts.length) showMenu(it ? countOf(chosen()) : 'פעולות', acts, e.clientX, e.clientY);
}
function showMenu(label, acts, x, y) {
  const m = el('div', { id: 'menu', role: 'menu', 'aria-label': label, onkeydown: q => {
    const all = [...m.children], k = all.indexOf(document.activeElement), to = { ArrowDown: (k + 1) % all.length, ArrowUp: (k - 1 + all.length) % all.length, Home: 0, End: all.length - 1 }[q.key];
    if (to !== undefined) { q.preventDefault(); q.stopPropagation(); all[to].focus(); } else if (q.key === 'Escape' || q.key === 'Tab') { q.preventDefault(); q.stopPropagation(); closeMenu(); } else if (!/^(Enter| |Control|Meta|Shift|Alt)$/.test(q.key)) closeMenu();
  }, oncontextmenu: q => q.preventDefault() }, ...acts.map(([t, key, fn]) => el('button', { role: 'menuitem', className: t === 'מחיקה' ? 'danger' : '', onclick: () => { closeMenu(); fn(); } }, el('span', { textContent: t }), el('kbd', { textContent: key }))));
  document.body.append(m); m.style.left = Math.max(4, Math.min(x, innerWidth - m.offsetWidth - 4)) + 'px'; m.style.top = Math.max(4, Math.min(y, innerHeight - m.offsetHeight - 4)) + 'px'; m.firstChild.focus({ preventScroll: true });
}
// A double click on a text opens it for writing in place. The picture follows every letter; Enter or a click elsewhere keeps, Esc returns.
function writeAt(e, known) {
  if (!e) { const b = $('#over').getBoundingClientRect(), q = R.extent(item(known)); e = { clientX: b.left + (q[0] + q[2]) / 2, clientY: b.top + q[1] }; }
  const [x, y] = at(e), was = sel && item(sel), id = known || (was && was.kind === 'text' && grip(was, x, y) ? sel : R.markAt(x, y, scheme().items.filter(inView))), it = id && item(id); if (!it || it.kind !== 'text') return;
  drag = null; select([id]); panel(); overlay(); const old = it.text; let saved = false, done = false;
  const set = t => { if (t === it.text) return; if (!saved) { snap(); saved = true; } it.text = t; after('marks'); };
  const end = keep => { if (done) return; done = true; const t = box.value.trim(); box.remove(); if (keep && t && t !== old) set(t); else { if (saved) { it.text = old; past.pop(); after('marks'); } if (keep && !t) note('טקסט ריק לא נשמר. למחיקת הטקסט: Delete'); } if (pressed) addEventListener('pointerup', () => setTimeout(panel), { once: true }); else panel(); float(); }; // the control that is being pressed must not be replaced under the hand
  const box = el('input', { id: 'write', type: 'text', value: old, dir: 'auto', 'aria-label': 'עריכת הטקסט', oninput: () => { size(); if (box.value.trim()) set(box.value); }, onblur: () => end(true), onkeydown: q => { q.stopPropagation(); if (q.key === 'Enter' || q.key === 'Escape') { q.preventDefault(); end(q.key === 'Enter'); } } });
  const size = () => { box.style.width = Math.min(innerWidth - 16, Math.max(120, box.value.length * 11 + 36)) + 'px'; box.style.left = Math.max(8, Math.min(e.clientX - box.offsetWidth / 2, innerWidth - box.offsetWidth - 8)) + 'px'; };
  document.body.append(box); size(); box.style.top = Math.max(8, e.clientY - box.offsetHeight - 14) + 'px'; box.focus(); box.select(); float();
}
// A right drag turns the view, so the menu opens only for a click that stayed in place. Some systems ask for the menu on press, others on release.
let press = null;
function rightButton(o) {
  o.addEventListener('pointerdown', e => { press = e.button === 2 ? { x: e.clientX, y: e.clientY, down: true } : null; });
  o.addEventListener('pointermove', e => { if (press && press.down && Math.hypot(e.clientX - press.x, e.clientY - press.y) >= 4) press.moved = true; });
  o.addEventListener('pointerup', e => { if (!press || e.button !== 2) return; press.down = false; if (press.asked && !press.moved) openMenu(e); });
  o.addEventListener('pointercancel', () => { press = null; });
  o.addEventListener('contextmenu', e => { e.preventDefault(); if (press && press.down) press.asked = true; else if (!press || !press.moved) openMenu(e); });
  addEventListener('pointerdown', e => { if (!e.target.closest('#menu, #cam-more, #look-more, #save-more')) closeMenu(); }, true); addEventListener('wheel', e => { if (!e.target.closest('.angles')) closeMenu(); }, true); addEventListener('resize', closeMenu); addEventListener('blur', closeMenu);
}
const CLIP = {
  copy: ['העתקה', 'Ctrl+C', '<rect x="8.500" y="8.500" width="11" height="11.500" rx="1.500"/><path d="M15.500 8.500V5.500A1.500 1.500 0 0 0 14 4H6a1.500 1.500 0 0 0-1.500 1.500V14A1.500 1.500 0 0 0 6 15.500h2.500"/>', () => { copy(); panel(); }],
  cut: ['גזירה', 'Ctrl+X', '<circle cx="7" cy="18" r="2.500"/><circle cx="17" cy="18" r="2.500"/><path d="M8.400 15.900 16 4M15.600 15.900 8 4"/>', cut],
  paste: ['הדבקה', 'Ctrl+V', '<path d="M9 5.500H6.500A1.500 1.500 0 0 0 5 7v12a1.500 1.500 0 0 0 1.500 1.500h11A1.500 1.500 0 0 0 19 19V7a1.500 1.500 0 0 0-1.500-1.500H15"/><rect x="9" y="3.500" width="6" height="4" rx="1"/><path d="M12 10.500v6.500m-2.700-2.700L12 17l2.700-2.700"/>', paste],
};
const clipBar = () => el('div', { className: 'order', role: 'group', 'aria-label': 'עריכה' }, el('span', { textContent: 'עריכה' }), ...Object.entries(CLIP).map(([k, [name, key, svg, fn]]) => el('button', { innerHTML: `<svg viewBox="0 0 24 24" aria-hidden="true">${svg}</svg>`, 'data-tip': `${name} ${key}`, 'aria-label': name, 'data-clip': k, disabled: k === 'paste' && !clip, onclick: () => { fn(); const b = $(`[data-clip=${k}]`); if (b) b.focus(); } })));
// A copy of the selected elements in another view, at the same place.
const copyTo = list => S.schemes.length < 2 ? [] : [row('העתקה למבט', pickOne({ '': 'בחירת מבט…', ...Object.fromEntries(S.schemes.map((s, i) => [i, s.name || 'ללא שם']).filter(([i]) => i !== S.cur).map(([i, n]) => ['v' + i, n])) }, '', v => {
  if (!v) return; const to = S.schemes[+v.slice(1)]; change(() => to.items.push(...byHeight(list).map(fresh)), 'marks'); note(`הועתק למבט "${to.name}"${list.some(it => isHidden(it, to.hide)) ? ', אבל השכבה שלו מוסתרת שם' : ''}`); panel();
}, 'העתקה למבט'))];
const letterOpt = (kind, o, saved) => {
  if (kind === 'letter') return [row('אות', typing(o.letter || 'א', saved, v => { o.letter = v.trim() || 'א'; after('marks'); }, '', { maxLength: 3 }))];
  const own = S.icons.find(q => q.id === kind); if (!own) return [];
  const used = S.schemes.some(s => s.items.some(i => i.icon === kind && i.id !== (saved && o.id)));
  return saved ? [] : [el('button', { className: 'ghost', textContent: 'מחיקת האייקון מהרשימה', disabled: used, title: used ? 'האייקון בשימוש ולכן אי אפשר למחוק אותו' : '', onclick: () => { change(() => { S.icons.splice(S.icons.indexOf(own), 1); }, 'marks'); icon = 'person'; panel(); } })];
};
const addIcon = fn => el('label', { className: 'add', 'data-tip': 'הוספת אייקון מקובץ', innerHTML: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>' }, el('input', { type: 'file', accept: 'image/png,image/svg+xml,image/jpeg,image/webp', 'aria-label': 'הוספת אייקון מקובץ', onchange: async e => {
  const f = e.target.files[0]; if (!f) return; let q; try { q = { id: 'u' + uid(), ...await readIcon(f) }; } catch (x) { return note('לא הצלחתי לקרוא את הקובץ. אפשר PNG, SVG או JPG', true); }
  await loadIcons([q]); change(() => S.icons.push(q), 'marks'); fn(q.id);
} }));
const icons = (cur, fn) => el('div', { className: 'icons' }, ...[...Object.keys(ICONS), ...S.icons.map(q => q.id)].map(k => { const c = el('canvas', { width: 80, height: 80 }); drawIcon(c.getContext('2d'), k, { fill: '#ffffff', line: '#1f2a33', sign: '#1f2a33' }); const name = ICONS[k] ? ICONS[k][0] : S.icons.find(q => q.id === k).name; return el('button', { title: name, 'aria-label': name, 'aria-pressed': k === cur, onclick: () => fn(k) }, c); }), addIcon(fn));
const areaOf = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a.x * b.z - b.x * a.z; }, 0)) / 2;
function remove() { const l = chosen(), ids = new Set(l.map(i => i.id)); if (!ids.size) return; note(`נמחק: ${countOf(l)}`, false, ['ביטול', () => undo()]); sel = null; point = null; change(() => { scheme().items = scheme().items.filter(i => !ids.has(i.id)); }, 'marks'); panel(); }

// ---------- the bulb: what is hidden in this view, in pink. A click chooses, and the chosen come back.
let bulb = null; // { chosen: keys, list, at, info, m, sig }
const anyHidden = sc => !!(Object.keys(sc.hide || {}).length || sc.items.some(q => q.off) || Object.values(sc.paint).some(q => q.m === 'h'));
function setBulb(on) {
  if (!!bulb === !!on) return; if (on && (exporting || film.on)) return;
  if (on) { if (tool !== 'select') setTool('select'); sel = null; point = null; dropUnits(); bulb = { chosen: new Set() }; }
  else { bulb = null; R.setGhosts(null); R.ghostItems = null; R.buildMarks(S); }
  document.body.classList.toggle('bulb', !!on); $('#bulb').setAttribute('aria-pressed', !!on); panel(); overlay();
}
// Keeps what the bulb shows in step with the view, whatever changed it.
function bulbSync() {
  $('#bulb').classList.toggle('some', anyHidden(scheme())); if (!bulb || !R.info) return; const sc = scheme();
  if (bulb.info !== R.info || bulb.m !== R.m) { Object.assign(bulb, hiddenThings(R.m, sc, R.info, layerList, model.names), { info: R.info, m: R.m, sig: '' }); }
  const its = hiddenItems(sc), all = [...bulb.list.map(t => t.k), ...its.map(i => i.id)]; for (const k of bulb.chosen) if (!all.includes(k)) bulb.chosen.delete(k);
  const sig = JSON.stringify([S.cur, all, [...bulb.chosen]]); if (sig === bulb.sig) return; bulb.sig = sig; bulb.items = its;
  const val = new Uint8Array(R.m.faces.length); for (let i = 0; i < val.length; i++) if (bulb.at[i]) val[i] = bulb.chosen.has(bulb.list[bulb.at[i] - 1].k) ? 2 : 1;
  R.setGhosts(bulb.list.length ? val : null); R.ghostItems = new Map(its.map(i => [i.id, bulb.chosen.has(i.id)])); R.buildMarks(S); panel();
}
function choose(k) { if (bulb.chosen.has(k)) bulb.chosen.delete(k); else bulb.chosen.add(k); overlay(); }
function bulbClick(x, y) {
  const id = R.markAt(x, y, hiddenItems(scheme())), f = id ? null : R.hitHidden(x, y), k = id || (f !== null && bulb.at[f] ? bulb.list[bulb.at[f] - 1].k : null);
  if (k) choose(k); else note('כאן אין אלמנט מוסתר. בוחרים מה שמסומן בוורוד');
}
function bringChosen() {
  const n = bulb.chosen.size, sc = scheme(), things = bulb.list.filter(t => bulb.chosen.has(t.k)), ids = bulb.items.filter(i => bulb.chosen.has(i.id)).map(i => i.id); if (!n) return;
  change(() => unhide(R.m, sc, things, ids, (...a) => R.look(...a)), 'all'); note(n > 1 ? `${n} אלמנטים חזרו למבט "${sc.name}"` : `אלמנט אחד חזר למבט "${sc.name}"`); if (!bulb.list.length && !hiddenItems(sc).length) setBulb(false); else panel();
}
function bulbPanel() {
  const rows = [...(bulb.list || []).map(t => [t.k, t.name]), ...(bulb.items || []).map(i => [i.id, `${DRAWN[drawnKey(i).slice(2)] || 'סימון'}: ${itemName(i)}`])], n = bulb.chosen.size, focus = f => { f(); const b = $('.hid .bringback'); if (b) b.focus({ preventScroll: true }); };
  const same = new Map(), seen = new Map(); rows.forEach(q => same.set(q[1], (same.get(q[1]) || 0) + 1)); rows.forEach(q => { const t = q[1]; if (same.get(t) > 1) { seen.set(t, (seen.get(t) || 0) + 1); q[1] = `${t} ${seen.get(t)}`; } }); // two of one name are told apart by a number
  return el('section', { className: 'hid' }, el('h2', { textContent: `מוסתרים במבט "${scheme().name}"` }), el('p', { className: 'dim', textContent: rows.length ? 'לוחצים בתמונה או ברשימה על מה שרוצים להחזיר. לחיצה נוספת מבטלת את הסימון.' : 'במבט הזה אין דבר מוסתר.' }),
    ...(rows.length ? [el('div', { className: 'list', role: 'group', 'aria-label': 'אלמנטים מוסתרים' }, ...rows.map(([k, name]) => el('button', { textContent: name, 'data-k': k, 'aria-pressed': bulb.chosen.has(k), onclick: () => { const top = $('.hid .list').scrollTop; choose(k); $('.hid .list').scrollTop = top; const b = [...document.querySelectorAll('.hid .list button')].find(q => q.dataset.k === k); if (b) b.focus({ preventScroll: true }); } }))),
      ] : []), el('div', { className: 'acts' }, ...(rows.length ? [el('button', { className: 'main bringback', textContent: n ? `החזרת המסומנים (${n})` : 'החזרת המסומנים', disabled: !n, onclick: bringChosen }), el('button', { textContent: n === rows.length ? 'ביטול הסימון' : 'סימון הכול', onclick: () => focus(() => { bulb.chosen = new Set(n === rows.length ? [] : rows.map(q => q[0])); overlay(); }) })] : []), el('button', { textContent: 'סיום', title: 'Esc', onclick: () => setBulb(false) })));
}
// ---------- the look of an element: its main colour, and carrying a look from one to another
const mainOf = it => (it.noFill ? BARE : it.kind === 'area' ? it.type : it.kind === 'arrow' ? (it.own && it.own.color) || it.type : it.kind === 'pin' ? iconColors(it, S.style.pin === 'solid').fill : it.kind === 'shape' ? it.fill : it.color);
const colorOf = t => { if (isPlain(t)) return t; const q = [...S.fillTypes, ...S.arrowTypes].find(v => v.id === t); return q ? q.color : isTexture(t) ? readTexture(t).fg : null; }, plainOf = it => colorOf(mainOf(it)) || '#ffffff';
// A colour, or the type it belongs to where the element can have one.
function recolor(it, v) {
  if (it.kind === 'area' || it.kind === 'shape') { if (S.arrowTypes.some(t => t.id === v)) v = colorOf(v); return dress(it, v); }
  if (it.kind === 'arrow' && S.arrowTypes.some(t => t.id === v)) { it.type = v; if (it.own) { delete it.own.color; if (!Object.keys(it.own).length) delete it.own; } return; }
  const c = colorOf(v); if (!c) { if (v === BARE && it.kind === 'pin') it.noFill = true; return; }
  if (it.kind === 'arrow') it.own = { ...it.own, color: c }; else if (it.kind === 'pin') { it.fill = c; delete it.noFill; } else it.color = c;
}
let lookOf = null, stylus = null; // the look that was copied; the painter that gives it with a click: { lock }
function copyLook() { const it = chosen()[0]; if (!it) return false; lookOf = { ...takeLook(it), main: mainOf(it) }; note(`העיצוב הועתק מ${itemName(it)}. Ctrl+Shift+V מדביק אותו על מה שנבחר`); return true; }
const dressLike = it => { if (!giveLook(it, lookOf)) recolor(it, lookOf.main); };
function pasteLook() { const l = chosen(); if (!lookOf) return note('קודם מעתיקים עיצוב: בוחרים אלמנט ו־Ctrl+Shift+C'); if (!l.length) return note('קודם בוחרים את מה שיקבל את העיצוב'); change(() => l.forEach(dressLike), 'marks'); panel(); note(`העיצוב הודבק על ${countOf(l)}`); }
function painter(lock) { if (stylus && !lock) stylus = null; else { if (!stylus) copyLook(); stylus = { lock }; note(lock ? 'מברשת עיצוב: לוחצים על כל אלמנט שיקבל את העיצוב. Esc מסיים' : 'מברשת עיצוב: לוחצים על האלמנט שיקבל את העיצוב. לחיצה כפולה על המברשת משאירה אותה פעילה'); } if (tool !== 'select') setTool('select'); overlay(); }
function applyLook(x, y) { const id = R.markAt(x, y, scheme().items.filter(inView)); if (!id) { stylus = null; note(''); return overlay(); } const lock = stylus.lock; if (!lock) stylus = null; change(() => dressLike(item(id)), 'marks'); if (!lock) select([id]); panel(); overlay(); }
// ---------- the small bar beside what is selected. It is built anew when the selection or the panel changes, and only moves with the picture.
let floatNow = '', popped = null; // what it was built for; which of its lists is open
const PAINTER = '<path d="M5 4h12v5.500H5zM17 6h2.500v6H12v2.500M10.700 14.500h2.600V21h-2.600z"/>', TWICE = '<rect x="4" y="4" width="11" height="11" rx="1.500"/><path d="M8.500 18.500a1.500 1.500 0 0 0 1.500 1.500h8.500a1.500 1.500 0 0 0 1.500-1.500V10a1.500 1.500 0 0 0-1.500-1.500"/>';
const FADE = '<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500a8.500 8.500 0 0 1 0 17z" class="s"/>';
function pops(list, set, live) {
  const it = list[0], kinds = new Set(list.map(q => q.kind)), all = (...k) => list.every(q => k.includes(q.kind)), now = mainOf(it), lined = list.filter(hasLine), arrows = all('arrow'), typed = all('arrow') ? S.arrowTypes : all('area') || all('area', 'shape') ? S.fillTypes : [], fills = all('area', 'shape'), out = {};
  const name = arrows ? 'צבע החץ' : all('text') ? 'צבע הטקסט' : fills || all('pin') ? 'מילוי' : 'צבע';
  out.fill = [name, () => [...(typed.length ? [el('div', { className: 'names' }, ...typed.map(t => { const b = el('button', { textContent: t.name, 'aria-pressed': t.id === now, onclick: () => set(q => recolor(q, t.id)) }); b.style.setProperty('--c', t.color); return b; }))] : []), el('div', { className: 'palette' }, ...chips(PALETTE, 'צבע מהלוח', now, c => set(q => recolor(q, c)))),
    el('div', { className: 'last' }, el('label', { className: 'other' }, colorIn(plainOf(it), c => live(q => recolor(q, c)), 'צבע אחר'), 'צבע אחר…'), ...(fills || all('pin') ? [el('button', { textContent: 'בלי מילוי', 'aria-pressed': !!it.noFill, onclick: () => set(q => recolor(q, BARE)) })] : []))]];
  const widths = (w, l, go) => el('div', { className: 'seg looks', role: 'group', 'aria-label': 'עובי' }, ...l.map(v => el('button', { innerHTML: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18" stroke-width="${Math.min(9, v * 1.4)}"/></svg>`, title: `עובי ${v}`, 'aria-label': `עובי ${v}`, 'aria-pressed': v === w, onclick: () => go(v) })));
  const dashes = (d, keys, go) => el('div', { className: 'seg looks', role: 'group', 'aria-label': 'סוג הקו' }, ...keys.map(k => el('button', { innerHTML: `<svg viewBox="0 0 24 24" aria-hidden="true">${LINES[k][1]}</svg>`, title: LINES[k][0], 'aria-label': LINES[k][0], 'aria-pressed': k === d, onclick: () => go(k) })));
  if (arrows) { const t = S.arrowTypes.find(q => q.id === it.type) || S.arrowTypes[0], o = { ...t, ...it.own }, own = v => set(q => { q.own = { ...q.own, ...v }; }); out.line = ['קו החץ', () => [widths(o.width, [.8, 1.7, 3, 4.5], width => own({ width })), dashes(o.dash, ['solid', 'dashed', 'dotted'], dash => own({ dash })), seg({ 1: 'ראש אחד', 2: 'שני ראשים', 0: 'בלי ראש' }, String(o.heads), v => own({ heads: +v }))]]; }
  else if (lined.length) {
    const q0 = lineOf(lined[0], lined[0].kind === 'shape' ? { c: '#1f2a33', w: 1.5 } : lined[0].kind === 'pin' ? { c: iconColors(lined[0], S.style.pin === 'solid').line, w: 1.6 } : null), q = q0 || { ...lastLine }, go = v => { if (v) lastLine = { ...q, ...v }; set(i => { if (hasLine(i)) outline(i, v && { ...q, ...v }); }); };
    out.line = [all('text') ? 'מסגרת' : 'קו מתאר', () => [el('div', { className: 'palette' }, ...chips(PALETTE.slice(0, 16), 'צבע קו', q0 && q.c, c => go({ c }))), widths(q0 && q.w, [1, 1.5, 2.5, 5], w => go({ w })), dashes(q0 ? q.d || 'solid' : 'none', Object.keys(LINES), k => go(k === 'none' ? null : { d: k }))], q0 ? q.c : null];
  }
  if (!(kinds.size === 1 && kinds.has('text') && (!it.plate || it.up))) out.fade = ['אטימות', () => { const v = Math.round((it.a ?? (it.kind === 'area' ? .85 : it.kind === 'shape' && !it.stand ? .9 : 1)) * 100), say = el('b', { textContent: v + '%' }); return [el('label', { className: 'slide' }, say, range(v, 5, 100, 5, x => { say.textContent = x + '%'; live(q => { q.a = x / 100; }); }, false))]; }];
  return out;
}
const around = list => scheme().items.filter(i => inView(i) && !list.includes(i)).map(i => { const q = i.pts.map(p => R.project(R.toLocal(p))), x = q.map(p => p[0]), y = q.map(p => p[1]); return [Math.min(...x) - 8, Math.min(...y) - (i.kind === 'pin' ? R.H * .12 : 8), Math.max(...x) + 8, Math.max(...y) + 8]; });
function float() {
  const old = $('#float'), off = !S || !R.cam || exporting || film.on || bulb || draft || R.moving || (lasso && lasso.moved) || (drag && drag.moved) || $('#write') || !['select', ...Object.keys(TOOLS).filter(k => k !== 'paint' && k !== 'clean')].includes(tool), list = off ? [] : chosen(), parts2 = off || list.length || tool !== 'select' ? [] : units.slice(0, 40); if (!list.length && !parts2.length) { if (old) old.remove(); floatNow = ''; return; }
  const key = [tool, popped, ...list.map(q => q.id), ...parts2.map(u => u.kind + u.k)].join('|');
  if (key !== floatNow || !old) {
    const [who, open2] = [key.replace(/^[^|]*\|[^|]*/, ''), old && old.dataset.who]; if (popped && open2 && open2 !== who) popped = null; floatNow = [tool, popped, ...list.map(q => q.id), ...parts2.map(u => u.kind + u.k)].join('|'); const focus = old && old.contains(document.activeElement) && document.activeElement.dataset.f;
    const set = fn => { change(() => list.forEach(fn), 'marks'); panel(); }, live = fn => { list.forEach(fn); after('marks'); }, P = list.length ? pops(list, set, live) : unitPops();
    const btn = (f, name, svg, fn, more = {}) => el('button', { innerHTML: `<svg viewBox="0 0 24 24" aria-hidden="true">${svg}</svg>`, 'data-f': f, 'data-tip': name, 'aria-label': name, onclick: fn, ...more }), opener = (k, svg, c) => { const b = btn(k, P[k][0], svg, () => { popped = popped === k ? null : k; float(); }, { 'aria-expanded': String(popped === k) }); if (c) b.style.setProperty('--c', c); return b; };
    const dot = '<circle cx="12" cy="12" r="8.500" class="f"/>', ring = '<circle cx="12" cy="12" r="7" class="r"/>', bent = '<path d="M4 18 11 8l3 6 6-8"/>';
    const bar = el('div', { className: 'keys', role: 'toolbar', 'aria-label': list.length ? 'עריכה מהירה של ' + countOf(list) : 'עריכה מהירה' }, ...(list.length ? [...(list.length > 1 ? [el('b', { textContent: list.length })] : []), opener('fill', dot, plainOf(list[0])), ...(P.line ? [opener('line', P.line[2] === undefined ? bent : ring, P.line[2] || '#aeb8be')] : []), ...(P.fade ? [opener('fade', FADE)] : []),
      ...(list.every(q => q.kind === 'text') ? [btn('less', 'הקטנה', '<path d="M5 19 10 7l5 12M6.700 15h6.600M17 9h4.500"/>', () => set(q => { q.size = Math.max(.6, +(q.size / 1.15).toFixed(2)); })), btn('bigger', 'הגדלה', '<path d="M3 19 9 5l6 14M5 15h8M17 9h5M19.500 6.500v5"/>', () => set(q => { q.size = Math.min(q.up ? 30 : 8, +(q.size * 1.15).toFixed(2)); }))] : []), el('i'),
      btn('painter', 'מברשת עיצוב', PAINTER, () => painter(false), { ondblclick: () => painter(true) }), btn('twice', 'שכפול Ctrl+D', TWICE, duplicate), btn('front', 'הבאה לקדמה', ORDER.front[1], () => reorder('front')), btn('back', 'העברה לרקע', ORDER.back[1], () => reorder('back')), el('i'), btn('bin', 'מחיקה Delete', '<path d="M4.500 7h15M9 7V4.500h6V7M6.500 7l1 13h9l1-13M10 10.500v6M14 10.500v6"/>', remove)]
      : [opener('fill', dot, P.shown), btn('x', P.see ? 'אטום' : 'שקוף', LOOKS[P.see ? 'solid' : 'x'][1], () => paintUnits(P.see ? 'solid' : 'x'), { 'aria-pressed': P.see }), btn('h', 'הסתרה', LOOKS.h[1], () => paintUnits('h')), el('i'), btn('painter', 'העתקת הצבע לדלי', PAINTER, () => { const q = unitLook(); brush.a = q.a === undefined ? 1 : q.a; brush.back = false; takePaint(q.t || q.shown || lastPlain, true); setTool('paint'); note('לוחצים על מה שיקבל את אותו צבע. רווח חוזר לבחירה'); }), btn('none', 'הסרת הצביעה', LOOKS.none[1], () => paintUnits('none'))]));
    const box = el('div', { id: 'float', onpointerdown: e => e.stopPropagation(), oncontextmenu: e => e.preventDefault(), onchange: () => setTimeout(panel) }, bar, ...(popped && P[popped] ? [el('div', { className: 'pop', role: 'group', 'aria-label': P[popped][0] }, ...P[popped][1]())] : [])); box.dataset.who = who; if (old) old.replaceWith(box); else document.body.append(box); if (focus) { const b = box.querySelector(`[data-f="${focus}"]`); if (b) b.focus({ preventScroll: true }); }
  }
  const box = $('#float'), f = $('#over').getBoundingClientRect(), st = $('#stage').getBoundingClientRect(), keys = box.firstChild; if (list.length) { const b = box.querySelector('[data-f=fill]'); b.style.setProperty('--c', plainOf(list[0])); } const pt = box.querySelector('[data-f=painter]'); if (pt && list.length) pt.setAttribute('aria-pressed', !!stylus);
  let q = list.map(i => R.extent(i)).filter(e => Number.isFinite(e[0])); if (parts2.length) q = parts2.map(u => { const c = unitBox(u).flat().map(p => R.project(R.toLocal(R.toWorld(p)))); return [Math.min(...c.map(p => p[0])), Math.min(...c.map(p => p[1])), Math.max(...c.map(p => p[0])), Math.max(...c.map(p => p[1]))]; });
  if (!q.length) q = [[0, 0, R.W, 40]]; const e = [Math.min(...q.map(v => v[0])), Math.min(...q.map(v => v[1])), Math.max(...q.map(v => v[2])), Math.max(...q.map(v => v[3]))], w = keys.offsetWidth, h = keys.offsetHeight, X = f.left + (e[0] + e[2]) / 2 - w / 2, lo = st.top + 6, hi = st.bottom - h - 6, x0 = st.left + 6, x1 = st.right - w - 6;
  // Above it, below it or beside it: the place with room that covers the fewest other elements. An element as large as the picture leaves only the edge.
  const spots = [[X, f.top + e[1] - h - 14], [X, f.top + e[3] + 14], [f.left + e[0] - w - 14, f.top + (e[1] + e[3]) / 2 - h / 2], [f.left + e[2] + 14, f.top + (e[1] + e[3]) / 2 - h / 2]], inX = v => Math.max(x0, Math.min(x1, v)), ok = ([x, y], i) => y >= lo && y <= hi && (i < 2 || (x >= x0 && x <= x1)), near = around(list), hides = ([x, y]) => { x = inX(x) - f.left; y -= f.top; return near.filter(r => r[0] < x + w && r[2] > x && r[1] < y + h && r[3] > y).length; }, s = tool !== 'select' ? [f.left + R.W / 2 - w / 2, st.top + 2] : spots.filter(ok).map(v => [v, hides(v)]).sort((a, b) => a[1] - b[1]).map(v => v[0])[0] || [X, lo]; // with a drawing tool in the hand it keeps away from the next click
  const b = $('#bar').getBoundingClientRect(), clear = inX(s[0]); let topY = s[1]; if (clear < b.right + 4 && clear + w > b.left && topY < b.bottom + 6 && topY + h > b.top) topY = b.bottom + 6; // never over the angle of the view
  const left = clear; box.style.left = left + 'px'; box.style.top = topY + 'px'; const pop = box.querySelector('.pop'); if (pop) { const ph = pop.offsetHeight, above = topY - f.top < e[1], up2 = topY - ph - 6 > 4 && (above || topY + h + 6 + ph > innerHeight - 6); // away from what is selected, so the change is seen
    pop.style.top = up2 ? -ph - 6 + 'px' : h + 6 + 'px'; const pw = pop.offsetWidth; pop.style.left = Math.min(0, innerWidth - 6 - left - pw) + 'px'; }
}
// For parts of the model.
function unitPops() {
  const { t, m, shown } = unitLook(), pick = v => { takePaint(v, true); paintUnits('type', v); };
  return { see: m === 'x', shown: shown || '#ffffff', fill: ['מילוי', () => [el('div', { className: 'names' }, ...S.fillTypes.map(q => { const b = el('button', { textContent: q.name, 'aria-pressed': q.id === t, onclick: () => pick(q.id) }); b.style.setProperty('--c', q.color); return b; })), el('div', { className: 'palette' }, ...chips(PALETTE, 'צבע מהלוח', t, pick)),
    el('div', { className: 'last' }, el('label', { className: 'other' }, colorIn(shown || lastPlain, c => { lastPlain = c; takePaint(c, true); paintUnits('type', c, true); }, 'צבע אחר'), 'צבע אחר…'), el('button', { textContent: 'צבע מקורי', 'aria-pressed': t === SOURCE, onclick: () => pick(SOURCE) }), el('button', { textContent: 'ללא צבע', 'aria-pressed': t === BARE, onclick: () => pick(BARE) }))]] };
}
// ---------- drawing on the model
const at = e => { const b = $('#over').getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
// With Shift the new side goes along an axis of the model, or along or across the side before it.
function locate(x, y, straight) {
  const p = locate0(x, y); if (!p || !straight || !draft || !['area', 'arrow', 'scatter'].includes(tool)) return p; const w = draft.pts.map(q => R.toWorld(q)), o = w[w.length - 1], q = R.toWorld(p), d = along([q[0] - o[0], q[1] - o[1]], w), r = R.toLocal([o[0] + d[0], o[1] + d[1], q[2]]); if (draft.land) { const y1 = R.landAt(r.x, r.z); if (y1 !== null) r.y = y1; } return r;
}
function locate0(x, y) {
  if (tool === 'vert' && draft) return R.onVertical(x, y, draft.pts[0]);
  if (tool === 'text' && draft && draft.n) return R.onSurface(x, y, draft.n, draft.pts[0]);
  const h = R.hit(x, y, true), near = h && tool !== 'text' && tool !== 'scatter' && R.snap(h, x, y);
  if ((tool === 'area' || tool === 'arrow') && (draft ? draft.land : h && R.lands.has(h.part))) { // on a slope each point is where the mouse is, not on a level plane
    return h && R.lands.has(h.part) ? near || h.point : R.onPlane(x, y, draft.pts[draft.pts.length - 1].y);
  }
  if (draft && (!surface || tool === 'text')) { const y0 = draft.pts[0].y, p = R.onPlane(x, y, y0); if (near && p && Math.abs(near.y - y0) < .5) { near.y = y0; return near; } return p; }
  if (h) return near || h.point;
  return R.onPlane(x, y, draft ? draft.pts[draft.pts.length - 1].y : model.min[1]);
}
// The points of an element that lies on the land take its height.
function seat(it) { if (it.land) it.pts = it.pts.map(q => { const p = R.toLocal(q), y = R.landAt(p.x, p.z); if (y === null) return q; p.y = y; return [...R.toWorld(p), ...q.slice(3)]; }); }
const landOpt = it => (R.lands.size && !it.vertical ? [check('צמוד לפני הקרקע', !!it.land, v => { change(() => { if (v) { it.land = true; seat(it); } else { delete it.land; const top = Math.max(...it.pts.map(p => p[2])); it.pts = it.pts.map(p => [p[0], p[1], top, ...p.slice(3)]); } }, 'marks'); panel(); })] : []);
function finish() {
  if (!draft) return; const need = { area: 3, scatter: 1 }[tool] || 2, p = draft.pts, n = draft.n, land = draft.land; draft = null;
  if (p.length < need) { note(`צריך לפחות ${need} נקודות, והציור בוטל`); return overlay(); }
  const it = { id: uid(), kind: tool === 'area' ? 'area' : 'arrow', type: tool === 'area' ? plain || fill : arrow, pts: p.map(v => R.toWorld(v)) }; if (tool === 'vert') it.vertical = true; else if (land) it.land = true; if (tool === 'area' && isWord(plain)) { it.type = fill; dress(it, plain); }
  if (tool === 'text' || tool === 'scatter') { delete it.type; Object.assign(it, { kind: tool }, tool === 'text' ? { ...txt, n } : sca); }
  add(it); if (it.kind === 'text') writeNext(it.id);
}
// A new text is written on the picture at once. The tool goes back to choosing, or the click that ends the writing would put down another one.
let writing = null, pressed = false;
function writeNext(id) { setTool('select'); select([id]); panel(); overlay(); writing = id; }
// Points of the selected element, and a + between every two of them.
let tap = {};
function grips(it) {
  const p = it.pts.map(q => R.toLocal(q)), n = p.length, out = p.map((q, i) => ({ i, p: q, at: R.project(q) }));
  if (canAdd(it) && n > 1) for (let i = 0; i < (it.kind === 'area' ? n : n - 1); i++) { const m = p[i].clone().lerp(p[(i + 1) % n], .5), a = out[i].at, b = out[(i + 1) % n].at; if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 34) out.push({ i: i + 1, p: m, at: R.project(m), add: true }); }
  return out;
}
const grip = (it, x, y) => grips(it).map(g => ({ ...g, d: Math.hypot(g.at[0] - x, g.at[1] - y) })).filter(g => g.d < 11).sort((a, b) => a.d - b.d)[0];
function escape() { if ($('#note').classList.contains('bad')) note(''); if (bulb) { if (bulb.chosen.size) { bulb.chosen.clear(); return overlay(); } return setBulb(false); }
  if (stylus || popped) { stylus = null; popped = null; floatNow = ''; return overlay(); } if (lasso) { lasso = null; return overlay(); }
  if (drag && drag.saved) { S = JSON.parse(past.pop()); drag = null; point = null; if (!item(sel)) sel = null; after('marks'); return panel(); } // a drag that is given up goes back to where it began
  if (tool === 'cut' && cutMode) { cutMode = ''; panel(); return overlay(); } if (altMode) { altEnd(); return; }
  if (tool === 'clean' && (box || marked.size)) { box = null; mark([]); return; }
  if (tool === 'paint' && ctx) { ctx = ctx.includes('/') ? ctx.slice(0, ctx.lastIndexOf('/')) : ''; aimed2 = null; panel(); return overlay(); }
  if (tool !== 'select') return setTool('select'); if (point !== null) point = null; else if (units.length) closeUnit(); else sel = null; panel(); overlay(); }
let last = {}; // the last press of a drawing tool
// Is the pointer on the first corner of the polygon that is being drawn? Then a click closes it.
const closing = (x, y) => { if (tool !== 'area' || !draft || draft.pts.length < 3) return false; const q = R.project(draft.pts[0]); return Math.hypot(q[0] - x, q[1] - y) < 11; };
function down(e) {
  if (!S || exporting || e.button) return; const [x, y] = at(e), typed = document.activeElement; if (typed && typed.type === 'text') typed.blur(); if (bulb) return bulbClick(x, y);
  if (tool === 'clean') { const twice = e.timeStamp - tap.t < 400 && tap.at && Math.hypot(tap.at[0] - x, tap.at[1] - y) < 6; tap = { at: [x, y], t: twice ? 0 : e.timeStamp }; box = { x, y, x1: x, y1: y, off: e.shiftKey, twice }; $('#over').setPointerCapture(e.pointerId); return; }
  if (tool === 'select') {
    if (stylus) return applyLook(x, y); popped = null;
    const l = chosen(), it = l.length === 1 && l[0], ctrl = e.ctrlKey || e.metaKey, more = ctrl || e.shiftKey, g = it && !ctrl && !(e.shiftKey && it.pts.length === 1) && grip(it, x, y), begin = d => { drag = { x, y, before: JSON.stringify(S), ...d }; $('#over').setPointerCapture(e.pointerId); };
    if (g && g.add) { change(() => it.pts.splice(g.i, 0, R.toWorld(g.p)), 'marks'); point = g.i; begin({ it, i: g.i, saved: true }); }
    else if (g) {
      const twice = tap.i === g.i && tap.id === sel && e.timeStamp - tap.t < 400; tap = { i: g.i, id: sel, t: twice ? 0 : e.timeStamp }; point = g.i;
      if (twice && (it.kind === 'area' || (it.kind === 'arrow' && !it.vertical && g.i > 0 && g.i < it.pts.length - 1))) change(() => setCorner(it, [g.i], !isSharp(it, g.i)), 'marks'); else begin({ it, i: g.i });
    } else {
      const id = e.shiftKey && units.length ? null : R.markAt(x, y, scheme().items.filter(inView)), inside = id && l.some(q => q.id === id); point = null;
      if (id) { // Shift or Ctrl adds; on one that is already selected, a click without a drag takes it off
        if (!inside) select(more ? [...l.map(q => q.id), id] : [id]); const m = item(id), from = m.kind === 'text' && m.n ? R.onSurface(x, y, m.n, R.toLocal(m.pts[0])) : R.onPlane(x, y, R.toLocal(m.pts[0]).y);
        begin({ it: m, from, copy: ctrl, ...(inside && more ? { off: id } : inside && l.length > 1 ? { only: id } : {}), list: chosen().map(q => ({ it: q, pts: clone(q.pts) })) });
      } else { if (!more) sel = null; if (!l.length || !more) pickUnit(x, y, more); lasso = { x, y, x1: x, y1: y, add: more }; $('#over').setPointerCapture(e.pointerId); }
    }
    panel(); overlay(); return;
  }
  if (tool === 'paint') return pour(e); if (tool === 'cut') return cutClick(e, x, y); if (tool === 'alt') return altClick(e, x, y);
  const again = last.tool === tool && e.timeStamp - last.t < 450 && Math.hypot(last.x - x, last.y - y) < 6; last = { tool, x, y, t: e.timeStamp }; if (again) return; // the second press of a double click ends the drawing, it is not another point
  if (closing(x, y)) return finish(); const p = locate(x, y, e.shiftKey); if (!p) return; if (sel) { sel = null; overlay(); }
  if (tool === 'pin') return add({ id: uid(), kind: 'pin', icon, ...pinNew, pts: [R.toWorld(p)] });
  if (tool === 'shape') { sized(); const f = R.surface(x, y), turn = f ? f.rot : 0; return add({ id: uid(), kind: 'shape', ...shapeNew, n: f ? f.n : [0, 0, 1], turn, rot: shapeNew.stand ? 0 : turn, pts: [R.toWorld(p)] }); }
  if (tool === 'text' && !txt.text.trim()) return note('קודם כותבים את הטקסט בצד', true); if (tool === 'text' && !draft) { const f = R.surface(x, y), n = f ? f.n : [0, 0, 1]; if (txt.stand) { const id = uid(); add({ id, kind: 'text', ...txt, n, pts: [R.toWorld(p)] }); return writeNext(id); } draft = { pts: [p], n }; } else if (!draft) { const h = R.hit(x, y, true); draft = { pts: [p], land: (tool === 'area' || tool === 'arrow') && !!h && R.lands.has(h.part) }; } else if (p.distanceTo(draft.pts[draft.pts.length - 1]) > R.unit * .15) draft.pts.push(p);
  if ((tool === 'vert' || tool === 'text') && draft.pts.length === 2) return finish();
  overlay();
}
function move(e) {
  if (!S || exporting) return; const [x, y] = at(e);
  if (tool === 'clean') { if (box) { box.x1 = x; box.y1 = y; box.moved = box.moved || Math.hypot(x - box.x, y - box.y) > 4; nearLine = null; } else if (!e.buttons) nearLine = R.lineAt(x, y, lines()); return overlay(); }
  if (lasso) { lasso.x1 = x; lasso.y1 = y; if (!lasso.moved && Math.hypot(x - lasso.x, y - lasso.y) > 4) { lasso.moved = true; if (!lasso.add && units.length) { dropUnits(); panel(); } } if (lasso.moved) overlay(); return; }
  if (drag && drag.cut) { if (!drag.moved && Math.hypot(x - drag.x, y - drag.y) < 3) return; drag.moved = true; if (!drag.saved) { record(drag.before); drag.saved = true; } return cutDrag(x, y); }
  if (drag) {
    if (!drag.moved && Math.hypot(x - drag.x, y - drag.y) < 4) return; drag.moved = true;
    if (!drag.saved) { record(drag.before); drag.saved = true; }
    if (drag.copy && drag.from) { // Ctrl and a drag: the copies move, the source stays
      const made = drag.list.map(q => ({ of: q, it: fresh(q.it) })), dragged = made.find(q => q.of.it === drag.it); scheme().items.push(...byHeight(drag.list.map(q => q.it)).map(s => made.find(q => q.of.it === s).it)); drag.copy = false; drag.off = null; drag.list = made.map(q => ({ it: q.it, pts: clone(q.it.pts) })); drag.it = dragged.it; select(made.map(q => q.it.id)); dup = { to: byHeight(made.map(q => q.of.it)).map(s => made.find(q => q.of.it === s).it.id), at: byHeight(made.map(q => q.of.it))[0].pts[0].slice(0, 3) };
    }
    const { it, i } = drag, wide = drag.from && (drag.list.length > 1 || e.shiftKey);
    if (!wide && (it.kind === 'shape' || (it.kind === 'text' && it.stand))) { // slides over the model and takes the direction of the surface below it
      const [u, v] = R.project(R.toLocal(drag.start || (drag.start = it.pts[0]))), a = x - drag.x + u, b = y - drag.y + v, f = R.surface(a, b), q = f ? f.point : R.onPlane(a, b, R.toLocal(it.pts[0]).y); if (!q) return;
      const n = f ? f.n : [0, 0, 1], turned = !it.n || n.some((k, j) => Math.abs(k - it.n[j]) > .02); it.pts = [R.toWorld(q)]; if (turned) { it.n = n; it.turn = f ? f.rot : 0; if (it.kind === 'shape' && !it.stand) it.rot = it.turn; } after('marks'); return;
    }
    if (drag.from) { // the whole element
      const p = it.kind === 'text' && it.n ? R.onSurface(x, y, it.n, drag.from) : R.onPlane(x, y, drag.from.y); if (p) { const a = R.toWorld(drag.from), b = R.toWorld(p); let d = b.map((v, j) => v - a[j]); if (e.shiftKey && Math.abs(d[2]) < 1e-6) d = [...along(d, it.pts, it.kind === 'area'), 0]; for (const q of drag.list) { q.it.pts = clone(q.pts); shiftBy(q.it, d); } after('marks'); } return;
    }
    const old = R.toLocal(it.pts[i]); let p;
    if (it.vertical) p = i ? R.onVertical(x, y, R.toLocal(it.pts[0])) : R.onPlane(x, y, old.y); else if (it.kind === 'pin' || (it.land && (h => h && R.lands.has(h.part))(R.hit(x, y, true)))) { const h = R.hit(x, y); p = h ? h.point : R.onPlane(x, y, old.y); } else if (it.kind === 'text' && it.n) p = R.onSurface(x, y, it.n, old); else p = R.onPlane(x, y, old.y);
    if (p) { const q = R.toWorld(p); if (e.shiftKey && !it.vertical && it.pts.length > 1 && !(it.kind === 'text' && it.n && it.n[2] < .98)) { const o = it.pts[i ? i - 1 : 1], d = along([q[0] - o[0], q[1] - o[1]]); q[0] = o[0] + d[0]; q[1] = o[1] + d[1]; }
      if (it.vertical && !i) it.pts[1] = [q[0], q[1], it.pts[1][2]]; it.pts[i] = [...q, ...it.pts[i].slice(3)]; if (e.shiftKey) seat(it); after('marks'); } return;
  }
  if (tool === 'paint') { dipping(e.shiftKey || e.altKey); if (e.buttons) return; const h = R.hit(x, y), P = h && model.parts[h.part], u = h ? unitAt(R.m, h, openFor(ctx, P), aimed2) : null; if (u !== aimed2) { aimed2 = u; bare = false; overlay(); } return; }
  if (tool === 'alt') { hover = altMode === 'pin' ? cornerAt(x, y) : null; return overlay(); }
  if (tool === 'select') return; hover = ['area', 'arrow', 'vert', 'text', 'scatter'].includes(tool) ? (closing(x, y) ? draft.pts[0] : locate(x, y, e.shiftKey)) : null; overlay();
}
function up() {
  const d = drag, b = lasso; drag = null; lasso = null; endBox(); if (d && d.cut) { if (d.moved) { cutMoved(true); panel(); } return overlay(); }
  if (d && !d.moved && (d.off || d.only)) { select(d.off ? chosen().map(q => q.id).filter(k => k !== d.off) : [d.only]); panel(); overlay(); } else if (d) overlay();
  if (b && b.moved) { const l = scheme().items.filter(i => inView(i) && within(i, b)).map(i => i.id), old = b.add ? chosen().map(q => q.id).filter(k => !l.includes(k)) : []; select([...old, ...l]); panel(); overlay(); if (!l.length) note('אין במסגרת אלמנטים. לימין: מה שכולו בפנים, לשמאל: גם מה שנוגעים בו'); }
  if (writing) { const id = writing; writing = null; if (item(id)) writeAt(null, id); }
}
// A frame, as in SketchUp: to the right it takes what is whole inside it, to the left also what it touches.
let lasso = null;
function within(it, b) {
  const r = [Math.min(b.x, b.x1), Math.min(b.y, b.y1), Math.max(b.x, b.x1), Math.max(b.y, b.y1)], q = it.pts.map(p => R.project(R.toLocal(p))), has = p => p[0] >= r[0] && p[0] <= r[2] && p[1] >= r[1] && p[1] <= r[3];
  if (b.x1 >= b.x) return q.every(has); if (q.some(has)) return true; if (q.length === 1) { const e = R.extent(it); return e[0] < r[2] && r[0] < e[2] && e[1] < r[3] && r[1] < e[3]; } return q.some((p, i) => { const n = q[i + 1] || (it.kind === 'area' && q[0]); return n && crosses(p, n, r); });
}
const dipping = on => $('#over').classList.toggle('dip', on);
// The box around a group, as in SketchUp.
function unitBox(u) { const q = R.m; if (u.boxed !== q) { u.boxed = q; u.box = boxOf(q, u.tris).map(e => e.map(p => ({ x: p[0], y: p[1], z: p[2] }))); } return u.box; }
function drawBox(s, u, cls) { const l = unitBox(u).map(e => e.map(p => R.project(R.toLocal(R.toWorld(p))))); s('path', { d: l.map(([a, b]) => `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`).join(''), class: cls }); }
let openUnit2 = null;
function overlay() {
  const o = $('#over'); if (!S || !R.cam) return; document.body.classList.toggle('drafting', !!draft); bulbSync(); const marked2 = exporting || film.on ? [] : tool === 'paint' ? (aimed2 ? [aimed2] : []) : peek && peek.m === R.m ? [peek] : units; R.pickRing(bare === 'line' ? [] : marked2, bare ? 0 : tool === 'paint' ? .5 : units.length === 1 && isLand(units[0]) ? 0 : 1); /* land keeps its colours in sight while they are being set */ o.replaceChildren(); o.dataset.tool = tool;
  const s = (t, a) => { const n = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a) n.setAttribute(k, a[k]); o.append(n); return n; };
  if (tool === 'clean') return drawLines(s); if (tool === 'cut' && !exporting && !film.on) { const c = cutNow(); if (c && cutOn(c)) drawCut(s, c); } if (altMode && !exporting && !film.on) drawAlts(s);
  if (draft) { const p = [...draft.pts, ...(hover ? [hover] : [])].map(v => R.project(v)); s(tool === 'area' ? 'polygon' : 'polyline', { points: p.map(q => q.join()).join(' '), class: 'draft' }); p.forEach((q, i) => s('circle', { cx: q[0], cy: q[1], r: !i && hover === draft.pts[0] ? 8 : 4, class: 'dot' })); }
  else if (hover && tool !== 'select') { const q = R.project(hover); s('circle', { cx: q[0], cy: q[1], r: 4, class: 'dot' }); }
  if (ctx && !exporting) { if (!openUnit2 || openUnit2.k !== ctx || openUnit2.m !== R.m) openUnit2 = Object.assign(group(R.m, ctx), { m: R.m }); drawBox(s, openUnit2, 'openbox'); }
  if (units.length && !bare && units.length < 40) for (const u of units) if (u.kind !== 'face') { drawBox(s, u, 'boxhalo'); drawBox(s, u, 'unitbox'); }
  for (const u of units) s('g', { class: 'unit', 'data-k': u.k }); // the line around them is part of the drawing
  if (lasso && lasso.moved) s('rect', { x: Math.min(lasso.x, lasso.x1), y: Math.min(lasso.y, lasso.y1), width: Math.abs(lasso.x1 - lasso.x), height: Math.abs(lasso.y1 - lasso.y), class: 'box' + (lasso.x1 < lasso.x ? ' touch' : '') });
  if (also.of !== sel) also = { of: sel, ids: [] }; o.classList.toggle('stylus', !!stylus); float(); const list = exporting || film.on ? [] : chosen(), it = list[0]; if (!it) return;
  if (list.length > 1) { for (const q of list) { const e = R.extent(q); if (Number.isFinite(e[0])) s('rect', { x: e[0] - 4, y: e[1] - 4, width: e[2] - e[0] + 8, height: e[3] - e[1] + 8, class: 'picked', 'data-id': q.id }); } return; }
  if (it.pts.length > 1 && !it.vertical) s(it.kind === 'area' ? 'polygon' : 'polyline', { points: it.pts.map(p => R.project(R.toLocal(p)).join()).join(' '), class: 'guide' });
  if (tool === 'select') for (const g of grips(it)) {
    const [x, y] = g.at; if (g.add) { s('circle', { cx: x, cy: y, r: 7, class: 'plus' }); s('path', { d: `M${x - 3.5} ${y}h7M${x} ${y - 3.5}v7`, class: 'plussign' }); continue; }
    const on = g.i === point ? ' on' : '', square = canAdd(it) && it.kind !== 'scatter' && isSharp(it, g.i); // square = sharp corner
    square ? s('rect', { x: x - 6, y: y - 6, width: 12, height: 12, class: 'grip' + on, 'data-i': g.i }) : s('circle', { cx: x, cy: y, r: 7, class: 'grip' + on, 'data-i': g.i });
  }
}

// ---------- legend (same data on screen and in the exported picture)
const typed = i => (i.noFill || (i.own && i.own.color) ? null : i.type); // a colour of its own is not in the legend
function legendRows(film) { // `film`: what shows at that moment
  const sc = scheme(), used = new Set(film ? [...film.items.map(typed), ...film.used] : [...sc.items.filter(i => !isHidden(i, sc.hide)).map(typed), ...(R.used || [])]);
  const out = S.style.legend ? [...S.fillTypes.filter(t => used.has(t.id) && !t.hide).map(t => ({ t })), ...S.arrowTypes.filter(t => used.has(t.id) && !t.hide).map(t => ({ t, line: true }))] : []; if (S.style.legendTitle) out.title = film ? film.name : sc.name; return out;
}
function drawLegend(c, W, H, rows) {
  if (!rows.length) return; const k = H / 700, x = W - 26 * k, up = 23, head = rows.title ? 28 : 0, tall = rows.length * up + head + 14, font = (n, b) => `${b ? '600 ' : ''}${n * k}px "Segoe UI",Arial,sans-serif`;
  c.direction = 'rtl'; c.textAlign = 'right'; c.textBaseline = 'middle'; c.font = font(15, true); const room = W * .4; let title = rows.title || ''; if (c.measureText(title).width > room) { while (title && c.measureText(title + '…').width > room) title = title.slice(0, -1); title += '…'; }
  const wide = c.measureText(title).width, bare = rows.bare; c.font = font(14); const w = Math.max(wide, ...rows.map(r => c.measureText(r.t.name).width + (r.line ? 38 : 24) * k)) + 28 * k; let y = H - (tall + 14) * k;
  // An almost solid card: the names are read over a busy city too.
  c.fillStyle = '#fffffff4'; c.strokeStyle = '#00000018'; c.lineWidth = k; c.beginPath(); c.rect(x - w + 14 * k, y, w, tall * k); const box = [x - w + 14 * k, y, w, tall * k]; if (!bare) { c.fill(); c.stroke(); } y += 7 * k + up * k / 2;
  if (title) { c.fillStyle = '#1b2126'; c.font = font(15, true); c.fillText(title, x, y + k); y += head * k; c.font = font(14); }
  for (const { t, line } of rows) {
    c.fillStyle = c.strokeStyle = t.color;
    if (!line) { c.fillRect(x - 14 * k, y - 7 * k, 14 * k, 14 * k); c.strokeStyle = '#00000030'; c.lineWidth = k; c.strokeRect(x - 13.5 * k, y - 6.5 * k, 13 * k, 13 * k); }
    else { const s = Math.max(2, Math.min(6, t.width * 2)) * k; c.lineWidth = s; c.lineCap = t.dash === 'dotted' ? 'round' : 'butt'; c.setLineDash(t.dash === 'dashed' ? [s * 2, s * 1.2] : t.dash === 'dotted' ? [.01, s * 1.8] : []); c.beginPath(); c.moveTo(x - 28 * k, y); c.lineTo(x, y); c.stroke(); c.setLineDash([]); }
    c.fillStyle = '#23292e'; c.fillText(t.name, x - (line ? 38 : 24) * k, y + k); y += up * k;
  }
  return box;
}
// The legend as a picture of its own, in the size it has in a picture of W by H. On white, without the frame of the card.
function legendAlone(W, H) {
  const rows = legendRows(); if (!rows.length) return null; rows.bare = true; const c = el('canvas', { width: W, height: H }), [x, y, w, h] = drawLegend(c.getContext('2d'), W, H, rows).map(Math.round), o = el('canvas', { width: w, height: h }), g = o.getContext('2d');
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.drawImage(c, -x, -y); return o.toDataURL('image/png').split(',')[1];
}
// In the film: the legend of one view gives way to that of the next, `p` of the way.
function fadeLegend(x, w, h, [a, b, p]) {
  const A = legendRows(a), B = legendRows(b), id = l => JSON.stringify([l.title, l.map(r => r.t.id)]); if (p >= 1 || id(A) === id(B)) return drawLegend(x, w, h, B);
  x.save(); x.globalAlpha = 1 - p; drawLegend(x, w, h, A); x.globalAlpha = p; if (p > 0) drawLegend(x, w, h, B); x.restore();
}
function legend(rows = legendRows()) { if (!S || !R.W) return; const c = $('#legend'), d = Math.min(devicePixelRatio || 1, 2); c.width = R.W * d; c.height = R.H * d; drawLegend(c.getContext('2d'), c.width, c.height, rows); return c; }

// ---------- export
let exportGo = null;
const frame = () => new Promise(r => setTimeout(r, 0));
const ask = (n, ...a) => new Promise(r => su[n](...a, { onCompleted: r }));
async function render(width, stopped, apart) {
  R.resize(width, Math.round(width * page.h / page.w), 1); R.max = R.samples; // everything in the picture goes by its height, so it is the same picture, only larger
  const cost = R.cost; let t = performance.now(), some = 1; while (R.step()) if (R.n % some === 0 || performance.now() - t > 60) { R.sent(); do await frame(); while (!R.ready()); some = performance.now() - t > 150 * some ? 1 : 4; t = performance.now(); if (stopped()) return null; } // never far ahead of the graphics card, or the button that stops would wait for it
  R.cost = cost;
  const c = el('canvas', { width: R.cv.width, height: R.cv.height }), x = c.getContext('2d'); x.drawImage(R.cv, 0, 0); if (!apart) drawLegend(x, c.width, c.height, legendRows()); return c.toDataURL('image/png').split(',')[1];
}
// While a file is made nothing else can be pressed, only the button that gives it up.
function hold(first) { setBulb(false); if (altMode) altEnd();
  let stop = false; const text = el('span'), quit = el('button', { textContent: 'ביטול', onclick: () => { stop = true; } }), keys = e => { if (e.key === 'Escape') stop = true; if (e.target !== quit || e.key === 'Tab' || e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); } };
  document.body.classList.add('making'); addEventListener('keydown', keys, true); busy(' '); $('#busy').replaceChildren(text, quit); quit.focus(); text.textContent = first;
  return { say: t => { text.textContent = t; }, stopped: () => stop || !exporting, last: () => { quit.disabled = true; }, end: () => { removeEventListener('keydown', keys, true); document.body.classList.remove('making'); busy(''); } };
}
// Is there a legend in what is exported: in the open view, or in any of them?
const keysIn = multi => legendRows().length > 0 || (multi && S.schemes.some(s => styleOf(S, s).legend));
async function exportPng(multi) {
  if (exporting || !S) return; exporting = true; draft = null; closeMenu(); overlay();
  const was = S.cur, W = +$('#size').value, sent = [], seen = R.camData, apart = $('#keys').value === 'apart' && keysIn(multi); let h, keys = 0;
  const put = async (name, png) => { if (!su) return; await ask('export_file', name); for (let k = 0; k < png.length; k += 1e6) await ask('export_chunk', png.slice(k, k + 1e6)); await ask('export_write'); };
  try {
    const ok = su ? await new Promise(r => { exportGo = r; call('export_begin', scheme().name, multi || apart); /* two files go into a folder */ }) : true; if (!ok) return note('הייצוא בוטל');
    h = hold('מתחיל…'); const n = multi ? S.schemes.length : 1;
    for (let i = 0; i < S.schemes.length; i++) {
      if (!multi && i !== was) continue; S.cur = i; h.say(`מייצא: ${scheme().name}${n > 1 ? ` (${i + 1} מתוך ${n})` : ''}`); await frame(); wear(); if (multi) look(angleOf(scheme())); R.buildBase(S); R.buildMarks(S);
      const png = await render(W, h.stopped, apart); if (!png) { if (exporting) note(sent.length ? `הייצוא נעצר. ${sent.length === 1 ? 'תמונה אחת כבר נשמרה' : `${sent.length} תמונות כבר נשמרו`}` : 'הייצוא בוטל'); return sent; } const name = `${String(i + 1).padStart(2, '0')} ${scheme().name}`; sent.push(png);
      await put(name, png); const key = apart && legendAlone(W, Math.round(W * page.h / page.w)); if (key) { await put(name + ' - מקרא', key); keys++; }
    }
    if (su && (multi || apart)) call('export_done'); if (exporting) note((sent.length > 1 ? `יוצאו ${sent.length} תמונות` : 'התמונה יוצאה') + (keys ? (keys > 1 ? `, ו־${keys} מקראות בקבצים נפרדים` : ', והמקרא בקובץ נפרד') : ''));
  } catch (e) { note('הייצוא נכשל: ' + e.message, true); } finally { exportGo = null; exporting = false; if (h) h.end(); S.cur = was; R.setCamera(seen); busy(''); fit(); all(); }
  return sent;
}

// ---------- the film as a file
const FILM = { draft: [1280, 12], 1920: [1920, 48], 2560: [2560, 48], 3840: [3840, 48] }, FPS = 30;
const breath = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r(); }; c.port2.postMessage(0); }); // unlike a timer, not slowed down behind other windows
// The encoder comes with the page and needs no network. In threads where they are allowed, otherwise here.
async function encoder(width, height) {
  const o = { width, height, frameRate: FPS, speed: 2, quantizationParameter: 24 };
  try { if (OLD) throw 0; return await createH264MP4WorkerEncoder(o); } catch (e) { const q = Object.assign(await createH264MP4Encoder(OLD ? { wasm: plainWasm } : {}), o); q.initialize(); return { addFrame: async c => q.addFrameCanvas(c), finalize: async () => q.finalize(), delete: () => q.delete() }; }
}
const base64 = b => { let s = ''; for (let i = 0; i < b.length; i += 30000) s += String.fromCharCode.apply(null, b.subarray(i, i + 30000)); return btoa(s); };
// About how long it will take: what a sample costs here (measured while the film is made ready), with what drawing and packing a picture takes, corrected by how long the last one really took.
let tune = 1; try { tune = +localStorage.getItem('axo-film-pace') || 1; } catch (e) { /* no memory in this window */ }
function filmTime(kind) { const [w, n] = FILM[kind], px = w * w * page.h / page.w, screen = R.cv.width * R.cv.height, one = film.pace * (.85 * screen + .15 * px), rest = px / 2.07e6 * (OLD ? 155 : 60); return (film.total() * FPS + 1) * (n * one + rest) / 1000; }
function showTime() { const t = $('#film-time'); if (!film || !film.on || !isFinite(film.pace)) { t.textContent = ''; return; } const s = filmTime($('#film-size').value) * tune; t.textContent = s < 55 ? `בערך ${Math.max(5, Math.ceil(s / 10) * 10)} שניות` : s < 5400 ? `בערך ${s < 90 ? 'דקה' : `${Math.round(s / 60)} דקות`}` : `בערך ${Math.round(s / 360) / 10} שעות`; }
async function exportFilm(kind = $('#film-size').value) {
  if (exporting || !S || !film.on) return; exporting = true; film.pause(); const [width, samples] = FILM[kind], said = filmTime(kind), name = (model.title || 'סרטון').trim(); let enc, h, bytes = null;
  try {
    if (su && !await new Promise(r => { exportGo = r; call('export_begin', name, false, 'mp4'); })) return note('הייצוא בוטל');
    h = hold('מתחיל…'); await breath(); const t0 = performance.now();
    await film.record({ width, samples, fps: FPS, stopped: h.stopped, picture: async (c, k, n) => {
      if (!enc) enc = await encoder(c.width, c.height); await enc.addFrame(c);
      const left = (performance.now() - t0) / (k + 1) * (n - k - 1) / 1000; h.say(`מייצא סרטון: ${Math.floor((k + 1) / n * 100)}%${k > 8 ? ` · נשארו ${left > 90 ? `כ-${Math.round(left / 60)} דקות` : `כ-${Math.max(1, Math.round(left))} שניות`}` : ''}`); await breath();
    } });
    if (h.stopped()) return exporting && note('הייצוא בוטל'); h.say('שומר את הקובץ…'); h.last(); await breath(); bytes = await enc.finalize(); const real = (performance.now() - t0) / 1000; if (said > 0) { tune = Math.max(.1, Math.min(10, real / said)); try { localStorage.setItem('axo-film-pace', tune.toFixed(3)); } catch (e) { /* only for now, then */ } }
    if (su) { await ask('export_file', name); for (let k = 0; k < bytes.length; k += 750000) await ask('export_chunk', base64(bytes.subarray(k, k + 750000))); await ask('export_write'); } // whole groups of 3 bytes, so the pieces join into one text
    if (exporting) note(`הסרטון יוצא (${(bytes.length / 1e6).toFixed(1)} MB)`);
  } catch (e) { note('ייצוא הסרטון נכשל: ' + e.message, true); } finally { if (enc) enc.delete(); if (h) h.end(); exportGo = null; exporting = false; busy(''); fit(); film.restore(); showTime(); }
  return bytes;
}

// ---------- a measurement of the speed on this computer (Ctrl+Shift+P), to be sent when something is slow
async function measure() {
  if (exporting || film.on || !model.tris) return; const next = () => new Promise(requestAnimationFrame), seen = R.camData, sort = l => [...l].sort((a, b) => a - b), mid = (l, k = .5) => Math.round(sort(l)[Math.floor(l.length * k)] * 10) / 10, say = [];
  note('מודד מהירות, כמה שניות…'); let t = performance.now(); R.reset(); while (R.n < R.max && performance.now() - t < 20000) await next(); const full = performance.now() - t, frames = [], hands = []; t = performance.now();
  for (let i = 0; i < 90; i++) { const a = performance.now(); go(orbit(R.camData, inches(R.toWorld(R.focus)), i < 45 ? 6 : -6, 0)); hands.push(performance.now() - a); await next(); frames.push(performance.now() - t); t = performance.now(); }
  go(seen); const x = R.gl.getContext(), info = x.getExtension('WEBGL_debug_renderer_info'), st = S.style, w = st.edgeW, a = performance.now(); R.buildBase(S); const build = performance.now() - a; st.edgeW = w;
  say.push('Axo Diagrams', navigator.userAgent.replace(/.*(Chrom\w*\/\d+).*/, '$1'), info ? x.getParameter(info.UNMASKED_RENDERER_WEBGL) : '?', `${R.full.x}x${R.full.y}`, `tris ${model.tris}, faces ${model.faces.length}, parts ${model.parts.length}, edges ${lineTable(R.m).n}, items ${scheme().items.length}`, `turn: frame ${mid(frames)} ms (95%: ${mid(frames, .95)}), hand ${mid(hands)} ms, slow ${slow}, scale ${R.scale.toFixed(2)}`, `round ${R.cost.toFixed(1)} ms, quick ${R.costQuick.toFixed(1)} ms, full picture ${Math.round(full)} ms, repaint ${Math.round(build)} ms`);
  const text = say.join('\n'); let ok = true; try { await navigator.clipboard.writeText(text); } catch (e) { const q = el('textarea', { value: text }); document.body.append(q); q.select(); ok = document.execCommand('copy'); q.remove(); }
  console.info(text); note(ok ? `סיבוב: ${mid(frames)} אלפיות שנייה לתמונה. הפירוט הועתק, אפשר להדביק ולשלוח` : text); return text;
}

// ---------- start
let byKeys = false; // was the control that has the focus reached with the keyboard? Then the space bar belongs to it
function start() {
  try { R = new Renderer($('#gl')); R.home = angleOf; } catch (e) { busy('לא ניתן להפעיל תצוגת תלת־ממד (WebGL). כדאי לעדכן את מנהל ההתקן של כרטיס המסך.'); return; }
  $('#tools').append(...Object.entries(TOOLS).map(([k, t]) => el('button', { innerHTML: `<svg viewBox="0 0 24 24" aria-hidden="true">${TOOL_ICONS[k]}</svg>`, 'data-t': k, 'data-tip': `${t[0]} · ${LETTERS[k]}`, 'aria-label': t[0], onclick: () => setTool(k) })));
  const o = $('#over'); o.addEventListener('pointerdown', down); o.addEventListener('pointermove', move); o.addEventListener('pointerup', up); o.addEventListener('pointercancel', () => { box = lasso = drag = null; overlay(); }); o.addEventListener('pointerleave', () => { hover = null; aimed2 = null; nearLine = null; overlay(); });
  o.addEventListener('dblclick', e => { if (tool === 'clean' || tool === 'paint' || tool === 'cut' || tool === 'alt' || bulb) return; if (tool !== 'select') return finish(); if (!S || exporting) return; if (e.ctrlKey || e.metaKey || stylus) return; if (sel) writeAt(e); else openUnit(...at(e), e.shiftKey); }); rightButton(o); walk(o);
  addEventListener('keydown', e => {
    if (!S || exporting || document.querySelector('dialog[open]')) return; if ((e.ctrlKey || e.metaKey) && e.code === 'KeyZ' && e.target.type !== 'text') { e.preventDefault(); return undo(e.shiftKey); } if ((e.ctrlKey || e.metaKey) && e.code === 'KeyY' && e.target.type !== 'text') { e.preventDefault(); return undo(true); }
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.code === 'KeyS') { e.preventDefault(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); return saveModel(); }
    if (e.ctrlKey && e.shiftKey && e.code === 'KeyP') { e.preventDefault(); return measure(); }
    if (film.on) return film.key(e);
    if (e.key === 'Escape') { if (document.querySelector('dialog[open]')) return; e.preventDefault(); if (e.target.blur) e.target.blur(); return escape(); }
    if (/^(INPUT|SELECT)$/.test(e.target.tagName) && e.target.type === 'text') return;
    const ctrl = (e.ctrlKey || e.metaKey) && !e.altKey;
    if (ctrl && e.shiftKey && (e.code === 'KeyC' || e.code === 'KeyV')) { e.preventDefault(); return e.code === 'KeyC' ? copyLook() : pasteLook(); }
    if (ctrl && !e.shiftKey && e.code === 'KeyD') { e.preventDefault(); return duplicate(); }
    if (ctrl && !e.shiftKey && e.code === 'KeyA') { e.preventDefault(); if (bulb) return; if (tool !== 'select') setTool('select'); dropUnits(); select(scheme().items.filter(inView).map(i => i.id)); panel(); return overlay(); }
    if ((e.key === 'PageUp' || e.key === 'PageDown') && !draft) { e.preventDefault(); return show(S.cur + (e.key === 'PageDown' ? 1 : -1)); }
    if (/^Arrow/.test(e.key) && !e.altKey && !e.defaultPrevented && !/^(INPUT|SELECT)$/.test(e.target.tagName) && !draft && nudge(e)) return e.preventDefault();
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && /^Key[CXV]$/.test(e.code)) { if (e.code === 'KeyV' ? clip : !String(getSelection()) && (e.code === 'KeyX' ? cut() : copy())) { e.preventDefault(); if (e.code === 'KeyV') paste(); else panel(); } return; }
    if ((e.ctrlKey || e.metaKey) && /^Bracket/.test(e.code)) { e.preventDefault(); const up = e.code === 'BracketRight'; return reorder(e.shiftKey ? (up ? 'front' : 'back') : up ? 'up' : 'down'); }
    if (tool === 'paint' && (e.key === 'Shift' || e.key === 'Alt')) { dipping(true); if (e.key === 'Alt') e.preventDefault(); return; }
    if (!e.ctrlKey && !e.metaKey && !e.altKey && e.target.tagName !== 'SELECT' && !(e.code === 'Space' && byKeys && /^(INPUT|BUTTON)$/.test(e.target.tagName))) { if (BY_KEY[e.code] && !(e.repeat || draft)) return setTool(BY_KEY[e.code]); if (e.code === 'Space') { e.preventDefault(); if (e.target.blur) e.target.blur(); return setTool('select'); } } // as in SketchUp
    if ((e.key === 'Enter' || e.key === 'F2') && !draft && tool === 'select' && !/^(INPUT|SELECT|BUTTON)$/.test(e.target.tagName)) { const l = chosen(); if (l.length === 1 && l[0].kind === 'text') { e.preventDefault(); return writeAt(null, l[0].id); } }
    if (e.key === 'Enter' && draft) { e.preventDefault(); finish(); } else if ((e.key === 'Delete' || e.key === 'Backspace') && !/^(INPUT|SELECT)$/.test(e.target.tagName)) tool === 'clean' ? wipe() : point !== null ? dropPoint(point) : remove();
  });
  addEventListener('keydown', e => { if (e.key === 'Tab' || /^Arrow/.test(e.key)) byKeys = true; }, true); addEventListener('pointerdown', () => { byKeys = false; pressed = true; }, true); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { pressed = false; }, true);
  // While Shift or Ctrl is down, something is being added to the selection: the small bar lets the clicks through.
  for (const n of ['keydown', 'keyup', 'blur']) addEventListener(n, e => document.body.classList.toggle('adding', !!(e.shiftKey || e.ctrlKey || e.metaKey)), true);
  addEventListener('keyup', e => { if (e.key === 'Shift' || e.key === 'Alt') dipping(false); });
  $('#cam-view').prepend(el('span', { className: 'ic', innerHTML: CAM })); $('#cam-view').onclick = backToAngle; $('#cam-more').innerHTML = CHEVRON; $('#cam-more').onclick = () => ($('#menu') ? closeMenu() : cameraMenu()); $('#cam-save').onclick = keepAngle;
  $('#bulb').onclick = () => { if (S) setBulb(!bulb); };
  $('#undo').onclick = () => undo(); $('#redo').onclick = () => undo(true); $('#view').onclick = () => call('refresh_view'); $('#whole').onclick = whole; $('#persp').onclick = () => go(flip(R.camData, inches(R.toWorld(R.focus))));
  $('#save').onclick = saveModel; $('#save-more').innerHTML = CHEVRON; $('#save-more').onclick = () => { if ($('#menu')) return closeMenu(); const b = $('#save').getBoundingClientRect(); showMenu('שמירה', [['שמירת הסכימות לקובץ נפרד', '', saveWork], ['טעינת סכימות מקובץ', '', loadWork]], b.right - 230, b.bottom + 4); };
  $('#open').onclick = () => { if (exporting || !S) return; if (timer) store(); note('בחלון של סקצ\'אפ נפתחת בחירת קובץ. אם לא רואים אותה, עוברים לחלון של סקצ\'אפ', false, ['הבנתי', () => {}]); call('open_model'); };
  $('#refresh').onclick = () => { busy('קורא את המודל…'); setTimeout(() => call('refresh'), 60); };
  $('#tabs').addEventListener('wheel', e => { const t = $('#tabs'); if (e.deltaY && t.scrollWidth > t.clientWidth) { e.preventDefault(); t.scrollLeft -= e.deltaY; } }, { passive: false }); // the first view is on the right
  $('#view-new').onclick = newView; $('#view-copy').onclick = copyView;
  const out = on => { if (on) $('#keys-row').hidden = !S || !keysIn(true); $('#out').hidden = !on; $('#out-open').setAttribute('aria-expanded', on); }; $('#out-open').onclick = () => out($('#out').hidden); addEventListener('pointerdown', e => { if (!$('#outbox').contains(e.target)) out(false); }, true); $('#outbox').addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#out').hidden) { e.stopPropagation(); out(false); $('#out-open').focus(); } });
  $('#one').onclick = () => { out(false); exportPng(false); }; $('#many').onclick = () => { out(false); exportPng(true); }; $('#film-export').onclick = () => exportFilm(); $('#film-size').onchange = showTime;
  film = createVideo({ timed: showTime, eye: EYE, twin, menu: showMenu, undo, drawLegend: fadeLegend, itemName, model: () => model, el, row, range, seg, check, swatch, change, snap, after, busy, note, fit, all, state: () => S, renderer: () => R, legend: q => { const c = legend([]); if (c) fadeLegend(c.getContext('2d'), c.width, c.height, q); }, angle: s => ({ ...angle(angleOf(s)), ...page }) });
  $('#still-mode').onclick = () => setMode(false); $('#film-mode').onclick = () => { if (S) setMode(true); };
  new ResizeObserver(fit).observe($('#stage'));
  (function loop(now) { if (film.on) film.tick(now); else if (S && !exporting) { draw(now); miniature(now); }
    requestAnimationFrame(loop); })();
  busy('קורא את המודל…'); setTimeout(() => call('ready'), 60);
}
window.AXO.debug = { whole, setTool, restore, readWork, note, get S() { return S; }, get R() { return R; }, exportPng, exportFilm, measure, slow: () => slow, get model() { return model; }, units: () => units, chosen: () => chosen().map(i => i.id), marked: () => [...marked], get film() { return film; } };
start();
