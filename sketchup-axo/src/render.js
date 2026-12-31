import { OLD } from './old.js';
import * as T from 'three';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { dress, edgeFacts, partInks } from './edges.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { MeshBVH, acceleratedRaycast } from 'three-mesh-bvh';
import { stack } from './order.js';
import { paintOf, SOURCE, BARE } from './state.js';
import { PATTERN, TEXTURES, patternNumber, surfaceFrames, placeOn } from './textures.js';
import { lineTable, cutSets, owner } from './lines.js';
import { contours, part as firstPart } from './contour.js';
import { landParts, shareOf } from './topo.js';
import { cutsIn, cutKey, planeOf, slice, gone as cutOff, trim, cutAway, CUT_COLOR, ownColor, materials } from './section.js';
import { heightKey, heights, deform } from './heights.js';
import { layerTest, isHidden } from './layers.js';
import { turn } from './model.js';
import { arrowGeometry, isSharp, outline, drawIcon, iconColors, hasPicture, shapeGeometry, plane, lettering, scatter } from './shapes.js';
import { standing } from './letters.js';

const V = (x, y, z) => new T.Vector3(x, y, z), C = c => new T.Color(c), WHITE = C('#ffffff');
// Ambient shading on the faces: how much of the space within `radius` in front of each point is solid.
// A few random probes per pixel and frame; the frame accumulation averages the grain away.
const AO_SHADER = `varying vec2 v;uniform sampler2D dep,nor;uniform mat4 P,Pi;uniform float radius,seed,rows;
vec3 at(vec2 u){vec4 q=Pi*vec4(vec3(u,texture2D(dep,u).r)*2.-1.,1.);return q.xyz/q.w;}
float h(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
void main(){
  vec4 N=texture2D(nor,v);if(N.a<.5){gl_FragColor=vec4(0.);return;}
  vec3 n=normalize(N.rgb*2.-1.),p=at(v)+n*radius*.012;float o=0.;
  // Far or edge-on, one pixel spans more depth than the probes can resolve: fade out there.
  bool persp=P[2][3]<-.5;float px=2./(P[1][1]*rows)*(persp?-p.z:1.),nz=max(.001,abs(dot(n,persp?normalize(p):vec3(0.,0.,1.)))),foot=px*sqrt(1.-min(1.,nz*nz))/nz;
  float keep=1.-smoothstep(.12,.45,foot/radius),bias=radius*.006+foot*.7;if(keep<=0.){gl_FragColor=vec4(0.);return;}
  for(int i=0;i<8;i++){vec3 s=vec3(gl_FragCoord.xy,seed*17.+float(i));
    float z=h(s)*2.-1.,a=h(s+71.7)*6.2832,r=sqrt(1.-z*z),d=h(s+133.1);
    vec3 q=p+normalize(n*1.001+vec3(r*cos(a),r*sin(a),z))*radius*d;vec4 c=P*vec4(q,1.);vec2 u=c.xy/c.w*.5+.5;
    if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)continue;float g=at(u).z-q.z;o+=step(bias,g)*(1.-smoothstep(radius,radius*2.5,g));}
  gl_FragColor=vec4(o/8.*keep,0.,0.,1.);}`;
