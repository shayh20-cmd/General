// One step of the film: the way from one view to the next, worked out from what differs between them.
// All geometry is prepared once; moving on only changes a few uniforms and the drawn elements.
import * as T from 'three';
import { heights, deform, tree, chain } from './heights.js';
import { lineTable, cutSets, owner } from './lines.js';
import { layerTest, isHidden } from './layers.js';
import { PATTERN, patternNumber, surfaceFrames, placeOn } from './textures.js';
import { arrowGeometry } from './shapes.js';

const V = (x, y, z) => new T.Vector3(x, y, z), C = c => new T.Color(c), WHITE = C('#ffffff'), WIDE = 1024, ROWS = 4;
const clamp = x => Math.min(1, Math.max(0, x));
export const ease = x => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const pop = x => { x = clamp(x); const c = 1.4; return x <= 0 ? 0 : 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; }; // a little past the end and back
export const TRACKS = { out: ['מה שיורד', 'יוצא מהתמונה', .5], vol: ['נפחים', 'עולים', 1.7], paint: ['צביעה', 'מתמלאת מלמטה', 1], area: ['פוליגונים', 'נפרשים', .8], arrow: ['חצים', 'מצטיירים', 1.1], plant: ['עצים ואנשים', 'צצים', .9], sign: ['סימונים וטקסט', 'קופצים למקום', .7], line: ['קו מתאר', 'נסגר סביב הפרויקט', 1.2] };
const trackOf = it => ({ area: 'area', arrow: 'arrow', scatter: 'plant' })[it.kind] || 'sign';

// Row 0: height in the view before = x * y + y0; bottom and top of the group. Row 1: comes 1 / goes -1 / stays 0, turn, own bottom, part of the project. Row 2: turn in the painting.
const MOVE = `uniform highp sampler2D anim;uniform float tV,tO,tP,gV,gP;bool aOff;
vec4 aRow(float i,int r){int k=int(i+.5)*${ROWS}+r;return texelFetch(anim,ivec2(k%${WIDE},k/${WIDE}),0);}
float aEase(float x){x=clamp(x,0.,1.);return x*x*x*(x*(x*6.-15.)+10.);}
float aTurn(float t,float n,float g){return aEase((t-n*g)/(1.-g));}
vec3 aMove(vec3 p,float i){vec4 a=aRow(i,0),b=aRow(i,1);float v=aTurn(tV,b.y,gV);aOff=false;
  if(abs(b.x)<.5){p.y=mix(a.x*p.y+a.y,p.y,v);return p;}
  if(b.x<0.)v=1.-aEase(tO);float top=mix(a.z,a.w,v);aOff=v<=0.||top<b.z-.001;p.y=min(p.y,top);return p;}
`;
const VERT = 'attribute vec3 aX;varying vec3 vX;\n' + MOVE, SHOWN = 'float aShow=vX.x>=1.?1.:smoothstep(vX.y-.004,vX.y+.004,vX.x*1.01-.005);\n';
const CUT = SHOWN + 'if(vX.z>.5&&aShow<.5||vX.z<-.5&&aShow>=.5)discard;\n';
function inject(s, u, look, tex) {
  Object.assign(s.uniforms, u);
  s.vertexShader = VERT + (look ? 'attribute vec3 aC;varying vec3 vA;\n' : '') + (look && tex ? 'attribute vec2 aU;attribute vec2 aT;attribute vec3 aF;attribute vec2 aT0;attribute vec3 aF0;varying vec2 vU;varying vec4 vT;varying vec3 vF;varying vec3 vF0;\n' : '') + s.vertexShader
    .replace('#include <begin_vertex>', 'vec3 transformed=aMove(position,aX.x);vX=vec3(aTurn(tP,aRow(aX.x,2).x,gP),aX.yz);' + (look ? 'vA=aC;' : '') + (look && tex ? 'vU=aU;vT=vec4(aT,aT0);vF=aF;vF0=aF0;' : ''))
    .replace('#include <project_vertex>', '#include <project_vertex>\nif(aOff)gl_Position=vec4(2.,2.,2.,1.);');
  s.fragmentShader = 'varying vec3 vX;\n' + (look ? 'varying vec3 vA;\n' : '') + (look && tex ? 'varying vec2 vU;varying vec4 vT;varying vec3 vF;varying vec3 vF0;\n' + PATTERN : '') + s.fragmentShader.replace('void main() {', 'void main() {\n' + CUT);
  if (look) s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '{vec3 b=vColor.rgb,a=vA;' + (tex ? 'if(vT.x>-.5)b=mix(b,vF,pattern(floor(vT.x+.5),vU/vT.y));if(vT.z>-.5)a=mix(a,vF0,pattern(floor(vT.z+.5),vU/vT.w));' : '') + 'diffuseColor.rgb*=mix(a,b,aShow);}');
}
const withKey = (m, f, key) => { m.onBeforeCompile = f; m.customProgramCacheKey = () => key; return m; };
// Outline of the project alone, drawn around it from its lowest point on.
const RING = `uniform sampler2D mask;uniform vec2 res,mid;uniform float r,t;uniform vec3 color;
void main(){vec2 d=gl_FragCoord.xy-mid;float a=fract(atan(-d.x,-d.y)/6.28318+1.);if(a>t)discard;
  float lo=1.,hi=0.;for(int i=0;i<24;i++){float w=float(i)*(i<16?.3927:.7854),q=i<16?r:r*.5;float m=texture2D(mask,(gl_FragCoord.xy+vec2(cos(w),sin(w))*q)/res).r;lo=min(lo,m);hi=max(hi,m);}
  if(hi-lo<.5)discard;gl_FragColor=vec4(color,1.);}`;

