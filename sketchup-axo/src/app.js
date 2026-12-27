import { loadModel } from './model.js';
import { restore, uid, STYLES } from './state.js';
import { Renderer, faceKey } from './render.js';
import { ICONS, drawIcon } from './shapes.js';

const $ = s => document.querySelector(s), su = window.sketchup;
const el = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const k in props) k.startsWith('data-') || k.startsWith('aria-') ? e.setAttribute(k, props[k]) : e[k] = props[k]; e.append(...kids); return e; };
const call = (name, ...a) => { if (su && su[name]) su[name](...a); };
let R, model, S, tool = 'select', sel = null, draft = null, hover = null, drag = null, exporting = false, past = [], timer;
let level = 'part', brush = 'type', fill = null, arrow = null, icon = 'person', pinColor = '#2f7f9e', surface = false;
const PLANT = { tree: { what: 'tree', gap: 8, h: 7, color: '#5f8f86' }, man: { what: 'man', gap: 5, h: 1.75, color: '#737b82' } };
let txt = { text: 'שם הרחוב', size: 2.2, color: '#3a3f44' }, sca = PLANT.tree;
const scheme = () => S.schemes[S.cur], item = id => scheme().items.find(i => i.id === id);

// ---------- messages from Ruby
let inbox, kind;
window.AXO = {
  begin(k) { kind = k; inbox = []; }, chunk(s) { inbox.push(s); },
  end() { const d = JSON.parse(inbox.join('')); inbox = null; kind === 'scene' ? setScene(d) : setView(d); },
  error(m) { exporting = false; busy(''); note('שגיאה: ' + m, true); },
  exportReady(ok) { exportGo && exportGo(ok); },
};
function setScene(d) {
  const first = !S;
  try { model = loadModel(d); } catch (e) { return AXO.error(e.message); }
  R.setModel(model); R.setCamera(d.cam);
  if ('state' in d || first) { S = restore(d.state, d.office); past = []; fill = S.fillTypes[0].id; arrow = S.arrowTypes[0].id; if (S.style.az === null) S.style.az = R.sunBearing(); }
  draft = sel = null; busy(''); fit(); all();
  const lost = orphans();
  if (!model.tris) note('המודל ריק, או שהכול בו מוסתר', true);
  else if (lost) note(`${lost} צביעות לא נמצאו במודל המעודכן: הנפחים נמחקו או נבנו מחדש`, true);
  else note(`נטענו ${model.tris.toLocaleString()} משולשים`);
}
function setView(c) {
  const o = R.camData; R.setCamera(c); R.buildMarks(S); draft = null;
  Math.abs(o.w / o.h - c.w / c.h) > 1e-4 ? fit() : overlay(); note('המבט עודכן');
}
function orphans() {
  const ok = new Set(); model.parts.forEach(p => { if (p.alias) p.alias.forEach(a => ok.add(a)); else p.key.split('/').reduce((a, s) => { const k = a ? a + '/' + s : s; ok.add(k); return k; }, ''); });
  model.faces.forEach(f => ok.add(faceKey(model.parts[f.part], f)));
  return new Set(S.schemes.flatMap(s => Object.keys(s.paint)).filter(k => !ok.has(k))).size;
}

// ---------- state
const snap = () => { past.push(JSON.stringify(S)); if (past.length > 60) past.shift(); };
function change(fn, what = 'all') { snap(); fn(); after(what); }
function after(what) { if (what !== 'marks') R.buildBase(S); if (what !== 'base') R.buildMarks(S); overlay(); legend(); clearTimeout(timer); timer = setTimeout(() => call('save_state', JSON.stringify(S)), 250); }
function undo() { if (draft) { draft.pts.pop(); if (!draft.pts.length) draft = null; return overlay(); } if (!past.length) return; S = JSON.parse(past.pop()); sel = null; after('all'); panel(); tabs(); }
function all() { R.buildBase(S); R.buildMarks(S); tabs(); panel(); overlay(); legend(); }

