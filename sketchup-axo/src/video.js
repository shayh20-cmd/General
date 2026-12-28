// The film screen: every view is a step, and the way from one to the next is animated by itself (anim.js).
import { prepare, setTime, timing, span, free, subject, syncRings, TRACKS } from './anim.js';
import { unitAt, looseBody, group } from './units.js';
import { EFFECTS, FILMS, effectOf, sample } from './effects.js';

const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12-7.500z"/></svg>', PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/></svg>';
const COLORS = { out: '#8a939a', vol: '#d2512c', size: '#a8553a', paint: '#e0a24f', area: '#7fb069', arrow: '#2f7f9e', plant: '#5f8f86', man: '#3f6f8f', sign: '#7b6a9b', line: '#1f2a33' };
const clock = t => { const s = Math.floor(t + 1e-6); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, secs = n => (Math.round(n * 10) / 10).toString();

export function createVideo(app) {
  const { el, row, range, seg, check, swatch, change, busy, note } = app, $ = s => document.querySelector(s);
  let on = false, clips = [], thumbs = [], sign = '', T = 0, playing = false, until = 0, last = 0, q = 12, slow = 0, seen = null, still = null, shown = -1, ui = null, pick = { k: '' }, over = null, drawn = 0; const unfolded = new Set(), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, CARET = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>';
  const S = () => app.state(), R = () => app.renderer(), opts = () => ({ arrow: true, color: '#d2232a', line: true, order: 'seq', ...S().video });
  const dur = i => (S().schemes[i].vid || {}).dur || 4, total = () => S().schemes.reduce((t, _, i) => t + dur(i), 0), start = i => S().schemes.slice(0, i).reduce((t, _, j) => t + dur(j), 0);
  // The step a moment belongs to, and how far into it.
  const where = t => { const n = S().schemes.length; let i = 0; while (i < n - 1 && t >= start(i + 1) - 1e-6) i++; return [i, Math.min(1, (t - start(i)) / dur(i))]; };
  const signature = () => JSON.stringify([S().schemes.map(s => [s.paint, s.items, s.hide]), S().style, S().fillTypes, S().arrowTypes, S().cut, S().icons.length, { ...opts(), style: 0, line: 0 }]);
  const vid = i => S().schemes[i].vid || (S().schemes[i].vid = {});
  function drop() { if (still && R()) R().mount(still); clips.forEach(c => free(R(), c)); clips = []; shown = -1; }
  function build() {
    drop(); const r = R(), subj = subject(r, S()); clips = S().schemes.map((_, i) => prepare(r, S(), i, subj));
    thumbs = clips.map((c, i) => { r.mount(c); setTime(r, S(), i, c, 1); for (let k = 0; k < 6; k++) r.step(true); r.present(); const t = el('canvas', { width: 300, height: 170 }), w = r.cv.width, h = r.cv.height, z = Math.min(w / 300, h / 170) * .8; t.getContext('2d').drawImage(r.cv, (w - 300 * z) / 2, (h - 170 * z) / 2, 300 * z, 170 * z, 0, 0, 300, 170); return t; });
    shown = -1; sign = signature(); // drawing gives the elements their order, so only now
  }
  function seek(t, keep) { T = Math.max(0, Math.min(total(), t)); if (!keep) pause(); place(); marks(); }
  function place() { const [i, f] = where(T), r = R(); if (i !== shown) { r.mount(clips[i]); if (aiming) r.setPick(); const first = shown < 0; shown = i; if (!first) { steps(); panel(); } } setTime(r, S(), i, clips[i], f); legend(); }
  const stretch = (i, from, to) => { T = start(i) + from * dur(i); play(start(i) + Math.min(1, to) * dur(i)); };
  function play(to = total()) { over = null; light(); if (T >= to - .01) T = 0; until = to; playing = true; last = 0; slow = 0; q = Math.min(12, R().samples); marks(); }
  function pause() { if (!playing) return; playing = false; marks(); light(); }
  // Called on every frame of the screen. While playing each picture gets a few samples, always the same ones, so nothing flickers; at rest it is refined.
  function tick(now) {
    const r = R(); if (!clips.length) return; if (!playing) samples(now); if (!playing) { do r.step(); while (r.n % 3 && r.n < r.max); return; }
    const d = last ? Math.min(1, (now - last) / 1000) : 0; last = now; slow = slow * .8 + (d > .045 ? .2 : 0); if (slow > .6 && q > 3) { q = Math.max(3, Math.floor(q / 2 / 3) * 3); slow = 0; }
    T = Math.min(until, T + d); place(); for (let k = 0; k < q; k++) r.step(k < q - 1); marks(); if (T >= until) { if (until < total()) T = until - 1e-3; pause(); marks(); }
  }
  function legend() {
    if (shown < 0) return; const c = clips[shown], [, f] = where(T), t = timing(c, S().schemes[shown].vid), k = ['paint', 'area', 'arrow', 'vol'].find(x => t[x]), late = !k || f >= t[k][0] + t[k][1] / 2; app.legend(c.legend[late ? 1 : 0]);
  }
  // ---------- screen
  function marks() {
    if (!ui) return; const [i, f] = where(T); ui.play.innerHTML = playing ? PAUSE : PLAY; ui.play.setAttribute('aria-label', playing ? 'עצירה' : 'ניגון'); ui.time.textContent = clock(T); ui.all.textContent = `מתוך ${clock(total())}`; ui.scrub.max = total(); if (document.activeElement !== ui.scrub || playing) ui.scrub.value = T;
    ui.cards.querySelectorAll('.step').forEach((c, j) => { c.setAttribute('aria-pressed', j === i); c.style.setProperty('--p', j < i ? 1 : j === i ? f : 0); }); ui.rows.style.setProperty('--p', f);
  }
  function steps() {
    const i = where(T)[0], c = clips[i], sc = S().schemes; if (!ui || !c) return;
    ui.cards.replaceChildren(...sc.map((s, j) => el('button', { className: 'step', onclick: () => { seek(start(j)); } }, thumbs[j], el('span', {}, el('b', { textContent: `${j + 1}. ${s.name || 'ללא שם'}` }), el('small', { textContent: `${secs(dur(j))} שנ'` })))));
    if (!c.has.includes(pick.k)) pick = { k: c.has[0] || '' }; else if (pick.id !== undefined && !c.cast.some(a => a.k === pick.k && a.id === pick.id)) pick = { k: pick.k };
    const t = timing(c, sc[i].vid), top = ui.rows.scrollTop, cast = k => c.cast.filter(a => a.k === k);
    // One line of the timeline: a layer, or one thing in it (`a`).
    const line = (k, a) => {
      const key = a ? `${k}/${a.id}` : k, get = () => (a ? span(a, t, sc[i].vid) : t[k]), name = a ? nameOf(a, cast(k).indexOf(a)) : TRACKS[k][0], inner = a ? [] : cast(k), many = inner.length > 0, own = effectOf(S(), i, k, a && a.id), mixed = inner.some(q => effectOf(S(), i, k, q.id) !== own), on = pick.k === k && pick.id === (a ? a.id : undefined);
      const bar = el('i', { tabIndex: 0, 'data-bar': key, role: 'slider', 'aria-label': `תזמון: ${name}` }), show = () => { const [s0, len] = get(); bar.style.insetInlineStart = s0 * 100 + '%'; bar.style.width = len * 100 + '%'; bar.setAttribute('aria-valuemin', 0); bar.setAttribute('aria-valuemax', secs(dur(i))); bar.setAttribute('aria-valuenow', secs(s0 * dur(i))); bar.setAttribute('aria-valuetext', `מתחיל ב-${secs(s0 * dur(i))}, נמשך ${secs(len * dur(i))} שניות`); }; show(); bar.style.background = COLORS[k]; if (a) bar.style.opacity = .75; shows.push(show);
      const put = (x, y) => { const n = Math.max(.04, Math.min(1, y)), m = Math.max(0, Math.min(1 - n, x)), q = [m, n].map(v => Math.round(v * 1e4) / 1e4); if (!a) t[k] = q; vid(i).t = { ...vid(i).t, [key]: q }; shows.forEach(f => f()); place(); };
      bar.onpointerdown = e => { // the ends stretch it, the middle moves it; time runs from right to left
        const b = bar.getBoundingClientRect(), w = bar.parentElement.getBoundingClientRect().width, x0 = e.clientX, [s0, n] = get(), end = b.width < 30 ? 6 : 9, what = b.right - x0 < end ? 'from' : x0 - b.left < end ? 'to' : 'all'; let live = false; pause(); bar.setPointerCapture(e.pointerId);
        bar.onpointermove = v => { const d = (x0 - v.clientX) / w; if (!live && Math.abs(d * w) < 2) return; if (!live) { app.snap(); live = true; } if (what === 'all') put(s0 + d, n); else if (what === 'to') put(s0, Math.min(1 - s0, n + d)); else { const q = Math.max(0, Math.min(s0 + n - .04, s0 + d)); put(q, s0 + n - q); } };
        bar.onpointerup = bar.onpointercancel = () => { bar.onpointermove = null; if (live) { app.after('film'); panel(); } else choose(k, a && a.id); };
      };
      bar.onkeydown = e => { const d = { ArrowLeft: .02, ArrowRight: -.02 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); app.snap(); const [s0, n] = get(); e.shiftKey ? put(s0, Math.min(1 - s0, n + d)) : put(s0 + d, n); app.after('film'); const f = [...ui.rows.querySelectorAll('[data-bar]')].find(q => q.dataset.bar === key); if (f) f.focus(); };
      const go = () => choose(k, a && a.id), open = unfolded.has(k), row = el('div', { className: 'track' + (a ? ' sub' : '') + (on ? ' on' : '') },
        many ? el('button', { className: 'caret', innerHTML: CARET, 'aria-expanded': open, 'aria-label': `${open ? 'סגירת' : 'פתיחת'} ${name}`, onclick: () => { open ? unfolded.delete(k) : unfolded.add(k); steps(); } }) : el('span'),
        el('button', { className: 'nm', textContent: name + (inner.length > 1 ? ` (${inner.length})` : ''), title: name, 'aria-pressed': on, onclick: go }), el('button', { className: 'fx', textContent: mixed ? 'כמה אפקטים' : EFFECTS[k][own], onclick: go }), el('div', {}, bar));
      row.onpointerenter = () => { over = { k, id: a && a.id }; light(); }; row.onpointerleave = () => { over = null; light(); };
      return [row, ...(many && open ? inner.slice(0, 60).flatMap(q => line(k, q)) : []), ...(many && open && inner.length > 60 ? [el('p', { className: 'dim', textContent: `ועוד ${inner.length - 60}. הם מקבלים את האפקט של השכבה` })] : [])];
    }, shows = [];
    ui.rows.replaceChildren(...c.has.flatMap(k => line(k)), ...(c.has.length ? [] : [el('p', { className: 'dim', textContent: i ? 'אין הבדל בין המבט הזה למבט שלפניו, ולכן שום דבר לא זז.' : 'אין מה להנפיש כאן: עוד לא נצבע אף גוף ולא נוספו סימונים.' })])); ui.rows.scrollTop = top; light(); marks();
  }
  // Names as they were given in SketchUp; what has none gets a number.
  const nameOf = (a, n) => (a.name.label || (a.name.it) ? a.name.label || app.itemName(a.name.it) || 'סימון' : app.model().names[a.name.group] || `${a.k === 'paint' ? 'גוף' : 'נפח'} ${n + 1}`);
  function choose(k, id) { pause(); pick = id === undefined ? { k } : { k, id }; steps(); panel(); }
  // Shows on the picture what the line under the pointer, or the picked one, stands for.
  function light() {
    const o = $('#over'); if (!on || shown < 0) return; o.replaceChildren(); const q = aim ? { aim } : over || (pick.id !== undefined ? pick : null), r = R(), c = clips[shown]; if (!q || playing || !r.cam) return; const s = (t, a) => { const n = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a) n.setAttribute(k, a[k]); o.append(n); return n; };
    const all = q.aim ? [{ name: q.aim.it ? { it: q.aim.it } : { parts: [...new Set(q.aim.tris.map(t => r.m.faces[r.m.triFace[t]].part))] } }] : c.cast.filter(a => a.k === q.k && (q.id === undefined || a.id === q.id)), parts = new Set(all.flatMap(a => a.name.parts || [])), m = r.m;
    if (parts.size) { const tris = []; for (let t = 0; t < m.tris; t++) if (parts.has(m.faces[m.triFace[t]].part)) tris.push(t); s('filter', { id: 'ring', x: 0, y: 0, width: r.W, height: r.H, filterUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' }).innerHTML = '<feComponentTransfer in="SourceAlpha" result="a"><feFuncA type="linear" slope="8"/></feComponentTransfer><feMorphology in="a" operator="dilate" radius="2.5" result="b"/><feFlood flood-color="#0b84c4"/><feComposite operator="in" in2="b"/><feComposite operator="out" in2="a"/>'; s('path', { d: r.unitPath({ tris }), class: 'unit', filter: 'url(#ring)' }); }
    for (const a of all) if (a.name.it) { const p = a.name.it.pts.map(v => r.project(r.toLocal(v))); if (p.length > 1) s('polyline', { points: p.map(v => v.join()).join(' '), class: 'guide' }); p.forEach(([x, y]) => s('circle', { cx: x, cy: y, r: 5, class: 'dot' })); }
  }
  // ---------- outlines: chosen in the picture, or for the picked layer. A click takes the outermost group; the same place again goes one level in.
  let aiming = false, aim = null, fresh = null;
  const ringsOf = i => vid(i).rings || [];
  function addRing(key, instead) {
    const i = where(T)[0]; change(() => { const l = ringsOf(i).filter(q => q.key !== instead); vid(i).rings = l.some(q => q.key === key) ? l : [...l, { key, color: '#111418', w: 1.6 }]; }, 'film');
    unfolded.add('line'); choose('line', key); const c = clips[i], a = c.cast.find(q => q.k === 'line' && q.id === key); if (a) { const [s, l] = span(a, timing(c, vid(i)), vid(i)); stretch(i, Math.max(0, s - .01), s + l); }
  }
  function under(e) {
    const r = R(), b = $('#frame').getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, model = r.m, h = r.hit(x, y), tall = h && r.m.parts[h.part].y1 - r.m.parts[h.part].y0 > .5; if (tall) { const P = model.parts[h.part]; if (P.alias) return [looseBody(model, h.part)].map(u => ({ key: u.k, tris: u.tris })); const out = [unitAt(model, h)]; for (let n = P.key.indexOf('/', out[0].k.length + 1); out[out.length - 1].k !== P.key; n = P.key.indexOf('/', n + 1)) { out.push(group(model, n < 0 ? P.key : P.key.slice(0, n))); if (n < 0) break; } return out.map(u => ({ key: u.k, tris: u.tris })); }
    const list = clips[shown].marks.children.filter(g => g.visible && g.userData.it && ['area', 'shape', 'arrow'].includes(g.userData.it.kind) && S().schemes[shown].items.includes(g.userData.it)), ray = r.aim(x, y), hit = list.reverse().find(g => g.children.some(o => o.isMesh && !o.isLineSegments2 && ray.intersectObject(o, false).length)); return hit ? [{ key: hit.userData.it.id, it: hit.userData.it }] : [];
  }
  const nextOf = l => { const n = fresh ? l.findIndex(q => q.key === fresh) : -1; return l[(n + 1) % l.length]; };
  function aimAt(v) { aiming = v; aim = fresh = null; document.body.classList.toggle('aiming', v); if (v) { pause(); R().setPick(); seek(start(where(T)[0]) + dur(where(T)[0]) - 1e-3); } panel(); light(); }
  $('#frame').addEventListener('pointermove', e => { if (!on || !aiming || playing) return; aim = under(e)[0] || null; light(); });
  $('#frame').addEventListener('pointerdown', e => { if (!on || !aiming || e.button) return; e.preventDefault(); e.stopPropagation(); if (playing) { pause(); return; } const l = under(e); if (!l.length) return; const q = nextOf(l), old = fresh && l.some(x => x.key === fresh) && l.length > 1 ? fresh : null; aim = null; addRing(q.key, old); fresh = q.key; }, true);
  function ringPanel() {
    const i = where(T)[0], q = pick.k === 'line' && ringsOf(i).find(x => x.key === pick.id), o = opts(), live = (k, v) => { q[k] = v; app.after('film', true); };
    return [el('p', { className: 'dim', textContent: aiming ? 'לוחצים בתמונה על נפח או צורה. לחיצה נוספת באותו מקום עוברת לחלק הפנימי יותר.' : 'קו שנסגר סביב נפח או צורה בשלב הזה.' }), el('button', { textContent: aiming ? 'סיום הבחירה' : 'בחירת נפח או צורה בתמונה', 'aria-pressed': aiming, onclick: () => aimAt(!aiming) }),
      ...(q ? [el('div', { className: 'paint' }, swatch('line', 'צבע הקו', q.color, v => live('color', v))), row('עובי', range(q.w, .6, 5, .2, v => live('w', v))), check('נשאר גם בשלבים הבאים', q.keep !== false, v => change(() => { ringsOf(i).find(x => x.key === q.key).keep = v; }, 'film')), el('button', { className: 'ghost', textContent: 'הסרת הקו', onclick: () => { fresh = null; change(() => { vid(i).rings = ringsOf(i).filter(x => x.key !== q.key); for (const k of ['fx', 't']) if (vid(i)[k]) delete vid(i)[k]['line/' + q.key]; }, 'film'); } })] : []),
      check('קו מתאר סביב הפרויקט כולו בסוף הסרטון', o.line, v => change(() => { S().video = { ...S().video, line: v }; }, 'film'))];
  }
  // ---------- the library
  let cards = [];
  function samples(now) { if (now - drawn < 33) return; drawn = now; const p = (now / 1000) % 2.6 / 1.5; for (const { cv, k, fx, b } of cards) { const move = !calm || b.matches(':hover,:focus-visible'), v = move ? Math.min(1, p) : k === 'out' ? .4 : .6; if (cv.was !== v) { cv.was = v; sample(cv, k, fx, v); } } }
  function setEffect(fx, everywhere) {
    const { k, id } = pick, i = where(T)[0], key = id === undefined ? k : `${k}/${id}`, put = (n, key, fx) => { const q = { ...vid(n).fx }; if (fx) q[key] = fx; else delete q[key]; if (id === undefined) for (const x in q) if (x.startsWith(k + '/')) delete q[x]; vid(n).fx = q; if (!Object.keys(q).length) delete vid(n).fx; };
    change(() => { if (everywhere) S().schemes.forEach((_, n) => put(n, k, fx)); else put(i, key, fx); }, 'film'); const b = $(`.lib [data-fx=${fx}]`); if (b && !everywhere) b.focus();
    const c = clips[i], t = timing(c, vid(i)), a = id !== undefined && c.cast.find(q => q.k === k && q.id === id), [s, l] = a ? span(a, t, vid(i)) : t[k]; if (fx) stretch(i, Math.max(0, s - .01), s + l); // shows it at once
  }
  function library() {
    const i = where(T)[0], c = clips[i], { k, id } = pick; cards = []; if (!k) return [el('p', { className: 'dim', textContent: 'אין שכבות בשלב הזה.' })];
    const now = effectOf(S(), i, k, id), fx = (S().schemes[i].vid || {}).fx || {}, a = id !== undefined && c.cast.find(q => q.k === k && q.id === id), name = a ? `${TRACKS[k][0]} › ${nameOf(a, c.cast.filter(q => q.k === k).indexOf(a))}` : TRACKS[k][0];
    const grid = el('div', { className: 'lib', role: 'group', 'aria-label': `אפקט ל${name}` }, ...Object.entries(EFFECTS[k]).map(([f, t]) => { const cv = el('canvas', { width: 176, height: 132 }), b = el('button', { 'data-fx': f, 'aria-pressed': f === now, onclick: () => setEffect(f) }, cv, el('span', { textContent: t })); cards.push({ cv, k, fx: f, b }); return b; })); cards.forEach(q => sample(q.cv, q.k, q.fx, .6));
    return [el('p', { className: 'which', textContent: name }), grid,
      ...(a && fx[`${k}/${id}`] ? [el('button', { className: 'ghost', textContent: `כמו שאר השכבה: ${EFFECTS[k][effectOf(S(), i, k)]}`, onclick: () => setEffect(null) })] : []),
      ...(a && (k === 'vol' || k === 'size' || k === 'paint' || k === 'area' || (a.name.it && a.name.it.kind === 'shape')) && !ringsOf(i).some(q => q.key === id) ? [el('button', { textContent: 'להוסיף סביבו קו מתאר', onclick: () => addRing(id) })] : []),
      ...(!a && fx[k] ? [el('button', { className: 'ghost', textContent: 'חזרה לסגנון הסרטון', onclick: () => setEffect(null) })] : []),
      ...(S().schemes.length > 1 ? [el('button', { textContent: `האפקט הזה ל"${TRACKS[k][0]}" בכל השלבים`, onclick: () => setEffect(now, true) })] : [])];
  }
  function panel() {
    const i = where(T)[0], sc = S().schemes[i], o = opts(), set = (k, v) => change(() => { S().video = { ...S().video, [k]: v }; }, 'film'), sec = (t, ...k) => el('section', {}, el('h2', { textContent: t }), el('div', { className: 'body' }, ...k));
    const top = $('#panel').scrollTop, picked = S().schemes.some(s => s.vid && s.vid.fx); $('#panel').replaceChildren(
      sec('סגנון הסרטון', seg(Object.fromEntries(Object.entries(FILMS).map(([k, v]) => [k, v[0]])), o.style || 'build', v => { set('style', v); }), ...(picked ? [el('button', { className: 'ghost', textContent: 'ביטול כל האפקטים שנבחרו ביד', onclick: () => change(() => S().schemes.forEach(s => { if (s.vid) delete s.vid.fx; }), 'film') })] : [])),
      sec('ספריית אנימציות', ...library()),
      sec('קו מתאר', ...ringPanel()),
      sec(`השלב: ${sc.name || 'ללא שם'}`, row('משך', range(dur(i), 1, 12, .5, v => { const f = where(T)[1]; vid(i).dur = v; T = start(i) + Math.min(.999, f) * v; app.after('film'); $('#len').textContent = `${secs(v)} שניות`; })), el('p', { id: 'len', className: 'dim', textContent: `${secs(dur(i))} שניות` }), el('button', { textContent: 'ניגון השלב הזה', onclick: () => stretch(i, 0, 1) }),
        ...((sc.vid || {}).t ? [el('button', { className: 'ghost', textContent: 'החזרת התזמון האוטומטי', onclick: () => { change(() => { delete sc.vid.t; }, 'film'); } })] : [])),
      sec('סדר הנפחים וחצים', seg({ seq: 'בזה אחר זה', all: 'כולם יחד' }, o.order, v => set('order', v)), check('חץ מלווה כל נפח שגדל או קטן', o.arrow, v => set('arrow', v)), ...(o.arrow ? [el('div', { className: 'paint' }, swatch('line', 'צבע החץ', o.color, v => { S().video = { ...S().video, color: v }; app.after('film', true); }))] : []),
        el('p', { className: 'dim', textContent: 'כדי שנפח יגבה או יונמך בין שלבים: במצב סטילס בוחרים אותו וקובעים תחת "צביעה" את הגובה שלו במבט הזה.' }))); $('#panel').scrollTop = top;
  }
  function refresh(live) { // after any change of the state, undo included
    if (!on) return; if (signature() === sign) clips.forEach((c, i) => syncRings(R(), S(), i, c)); if (signature() !== sign) { if (live) { clearTimeout(refresh.t); refresh.t = setTimeout(() => refresh(), 250); return; } pause(); const at = T; build(); T = Math.min(at, total()); } T = Math.min(T, total()); place(); if (!live) { steps(); if (!document.activeElement || document.activeElement.type !== 'range') panel(); } else { ui.cards.querySelectorAll('small').forEach((s, j) => { s.textContent = `${secs(dur(j))} שנ'`; }); } marks();
  }
  function enter() {
    if (on || !S()) return; on = true; document.body.classList.add('film'); busy('מכין את הסרטון…');
    if (!ui) { const play1 = el('button', { className: 'play', onclick: () => (playing ? pause() : play()) }), scrub = el('input', { type: 'range', min: 0, step: .01, 'aria-label': 'מיקום בסרטון', oninput: e => seek(+e.target.value) }); ui = { play: play1, scrub, time: el('b'), all: el('span', { className: 'dim' }), cards: el('div', { className: 'steps' }), rows: el('div', { className: 'tracks' }) }; $('#film').append(el('div', { className: 'top' }, play1, ui.time, ui.all, scrub), ui.cards, ui.rows); }
    $('#film').hidden = false; $('#panel').replaceChildren();
    setTimeout(() => { if (!on) return; const r = R(); seen = r.camData; app.angle(); app.fit(); still = r.bag(); try { build(); T = 0; place(); steps(); panel(); note(''); } catch (e) { leave(); note('הכנת הסרטון נכשלה: ' + e.message, true); throw e; } finally { busy(''); } }, 60);
  }
  function leave() { if (!on) return; on = false; playing = false; aiming = false; aim = fresh = null; document.body.classList.remove('aiming'); clearTimeout(refresh.t); drop(); still = null; thumbs = []; ui.cards.replaceChildren(); ui.rows.replaceChildren(); $('#film').hidden = true; cards = []; over = null; document.body.classList.remove('film'); if (seen) R().setCamera(seen); seen = null; app.fit(); app.all(); R().setPick(); }
  const key = e => { if (e.code !== 'Space' || /^(BUTTON|SELECT)$/.test(e.target.tagName)) return; e.preventDefault(); playing ? pause() : play(); };
  return { get on() { return on; }, light, enter, leave, refresh, tick, legend, key, seek, play, pause, resized() { if (shown >= 0) R().reset(); }, get debug() { return { T, playing, clips, start, total, q }; } };
}
