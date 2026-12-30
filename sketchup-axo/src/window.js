// Stands in for the dialog of SketchUp when the page runs in a window of its own: the same calls, over a
// connection to the plugin that never leaves this computer (plugin/axo_diagrams/server.rb).
// When SketchUp is closed the page goes on working; the diagrams wait here until they can be saved.
const client = Array.from(crypto.getRandomValues(new Uint8Array(12)), v => v.toString(16).padStart(2, '0')).join('');
let doc = '', state = '', waiting = null, sending = false, beating = false, opening = 0; // opening: when another file was asked for from here

const bar = document.createElement('div'); bar.id = 'link'; bar.setAttribute('role', 'status'); bar.hidden = true; document.querySelector('#stage').append(bar);
const SAY = {
  off: ['אין חיבור לסקצ\'אפ. אפשר להמשיך לטייל, לצייר ולייצא. הסימונים שמורים במחשב הזה, ויוצעו לשחזור כשתפתחו שוב את הסכימות מסקצ\'אפ.'],
  moved: ['המודל הזה פתוח עכשיו בחלון אחר, ושם נשמרת העבודה.', 'לעבוד כאן'],
  other: ['בסקצ\'אפ נפתח קובץ אחר. מה שמסומן כאן מעכשיו לא נשמר בו.', 'מעבר לקובץ הפתוח'],
};
function link(now) {
  if (now === 'other' && Date.now() - opening < 600000) { opening = 0; return location.reload(); }
  if (now === state) return; state = now; bar.hidden = !now; if (!now) return; const [text, act] = SAY[now]; bar.textContent = text;
  if (act) { const b = document.createElement('button'); b.textContent = act; b.onclick = () => location.reload(); bar.append(b); }
}
// The answer, or null when there is none to use.
async function ask(name, body = '', more) {
  let r; try { r = await fetch(`call/${name}?c=${client}`, { method: 'POST', body, ...more }); } catch (e) { link('off'); return null; }
  if (r.status === 409) { link(await r.text()); return null; } link(''); if (r.ok) return r;
  AXO.error(await r.text() || `${r.status}`); return null;
}
async function bring(name) {
  const r = await ask(name); if (!r) return state && AXO.error(state === 'off' ? 'אין חיבור לסקצ\'אפ. פותחים את הקובץ בסקצ\'אפ ולוחצים שם על הכפתור של הסכימות' : 'המודל לא נקרא');
  const text = await r.text(), d = r.headers.get('X-Doc'); if (d !== null) doc = d; AXO.begin(r.headers.get('X-Kind')); AXO.chunk(text); AXO.end(); return true;
}

// ---------- diagrams that did not reach the file yet are kept by its path
const box = () => doc && 'axo:' + doc, put = s => { try { if (box()) localStorage.setItem(box(), s); } catch (e) { /* full or closed */ } }, drop = () => { try { if (box()) localStorage.removeItem(box()); } catch (e) { /* closed */ } };
function recover() {
  let s = null; try { s = box() && localStorage.getItem(box()); } catch (e) { /* closed */ } if (!s) return;
  if (AXO.sameState(s) || !confirm('נמצאו סימונים בקובץ הזה שלא הספיקו להישמר בפעם הקודמת. לשחזר אותם?')) drop(); else AXO.useState(s);
}
async function flush(last) {
  if (sending && !last) return; sending = true;
  while (waiting !== null) { const s = waiting, r = await ask('save_state', s, last && s.length < 20000 ? { keepalive: true } : {}); if (!r) break; if (waiting === s) { waiting = null; drop(); } }
  sending = false;
}
const news = async () => { const r = await ask('alive'), t = r && await r.text(); if (t) AXO.saved(JSON.parse(t)); return r; }, settled = async () => { for (let i = 0; i < 30 && (sending || waiting !== null) && state !== 'off'; i++) { flush(); await new Promise(r => setTimeout(r, 100)); } return waiting === null; };
let leaving = false; addEventListener('pagehide', () => { leaving = true; }, true);
setInterval(async () => { if (beating) return; beating = true; if (state !== 'moved' && state !== 'other' && (await news()) && waiting !== null) flush(); beating = false; }, 2000);

// ---------- files are saved by the browser, where the person chooses
const clean = n => String(n).replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').trim().replace(/^\.+|[. ]+$/g, '').slice(0, 80) || 'diagram', bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
let out = null;
async function choose(name, multi, ext) {
  out = { ext, type: { mp4: 'video/mp4', json: 'application/json' }[ext] || 'image/png', name: clean(name), parts: [] };
  try {
    if (multi && self.showDirectoryPicker) { const d = new Date(), p = v => String(v).padStart(2, '0'); out.dir = await (await showDirectoryPicker({ mode: 'readwrite' })).getDirectoryHandle(`axo_${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`, { create: true }); }
    else if (!multi && self.showSaveFilePicker) out.file = await showSaveFilePicker({ suggestedName: `${out.name}.${ext}`, types: [{ accept: { [out.type]: ['.' + ext] } }] });
  } catch (e) { if (e.name === 'AbortError') return AXO.exportReady(false); } // anything else: an ordinary download
  AXO.exportReady(true);
}
async function write() {
  const b = new Blob(out.parts, { type: out.type }), f = out.dir ? await out.dir.getFileHandle(`${out.name}.${out.ext}`, { create: true }) : out.file; out.parts = [];
  if (f) { const w = await f.createWritable(); await w.write(b); return w.close(); }
  const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `${out.name}.${out.ext}`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}

window.sketchup = {
  async ready() { if (await bring('ready')) recover(); },
  refresh() { bring('refresh'); },
  refresh_view() { bring('refresh_view'); },
  async open_model() { // what was just drawn goes into the file that is open now
    await settled();
    if (await ask('open_model')) opening = Date.now(); else if (state === 'off') AXO.error('אין חיבור לסקצ\'אפ. פותחים את הקובץ בסקצ\'אפ ולוחצים שם על הכפתור של הסכימות');
  },
  async save_model() {
    const r = await settled() && await ask('save_model'); if (r) AXO.saved(JSON.parse(await r.text())); else AXO.error(state === 'off' ? 'הקובץ לא נשמר: אין חיבור לסקצ\'אפ. אפשר לשמור את הסכימות לקובץ נפרד, מהחץ שליד "שמירה"' : 'הקובץ לא נשמר');
  },
  set_view(json) { ask('set_view', json); },
  save_state(json) { if (state === 'moved') return; waiting = json; put(json); flush(leaving); },
  export_begin(name, multi, ext) { choose(name, multi, ext === 'mp4' || ext === 'json' ? ext : 'png'); },
  export_file(name, o) { if (!out.file) out.name = clean(name); o.onCompleted(); },
  export_chunk(s, o) { out.parts.push(bytes(s)); o.onCompleted(); },
  export_write(o) { write().catch(e => AXO.error(e.message)).then(o.onCompleted); },
  export_done() {},
};