// ---------- layout
function fit() {
  if (!R.camData || exporting) return; const b = $('#stage').getBoundingClientRect(), a = R.camData.w / R.camData.h, w = Math.min(b.width - 32, (b.height - 32) * a), h = w / a;
  const f = $('#frame'); f.style.width = Math.round(w) + 'px'; f.style.height = Math.round(h) + 'px';
  R.resize(w, h, Math.min(devicePixelRatio || 1, 2)); $('#over').setAttribute('viewBox', `0 0 ${R.W} ${R.H}`); overlay(); legend();
}
const note = (t, bad) => { const n = $('#note'); n.textContent = t; n.className = bad ? 'bad' : ''; };
const busy = t => { $('#busy').textContent = t; $('#busy').hidden = !t; };

function tabs() {
  const t = $('#tabs'); t.replaceChildren(...S.schemes.map((s, i) => el('button', { textContent: s.name || 'ללא שם', 'aria-pressed': i === S.cur, onclick: () => { S.cur = i; sel = draft = null; all(); } })),
    el('button', { textContent: '+ סכימה', className: 'ghost', onclick: () => { change(() => { S.schemes.push({ id: uid(), name: 'סכימה ' + (S.schemes.length + 1), paint: {}, items: [] }); S.cur = S.schemes.length - 1; }); sel = null; tabs(); panel(); } }),
    el('button', { textContent: 'שכפול', className: 'ghost', onclick: () => { change(() => { const c = JSON.parse(JSON.stringify(scheme())); c.id = uid(); c.name += ' (עותק)'; c.items.forEach(i => i.id = uid()); S.schemes.splice(S.cur + 1, 0, c); S.cur++; }); sel = null; tabs(); panel(); } }));
}

const TOOLS = { select: ['בחירה', 'לחיצה על חץ, שטח או אייקון בוחרת אותו. גוררים נקודות כדי לתקן.'], paint: ['צביעה', 'לחיצה על נפח צובעת אותו בייעוד שנבחר.'], area: ['שטח', 'לוחצים על פינות השטח. Enter או לחיצה כפולה לסיום, Esc לביטול.'], arrow: ['חץ', 'הלחיצה הראשונה קובעת את הגובה, והשאר נשארות באותו מישור. Enter או לחיצה כפולה לסיום.'], vert: ['חץ אנכי', 'לחיצה על המודל, ואז לחיצה מעל או מתחת לקביעת האורך והכיוון.'], pin: ['אייקון', 'לחיצה על המודל מציבה אייקון.'], text: ['טקסט', 'כותבים את הטקסט בצד, ואז לוחצים שתי נקודות לאורך הרחוב.'], scatter: ['עצים ואנשים', 'לוחצים נקודות לאורך קו ו־Enter מסיים. נקודה אחת ו־Enter מציבים פריט בודד.'] };
function setTool(t) { tool = t; draft = null; sel = t === 'select' ? sel : null; panel(); overlay(); }

// ---------- side panel
const row = (label, ...c) => el('label', { className: 'row' }, el('span', { textContent: label }), ...c);
const range = (v, a, b, s, fn) => { let live = false; return el('input', { type: 'range', min: a, max: b, step: s, value: v, oninput: e => { if (!live) { snap(); live = true; } fn(+e.target.value); }, onchange: () => { live = false; } }); };
const colorIn = (v, fn, label) => { let live = false; return el('input', { type: 'color', value: v, 'aria-label': label, oninput: e => { if (!live) { snap(); live = true; } fn(e.target.value); }, onchange: () => { live = false; } }); };
const check = (label, v, fn) => el('label', { className: 'chk' }, el('input', { type: 'checkbox', checked: v, onchange: e => fn(e.target.checked) }), label);
const pickOne = (o, v, fn, label) => { const s = el('select', { 'aria-label': label || '', onchange: e => fn(e.target.value) }, ...Object.entries(o).map(([k, t]) => el('option', { value: k, textContent: t }))); s.value = v; return s; };
const seg = (o, v, fn) => el('div', { className: 'seg' }, ...Object.entries(o).map(([k, t]) => el('button', { textContent: t, 'aria-pressed': k === v, onclick: () => fn(k) })));