// The outermost groups that lie wholly inside a set of parts: each moves as one.
function groupsOf(model, set) {
  const t = tree(model), out = new Map(), solid = i => model.parts[i].y1 >= model.parts[i].y0;
  for (const i of set) { const P = model.parts[i], ks = P.alias ? [P.key] : chain(P), k = ks.find(q => t.get(q).parts.every(j => set.has(j) || !solid(j))) || ks[ks.length - 1]; if (!out.has(k)) out.set(k, []); out.get(k).push(i); }
  return [...out.values()];
}
const plain = ({ id, z, seed, ...it }) => JSON.stringify(it);
const shownIn = v => v.items.filter(i => !isHidden(i, v.hide)).map(i => (i.kind === 'scatter' ? { ...i, seed: plain(i) } : i)); // the same row of trees must not jump between steps
const painted = (state, t) => t && !(state.fillTypes.find(q => q.id === t) || {}).hide;
// Volumes that are the subject of the film: painted (other than as background), or given another height, in one of the views.
export function subject(R, state) {
  const m = R.m0, on = new Set();
  for (const sc of state.schemes) { const how = heights(m, sc.paint); m.faces.forEach((f, i) => { const P = m.parts[f.part]; if (on.has(f.part) || P.y1 - P.y0 < .5) return; const q = R.look(f.part, i, sc.paint); if (painted(state, q.t) || how[f.part][0] !== 1) on.add(f.part); }); }
  return on;
}
const common = state => { const n = new Map(); for (const s of state.schemes) for (const k of new Set(s.items.filter(i => !isHidden(i, s.hide)).map(plain))) n.set(k, (n.get(k) || 0) + 1); return k => state.schemes.length > 1 && n.get(k) === state.schemes.length; };

