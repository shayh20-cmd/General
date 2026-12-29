// SketchUp 2019 to 2021.0 show the page in Chromium 64. What the code uses and that browser lacks is added here, first of all.
// The syntax itself is lowered by the build (esbuild --target), and the styles by css.py.
const add = (o, k, value) => { if (!(k in o)) Object.defineProperty(o, k, { value, writable: true, configurable: true }); }, A = Array.prototype;
add(window, 'globalThis', window);
add(A, 'flat', function (d = 1) { return this.reduce((l, x) => { if (Array.isArray(x) && d > 0) for (const y of x.flat(d - 1)) l.push(y); else l.push(x); return l; }, []); });
add(A, 'flatMap', function (f, self) { return this.map(f, self).flat(); });
for (const T of [Array, String, Object.getPrototypeOf(Int8Array)]) add(T.prototype, 'at', function (i) { i = Math.trunc(i) || 0; return this[i < 0 ? this.length + i : i]; });
add(Object, 'fromEntries', l => { const o = {}; for (const [k, v] of l) o[k] = v; return o; });
for (const T of [Element, Document, DocumentFragment]) add(T.prototype, 'replaceChildren', function (...l) { while (this.lastChild) this.removeChild(this.lastChild); this.append(...l); });
add(window, 'queueMicrotask', f => { Promise.resolve().then(f); });
add(window, 'WeakRef', class { constructor(o) { this.o = o; } deref() { return this.o; } });
add(window, 'FinalizationRegistry', class { register() {} unregister() {} });
add(window, 'AbortController', class { constructor() { this.signal = { aborted: false, addEventListener() {}, removeEventListener() {} }; } abort() { this.signal.aborted = true; } });
// Before Chromium 70 a sort of more than ten things could swap equal ones; the order of layers and faces relies on it.
if (+(/Chrome\/(\d+)/.exec(navigator.userAgent) || [0, 99])[1] < 70) {
  const sort = A.sort; A.sort = function (f = (a, b) => (a === b ? 0 : a === undefined ? 1 : b === undefined ? -1 : String(a) < String(b) ? -1 : String(a) > String(b) ? 1 : 0)) { const l = Array.from(this, (v, i) => [v, i]); sort.call(l, (a, b) => f(a[0], b[0]) || a[1] - b[1]); for (let i = 0; i < l.length; i++) this[i] = l[i][0]; return this; };
}
export const OLD = +(/Chrome\/(\d+)/.exec(navigator.userAgent) || [0, 99])[1] < 80;
// Canvas text without a direction of its own: the marks of Unicode around it do the same.
const C = CanvasRenderingContext2D.prototype;
if (!('direction' in C)) {
  Object.defineProperty(C, 'direction', { get() { return this.way || 'ltr'; }, set(v) { this.way = v; }, configurable: true });
  for (const k of ['fillText', 'strokeText']) { const f = C[k]; C[k] = function (s, ...a) { return f.call(this, (this.way === 'rtl' ? '\u202b' : '\u202a') + s + '\u202c', ...a); }; }
}
// Space between the parts of a flex row came in Chromium 84: css.py wrote margins for the page to use instead.
const t = document.createElement('div'); t.style.cssText = 'display:flex;flex-direction:column;row-gap:1px;position:absolute'; t.append(document.createElement('i'), document.createElement('i')); document.documentElement.append(t); if (t.scrollHeight !== 1) document.documentElement.classList.add('nogap'); t.remove();
