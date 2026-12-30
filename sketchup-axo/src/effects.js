// The library: what each kind of layer can do. An effect is chosen for a layer of a step, or for one thing inside it.
export const EFFECTS = {
  vol: { rise: 'עולה מהקרקע', cards: 'קומות נערמות כמו קלפים', blocks: 'נבנה מחלקים', popcorn: 'פופקורן', floors: 'קומה אחר קומה', stretch: 'נמתח לגובה', drop: 'נוחת מלמעלה', pop: 'קופץ למקום', slide: 'מחליק מהצד', draw: 'משורטט ומתמלא', fade: 'הופעה הדרגתית' },
  size: { smooth: 'שינוי רציף', spring: 'קפיצי', floors: 'במדרגות' },
  paint: { up: 'מלמטה למעלה', down: 'מלמעלה למטה', side: 'מצד לצד', center: 'מהאמצע החוצה', scan: 'סריקת אור', fade: 'התחלפות הדרגתית' },
  cut: { smooth: 'נכנס ברכות', steady: 'נכנס בקצב אחיד' },
  area: { spread: 'נפרש מהמרכז', popcorn: 'פופקורן', pop: 'קופץ למקום', drop: 'נוחת מלמעלה', fade: 'הופעה הדרגתית' },
  arrow: { draw: 'מצטייר לאורך הקו', flow: 'זורם כל הזמן', popcorn: 'פופקורן', pop: 'גדל מהאמצע', drop: 'נוחת מלמעלה', fade: 'הופעה הדרגתית' },
  plant: { pop: 'צצים בזה אחר זה', popcorn: 'פופקורן', grow: 'צומחים יחד', drop: 'נוחתים מלמעלה', fade: 'הופעה הדרגתית' },
  man: { walk: 'הולכים', stand: 'עומדים במקום', popcorn: 'פופקורן', pop: 'צצים בזה אחר זה', drop: 'נוחתים מלמעלה', fade: 'הופעה הדרגתית' },
  car: { drive: 'נוסעות', stand: 'עומדות במקום', popcorn: 'פופקורן', pop: 'צצות בזו אחר זו', drop: 'נוחתות מלמעלה', fade: 'הופעה הדרגתית' },
  sign: { pop: 'קופץ למקום', tip: 'קם מהמשטח', letters: 'אותיות עולות בזו אחר זו', type: 'כתיבה אות אחר אות', count: 'מספר שרץ', popcorn: 'פופקורן', drop: 'נוחת מלמעלה', slide: 'מחליק מהצד', fade: 'הופעה הדרגתית' },
  out: { sink: 'שוקע', unstack: 'מתפרק קומה קומה', shrink: 'מתכווץ', fly: 'עף למעלה', fade: 'נעלם בהדרגה' },
  line: { close: 'נסגר סביב', both: 'משני הצדדים', up: 'מלמטה למעלה', fade: 'הופעה הדרגתית', run: 'רץ מסביב ונעלם', flash: 'מהבהב ונשאר' },
  focus: { pale: 'הסביבה דוהה', dark: 'הסביבה מחשיכה', spot: 'זרקור' },
  explode: { lift: 'הקומות נפרדות לגובה', drawer: 'הקומות נשלפות לצדדים' },
  waves: { radar: 'גלים חוזרים', grow: 'עיגול שנפתח' },
  sun: { smooth: 'יום רציף', steps: 'שעה אחר שעה' },
  cam: { smooth: 'התקרבות רכה', steady: 'התקרבות אחידה' },
  turn: { smooth: 'תנועה רכה', steady: 'תנועה אחידה', cut: 'חיתוך' },
};
// Ready-made styles for the whole film; a layer that was given an effect of its own keeps it.
export const FILMS = {
  build: ['בנייה', { vol: 'rise', size: 'smooth', paint: 'up', area: 'spread', arrow: 'draw', plant: 'pop', man: 'walk', car: 'drive', sign: 'pop', out: 'sink', line: 'close' }],
  draw: ['שרטוט', { vol: 'draw', size: 'smooth', paint: 'side', area: 'spread', arrow: 'draw', plant: 'grow', man: 'walk', car: 'drive', sign: 'fade', out: 'fade', line: 'both' }],
  land: ['נחיתה', { vol: 'drop', size: 'spring', paint: 'down', area: 'drop', arrow: 'drop', plant: 'drop', man: 'walk', car: 'drive', sign: 'drop', out: 'fly', line: 'close' }],
  stack: ['ערימה', { vol: 'cards', size: 'floors', paint: 'up', area: 'popcorn', arrow: 'draw', plant: 'popcorn', man: 'walk', car: 'drive', sign: 'popcorn', out: 'unstack', line: 'close' }],
  calm: ['רגוע', { vol: 'fade', size: 'smooth', paint: 'fade', area: 'fade', arrow: 'fade', plant: 'fade', man: 'stand', car: 'stand', sign: 'fade', out: 'fade', line: 'fade' }],
};
// The effect of a layer `k`, or of one thing `id` in it.
export function effectOf(state, step, k, id) {
  const fx = (state.schemes[step].vid || {}).fx || {}, ok = v => v && EFFECTS[k][v], own = id !== undefined && fx[k + '/' + id];
  if (k === 'sign' && !ok(own) && !ok(fx[k]) && ['build', undefined].includes((state.video || {}).style) && state.schemes[step].items.some(i => i.id === id && i.up && !i.stand)) return 'tip'; // a text with a body gets up
  return ok(own) ? own : ok(fx[k]) ? fx[k] : (FILMS[(state.video || {}).style] || FILMS.build)[1][k] || Object.keys(EFFECTS[k])[0];
}