export function prepare(R, state, n, subj) {
  const B = state.schemes[n], m0 = R.m0, st = state.style, opts = { arrow: true, color: '#d2232a', line: true, order: 'seq', ...state.video }, was = R.bag();
  let A = state.schemes[n - 1], itemsA, first = !n; const itemsB = shownIn(B);
  if (first) { // before the first view: the surroundings alone
    A = { ...B, paint: Object.fromEntries(Object.entries(B.paint).map(([k, q]) => [k, painted(state, q.t) ? { ...q, t: undefined } : q])) }; const always = common(state); itemsA = itemsB.filter(i => always(plain(i)));
  } else itemsA = shownIn(A);
  const hA = heights(m0, A.paint), hB = heights(m0, B.paint), clip = R.emptyBag(); R.mount(clip); R.style = st;
  try {
    const usedA = new Set(), usedB = new Set(), a0 = R.faceInfo(state, A, usedA), b0 = R.faceInfo(state, B, usedB), N = m0.parts.length;
    if (first) m0.faces.forEach((f, i) => { if (subj.has(f.part)) a0[i] = { ...a0[i], mode: 'h' }; });
    const visA = new Uint8Array(N), visB = new Uint8Array(N), mode = new Int8Array(N); m0.faces.forEach((f, i) => { if (a0[i].mode !== 'h') visA[f.part] = 1; if (b0[i].mode !== 'h') visB[f.part] = 1; });
    const comes = new Set(), goes = new Set(), grows = new Set();
    m0.parts.forEach((P, i) => {
      const tall = P.y1 - P.y0 > .3; if (tall && !visA[i] && visB[i]) { mode[i] = 1; comes.add(i); hA[i] = hB[i]; } else if (tall && visA[i] && !visB[i]) { mode[i] = -1; goes.add(i); hB[i] = hA[i]; }
      else if (Math.abs(hA[i][0] - hB[i][0]) > 1e-6 || Math.abs(hA[i][1] - hB[i][1]) > 1e-4) grows.add(i);
    });
    const m = hB.some(q => q[0] !== 1 || q[1]) ? deform(m0, hB) : m0; clip.m = R.m = m; const right = R.facing()[0];
    // Rising volumes come up in the colour of the model and are painted after.
    const bare = R.faceInfo(state, { ...B, paint: {}, hide: {} }, new Set());
    // ---------- colours that change
    const same = (p, q) => p.mode === q.mode && p.top.equals(q.top) && !p.grad === !q.grad && JSON.stringify(p.tex || 0) === JSON.stringify(q.tex || 0), faces = new Uint8Array(m0.faces.length), up = new Uint8Array(N), low = new Float32Array(faces.length).fill(Infinity), high = new Float32Array(faces.length).fill(-Infinity), y0 = low.slice(), y1 = high.slice();
    m0.faces.forEach((f, i) => { const k = mode[f.part]; if (k > 0) a0[i] = { ...bare[i], mode: b0[i].mode }; else if (k < 0) b0[i] = a0[i]; if (!same(a0[i], b0[i]) && (a0[i].mode !== 'h' || b0[i].mode !== 'h')) faces[i] = 1; });
    const changed = new Set(); m0.faces.forEach((f, i) => { if (faces[i]) changed.add(f.part); });
    for (let t = 0; t < m.tris; t++) { const f = m.triFace[t]; if (!faces[f]) continue; for (let v = t * 9; v < t * 9 + 9; v += 3) { const x = m.pos[v] * right.x + m.pos[v + 1] * right.y + m.pos[v + 2] * right.z, y = m.pos[v + 1]; if (x < low[f]) low[f] = x; if (x > high[f]) high[f] = x; if (y < y0[f]) y0[f] = y; if (y > y1[f]) y1[f] = y; } }
    m0.faces.forEach((f, i) => { if (faces[i] && y1[i] - y0[i] > .3) up[f.part] = 1; });
    // ---------- groups, their range and their turn
    const range = l => l.reduce((r, i) => [Math.min(r[0], m.parts[i].y0), Math.max(r[1], m.parts[i].y1)], [Infinity, -Infinity]), place = l => { const [a, b] = range(l), i = l.reduce((s, q) => (m.parts[q].y1 > m.parts[s].y1 ? q : s), l[0]); return { l, a, b, top: i }; };
    const box = new Map(); const boxOf = i => box.get(i), want = new Set([...comes, ...grows, ...goes, ...changed]);
    for (let t = 0; t < m.tris; t++) { const p = m.faces[m.triFace[t]].part; if (!want.has(p)) continue; let q = box.get(p); if (!q) box.set(p, q = [Infinity, -Infinity, Infinity, -Infinity]); for (let v = t * 9; v < t * 9 + 9; v += 3) { q[0] = Math.min(q[0], m.pos[v]); q[1] = Math.max(q[1], m.pos[v]); q[2] = Math.min(q[2], m.pos[v + 2]); q[3] = Math.max(q[3], m.pos[v + 2]); } }
    const across = g => { const q = boxOf(g.top); return q ? (q[0] + q[1]) / 2 * right.x + (q[2] + q[3]) / 2 * right.z : 0; }, line = l => { l.forEach(g => { g.x = across(g); }); l.sort((p, q) => (Math.abs(p.a - q.a) > .5 ? p.a - q.a : p.x - q.x)); l.forEach((g, i) => { g.turn = l.length > 1 ? i / (l.length - 1) : 0; }); return l; };
    const rising = line([...groupsOf(m0, comes), ...groupsOf(m0, grows)].map(place)), sinking = groupsOf(m0, goes).map(place), filling = line(groupsOf(m0, changed).map(place)), gap = l => (opts.order === 'all' || l.length < 2 ? 0 : .75 * (1 - 1 / l.length));
    const rows = Math.max(1, Math.ceil(N * ROWS / WIDE)), D = new Float32Array(WIDE * rows * 4), put = (i, r, ...v) => D.set(v, (i * ROWS + r) * 4), span = m.parts.map(P => [P.y0, P.y1]);
    const fill = new Map(); filling.forEach(g => g.l.forEach(i => fill.set(i, g)));
    m.parts.forEach((P, i) => { const [a, b] = hB[i], [c, d] = hA[i]; put(i, 0, c / a, d - b * c / a, P.y0, P.y1); put(i, 1, mode[i], 0, P.y0, subj.has(i) ? 1 : 0); put(i, 2, fill.has(i) ? fill.get(i).turn : 0, 0, 0, 0); });
    for (const g of [...rising, ...sinking]) for (const i of g.l) { D[(i * ROWS) * 4 + 2] = g.a; D[(i * ROWS) * 4 + 3] = g.b; D[(i * ROWS + 1) * 4 + 1] = g.turn || 0; }
    const data = new T.DataTexture(D, WIDE, rows, T.RGBAFormat, T.FloatType); data.needsUpdate = true;
    const u = clip.u = { anim: { value: data }, tV: { value: 1 }, tO: { value: 1 }, tP: { value: 1 }, gV: { value: gap(rising) }, gP: { value: gap(filling) } };
    // ---------- surfaces
    const tex = [...a0, ...b0].some(q => q.tex && q.mode !== 'h'), frames = tex && surfaceFrames(m), uv = [0, 0], buf = [0, 1].map(() => ({ n: 0 })), plan = new Uint8Array(faces.length); // bits: solid 1, see-through 2, both ways 4 / 8
    m0.faces.forEach((f, i) => { const p = a0[i].mode, q = b0[i].mode; plan[i] = (p === '' || q === '' ? 1 : 0) | (p === 'x' || q === 'x' ? 2 : 0); });
    for (let t = 0; t < m.tris; t++) { const k = plan[m.triFace[t]]; if (k & 1) buf[0].n++; if (k & 2) buf[1].n++; }
    buf.forEach(q => { const k = q.n * 3; Object.assign(q, { i: 0, position: new Float32Array(k * 3), normal: new Float32Array(k * 3), color: new Float32Array(k * 3), aC: new Float32Array(k * 3), aX: new Float32Array(k * 3) }); if (tex) Object.assign(q, { aU: new Float32Array(k * 2), aT: new Float32Array(k * 2).fill(-1), aT0: new Float32Array(k * 2).fill(-1), aF: new Float32Array(k * 3), aF0: new Float32Array(k * 3) }); });
    const p = V(), q = V(), r = V(), c = new T.Color(), pale = C(st.base).lerp(WHITE, .3), inks = new Map(), ink = v => { let x = inks.get(v); if (!x) inks.set(v, x = C(v)); return x; };
    const shade = (l, P, y, out, j) => { c.copy(l.top); if (l.grad && P.y1 - P.y0 > .3) c.lerpColors(pale, l.top, (y - P.y0) / (P.y1 - P.y0)); c.toArray(out, j); };
    for (let t = 0; t < m.tris; t++) {
      const f = m.triFace[t], k = plan[f]; if (!k) continue; const F = m.faces[f], P = m.parts[F.part], o = t * 9, a = a0[f], b = b0[f], g = fill.get(F.part); p.fromArray(m.pos, o); q.fromArray(m.pos, o + 3).sub(p); r.fromArray(m.pos, o + 6).sub(p); q.cross(r).normalize();
      for (let x = 0; x < 2; x++) {
        if (!(k & (1 << x))) continue; const Q = buf[x], own = x ? 'x' : '', inA = a.mode === own, inB = b.mode === own, dir = inA && inB ? 0 : inB ? 1 : -1, la = inA ? a : b, lb = inB ? b : a;
        for (let v = 0; v < 3; v++) {
          const j = Q.i * 3, X = m.pos[o + v * 3], Y = m.pos[o + v * 3 + 1], Z = m.pos[o + v * 3 + 2]; Q.position[j] = X; Q.position[j + 1] = Y; Q.position[j + 2] = Z; q.toArray(Q.normal, j); shade(lb, P, Y, Q.color, j); shade(la, P, Y, Q.aC, j);
          // Filled from the bottom of its group up; flat surfaces from one side to the other.
          const w = !faces[f] ? 0 : up[F.part] ? (Y - g.a) / Math.max(.01, g.b - g.a) : (X * right.x + Y * right.y + Z * right.z - low[f]) / Math.max(.01, high[f] - low[f]); Q.aX[j] = F.part; Q.aX[j + 1] = clamp(w); Q.aX[j + 2] = dir;
          if (tex && (la.tex || lb.tex)) { const e = Q.i * 2; placeOn(frames, F.part, t, X, Y, Z, P.y0, uv); Q.aU[e] = uv[0]; Q.aU[e + 1] = uv[1]; for (const [l, T1, F1] of [[lb, Q.aT, Q.aF], [la, Q.aT0, Q.aF0]]) if (l.tex) { T1[e] = patternNumber(l.tex.p); T1[e + 1] = l.tex.s; ink(l.tex.fg).toArray(F1, j); } }
          Q.i++;
        }
      }
    }
    const off = { polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 };
    buf.forEach((Q, x) => {
      if (!Q.n) return; const g = new T.BufferGeometry(); for (const [k, s] of [['position', 3], ['normal', 3], ['color', 3], ['aC', 3], ['aX', 3], ...(tex ? [['aU', 2], ['aT', 2], ['aT0', 2], ['aF', 3], ['aF0', 3]] : [])]) g.setAttribute(k, new T.BufferAttribute(Q[k], s));
      const mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, shadowSide: T.DoubleSide, transparent: !!x, opacity: x ? .22 : 1, depthWrite: !x, ...off }), key = 'film' + (tex ? 'tex' : ''), mesh = new T.Mesh(g, mat);
      if (x) withKey(mat, s => inject(s, u, true, tex), key + 'x'); else {
        R.shaded(mat, s => inject(s, u, true, tex), key); mesh.customDepthMaterial = withKey(new T.MeshDepthMaterial(), s => inject(s, u), 'filmdepth');
        const nm = new T.Mesh(g, withKey(new T.MeshNormalMaterial({ side: T.DoubleSide, ...off }), s => inject(s, u), 'filmnormal')); nm.frustumCulled = false; clip.solid.add(nm);
        if (opts.line && subj.size && n === state.schemes.length - 1) ring(R, clip, g, u, subj, m, st);
      }
      mesh.castShadow = !x; mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.renderOrder = x ? 8 : 0; clip.base.add(mesh);
    });
    // ---------- lines
    const E = [0, 1].map(() => ({ p: [], a: [] })), cuts = cutSets(state.cut), offA = layerTest(m, A.hide), offB = layerTest(m, B.hide);
    m.parts.forEach((P, i) => {
      const own = P.edgeLayers, cut = cuts[owner(P)], a = mode[i] > 0 ? 'h' : (first && subj.has(i) ? 'h' : R.look(i, null, A.paint).m || ''), b = R.look(i, null, B.paint).m || '';
      for (let e = 0; e < P.edges.length; e += 6) {
        const l = own ? own[e / 6] : -1, on = (w, o) => w !== 'h' && !(own ? o(P, l) : o(P)), ia = on(a, offA), ib = on(b, offB); if (!ia && !ib) continue; if (cut && cut.has(P.edgeIds[e / 6])) { clip.seenCut.push(P.e0 + e / 6); continue; } clip.seen.push(P.e0 + e / 6);
        const add = (w, show) => { const Q = E[w === 'x' ? 1 : 0]; for (let v = 0; v < 6; v++) Q.p.push(P.edges[e + v]); Q.a.push(i, show); };
        if (mode[i]) add(mode[i] > 0 ? b : a, 0); else if (ia && ib && (a === 'x') === (b === 'x')) add(b, 0); else { if (ia) add(a, -1); if (ib) add(b, 1); }
      }
    });
    if (st.edgeW > 0) { if (E[0].p.length) clip.shift.push([moving(R.line(clip.base, E[0].p, st.edge, st.edgeW), E[0].a, u), 0, st.edgeW]); if (E[1].p.length) moving(R.line(clip.base, E[1].p, C(st.edge).lerp(WHITE, .45), Math.max(.6, st.edgeW * .7)), E[1].a, u); }
    const gone = []; R.seen = clip.seen; R.seenCut = clip.seenCut; R.shift = clip.shift; R.outlineOf(st, lineTable(m), gone); if (R.cutScene) moving(R.cutScene.children[0], R.goneOf.flatMap(i => [i, 0]), u); R.groundOf(st);
    // ---------- drawn elements: the same one in both views stands still
    const left = itemsA.map(plain), stay = [], news = []; for (const it of itemsB) { const i = left.indexOf(plain(it)); if (i < 0) news.push(it); else { left[i] = null; stay.push(it); } }
    const olds = itemsA.filter((_, i) => left[i] !== null), state2 = new Map([...news.map(i => [i, 1]), ...olds.map(i => [i, -1])]); R.buildMarks(state, [...itemsB, ...olds]);
    const turns = {}; clip.moving = []; for (const g of R.marks.children) { const w = state2.get(g.userData.it); if (!w) continue; const k = w < 0 ? 'out' : trackOf(g.userData.it), l = turns[k] = turns[k] || []; l.push(g); clip.moving.push(actor(R, g, k, l.length - 1)); }
    clip.moving.forEach(a => { a.of = turns[a.k].length; });
    // ---------- an arrow above each volume that grows or shrinks
    clip.arrows = []; if (opts.arrow) for (const g of [...rising].sort((p, q) => q.b - q.a - p.b + p.a).slice(0, 12)) {
      const q = boxOf(g.top), i = g.top, now = m.parts[i].y1, before = mode[i] > 0 ? g.a : now * hA[i][0] / hB[i][0] + hA[i][1] - hB[i][1] * hA[i][0] / hB[i][0]; if (!q || Math.abs(now - before) < 1) continue; const h = R.unit * 9 / Math.max(.4, R.facing()[1].y), down = now < before, from = V(0, down ? h : 0, 0), to = V(0, down ? 0 : h, 0), col = C(opts.color);
      const o = { pts: [from, to], w: R.unit * 1.9, heads: 1, from: col, to: col, flat: R.dir.clone().cross(V(0, 1, 0)).normalize(), lift: 0 }, G = new T.Group(); for (const [x, z] of [[{ grow: R.unit * .35, from: WHITE, to: WHITE }, 0], [{}, 1]]) { const k = new T.Mesh(arrowGeometry({ ...o, ...x }), new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, transparent: true, depthTest: false, depthWrite: false })); k.renderOrder = 90 + z; k.frustumCulled = false; G.add(k); }
      G.position.set((q[0] + q[1]) / 2, 0, (q[2] + q[3]) / 2); R.marks.add(G); clip.arrows.push({ G, g, from: before, to: now, gap: R.unit * .8 });
    }
    clip.has = Object.keys(TRACKS).filter(k => ({ out: sinking.length || olds.length, vol: rising.length, paint: filling.length, line: clip.ring }[k] ?? turns[k]));
    clip.verb = rising.length && !comes.size ? 'משנים גובה' : TRACKS.vol[1]; clip.legend = [{ used: usedA, items: itemsA }, { used: usedB, items: itemsB }]; if (first) clip.legend[0].used = usedA;
    R.reset(); return Object.assign(clip, R.bag(), { u, moving: clip.moving, arrows: clip.arrows, has: clip.has, verb: clip.verb, legend: clip.legend, ring: clip.ring, before: clip.before });
  } finally { R.mount(was); }
}