const hal = (i, b) => { let f = 1, r = 0; while (i) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
export const SAMPLES = 192;

// Half the faces of a real model look away from the sun: ground drawn flat in SketchUp looks down. Moving the point that asks for
// shade along such a normal would bury it, and the whole ground would lie in its own shadow. So it always moves towards the light.
{ const a = 'shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias', c = T.ShaderChunk; if (!c.shadowmap_vertex.includes(a)) throw new Error('shadow shader');
  c.shadowmap_vertex = c.shadowmap_vertex.replace(a, a + ' * ( dot( shadowWorldNormal, vec3( directionalShadowMatrix[ i ][ 0 ].z, directionalShadowMatrix[ i ][ 1 ].z, directionalShadowMatrix[ i ][ 2 ].z ) ) > 0. ? - 1. : 1. )'); }

// Widths of lines are given for a picture this high and follow its size, so a small window, a large one and an exported file all show the same drawing.
const PAGE = 700;
const EVERYWHERE = () => new T.Sphere(new T.Vector3(), 1e9); // for what is never left out: saves going over all its points
const PINK = 0xe6007e, PALE = 0xff6bb5, DEEP = 0x8f004e;
// A drawn element that is hidden, shown in pink.
function pinken(o, on, kind) {
  const m = o.material, a = on ? 1 : .6; if (!m) return; if (o.isSprite) { m.color.set(on ? PINK : PALE); m.opacity = a; return; } if (o.isLineSegments2) { m.vertexColors = false; m.color.set(on ? DEEP : PINK); return; }
  o.castShadow = o.receiveShadow = false; if (o.isInstancedMesh) o.instanceColor = null;
  const q = new T.MeshBasicMaterial({ color: on ? PINK : PALE, map: m.map, side: T.DoubleSide, transparent: true, opacity: (m.depthFunc === T.GreaterDepth ? .3 : 1) * (kind === 'text' && !m.map && !o.userData.solid ? .3 : a), depthTest: m.depthTest, depthWrite: m.depthWrite, depthFunc: m.depthFunc, polygonOffset: m.polygonOffset, polygonOffsetFactor: m.polygonOffsetFactor, polygonOffsetUnits: m.polygonOffsetUnits });
  o.material = q; m.dispose();
}
const shares = (g, ...names) => { for (const n of names) g.deleteAttribute(n); g.dispose(); }; // the points stay on the graphics card for the others that use them

export class Renderer {
  constructor(canvas) {
    this.cv = canvas;
    this.gl = new T.WebGLRenderer({ canvas, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); this.gl.localClippingEnabled = true;
    this.lineKinds = new Set(); this.gl.shadowMap.enabled = true; this.gl.shadowMap.type = OLD ? T.BasicShadowMap : T.PCFShadowMap; // comparing inside the texture unit gave no light at all in Chromium 64; the many samples soften the edges just the same
    this.scene = new T.Scene(); this.scene.background = WHITE.clone();
    this.sun = new T.DirectionalLight(0xffffff, 1); this.sun.castShadow = true;
    const big = this.gl.capabilities.maxTextureSize >= 8192 ? 4096 : 2048; this.sun.shadow.mapSize.set(big, big);
    this.amb = new T.AmbientLight(0xffffff, 1);
    this.scene.add(this.sun, this.sun.target, this.amb);
    this.base = new T.Group(); this.marks = new T.Group(); this.scene.add(this.base, this.marks);
    this.ray = new T.Raycaster(); this.n = 0; this.samples = this.max = +new URLSearchParams(location.search).get('n') || SAMPLES;
    const vs = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
    this.blend = new T.ShaderMaterial({ depthTest: false, vertexShader: vs, uniforms: { a: { value: null }, b: { value: null }, k: { value: 1 } }, fragmentShader: 'varying vec2 v;uniform sampler2D a,b;uniform float k;void main(){gl_FragColor=mix(texture2D(a,v),texture2D(b,v),k);}' });
    this.out = new T.ShaderMaterial({ depthTest: false, vertexShader: vs, uniforms: { a: { value: null }, fade: { value: 1 } }, fragmentShader: 'varying vec2 v;uniform sampler2D a;uniform float fade;void main(){float s=1.42-1.12*fade,f=fade>0.?smoothstep(s,s+.18+.24*fade,length((v-.5)*2.)):0.;gl_FragColor=vec4(mix(min(texture2D(a,v).rgb,1.),vec3(1.),f),1.);\n#include <colorspace_fragment>\n}' });
    this.solid = new T.Scene(); this.aoU = { aoMap: { value: null }, aoRes: { value: new T.Vector2(1, 1) }, aoK: { value: 0 } }; this.solidU = { solidMap: { value: null }, solidRes: this.aoU.aoRes };
    this.aoMat = new T.ShaderMaterial({ depthTest: false, vertexShader: vs, fragmentShader: AO_SHADER, uniforms: { dep: { value: null }, nor: { value: null }, P: { value: null }, Pi: { value: null }, radius: { value: 1 }, seed: { value: 0 }, rows: { value: 1 } } });
    this.quad = new FullScreenQuad(this.blend); this.acc = []; this.pics = new Map(); this.cost = 0; this.costQuick = 0; this.scale = 1; this.ring = null;
// Picked things: blue over what shows of them, fainter over what stands behind something else, and a thick line with a white rim around it all.
    this.ringMask = new T.ShaderMaterial({ side: T.DoubleSide, depthTest: false, depthWrite: false, blending: T.CustomBlending, blendEquation: T.MaxEquation, blendSrc: T.OneFactor, blendDst: T.OneFactor, uniforms: this.solidU, vertexShader: 'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D solidMap;uniform vec2 solidRes;void main(){float d=texture2D(solidMap,gl_FragCoord.xy/solidRes).r;gl_FragColor=vec4(1.,step(gl_FragCoord.z-fwidth(gl_FragCoord.z)*1.5-2e-5,d),0.,1.);}' });
    this.ringMat = new T.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, vertexShader: vs, uniforms: { m: { value: null }, px: { value: new T.Vector2() }, res: { value: new T.Vector2() }, tint: { value: 1 }, dots: { value: 0 } }, fragmentShader: `varying vec2 v;uniform sampler2D m;uniform vec2 px,res;uniform float tint,dots;const vec3 blue=vec3(0.,.4,.95);
void main(){vec2 c=texture2D(m,v).rg;if(c.r>.5){float a=(c.g>.5?.3:.09)*tint;if(dots>.5&&c.g>.5){vec2 q=mod(v*res,5.)-2.5;a=max(a,.95*(1.-smoothstep(.7,1.3,length(q)))*(.35+.65*tint));}gl_FragColor=vec4(blue,a);return;}
float a=0.,b=0.;for(int i=0;i<16;i++){float t=float(i)*.3927;vec2 d=vec2(cos(t),sin(t))*px;a+=texture2D(m,v+d*2.7).r+texture2D(m,v+d*1.4).r;b+=texture2D(m,v+d*4.3).r;}if(a+b<.5)discard;gl_FragColor=a>.5?vec4(blue,min(1.,a*.4)):vec4(1.,1.,1.,min(.85,b*.3));}` });
  }
  dispose(g) { g.traverse(o => { if (o.isInstancedMesh) o.dispose(); if (!o.isSprite && o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map && !o.material.map.userData.kept) o.material.map.dispose(); o.material.dispose(); } }); g.clear(); }

  // Drawn elements are hidden by the model only; between themselves the order of the pile decides, not the depth.
  flat(m) {
    const was = m.onBeforeCompile, key = m.customProgramCacheKey(); Object.assign(m, { transparent: true, depthTest: false, depthWrite: false });
    m.onBeforeCompile = s => { was.call(m, s); Object.assign(s.uniforms, this.solidU); s.fragmentShader = 'uniform sampler2D solidMap;uniform vec2 solidRes;\n' + s.fragmentShader.replace('void main() {', 'void main() {\nif(gl_FragCoord.z>texture2D(solidMap,gl_FragCoord.xy/solidRes).r)discard;'); };
    m.customProgramCacheKey = () => 'flat' + key; return m;
  }
  // Lays the pattern over the colour of the vertices. `aT` is the pattern (-1 = none) and its size, `aU` the place in metres, `aF` the foreground.
  textured(s) {
    s.vertexShader = 'attribute vec2 aU;attribute vec2 aT;attribute vec3 aF;varying vec2 vU;varying vec2 vT;varying vec3 vF;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvU=aU;vT=aT;vF=aF;');
    s.fragmentShader = 'varying vec2 vU;varying vec2 vT;varying vec3 vF;\n' + PATTERN + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nif(vT.x>-.5)diffuseColor.rgb=mix(diffuseColor.rgb,vF,pattern(floor(vT.x+.5),vU/vT.y));');
  }
  // Small samples of all patterns in given colours, one canvas each.
  patternPics(fg, bg, list) {
    const n = list.length, w = 48, rt = new T.WebGLRenderTarget(w * n, w, { depthBuffer: false }), px = new Uint8Array(w * n * w * 4), hex = c => { const v = parseInt(c.slice(1), 16); return new T.Vector3((v >> 16) / 255, (v >> 8 & 255) / 255, (v & 255) / 255); };
    if (!this.sampler) this.sampler = new T.ShaderMaterial({ uniforms: { n: { value: 1 }, fg: { value: null }, bg: { value: null } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 u;uniform float n;uniform vec3 fg,bg;' + PATTERN + 'void main(){float id=floor(u.x*n),m=0.;vec2 p=vec2(fract(u.x*n),u.y)*3.2;for(int i=0;i<16;i++)m+=pattern(id,p+vec2(mod(float(i),4.),floor(float(i)/4.))/4.*3.2/48.+.02);gl_FragColor=vec4(mix(bg,fg,m/16.),1.);}' });
    const q = this.sampler.uniforms; q.n.value = Object.keys(TEXTURES).length; q.fg.value = hex(fg); q.bg.value = hex(bg); this.quad.material = this.sampler; const was = this.gl.getRenderTarget(); this.gl.setRenderTarget(rt); this.quad.render(this.gl); this.gl.readRenderTargetPixels(rt, 0, 0, w * n, w, px); this.gl.setRenderTarget(was); rt.dispose();
    list.forEach((cv, i) => { cv.width = cv.height = w; const c = cv.getContext('2d'), d = c.createImageData(w, w); for (let y = 0; y < w; y++) d.data.set(px.subarray((y * w * n + i * w) * 4, (y * w * n + i * w + w) * 4), (w - 1 - y) * w * 4); c.putImageData(d, 0, 0); });
  }
  shaded(m, more, key = '') { // multiplies a lit material by the ambient shading of the pixel
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, this.aoU);
      s.fragmentShader = 'uniform sampler2D aoMap;uniform vec2 aoRes;uniform float aoK;\n' + s.fragmentShader.replace('#include <opaque_fragment>', '#include <opaque_fragment>\n{float o=aoK*texture2D(aoMap,gl_FragCoord.xy/aoRes).r;gl_FragColor.rgb*=exp(-o*vec3(2.1,2.2,2.25));}');
      if (more) more(s);
    };
    m.customProgramCacheKey = () => 'ao' + (key || !!more); return m;
  }

  setModel(m) {
    this.unfair = true;    this.m0 = this.m = m; this.posed = ''; this.setPick(); this.diag0 = this.diag;
  }
  setPick() {
    this.shape = (this.shape || 0) + 1;    const m = this.m, g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(m.pos, 3));
    this.pick = null;
    if (m.tris) { g.boundsTree = new MeshBVH(g); this.pick = new T.Mesh(g, new T.MeshBasicMaterial({ side: T.DoubleSide })); this.pick.raycast = acceleratedRaycast; }
    this.diag = m.tris ? Math.hypot(m.max[0] - m.min[0], m.max[1] - m.min[1], m.max[2] - m.min[2]) : 100;
  }
  // The model with the heights of a view. The camera keeps going by the model as built.
  // `cuts`: the section cuts that are open in the view.
  pose(paint, cuts = []) {
    const h = heightKey(paint), k = h + (cuts.length ? '#' + cutKey(cuts) : ''); if (k === this.posed) return; this.posed = k;
    if (!this.whole || this.whole.of !== this.m0 || this.whole.h !== h || !this.m0) this.whole = { of: this.m0, h, m: h ? deform(this.m0, heights(this.m0, paint)) : this.m0 }; const m = this.whole.m; // kept, so that moving a cut works out only the cut
    this.m = cuts.length ? slice(m, cuts.map(c => planeOf(m, c, p => this.toLocal(p)))) : m; this.setPick();
  }
  setCamera(c) {
    this.camData = c;
    const I = .0254, o = this.m.origin, w = p => V(p[0] * I - o[0], p[2] * I - o[2], -(p[1] * I - o[1]));
    const eye = w(c.eye), tg = w(c.target), up = V(c.up[0], c.up[2], -c.up[1]), asp = c.w / c.h, dir = tg.clone().sub(eye).normalize();
    const mid = this.m0.tris ? V(...[0, 1, 2].map(k => (this.m0.min[k] + this.m0.max[k]) / 2)) : V(0, 0, 0);
    if (c.persp) {
      const far = eye.distanceTo(mid) + this.diag0 * 3 + 10;
      this.cam = new T.PerspectiveCamera(c.fov, asp, Math.max(.1, far / 20000, c.away ? eye.distanceTo(mid) - this.diag0 * 2.8 : 0), far); // `away`: very far off, on the way to a parallel view

      this.cam.position.copy(eye);
    } else {
      const h = c.height * I / 2, back = this.diag0 * 2.8 + 10; // far enough for the ground to have melted into the background on both sides
      // Parallel views show everything along the line of sight, so step back past the model.
      const start = eye.clone().addScaledVector(dir, mid.clone().sub(eye).dot(dir) - back);
      this.cam = new T.OrthographicCamera(-h * asp, h * asp, h, -h, .01, back * 2);
      this.cam.position.copy(start); this.unit = 2 * h / 100;
    }
    this.cam.up.copy(up); this.cam.lookAt(this.cam.position.clone().add(dir)); this.cam.updateMatrixWorld(); this.cam.updateProjectionMatrix();
    this.dir = dir;
    // What the picture looks at, and how far around it the picture reaches: the shadows are worked out there. The middle of a large site may be far from it.
    const d = [], at = []; if (this.pick) { this.ray.firstHitOnly = true; for (let i = 0; i < 25; i++) { this.ray.setFromCamera(new T.Vector2((i % 5 - 2) * .45, (Math.floor(i / 5) - 2) * .45), this.cam); const q = this.ray.intersectObject(this.pick)[0]; if (q) { at.push(q.point); d.push(q.point.clone().sub(this.cam.position).dot(dir)); } } this.ray.firstHitOnly = false; }
    const dist = d.length ? Math.max(.1, d.sort((a, b) => a - b)[d.length >> 1]) : c.persp && !this.m.tris ? eye.distanceTo(tg) : Math.max(1, mid.clone().sub(this.cam.position).dot(dir));
    if (c.persp) this.unit = 2 * Math.tan(c.fov * Math.PI / 360) * dist / 100;
    this.focus = this.cam.position.clone().addScaledVector(dir, dist); this.reach = at.map(p => p.distanceTo(this.focus)).sort((a, b) => a - b)[Math.floor(at.length * .85)] || 0;
    this.reset();
  }
  // The unit as it would be from another angle.
  unitOf(c) {
    if (!c.persp) return c.height * .0254 / 100; const key = JSON.stringify([c.eye, c.target, c.up, c.fov]); if (this.known !== this.m) { this.known = this.m; this.units = new Map(); }
    if (!this.units.has(key)) { const was = this.camData; this.setCamera({ ...c, w: was.w, h: was.h }); this.units.set(key, this.unit); this.setCamera(was); } return this.units.get(key);
  }
  // unit = 1% of the picture height, in metres; widths and icons follow the page, not the site.
  resize(w, h, ratio) {
    this.W = Math.max(2, Math.round(w)); this.H = Math.max(2, Math.round(h));
    this.gl.setPixelRatio(ratio); this.gl.setSize(this.W, this.H, false);
    const s = this.gl.getDrawingBufferSize(new T.Vector2()), o = { type: T.HalfFloatType };
    [this.rt, this.pre, this.ao, ...this.acc].forEach(x => x && x.dispose());
    this.pre = new T.WebGLRenderTarget(s.x, s.y, { ...o, minFilter: T.NearestFilter, magFilter: T.NearestFilter, depthTexture: new T.DepthTexture(s.x, s.y, T.UnsignedIntType) }); this.solidU.solidMap.value = this.pre.depthTexture;
    this.ao = new T.WebGLRenderTarget(s.x, s.y, { minFilter: T.NearestFilter, magFilter: T.NearestFilter, depthBuffer: false }); this.aoU.aoMap.value = this.ao.texture; this.aoU.aoRes.value.copy(s);
    this.rt = new T.WebGLRenderTarget(s.x, s.y, o); this.acc = [0, 1].map(() => new T.WebGLRenderTarget(s.x, s.y, { ...o, depthBuffer: false }));
    if (this.mask) this.mask.dispose(); this.mask = new T.WebGLRenderTarget(s.x, s.y, { depthBuffer: false }); if (this.qrt) this.qrt.dispose(); this.qrt = null; this.full = s;
    this.reset();
  }
  reset() { this.n = 0; this.stale = true; this.ringOld = true; }
  // Another light on the same model: nothing to build.
  relight(state) { this.style = state.style; this.reset(); }

  look(part, face, paint, pid) { // `pid`: another name for the face
    const P = this.m.parts[part]; let r = {};
    const add = k => { const v = paint[k]; if (v) r = { ...r, ...v }; };
    if (P.alias) P.alias.forEach(add);
    else P.key.split('/').reduce((a, s) => { const k = a ? a + '/' + s : s; add(k); return k; }, '');
    if (face !== null) { const f = this.m.faces[face]; if (f.cap) r = { m: r.m === 'h' ? 'h' : '' }; add(faceKey(P, pid ? { ...f, pid } : f)); if (f.cap && r.m === 'x') r.m = ''; } // the face of a cut is solid, and has the colour of the cut until it is given its own
    return r;
  }
  // How a face shows: hidden, solid, or see-through and how much. Without a word from the user it is as in SketchUp. (An empty text says solid, 'n' as it was.)
  showing(L, f) { if (L.m === 'h') return ['h', 1]; if (L.m === 'x') return ['x', L.a === undefined ? .22 : L.a]; return L.m === '' || !(f.alpha < .995) ? ['', 1] : ['x', f.alpha]; }
  // The same for the lines of whole parts: a part of glass alone has the pale lines of glass.
  partModes(paint) {
    const m = this.m; if (!m.glass) { m.glass = new Uint8Array(m.parts.length).fill(1); const any = new Uint8Array(m.parts.length); m.faces.forEach(f => { if (f.cap) return; any[f.part] = 1; if (!(f.alpha < .995)) m.glass[f.part] = 0; }); any.forEach((v, i) => { if (!v) m.glass[i] = 0; }); }
    return m.parts.map((_, i) => this.showing(this.look(i, null, paint), { alpha: m.glass[i] ? .5 : 1 })[0]);
  }
  // What each face looks like in a view. `used` collects the types that show, for the legend.
  faceInfo(state, sc, used = this.used) {
    const m = this.m, st = state.style, types = Object.fromEntries(state.fillTypes.map(t => [t.id, t])), off = layerTest(m, sc.hide, sc.alt), base = C(st.base);
    const faced = new Set(Object.keys(sc.paint).filter(k => k.startsWith('f:')).map(k => k.slice(2, k.lastIndexOf(':')))), own = m.parts.map(P => faced.has(P.alias ? '' : P.key)), whole = [], open = cutsIn(state, sc), floors = new Set(open.filter(c => c.floors).map(c => c.id)), shade = Object.fromEntries(open.map(c => [c.id, C(c.color || CUT_COLOR)])), found = new Map(), paintFor = k => { let v = found.get(k); if (v === undefined) found.set(k, v = (t => t ? { t, c: C(t.color) } : null)(paintOf(k, types))); return v; };
    const filled = new Map(open.filter(c => c.fill).map(c => [c.id, c])), caps = new Map(), capTop = f => { // the colour of a group inside a cut, where the cut has no single one
      const c = filled.get(f.cap); if (!c) return shade[f.cap] || C(CUT_COLOR); const k = f.part + ' ' + f.cap; if (caps.has(k)) return caps.get(k); let v = null;
      if (c.fill === 'free') { const o = ownColor(c, m.parts[f.part]); if (o) v = C(o); } else { const t = this.look(f.part, null, sc.paint).t, q = t ? paintFor(t) : null, n = t === BARE ? -1 : materials(this.m0)[f.part]; if (q) v = q.c; else if (n >= 0) v = new T.Color(n); }
      caps.set(k, v = v || shade[f.cap]); return v; };
    return m.faces.map((f, i) => {
      const L = own[f.part] || f.cap ? this.look(f.part, i, sc.paint, f.cap && !floors.has(f.cap) ? 'cut-' + f.cap : 0) : whole[f.part] || (whole[f.part] = this.look(f.part, null, sc.paint)), T0 = L.t ? paintFor(L.t) : null, t = T0 && T0.t;
      const [mode, a] = off(m.parts[f.part], f.layer) ? ['h', 1] : this.showing(L, f); if (mode !== 'h' && L.t && (!f.cap || (sc.cuts || {})[f.cap])) used.add(L.t);
      const land = f.land && state.land && state.land[f.land]; if (land && land.fill === 'steps' && !(sc.noLand || {})[f.land]) return { mode, a, top: f.band < 0 ? C(land.side) : C(land.from).lerp(C(land.to), shareOf(m.topo.get(f.land), f.band)) };
      return { mode, a, top: t ? T0.c : L.t !== BARE && f.cap ? capTop(f) : L.t !== BARE && (st.materials || L.t === SOURCE) && f.color >= 0 ? new T.Color(f.color) : base, grad: t && t.grad, tex: t && t.tex };
    });
  }
  // Turns what always faces the viewer. True when something was turned, and the picture has to be built again.
  face() {
    const m = this.m0, d = this.dir; if (!m || !m.turners || !m.turners.length || !d || Math.hypot(d.x, d.z) < .05) return false;
    const yaw = Math.atan2(-d.z, d.x), by = Math.atan2(Math.sin(yaw - m.yaw), Math.cos(yaw - m.yaw)); if (Math.abs(by) < .01) return false;
    turn(m, by); m.yaw = yaw; if (this.m !== m) { this.posed = null; this.whole = null; } else { if (this.pick) this.pick.geometry.boundsTree.refit(); if (this.where) this.where.needsUpdate = true; } return true;
  }
  // Only what turned is written again.
  reface() {
    const { m, place, made, turned, edges, info } = this.built, a = V(), b = V(), c = V();
    for (const q of m.turners) for (let i = q.t0; i < q.t1; i++) {
      const k = info[m.triFace[i]].mode; if (k === 'h') continue; const { position: P, normal: N } = made[k === 'x' ? 1 : 0].of.attributes, o = i * 9; P.needsUpdate = N.needsUpdate = true;
      P.array.set(m.pos.subarray(o, o + 9), place[i]); a.fromArray(m.pos, o); b.fromArray(m.pos, o + 3).sub(a); c.fromArray(m.pos, o + 6).sub(a); b.cross(c).normalize(); for (let v = 0; v < 9; v += 3) b.toArray(N.array, place[i] + v);
    }
    for (const [x, at, P, e] of turned) if (edges[x]) { const d = edges[x][0].geometry.attributes.instanceStart.data; for (let v = 0; v < 6; v++) d.array[at + v] = P.edges[e + v]; d.needsUpdate = true; }
    if (this.thin && this.thin.base === this.base) for (const [, t] of this.thin.pairs) t.geometry.attributes.position.needsUpdate = true;
    if (this.glass) this.glass.at = ''; if (this.rim) this.rim.at = ''; this.built.yaw = m.yaw;
  }
  buildBase(state) {
    this.face(); const open = cutsIn(state, state.schemes[state.cur]); this.pose(state.schemes[state.cur].paint, open);
    const { m } = this, st = state.style, paint = state.schemes[state.cur].paint, off = layerTest(m, state.schemes[state.cur].hide, state.schemes[state.cur].alt); this.used = new Set();
    const parted = this.partModes(paint), info = this.faceInfo(state, state.schemes[state.cur]), tex = info.some(q => q.tex && q.mode !== 'h');
    // When only colours changed, only they are written again: in a big model that is the difference between at once and half a second.
    const want = JSON.stringify([st.edgeW > 0, st.groundOn, state.cut, state.schemes[state.cur].hide, state.schemes[state.cur].alt, open.map(c => c.color)]), was = this.built; this.unfair = true;
    if (was && was.base === this.base && was.m === m && was.want === want && !st.sketch && !was.sketch && tex === was.tex && was.parted.every((v, i) => v === parted[i]) && was.info.every((q, i) => q.mode === info[i].mode && (!q.tex === !info[i].tex || q.mode === 'h'))) { if (was.yaw !== m.yaw) this.reface(); this.landLines(state, state.schemes[state.cur]); this.restyle(st, info); this.recolour(info, C(st.base).lerp(WHITE, .3)); this.info = was.info = info; this.style = st; this.rims(state); this.reset(); return; }
    this.dispose(this.base); this.solid.children.forEach(o => o.material.dispose()); this.solid.clear(); this.shift = []; this.glass = null; lineTable(m); const cuts = cutSets(state.cut); this.seen = []; this.seenCut = []; // numbers of the lines that are drawn, and of the removed ones that would be
    const base = C(st.base), place = new Int32Array(m.tris), made = [];
    this.info = info; this.heights = null; // another design may show now, with another ground
    const size = [0, 0]; for (let i = 0; i < m.tris; i++) { const k = info[m.triFace[i]].mode; if (k !== 'h') size[k === 'x' ? 1 : 0]++; }
    const frames = tex && surfaceFrames(m), uv = [0, 0], fgs = new Map(), ink = c => { let v = fgs.get(c); if (!v) fgs.set(c, v = C(c)); return v; };
    const buf = size.map((s, x) => ({ p: new Float32Array(s * 9), c: new Float32Array(s * (x ? 12 : 9)), n: new Float32Array(s * 9), i: 0, ...(tex ? { u: new Float32Array(s * 6), t: new Float32Array(s * 6).fill(-1), f: new Float32Array(s * 9) } : {}) }));
    const a = V(), b = V(), c = V(), low = base.clone().lerp(WHITE, .3), col = new T.Color();
    for (let i = 0; i < m.tris; i++) {
      const f = m.faces[m.triFace[i]], q = info[m.triFace[i]]; if (q.mode === 'h') continue;
      const B = buf[q.mode === 'x' ? 1 : 0], P = m.parts[f.part], o = i * 9; place[i] = B.i;
      a.fromArray(m.pos, o); b.fromArray(m.pos, o + 3).sub(a); c.fromArray(m.pos, o + 6).sub(a); b.cross(c).normalize();
      for (let v = 0; v < 3; v++) {
        for (let k = 0; k < 3; k++) B.p[B.i + k] = m.pos[o + v * 3 + k];
        b.toArray(B.n, B.i);
        if (q.tex) { const j = B.i / 3 * 2; placeOn(frames, f.part, i, m.pos[o + v * 3], m.pos[o + v * 3 + 1], m.pos[o + v * 3 + 2], P.y0, uv); B.u[j] = uv[0]; B.u[j + 1] = uv[1]; B.t[j] = patternNumber(q.tex.p); B.t[j + 1] = q.tex.s; ink(q.tex.fg).toArray(B.f, B.i); }
        col.copy(q.top); if (q.grad && P.y1 - P.y0 > .3) col.lerpColors(low, q.top, (m.pos[o + v * 3 + 1] - P.y0) / (P.y1 - P.y0));
        if (q.mode === 'x') { const j = B.i / 3 * 4; col.toArray(B.c, j); B.c[j + 3] = q.a; } else col.toArray(B.c, B.i); B.i += 3;
      }
    }
    buf.forEach((B, x) => {
      if (!B.i) return;
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(B.p, 3)); g.setAttribute('color', made[x] = new T.BufferAttribute(B.c, x ? 4 : 3)); g.boundingSphere = new T.Sphere(V(...[0, 1, 2].map(k => (m.min[k] + m.max[k]) / 2)), this.diag / 2 + 1); g.setAttribute('normal', new T.BufferAttribute(B.n, 3)); if (tex) { g.setAttribute('aU', new T.BufferAttribute(B.u, 2)); g.setAttribute('aT', new T.BufferAttribute(B.t, 2)); g.setAttribute('aF', new T.BufferAttribute(B.f, 3)); }
      made[x].of = g; const mesh = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, shadowSide: T.DoubleSide, transparent: !!x, depthWrite: !x, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
      mesh.castShadow = true; if (x) mesh.customDepthMaterial = this.thinShade(); mesh.receiveShadow = true; mesh.renderOrder = x ? 8 : 0; this.base.add(mesh); if (x) this.glass = { g, at: '' };
      if (x && tex) { mesh.material.onBeforeCompile = s => this.textured(s); mesh.material.customProgramCacheKey = () => 'tex'; }
      if (!x) { this.shaded(mesh.material, tex ? s => this.textured(s) : null, tex && 'tex'); this.solid.add(new T.Mesh(g, new T.MeshNormalMaterial({ side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }))); }
    });
    const E = [[], []], ids = [[], []], edges = [], turned = [], turns = new Uint8Array(m.parts.length); for (const q of m.turners || []) turns.fill(1, q.p0, q.p1); m.parts.forEach((P, i) => { const k = parted[i]; if (k === 'h') return; const t = E[k === 'x' ? 1 : 0], num = ids[k === 'x' ? 1 : 0], own = P.edgeLayers; if (!own && off(P)) return; const cut = cuts[owner(P)]; for (let e = 0; e < P.edges.length; e += 6) if (!own || !off(P, own[e / 6])) { if (cut && cut.has(P.edgeIds[e / 6])) { this.seenCut.push(P.e0 + e / 6); continue; } this.seen.push(P.e0 + e / 6); num.push(P.e0 + e / 6); if (turns[i]) turned.push([k === 'x' ? 1 : 0, t.length, P, e]); for (let v = 0; v < 6; v++) t.push(P.edges[e + v]); } });
    edgeFacts(m, this.m0); const inks = glass => partInks(m, info, st, glass);
    if (st.sketch > 0) {
      // By hand: a loose main stroke that runs past the corners, and a lighter one drawn over it.
      const s0 = this.sketch(E[0], st.sketch), [a, b] = s0, near = -.35 * st.sketch, s1 = this.sketch(E[1], st.sketch), num = (s, n, q) => s.of[n].map(i => q[i]), i0 = ids[0]; E[0] = a; E[1] = s1[0]; ids[0] = num(s0, 0, i0); ids[1] = num(s1, 0, ids[1]);
      if (st.edgeW > 0) { if (a.length) this.shift.push([dress(this.line(this.base, a, st.edge, st.edgeW), m, ids[0], inks(), st), near]); if (b.length) this.shift.push([dress(this.line(this.base, b, st.edge, Math.max(.4, st.edgeW * .6)), m, num(s0, 1, i0), inks(), st), near]); }
    } else if (st.edgeW > 0 && E[0].length) this.shift.push(edges[0] = [dress(this.line(this.base, E[0], st.edge, st.edgeW), m, ids[0], inks(), st), 0, st.edgeW]); // drawn a hair forward: in a fold both surfaces would bury half of it
    if (st.edgeW > 0 && E[1].length) edges[1] = [dress(this.line(this.base, E[1], st.edge, Math.max(.6, st.edgeW * .7)), m, ids[1], inks(true), st)];
    if (m.caps && st.edgeW > 0) for (const c of open) { const p = m.caps.flatMap(q => (q.id === c.id && info[q.face].mode !== 'h' ? q.lines : [])); if (p.length) { const l = this.line(this.base, st.sketch > 0 ? this.sketch(p, st.sketch)[0] : p, capInk(c, st), st.edgeW * CAP_LINE); this.shift.push([l, 0, st.edgeW * CAP_LINE, c]); } } // the outline of what was cut is the heavy line of the drawing
    const ground = this.base.userData.ground = this.groundOf(st); this.landLines(state, state.schemes[state.cur]); this.rims(state, true);
    this.scene.background.set(st.groundOn ? st.ground : '#ffffff');
    this.style = st; this.built = { base: this.base, m, want, parted, info, tex, sketch: st.sketch, place, made, edges, ids, turned, yaw: m.yaw, ground, low: low.clone() }; this.reset();
  }
  // The contour lines of the land that are seen in a view, as [part, colour, width, dash, points]. Every fifth can be bolder.
  landSet(state, sc, how) {
    const m = this.m, off = m.topo && layerTest(m, sc.hide, sc.alt), out = []; if (m.topo) for (const [key, T] of m.topo) {
      const L = state.land && state.land[key]; if (!L || !L.line || (sc.noLand || {})[key] || off(m.parts[T.part]) || this.look(T.part, null, sc.paint).m === 'h') continue; const [a, b] = how ? how[T.part] : [1, 0];
      for (const bold of [false, true]) { const p = []; for (const { k, pts } of T.lines) if ((L.bold && k % 5 === 0) === bold) for (let i = 1; i < pts.length; i++) p.push(pts[i - 1][0], pts[i - 1][1] * a + b, pts[i - 1][2], pts[i][0], pts[i][1] * a + b, pts[i][2]); const q = m.planes ? p.flatMap((_, i) => (i % 6 ? [] : trim(m.planes, p.slice(i, i + 6), T.part) || [])) : p; if (q.length) out.push([T.part, L.line.c, L.line.w * (bold ? 2 : 1), L.line.d, q]); }
    } return out;
  }
  landLines(state, sc) {
    const was = this.landL; if (was && was.base === this.base) for (const l of was.list) { this.base.remove(l); l.geometry.dispose(); l.material.dispose(); this.shift = this.shift.filter(q => q[0] !== l); } this.landL = { base: this.base, list: [] };
    for (const [, c, w, d, p] of this.landSet(state, sc, this.m !== this.m0 ? heights(this.m0, sc.paint) : null)) { if (!p.length) continue; const l = this.line(this.base, p, c, w, d); this.shift.push([l, 0, w]); this.landL.list.push(l); }
  }
  // Another colour or width of the lines, another background: the same model.
  restyle(st, info) {
    const { m, ids, edges: [a, b], ground } = this.built; if (a) { a[0].material.color.set(st.edge); dress(a[0], m, ids[0], partInks(m, info, st), st); a[0].material.linewidth = a[2] = st.edgeW; } if (b) { dress(b[0], m, ids[1], partInks(m, info, st, true), st); b[0].material.linewidth = Math.max(.6, st.edgeW * .7); }
    for (const q of this.shift) if (q[3]) { q[0].material.color.copy(capInk(q[3], st)); q[0].material.linewidth = q[2] = st.edgeW * CAP_LINE; }
    if (ground) { ground.userData.bg.value.set(st.ground); } this.scene.background.set(st.groundOn ? st.ground : '#ffffff');
  }
  recolour(info, low) {
    const { m, info: was, place, made, low: old } = this.built, col = new T.Color(), pats = [], ink = {}, all = !low.equals(old), changed = info.map((q, i) => q.mode !== 'h' && (q.a !== was[i].a || !q.top.equals(was[i].top) || !!q.grad !== !!was[i].grad || (q.tex && (q.tex.p !== was[i].tex.p || q.tex.s !== was[i].tex.s || q.tex.fg !== was[i].tex.fg)) || (all && !!q.grad)));
    for (let i = 0; i < m.tris; i++) {
      const k = m.triFace[i]; if (!changed[k]) continue; const q = info[k], x = q.mode === 'x' ? 1 : 0, B = made[x], P = m.parts[m.faces[k].part], tall = P.y1 - P.y0; B.needsUpdate = true;
      for (let v = 0; v < 3; v++) { col.copy(q.top); if (q.grad && tall > .3) col.lerpColors(low, q.top, (m.pos[i * 9 + v * 3 + 1] - P.y0) / tall); if (q.mode === 'x') { const j = (place[i] / 3 + v) * 4; col.toArray(B.array, j); B.array[j + 3] = q.a; } else col.toArray(B.array, place[i] + v * 3); }
      if (q.tex) { const { aT, aF } = pats[x] || (pats[x] = B.of.attributes), f = ink[q.tex.fg] || (ink[q.tex.fg] = C(q.tex.fg)); aT.needsUpdate = aF.needsUpdate = true; for (let v = place[i] / 3; v < place[i] / 3 + 3; v++) { aT.setXY(v, patternNumber(q.tex.p), q.tex.s); aF.setXYZ(v, f.r, f.g, f.b); } }
    }
    this.built.low = low.clone();
  }
  // See-through faces cover each other in the right order only when the far ones are drawn first.
  sortGlass() { const q = this.glass; if (!q || (q.g.index && this.quick && q.g.attributes.position.count > 60000)) return; const c = this.cam.matrixWorld.elements.join(); if (q.at === c) return; q.at = c; farFirst(q.g, this.cam, this.dir); }
  // ---------- outer outlines: around a group, a body or a face that was given one. They run along what shows of it.
  rims(state, built) {
    const m = this.m, paint = state.schemes[state.cur].paint, keys = Object.keys(paint).filter(k => paint[k].o), was = this.rim; if (!keys.length && !was) return;
    const same = !built && was && was.m === m && was.keys.join() === keys.join(); if (!same) { this.dropRim(was); this.rim = null; }
    if (!keys.length) return;
    if (!same) {
      // Every face gets the number of the set of outlines it belongs to.
      const { num, on } = ringSets(m, keys);
      let n = 0; const shows = i => { const q = this.info[i].mode; return q === '' || (q === 'x' && num[i]); }; for (let t = 0; t < m.tris; t++) if (shows(m.triFace[t])) n++; const ix = new Uint32Array(n * 3), id = new Uint8Array(m.tris * 12); let i = 0;
      for (let t = 0; t < m.tris; t++) { const f = m.triFace[t]; if (!shows(f)) continue; for (let v = t * 3; v < t * 3 + 3; v++) { ix[i++] = v; id[v * 4] = num[f]; } }
      const g = new T.BufferGeometry(); g.boundingSphere = EVERYWHERE(); g.setAttribute('position', this.spots()); g.setAttribute('aN', new T.BufferAttribute(id, 4, true)); g.setIndex(new T.BufferAttribute(ix, 1));
      const mesh = new T.Mesh(g, new T.ShaderMaterial({ side: T.DoubleSide, vertexShader: 'attribute vec4 aN;varying float n;void main(){n=aN.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float n;void main(){gl_FragColor=vec4(n,0.,0.,1.);}' })); mesh.frustumCulled = false; const scene = new T.Scene(); scene.add(mesh);
      this.rim = { m, keys, scene, on, lines: new T.Group(), at: '', draw: rt => { this.gl.setRenderTarget(rt); this.gl.render(scene, this.cam); } };
    }
    this.rim.list = keys.map((k, j) => ({ ...paint[k].o, on: this.rim.on[j], deep: k.split('/').length })); this.rim.old = true; this.base.add(this.rim.lines);
  }
  spots() { if (!this.where || this.where.array !== this.m.pos) this.where = new T.BufferAttribute(this.m.pos, 3); return this.where; }
  dropRim(q) { if (!q) return; this.dispose(q.lines); q.lines.removeFromParent(); if (q.scene) { q.scene.traverse(o => { if (o.geometry && o.geometry.attributes.position === this.where) o.geometry.deleteAttribute('position'); }); this.dispose(q.scene); } if (q.rt) q.rt.dispose(); }
  drawRims(quick) {
    const q = this.rim; if (!q || quick) return; const film = !!q.film, k = Math.min(film ? 1 : this.moving ? 900 / this.full.x : Math.max(1, Math.min(2, 2400 / this.full.x)), 5000 / Math.max(this.full.x, this.full.y)), w = Math.round(this.full.x * k), h = Math.round(this.full.y * k);
    const at = film ? 'done' : [w, h, ...this.cam.matrixWorld.elements, ...this.cam.projectionMatrix.elements].join(); if (at !== q.at && !(!film && this.moving && q.paths && performance.now() - q.t < q.took * 6)) {
      const t0 = performance.now();      q.at = film ? 'done' : at; if (!q.rt || q.rt.width !== w || q.rt.height !== h) { if (q.rt) q.rt.dispose(); q.rt = new T.WebGLRenderTarget(w, h, { minFilter: T.NearestFilter, magFilter: T.NearestFilter }); q.px = new Uint8Array(w * h * 4); }
      this.cam.clearViewOffset(); this.gl.setClearColor(0, 1); q.draw(q.rt); this.gl.readRenderTargetPixels(q.rt, 0, 0, w, h, q.px);
      const z = this.focus.clone().project(this.cam).z, v = V(); q.paths = q.list.map(l => contours(q.px, w, h, l.on).map(c => ({ closed: c.closed, pts: c.pts.map(([x, y]) => { v.set(x / w * 2 - 1, y / h * 2 - 1, z).unproject(this.cam); return [v.x, v.y, v.z]; }) }))); q.old = true; q.t = performance.now(); q.took = q.t - t0;
    }
    if (!q.old) return; q.old = false; this.dispose(q.lines);
    q.list.forEach((l, j) => {
      const share = l.share === undefined ? 1 : l.share, P = []; if (share <= 0) return;
      for (const c of q.paths[j]) { const p = firstPart(c.closed ? [...c.pts, c.pts[0]] : c.pts, share); for (let i = 1; i < p.length; i++) P.push(...p[i - 1], ...p[i]); }
      if (!P.length) return; const o = this.line(q.lines, P, l.c, l.w, l.d); Object.assign(o.material, { transparent: true, depthTest: false, depthWrite: false }); o.renderOrder = 8.5 + Math.min(90, l.deep || 0) * .001 + j * 1e-6; // of two around the same thing, the inner one on top
    });
  }
  // The shadow of a see-through volume: it is there in as many of the samples as the volume is solid.
  thinShade() {
    const m = new T.MeshDepthMaterial({ side: T.DoubleSide }); m.onBeforeCompile = s => { s.uniforms.uBar = this.bar = this.bar || { value: 1 }; s.vertexShader = 'attribute vec4 color;uniform float uBar;\n' + s.vertexShader.replace(/\}\s*$/, 'if(color.a*.7<uBar)gl_Position=vec4(2.,2.,2.,1.);\n}'); }; m.customProgramCacheKey = () => 'thin'; return m;
  }
  groundOf(st) {
    const m = this.m;
    if (st.groundOn && m.tris) {
      const r = Math.max(this.diag * 3, 200), g = new T.PlaneGeometry(r * 2, r * 2); g.rotateX(-Math.PI / 2); g.translate(0, m.min[1] - Math.max(Math.min(.03, this.diag * 2e-3), Math.min(.5, this.diag * 2e-4)), 0);
      const near = Math.max(this.diag * .9, 1), gm = new T.MeshLambertMaterial({ color: st.ground, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 3, userData: { bg: { value: C(st.ground) } } }); // always behind the model's own ground faces
      // The lit ground melts into the flat background, so a perspective view shows no horizon line.
      this.shaded(gm, s => {
        s.uniforms.bg = gm.userData.bg; s.uniforms.fadeR = { value: new T.Vector2(near, near * 3) };
        s.vertexShader = 'varying vec2 gP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ngP=position.xz;');
        s.fragmentShader = 'varying vec2 gP;uniform vec3 bg;uniform vec2 fadeR;\n' + s.fragmentShader.replace('#include <tonemapping_fragment>', '#include <tonemapping_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,bg,smoothstep(fadeR.x,fadeR.y,length(gP)));');
      });
      const p = new T.Mesh(g, gm); p.receiveShadow = true; this.base.add(p); this.solid.add(new T.Mesh(g, new T.MeshNormalMaterial({ transparent: true, opacity: .7, blending: T.NoBlending, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 3 }))); return gm;
    }
  }
  // Bends straight edges in the plane of the picture. Repeatable, so the strokes hold still between updates.
  sketch(E, k, past = 1) {
    const out = [[], []], of = [[], []], u = this.unit * k, x = V().setFromMatrixColumn(this.cam.matrixWorld, 0), y = V().setFromMatrixColumn(this.cam.matrixWorld, 1), a = V(), b = V(), t = V(), s = V(), p = V(), q = V();
    const heavy = E.length / 6 > 60000, strokes = heavy ? 1 : 2; let h = 1; const r = () => { h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x9e3779b9 | 0; return (h >>> 0) / 4294967296 * 2 - 1; };
    for (let i = 0; i < E.length; i += 6) {
      a.fromArray(E, i); b.fromArray(E, i + 3); t.copy(b).sub(a); const len = t.length(), tx = t.dot(x), ty = t.dot(y), on = Math.hypot(tx, ty); if (len < 1e-6) continue;
      if (on < len * .02) { for (let n = 0; n < strokes; n++) { out[n].push(a.x, a.y, a.z, b.x, b.y, b.z); of[n].push(i / 6); } continue; } // seen end-on
      h = Math.imul(Math.round((a.x + b.x) * 50), 73856093) ^ Math.imul(Math.round((a.y + b.y) * 50), 19349663) ^ Math.imul(Math.round((a.z + b.z) * 50), 83492791) || 1; r();
      s.copy(x).multiplyScalar(-ty / on).addScaledVector(y, tx / on); t.multiplyScalar(1 / len);
      const amp = Math.min(u * .32, len * .05), over = Math.min(u * 1.1, len * .1) * past, steps = heavy ? 2 : Math.min(8, Math.max(3, Math.ceil(on / this.unit / 2.5)));
      for (let n = 0; n < strokes; n++) {
        const from = -over * (.5 + .5 * r()), to = len + over * (.5 + .5 * r()), d0 = r() * amp, d1 = r() * amp, bow = r() * amp * .8, w = r() * 3, f = 2 + r();
        for (let j = 0; j <= steps; j++) { const v = j / steps; q.copy(a).addScaledVector(t, from + (to - from) * v).addScaledVector(s, d0 + (d1 - d0) * v + bow * Math.sin(Math.PI * v) + amp * .35 * Math.sin(w + v * f * 6)); if (j) { out[n].push(p.x, p.y, p.z, q.x, q.y, q.z); of[n].push(i / 6); } p.copy(q); }
      }
    }
    out.of = of; return out;
  }
  line(g, p, color, w, kind) { // `kind`: dashed or dotted, in steps that go by the width of the line
    const q = new LineSegmentsGeometry(); q.setPositions(p);
    const l = new LineSegments2(q, new LineMaterial({ color, linewidth: w })); l.frustumCulled = false; g.add(l); l.onBeforeRender = () => { const t = l.material; t.uniforms.resolution.value.set(PAGE * this.W / this.H, PAGE); if (!this.lineKinds.has(t.vertexShader)) { this.lineKinds.add(t.vertexShader); t.dispose = () => {}; } }; // one material of each kind is never let go: its shader would go with it, and be made again a moment later
    if (kind === 'dashed' || kind === 'dotted') { const s = Math.max(w, 1) * this.unit * 100 / PAGE, m = l.material; m.dashed = true; m.dashSize = s * (kind === 'dotted' ? 1 : 3.6); m.gapSize = s * (kind === 'dotted' ? 1.3 : 2.4); l.computeLineDistances(); this.fitDashes(l, p, m.dashSize, m.dashSize + m.gapSize); }
    return l;
  }
  // Every straight run gets a whole number of steps, with half a dash at each end: a corner is always drawn.
  fitDashes(l, p, dash, step) {
    const q = l.geometry.attributes.instanceDistanceStart.data.array, n = p.length / 6, a = V(), b = V(), was = V(), end = V(); let run = [], L = 0;
    const close = () => { const k = Math.max(1, Math.round(L / step)) * step / (L || 1); let d = dash / 2; for (const [i, w] of run) { q[i * 2] = d; d += w * k; q[i * 2 + 1] = d; } run = []; L = 0; };
    for (let i = 0; i < n; i++) { a.fromArray(p, i * 6); b.fromArray(p, i * 6 + 3).sub(a); const w = b.length(); if (w > 1e-9) b.multiplyScalar(1 / w); if (run.length && (a.distanceTo(end) > step * .05 || was.dot(b) < .8)) close(); run.push([i, w]); L += w; was.copy(b); end.fromArray(p, i * 6 + 3); }
    close(); l.geometry.attributes.instanceDistanceStart.data.needsUpdate = true;
  }
  // 1% of the picture height at the depth of p, so icons keep one size in perspective.
  pageScale(p) { const f = this.focus, c = this.cam; return c.isPerspectiveCamera ? this.unit * Math.max(.02, p.clone().sub(c.position).dot(this.dir) / f.clone().sub(c.position).dot(this.dir)) : this.unit; }
  // Texts and icons keep one size on the page. With `fix`, metres to 1% of the page when it was switched on, they belong to the model and grow as one comes closer.
  pageAt(it) { return it.kind === 'pin' || it.stand ? this.pageScale(this.toLocal(it.pts[0])) : this.unit; }
  scaleOf(it) { return it.fix > 0 && it.fix !== true ? it.fix : this.pageAt(it); }
  pinTop(it) { return this.toLocal(it.pts[0]).add(V(0, this.scaleOf(it) * 9, 0)); }
  pinReach(it) { return Math.max(6, this.H * .038 * this.scaleOf(it) / this.pageAt(it)); }
  toModel(v) { const o = this.m.origin; return [v.x + o[0], o[1] - v.z, v.y + o[2]]; }
  toLocal(p) { const o = this.m.origin; return V(p[0] - o[0], p[2] - o[2], -(p[1] - o[1])); }
  toWorld(v) { const o = this.m.origin; return [v.x + o[0], -v.z + o[1], v.y + o[2]]; }

  // `list`: the elements to build instead of those of the view; each then gets a group of its own, ready to move.
  buildMarks(state, list) {
    const spare = new Map(), where = this.shape; if (!list) for (const o of [...this.marks.children]) if (o.userData.same) { this.marks.remove(o); spare.set(o.userData.same, [...(spare.get(o.userData.same) || []), o]); } // rows of trees and people do not depend on the angle
    const round = this.round = (this.round || 0) + 1, pic = list ? null : (key, make) => { let q = this.pics.get(key); if (!q) { this.pics.set(key, q = make()); q.t.userData.kept = true; } q.round = round; return q; };
    this.dispose(this.marks); this.front = [];
    // Arrows belong to the model: their width fits the page at the saved angle of the view (`home`), and coming closer enlarges them with the buildings.
    const saved = !list && this.home && this.home(state.schemes[state.cur]), wide = saved ? this.unitOf(saved) : this.unit;
    const st = state.style, u = this.unit, lift = u * .06, hide = state.schemes[state.cur].hide;
    const at = Object.fromEntries(state.arrowTypes.map(t => [t.id, t])), ft = Object.fromEntries(state.fillTypes.map(t => [t.id, t]));
    const pile = stack(list || state.schemes[state.cur].items), trees = pile.map(i => i.kind).lastIndexOf('scatter');
    const planes = this.m.planes, toLocal = p => this.toLocal(p), clip = !list && planes ? planes.filter(q => q.all).map(q => new T.Plane(V(...q.n).negate(), q.d + .03)) : []; // flat things on the ground end where the ground ends
    const make = (it, n) => {
      const faint = !list && this.ghostItems && this.ghostItems.get(it.id); if (!list && isHidden(it, hide) && faint === undefined) return; if (!list && cutAway(it, planes, toLocal)) return;
      const z = 10 + n * .1, had = this.marks.children.length, own = {};
      let pts = it.pts.map(p => this.toLocal(p));
      if (it.kind === 'arrow') {
        const t = at[it.type] && { ...at[it.type], ...it.own }, seen = it.a ?? 1; if (!t || pts.length < 2) return; // `own`: what was changed on this arrow only
        const w = t.width * wide, up = it.vertical ? 0 : lift * (2 + n * .05), a = C(t.color).lerp(WHITE, st.fade * (t.heads === 2 || t.dash !== 'solid' ? .5 : 1)), o = { pts: outline(pts, pts.map((_, i) => isSharp(it, i)), it.round ?? .7), w, heads: t.heads, from: a, to: C(t.color), flat: it.vertical ? this.dir.clone().cross(V(0, 1, 0)).normalize() : null, lift: up };
        const mat = x => { const m = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, ...x }); dash(m, t.dash, !!list); return m; };
        const over = it.land && !it.vertical && this.lands.size, shapeOf = q => { const g = arrowGeometry(q); return over && g ? this.drape(g, up + .12) : g; }, g = shapeOf(o), rimC = it.line ? C(it.line) : WHITE, rim = { grow: it.line ? (it.lw || 1.5) * wide * 100 / PAGE : wide * .3, from: rimC, to: rimC }; if (!g) return;
        if (t.dash === 'solid' && !it.noLine && (it.line || st.halo)) { const h = new T.Mesh(shapeOf({ ...o, ...rim }), this.flat(new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, opacity: seen }))); h.renderOrder = z - .03; this.marks.add(h); }
        own.grow = p => { // only the first part of the way
          const all = o.pts, L = []; let d = 0; for (let i = 1; i < all.length; i++) d += all[i].distanceTo(all[i - 1]); d *= p; for (let i = 0; i < all.length; i++) { const s = i ? all[i].distanceTo(all[i - 1]) : 0; if (i && s >= d) { L.push(all[i - 1].clone().lerp(all[i], s ? d / s : 1)); break; } L.push(all[i]); d -= s; }
          return x => shapeOf({ ...o, ...x, pts: p < 1 ? L : all });
        }; own.halo = rim;
        const mesh = new T.Mesh(g, this.flat(mat({ opacity: seen }))); mesh.renderOrder = z; mesh.userData.id = it.id; this.marks.add(mesh);
        // Hidden stretch: same dash pattern, just paler, so a dash always means the type.
        const h = new T.Mesh(g, mat({ transparent: true, opacity: .3 * seen, depthFunc: T.GreaterDepth, depthWrite: false })); h.renderOrder = 10 + Math.max(n, trees) * .1 + .03; this.marks.add(h); this.front.push([h, .8]);
      } else if (it.kind === 'area') {
        const t = paintOf(it.type, ft); if (!t || pts.length < 3) return; pts = this.areaLine(it);
        const tri = T.ShapeUtils.triangulateShape(pts.map(p => new T.Vector2(p.x, -p.z)), []), mid = pts.reduce((s, p) => s.add(p), V(0, 0, 0)).multiplyScalar(1 / pts.length);
        const g = new T.BufferGeometry(), P = [], K = [], r = Math.max(...pts.map(p => p.distanceTo(mid))), a = C(t.color), b = C(t.color).lerp(WHITE, .65), c = new T.Color();
        pts.forEach(p => { P.push(p.x, p.y + lift, p.z); (t.grad ? c.lerpColors(a, b, p.distanceTo(mid) / r) : c.copy(a)).toArray(K, K.length); });
        // Gradient areas get a centre vertex when the shape allows a clean fan.
        let idx = tri.flat();
        if (t.grad && star(pts, mid)) { P.push(mid.x, mid.y + lift, mid.z); K.push(a.r, a.g, a.b); idx = pts.flatMap((_, i) => [i, (i + 1) % pts.length, pts.length]); }
        g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(K, 3));
        g.setAttribute('normal', new T.Float32BufferAttribute(P.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setIndex(idx);
        if (t.tex) { // along the longest side, from its first corner
          let s = 0, l = 0; const q = it.pts.map(p => this.toLocal(p)); q.forEach((p, i) => { const d = p.distanceTo(q[(i + 1) % q.length]); if (d > l) { l = d; s = i; } }); const o = q[s], d = q[(s + 1) % q.length].clone().sub(o).divideScalar(l || 1), n = P.length / 3, U = [], F = C(t.tex.fg);
          for (let i = 0; i < n; i++) { const x = P[i * 3] - o.x, z = P[i * 3 + 2] - o.z; U.push(x * d.x + z * d.z, x * d.z - z * d.x); }
          g.setAttribute('aU', new T.Float32BufferAttribute(U, 2)); g.setAttribute('aT', new T.Float32BufferAttribute(Array(n).fill([patternNumber(t.tex.p), t.tex.s]).flat(), 2)); g.setAttribute('aF', new T.Float32BufferAttribute(Array(n).fill([F.r, F.g, F.b]).flat(), 3));
        }
        // Consistent winding (up): DoubleSide lighting flips normals on back faces.
        for (let i = 0; i < idx.length; i += 3) { const [x, y, z] = [0, 1, 2].map(k => idx[i + k] * 3); if ((P[z] - P[x]) * (P[y + 2] - P[x + 2]) - (P[y] - P[x]) * (P[z + 2] - P[x + 2]) < 0) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]]; }
        g.setIndex(idx);
        const over = it.land && this.lands.size, high = lift + .1 + n * .01, body = over ? this.drape(g, high) : g;
        const mesh = new T.Mesh(body, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, transparent: true, opacity: it.a ?? .85, depthWrite: false })); this.flat(this.shaded(mesh.material, t.tex ? s => this.textured(s) : null, t.tex && 'tex')); mesh.receiveShadow = true; mesh.renderOrder = z; mesh.userData.id = it.id; mesh.visible = !it.noFill; this.marks.add(mesh);
        if (it.line && !it.noLine) { const l = this.line(this.marks, pts.flatMap((p, i) => { const q = pts[(i + 1) % pts.length]; return over ? this.drapeLine(p, q, high + .03) : [p.x, p.y + lift, p.z, q.x, q.y + lift, q.z]; }), it.line, it.lw || 1.5, it.dash); this.flat(l.material); l.renderOrder = z + .02; }
      } else if (it.kind === 'shape') {
        const t = paintOf(it.fill, ft) || { color: '#ffffff' }, c = pts[0], fill = { color: t.color, side: T.DoubleSide }, wear = t.tex ? s => this.textured(s) : null; let m, frame, low = 0;
        if (it.stand) { // faces the viewer on a stem, in front of everything, like the icons
          frame = this.facing(); m = new T.MeshBasicMaterial({ ...fill, transparent: true, opacity: it.a ?? 1, depthTest: false, depthWrite: false }); if (wear) { m.onBeforeCompile = wear; m.customProgramCacheKey = () => 'tex'; }
          low = shapeGeometry(it, c, frame).low; const gap = it.stem === false ? 0 : this.pageScale(c) * 4; c.copy(this.raise(c, low + gap, gap, it.noLine ? t.color : it.line, z));
        } else { frame = plane(this.normal(it.n)); c.addScaledVector(frame[2], lift); m = this.flat(this.shaded(new T.MeshLambertMaterial({ ...fill, opacity: it.a ?? .9 }), wear, wear && 'tex')); }
        const { body, lines, flat } = shapeGeometry(it, c, frame); if (wear) { const n = flat.length / 2, F = C(t.tex.fg); body.setAttribute('aU', new T.Float32BufferAttribute(flat, 2)); body.setAttribute('aT', new T.Float32BufferAttribute(Array(n).fill([patternNumber(t.tex.p), t.tex.s]).flat(), 2)); body.setAttribute('aF', new T.Float32BufferAttribute(Array(n).fill([F.r, F.g, F.b]).flat(), 3)); } m.visible = !it.noFill;
        const mesh = new T.Mesh(body, m); mesh.receiveShadow = !it.stand; mesh.renderOrder = z; mesh.userData.id = it.id; this.marks.add(mesh);
        if (!it.noLine) { const l = this.line(this.marks, lines, it.line, it.lw, it.dash); if (it.stand) { l.material.transparent = true; l.material.depthTest = false; } else this.flat(l.material); l.renderOrder = z + .02; }
      } else if (it.kind === 'scatter') {
        const same = JSON.stringify([where, it]); if (faint === undefined && spare.has(same)) { for (const m of spare.get(same)) { m.renderOrder = z; this.marks.add(m); } spare.delete(same); return; }
        for (const m of scatter(it, pts, p => this.groundAt(p))) { if (!list && faint === undefined) m.userData.same = same; m.userData.id = it.id; m.material.transparent = true; m.material.opacity = it.a ?? 1; m.renderOrder = z; this.marks.add(m); }
      } else if (it.kind === 'text') {
        if (!it.text) return; let list;
        if (it.stand) { // faces the viewer on a stem, like the icons
          const k = this.scaleOf(it), h = it.size * k, gap = it.stem === false ? 0 : k * 4, f = this.facing(), c = this.raise(pts[0], h * .7 + gap, gap, it.plate ? it.bg : it.color, z);
          list = lettering(it, c, f, h, T.MeshBasicMaterial, pic); list.forEach(m => { m.material.depthTest = false; });
        } else {
          const n = this.normal(it.n), r = pts[1].clone().sub(pts[0]); r.addScaledVector(n, -r.dot(n)); if (r.lengthSq() < 1e-6) return; r.normalize(); const face = r.clone().cross(n); if (it.up ? face.dot(this.facing()[2]) < 0 : r.dot(this.facing()[0]) < 0) { r.negate(); face.negate(); }
          if (it.up) list = [standing(it, pts[0].lerp(pts[1], .5), ...(it.up && n.dot(this.facing()[1]) < 0 ? [[r.clone().negate(), n.clone().negate(), face], it.size * this.scaleOf(it), true] : [[r, n, face], it.size * this.scaleOf(it)]))]; // a body that stands on the surface: lit, in shadow and hidden like the volumes, and always turned so that it can be read
          else { list = lettering(it, pts[0].lerp(pts[1], .5).addScaledVector(n, lift * 2), [r, n.clone().cross(r), n], it.size * this.scaleOf(it), T.MeshLambertMaterial, pic); list.forEach(m => this.flat(m.material)); }
        }
        list.forEach((m, i) => { m.userData.id = it.id; m.renderOrder = z + i * .01; this.marks.add(m); });
        if (list.frame && it.line && !it.noLine) { const l = this.line(this.marks, list.frame, it.line, it.lw || 1.5, it.dash); if (it.stand) { l.material.transparent = true; l.material.depthTest = false; } else this.flat(l.material); l.renderOrder = z + .02; }
      } else if (it.kind === 'pin') {
        const k = iconColors(it, st.pin === 'solid'), ps = this.scaleOf(it), h = ps * 9, how = { ...k, fill: !it.noFill && k.fill, line: !it.noLine && k.line, letter: it.letter, w: it.lw, dash: it.dash, a: it.a };
        const draw = () => { const c = document.createElement('canvas'); c.width = c.height = 256; drawIcon(c.getContext('2d'), it.icon, how); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return { t }; }, { t } = pic ? pic(JSON.stringify([it.icon, hasPicture(it.icon), how]), draw) : draw();
        const s = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false })), p = pts[0]; s.position.copy(p).add(V(0, h, 0)); s.scale.setScalar(ps * 7.5); s.renderOrder = z; this.marks.add(s);
        const l = this.line(this.marks, [p.x, p.y, p.z, p.x, p.y + h - (it.noFill ? ps * 3.4 : 0), p.z], k.stem, 1.4); l.material.depthTest = false; l.material.transparent = true; l.renderOrder = z - .03;
      }
      if (clip.length) this.marks.children.slice(had).forEach(o => clipped(o, it, clip));
      if (list) { const g = new T.Group(); g.userData = { it, ...own }; g.add(...this.marks.children.slice(had)); this.marks.add(g); }
    };
    pile.forEach((it, n) => { const had = this.marks.children.length; try { make(it, n); if (!list && this.ghostItems && this.ghostItems.has(it.id)) this.marks.children.slice(had).forEach(o => pinken(o, this.ghostItems.get(it.id), it.kind)); } catch (e) { console.warn('skipped', it.kind, it.id, e.message); } }); // one damaged element does not take the picture with it
    for (const l of spare.values()) this.dispose(new T.Group().add(...l));
    if (this.pics.size > 60) for (const [k, q] of this.pics) if (q.round < round - 40) { q.t.dispose(); this.pics.delete(k); }
    this.reset();
  }

  // Sun from the viewer's left, so the two visible sides of a block get different tones.
  sunBearing() { return Math.round((Math.atan2(this.dir.x, -this.dir.z) * 180 / Math.PI + 180 + 42) % 360); }

  areaLine(it) { return outline(it.pts.map(p => this.toLocal(p)), it.pts.map((_, i) => isSharp(it, i)), it.round ?? .7, true); }

  // Everything that belongs to one picture, so a prepared one can be put in place of another.
  bag() { const { base, marks, solid, shift, front, rim, glass, info, m, used, seen, seenCut, before, onStep, style, planes } = this; return { planes, base, marks, solid, shift, front, rim, glass, info, m, used, seen, seenCut, before, onStep, style }; }
  mount(bag) { this.scene.remove(this.base, this.marks); Object.assign(this, bag); this.scene.add(this.base, this.marks); this.reset(); }
  emptyBag() { return { planes: null, base: new T.Group(), marks: new T.Group(), solid: new T.Scene(), shift: [], front: [], rim: null, glass: null, info: null, m: this.m, used: new Set(), seen: [], seenCut: [], before: null, onStep: null, style: this.style }; }
  drop(bag) { this.dispose(bag.base); this.dispose(bag.marks); bag.solid.children.forEach(o => o.material.dispose()); this.dropRim(bag.rim); }

  step(quiet) {
    if (this.quick) { if (!this.stale || !this.cam || !this.rt) return false; this.stale = false; this.n = 0; } else if (this.n >= this.max || !this.cam || !this.rt) return false;
    const quick = this.quick; // on the move in a big model: one pass, with plain light in place of the sky
    this.lighten(quick); const st = this.style, i = this.n + 1; (this.bar = this.bar || { value: 1 }).value = quick ? 2 : hal(Math.ceil(i / 3), 5); if (this.onStep) this.onStep(i);
    // Shares of the light reaching an open roof: sun + sky + flat fill = 1. Cutting the first two gives shadow and ambient occlusion.
    let sunE = st.shadow * .8, skyE = st.ao * .8; const over = Math.max(1, (sunE + skyE) / .93); sunE /= over; skyE /= over;
    // One sun sample for every two sky samples. Each light has its own sequence; sharing one would skip directions.
    const isSun = quick || !skyE || i % 3 === 1, k = !skyE ? i : isSun ? (i + 2) / 3 : i - Math.floor((i + 2) / 3), u = hal(k, 2), w = 2 * Math.PI * hal(k, 3);
    const [el, az] = this.hour || [st.el * Math.PI / 180, st.az * Math.PI / 180], d = V(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
    if (isSun) { // jitter across the disc of the sun
      const a = d.clone().cross(V(0, 1, 0)).normalize(), b = a.clone().cross(d), r = quick ? 0 : st.blur * .16 * Math.sqrt(u); d.addScaledVector(a, r * Math.cos(w)).addScaledVector(b, r * Math.sin(w)).normalize();
    } else { const y = .04 + .96 * u, r = Math.sqrt(1 - y * y); d.set(r * Math.cos(w), y, r * Math.sin(w)); }
    const L = this.sun, asp = this.camData.w / this.camData.h, R = Math.min(this.diag / 2 + 1, Math.max(this.reach, this.unit * 100 * Math.max(1, asp)) * (quick ? 1.5 : 1)), mid = this.m.tris ? V(...[0, 1, 2].map(k => (this.m.min[k] + this.m.max[k]) / 2)) : V(0, 0, 0);
    let center = R < this.diag / 2 ? this.focus : mid; const D = this.diag + R + 10, c = L.shadow.camera, texel = 2 * R / L.shadow.mapSize.x;
    this.gl.shadowMap.autoUpdate = !quick; if (quick) { // the shadows are drawn again only when the picture leaves the part they cover
      const h = this.held; if (h && h.base === this.base && h.st === `${st.el},${st.az}` && Math.abs(h.R / R - 1) < .25 && h.center.distanceTo(center) < R * .25) center = h.center; else { this.held = { base: this.base, st: `${st.el},${st.az}`, R, center: center.clone() }; this.gl.shadowMap.needsUpdate = true; }
    } else this.held = null;
    L.target.position.copy(center); L.position.copy(center).addScaledVector(d, D);
    c.left = c.bottom = -R; c.right = c.top = R; c.near = .1; c.far = D * 2; c.updateProjectionMatrix();
    // Turning the shadow map a little every time averages its pixels away.
    c.up.set(Math.cos(quick ? 0 : i * 2.4), .01, Math.sin(quick ? 0 : i * 2.4)); L.shadow.normalBias = texel * 2.6; L.shadow.bias = -texel * .6 / (D * 2);
    const warm = st.warm || 0, high = Math.sin(el), day = this.hour ? this.hour[3] : 0, sunK = day / Math.max(.3, high) + (1 - day) * Math.min(1 / high, 1.11 / Math.max(.05, Math.cos(el))), lost = (1 - day) * sunE * Math.max(0, 1 - sunK * high) / 2; // a low sun would burn the walls out: it is held back, half of what the flat parts lose comes back from all around
    if (this.base.userData.ground) this.base.userData.ground.color.copy(this.base.userData.ground.userData.bg.value).multiplyScalar(1 / (1 - lost)); // and open ground keeps the colour of the background
    L.color.setRGB(1, 1 - .05 * warm, 1 - .12 * warm); if (!isSun) L.color.setRGB(1 - .06 * warm, 1 - .06 * warm, 1);
    L.intensity = Math.PI * (quick ? sunE * sunK : isSun ? sunE * sunK * (skyE ? 3 : 1) : skyE / .52 * 1.5); this.amb.intensity = Math.PI * (1 - sunE + lost - (quick ? 0 : skyE));
    this.sortGlass(); this.drawRims(quick);
    // Offsets along the line of sight keep the picture unchanged and only move depth.
    const off = (o, k) => { if (this.cam.isPerspectiveCamera) { const s = 1 + k * this.unit / this.focus.distanceTo(this.cam.position); o.scale.setScalar(s); o.position.copy(this.cam.position).multiplyScalar(1 - s); } else o.position.copy(this.dir).multiplyScalar(k * this.unit); };
    this.shift.forEach(([o, k, w]) => off(o, k - (w || 0) * 75 / PAGE)); this.front.forEach(([o, k]) => off(o, -k));
    { const [x, y, z] = this.view || [0, 0, 1]; this.cam.setViewOffset(this.W, this.H, x + (quick ? 0 : hal(i, 5) - .5) / z, y + (quick ? 0 : hal(i, 7) - .5) / z, this.W / z, this.H / z); }
    this.aoU.aoK.value = quick ? 0 : st.face || 0;
    if (quick) for (const [l, t] of this.thin.pairs) { t.position.copy(l.position); t.scale.copy(l.scale); }
    if (quick ? this.marks.children.length : st.face || this.marks.children.length) {
      this.gl.setRenderTarget(this.pre); this.gl.setClearColor(0, 0); this.gl.render(this.solid, this.cam);
    }
    if (st.face && !quick) {
      const q = this.aoMat.uniforms;
      q.dep.value = this.pre.depthTexture; q.nor.value = this.pre.texture; q.P.value = this.cam.projectionMatrix; q.Pi.value = this.cam.projectionMatrixInverse; q.radius.value = st.reach * this.unit; q.seed.value = i; q.rows.value = this.ao.height;
      this.quad.material = this.aoMat; this.gl.setRenderTarget(this.ao); this.quad.render(this.gl);
    }
    if (this.before) this.before();
    this.gl.setRenderTarget(quick ? this.qrt : this.rt); this.gl.render(this.scene, this.cam); this.look2(); this.keepPrograms(); if (quick) { this.n = 0; if (!quiet) this.present(); return true; }
    const b = this.blend.uniforms; b.a.value = this.acc[0].texture; b.b.value = this.rt.texture; b.k.value = 1 / i;
    this.quad.material = this.blend; this.gl.setRenderTarget(this.acc[1]); this.quad.render(this.gl); this.acc.reverse();
    this.n = i; if (!quiet) this.present(); return true;
  }
  // The library throws a shader away with the last thing that used it, and the drawn elements are made anew in every frame of a turn. There are a few dozen, so they stay.
  keepPrograms() { for (const p of this.gl.info.programs) if (!p.kept) { p.kept = true; p.usedTimes++; this.unfair = true; } }
  // While moving in a big model: lines one pixel wide, no outline, and a picture with fewer pixels when that is not enough.
  lighten(on) {
    if (on) {
      if (!this.thin || this.thin.base !== this.base) this.thin = { base: this.base, pairs: this.base.children.filter(l => l.isLineSegments2).map(l => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(l.geometry.attributes.instanceStart.data.array, 3)); g.boundingSphere = EVERYWHERE(); const t = new T.LineSegments(g, new T.LineBasicMaterial({ color: l.material.color })); t.frustumCulled = false; t.visible = false; this.base.add(t); return [l, t]; }) };
      const k = this.scale / Math.max(1, this.gl.getPixelRatio()), w = Math.max(2, Math.round(this.full.x * k)), h = Math.max(2, Math.round(this.full.y * k)); if (!this.qrt) this.qrt = new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType }); else if (this.qrt.width !== w) this.qrt.setSize(w, h);
      this.aoU.aoRes.value.set(w, h);
    } else { if (!this.light) return; this.aoU.aoRes.value.copy(this.full); }
    this.light = on; if (this.thin && this.thin.base === this.base) for (const [l, t] of this.thin.pairs) { l.visible = !on; t.visible = on; t.material.color.copy(l.material.color); } if (this.rim) this.rim.lines.visible = !on;
  }
  // Has the graphics card finished what it was given? Nothing more is sent before, or the mouse would wait behind a queue of pictures.
  ready() {
    const f = this.fence, c = this.gl.getContext(); if (!f) return true; const t = performance.now() - f.t; if (t < 3000 && c.getSyncParameter(f.s, c.SYNC_STATUS) !== c.SIGNALED) return false;
    c.deleteSync(f.s); this.fence = null; if (this.unfair) { this.unfair = false; return true; } // the time went to building, not to drawing
    const k = f.quick ? 'costQuick' : 'cost'; this[k] = this[k] ? this[k] * .6 + t * .4 : t; return true;
  }
  sent() { const c = this.gl.getContext(); if (this.fence) c.deleteSync(this.fence.s); this.fence = { s: c.fenceSync(c.SYNC_GPU_COMMANDS_COMPLETE, 0), t: performance.now(), quick: this.quick }; c.flush(); }
  // The line around picked volumes, drawn by the graphics card: it costs the same for one wall and for a whole tower.
  // `tint`: how strongly the picked faces are laid over with blue. While their own colour is being chosen it goes, and the line stays.
  pickRing(units, tint = 1) {
    const u = this.ringMat.uniforms, dots = units.some(q => q.kind === 'face') ? 1 : 0, again = u.tint.value !== tint || u.dots.value !== dots; u.tint.value = tint; u.dots.value = dots;
    const key = units.map(u => u.k).join('|'); if (this.ring && this.ring.key === key && this.ring.m === this.m) { if (again && this.acc.length) this.present(); return; } if (!this.ring && !units.length) return;
    if (this.ring) { shares(this.ring.mesh.geometry, 'position'); this.ring = null; }
    if (units.length) {
      let n = 0; for (const u of units) n += u.tris.length; const ix = new Uint32Array(n * 3); let i = 0; for (const u of units) for (const t of u.tris) { ix[i++] = t * 3; ix[i++] = t * 3 + 1; ix[i++] = t * 3 + 2; }
      const g = new T.BufferGeometry(); g.boundingSphere = EVERYWHERE(); g.setAttribute('position', this.spots()); g.setIndex(new T.BufferAttribute(ix, 1)); const mesh = new T.Mesh(g, this.ringMask); mesh.frustumCulled = false; const scene = new T.Scene(); scene.add(mesh); this.ring = { key, m: this.m, mesh, scene };
    }
    this.ringOld = true; if (this.style && this.acc.length) this.present();
  }
  // The part of the picture that fills the frame in the film: left, top and how many times larger. Everything measured on the screen follows.
  look2() { if (this.view) { const [x, y, z] = this.view; this.cam.setViewOffset(this.W, this.H, x, y, this.W / z, this.H / z); } else this.cam.clearViewOffset(); this.flatN = null; }
  crop(v) { this.view = v; if (this.cam) this.look2(); }
  present() { // the finished picture, with the edges fading into the page
    this.out.uniforms.a.value = (this.light ? this.qrt : this.acc[0]).texture; this.out.uniforms.fade.value = +this.style.vignette; this.quad.material = this.out; this.gl.setRenderTarget(null); this.quad.render(this.gl);
    if (this.ring) {
      if (this.ringOld) { this.ringOld = false; this.gl.setRenderTarget(this.pre); this.gl.setClearColor(0, 0); this.gl.render(this.solid, this.cam); this.gl.setRenderTarget(this.mask); this.gl.setClearColor(0, 1); this.gl.render(this.ring.scene, this.cam); }
      const q = this.ringMat.uniforms, k = this.gl.getPixelRatio(); q.m.value = this.mask.texture; q.px.value.set(k / this.full.x, k / this.full.y); q.res.value.copy(this.full).divideScalar(k); this.quad.material = this.ringMat; this.gl.setRenderTarget(null); this.gl.autoClear = false; this.quad.render(this.gl); this.gl.autoClear = true;
    }
  }

  aim(x, y) { this.ray.setFromCamera(new T.Vector2(x / this.W * 2 - 1, 1 - y / this.H * 2), this.cam); return this.ray; }
  hit(x, y, through, gone) { // `gone(part)`: not on the screen at this moment of the film
    if (!this.pick) return null;
    for (const h of this.aim(x, y).intersectObject(this.pick)) {
      const tri = Math.floor(this.pick.geometry.index.getX(h.faceIndex * 3) / 3), face = this.m.triFace[tri];
      const mode = this.info[face].mode; if (this.planes && cutOff(this.planes, h.point.x, h.point.y, h.point.z, this.m.faces[face].part)) continue; if (mode === 'h' || (through && mode === 'x') || (gone && gone(this.m.faces[face].part))) continue;
      return { point: h.point, face, part: this.m.faces[face].part, tri };
    }
    return null;
  }
  // ---------- lines, by their number in the line table
  ends2(i) { // both ends on the screen, or null when an end is behind the viewer
    const p = lineTable(this.m).pos, o = i * 6, k = this.flatM || (this.flatM = new T.Matrix4()), e = k.elements, out = [];
    if (this.flatN !== this.cam) { k.multiplyMatrices(this.cam.projectionMatrix, this.cam.matrixWorldInverse); this.flatN = this.cam; }
    for (const j of [o, o + 3]) { const x = p[j], y = p[j + 1], z = p[j + 2], w = e[3] * x + e[7] * y + e[11] * z + e[15]; if (w <= 1e-6) return null; out.push(((e[0] * x + e[4] * y + e[8] * z + e[12]) / w + 1) / 2 * this.W, (1 - (e[1] * x + e[5] * y + e[9] * z + e[13]) / w) / 2 * this.H); }
    return out;
  }
  // Is a point of the line in view, and not behind a volume?
  lineSeen(i, ts = [.5, .15, .85]) {
    const p = lineTable(this.m).pos, o = i * 6, a = V();
    return ts.some(t => { a.set(p[o] + (p[o + 3] - p[o]) * t, p[o + 1] + (p[o + 4] - p[o + 1]) * t, p[o + 2] + (p[o + 5] - p[o + 2]) * t); const [x, y] = this.project(a); if (x < 0 || y < 0 || x > this.W || y > this.H) return false; const h = this.hit(x, y, true); return !h || a.sub(h.point).dot(this.dir) < .05 + this.unit * .3; });
  }
  lineAt(x, y, list, far = 9) {
    const near = []; for (const i of list) { const q = this.ends2(i); if (!q) continue; const [a, b, c, d] = q; if (Math.max(a, c) < x - far || Math.min(a, c) > x + far || Math.max(b, d) < y - far || Math.min(b, d) > y + far) continue; const u = c - a, v = d - b, t = Math.min(1, Math.max(0, ((x - a) * u + (y - b) * v) / (u * u + v * v || 1))), r = Math.hypot(a + u * t - x, b + v * t - y); if (r < far) near.push([r, i, t]); }
    near.sort((a, b) => a[0] - b[0]); const f = near.find(([, i, t]) => this.lineSeen(i, [t, Math.min(.98, t + .02), Math.max(.02, t - .02)])); return f ? f[1] : null;
  }
  // Lines in a box: all of a line inside it, or with `touch` any part of it.
  linesIn(x0, y0, x1, y1, list, touch) {
    const inside = (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
    return list.filter(i => {
      const q = this.ends2(i); if (!q) return false; const [a, b, c, d] = q; if (inside(a, b) && inside(c, d)) return this.lineSeen(i); if (!touch) return false;
      let t0 = 0, t1 = 1; for (const [p, v] of [[a - c, a - x0], [c - a, x1 - a], [b - d, b - y0], [d - b, y1 - b]]) { if (!p) { if (v < 0) return false; } else if (p < 0) t0 = Math.max(t0, v / p); else t1 = Math.min(t1, v / p); }
      return t0 <= t1 && this.lineSeen(i, [(t0 + t1) / 2, t0, t1]);
    });
  }
  // The silhouette of picked triangles on the screen, as one path. For very large ones, their hull.
  unitPath({ tris }) {
    const m = new T.Matrix4().multiplyMatrices(this.cam.projectionMatrix, this.cam.matrixWorldInverse), v = new T.Vector4(), pos = this.m.pos, W = this.W, H = this.H;
    const at = (a, i) => { v.set(a[i], a[i + 1], a[i + 2], 1).applyMatrix4(m); return v.w > 1e-6 ? [Math.round((v.x / v.w + 1) * W * 5) / 10, Math.round((1 - v.y / v.w) * H * 5) / 10] : null; };
    let fill = '';
    if (tris.length > 30000) {
      const p = []; for (const t of tris) for (let k = 0; k < 9; k += 3) { const q = at(pos, t * 9 + k); if (q) p.push(q); }
      p.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const half = l => { const o = []; for (const q of l) { while (o.length > 1) { const [a, b] = o.slice(-2); if ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]) <= 0) o.pop(); else break; } o.push(q); } return o.slice(0, -1); };
      const h = [...half(p), ...half(p.reverse())]; if (h.length) fill = 'M' + h.join('L') + 'Z';
    } else for (const t of tris) {
      const a = at(pos, t * 9), b = at(pos, t * 9 + 3), c = at(pos, t * 9 + 6); if (!a || !b || !c) continue; const s = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      if (Math.abs(s) > .01) fill += s > 0 ? `M${a}L${b}L${c}Z` : `M${a}L${c}L${b}Z`; // one direction, so overlaps do not cancel out
    }
    return fill;
  }
  facing() { return [0, 1, 2].map(k => V().setFromMatrixColumn(this.cam.matrixWorld, k)); }
  // The middle of a standing element that rises `up` on the page above the point p, with a stem as long as `gap`.
  raise(p, up, gap, color, z) {
    const k = Math.max(.25, this.facing()[1].y); if (gap) { const l = this.line(this.marks, [p.x, p.y, p.z, p.x, p.y + gap / k, p.z], color, 1.4); l.material.depthTest = false; l.material.transparent = true; l.renderOrder = z - .03; }
    return p.clone().add(V(0, up / k, 0));
  }
  onSurface(x, y, n, p) { return this.aim(x, y).ray.intersectPlane(new T.Plane().setFromNormalAndCoplanarPoint(this.normal(n), p), V()); }
  normal(n) { return n ? V(n[0], n[2], -n[1]) : V(0, 1, 0); } // stored in the axes of the model
  // The surface under the pointer: its point, its direction towards the viewer, and the turn that lines a shape up with it.
  surface(x, y) {
    const h = this.hit(x, y); if (!h) return null; const [a, b, c] = [0, 1, 2].map(v => V().fromArray(this.m.pos, h.tri * 9 + v * 3)), n = b.sub(a).cross(c.sub(a)).normalize(); if (n.dot(this.ray.ray.direction) > 0) n.negate();
    return { point: h.point, n: [n.x, -n.z, n.y].map(v => Math.round(v * 1e5) / 1e5), rot: n.y > .98 ? this.bearing(h) : 0 };
  }
  bearing(h) {
    const q = [0, 1, 2].map(v => V().fromArray(this.m.pos, h.tri * 9 + v * 3)), e = q.map((p, i) => q[(i + 1) % 3].clone().sub(p)).sort((a, b) => a.length() - b.length())[1]; // the longer leg; the longest is the diagonal
    return Math.hypot(e.x, e.z) < 1e-3 ? 0 : Math.round((Math.atan2(-e.z, e.x) * 180 / Math.PI + 360) % 90 * 10) / 10;
  }
  markAt(x, y, items) { // a near miss still counts: thin arrows and the gaps of dashed ones
    for (const r of [0, 4, 8]) for (let k = 0; k < (r ? 8 : 1); k++) { const id = this.markHit(x + r * Math.cos(k * .785), y + r * Math.sin(k * .785), r ? items.filter(i => i.kind === 'arrow') : items); if (id) return id; }
    return null;
  }
  // Screen rectangle of a drawn element, for telling which ones overlap.
  extent(it) {
    const q = [], add = (p, r = 0) => { const s = this.project(p); q.push([s[0] - r, s[1] - r], [s[0] + r, s[1] + r]); };
    if (it.kind === 'pin') { const p = this.toLocal(it.pts[0]); add(p); add(this.pinTop(it), this.pinReach(it)); }
    else { const v = V(), m = new T.Matrix4(); for (const o of this.marks.children) if (o.userData.id === it.id) { const g = o.geometry; if (o.isInstancedMesh) { g.computeBoundingBox(); const { min, max } = g.boundingBox; for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); add(v.copy(min).applyMatrix4(m)); add(v.copy(max).applyMatrix4(m)); } } else { const p = g.attributes.position; for (let i = 0; i < p.count; i++) add(v.fromBufferAttribute(p, i).applyMatrix4(o.matrix)); } } }
    return [Math.min(...q.map(p => p[0])), Math.min(...q.map(p => p[1])), Math.max(...q.map(p => p[0])), Math.max(...q.map(p => p[1]))];
  }
  overlaps(a, b) { const p = this.extent(a), q = this.extent(b); return p[0] < q[2] && q[0] < p[2] && p[1] < q[3] && q[1] < p[3]; }
  markHit(x, y, items) {
    const found = [], ray = this.aim(x, y), lies = it => it.kind === 'area' || it.kind === 'arrow' || it.kind === 'scatter' || ((it.kind === 'shape' || it.kind === 'text') && !it.stand); let wall; // what a volume hides cannot be clicked through it
    for (const it of items) if (it.kind === 'pin') { const p = this.pinTop(it), s = this.project(p); if (Math.hypot(s[0] - x, s[1] - y) < this.pinReach(it)) found.push(it); }
    for (const h of ray.intersectObjects(this.marks.children.filter(o => o.userData.id))) {
      const it = items.find(i => i.id === h.object.userData.id); if (!it || found.includes(it)) continue;
      if (lies(it)) { if (wall === undefined) { const w = this.hit(x, y, true); wall = w ? w.point.clone().sub(ray.ray.origin).dot(this.dir) : Infinity; } if (h.point.clone().sub(ray.ray.origin).dot(this.dir) > wall + this.unit) continue; }
      found.push(it);
    }
    return found.length ? found.sort((a, b) => b.z - a.z)[0].id : null; // the one on top
  }
  // How high the surface under a point is: the nearest to it, up or down, so that trees stand on a slope and not under it. Small steps are left as they were.
  groundAt(p) {
    if (!this.pick) return p.y; this.ray.set(V(p.x, this.m.max[1] + 1, p.z), V(0, -1, 0)); let y = p.y, far = 8;
    for (const h of this.ray.intersectObject(this.pick)) { const f = this.info && this.info[this.m.triFace[Math.floor(this.pick.geometry.index.getX(h.faceIndex * 3) / 3)]], d = Math.abs(h.point.y - p.y); if (d < far && !(f && f.mode === 'h')) { far = d; y = h.point.y; } }
    return far > .3 ? y : p.y;
  }
  // Parts that are land: many sloped faces that look up, over a place much wider than it is high. `step` is the usual size of a face.
  get lands() {
    const m = this.m; return m.lands || (m.lands = landParts(m));
  }
  // Height of the land at a place in plan, or null where there is none.
  landAt(x, z) {
    if (!this.pick || !this.lands.size) return null; if (!this.heights || this.heights.of !== this.shape) { this.heights = new Map(); this.heights.of = this.shape; }
    const key = Math.round(x * 100) + ' ' + Math.round(z * 100); let y = this.heights.get(key); if (y !== undefined) return y; y = null; this.ray.set(V(x, this.m.max[1] + 1, z), V(0, -1, 0));
    for (const h of this.ray.intersectObject(this.pick)) { const n = this.m.triFace[Math.floor(this.pick.geometry.index.getX(h.faceIndex * 3) / 3)], f = this.info && this.info[n]; if (this.lands.has(this.m.faces[n].part) && !(f && f.mode === 'h') && (y === null || h.point.y > y)) y = h.point.y; }
    if (this.heights.size > 60000) this.heights.clear(); this.heights.set(key, y); return y;
  }
  // Lays a flat drawing on the land: long edges are halved, the same way on both sides of each, and every corner takes the height below it.
  drape(g, up) {
    const names = Object.keys(g.attributes), A = names.map(k => g.attributes[k]), at = names.indexOf('position'), size = A.map(a => a.itemSize), old = g.index, all = []; g.computeBoundingBox();
    const box = g.boundingBox, far = Math.hypot(box.max.x - box.min.x, box.max.z - box.min.z), step = Math.max(Math.min(...[...this.lands.values()].map(l => l.step)) * .6, far / 70), vs = [], seen = new Map();
    for (let i = 0; i < A[0].count; i++) vs.push(A.map((a, k) => Array.from({ length: size[k] }, (_, c) => a.array[i * size[k] + c])));
    const wide = (a, b) => Math.hypot(vs[a][at][0] - vs[b][at][0], vs[a][at][2] - vs[b][at][2]), half = (a, b) => { const key = a < b ? a + ' ' + b : b + ' ' + a; let i = seen.get(key); if (i === undefined) { i = vs.length; seen.set(key, i); vs.push(vs[a].map((v, k) => v.map((n, c) => (n + vs[b][k][c]) / 2))); } return i; };
    const todo = []; for (let i = 0; i < old.count; i += 3) todo.push([old.getX(i), old.getX(i + 1), old.getX(i + 2)]);
    while (todo.length) { const [a, b, c] = todo.pop(), l = [wide(a, b), wide(b, c), wide(c, a)], m = Math.max(...l); if (m <= step) { all.push(a, b, c); continue; } if (m === l[0]) { const h = half(a, b); todo.push([a, h, c], [h, b, c]); } else if (m === l[1]) { const h = half(b, c); todo.push([a, b, h], [a, h, c]); } else { const h = half(c, a); todo.push([a, b, h], [h, b, c]); } }
    for (const v of vs) { const p = v[at], y = this.landAt(p[0], p[2]); if (y !== null) p[1] = y + up; }
    const out = new T.BufferGeometry(); names.forEach((k, i) => out.setAttribute(k, new T.Float32BufferAttribute(vs.flatMap(v => v[i]), size[i]))); out.setIndex(all); if (names.includes('normal')) out.computeVertexNormals(); g.dispose(); return out;
  }
  // The same for a line: extra points along the way.
  drapeLine(p, q, up) {
    const n = Math.max(1, Math.ceil(Math.hypot(q.x - p.x, q.z - p.z) / Math.max(Math.min(...[...this.lands.values()].map(l => l.step)) * .5, .2))), out = []; let a = null;
    for (let i = 0; i <= Math.min(n, 400); i++) { const b = p.clone().lerp(q, i / Math.min(n, 400)), y = this.landAt(b.x, b.z); b.y = y === null ? b.y + up : y + up; if (a) out.push(a.x, a.y, a.z, b.x, b.y, b.z); a = b; } return out;
  }
  // Hidden parts of the model, in pink over the picture: `val` says for each face 1 hidden, 2 chosen. They are not part of the model that is drawn, so nothing is built anew.
  setGhosts(val) {
    if (this.ghosts) { this.scene.remove(this.ghosts); for (const g of this.ghosts.userData.own) shares(g, 'position'); this.ghosts.traverse(o => { if (o.material) o.material.dispose(); if (o.isLineSegments2) o.geometry.dispose(); }); this.ghosts = null; this.reset(); }
    if (!val) return; const m = this.m, G = new T.Group(), of = new Uint8Array(m.parts.length), seen = new Uint8Array(m.parts.length); G.userData.own = [];
    m.faces.forEach((f, i) => { if (val[i]) of[f.part] = Math.max(of[f.part], val[i]); else seen[f.part] = 1; });
    for (const v of [1, 2]) {
      const ix = []; for (let t = 0; t < m.tris; t++) if (val[m.triFace[t]] === v) ix.push(t * 3, t * 3 + 1, t * 3 + 2); if (!ix.length) continue;
      const g = new T.BufferGeometry(); g.boundingSphere = EVERYWHERE(); g.setAttribute('position', this.spots()); g.setIndex(new T.BufferAttribute(new Uint32Array(ix), 1)); G.userData.own.push(g);
      const add = (mat, order) => { const o = new T.Mesh(g, mat); o.frustumCulled = false; o.renderOrder = order; G.add(o); }, side = T.DoubleSide, color = v === 2 ? PINK : PALE;
      add(new T.MeshBasicMaterial({ color, side, transparent: true, opacity: v === 2 ? .3 : .13, depthFunc: T.GreaterDepth, depthWrite: false }), 200); // behind something: still there, faint
      add(new T.MeshBasicMaterial({ side, transparent: true, colorWrite: false }), 201); add(new T.MeshLambertMaterial({ color, side, flatShading: true, transparent: true, opacity: v === 2 ? .92 : .6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), 202);
      const E = []; m.parts.forEach((P, i) => { if (of[i] === v && !seen[i]) for (const e of P.edges) E.push(e); }); if (E.length) { const l = this.line(G, E, v === 2 ? DEEP : PINK, v === 2 ? 2 : 1.1); l.material.transparent = true; l.renderOrder = 203; }
    }
    this.ghosts = G; this.scene.add(G); this.reset();
  }
  hitHidden(x, y) { if (this.pick) for (const h of this.aim(x, y).intersectObject(this.pick)) { const f = this.m.triFace[Math.floor(this.pick.geometry.index.getX(h.faceIndex * 3) / 3)]; if (this.info[f].mode === 'h') return f; } return null; }
  onPlane(x, y, height) { return this.aim(x, y).ray.intersectPlane(new T.Plane(V(0, 1, 0), -height), V()); }
  onVertical(x, y, p) {
    const n = this.dir.clone().setY(0); if (n.lengthSq() < 1e-6) return null;
    const q = this.aim(x, y).ray.intersectPlane(new T.Plane().setFromNormalAndCoplanarPoint(n.normalize(), p), V()); return q ? V(p.x, q.y, p.z) : null;
  }
  snap(h, x, y) {
    let best = null, bd = 9;
    for (let v = 0; v < 3; v++) { const p = V().fromArray(this.m.pos, h.tri * 9 + v * 3), s = this.project(p), d = Math.hypot(s[0] - x, s[1] - y); if (d < bd) { bd = d; best = p; } }
    return best;
  }
  project(p) { const v = p.clone().project(this.cam); return [(v.x + 1) / 2 * this.W, (1 - v.y) / 2 * this.H]; }
}
// Which faces an entry of the painting covers.
export function ringSets(m, keys) {
  const own = keys.map(k => ringOf(m, k)), sets = new Map([['', 0]]), num = new Uint8Array(m.faces.length), on = keys.map(() => new Uint8Array(256));
  m.faces.forEach((f, i) => { let s = ''; own.forEach((has, j) => { if (has(f)) s += j + ','; }); let n = sets.get(s); if (n === undefined) { n = Math.min(255, sets.size); sets.set(s, n); for (const j of s.split(',')) if (j) on[j][n] = 1; } num[i] = n; }); return { num, on };
}
function ringOf(m, k) { if (k.startsWith('f:')) return f => faceKey(m.parts[f.part], f) === k; const on = m.parts.map(P => (P.alias ? P.alias.includes(k) : P.key === k || P.key.startsWith(k + '/'))); return f => on[f.part]; }
// Orders the triangles of a geometry from far to near.
export function farFirst(g, cam, dir) {
  const p = g.attributes.position.array, n = p.length / 9, d = new Float32Array(n); let lo = Infinity, hi = -Infinity; const e = cam.position, near = cam.isPerspectiveCamera;
  for (let i = 0; i < n; i++) { const o = i * 9, x = (p[o] + p[o + 3] + p[o + 6]) / 3 - e.x, y = (p[o + 1] + p[o + 4] + p[o + 7]) / 3 - e.y, z = (p[o + 2] + p[o + 5] + p[o + 8]) / 3 - e.z, v = d[i] = near ? Math.sqrt(x * x + y * y + z * z) : x * dir.x + y * dir.y + z * dir.z; if (v < lo) lo = v; if (v > hi) hi = v; }
  const N = 65535, k = N / (hi - lo || 1), count = new Uint32Array(N + 2), ix = g.index ? g.index.array : new Uint32Array(n * 3); for (let i = 0; i < n; i++) count[(d[i] = N - Math.round((d[i] - lo) * k)) + 1]++; for (let i = 0; i <= N; i++) count[i + 1] += count[i];
  for (let i = 0; i < n; i++) { const j = count[d[i]]++ * 3; ix[j] = i * 3; ix[j + 1] = i * 3 + 1; ix[j + 2] = i * 3 + 2; } if (g.index) g.index.needsUpdate = true; else g.setIndex(new T.BufferAttribute(ix, 1));
}
// `planes`: what is on their far side is not drawn. Signs that float before the model are never cut.
export function clipped(o, it, planes) { if (it.free || it.stand || it.vertical || it.kind === 'pin') return; o.traverse(q => { const m = q.material; if (m && m.clippingPlanes !== planes) { m.clippingPlanes = planes; m.clipShadows = true; m.needsUpdate = true; } }); }
export const CAP_LINE = 1.7, capInk = (c, st) => C(c.color || CUT_COLOR).multiplyScalar(.12).lerp(C(st.edge), .15);
export const faceKey = (P, f) => `f:${P.alias ? '' : P.key}:${f.pid}`;

