// Stands in for SketchUp in the browser demo: a made-up city, mouse navigation,
// local saving and an export preview. The tool itself (app.js) is the plugin's, unchanged.
import './old.js';
import { defaults, STYLES } from './state.js';

const I = 39.3701, KEY = 'axo-demo-v1', $ = s => document.querySelector(s);
const rot = (x, y) => [x * .94 - y * .34, x * .34 + y * .94];
const b64 = a => { const u = new Uint8Array(a.buffer); let q = ''; for (let i = 0; i < u.length; i += 8192) q += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(q); };

const LAYERS = [['b', 'בניינים קיימים'], ['proj', 'הפרויקט'], ['pave', 'מדרכות'], ['roads', 'כבישים'], ['park', 'פארק']];
function city(changed) {
  let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647, defs = [], inst = [];
  // box: [x0, x1, y0, y1, top, bottom]; equal top and bottom make a flat face.
  const solid = (key, boxes, floors, extra = {}) => { // extra: `split` cuts the roof with needless lines, `stray` are lines that belong to nothing
    const P = [], F = [], E = [], fp = [], quad = q => { [0, 1, 2, 0, 2, 3].forEach(i => P.push(...q[i])); F.push(fp.length, fp.length); fp.push(key + ':' + fp.length); };
    for (const [x0, x1, y0, y1, h, z = .1] of boxes) {
      const c = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(q => rot(...q).map(v => v * I)), H = h * I, Z = z * I; if (extra.split) { const at = [x0, ...extra.split, x1].map(x => [rot(x, y0), rot(x, y1)].map(q => [...q.map(v => v * I), H])); for (let n = 0; n < at.length - 1; n++) { quad([at[n][0], at[n + 1][0], at[n + 1][1], at[n][1]]); if (n) E.push(...at[n][0], ...at[n][1]); } } else quad(c.map(q => [...q, H])); if (h - z < .2) continue;
      c.forEach((a, i) => { const d = c[(i + 1) % 4]; const L = [Z]; if (floors) for (let f = z + 3; f < h - 1; f += 3) L.push(f * I); L.push(H); for (let n = 0; n < L.length - 1; n++) quad([[...a, L[n]], [...d, L[n]], [...d, L[n + 1]], [...a, L[n + 1]]]); E.push(...(extra.split && i % 2 === 0 ? [x0, ...extra.split, x1].slice(1).flatMap((x, n) => [[x0, ...extra.split, x1][n], x].flatMap(v => [...rot(v, i ? y1 : y0).map(q => q * I), H])) : [...a, H, ...d, H]), ...L.slice(1).flatMap((h1, n) => [...a, L[n], ...a, h1]), ...a, Z, ...d, Z); for (const f of L.slice(1, -1)) E.push(...a, f, ...d, f); });
    }
    for (const [a, b] of extra.stray || []) E.push(...[a, b].flatMap(([x, y, z]) => [...rot(x, y), z].map(v => v * I)));
    defs.push({ o: [0, 0, 0], p: b64(new Float32Array(P)), f: b64(new Uint32Array(F)), fp, fc: fp.map(() => -1), e: b64(new Float32Array(E)), ep: Array.from({ length: E.length / 6 }, (_, i) => i) }); inst.push({ d: defs.length - 1, t: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], k: key, c: -1, l: [LAYERS.findIndex(q => key.startsWith(q[0]))] });
  };
  const X = [-330, -250, -175, -88, 0, 84, 175, 250, 330], Y = [-330, -265, -190, -120, -45, 30, 105, 170, 250, 330]; let k = 0;
  solid('roads', [[86, 104, -340, 340, .05], [-340, 340, -57, -44, .06], [-104, -90, -340, 340, .05]]);
  for (let i = 0; i < X.length - 1; i++) for (let j = 0; j < Y.length - 1; j++) {
    const x0 = X[i] + (X[i] === 84 ? 24 : 5), x1 = X[i + 1] - (X[i + 1] === -88 ? 18 : 4), y0 = Y[j] + (Y[j] === -45 ? 5 : 4), y1 = Y[j + 1] - (Y[j + 1] === -45 ? 16 : 4);
    if (!(i === 3 && j === 4)) solid(`pave${i}-${j}`, [[x0 - 1, x1 + 1, y0 - 1, y1 + 1, .1]]); // every block has its pavement, as a group
    if (i === 4 && j === 4) {
      solid('proj/plinth', [[8, 56, -38, -14, 6]], true); solid('proj/tower', [[10, 32, -36, -17, changed ? 60 : 45, 6]], true); solid('proj/mid', [[34, 54, -36, -17, changed ? 21 : 30, 6]], true);
      solid('proj/side', [[62, 80, -38, 4, 15]], true, { split: [66, 71.5, 74], stray: [[[60, -30, 15], [66, -24, 15]], [[78, -10, 15.02], [84, -4, 15.02]], [[70, -20, 15.02], [70.6, -20, 15.02]], [[70, -19, 15.02], [70.6, -19.300, 15.02]], [[68, -30, 15], [68, -30, 19]]] }); solid('proj/public', [[8, 40, 8, 24, 10]], true); solid('proj/yard', [[8, 60, -12, 6, .19]]); continue;
    }
    if (i === 3 && j === 4) { solid('park', [[x0, x1, y0, y1, .04]]); continue; }
    const base = 9 + r() * 10, dep = 11 + r() * 4;
    for (const [ax, bx, ay, by, along] of [[x0, x1, y0, y0 + dep, 0], [x0, x1, y1 - dep, y1, 0], [x0, x0 + dep, y0 + dep, y1 - dep, 1], [x1 - dep, x1, y0 + dep, y1 - dep, 1]]) {
      let a = along ? ay : ax; const e = along ? by : bx;
      while (e - a > 3) {
        const w = Math.min(e - a, 9 + r() * 11), h = base + r() * 7 - 2, q = r() * 3;
        if (r() > .06) { const B = along ? [ax + q * .4, bx - q, a, a + w, h] : [a, a + w, ay + q * .4, by - q, h], L = [B]; if (r() > .5) L.push([B[0] + 2.5, B[1] - 2.5, B[2] + 2.5, B[3] - 2.5, h + 2.8, h]); solid('b' + k++, L); }
        a += w;
      }
    }
    for (let q = 0; q < 2; q++) { const cx = x0 + dep + 5 + r() * Math.max(1, x1 - x0 - 2 * dep - 20), cy = y0 + dep + 4 + r() * Math.max(1, y1 - y0 - 2 * dep - 16); solid('b' + k++, [[cx, cx + 8, cy, cy + 8, 4 + r() * 4]]); }
  }
  return { v: 1, title: 'demo', names: { proj: 'הפרויקט', 'proj/plinth': 'מסד', 'proj/tower': 'המגדל', 'proj/mid': 'בניין אמצעי', 'proj/side': 'בניין צד', 'proj/public': 'מבנה ציבור', 'proj/yard': 'חצר', park: 'פארק', roads: 'כבישים' }, layers: LAYERS.map(q => q[1]), origin: [0, 0, 0], defs, inst };
}

