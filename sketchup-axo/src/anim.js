import { dress, edgeFacts, partInks } from './edges.js';
// One step of the film: the way from one view to the next, worked out from what differs between them.
// All geometry is prepared once; moving on only changes a few uniforms and the drawn elements.
import * as T from 'three';
import { EFFECTS, effectOf, land, corn } from './effects.js';
import { divide, pieces, caps } from './pieces.js';
import { heights, deform, tree, chain } from './heights.js';
import { cutSets, owner } from './lines.js';
import { ringSets, farFirst, clipped, capInk, CAP_LINE } from './render.js';
import { cutsIn, planeOf, reach, closing, withFaces, cutAway } from './section.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { layerTest, isHidden } from './layers.js';
import { PATTERN, patternNumber, surfaceFrames, placeOn } from './textures.js';
import { arrowGeometry } from './shapes.js';

const V = (x, y, z) => new T.Vector3(x, y, z), C = c => new T.Color(c), WHITE = C('#ffffff'), WIDE = 1024;
export const ROWS = 6; // of the table of the movement, for each part
const clamp = x => Math.min(1, Math.max(0, x));
export const ease = x => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const pop = x => { x = clamp(x); const c = 1.4; return x <= 0 ? 0 : 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; }; // a little past the end and back
const spring = x => { x = clamp(x); return x >= 1 ? 1 : 1 - Math.cos(x * 14) * Math.exp(-5.5 * x) * (1 - x); };
// In steps of about three metres, at least two and at most fourteen.
const floors = (x, h) => { x = clamp(x); const n = Math.min(14, Math.max(2, Math.round(h / 3))), i = Math.floor(x * n); return x >= 1 ? 1 : (i + ease((x * n - i) * 1.5)) / n; };
export const TRACKS = { out: ['מה שנעלם', .5], vol: ['נפחים', 1.7], size: ['גובה', 1.4], paint: ['צביעה', 1], cut: ['חתך', 1.6], area: ['פוליגונים', .8], arrow: ['חצים', 1.1], plant: ['עצים', .9], man: ['אנשים', 1], car: ['מכוניות', 1], sign: ['סימונים וטקסט', .7], line: ['קו מתאר', 1.2], focus: ['מיקוד', 1], explode: ['פירוק לקומות', 1], waves: ['גלים', 1], sun: ['שמש', 1], cam: ['זום', 1], turn: ['תנועת מצלמה', 1] };
// Not in the row of things that happen one after the other: about during the whole step, or added to it.
export const APART = { man: [0, 1], car: [0, 1], waves: [0, 1], focus: [.1, .8], explode: [.1, .8], sun: [.05, .9], cam: [0, .85], turn: [0, .3] };
export const EXTRA = ['line', 'focus', 'explode', 'waves', 'sun', 'cam'];
const trackOf = it => ({ area: 'area', arrow: 'arrow', scatter: { tree: 'plant', car: 'car' }[it.what] || 'man' })[it.kind] || 'sign';

// Row 0: height in the view before = x * y + y0; bottom and top of the group. Row 1: comes 1 / goes -1 / stays 0, how far it is, own bottom, part of the project.
// Row 2: how far the painting is, effect of the volume, effect of the painting. Row 3: centre of the group, then what its effect needs: width and hop, or the number of storeys and of blocks.
// Row 4: taken apart into storeys: metres up and aside for each, how many there are, and how far (0 to 1).
// Row 5: which of the section cuts take from this part.
// aK: the storey and the block a point belongs to; 1 for a face that only closes a piece, -1 for a line that shows when all is in place; .1 to .4 for the face that closes cut 1 to 4.
const MOVE = `uniform vec4 cutP[4];vec3 aAt;uniform highp sampler2D anim;uniform float far;uniform vec3 aside;in vec3 aK;bool aOff;float aFade;float aPen;float aG;
vec4 aRow(float i,int r){int k=int(i+.5)*${ROWS}+r;return texelFetch(anim,ivec2(k%${WIDE},k/${WIDE}),0);}
vec3 aMove0(vec3 p,float i){vec4 a=aRow(i,0),b=aRow(i,1);float v=b.y;aOff=aK.z>.5;aFade=1.;aPen=-1.;aG=0.;
  if(abs(b.x)<.5){p.y=mix(a.x*p.y+a.y,p.y,v);return p;}
  if(v<=0.){aOff=true;return p;}
  int f=int(aRow(i,2).y+.5);
  if(f==0){float top=mix(a.z,a.w,v);aOff=aOff||top<b.z-.001;p.y=min(p.y,top);}
  else if(f==1)p.y+=(1.-v)*far;
  else if(f==2)p.y=a.z+(p.y-a.z)*v;
  else if(f==3){vec3 c=vec3(aRow(i,3).x,a.z,aRow(i,3).y);p=c+(p-c)*v;}
  else if(f==4){p+=aside*(1.-v);aFade=v;}
  else if(f==5)aFade=v;
  else if(f==7){vec4 e=aRow(i,3);vec3 c=vec3(e.x,a.z,e.y);p=c+(p-c)*vec3(e.z,v,e.z);p.y+=e.w;}
  else if(f>7){if(v>=1.)return p;vec4 e=aRow(i,3);float n=f==8?e.z:e.w,k=f==8?aK.x:aK.y,d=clamp(2.6/n,.1,.7),w=clamp((v-k/max(1.,n-1.)*(1.-d))/d,0.,1.);
    aOff=w<=0.||aK.z<-.5;float q=(1.-w)*(1.-w)*(1.-w);if(f==9){p.y+=q*far*.09;aFade=min(1.,w*2.5);return p;}float h=fract(sin(k*12.9898+e.x)*43758.5453)-.5,t=h*q*.9;
    vec2 g=p.xz-e.xy;p.xz=e.xy+vec2(g.x*cos(t)-g.y*sin(t),g.x*sin(t)+g.y*cos(t))+aside.xz*q*h*1.6;p.y+=q*far*.32;}
  else{vec4 e=aRow(i,3);aG=.7*(p.y-a.z)/max(.01,a.w-a.z)+.3*(dot(p.xz-e.xy,normalize(aside.xz))/max(.01,e.z)*.5+.5);aPen=v*1.5;aFade=v>=1.?1.:(v*1.5-.38-aG)*9.+.5;} // the pen goes up along the volume, its faces follow
  return p;}
vec3 aMove(vec3 p,float i){bool aGo=false;if(aK.z>.05&&aK.z<.45&&abs(cutP[int(aK.z*10.+.5)-1].y)>.5){vec3 t=aMove0(vec3(p.x,aRow(i,0).w,p.z),i);aGo=aOff||t.y<p.y;}
  float aY=p.y;p=aMove0(p,i);if(aK.z>.05&&aK.z<.45&&abs(cutP[int(aK.z*10.+.5)-1].y)>.5){p.y=aY;aOff=aGo;}vec4 x=aRow(i,4);if(x.w>0.){vec4 b=aRow(i,1);if(abs(b.x)<.5||b.y>=1.){aOff=aK.z<-.5;float n=max(1.,x.z-1.),e=clamp(x.w*1.6-.6*(1.-aK.x/n),0.,1.);e=e*e*(3.-2.*e);p.y+=x.x*aK.x*e;p.xz+=aside.xz*x.y*(mod(aK.x,2.)<.5?-1.:1.)*e;}}aAt=p;return p;}
bool aCut(float i,int k){return aRow(i,5)[k]>.5&&int(aK.z*10.+.5)!=k+1;}
float aFar(int k,vec3 p){return dot(cutP[k].xyz,p)-cutP[k].w;}
vec4 aCuts(float i){vec4 q=vec4(-1.);for(int k=0;k<4;k++)if(aCut(i,k))q[k]=aFar(k,aAt);return q;}
`;
const VOLUME = { rise: 0, floors: 0, sink: 0, drop: 1, fly: 1, stretch: 2, pop: 3, shrink: 3, slide: 4, fade: 5, draw: 6, popcorn: 7, cards: 8, unstack: 8, blocks: 9 }, COAT = { up: 0, down: 1, side: 2, center: 3, fade: 4, scan: 5 };
// Fading is done by leaving out a share of the samples of each pixel, so shadows fade along.
const GRAIN = 'uniform float seed;float aGrain(){return fract(seed+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))));}\n';
const VERT = 'attribute vec3 aX;attribute float aZ;varying vec3 vX;varying vec2 vY;varying vec4 vQ;\n' + MOVE, FRAG = 'varying vec3 vX;varying vec2 vY;varying vec4 vQ;';
// How far the new colour has come at this vertex: vX.x against the place vX.y. In a plain exchange (vY.y) all of it changes at once.
const COATED = 'vQ=aCuts(aX.x);vec4 aR=aRow(aX.x,2);float aW=aR.z<.5||aR.z>4.5?aX.y:aR.z<1.5?1.-aX.y:aR.z<2.5?aZ:aZ;vX=vec3(aR.x,aW,aX.z);vY=vec2(aFade,aR.z>4.5?3.:aR.z>3.5?2.:aR.z>2.5?1.:0.);';
const SHOWN = 'float aP=vY.y>.5&&vY.y<1.5?abs(vX.y-.5)*2.:vX.y;float aShow=vX.x>=1.?1.:vX.x<=0.?0.:vY.y>1.5&&vY.y<2.5?vX.x:smoothstep(aP-.004,aP+.004,vX.x*1.01-.005);\n';
// `whole`: the passes that lines and shading are read from take a fading surface as there or not there.
const CUT = whole => 'if(max(max(vQ.x,vQ.y),max(vQ.z,vQ.w))>.0005)discard;\n' + SHOWN + (whole ? 'float aT=.5;' : 'float aT=vY.y>1.5&&vY.y<2.5?1.-aGrain():.5;') + `if(vX.z>.5&&aShow<aT||vX.z<-.5&&aShow>=aT||vY.x<1.&&vY.x<=${whole ? '.5' : 'aGrain()'})discard;\n`;
function inject(s, u, look, tex, whole, glass) {
  Object.assign(s.uniforms, u);
  s.vertexShader = VERT + (look ? 'attribute vec3 aC;varying vec3 vA;\n' : '') + (glass ? 'attribute vec2 aO;varying vec2 vO;\n' : '') + (look && tex ? 'attribute vec2 aU;attribute vec2 aT;attribute vec3 aF;attribute vec2 aT0;attribute vec3 aF0;varying vec2 vU;varying vec4 vT;varying vec3 vF;varying vec3 vF0;\n' : '') + s.vertexShader
    .replace('#include <begin_vertex>', 'vec3 transformed=aMove(position,aX.x);' + COATED + (look ? 'vA=aC;' : '') + (glass ? 'vO=aO;' : '') + (look && tex ? 'vU=aU;vT=vec4(aT,aT0);vF=aF;vF0=aF0;' : ''))
    .replace('#include <project_vertex>', '#include <project_vertex>\nif(aOff)gl_Position=vec4(2.,2.,2.,1.);');
  s.fragmentShader = FRAG + '\n' + GRAIN + (look ? 'varying vec3 vA;\n' : '') + (glass ? 'varying vec2 vO;\n' : '') + (look && tex ? 'varying vec2 vU;varying vec4 vT;varying vec3 vF;varying vec3 vF0;\n' + PATTERN : '') + s.fragmentShader.replace('void main() {', 'void main() {\n' + CUT(whole) + (glass === 'shade' ? 'if(aGrain()>=mix(vO.x,vO.y,aShow)*.7)discard;\n' : ''));
  if (look) s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '{vec3 b=vColor.rgb,a=vA;' + (glass ? 'diffuseColor.a=mix(vO.x,vO.y,aShow);' : '') + (tex ? 'if(vT.x>-.5)b=mix(b,vF,pattern(floor(vT.x+.5),vU/vT.y));if(vT.z>-.5)a=mix(a,vF0,pattern(floor(vT.z+.5),vU/vT.w));' : '') + 'diffuseColor.rgb*=mix(a,b,aShow);if(vY.y>2.5&&vX.x>0.&&vX.x<1.&&abs(vX.z)<.5){float d=(vX.y-vX.x)*15.;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.25,1.4,1.5),exp(-d*d)*.95);}}');
}
const withKey = (m, f, key) => { m.onBeforeCompile = f; m.customProgramCacheKey = () => key; return m; };
// Outline of the project alone, drawn around it from its lowest point on.
const RING = `uniform sampler2D mask;uniform vec2 res,mid;uniform vec2 tall;uniform float r,t,how;uniform vec3 color;
void main(){vec2 d=gl_FragCoord.xy-mid;float a=fract(atan(-d.x,-d.y)/6.28318+1.);if(how>.5&&how<1.5)a=min(a,1.-a)*2.;if(how>1.5&&how<2.5)a=(gl_FragCoord.y-tall.x)/(tall.y-tall.x)*.96+.02;if(how<2.5&&a>t)discard;if(how>3.5&&how<4.5&&(a>t*1.3||a<t*1.3-.3))discard;
  float lo=1.,hi=0.;for(int i=0;i<24;i++){float w=float(i)*(i<16?.3927:.7854),q=i<16?r:r*.5;vec2 s=vec2(cos(w),sin(w))*q;float m=texture2D(mask,(gl_FragCoord.xy+s)/res).r;hi=max(hi,m);if(m<.5)lo=min(lo,texture2D(mask,(gl_FragCoord.xy+s*2.4)/res).r);} // a chink narrower than the line is not an outside
  if(hi-lo<.5)discard;gl_FragColor=vec4(color,how>4.5||how>2.5&&how<3.5?min(1.,t):1.);}`;

