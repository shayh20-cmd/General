// Stands in for SketchUp in the browser demo: a made-up city, mouse navigation,
// local saving and an export preview. The tool itself (app.js) is the plugin's, unchanged.
import './old.js';
import { defaults, STYLES } from './state.js';

const I = 39.3701, KEY = 'axo-demo-v1', $ = s => document.querySelector(s);
const rot = (x, y) => [x * .94 - y * .34, x * .34 + y * .94];
const b64 = a => { const u = new Uint8Array(a.buffer); let q = ''; for (let i = 0; i < u.length; i += 8192) q += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(q); };

const LAYERS = [['b', 'בניינים קיימים'], ['proj', 'הפרויקט'], ['pave', 'מדרכות'], ['roads', 'כבישים'], ['park', 'פארק']];
function city(changed, alts) {
  // The materials the model would have in SketchUp. They show only when they are asked for.
  const MATERIALS = [['roads', 0x77736f], ['pave', 0xd9d4ca], ['park', 0xa8bd8a], ['proj/yard', 0xcfc6b4], ['proj/plinth', 0x8f7f6c], ['proj/tower', 0xc98f6a], ['proj/mid', 0xd8b48c], ['proj/side', 0xb9b2a6], ['proj/public', 0x9fb4bd]];
  let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647, defs = [], inst = [];
  // box: [x0, x1, y0, y1, top, bottom]; equal top and bottom make a flat face.
  const solid = (key, boxes, floors, extra = {}) => { // extra: `split` cuts the roof with needless lines, `stray` are lines that belong to nothing
    const P = [], F = [], E = [], fp = [], quad = q => { [0, 1, 2, 0, 2, 3].forEach(i => P.push(...q[i])); F.push(fp.length, fp.length); fp.push(key + ':' + fp.length); };
    for (const [x0, x1, y0, y1, h, z = .1] of boxes) {
      const c = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(q => rot(...q).map(v => v * I)), H = h * I, Z = z * I; if (extra.split) { const at = [x0, ...extra.split, x1].map(x => [rot(x, y0), rot(x, y1)].map(q => [...q.map(v => v * I), H])); for (let n = 0; n < at.length - 1; n++) { quad([at[n][0], at[n + 1][0], at[n + 1][1], at[n][1]]); if (n) E.push(...at[n][0], ...at[n][1]); } } else quad(c.map(q => [...q, H])); if (h - z < .2) continue;
      c.forEach((a, i) => { const d = c[(i + 1) % 4]; const L = [Z]; if (floors) for (let f = z + 3; f < h - 1; f += 3) L.push(f * I); L.push(H); for (let n = 0; n < L.length - 1; n++) quad([[...a, L[n]], [...d, L[n]], [...d, L[n + 1]], [...a, L[n + 1]]]); E.push(...(extra.split && i % 2 === 0 ? [x0, ...extra.split, x1].slice(1).flatMap((x, n) => [[x0, ...extra.split, x1][n], x].flatMap(v => [...rot(v, i ? y1 : y0).map(q => q * I), H])) : [...a, H, ...d, H]), ...L.slice(1).flatMap((h1, n) => [...a, L[n], ...a, h1]), ...a, Z, ...d, Z); for (const f of L.slice(1, -1)) E.push(...a, f, ...d, f); });
    }
    for (const [a, b] of extra.stray || []) E.push(...[a, b].flatMap(([x, y, z]) => [...rot(x, y), z].map(v => v * I)));
    defs.push({ o: [0, 0, 0], p: b64(new Float32Array(P)), f: b64(new Uint32Array(F)), fp, fc: fp.map(() => -1), fa: fp.map(() => 1), e: b64(new Float32Array(E)), ep: Array.from({ length: E.length / 6 }, (_, i) => i) }); inst.push({ d: defs.length - 1, t: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], k: key, c: extra.c ?? (MATERIALS.find(q => key.startsWith(q[0])) || [0, 0xe6dccb])[1], a: extra.a ?? 1, l: [LAYERS.findIndex(q => key.startsWith(q[0]))] });
  };
  // Ground with hills, up to 5 m, as a terrain made in SketchUp: many small faces with soft edges. A level way is left through the park.
  const terrain = (key, x0, x1, y0, y1, step, height) => {
    const nx = Math.round((x1 - x0) / step), ny = Math.round((y1 - y0) / step), at = (i, j) => { const x = x0 + (x1 - x0) * i / nx, y = y0 + (y1 - y0) * j / ny; return [...rot(x, y), .12 + height(x, y)].map(v => v * I); }, P = [], F = [], E = [], fp = [];
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (const t of [[[0, 0], [1, 0], [1, 1]], [[0, 0], [1, 1], [0, 1]]]) { for (const [a, b] of t) P.push(...at(i + a, j + b)); F.push(fp.length); fp.push(key + ':t' + fp.length); }
    for (let i = 0; i < nx; i++) for (const j of [0, ny]) E.push(...at(i, j), ...at(i + 1, j)); for (let j = 0; j < ny; j++) for (const i of [0, nx]) E.push(...at(i, j), ...at(i, j + 1));
    defs.push({ o: [0, 0, 0], p: b64(new Float32Array(P)), f: b64(new Uint32Array(F)), fp, fc: fp.map(() => -1), fa: fp.map(() => 1), e: b64(new Float32Array(E)), ep: Array.from({ length: E.length / 6 }, (_, i) => i) }); inst.push({ d: defs.length - 1, t: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], k: key, c: MATERIALS.find(q => key.startsWith(q[0]))[1], a: 1, l: [LAYERS.findIndex(q => key.startsWith(q[0]))] });
  };
  const smooth = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }, hill = (x, y, l) => l.reduce((s, [a, b, r, h]) => s + h * Math.exp(-((x - a) ** 2 + (y - b) ** 2) / (r * r)), 0);
  const level = new URLSearchParams(location.search).has('flat'); // the tests of other things draw on level ground
  const X = [-330, -250, -175, -88, 0, 84, 175, 250, 330], Y = [-330, -265, -190, -120, -45, 30, 105, 170, 250, 330]; let k = 0;
  solid('roads', [[86, 104, -340, 340, .05], [-340, 340, -57, -44, .06], [-104, -90, -340, 340, .05]]);
  for (let i = 0; i < X.length - 1; i++) for (let j = 0; j < Y.length - 1; j++) {
    const x0 = X[i] + (X[i] === 84 ? 24 : 5), x1 = X[i + 1] - (X[i + 1] === -88 ? 18 : 4), y0 = Y[j] + (Y[j] === -45 ? 5 : 4), y1 = Y[j + 1] - (Y[j + 1] === -45 ? 16 : 4);
    if (!(i === 3 && j === 4)) solid(`pave${i}-${j}`, [[x0 - 1, x1 + 1, y0 - 1, y1 + 1, .1]]); // every block has its pavement, as a group
    if (i === 4 && j === 4) {
      solid('proj/plinth', [[8, 56, -38, -14, 6]], true); solid('proj/tower', [[10, 32, -36, -17, changed ? 60 : 45, 6]], true); solid('proj/mid', [[34, 54, -36, -17, changed ? 21 : 30, 6]], true);
      solid('proj/side', [[62, 80, -38, 4, 15]], true, { split: [66, 71.5, 74], stray: [[[60, -30, 15], [66, -24, 15]], [[78, -10, 15.02], [84, -4, 15.02]], [[70, -20, 15.02], [70.6, -20, 15.02]], [[70, -19, 15.02], [70.6, -19.300, 15.02]], [[68, -30, 15], [68, -30, 19]]] }); solid('proj/public', [[8, 40, 8, 24, 10]], true); if (level) solid('proj/yard', [[8, 60, -12, 6, .19]]); else terrain('proj/yard', 8, 60, -12, 6, 1, (x, y) => hill(x, y, [[20, -8, 5, 2], [46, -8, 6, 2.6]]) * smooth(Math.min(x - 8, 60 - x, y + 12, 6 - y) / 4) * smooth((-4 - y) / 3)); solid('proj/glass', [[45, 58, 10, 23, 7]], true, { c: 0x9fc7d8, a: .4 }); continue;
    }
    if (i === 3 && j === 4) { if (level) solid('park', [[x0, x1, y0, y1, .04]]); else terrain('park', x0, x1, y0, y1, 2, (x, y) => Math.min(5, hill(x, y, [[-62, -25, 13, 5.1], [-33, -28, 10, 3], [-47, 16, 12, 4.2], [-20, 17, 9, 2.4]])) * smooth(Math.min(x - x0, x1 - x, y - y0, y1 - y) / 9) * smooth((Math.abs(y + 2) - 3) / 8)); continue; }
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
  if (alts) for (const [key, at, list] of [['altb', 430, [[8, 80, -38, 24, 1], [10, 24, -36, 20, 24, 1], [28, 78, -36, -20, 18, 1], [28, 78, 4, 20, 18, 1]]], ['altc', 560, [[8, 80, -38, 24, 1], [14, 34, -30, -10, 72, 1], [42, 62, -8, 12, 57, 1], [36, 78, -36, -22, 9, 1]]]]) list.forEach((b, i) => solid(`${key}/${i}`, [[b[0] + at, b[1] + at, ...b.slice(2)]], i > 0, { c: 0xe6dccb }));
  return { v: 1, title: 'עיר לדוגמה', alts: alts ? [{ k: 'alts', n: 'חלופות', o: [{ k: 'proj', n: 'הפרויקט', v: true }, { k: 'altb', n: 'חצר פתוחה', v: true }, { k: 'altc', n: 'שני מגדלים', v: true }] }] : [], names: { altb: 'חצר פתוחה', altc: 'שני מגדלים', proj: 'הפרויקט', 'proj/plinth': 'מסד', 'proj/tower': 'המגדל', 'proj/mid': 'בניין אמצעי', 'proj/side': 'בניין צד', 'proj/public': 'מבנה ציבור', 'proj/yard': 'חצר', 'proj/glass': 'ביתן זכוכית', park: 'פארק', roads: 'כבישים' }, layers: LAYERS.map(q => q[1]), origin: [0, 0, 0], defs, inst };
}

