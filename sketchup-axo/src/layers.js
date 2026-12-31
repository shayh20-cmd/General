// What each diagram shows. `scheme.hide` maps layer keys to true: 'm:<name>' a layer (tag) of the model, 'd:<kind>' drawn elements.
// One drawn element can also be off by itself: `item.off`.
import { altTest } from './alts.js';
export const DRAWN = { arrow: 'חצים', area: 'פוליגונים', shape: 'צורות', tree: 'עצים', man: 'אנשים', pin: 'אייקונים', text: 'טקסטים' };
export const NONE = 'm:'; // whatever carries no layer
export const drawnKey = it => 'd:' + (it.kind === 'scatter' ? it.what : it.kind);
export const isHidden = (it, hide) => !!(it.off || (hide && hide[drawnKey(it)]));
// Every layer on the way down to a face or an edge must be on, as in SketchUp.
// `alt`: the designs that the view shows, of those that share a site.
export function layerTest(model, hide = {}, alt) {
  const off = model.layers.map(n => !!hide['m:' + n]), none = !!hide[NONE], other = altTest(model, alt);
  return (P, own = -1) => other(P) || (own < 0 && !P.layers.length ? none : (own >= 0 && off[own]) || P.layers.some(i => off[i]));
}
// Layers that really hold something, in the order of the model.
export function modelLayers(model) {
  const on = new Set(), add = (P, own) => { if (own >= 0) on.add(own); P.layers.forEach(i => on.add(i)); if (own < 0 && !P.layers.length) on.add(-1); };
  model.faces.forEach(f => add(model.parts[f.part], f.layer)); model.parts.forEach(P => { if (P.edgeLayers) P.edgeLayers.forEach(l => add(P, l)); });
  return [...model.layers.map((n, i) => [i, 'm:' + n, n]), [-1, NONE, 'ללא שכבה']].filter(q => on.has(q[0])).map(q => q.slice(1));
}