// The outermost groups that lie wholly inside a set of parts: each moves as one.
// `alone`: groups that were taken out of the one they are in, to move by themselves.
function groupsOf(model, set, alone = []) {
  const t = tree(model), out = new Map(), solid = i => model.parts[i].y1 >= model.parts[i].y0;
  for (const i of set) { const P = model.parts[i], ks = P.alias ? [P.key] : chain(P), k = ks.find(q => t.get(q).parts.every(j => set.has(j) || !solid(j))) || ks[ks.length - 1]; if (!out.has(k)) out.set(k, []); out.get(k).push(i); }
  for (const k of [...alone].sort((a, b) => b.length - a.length)) { if (out.has(k)) continue; const mine = []; for (const [q, l] of out) { if (!k.startsWith(q + '/')) continue; const own = l.filter(i => !model.parts[i].alias && (model.parts[i].key === k || model.parts[i].key.startsWith(k + '/'))); if (!own.length) continue; mine.push(...own); const rest = l.filter(i => !own.includes(i)); if (rest.length) out.set(q, rest); else out.delete(q); } if (mine.length) out.set(k, mine); }
  return [...out].map(([k, l]) => ({ k, l }));
}
const plain = ({ id, z, seed, ...it }) => JSON.stringify(it);
// The same row of trees must not jump between steps: it grows as in the first view that has it, which is how that view looks in the still picture.
const rowsOf = state => { const m = new Map(); for (const s of state.schemes) for (const i of s.items) if (i.kind === 'scatter') { const k = plain(i); if (!m.has(k)) m.set(k, i.seed || i.id); } return m; };
const shownIn = (v, rows) => v.items.filter(i => !isHidden(i, v.hide)).map(i => (i.kind === 'scatter' ? { ...i, seed: rows.get(plain(i)) } : i));
const painted = (state, t) => t && !(state.fillTypes.find(q => q.id === t) || {}).hide;
// Volumes that are the subject of the film: painted (other than as background), or given another height, in one of the views.
// The ground of the site, a park or a hill, stays where it is also when it is painted.
function grounds(m, list) {
  const at = new Map([...list].map(i => [i, { b: [Infinity, -Infinity, Infinity, -Infinity], up: 0, high: 0 }])), on = new Set();
  for (let t = 0; t < m.tris; t++) { const i = m.faces[m.triFace[t]].part, q = at.get(i); if (!q) continue; const p = m.pos, o = t * 9; for (let v = o; v < o + 9; v += 3) { q.b[0] = Math.min(q.b[0], p[v]); q.b[1] = Math.max(q.b[1], p[v]); q.b[2] = Math.min(q.b[2], p[v + 2]); q.b[3] = Math.max(q.b[3], p[v + 2]); } const a = Math.abs((p[o + 3] - p[o]) * (p[o + 8] - p[o + 2]) - (p[o + 5] - p[o + 2]) * (p[o + 6] - p[o])); q.up += a; q.high += a * ((p[o + 1] + p[o + 4] + p[o + 7]) / 3 - m.parts[i].y0); }
  for (const [i, { b, up, high }] of at) { const h = m.parts[i].y1 - m.parts[i].y0, w = Math.min(b[1] - b[0], b[3] - b[2]); if (m.parts[i].alias) continue; if ((h < 2 && w > h * 12) || (w > h * 8 && high < up * h * .5)) on.add(i); } return on; // a slab of paving; or a wide piece that is mostly much lower than its top
}
export function subject(R, state) {
  const m = R.m0, on = new Set(), tall = new Set();
  for (const sc of state.schemes) { const how = heights(m, sc.paint); m.faces.forEach((f, i) => { const P = m.parts[f.part]; if (on.has(f.part) || P.y1 - P.y0 < .5) return; const q = R.look(f.part, i, sc.paint); if (how[f.part][0] !== 1) tall.add(f.part); if (painted(state, q.t) || how[f.part][0] !== 1) on.add(f.part); }); }
  for (const i of grounds(m, on)) if (!tall.has(i)) on.delete(i); return on;
}
const common = state => { const n = new Map(); for (const s of state.schemes) for (const k of new Set(s.items.filter(i => !isHidden(i, s.hide)).map(plain))) n.set(k, (n.get(k) || 0) + 1); return k => state.schemes.length > 1 && n.get(k) === state.schemes.length; };

// ---------- the camera on its way from the angle of one view to that of the next: around the project, and between parallel and perspective through a lens that gets longer and longer
const RAD = Math.PI / 180, LONG = .004, mix = (a, b, p) => a + (b - a) * p;
function posture(c) { const d = c.eye.map((v, i) => v - c.target[i]), dist = Math.hypot(...d), [x, y, z] = d.map(v => v / dist), up = Math.abs(z) > .999, side = up ? -Math.sign(z) : 1; return { turn: up ? Math.atan2(c.up[1] * side, c.up[0] * side) : Math.atan2(y, x), rise: Math.asin(Math.max(-1, Math.min(1, z))), dist, lens: c.persp ? Math.tan(c.fov * RAD / 2) : 0, tall: c.persp ? 2 * dist * Math.tan(c.fov * RAD / 2) : c.height }; }
export function between(a, b, p) {
  if (p <= 0) return a; if (p >= 1) return b; const A = posture(a), B = posture(b); let d = B.turn - A.turn; d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI;
  const turn = A.turn + d * p, rise = mix(A.rise, B.rise, p), tall = A.tall * (B.tall / A.tall) ** p, target = a.target.map((v, i) => mix(v, b.target[i], p)), flat = !a.persp && !b.persp, lens = Math.max(LONG, mix(A.lens, B.lens, p)), dist = flat ? mix(A.dist, B.dist, p) : tall / 2 / lens;
  const [s, c, S, K] = [Math.sin(turn), Math.cos(turn), Math.sin(rise), Math.cos(rise)], pose = { eye: [target[0] + K * c * dist, target[1] + K * s * dist, target[2] + S * dist], target, up: [-S * c, -S * s, K], w: b.w, h: b.h }; return flat ? { ...pose, persp: false, height: tall } : { ...pose, persp: true, fov: 2 * Math.atan(lens) / RAD, away: true };
}
const point = (R, c) => { if (R.camData !== c) R.setCamera(c); };

// Volumes that are to be built in a step after n, chosen in the picture (vid.rise): till then they are not there.
const later = (state, m, n) => new Set(state.schemes.slice(n + 1).flatMap(s => ((s.vid || {}).rise || []).flatMap(k => partsOf(m, k))));

// All that the clip of step n is made of, besides what the whole film shares: as long as it is the same, the clip can stay.
export function basis(R, state, n, subj, cams) {
  const m = R.m0, rows = rowsOf(state), all = common(state), of = i => { const s = state.schemes[i]; if (!s) return 0; const v = s.vid || {}; return [s.name, s.paint, s.items, s.hide, s.alt, state.alts, cutsIn(state, s), (v.explode || []).map(q => q.key), v.alone, s.items.map(q => (q.kind === 'scatter' ? rows.get(plain(q)) : 0)), cams[i]]; };
  return JSON.stringify([of(n - 1), of(n), n ? 0 : state.schemes[n].items.map(i => all(plain(i))), [...later(state, m, n - 1)], [...later(state, m, n)], [...subj]]);
}

// The surfaces of the whole city go into every clip, and mostly they are the same: each such list is kept once, for all the clips that use it.
// Directions and colours are kept in 16 bits, far finer than a screen can show; the points of the model stay exact.
const lists = new Set(), SMALL = { normal: Int16Array, color: Uint16Array, aC: Uint16Array, aZ: Uint16Array };
const equal = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; };
function once(g, from, size, name) {
  let l = from; const Kind = SMALL[name]; if (Kind) { const top = Kind === Int16Array ? 32767 : 65535; let fits = true; for (let i = 0; i < from.length && fits; i++) fits = from[i] <= 1 && from[i] >= (top === 65535 ? 0 : -1); if (fits) { l = new Kind(from.length); for (let i = 0; i < l.length; i++) l[i] = Math.round(from[i] * top); } }
  for (const q of lists) if (q.at.itemSize === size && q.l.length === l.length && q.l.constructor === l.constructor && !g.userData.shared.includes(q) && equal(q.l, l)) { q.users++; g.userData.shared.push(q); return q.at; }
  const q = { l, at: new T.BufferAttribute(l, size, l !== from), users: 1 }; lists.add(q); g.userData.shared.push(q); return q.at;
}
// Lets go of the lists of a clip; what others still use stays on the graphics card.
function letGo(clip) {
  const seen = new Set(); clip.base.traverse(o => { const g = o.geometry; if (!g || !g.userData.shared || seen.has(g)) return; seen.add(g); for (const q of g.userData.shared) { if (--q.users) { for (const k in g.attributes) if (g.attributes[k] === q.at) g.deleteAttribute(k); } else lists.delete(q); } });
}
export const kept = () => [...lists].reduce((n, q) => n + q.l.byteLength, 0);

