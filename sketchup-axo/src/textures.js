// Textures: two-colour patterns, drawn by the graphics card at their real size on the surface, so they stay sharp in any export.
// Written like a plain colour, in one string: tx:<pattern>:<foreground>:<background>:<size in metres>.
export const TEXTURES = { dots: 'נקודות', grid: 'משבצות', sand: 'חול', check: 'שחמט', hatch: 'קווים אלכסוניים', cross: 'שתי וערב אלכסוני', planks: 'דק', brick: 'לבנים', hex: 'משושים', pebbles: 'חלוקים', grass: 'דשא', waves: 'מים' };
export const isTexture = t => typeof t === 'string' && t.startsWith('tx:');
export const readTexture = t => { const [, p, fg, bg, s] = t.split(':'); return { p: p in TEXTURES ? p : 'dots', fg, bg, s: +s || 3 }; };
export const writeTexture = q => ['tx', q.p, q.fg, q.bg, +(+q.s).toPrecision(3)].join(':');
export const patternNumber = p => Math.max(0, Object.keys(TEXTURES).indexOf(p));

export const PATTERN = `
float tH(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 tH2(vec2 p){return vec2(tH(p),tH(p+61.7));}
float tN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(tH(i),tH(i+vec2(1.,0.)),f.x),mix(tH(i+vec2(0.,1.)),tH(i+vec2(1.,1.)),f.x),f.y);}
float tS(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}
float pattern(float id,vec2 p){
  if(id<.5){vec2 q=vec2(p.x,p.y*1.1547);if(mod(floor(q.y),2.)>.5)q.x+=.5;vec2 f=fract(q)-.5;f.y/=1.1547;return step(length(f),.22);}
  if(id<1.5){vec2 f=fract(p);return step(min(f.x,f.y),.07);}
  if(id<2.5){float o=0.,d=smoothstep(.15,.85,tN(p*.55)*.65+tN(p*1.7+9.)*.35);for(int k=0;k<3;k++){float n=3.+float(k)*2.3;vec2 q=p*n+float(k)*17.3,i=floor(q),h=tH2(i);if(tH(i+7.7)<.12+.75*d)o=max(o,step(length(fract(q)-.5-(h-.5)*.5),.07+.2*h.x*h.y));}return o;}
  if(id<3.5)return mod(floor(p.x)+floor(p.y),2.);
  if(id<4.5)return step(fract((p.x+p.y)*.7071),.14);
  if(id<5.5)return max(step(fract((p.x+p.y)*.7071),.1),step(fract((p.x-p.y)*.7071),.1));
  if(id<6.5){float r=floor(p.y*2.);return max(step(fract(p.y*2.),.09),step(fract(p.x*.28+tH(vec2(r,3.))),.0126));}
  if(id<7.5){float r=floor(p.y*2.5),x=p.x+mod(r,2.)*.5;return max(step(fract(p.y*2.5),.13),step(fract(x),.052));}
  if(id<8.5){vec2 r=vec2(1.,1.7320508),h=r*.5,a=mod(p,r)-h,b=mod(p-h,r)-h,g=abs(dot(a,a)<dot(b,b)?a:b);return step(.5-max(g.x,dot(g,vec2(.5,.8660254))),.04);}
  if(id<9.5){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=vec2(float(x),float(y)),o=c+.12+.76*tH2(i+c)-f;float d=length(o);if(d<a){b=a;a=d;}else b=min(b,d);}return step(b-a,.11);}
  if(id<10.5){p*=1.5;float o=0.;vec2 i=floor(p);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=i+vec2(float(x),float(y)),h=tH2(c),b=c+.1+.8*h;if(tH(c+3.3)>.82)continue;float s=.7+.5*h.y;o=max(o,step(min(tS(p,b,b+vec2(0.,.34)*s),min(tS(p,b,b+vec2(-.15,.26)*s),tS(p,b,b+vec2(.16,.24)*s))),.034));}return o;}
  return step(fract(p.y*1.6+.2*sin(p.x*3.1416)+.12*sin(p.x*1.31)),.13);
}
`;

// Where the pattern lies on each surface: walls run along the wall and up, everything else follows the longest edge of its volume.
export function surfaceFrames(model) {
  if (model.frames) return model.frames; const p = model.pos, best = model.parts.map(() => ({ l: 0, x: 1, z: 0, ox: 0, oz: 0 })), N = new Float32Array(model.tris * 3);
  for (let t = 0; t < model.tris; t++) { const o = t * 9, ax = p[o + 3] - p[o], ay = p[o + 4] - p[o + 1], az = p[o + 5] - p[o + 2], bx = p[o + 6] - p[o], by = p[o + 7] - p[o + 1], bz = p[o + 8] - p[o + 2], x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, l = Math.hypot(x, y, z) || 1e-9; N[t * 3] = x / l; N[t * 3 + 1] = y / l; N[t * 3 + 2] = z / l; }
  model.parts.forEach((P, i) => { const b = best[i]; for (let e = 0; e < P.edges.length; e += 6) { const x = P.edges[e + 3] - P.edges[e], y = P.edges[e + 4] - P.edges[e + 1], z = P.edges[e + 5] - P.edges[e + 2], l = Math.hypot(x, z); if (l > b.l + .001 && Math.abs(y) < l * .01) Object.assign(b, { l, x: x / l, z: z / l, ox: P.edges[e], oz: P.edges[e + 2] }); } });
  return (model.frames = { N, best });
}
// Place of a corner of a triangle in its pattern, in metres.
export function placeOn(frames, part, t, x, y, z, y0, out) {
  const b = frames.best[part], nx = frames.N[t * 3], ny = frames.N[t * 3 + 1], nz = frames.N[t * 3 + 2]; x -= b.ox; z -= b.oz;
  if (Math.abs(ny) > .7) { out[0] = x * b.x + z * b.z; out[1] = x * b.z - z * b.x; return; }
  const l = Math.hypot(nx, nz) || 1, s = nz < 0 || (nz === 0 && nx < 0) ? -1 : 1, c = Math.sqrt(Math.max(1e-6, 1 - ny * ny)); out[0] = (x * nz - z * nx) / l * s; out[1] = (y - y0) / c;
}
