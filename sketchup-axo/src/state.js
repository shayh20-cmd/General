import { isTexture, readTexture } from './textures.js';
import { SHAPES } from './shapes.js';
export const uid = () => Math.random().toString(36).slice(2, 9);
export const STYLES = {
  model: { name: 'מאקט', edge: '#8d8782', edgeW: .7, sketch: 0, base: '#f6f3ef', ground: '#eeebe6', shadow: .6, ao: .44, face: .7, reach: 9, blur: .2, warm: .35, fade: .2, halo: true, pin: 'solid', vignette: 0, el: 42 },
  soft: { name: 'רך ונופי', edge: '#8b8f92', edgeW: .9, sketch: 0, base: '#ffffff', ground: '#fbfaf7', shadow: .4, ao: .5, face: .5, reach: 9, blur: .6, warm: .3, vignette: .5, fade: .6, halo: false, pin: 'solid' },
  line: { name: 'קווי', edge: '#141414', edgeW: 1.3, sketch: 0, base: '#ffffff', ground: '#ffffff', shadow: .3, ao: 0, face: 0, reach: 9, blur: 0, warm: 0, vignette: .5, fade: 0, halo: true, pin: 'line' },
  vivid: { name: 'צבע רווי', edge: '#4a4d52', edgeW: 1, sketch: 0, base: '#f6f7f8', ground: '#ffffff', shadow: .34, ao: .42, face: .45, reach: 9, blur: .25, warm: 0, vignette: .5, fade: .25, halo: true, pin: 'solid' },
};
// What something is painted with: a type from the list, or a plain colour written as '#rrggbb', which has no name and no legend row.
// Two words in place of a colour: what the thing had in SketchUp, and no colour at all.
export const SOURCE = '@src', BARE = '@none', isWord = t => t === SOURCE || t === BARE;
export const isPlain = t => typeof t === 'string' && t[0] === '#';
export const paintOf = (t, types) => isPlain(t) ? { id: t, color: t, grad: false } : isTexture(t) ? { id: t, color: readTexture(t).bg, grad: false, tex: readTexture(t) } : types[t];
const ROAD = { id: 'road', name: 'כביש', color: '#c4bfb7', grad: false, hide: true };
export const defaults = () => ({
  v: 2,
  arrowTypes: [
    { id: 'car', name: 'רכב', color: '#e2553d', width: 2.4, dash: 'solid', heads: 1 },
    { id: 'ped', name: 'הולכי רגל', color: '#2f7f9e', width: 1.7, dash: 'dashed', heads: 2 },
    { id: 'bike', name: 'אופניים', color: '#5d9a5b', width: 1.1, dash: 'dotted', heads: 2 },
    { id: 'serv', name: 'שירות וחירום', color: '#7b8087', width: 1.1, dash: 'dashed', heads: 1 },
  ],
  fillTypes: [
    { id: 'res', name: 'מגורים', color: '#f2b26b', grad: false },
    { id: 'com', name: 'מסחר', color: '#d9604c', grad: false },
    { id: 'pub', name: 'ציבורי', color: '#5b8fc7', grad: false },
    { id: 'off', name: 'תעסוקה', color: '#9a7fb8', grad: false },
    { id: 'grn', name: 'שטח ירוק', color: '#7fb069', grad: true },
    ROAD,
  ],
  style: { az: null, materials: false, edgeTone: true, legendTitle: true, preset: 'model', ...STYLES.model, groundOn: true, legend: true },
  schemes: [{ id: uid(), name: 'מצב קיים', paint: {}, items: [] }],
  icons: [], // pictures the user added: { id, name, src, tint }
  styles: [], // looks of a view: { id, name, style }; a view points at one by `look`, and keeps what was changed since in `st`
  angles: [], // angles to look from: { id, name, cam }; a view points at one by `ang`
  cur: 0,
});
const isObject = v => !!v && typeof v === 'object' && !Array.isArray(v), KINDS = ['arrow', 'area', 'shape', 'text', 'pin', 'scatter'];
const sound = i => isObject(i) && KINDS.includes(i.kind) && Array.isArray(i.pts) && i.pts.length > 0 && i.pts.every(p => Array.isArray(p) && p.length > 2 && p.slice(0, 3).every(Number.isFinite)) && (i.kind !== 'shape' || (!!SHAPES[i.shape] && i.w > 0 && i.d > 0));
export function restore(json, office) {
  const d = defaults();
  const read = s => { try { return s ? JSON.parse(s) : null; } catch (e) { return null; } };
  const s = read(json), o = read(office), src = s || o;
  if (src) for (const k of ['arrowTypes', 'fillTypes']) if (Array.isArray(src[k])) { const l = src[k].filter(t => isObject(t) && t.id && t.color); if (l.length) d[k] = l; }
  const whole = v => { // a style with every setting there is
    const t = { ...defaults().style, ...v }, p = STYLES[t.preset] || {}; for (const k in p) if (v[k] === undefined) t[k] = p[k]; // settings added since
    t.vignette = t.vignette === true ? .5 : +t.vignette || 0; return t; // was on / off
  };
  if (src && isObject(src.style)) {
    d.style = whole(src.style);
    if (src.v !== 2) { // 0.1 used a weaker light model: keep the user's colours and lines, take the new light
      const n = STYLES[d.style.preset] || STYLES.soft; for (const k of ['shadow', 'ao', 'blur', 'warm']) d.style[k] = n[k];
      if (!d.fillTypes.some(t => t.id === 'road')) d.fillTypes.push(ROAD);
    }
  }
  if (s && s.cam && Array.isArray(s.cam.eye)) d.cam = s.cam; // the main angle, once it was set
  if (s && typeof s.camName === 'string' && s.camName) d.camName = s.camName;
  if (s && Array.isArray(s.angles)) d.angles = s.angles.filter(a => isObject(a) && a.id && isObject(a.cam) && Array.isArray(a.cam.eye)).map(a => ({ ...a, name: String(a.name || 'זווית') }));
  if (s && s.cut && typeof s.cut === 'object') d.cut = s.cut; // lines removed by the clean-up tool, by group
  if (s && isObject(s.land)) { const l = Object.entries(s.land).filter(([, v]) => isObject(v) && v.step > 0); if (l.length) d.land = Object.fromEntries(l); } // groups that are topography
  if (s && Array.isArray(s.alts)) { // designs that share a site
    const at = p => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite), l = s.alts.filter(a => isObject(a) && a.id && Array.isArray(a.opts)).map(a => ({ id: a.id, name: String(a.name || 'חלופות'), ...(at(a.at) ? { at: a.at } : {}), opts: a.opts.filter(o => isObject(o) && o.id && (Array.isArray(o.keys) || typeof o.tag === 'string')).map(o => ({ id: o.id, name: String(o.name || 'חלופה'), ...(Array.isArray(o.keys) ? { keys: o.keys.filter(k => typeof k === 'string') } : {}), ...(typeof o.tag === 'string' ? { tag: o.tag } : {}), ...(at(o.pt) ? { pt: o.pt } : {}), ...(o.gone ? { gone: true } : {}) })) })).filter(a => a.opts.length); if (l.length) d.alts = l;
  }
  if (s && s.video && typeof s.video === 'object') d.video = s.video; // settings of the film that all steps share
  d.icons = s && Array.isArray(s.icons) ? s.icons : [];
  if (src && Array.isArray(src.styles)) d.styles = src.styles.filter(a => isObject(a) && a.id && isObject(a.style)).map(a => ({ id: a.id, name: String(a.name || 'סגנון'), style: whole(a.style) }));
  if (!d.styles.length) { const { name, ...rest } = d.style; d.styles = [{ id: 'st-1', name: 'סגנון 1', style: { ...rest } }]; } // before 0.37 one style served all views
  const views = s && Array.isArray(s.schemes) ? s.schemes.filter(isObject) : []; // a damaged file loses what is damaged in it, not the whole drawing
  if (views.length) { d.schemes = views.map(q => ({ ...q, id: q.id || uid(), name: String(q.name || 'מבט'), paint: isObject(q.paint) ? Object.fromEntries(Object.entries(q.paint).filter(([, v]) => isObject(v))) : {}, items: Array.isArray(q.items) ? q.items.filter(sound) : [] })); d.cur = Math.max(0, Math.min(Math.floor(+s.cur) || 0, views.length - 1)); }
  if (s && Array.isArray(s.cuts)) { // section cuts. Their paint belongs to each view; up to version 0.48 it was on the cut itself
    const hex = v => /^#[0-9a-f]{6}$/i.test(v), l = s.cuts.filter(c => isObject(c) && c.id && Array.isArray(c.pt) && c.pt.length > 2 && c.pt.every(Number.isFinite)), dress = o => { const g = isObject(o.groups) ? Object.entries(o.groups).filter(([, v]) => hex(v)) : [], r = { ...(hex(o.color) ? { color: o.color } : {}), ...(o.fill === 'group' || o.fill === 'free' ? { fill: o.fill } : {}), ...(g.length ? { groups: Object.fromEntries(g) } : {}), ...(o.floors ? { floors: true } : {}) }; return Object.keys(r).length ? r : true; };
    for (const v of d.schemes) if (isObject(v.cuts)) { const on = l.filter(c => v.cuts[c.id]).map(c => [c.id, dress(isObject(v.cuts[c.id]) ? v.cuts[c.id] : c)]); if (on.length) v.cuts = Object.fromEntries(on); else delete v.cuts; }
    if (l.length) d.cuts = l.map(({ color, fill, groups, floors, ...c }) => ({ ...c, name: String(c.name || 'חתך'), kind: c.kind === 'h' ? 'h' : 'v', a: +c.a || 0 }));
  }
  for (const q of d.schemes) if (q.cam) { // before 0.35 a view kept its angle itself: it becomes one of the list, named after the view
    if (Array.isArray(q.cam.eye)) { const k = JSON.stringify(q.cam); let a = d.angles.find(t => JSON.stringify(t.cam) === k); if (!a) d.angles.push(a = { id: uid(), name: q.name, cam: q.cam }); q.ang = a.id; }
    delete q.cam;
  }
  for (const q of d.schemes) { if (!d.styles.some(a => a.id === q.look)) q.look = (!s && src && d.styles.find(a => a.id === src.look) || d.styles[0]).id; if (isObject(q.st)) q.st = whole(q.st); else delete q.st; }
  // In 0.37 and 0.38 the four bases stood in the list as styles. Those that serve a view or were changed stay, by a number; the others are the buttons now.
  const ready = a => { const p = STYLES[a.id.slice(3)]; return /^st-/.test(a.id) && p && a.name === p.name ? p : null; }, served = a => d.schemes.some(q => q.look === a.id);
  if (d.styles.some(ready)) {
    d.styles = d.styles.filter(a => { const p = ready(a); return !p || served(a) || Object.keys(p).some(k => k !== 'name' && a.style[k] !== p[k]); });
    for (const a of d.styles) if (ready(a)) { let k = 1; while (d.styles.some(q => q.name === 'סגנון ' + k)) k++; a.name = 'סגנון ' + k; }
  }
  d.style = JSON.parse(JSON.stringify(styleOf(d, d.schemes[d.cur]))); d.look = d.schemes[d.cur].look; return d;
}
export const styleIn = (d, view) => d.styles.find(a => a.id === view.look) || d.styles[0], styleOf = (d, view) => view.st || styleIn(d, view).style;