// A set of lines that follows the volumes. `a`: part and, for a line that shows in one of the views only, which.
function moving(l, a, u) {
  l.geometry.setAttribute('aL', new T.InstancedBufferAttribute(new Float32Array(a), 2)); const m = l.material; Object.assign(m.uniforms, u);
  let s = m.vertexShader; s = 'attribute vec2 aL;\n' + MOVE + s.replace('void main() {', 'void main() {\nvec3 aS=aMove(instanceStart,aL.x),aE=aMove(instanceEnd,aL.x);bool aNo=aOff;if(abs(aL.y)>.5){float w=aTurn(tP,aRow(aL.x,2).x,gP);aNo=aNo||(aL.y>0.?w<.5:w>=.5);}').replace('vec4( instanceStart, 1.0 )', 'vec4( aS, 1.0 )').replace('vec4( instanceEnd, 1.0 )', 'vec4( aE, 1.0 )');
  const e = s.lastIndexOf('}'); m.vertexShader = s.slice(0, e) + 'if(aNo)gl_Position=vec4(2.,2.,2.,1.);\n}'; m.needsUpdate = true; return l;
}
function ring(R, clip, g, u, subj, m, st) {
  const mask = new T.Scene(), mat = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: u, vertexShader: VERT + 'varying float vS;void main(){vec3 p=aMove(position,aX.x);vX=vec3(aTurn(tP,aRow(aX.x,2).x,gP),aX.yz);vS=aRow(aX.x,1).w;gl_Position=aOff?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(p,1.);}', fragmentShader: 'varying vec3 vX;varying float vS;void main(){' + CUT + 'gl_FragColor=vec4(vS,0.,0.,1.);}' }), body = new T.Mesh(g, mat); body.frustumCulled = false; mask.add(body);
  const q = { mask: { value: null }, res: R.aoU.aoRes, mid: { value: new T.Vector2() }, r: { value: 1 }, t: { value: 0 }, color: { value: C(st.edge).lerp(C('#111418'), .85) } };
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: RING, uniforms: q, transparent: true, depthTest: false, depthWrite: false })); quad.frustumCulled = false; quad.renderOrder = 6; quad.visible = false; clip.base.add(quad);
  let rt = null; clip.ring = { q, quad, free() { mat.dispose(); if (rt) rt.dispose(); }, box() { const s = [Infinity, -Infinity, Infinity, -Infinity]; for (let t = 0; t < m.tris; t++) if (subj.has(m.faces[m.triFace[t]].part)) for (let v = 0; v < 9; v += 3) { const [x, y] = R.project(V().fromArray(m.pos, t * 9 + v)); s[0] = Math.min(s[0], x); s[1] = Math.max(s[1], x); s[2] = Math.min(s[2], y); s[3] = Math.max(s[3], y); } return s; } };
  clip.before = () => {
    if (!quad.visible) return; const w = R.pre.width, h = R.pre.height; if (!rt || rt.width !== w || rt.height !== h) { if (rt) rt.dispose(); rt = new T.WebGLRenderTarget(w, h, { minFilter: T.NearestFilter, magFilter: T.NearestFilter }); const b = clip.ring.box(); q.mid.value.set((b[0] + b[1]) / 2 / R.W * w, (1 - (b[2] + b[3]) / 2 / R.H) * h); }
    q.mask.value = rt.texture; q.r.value = Math.max(1, h * .0024); R.gl.setRenderTarget(rt); R.gl.setClearColor(0, 1); R.gl.render(mask, R.cam);
  };
}
// How one drawn element shows itself: f(p) with p from 0 (not there) to 1 (in place).
function actor(R, g, k, i) {
  const { it, grow, halo } = g.userData, soft = k === 'out' ? ease : pop, at = it.pts.map(p => R.toLocal(p)), mid = it.kind === 'pin' || it.stand || at.length < 2 ? at[0] : at.reduce((s, p) => s.add(p), V(0, 0, 0)).divideScalar(at.length); let set;
  if (grow) set = p => { const f = grow(Math.max(.02, ease(p))), done = new Map(); g.children.forEach((o, j) => { const key = halo && g.children.length > 2 && !j ? 'halo' : 'arrow'; if (!done.has(key)) done.set(key, f(key === 'halo' ? halo : {})); const old = o.geometry; o.geometry = done.get(key) || old; if (o.geometry !== old) old.dispose(); }); };
  else if (it.kind === 'scatter') {
    const all = g.children.map(o => { o.frustumCulled = false; return Array.from({ length: o.count }, (_, j) => { const x = new T.Matrix4(); o.getMatrixAt(j, x); return x; }); }), s = new T.Matrix4(), t = new T.Matrix4();
    set = p => g.children.forEach((o, j) => { all[j].forEach((x, n) => { const w = o.count > 1 ? n / (o.count - 1) * .7 : 0, z = Math.max(1e-4, soft((p - w) / (o.count > 1 ? .3 : 1))); s.makeScale(z, z, z); o.setMatrixAt(n, t.multiplyMatrices(x, s)); }); o.instanceMatrix.needsUpdate = true; });
  } else set = p => { const z = Math.max(1e-4, (it.kind === 'area' ? ease : soft)(p)); g.scale.setScalar(z); g.position.copy(mid).multiplyScalar(1 - z); };
  let was = -1; return { k, i, of: 1, set(p) { p = clamp(p); if (p === was) return; was = p; g.visible = p > 0; if (p > 0) set(p); } };
}