// ---------- ready-made schemes, so there is something to judge at once
function startState() {
  const d = defaults(), g = (x, y, z = .06) => [...rot(x, y), z]; let n = 0; const id = () => 'd' + n++;
  const row = (a, b, o) => ({ id: id(), seed: `${a}|${b}`, kind: 'scatter', what: 'tree', gap: 9, h: 8, color: '#8fa58a', pts: b ? [g(...a), g(...b)] : [g(...a)], ...o }), man = { what: 'man', gap: 5, h: 1.9, color: '#4d555c' };
  const text = (t, x) => ({ id: id(), kind: 'text', text: t, size: 2.6, color: '#4a4642', pts: [g(x, 10), g(x, 70)] });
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
  const old = q.presets || { [q.state.style.preset]: q.preset }; for (const st of [q.state.style, ...(q.state.styles || []).map(a => a.style), ...q.state.schemes.map(s => s.st).filter(Boolean)]) { const now = STYLES[st.preset] || {}; for (const k in now) if (st[k] === (old[st.preset] || {})[k]) st[k] = now[k]; }
  // So do the colours of the example itself, where they are still the first ones.
  const road = (q.state.fillTypes || []).find(t => t.id === 'road'); if (road && road.color === '#6b6967') { road.color = '#c4bfb7'; for (const s of q.state.schemes) for (const i of s.items) if (/^d\d+$/.test(i.id)) { if (i.kind === 'text' && i.color === '#ffffff') i.color = '#4a4642'; if (i.what === 'tree' && i.color === '#5f8f86') i.color = '#8fa58a'; } }
  return q.state;
}