export function prepare(R, state, n, subj, cams) {
  point(R, cams[n]); const rows0 = rowsOf(state), turning = n > 0 && JSON.stringify(cams[n]) !== JSON.stringify(cams[n - 1]);
  let m0 = R.m0; const B = state.schemes[n], st = state.style, opts = { arrow: false, color: '#d2232a', line: true, order: 'seq', ...state.video }, alone = (B.vid || {}).alone || [], was = R.bag();
  let A = state.schemes[n - 1], itemsA, first = !n; const toLocal = p => R.toLocal(p), planesOf = l => l.map(c => planeOf(R.m0, c, toLocal)), standing = (l, sc) => { const q = planesOf(cutsIn(state, sc)); return l.filter(i => !cutAway(i, q, toLocal)); }, itemsB = standing(shownIn(B, rows0), B);
  if (first) { // before the first view: the surroundings alone
    A = { ...B, paint: Object.fromEntries(Object.entries(B.paint).map(([k, q]) => [k, painted(state, q.t) ? { ...q, t: undefined } : q])) }; const always = common(state); itemsA = itemsB.filter(i => always(plain(i)));
  } else itemsA = standing(shownIn(A, rows0), A);
  const hA = heights(m0, A.paint), hB = heights(m0, B.paint), clip = R.emptyBag(); R.mount(clip); R.style = st;
  try {
    // ---------- section cuts: one that is in both views stands, the others move in or out. A cut that leaves while another comes the same way moves over to it.
    const slots = clip.slots = [], cA = cutsIn(state, A), cB = cutsIn(state, B); if (cA.length || cB.length) {
      const M = hB.some(q => q[0] !== 1 || q[1]) ? deform(m0, hB) : m0, plane = c => ({ ...planeOf(M, c, toLocal), c }), old = cA.filter(c => !cB.some(q => q.id === c.id)).map(plane);
      for (const c of cB) { const q = plane(c), stays = cA.some(o => o.id === c.id), i = stays ? -1 : old.findIndex(o => o.n.every((v, k) => Math.abs(v - q.n[k]) < 1e-4) && String(o.c.only || '') === String(c.only || '')); if (stays) Object.assign(q, { from: q.d, to: q.d, floors: q.floors || plane(cA.find(o => o.id === c.id)).floors }); else Object.assign(q, { from: i < 0 ? null : old.splice(i, 1)[0].d, to: q.d }); slots.push(q); }
      for (const q of old) slots.push(Object.assign(q, { from: q.d, to: null, leaves: true })); slots.splice(4);
      for (const q of slots) { q.by = reach(M, q); const end = Math.max(q.d, ...[...q.by.values()].map(e => e.hi)) + .05; if (q.from === null) q.from = end; if (q.to === null) q.to = end; q.end = end; q.plane = new T.Plane(V(...q.n).negate(), 0); }
      const w = withFaces(M, slots); clip.capFace = w.at; m0 = { ...m0, faces: w.m.faces, glass: null }; R.m = m0; clip.planes = R.planes = slots;
    }
    const usedA = new Set(), usedB = new Set(), a0 = R.faceInfo(state, A, usedA), b0 = R.faceInfo(state, B, usedB), N = m0.parts.length; for (const q of slots) if (q.leaves || !cA.some(c => c.id === q.id)) m0.faces.forEach((f, i) => { if (f.cap === q.id) { if (q.leaves) b0[i] = { ...a0[i], mode: b0[i].mode }; else a0[i] = { ...b0[i], mode: a0[i].mode }; } });
    if (first) m0.faces.forEach((f, i) => { if (subj.has(f.part)) a0[i] = { ...a0[i], mode: 'h' }; });
    const notYet = later(state, m0, n - 1), stillNot = clip.later = later(state, m0, n); if (notYet.size) m0.faces.forEach((f, i) => { if (notYet.has(f.part)) a0[i] = { ...a0[i], mode: 'h' }; if (stillNot.has(f.part)) b0[i] = { ...b0[i], mode: 'h' }; });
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
    const same = (p, q) => p.mode === q.mode && p.a === q.a && p.top.equals(q.top) && !p.grad === !q.grad && JSON.stringify(p.tex || 0) === JSON.stringify(q.tex || 0), faces = new Uint8Array(m0.faces.length), up = new Uint8Array(N), low = new Float32Array(faces.length).fill(Infinity), high = new Float32Array(faces.length).fill(-Infinity), y0 = low.slice(), y1 = high.slice();
    m0.faces.forEach((f, i) => { const k = mode[f.part]; if (k > 0) a0[i] = { ...bare[i], mode: b0[i].mode }; else if (k < 0) b0[i] = a0[i]; if (!same(a0[i], b0[i]) && (a0[i].mode !== 'h' || b0[i].mode !== 'h')) faces[i] = 1; });
    const changed = new Set(); m0.faces.forEach((f, i) => { if (faces[i]) changed.add(f.part); });
    for (let t = 0; t < m.tris; t++) { const f = m.triFace[t]; if (!faces[f]) continue; for (let v = t * 9; v < t * 9 + 9; v += 3) { const x = m.pos[v] * right.x + m.pos[v + 1] * right.y + m.pos[v + 2] * right.z, y = m.pos[v + 1]; if (x < low[f]) low[f] = x; if (x > high[f]) high[f] = x; if (y < y0[f]) y0[f] = y; if (y > y1[f]) y1[f] = y; } }
    if (slots.length) { const of = new Map(); m0.faces.forEach((f, i) => { if (f.cap && faces[i]) of.set(f.part, [...(of.get(f.part) || []), i]); }); if (of.size) for (let t = 0; t < m.tris; t++) { const l = of.get(m.faces[m.triFace[t]].part); if (l) for (const f of l) for (let v = t * 9; v < t * 9 + 9; v += 3) { const x = m.pos[v] * right.x + m.pos[v + 1] * right.y + m.pos[v + 2] * right.z, y = m.pos[v + 1]; low[f] = Math.min(low[f], x); high[f] = Math.max(high[f], x); y0[f] = Math.min(y0[f], y); y1[f] = Math.max(y1[f], y); } } }
    m0.faces.forEach((f, i) => { if (faces[i] && y1[i] - y0[i] > .3) up[f.part] = 1; });
    // ---------- groups, their range and their turn
    const range = l => l.reduce((r, i) => [Math.min(r[0], m.parts[i].y0), Math.max(r[1], m.parts[i].y1)], [Infinity, -Infinity]), place = ({ k, l }) => { const [a, b] = range(l), i = l.reduce((s, q) => (m.parts[q].y1 > m.parts[s].y1 ? q : s), l[0]); return { k, l, a, b, top: i }; };
    const box = new Map(); const boxOf = i => box.get(i), want = new Set([...comes, ...grows, ...goes, ...changed]);
    for (let t = 0; t < m.tris; t++) { const p = m.faces[m.triFace[t]].part; if (!want.has(p)) continue; let q = box.get(p); if (!q) box.set(p, q = [Infinity, -Infinity, Infinity, -Infinity]); for (let v = t * 9; v < t * 9 + 9; v += 3) { q[0] = Math.min(q[0], m.pos[v]); q[1] = Math.max(q[1], m.pos[v]); q[2] = Math.min(q[2], m.pos[v + 2]); q[3] = Math.max(q[3], m.pos[v + 2]); } }
    const across = g => { const q = boxOf(g.top); return q ? (q[0] + q[1]) / 2 * right.x + (q[2] + q[3]) / 2 * right.z : 0; }, line = l => { l.forEach(g => { g.x = across(g); }); l.sort((p, q) => (Math.abs(p.a - q.a) > .5 ? p.a - q.a : p.x - q.x)); l.forEach((g, i) => { g.turn = l.length > 1 ? i / (l.length - 1) : 0; }); return l; };
    const rising = line(groupsOf(m0, comes, alone).map(place)), sizing = line(groupsOf(m0, grows, alone).map(place)), sinking = groupsOf(m0, goes).map(place), filling = line(groupsOf(m0, changed, alone).map(place)), gap = l => (opts.order === 'all' || l.length < 2 ? 0 : .75 * (1 - 1 / l.length));
    const rows = Math.max(1, Math.ceil(N * ROWS / WIDE)), D = new Float32Array(WIDE * rows * 4), data = new T.DataTexture(D, WIDE, rows, T.RGBAFormat, T.FloatType), put = (i, r, ...v) => D.set(v, (i * ROWS + r) * 4), span = m.parts.map(P => [P.y0, P.y1]);
    const fill = new Map(); filling.forEach(g => { g.side = [Infinity, -Infinity]; g.l.forEach(i => fill.set(i, g)); }); m0.faces.forEach((f, i) => { if (faces[i]) { const n = fill.get(f.part).side; n[0] = Math.min(n[0], low[i]); n[1] = Math.max(n[1], high[i]); } });
    m.parts.forEach((P, i) => { const [a, b] = hB[i], [c, d] = hA[i]; put(i, 0, c / a, d - b * c / a, P.y0, P.y1); put(i, 1, mode[i], 1, P.y0, subj.has(i) ? 1 : 0); put(i, 2, 1, 0, 0, 0); put(i, 5, ...[0, 1, 2, 3].map(k => (slots[k] ? slots[k].on[i] : 0))); });
    for (const g of [...rising, ...sinking]) { const q = g.l.map(boxOf).filter(Boolean), x = [0, 1, 2, 3].map(n => Math[n % 2 ? 'max' : 'min'](...q.map(v => v[n]))); g.half = Math.abs((x[1] - x[0]) * right.x) / 2 + Math.abs((x[3] - x[2]) * right.z) / 2; for (const i of g.l) { D[(i * ROWS) * 4 + 2] = g.a; D[(i * ROWS) * 4 + 3] = g.b; put(i, 3, (x[0] + x[1]) / 2, (x[2] + x[3]) / 2, 0, 0); } }
    const apart = new Map(); for (const g of [...rising, ...sinking]) { g.cut = divide(m, g.l, g.a, g.b); for (const i of g.l) apart.set(i, g.cut); }
    clip.open = new Map(); for (const { key } of (B.vid || {}).explode || []) { const l = partsOf(m, key); if (!l.length) continue; const [a, b] = range(l), cut = divide(m, l, a, b); clip.open.set(key, { l, n: cut.floors }); for (const i of l) apart.set(i, cut); for (const g of [...rising, ...sinking]) if (g.l.every(i => l.includes(i))) g.cut = cut; }
    // What moves by itself: volumes write their progress into the table, drawn elements are changed directly.
    const cast = clip.cast = [], many = (l, k, set) => l.forEach((g, i) => cast.push({ k, id: g.k, name: { group: g.k, parts: g.l }, turn: g.turn || 0, gap: k === 'out' ? 0 : gap(l), set: set(g) }));
    const vol = g => (v, fx) => { const whole = VOLUME[fx] > 7, [sx, sy, hop] = fx === 'popcorn' ? corn(v) : fx === 'draw' ? [g.half, 0, 0] : whole ? [g.cut.floors, v, 0] : [0, 0, 0], w = fx === 'floors' ? floors(v, g.b - g.a) : fx === 'drop' ? land(v) : fx === 'pop' ? pop(v) : fx === 'popcorn' || whole ? sy : ease(v); for (const i of g.l) { D[(i * ROWS + 3) * 4 + 2] = sx; D[(i * ROWS + 3) * 4 + 3] = whole ? g.cut.blocks : hop * R.unit * 12; D[(i * ROWS + 1) * 4 + 1] = v <= 0 ? 0 : Math.max(1e-4, w); D[(i * ROWS + 2) * 4 + 1] = VOLUME[fx]; } data.needsUpdate = true; };
    many(rising, 'vol', vol); many(sinking, 'out', g => (v, fx) => vol(g)(v, fx)); many(sizing, 'size', g => (v, fx) => { const w = fx === 'spring' ? spring(v) : fx === 'floors' ? floors(v, 15) : ease(v); for (const i of g.l) D[(i * ROWS + 1) * 4 + 1] = w; data.needsUpdate = true; });
    // A colour that goes leaves the way it came.
    const plainNow = i => !painted(state, R.look(m0.faces[i].part, i, B.paint).t), wasInk = i => painted(state, R.look(m0.faces[i].part, i, A.paint).t), leaves = new Map(); if (!first) m0.faces.forEach((f, i) => { if (faces[i]) { const g = fill.get(f.part); leaves.set(g, leaves.get(g) !== false && plainNow(i) && wasInk(i)); } }); const BACK = { up: 'down', down: 'up' };
    many(filling, 'paint', g => (v, fx) => { if (leaves.get(g)) fx = BACK[fx] || fx; for (const i of g.l) { D[(i * ROWS + 2) * 4] = ease(v); D[(i * ROWS + 2) * 4 + 2] = COAT[fx]; } data.needsUpdate = true; });
    data.needsUpdate = true;
    const u = clip.u = { cutP: { value: [0, 1, 2, 3].map(k => (slots[k] ? new T.Vector4(...slots[k].n, slots[k].from) : new T.Vector4())) }, anim: { value: data }, seed: { value: 0 }, far: { value: R.unit * 95 / Math.max(.4, R.facing()[1].y) }, aside: { value: right.clone().multiplyScalar(R.unit * 16) } }; clip.onStep = i => { u.seed.value = i * .61803399 % 1; };
    // ---------- outlines around single groups: which pieces belong to which
    const oA = first ? {} : A.paint, oB = B.paint, rimKeys = [...new Set([...Object.keys(oA), ...Object.keys(oB)])].filter(k => (oA[k] || {}).o || (oB[k] || {}).o), rim = rimKeys.length ? ringSets(m, rimKeys) : null;
    // ---------- surfaces
    const tex = [...a0, ...b0].some(q => q.tex && q.mode !== 'h'), frames = tex && surfaceFrames(m), uv = [0, 0], buf = [0, 1].map(() => ({ n: 0 })), plan = new Uint8Array(faces.length); // bits: solid 1, see-through 2, both ways 4 / 8
    m0.faces.forEach((f, i) => { const p = a0[i].mode, q = b0[i].mode; plan[i] = (p === '' || q === '' ? 1 : 0) | (p === 'x' || q === 'x' ? 2 : 0); });
    // Volumes that come or go are taken apart; everything else goes in as it is. The pieces: face, triangle, points, storey, block, cap.
    const bits = [], perPart = new Map(); for (let t = 0; t < m.tris; t++) {
      const f = m.triFace[t], k = plan[f], P = m.faces[f].part; if (k && apart.has(P)) { const o = t * 9, tri = [0, 3, 6].map(v => [m.pos[o + v], m.pos[o + v + 1], m.pos[o + v + 2]]); if (!perPart.has(P)) perPart.set(P, []); perPart.get(P).push([tri, f]); pieces(apart.get(P), tri, (p, fl, bl) => { for (let v = 2; v < p.length; v++) bits.push([f, t, [...p[0], ...p[v - 1], ...p[v]], fl, bl, 0]); }); }
      else { if (k & 1) buf[0].n++; if (k & 2) buf[1].n++; }
    }
    for (const [P, l] of perPart) { const own = l.filter(q => plan[q[1]] & 1); if (!own.length) continue; const top = own.reduce((s, q) => (Math.min(...q[0].map(v => v[1])) > Math.min(...s[0].map(v => v[1])) ? q : s))[1]; caps(apart.get(P), own.map(q => q[0]), (p, fl, bl) => { for (let v = 2; v < p.length; v++) bits.push([top, -1, [...p[0], ...p[v - 1], ...p[v]], fl, bl, 1]); }); }
    for (const [f, , , , , cap] of bits) { if (plan[f] & 1) buf[0].n++; if (plan[f] & 2 && !cap) buf[1].n++; }
    buf.forEach((q, x) => { const k = q.n * 3; Object.assign(q, { i: 0, ...(x ? { aO: new Float32Array(k * 2) } : {}), position: new Float32Array(k * 3), normal: new Float32Array(k * 3), color: new Float32Array(k * 3), aC: new Float32Array(k * 3), aX: new Float32Array(k * 3), aK: new Float32Array(k * 3), aZ: new Float32Array(k), ...(rim ? { aN: new Float32Array(k) } : {}) }); if (tex) Object.assign(q, { aU: new Float32Array(k * 2), aT: new Float32Array(k * 2).fill(-1), aT0: new Float32Array(k * 2).fill(-1), aF: new Float32Array(k * 3), aF0: new Float32Array(k * 3) }); });
    const p = V(), q = V(), r = V(), c = new T.Color(), pale = C(st.base).lerp(WHITE, .3), inks = new Map(), ink = v => { let x = inks.get(v); if (!x) inks.set(v, x = C(v)); return x; };
    const shade = (l, P, y, out, j) => { c.copy(l.top); if (l.grad && P.y1 - P.y0 > .3) c.lerpColors(pale, l.top, (y - P.y0) / (P.y1 - P.y0)); c.toArray(out, j); };
    const blank = (k, x) => ({ n: k / 3, i: 0, ...(x ? { aO: new Float32Array(k * 2) } : {}), position: new Float32Array(k * 3), normal: new Float32Array(k * 3), color: new Float32Array(k * 3), aC: new Float32Array(k * 3), aX: new Float32Array(k * 3), aK: new Float32Array(k * 3), aZ: new Float32Array(k), ...(rim ? { aN: new Float32Array(k) } : {}), ...(tex ? { aU: new Float32Array(k * 2), aT: new Float32Array(k * 2).fill(-1), aT0: new Float32Array(k * 2).fill(-1), aF: new Float32Array(k * 3), aF0: new Float32Array(k * 3) } : {}) });
    const lay = (f, t, pos, o, floor, block, cap, into, frame = frames) => {
      const k = plan[f]; if (!k) return; const F = m.faces[f], P = m.parts[F.part], a = a0[f], b = b0[f], g = fill.get(F.part); p.fromArray(pos, o); q.fromArray(pos, o + 3).sub(p); r.fromArray(pos, o + 6).sub(p); q.cross(r).normalize();
      for (let x = 0; x < 2; x++) {
        if (!(k & (1 << x)) || (x && cap)) continue; const Q = into || buf[x], own = x ? 'x' : '', inA = a.mode === own, inB = b.mode === own, dir = inA && inB ? 0 : inB ? 1 : -1, la = inA ? a : b, lb = inB ? b : a;
        for (let v = 0; v < 3; v++) {
          const j = Q.i * 3, X = pos[o + v * 3], Y = pos[o + v * 3 + 1], Z = pos[o + v * 3 + 2]; Q.aK[j] = floor; Q.aK[j + 1] = block; Q.aK[j + 2] = cap; if (rim) Q.aN[Q.i] = rim.num[f]; Q.position[j] = X; Q.position[j + 1] = Y; Q.position[j + 2] = Z; q.toArray(Q.normal, j); shade(lb, P, Y, Q.color, j); shade(la, P, Y, Q.aC, j); if (x) { Q.aO[Q.i * 2] = la.a; Q.aO[Q.i * 2 + 1] = lb.a; }
          // Filled from the bottom of its group up; flat surfaces from one side to the other.
          const w = !faces[f] ? 0 : up[F.part] ? (Y - g.a) / Math.max(.01, g.b - g.a) : (X * right.x + Y * right.y + Z * right.z - low[f]) / Math.max(.01, high[f] - low[f]); Q.aX[j] = F.part; if (faces[f]) { const n = g.side; Q.aZ[Q.i] = clamp((X * right.x + Y * right.y + Z * right.z - n[0]) / Math.max(.01, n[1] - n[0])); } Q.aX[j + 1] = clamp(w); Q.aX[j + 2] = dir;
          if (tex && t >= 0 && (la.tex || lb.tex)) { const e = Q.i * 2; placeOn(frame, F.part, t, X, Y, Z, P.y0, uv); Q.aU[e] = uv[0]; Q.aU[e + 1] = uv[1]; for (const [l, T1, F1] of [[lb, Q.aT, Q.aF], [la, Q.aT0, Q.aF0]]) if (l.tex) { T1[e] = patternNumber(l.tex.p); T1[e + 1] = l.tex.s; ink(l.tex.fg).toArray(F1, j); } }
          Q.i++;
        }
      }
    };
    for (let t = 0; t < m.tris; t++) if (!apart.has(m.faces[m.triFace[t]].part)) lay(m.triFace[t], t, m.pos, t * 9, 0, 0, 0);
    for (const [f, t, pos, fl, bl, cap] of bits) lay(f, t, pos, 0, fl, bl, cap);
    clip.mask = new T.Scene(); const off = { polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 };
    buf.forEach((Q, x) => {
      if (!Q.n) return; const g = new T.BufferGeometry(); g.userData.shared = []; for (const [k, s] of [['position', 3], ['normal', 3], ['color', 3], ['aC', 3], ['aX', 3], ['aK', 3], ['aZ', 1], ...(rim ? [['aN', 1]] : []), ...(x ? [['aO', 2]] : []), ...(tex ? [['aU', 2], ['aT', 2], ['aT0', 2], ['aF', 3], ['aF0', 3]] : [])]) g.setAttribute(k, once(g, Q[k], s, k)); show(g, x);
    });
    function show(g, x) {
      const mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, shadowSide: T.DoubleSide, transparent: !!x, depthWrite: !x, ...off }), key = 'film' + (tex ? 'tex' : ''), mesh = new T.Mesh(g, mat);
      if (x) { withKey(mat, s => inject(s, u, true, tex, false, true), key + 'x'); farFirst(g, R.cam, R.dir); mesh.customDepthMaterial = withKey(new T.MeshDepthMaterial(), s => inject(s, u, false, false, false, 'shade'), 'filmshade'); } else { // a part of a shadow, as in the still picture: by grain, so that even one sample has the right tone
        R.shaded(mat, s => inject(s, u, true, tex), key); mesh.customDepthMaterial = withKey(new T.MeshDepthMaterial(), s => inject(s, u), 'filmdepth');
        const nm = new T.Mesh(g, withKey(new T.MeshNormalMaterial({ side: T.DoubleSide, ...off }), s => inject(s, u, false, false, true), 'filmnormal')); nm.frustumCulled = false; clip.solid.add(nm);
      }
      { // what belongs to a chosen volume, for outlines and focus; see-through ones count too, and hide nothing behind them
        const mb = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: u, vertexShader: VERT + 'varying float vS;void main(){vec3 p=aMove(position,aX.x);' + COATED + 'vS=aRow(aX.x,2).w;gl_Position=aOff?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(p,1.);}', fragmentShader: FRAG + 'varying float vS;' + GRAIN + 'void main(){' + CUT(true) + (x ? 'if(vS<.5)discard;' : '') + 'gl_FragColor=vec4(vS,0.,0.,1.);}' }), body = new T.Mesh(g, mb), more = clip.body;
        body.frustumCulled = false; clip.mask.add(body); clip.body = { on: new Float32Array(N), free: () => { mb.dispose(); if (more) more.free(); } };
      }
      if (rim) rimBody(clip, g, u, x);
      mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.renderOrder = x ? 8 : 0; clip.base.add(mesh);
    }
    // ---------- the faces that close what is cut, made anew for every place of the cut
    if (slots.length) {
      const g = new T.BufferGeometry(); g.userData.shared = []; const sizes = [['position', 3], ['normal', 3], ['color', 3], ['aC', 3], ['aX', 3], ['aK', 3], ['aZ', 1], ...(rim ? [['aN', 1]] : []), ...(tex ? [['aU', 2], ['aT', 2], ['aT0', 2], ['aF', 3], ['aF0', 3]] : [])];
      const fillIn = () => {
        const all = [], k3 = slots.map((q, k) => (q.caps || []).forEach(c => { const f = clip.capFace(q, c.part, c.floor) ?? clip.capFace(q, c.part, 0); if (f !== undefined && plan[f]) for (const t of c.tris) if (apart.has(c.part)) pieces(apart.get(c.part), t, (p, fl, bl) => { for (let v = 2; v < p.length; v++) all.push([f, [...p[0], ...p[v - 1], ...p[v]], fl, bl, k]); }); else all.push([f, t.flat(), 0, 0, k]); }));
        const Q = blank(all.length * 3, 0); for (const [f, pos, fl, bl, k] of all) lay(f, 0, pos, 0, fl, bl, (k + 1) / 10, Q, frames && { best: frames.best, N: slots[k].n }); g.dispose(); for (const [k, s] of sizes) g.setAttribute(k, new T.BufferAttribute(Q[k], s));
      };
      const edge = slots.map((q, k) => { if (!(st.edgeW > 0)) return null; const l = moving(R.line(clip.base, [0, 0, 0, 0, 0, 0], capInk(q.c, st), st.edgeW * CAP_LINE), [0, 0], u, [0, 0, 0]); clip.shift.push([l, 0, st.edgeW * CAP_LINE]); return l; });
      const trace = (q, k) => { const l = edge[k]; if (!l) return; const P = [], at = [], K = []; for (const c of q.caps) { const f = clip.capFace(q, c.part, c.floor) ?? clip.capFace(q, c.part, 0); if (f === undefined || !plan[f]) continue; const put = (s, fl, bl) => { P.push(...s[0], ...s[1]); at.push(c.part, 0); K.push(fl, bl, (k + 1) / 10); }; for (const s of c.lines) if (apart.has(c.part)) pieces(apart.get(c.part), s, put); else put(s, 0, 0); } l.visible = P.length > 0; if (!P.length) return; const G = new LineSegmentsGeometry(); G.setPositions(P); G.setAttribute('aL', new T.InstancedBufferAttribute(new Float32Array(at), 2)); G.setAttribute('aK', new T.InstancedBufferAttribute(new Float32Array(K), 3)); l.geometry.dispose(); l.geometry = G; };
      const cut = (q, k, d) => { if (q.caps && Math.abs(q.d - d) < 1e-5) return false; q.d = d; u.cutP.value[k].w = d; q.plane.constant = d + .03; q.caps = d >= q.end - 1e-3 ? [] : closing(m, q, q.by, d); trace(q, k); return true; };
      slots.forEach((q, k) => { q.by = reach(m, q); cut(q, k, q.from); }); fillIn(); show(g, 0);
      const l = slots.filter(q => q.from !== q.to); l.forEach((q, i) => cast.push({ k: 'cut', id: q.id, name: { label: q.c.name, parts: [] }, turn: l.length > 1 ? i / (l.length - 1) : 0, gap: gap(l), set: (v, fx) => { v = fx === 'steady' ? clamp(v) : ease(v); if (cut(q, slots.indexOf(q), v >= 1 ? q.to : q.from + (q.to - q.from) * v)) fillIn(); } })); clip.cutting = l.length;
    }
    // ---------- lines
    const pmA = R.partModes(A.paint), pmB = R.partModes(B.paint), E = [0, 1].map(() => ({ p: [], a: [], k: [], e: [] })), cuts = cutSets(state.cut), offA = layerTest(m, A.hide, A.alt), offB = layerTest(m, B.hide, B.alt);
    m.parts.forEach((P, i) => {
      const own = P.edgeLayers, cut = cuts[owner(P)], a = mode[i] > 0 || (first && subj.has(i)) ? 'h' : pmA[i], b = pmB[i];
      for (let e = 0; e < P.edges.length; e += 6) {
        const l = own ? own[e / 6] : -1, on = (w, o) => w !== 'h' && !(own ? o(P, l) : o(P)), ia = on(a, offA), ib = on(b, offB); if (!ia && !ib) continue; if (cut && cut.has(P.edgeIds[e / 6])) { clip.seenCut.push(P.e0 + e / 6); continue; } clip.seen.push(P.e0 + e / 6);
        const add = (w, show) => { const Q = E[w === 'x' ? 1 : 0], put = (l, fl, bl) => { Q.p.push(...l[0], ...l[1]); Q.a.push(i, show); Q.k.push(fl, bl, 0); Q.e.push(P.e0 + e / 6); }, l = [[P.edges[e], P.edges[e + 1], P.edges[e + 2]], [P.edges[e + 3], P.edges[e + 4], P.edges[e + 5]]]; if (apart.has(i)) pieces(apart.get(i), l, put); else put(l, 0, 0); };
        if (mode[i]) add(mode[i] > 0 ? b : a, 0); else if (ia && ib && (a === 'x') === (b === 'x')) add(b, 0); else { if (ia) add(a, -1); if (ib) add(b, 1); }
      }
    });
    // Contour lines go with their land; those of one view only come or go with the lines.
    { const a = R.landSet(state, A, hB), b = R.landSet(state, B, hB), id = q => JSON.stringify(q.slice(0, 4)), inA = new Set(a.map(id)), inB = new Set(b.map(id));
      for (const [q, show] of [...b.map(q => [q, inA.has(id(q)) ? 0 : 1]), ...a.filter(q => !inB.has(id(q))).map(q => [q, -1])]) { const [i, c, w, d, p] = q, P = [], K = [], at = [], put = (l, fl, bl) => { P.push(...l[0], ...l[1]); at.push(i, mode[i] ? 0 : show); K.push(fl, bl, 0); }; for (let e = 0; e < p.length; e += 6) { const l = [p.slice(e, e + 3), p.slice(e + 3, e + 6)]; if (apart.has(i)) pieces(apart.get(i), l, put); else put(l, 0, 0); } if (P.length) clip.shift.push([moving(R.line(clip.base, P, c, w, d), at, u, K), 0, w]); } }
    edgeFacts(m, m0); if (st.edgeW > 0) { if (E[0].p.length) clip.shift.push([dress(moving(R.line(clip.base, E[0].p, st.edge, st.edgeW), E[0].a, u, E[0].k), m, E[0].e, partInks(m, b0, st), st, partInks(m, a0, st)), 0, st.edgeW]); if (E[1].p.length) dress(moving(R.line(clip.base, E[1].p, st.edge, Math.max(.6, st.edgeW * .7)), E[1].a, u, E[1].k), m, E[1].e, partInks(m, b0, st, true), st, partInks(m, a0, st, true)); }
    R.seen = clip.seen; R.seenCut = clip.seenCut; R.shift = clip.shift; R.groundOf(st); if (rim) R.rim = clip.rim = rimsOf(R, clip, rimKeys, rim.on, oA, oB);
    // ---------- drawn elements: the same one in both views stands still
    const left = itemsA.map(plain), stay = [], news = []; for (const it of itemsB) { const i = left.indexOf(plain(it)); if (i < 0) news.push(it); else { left[i] = null; stay.push(it); } }
    const olds = itemsA.filter((_, i) => left[i] !== null), state2 = new Map([...news.map(i => [i, 1]), ...olds.map(i => [i, -1])]); R.buildMarks(state, [...itemsB, ...olds]); { const l = slots.filter(q => q.all).map(q => q.plane); if (l.length) for (const g of R.marks.children) clipped(g, g.userData.it, l); }
    const turns = {}; for (const g of R.marks.children) { const it = g.userData.it, w = state2.get(it), tr = trackOf(it), going = tr === 'man' || tr === 'car'; if (!w && !going && tr !== 'arrow') continue; const k = w < 0 ? 'out' : trackOf(it), l = turns[k] = turns[k] || [], a = { k, id: it.id, name: { it }, set: actor(R, g, u), stay: !w, same: going && plain(it), was: going && w < 0 && tr }; l.push(a); cast.push(a); }
    clip.idle = turns.arrow && turns.arrow.every(a => a.stay); for (const k in turns) turns[k].filter(a => !a.stay).forEach((a, i, l) => { a.gap = l.length > 1 && k !== 'out' && !APART[k] ? .6 : 0; a.turn = l.length > 1 ? i / (l.length - 1) : 0; });
    // ---------- an arrow above each volume that grows or shrinks
    clip.arrows = []; if (opts.arrow) for (const g of [...rising, ...sizing].sort((p, q) => q.b - q.a - p.b + p.a).slice(0, 12)) {
      const q = boxOf(g.top), i = g.top, now = m.parts[i].y1, before = mode[i] > 0 ? g.a : now * hA[i][0] / hB[i][0] + hA[i][1] - hB[i][1] * hA[i][0] / hB[i][0]; if (!q || Math.abs(now - before) < 1) continue; const h = R.unit * 9 / Math.max(.4, R.facing()[1].y), down = now < before, from = V(0, down ? h : 0, 0), to = V(0, down ? 0 : h, 0), col = C(opts.color);
      const o = { pts: [from, to], w: R.unit * 1.9, heads: 1, from: col, to: col, flat: R.dir.clone().cross(V(0, 1, 0)).normalize(), lift: 0 }, G = new T.Group(); for (const [x, z] of [[{ grow: R.unit * .35, from: WHITE, to: WHITE }, 0], [{}, 1]]) { const k = new T.Mesh(arrowGeometry({ ...o, ...x }), new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, transparent: true, depthTest: false, depthWrite: false })); k.renderOrder = 90 + z; k.frustumCulled = false; G.add(k); }
      G.position.set((q[0] + q[1]) / 2, 0, (q[2] + q[3]) / 2); R.marks.add(G); clip.arrows.push({ G, id: g.k, k: mode[i] > 0 ? 'vol' : 'size', from: before, to: now, tall: g.b - g.a, gap: R.unit * .8 });
    }
    clip.has = Object.keys(TRACKS).filter(k => ({ turn: turning, out: sinking.length || olds.length, vol: rising.length, size: sizing.length, paint: filling.length, cut: clip.cutting, line: 0 }[k] ?? turns[k]));
    clip.legend = [{ used: usedA, items: itemsA, name: A.name }, { used: usedB, items: itemsB, name: B.name }];
    let from = null; if (turning) { point(R, cams[n - 1]); from = centerOf(R, m, subj); point(R, cams[n]); }
    clip.before = () => clip.rings.forEach(q => q.draw()); R.info = b0;
    for (const g of [clip.base, R.marks]) g.traverse(o => { const m = o.material; if (m && m.transparent && m.side === T.DoubleSide) m.forceSinglePass = true; });
    R.reset(); Object.assign(clip, R.bag(), { u, cast, arrows: clip.arrows, has: clip.has, legend: clip.legend, before: clip.before, onStep: clip.onStep, open: clip.open, later: clip.later, idle: clip.idle, subj, edge: st.edge, m, center: centerOf(R, m, subj), from, cams: turning ? [cams[n - 1], cams[n]] : [cams[n]] }); syncRings(R, state, n, clip); return clip;
  } finally { R.mount(was); }
}