const star = (pts, c) => { let s = 0; return pts.every((p, i) => { const q = pts[(i + 1) % pts.length], k = Math.sign((p.x - c.x) * (q.z - c.z) - (q.x - c.x) * (p.z - c.z)); if (!s) s = k; return k === s && k !== 0; }); };

function dash(m, kind, film) {
  if (film) { // the same dashes, able to move along; a full arrow gets a light that runs through it
    const u = m.userData.flow = { flow: { value: 0 }, glow: { value: 0 } }, x = '(vD.x-flow)', test = { dashed: `mod(${x},3.2)>2.`, dotted: `length(vec2(mod(${x},1.8)-.9,vD.y))>.5` }[kind];
    m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = 'attribute vec3 ds;varying vec3 vD;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvD=ds;'); s.fragmentShader = 'uniform float flow,glow;varying vec3 vD;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>\n${test ? `if(vD.z<.5&&${test})discard;` : `float gl=mod(${x},8.)/8.;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),glow*.75*smoothstep(.35,.95,gl)*(1.-smoothstep(.95,1.,gl)));`}`); };
    m.customProgramCacheKey = () => 'flow' + kind; return;
  }
  if (kind === 'solid') return;
  const test = kind === 'dashed' ? 'mod(vD.x,3.2)>2.' : 'length(vec2(mod(vD.x,1.8)-.9,vD.y))>.5';
  m.onBeforeCompile = s => {
    s.vertexShader = 'attribute vec3 ds;varying vec3 vD;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvD=ds;');
    s.fragmentShader = 'varying vec3 vD;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>\nif(vD.z<.5&&${test})discard;`);
  };
  m.customProgramCacheKey = () => kind;
}
