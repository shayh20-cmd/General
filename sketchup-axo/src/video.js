// The film screen: every view is a step, and the way from one to the next is animated by itself (anim.js).
import { prepare, setTime, timing, span, free, subject, syncRings, basis, kept as held, TRACKS, EXTRA, ROWS } from './anim.js';
import { unitAt, looseBody, group } from './units.js';
import { sortCard, sorting } from './sort.js';
import { EFFECTS, FILMS, effectOf, sample } from './effects.js';

const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12-7.500z"/></svg>', PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/></svg>';
const COPY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.500 8.500h11v11h-11zM15.500 8.500v-4h-11v11h4"/></svg>';
const COLORS = { out: '#8a939a', vol: '#d2512c', size: '#a8553a', paint: '#e0a24f', cut: '#3d464e', area: '#7fb069', arrow: '#2f7f9e', plant: '#5f8f86', man: '#3f6f8f', car: '#55606a', focus: '#5a6b78', explode: '#b3563a', waves: '#2f7f9e', sun: '#d99a2b', cam: '#6b7d5a', turn: '#6b7d5a', sign: '#7b6a9b', line: '#1f2a33' };
const clock = t => { const s = Math.floor(t + 1e-6); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, secs = n => (Math.round(n * 10) / 10).toString();

export function createVideo(app) {
  const { el, row, range, seg, check, swatch, change, busy, note } = app, $ = s => document.querySelector(s);
  let on = false, clips = [], sign = '', T = 0, playing = false, until = 0, last = 0, q = 12, slow = 0, seen = null, still = null, shown = -1, ui = null, at = [0, 0], ids = [], took = 0, pace = Infinity, face = null, pick = { k: '' }, over = null, drawn = 0; const unfolded = new Set(), thumbs = new Map(), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, CARET = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>';
  const raw = () => app.state(), R = () => app.renderer(), opts = () => ({ arrow: false, color: '#d2232a', line: true, order: 'seq', ...raw().video });
  // What the film is made of: the state without the views that are hidden in it (vid.off). In the stills they stay as they are.
  const S = () => { const s = raw(), l = s.schemes.filter(q => !(q.vid && q.vid.off)); return !l.length || l.length === s.schemes.length ? s : { ...s, schemes: l }; };
  const dur = i => (S().schemes[i].vid || {}).dur || 4, total = () => S().schemes.reduce((t, _, i) => t + dur(i), 0), start = i => S().schemes.slice(0, i).reduce((t, _, j) => t + dur(j), 0);
  // The step a moment belongs to, and how far into it.
  const where = t => { const n = S().schemes.length; let i = 0; while (i < n - 1 && t >= start(i + 1) - 1e-6) i++; return [i, Math.min(1, (t - start(i)) / dur(i))]; };
  const shared = () => [S().style, S().fillTypes, S().arrowTypes, S().cut, S().alts, S().cuts, S().icons.length, { ...opts(), style: 0, line: 0 }];
  const signature = () => JSON.stringify([S().schemes.map(s => [s.id, s.name, s.paint, s.items, s.hide, s.alt, s.cuts, ((s.vid || {}).explode || []).map(q => q.key), (s.vid || {}).rise, (s.vid || {}).alone, app.angle(s)]), ...shared()]);
  let recording = 0, rows = null; // samples for each picture while a file is made; what the legend shows
  const vid = i => S().schemes[i].vid || (S().schemes[i].vid = {});
  function drop() { if (still && R()) R().mount(still); clips.forEach(c => free(R(), c)); clips = []; shown = -1; before.clear(); if (R()) { R().hour = null; R().crop(null); } }
  // What lies over the picture: the end of the step before while it gives way to this one, and the hour of the sun.
  const before = new Map(), cover = el('canvas', { id: 'cover' }); $('#gl').after(cover);
  const trans = i => { const t = i && vid(i).trans; return t && t.k !== 'none' ? { len: 1, ...t } : null; };
  function lastOf(i) { // a picture of the end of step i, made once
    if (before.has(i)) return before.get(i); const r = R(), c = el('canvas', { width: r.cv.width, height: r.cv.height }); r.mount(clips[i]); setTime(r, S(), i, clips[i], 1 - 1e-6); for (let k = 0; k < Math.min(recording || 24, r.samples); k++) r.step(true); r.present(); c.getContext('2d').drawImage(r.cv, 0, 0); before.set(i, c); r.mount(clips[shown]); return c;
  }
  function veil(i, f) {
    const t = trans(i), p = t ? f * dur(i) / t.len : 1, w = R().cv.width, h = R().cv.height, clock = clips[i].clock, was = p < 1 && lastOf(i - 1); if (cover.width !== w || cover.height !== h) { cover.width = w; cover.height = h; } const x = cover.getContext('2d'); x.clearRect(0, 0, w, h);
    if (was) {
      const e = p * p * (3 - 2 * p); x.save(); if (t.k === 'dissolve') { x.globalAlpha = 1 - e; x.drawImage(was, 0, 0); }
      if (t.k === 'wipe') { const a = w * (1 - e); x.beginPath(); x.rect(0, 0, a, h); x.clip(); x.drawImage(was, 0, 0); x.fillStyle = '#ffffff'; x.fillRect(a - w * .004, 0, w * .004, h); }
      if (t.k === 'blur') { x.globalAlpha = 1 - e; x.filter = `blur(${Math.round(w * .02 * e)}px)`; x.drawImage(was, 0, 0); }
      if (t.k === 'white') { if (p < .5) x.drawImage(was, 0, 0); x.globalAlpha = 1 - Math.abs(p * 2 - 1); x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); } x.restore();
    }
    if (clock !== null && clock !== undefined) { const m = Math.round(clock * 12) * 5, k = h / 700; x.save(); x.font = `700 ${26 * k}px "Segoe UI",Arial,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#ffffffe0'; x.fillRect(w - 118 * k, 20 * k, 98 * k, 42 * k); x.fillStyle = '#1f2a33'; x.fillText(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`, w - 69 * k, 42 * k); x.restore(); }
  }
  // Only the steps that changed are made again; the others keep what they have on the graphics card.
  function build() {
    if (still && R()) R().mount(still); shown = -1; before.clear(); R().hour = null; R().crop(null); q = 12; const t0 = performance.now(), r = R(), state = S(), subj = subject(r, state), views = new Map(clips.flatMap(c => c.cams.map(v => [JSON.stringify(v), v]))), cams = state.schemes.map(s => { const v = app.angle(s), k = JSON.stringify(v); if (!views.has(k)) views.set(k, v); return views.get(k); });
    const all = JSON.stringify(shared()), keys = state.schemes.map((_, i) => all + basis(r, state, i, subj, cams)), pool = clips, kept = keys.map(k => { const n = pool.findIndex(c => c && c.key === k); return n < 0 ? null : pool.splice(n, 1)[0]; }); pool.forEach(c => free(r, c)); clips = [];
    clips = kept.map((c, i) => { if (c) syncRings(r, state, i, c); else c = prepare(r, state, i, subj, cams); return c; });
    clips.forEach((c, i) => { c.key = all + basis(r, state, i, subj, cams); }); // once more: drawing has given the elements their order
    const shot = (c, i, s) => { r.mount(c); setTime(r, s, i, c, 1); const t = el('canvas', { width: 300, height: 170 }), g = t.getContext('2d'), wait = () => { r.present(); g.drawImage(r.cv, 0, 0, 1, 1); g.getImageData(0, 0, 1, 1); }; /* reading a point waits for the card */ r.step(true); wait(); const t1 = performance.now(); for (let k = 0; k < 5; k++) r.step(true); wait(); const w = r.cv.width, h = r.cv.height, z = Math.min(w / 300, h / 170) * .8; pace = Math.min(pace, (performance.now() - t1) / 5 / (w * h)); g.drawImage(r.cv, (w - 300 * z) / 2, (h - 170 * z) / 2, 300 * z, 170 * z, 0, 0, 300, 170); return t; }; // the first sample brings things to the card; the others tell what a sample costs
    clips.forEach((c, i) => { const s = S().schemes[i], k = c.ringSign + (opts().style || ''); if (c.thumb !== k || !thumbs.has(s.id)) { c.thumb = k; thumbs.set(s.id, shot(c, i, S())); } });
    for (const s of raw().schemes) if (!thumbs.has(s.id)) { const one = { ...raw(), schemes: [s], video: { ...raw().video, line: false, arrow: false } }, c = prepare(r, one, 0, subj, [app.angle(s)]); thumbs.set(s.id, shot(c, 0, one)); r.mount(clips[0]); free(r, c); } // hidden before the film was opened
    ids = S().schemes.map(s => s.id); took = performance.now() - t0; app.timed();
    shown = -1; sign = signature(); // drawing gives the elements their order, so only now
  }
  const first = () => { for (let k = 0; k < 3; k++) R().step(true); R().present(); }; // a picture at once, not an empty page or the last thumbnail till the card gets to it
  function seek(t, keep) { T = Math.max(0, Math.min(total(), t)); if (!keep) pause(); place(); marks(); }
  function place() { const [i, f] = at = where(T), r = R(); if (i !== shown) { r.mount(clips[i]); if (aiming && shown < 0) r.setPick(); else if (aiming && !recording) { aiming = ''; aim = fresh = null; document.body.classList.remove('aiming'); } const first = shown < 0; shown = i; if (!first && !recording) { steps(); panel(); } } if (f < 1 && trans(i) && f * dur(i) < trans(i).len) lastOf(i - 1); setTime(r, S(), i, clips[i], f); veil(i, f); legend(); }
  const stretch = (i, from, to) => { T = start(i) + from * dur(i); play(start(i) + Math.min(1, to) * dur(i)); };
  function play(to = total()) { over = null; light(); if (T >= to - .01) T = 0; until = to; for (const [i] of S().schemes.entries()) if (trans(i) && start(i) >= T && start(i) < to) lastOf(i - 1); /* made now, so that it does not hold the film up later */ playing = true; last = 0; slow = 0; q = Math.min(q || 12, R().samples); marks(); } // `q` stays between plays: what this computer keeps up with
  function pause() { if (!playing) return; playing = false; marks(); light(); }
  // Called on every frame of the screen. While playing each picture gets a few samples, always the same ones, so nothing flickers; at rest it is refined.
  function tick(now) {
    const r = R(); if (!clips.length || recording) return; if (!playing) samples(now); if (!playing) { // as in the still pictures: never more work than the graphics card has finished, or the mouse waits for it
      if (!r.ready()) return; if (r.cost > 20) { if (r.step(true)) { if (r.n % 3 === 0 || r.n === r.max) r.present(); r.sent(); } return; } let did = false; do did = r.step() || did; while (r.n % 3 && r.n < r.max); if (did) r.sent(); return;
    }
    const d = last ? Math.min(1, (now - last) / 1000) : 0; last = now; slow = slow * .8 + (d > .036 ? .2 : 0); if (slow > .6 && q > 3) { q = Math.max(3, Math.floor(q / 2 / 3) * 3); slow = 0; }
    const stop = until < total() - 1e-6 ? until - 1e-3 : until; T = Math.min(stop, T + d); place(); for (let k = 0; k < q; k++) r.step(k < q - 1); marks(); if (T >= stop) { pause(); marks(); } // still inside its step, not at the first moment of the next
  }
  // Every picture of the film in its full size, one after the other. Time is counted in pictures, so the speed of the computer does not matter.
  async function record({ width, samples, fps, picture, stopped }) {
    pause(); if (aiming) aimAt(''); const r = R(), was = T, end = total(), n = Math.round(end * fps), c = el('canvas'), x = c.getContext('2d'); recording = samples; before.clear();
    try {
      r.resize(r.W, r.H, (width + .01) / r.W); c.width = r.cv.width & ~1; c.height = r.cv.height & ~1;
      for (let k = 0; k <= n && !stopped(); k++) {
        T = Math.min(end, k / fps); place(); for (let j = 0; j < samples; j++) r.step(true); r.present();
        x.drawImage(r.cv, 0, 0); if (cover.width) x.drawImage(cover, 0, 0); app.drawLegend(x, c.width, c.height, rows); await picture(c, k, n + 1);
      }
    } finally { recording = 0; T = was; before.clear(); }
  }
  // Back to the screen after that, in its own size.
  function restore() { place(); steps(); panel(); marks(); }
  function legend() {
    if (shown < 0) return; const c = clips[shown], [, f] = where(T), t = timing(c, S().schemes[shown].vid), k = ['paint', 'area', 'arrow', 'vol'].find(x => t[x]), p = k ? Math.max(0, Math.min(1, (f - t[k][0] - t[k][1] / 2) * dur(shown) / .5 + .5)) : 1; rows = [...c.legend, p * p * (3 - 2 * p)]; app.legend(rows); // half a second from one to the other
  }
  // ---------- screen
  function marks() {
    if (!ui) return; const [i, f] = where(T); if (face !== playing) { face = playing; ui.play.innerHTML = playing ? PAUSE : PLAY; } /* not on every picture: a click whose icon was replaced under it is lost */ ui.play.setAttribute('aria-label', playing ? 'עצירה' : 'ניגון'); ui.time.textContent = clock(T); ui.all.textContent = `מתוך ${clock(total())}`; ui.scrub.max = total(); if (document.activeElement !== ui.scrub || playing) ui.scrub.value = T;
    ui.cards.querySelectorAll('.step:not(.off)').forEach((c, j) => { c.classList.toggle('on', j === i); c.firstChild.setAttribute('aria-pressed', j === i); c.style.setProperty('--p', j < i ? 1 : j === i ? f : 0); }); ui.rows.style.setProperty('--p', f);
  }
  // A step on the strip: a click goes to it, a drag moves it, the eye takes it out of the film and back.
  function stepCard(s, j) {
    const off = j < 0, name = s.name || 'ללא שם', all = raw().schemes.map(q => q.id), n = all.indexOf(s.id), card = id => [...ui.cards.children].find(c => c.dataset.step === id);
    const main = el('button', { className: 'go', title: off ? `${name}: מוסתר בסרטון` : name, onclick: () => { if (sorting()) return; off ? hide(s.id, false) : seek(start(j)); }, onkeydown: e => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (!d || !e.ctrlKey || !all[n + d]) return; e.preventDefault(); move(s.id, n + d); } }, thumbs.get(s.id), el('span', {}, el('b', { textContent: off ? name : `${j + 1}. ${name}` })));
    const len = el('button', { className: 'len', title: 'שינוי המשך', 'aria-label': `המשך של ${name}`, onclick: () => { if (!sorting()) lengthOf(s, len); } }, el('small', { textContent: `${secs((s.vid || {}).dur || 4)} שנ'` }));
    const copy = el('button', { className: 'copy', innerHTML: COPY, 'aria-label': `שכפול ${name}`, title: 'שכפול השלב', onclick: () => { if (!sorting()) double(s.id); } });
    const eye = off || S().schemes.length > 1 ? [el('button', { className: 'eye', innerHTML: app.eye, 'aria-pressed': !off, 'aria-label': `${name} בסרטון`, title: off ? 'החזרה לסרטון' : 'הסתרה מהסרטון', onclick: () => { if (!sorting()) hide(s.id, !off); } })] : [];
    const menu = e => { e.preventDefault(); pause(); app.menu('שלב', [['שכפול', '', () => double(s.id)], ['שינוי שם', '', () => rename(s)], ...(eye.length ? [[off ? 'החזרה לסרטון' : 'הסתרה מהסרטון', '', () => hide(s.id, !off)]] : []), ...(n > 0 ? [['הזזה ימינה', '', () => move(s.id, n - 1)]] : []), ...(n < all.length - 1 ? [['הזזה שמאלה', '', () => move(s.id, n + 1)]] : []), ...(all.length > 1 ? [['מחיקה', '', () => remove(s)]] : [])], e.clientX, e.clientY); };
    return el('div', { className: 'step' + (off ? ' off' : ''), 'data-step': s.id, oncontextmenu: menu, onpointerdown: e => { pause(); sortCard(e, s.id, all, card, move); } }, main, len, copy, ...eye);
  }
  // Copied, renamed and deleted here is the view itself, so it shows in the stills too.
  function double(id) { soon(() => { let c; change(() => { const l = raw().schemes, i = l.findIndex(s => s.id === id); c = app.twin(l[i]); l.splice(i + 1, 0, c); if (i < raw().cur) raw().cur++; }, 'film'); seek(start(S().schemes.indexOf(c))); const b = [...ui.cards.children].find(q => q.dataset.step === c.id); if (b) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); focus(c.id, '.go'); }); }
  function remove(s) { soon(() => { change(() => { const l = raw().schemes, i = l.indexOf(s), r = raw(); l.splice(i, 1); if (i < r.cur || (i === r.cur && i > 0)) r.cur--; }, 'film'); note(`המבט "${s.name}" נמחק, גם מהסטילס`, false, ['ביטול', () => app.undo()]); }); }
  function rename(s) {
    const c = [...ui.cards.children].find(q => q.dataset.step === s.id), b = c && c.querySelector('.len'); if (!b) return; let done = false; const end = keep => { if (done) return; done = true; const v = f.value.trim(); if (!keep || !v || v === s.name) return steps(); change(() => { s.name = v; }, 'film'); };
    const f = el('input', { type: 'text', className: 'title', value: s.name, 'aria-label': 'שם השלב', onpointerdown: e => e.stopPropagation(), onkeydown: e => { e.stopPropagation(); if (e.key === 'Enter') end(true); else if (e.key === 'Escape') { e.preventDefault(); end(false); } }, onblur: () => end(true) }); b.replaceWith(f); f.focus(); f.select();
  }
  // The length of a step, typed on its card.
  function lengthOf(s, b) {
    let done = false; const end = keep => { if (done) return; done = true; const v = Math.round(Math.max(.5, Math.min(60, parseFloat(f.value.replace(',', '.')))) * 10) / 10; if (!keep || !(v > 0) || v === ((s.vid || {}).dur || 4)) return steps(); const [i, g] = at; change(() => { s.vid = { ...s.vid, dur: v }; T = start(i) + Math.min(.9999, g) * dur(i); }, 'film'); };
    const f = el('input', { type: 'text', inputMode: 'decimal', className: 'len', value: secs((s.vid || {}).dur || 4), 'aria-label': 'משך בשניות', onpointerdown: e => e.stopPropagation(), onkeydown: e => { e.stopPropagation(); if (e.key === 'Enter') end(true); else if (e.key === 'Escape') { e.preventDefault(); end(false); } }, onblur: () => end(true) }); b.replaceWith(f); f.focus(); f.select();
  }
  // The seconds of the step above its bars: a drag on it goes through the step.
  function ruler(i) {
    const d = dur(i), every = d <= 12 ? 1 : d <= 30 ? 5 : 10, half = d <= 8 ? .5 : every, line = el('div', { className: 'scale' }), said = el('b', { hidden: true });
    for (let s = 0; s <= d + 1e-6; s += half) { const big = Math.abs(s / every - Math.round(s / every)) < 1e-6, q = el('i', { className: big ? 'big' : '' }); if (big) q.textContent = s; q.style.right = s / d * 100 + '%'; if (s === 0) q.classList.add('first'); if (d - s < .12 * d && big) q.classList.add('last'); line.append(q); }
    line.append(said); line.onpointerdown = e => { const w = line.getBoundingClientRect(), go = v => { const t = Math.round((w.right - v.clientX) / w.width * d * 20) / 20; seek(start(i) + Math.max(0, Math.min(d - 1e-3, t))); }; line.setPointerCapture(e.pointerId); go(e); line.onpointermove = go; line.onpointerup = line.onpointercancel = () => { line.onpointermove = null; }; };
    return { row: el('div', { className: 'ruler' }, el('span'), el('span', { textContent: 'שניות' }), el('span'), line), say(from, n) { said.hidden = from === undefined; if (said.hidden) return; said.textContent = `${secs(from * d)}–${secs((from + n) * d)}`; said.style.right = Math.max(.04, Math.min(.96, from + n / 2)) * 100 + '%'; } };
  }
  const soon = fn => { if (took < 400) return fn(); busy('מעדכן את הסרטון…'); setTimeout(() => { try { fn(); } finally { busy(''); } }, 40); }; // a big model is made ready again for a while
  const focus = (id, q) => { const c = [...ui.cards.children].find(c => c.dataset.step === id), b = c && c.querySelector(q); if (b) b.focus({ preventScroll: true }); };
  function move(id, to) { soon(() => { change(() => { const l = raw().schemes, now = l[raw().cur]; l.splice(to, 0, ...l.splice(l.findIndex(s => s.id === id), 1)); raw().cur = l.indexOf(now); }, 'film'); const j = S().schemes.findIndex(s => s.id === id); if (j >= 0) seek(start(j)); focus(id, '.go'); }); }
  function hide(id, off) { soon(() => { const l = S().schemes.map(s => s.id); change(() => { for (const s of raw().schemes) { const out = s.id === id ? off : !l.includes(s.id); if (out) s.vid = { ...s.vid, off: true }; else if (s.vid) delete s.vid.off; } }, 'film'); const j = S().schemes.findIndex(s => s.id === id); if (j >= 0) seek(start(j)); focus(id, '.eye'); }); }
  function steps() {
    const i = where(T)[0], c = clips[i], sc = S().schemes; if (!ui || !c) return;
    ui.cards.replaceChildren(...raw().schemes.map(s => stepCard(s, sc.indexOf(s))));
    if (pick.free) { const a = c.cast.find(a => a.id === pick.id); if (a) pick = { k: a.k, id: a.id }; else if (pick.it && !sc[i].items.some(q => q.id === pick.it.id)) pick = { k: c.has[0] || '' }; } else if (!c.has.includes(pick.k)) pick = { k: c.has[0] || '' }; else if (pick.id !== undefined && !c.cast.some(a => a.k === pick.k && a.id === pick.id)) pick = { k: pick.k };
    const t = timing(c, sc[i].vid), top = ui.rows.scrollTop, cast = k => c.cast.filter(a => a.k === k), scale = ruler(i);
    // Where the end of a bar holds on: the ends of the others, half seconds, the moment on the screen. Alt lets go.
    const holds = key => { const d = dur(i), l = [0, 1, where(T)[1]]; for (let s = .5; s < d; s += .5) l.push(s / d); ui.rows.querySelectorAll('[data-bar]').forEach(b => { if (b.dataset.bar === key || b.dataset.bar.startsWith(key + '/') || key.startsWith(b.dataset.bar + '/')) return; const a = parseFloat(b.style.right) / 100; l.push(a, a + parseFloat(b.style.width) / 100); }); return l; };
    // One line of the timeline: a layer, or one thing in it (`a`).
    const line = (k, a) => {
      const key = a ? `${k}/${a.id}` : k, get = () => (a ? span(a, t, sc[i].vid) : t[k]), name = a ? nameOf(a, cast(k).indexOf(a)) : TRACKS[k][0], inner = a ? [] : cast(k), many = inner.length > 0, own = effectOf(S(), i, k, a && a.id), mixed = inner.some(q => effectOf(S(), i, k, q.id) !== own), on = pick.k === k && pick.id === (a ? a.id : undefined);
      const bar = el('i', { tabIndex: 0, 'data-bar': key, role: 'slider', 'aria-label': `תזמון: ${name}` }), show = () => { const [s0, len] = get(); bar.style.right = s0 * 100 + '%'; bar.style.width = len * 100 + '%'; bar.setAttribute('aria-valuemin', 0); bar.setAttribute('aria-valuemax', secs(dur(i))); bar.setAttribute('aria-valuenow', secs(s0 * dur(i))); bar.setAttribute('aria-valuetext', `מתחיל ב-${secs(s0 * dur(i))}, נמשך ${secs(len * dur(i))} שניות`); }; show(); bar.style.background = COLORS[k]; if (a) bar.style.opacity = .75; shows.push(show);
      const put = (x, y) => { const n = Math.max(.04, Math.min(1, y)), m = Math.max(0, Math.min(1 - n, x)), q = [m, n].map(v => Math.round(v * 1e4) / 1e4); if (!a) t[k] = q; vid(i).t = { ...vid(i).t, [key]: q }; shows.forEach(f => f()); place(); };
      bar.onpointerdown = e => { // the ends stretch it, the middle moves it; time runs from right to left
        const b = bar.getBoundingClientRect(), w = bar.parentElement.getBoundingClientRect().width, x0 = e.clientX, [s0, n] = get(), end = b.width < 30 ? 6 : 9, what = b.right - x0 < end ? 'from' : x0 - b.left < end ? 'to' : 'all', l = holds(key), snapped = (x, free) => { if (free) return x; const q = l.reduce((p, v) => (Math.abs(v - x) < Math.abs(p - x) ? v : p), l[0]); return Math.abs(q - x) * w < 6 ? q : Math.round(x * dur(i) * 20) / 20 / dur(i); }; let live = false; pause(); bar.setPointerCapture(e.pointerId);
        bar.onpointermove = v => { const d = (x0 - v.clientX) / w; if (!live && Math.abs(d * w) < 2) return; if (!live) { app.snap(); live = true; } const X = x => snapped(x, v.altKey); if (what === 'all') { const a = X(s0 + d), z = X(s0 + n + d) - n; put(l.includes(a) || !l.includes(z + n) || Math.abs(a - s0 - d) <= Math.abs(z - s0 - d) ? a : z, n); } else if (what === 'to') put(s0, Math.min(1 - s0, X(s0 + n + d) - s0)); else { const q = Math.max(0, Math.min(s0 + n - .04, X(s0 + d))); put(q, s0 + n - q); } scale.say(...get()); };
        bar.onpointerup = bar.onpointercancel = () => { bar.onpointermove = null; scale.say(); if (live) { app.after('film'); panel(); } else choose(k, a && a.id); };
      };
      bar.onkeydown = e => { const d = { ArrowLeft: .02, ArrowRight: -.02 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); app.snap(); const [s0, n] = get(); e.shiftKey ? put(s0, Math.min(1 - s0, n + d)) : put(s0 + d, n); app.after('film'); const f = [...ui.rows.querySelectorAll('[data-bar]')].find(q => q.dataset.bar === key); if (f) f.focus(); };
      const go = () => choose(k, a && a.id), open = unfolded.has(k), row = el('div', { className: 'track' + (a ? ' sub' : '') + (on ? ' on' : '') },
        many ? el('button', { className: 'caret', innerHTML: CARET, 'aria-expanded': open, 'aria-label': `${open ? 'סגירת' : 'פתיחת'} ${name}`, onclick: () => { open ? unfolded.delete(k) : unfolded.add(k); steps(); } }) : el('span'),
        el('button', { className: 'nm', textContent: name + (inner.length > 1 ? ` (${inner.length})` : ''), title: name, 'aria-pressed': on, onclick: go }), el('button', { className: 'fx', textContent: mixed ? 'כמה אפקטים' : EFFECTS[k][own], onclick: go }), el('div', {}, bar));
      row.onpointerenter = () => { over = { k, id: a && a.id }; light(); }; row.onpointerleave = () => { over = null; light(); };
      return [row, ...(many && open ? inner.slice(0, 60).flatMap(q => line(k, q)) : []), ...(many && open && inner.length > 60 ? [el('p', { className: 'dim', textContent: `ועוד ${inner.length - 60}. הם מקבלים את האפקט של השכבה` })] : [])];
    }, shows = [];
    ui.rows.replaceChildren(scale.row, ...c.has.flatMap(k => line(k)), ...(c.has.length ? [] : [el('p', { className: 'dim', textContent: i ? 'אין הבדל בין המבט הזה למבט שלפניו, ולכן שום דבר לא זז.' : 'אין מה להנפיש כאן: עוד לא נצבע אף גוף ולא נוספו סימונים.' })])); ui.rows.scrollTop = top; light(); marks();
  }
  // Names as they were given in SketchUp; what has none gets a number.
  const nameOf = (a, n) => (a.name.label || (a.name.it) ? a.name.label || app.itemName(a.name.it) || 'סימון' : app.model().names[a.name.group] || `${a.k === 'paint' ? 'גוף' : 'נפח'} ${n + 1}`);
  function choose(k, id) { pause(); pick = id === undefined ? { k } : { k, id }; steps(); panel(); }
  // Shows on the picture what the line under the pointer, or the picked one, stands for.
  function light() {
    const o = $('#over'); if (!on || shown < 0) return; o.replaceChildren(); const q = aim ? { aim } : over || (pick.free ? { aim: pick } : pick.id !== undefined ? pick : null), r = R(), c = clips[shown]; if (!q || playing || !r.cam) return; const s = (t, a) => { const n = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a) n.setAttribute(k, a[k]); o.append(n); return n; };
    if (q.aim && q.aim.pt) return;
    const all = q.aim ? [{ name: q.aim.it ? { it: q.aim.it } : { parts: [...new Set(q.aim.tris.map(t => r.m.faces[r.m.triFace[t]].part))] } }] : c.cast.filter(a => a.k === q.k && (q.id === undefined || a.id === q.id)), parts = new Set(all.flatMap(a => a.name.parts || [])), m = r.m;
    if (parts.size) { const tris = []; for (let t = 0; t < m.tris; t++) if (parts.has(m.faces[m.triFace[t]].part)) tris.push(t); s('filter', { id: 'ring', x: 0, y: 0, width: r.W, height: r.H, filterUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' }).innerHTML = '<feComponentTransfer in="SourceAlpha" result="a"><feFuncA type="linear" slope="8"/></feComponentTransfer><feMorphology in="a" operator="dilate" radius="2.5" result="b"/><feFlood flood-color="#0b84c4"/><feComposite operator="in" in2="b"/><feComposite operator="out" in2="a"/>'; s('path', { d: r.unitPath({ tris }), class: 'unit', filter: 'url(#ring)' }); }
    for (const a of all) if (a.name.pt) { const [x, y] = r.project(r.toLocal(a.name.pt)); s('circle', { cx: x, cy: y, r: 6, class: 'dot' }); }
    for (const a of all) if (a.name.it) { const p = a.name.it.pts.map(v => r.project(r.toLocal(v))); if (p.length > 1) s('polyline', { points: p.map(v => v.join()).join(' '), class: 'guide' }); p.forEach(([x, y]) => s('circle', { cx: x, cy: y, r: 5, class: 'dot' })); }
  }
  // ---------- outlines: chosen in the picture, or for the picked layer. A click takes the outermost group; the same place again goes one level in.
  // The same way for what else is added to a step: what stays clear while the rest fades, a volume that opens into storeys, circles around a point.
  let aiming = '', aim = null, fresh = null;
  const ringsOf = i => vid(i).rings || [];
  const showNew = (k, id) => { const i = where(T)[0], c = clips[i], a = c.cast.find(q => q.k === k && q.id === id); unfolded.add(k); choose(k, id); if (a) { const [s, l] = span(a, timing(c, vid(i)), vid(i)); stretch(i, Math.max(0, s - .01), s + l); } };
  function addRing(key, instead) {
    const i = where(T)[0]; change(() => { const l = ringsOf(i).filter(q => q.key !== instead); vid(i).rings = l.some(q => q.key === key) ? l : [...l, { key, color: '#111418', w: 1.6 }]; }, 'film'); showNew('line', key);
  }
  function add(what, key, instead, pt) {
    if (what === 'line') return addRing(key, instead); const i = where(T)[0], v = vid(i);
    change(() => {
      if (what === 'focus') { const l = ((v.focus || {}).keys || []).filter(k => k !== instead); v.focus = { w: .75, ...v.focus, keys: l.includes(key) ? l : [...l, key] }; }
      if (what === 'explode') { const l = (v.explode || []).filter(q => q.key !== instead && q.key !== key && !q.key.startsWith(key + '/') && !key.startsWith(q.key + '/')); v.explode = [...l, { key, w: 2.4 }]; }
      if (what === 'waves') v.waves = [...(v.waves || []), { key, pt, color: '#2f7f9e', w: Math.max(5, Math.round(R().unit * 14)) }];
      if (what === 'sun') v.sun = { a: 8, b: 17, s: 'equal' }; if (what === 'cam') v.zoom = { to: 1.5 };
    }, 'film'); showNew(what, what === 'focus' || what === 'sun' || what === 'cam' ? what : key);
  }
  // ---------- a volume or an element chosen in the picture. First the group that moves by itself in this step, or the outermost one; the same place again goes one level in.
  const LAYERS = ['vol', 'size', 'paint', 'out'], known = key => clips[shown].cast.find(a => a.id === key && (pick.k === a.k || !EXTRA.includes(a.k))) || clips[shown].cast.find(a => a.id === key);
  function gone(part) { const c = clips[shown], d = c.u.anim.value.image.data, o = (part * ROWS + 1) * 4; return c.later.has(part) || (d[o] !== 0 && d[o + 1] <= 0); }
  function targets(e) {
    const r = R(), b = $('#frame').getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, all = clips[shown].marks.children.filter(g => g.visible && g.userData.it && S().schemes[shown].items.some(q => q.id === g.userData.it.id));
    const pin = all.find(g => g.userData.it.kind === 'pin' && g.scale.x > .5 && (p => Math.hypot(p[0] - x, p[1] - y) < r.H * .038)(r.project(r.toLocal(g.userData.it.pts[0]).add({ x: 0, y: r.pageScale(r.toLocal(g.userData.it.pts[0])) * 9, z: 0 })))); if (pin) return [{ key: pin.userData.it.id, it: pin.userData.it }];
    return under(e, all);
  }
  const levelOf = l => { const c = clips[shown].cast; for (const k of ['vol', 'size', 'out']) { const n = l.findIndex(q => c.some(a => a.k === k && a.id === q.key)); if (n >= 0) return n; } return Math.max(0, l.findIndex(q => known(q.key))); };
  function pickAt(e) {
    const l = targets(e), n = l.findIndex(q => q.key === pick.id), q = n >= 0 ? l[(n + 1) % l.length] : l[levelOf(l)], a = q && known(q.key); over = null; if (a && clips[shown].cast.filter(x => x.k === a.k).length > 1) unfolded.add(a.k);
    pick = !q ? { k: clips[shown].has[0] || '' } : a ? { k: a.k, id: a.id } : { k: '', id: q.key, free: true, tris: q.tris, it: q.it }; steps(); panel(); $('#panel').scrollTop = 0; const on = ui.rows.querySelector('.track.on'); if (on && a) on.scrollIntoView({ block: 'nearest' });
  }
  const labelOf = q => (q.it ? app.itemName(q.it) || 'סימון' : app.model().names[q.id] || 'נפח');
  // What can be done with a picked volume, whether or not something happens to it in this step.
  function deeds(id) {
    const i = where(T)[0], v = vid(i), c = clips[i], m = R().m0, parts = m.parts.flatMap((p, n) => (!p.alias && (p.key === id || p.key.startsWith(id + '/')) ? [n] : [])), whole = !pick.free ? null : c.cast.find(a => LAYERS.includes(a.k) && a.name.parts && parts.some(n => a.name.parts.includes(n))), b = (t, fn, cls) => el('button', { textContent: t, className: cls || '', onclick: fn });
    const set = (fn, k) => soon(() => { change(() => { fn(); for (const n of ['rise', 'alone']) for (const s of raw().schemes) if (s.vid && s.vid[n] && !s.vid[n].length) delete s.vid[n]; }, 'film'); if (k) showNew(k, id); }), without = (s, n) => { if (s.vid && s.vid[n]) s.vid[n] = s.vid[n].filter(k => k !== id); };
    return [...(whole && parts.length ? [b('אנימציה נפרדת לחלק הזה', () => set(() => { v.alone = [...(v.alone || []), id]; }, whole.k))] : []),
      ...(parts.length && !c.cast.some(a => a.k === 'vol' && parts.some(n => a.name.parts.includes(n))) && !whole ? [b('לבנות אותו בשלב הזה', () => set(() => { raw().schemes.forEach(s => without(s, 'rise')); v.rise = [...(v.rise || []), id]; }, 'vol'))] : []),
      el('p', { textContent: 'להוסיף לו' }), el('div', { className: 'adds' }, ...['line', 'focus', ...(parts.length ? ['explode'] : [])].map(w => b(ADD[w], () => add(w, id)))),
      ...((v.rise || []).includes(id) ? [b('ביטול הבנייה בשלב הזה', () => set(() => without(S().schemes[i], 'rise')), 'ghost')] : []), ...((v.alone || []).includes(id) ? [b('החזרה לקבוצה', () => set(() => without(S().schemes[i], 'alone')), 'ghost')] : [])];
  }
  function under(e, items) { // `items`: what else than areas, shapes and arrows may be picked
    if (aiming === 'waves') { const r = R(), b = $('#frame').getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, h = r.hit(x, y); if (!h) return []; return [{ key: Math.random().toString(36).slice(2, 9), pt: r.toModel(h.point) }]; }
    const r = R(), b = $('#frame').getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, model = r.m, h = r.hit(x, y, false, items && gone), tall = h && r.m.parts[h.part].y1 - r.m.parts[h.part].y0 > .5; if (tall) { const P = model.parts[h.part]; if (P.alias) return [looseBody(model, h.part)].map(u => ({ key: u.k, tris: u.tris })); const out = [unitAt(model, h)]; for (let n = P.key.indexOf('/', out[0].k.length + 1); out[out.length - 1].k !== P.key; n = P.key.indexOf('/', n + 1)) { out.push(group(model, n < 0 ? P.key : P.key.slice(0, n))); if (n < 0) break; } return out.map(u => ({ key: u.k, tris: u.tris })); }
    const list = items ? items.filter(g => g.userData.it.kind !== 'pin') : clips[shown].marks.children.filter(g => g.visible && g.userData.it && ['area', 'shape', 'arrow'].includes(g.userData.it.kind) && S().schemes[shown].items.some(q => q.id === g.userData.it.id)), ray = r.aim(x, y), hit = list.reverse().find(g => (g.isMesh ? [g] : g.children).some(o => o.isMesh && !o.isLineSegments2 && ray.intersectObject(o, false).length)); return hit && aiming !== 'explode' ? [{ key: hit.userData.it.id, it: hit.userData.it }] : [];
  }
  const nextOf = l => { const n = fresh ? l.findIndex(q => q.key === fresh) : -1; return l[(n + 1) % l.length]; };
  function aimAt(v) { aiming = v; aim = fresh = null; document.body.classList.toggle('aiming', !!v); if (v) { pause(); R().setPick(); seek(start(where(T)[0]) + dur(where(T)[0]) - 1e-3); } panel(); light(); }
  let seenAt = null; const off = () => { seenAt = null; if (over && over.aim) { over = null; light(); } }; $('#frame').addEventListener('pointerleave', off);
  $('#frame').addEventListener('pointermove', e => { if (!on || shown < 0 || playing || recording) return; if (!aiming) { const asked = seenAt; seenAt = e; if (!asked) requestAnimationFrame(() => { const e = seenAt; seenAt = null; if (!on || shown < 0 || playing || recording || aiming || !e || e.buttons) return; const l = targets(e), q = l.find(q => q.key === pick.id) || l[levelOf(l)]; if (!q) return off(); if (!over || !over.aim || over.aim.key !== q.key) { over = { aim: q }; light(); } }); return; } aim = under(e)[0] || null; light(); });
  $('#frame').addEventListener('pointerdown', e => { if (!on || shown < 0 || recording || e.button) return; if (!aiming) { if (e.target.closest && e.target.closest('button')) return; playing ? pause() : pickAt(e); return; } e.preventDefault(); e.stopPropagation(); if (playing) { pause(); return; } const l = under(e); if (!l.length) return; const q = nextOf(l), old = fresh && l.some(x => x.key === fresh) && l.length > 1 ? fresh : null; aim = null; add(aiming, q.key, old, q.pt); if (aiming === 'waves') aimAt(''); else fresh = q.key; }, true);
  const ADD = { line: 'קו מתאר', focus: 'מיקוד', explode: 'פירוק לקומות', waves: 'גלים מנקודה', sun: 'מסלול שמש', cam: 'זום' };
  const HINT = { line: 'לוחצים בתמונה על נפח או צורה', focus: 'לוחצים על מה שיישאר בולט. אפשר לבחור כמה', explode: 'לוחצים על הנפח שייפתח לקומות', waves: 'לוחצים על הנקודה שממנה הגלים מתפשטים' };
  function ringPanel() {
    const i = where(T)[0], v = vid(i), { k, id } = pick, hour = h => `${Math.floor(h)}:${h % 1 ? '30' : '00'}`;
    const press = w => { if (aiming === w) return aimAt(''); if (aiming && (w === 'sun' || w === 'cam')) aimAt(''); if (w === 'sun' || w === 'cam') { if (v[w === 'cam' ? 'zoom' : w]) choose(w, w); else add(w); } else aimAt(w); };
    // The settings of the picked one, whichever kind it is.
    const list = { line: 'rings', explode: 'explode', waves: 'waves' }[k], q = id !== undefined && (list ? (v[list] || []).find(x => x.key === id) : { focus: v.focus, sun: v.sun, cam: v.zoom }[k]), live = (n, x) => { q[n] = x; app.after('film', true); }, now = (n, x) => change(() => { (list ? v[list].find(y => y.key === id) : v[k === 'cam' ? 'zoom' : k])[n] = x; }, 'film');
    const drop = () => { fresh = null; change(() => { if (list) v[list] = v[list].filter(x => x.key !== id); else delete v[k === 'cam' ? 'zoom' : k]; for (const n of ['fx', 't']) if (v[n]) for (const x of [`${k}/${id}`, ...(list && (v[list] || []).length ? [] : [k])]) delete v[n][x]; }, 'film'); };
    const own = !q ? [] : [el('p', { className: 'which', textContent: ADD[k] }), ...({
      line: () => [el('div', { className: 'paint' }, swatch('line', 'צבע הקו', q.color, x => live('color', x))), row('עובי', range(q.w, .6, 5, .2, x => live('w', x))), check('נשאר גם בשלבים הבאים', q.keep !== false, x => now('keep', x))],
      focus: () => [row('עוצמה', range(q.w, .2, 1, .05, x => live('w', x)))],
      explode: () => [row('מרווח', range(q.w, .5, 8, .1, x => live('w', x), ' מ\''))],
      waves: () => [el('div', { className: 'paint' }, swatch('line', 'צבע הגלים', q.color, x => live('color', x))), row('רדיוס', range(q.w, 5, Math.max(200, Math.round(R().unit * 60)), 5, x => { live('w', x); $('#far').textContent = `${x} מ'`; }, false)), el('p', { id: 'far', className: 'dim', textContent: `${q.w} מ'` })],
      sun: () => [row('משעה', range(q.a, 5, 19, .5, x => { live('a', x); $('#hours').textContent = `${hour(q.a)} עד ${hour(q.b)}`; }, false)), row('עד שעה', range(q.b, 5, 19, .5, x => { live('b', x); $('#hours').textContent = `${hour(q.a)} עד ${hour(q.b)}`; }, false)), el('p', { id: 'hours', className: 'dim', textContent: `${hour(q.a)} עד ${hour(q.b)}` }), seg({ summer: 'קיץ', equal: 'אביב וסתיו', winter: 'חורף' }, q.s, x => now('s', x)), check('להציג שעה בתמונה', q.clock !== false, x => now('clock', x)), check('להישאר בשעה האחרונה גם בשלבים הבאים', !!q.keep, x => now('keep', x)), el('p', { className: 'dim', textContent: 'מחושב לקו הרוחב של ישראל. הצפון הוא הציר הירוק של המודל.' })],
      cam: () => [row('פי כמה', range(q.to, 1, 4, .1, x => live('to', x), '×')), seg({ proj: 'אל הפרויקט', mid: 'אל מרכז התמונה' }, q.at || 'proj', x => now('at', x))],
    })[k](), el('button', { className: 'ghost', textContent: { line: 'הסרת הקו', focus: 'הסרת המיקוד', explode: 'הסרת הפירוק', waves: 'הסרת הגלים', sun: 'הסרת מסלול השמש', cam: 'הסרת הזום' }[k], onclick: drop })];
    return [...own, el('div', { className: 'adds' }, ...Object.entries(ADD).filter(([w]) => !['line', 'focus', 'explode'].includes(w) || id === undefined || !(pick.free || LAYERS.includes(k)) || aiming).map(([w, t]) => el('button', { textContent: t, 'data-add': w, 'aria-pressed': aiming === w, onclick: () => press(w) }))),
      ...(aiming ? [el('p', { className: 'dim', textContent: HINT[aiming] + (aiming === 'waves' ? '.' : '. לחיצה נוספת באותו מקום עוברת לחלק הפנימי יותר.') }), el('button', { textContent: 'סיום הבחירה', onclick: () => aimAt('') })] : [])];
  }
  // How a step takes over from the one before it.
  function transPanel(i) {
    if (!i) return []; const t = vid(i).trans || { k: 'none' };
    return [el('p', { textContent: 'כניסה לשלב' }), seg({ none: 'ללא מעבר', dissolve: 'המסה', wipe: 'מחיקה', blur: 'טשטוש', white: 'הבזק' }, t.k, k => change(() => { if (k === 'none') delete vid(i).trans; else vid(i).trans = { len: 1, ...vid(i).trans, k }; }, 'film')), ...(t.k !== 'none' ? [row('אורך המעבר', range(t.len, .3, 3, .1, x => { vid(i).trans.len = x; app.after('film', true); }, ' שניות')), el('p', { className: 'dim', textContent: 'במעבר התמונה מתחלפת בבת אחת, והשינויים של השלב לא מונפשים בנפרד.' })] : [])];
  }
  // ---------- the library
  let cards = [];
  function samples(now) { if (now - drawn < 33) return; drawn = now; const p = (now / 1000) % 2.6 / 1.5; for (const { cv, k, fx, b } of cards) { const move = !calm || b.matches(':hover,:focus'), v = move ? Math.min(1, p) : k === 'out' ? .4 : .6; if (cv.was !== v) { cv.was = v; sample(cv, k, fx, v); } } }
  function setEffect(fx, everywhere) {
    const { k, id } = pick, i = where(T)[0], key = id === undefined ? k : `${k}/${id}`, put = (n, key, fx) => { const q = { ...vid(n).fx }; if (fx) q[key] = fx; else delete q[key]; if (id === undefined) for (const x in q) if (x.startsWith(k + '/')) delete q[x]; vid(n).fx = q; if (!Object.keys(q).length) delete vid(n).fx; };
    change(() => { if (everywhere) S().schemes.forEach((_, n) => put(n, k, fx)); else put(i, key, fx); }, 'film'); const b = $(`.lib [data-fx=${fx}]`); if (b && !everywhere) b.focus();
    const c = clips[i], t = timing(c, vid(i)), a = id !== undefined && c.cast.find(q => q.k === k && q.id === id), [s, l] = a ? span(a, t, vid(i)) : t[k]; if (fx) stretch(i, Math.max(0, s - .01), s + l); // shows it at once
  }
  const fits = (f, a) => !a || !a.name.it || !['type', 'count', 'tip', 'letters'].includes(f) || (f === 'tip' || f === 'letters' ? a.name.it.kind === 'text' && !!a.name.it.up && !a.name.it.stand : false) || (['type', 'count'].includes(f) && (a.name.it.kind === 'text' && (f === 'type' || /\d/.test(a.name.it.text))));
  function library() {
    const i = where(T)[0], c = clips[i], { k, id } = pick; cards = []; if (pick.free) return [el('p', { className: 'which', textContent: labelOf(pick) }), el('p', { className: 'dim', textContent: 'לא משתנה בשלב הזה. לחיצה נוספת באותו מקום עוברת לחלק הפנימי יותר.' }), ...(!pick.it || ['area', 'shape', 'arrow'].includes(pick.it.kind) ? deeds(id) : [])];
    if (!k) return [el('p', { className: 'dim', textContent: 'אין שכבות בשלב הזה.' })];
    const now = effectOf(S(), i, k, id), fx = (S().schemes[i].vid || {}).fx || {}, a = id !== undefined && c.cast.find(q => q.k === k && q.id === id), name = a ? `${TRACKS[k][0]} › ${nameOf(a, c.cast.filter(q => q.k === k).indexOf(a))}` : TRACKS[k][0];
    const grid = el('div', { className: 'lib', role: 'group', 'aria-label': `אפקט ל${name}` }, ...Object.entries(EFFECTS[k]).filter(([f]) => fits(f, a)).map(([f, t]) => { const cv = el('canvas', { width: 176, height: 132 }), b = el('button', { 'data-fx': f, 'aria-pressed': f === now, onclick: () => setEffect(f) }, cv, el('span', { textContent: t })); cards.push({ cv, k, fx: f, b }); return b; })); cards.forEach(q => sample(q.cv, q.k, q.fx, .6));
    return [el('p', { className: 'which', textContent: name }), grid,
      ...(a && fx[`${k}/${id}`] ? [el('button', { className: 'ghost', textContent: `כמו שאר השכבה: ${EFFECTS[k][effectOf(S(), i, k)]}`, onclick: () => setEffect(null) })] : []),
      ...(a && (k === 'vol' || k === 'size' || k === 'paint' || k === 'area' || (a.name.it && a.name.it.kind === 'shape')) ? deeds(id) : []),
      ...(!a && fx[k] ? [el('button', { className: 'ghost', textContent: 'חזרה לסגנון הסרטון', onclick: () => setEffect(null) })] : []),
      ...(S().schemes.length > 1 ? [el('button', { textContent: `האפקט הזה ל"${TRACKS[k][0]}" בכל השלבים`, onclick: () => setEffect(now, true) })] : [])];
  }
  function panel() {
    const i = where(T)[0], sc = S().schemes[i], o = opts(), set = (k, v) => change(() => { raw().video = { ...raw().video, [k]: v }; }, 'film'), sec = (t, ...k) => el('section', {}, el('h2', { textContent: t }), el('div', { className: 'body' }, ...k));
    const top = $('#panel').scrollTop, picked = S().schemes.some(s => s.vid && s.vid.fx); $('#panel').replaceChildren(
      sec('סגנון הסרטון', seg(Object.fromEntries(Object.entries(FILMS).map(([k, v]) => [k, v[0]])), o.style || 'build', v => { set('style', v); }), ...(picked ? [el('button', { className: 'ghost', textContent: 'ביטול כל האפקטים שנבחרו ביד', onclick: () => change(() => S().schemes.forEach(s => { if (s.vid) delete s.vid.fx; }), 'film') })] : [])),
      sec('ספריית אנימציות', ...library()),
      sec('הוספת אפקט לשלב', ...ringPanel()),
      sec(`השלב: ${sc.name || 'ללא שם'}`, row('משך', range(dur(i), .5, Math.max(12, dur(i)), .5, v => { const f = where(T)[1]; vid(i).dur = v; T = start(i) + Math.min(.999, f) * v; app.after('film'); $('#len').textContent = `${secs(v)} שניות`; }, false)), el('p', { id: 'len', className: 'dim', textContent: `${secs(dur(i))} שניות` }), el('button', { textContent: 'ניגון השלב הזה', onclick: () => stretch(i, 0, 1) }), ...transPanel(i),
        ...((sc.vid || {}).t ? [el('button', { className: 'ghost', textContent: 'החזרת התזמון האוטומטי', onclick: () => { change(() => { delete sc.vid.t; }, 'film'); } })] : [])),
      sec('בכל הסרטון', el('p', { textContent: 'נפחים שעולים יחד' }), seg({ seq: 'בזה אחר זה', all: 'כולם יחד' }, o.order, v => set('order', v)), check('חץ מלווה כל נפח שגדל או קטן', o.arrow, v => set('arrow', v)), ...(o.arrow ? [el('div', { className: 'paint' }, swatch('line', 'צבע החץ', o.color, v => { raw().video = { ...raw().video, color: v }; app.after('film', true); }))] : []), check('קו מתאר סביב הפרויקט כולו בסוף הסרטון', o.line, x => change(() => { raw().video = { ...raw().video, line: x }; }, 'film')))); $('#panel').scrollTop = top;
  }
  function refresh(live, all) { // after any change of the state; `all` after undo, when also the slider in hand may stand for something that is gone
    if (!on) return; if (signature() === sign) { before.clear(); R().crop(null); clips.forEach((c, i) => syncRings(R(), S(), i, c)); } if (signature() !== sign) { if (live) { clearTimeout(refresh.t); refresh.t = setTimeout(() => refresh(), 250); return; } pause(); const [i, f] = at, id = ids[i]; build(); const l = S().schemes, j = l.findIndex(s => s.id === id); // the same place in the same step, wherever it is now
      T = j < 0 ? start(Math.min(i, l.length - 1)) : f < 1 ? start(j) + f * dur(j) : j === l.length - 1 ? total() : start(j) + dur(j) - 1e-3; } T = Math.min(T, total()); const made = shown < 0; place(); if (made) first(); if (!live) { steps(); if (all || !document.activeElement || document.activeElement.type !== 'range') panel(); } else { ui.cards.querySelectorAll('.step:not(.off) small').forEach((s, j) => { s.textContent = `${secs(dur(j))} שנ'`; }); } app.timed(); marks();
  }
  function enter(ready) {
    if (on || !S()) return; on = true; document.body.classList.add('film'); busy('מכין את הסרטון…');
    if (!ui) { const play1 = el('button', { className: 'play', onclick: () => (playing ? pause() : play()) }), scrub = el('input', { type: 'range', min: 0, step: .01, 'aria-label': 'מיקום בסרטון', oninput: e => seek(+e.target.value) }); ui = { play: play1, scrub, time: el('b'), all: el('span', { className: 'dim' }), cards: el('div', { className: 'steps' }), rows: el('div', { className: 'tracks' }) }; $('#film').append(el('div', { className: 'top' }, play1, ui.time, ui.all, scrub), ui.cards, ui.rows); }
    $('#film').hidden = false; $('#panel').replaceChildren();
    setTimeout(() => { if (!on) return; const r = R(); seen = r.camData; app.fit(); still = r.bag(); try { build(); T = 0; place(); first(); steps(); panel(); note(''); if (ready) ready(); } catch (e) { leave(); note('הכנת הסרטון נכשלה: ' + e.message, true); throw e; } finally { busy(''); } }, 60);
  }
  function leave() { if (!on) return; on = false; app.timed(); playing = false; aiming = ''; aim = fresh = null; document.body.classList.remove('aiming'); clearTimeout(refresh.t); drop(); still = null; thumbs.clear(); ui.cards.replaceChildren(); ui.rows.replaceChildren(); $('#film').hidden = true; cover.width = cover.width; cards = []; over = null; document.body.classList.remove('film'); R().hour = null; R().crop(null); if (seen) R().setCamera(seen); seen = null; app.fit(); app.all(); R().setPick(); }
  const key = e => { if (e.key === 'Escape' && aiming) { e.preventDefault(); return aimAt(''); } if (e.key === 'Escape' && pick.id !== undefined) { e.preventDefault(); return choose(pick.free ? clips[shown].has[0] || '' : pick.k); } if (e.code !== 'Space' || /^(BUTTON|SELECT)$/.test(e.target.tagName)) return; e.preventDefault(); playing ? pause() : play(); };
  return { get on() { return on; }, get pace() { return pace; }, record, restore, total, light, enter, leave, refresh, tick, legend, key, seek, play, pause, resized() { if (shown < 0 || recording) return; before.clear(); q = 12; place(); }, get debug() { return { held: held(), T, playing, clips, start, total, q }; } };
}
