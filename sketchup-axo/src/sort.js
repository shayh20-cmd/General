// Dragging a card along its strip changes the order: the views in the stills, which are also the steps of the film.
let moved = false;
export const sorting = () => moved; // true till the click that ends a drag has passed
// `card(id)`: the element of an id, `place(id, to)`: called once, when it is dropped somewhere else.
export function sortCard(e, id, ids, card, place) {
  moved = false; if (e.button || ids.length < 2) return; const x0 = e.clientX, from = ids.indexOf(id), mids = ids.map(k => { const b = card(k).getBoundingClientRect(); return (b.left + b.right) / 2; }); let to = from, on = false;
  const go = q => {
    if (!on) { if (Math.abs(q.clientX - x0) < 7) return; on = moved = true; card(id).classList.add('held'); }
    const x = mids[from] + q.clientX - x0; to = mids.reduce((b, m, i) => (Math.abs(m - x) < Math.abs(mids[b] - x) ? i : b), 0); const l = ids.filter(k => k !== id); l.splice(to, 0, id); l.forEach((k, i) => { card(k).style.order = i; });
  };
  const end = q => { for (const [n, f, c] of all) removeEventListener(n, f, c); if (!on) return; card(id).classList.remove('held'); ids.forEach(k => { card(k).style.order = ''; }); if (q.type === 'pointerup' && to !== from) place(id, to); setTimeout(() => { moved = false; }); }, esc = q => { if (q.key === 'Escape') { q.preventDefault(); q.stopPropagation(); end(q); } };
  const all = [['pointermove', go], ['pointerup', end], ['pointercancel', end], ['keydown', esc, true]]; for (const [n, f, c] of all) addEventListener(n, f, c);
}
