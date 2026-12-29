import { OLD } from './old.js';
import * as T from 'three';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { MeshBVH, acceleratedRaycast } from 'three-mesh-bvh';
import { stack } from './order.js';
import { paintOf } from './state.js';
import { PATTERN, TEXTURES, patternNumber, surfaceFrames, placeOn } from './textures.js';
import { lineTable, cutSets, owner } from './lines.js';
import { heightKey, heights, deform } from './heights.js';
import { layerTest, isHidden } from './layers.js';
import { arrowGeometry, isSharp, outline, drawIcon, iconColors, shapeGeometry, plane, lettering, scatter } from './shapes.js';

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
// Outline of the volumes, read from the depth and direction of the surfaces: a line wherever one surface stands in front
// of another, and in every inward fold - a wall meeting the ground or a lower roof. Outward corners of a volume and
// surfaces that continue each other get none. The alpha of `nor` tells ground plane (.7) from model (1) and nothing (0).
const LINE_SHADER = `uniform sampler2D dep,nor,cut;uniform mat4 P,Pi;uniform vec2 res;uniform float r,seed,wob,cell,cuts;uniform vec3 color;
vec3 un(vec3 c){vec4 q=Pi*vec4(c*2.-1.,1.);return q.xyz/q.w;}
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float soft(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y)-.5;}
float over(vec2 u,vec3 n,vec3 p){vec3 a=un(vec3(u,0.)),b=un(vec3(u,1.))-a;float k=dot(n,b);return k>-1e-5*length(b)?-1e6:-(a+b*(dot(n,p-a)/k)).z;}
// The point of a pixel, with the depth offset of its polygon (1 slope, ground plane 3) taken back.
vec3 at(vec2 u,vec3 n,float id){vec3 p=un(vec3(u,texture2D(dep,u).r));bool persp=P[2][3]<-.5;float w=2./(P[1][1]*res.y)*(persp?-p.z:1.),k=max(.02,abs(dot(n,persp?normalize(p):vec3(0.,0.,1.)))),d=w*max(abs(n.x),abs(n.y))/k*(id<.85?3.:1.);
  return persp?p*(1.-min(.5,d/-p.z)):p+vec3(0.,0.,d);}
void main(){
  vec2 px=gl_FragCoord.xy;if(wob>0.)px+=wob*(vec2(soft(px/cell),soft(px/cell+37.))+.22*vec2(soft(px/cell*2.7+11.),soft(px/cell*2.7+71.)));
  vec2 u=(floor(px)+.5)/res;if(cuts>.5&&texture2D(cut,u).r>.5)discard;vec4 N=texture2D(nor,u);vec3 n=normalize(N.rgb*2.-1.),p=at(u,n,N.a);bool persp=P[2][3]<-.5;float hit=0.;
  for(int i=0;i<24;i++){
    float a=(float(i)+seed)*(i<16?.3927:.7854),q=i<16?r:r*.5;vec2 v=(floor(u*res+vec2(cos(a),sin(a))*q)+.5)/res;if(v.x<0.||v.y<0.||v.x>1.||v.y>1.)continue;
    vec4 M=texture2D(nor,v);if(N.a+M.a<1.45&&abs(N.a-M.a)<.8)continue; // nothing and ground plane only
    if(N.a<.5||M.a<.5){if(max(N.a,M.a)>.85)hit=1.;continue;}
    vec3 m=normalize(M.rgb*2.-1.),s=at(v,m,M.a);float eps=2.*r/(P[1][1]*res.y)*(persp?-max(p.z,s.z):1.)*.6+.04;if(dot(n,m)>.95)eps=max(eps,.6); // a kerb is not a volume
    if(over(u,m,s)+p.z>eps||-s.z-over(v,n,p)<-eps)hit=1.;
  }
  if(hit<.5)discard;gl_FragColor=vec4(color,1.);
}`;
const hal = (i, b) => { let f = 1, r = 0; while (i) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
export const SAMPLES = 192;

// Half the faces of a real model look away from the sun: ground drawn flat in SketchUp looks down. Moving the point that asks for
// shade along such a normal would bury it, and the whole ground would lie in its own shadow. So it always moves towards the light.
{ const a = 'shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias', c = T.ShaderChunk; if (!c.shadowmap_vertex.includes(a)) throw new Error('shadow shader');
  c.shadowmap_vertex = c.shadowmap_vertex.replace(a, a + ' * ( dot( shadowWorldNormal, vec3( directionalShadowMatrix[ i ][ 0 ].z, directionalShadowMatrix[ i ][ 1 ].z, directionalShadowMatrix[ i ][ 2 ].z ) ) > 0. ? - 1. : 1. )'); }

export class Renderer {
  constructor(canvas) {
    this.cv = canvas;
    this.gl = new T.WebGLRenderer({ canvas, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    this.gl.shadowMap.enabled = true; this.gl.shadowMap.type = OLD ? T.BasicShadowMap : T.PCFShadowMap; // comparing inside the texture unit gave no light at all in Chromium 64; the many samples soften the edges just the same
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
    this.quad = new FullScreenQuad(this.blend); this.acc = []; this.cost = 0; this.scale = 1; this.ring = null;
    this.ringMat = new T.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, vertexShader: vs, uniforms: { m: { value: null }, px: { value: new T.Vector2() } }, fragmentShader: 'varying vec2 v;uniform sampler2D m;uniform vec2 px;void main(){if(texture2D(m,v).r>.5)discard;float a=0.;for(int i=0;i<16;i++){float t=float(i)*.3927;a+=texture2D(m,v+vec2(cos(t),sin(t))*px*(i/2*2==i?2.4:1.4)).r;}if(a<.5)discard;gl_FragColor=vec4(.043,.518,.769,min(1.,a*.3));}'.replace('i/2*2==i', 'mod(float(i),2.)<.5') });
  }
  dispose(g) { g.traverse(o => { if (o.isInstancedMesh) o.dispose(); if (!o.isSprite && o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); g.clear(); }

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
    this.m0 = this.m = m; this.posed = ''; this.setPick(); this.diag0 = this.diag;
  }
  setPick() {
    const m = this.m, g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(m.pos, 3));
    this.pick = null;
    if (m.tris) { g.boundsTree = new MeshBVH(g); this.pick = new T.Mesh(g, new T.MeshBasicMaterial({ side: T.DoubleSide })); this.pick.raycast = acceleratedRaycast; }
    this.diag = m.tris ? Math.hypot(m.max[0] - m.min[0], m.max[1] - m.min[1], m.max[2] - m.min[2]) : 100;
  }
  // The model with the heights of a view. The camera keeps going by the model as built.
  pose(paint) { const k = heightKey(paint); if (k === this.posed) return; this.posed = k; this.m = k ? deform(this.m0, heights(this.m0, paint)) : this.m0; this.setPick(); }
  setCamera(c) {
    this.camData = c;
    const I = .0254, o = this.m.origin, w = p => V(p[0] * I - o[0], p[2] * I - o[2], -(p[1] * I - o[1]));
    const eye = w(c.eye), tg = w(c.target), up = V(c.up[0], c.up[2], -c.up[1]), asp = c.w / c.h, dir = tg.clone().sub(eye).normalize();
    const mid = this.m0.tris ? V(...[0, 1, 2].map(k => (this.m0.min[k] + this.m0.max[k]) / 2)) : V(0, 0, 0);
    if (c.persp) {
      const far = eye.distanceTo(mid) + this.diag0 * 2 + 10;
      this.cam = new T.PerspectiveCamera(c.fov, asp, Math.max(.1, far / 20000), far);
      this.cam.position.copy(eye);
    } else {
      const h = c.height * I / 2, back = this.diag0 * 1.5 + 10;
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
  // unit = 1% of the picture height, in metres; widths and icons follow the page, not the site.
  resize(w, h, ratio) {
    this.W = Math.max(2, Math.round(w)); this.H = Math.max(2, Math.round(h));
    this.gl.setPixelRatio(ratio); this.gl.setSize(this.W, this.H, false);
    const s = this.gl.getDrawingBufferSize(new T.Vector2()), o = { type: T.HalfFloatType };
    [this.rt, this.pre, this.cutRT, this.ao, ...this.acc].forEach(x => x && x.dispose());
    this.pre = new T.WebGLRenderTarget(s.x, s.y, { ...o, minFilter: T.NearestFilter, magFilter: T.NearestFilter, depthTexture: new T.DepthTexture(s.x, s.y, T.UnsignedIntType) }); this.solidU.solidMap.value = this.pre.depthTexture;
    this.cutRT = new T.WebGLRenderTarget(s.x, s.y, { minFilter: T.NearestFilter, magFilter: T.NearestFilter, depthTexture: this.pre.depthTexture }); // where a removed line was: no outline there
    this.ao = new T.WebGLRenderTarget(s.x, s.y, { minFilter: T.NearestFilter, magFilter: T.NearestFilter, depthBuffer: false }); this.aoU.aoMap.value = this.ao.texture; this.aoU.aoRes.value.copy(s);
    this.rt = new T.WebGLRenderTarget(s.x, s.y, o); this.acc = [0, 1].map(() => new T.WebGLRenderTarget(s.x, s.y, { ...o, depthBuffer: false }));
    if (this.mask) this.mask.dispose(); this.mask = new T.WebGLRenderTarget(s.x, s.y, { depthBuffer: false }); if (this.qrt) this.qrt.dispose(); this.qrt = null; this.full = s;
    this.reset();
  }
  reset() { this.n = 0; this.stale = true; this.ringOld = true; }
  // Another light on the same model: nothing to build.
  relight(state) { this.style = state.style; this.reset(); }

  look(part, face, paint) {
    const P = this.m.parts[part]; let r = {};
    const add = k => { const v = paint[k]; if (v) r = { ...r, ...v }; };
    if (P.alias) P.alias.forEach(add);
    else P.key.split('/').reduce((a, s) => { const k = a ? a + '/' + s : s; add(k); return k; }, '');
    if (face !== null) add(faceKey(P, this.m.faces[face]));
    return r;
  }
  // What each face looks like in a view. `used` collects the types that show, for the legend.
  faceInfo(state, sc, used = this.used) {
    const m = this.m, st = state.style, types = Object.fromEntries(state.fillTypes.map(t => [t.id, t])), off = layerTest(m, sc.hide), base = C(st.base);
    const faced = new Set(Object.keys(sc.paint).filter(k => k.startsWith('f:')).map(k => k.slice(2, k.lastIndexOf(':')))), own = m.parts.map(P => faced.has(P.alias ? '' : P.key)), whole = [], found = new Map(), paintFor = k => { let v = found.get(k); if (v === undefined) found.set(k, v = (t => t ? { t, c: C(t.color) } : null)(paintOf(k, types))); return v; };
    return m.faces.map((f, i) => {
      const L = own[f.part] ? this.look(f.part, i, sc.paint) : whole[f.part] || (whole[f.part] = this.look(f.part, null, sc.paint)), T0 = L.t ? paintFor(L.t) : null, t = T0 && T0.t;
      const mode = off(m.parts[f.part], f.layer) ? 'h' : L.m || ''; if (mode !== 'h' && L.t) used.add(L.t);
      return { mode, top: t ? T0.c : st.materials && f.color >= 0 ? new T.Color(f.color) : base, grad: t && t.grad, tex: t && t.tex };
    });
  }
  buildBase(state) {
    this.pose(state.schemes[state.cur].paint);
    const { m } = this, st = state.style, paint = state.schemes[state.cur].paint, off = layerTest(m, state.schemes[state.cur].hide); this.used = new Set();
    const parted = m.parts.map((_, i) => this.look(i, null, paint).m || ''), info = this.faceInfo(state, state.schemes[state.cur]), tex = info.some(q => q.tex && q.mode !== 'h');
    // When only colours changed, only they are written again: in a big model that is the difference between at once and half a second.
    const want = JSON.stringify([st.edge, st.edgeW, st.sil, st.ground, st.groundOn, state.cut, state.schemes[state.cur].hide]), was = this.built;
    if (was && was.base === this.base && was.m === m && was.want === want && !st.sketch && !was.sketch && !tex && !was.tex && was.parted.every((v, i) => v === parted[i]) && was.info.every((q, i) => q.mode === info[i].mode)) { this.recolour(info, C(st.base).lerp(WHITE, .3)); this.info = was.info = info; this.style = st; this.reset(); return; }
    this.dispose(this.base); this.solid.children.forEach(o => o.material.dispose()); this.solid.clear(); this.shift = []; if (this.cutScene) this.dispose(this.cutScene); this.cutScene = null; const table = lineTable(m), cuts = cutSets(state.cut), gone = []; this.seen = []; this.seenCut = []; // numbers of the lines that are drawn, and of the removed ones that would be
    const base = C(st.base), place = new Int32Array(m.tris), made = [];
    this.info = info;
    const size = [0, 0]; for (let i = 0; i < m.tris; i++) { const k = info[m.triFace[i]].mode; if (k !== 'h') size[k === 'x' ? 1 : 0]++; }
    const frames = tex && surfaceFrames(m), uv = [0, 0], fgs = new Map(), ink = c => { let v = fgs.get(c); if (!v) fgs.set(c, v = C(c)); return v; };
    const buf = size.map(s => ({ p: new Float32Array(s * 9), c: new Float32Array(s * 9), n: new Float32Array(s * 9), i: 0, ...(tex ? { u: new Float32Array(s * 6), t: new Float32Array(s * 6).fill(-1), f: new Float32Array(s * 9) } : {}) }));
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
        col.toArray(B.c, B.i); B.i += 3;
      }
    }
    buf.forEach((B, x) => {
      if (!B.i) return;
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(B.p, 3)); g.setAttribute('color', made[x] = new T.BufferAttribute(B.c, 3)); g.setAttribute('normal', new T.BufferAttribute(B.n, 3)); if (tex) { g.setAttribute('aU', new T.BufferAttribute(B.u, 2)); g.setAttribute('aT', new T.BufferAttribute(B.t, 2)); g.setAttribute('aF', new T.BufferAttribute(B.f, 3)); }
      const mesh = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, shadowSide: T.DoubleSide, transparent: !!x, opacity: x ? .22 : 1, depthWrite: !x, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
      mesh.castShadow = !x; mesh.receiveShadow = true; mesh.renderOrder = x ? 8 : 0; this.base.add(mesh);
      if (x && tex) { mesh.material.onBeforeCompile = s => this.textured(s); mesh.material.customProgramCacheKey = () => 'tex'; }
      if (!x) { this.shaded(mesh.material, tex ? s => this.textured(s) : null, tex && 'tex'); this.solid.add(new T.Mesh(g, new T.MeshNormalMaterial({ side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }))); }
    });
    const E = [[], []]; m.parts.forEach((P, i) => { const k = this.look(i, null, paint).m; if (k === 'h') return; const t = E[k === 'x' ? 1 : 0], own = P.edgeLayers; if (!own && off(P)) return; const cut = cuts[owner(P)]; for (let e = 0; e < P.edges.length; e += 6) if (!own || !off(P, own[e / 6])) { if (cut && cut.has(P.edgeIds[e / 6])) { this.seenCut.push(P.e0 + e / 6); continue; } this.seen.push(P.e0 + e / 6); for (let v = 0; v < 6; v++) t.push(P.edges[e + v]); } });
    if (st.sketch > 0) {
      // By hand: a loose main stroke that runs past the corners, and a lighter one drawn over it.
      const [a, b] = this.sketch(E[0], st.sketch), near = -.35 * st.sketch; E[0] = a; E[1] = this.sketch(E[1], st.sketch)[0];
      if (st.edgeW > 0) { if (a.length) this.shift.push([this.line(this.base, a, st.edge, st.edgeW), near]); if (b.length) this.shift.push([this.line(this.base, b, C(st.edge).lerp(WHITE, .3), Math.max(.4, st.edgeW * .6)), near]); }
    } else if (st.edgeW > 0 && E[0].length) this.shift.push([this.line(this.base, E[0], st.edge, st.edgeW), 0, st.edgeW]); // drawn a hair forward: in a fold both surfaces would bury half of it
    if (st.edgeW > 0 && E[1].length) this.line(this.base, E[1], C(st.edge).lerp(WHITE, .45), Math.max(.6, st.edgeW * .7));
    this.outlineOf(st, table, gone); this.groundOf(st);
    this.scene.background.set(st.groundOn ? st.ground : '#ffffff');
    this.style = st; this.built = { base: this.base, m, want, parted, info, tex, sketch: st.sketch, place, made, low: low.clone() }; this.reset();
  }
  recolour(info, low) {
    const { m, info: was, place, made, low: old } = this.built, col = new T.Color(), all = !low.equals(old), changed = info.map((q, i) => q.mode !== 'h' && (!q.top.equals(was[i].top) || !!q.grad !== !!was[i].grad || (all && !!q.grad)));
    for (let i = 0; i < m.tris; i++) {
      const k = m.triFace[i]; if (!changed[k]) continue; const q = info[k], B = made[q.mode === 'x' ? 1 : 0], P = m.parts[m.faces[k].part], tall = P.y1 - P.y0; B.needsUpdate = true;
      for (let v = 0; v < 3; v++) { col.copy(q.top); if (q.grad && tall > .3) col.lerpColors(low, q.top, (m.pos[i * 9 + v * 3 + 1] - P.y0) / tall); col.toArray(B.array, place[i] + v * 3); }
    }
    this.built.low = low.clone();
  }
  outlineOf(st, table, gone) {
    const m = this.m; this.goneOf = [];
    this.edgeU = null;
    if (st.sil > 0 && m.tris) {
      this.edgeU = { dep: this.solidU.solidMap, nor: { value: null }, P: { value: null }, Pi: { value: null }, res: this.aoU.aoRes, cut: { value: null }, cuts: { value: 0 }, r: { value: 1 }, seed: { value: 0 }, wob: { value: 0 }, cell: { value: 1 }, color: { value: C(st.edge) } };
      const q = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: LINE_SHADER, uniforms: this.edgeU, transparent: true, depthTest: false, depthWrite: false })); q.frustumCulled = false; q.renderOrder = 5; q.name = 'outline'; this.base.add(q);
      if (this.seenCut.length) { // a removed line takes its outline along; it stops short of the lines that stay, so they keep theirs
        const at = i => `${Math.round(table.pos[i] * 1000)},${Math.round(table.pos[i + 1] * 1000)},${Math.round(table.pos[i + 2] * 1000)}`, wants = new Set(this.seenCut.flatMap(i => [at(i * 6), at(i * 6 + 3)])), kept = new Set();
        for (const i of this.seen) for (const k of [at(i * 6), at(i * 6 + 3)]) if (wants.has(k)) kept.add(k);
        const w = st.sil + 1.5, r = w / 2 * this.unit * 100 / this.H; for (const i of this.seenCut) {
          const a = V().fromArray(table.pos, i * 6), b = V().fromArray(table.pos, i * 6 + 3), d = b.clone().sub(a), l = d.length(), ka = kept.has(at(i * 6)) ? r : 0, kb = kept.has(at(i * 6 + 3)) ? r : 0; if (l <= ka + kb) continue; d.divideScalar(l); a.addScaledVector(d, ka); b.addScaledVector(d, -kb); gone.push(a.x, a.y, a.z, b.x, b.y, b.z); this.goneOf.push(table.part[i]);
        }
        if (gone.length) { this.cutScene = new T.Scene(); const l = this.line(this.cutScene, gone, '#ffffff', w); l.material.depthWrite = false; this.shift.push([l, 0, w]); }
      }
    }
  }
  groundOf(st) {
    const m = this.m;
    if (st.groundOn && m.tris) {
      const r = Math.max(this.diag * 3, 200), g = new T.PlaneGeometry(r * 2, r * 2); g.rotateX(-Math.PI / 2); g.translate(0, m.min[1] - Math.max(.03, this.diag * 2e-4), 0);
      const near = Math.max(this.diag * .9, 1), gm = new T.MeshLambertMaterial({ color: st.ground, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 3 }); // always behind the model's own ground faces
      // The lit ground melts into the flat background, so a perspective view shows no horizon line.
      this.shaded(gm, s => {
        s.uniforms.bg = { value: C(st.ground) }; s.uniforms.fadeR = { value: new T.Vector2(near, near * 3) };
        s.vertexShader = 'varying vec2 gP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ngP=position.xz;');
        s.fragmentShader = 'varying vec2 gP;uniform vec3 bg;uniform vec2 fadeR;\n' + s.fragmentShader.replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,bg,smoothstep(fadeR.x,fadeR.y,length(gP)));');
      });
      const p = new T.Mesh(g, gm); p.receiveShadow = true; this.base.add(p); this.solid.add(new T.Mesh(g, new T.MeshNormalMaterial({ transparent: true, opacity: .7, blending: T.NoBlending, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 3 })));
    }
  }
  // Bends straight edges in the plane of the picture. Repeatable, so the strokes hold still between updates.
  sketch(E, k, past = 1) {
    const out = [[], []], u = this.unit * k, x = V().setFromMatrixColumn(this.cam.matrixWorld, 0), y = V().setFromMatrixColumn(this.cam.matrixWorld, 1), a = V(), b = V(), t = V(), s = V(), p = V(), q = V();
    const heavy = E.length / 6 > 60000, strokes = heavy ? 1 : 2; let h = 1; const r = () => { h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x9e3779b9 | 0; return (h >>> 0) / 4294967296 * 2 - 1; };
    for (let i = 0; i < E.length; i += 6) {
      a.fromArray(E, i); b.fromArray(E, i + 3); t.copy(b).sub(a); const len = t.length(), tx = t.dot(x), ty = t.dot(y), on = Math.hypot(tx, ty); if (len < 1e-6) continue;
      if (on < len * .02) { for (let n = 0; n < strokes; n++) out[n].push(a.x, a.y, a.z, b.x, b.y, b.z); continue; } // seen end-on
      h = Math.imul(Math.round((a.x + b.x) * 50), 73856093) ^ Math.imul(Math.round((a.y + b.y) * 50), 19349663) ^ Math.imul(Math.round((a.z + b.z) * 50), 83492791) || 1; r();
      s.copy(x).multiplyScalar(-ty / on).addScaledVector(y, tx / on); t.multiplyScalar(1 / len);
      const amp = Math.min(u * .32, len * .05), over = Math.min(u * 1.1, len * .1) * past, steps = heavy ? 2 : Math.min(8, Math.max(3, Math.ceil(on / this.unit / 2.5)));
      for (let n = 0; n < strokes; n++) {
        const from = -over * (.5 + .5 * r()), to = len + over * (.5 + .5 * r()), d0 = r() * amp, d1 = r() * amp, bow = r() * amp * .8, w = r() * 3, f = 2 + r();
        for (let j = 0; j <= steps; j++) { const v = j / steps; q.copy(a).addScaledVector(t, from + (to - from) * v).addScaledVector(s, d0 + (d1 - d0) * v + bow * Math.sin(Math.PI * v) + amp * .35 * Math.sin(w + v * f * 6)); if (j) out[n].push(p.x, p.y, p.z, q.x, q.y, q.z); p.copy(q); }
      }
    }
    return out;
  }
  line(g, p, color, w) {
    const q = new LineSegmentsGeometry(); q.setPositions(p);
    const l = new LineSegments2(q, new LineMaterial({ color, linewidth: w })); l.frustumCulled = false; g.add(l); return l;
  }
  // 1% of the picture height at the depth of p, so icons keep one size in perspective.
  pageScale(p) { const f = this.focus, c = this.cam; return c.isPerspectiveCamera ? this.unit * Math.max(.02, p.clone().sub(c.position).dot(this.dir) / f.clone().sub(c.position).dot(this.dir)) : this.unit; }
  toModel(v) { const o = this.m.origin; return [v.x + o[0], o[1] - v.z, v.y + o[2]]; }
  toLocal(p) { const o = this.m.origin; return V(p[0] - o[0], p[2] - o[2], -(p[1] - o[1])); }
  toWorld(v) { const o = this.m.origin; return [v.x + o[0], -v.z + o[1], v.y + o[2]]; }

  // `list`: the elements to build instead of those of the view; each then gets a group of its own, ready to move.
  buildMarks(state, list) {
    this.dispose(this.marks); this.front = [];
    const st = state.style, u = this.unit, lift = u * .06, hide = state.schemes[state.cur].hide;
    const at = Object.fromEntries(state.arrowTypes.map(t => [t.id, t])), ft = Object.fromEntries(state.fillTypes.map(t => [t.id, t]));
    const pile = stack(list || state.schemes[state.cur].items), trees = pile.map(i => i.kind).lastIndexOf('scatter');
    pile.forEach((it, n) => {
      if (!list && isHidden(it, hide)) return;
      const z = 10 + n * .1, had = this.marks.children.length, own = {};
      let pts = it.pts.map(p => this.toLocal(p));
      if (it.kind === 'arrow') {
        const t = at[it.type]; if (!t || pts.length < 2) return;
        const w = t.width * u, up = it.vertical ? 0 : lift * (2 + n * .05), a = C(t.color).lerp(WHITE, st.fade * (t.heads === 2 || t.dash !== 'solid' ? .5 : 1)), o = { pts: outline(pts, pts.map((_, i) => isSharp(it, i)), it.round ?? .7), w, heads: t.heads, from: a, to: C(t.color), flat: it.vertical ? this.dir.clone().cross(V(0, 1, 0)).normalize() : null, lift: up };
        const mat = x => { const m = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, ...x }); dash(m, t.dash, !!list); return m; };
        const g = arrowGeometry(o); if (!g) return;
        if (st.halo && t.dash === 'solid') { const h = new T.Mesh(arrowGeometry({ ...o, grow: u * .3, from: WHITE, to: WHITE }), this.flat(new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }))); h.renderOrder = z - .03; this.marks.add(h); }
        own.grow = p => { // only the first part of the way
          const all = o.pts, L = []; let d = 0; for (let i = 1; i < all.length; i++) d += all[i].distanceTo(all[i - 1]); d *= p; for (let i = 0; i < all.length; i++) { const s = i ? all[i].distanceTo(all[i - 1]) : 0; if (i && s >= d) { L.push(all[i - 1].clone().lerp(all[i], s ? d / s : 1)); break; } L.push(all[i]); d -= s; }
          return x => arrowGeometry({ ...o, ...x, pts: p < 1 ? L : all });
        }; own.halo = { grow: u * .3, from: WHITE, to: WHITE };
        const mesh = new T.Mesh(g, this.flat(mat({}))); mesh.renderOrder = z; mesh.userData.id = it.id; this.marks.add(mesh);
        // Hidden stretch: same dash pattern, just paler, so a dash always means the type.
        const h = new T.Mesh(g, mat({ transparent: true, opacity: .3, depthFunc: T.GreaterDepth, depthWrite: false })); h.renderOrder = 10 + Math.max(n, trees) * .1 + .03; this.marks.add(h); this.front.push([h, .8]);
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
        const mesh = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, transparent: true, opacity: .85, depthWrite: false })); this.flat(this.shaded(mesh.material, t.tex ? s => this.textured(s) : null, t.tex && 'tex')); mesh.receiveShadow = true; mesh.renderOrder = z; mesh.userData.id = it.id; this.marks.add(mesh);
      } else if (it.kind === 'shape') {
        const c = pts[0], fill = { color: it.fill, side: T.DoubleSide }; let m, frame, low = 0;
        if (it.stand) { // faces the viewer on a stem, in front of everything, like the icons
          frame = this.facing(); m = new T.MeshBasicMaterial({ ...fill, transparent: true, depthTest: false, depthWrite: false });
          low = shapeGeometry(it, c, frame).low; const gap = it.stem === false ? 0 : this.pageScale(c) * 4; c.copy(this.raise(c, low + gap, gap, it.noLine ? it.fill : it.line, z));
        } else { frame = plane(this.normal(it.n)); c.addScaledVector(frame[2], lift); m = this.flat(this.shaded(new T.MeshLambertMaterial({ ...fill, opacity: .9 }))); }
        const { body, lines } = shapeGeometry(it, c, frame); m.visible = !it.noFill;
        const mesh = new T.Mesh(body, m); mesh.receiveShadow = !it.stand; mesh.renderOrder = z; mesh.userData.id = it.id; this.marks.add(mesh);
        if (!it.noLine) { const l = this.line(this.marks, lines, it.line, it.lw); if (it.stand) { l.material.transparent = true; l.material.depthTest = false; } else this.flat(l.material); l.renderOrder = z + .02; }
      } else if (it.kind === 'scatter') {
        for (const m of scatter(it, pts)) { m.userData.id = it.id; m.material.transparent = true; m.renderOrder = z; this.marks.add(m); }
      } else if (it.kind === 'text') {
        if (!it.text) return; let list;
        if (it.stand) { // faces the viewer on a stem, like the icons
          const k = this.pageScale(pts[0]), h = it.size * k, gap = it.stem === false ? 0 : k * 4, f = this.facing(), c = this.raise(pts[0], h * .7 + gap, gap, it.plate ? it.bg : it.color, z);
          list = lettering(it, c, f, h, T.MeshBasicMaterial); list.forEach(m => { m.material.depthTest = false; });
        } else {
          const n = this.normal(it.n), r = pts[1].clone().sub(pts[0]); r.addScaledVector(n, -r.dot(n)); if (r.lengthSq() < 1e-6) return; r.normalize(); if (r.dot(this.facing()[0]) < 0) r.negate();
          list = lettering(it, pts[0].lerp(pts[1], .5).addScaledVector(n, lift * 2), [r, n.clone().cross(r), n], it.size * u, T.MeshLambertMaterial); list.forEach(m => this.flat(m.material));
        }
        list.forEach((m, i) => { m.userData.id = it.id; m.renderOrder = z + i * .01; this.marks.add(m); });
      } else if (it.kind === 'pin') {
        const k = iconColors(it, st.pin === 'solid'), ps = this.pageScale(pts[0]), h = ps * 9, c = document.createElement('canvas'); c.width = c.height = 256; drawIcon(c.getContext('2d'), it.icon, { ...k, fill: !it.noFill && k.fill, line: !it.noLine && k.line, letter: it.letter });
        const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace;
        const s = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false })), p = pts[0]; s.position.copy(p).add(V(0, h, 0)); s.scale.setScalar(ps * 7.5); s.renderOrder = z; this.marks.add(s);
        const l = this.line(this.marks, [p.x, p.y, p.z, p.x, p.y + h - (it.noFill ? ps * 3.4 : 0), p.z], k.stem, 1.4); l.material.depthTest = false; l.material.transparent = true; l.renderOrder = z - .03;
      }
      if (list) { const g = new T.Group(); g.userData = { it, ...own }; g.add(...this.marks.children.slice(had)); this.marks.add(g); }
    });
    this.reset();
  }

  // Sun from the viewer's left, so the two visible sides of a block get different tones.
  sunBearing() { return Math.round((Math.atan2(this.dir.x, -this.dir.z) * 180 / Math.PI + 180 + 42) % 360); }

  areaLine(it) { return outline(it.pts.map(p => this.toLocal(p)), it.pts.map((_, i) => isSharp(it, i)), it.round ?? .7, true); }

  // Everything that belongs to one picture, so a prepared one can be put in place of another.
  bag() { const { base, marks, solid, shift, front, edgeU, cutScene, info, m, used, seen, seenCut, before, onStep, style } = this; return { base, marks, solid, shift, front, edgeU, cutScene, info, m, used, seen, seenCut, before, onStep, style }; }
  mount(bag) { this.scene.remove(this.base, this.marks); Object.assign(this, bag); this.scene.add(this.base, this.marks); this.reset(); }
  emptyBag() { return { base: new T.Group(), marks: new T.Group(), solid: new T.Scene(), shift: [], front: [], edgeU: null, cutScene: null, info: null, m: this.m, used: new Set(), seen: [], seenCut: [], before: null, onStep: null, style: this.style }; }
  drop(bag) { this.dispose(bag.base); this.dispose(bag.marks); bag.solid.children.forEach(o => o.material.dispose()); if (bag.cutScene) this.dispose(bag.cutScene); }

  step(quiet) {
    if (this.quick) { if (!this.stale || !this.cam || !this.rt) return false; this.stale = false; this.n = 0; } else if (this.n >= this.max || !this.cam || !this.rt) return false;
    const quick = this.quick; // on the move in a big model: one pass, with plain light in place of the sky
    this.lighten(quick); const st = this.style, i = this.n + 1; if (this.onStep) this.onStep(i);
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
    const warm = st.warm || 0;
    L.color.setRGB(1, 1 - .05 * warm, 1 - .12 * warm); if (!isSun) L.color.setRGB(1 - .06 * warm, 1 - .06 * warm, 1);
    L.intensity = Math.PI * (quick ? sunE / Math.sin(el) : isSun ? sunE / (this.hour ? Math.max(.3, Math.sin(el)) : Math.sin(el)) * (skyE ? 3 : 1) : skyE / .52 * 1.5); this.amb.intensity = Math.PI * (1 - sunE - (quick ? 0 : skyE));
    // Offsets along the line of sight keep the picture unchanged and only move depth.
    const off = (o, k) => { if (this.cam.isPerspectiveCamera) { const s = 1 + k * this.unit / this.focus.distanceTo(this.cam.position); o.scale.setScalar(s); o.position.copy(this.cam.position).multiplyScalar(1 - s); } else o.position.copy(this.dir).multiplyScalar(k * this.unit); };
    this.shift.forEach(([o, k, w]) => off(o, k - (w || 0) * 75 / this.H)); this.front.forEach(([o, k]) => off(o, -k));
    { const [x, y, z] = this.view || [0, 0, 1]; this.cam.setViewOffset(this.W, this.H, x + (quick ? 0 : hal(i, 5) - .5) / z, y + (quick ? 0 : hal(i, 7) - .5) / z, this.W / z, this.H / z); }
    this.aoU.aoK.value = quick ? 0 : st.face || 0;
    if (quick) for (const [l, t] of this.thin.pairs) { t.position.copy(l.position); t.scale.copy(l.scale); }
    if (quick ? this.marks.children.length : st.face || this.edgeU || this.marks.children.length) {
      this.gl.setRenderTarget(this.pre); this.gl.setClearColor(0, 0); this.gl.render(this.solid, this.cam);
    }
    if (st.face && !quick) {
      const q = this.aoMat.uniforms;
      q.dep.value = this.pre.depthTexture; q.nor.value = this.pre.texture; q.P.value = this.cam.projectionMatrix; q.Pi.value = this.cam.projectionMatrixInverse; q.radius.value = st.reach * this.unit; q.seed.value = i; q.rows.value = this.ao.height;
      this.quad.material = this.aoMat; this.gl.setRenderTarget(this.ao); this.quad.render(this.gl);
    }
    if (this.edgeU && !quick) {
      const q = this.edgeU, k = this.pre.height / this.H; q.nor.value = this.pre.texture; q.P.value = this.cam.projectionMatrix; q.Pi.value = this.cam.projectionMatrixInverse;
      q.cuts.value = this.cutScene ? 1 : 0; q.cut.value = this.cutRT.texture; if (this.cutScene) { const g = this.gl; g.autoClear = false; g.setRenderTarget(this.cutRT); g.setClearColor(0, 1); g.clear(true, false, false); g.render(this.cutScene, this.cam); g.autoClear = true; }
      q.r.value = Math.max(1, st.sil * .25 * k); q.seed.value = hal(i, 2); q.wob.value = (st.sketch || 0) * this.H * .009 * k; q.cell.value = this.H * .08 * k;
    }
    if (this.before) this.before();
    this.gl.setRenderTarget(quick ? this.qrt : this.rt); this.gl.render(this.scene, this.cam); this.look2(); if (quick) { this.n = 0; if (!quiet) this.present(); return true; }
    const b = this.blend.uniforms; b.a.value = this.acc[0].texture; b.b.value = this.rt.texture; b.k.value = 1 / i;
    this.quad.material = this.blend; this.gl.setRenderTarget(this.acc[1]); this.quad.render(this.gl); this.acc.reverse();
    this.n = i; if (!quiet) this.present(); return true;
  }
  // While moving in a big model: lines one pixel wide, no outline, and a picture with fewer pixels when that is not enough.
  lighten(on) {
    if (on) {
      if (!this.thin || this.thin.base !== this.base) this.thin = { base: this.base, pairs: this.base.children.filter(l => l.isLineSegments2).map(l => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(l.geometry.attributes.instanceStart.data.array, 3)); const t = new T.LineSegments(g, new T.LineBasicMaterial({ color: l.material.color })); t.frustumCulled = false; t.visible = false; this.base.add(t); return [l, t]; }) };
      const k = this.scale / Math.max(1, this.gl.getPixelRatio()), w = Math.max(2, Math.round(this.full.x * k)), h = Math.max(2, Math.round(this.full.y * k)); if (!this.qrt) this.qrt = new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType }); else if (this.qrt.width !== w) this.qrt.setSize(w, h);
      this.aoU.aoRes.value.set(w, h);
    } else { if (!this.light) return; this.aoU.aoRes.value.copy(this.full); }
    this.light = on; if (this.thin && this.thin.base === this.base) for (const [l, t] of this.thin.pairs) { l.visible = !on; t.visible = on; } const o = this.base.children.find(q => q.name === 'outline'); if (o) o.visible = !on;
  }
  // Has the graphics card finished what it was given? Nothing more is sent before, or the mouse would wait behind a queue of pictures.
  ready() {
    const f = this.fence, c = this.gl.getContext(); if (!f) return true; const t = performance.now() - f.t; if (t < 3000 && c.getSyncParameter(f.s, c.SYNC_STATUS) !== c.SIGNALED) return false;
    c.deleteSync(f.s); this.fence = null; this.cost = this.cost ? this.cost * .6 + t * .4 : t; return true;
  }
  sent() { const c = this.gl.getContext(); if (this.fence) c.deleteSync(this.fence.s); this.fence = { s: c.fenceSync(c.SYNC_GPU_COMMANDS_COMPLETE, 0), t: performance.now() }; c.flush(); }
  // The line around picked volumes, drawn by the graphics card: it costs the same for one wall and for a whole tower.
  pickRing(units) {
    const key = units.map(u => u.k).join('|'); if (this.ring && this.ring.key === key && this.ring.m === this.m) return; if (!this.ring && !units.length) return;
    if (this.ring) { this.ring.mesh.geometry.dispose(); this.ring = null; }
    if (units.length) {
      if (!this.where || this.where.array !== this.m.pos) this.where = new T.BufferAttribute(this.m.pos, 3);
      let n = 0; for (const u of units) n += u.tris.length; const ix = new Uint32Array(n * 3); let i = 0; for (const u of units) for (const t of u.tris) { ix[i++] = t * 3; ix[i++] = t * 3 + 1; ix[i++] = t * 3 + 2; }
      const g = new T.BufferGeometry(); g.setAttribute('position', this.where); g.setIndex(new T.BufferAttribute(ix, 1)); const mesh = new T.Mesh(g, new T.MeshBasicMaterial({ color: 0xffffff, side: T.DoubleSide, depthTest: false, depthWrite: false })); mesh.frustumCulled = false; const scene = new T.Scene(); scene.add(mesh); this.ring = { key, m: this.m, mesh, scene };
    }
    this.ringOld = true; if (this.style && this.acc.length) this.present();
  }
  // The part of the picture that fills the frame in the film: left, top and how many times larger. Everything measured on the screen follows.
  look2() { if (this.view) { const [x, y, z] = this.view; this.cam.setViewOffset(this.W, this.H, x, y, this.W / z, this.H / z); } else this.cam.clearViewOffset(); this.flatN = null; }
  crop(v) { this.view = v; if (this.cam) this.look2(); }
  present() { // the finished picture, with the edges fading into the page
    this.out.uniforms.a.value = (this.light ? this.qrt : this.acc[0]).texture; this.out.uniforms.fade.value = +this.style.vignette; this.quad.material = this.out; this.gl.setRenderTarget(null); this.quad.render(this.gl);
    if (this.ring) {
      if (this.ringOld) { this.ringOld = false; this.gl.setRenderTarget(this.mask); this.gl.setClearColor(0, 1); this.gl.render(this.ring.scene, this.cam); }
      const q = this.ringMat.uniforms, k = this.gl.getPixelRatio(); q.m.value = this.mask.texture; q.px.value.set(k / this.full.x, k / this.full.y); this.quad.material = this.ringMat; this.gl.setRenderTarget(null); this.gl.autoClear = false; this.quad.render(this.gl); this.gl.autoClear = true;
    }
  }

  aim(x, y) { this.ray.setFromCamera(new T.Vector2(x / this.W * 2 - 1, 1 - y / this.H * 2), this.cam); return this.ray; }
  hit(x, y, through) {
    if (!this.pick) return null;
    for (const h of this.aim(x, y).intersectObject(this.pick)) {
      const tri = Math.floor(this.pick.geometry.index.getX(h.faceIndex * 3) / 3), face = this.m.triFace[tri];
      const mode = this.info[face].mode; if (mode === 'h' || (through && mode === 'x')) continue;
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
    if (it.kind === 'pin') { const p = this.toLocal(it.pts[0]); add(p); add(p.clone().add(V(0, this.pageScale(p) * 9, 0)), this.H * .038); }
    else { const v = V(), m = new T.Matrix4(); for (const o of this.marks.children) if (o.userData.id === it.id) { const g = o.geometry; if (o.isInstancedMesh) { g.computeBoundingBox(); const { min, max } = g.boundingBox; for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); add(v.copy(min).applyMatrix4(m)); add(v.copy(max).applyMatrix4(m)); } } else { const p = g.attributes.position; for (let i = 0; i < p.count; i++) add(v.fromBufferAttribute(p, i).applyMatrix4(o.matrix)); } } }
    return [Math.min(...q.map(p => p[0])), Math.min(...q.map(p => p[1])), Math.max(...q.map(p => p[0])), Math.max(...q.map(p => p[1]))];
  }
  overlaps(a, b) { const p = this.extent(a), q = this.extent(b); return p[0] < q[2] && q[0] < p[2] && p[1] < q[3] && q[1] < p[3]; }
  markHit(x, y, items) {
    const found = [];
    for (const it of items) if (it.kind === 'pin') { const q = this.toLocal(it.pts[0]), p = q.clone().add(V(0, this.pageScale(q) * 9, 0)), s = this.project(p); if (Math.hypot(s[0] - x, s[1] - y) < this.H * .038) found.push(it); }
    for (const h of this.aim(x, y).intersectObjects(this.marks.children.filter(o => o.userData.id))) { const it = items.find(i => i.id === h.object.userData.id); if (it) found.push(it); }
    return found.length ? found.sort((a, b) => b.z - a.z)[0].id : null; // the one on top
  }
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
