export const uid = () => Math.random().toString(36).slice(2, 9);
export const STYLES = {
  soft: { name: 'רך ונופי', edge: '#8b8f92', edgeW: .9, sil: 0, base: '#ffffff', ground: '#fbfaf7', shadow: .42, ao: .34, blur: .5, fade: .6, halo: false, pin: 'solid' },
  line: { name: 'קווי', edge: '#141414', edgeW: 1.4, sil: 4.5, base: '#ffffff', ground: '#ffffff', shadow: .3, ao: 0, blur: 0, fade: 0, halo: true, pin: 'line' },
  vivid: { name: 'צבע רווי', edge: '#4a4d52', edgeW: 1, sil: 2.6, base: '#f6f7f8', ground: '#ffffff', shadow: .28, ao: .3, blur: .2, fade: .25, halo: true, pin: 'solid' },
};
export const defaults = () => ({
  v: 1,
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
  ],
  style: { preset: 'soft', ...STYLES.soft, az: null, el: 48, materials: false, vignette: true, groundOn: true, legend: true },
  schemes: [{ id: uid(), name: 'מצב קיים', paint: {}, items: [] }],
  cur: 0,
});
export function restore(json, office) {
  const d = defaults();
  const read = s => { try { return s ? JSON.parse(s) : null; } catch (e) { return null; } };
  const s = read(json), o = read(office), src = s || o;
  if (src) for (const k of ['arrowTypes', 'fillTypes']) if (Array.isArray(src[k]) && src[k].length) d[k] = src[k];
  if (src && src.style) Object.assign(d.style, src.style);
  if (s && Array.isArray(s.schemes) && s.schemes.length) { d.schemes = s.schemes; d.cur = Math.min(s.cur || 0, s.schemes.length - 1); }
  return d;
}