// ---------- ready-made schemes, so there is something to judge at once
function startState() {
  const d = defaults(), g = (x, y, z = .06) => [...rot(x, y), z]; let n = 0; const id = () => 'd' + n++;
  const row = (a, b, o) => ({ id: id(), kind: 'scatter', what: 'tree', gap: 9, h: 8, color: '#5f8f86', pts: b ? [g(...a), g(...b)] : [g(...a)], ...o }), man = { what: 'man', gap: 5, h: 1.9, color: '#4d555c' };
  const text = (t, x) => ({ id: id(), kind: 'text', text: t, size: 2.6, color: '#ffffff', pts: [g(x, 10), g(x, 70)] });
  const context = () => [text('רחוב הרצל', 95), text('שדרות בן גוריון', -97), row([107, -110], [107, 170]), row([-86, -120], [-86, 170]), row([-70, -30], [-10, -30]), row([-72, -8], [-8, -8], { gap: 12 }), row([-68, 14], [-12, 14]), row([84.5, -100], [84.5, 150], man), row([-10, -42], [84, -42], man)];
  const arrow = (type, ...p) => ({ id: id(), kind: 'arrow', type, pts: p }), pin = (icon, color, p) => ({ id: id(), kind: 'pin', icon, color, pts: [p] });
  const road = { roads: { t: 'road' } }, S = (name, paint, items) => ({ id: id(), name, paint: { ...road, ...paint }, items: [...context(), ...items] });
  d.fillTypes.find(t => t.id === 'com').color = '#d2512c';
  d.schemes = [
    S('מצב קיים', { proj: { t: 'com' } }, []),
    S('פרוגרמה', { 'proj/plinth': { t: 'com' }, 'proj/tower': { t: 'res' }, 'proj/mid': { t: 'off' }, 'proj/side': { t: 'res' }, 'proj/public': { t: 'pub' } }, []),
    S('תנועה', {}, [arrow('car', g(95, -120), g(95, 5)), arrow('car', g(-60, -50.5), g(70, -50.5)), arrow('ped', g(-50, 0), g(0, -4), g(30, -3), g(59, 7), g(70, 28)), pin('person', '#2f7f9e', g(-28, -2)), pin('car', '#e2553d', g(95, -70)), row([95, -160], [95, 170], { what: 'car', gap: 22, h: 2.2, color: '#f4f5f6' })]),
    S('שטחים ירוקים', { park: { t: 'grn' }, 'proj/yard': { t: 'grn' }, 'f:proj/plinth:proj/plinth:0': { t: 'grn' }, 'f:proj/public:proj/public:0': { t: 'grn' }, 'f:proj/side:proj/side:0': { t: 'grn' } }, [row([14, -3], [54, -3]), pin('tree', '#5d9a5b', g(-40, 5))]),
  ];
  return d;
}
// Saved work survives an update of the page. Style values the user never touched follow the new presets.
function load() {
  let q; try { q = JSON.parse(localStorage.getItem(KEY)); } catch (e) { q = null; }
  if (!q || !q.state) return startState();
  const st = q.state.style, now = STYLES[st.preset] || {}; for (const k in now) if (st[k] === (q.preset || {})[k]) st[k] = now[k];
  return q.state;
}

