// Who is drawn over whom. `z` is the place in the pile, 0 at the back. An element that has none yet
// goes on top of its own kind: areas, then writing, arrows, trees and people, icons.
// A shape lying on a surface belongs with the areas; a standing shape or text with the icons.
const RANK = { area: 0, text: 1, arrow: 2, scatter: 3, pin: 4 };
const rank = i => i.stand ? 4 : i.up ? 3 : i.kind === 'shape' ? 0 : RANK[i.kind];
export function stack(items) {
  const list = items.filter(i => Number.isFinite(i.z)).sort((a, b) => a.z - b.z);
  for (const it of items) if (!Number.isFinite(it.z)) { let k = list.length; while (k && rank(list[k - 1]) > rank(it)) k--; list.splice(k, 0, it); }
  list.forEach((it, i) => { it.z = i; }); return list;
}
// Place an element would move to, or null when the move changes nothing. One step passes the next element that
// really overlaps it, so every click shows.
export function target(items, it, how, overlaps) {
  const list = stack(items), i = list.indexOf(it), end = list.length - 1;
  if (how === 'front') return i < end ? end : null;
  if (how === 'back') return i > 0 ? 0 : null;
  const d = how === 'up' ? 1 : -1; for (let k = i + d; k >= 0 && k <= end; k += d) if (overlaps(it, list[k])) return k;
  return null;
}
export function move(items, it, to) { const list = stack(items); list.splice(list.indexOf(it), 1); list.splice(to, 0, it); list.forEach((x, i) => { x.z = i; }); }