// A set of lines that follows the volumes. `a`: part and, for a line that shows in one of the views only, which.
function moving(l, a, u, k) {
  l.geometry.setAttribute('aK', new T.InstancedBufferAttribute(new Float32Array(k || Array.from({ length: a.length / 2 * 3 }, (_, i) => (i % 3 === 2 ? -1 : 0))), 3));
  l.geometry.setAttribute('aL', new T.InstancedBufferAttribute(new Float32Array(a), 2)); const m = l.material; Object.assign(m.uniforms, u);
  let s = m.vertexShader; s = 'attribute vec2 aL;varying float vL;\n' + MOVE + s.replace('void main() {', 'void main() {\nvec3 aS=aMove(instanceStart,aL.x);float gS=aG;vec3 aE=aMove(instanceEnd,aL.x);float gE=aG;bool aNo=aOff;for(int k=0;k<4;k++)if(aCut(aL.x,k)){float s=aFar(k,aS)-.002,e=aFar(k,aE)-.002;if(s>0.&&e>0.)aNo=true;else if(s>0.)aS=mix(aE,aS,e/(e-s));else if(e>0.)aE=mix(aS,aE,s/(s-e));}vL=aPen>=0.?1.:aFade;if(aPen>=0.&&aPen<1.5){if(min(gS,gE)>=aPen)aNo=true;else if(gS>aPen)aS=mix(aE,aS,(aPen-gE)/(gS-gE));else if(gE>aPen)aE=mix(aS,aE,(aPen-gS)/(gE-gS));}if(abs(aL.y)>.5){float w=aRow(aL.x,2).x;aNo=aNo||(aL.y>0.?w<.5:w>=.5);}').replace('vec4( instanceStart, 1.0 )', 'vec4( aS, 1.0 )').replace('vec4( instanceEnd, 1.0 )', 'vec4( aE, 1.0 )');
  const e = s.lastIndexOf('}'); m.vertexShader = s.slice(0, e) + 'if(aNo)gl_Position=vec4(2.,2.,2.,1.);\n}'; m.fragmentShader = 'varying float vL;\n' + GRAIN + m.fragmentShader.replace('void main() {', 'void main() {\nif(vL<1.&&vL<=aGrain())discard;'); m.needsUpdate = true; return l;
}
// The outer outlines of single groups. One that is in both views stays; a new one draws itself towards the end of the step, one that goes draws back at its start.
function rimBody(clip, g, u, x) {
  const mat = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: u, vertexShader: VERT + 'attribute float aN;varying float vN;void main(){vec3 p=aMove(position,aX.x);' + COATED + 'vN=aN;gl_Position=aOff?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(p,1.);}', fragmentShader: FRAG + 'varying float vN;' + GRAIN + 'void main(){' + CUT(true) + (x ? 'if(vN<.5)discard;' : '') + 'gl_FragColor=vec4(vN/255.,0.,0.,1.);}' }), b = new T.Mesh(g, mat); b.frustumCulled = false; (clip.rimScene = clip.rimScene || new T.Scene()).add(b);
}
function rimsOf(R, clip, keys, on, A, B) {
  const scene = clip.rimScene || new T.Scene(), lines = new T.Group(), list = keys.map((k, j) => ({ ...((B[k] || {}).o || A[k].o), on: on[j], way: (B[k] || {}).o ? ((A[k] || {}).o ? 0 : 1) : -1 })); clip.base.add(lines);
  return { film: true, keys, scene, lines, list, at: '', draw: rt => { R.gl.setRenderTarget(rt); R.gl.render(scene, R.cam); }, set(f, jump) { this.at = ''; for (const l of list) l.share = jump ? (l.way < 0 ? 0 : 1) : l.way > 0 ? ease((f - .5) / .42) : l.way < 0 ? 1 - ease(f / .4) : 1; } };
}
// Outlines: around the whole project at the end of the film, and around any volume or shape that was asked for in a step.
// A kept one stays, complete, in the steps after its own. Called again whenever the choice changes; nothing else is rebuilt.
const partsOf = (m, k) => m.parts.flatMap((P, i) => (P.key === k || (!P.alias && P.key.startsWith(k + '/')) ? [i] : []));
// Where the project is in the whole picture, as shares of its size.
function centerOf(R, m, subj) { const s = [Infinity, -Infinity, Infinity, -Infinity]; for (let t = 0; t < m.tris; t++) if (subj.has(m.faces[m.triFace[t]].part)) for (let v = 0; v < 9; v += 3) { const [x, y] = R.project(V().fromArray(m.pos, t * 9 + v)); s[0] = Math.min(s[0], x); s[1] = Math.max(s[1], x); s[2] = Math.min(s[2], y); s[3] = Math.max(s[3], y); } return s[0] < s[1] ? [(s[0] + s[1]) / 2 / R.W, (s[2] + s[3]) / 2 / R.H].map(clamp) : [.5, .5]; }
export function syncRings(R, state, n, clip) {
  const list = [], m = clip.m, keyed = k => partsOf(m, k), vid = state.schemes[n].vid || {}, itemOf = k => state.schemes[n].items.find(i => i.id === k && !isHidden(i, state.schemes[n].hide));
  for (let j = 0; j <= n; j++) for (const r of (state.schemes[j].vid || {}).rings || []) {
    if (j < n && (r.keep === false || effectOf(state, j, 'line', r.key) === 'run')) continue; const own = state.schemes[j].items.find(i => i.id === r.key), it = own && (j === n ? own : state.schemes[n].items.find(i => plain(i) === plain(own))); if ((own && !it) || (it && isHidden(it, state.schemes[n].hide))) continue;
    const parts = own ? [] : keyed(r.key); if (!own && !parts.length) continue; const at = list.findIndex(q => q.id === r.key); if (at >= 0) list.splice(at, 1); list.push({ id: r.key, color: r.color, w: r.w || 1, parts, it, still: j < n });
  }
  if ((state.video || {}).line !== false && clip.subj.size && n === state.schemes.length - 1) list.push({ id: 'project', w: 1, parts: [...clip.subj], label: 'הפרויקט כולו' });
  const spots = ((vid.focus || {}).keys || []).map(k => ({ parts: itemOf(k) ? [] : keyed(k), it: itemOf(k) })).filter(q => q.it || q.parts.length); if (spots.length) list.push({ id: 'focus', veil: vid.focus.w || .75, parts: spots.flatMap(q => q.parts), its: spots.flatMap(q => (q.it ? [q.it] : [])) });
  const more = [vid.explode, vid.waves, vid.sun, vid.zoom], sign = JSON.stringify([list, more]); if (sign === clip.ringSign) return; clip.ringSign = sign; (clip.rings || []).forEach(q => q.free()); clip.rings = list.map(q => ring(R, clip, q)); const veil = clip.rings.find(q => q.id === 'focus'), single = (k, name, set) => ({ k, id: k, name: { label: name, parts: [] }, turn: 0, gap: 0, set });
  const extra = [...(veil ? [{ ...single('focus', 'מיקוד', veil.set), name: { label: 'מיקוד', parts: veil.parts } }] : []), ...(vid.explode || []).filter(q => clip.open.has(q.key)).map(q => ({ k: 'explode', id: q.key, name: { group: q.key, parts: clip.open.get(q.key).l }, turn: 0, gap: 0, set: open(clip, q) }))];
  for (const q of vid.waves || []) { const w = wave(R, clip, q); clip.rings.push(w); extra.push({ k: 'waves', id: q.key, name: { label: 'גל', pt: q.pt, parts: [] }, turn: 0, gap: 0, set: w.set }); }
  if (vid.sun) extra.push(single('sun', 'מסלול השמש', () => {})); if (vid.zoom) extra.push(single('cam', 'זום', () => {}));
  const mine = clip.rings.filter(q => q.line && !q.still); clip.cast = clip.cast.filter(a => !EXTRA.includes(a.k)).concat(extra, mine.map((q, i) => ({ k: 'line', id: q.id, name: { it: q.it, group: q.id, parts: q.parts, label: q.label }, turn: mine.length > 1 ? i / (mine.length - 1) : 0, gap: mine.length > 1 ? .5 : 0, set: q.set })));
  clip.has = Object.keys(TRACKS).filter(k => (EXTRA.includes(k) ? clip.cast.some(a => a.k === k) : clip.has.includes(k)));
}
// Takes a volume apart into its storeys, holds it open and puts it together again.
const held = p => ease(clamp(Math.min(p, 1 - p) / .28));
const open = (clip, q) => (p, fx) => { const { l, n } = clip.open.get(q.key), d = clip.u.anim.value, D = d.image.data, w = q.w || 2.4; for (const i of l) D.set([fx === 'drawer' ? w * .12 : w, fx === 'drawer' ? w * .22 : 0, n, p <= 0 || p >= 1 ? 0 : clamp(Math.min(p, 1 - p) / .3)], (i * ROWS + 4) * 4); d.needsUpdate = true; };
// Circles that spread on the ground around a point.
function wave(R, clip, q) {
  const u = { t: { value: 0 }, secs: { value: 0 }, how: { value: 0 }, color: { value: C(q.color) }, thick: { value: R.unit * .5 / q.w } }, c = R.toLocal(q.pt); c.y += R.unit * .08;
  const mat = R.flat(new T.ShaderMaterial({ uniforms: u, side: T.DoubleSide, vertexShader: 'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 v;uniform float t,secs,how,thick;uniform vec3 color;
void main() {float d=length(v),a=0.;if(d>1.||t<=0.)discard;if(how<.5){float s=fract(d*3.-secs*.75);a=(1.-smoothstep(.0,.05+thick*3.,min(s,1.-s)))*(1.-d)*1.3+.1*(1.-d);a*=smoothstep(0.,.12,t)*(1.-smoothstep(.88,1.,t));}
else{float r=t;if(d>r)discard;a=.2+.75*smoothstep(r-thick*1.6,r-thick*.8,d);}
gl_FragColor=vec4(color,min(1.,a));}` })), mesh = new T.Mesh(new T.PlaneGeometry(2 * q.w, 2 * q.w).rotateX(-Math.PI / 2), mat); mesh.position.copy(c); mesh.renderOrder = 9; mesh.visible = false; clip.base.add(mesh);
  return { id: q.key, set(p, fx, secs) { p = clamp(p); mesh.visible = p > 0 && !(fx === 'radar' && p >= 1); u.how.value = fx === 'grow' ? 1 : 0; u.t.value = fx === 'grow' ? ease(p * 1.6) : p; u.secs.value = secs; }, draw() {}, free() { mesh.removeFromParent(); mesh.geometry.dispose(); mat.dispose(); } };
}
const VEIL = `uniform sampler2D mask;uniform vec2 res,mid;uniform float t,how,spot,power;uniform vec3 color;
void main(){float m=texture2D(mask,gl_FragCoord.xy/res).r;if(how>1.5)m=max(m,1.-smoothstep(spot*.9,spot*1.12,length(gl_FragCoord.xy-mid)));float a=t*power*(1.-m);if(a<=0.)discard;gl_FragColor=vec4(color,a);}`;
function ring(R, clip, { id, color, w: wide, parts, it, its = it ? [it] : [], label, still, veil }) {
  const m = clip.m, inside = new Set(parts), white = new T.MeshBasicMaterial({ color: '#ffffff', side: T.DoubleSide, depthTest: !(it && it.stand), polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 }), copies = [];
  for (const x of its) { const had = copies.length, g = clip.marks.children.find(o => o.userData.it && o.userData.it.id === x.id); if (g) g.traverse(o => { if (o.isMesh && !o.isLineSegments2 && !o.isInstancedMesh && copies.length === had) { const c = new T.Mesh(o.geometry, white); c.matrixAutoUpdate = false; c.frustumCulled = false; copies.push([c, o]); } }); }
  const q = { mask: { value: null }, res: R.aoU.aoRes, mid: { value: new T.Vector2() }, tall: { value: new T.Vector2(0, 1) }, how: { value: 0 }, r: { value: 1 }, t: { value: 0 }, spot: { value: 1 }, power: { value: veil || 1 }, color: { value: color ? C(color) : C(clip.edge).lerp(C('#111418'), .85) } };
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: veil ? VEIL : RING, uniforms: q, transparent: true, depthTest: false, depthWrite: false })); quad.frustumCulled = false; quad.renderOrder = veil ? 70 : it ? 60 : 6; quad.visible = false; clip.base.add(quad);
  let rt = null, at = null, from = null; const box = () => { const s = [Infinity, -Infinity, Infinity, -Infinity], add = p => { const [x, y] = R.project(p); s[0] = Math.min(s[0], x); s[1] = Math.max(s[1], x); s[2] = Math.min(s[2], y); s[3] = Math.max(s[3], y); }; for (const [, o] of copies) { const P = o.geometry.attributes.position; for (let i = 0; i < P.count; i++) add(V().fromBufferAttribute(P, i).applyMatrix4(o.matrix)); } for (let t = 0; parts.length && t < m.tris; t++) if (inside.has(m.faces[m.triFace[t]].part)) for (let v = 0; v < 9; v += 3) add(V().fromArray(m.pos, t * 9 + v)); return s; };
  return {
    id, parts, it, label, still, line: !veil,
    set(p, fx) { if (veil) { q.t.value = held(p); quad.visible = q.t.value > 0; q.how.value = Object.keys(EFFECTS.focus).indexOf(fx); q.color.value.set(fx === 'pale' ? '#ffffff' : '#0c1116'); return; } p = clamp(p); quad.visible = p > 0 && !(fx === 'run' && p >= 1); q.how.value = Object.keys(EFFECTS.line).indexOf(fx); q.t.value = fx === 'flash' ? (p >= 1 ? 1 : .5 - .5 * Math.cos(p * 5 * Math.PI)) : p >= 1 ? 2 : ease(p); },
    draw() {
      if (!quad.visible) return; const w = R.pre.width, h = R.pre.height; if (!rt || rt.width !== w || rt.height !== h) { if (rt) rt.dispose(); rt = new T.WebGLRenderTarget(w, h, { minFilter: T.NearestFilter, magFilter: T.NearestFilter }); from = null; } if (from !== R.camData) { from = R.camData; const b = box(), [x, y, z] = R.view || [0, 0, 1]; at = [b[0] / z + x, b[1] / z + x, b[2] / z + y, b[3] / z + y]; }
      { const [x, y, z] = R.view || [0, 0, 1], b = [(at[0] - x) * z, (at[1] - x) * z, (at[2] - y) * z, (at[3] - y) * z]; q.mid.value.set((b[0] + b[1]) / 2 / R.W * w, (1 - (b[2] + b[3]) / 2 / R.H) * h); q.tall.value.set((1 - b[3] / R.H) * h, (1 - b[2] / R.H) * h); q.spot.value = Math.hypot((b[1] - b[0]) / R.W * w, (b[3] - b[2]) / R.H * h) / 2; }
      if (clip.body) { const a = clip.body.on; a.fill(0); for (const i of parts) a[i] = 1; const d = clip.u.anim.value, D = d.image.data; for (let i = 0; i < a.length; i++) D[(i * ROWS + 2) * 4 + 3] = a[i] > 0 ? 1 : 0; d.needsUpdate = true; }
      for (const [c, o] of copies) { o.updateWorldMatrix(true, false); c.geometry = o.geometry; c.matrix.copy(o.matrixWorld); clip.mask.add(c); }
      q.mask.value = rt.texture; q.r.value = Math.max(1, h * .0024 * wide); R.gl.setRenderTarget(rt); R.gl.setClearColor(0, 1); R.gl.render(clip.mask, R.cam); for (const [c] of copies) clip.mask.remove(c);
    },
    free() { if (rt) rt.dispose(); white.dispose(); quad.removeFromParent(); quad.geometry.dispose(); quad.material.dispose(); },
  };
}
// How one drawn element shows itself: f(p, effect) with p from 0 (not there) to 1 (in place).
function actor(R, g, u) {
  const { it, grow, halo } = g.userData, at = it.pts.map(p => R.toLocal(p)), mid = it.kind === 'pin' || it.stand || at.length < 2 ? at[0] : at.reduce((s, p) => s.add(p), V(0, 0, 0)).divideScalar(at.length), list = g.children.map(o => ({ o, a: o.material.opacity, t: o.material.transparent, cast: o.castShadow })), s = new T.Matrix4(), t = new T.Matrix4();
  const rows = it.kind === 'scatter' && list.map(({ o }) => { o.frustumCulled = false; return Array.from({ length: o.count }, (_, j) => { const x = new T.Matrix4(); o.getMatrixAt(j, x); return x; }); });
  const each = f => list.forEach(({ o }, j) => { rows[j].forEach((x, n) => o.setMatrixAt(n, f(x, o.count > 1 ? n / (o.count - 1) * .7 : 0, o.count > 1 ? .3 : 1))); o.instanceMatrix.needsUpdate = true; });
  const shape = p => { const f = grow(p), done = new Map(); list.forEach(({ o }, j) => { const key = halo && list.length > 2 && !j ? 'halo' : 'arrow'; if (!done.has(key)) done.set(key, f(key === 'halo' ? halo : {})); const old = o.geometry; o.geometry = done.get(key) || old; if (o.geometry !== old) old.dispose(); }); };
  const scale = z => { z = Math.max(1e-4, z); g.scale.setScalar(z); g.position.copy(mid).multiplyScalar(1 - z); }, alpha = v => list.forEach(({ o, a, t, cast }) => { const m = o.material; m.opacity = a * v; if (m.transparent !== (t || v < 1)) { m.transparent = t || v < 1; m.needsUpdate = true; } o.castShadow = cast && v > .5; });
  const crowd = rows && list[0].o.userData.walk, hash = n => { const x = Math.sin(n * 78.233 + 1.7) * 43758.5453; return x - Math.floor(x); }, hop = 12 * R.unit;
  const flow = (v, k) => list.forEach(({ o }) => { const u = o.material.userData.flow; if (u) { u.flow.value = v; u.glow.value = k; } }), body = (list.find(q => q.o.userData.solid) || { o: { userData: {} } }).o.userData.solid, pen = it.kind === 'text' && list.map(q => q.o.userData.write).find(Boolean), num = pen && /\d[\d,]*(\.\d+)?/.exec(it.text); let wrote = it.text;
  const write = (s, typed) => { if (s !== wrote) { pen(s || ' ', typed && s !== it.text); wrote = s; } };
  let was = -1, last = '', far = -1;
  return (p, fx, secs = 0, on = false, stay = false) => {
    p = clamp(p); if (!body && (fx === 'tip' || fx === 'letters')) fx = 'pop'; if (p === was && fx === last && secs === far) return; far = secs; if (fx !== 'flow' && last === 'flow') flow(0, 0); if (fx === 'flow') { if (last !== 'flow') { g.scale.setScalar(1); g.position.set(0, 0, 0); alpha(1); } was = p; last = fx; g.visible = p > 0; if (g.visible && !stay) shape(Math.max(.02, ease(p))); flow(secs * 3.2, 1); return; }
    if (crowd && (fx === 'walk' || fx === 'drive' || secs > 0)) { was = p; last = 'walk'; g.visible = p > 0; g.scale.setScalar(1); g.position.set(0, 0, 0); alpha(1); return stride(crowd, list, rows, secs, on, it.h, it.what === 'car', n => (stay ? 1 : ease((p - hash(n) * .7) / .3))); } if (fx !== last) { g.quaternion.identity(); if (last === 'letters') body.rise(1); g.scale.setScalar(1); g.position.set(0, 0, 0); alpha(1); if (grow) shape(1); if (rows) each(x => x); if (pen) write(it.text); last = fx; } was = p; g.visible = p > 0; if (!g.visible) return;
    if (fx === 'tip') { const e = p >= 1 ? 1 : 1 - (1 - p) ** 3 * Math.cos(p * 5.5); g.quaternion.setFromAxisAngle(body.x, (e - 1) * Math.PI / 2); g.position.copy(mid).sub(mid.clone().applyQuaternion(g.quaternion)).addScaledVector(body.up, Math.max(0, Math.sin(Math.min(1, Math.max(0, 1 - e)) * Math.PI / 2)) * body.deep / 2); return; } // lies on its back, gets up and sways a little
    if (fx === 'letters') return body.rise(p);
    if (pen && fx === 'type') return write([...it.text].slice(0, Math.ceil(p * [...it.text].length)).join(''), true);
    if (num && fx === 'count') { const d = (num[1] || '.').length - 1, v = (parseFloat(num[0].replace(/,/g, '')) * ease(p)).toFixed(d); return write(it.text.replace(num[0], p >= 1 ? num[0] : num[0].includes(',') ? (+v).toLocaleString('en', { minimumFractionDigits: d }) : v)); }
    if (fx === 'type' || fx === 'count') fx = 'pop';
    if (fx === 'draw') shape(Math.max(.02, ease(p))); else if (fx === 'fade') alpha(ease(p)); else if (fx === 'slide') { alpha(ease(p)); g.position.copy(u.aside.value).multiplyScalar(1 - ease(p)); }
    else if (fx === 'fly') g.position.y = (1 - ease(p)) * u.far.value;
    else if (fx === 'drop') { if (rows) each((x, w, l) => t.multiplyMatrices(s.makeTranslation(0, p - w <= 0 ? u.far.value * 3 : (1 - land((p - w) / l)) * u.far.value, 0), x)); else g.position.y = (1 - land(p)) * u.far.value; }
    else if (fx === 'popcorn') { if (rows) list.forEach(({ o }, j) => { rows[j].forEach((x, n) => { const [a, b, y] = corn((p - (rows[j].length > 1 ? hash(n) * .65 : 0)) / (rows[j].length > 1 ? .35 : 1)); o.setMatrixAt(n, new T.Matrix4().makeTranslation(0, y * it.h * 1.3, 0).multiply(x).multiply(s.makeScale(Math.max(1e-4, a), Math.max(1e-4, b), Math.max(1e-4, a)))); }); o.instanceMatrix.needsUpdate = true; }); else { const [a, b, y] = corn(p); g.scale.set(Math.max(1e-4, a), Math.max(1e-4, b), Math.max(1e-4, a)); g.position.copy(mid).multiply(V(1 - a, 1 - b, 1 - a)); g.position.y += y * hop; } }
    else if (rows) each((x, w, l) => { const z = Math.max(1e-4, fx === 'pop' ? pop((p - w) / l) : ease(p)); return t.multiplyMatrices(x, s.makeScale(z, z, z)); });
    else scale(fx === 'pop' ? pop(p) : ease(p));
  };
}

// People on their way: each goes along the line in one of its directions at a pace of its own, legs and arms swinging, and starts over at the end.
function stride({ path, at, off }, list, rows, secs, on, h, car, size) {
  const len = path.getLength(), over = 3, all = len + 2 * over, M = new T.Matrix4(), L = new T.Matrix4(), K = new T.Matrix4(), q = new T.Quaternion(), up = V(0, 1, 0), S = V(), rnd = n => { const x = Math.sin(n * 127.1 + 3.3) * 43758.5453; return x - Math.floor(x); };
  rows[0].forEach((x, n) => {
    const way = car ? (n % 2 ? -1 : 1) : rnd(n) < .5 ? -1 : 1, pace = car ? h * 5 : h * (.85 + .35 * rnd(n + .37)),  gone = secs * pace, a = (((at[n] + over + way * gone) % all) + all) % all - over, c = Math.min(len, Math.max(0, a)), dir = path.getTangentAt(Math.min(.9999, Math.max(1e-4, c / len))), p = path.getPointAt(c / len).addScaledVector(dir, a - c).add(off[n]);
    const edge = clamp(Math.min(a + over, len + over - a) / 1.2), k = S.setFromMatrixScale(x).x * edge * size(n), turn = gone / (h * .82) * Math.PI * 2 + rnd(n + .7) * 6.28, swing = on && !car ? Math.sin(turn) * .5 : 0; p.y += on && !car ? Math.abs(Math.cos(turn)) * .02 * h : 0;
    M.compose(p, q.setFromAxisAngle(up, Math.atan2(dir.x * way, dir.z * way)), S.setScalar(Math.max(1e-4, k)));
    list.forEach(({ o }, j) => { const b = !car && [[1, .48], [-1, .48], 0, 0, 0, [-.8, .8], [.8, .8]][j]; if (!b) o.setMatrixAt(n, M); else o.setMatrixAt(n, L.copy(M).multiply(K.makeTranslation(0, b[1], 0)).multiply(K.makeRotationX(swing * b[0])).multiply(K.makeTranslation(0, -b[1], 0))); });
  });
  list.forEach(({ o }) => { o.instanceMatrix.needsUpdate = true; });
}
// Seconds a row of people has walked by now, over all steps it has been in without a break, so that nobody jumps when a step ends.
function walked(state, step, a, f) {
  let s = 0; for (let j = 0; j <= step; j++) {
    const B = state.schemes[j], v = B.vid || {}, it = j === step ? { id: a.id } : B.items.find(i => i.kind === 'scatter' && plain(i) === a.same && !isHidden(i, B.hide)); if (!it) { s = 0; continue; } if (!['walk', 'drive'].includes(effectOf(state, j, a.k, it.id))) continue;
    const [b, l] = (v.t || {})[a.k + '/' + it.id] || (v.t || {})[a.k] || [0, 1]; s += (v.dur || 4) * (j === step ? Math.min(l, Math.max(0, f - b)) : l);
  } return s;
}
// Those that leave go on from where they were, unless they stood still.
function leaving(state, step, a, f) {
  const B = state.schemes[step - 1], v = B.vid || {}, [b, l] = (v.t || {})[a.was + '/' + a.id] || (v.t || {})[a.was] || [0, 1], go = ['walk', 'drive'].includes(effectOf(state, step - 1, a.was, a.id));
  return [walked(state, step - 1, { ...a, k: a.was }, 1) + (go && b + l > .999 ? f * ((state.schemes[step].vid || {}).dur || 4) : 0), go && b + l > .999];
}

// ---------- time
// Where each part of a step begins and how long it takes, as shares of the step.
export function timing(clip, vid = {}) {
  const has = clip.has.filter(k => !APART[k] && !(k === 'arrow' && clip.idle)), w = has.map(k => TRACKS[k][1]), out = {}; let t = 0; has.forEach((k, i) => { out[k] = [t, w[i]]; t += w[i] * (k === 'line' ? 1 : k === 'vol' || k === 'size' ? 1.1 : .72); }); // volumes stand before their colour comes
  const last = has[has.length - 1], end = last ? out[last][0] + out[last][1] : 1; const cut = (vid.trans && vid.trans.k !== 'none') || (vid.fx || {}).turn === 'cut', go = (vid.t || {}).turn || APART.turn, stop = 1 - Math.max(.12, Math.min(.35, .9 / (vid.dur || 4))), s0 = clip.has.includes('turn') && !cut ? Math.min(.5, go[0] + go[1] + .02) : .03; for (const k in out) out[k] = [s0 + out[k][0] / end * (stop - s0), out[k][1] / end * (stop - s0)]; // the camera arrives first; at the end the picture rests for almost a second
  for (const k of clip.has) if (!out[k]) out[k] = [...(APART[k] || [0, 1])];
  for (const k in vid.t || {}) if (out[k]) out[k] = vid.t[k]; return out;
}
// When one thing in a layer moves: its own timing, or its turn within the layer.
export const span = (a, times, vid = {}) => { const own = (vid.t || {})[a.k + '/' + a.id], t = times[a.k]; return own || (t ? [t[0] + t[1] * a.turn * a.gap, t[1] * (1 - a.gap)] : [0, 1]); };
export function setTime(R, state, step, clip, f) {
  const vid = state.schemes[step].vid || {}, times = timing(clip, vid), way = new Map(), secs = state.schemes.slice(0, step).reduce((s, q) => s + ((q.vid || {}).dur || 4), 0) + f * (vid.dur || 4), jump = step && vid.trans && vid.trans.k !== 'none', busy = k => jump && !APART[k] && k !== 'line';
  const [ca, cb = ca] = clip.cams; let eye = 1; if (cb !== ca && !jump) { const [s, l] = times.turn, p = clamp((f - s) / l), fx = effectOf(state, step, 'turn'); eye = fx === 'cut' ? (p > 0 ? 1 : 0) : fx === 'steady' ? p : ease(p); } point(R, eye <= 0 ? ca : eye >= 1 ? cb : between(ca, cb, eye));
  for (const a of clip.cast) { const [s, l] = span(a, times, vid), p = clamp((f - s) / l), fx = effectOf(state, step, a.k, a.id); if (a.k === 'man' || a.k === 'car') { const go = fx === 'walk' || fx === 'drive'; a.set(a.stay || jump ? 1 : clamp(p * 3), fx, walked(state, step, a, f), go && p > 0 && (p < 1 || s + l >= 1), a.stay || jump); continue; } if (a.was && !jump) { const [t, go] = leaving(state, step, a, f); a.set(1 - p, fx, t, go && p < 1); continue; } if (busy(a.k)) { a.set(a.k === 'out' ? 0 : 1, fx, fx === 'flow' ? secs : 0, false, true); if (a.k === 'vol' || a.k === 'size') way.set(a.k + a.id, [1, fx]); continue; } a.set(a.stay ? 1 : a.k === 'out' ? 1 - p : p, fx, fx === 'flow' || a.k === 'waves' ? secs : 0, false, a.stay); if (a.k === 'vol' || a.k === 'size') way.set(a.k + a.id, [p, fx]); }
  for (const { G, k, id, from, to, tall, gap } of clip.arrows) { const [x, fx] = way.get(k + id), s = k === 'vol' && !['rise', 'floors', 'stretch'].includes(fx) ? 0 : Math.min(1, x * 7, (1 - x) * 7), w = fx === 'floors' ? floors(x, k === 'size' ? 15 : tall) : fx === 'spring' ? spring(x) : ease(x); G.visible = s > 0; if (s > 0) { G.scale.setScalar(ease(s)); G.position.y = from + (to - from) * w + gap; } }
  for (const q of clip.rings) if (q.still) q.set(1, 'close');
  if (clip.rim) clip.rim.set(f, jump);
  R.hour = sunAt(state, step, f, vid, times); R.crop(zoomAt(R, state, step, f, times, clip, eye)); clip.clock = R.hour && vid.sun && vid.sun.clock !== false ? R.hour[2] : null;
  R.reset();
}
// The sun over a day at 32 degrees north: height and bearing for an hour, the hour, and how far this light has taken over from that of the style.
const sunOf = (q, h) => { const lat = 32 * RAD, dec = ({ summer: 23.44, winter: -23.44 }[q.s] || 0) * RAD, H = (h - 12) * Math.PI / 12, up = Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(H); return [Math.max(.07, Math.asin(up)), Math.atan2(-Math.cos(dec) * Math.sin(H), Math.cos(lat) * Math.sin(dec) - Math.sin(lat) * Math.cos(dec) * Math.cos(H)), h, 1]; };
// The light turns softly to the first hour and, at the end, back to the light of the pictures. With `keep` the last hour stays, also in the steps after.
function sunAt(state, step, f, vid, times) {
  let base = null; for (let j = 0; j < step; j++) { const v = (state.schemes[j].vid || {}).sun; if (v) base = v.keep ? sunOf(v, v.b) : null; }
  const v = vid.sun; if (!v) return base; const [s, l] = times.sun, w = (f - s) / l; if (w <= 0 || (w >= 1 && !v.keep)) return base;
  const p = clamp((w - .08) / (v.keep ? .92 : .84)), n = Math.max(1, Math.round(Math.abs(v.b - v.a))), h = v.a + (v.b - v.a) * (effectOf(state, step, 'sun', 'sun') === 'steps' ? (p >= 1 ? 1 : (Math.floor(p * n) + ease((p * n % 1) * 2.5)) / n) : p), q = sunOf(v, h), k = ease(Math.min(w / .08, v.keep ? 1 : (1 - w) / .08)); if (k >= 1) return q;
  const [el, az, , was] = base || [state.style.el * RAD, state.style.az * RAD, 0, 0]; let d = q[1] - az; d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI; return [mix(el, q[0], k), az + d * k, h, mix(was, 1, k)];
}
// The part of the picture that shows: closer to the project or to the middle. It stays there until another step moves it.
function zoomAt(R, state, step, f, times, clip, eye) {
  const mid = clip.from ? clip.center.map((v, i) => mix(clip.from[i], v, eye)) : clip.center;
  let z = 1, c = [.5, .5]; for (let j = 0; j <= step; j++) { const v = (state.schemes[j].vid || {}).zoom; if (!v) continue; const to = v.at === 'mid' ? [.5, .5] : mid; let p = 1; if (j === step) { const [s, l] = times.cam; p = clamp((f - s) / l); if (effectOf(state, step, 'cam', 'cam') !== 'steady') p = ease(p); } if (z === 1) c = to; c = c.map((x, i) => x + (to[i] - x) * p); z = z * (v.to / z) ** p; }
  if (z < 1.001) return null; return [clamp(c[0] - .5 / z) * R.W, clamp(c[1] - .5 / z) * R.H, z].map((v, i) => (i < 2 ? Math.min(v, (i ? R.H : R.W) * (1 - 1 / z)) : v));
}
export function free(R, clip) { clip.rings.forEach(q => q.free()); if (clip.body) clip.body.free(); clip.u.anim.value.dispose(); letGo(clip); clip.base.traverse(o => { if (o.customDepthMaterial) o.customDepthMaterial.dispose(); }); R.drop(clip); }