// ---------- the little moving samples: a block (or whatever the layer holds) drawn with plain lines
const clamp = x => Math.min(1, Math.max(0, x)), ease = x => { x = clamp(x); return x * x * (3 - 2 * x); }, back = x => { x = clamp(x); return x <= 0 ? 0 : 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2; };
export const land = x => { x = clamp(x); if (x < .62) return (x / .62) ** 2; const u = (x - .62) / .38; return 1 - .012 * Math.sin(Math.PI * Math.min(1, u * 1.5)) * (u < .667 ? 1 : 0); };
// Popcorn: a kernel on the ground bursts, jumps, lands with a small squash and one more little hop. [width, height, jump], all 1, 1, 0 in the end.
export const corn = x => { x = clamp(x); if (x >= 1) return [1, 1, 0]; if (x < .16) { const k = .22 * ease(x / .16); return [k * 1.15, k * .8, 0]; } if (x < .6) { const u = (x - .16) / .44, k = .22 + .78 * ease(u * 1.5); return [k * (1 - .08 * Math.sin(Math.PI * u)), k * (1 + .14 * Math.sin(Math.PI * u)), 4 * u * (1 - u)]; } if (x < .78) { const s = Math.sin(Math.PI * (x - .6) / .18); return [1 + .13 * s, 1 - .24 * s, 0]; } const w = (x - .78) / .22; return [1 - .02 * Math.sin(Math.PI * w), 1 + .04 * Math.sin(Math.PI * w), .5 * w * (1 - w)]; };
const INK = '#1f2a33', RED = '#d2512c', PALE = '#f1ede7';
export function sample(cv, k, fx, t) {
  const c = cv.getContext('2d'), W = cv.width, H = cv.height, s = H / 60; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); c.setTransform(s, 0, 0, s, W / 2, 0); c.lineJoin = c.lineCap = 'round';
  const poly = (p, f, o = INK, w = 1.1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q))); c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (o) { c.strokeStyle = o; c.lineWidth = w; c.stroke(); } };
  const iso = (x, y, z) => [(x - y) * .87, 47 + (x + y) * .5 - z], ground = () => poly([iso(-17, -17, 0), iso(17, -17, 0), iso(17, 17, 0), iso(-17, 17, 0)], '#e3e7ea', null);
  const block = (r, h, z = 0, f = [PALE, '#d9d4cd', '#c3beb7'], o = INK) => { if (h <= .2 || r <= .2) return; poly([iso(-r, r, z), iso(r, r, z), iso(r, r, z + h), iso(-r, r, z + h)], f[1], o); poly([iso(r, r, z), iso(r, -r, z), iso(r, -r, z + h), iso(r, r, z + h)], f[2], o); poly([iso(-r, -r, z + h), iso(r, -r, z + h), iso(r, r, z + h), iso(-r, r, z + h)], f[0], o); };
  const red = ['#e2714f', RED, '#a83f21'], p = clamp(t), e = ease(p), b = back(p), d = (1 - land(p)) * 60; ground();
  if (k === 'vol' || k === 'out') {
    const q = k === 'out' ? 1 - p : p, f = { sink: 'rise', shrink: 'pop', fly: 'drop', unstack: 'cards' }[fx] || fx;
    if (f === 'rise' || f === 'stretch') { block(11, 26 * ease(q)); if (f === 'stretch' && q > .1) for (const n of [1, 2]) { const z = 26 * ease(q) * n / 3; c.beginPath(); c.moveTo(...iso(-11, 11, z)); c.lineTo(...iso(11, 11, z)); c.lineTo(...iso(11, -11, z)); c.stroke(); } }
    if (f === 'floors') { const n = Math.min(4, q * 4.6); for (let i = 0; i < 4; i++) { const h = ease(n - i); if (h > 0) block(11, 6.5 * h, i * 6.5); } }
    if (f === 'drop') block(11, 26, k === 'out' ? ease(p) * 60 : d); if (f === 'pop') { const z = k === 'out' ? ease(q) : b; block(11 * z, 26 * z); } if (f === 'slide' || f === 'fade') { c.globalAlpha = ease(q); c.translate(f === 'slide' ? (1 - ease(q)) * 26 : 0, 0); block(11, 26); }
    if (f === 'popcorn') { const [a, h, y] = corn(q); block(11 * a, 26 * h, y * 13); }
    if (f === 'cards') for (let i = 0; i < 6; i++) { const w = clamp((q - i / 5 * .55) / .45), z = (1 - w) ** 3; if (w <= 0) continue; c.save(); c.translate((i % 2 ? 1 : -1) * z * 9, 0); block(11, 4.4, i * 4.4 + z * 30); c.restore(); }
    if (f === 'blocks') { const cube = (x, y, z) => { c.save(); c.translate((x - y) * .87, (x + y) * .5); block(5.5, 8.7, z); c.restore(); }; [0, 1, 2].forEach(l => [[-5.5, -5.5], [5.5, -5.5], [-5.5, 5.5], [5.5, 5.5]].forEach(([x, y], n) => { const w = clamp((q - (l * 4 + n) / 11 * .7) / .3); if (w > 0) { c.globalAlpha = Math.min(1, w * 2.5); cube(x, y, l * 8.7 + (1 - w) ** 3 * 8); c.globalAlpha = 1; } })); }
    if (f === 'draw') { const L = [[[-11, 11, 0], [11, 11, 0]], [[11, 11, 0], [11, -11, 0]], [[-11, 11, 0], [-11, 11, 26]], [[11, 11, 0], [11, 11, 26]], [[11, -11, 0], [11, -11, 26]], [[-11, 11, 26], [11, 11, 26]], [[11, 11, 26], [11, -11, 26]], [[-11, 11, 26], [-11, -11, 26]], [[-11, -11, 26], [11, -11, 26]]], pen = q >= 1 ? 9 : q * 1.5, g = p => .7 * p[2] / 26 + .3 * ((p[0] - p[1]) / 44 + .5), low = iso(11, 11, 0)[1], top = iso(-11, -11, 26)[1], up = clamp(pen - .38); if (up > 0) { c.save(); c.beginPath(); c.rect(-200, low - (low - top) * up, 400, 200); c.clip(); block(11, 26, 0, undefined, null); c.restore(); } c.strokeStyle = INK; c.lineWidth = 1.1; for (let [x, y] of L) { let a = g(x), b = g(y); if (a > b) { [x, y] = [y, x]; [a, b] = [b, a]; } if (a >= pen) continue; const k = b > pen ? (pen - a) / (b - a) : 1; c.beginPath(); c.moveTo(...iso(...x)); c.lineTo(...iso(...x.map((n, i) => n + (y[i] - n) * k))); c.stroke(); } }
  } else if (k === 'size') { const v = fx === 'spring' ? back(p) : fx === 'floors' ? Math.floor(p * 4) / 4 + ease((p * 4) % 1) / 4 : e; block(11, 10 + 18 * v); }
  else if (k === 'paint') {
    block(11, 26); c.save(); c.beginPath(); const x = 20; if (fx === 'up' || fx === 'scan') c.rect(-x, 60 - 52 * p, 2 * x, 60); if (fx === 'down') c.rect(-x, 6, 2 * x, 54 * p); if (fx === 'side') c.rect(-x, 0, 2 * x * p, 60); if (fx === 'center') c.rect(-x * p, 0, 2 * x * p, 60); if (fx === 'fade') { c.globalAlpha = e; c.rect(-x, 0, 2 * x, 60); } c.clip(); block(11, 26, 0, red); c.restore(); if (fx === 'scan' && p < 1) { c.globalAlpha = .9; c.shadowColor = '#7fd0ff'; c.shadowBlur = 8; c.fillStyle = '#fff'; c.fillRect(-11, 59 - 52 * p, 22, 2.4); }
  } else if (k === 'cut') {
    const v = 11 - 14 * (fx === 'steady' ? p : e), f = [PALE, '#d9d4cd', '#c3beb7']; poly([iso(-11, v, 0), iso(11, v, 0), iso(11, v, 26), iso(-11, v, 26)], v >= 11 ? f[1] : '#3d464e'); poly([iso(11, v, 0), iso(11, -11, 0), iso(11, -11, 26), iso(11, v, 26)], f[2]); poly([iso(-11, -11, 26), iso(11, -11, 26), iso(11, v, 26), iso(-11, v, 26)], f[0]);
  } else if (k === 'line') {
    block(11, 26); const P = [iso(11, 11, 0), iso(-11, 11, 0), iso(-11, 11, 26), iso(-11, -11, 26), iso(11, -11, 26), iso(11, -11, 0), iso(11, 11, 0)], path = (l, v) => { let n = l.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - l[i][0], q[1] - l[i][1]), 0) * v; if (n <= 0) return; c.beginPath(); c.moveTo(...l[0]); for (let i = 1; i < l.length && n > 0; i++) { const g = Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]), m = Math.min(1, n / g); c.lineTo(l[i - 1][0] + (l[i][0] - l[i - 1][0]) * m, l[i - 1][1] + (l[i][1] - l[i - 1][1]) * m); n -= g; } c.stroke(); };
    c.strokeStyle = '#111'; c.lineWidth = 3; if (fx === 'close') path(P, e); if (fx === 'both') { path(P.slice(0, 4), e); path([...P].reverse().slice(0, 4), e); } if (fx === 'flash') { c.globalAlpha = p >= 1 ? 1 : .5 - .5 * Math.cos(p * 5 * Math.PI); path(P, 1); } if (fx === 'run' && p < 1) { const n = P.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - P[i][0], q[1] - P[i][1]), 0); c.setLineDash([n * .3, n * 3]); c.lineDashOffset = -(e * 1.3 - .3) * n; path(P, 1); c.setLineDash([]); } if (fx === 'up') { c.beginPath(); c.rect(-20, 60 - 56 * e, 40, 60); c.clip(); path(P, 1); } if (fx === 'fade') { c.globalAlpha = e; path(P, 1); }
  } else if (k === 'focus') {
    block(9, 22); const D = fx === 'dark' ? '#10161c' : '#ffffff'; c.save(); c.globalAlpha = .75 * Math.min(1, e * 1.6); c.fillStyle = D; c.beginPath(); c.rect(-40, 0, 80, 60); if (fx === 'spot') c.arc(0, 36, 17, 0, 7, true); c.fill(); c.restore(); if (fx !== 'spot') block(9, 22, 0, red);
  } else if (k === 'explode') {
    const o = Math.sin(Math.PI * Math.min(1, p * 1.05)) ** .6 || 0; for (let i = 0; i < 4; i++) { c.save(); if (fx === 'drawer') c.translate((i % 2 ? 1 : -1) * o * 11, 0); block(10, 5.4, i * 5.4 + (fx === 'lift' ? i * o * 5 : 0), i % 2 ? red : undefined); c.restore(); }
  } else if (k === 'waves') {
    c.strokeStyle = c.fillStyle = '#2f7f9e'; c.lineWidth = 1.6; const ring = (r, a) => { c.globalAlpha = a; c.beginPath(); c.ellipse(0, 42, r, r * .57, 0, 0, 7); c.stroke(); }; if (fx === 'radar') for (let i = 0; i < 3; i++) { const v = (p * 1.4 + i / 3) % 1; ring(v * 32, 1 - v); } else { c.globalAlpha = .22; c.beginPath(); c.ellipse(0, 42, 30 * e, 17 * e, 0, 0, 7); c.fill(); ring(30 * e, 1); } c.globalAlpha = 1; c.beginPath(); c.arc(0, 42, 2.4, 0, 7); c.fill();
  } else if (k === 'sun') {
    const v = fx === 'steps' ? Math.floor(p * 5) / 5 + ease(((p * 5) % 1) * 2) / 5 : p, a = Math.PI * (.12 + .76 * v), X = Math.cos(a), Y = Math.sin(a), L = -X * 26 / Math.max(.35, Y); poly([iso(-9, 9, 0), iso(9, 9, 0), iso(9, -9, 0)].flatMap((q, i) => (i === 1 ? [q] : [q, [q[0] + L * .8, q[1] + 3]])).slice(0, 5), 'rgba(40,50,60,.28)', null); block(9, 18); c.strokeStyle = '#c9ced3'; c.lineWidth = 1; c.beginPath(); c.arc(0, 42, 36, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.fillStyle = '#f0a92e'; c.beginPath(); c.arc(X * 36, 42 - Y * 36, 4.6, 0, 7); c.fill();
  } else if (k === 'cam') {
    const z = 1 + .8 * (fx === 'steady' ? p : e); c.translate(0, 34); c.scale(z, z); c.translate(0, -34); for (const [x, y, h] of [[-26, -6, 12], [24, -8, 9], [0, 0, 20], [-20, 14, 8]]) { c.save(); c.translate(x, y); block(6, h, 0, h === 20 ? red : undefined); c.restore(); }
  } else if (k === 'turn') { // the same block, seen from further and further around
    const a = (fx === 'cut' ? (p < .5 ? 0 : 1) : fx === 'steady' ? p : e) * 1.1 - .3, at = (x, y, z) => { const X = x * Math.cos(a) - y * Math.sin(a), Y = x * Math.sin(a) + y * Math.cos(a); return [(X - Y) * .87, 47 + (X + Y) * .5 - z]; }, box = (x0, y0, x1, y1, h, f) => { const q = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; q.map((u, i) => [u, q[(i + 1) % 4]]).filter(([u, v]) => { const A = at(...u, 0), B = at(...v, 0); return B[0] < A[0]; }).forEach(([u, v], i) => poly([at(...u, 0), at(...v, 0), at(...v, h), at(...u, h)], f[1 + i % 2])); poly(q.map(u => at(...u, h)), f[0]); }, pale = [PALE, '#d9d4cd', '#c3beb7'];
    [[[-15, -15, -5, -5, 9], pale], [[-7, -7, 7, 7, 22], red], [[9, 7, 16, 15, 7], pale]].sort((m, n) => at((m[0][0] + m[0][2]) / 2, (m[0][1] + m[0][3]) / 2, 0)[1] - at((n[0][0] + n[0][2]) / 2, (n[0][1] + n[0][3]) / 2, 0)[1]).forEach(([q, f]) => box(...q, f));
  } else if (k === 'car') {
    const go = fx === 'drive', road = [[-34, 22], [34, 56], [34, 44], [-34, 10]].map(([x, y]) => [x, y + 4]); poly(road, '#c9ced3', null); [[-12, 1], [10, -1]].forEach(([o, d], i) => {
      const u = fx === 'pop' || fx === 'popcorn' || fx === 'drop' ? (p - i * .25) / .7 : p, [a, h, y] = fx === 'popcorn' ? corn(u) : fx === 'pop' ? [back(u), back(u), 0] : [1, 1, 0]; if (a <= 0 || (fx === 'drop' && u <= 0)) return; c.save(); if (fx === 'fade') c.globalAlpha = ease(p); const x = o + (go ? d * (p - .5) * 26 : 0); c.translate(x, 37 + x * .5 + d * 3.4 - y * 12 - (fx === 'drop' ? (1 - land(u)) * 60 : 0)); c.scale(a, h);
      const K = (x0, y0, w, l, t, col) => { const q = (x, y, z) => [(x - y) * .87, (x + y) * .5 - z]; poly([q(x0, y0 + l, 0), q(x0 + w, y0 + l, 0), q(x0 + w, y0 + l, t), q(x0, y0 + l, t)].map(v => [v[0], v[1] - (col[3] || 0)]), col[1], null); poly([q(x0 + w, y0 + l, 0), q(x0 + w, y0, 0), q(x0 + w, y0, t), q(x0 + w, y0 + l, t)].map(v => [v[0], v[1] - (col[3] || 0)]), col[2], null); poly([q(x0, y0, t), q(x0 + w, y0, t), q(x0 + w, y0 + l, t), q(x0, y0 + l, t)].map(v => [v[0], v[1] - (col[3] || 0)]), col[0], null); }; const Q = i ? ['#4aa0c0', '#2f7f9e', '#235f77'] : red; K(-8, -3, 16, 6, 3.4, Q); K(-4.5, -2.6, 8, 5.2, 2.8, ['#eef1f3', '#55606a', '#3a444c', 3.4]); c.restore();
    });
  } else if (k === 'sign' && (fx === 'tip' || fx === 'letters')) {
    c.font = '700 17px Arial,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; [...'ABC'].forEach((t, i) => { const q = fx === 'tip' ? p : clamp((p - i * .3) / .4), h = fx === 'tip' ? Math.max(.12, Math.sin(q * Math.PI / 2)) : back(q); if (h <= 0) return; for (const n of [3, 2, 1, 0]) { c.save(); c.translate((i - 1) * 14 - n * .8, 50 + (i - 1) * 6 - n * .5); c.transform(1, .43, 0, h, 0, 0); c.fillStyle = n ? '#55606a' : INK; c.fillText(t, 0, 0); c.restore(); } });
  } else if (k === 'sign' && (fx === 'type' || fx === 'count')) {
    c.fillStyle = INK; c.font = '700 15px Arial,sans-serif'; c.textBaseline = 'middle'; if (fx === 'count') { c.textAlign = 'center'; c.fillText(Math.round(12400 * e).toLocaleString('en'), 0, 34); } else { const t = 'רחוב', n = Math.ceil(p * t.length); c.direction = 'rtl'; c.textAlign = 'right'; c.fillText(t.slice(0, n), 18, 34); if (p < 1) c.fillRect(17 - c.measureText(t.slice(0, n)).width, 26, 1.4, 15); }
  } else if (k === 'man') {
    const walk = fx === 'walk'; [[-12, 1], [2, -1], [13, 1]].forEach(([o, d], i) => {
      const u = fx === 'pop' || fx === 'popcorn' || fx === 'drop' ? (p - i * .2) / .6 : p, [a, h, y] = fx === 'popcorn' ? corn(u) : fx === 'pop' ? [back(u), back(u), 0] : [1, 1, 0]; if (a <= 0 || (fx === 'drop' && u <= 0)) return; c.save(); if (fx === 'fade') c.globalAlpha = ease(p);
      c.translate(o + (walk ? d * (p - .5) * 13 : 0), 52 - (i % 2) * 7 - y * 12 - (fx === 'drop' ? (1 - land(u)) * 60 : 0)); c.scale(a * d, h); const s = walk ? Math.sin(p * 19 + i) * .55 : .08, limb = (y0, l, r, w) => { c.lineWidth = w; c.beginPath(); c.moveTo(0, y0); c.lineTo(Math.sin(r) * l, y0 + Math.cos(r) * l); c.stroke(); };
      c.strokeStyle = c.fillStyle = ['#2f7f9e', INK, RED][i]; limb(-12, 12, s, 2.6); limb(-12, 12, -s, 2.6); limb(-20, 9, -s, 1.8); limb(-20, 9, s, 1.8); limb(-20, 9, 0, 5); c.beginPath(); c.arc(0, -26, 3.3, 0, 7); c.fill(); c.restore();
    });
  } else {
    const all = k === 'plant' ? [-11, 0, 11] : [0]; if (fx === 'fade' || fx === 'slide') c.globalAlpha = e;
    all.forEach((o, i) => {
      const u = k === 'plant' && fx !== 'fade' && fx !== 'grow' ? (p - i * .25) / .5 : p, z = { fade: 1, slide: 1, drop: 1, draw: 1, flow: 1, grow: ease(u), spread: ease(u) }[fx] ?? back(u); const [sx, sy, hop] = fx === 'popcorn' ? corn(u) : [z, z, 0]; if (sx <= 0 || (fx === 'drop' && u <= 0)) return; c.save(); const [x, y] = iso(o, -o * .2, 0); c.translate(x + (fx === 'slide' ? (1 - e) * 24 : 0), y - (fx === 'drop' ? (1 - land(u)) * 60 : 0) - hop * 14); c.scale(sx, sy);
      if (k === 'plant') { c.strokeStyle = '#5d524a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -9); c.stroke(); c.fillStyle = '#5f8f86'; c.beginPath(); c.arc(0, -13, 5.6, 0, 7); c.fill(); }
      if (k === 'area') poly([[-20, 0], [-2, -10], [19, 0], [1, 10]], '#7fb069', null);
      if (k === 'sign') { c.strokeStyle = '#2f7f9e'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -16); c.stroke(); c.fillStyle = '#2f7f9e'; c.beginPath(); c.arc(0, -24, 9, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -24, 3.4, 0, 7); c.fill(); }
      if (k === 'arrow') { const v = fx === 'draw' ? Math.max(.05, e) : 1, run = fx === 'flow', X = -22 + 40 * v, Y = 10 - 20 * v; c.strokeStyle = c.fillStyle = RED; c.lineWidth = 5; c.lineCap = 'butt'; c.beginPath(); c.moveTo(-22, 10); c.lineTo(X - 5, Y + 2.5); c.stroke(); if (run) { c.strokeStyle = '#fff'; c.lineWidth = 3; c.setLineDash([6, 9]); c.lineDashOffset = -p * 45; c.beginPath(); c.moveTo(-22, 10); c.lineTo(X - 5, Y + 2.5); c.stroke(); c.setLineDash([]); } c.save(); c.translate(X, Y); c.rotate(-.464); c.beginPath(); c.moveTo(5, 0); c.lineTo(-6, -7); c.lineTo(-6, 7); c.fill(); c.restore(); }
      c.restore();
    });
  }
}
