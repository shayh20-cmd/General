// Moving around the model with the mouse, as in SketchUp. A camera is as SketchUp gives it: inches, z up.
// Every function takes one and returns a new one; `at` is the point of the model under the pointer.
const add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => Math.hypot(...a), unit = a => { const l = len(a) || 1; return a.map(v => v / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const turn = (v, k, a) => { const c = Math.cos(a), s = Math.sin(a), x = cross(k, v), d = dot(k, v) * (1 - c); return v.map((q, i) => q * c + x[i] * s + k[i] * d); };
export const axes = c => { const dir = unit(sub(c.target, c.eye)); let right = cross(dir, c.up); right = unit(len(right) < 1e-6 ? [1, 0, 0] : right); return { dir, right, up: cross(right, dir) }; };
const LOW = Math.PI / 180 * 2, HIGH = Math.PI / 180 * 89.5;

export function orbit(c, at, dx, dy) { // pixels; the point stays where it is on the screen
  const z = [0, 0, 1], { dir, right, up } = axes(c), el = Math.asin(Math.max(-1, Math.min(1, -dir[2]))), yaw = -dx * .0062, want = el + dy * .0055, pitch = Math.max(Math.min(LOW, el), Math.min(Math.max(HIGH, el), want)) - el, go = v => turn(turn(v, right, -pitch), z, yaw);
  return { ...c, eye: add(at, go(sub(c.eye, at))), target: add(at, go(sub(c.target, at))), up: go(up) };
}
// How long a pixel is at that point.
const pixel = (c, at, h) => (c.persp ? 2 * Math.tan(c.fov * Math.PI / 360) * Math.max(1, dot(sub(at, c.eye), axes(c).dir)) : c.height) / h;
export function pan(c, at, dx, dy, h) {
  const { right, up } = axes(c), k = pixel(c, at, h), m = add(right.map(v => -v * dx * k), up, dy * k); return { ...c, eye: add(c.eye, m), target: add(c.target, m) };
}
export function zoom(c, at, k) { // towards the point: k below 1 comes closer
  if (!c.persp) { const { dir } = axes(c), side = v => add(v, dir, -dot(v, dir)), m = side(sub(at, c.eye)).map(v => v * (1 - k)); return { ...c, height: c.height * k, eye: add(c.eye, m), target: add(c.target, m) }; }
  const m = sub(at, c.eye).map(v => v * (1 - k)); return { ...c, eye: add(c.eye, m), target: add(c.target, m) };
}
// The other kind of picture, with the same size at the point.
export function flip(c, at, fov = 35) {
  const { dir, up } = axes(c), deep = dot(sub(at, c.eye), dir), mid = add(c.eye, dir, deep);
  if (c.persp) return { eye: c.eye, target: mid, up, persp: false, height: 2 * Math.tan(c.fov * Math.PI / 360) * Math.max(1, deep) };
  return { eye: add(mid, dir, -c.height / 2 / Math.tan(fov * Math.PI / 360)), target: mid, up, persp: true, fov };
}
// All the corners of a box in the picture, from the same direction.
export function frame(c, min, max, ratio) {
  const { dir, right, up } = axes(c), mid = min.map((v, i) => (v + max[i]) / 2); let w = 0, h = 0, f = 0; const t = c.persp ? Math.tan(c.fov * Math.PI / 360) : 0;
  for (let i = 0; i < 8; i++) { const p = [i & 1 ? max[0] : min[0], i & 2 ? max[1] : min[1], i & 4 ? max[2] : min[2]].map((v, k) => v - mid[k]), x = Math.abs(dot(p, right)), y = Math.abs(dot(p, up)); w = Math.max(w, x); h = Math.max(h, y); if (t) f = Math.max(f, Math.max(y, x / ratio) / t - dot(p, dir)); }
  const far = t ? f * 1.06 : len(sub(max, min)) * 2; return { ...c, eye: add(mid, dir, -far), target: mid, up, ...(t ? {} : { height: 2.12 * Math.max(h, w / ratio) }) };
}
