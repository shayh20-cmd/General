// The film screen: every view is a step, and the way from one to the next is animated by itself (anim.js).
import { prepare, setTime, timing, free, subject, TRACKS } from './anim.js';

const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12-7.500z"/></svg>', PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/></svg>';
const COLORS = { out: '#8a939a', vol: '#d2512c', paint: '#e0a24f', area: '#7fb069', arrow: '#2f7f9e', plant: '#5f8f86', sign: '#7b6a9b', line: '#1f2a33' };
const clock = t => { const s = Math.floor(t + 1e-6); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, secs = n => (Math.round(n * 10) / 10).toString();

export function createVideo(app) {
  const { el, row, range, seg, check, swatch, change, busy, note } = app, $ = s => document.querySelector(s);
  let on = false, clips = [], thumbs = [], sign = '', T = 0, playing = false, until = 0, last = 0, q = 12, slow = 0, seen = null, still = null, shown = -1, ui = null;
  const S = () => app.state(), R = () => app.renderer(), opts = () => ({ arrow: true, color: '#d2232a', line: true, order: 'seq', ...S().video });
  const dur = i => (S().schemes[i].vid || {}).dur || 4, total = () => S().schemes.reduce((t, _, i) => t + dur(i), 0), start = i => S().schemes.slice(0, i).reduce((t, _, j) => t + dur(j), 0);
  // The step a moment belongs to, and how far into it.
  const where = t => { const n = S().schemes.length; let i = 0; while (i < n - 1 && t >= start(i + 1) - 1e-6) i++; return [i, Math.min(1, (t - start(i)) / dur(i))]; };
  const signature = () => JSON.stringify([S().schemes.map(s => [s.paint, s.items, s.hide]), S().style, S().fillTypes, S().arrowTypes, S().cut, S().icons.length, opts()]);
  const vid = i => S().schemes[i].vid || (S().schemes[i].vid = {});
  function drop() { if (still && R()) R().mount(still); clips.forEach(c => free(R(), c)); clips = []; shown = -1; }
  function build() {
    drop(); sign = signature(); const r = R(), subj = subject(r, S()); clips = S().schemes.map((_, i) => prepare(r, S(), i, subj));
    thumbs = clips.map((c, i) => { r.mount(c); setTime(r, c, timing(c, S().schemes[i].vid), 1); for (let k = 0; k < 6; k++) r.step(true); r.present(); const t = el('canvas', { width: 300, height: 170 }), w = r.cv.width, h = r.cv.height, z = Math.min(w / 300, h / 170) * .8; t.getContext('2d').drawImage(r.cv, (w - 300 * z) / 2, (h - 170 * z) / 2, 300 * z, 170 * z, 0, 0, 300, 170); return t; });
    shown = -1;
  }
  function seek(t, keep) { T = Math.max(0, Math.min(total(), t)); if (!keep) pause(); place(); marks(); }
  function place() { const [i, f] = where(T), r = R(); if (i !== shown) { r.mount(clips[i]); const first = shown < 0; shown = i; if (!first) { steps(); panel(); } } setTime(r, clips[i], timing(clips[i], S().schemes[i].vid), f); legend(); }
  function play(to = total()) { if (T >= to - .01) T = 0; until = to; playing = true; last = 0; slow = 0; q = Math.min(12, R().samples); marks(); }
  function pause() { if (!playing) return; playing = false; marks(); }
  // Called on every frame of the screen. While playing each picture gets a few samples, always the same ones, so nothing flickers; at rest it is refined.
  function tick(now) {
    const r = R(); if (!clips.length) return; if (!playing) { do r.step(); while (r.n % 3 && r.n < r.max); return; }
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
    const t = timing(c, sc[i].vid); ui.rows.replaceChildren(...c.has.map(k => {
      const bar = el('i', { tabIndex: 0, 'data-bar': k, role: 'slider', 'aria-label': `תזמון: ${TRACKS[k][0]}` }), show = () => { bar.style.insetInlineStart = t[k][0] * 100 + '%'; bar.style.width = t[k][1] * 100 + '%'; bar.style.background = COLORS[k]; bar.setAttribute('aria-valuemin', 0); bar.setAttribute('aria-valuemax', secs(dur(i))); bar.setAttribute('aria-valuenow', secs(t[k][0] * dur(i))); bar.setAttribute('aria-valuetext', `מתחיל ב-${secs(t[k][0] * dur(i))}, נמשך ${secs(t[k][1] * dur(i))} שניות`); }; show();
      const put = (a, b) => { const n = Math.max(.04, Math.min(1, b)), m = Math.max(0, Math.min(1 - n, a)); t[k] = [m, n].map(x => Math.round(x * 1e4) / 1e4); vid(i).t = { ...vid(i).t, [k]: t[k] }; show(); place(); };
      bar.onpointerdown = e => { // the ends stretch it, the middle moves it; time runs from right to left
        const b = bar.getBoundingClientRect(), w = bar.parentElement.getBoundingClientRect().width, x0 = e.clientX, [a, n] = t[k], end = b.width < 30 ? 6 : 9, what = b.right - x0 < end ? 'from' : x0 - b.left < end ? 'to' : 'all'; let live = false; pause(); bar.setPointerCapture(e.pointerId);
        bar.onpointermove = v => { const d = (x0 - v.clientX) / w; if (!live && Math.abs(d * w) < 2) return; if (!live) { app.snap(); live = true; } if (what === 'all') put(a + d, n); else if (what === 'to') put(a, Math.min(1 - a, n + d)); else { const s = Math.max(0, Math.min(a + n - .04, a + d)); put(s, a + n - s); } };
        bar.onpointerup = bar.onpointercancel = () => { bar.onpointermove = null; if (live) { app.after('film'); panel(); } };
      };
      bar.onkeydown = e => { const d = { ArrowLeft: .02, ArrowRight: -.02 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); app.snap(); e.shiftKey ? put(t[k][0], Math.min(1 - t[k][0], t[k][1] + d)) : put(t[k][0] + d, t[k][1]); app.after('film'); };
      return el('div', { className: 'track' }, el('b', { textContent: TRACKS[k][0] }), el('span', { textContent: k === 'vol' ? c.verb : TRACKS[k][1] }), el('div', {}, bar));
    }), ...(c.has.length ? [] : [el('p', { className: 'dim', textContent: i ? 'אין הבדל בין המבט הזה למבט שלפניו, ולכן שום דבר לא זז.' : 'אין מה להנפיש כאן: עוד לא נצבע אף גוף ולא נוספו סימונים.' })])); marks();
  }
  function panel() {
    const i = where(T)[0], sc = S().schemes[i], o = opts(), set = (k, v) => change(() => { S().video = { ...S().video, [k]: v }; }, 'film'), sec = (t, ...k) => el('section', {}, el('h2', { textContent: t }), el('div', { className: 'body' }, ...k));
    $('#panel').replaceChildren(
      sec(`השלב: ${sc.name || 'ללא שם'}`, row('משך', range(dur(i), 1, 12, .5, v => { const f = where(T)[1]; vid(i).dur = v; T = start(i) + Math.min(.999, f) * v; app.after('film'); $('#len').textContent = `${secs(v)} שניות`; })), el('p', { id: 'len', className: 'dim', textContent: `${secs(dur(i))} שניות` }), el('button', { textContent: 'ניגון השלב הזה', onclick: () => { T = start(i); play(start(i) + dur(i)); } }),
        ...((sc.vid || {}).t ? [el('button', { className: 'ghost', textContent: 'החזרת התזמון האוטומטי', onclick: () => { change(() => { delete sc.vid.t; }, 'film'); } })] : [])),
      sec('נפחים', el('p', { textContent: 'סדר' }), seg({ seq: 'בזה אחר זה', all: 'כולם יחד' }, o.order, v => set('order', v)), check('חץ מלווה כל נפח שגדל או קטן', o.arrow, v => set('arrow', v)), ...(o.arrow ? [el('div', { className: 'paint' }, swatch('line', 'צבע החץ', o.color, v => { S().video = { ...S().video, color: v }; app.after('film', true); }))] : []),
        el('p', { className: 'dim', textContent: 'כדי שנפח יגבה או יונמך בין שלבים: במצב סטילס בוחרים אותו וקובעים תחת "צביעה" את הגובה שלו במבט הזה.' })),
      sec('סיום הסרטון', check('קו מתאר נסגר סביב הפרויקט', o.line, v => set('line', v))));
  }
  function refresh(live) { // after any change of the state, undo included
    if (!on) return; if (signature() !== sign) { if (live) { clearTimeout(refresh.t); refresh.t = setTimeout(() => refresh(), 250); return; } pause(); const at = T; build(); T = Math.min(at, total()); } T = Math.min(T, total()); place(); if (!live) { steps(); if (!document.activeElement || document.activeElement.type !== 'range') panel(); } else { ui.cards.querySelectorAll('small').forEach((s, j) => { s.textContent = `${secs(dur(j))} שנ'`; }); } marks();
  }
  function enter() {
    if (on || !S()) return; on = true; document.body.classList.add('film'); busy('מכין את הסרטון…');
    if (!ui) { const play1 = el('button', { className: 'play', onclick: () => (playing ? pause() : play()) }), scrub = el('input', { type: 'range', min: 0, step: .01, 'aria-label': 'מיקום בסרטון', oninput: e => seek(+e.target.value) }); ui = { play: play1, scrub, time: el('b'), all: el('span', { className: 'dim' }), cards: el('div', { className: 'steps' }), rows: el('div', { className: 'tracks' }) }; $('#film').append(el('div', { className: 'top' }, play1, ui.time, ui.all, scrub), ui.cards, ui.rows); }
    $('#film').hidden = false; $('#panel').replaceChildren();
    setTimeout(() => { if (!on) return; const r = R(); seen = r.camData; app.angle(); app.fit(); still = r.bag(); try { build(); T = 0; place(); steps(); panel(); note(''); } catch (e) { leave(); note('הכנת הסרטון נכשלה: ' + e.message, true); throw e; } finally { busy(''); } }, 60);
  }
  function leave() { if (!on) return; on = false; playing = false; clearTimeout(refresh.t); drop(); still = null; thumbs = []; ui.cards.replaceChildren(); ui.rows.replaceChildren(); $('#film').hidden = true; document.body.classList.remove('film'); if (seen) R().setCamera(seen); seen = null; app.fit(); app.all(); }
  const key = e => { if (e.code !== 'Space' || /^(BUTTON|SELECT)$/.test(e.target.tagName)) return; e.preventDefault(); playing ? pause() : play(); };
  return { get on() { return on; }, enter, leave, refresh, tick, legend, key, seek, play, pause, resized() { if (shown >= 0) R().reset(); }, get debug() { return { T, playing, clips, start, total, q }; } };
}