function typeRow(list, t, active, pick, extra) {
  const used = S.schemes.some(s => s.items.some(i => i.type === t.id) || Object.values(s.paint).some(p => p.t === t.id));
  return el('div', { className: 'type' + (active ? ' on' : '') },
    el('button', { className: 'use', title: 'בחירה', 'aria-label': 'בחירת ' + t.name, 'aria-pressed': active, onclick: pick }), colorIn(t.color, v => { t.color = v; after('all'); }, 'צבע ' + t.name),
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
function fillTypes(cur, pick) {
  return [...S.fillTypes.map(t => typeRow(S.fillTypes, t, t.id === cur, () => pick(t.id), [el('div', { className: 'sub' }, check('גרדיאנט', t.grad, v => change(() => { t.grad = v; })), check('במקרא', !t.hide, v => change(() => { t.hide = !v; }, 'marks')))])),
    el('button', { className: 'ghost', textContent: '+ ייעוד', onclick: () => { const id = uid(); change(() => S.fillTypes.push({ id, name: 'ייעוד חדש', color: '#c9a227', grad: false })); pick(id); } })];
}
const sec = (t, ...k) => el('section', {}, el('h2', { textContent: t }), ...k);
function panel() {
  document.querySelectorAll('#tools button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === tool)); $('#hint').textContent = TOOLS[tool][1];
  const st = S.style, out = [], it = sel && item(sel), sc = scheme();
  if (it) {
    const set = (k, v, w = 'marks') => { change(() => { it[k] = v; }, w); panel(); };
    const k = [];
    if (it.kind === 'arrow') k.push(...arrowTypes(it.type, v => set('type', v)), check('קו שבור במקום מעוגל', !!it.straight, v => set('straight', v)), el('button', { textContent: 'היפוך כיוון', onclick: () => set('pts', [...it.pts].reverse()) }));
    if (it.kind === 'area') k.push(el('p', { textContent: `שטח: ${Math.round(areaOf(it.pts)).toLocaleString()} מ"ר (בהיטל)` }), ...fillTypes(it.type, v => set('type', v)));
    if (it.kind === 'pin') k.push(icons(it.icon, v => set('icon', v)), row('צבע', colorIn(it.color, v => { it.color = v; after('marks'); })));
    if (it.kind === 'text') k.push(...textOpts(it, () => after('marks'), true));
    if (it.kind === 'scatter') k.push(...plantOpts(it, () => after('marks')));
    k.push(el('button', { className: 'danger', textContent: 'מחיקה', onclick: remove })); out.push(sec({ arrow: 'חץ נבחר', area: 'שטח נבחר', pin: 'אייקון נבחר', text: 'טקסט נבחר', scatter: 'שורה נבחרת' }[it.kind], ...k));
  } else if (tool === 'paint') {
    out.push(sec('מה צובעים', seg({ top: 'קבוצה שלמה', part: 'נפח', face: 'פאה' }, level, v => { level = v; panel(); }), seg({ type: 'ייעוד', x: 'שקוף', h: 'הסתרה', none: 'ניקוי' }, brush, v => { brush = v; panel(); }),
      ...(brush === 'type' ? fillTypes(fill, v => { fill = v; panel(); }) : []), el('button', { className: 'ghost', textContent: 'החזרת כל המוסתרים והשקופים', onclick: () => change(() => { for (const k in sc.paint) { delete sc.paint[k].m; if (!sc.paint[k].t) delete sc.paint[k]; } }, 'base') })));
  } else if (tool === 'area') out.push(sec('ייעוד', surf(), ...fillTypes(fill, v => { fill = v; panel(); })));
  else if (tool === 'arrow' || tool === 'vert') out.push(sec('סוג חץ', ...(tool === 'arrow' ? [surf()] : []), ...arrowTypes(arrow, v => { arrow = v; panel(); })));
  else if (tool === 'pin') out.push(sec('אייקון', icons(icon, v => { icon = v; panel(); }), row('צבע', colorIn(pinColor, v => { pinColor = v; }))));
  else if (tool === 'text') out.push(sec('טקסט על הקרקע', ...textOpts(txt, () => {})));
  else if (tool === 'scatter') out.push(sec('עצים ואנשים', seg({ tree: 'עצים', man: 'אנשים' }, sca.what, v => { sca = PLANT[v]; panel(); }), ...plantOpts(sca, () => {})));
  else out.push(sec('סכימה', row('שם', el('input', { type: 'text', value: sc.name, onchange: e => { change(() => { sc.name = e.target.value; }, 'marks'); tabs(); } })), el('button', { className: 'ghost', textContent: 'מחיקת הסכימה', disabled: S.schemes.length < 2, onclick: () => { change(() => { S.schemes.splice(S.cur, 1); S.cur = Math.max(0, S.cur - 1); }); tabs(); panel(); } })));
  const s = (label, k, a, b, d, w = 'base') => row(label, range(st[k], a, b, d, v => { st[k] = v; after(w); }));
  out.push(sec('סגנון', seg(Object.fromEntries(Object.entries(STYLES).map(([k, v]) => [k, v.name])), st.preset, v => { change(() => { Object.assign(st, STYLES[v], { preset: v }); }); panel(); }),
    s('כיוון הצל', 'az', 0, 360, 1), s('גובה השמש', 'el', 15, 80, 1), s('עוצמת צל', 'shadow', 0, 1, .02), s('רכות צל', 'blur', 0, 1, .02), s('הצללה בין נפחים', 'ao', 0, 1, .02), s('הצללה על הפאות', 'face', 0, 1, .02), s('טווח ההצללה', 'reach', 2, 24, .5), s('חום האור', 'warm', 0, 1, .02),
    s('עובי קווים', 'edgeW', 0, 3, .1), s('קו מתאר חיצוני', 'sil', 0, 9, .1), row('צבע הקו', colorIn(st.edge, v => { st.edge = v; after('base'); })), row('צבע הנפחים', colorIn(st.base, v => { st.base = v; after('base'); })), row('צבע הרקע', colorIn(st.ground, v => { st.ground = v; after('base'); })),
    check('צבעים מקוריים מהמודל', st.materials, v => change(() => { st.materials = v; }, 'base')), check('משטח קרקע', st.groundOn, v => change(() => { st.groundOn = v; }, 'base')), check('דהייה בשוליים', st.vignette, v => change(() => { st.vignette = v; }, 'base')), check('מקרא', st.legend, v => change(() => { st.legend = v; }, 'marks'))));
  $('#panel').replaceChildren(...out);
}
const textOpts = (o, done, saved) => [row('טקסט', el('input', { type: 'text', value: o.text, onchange: e => { if (saved) snap(); o.text = e.target.value; done(); } })), row('גודל', range(o.size, .6, 8, .1, v => { o.size = v; done(); })), row('צבע', colorIn(o.color, v => { o.color = v; done(); }))];
const plantOpts = (o, done) => [row('מרווח', range(o.gap, 1.5, 25, .5, v => { o.gap = v; done(); })), row('גובה', range(o.h, o.what === 'tree' ? 2 : 1, o.what === 'tree' ? 18 : 5, .25, v => { o.h = v; done(); })), row('צבע', colorIn(o.color, v => { o.color = v; done(); }))];
const surf = () => check('כל נקודה נצמדת למשטח שמתחתיה', surface, v => { surface = v; });
const icons = (cur, fn) => el('div', { className: 'icons' }, ...Object.keys(ICONS).map(k => { const c = el('canvas', { width: 80, height: 80 }); drawIcon(c.getContext('2d'), k, '#1f2a33', false); return el('button', { title: ICONS[k][0], 'aria-label': ICONS[k][0], 'aria-pressed': k === cur, onclick: () => fn(k) }, c); }));
const areaOf = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
function remove() { if (!sel) return; const id = sel; sel = null; change(() => { scheme().items = scheme().items.filter(i => i.id !== id); }, 'marks'); panel(); }

// ---------- drawing on the model
const at = e => { const b = $('#over').getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
function locate(x, y) {
  if (tool === 'vert' && draft) return R.onVertical(x, y, draft.pts[0]);
  const h = R.hit(x, y, true), near = h && tool !== 'text' && tool !== 'scatter' && R.snap(h, x, y);
  if (draft && (!surface || tool === 'text')) { const y0 = draft.pts[0].y, p = R.onPlane(x, y, y0); if (near && p && Math.abs(near.y - y0) < .5) { near.y = y0; return near; } return p; }
  if (h) return near || h.point;
  return R.onPlane(x, y, draft ? draft.pts[draft.pts.length - 1].y : model.min[1]);
}
function paintAt(x, y) {
  const h = R.hit(x, y); if (!h) return;
  const P = model.parts[h.part], own = scheme().paint; let k = P.key;
  if (P.alias) k = P.alias.find(a => own[a]) || P.key;
  if (level === 'top' && !P.alias) k = P.key.split('/')[0];
  if (level === 'face') k = faceKey(P, model.faces[h.face]);
  change(() => {
    if (brush === 'none' || level !== 'face') for (const q of Object.keys(own)) { // a wider stroke replaces what is inside it
      const inside = q === k || (P.alias ? P.alias.includes(q) || model.faces.some(f => f.part === h.part && faceKey(P, f) === q) : q.startsWith(k + '/') || q.startsWith(`f:${k}:`) || q.startsWith(`f:${k}/`));
      const above = brush === 'none' && !P.alias && P.key.startsWith(q + '/');
      if (inside || above || (brush === 'none' && q === P.key)) { if (brush === 'x' || brush === 'h') delete own[q].m; else if (brush === 'type') delete own[q].t; else delete own[q]; if (own[q] && !own[q].m && !own[q].t) delete own[q]; }
    }
    if (brush !== 'none') own[k] = { ...own[k], ...(brush === 'type' ? { t: fill } : { m: brush }) };
  }, 'base');
}
function finish() {
  if (!draft) return; const need = { area: 3, scatter: 1 }[tool] || 2, p = draft.pts; draft = null;
  if (p.length < need) return overlay();
  const it = { id: uid(), kind: tool === 'area' ? 'area' : 'arrow', type: tool === 'area' ? fill : arrow, pts: p.map(v => R.toWorld(v)) }; if (tool === 'vert') it.vertical = true;
  if (tool === 'text' || tool === 'scatter') { delete it.type; Object.assign(it, { kind: tool }, tool === 'text' ? txt : sca); }
  change(() => scheme().items.push(it), 'marks');
}
function down(e) {
  if (!S || exporting || e.button) return; const [x, y] = at(e);
  if (e.target.dataset && e.target.dataset.i !== undefined) { snap(); drag = { i: +e.target.dataset.i, it: item(sel) }; $('#over').setPointerCapture(e.pointerId); return; }
  if (tool === 'select') { sel = R.markAt(x, y, scheme().items); panel(); overlay(); return; }
  if (tool === 'paint') return paintAt(x, y);
  const p = locate(x, y); if (!p) return;
  if (tool === 'pin') return change(() => scheme().items.push({ id: uid(), kind: 'pin', icon, color: pinColor, pts: [R.toWorld(p)] }), 'marks');
  if (!draft) draft = { pts: [p] }; else if (p.distanceTo(draft.pts[draft.pts.length - 1]) > R.unit * .15) draft.pts.push(p);
  if ((tool === 'vert' || tool === 'text') && draft.pts.length === 2) return finish();
  overlay();
}
function move(e) {
  if (!S || exporting) return; const [x, y] = at(e);
  if (drag) {
    const { it, i } = drag, old = R.toLocal(it.pts[i]); let p;
    if (it.vertical) p = i ? R.onVertical(x, y, R.toLocal(it.pts[0])) : R.onPlane(x, y, old.y); else if (it.kind === 'pin') { const h = R.hit(x, y); p = h ? h.point : R.onPlane(x, y, old.y); } else p = R.onPlane(x, y, old.y);
    if (p) { const q = R.toWorld(p); if (it.vertical && !i) it.pts[1] = [q[0], q[1], it.pts[1][2]]; it.pts[i] = q; after('marks'); } return;
  }
  hover = ['area', 'arrow', 'vert', 'text', 'scatter'].includes(tool) ? locate(x, y) : null; overlay();
}
function overlay() {
  const o = $('#over'); if (!S || !R.cam) return; o.replaceChildren(); o.dataset.tool = tool;
  const s = (t, a) => { const n = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a) n.setAttribute(k, a[k]); o.append(n); return n; };
  if (draft) { const p = [...draft.pts, ...(hover ? [hover] : [])].map(v => R.project(v)); s(tool === 'area' ? 'polygon' : 'polyline', { points: p.map(q => q.join()).join(' '), class: 'draft' }); p.forEach(q => s('circle', { cx: q[0], cy: q[1], r: 4, class: 'dot' })); }
  else if (hover && tool !== 'select') { const q = R.project(hover); s('circle', { cx: q[0], cy: q[1], r: 4, class: 'dot' }); }
  const it = sel && item(sel); if (it) it.pts.forEach((p, i) => { const q = R.project(R.toLocal(p)); s('circle', { cx: q[0], cy: q[1], r: 7, class: 'grip', 'data-i': i }); });
}

// ---------- legend (same data on screen and in the exported picture)
function legendRows() {
  const sc = scheme(), used = new Set([...sc.items.map(i => i.type), ...Object.values(sc.paint).map(p => p.t)]);
  return S.style.legend ? [...S.fillTypes.filter(t => used.has(t.id) && !t.hide).map(t => ({ t })), ...S.arrowTypes.filter(t => used.has(t.id) && !t.hide).map(t => ({ t, line: true }))] : [];
}
function drawLegend(c, W, H, rows) {
  const k = H / 700, x = W - 22 * k; let y = H - (rows.length * 25 + 8) * k; c.direction = 'rtl'; c.textAlign = 'right'; c.textBaseline = 'middle'; c.font = `${15 * k}px "Segoe UI",Arial,sans-serif`;
  // A pale card keeps the names readable over a busy city.
  if (rows.length) { const w = Math.max(...rows.map(r => c.measureText(r.t.name).width)) + 62 * k; c.fillStyle = '#ffffffe0'; c.fillRect(x - w + 11 * k, y - 19 * k, w, (rows.length * 25 + 13) * k); }
  for (const { t, line } of rows) {
    c.fillStyle = c.strokeStyle = t.color;
    if (!line) c.fillRect(x - 30 * k, y - 7 * k, 30 * k, 14 * k);
    else { const w = Math.max(2, Math.min(6, t.width * 2)) * k; c.lineWidth = w; c.lineCap = t.dash === 'dotted' ? 'round' : 'butt'; c.setLineDash(t.dash === 'dashed' ? [w * 2, w * 1.2] : t.dash === 'dotted' ? [.01, w * 1.8] : []); c.beginPath(); c.moveTo(x - 30 * k, y); c.lineTo(x, y); c.stroke(); c.setLineDash([]); }
    c.fillStyle = '#23292e'; c.fillText(t.name, x - 40 * k, y); y += 25 * k;
  }
}
function legend() { if (!S || !R.W) return; const c = $('#legend'), d = Math.min(devicePixelRatio || 1, 2); c.width = R.W * d; c.height = R.H * d; drawLegend(c.getContext('2d'), c.width, c.height, legendRows()); }

// ---------- export
let exportGo = null;
const frame = () => new Promise(r => setTimeout(r, 0));
const ask = (n, ...a) => new Promise(r => su[n](...a, { onCompleted: r }));
async function render(width) {
  R.resize(R.W, R.H, width / R.W); R.max = R.samples;
  while (R.step()) if (R.n % 4 === 0) await frame();
  const c = el('canvas', { width: R.cv.width, height: R.cv.height }), x = c.getContext('2d'); x.drawImage(R.cv, 0, 0); drawLegend(x, c.width, c.height, legendRows()); return c.toDataURL('image/png').split(',')[1];
}
async function exportPng(multi) {
  if (exporting || !S) return; exporting = true; draft = null; overlay();
  const was = S.cur, W = +$('#size').value, sent = [];
  try {
    const ok = su ? await new Promise(r => { exportGo = r; call('export_begin', scheme().name, multi); }) : true; if (!ok) return note('הייצוא בוטל');
    for (let i = 0; i < S.schemes.length; i++) {
      if (!multi && i !== was) continue; S.cur = i; busy(`מייצא: ${scheme().name}`); await frame(); R.buildBase(S); R.buildMarks(S);
      const png = await render(W), name = `${String(i + 1).padStart(2, '0')} ${scheme().name}`; sent.push(png);
      if (su) { await ask('export_file', name); for (let k = 0; k < png.length; k += 1e6) await ask('export_chunk', png.slice(k, k + 1e6)); await ask('export_write'); }
    }
    if (su && multi) call('export_done'); if (exporting) note(sent.length > 1 ? `יוצאו ${sent.length} תמונות` : 'התמונה יוצאה');
  } catch (e) { note('הייצוא נכשל: ' + e.message, true); } finally { exportGo = null; exporting = false; S.cur = was; busy(''); fit(); all(); }
  return sent;
}

// ---------- start
function start() {
  try { R = new Renderer($('#gl')); } catch (e) { busy('לא ניתן להפעיל תצוגת תלת־ממד (WebGL). כדאי לעדכן את מנהל ההתקן של כרטיס המסך.'); return; }
  $('#tools').append(...Object.entries(TOOLS).map(([k, t]) => el('button', { textContent: t[0], 'data-t': k, onclick: () => setTool(k) })));
  const o = $('#over'); o.addEventListener('pointerdown', down); o.addEventListener('pointermove', move); o.addEventListener('pointerup', () => { drag = null; }); o.addEventListener('pointerleave', () => { hover = null; overlay(); });
  o.addEventListener('dblclick', () => finish()); o.addEventListener('contextmenu', e => { e.preventDefault(); finish(); });
  addEventListener('keydown', e => {
    if (!S || exporting) return; if ((e.ctrlKey || e.metaKey) && e.code === 'KeyZ' && e.target.type !== 'text') { e.preventDefault(); return undo(); }
    if (/^(INPUT|SELECT)$/.test(e.target.tagName) && e.target.type === 'text') return;
    if (e.key === 'Enter' && draft) { e.preventDefault(); finish(); } else if (e.key === 'Escape') { draft = null; sel = null; overlay(); panel(); } else if (e.key === 'Delete' || e.key === 'Backspace') remove();
  });
  $('#undo').onclick = undo; $('#view').onclick = () => call('refresh_view');
  $('#refresh').onclick = () => { busy('קורא את המודל…'); setTimeout(() => call('refresh'), 60); };
  $('#one').onclick = () => exportPng(false); $('#many').onclick = () => exportPng(true);
  new ResizeObserver(fit).observe($('#stage'));
  (function loop() { if (S && !exporting) do R.step(); while (R.n % 3 && R.n < R.max); // whole sun + sky rounds, so the picture never flickers
    requestAnimationFrame(loop); })();
  busy('קורא את המודל…'); setTimeout(() => call('ready'), 60);
}
window.AXO.debug = { get S() { return S; }, get R() { return R; }, exportPng, get model() { return model; } };
start();