// ---------- time
// Where each part of a step begins and how long it takes, as shares of the step.
export function timing(clip, vid = {}) {
  const w = clip.has.map(k => TRACKS[k][2]), out = {}; let t = 0; clip.has.forEach((k, i) => { out[k] = [t, w[i]]; t += w[i] * (k === 'line' ? 1 : .72); });
  const last = clip.has[clip.has.length - 1], end = last ? out[last][0] + out[last][1] : 1; for (const k in out) out[k] = [.03 + out[k][0] / end * .85, out[k][1] / end * .85];
  for (const k in vid.t || {}) if (out[k]) out[k] = vid.t[k]; return out;
}
export function setTime(R, clip, times, f) {
  const at = k => (times[k] ? clamp((f - times[k][0]) / times[k][1]) : 1), u = clip.u; u.tV.value = at('vol'); u.tO.value = at('out'); u.tP.value = at('paint');
  for (const a of clip.moving) { const p = at(a.k), g = a.of > 1 ? .6 : 0, q = (p - (a.of > 1 ? a.i / (a.of - 1) : 0) * g) / (1 - g); a.set(a.k === 'out' ? 1 - clamp(p) : q); }
  for (const { G, g, from, to, gap } of clip.arrows) { const x = clamp((u.tV.value - g.turn * u.gV.value) / (1 - u.gV.value)), s = Math.min(1, x * 7, (1 - x) * 7); G.visible = s > 0; if (s > 0) { G.scale.setScalar(ease(s)); G.position.y = from + (to - from) * ease(x) + gap; } }
  if (clip.ring) { const p = at('line'); clip.ring.quad.visible = p > 0; clip.ring.q.t.value = p >= 1 ? 2 : ease(p); }
  R.reset();
}
export function free(R, clip) { if (clip.ring) clip.ring.free(); clip.u.anim.value.dispose(); clip.base.traverse(o => { if (o.customDepthMaterial) o.customDepthMaterial.dispose(); }); R.drop(clip); }