// ---------- camera
function camera() {
  const a = -28 * Math.PI / 180, e = 43 * Math.PI / 180, t = [18, 0, 0], d = [-Math.sin(a) * Math.cos(e), -Math.cos(a) * Math.cos(e), Math.sin(e)];
  return { eye: t.map((v, i) => (v + d[i] * 700) * I), target: t.map(v => v * I), up: [0, 0, 1], persp: false, fov: 35, height: 215 * I, w: 1500, h: 1000 };
}
let changed = false, current;
const send = (kind, data) => { AXO.begin(kind); AXO.chunk(JSON.stringify(data)); AXO.end(); };

let shots = [], movie = false, words = false;
window.sketchup = {
  ready() { current = load(); send('scene', { ...city(changed), cam: camera(), state: JSON.stringify(current) }); },
  refresh() { changed = !changed; send('scene', { ...city(changed), cam: camera() }); },
  open_model() { AXO.debug.note('בתוסף הכפתור פותח בסקצ\'אפ בחירת קובץ SKP. בהדמיה יש רק את העיר לדוגמה'); },
  save_model() { AXO.debug.note('בהדמיה העבודה נשמרת לבד בדפדפן הזה. בתוסף הכפתור שומר את קובץ הסקצ\'אפ עם כל הסכימות'); },
  refresh_view() { send('camera', camera()); },
  save_state(json) { current = JSON.parse(json); try { localStorage.setItem(KEY, JSON.stringify({ state: current, presets: STYLES })); } catch (e) { /* private window */ } },
  export_begin(name, multi, ext) { shots = []; movie = ext === 'mp4'; words = ext === 'json'; setTimeout(() => AXO.exportReady(true), 0); },
  export_file(name, o) { shots.push([name, '']); setTimeout(o.onCompleted, 0); },
  export_chunk(s, o) { shots[shots.length - 1][1] += s; setTimeout(o.onCompleted, 0); },
  async export_write(o) {
    if (words) {
      const b = new Blob([Uint8Array.from(atob(shots[0][1]), c => c.charCodeAt(0))], { type: 'application/json' }), filename = shots[0][0] + '.json', d = self.claude && claude.use ? await claude.use('downloads') : null;
      if (d) { try { await d.save({ filename, data: b }); } catch (e) { setTimeout(() => AXO.debug.note('הקובץ לא נשמר', true), 50); } } else { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
      return o.onCompleted();
    }
    $('#preview span').textContent = movie ? 'בתוסף הסרטון נשמר כקובץ MP4. כאן אפשר לצפות בו' : 'קליק ימני על תמונה שומר אותה';
    if (movie) { const v = document.createElement('video'), b = Uint8Array.from(atob(shots[0][1]), c => c.charCodeAt(0)); v.src = URL.createObjectURL(new Blob([b], { type: 'video/mp4' })); v.controls = v.loop = v.muted = v.autoplay = true; $('#shots').replaceChildren(v);
      if (self.claude && claude.use) claude.use('downloads').then(d => { if (!d || !v.isConnected) return; const s = document.createElement('button'); s.textContent = 'שמירת הקובץ'; s.onclick = () => d.save({ filename: `${shots[0][0]}.mp4`, data: new Blob([b], { type: 'video/mp4' }) }).then(() => { s.textContent = 'נשמר'; }, () => { s.textContent = 'לא נשמר, אפשר לנסות שוב'; }); v.after(s); });
      $('#preview').showModal(); setTimeout(o.onCompleted, 0); return; }
    setTimeout(o.onCompleted, 0); $('#shots').replaceChildren(...shots.map(([n, d]) => { const f = document.createElement('figure'), i = new Image(), c = document.createElement('figcaption'); i.src = 'data:image/png;base64,' + d; i.alt = c.textContent = n; f.append(i, c); return f; })); $('#preview').showModal(); },
  export_done() {},
};

addEventListener('DOMContentLoaded', () => {
  const button = (id, text, fn, before) => { const b = document.createElement('button'); b.id = id; b.textContent = text; b.onclick = fn; before.before(b); return b; };
  $('#view').textContent = 'איפוס זווית'; $('#view').title = ''; $('#refresh').title = 'בהדמיה: משנה את גובה המגדל והבניין שלידו, כמו עדכון מסקצ\'אפ';
  button('copy', 'העתקת הסגנון', async () => {
    const t = JSON.stringify({ style: AXO.debug.S.style, arrowTypes: AXO.debug.S.arrowTypes, fillTypes: AXO.debug.S.fillTypes });
    try { await navigator.clipboard.writeText(t); $('#note').textContent = 'הסגנון הועתק. אפשר להדביק אותו בצ\'אט'; } catch (e) { $('#styletext').value = t; $('#styledlg').showModal(); $('#styletext').select(); }
  }, $('#tip'));
  button('alts', 'דוגמת חלופות', () => { send('scene', { ...city(changed, true), cam: camera() }); AXO.debug.whole(); AXO.debug.note('מימין לעיר עומדות עוד שתי תצורות של הפרויקט, כאילו כל השלוש בקבוצה "חלופות" ב־Outliner. הכלי "חלופות" פתוח בצד'); AXO.debug.setTool('alt'); }, $('#tip'));
  button('restart', 'איפוס הדוגמה', () => { try { localStorage.removeItem(KEY); } catch (e) { /* nothing saved */ } changed = false; send('scene', { ...city(false), cam: camera(), state: JSON.stringify(startState()) }); }, $('#tip'));
});