// ---------- camera
const HOME = { az: -28, el: 43, h: 215, t: [18, 0, 0], persp: false }; let view = { ...HOME, t: [...HOME.t] }, changed = false, current;
function camera() {
  const a = view.az * Math.PI / 180, e = view.el * Math.PI / 180, dist = view.persp ? view.h / 2 / Math.tan(17.5 * Math.PI / 180) : 700, d = [-Math.sin(a) * Math.cos(e), -Math.cos(a) * Math.cos(e), Math.sin(e)];
  return { eye: view.t.map((v, i) => (v + d[i] * dist) * I), target: view.t.map(v => v * I), up: [0, 0, 1], persp: view.persp, fov: 35, height: view.h * I, w: 1500, h: 1000 };
}
const send = (kind, data) => { AXO.begin(kind); AXO.chunk(JSON.stringify(data)); AXO.end(); };
let queued = false; const moved = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; send('camera', camera()); }); } };

let shots = [], movie = false;
window.sketchup = {
  ready() { current = load(); send('scene', { ...city(changed), cam: camera(), state: JSON.stringify(current) }); },
  refresh() { changed = !changed; send('scene', { ...city(changed), cam: camera() }); },
  follow_view(json) { // the page turned to the angle of another view: keep turning from there
    const c = JSON.parse(json), d = c.eye.map((v, i) => (v - c.target[i]) / I), dist = Math.hypot(...d); view = { az: Math.atan2(-d[0], -d[1]) * 180 / Math.PI, el: Math.asin(d[2] / dist) * 180 / Math.PI, h: c.persp ? dist * 2 * Math.tan(17.5 * Math.PI / 180) : c.height / I, t: c.target.map(v => v / I), persp: !!c.persp };
    const b = $('#persp'); if (b) b.setAttribute('aria-pressed', view.persp);
  },
  refresh_view() { view = { ...HOME, t: [...HOME.t], persp: view.persp }; moved(); },
  save_state(json) { current = JSON.parse(json); try { localStorage.setItem(KEY, JSON.stringify({ state: current, preset: STYLES[current.style.preset] })); } catch (e) { /* private window */ } },
  export_begin(name, multi, ext) { shots = []; movie = ext === 'mp4'; setTimeout(() => AXO.exportReady(true), 0); },
  export_file(name, o) { shots.push([name, '']); setTimeout(o.onCompleted, 0); },
  export_chunk(s, o) { shots[shots.length - 1][1] += s; setTimeout(o.onCompleted, 0); },
  export_write(o) {
    $('#preview span').textContent = movie ? 'בתוסף הסרטון נשמר כקובץ MP4. כאן אפשר לצפות בו' : 'קליק ימני על תמונה שומר אותה';
    if (movie) { const v = document.createElement('video'), b = Uint8Array.from(atob(shots[0][1]), c => c.charCodeAt(0)); v.src = URL.createObjectURL(new Blob([b], { type: 'video/mp4' })); v.controls = v.loop = v.muted = v.autoplay = true; $('#shots').replaceChildren(v);
      if (self.claude && claude.use) claude.use('downloads').then(d => { if (!d || !v.isConnected) return; const s = document.createElement('button'); s.textContent = 'שמירת הקובץ'; s.onclick = () => d.save({ filename: `${shots[0][0]}.mp4`, data: new Blob([b], { type: 'video/mp4' }) }).then(() => { s.textContent = 'נשמר'; }, () => { s.textContent = 'לא נשמר, אפשר לנסות שוב'; }); v.after(s); });
      $('#preview').showModal(); setTimeout(o.onCompleted, 0); return; }
    setTimeout(o.onCompleted, 0); $('#shots').replaceChildren(...shots.map(([n, d]) => { const f = document.createElement('figure'), i = new Image(), c = document.createElement('figcaption'); i.src = 'data:image/png;base64,' + d; i.alt = c.textContent = n; f.append(i, c); return f; })); $('#preview').showModal(); },
  export_done() {},
};

addEventListener('DOMContentLoaded', () => {
  const button = (id, text, fn, before) => { const b = document.createElement('button'); b.id = id; b.textContent = text; b.onclick = fn; before.before(b); return b; };
  $('#view').textContent = 'איפוס זווית'; $('#view').title = ''; $('#refresh').textContent = 'הדמיית שינוי במודל'; $('#refresh').title = 'משנה את גובה המגדל והבניין שלידו, כמו עדכון מסקצ\'אפ';
  $('#one').textContent = 'תצוגת ייצוא'; $('#many').textContent = 'כל המבטים';
  const pers = button('persp', 'פרספקטיבה', () => { view.persp = !view.persp; pers.setAttribute('aria-pressed', view.persp); moved(); }, $('#refresh')); pers.setAttribute('aria-pressed', false);
  button('copy', 'העתקת הסגנון', async () => {
    const t = JSON.stringify({ style: AXO.debug.S.style, arrowTypes: AXO.debug.S.arrowTypes, fillTypes: AXO.debug.S.fillTypes });
    try { await navigator.clipboard.writeText(t); $('#note').textContent = 'הסגנון הועתק. אפשר להדביק אותו בצ\'אט'; } catch (e) { $('#styletext').value = t; $('#styledlg').showModal(); $('#styletext').select(); }
  }, $('#note'));
  button('restart', 'איפוס הדוגמה', () => { try { localStorage.removeItem(KEY); } catch (e) { /* nothing saved */ } view = { ...HOME, t: [...HOME.t] }; changed = false; pers.setAttribute('aria-pressed', false); send('scene', { ...city(false), cam: camera(), state: JSON.stringify(startState()) }); }, $('#note'));
  const tip = document.createElement('span'); tip.textContent = 'זווית: גרירה ימנית, Shift להזזה, גלגלת לזום'; $('#copy').before(tip);

  const o = $('#over'); let drag = null, turned = false;
  o.addEventListener('pointerdown', e => { if (e.button !== 2 && e.button !== 1) return; e.preventDefault(); drag = { x: e.clientX, y: e.clientY, pan: e.button === 1 || e.shiftKey }; turned = false; o.setPointerCapture(e.pointerId); });
  o.addEventListener('pointermove', e => {
    if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!turned && Math.hypot(dx, dy) < 4) return; turned = true; drag.x = e.clientX; drag.y = e.clientY;
    if (drag.pan) { const k = view.h / o.clientHeight, a = view.az * Math.PI / 180, v = dy * k / Math.sin(view.el * Math.PI / 180); view.t[0] += -dx * k * Math.cos(a) + v * Math.sin(a); view.t[1] += dx * k * Math.sin(a) + v * Math.cos(a); }
    else { view.az = (view.az + dx * .35) % 360; view.el = Math.min(88, Math.max(8, view.el + dy * .3)); }
    moved();
  });
  o.addEventListener('pointerup', () => { drag = null; });
  $('#frame').addEventListener('contextmenu', e => { if (turned) { e.preventDefault(); e.stopPropagation(); turned = false; } }, true);
  o.addEventListener('wheel', e => { e.preventDefault(); view.h = Math.min(700, Math.max(30, view.h * Math.exp(Math.sign(e.deltaY) * .1))); moved(); }, { passive: false });
});
