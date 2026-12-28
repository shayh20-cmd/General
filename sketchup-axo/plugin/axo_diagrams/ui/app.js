(()=>{var ud=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer};function fg(i){let[t,e,n]=i.origin,s=i.defs.map(d=>({...d,p:new Float32Array(ud(d.p)),f:new Uint32Array(ud(d.f)),e:new Float32Array(ud(d.e))})),r=0;for(let d of i.inst)r+=s[d.d].f.length;let a=new Float32Array(r*9),o=new Uint32Array(r),l=[],c=[],h=0;for(let d of i.inst){let g=s[d.d],y=d.t,m=g.o,p=(x,S,A,E)=>{let T=x[S]+m[0],C=x[S+1]+m[1],R=x[S+2]+m[2],L=y[15]||1,U=(y[0]*T+y[4]*C+y[8]*R+y[12])/L-t,z=(y[1]*T+y[5]*C+y[9]*R+y[13])/L-e,G=(y[2]*T+y[6]*C+y[10]*R+y[14])/L-n;A[E]=U*.0254,A[E+1]=G*.0254,A[E+2]=-z*.0254},_=l.length,M=h,v=d.k?null:tv(g),b=c.length,w=x=>c.push({key:x,y0:1/0,y1:-1/0,edges:[],edgeIds:[],alias:null,layers:d.l||[],edgeLayers:g.el?[]:null});if(v)for(let x=0;x<v.n;x++)w("r"),c[b+x].alias=[];else w(d.k);if(g.fp.forEach((x,S)=>{let A=b+(v?v.face[S]:0);v&&c[A].alias.push("r"+x),l.push({part:A,pid:x,layer:g.fl?g.fl[S]:-1,color:g.fc[S]>=0?g.fc[S]:d.c})}),v)for(let x=b;x<c.length;x++){let S=c[x].alias;c[x].key=S.length?S[0]:"r-edges"}for(let x=0;x<g.f.length;x++,h++){for(let A=0;A<3;A++)p(g.p,(x*3+A)*3,a,h*9+A*3);o[h]=_+g.f[x];let S=c[l[o[h]].part];for(let A=1;A<9;A+=3)S.y0=Math.min(S.y0,a[h*9+A]),S.y1=Math.max(S.y1,a[h*9+A])}for(let x=0;x<g.e.length;x+=6){let S=[0,0,0,0,0,0];p(g.e,x,S,0),p(g.e,x+3,S,3);let A=v?v.at(g.e,x):0,E=c[b+A];E.edges.push(...S),E.edgeIds.push(g.ep?g.ep[x/6]:x/6),E.edgeLayers&&E.edgeLayers.push(g.el[x/6])}}let u=[1/0,1/0,1/0],f=[-1/0,-1/0,-1/0];for(let d=0;d<a.length;d++){let g=d%3;a[d]<u[g]&&(u[g]=a[d]),a[d]>f[g]&&(f[g]=a[d])}return{names:i.names||{},layers:i.layers||[],pos:a,triFace:o,faces:l,parts:c,min:u,max:f,tris:r,origin:[t*.0254,e*.0254,n*.0254]}}function tv(i){let t=new Map,e=[],n=(f,d)=>`${Math.round(f[d]*1e3)},${Math.round(f[d+1]*1e3)},${Math.round(f[d+2]*1e3)}`,s=f=>{let d=t.get(f);return d===void 0&&(d=e.length,e.push(d),t.set(f,d)),d},r=f=>{for(;e[f]!==f;)e[f]=e[e[f]],f=e[f];return f},a=(f,d)=>{e[r(f)]=r(d)},o=new Array(i.fp.length).fill(-1);for(let f=0;f<i.f.length;f++){let d=s(n(i.p,f*9)),g=s(n(i.p,f*9+3)),y=s(n(i.p,f*9+6));a(d,g),a(g,y),o[i.f[f]]<0?o[i.f[f]]=d:a(o[i.f[f]],d)}for(let f=0;f<i.e.length;f+=6)a(s(n(i.e,f)),s(n(i.e,f+3)));let l=new Map,c=f=>{let d=r(f);return l.has(d)||l.set(d,l.size),l.get(d)},h=o.map(f=>c(f<0?s("none"):f)),u=(f,d)=>c(s(n(f,d)));for(let f=0;f<i.e.length;f+=6)u(i.e,f);return{face:h,at:u,n:l.size}}var Qs={dots:"\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA",grid:"\u05DE\u05E9\u05D1\u05E6\u05D5\u05EA",sand:"\u05D7\u05D5\u05DC",check:"\u05E9\u05D7\u05DE\u05D8",hatch:"\u05E7\u05D5\u05D5\u05D9\u05DD \u05D0\u05DC\u05DB\u05E1\u05D5\u05E0\u05D9\u05D9\u05DD",cross:"\u05E9\u05EA\u05D9 \u05D5\u05E2\u05E8\u05D1 \u05D0\u05DC\u05DB\u05E1\u05D5\u05E0\u05D9",planks:"\u05D3\u05E7",brick:"\u05DC\u05D1\u05E0\u05D9\u05DD",hex:"\u05DE\u05E9\u05D5\u05E9\u05D9\u05DD",pebbles:"\u05D7\u05DC\u05D5\u05E7\u05D9\u05DD",grass:"\u05D3\u05E9\u05D0",waves:"\u05DE\u05D9\u05DD"},Nr=i=>typeof i=="string"&&i.startsWith("tx:"),oa=i=>{let[,t,e,n,s]=i.split(":");return{p:t in Qs?t:"dots",fg:e,bg:n,s:+s||3}},hd=i=>["tx",i.p,i.fg,i.bg,+(+i.s).toPrecision(3)].join(":"),Io=i=>Math.max(0,Object.keys(Qs).indexOf(i)),Lo=`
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
`;function Rc(i){if(i.frames)return i.frames;let t=i.pos,e=i.parts.map(()=>({l:0,x:1,z:0,ox:0,oz:0})),n=new Float32Array(i.tris*3);for(let s=0;s<i.tris;s++){let r=s*9,a=t[r+3]-t[r],o=t[r+4]-t[r+1],l=t[r+5]-t[r+2],c=t[r+6]-t[r],h=t[r+7]-t[r+1],u=t[r+8]-t[r+2],f=o*u-l*h,d=l*c-a*u,g=a*h-o*c,y=Math.hypot(f,d,g)||1e-9;n[s*3]=f/y,n[s*3+1]=d/y,n[s*3+2]=g/y}return i.parts.forEach((s,r)=>{let a=e[r];for(let o=0;o<s.edges.length;o+=6){let l=s.edges[o+3]-s.edges[o],c=s.edges[o+4]-s.edges[o+1],h=s.edges[o+5]-s.edges[o+2],u=Math.hypot(l,h);u>a.l+.001&&Math.abs(c)<u*.01&&Object.assign(a,{l:u,x:l/u,z:h/u,ox:s.edges[o],oz:s.edges[o+2]})}}),i.frames={N:n,best:e}}function Pc(i,t,e,n,s,r,a,o){let l=i.best[t],c=i.N[e*3],h=i.N[e*3+1],u=i.N[e*3+2];if(n-=l.ox,r-=l.oz,Math.abs(h)>.7){o[0]=n*l.x+r*l.z,o[1]=n*l.z-r*l.x;return}let f=Math.hypot(c,u)||1,d=u<0||u===0&&c<0?-1:1,g=Math.sqrt(Math.max(1e-6,1-h*h));o[0]=(n*u-r*c)/f*d,o[1]=(s-a)/g}var pi=()=>Math.random().toString(36).slice(2,9),Dr={model:{name:"\u05DE\u05D0\u05E7\u05D8",edge:"#8d8782",edgeW:.7,sil:0,sketch:0,base:"#f6f3ef",ground:"#eeebe6",shadow:.6,ao:.44,face:.7,reach:9,blur:.2,warm:.35,fade:.2,halo:!0,pin:"solid",vignette:0,el:42},soft:{name:"\u05E8\u05DA \u05D5\u05E0\u05D5\u05E4\u05D9",edge:"#8b8f92",edgeW:.9,sil:0,sketch:0,base:"#ffffff",ground:"#fbfaf7",shadow:.4,ao:.5,face:.5,reach:9,blur:.6,warm:.3,vignette:.5,fade:.6,halo:!1,pin:"solid"},line:{name:"\u05E7\u05D5\u05D5\u05D9",edge:"#141414",edgeW:1.4,sil:4.5,sketch:0,base:"#ffffff",ground:"#ffffff",shadow:.3,ao:0,face:0,reach:9,blur:0,warm:0,vignette:.5,fade:0,halo:!0,pin:"line"},vivid:{name:"\u05E6\u05D1\u05E2 \u05E8\u05D5\u05D5\u05D9",edge:"#4a4d52",edgeW:1,sil:2.6,sketch:0,base:"#f6f7f8",ground:"#ffffff",shadow:.34,ao:.42,face:.45,reach:9,blur:.25,warm:0,vignette:.5,fade:.25,halo:!0,pin:"solid"}},la=i=>typeof i=="string"&&i[0]==="#",fd=(i,t)=>la(i)?{id:i,color:i,grad:!1}:Nr(i)?{id:i,color:oa(i).bg,grad:!1,tex:oa(i)}:t[i],dg={id:"road",name:"\u05DB\u05D1\u05D9\u05E9",color:"#6b6967",grad:!1,hide:!0},ev=()=>({v:2,arrowTypes:[{id:"car",name:"\u05E8\u05DB\u05D1",color:"#e2553d",width:2.4,dash:"solid",heads:1},{id:"ped",name:"\u05D4\u05D5\u05DC\u05DB\u05D9 \u05E8\u05D2\u05DC",color:"#2f7f9e",width:1.7,dash:"dashed",heads:2},{id:"bike",name:"\u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD",color:"#5d9a5b",width:1.1,dash:"dotted",heads:2},{id:"serv",name:"\u05E9\u05D9\u05E8\u05D5\u05EA \u05D5\u05D7\u05D9\u05E8\u05D5\u05DD",color:"#7b8087",width:1.1,dash:"dashed",heads:1}],fillTypes:[{id:"res",name:"\u05DE\u05D2\u05D5\u05E8\u05D9\u05DD",color:"#f2b26b",grad:!1},{id:"com",name:"\u05DE\u05E1\u05D7\u05E8",color:"#d9604c",grad:!1},{id:"pub",name:"\u05E6\u05D9\u05D1\u05D5\u05E8\u05D9",color:"#5b8fc7",grad:!1},{id:"off",name:"\u05EA\u05E2\u05E1\u05D5\u05E7\u05D4",color:"#9a7fb8",grad:!1},{id:"grn",name:"\u05E9\u05D8\u05D7 \u05D9\u05E8\u05D5\u05E7",color:"#7fb069",grad:!0},dg],style:{az:null,materials:!1,preset:"model",...Dr.model,groundOn:!0,legend:!0},schemes:[{id:pi(),name:"\u05DE\u05E6\u05D1 \u05E7\u05D9\u05D9\u05DD",paint:{},items:[]}],icons:[],cur:0});function pg(i,t){let e=ev(),n=o=>{try{return o?JSON.parse(o):null}catch{return null}},s=n(i),r=n(t),a=s||r;if(a)for(let o of["arrowTypes","fillTypes"])Array.isArray(a[o])&&a[o].length&&(e[o]=a[o]);if(a&&a.style){Object.assign(e.style,a.style);let o=Dr[e.style.preset]||{};for(let l in o)a.style[l]===void 0&&(e.style[l]=o[l]);if(e.style.vignette=e.style.vignette===!0?.5:+e.style.vignette||0,a.v!==2){let l=Dr[e.style.preset]||Dr.soft;for(let c of["shadow","ao","blur","warm"])e.style[c]=l[c];e.fillTypes.some(c=>c.id==="road")||e.fillTypes.push(dg)}}return s&&s.cam&&Array.isArray(s.cam.eye)&&(e.cam=s.cam),s&&s.cut&&typeof s.cut=="object"&&(e.cut=s.cut),s&&s.video&&typeof s.video=="object"&&(e.video=s.video),e.icons=s&&Array.isArray(s.icons)?s.icons:[],s&&Array.isArray(s.schemes)&&s.schemes.length&&(e.schemes=s.schemes,e.cur=Math.min(s.cur||0,s.schemes.length-1)),e}var p0=0,np=1,m0=2;var Gr=1,g0=2,Ya=3,Ki=0,Fn=1,He=2,Bs=0,$a=1,ip=2,sp=3,rp=4,x0=5;var Wr=100,y0=101,_0=102,v0=103,M0=104,S0=200,b0=201,w0=202,T0=203,ap=204,op=205,A0=206,E0=207,C0=208,R0=209,P0=210,I0=211,L0=212,N0=213,D0=214,xu=0,yu=1,_u=2,Pa=3,vu=4,Mu=5,Ia=6,Su=7,eh=0,U0=1,F0=2,ms=0,lp=1,cp=2,up=3,hp=4,fp=5,dp=6,pp=7;var mp=300,ks=301,fr=302,Rl=303,Pl=304,bu=1e3,cs=1001,wu=1002,we=1003,nh=1004;var gp=1005;var ai=1006,O0=1007;var Xr=1008;var xi=1009,xp=1010,yp=1011,Za=1012,ih=1013,yi=1014,Dn=1015,Li=1016,sh=1017,rh=1018,qr=1020,_p=35902,vp=35899,Mp=1021,Sp=1022,oi=1023,fs=1026,gs=1027,ah=1028,Il=1029,dr=1030,oh=1031;var lh=1033,Ll=33776,Nl=33777,Dl=33778,Ul=33779,ch=35840,uh=35841,hh=35842,fh=35843,dh=36196,ph=37492,mh=37496,gh=37488,xh=37489,Fl=37490,yh=37491,_h=37808,vh=37809,Mh=37810,Sh=37811,bh=37812,wh=37813,Th=37814,Ah=37815,Eh=37816,Ch=37817,Rh=37818,Ph=37819,Ih=37820,Lh=37821,Nh=36492,Dh=36494,Uh=36495,Fh=36283,Oh=36284,Ol=36285,Bh=36286;var $o=2300,Tu=2301,mu=2302,Gd=2303,Wd=2400,Xd=2401,qd=2402;var B0=3200;var Bl=0,k0=1,zs="",ii="srgb",Zo="srgb-linear",Jo="linear",De="srgb";var gu=7680;var z0=519,V0=512,H0=513,G0=514,bp=515,W0=516,X0=517,wp=518,Tp=519,Ap=35044;var Ep="300 es",ki=2e3,La=2001;function nv(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function mg(i,t){let e=i.length;for(i.push(t);e>0;){let n=e-1>>1;if(i[n]<=t)break;i[e]=i[n],e=n}i[e]=t}function gg(i){let t=i[0],e=i.pop(),n=i.length;if(n===0)return t;let s=0,r;for(;(r=2*s+1)<n&&(r+1<n&&i[r+1]<i[r]&&r++,!(i[r]>=e));)i[s]=i[r],s=r;return i[s]=e,t}var iv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(iv.Float16Array=Float16Array);function sv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function q0(){let i=Ko("canvas");return i.style.display="block",i}var xg={},Na=null;function jo(...i){let t="THREE."+i.shift();Na?Na("log",t,...i):console.log(t,...i)}function Y0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=Y0(i);let t="THREE."+i.shift();if(Na)Na("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=Y0(i);let t="THREE."+i.shift();if(Na)Na("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function us(...i){let t=i.join(" ");t in xg||(xg[t]=!0,$t(...i))}function $0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Z0={[xu]:xu,[_u]:Ia,[vu]:vu,[Pa]:Mu,[yu]:yu,[Ia]:_u,[Su]:Su,[Mu]:Pa},ds=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yg=1234567,Wo=Math.PI/180,Da=180/Math.PI;function Vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]+"-"+qn[t&255]+qn[t>>8&255]+"-"+qn[t>>16&15|64]+qn[t>>24&255]+"-"+qn[e&63|128]+qn[e>>8&255]+"-"+qn[e>>16&255]+qn[e>>24&255]+qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function Cp(i,t){return(i%t+t)%t}function rv(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function av(i,t,e){return i!==t?(e-i)/(t-i):0}function Xo(i,t,e){return(1-e)*i+e*t}function ov(i,t,e,n){return Xo(i,t,1-Math.exp(-e*n))}function lv(i,t=1){return t-Math.abs(Cp(i,t*2)-t)}function cv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function uv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function hv(i,t){return i+Math.floor(Math.random()*(t-i+1))}function fv(i,t){return i+Math.random()*(t-i)}function dv(i){return i*(.5-Math.random())}function pv(i){i!==void 0&&(yg=i);let t=yg+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mv(i){return i*Wo}function gv(i){return i*Da}function xv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function yv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function kl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _v(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Pp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zl={DEG2RAD:Wo,RAD2DEG:Da,generateUUID:Vs,clamp:ee,euclideanModulo:Cp,mapLinear:rv,inverseLerp:av,lerp:Xo,damp:ov,pingpong:lv,smoothstep:cv,smootherstep:uv,randInt:hv,randFloat:fv,randFloatSpread:dv,seededRandom:pv,degToRad:mv,radToDeg:gv,isPowerOfTwo:xv,ceilPowerOfTwo:yv,floorPowerOfTwo:kl,setQuaternionFromProperEuler:_v,normalize:Pp,denormalize:Rp},Fp=class Fp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fp.prototype.isVector2=!0;var mt=Fp,li=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],y=r[a+3];if(u!==y||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*y;m<0&&(f=-f,d=-d,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);p=Math.sin(p*_)/M,o=Math.sin(o*_)/M,l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+y*o}else{l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Op=class Op{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_g.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_g.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dd.copy(this).projectOnVector(t),this.sub(dd)}reflect(t){return this.sub(dd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Op.prototype.isVector3=!0;var O=Op,dd=new O,_g=new li,Bp=class Bp{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],_=s[1],M=s[4],v=s[7],b=s[2],w=s[5],x=s[8];return r[0]=a*y+o*_+l*b,r[3]=a*m+o*M+l*w,r[6]=a*p+o*v+l*x,r[1]=c*y+h*_+u*b,r[4]=c*m+h*M+u*w,r[7]=c*p+h*v+u*x,r[2]=f*y+d*_+g*b,r[5]=f*m+d*M+g*w,r[8]=f*p+d*v+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return us("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pd.makeScale(t,e)),this}rotate(t){return us("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pd.makeRotation(-t)),this}translate(t,e){return us("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Bp.prototype.isMatrix3=!0;var te=Bp,pd=new te,vg=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mg=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vv(){let i={enabled:!0,workingColorSpace:Zo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===De&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===De&&(s.r=Ra(s.r),s.g=Ra(s.g),s.b=Ra(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zs?Jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zo]:{primaries:t,whitePoint:n,transfer:Jo,toXYZ:vg,fromXYZ:Mg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:t,whitePoint:n,transfer:De,toXYZ:vg,fromXYZ:Mg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),i}var me=vv();function Ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ra(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ca,Au=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ca===void 0&&(ca=Ko("canvas")),ca.width=t.width,ca.height=t.height;let s=ca.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ca}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ko("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ns(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ns(e[n]/255)*255):e[n]=Ns(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mv=0,Ua=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=Vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(md(s[a].image)):r.push(md(s[a]))}else r=md(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function md(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Au.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Sv=0,gd=new O,ci=class i extends ds{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=cs,s=cs,r=ai,a=Xr,o=oi,l=xi,c=i.DEFAULT_ANISOTROPY,h=zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=Vs(),this.name="",this.source=new Ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gd).x}get height(){return this.source.getSize(gd).y}get depth(){return this.source.getSize(gd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bu:t.x=t.x-Math.floor(t.x);break;case cs:t.x=t.x<0?0:1;break;case wu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bu:t.y=t.y-Math.floor(t.y);break;case cs:t.y=t.y<0?0:1;break;case wu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=mp;ci.DEFAULT_ANISOTROPY=1;var kp=class kp{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(d+1)/2,b=(p+1)/2,w=(h+f)/4,x=(u+y)/4,S=(g+m)/4;return M>v&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=x/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kp.prototype.isVector4=!0;var _e=kp,Eu=class extends ds{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ci({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ua(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Eu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qo=class extends ci{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cu=class extends ci{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var th=class th{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,y,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new th().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ua.setFromMatrixColumn(t,0).length(),r=1/ua.setFromMatrixColumn(t,1).length(),a=1/ua.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,y=c*u;e[0]=f+y*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,y=c*u;e[0]=f-y*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-y*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bv,t,wv)}lookAt(t,e,n){let s=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),tr.crossVectors(n,bi),tr.lengthSq()===0&&(Math.abs(n.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),tr.crossVectors(n,bi)),tr.normalize(),Ic.crossVectors(bi,tr),s[0]=tr.x,s[4]=Ic.x,s[8]=bi.x,s[1]=tr.y,s[5]=Ic.y,s[9]=bi.y,s[2]=tr.z,s[6]=Ic.z,s[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],_=n[3],M=n[7],v=n[11],b=n[15],w=s[0],x=s[4],S=s[8],A=s[12],E=s[1],T=s[5],C=s[9],R=s[13],L=s[2],U=s[6],z=s[10],G=s[14],K=s[3],q=s[7],et=s[11],ft=s[15];return r[0]=a*w+o*E+l*L+c*K,r[4]=a*x+o*T+l*U+c*q,r[8]=a*S+o*C+l*z+c*et,r[12]=a*A+o*R+l*G+c*ft,r[1]=h*w+u*E+f*L+d*K,r[5]=h*x+u*T+f*U+d*q,r[9]=h*S+u*C+f*z+d*et,r[13]=h*A+u*R+f*G+d*ft,r[2]=g*w+y*E+m*L+p*K,r[6]=g*x+y*T+m*U+p*q,r[10]=g*S+y*C+m*z+p*et,r[14]=g*A+y*R+m*G+p*ft,r[3]=_*w+M*E+v*L+b*K,r[7]=_*x+M*T+v*U+b*q,r[11]=_*S+M*C+v*z+b*et,r[15]=_*A+M*R+v*G+b*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15],_=l*d-c*f,M=o*d-c*u,v=o*f-l*u,b=a*d-c*h,w=a*f-l*h,x=a*u-o*h;return e*(y*_-m*M+p*v)-n*(g*_-m*b+p*w)+s*(g*M-y*b+p*x)-r*(g*v-y*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],_=e*o-n*a,M=e*l-s*a,v=e*c-r*a,b=n*l-s*o,w=n*c-r*o,x=s*c-r*l,S=h*y-u*g,A=h*m-f*g,E=h*p-d*g,T=u*m-f*y,C=u*p-d*y,R=f*p-d*m,L=_*R-M*C+v*T+b*E-w*A+x*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return t[0]=(o*R-l*C+c*T)*U,t[1]=(s*C-n*R-r*T)*U,t[2]=(y*x-m*w+p*b)*U,t[3]=(f*w-u*x-d*b)*U,t[4]=(l*E-a*R-c*A)*U,t[5]=(e*R-s*E+r*A)*U,t[6]=(m*v-g*x-p*M)*U,t[7]=(h*x-f*v+d*M)*U,t[8]=(a*C-o*E+c*S)*U,t[9]=(n*E-e*C-r*S)*U,t[10]=(g*w-y*v+p*_)*U,t[11]=(u*v-h*w-d*_)*U,t[12]=(o*A-a*T-l*S)*U,t[13]=(e*T-n*A+s*S)*U,t[14]=(y*M-g*b-m*_)*U,t[15]=(h*b-u*M+f*_)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,y=a*h,m=a*u,p=o*u,_=l*c,M=l*h,v=l*u,b=n.x,w=n.y,x=n.z;return s[0]=(1-(y+p))*b,s[1]=(d+v)*b,s[2]=(g-M)*b,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+p))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(g+M)*x,s[9]=(m-_)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ua.set(s[0],s[1],s[2]).length(),o=ua.set(s[4],s[5],s[6]).length(),l=ua.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qi.copy(this);let c=1/a,h=1/o,u=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=u,qi.elements[9]*=u,qi.elements[10]*=u,e.setFromRotationMatrix(qi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ki,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===ki)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===La)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ki,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===ki)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===La)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};th.prototype.isMatrix4=!0;var Ot=th,ua=new O,qi=new Ot,bv=new O(0,0,0),wv=new O(1,1,1),tr=new O,Ic=new O,bi=new O,Sg=new Ot,bg=new li,Ds=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sg,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bg.setFromEuler(this),this.setFromQuaternion(bg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ds.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tv=0,wg=new O,ha=new li,Cs=new Ot,Lc=new O,No=new O,Av=new O,Ev=new li,Tg=new O(1,0,0),Ag=new O(0,1,0),Eg=new O(0,0,1),Cg={type:"added"},Cv={type:"removed"},fa={type:"childadded",child:null},xd={type:"childremoved",child:null},yd=!0,_d=!0,Zn=class i extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Ds,n=new li,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ot},normalMatrix:{value:new te}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=yd,this.matrixWorldAutoUpdate=_d,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ha.setFromAxisAngle(t,e),this.quaternion.multiply(ha),this}rotateOnWorldAxis(t,e){return ha.setFromAxisAngle(t,e),this.quaternion.premultiply(ha),this}rotateX(t){return this.rotateOnAxis(Tg,t)}rotateY(t){return this.rotateOnAxis(Ag,t)}rotateZ(t){return this.rotateOnAxis(Eg,t)}translateOnAxis(t,e){return wg.copy(t).applyQuaternion(this.quaternion),this.position.add(wg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tg,t)}translateY(t){return this.translateOnAxis(Ag,t)}translateZ(t){return this.translateOnAxis(Eg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lc.copy(t):Lc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cs.lookAt(No,Lc,this.up):Cs.lookAt(Lc,No,this.up),this.quaternion.setFromRotationMatrix(Cs),s&&(Cs.extractRotation(s.matrixWorld),ha.setFromRotationMatrix(Cs),this.quaternion.premultiply(ha.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cg),fa.child=t,this.dispatchEvent(fa),fa.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cv),xd.child=t,this.dispatchEvent(xd),xd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cg),fa.child=t,this.dispatchEvent(fa),fa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,t,Av),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,Ev,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return us('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){us('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return us('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_d}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){us('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_d=t}};Zn.DEFAULT_UP=new O(0,1,0);var ri=class extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rv={type:"move"},Oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ri;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function vd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ii){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Cp(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=vd(a,r,t+1/3),this.g=vd(a,r,t),this.b=vd(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=ii){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ii){let n=J0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}copyLinearToSRGB(t){return this.r=Ra(t.r),this.g=Ra(t.g),this.b=Ra(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ii){return me.workingToColorSpace(Yn.copy(this),t),Math.round(ee(Yn.r*255,0,255))*65536+Math.round(ee(Yn.g*255,0,255))*256+Math.round(ee(Yn.b*255,0,255))}getHexString(t=ii){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(Yn.copy(this),e);let n=Yn.r,s=Yn.g,r=Yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(Yn.copy(this),e),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=ii){me.workingToColorSpace(Yn.copy(this),t);let e=Yn.r,n=Yn.g,s=Yn.b;return t!==ii?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(Ur),Yi.s===0&&(Yi.h=Ur.h),Ur.s===0&&(Ur.h=Yi.h);let n=Xo(Yi.h,Ur.h,e),s=Xo(Yi.s,Ur.s,e),r=Xo(Yi.l,Ur.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Jt;Jt.NAMES=J0;var ps=class extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ds,this.environmentIntensity=1,this.environmentRotation=new Ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new O,Rs=new O,Md=new O,Ps=new O,da=new O,pa=new O,Rg=new O,Sd=new O,bd=new O,wd=new O,Td=new _e,Ad=new _e,Ed=new _e,gi=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$i.subVectors(t,e),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$i.subVectors(s,e),Rs.subVectors(n,e),Md.subVectors(t,e);let a=$i.dot($i),o=$i.dot(Rs),l=$i.dot(Md),c=Rs.dot(Rs),h=Rs.dot(Md),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ps)===null?!1:Ps.x>=0&&Ps.y>=0&&Ps.x+Ps.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ps.x),l.addScaledVector(a,Ps.y),l.addScaledVector(o,Ps.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Td.setScalar(0),Ad.setScalar(0),Ed.setScalar(0),Td.fromBufferAttribute(t,e),Ad.fromBufferAttribute(t,n),Ed.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Td,r.x),a.addScaledVector(Ad,r.y),a.addScaledVector(Ed,r.z),a}static isFrontFacing(t,e,n,s){return $i.subVectors(n,e),Rs.subVectors(t,e),$i.cross(Rs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),Rs.subVectors(this.a,this.b),$i.cross(Rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;da.subVectors(s,n),pa.subVectors(r,n),Sd.subVectors(t,n);let l=da.dot(Sd),c=pa.dot(Sd);if(l<=0&&c<=0)return e.copy(n);bd.subVectors(t,s);let h=da.dot(bd),u=pa.dot(bd);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(da,a);wd.subVectors(t,r);let d=da.dot(wd),g=pa.dot(wd);if(g>=0&&d<=g)return e.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(pa,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Rg.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Rg,o);let p=1/(m+y+f);return a=y*p,o=f*p,e.copy(n).addScaledVector(da,a).addScaledVector(pa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ye=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zi):Zi.fromBufferAttribute(r,a),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nc.copy(n.boundingBox)),Nc.applyMatrix4(t.matrixWorld),this.union(Nc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Do),Dc.subVectors(this.max,Do),ma.subVectors(t.a,Do),ga.subVectors(t.b,Do),xa.subVectors(t.c,Do),!Cd(Pv,ma,ga,xa,Dc)))return!1;er.subVectors(ga,ma),nr.subVectors(xa,ga),Fr.subVectors(ma,xa);let e=[0,-er.z,er.y,0,-nr.z,nr.y,0,-Fr.z,Fr.y,er.z,0,-er.x,nr.z,0,-nr.x,Fr.z,0,-Fr.x,-er.y,er.x,0,-nr.y,nr.x,0,-Fr.y,Fr.x,0];return Cd(e,ma,ga,xa,Dc)?(Uc.crossVectors(er,nr),e=[Uc.x,Uc.y,Uc.z],Cd(e,ma,ga,xa,Dc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Is=[new O,new O,new O,new O,new O,new O,new O,new O],Zi=new O,Nc=new ye,ma=new O,ga=new O,xa=new O,er=new O,nr=new O,Fr=new O,Do=new O,Dc=new O,Uc=new O,Or=new O,Pv=[1,0,0,0,1,0,0,0,1];function Cd(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Or.fromArray(i,r);let o=s.x*Math.abs(Or.x)+s.y*Math.abs(Or.y)+s.z*Math.abs(Or.z),l=t.dot(Or),c=e.dot(Or),h=n.dot(Or);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var bn=new O,Fc=new mt,Iv=0,Xe=class extends ds{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Iv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ap,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=t!==void 0?kh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fc.fromBufferAttribute(this,e),Fc.applyMatrix3(t),this.setXY(e,Fc.x,Fc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pp(t,this.array)}};var tl=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var el=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lv=new ye,Uo=new O,Rd=new O,wn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Uo.subVectors(t,this.center);let e=Uo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Uo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Uo.copy(t.center).add(Rd)),this.expandByPoint(Uo.copy(t.center).sub(Rd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nv=0,Bi=new Ot,Pd=new Zn,ya=new O,wi=new ye,Fo=new ye,rs=new O,Oc=new O,Bc=new O,Ue=class i extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nv(t)?el:tl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bi.makeRotationFromQuaternion(t),this.applyMatrix4(Bi),this}rotateX(t){return Bi.makeRotationX(t),this.applyMatrix4(Bi),this}rotateY(t){return Bi.makeRotationY(t),this.applyMatrix4(Bi),this}rotateZ(t){return Bi.makeRotationZ(t),this.applyMatrix4(Bi),this}translate(t,e,n){return Bi.makeTranslation(t,e,n),this.applyMatrix4(Bi),this}scale(t,e,n){return Bi.makeScale(t,e,n),this.applyMatrix4(Bi),this}lookAt(t){return Pd.lookAt(t),Pd.updateMatrix(),this.applyMatrix4(Pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ya).negate(),this.translate(ya.x,ya.y,ya.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ye);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wi.setFromBufferAttribute(r),this.morphTargetsRelative?(Oc.addVectors(this.boundingBox.min,wi.min),Bc.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(Oc),this.boundingBox.expandByPoint(Bc)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(wi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fo.setFromBufferAttribute(o),this.morphTargetsRelative?(Oc.addVectors(wi.min,Fo.min),Bc.addVectors(wi.max,Fo.max),wi.expandByPoint(Oc),wi.expandByPoint(Bc)):(wi.expandByPoint(Fo.min),wi.expandByPoint(Fo.max))}wi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)rs.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(rs));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)rs.fromBufferAttribute(o,c),l&&(ya.fromBufferAttribute(t,c),rs.add(ya)),s=Math.max(s,n.distanceToSquared(rs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new O,l[A]=new O;let h=new O,u=new O,f=new O,d=new mt,g=new mt,y=new mt,m=new O,p=new O;function _(A,E,T){c[A]=c[E]=c[T]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,T),d.fromBufferAttribute(r,A),g.fromBufferAttribute(r,E),y.fromBufferAttribute(r,T),u.sub(h),f.sub(h),g.sub(d),y.sub(d);let C=1/(g.x*y.y-y.x*g.y);isFinite(C)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(C),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(C),o[A].add(m),o[E].add(m),o[T].add(m),l[A].add(p),l[E].add(p),l[T].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,E=M.length;A<E;++A){let T=M[A],C=T.start,R=T.count;for(let L=C,U=Math.min(t.count,C+R);L<U;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new O,b=new O,w=new O,x=new O;function S(A){w.fromBufferAttribute(s,A),x.copy(w);let E=o[A];v.copy(E),v.sub(w.multiplyScalar(w.dot(E))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),b.crossVectors(x,E);let C=b.dot(l[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,C)}for(let A=0,E=n.count;A<E;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rs.fromBufferAttribute(t,e),rs.normalize(),t.setXYZ(e,rs.x,rs.y,rs.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Xe(f,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},nl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ap,this.updateRanges=[],this.version=0,this.uuid=Vs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Pg(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Vs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ni=new O,Ai=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?kh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){jo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){jo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pp(t,this.data.array)}},Id=new O,Dv=new O,Uv=new te,An=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Id.subVectors(n,e).cross(Dv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Id),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Uv.getNormalMatrix(t),s=this.coplanarPoint(Id).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fv=0,zi=class extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=$a,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ap,this.blendDst=op,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=z0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gu,this.stencilZFail=gu,this.stencilZPass=gu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new An().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ba=class extends zi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_a,Oo=new O,va=new O,Ma=new O,Sa=new mt,Bo=new mt,K0=new Ot,kc=new O,ko=new O,zc=new O,Ig=new mt,Ld=new mt,Lg=new mt,il=class extends Zn{constructor(t=new Ba){if(super(),this.isSprite=!0,this.type="Sprite",_a===void 0){_a=new Ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nl(e,5);_a.setIndex([0,1,2,0,2,3]),_a.setAttribute("position",new Ai(n,3,0,!1)),_a.setAttribute("uv",new Ai(n,2,3,!1))}this.geometry=_a,this.material=t,this.center=new mt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),va.setFromMatrixScale(this.matrixWorld),K0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ma.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&va.multiplyScalar(-Ma.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Vc(kc.set(-.5,-.5,0),Ma,a,va,s,r),Vc(ko.set(.5,-.5,0),Ma,a,va,s,r),Vc(zc.set(.5,.5,0),Ma,a,va,s,r),Ig.set(0,0),Ld.set(1,0),Lg.set(1,1);let o=t.ray.intersectTriangle(kc,ko,zc,!1,Oo);if(o===null&&(Vc(ko.set(-.5,.5,0),Ma,a,va,s,r),Ld.set(0,1),o=t.ray.intersectTriangle(kc,zc,ko,!1,Oo),o===null))return;let l=t.ray.origin.distanceTo(Oo);l<t.near||l>t.far||e.push({distance:l,point:Oo.clone(),uv:gi.getInterpolation(Oo,kc,ko,zc,Ig,Ld,Lg,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Vc(i,t,e,n,s,r){Sa.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Bo.x=r*Sa.x-s*Sa.y,Bo.y=s*Sa.x+r*Sa.y):Bo.copy(Sa),i.copy(t),i.x+=Bo.x,i.y+=Bo.y,i.applyMatrix4(K0)}var Ls=new O,Nd=new O,Hc=new O,Gc=new O,Us=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ls.copy(this.origin).addScaledVector(this.direction,e),Ls.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nd.copy(t).add(e).multiplyScalar(.5),Hc.copy(e).sub(t).normalize(),Gc.copy(this.origin).sub(Nd);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Hc),o=Gc.dot(this.direction),l=-Gc.dot(Hc),c=Gc.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nd).addScaledVector(Hc,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ls.subVectors(t.center,this.origin);let n=Ls.dot(this.direction),s=Ls.dot(Ls)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ls)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,g=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=n.x-a.x,_=n.y-a.y,M=n.z-a.z,v=Math.abs(l),b=Math.abs(c),w=Math.abs(h),x,S,A,E,T,C,R,L,U,z,G,K;if(v>=b&&v>=w?(A=l,C=u,U=g,K=p,l>=0?(x=c,S=h,E=f,T=d,R=y,L=m,z=_,G=M):(x=h,S=c,E=d,T=f,R=m,L=y,z=M,G=_)):b>=w?(A=c,C=f,U=y,K=_,c>=0?(x=h,S=l,E=d,T=u,R=m,L=g,z=M,G=p):(x=l,S=h,E=u,T=d,R=g,L=m,z=p,G=M)):(A=h,C=d,U=m,K=M,h>=0?(x=l,S=c,E=u,T=f,R=g,L=y,z=p,G=_):(x=c,S=l,E=f,T=u,R=y,L=g,z=_,G=p)),A===0)return null;let q=x/A,et=S/A,ft=1/A,wt=E-q*C,Dt=T-et*C,at=R-q*U,Mt=L-et*U,It=z-q*K,Vt=G-et*K,At=It*Mt-Vt*at,Wt=wt*Vt-Dt*It,Be=at*Dt-Mt*wt;if(s){if(At<0||Wt<0||Be<0)return null}else if((At<0||Wt<0||Be<0)&&(At>0||Wt>0||Be>0))return null;let kt=At+Wt+Be;if(kt===0)return null;let se=ft*(At*C+Wt*U+Be*K);return(kt>0?se<0:se>0)?null:this.at(se/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ei=class extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ng=new Ot,Br=new Us,Wc=new wn,Dg=new O,Xc=new O,qc=new O,Yc=new O,Ug=new O,Fg=new O,Og=new O,$c=new mt,Zc=new mt,Jc=new mt,Dd=new _e,Kc=new _e,Bg=new O,jc=new O,ie=class extends Zn{constructor(t=new Ue,e=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Kc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Dd.fromBufferAttribute(a[c],e),o?Kc.addScaledVector(Dd,u):Kc.addScaledVector(Dd.sub(n),u))}n.add(Kc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wc.copy(n.boundingSphere),Wc.applyMatrix4(r),Br.copy(t.ray).recast(t.near),!(Wc.containsPoint(Br.origin)===!1&&(Br.intersectSphere(Wc,Dg)===null||Br.origin.distanceToSquared(Dg)>(t.far-t.near)**2))&&(Ng.copy(r).invert(),Br.copy(t.ray).applyMatrix4(Ng),!(n.boundingBox!==null&&Br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Br)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,b=M;v<b;v+=3){let w=o.getX(v),x=o.getX(v+1),S=o.getX(v+2);s=Qc(this,p,t,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let _=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=Qc(this,a,t,n,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,b=M;v<b;v+=3){let w=v,x=v+1,S=v+2;s=Qc(this,p,t,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let _=m,M=m+1,v=m+2;s=Qc(this,a,t,n,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ov(i,t,e,n,s,r,a,o){let l;if(t.side===Fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ki,o),l===null)return null;jc.copy(o),jc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jc);return c<e.near||c>e.far?null:{distance:c,point:jc.clone(),object:i}}function Qc(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Xc),i.getVertexAttribute("position",l,qc),i.getVertexAttribute("position",c,Yc);let h=Ov(i,t,e,n,Xc,qc,Yc,Bg);if(h){let u=new O;gi.getBarycoord(Bg,Xc,qc,Yc,u),s&&(i.getVertexAttribute("uv",o,$c),i.getVertexAttribute("uv",l,Zc),i.getVertexAttribute("uv",c,Jc),h.uv=new mt().addScaledVector($c,u.x).addScaledVector(Zc,u.y).addScaledVector(Jc,u.z)),r&&(i.getVertexAttribute("uv1",o,$c),i.getVertexAttribute("uv1",l,Zc),i.getVertexAttribute("uv1",c,Jc),h.uv1=new mt().addScaledVector($c,u.x).addScaledVector(Zc,u.y).addScaledVector(Jc,u.z)),a&&(i.getVertexAttribute("normal",o,Ug),i.getVertexAttribute("normal",l,Fg),i.getVertexAttribute("normal",c,Og),h.normal=new O().addScaledVector(Ug,u.x).addScaledVector(Fg,u.y).addScaledVector(Og,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new O,materialIndex:0};gi.getNormal(Xc,qc,Yc,f.normal),h.face=f,h.barycoord=u}return h}var hs=class extends ci{constructor(t=null,e=1,n=1,s,r,a,o,l,c=we,h=we,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sr=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ba=new Ot,kg=new Ot,tu=[],zg=new ye,Bv=new Ot,zo=new ie,Vo=new wn,sl=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ye),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ba),zg.copy(t.boundingBox).applyMatrix4(ba),this.boundingBox.union(zg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ba),Vo.copy(t.boundingSphere).applyMatrix4(ba),this.boundingSphere.union(Vo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(n),t.ray.intersectsSphere(Vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ba),kg.multiplyMatrices(n,ba),zo.matrixWorld=kg,zo.raycast(t,tu);for(let a=0,o=tu.length;a<o;a++){let l=tu[a];l.instanceId=r,l.object=this,e.push(l)}tu.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hs(new Float32Array(s*this.count),s,this.count,ah,Dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},kr=new wn,kv=new mt(.5,.5),eu=new O,Fs=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,a=new An){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ki,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],y=r[9],m=r[10],p=r[11],_=r[12],M=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-a,d-h,p-g,b-_).normalize(),s[1].setComponents(c+a,d+h,p+g,b+_).normalize(),s[2].setComponents(c+o,d+u,p+y,b+M).normalize(),s[3].setComponents(c-o,d-u,p-y,b-M).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,p-m,b-v).normalize();else if(s[4].setComponents(c-l,d-f,p-m,b-v).normalize(),e===ki)s[5].setComponents(c+l,d+f,p+m,b+v).normalize();else if(e===La)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(t){kr.center.set(0,0,0);let e=kv.distanceTo(t.center);return kr.radius=.7071067811865476+e,kr.applyMatrix4(t.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(eu.x=s.normal.x>0?t.max.x:t.min.x,eu.y=s.normal.y>0?t.max.y:t.min.y,eu.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(eu)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vg=new Ot,rl=class i{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Vg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fs),n[s].setFromProjectionMatrix(Vg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};function zv(i,t){return i-t}function Vv(i,t){return i.z-t.z}function Hv(i,t){return t.z-i.z}var Yd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},mi=new Ot,Gv=new Jt(1,1,1),Wv=new Fs,Xv=new rl,nu=new ye,as=new wn,Ud=new O,Hg=new O,Gg=new O,qv=new O,Fd=new Yd,$n=new ie,iu=[];function Yv(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,i.getComponent(r,a))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function os(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var al=class extends ie{constructor(t,e,n=e*2,s){super(new Ue,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new hs(e,t,t,Il,yi)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new hs(e,t,t,oi,Dn);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new hs(e,t,t,oi,Dn);n.colorSpace=me.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new Xe(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new Xe(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=t.getAttribute(n),r=e.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ye);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,mi),this.getBoundingBoxAt(r,nu).applyMatrix4(mi),t.union(nu)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,mi),this.getBoundingSphereAt(r,as).applyMatrix4(mi),t.union(as)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(s=gg(this._availableInstanceIds),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;mi.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Gv.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=gg(this._availableGeometryIds),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(s&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),f=n.getAttribute(h);Yv(u,f,l);let d=u.itemSize;for(let g=u.count,y=c;g<y;g++){let m=l+g;for(let p=0;p<d;p++)f.setComponent(m,p,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(s){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,mg(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,mg(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,g=d.array,y=t-u;for(let m=h;m<h+f;m++)g[m]=g[m]+y;d.array.copyWithin(e,h,h+f),d.addUpdateRange(e,f),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let g=f[d],{array:y,itemSize:m}=g;y.copyWithin(t*m,h*m,(h+u)*m),g.addUpdateRange(t*m,u*m),g.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new ye,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Ud.fromBufferAttribute(o,h))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new wn;this.getBoundingBoxAt(t,nu),nu.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Ud.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Ud))}r.radius=Math.sqrt(l),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(zv);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);os(this._multiDrawCounts,s),os(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);os(this._mergedDrawCounts,a),os(this._mergedDrawStarts,o),os(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),os(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),os(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),os(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ue,this._initializeGeometry(r));let a=this.geometry;r.index&&os(r.index.array,a.index.array);for(let o in r.attributes)os(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(r),t.ray.intersectsSphere(as)!==!1){$n.material=this.material,$n.geometry.index=a.index,$n.geometry.attributes=a.attributes,$n.geometry.boundingBox===null&&($n.geometry.boundingBox=new ye),$n.geometry.boundingSphere===null&&($n.geometry.boundingSphere=new wn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=s[c];$n.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,$n.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,$n.geometry.boundingBox),this.getBoundingSphereAt(c,$n.geometry.boundingSphere),$n.raycast(t,iu);for(let u=0,f=iu.length;u<f;u++){let d=iu[u];d.object=this,d.batchId=o,e.push(d)}iu.length=0}$n.material=null,$n.geometry.index=null,$n.geometry.attributes={},$n.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,s="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,f=this._mergedDrawStarts,d=this._mergedDrawCounts,g=this._mergedDrawInstanceCounts,y=this._geometryInfo,m=this.perObjectFrustumCulled,p=r.image.data,_=t.isArrayCamera?Xv:Wv;m&&(t.isArrayCamera?_.setFromArrayCamera(t):(mi.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(mi,t.coordinateSystem,t.reversedDepth)));let M=0,v=0;if(this.sortObjects){mi.copy(this.matrixWorld).invert(),Hg.setFromMatrixPosition(t.matrixWorld).applyMatrix4(mi),Gg.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(mi);for(let x=0,S=c.length;x<S;x++)if(c[x].visible&&c[x].active){let A=c[x].geometryIndex;this.getMatrixAt(x,mi),this.getBoundingSphereAt(A,as).applyMatrix4(mi);let E=!1;if(m&&(E=!_.intersectsSphere(as)),!E){let T=y[A],C=qv.subVectors(as.center,Hg).dot(Gg);Fd.push(T.start,T.count,C,x)}}let b=Fd.list,w=this.customSort;w===null?b.sort(n.transparent?Hv:Vv):w.call(this,b,t);for(let x=0,S=b.length;x<S;x++){let A=b[x],E=A.start*o*l,T=A.count*l;s==="merged"?v>0&&f[v-1]===E&&d[v-1]===T?g[v-1]++:(f[v]=E,d[v]=T,g[v]=1,v++):(h[M]=E,u[M]=T),p[M]=A.index,M++}Fd.reset()}else for(let b=0,w=c.length;b<w;b++)if(c[b].visible&&c[b].active){let x=c[b].geometryIndex,S=!1;if(m&&(this.getMatrixAt(b,mi),this.getBoundingSphereAt(x,as).applyMatrix4(mi),S=!_.intersectsSphere(as)),!S){let A=y[x],E=A.start*o*l,T=A.count*l;s==="merged"?v>0&&f[v-1]===E&&d[v-1]===T?g[v-1]++:(f[v]=E,d[v]=T,g[v]=1,v++):(h[M]=E,u[M]=T),p[M]=b,M++}}r.needsUpdate=!0,this._multiDrawCount=M,this._mergedDrawCount=v,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,s,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(t,e,n,s,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}},Ru=class extends zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pu=new O,Iu=new O,Wg=new Ot,Ho=new Us,su=new wn,Od=new O,Xg=new O,rr=class extends Zn{constructor(t=new Ue,e=new Ru){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Pu.fromBufferAttribute(e,s-1),Iu.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Pu.distanceTo(Iu);t.setAttribute("lineDistance",new Qt(n,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),su.copy(n.boundingSphere),su.applyMatrix4(s),su.radius+=r,t.ray.intersectsSphere(su)===!1)return;Wg.copy(s).invert(),Ho.copy(t.ray).applyMatrix4(Wg);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=d,m=g-1;y<m;y+=c){let p=h.getX(y),_=h.getX(y+1),M=ru(this,t,Ho,l,p,_,y);M&&e.push(M)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(d),p=ru(this,t,Ho,l,y,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let y=d,m=g-1;y<m;y+=c){let p=ru(this,t,Ho,l,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=ru(this,t,Ho,l,g-1,d,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ru(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Pu.fromBufferAttribute(o,s),Iu.fromBufferAttribute(o,r),e.distanceSqToSegment(Pu,Iu,Od,Xg)>n)return;Od.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Od);if(!(c<t.near||c>t.far))return{distance:c,point:Xg.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var qg=new O,Yg=new O,ka=class extends rr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)qg.fromBufferAttribute(e,s),Yg.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qg.distanceTo(Yg);t.setAttribute("lineDistance",new Qt(n,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},za=class extends rr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Lu=class extends zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$g=new Ot,$d=new Us,au=new wn,ou=new O,Va=class extends Zn{constructor(t=new Ue,e=new Lu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),au.copy(n.boundingSphere),au.applyMatrix4(s),au.radius+=r,t.ray.intersectsSphere(au)===!1)return;$g.copy(s).invert(),$d.copy(t.ray).applyMatrix4($g);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,y=d;g<y;g++){let m=c.getX(g);ou.fromBufferAttribute(u,m),Zg(ou,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,y=d;g<y;g++)ou.fromBufferAttribute(u,g),Zg(ou,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zg(i,t,e,n,s,r,a){let o=$d.distanceSqToPoint(i);if(o<e){let l=new O;$d.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ol=class extends ci{constructor(t=[],e=ks,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zr=class extends ci{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ji=class extends ci{constructor(t,e,n=yi,s,r,a,o=we,l=we,c,h=fs,u=1){if(h!==fs&&h!==gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ua(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ll=class extends Ji{constructor(t,e=yi,n=ks,s,r,a=we,o=we,l,c=fs){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},cl=class extends ci{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ar=class i extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function g(y,m,p,_,M,v,b,w,x,S,A){let E=v/x,T=b/S,C=v/2,R=b/2,L=w/2,U=x+1,z=S+1,G=0,K=0,q=new O;for(let et=0;et<z;et++){let ft=et*T-R;for(let wt=0;wt<U;wt++){let Dt=wt*E-C;q[y]=Dt*_,q[m]=ft*M,q[p]=L,c.push(q.x,q.y,q.z),q[y]=0,q[m]=0,q[p]=w>0?1:-1,h.push(q.x,q.y,q.z),u.push(wt/x),u.push(1-et/S),G+=1}}for(let et=0;et<S;et++)for(let ft=0;ft<x;ft++){let wt=f+ft+U*et,Dt=f+ft+U*(et+1),at=f+(ft+1)+U*(et+1),Mt=f+(ft+1)+U*et;l.push(wt,Dt,Mt),l.push(Dt,at,Mt),K+=6}o.addGroup(d,K,A),d+=K,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Vr=class i extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,y=[],m=n/2,p=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function _(){let v=new O,b=new O,w=0,x=(e-t)/n;for(let S=0;S<=r;S++){let A=[],E=S/r,T=E*(e-t)+t;for(let C=0;C<=s;C++){let R=C/s,L=R*l+o,U=Math.sin(L),z=Math.cos(L);b.x=T*U,b.y=-E*n+m,b.z=T*z,u.push(b.x,b.y,b.z),v.set(U,x,z).normalize(),f.push(v.x,v.y,v.z),d.push(R,1-E),A.push(g++)}y.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){let E=y[A][S],T=y[A+1][S],C=y[A+1][S+1],R=y[A][S+1];(t>0||A!==0)&&(h.push(E,T,R),w+=3),(e>0||A!==r-1)&&(h.push(T,C,R),w+=3)}c.addGroup(p,w,0),p+=w}function M(v){let b=g,w=new mt,x=new O,S=0,A=v===!0?t:e,E=v===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*E,0),f.push(0,E,0),d.push(.5,.5),g++;let T=g;for(let C=0;C<=s;C++){let L=C/s*l+o,U=Math.cos(L),z=Math.sin(L);x.x=A*z,x.y=m*E,x.z=A*U,u.push(x.x,x.y,x.z),f.push(0,E,0),w.x=U*.5+.5,w.y=z*.5*E+.5,d.push(w.x,w.y),g++}for(let C=0;C<s;C++){let R=b+C,L=T+C;v===!0?h.push(L,L+1,R):h.push(L+1,L,R),S+=3}c.addGroup(p,S,v===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Nu=class i extends Ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new O,v=new O,b=new O;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],v),d(e[w+2],b),l(M,v,b,_)}function l(_,M,v,b){let w=b+1,x=[];for(let S=0;S<=w;S++){x[S]=[];let A=_.clone().lerp(v,S/w),E=M.clone().lerp(v,S/w),T=w-S;for(let C=0;C<=T;C++)C===0&&S===w?x[S][C]=A:x[S][C]=A.clone().lerp(E,C/T)}for(let S=0;S<w;S++)for(let A=0;A<2*(w-S)-1;A++){let E=Math.floor(A/2);A%2===0?(f(x[S][E+1]),f(x[S+1][E]),f(x[S][E])):(f(x[S][E+1]),f(x[S+1][E+1]),f(x[S+1][E]))}}function c(_){let M=new O;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let _=new O;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=m(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;a.push(v,1-b)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let M=a[_+0],v=a[_+2],b=a[_+4],w=Math.max(M,v,b),x=Math.min(M,v,b);w>.9&&x<.1&&(M<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),b<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){let _=new O,M=new O,v=new O,b=new O,w=new mt,x=new mt,S=new mt;for(let A=0,E=0;A<r.length;A+=9,E+=6){_.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),w.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),b.copy(_).add(M).add(v).divideScalar(3);let T=m(b);y(w,E+0,_,T),y(x,E+2,M,T),y(S,E+4,v,T)}}function y(_,M,v,b){b<0&&_.x===1&&(a[M]=_.x-1),v.x===0&&v.z===0&&(a[M]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new mt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new Ot;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ee(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ee(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ha=class extends Ci{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Du=class extends Ha{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ip(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Jg=new O,Kg=new O,Bd=new Ip,kd=new Ip,zd=new Ip,Uu=class extends Ci{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Kg.subVectors(s[0],s[1]).add(s[0]),c=Kg);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Jg.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Jg),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Bd.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,y,m),kd.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,y,m),zd.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Bd.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),kd.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),zd.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Bd.calc(l),kd.calc(l),zd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function jg(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function $v(i,t){let e=1-i;return e*e*t}function Zv(i,t){return 2*(1-i)*i*t}function Jv(i,t){return i*i*t}function qo(i,t,e,n){return $v(i,t)+Zv(i,e)+Jv(i,n)}function Kv(i,t){let e=1-i;return e*e*e*t}function jv(i,t){let e=1-i;return 3*e*e*i*t}function Qv(i,t){return 3*(1-i)*i*i*t}function tM(i,t){return i*i*i*t}function Yo(i,t,e,n,s){return Kv(i,t)+jv(i,e)+Qv(i,n)+tM(i,s)}var ul=class extends Ci{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yo(t,s.x,r.x,a.x,o.x),Yo(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fu=class extends Ci{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yo(t,s.x,r.x,a.x,o.x),Yo(t,s.y,r.y,a.y,o.y),Yo(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hl=class extends Ci{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ou=class extends Ci{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends Ci{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qo(t,s.x,r.x,a.x),qo(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bu=class extends Ci{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qo(t,s.x,r.x,a.x),qo(t,s.y,r.y,a.y),qo(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(jg(o,l.x,c.x,h.x,u.x),jg(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},Qg=Object.freeze({__proto__:null,ArcCurve:Du,CatmullRomCurve3:Uu,CubicBezierCurve:ul,CubicBezierCurve3:Fu,EllipseCurve:Ha,LineCurve:hl,LineCurve3:Ou,QuadraticBezierCurve:fl,QuadraticBezierCurve3:Bu,SplineCurve:dl}),ku=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qg[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Qg[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},pl=class extends ku{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new hl(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fl(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ul(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new dl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ha(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ga=class extends pl{constructor(t){super(t),this.uuid=Vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new pl().fromJSON(s))}return this}};function eM(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=j0(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=aM(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ml(r,a,e,o,l,c,0),a}function j0(i,t,e,n,s){let r;if(s===xM(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=t0(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=t0(a/n|0,i[a],i[a+1],r);return r&&Wa(r,r.next)&&(xl(r),r=r.next),r}function Hr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wa(e,e.next)||on(e.prev,e,e.next)===0)){if(xl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ml(i,t,e,n,s,r,a){if(!i)return;!a&&r&&hM(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?iM(i,n,s,r):nM(i)){t.push(l.i,i.i,c.i),xl(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=sM(Hr(i),t),ml(i,t,e,n,s,r,2)):a===2&&rM(i,t,e,n,s,r):ml(Hr(i),t,e,n,s,r,1);break}}}function nM(i){let t=i.prev,e=i,n=i.next;if(on(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Go(s,o,r,l,a,c,g.x,g.y)&&on(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function iM(i,t,e,n){let s=i.prev,r=i,a=i.next;if(on(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(h,u,f),y=Math.max(o,l,c),m=Math.max(h,u,f),p=Zd(d,g,t,e,n),_=Zd(y,m,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=_;){if(M.x>=d&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Go(o,h,l,u,c,f,M.x,M.y)&&on(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Go(o,h,l,u,c,f,v.x,v.y)&&on(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Go(o,h,l,u,c,f,M.x,M.y)&&on(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Go(o,h,l,u,c,f,v.x,v.y)&&on(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function sM(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Wa(n,s)&&tx(n,e,e.next,s)&&gl(n,s)&&gl(s,n)&&(t.push(n.i,e.i,s.i),xl(e),xl(e.next),e=i=s),e=e.next}while(e!==i);return Hr(e)}function rM(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pM(a,o)){let l=ex(a,o);a=Hr(a,a.next),l=Hr(l,l.next),ml(a,t,e,n,s,r,0),ml(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function aM(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=j0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(dM(c))}s.sort(oM);for(let r=0;r<s.length;r++)e=lM(s[r],e);return e}function oM(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function lM(i,t){let e=cM(i,t);if(!e)return t;let n=ex(e,i);return Hr(n,n.next),Hr(e,e.next)}function cM(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Wa(i,e))return e;do{if(Wa(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Q0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);gl(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&uM(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function uM(i,t){return on(i.prev,i,t.prev)<0&&on(t.next,i,i.next)<0}function hM(i,t,e,n){let s=i;do s.z===0&&(s.z=Zd(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,fM(s)}function fM(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Zd(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function dM(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Q0(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Go(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Q0(i,t,e,n,s,r,a,o)}function pM(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!mM(i,t)&&(gl(i,t)&&gl(t,i)&&gM(i,t)&&(on(i.prev,i,t.prev)||on(i,t.prev,t))||Wa(i,t)&&on(i.prev,i,i.next)>0&&on(t.prev,t,t.next)>0)}function on(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wa(i,t){return i.x===t.x&&i.y===t.y}function tx(i,t,e,n){let s=cu(on(i,t,e)),r=cu(on(i,t,n)),a=cu(on(e,n,i)),o=cu(on(e,n,t));return!!(s!==r&&a!==o||s===0&&lu(i,e,t)||r===0&&lu(i,n,t)||a===0&&lu(e,i,n)||o===0&&lu(e,t,n))}function lu(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function cu(i){return i>0?1:i<0?-1:0}function mM(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&tx(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function gl(i,t){return on(i.prev,i,i.next)<0?on(i,t,i.next)>=0&&on(i,i.prev,t)>=0:on(i,t,i.prev)<0||on(i,i.next,t)<0}function gM(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ex(i,t){let e=Jd(i.i,i.x,i.y),n=Jd(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function t0(i,t,e,n){let s=Jd(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xM(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Kd=class{static triangulate(t,e,n=2){return eM(t,e,n)}},Ti=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];e0(t),n0(n,t);let a=t.length;e.forEach(e0);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,n0(n,e[l]);let o=Kd.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function e0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function n0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var yl=class i extends Nu{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ri=class i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let _=p*f-a;for(let M=0;M<c;M++){let v=M*u-r;g.push(v,-_,0),y.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let M=_+c*p,v=_+c*(p+1),b=_+1+c*(p+1),w=_+1+c*p;d.push(M,v,w),d.push(v,b,w)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var _l=class i extends Ue{constructor(t=new Ga([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;Ti.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];Ti.isClockWise(_)===!0&&(g[m]=_.reverse())}let y=Ti.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];d=d.concat(_)}for(let m=0,p=d.length;m<p;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,p=y.length;m<p;m++){let _=y[m],M=_[0]+u,v=_[1]+u,b=_[2]+u;n.push(M,v,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return yM(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function yM(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var vl=class i extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,f=new O,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let _=[],M=p/n,v=a+M*o,b=t*Math.cos(v),w=Math.sqrt(t*t-b*b),x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let A=S/e,E=s+A*r;u.x=-w*Math.cos(E),u.y=b,u.z=w*Math.sin(E),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(A+x,1-M),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let M=h[p][_+1],v=h[p][_],b=h[p+1][_],w=h[p+1][_+1];(p!==0||a>0)&&d.push(M,v,w),(p!==n-1||l<Math.PI)&&d.push(v,b,w)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ml=class extends Ue{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new O,r=new O;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let g=f,y=Math.min(o.count,f+d);g<y;g+=3)for(let m=0;m<3;m++){let p=o.getX(g+m),_=o.getX(g+(m+1)%3);s.fromBufferAttribute(a,p),r.fromBufferAttribute(a,_),i0(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),i0(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Qt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function i0(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function Yr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(s0(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(s0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Jn(i){let t={};for(let e=0;e<i.length;e++){let n=Yr(i[e]);for(let s in n)t[s]=n[s]}return t}function s0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _M(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Vl={clone:Yr,merge:Jn},vM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,MM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vM,this.fragmentShader=MM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yr(t.uniforms),this.uniformsGroups=_M(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zu=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var or=class extends zi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Pi=class extends zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.combine=eh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xa=class extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=B0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vu=class extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uu(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var lr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hu=class extends lr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wd,endingEnd:Wd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xd:r=t,o=2*e-n;break;case qd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xd:a=t,l=2*n-e;break;case qd:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,_=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*y+.5*g,v=d*m-d*y;for(let b=0;b!==o;++b)r[b]=p*a[h+b]+_*a[c+b]+M*a[l+b]+v*a[u+b];return r}},Gu=class extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Wu=class extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xu=class extends lr{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),y=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*g;return r}let f=o*2,d=t-1;for(let g=0;g!==o;++g){let y=a[c+g],m=a[l+g],p=d*f+g*2,_=u[p],M=u[p+1],v=t*f+g*2,b=h[v],w=h[v+1],x=bM(n,e,_,b,s);r[g]=nx(x,y,M,w,m)}return r}};function nx(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function SM(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function bM(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=nx(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=SM(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wa(e,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wa(t.times,Array),values:wa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),uu(t.settings)&&(n.settings={inTangents:wa(t.settings.inTangents,Array),outTangents:wa(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $o:e=this.InterpolantFactoryMethodDiscrete;break;case Tu:e=this.InterpolantFactoryMethodLinear;break;case mu:e=this.InterpolantFactoryMethodSmooth;break;case Gd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return Tu;case this.InterpolantFactoryMethodSmooth:return mu;case this.InterpolantFactoryMethodBezier:return Gd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;uu(this.settings)&&(r0(this.settings.inTangents,t),r0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;uu(this.settings)&&(a0(this.settings.inTangents,t),a0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&sv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mu,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[f+g]||y!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,uu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function r0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function a0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Tu;var cr=class extends Ii{constructor(t,e,n){super(t,e,n)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=$o;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var qu=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}};qu.prototype.ValueTypeName="color";var Yu=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}};Yu.prototype.ValueTypeName="number";var $u=class extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)li.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sl=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $u(this.times,this.values,this.getValueSize(),t)}};Sl.prototype.ValueTypeName="quaternion";Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends Ii{constructor(t,e,n){super(t,e,n)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=$o;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Zu=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}};Zu.prototype.ValueTypeName="vector";var Ju=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ix=new Ju,Ku=class{constructor(t){this.manager=t!==void 0?t:ix,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ku.DEFAULT_MATERIAL_NAME="__DEFAULT";var bl=class extends Zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Vd=new Ot,o0=new O,l0=new O,ju=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;o0.setFromMatrixPosition(t.matrixWorld),e.position.copy(o0),l0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(l0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===La||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Vd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},hu=new O,fu=new li,ls=new O,wl=class extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(hu,fu,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hu,fu,ls.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(hu,fu,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hu,fu,ls.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ir=new O,c0=new mt,u0=new mt,si=class extends wl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(Wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ir.x,ir.y).multiplyScalar(-t/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ir.x,ir.y).multiplyScalar(-t/ir.z)}getViewSize(t,e){return this.getViewBounds(t,c0,u0),e.subVectors(u0,c0)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Os=class extends wl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jd=class extends ju{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tl=class extends bl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zn.DEFAULT_UP),this.updateMatrix(),this.target=new Zn,this.shadow=new jd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Al=class extends bl{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var El=class extends Ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},hr=class extends nl{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Ta=-90,Aa=1,qa=class extends Zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new si(Ta,Aa,t,e);s.layers=this.layers,this.add(s);let r=new si(Ta,Aa,t,e);r.layers=this.layers,this.add(r);let a=new si(Ta,Aa,t,e);a.layers=this.layers,this.add(a);let o=new si(Ta,Aa,t,e);o.layers=this.layers,this.add(o);let l=new si(Ta,Aa,t,e);l.layers=this.layers,this.add(l);let c=new si(Ta,Aa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ki)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===La)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Qu=class extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Np="\\[\\]\\.:\\/",wM=new RegExp("["+Np+"]","g"),Dp="[^"+Np+"]",TM="[^"+Np.replace("\\.","")+"]",AM=/((?:WC+[\/:])*)/.source.replace("WC",Dp),EM=/(WCOD+)?/.source.replace("WCOD",TM),CM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dp),RM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dp),PM=new RegExp("^"+AM+EM+CM+RM+"$"),IM=["material","materials","bones","map"],du=["__proto__","constructor","prototype"],Qd=class{constructor(t,e,n){let s=n||nn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},nn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wM,"")}static parseTrackName(t){let e=PM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);IM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(du.includes(n)||du.includes(e.objectIndex)||du.includes(s)||du.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=Qd;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var EE=new Float32Array(1);var h0=new Ot,Cl=class{constructor(t,e,n=0,s=1/0){this.ray=new Us(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Fa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return h0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(h0),this}intersectObject(t,e=!0,n=[]){return tp(t,this,n,e),n.sort(f0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)tp(t[s],this,n,e);return n.sort(f0),n}};function f0(i,t){return i.distance-t.distance}function tp(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)tp(r[a],t,e,!0)}}var zp=class zp{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};zp.prototype.isMatrix2=!0;var ep=zp;var d0=new O,pu=new O,Ea=new O,Ca=new O,Hd=new O,LM=new O,NM=new O,Un=class{constructor(t=new O,e=new O){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){d0.subVectors(t,this.start),pu.subVectors(this.end,this.start);let n=pu.dot(pu);if(n===0)return 0;let r=pu.dot(d0)/n;return e&&(r=ee(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=LM,n=NM){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;Ea.subVectors(c,o),Ca.subVectors(h,l),Hd.subVectors(o,l);let u=Ea.dot(Ea),f=Ca.dot(Ca),d=Ca.dot(Hd);if(u<=s&&f<=s)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=s)r=0,a=d/f,a=ee(a,0,1);else{let g=Ea.dot(Hd);if(f<=s)a=0,r=ee(-g/u,0,1);else{let y=Ea.dot(Ca),m=u*f-y*y;m!==0?r=ee((y*d-g*f)/m,0,1):r=0,a=(y*r+d)/f,a<0?(a=0,r=ee(-g/u,0,1)):a>1&&(a=1,r=ee((y-g)/u,0,1))}}return e.copy(o).addScaledVector(Ea,r),n.copy(l).addScaledVector(Ca,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Up(i,t,e,n){let s=DM(n);switch(e){case Mp:return i*t;case ah:return i*t/s.components*s.byteLength;case Il:return i*t/s.components*s.byteLength;case dr:return i*t*2/s.components*s.byteLength;case oh:return i*t*2/s.components*s.byteLength;case Sp:return i*t*3/s.components*s.byteLength;case oi:return i*t*4/s.components*s.byteLength;case lh:return i*t*4/s.components*s.byteLength;case Ll:case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dl:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uh:case fh:return Math.max(i,16)*Math.max(t,8)/4;case ch:case hh:return Math.max(i,8)*Math.max(t,8)/2;case dh:case ph:case gh:case xh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mh:case Fl:case yh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _h:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Mh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Th:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ph:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Lh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nh:case Dh:case Uh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fh:case Oh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ol:case Bh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function DM(i){switch(i){case xi:case xp:return{byteLength:1,components:1};case Za:case yp:case Li:return{byteLength:2,components:1};case sh:case rh:return{byteLength:2,components:4};case yi:case ih:case Dn:return{byteLength:4,components:1};case _p:case vp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Tx(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function UM(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let y=f[d],m=f[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++d,f[d]=m)}f.length=d+1;for(let g=0,y=f.length;g<y;g++){let m=f[g];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var FM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,OM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,BM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,VM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,HM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,GM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,WM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,XM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$M=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ZM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,JM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,KM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,jM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,QM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,n1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,i1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,s1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,r1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,a1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,o1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h1="gl_FragColor = linearToOutputTexel( gl_FragColor );",f1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,m1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,g1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,y1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,b1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,E1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,C1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,N1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,D1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,U1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,F1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,B1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,X1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,j1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tS=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,eS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,rS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,hS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,yS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_S=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,vS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,MS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,SS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,bS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,TS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ES=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,CS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,RS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,PS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,IS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,LS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,NS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,DS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,US=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,FS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,HS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,GS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,WS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,XS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$S=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ZS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,JS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,QS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,tb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,nb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ib=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ab=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ob=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ub=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,db=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,he={alphahash_fragment:FM,alphahash_pars_fragment:OM,alphamap_fragment:BM,alphamap_pars_fragment:kM,alphatest_fragment:zM,alphatest_pars_fragment:VM,aomap_fragment:HM,aomap_pars_fragment:GM,batching_pars_vertex:WM,batching_vertex:XM,begin_vertex:qM,beginnormal_vertex:YM,bsdfs:$M,iridescence_fragment:ZM,bumpmap_pars_fragment:JM,clipping_planes_fragment:KM,clipping_planes_pars_fragment:jM,clipping_planes_pars_vertex:QM,clipping_planes_vertex:t1,color_fragment:e1,color_pars_fragment:n1,color_pars_vertex:i1,color_vertex:s1,common:r1,defaultnormal_vertex:a1,displacementmap_pars_vertex:o1,displacementmap_vertex:l1,emissivemap_fragment:c1,emissivemap_pars_fragment:u1,colorspace_fragment:h1,colorspace_pars_fragment:f1,envmap_fragment:d1,envmap_common_pars_fragment:p1,envmap_pars_fragment:m1,envmap_pars_vertex:g1,envmap_physical_pars_fragment:E1,envmap_vertex:x1,fog_vertex:y1,fog_pars_vertex:_1,fog_fragment:v1,fog_pars_fragment:M1,gradientmap_pars_fragment:S1,lightmap_pars_fragment:b1,lights_lambert_fragment:w1,lights_lambert_pars_fragment:T1,lights_pars_begin:A1,lights_toon_fragment:C1,lights_toon_pars_fragment:R1,lights_phong_fragment:P1,lights_phong_pars_fragment:I1,lights_physical_fragment:L1,lights_physical_pars_fragment:N1,lights_fragment_begin:D1,lights_fragment_maps:U1,lights_fragment_end:F1,lightprobes_pars_fragment:O1,logdepthbuf_fragment:B1,logdepthbuf_pars_fragment:k1,logdepthbuf_pars_vertex:z1,logdepthbuf_vertex:V1,map_fragment:H1,map_pars_fragment:G1,map_particle_fragment:W1,map_particle_pars_fragment:X1,metalnessmap_fragment:q1,metalnessmap_pars_fragment:Y1,morphinstance_vertex:$1,morphcolor_vertex:Z1,morphnormal_vertex:J1,morphtarget_pars_vertex:K1,morphtarget_vertex:j1,normal_fragment_begin:Q1,normal_fragment_maps:tS,normal_pars_fragment:eS,normal_pars_vertex:nS,normal_vertex:iS,normalmap_pars_fragment:sS,clearcoat_normal_fragment_begin:rS,clearcoat_normal_fragment_maps:aS,clearcoat_pars_fragment:oS,iridescence_pars_fragment:lS,opaque_fragment:cS,packing:uS,premultiplied_alpha_fragment:hS,project_vertex:fS,dithering_fragment:dS,dithering_pars_fragment:pS,roughnessmap_fragment:mS,roughnessmap_pars_fragment:gS,shadowmap_pars_fragment:xS,shadowmap_pars_vertex:yS,shadowmap_vertex:_S,shadowmask_pars_fragment:vS,skinbase_vertex:MS,skinning_pars_vertex:SS,skinning_vertex:bS,skinnormal_vertex:wS,specularmap_fragment:TS,specularmap_pars_fragment:AS,tonemapping_fragment:ES,tonemapping_pars_fragment:CS,transmission_fragment:RS,transmission_pars_fragment:PS,uv_pars_fragment:IS,uv_pars_vertex:LS,uv_vertex:NS,worldpos_vertex:DS,background_vert:US,background_frag:FS,backgroundCube_vert:OS,backgroundCube_frag:BS,cube_vert:kS,cube_frag:zS,depth_vert:VS,depth_frag:HS,distance_vert:GS,distance_frag:WS,equirect_vert:XS,equirect_frag:qS,linedashed_vert:YS,linedashed_frag:$S,meshbasic_vert:ZS,meshbasic_frag:JS,meshlambert_vert:KS,meshlambert_frag:jS,meshmatcap_vert:QS,meshmatcap_frag:tb,meshnormal_vert:eb,meshnormal_frag:nb,meshphong_vert:ib,meshphong_frag:sb,meshphysical_vert:rb,meshphysical_frag:ab,meshtoon_vert:ob,meshtoon_frag:lb,points_vert:cb,points_frag:ub,shadow_vert:hb,shadow_frag:fb,sprite_vert:db,sprite_frag:pb},Wl=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ol(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ar(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Bs});r.uniforms.tEquirect.value=e;let a=new ie(s,r),o=e.minFilter;return e.minFilter===Xr&&(e.minFilter=ai),new qa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Hh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qa(1,10,null),this._boxMesh=new ie(new ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ks||t.mapping===fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=rx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Gh(i,t,e){return new Wl(i,{minFilter:Xr,generateMipmaps:t,type:Li,colorSpace:Zo,depthBuffer:e})}function ja(i,t,e){return new dn({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Fn,blending:Bs,depthTest:!1,depthWrite:!1})}function sx(i){return ja(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function rx(i){return ja(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mb=256,ax=256,gb=512,Gp=class{constructor(t){this._cubeMapGenerator=new Hh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(kl(6/r),16),mb),o=Math.min(2*a,ax),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Gh(a,!1,!1),n.texture.minFilter=ai);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=xb());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ks||t.mapping===fr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(kl(s),ax),gb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function xb(){return ja("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Pt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},ui={basic:{uniforms:Jn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Jn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Jn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Jn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Jn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Jn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Jn([Pt.points,Pt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Jn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Jn([Pt.common,Pt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Jn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Jn([Pt.sprite,Pt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Jn([Pt.common,Pt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Jn([Pt.lights,Pt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ui.physical={uniforms:Jn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var zh={r:0,b:0,g:0},yb=new Ot,Ax=new te;Ax.set(-1,0,0,0,1,0,0,0,1);function _b(i,t,e,n,s,r){let a=new Jt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,g=null;function y(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let x=w.mapping;(x===ks||x===fr||x===Rl||x===Pl)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(b):w=t.get(w)}return w}function m(b){let w=b.background,x=d.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(b,x));let S=b.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){let A=w.image;if(!(A&&(w.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;g===null&&(g=new Gp(i)),x.renderTarget=g.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function p(b){let w=!1,x=y(b);x===null?M(a,o):x&&x.isColor&&(M(x,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,w){let x=y(w);x&&x.isCubeTexture?(c===void 0&&(c=new ie(new ar(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Yr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yb.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ax),c.material.toneMapped=me.getTransfer(x.colorSpace)!==De,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ie(new Ri(2,2),new dn({name:"BackgroundMaterial",uniforms:Yr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=me.getTransfer(x.colorSpace)!==De,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function M(b,w){b.getRGB(zh,Lp(i)),e.buffers.color.setClear(zh.r,zh.g,zh.b,w,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),o=w,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,M(a,o)},render:p,addToRenderList:_,dispose:v}}function vb(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(T,C,R,L,U){let z=!1,G=u(T,L,R,C);r!==G&&(r=G,c(r.object)),z=d(T,L,R,U),z&&g(T,L,R,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,v(T,C,R,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,C,R,L){let U=L.wireframe===!0,z=n[C.id];z===void 0&&(z={},n[C.id]=z);let G=T.isInstancedMesh===!0?T.id:0,K=z[G];K===void 0&&(K={},z[G]=K);let q=K[R.id];q===void 0&&(q={},K[R.id]=q);let et=q[U];return et===void 0&&(et=f(l()),q[U]=et),et}function f(T){let C=[],R=[],L=[];for(let U=0;U<e;U++)C[U]=0,R[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:L,object:T,attributes:{},index:null}}function d(T,C,R,L){let U=r.attributes,z=C.attributes,G=0,K=R.getAttributes();for(let q in K)if(K[q].location>=0){let ft=U[q],wt=z[q];if(wt===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(wt=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(wt=T.instanceColor)),ft===void 0||ft.attribute!==wt||wt&&ft.data!==wt.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function g(T,C,R,L){let U={},z=C.attributes,G=0,K=R.getAttributes();for(let q in K)if(K[q].location>=0){let ft=z[q];ft===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(ft=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(ft=T.instanceColor));let wt={};wt.attribute=ft,ft&&ft.data&&(wt.data=ft.data),U[q]=wt,G++}r.attributes=U,r.attributesNum=G,r.index=L}function y(){let T=r.newAttributes;for(let C=0,R=T.length;C<R;C++)T[C]=0}function m(T){p(T,0)}function p(T,C){let R=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;R[T]=1,L[T]===0&&(i.enableVertexAttribArray(T),L[T]=1),U[T]!==C&&(i.vertexAttribDivisor(T,C),U[T]=C)}function _(){let T=r.newAttributes,C=r.enabledAttributes;for(let R=0,L=C.length;R<L;R++)C[R]!==T[R]&&(i.disableVertexAttribArray(R),C[R]=0)}function M(T,C,R,L,U,z,G){G===!0?i.vertexAttribIPointer(T,C,R,U,z):i.vertexAttribPointer(T,C,R,L,U,z)}function v(T,C,R,L){y();let U=L.attributes,z=R.getAttributes(),G=C.defaultAttributeValues;for(let K in z){let q=z[K];if(q.location>=0){let et=U[K];if(et===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(et=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(et=T.instanceColor)),et!==void 0){let ft=et.normalized,wt=et.itemSize,Dt=t.get(et);if(Dt===void 0)continue;let at=Dt.buffer,Mt=Dt.type,It=Dt.bytesPerElement,Vt=Mt===i.INT||Mt===i.UNSIGNED_INT||et.gpuType===ih;if(et.isInterleavedBufferAttribute){let At=et.data,Wt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,Be=et.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let kt=0;kt<q.locationSize;kt++)p(q.location+kt,At.meshPerAttribute);T.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let kt=0;kt<q.locationSize;kt++)m(q.location+kt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let kt=0;kt<q.locationSize;kt++)M(q.location+kt,wt/q.locationSize,Mt,ft,Wt*It,(Be+wt/q.locationSize*kt)*It,Vt)}else{if(et.isInstancedBufferAttribute){for(let At=0;At<q.locationSize;At++)p(q.location+At,et.meshPerAttribute);T.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let At=0;At<q.locationSize;At++)m(q.location+At);i.bindBuffer(i.ARRAY_BUFFER,at);for(let At=0;At<q.locationSize;At++)M(q.location+At,wt/q.locationSize,Mt,ft,wt*It,wt/q.locationSize*At*It,Vt)}}else if(G!==void 0){let ft=G[K];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(q.location,ft);break;case 3:i.vertexAttrib3fv(q.location,ft);break;case 4:i.vertexAttrib4fv(q.location,ft);break;default:i.vertexAttrib1fv(q.location,ft)}}}}_()}function b(){A();for(let T in n){let C=n[T];for(let R in C){let L=C[R];for(let U in L){let z=L[U];for(let G in z)h(z[G].object),delete z[G];delete L[U]}}delete n[T]}}function w(T){if(n[T.id]===void 0)return;let C=n[T.id];for(let R in C){let L=C[R];for(let U in L){let z=L[U];for(let G in z)h(z[G].object),delete z[G];delete L[U]}}delete n[T.id]}function x(T){for(let C in n){let R=n[C];for(let L in R){let U=R[L];if(U[T.id]===void 0)continue;let z=U[T.id];for(let G in z)h(z[G].object),delete z[G];delete U[T.id]}}}function S(T){for(let C in n){let R=n[C],L=T.isInstancedMesh===!0?T.id:0,U=R[L];if(U!==void 0){for(let z in U){let G=U[z];for(let K in G)h(G[K].object),delete G[K];delete U[z]}delete R[L],Object.keys(R).length===0&&delete n[C]}}}function A(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function Mb(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Sb(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==oi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==xi&&x!==Dn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:b,samples:w}}function bb(i){let t=this,e=null,n=0,s=!1,r=!1,a=new An,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,M=_*4,v=p.clippingState||null;l.value=v,v=h(g,f,M,d);for(let b=0;b!==M;++b)v[b]=e[b];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==y;++M,v+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var ox=256,wb=3,Tb=20,Ex=256,Cx=16,Ab=3,Eb=new O,Cb=new Jt,Wh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Eb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Cb));let m=new qa(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ox,kl(t))}_fromTexture(t,e){t.mapping===ks||t.mapping===fr?this._setSize(t.image.length===0?ox:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Gh(t,!1,!1),n=Math.log2(t)-wb;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Rb(),this._integrationMaterial=Pb());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cx);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ab)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ex*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ib());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Rb(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ex}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Pb(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ib(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Lb(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Rl||d===Pl)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let y=new Wl(g.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Rl||d===Pl,y=d===ks||d===fr;if(g||y){let m=e.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Wh(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return g&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new Wh(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Rl?f.mapping=ks:d===Pl&&(f.mapping=fr),f}function l(f){let d=0,g=6;for(let y=0;y<g;y++)f[y]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Nb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&us("WebGLRenderer: "+n+" extension not supported."),s}}}function Db(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function u(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,M=m.count>=65535?el:tl,v=new M(Math.ceil(_/3)*6,1),b=v.array;if(y!==null){let x=y.array;p=y.version;for(let S=0,A=0;S<_;S+=3){let E=x[S+0],T=x[S+1],C=x[S+2];b[A++]=E,b[A++]=T,b[A++]=T,b[A++]=C,b[A++]=C,b[A++]=E}}else{p=m.version;for(let x=0,S=0;x<_;x+=3){let A=x+0,E=x+1,T=x+2;b[S++]=A,b[S++]=E,b[S++]=E,b[S++]=T,b[S++]=T,b[S++]=A}}v.version=p;let w=r.get(g);w&&t.remove(w),r.set(g,v)}function f(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Ub(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Fb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ob(i,t,e){let n=new WeakMap,s=new _e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let A=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let v=o.attributes.position.count*M,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*b*4*u),x=new Qo(w,v,b,u);x.type=Dn,x.needsUpdate=!0;let S=M*4;for(let E=0;E<u;E++){let T=m[E],C=p[E],R=_[E],L=v*b*4*E;for(let U=0;U<T.count;U++){let z=U*S;d===!0&&(s.fromBufferAttribute(T,U),w[L+z+0]=s.x,w[L+z+1]=s.y,w[L+z+2]=s.z,w[L+z+3]=0),g===!0&&(s.fromBufferAttribute(C,U),w[L+z+4]=s.x,w[L+z+5]=s.y,w[L+z+6]=s.z,w[L+z+7]=0),y===!0&&(s.fromBufferAttribute(R,U),w[L+z+8]=s.x,w[L+z+9]=s.y,w[L+z+10]=s.z,w[L+z+11]=R.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new mt(v,b)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Bb(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var kb={[lp]:"LINEAR_TONE_MAPPING",[cp]:"REINHARD_TONE_MAPPING",[up]:"CINEON_TONE_MAPPING",[hp]:"ACES_FILMIC_TONE_MAPPING",[dp]:"AGX_TONE_MAPPING",[pp]:"NEUTRAL_TONE_MAPPING",[fp]:"CUSTOM_TONE_MAPPING"};function zb(i,t,e,n,s,r){let a=new fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ue;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let u=new zu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ie(h,u),d=new Os(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,_=null,M=[],v=!1,b=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let S=0;S<M.length;S++){let A=M[S];A.setSize&&A.setSize(w,x)}},this.setEffects=function(w){M=w,v=M.length>0&&M[0].isRenderPass===!0;let x=a.width,S=a.height;M.length>0&&o===null&&(o=new fn(x,S,{type:Li,depthBuffer:!1,stencilBuffer:!1}),l=new fn(x,S,{type:Li,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&M.some(E=>E.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Ji(x,S),r===!0&&(c.format=gs,c.type=qr)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let E=0;E<M.length;E++){let T=M[E];T.setSize&&T.setSize(x,S),A&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===ms&&M.length===0)return!1;if(_=x,x!==null){let S=x.width,A=x.height;(a.width!==S||a.height!==A)&&this.setSize(S,A)}return v===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=ms,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=p,m=!0;let x=performance.now(),S=(x-b)/1e3;b=x;let A=a,E=o;for(let T=0;T<M.length;T++){let C=M[T];C.enabled!==!1&&(C.render(w,E,A,S),C.needsSwap!==!1&&(A=E,E=E===o?l:o))}if(g!==w.outputColorSpace||y!==w.toneMapping){g=w.outputColorSpace,y=w.toneMapping,u.defines={},me.getTransfer(g)===De&&(u.defines.SRGB_TRANSFER="");let T=kb[y];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(_),w.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Rx=new ci,Px=new Ji(1,1),Ix=new ll(1),Lx=new Qo,Nx=new Cu,Dx=new ol,lx=[],cx=[],ux=new Float32Array(16),hx=new Float32Array(9),fx=new Float32Array(4);function Qa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lx[s];if(r===void 0&&(r=new Float32Array(s),lx[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function En(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qh(i,t){let e=cx[t];e===void 0&&(e=new Int32Array(t),cx[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2fv(this.addr,t),Cn(e,t)}}function Gb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(En(e,t))return;i.uniform3fv(this.addr,t),Cn(e,t)}}function Wb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4fv(this.addr,t),Cn(e,t)}}function Xb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(En(e,n))return;fx.set(n),i.uniformMatrix2fv(this.addr,!1,fx),Cn(e,n)}}function qb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(En(e,n))return;hx.set(n),i.uniformMatrix3fv(this.addr,!1,hx),Cn(e,n)}}function Yb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(En(e,n))return;ux.set(n),i.uniformMatrix4fv(this.addr,!1,ux),Cn(e,n)}}function $b(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Zb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2iv(this.addr,t),Cn(e,t)}}function Jb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;i.uniform3iv(this.addr,t),Cn(e,t)}}function Kb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4iv(this.addr,t),Cn(e,t)}}function jb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Qb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2uiv(this.addr,t),Cn(e,t)}}function tw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;i.uniform3uiv(this.addr,t),Cn(e,t)}}function ew(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4uiv(this.addr,t),Cn(e,t)}}function Yh(i){return i.version===0&&(i.compareFunction=Tp,i.needsUpdate=!0),i}function nw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yh(Px):r=Rx,e.setTexture2D(t||r,s)}function iw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nx,s)}function sw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yh(Ix):r=Dx,e.setTextureCube(t||r,s)}function rw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lx,s)}function aw(i){switch(i){case 5126:return Vb;case 35664:return Hb;case 35665:return Gb;case 35666:return Wb;case 35674:return Xb;case 35675:return qb;case 35676:return Yb;case 5124:case 35670:return $b;case 35667:case 35671:return Zb;case 35668:case 35672:return Jb;case 35669:case 35673:return Kb;case 5125:return jb;case 36294:return Qb;case 36295:return tw;case 36296:return ew;case 35678:case 36198:case 36298:case 36306:case 35682:return nw;case 35679:case 36299:case 36307:return iw;case 35680:case 36300:case 36308:case 36293:return sw;case 36289:case 36303:case 36311:case 36292:return rw}}function ow(i,t){i.uniform1fv(this.addr,t)}function lw(i,t){let e=Qa(t,this.size,2);i.uniform2fv(this.addr,e)}function cw(i,t){let e=Qa(t,this.size,3);i.uniform3fv(this.addr,e)}function uw(i,t){let e=Qa(t,this.size,4);i.uniform4fv(this.addr,e)}function hw(i,t){let e=Qa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fw(i,t){let e=Qa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dw(i,t){let e=Qa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function pw(i,t){i.uniform1iv(this.addr,t)}function mw(i,t){i.uniform2iv(this.addr,t)}function gw(i,t){i.uniform3iv(this.addr,t)}function xw(i,t){i.uniform4iv(this.addr,t)}function yw(i,t){i.uniform1uiv(this.addr,t)}function _w(i,t){i.uniform2uiv(this.addr,t)}function vw(i,t){i.uniform3uiv(this.addr,t)}function Mw(i,t){i.uniform4uiv(this.addr,t)}function Sw(i,t,e){let n=this.cache,s=t.length,r=qh(e,s);En(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yh(Px):a=Rx;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function bw(i,t,e){let n=this.cache,s=t.length,r=qh(e,s);En(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Nx,r[a])}function ww(i,t,e){let n=this.cache,s=t.length,r=qh(e,s);En(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yh(Ix):a=Dx;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Tw(i,t,e){let n=this.cache,s=t.length,r=qh(e,s);En(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Lx,r[a])}function Aw(i){switch(i){case 5126:return ow;case 35664:return lw;case 35665:return cw;case 35666:return uw;case 35674:return hw;case 35675:return fw;case 35676:return dw;case 5124:case 35670:return pw;case 35667:case 35671:return mw;case 35668:case 35672:return gw;case 35669:case 35673:return xw;case 5125:return yw;case 36294:return _w;case 36295:return vw;case 36296:return Mw;case 35678:case 36198:case 36298:case 36306:case 35682:return Sw;case 35679:case 36299:case 36307:return bw;case 35680:case 36300:case 36308:case 36293:return ww;case 36289:case 36303:case 36311:case 36292:return Tw}}var Wp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=aw(e.type)}},Xp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Aw(e.type)}},qp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Vp=/(\w+)(\])?(\[|\.)?/g;function dx(i,t){i.seq.push(t),i.map[t.id]=t}function Ew(i,t,e){let n=i.name,s=n.length;for(Vp.lastIndex=0;;){let r=Vp.exec(n),a=Vp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dx(e,c===void 0?new Wp(o,i,t):new Xp(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new qp(o),dx(e,u)),e=u}}}var Ja=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ew(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function px(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Cw=37297,Rw=0;function Pw(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var mx=new te;function Iw(i){me._getMatrix(mx,me.workingColorSpace,i);let t=`mat3( ${mx.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Jo:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gx(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Pw(i.getShaderSource(t),o)}else return r}function Lw(i,t){let e=Iw(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Nw={[lp]:"Linear",[cp]:"Reinhard",[up]:"Cineon",[hp]:"ACESFilmic",[dp]:"AgX",[pp]:"Neutral",[fp]:"Custom"};function Dw(i,t){let e=Nw[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vh=new O;function Uw(){me.getLuminanceCoefficients(Vh);let i=Vh.x.toFixed(4),t=Vh.y.toFixed(4),e=Vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gl).join(`
`)}function Ow(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bw(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Gl(i){return i!==""}function xx(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yx(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yp(i){return i.replace(kw,zw)}function zw(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yp(e)}var Vw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _x(i){return i.replace(Vw,Hw)}function Hw(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vx(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Gw={[Gr]:"SHADOWMAP_TYPE_PCF",[Ya]:"SHADOWMAP_TYPE_VSM"};function Ww(i){return Gw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xw={[fr]:"ENVMAP_MODE_REFRACTION"};function qw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yw={[eh]:"ENVMAP_BLENDING_MULTIPLY",[U0]:"ENVMAP_BLENDING_MIX",[F0]:"ENVMAP_BLENDING_ADD"};function $w(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Yw[i.combine]||"ENVMAP_BLENDING_NONE"}function Zw(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ww(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qw(e),u=$w(e),f=Fw(e),d=Ow(r),g=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Gl).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Gl).join(`
`),m.length>0&&(m+=`
`)):(y=[vx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gl).join(`
`),m=[vx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ms?"#define TONE_MAPPING":"",e.toneMapping!==ms?he.tonemapping_pars_fragment:"",e.toneMapping!==ms?Dw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Lw("linearToOutputTexel",e.outputColorSpace),Uw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gl).join(`
`)),a=Yp(a),a=xx(a,e),a=yx(a,e),o=Yp(o),o=xx(o,e),o=yx(o,e),a=_x(a),o=_x(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Ep?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ep?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+y+a,M=p+m+o,v=px(s,s.VERTEX_SHADER,_),b=px(s,s.FRAGMENT_SHADER,M);s.attachShader(g,v),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(E){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(g)||"",C=s.getShaderInfoLog(v)||"",R=s.getShaderInfoLog(b)||"",L=T.trim(),U=C.trim(),z=R.trim(),G=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,b);else{let q=gx(s,v,"vertex"),et=gx(s,b,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+q+`
`+et)}else L!==""?$t("WebGLProgram: Program Info Log:",L):(U===""||z==="")&&(K=!1);K&&(E.diagnostics={runnable:G,programLog:L,vertexShader:{log:U,prefix:y},fragmentShader:{log:z,prefix:m}})}s.deleteShader(v),s.deleteShader(b),x=new Ja(s,g),S=Bw(s,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,Cw)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rw++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=b,this}var Jw=0,$p=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zp(t),e.set(t,n)),n}},Zp=class{constructor(t){this.id=Jw++,this.code=t,this.usedTimes=0}};function Kw(i){return i===dr||i===Fl||i===Ol}function jw(i,t,e,n,s,r){let a=new Fa,o=new $p,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,A,E,T,C){let R=E.fog,L=T.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||U,z),K=f[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&$t("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let et=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ft=et!==void 0?et.length:0,wt=0;L.morphAttributes.position!==void 0&&(wt=1),L.morphAttributes.normal!==void 0&&(wt=2),L.morphAttributes.color!==void 0&&(wt=3);let Dt,at,Mt,It;if(K){let D=ui[K];Dt=D.vertexShader,at=D.fragmentShader}else{Dt=x.vertexShader,at=x.fragmentShader;let D=o.getVertexShaderStage(x),N=o.getFragmentShaderStage(x);o.update(x,D,N),Mt=D.id,It=N.id}let Vt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Wt=T.isInstancedMesh===!0,Be=T.isBatchedMesh===!0,kt=!!x.map,se=!!x.matcap,Ie=!!G,ne=Ie&&G.isPMREMTexture===!0,le=!!x.aoMap,Le=!!x.lightMap,Sn=!!x.bumpMap&&x.wireframe===!1,Se=!!x.normalMap,mn=!!x.displacementMap,ke=!!x.emissiveMap,ln=!!x.metalnessMap,Qe=!!x.roughnessMap,Ae=x.anisotropy>0,X=x.clearcoat>0,Ne=x.diffuseRoughness>0,ze=x.dispersion>0,Ee=x.retroreflectivity>0,_t=x.iridescence>0,Ve=x.sheen>0,Ht=x.transmission>0,Yt=Ae&&!!x.anisotropyMap,F=X&&!!x.clearcoatMap,P=X&&!!x.clearcoatNormalMap,j=X&&!!x.clearcoatRoughnessMap,dt=Ne&&!!x.diffuseRoughnessMap,ct=_t&&!!x.iridescenceMap,yt=_t&&!!x.iridescenceThicknessMap,Tt=Ve&&!!x.sheenColorMap,it=Ve&&!!x.sheenRoughnessMap,rt=!!x.specularMap,St=!!x.specularColorMap,Et=!!x.specularIntensityMap,V=Ht&&!!x.transmissionMap,st=Ht&&!!x.thicknessMap,pt=!!x.gradientMap,vt=!!x.alphaMap,B=x.alphaTest>0,H=!!x.alphaHash,Y=!!x.extensions,$=ms;x.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&($=i.toneMapping);let xt=ne?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,lt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Dt,fragmentShader:at,defines:x.defines,customVertexShaderID:Mt,customFragmentShaderID:It,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Be,batchingColor:Be&&T._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&T.instanceColor!==null,instancingMorph:Wt&&T.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:kt,matcap:se,envMap:Ie,envMapMode:Ie&&G.mapping,envMapPMREM:ne,envMapMaxLod:ne?xt.length-1:null,envMapSize:ne?xt[0].width:null,aoMap:le,lightMap:Le,bumpMap:Sn,normalMap:Se,displacementMap:mn,emissiveMap:ke,normalMapObjectSpace:Se&&x.normalMapType===k0,normalMapTangentSpace:Se&&x.normalMapType===Bl,packedNormalMap:Se&&x.normalMapType===Bl&&Kw(x.normalMap.format),metalnessMap:ln,roughnessMap:Qe,anisotropy:Ae,anisotropyMap:Yt,clearcoat:X,clearcoatMap:F,clearcoatNormalMap:P,clearcoatRoughnessMap:j,diffuseRoughness:Ne,diffuseRoughnessMap:dt,dispersion:ze,retroreflection:Ee,iridescence:_t,iridescenceMap:ct,iridescenceThicknessMap:yt,sheen:Ve,sheenColorMap:Tt,sheenRoughnessMap:it,specularMap:rt,specularColorMap:St,specularIntensityMap:Et,transmission:Ht,transmissionMap:V,thicknessMap:st,gradientMap:pt,opaque:x.transparent===!1&&x.blending===$a&&x.alphaToCoverage===!1,alphaMap:vt,alphaTest:B,alphaHash:H,combine:x.combine,mapUv:kt&&d(x.map.channel),aoMapUv:le&&d(x.aoMap.channel),lightMapUv:Le&&d(x.lightMap.channel),bumpMapUv:Sn&&d(x.bumpMap.channel),normalMapUv:Se&&d(x.normalMap.channel),displacementMapUv:mn&&d(x.displacementMap.channel),emissiveMapUv:ke&&d(x.emissiveMap.channel),metalnessMapUv:ln&&d(x.metalnessMap.channel),roughnessMapUv:Qe&&d(x.roughnessMap.channel),anisotropyMapUv:Yt&&d(x.anisotropyMap.channel),clearcoatMapUv:F&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:P&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(x.sheenRoughnessMap.channel),specularMapUv:rt&&d(x.specularMap.channel),specularColorMapUv:St&&d(x.specularColorMap.channel),specularIntensityMapUv:Et&&d(x.specularIntensityMap.channel),transmissionMapUv:V&&d(x.transmissionMap.channel),thicknessMapUv:st&&d(x.thicknessMap.channel),alphaMapUv:vt&&d(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Se||Ae),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!L.attributes.uv&&(kt||vt),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:wt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(D=>D.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:$,decodeVideoTexture:kt&&x.map.isVideoTexture===!0&&me.getTransfer(x.map.colorSpace)===De,decodeVideoTextureEmissive:ke&&x.emissiveMap.isVideoTexture===!0&&me.getTransfer(x.emissiveMap.colorSpace)===De,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===He,flipSided:x.side===Fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Y&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Y&&x.extensions.multiDraw===!0||Be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)S.push(A),S.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(m(S,x),p(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let S=f[x.type],A;if(S){let E=ui[S];A=Vl.clone(E.uniforms)}else A=x.uniforms;return A}function M(x,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new Zw(i,S,x,s),c.push(A),h.set(S,A)),A}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:w}}function Qw(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function tT(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sx(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,y,m,p){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:p},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=g,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=m,_.group=p),t++,_}function l(f,d,g,y,m,p,_){_.reversedDepth===!0&&(m=-m);let M=o(f,d,g,y,m,p);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):e.push(M)}function c(f,d,g,y,m,p){let _=o(f,d,g,y,m,p);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||tT),n.length>1&&n.sort(d||Mx),s.length>1&&s.sort(d||Mx)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function eT(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Sx,i.set(n,[a])):s>=r.length?(a=new Sx,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function nT(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Jt};break;case"SpotLight":e={position:new O,direction:new O,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function iT(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var sT=0;function rT(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function aT(i){let t=new nT,e=iT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Ot,a=new Ot;function o(c){let h=0,u=0,f=0,d=0,g=0,y=0,m=0,p=0,_=0,M=0,v=0,b=0,w=0,x=0,S=0,A=0;c.sort(rT);for(let T=0,C=c.length;T<C;T++){let R=c[T],L=R.color,U=R.intensity,z=R.distance,G=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===dr?G=R.shadow.map.texture:G=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=L.r*U,u+=L.g*U,f+=L.b*U;else if(R.isSunLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,et=e.get(R);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[g]=et,n.sunShadowMap[g]=G;let ft=q.getViewportCount();for(let wt=0;wt<ft;wt++)n.sunShadowMatrix[y+wt]=q.getMatrix(wt),n.sunShadowCascade[y+wt]=q._cascadeData[wt];y+=ft,g++}n.sun[d]=K,d++}else if(R.isDirectionalLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,et=e.get(R);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=R.shadow.matrix,b++}n.directional[m]=K,m++}else if(R.isSpotLight){let K=t.get(R);K.position.setFromMatrixPosition(R.matrixWorld),K.color.copy(L).multiplyScalar(U),K.distance=z,K.coneCos=Math.cos(R.angle),K.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),K.decay=R.decay,n.spot[_]=K;let q=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,q.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[_]=q.matrix,R.castShadow){let et=e.get(R);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,n.spotShadow[_]=et,n.spotShadowMap[_]=G,x++}_++}else if(R.isRectAreaLight){let K=t.get(R);K.color.copy(L).multiplyScalar(U),K.halfWidth.set(R.width*.5,0,0),K.halfHeight.set(0,R.height*.5,0),n.rectArea[M]=K,M++}else if(R.isPointLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),K.distance=R.distance,K.decay=R.decay,R.castShadow){let q=R.shadow,et=e.get(R);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,et.shadowCameraNear=q.camera.near,et.shadowCameraFar=q.camera.far,n.pointShadow[p]=et,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=R.shadow.matrix,w++}n.point[p]=K,p++}else if(R.isHemisphereLight){let K=t.get(R);K.skyColor.copy(R.color).multiplyScalar(U),K.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[v]=K,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.sunLength!==d||E.directionalLength!==m||E.pointLength!==p||E.spotLength!==_||E.rectAreaLength!==M||E.hemiLength!==v||E.numSunShadows!==g||E.numDirectionalShadows!==b||E.numPointShadows!==w||E.numSpotShadows!==x||E.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,E.sunLength=d,E.directionalLength=m,E.pointLength=p,E.spotLength=_,E.rectAreaLength=M,E.hemiLength=v,E.numSunShadows=g,E.numDirectionalShadows=b,E.numPointShadows=w,E.numSpotShadows=x,E.numSpotMaps=S,n.version=sT++)}function l(c,h){let u=0,f=0,d=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let v=c[_];if(v.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(v.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function bx(i){let t=new aT(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function oT(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new bx(i),t.set(s,[o])):r>=a.length?(o=new bx(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var lT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,uT=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],hT=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],wx=new Ot,Hl=new O,Hp=new O;function fT(i,t,e){let n=new Fs,s=new mt,r=new mt,a=new _e,o=new Xa,l=new Vu,c={},h=e.maxTextureSize,u={[Ki]:Fn,[Fn]:Ki,[He]:He},f=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:lT,fragmentShader:cT}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ue;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ie(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let p=this.type;this.render=function(w,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===g0&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Bs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=p!==this.type;R&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=w.length;L<U;L++){let z=w[L],G=z.shadow;if(G===void 0){$t("WebGLShadowMap:",z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let K=G.getFrameExtents();s.multiply(K),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,G.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||R===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ya){if(z.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new fn(s.x,s.y,{format:dr,type:Li,minFilter:ai,magFilter:ai,generateMipmaps:!1}),G.map.texture.name=z.name+".shadowMap",G.map.depthTexture=new Ji(s.x,s.y,Dn),G.map.depthTexture.name=z.name+".shadowMapDepth",G.map.depthTexture.format=fs,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=we,G.map.depthTexture.magFilter=we}else z.isPointLight?(G.map=new Wl(s.x),G.map.depthTexture=new ll(s.x,yi)):(G.map=new fn(s.x,s.y),G.map.depthTexture=new Ji(s.x,s.y,yi)),G.map.depthTexture.name=z.name+".shadowMap",G.map.depthTexture.format=fs,this.type===Gr?(G.map.depthTexture.compareFunction=q?wp:bp,G.map.depthTexture.minFilter=ai,G.map.depthTexture.magFilter=ai):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=we,G.map.depthTexture.magFilter=we);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let et=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();z.isPointLight!==!0&&G.updateMatrices(z,S);let ft=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let wt=0;wt<et;wt++){let Dt=G.getCamera(wt);if(z.isPointLight){let at=G.camera,Mt=G.matrix,It=z.distance||at.far;It!==at.far&&(at.far=It,at.updateProjectionMatrix()),Hl.setFromMatrixPosition(z.matrixWorld),at.position.copy(Hl),Hp.copy(at.position),Hp.add(uT[wt]),at.up.copy(hT[wt]),at.lookAt(Hp),at.updateMatrixWorld(),Mt.makeTranslation(-Hl.x,-Hl.y,-Hl.z),wx.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),G._frustum.setFromProjectionMatrix(wx,at.coordinateSystem,at.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(G.map),i.clear());let at=G.getViewport(wt);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),C.viewport(a)}n=G.getFrustum(wt),v(x,S,Dt,z,ft,this.type)}G.isPointLightShadow!==!0&&this.type===Ya&&_(G,S),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(A,E,T)};function _(w,x){let S=t.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new fn(s.x,s.y,{format:dr,type:Li}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,d,y,null)}function M(w,x,S,A){let E=null,T=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)E=T;else if(E=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let C=E.uuid,R=x.uuid,L=c[C];L===void 0&&(L={},c[C]=L);let U=L[R];U===void 0&&(U=E.clone(),L[R]=U,x.addEventListener("dispose",b)),E=U}if(E.visible=x.visible,E.wireframe=x.wireframe,A===Ya?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:u[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let C=i.properties.get(E);C.light=S}return E}function v(w,x,S,A,E,T){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===Ya)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let L=t.update(w),U=w.material;if(Array.isArray(U)){let z=L.groups;for(let G=0,K=z.length;G<K;G++){let q=z[G],et=U[q.materialIndex];if(et&&et.visible){let ft=M(w,et,A,T);w.onBeforeShadow(i,w,x,S,L,ft,q),i.renderBufferDirect(S,null,L,ft,w,q),w.onAfterShadow(i,w,x,S,L,ft,q)}}}else if(U.visible){let z=M(w,U,A,T);w.onBeforeShadow(i,w,x,S,L,z,null),i.renderBufferDirect(S,null,L,z,w,null),w.onAfterShadow(i,w,x,S,L,z,null)}}let R=w.children;for(let L=0,U=R.length;L<U;L++)v(R[L],x,S,A,E,T)}function b(w){w.target.removeEventListener("dispose",b);for(let S in c){let A=c[S],E=w.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function dT(i,t){function e(){let V=!1,st=new _e,pt=null,vt=new _e(0,0,0,0);return{setMask:function(B){pt!==B&&!V&&(i.colorMask(B,B,B,B),pt=B)},setLocked:function(B){V=B},setClear:function(B,H,Y,$,xt){xt===!0&&(B*=$,H*=$,Y*=$),st.set(B,H,Y,$),vt.equals(st)===!1&&(i.clearColor(B,H,Y,$),vt.copy(st))},reset:function(){V=!1,pt=null,vt.set(-1,0,0,0)}}}function n(){let V=!1,st=!1,pt=null,vt=null,B=null;return{setReversed:function(H){if(st!==H){let Y=t.get("EXT_clip_control");H?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT),st=H;let $=B;B=null,this.setClear($)}},getReversed:function(){return st},setTest:function(H){H?At(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(H){pt!==H&&!V&&(i.depthMask(H),pt=H)},setFunc:function(H){if(st&&(H=Z0[H]),vt!==H){switch(H){case xu:i.depthFunc(i.NEVER);break;case yu:i.depthFunc(i.ALWAYS);break;case _u:i.depthFunc(i.LESS);break;case Pa:i.depthFunc(i.LEQUAL);break;case vu:i.depthFunc(i.EQUAL);break;case Mu:i.depthFunc(i.GEQUAL);break;case Ia:i.depthFunc(i.GREATER);break;case Su:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=H}},setLocked:function(H){V=H},setClear:function(H){B!==H&&(B=H,st&&(H=1-H),i.clearDepth(H))},reset:function(){V=!1,pt=null,vt=null,B=null,st=!1}}}function s(){let V=!1,st=null,pt=null,vt=null,B=null,H=null,Y=null,$=null,xt=null;return{setTest:function(lt){V||(lt?At(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(lt){st!==lt&&!V&&(i.stencilMask(lt),st=lt)},setFunc:function(lt,D,N){(pt!==lt||vt!==D||B!==N)&&(i.stencilFunc(lt,D,N),pt=lt,vt=D,B=N)},setOp:function(lt,D,N){(H!==lt||Y!==D||$!==N)&&(i.stencilOp(lt,D,N),H=lt,Y=D,$=N)},setLocked:function(lt){V=lt},setClear:function(lt){xt!==lt&&(i.clearStencil(lt),xt=lt)},reset:function(){V=!1,st=null,pt=null,vt=null,B=null,H=null,Y=null,$=null,xt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],y=null,m=!1,p=null,_=null,M=null,v=null,b=null,w=null,x=null,S=new Jt(0,0,0),A=0,E=!1,T=null,C=null,R=null,L=null,U=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=K>=2);let et=null,ft={},wt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),at=new _e().fromArray(wt),Mt=new _e().fromArray(Dt);function It(V,st,pt,vt){let B=new Uint8Array(4),H=i.createTexture();i.bindTexture(V,H),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Y=0;Y<pt;Y++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,B):i.texImage2D(st+Y,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,B);return H}let Vt={};Vt[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),At(i.DEPTH_TEST),a.setFunc(Pa),Se(!1),mn(np),At(i.CULL_FACE),Le(Bs);function At(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Wt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Be(V,st){return V===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===st&&f[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),f[i.DRAW_FRAMEBUFFER]=st,f[i.READ_FRAMEBUFFER]=st,!0):f[V]===st?!1:(i.bindFramebuffer(V,st),f[V]=st,!0)}function kt(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),f[V]||null}function se(V,st){let pt=g,vt=!1;if(V){pt=d.get(st),pt===void 0&&(pt=[],d.set(st,pt));let B=V.textures;if(pt.length!==B.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let H=0,Y=B.length;H<Y;H++)pt[H]=i.COLOR_ATTACHMENT0+H;pt.length=B.length,vt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(pt)}function Ie(V){return y!==V?(i.useProgram(V),y=V,!0):!1}let ne={[Wr]:i.FUNC_ADD,[y0]:i.FUNC_SUBTRACT,[_0]:i.FUNC_REVERSE_SUBTRACT};ne[v0]=i.MIN,ne[M0]=i.MAX;let le={[S0]:i.ZERO,[b0]:i.ONE,[w0]:i.SRC_COLOR,[ap]:i.SRC_ALPHA,[P0]:i.SRC_ALPHA_SATURATE,[C0]:i.DST_COLOR,[A0]:i.DST_ALPHA,[T0]:i.ONE_MINUS_SRC_COLOR,[op]:i.ONE_MINUS_SRC_ALPHA,[R0]:i.ONE_MINUS_DST_COLOR,[E0]:i.ONE_MINUS_DST_ALPHA,[I0]:i.CONSTANT_COLOR,[L0]:i.ONE_MINUS_CONSTANT_COLOR,[N0]:i.CONSTANT_ALPHA,[D0]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(V,st,pt,vt,B,H,Y,$,xt,lt){if(V===Bs){m===!0&&(Wt(i.BLEND),m=!1);return}if(m===!1&&(At(i.BLEND),m=!0),V!==x0){if(V!==p||lt!==E){if((_!==Wr||b!==Wr)&&(i.blendEquation(i.FUNC_ADD),_=Wr,b=Wr),lt)switch(V){case $a:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ip:i.blendFunc(i.ONE,i.ONE);break;case sp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rp:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",V);break}else switch(V){case $a:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ip:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sp:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rp:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",V);break}M=null,v=null,w=null,x=null,S.set(0,0,0),A=0,p=V,E=lt}return}B=B||st,H=H||pt,Y=Y||vt,(st!==_||B!==b)&&(i.blendEquationSeparate(ne[st],ne[B]),_=st,b=B),(pt!==M||vt!==v||H!==w||Y!==x)&&(i.blendFuncSeparate(le[pt],le[vt],le[H],le[Y]),M=pt,v=vt,w=H,x=Y),($.equals(S)===!1||xt!==A)&&(i.blendColor($.r,$.g,$.b,xt),S.copy($),A=xt),p=V,E=!1}function Sn(V,st){V.side===He?Wt(i.CULL_FACE):At(i.CULL_FACE);let pt=V.side===Fn;st&&(pt=!pt),Se(pt),V.blending===$a&&V.transparent===!1?Le(Bs):Le(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let vt=V.stencilWrite;o.setTest(vt),vt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ln(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?At(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(V){T!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),T=V)}function mn(V){V!==p0?(At(i.CULL_FACE),V!==C&&(V===np?i.cullFace(i.BACK):V===m0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),C=V}function ke(V){V!==R&&(G&&i.lineWidth(V),R=V)}function ln(V,st,pt){V?(At(i.POLYGON_OFFSET_FILL),(L!==st||U!==pt)&&(L=st,U=pt,a.getReversed()&&(st=-st,pt=-pt),i.polygonOffset(st,pt))):Wt(i.POLYGON_OFFSET_FILL)}function Qe(V){V?At(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function Ae(V){V===void 0&&(V=i.TEXTURE0+z-1),et!==V&&(i.activeTexture(V),et=V)}function X(V,st,pt){pt===void 0&&(et===null?pt=i.TEXTURE0+z-1:pt=et);let vt=ft[pt];vt===void 0&&(vt={type:void 0,texture:void 0},ft[pt]=vt),(vt.type!==V||vt.texture!==st)&&(et!==pt&&(i.activeTexture(pt),et=pt),i.bindTexture(V,st||Vt[V]),vt.type=V,vt.texture=st)}function Ne(){let V=ft[et];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ze(){try{i.compressedTexImage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function _t(){try{i.texSubImage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function Ve(){try{i.texSubImage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function F(){try{i.texStorage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function P(){try{i.texStorage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function j(){try{i.texImage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function dt(){try{i.texImage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function ct(V){return u[V]!==void 0?u[V]:i.getParameter(V)}function yt(V,st){u[V]!==st&&(i.pixelStorei(V,st),u[V]=st)}function Tt(V){at.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),at.copy(V))}function it(V){Mt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Mt.copy(V))}function rt(V,st){let pt=c.get(st);pt===void 0&&(pt=new WeakMap,c.set(st,pt));let vt=pt.get(V);vt===void 0&&(vt=i.getUniformBlockIndex(st,V.name),i.uniformBlockBinding(st,vt,vt),pt.set(V,vt))}function St(V,st,pt){let B=c.get(st).get(V);l[B]!==pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,B,pt),l[B]=pt)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,ft={},f={},l={},d=new WeakMap,g=[],y=null,m=!1,p=null,_=null,M=null,v=null,b=null,w=null,x=null,S=new Jt(0,0,0),A=0,E=!1,T=null,C=null,R=null,L=null,U=null,at.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:At,disable:Wt,bindFramebuffer:Be,getBoundFramebuffer:kt,drawBuffers:se,useProgram:Ie,setBlending:Le,setMaterial:Sn,setFlipSided:Se,setCullFace:mn,setLineWidth:ke,setPolygonOffset:ln,setScissorTest:Qe,activeTexture:Ae,bindTexture:X,unbindTexture:Ne,compressedTexImage2D:ze,compressedTexImage3D:Ee,texImage2D:j,texImage3D:dt,pixelStorei:yt,getParameter:ct,updateUBOMapping:rt,uniformBlockBinding:St,texStorage2D:F,texStorage3D:P,texSubImage2D:_t,texSubImage3D:Ve,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Yt,scissor:Tt,viewport:it,reset:Et}}function pT(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,y=new FinalizationRegistry(F=>g.delete(F)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,P){return m?new OffscreenCanvas(F,P):Ko("canvas")}function _(F,P,j){let dt=1,ct=Yt(F);if((ct.width>j||ct.height>j)&&(dt=j/Math.max(ct.width,ct.height)),dt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let yt=Math.floor(dt*ct.width),Tt=Math.floor(dt*ct.height);f===void 0&&(f=p(yt,Tt));let it=P?p(yt,Tt):f;return it.width=yt,it.height=Tt,it.getContext("2d").drawImage(F,0,0,yt,Tt),$t("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+yt+"x"+Tt+")."),it}else return"data"in F&&$t("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),F;return F}function M(F){return F.type===Dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function v(F){i.generateMipmap(F)}function b(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(F,P,j,dt,ct,yt=!1){if(F!==null){if(i[F]!==void 0)return i[F];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Tt;dt&&(Tt=t.get("EXT_texture_norm16"),Tt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=P;if(P===i.RED&&(j===i.FLOAT&&(it=i.R32F),j===i.HALF_FLOAT&&(it=i.R16F),j===i.UNSIGNED_BYTE&&(it=i.R8),j===i.UNSIGNED_SHORT&&Tt&&(it=Tt.R16_EXT),j===i.SHORT&&Tt&&(it=Tt.R16_SNORM_EXT)),P===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(it=i.R8UI),j===i.UNSIGNED_SHORT&&(it=i.R16UI),j===i.UNSIGNED_INT&&(it=i.R32UI),j===i.BYTE&&(it=i.R8I),j===i.SHORT&&(it=i.R16I),j===i.INT&&(it=i.R32I)),P===i.RG&&(j===i.FLOAT&&(it=i.RG32F),j===i.HALF_FLOAT&&(it=i.RG16F),j===i.UNSIGNED_BYTE&&(it=i.RG8),j===i.UNSIGNED_SHORT&&Tt&&(it=Tt.RG16_EXT),j===i.SHORT&&Tt&&(it=Tt.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(it=i.RG8UI),j===i.UNSIGNED_SHORT&&(it=i.RG16UI),j===i.UNSIGNED_INT&&(it=i.RG32UI),j===i.BYTE&&(it=i.RG8I),j===i.SHORT&&(it=i.RG16I),j===i.INT&&(it=i.RG32I)),P===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(it=i.RGB8UI),j===i.UNSIGNED_SHORT&&(it=i.RGB16UI),j===i.UNSIGNED_INT&&(it=i.RGB32UI),j===i.BYTE&&(it=i.RGB8I),j===i.SHORT&&(it=i.RGB16I),j===i.INT&&(it=i.RGB32I)),P===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),j===i.UNSIGNED_INT&&(it=i.RGBA32UI),j===i.BYTE&&(it=i.RGBA8I),j===i.SHORT&&(it=i.RGBA16I),j===i.INT&&(it=i.RGBA32I)),P===i.RGB&&(j===i.UNSIGNED_SHORT&&Tt&&(it=Tt.RGB16_EXT),j===i.SHORT&&Tt&&(it=Tt.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),P===i.RGBA){let rt=yt?Jo:me.getTransfer(ct);j===i.FLOAT&&(it=i.RGBA32F),j===i.HALF_FLOAT&&(it=i.RGBA16F),j===i.UNSIGNED_BYTE&&(it=rt===De?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Tt&&(it=Tt.RGBA16_EXT),j===i.SHORT&&Tt&&(it=Tt.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(F,P){let j;return F?P===null||P===yi||P===qr?j=i.DEPTH24_STENCIL8:P===Dn?j=i.DEPTH32F_STENCIL8:P===Za&&(j=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===yi||P===qr?j=i.DEPTH_COMPONENT24:P===Dn?j=i.DEPTH_COMPONENT32F:P===Za&&(j=i.DEPTH_COMPONENT16),j}function S(F,P){return M(F)===!0||F.isFramebufferTexture&&F.minFilter!==we&&F.minFilter!==ai?Math.log2(Math.max(P.width,P.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?P.mipmaps.length:1}function A(F){let P=new WeakRef(F);n.get(F).__ref=P,g.add(P),y.register(F,P,P)}function E(F){let P=n.get(F).__ref;P!==void 0&&(g.delete(P),y.unregister(P))}function T(F){R(F.target)}function C(F){L(F.target)}function R(F){F.removeEventListener("dispose",T),E(F),z(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&u.delete(F)}function L(F){F.removeEventListener("dispose",C),E(F),K(F)}function U(){for(let F of g){let P=F.deref();P!==void 0&&(P.isRenderTarget===!0?L(P):R(P))}g.clear(),u.clear()}function z(F){let P=n.get(F);if(P.__webglInit===void 0)return;let j=F.source,dt=d.get(j);if(dt){let ct=dt[P.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&G(F),Object.keys(dt).length===0&&d.delete(j)}n.remove(F)}function G(F){let P=n.get(F);i.deleteTexture(P.__webglTexture);let j=F.source,dt=d.get(j);delete dt[P.__cacheKey],a.memory.textures--}function K(F){let P=n.get(F);P.__depthDisposeCallback&&P.__depthDisposeCallback();let j=F.depthTexture;if(j&&j.renderTarget===F&&R(j),F.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(P.__webglFramebuffer[ct]))for(let yt=0;yt<P.__webglFramebuffer[ct].length;yt++)i.deleteFramebuffer(P.__webglFramebuffer[ct][yt]);else i.deleteFramebuffer(P.__webglFramebuffer[ct]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[ct])}else{if(Array.isArray(P.__webglFramebuffer))for(let ct=0;ct<P.__webglFramebuffer.length;ct++)i.deleteFramebuffer(P.__webglFramebuffer[ct]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ct=0;ct<P.__webglColorRenderbuffer.length;ct++)P.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[ct]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let dt=F.textures;for(let ct=0,yt=dt.length;ct<yt;ct++){let Tt=n.get(dt[ct]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(dt[ct])}n.remove(F)}let q=0;function et(){q=0}function ft(){return q}function wt(F){q=F}function Dt(){let F=q;return F>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,F}function at(F){let P=[];return P.push(F.wrapS),P.push(F.wrapT),P.push(F.wrapR||0),P.push(F.magFilter),P.push(F.minFilter),P.push(F.anisotropy),P.push(F.internalFormat),P.push(F.format),P.push(F.type),P.push(F.generateMipmaps),P.push(F.mipmapsAutoUpdate),P.push(F.premultiplyAlpha),P.push(F.flipY),P.push(F.unpackAlignment),P.push(F.colorSpace),P.join()}function Mt(F,P){let j=n.get(F);if(F.isVideoTexture&&Ve(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&j.__version!==F.version){let dt=F.image;if(dt===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(j,F,P);return}}else F.isExternalTexture&&(j.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+P)}function It(F,P){let j=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){Le(j,F,P);return}else F.isExternalTexture&&(j.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+P)}function Vt(F,P){let j=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){Le(j,F,P);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+P)}function At(F,P){let j=n.get(F);if(F.version>0&&j.__version!==F.version){Sn(j,F,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+P)}let Wt={[bu]:i.REPEAT,[cs]:i.CLAMP_TO_EDGE,[wu]:i.MIRRORED_REPEAT},Be={[we]:i.NEAREST,[nh]:i.NEAREST_MIPMAP_NEAREST,[gp]:i.NEAREST_MIPMAP_LINEAR,[ai]:i.LINEAR,[O0]:i.LINEAR_MIPMAP_NEAREST,[Xr]:i.LINEAR_MIPMAP_LINEAR},kt={[V0]:i.NEVER,[Tp]:i.ALWAYS,[H0]:i.LESS,[bp]:i.LEQUAL,[G0]:i.EQUAL,[wp]:i.GEQUAL,[W0]:i.GREATER,[X0]:i.NOTEQUAL};function se(F,P){let j=P.magFilter,dt=P.minFilter;if(P.type===Dn&&P.format!==fs&&P.format!==gs&&t.has("OES_texture_float_linear")===!1&&((j!==we||dt!==we&&dt!==nh)&&us("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=we,dt=dt!==we&&dt!==ai&&P.mipmaps.length>0?nh:we),i.texParameteri(F,i.TEXTURE_WRAP_S,Wt[P.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Wt[P.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Wt[P.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Be[j]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Be[dt]),P.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,kt[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===we||P.minFilter!==gp&&P.minFilter!==Xr||P.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Ie(F,P){let j=!1;F.__webglInit===void 0&&(F.__webglInit=!0,P.addEventListener("dispose",T),A(P));let dt=P.source,ct=d.get(dt);ct===void 0&&(ct={},d.set(dt,ct));let yt=at(P);if(yt!==F.__cacheKey){ct[yt]===void 0&&(ct[yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ct[yt].usedTimes++;let Tt=ct[F.__cacheKey];Tt!==void 0&&(ct[F.__cacheKey].usedTimes--,Tt.usedTimes===0&&G(P)),F.__cacheKey=yt,F.__webglTexture=ct[yt].texture}return j}function ne(F,P,j){return Math.floor(Math.floor(F/j)/P)}function le(F,P,j,dt){let yt=F.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,j,dt,P.data);else{yt.sort((Et,V)=>Et.start-V.start);let Tt=0;for(let Et=1;Et<yt.length;Et++){let V=yt[Tt],st=yt[Et],pt=V.start+V.count,vt=ne(st.start,P.width,4),B=ne(V.start,P.width,4);st.start<=pt+1&&vt===B&&ne(st.start+st.count-1,P.width,4)===vt?V.count=Math.max(V.count,st.start+st.count-V.start):(++Tt,yt[Tt]=st)}yt.length=Tt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let Et=0,V=yt.length;Et<V;Et++){let st=yt[Et],pt=Math.floor(st.start/4),vt=Math.ceil(st.count/4),B=pt%P.width,H=Math.floor(pt/P.width),Y=vt,$=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,B),e.pixelStorei(i.UNPACK_SKIP_ROWS,H),e.texSubImage2D(i.TEXTURE_2D,0,B,H,Y,$,j,dt,P.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function Le(F,P,j){let dt=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(dt=i.TEXTURE_3D);let ct=Ie(F,P),yt=P.source;e.bindTexture(dt,F.__webglTexture,i.TEXTURE0+j);let Tt=n.get(yt);if(yt.version!==Tt.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let $=me.getPrimaries(me.workingColorSpace),xt=P.colorSpace===zs?null:me.getPrimaries(P.colorSpace),lt=P.colorSpace===zs||$===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let rt=_(P.image,!1,s.maxTextureSize);rt=Ht(P,rt);let St=r.convert(P.format,P.colorSpace),Et=r.convert(P.type),V=w(P.internalFormat,St,Et,P.normalized,P.colorSpace,P.isVideoTexture);se(dt,P);let st,pt=P.mipmaps,vt=P.isVideoTexture!==!0,B=Tt.__version===void 0||ct===!0,H=yt.dataReady,Y=S(P,rt);if(P.isDepthTexture)V=x(P.format===gs,P.type),B&&(vt?e.texStorage2D(i.TEXTURE_2D,1,V,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,V,rt.width,rt.height,0,St,Et,null));else if(P.isDataTexture)if(pt.length>0){vt&&B&&e.texStorage2D(i.TEXTURE_2D,Y,V,pt[0].width,pt[0].height);for(let $=0,xt=pt.length;$<xt;$++)st=pt[$],vt?H&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,st.width,st.height,St,Et,st.data):e.texImage2D(i.TEXTURE_2D,$,V,st.width,st.height,0,St,Et,st.data);P.generateMipmaps=!1}else vt?(B&&e.texStorage2D(i.TEXTURE_2D,Y,V,rt.width,rt.height),H&&le(P,rt,St,Et)):e.texImage2D(i.TEXTURE_2D,0,V,rt.width,rt.height,0,St,Et,rt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){vt&&B&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Y,V,pt[0].width,pt[0].height,rt.depth);for(let $=0,xt=pt.length;$<xt;$++)if(st=pt[$],P.format!==oi)if(St!==null)if(vt){if(H)if(P.layerUpdates.size>0){let lt=Up(st.width,st.height,P.format,P.type);for(let D of P.layerUpdates){let N=st.data.subarray(D*lt/st.data.BYTES_PER_ELEMENT,(D+1)*lt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,D,st.width,st.height,1,St,N)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,st.width,st.height,rt.depth,St,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,V,st.width,st.height,rt.depth,0,st.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,st.width,st.height,rt.depth,St,Et,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,V,st.width,st.height,rt.depth,0,St,Et,st.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{vt&&B&&e.texStorage2D(i.TEXTURE_2D,Y,V,pt[0].width,pt[0].height);for(let $=0,xt=pt.length;$<xt;$++)st=pt[$],P.format!==oi?St!==null?vt?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,st.width,st.height,St,st.data):e.compressedTexImage2D(i.TEXTURE_2D,$,V,st.width,st.height,0,st.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?H&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,st.width,st.height,St,Et,st.data):e.texImage2D(i.TEXTURE_2D,$,V,st.width,st.height,0,St,Et,st.data)}else if(P.isDataArrayTexture)if(vt){if(B&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Y,V,rt.width,rt.height,rt.depth),H)if(P.layerUpdates.size>0){let $=Up(rt.width,rt.height,P.format,P.type);for(let xt of P.layerUpdates){let lt=rt.data.subarray(xt*$/rt.data.BYTES_PER_ELEMENT,(xt+1)*$/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,rt.width,rt.height,1,St,Et,lt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,St,Et,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,V,rt.width,rt.height,rt.depth,0,St,Et,rt.data);else if(P.isData3DTexture)vt?(B&&e.texStorage3D(i.TEXTURE_3D,Y,V,rt.width,rt.height,rt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,St,Et,rt.data)):e.texImage3D(i.TEXTURE_3D,0,V,rt.width,rt.height,rt.depth,0,St,Et,rt.data);else if(P.isFramebufferTexture){if(B)if(vt)e.texStorage2D(i.TEXTURE_2D,Y,V,rt.width,rt.height);else{let $=rt.width,xt=rt.height;for(let lt=0;lt<Y;lt++)e.texImage2D(i.TEXTURE_2D,lt,V,$,xt,0,St,Et,null),$>>=1,xt>>=1}}else if(P.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let $=i.canvas;if($.getAttribute("content")!=="drawable"&&$.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==$){$.appendChild(rt),u.add(P),$.onpaint=N=>{let k=N.changedElements;for(let Z of u)k.includes(Z.image)&&(Z.needsUpdate=!0)},$.requestPaint();return}let xt;try{xt=$.getElementImageDefaultSize(rt)}catch(N){if(N.name!=="InvalidStateError")throw N;$.requestPaint();return}let lt=Math.ceil(xt.width),D=Math.ceil(xt.height);if(lt===0||D===0)return;(B||F.__width!==lt||F.__height!==D)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,lt,D,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=lt,F.__height=D),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,rt,{width:lt,height:D}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(vt&&B){let $=Yt(pt[0]);e.texStorage2D(i.TEXTURE_2D,Y,V,$.width,$.height)}for(let $=0,xt=pt.length;$<xt;$++)st=pt[$],vt?H&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,St,Et,st):e.texImage2D(i.TEXTURE_2D,$,V,St,Et,st);P.generateMipmaps=!1}else if(vt){if(B){let $=Yt(rt);e.texStorage2D(i.TEXTURE_2D,Y,V,$.width,$.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Et,rt)}else e.texImage2D(i.TEXTURE_2D,0,V,St,Et,rt);M(P)&&P.mipmapsAutoUpdate===!0&&v(dt),Tt.__version=yt.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function Sn(F,P,j){if(P.image.length!==6)return;let dt=Ie(F,P),ct=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+j);let yt=n.get(ct);if(ct.version!==yt.__version||dt===!0){e.activeTexture(i.TEXTURE0+j);let Tt=me.getPrimaries(me.workingColorSpace),it=P.colorSpace===zs?null:me.getPrimaries(P.colorSpace),rt=P.colorSpace===zs||Tt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let St=P.isCompressedTexture||P.image[0].isCompressedTexture,Et=P.image[0]&&P.image[0].isDataTexture,V=[];for(let D=0;D<6;D++)!St&&!Et?V[D]=_(P.image[D],!0,s.maxCubemapSize):V[D]=Et?P.image[D].image:P.image[D],V[D]=Ht(P,V[D]);let st=V[0],pt=r.convert(P.format,P.colorSpace),vt=r.convert(P.type),B=w(P.internalFormat,pt,vt,P.normalized,P.colorSpace),H=P.isVideoTexture!==!0,Y=yt.__version===void 0||dt===!0,$=ct.dataReady,xt=S(P,st);se(i.TEXTURE_CUBE_MAP,P);let lt;if(P.isDepthTexture){if(B=x(P.format===gs,P.type),Y)if(H)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,B,st.width,st.height);else for(let D=0;D<6;D++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,B,st.width,st.height,0,pt,vt,null)}else if(St){H&&Y&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,B,st.width,st.height);for(let D=0;D<6;D++){lt=V[D].mipmaps;for(let N=0;N<lt.length;N++){let k=lt[N];P.format!==oi?pt!==null?H?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,N,0,0,k.width,k.height,pt,k.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,N,B,k.width,k.height,0,k.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,N,0,0,k.width,k.height,pt,vt,k.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,N,B,k.width,k.height,0,pt,vt,k.data)}}}else{if(lt=P.mipmaps,H&&Y){lt.length>0&&xt++;let D=Yt(V[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,B,D.width,D.height)}for(let D=0;D<6;D++)if(Et){H?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,V[D].width,V[D].height,pt,vt,V[D].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,B,V[D].width,V[D].height,0,pt,vt,V[D].data);for(let N=0;N<lt.length;N++){let Z=lt[N].image[D].image;H?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,N+1,0,0,Z.width,Z.height,pt,vt,Z.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,N+1,B,Z.width,Z.height,0,pt,vt,Z.data)}}else{H?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,pt,vt,V[D]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,B,pt,vt,V[D]);for(let N=0;N<lt.length;N++){let k=lt[N];H?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,N+1,0,0,pt,vt,k.image[D]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,N+1,B,pt,vt,k.image[D])}}}M(P)&&P.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),yt.__version=ct.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function Se(F,P,j,dt,ct,yt){let Tt=r.convert(j.format,j.colorSpace),it=r.convert(j.type),rt=w(j.internalFormat,Tt,it,j.normalized,j.colorSpace),St=n.get(P),Et=n.get(j);if(Et.__renderTarget=P,!St.__hasExternalTextures){let V=Math.max(1,P.width>>yt),st=Math.max(1,P.height>>yt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,yt,rt,V,st,P.depth,0,Tt,it,null):e.texImage2D(ct,yt,rt,V,st,0,Tt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),_t(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,ct,Et.__webglTexture,0,Ee(P)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,ct,Et.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mn(F,P,j){if(i.bindRenderbuffer(i.RENDERBUFFER,F),P.depthBuffer){let dt=P.depthTexture,ct=dt&&dt.isDepthTexture?dt.type:null,yt=x(P.stencilBuffer,ct),Tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(P),yt,P.width,P.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(P),yt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,yt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,F)}else{let dt=P.textures;for(let ct=0;ct<dt.length;ct++){let yt=dt[ct],Tt=r.convert(yt.format,yt.colorSpace),it=r.convert(yt.type),rt=w(yt.internalFormat,Tt,it,yt.normalized,yt.colorSpace);_t(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(P),rt,P.width,P.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(P),rt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,rt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(F,P,j){let dt=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(P.depthTexture);ct.__renderTarget=P;let yt=dt?P.depthTexture.image[0]:P.depthTexture.image;(!ct.__webglTexture||yt.width!==P.width||yt.height!==P.height)&&(yt.width=P.width,yt.height=P.height,P.depthTexture.needsUpdate=!0),dt?At(P.depthTexture,0):Mt(P.depthTexture,0);let Tt=ct.__webglTexture,it=Ee(P),rt=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,St=P.depthTexture.format===gs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===fs)_t(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,rt,Tt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,St,rt,Tt,0);else if(P.depthTexture.format===gs)_t(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,rt,Tt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,St,rt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ln(F){let P=n.get(F),j=F.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==F.depthTexture){let dt=F.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),dt){let ct=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,dt.removeEventListener("dispose",ct)};dt.addEventListener("dispose",ct),P.__depthDisposeCallback=ct}P.__boundDepthTexture=dt}if(F.depthTexture&&!P.__autoAllocateDepthBuffer)if(j)for(let dt=0;dt<6;dt++)ke(P.__webglFramebuffer[dt],F,dt);else F.texture.mipmaps.length>0?ke(P.__webglFramebuffer[0],F,0):ke(P.__webglFramebuffer,F,0);else if(j){P.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[dt]),P.__webglDepthbuffer[dt]===void 0)P.__webglDepthbuffer[dt]=i.createRenderbuffer(),mn(P.__webglDepthbuffer[dt],F,!1);else{let ct=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=P.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,yt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),mn(P.__webglDepthbuffer,F,!1);else{let ct=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(F,P,j){let dt=n.get(F);P!==void 0&&Se(dt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&ln(F)}function Ae(F){let P=F.texture,j=n.get(F),dt=n.get(P);F.addEventListener("dispose",C),A(F);let ct=F.textures,yt=F.isWebGLCubeRenderTarget===!0,Tt=ct.length>1;if(Tt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=P.version,a.memory.textures++),yt){j.__webglFramebuffer=[];for(let it=0;it<6;it++)if(P.mipmaps.length>0){j.__webglFramebuffer[it]=[];for(let rt=0;rt<P.mipmaps.length;rt++)j.__webglFramebuffer[it][rt]=i.createFramebuffer()}else j.__webglFramebuffer[it]=i.createFramebuffer()}else{if(P.mipmaps.length>0){j.__webglFramebuffer=[];for(let it=0;it<P.mipmaps.length;it++)j.__webglFramebuffer[it]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let it=0,rt=ct.length;it<rt;it++){let St=n.get(ct[it]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&_t(F)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let it=0;it<ct.length;it++){let rt=ct[it];j.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[it]);let St=r.convert(rt.format,rt.colorSpace),Et=r.convert(rt.type),V=w(rt.internalFormat,St,Et,rt.normalized,rt.colorSpace,F.isXRRenderTarget===!0),st=Ee(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,V,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,j.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),mn(j.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),se(i.TEXTURE_CUBE_MAP,P);for(let it=0;it<6;it++)if(P.mipmaps.length>0)for(let rt=0;rt<P.mipmaps.length;rt++)Se(j.__webglFramebuffer[it][rt],F,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,rt);else Se(j.__webglFramebuffer[it],F,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);M(P)?v(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let it=0,rt=ct.length;it<rt;it++){let St=ct[it],Et=n.get(St),V=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(V=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,Et.__webglTexture),se(V,St),Se(j.__webglFramebuffer,F,St,i.COLOR_ATTACHMENT0+it,V,0),M(St)&&v(V)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(it=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,dt.__webglTexture),se(it,P),P.mipmaps.length>0)for(let rt=0;rt<P.mipmaps.length;rt++)Se(j.__webglFramebuffer[rt],F,P,i.COLOR_ATTACHMENT0,it,rt);else Se(j.__webglFramebuffer,F,P,i.COLOR_ATTACHMENT0,it,0);M(P)?v(it):P.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&ln(F)}function X(F){let P=F.textures;for(let j=0,dt=P.length;j<dt;j++){let ct=P[j];if(M(ct)&&ct.mipmapsAutoUpdate===!0){let yt=b(F),Tt=n.get(ct).__webglTexture;e.bindTexture(yt,Tt),v(yt),e.unbindTexture()}}}let Ne=[];function ze(F){if(F.samples>0){if(_t(F)===!1){let P=F.textures,j=F.width,dt=F.height,ct=i.COLOR_BUFFER_BIT,yt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(F),it=P.length>1;if(it)for(let St=0;St<P.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let St=0;St<P.length;St++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let Et=n.get(P[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,j,dt,0,0,j,dt,ct,i.NEAREST),l===!0&&(Ne.length=0,Ne.push(i.COLOR_ATTACHMENT0+St),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Ne.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let St=0;St<P.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let Et=n.get(P[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let P=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Ee(F){return Math.min(s.maxSamples,F.samples)}function _t(F){let P=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Ve(F){let P=a.render.frame;h.get(F)!==P&&(h.set(F,P),F.update())}function Ht(F,P){let j=F.colorSpace,dt=F.format,ct=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||j!==Zo&&j!==zs&&(me.getTransfer(j)===De?(dt!==oi||ct!==xi)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",j)),P}function Yt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=Dt,this.resetTextureUnits=et,this.getTextureUnits=ft,this.setTextureUnits=wt,this.setTexture2D=Mt,this.setTexture2DArray=It,this.setTexture3D=Vt,this.setTextureCube=At,this.rebindTextures=Qe,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=ln,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=_t,this.dispose=U}function mT(i,t){function e(n,s=zs){let r,a=me.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===sh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_p)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xp)return i.BYTE;if(n===yp)return i.SHORT;if(n===Za)return i.UNSIGNED_SHORT;if(n===ih)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Li)return i.HALF_FLOAT;if(n===Mp)return i.ALPHA;if(n===Sp)return i.RGB;if(n===oi)return i.RGBA;if(n===fs)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===ah)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===dr)return i.RG;if(n===oh)return i.RG_INTEGER;if(n===lh)return i.RGBA_INTEGER;if(n===Ll||n===Nl||n===Dl||n===Ul)if(a===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ll)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ul)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ch||n===uh||n===hh||n===fh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ch)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dh||n===ph||n===mh||n===gh||n===xh||n===Fl||n===yh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dh||n===ph)return a===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gh)return r.COMPRESSED_R11_EAC;if(n===xh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fl)return r.COMPRESSED_RG11_EAC;if(n===yh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_h||n===vh||n===Mh||n===Sh||n===bh||n===wh||n===Th||n===Ah||n===Eh||n===Ch||n===Rh||n===Ph||n===Ih||n===Lh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_h)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Th)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ah)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Eh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ch)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ph)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ih)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nh||n===Dh||n===Uh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nh)return a===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fh||n===Oh||n===Ol||n===Bh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var gT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xT=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Jp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new cl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:gT,fragmentShader:xT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kp=class extends ds{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new Jp,p={},_=e.getContextAttributes(),M=null,v=null,b=[],w=[],x=new mt,S=null,A=null,E=new si;E.viewport=new _e;let T=new si;T.viewport=new _e;let C=[E,T],R=new Qu,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let Mt=b[at];return Mt===void 0&&(Mt=new Oa,b[at]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(at){let Mt=b[at];return Mt===void 0&&(Mt=new Oa,b[at]=Mt),Mt.getGripSpace()},this.getHand=function(at){let Mt=b[at];return Mt===void 0&&(Mt=new Oa,b[at]=Mt),Mt.getHandSpace()};function z(at){let Mt=w.indexOf(at.inputSource);if(Mt===-1)return;let It=b[Mt];It!==void 0&&(It.update(at.inputSource,at.frame,c||a),It.dispatchEvent({type:at.type,data:at.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let at=0;at<b.length;at++){let Mt=w[at];Mt!==null&&(w[at]=null,b[at].disconnect(Mt))}L=null,U=null,m.reset();for(let at in p)delete p[at];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),A!==null){let at=A.camera;at.fov=A.fov,at.zoom=A.zoom,at.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){o=at,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Vt=null,At=null;_.depth&&(At=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=_.stencil?gs:fs,Vt=_.stencil?qr:yi);let Wt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new fn(f.textureWidth,f.textureHeight,{format:oi,type:xi,depthTexture:new Ji(f.textureWidth,f.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let It={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new fn(d.framebufferWidth,d.framebufferHeight,{format:oi,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(at){for(let Mt=0;Mt<at.removed.length;Mt++){let It=at.removed[Mt],Vt=w.indexOf(It);Vt>=0&&(w[Vt]=null,b[Vt].disconnect(It))}for(let Mt=0;Mt<at.added.length;Mt++){let It=at.added[Mt],Vt=w.indexOf(It);if(Vt===-1){for(let Wt=0;Wt<b.length;Wt++)if(Wt>=w.length){w.push(It),Vt=Wt;break}else if(w[Wt]===null){w[Wt]=It,Vt=Wt;break}if(Vt===-1)break}let At=b[Vt];At&&At.connect(It)}}function q(at,Mt){Mt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(Mt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let Mt=at.near,It=at.far;m.texture!==null&&(m.depthNear>0&&(Mt=m.depthNear),m.depthFar>0&&(It=m.depthFar)),R.near=T.near=E.near=Mt,R.far=T.far=E.far=It,(L!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,U=R.far),R.layers.mask=at.layers.mask|6,E.layers.mask=R.layers.mask&-5,T.layers.mask=R.layers.mask&-3;let Vt=at.parent,At=R.cameras;q(R,Vt);for(let Wt=0;Wt<At.length;Wt++)q(At[Wt],Vt);R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&at.isPerspectiveCamera&&(A={camera:at,fov:at.fov,zoom:at.zoom}),et(at,R,Vt)};function et(at,Mt,It){It===null?at.matrix.copy(Mt.matrixWorld):(at.matrix.copy(It.matrixWorld),at.matrix.invert(),at.matrix.multiply(Mt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(Mt.projectionMatrix),at.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=Da*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(at){l=at,f!==null&&(f.fixedFoveation=at),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=at)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(at){return p[at]};let ft=null;function wt(at,Mt){if(h=Mt.getViewerPose(c||a),g=Mt,h!==null){let It=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Vt=!1;It.length!==R.cameras.length&&(R.cameras.length=0,Vt=!0);for(let kt=0;kt<It.length;kt++){let se=It[kt],Ie=null;if(d!==null)Ie=d.getViewport(se);else{let le=u.getViewSubImage(f,se);Ie=le.viewport,kt===0&&(t.setRenderTargetTextures(v,le.colorTexture,le.depthStencilTexture),t.setRenderTarget(v))}let ne=C[kt];ne===void 0&&(ne=new si,ne.layers.enable(kt),ne.viewport=new _e,C[kt]=ne),ne.matrix.fromArray(se.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(se.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),kt===0&&(R.matrix.copy(ne.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Vt===!0&&R.cameras.push(ne)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let kt=u.getDepthInformation(It[0]);kt&&kt.isValid&&kt.texture&&m.init(kt,s.renderState)}if(At&&At.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let kt=0;kt<It.length;kt++){let se=It[kt].camera;if(se){let Ie=p[se];Ie||(Ie=new cl,p[se]=Ie);let ne=u.getCameraImage(se);Ie.sourceTexture=ne}}}}for(let It=0;It<b.length;It++){let Vt=w[It],At=b[It];Vt!==null&&At!==void 0&&At.update(Vt,Mt,c||a)}ft&&ft(at,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),g=null}let Dt=new Tx;Dt.setAnimationLoop(wt),this.setAnimationLoop=function(at){ft=at},this.dispose=function(){}}},yT=new Ot,Ux=new te;Ux.set(-1,0,0,0,1,0,0,0,1);function _T(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Lp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,M,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(yT.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ux),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vT(i,t,e,n){let s={},r={};function a(_,M){let v=M.program;n.uniformBlockBinding(_,v,s[_.id])}function o(_,M){let v=s[_.id];v===void 0&&(g(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",m));let b=M.program;n.updateUBOMapping(_,b);let w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let M=i.createBuffer(),v=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],v=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,x=v.length;w<x;w++){let S=v[w];if(Array.isArray(S))for(let A=0,E=S.length;A<E;A++)h(S[A],w,A,b);else h(S,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,v,b){if(f(_,M,v,b)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let A=0;A<x.length;A++){let E=x[A],T=y(E,!0);u(E,_.__data,S),S+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function u(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function f(_,M,v,b){let w=_.value,x=M+"_"+v;if(Array.isArray(w)){b[x]===void 0&&(b[x]=[]);let S=b[x],A=!1;for(let E=0;E<w.length;E++)d(w[E],S,E)===!0&&(A=!0);return A}return d(w,b,x)}function d(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let b=M[v];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function g(_){let M=_.uniforms,v=0,b=16;for(let x=0,S=M.length;x<S;x++){let A=Array.isArray(M[x])?M[x]:[M[x]];for(let E=0,T=A.length;E<T;E++){let C=A[E],R=Array.isArray(C.value)?C.value:[C.value],L=Array.isArray(M[x])||Array.isArray(C.value),U=v;for(let G=0,K=R.length;G<K;G++){let q=R[G],et=y(q,L),ft=v%b,wt=ft%et.boundary,Dt=ft+wt;v+=wt,Dt!==0&&b-Dt<et.storage&&(v+=b-Dt),G===0&&(U=v),v+=et.storage}let z=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new z((v-U)/Float32Array.BYTES_PER_ELEMENT),C.__offset=U}}let w=v%b;return w>0&&(v+=b-w),_.__size=v,_.__cache={},this}function y(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var MT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xs=null;function ST(){return xs===null&&(xs=new hs(MT,16,16,dr,Li),xs.name="DFG_LUT",xs.minFilter=ai,xs.magFilter=ai,xs.wrapS=cs,xs.wrapT=cs,xs.generateMipmaps=!1,xs.needsUpdate=!0),xs}var Xh=class{constructor(t={}){let{canvas:e=q0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=xi}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=d,m=new Set([lh,oh,Il]),p=new Set([xi,yi,Za,qr,sh,rh]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,x=[],S=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,T=!1,C=null,R=null,L=null,U=null;this._outputColorSpace=ii;let z=0,G=0,K=null,q=-1,et=null,ft=new _e,wt=new _e,Dt=null,at=new Jt(0),Mt=0,It=e.width,Vt=e.height,At=1,Wt=null,Be=null,kt=new _e(0,0,It,Vt),se=new _e(0,0,It,Vt),Ie=!1,ne=new Fs,le=new rl,Le=!1,Sn=!1,Se=new Ot,mn=new O,ke=new _e,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function Ae(){return K===null?At:1}let X=n;function Ne(I,W){return e.getContext(I,W)}let ze,Ee,_t,Ve,Ht,Yt,F,P,j,dt,ct,yt,Tt,it,rt,St,Et,V,st,pt,vt,B,H;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",D,!1),X===null){let W="webgl2";if(X=Ne(W,I),X===null)throw Ne(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Y()}catch(I){throw e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",D,!1),Zt("WebGLRenderer: "+I.message),I}function Y(){ze=new Nb(X),ze.init(),vt=new mT(X,ze),Ee=new Sb(X,ze,t,vt),_t=new dT(X,ze),Ee.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),R=X.createFramebuffer(),L=X.createFramebuffer(),U=X.createFramebuffer(),Ve=new Fb(X),Ht=new Qw,Yt=new pT(X,ze,_t,Ht,Ee,vt,Ve),F=new Lb(E),P=new UM(X),B=new vb(X,P),j=new Db(X,P,Ve,B),dt=new Bb(X,j,P,B,Ve),V=new Ob(X,Ee,Yt),rt=new bb(Ht),ct=new jw(E,F,ze,Ee,B,rt),yt=new _T(E,Ht),Tt=new eT,it=new oT(ze),Et=new _b(E,F,_t,dt,g,l),St=new fT(E,dt,Ee),H=new vT(X,Ve,Ee,_t),st=new Mb(X,ze,Ve),pt=new Ub(X,ze,Ve),Ve.programs=ct.programs,E.capabilities=Ee,E.extensions=ze,E.properties=Ht,E.renderLists=Tt,E.shadowMap=St,E.state=_t,E.info=Ve}y!==xi&&(A=new zb(y,e.width,e.height,o,s,r));let $=new Kp(E,X);this.xr=$,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let I=ze.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ze.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(I){I===void 0||I===At||(At=I,this.setSize(It,Vt,!1))},this.getSize=function(I){return I.set(It,Vt)},this.setSize=function(I,W,tt=!0){if($.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}It=I,Vt=W,e.width=Math.floor(I*At),e.height=Math.floor(W*At),tt===!0&&(e.style.width=I+"px",e.style.height=W+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(It*At,Vt*At).floor()},this.setDrawingBufferSize=function(I,W,tt){It=I,Vt=W,At=tt,e.width=Math.floor(I*tt),e.height=Math.floor(W*tt),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,I,W)},this.setEffects=function(I){if(y===xi){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let W=0;W<I.length;W++)if(I[W].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ft)},this.getViewport=function(I){return I.copy(kt)},this.setViewport=function(I,W,tt,J){I.isVector4?kt.set(I.x,I.y,I.z,I.w):kt.set(I,W,tt,J),_t.viewport(ft.copy(kt).multiplyScalar(Ae()).round())},this.getScissor=function(I){return I.copy(se)},this.setScissor=function(I,W,tt,J){I.isVector4?se.set(I.x,I.y,I.z,I.w):se.set(I,W,tt,J),_t.scissor(wt.copy(se).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(I){_t.setScissorTest(Ie=I)},this.setOpaqueSort=function(I){Wt=I},this.setTransparentSort=function(I){Be=I},this.getClearColor=function(I){return I.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(I=!0,W=!0,tt=!0){let J=0;if(I){let Q=!1;if(K!==null){let bt=K.texture.format;Q=m.has(bt)}if(Q){let bt=K.texture.type,Ft=p.has(bt),Rt=Et.getClearColor(),Nt=Et.getClearAlpha(),Xt=Rt.r,Kt=Rt.g,xe=Rt.b;Ft?(_[0]=Xt,_[1]=Kt,_[2]=xe,_[3]=Nt,X.clearBufferuiv(X.COLOR,0,_)):(M[0]=Xt,M[1]=Kt,M[2]=xe,M[3]=Nt,X.clearBufferiv(X.COLOR,0,M))}else J|=X.COLOR_BUFFER_BIT}W&&(J|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(J|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&X.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),C=I},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",D,!1),A!==null&&A.dispose(),Et.dispose(),Tt.dispose(),it.dispose(),Yt.dispose(),Ht.dispose(),F.dispose(),dt.dispose(),j.dispose(),B.dispose(),H.dispose(),ct.dispose(),$.dispose(),$.removeEventListener("sessionstart",ht),$.removeEventListener("sessionend",re),ce.stop()};function xt(I){I.preventDefault(),jo("WebGLRenderer: Context Lost."),T=!0}function lt(){jo("WebGLRenderer: Context Restored."),T=!1;let I=Ve.autoReset,W=St.enabled,tt=St.autoUpdate,J=St.needsUpdate,Q=St.type;Y(),Ve.autoReset=I,St.enabled=W,St.autoUpdate=tt,St.needsUpdate=J,St.type=Q}function D(I){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function N(I){let W=I.target;W.removeEventListener("dispose",N),k(W)}function k(I){Z(I),Ht.remove(I)}function Z(I){let W=Ht.get(I).programs;W!==void 0&&(W.forEach(function(tt){ct.releaseProgram(tt)}),(I.isShaderMaterial||I.isNodeMaterial)&&ct.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,tt,J,Q,bt){W===null&&(W=ln);let Ft=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Rt=ti(I,W,tt,J,Q);_t.setMaterial(J,Ft);let Nt=tt.index,Xt=1;if(J.wireframe===!0){if(Nt=j.getWireframeAttribute(tt),Nt===void 0)return;Xt=2}let Kt=tt.drawRange,xe=tt.attributes.position,zt=Kt.start*Xt,pe=(Kt.start+Kt.count)*Xt;bt!==null&&(zt=Math.max(zt,bt.start*Xt),pe=Math.min(pe,(bt.start+bt.count)*Xt)),Nt!==null?(zt=Math.max(zt,0),pe=Math.min(pe,Nt.count)):xe!=null&&(zt=Math.max(zt,0),pe=Math.min(pe,xe.count));let hn=pe-zt;if(hn<0||hn===1/0)return;B.setup(Q,J,Rt,tt,Nt);let tn,Ze=st;if(Nt!==null&&(tn=P.get(Nt),Ze=pt,Ze.setIndex(tn)),Q.isMesh)J.wireframe===!0?(_t.setLineWidth(J.wireframeLinewidth*Ae()),Ze.setMode(X.LINES)):Ze.setMode(X.TRIANGLES);else if(Q.isLine){let Wn=J.linewidth;Wn===void 0&&(Wn=1),_t.setLineWidth(Wn*Ae()),Q.isLineSegments?Ze.setMode(X.LINES):Q.isLineLoop?Ze.setMode(X.LINE_LOOP):Ze.setMode(X.LINE_STRIP)}else Q.isPoints?Ze.setMode(X.POINTS):Q.isSprite&&Ze.setMode(X.TRIANGLES);if(Q.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Ze.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Wn=Q._multiDrawStarts,Bt=Q._multiDrawCounts,ei=Q._multiDrawCount,Ce=Nt?P.get(Nt).bytesPerElement:1,Ir=Ht.get(J).currentProgram.getUniforms();for(let Xn=0;Xn<ei;Xn++)Ir.setValue(X,"_gl_DrawID",Xn),Ze.render(Wn[Xn]/Ce,Bt[Xn])}else if(Q.isInstancedMesh)Ze.renderInstances(zt,hn,Q.count);else if(tt.isInstancedBufferGeometry){let Wn=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Bt=Math.min(tt.instanceCount,Wn);Ze.renderInstances(zt,hn,Bt)}else Ze.render(zt,hn)};function gt(I,W,tt,J){C!==null&&I.isNodeMaterial&&C.setObject(J,I),Le===!0&&rt.setState(I,tt,!1),I.transparent===!0&&I.side===He&&I.forceSinglePass===!1?(I.side=Fn,I.needsUpdate=!0,Nn(I,W,J),I.side=Ki,I.needsUpdate=!0,Nn(I,W,J),I.side=He):Nn(I,W,J)}this.compile=function(I,W,tt=null){tt===null&&(tt=I),C!==null&&C.renderStart(I,W,tt),w=it.get(tt),w.init(W),S.push(w),tt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),I!==tt&&I.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),Sn=this.localClippingEnabled,Le=rt.init(this.clippingPlanes,Sn),Le===!0&&rt.setGlobalState(this.clippingPlanes,W),C!==null&&St.render(w.state.shadowsArray,tt,W);let J=new Set;return I.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let bt=Q.material;if(bt)if(Array.isArray(bt))for(let Ft=0;Ft<bt.length;Ft++){let Rt=bt[Ft];gt(Rt,tt,W,Q),J.add(Rt)}else gt(bt,tt,W,Q),J.add(bt)}),w=S.pop(),C!==null&&C.renderEnd(),J},this.compileAsync=function(I,W,tt=null){let J=this.compile(I,W,tt);return new Promise(Q=>{function bt(){if(J.forEach(function(Ft){let Nt=Ht.get(Ft).currentProgram;(Nt===void 0||Nt.isReady())&&J.delete(Ft)}),J.size===0){Q(I);return}setTimeout(bt,10)}ze.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Ct=null;function Lt(I){Ct&&Ct(I)}function ht(){ce.stop()}function re(){ce.start()}let ce=new Tx;ce.setAnimationLoop(Lt),typeof self<"u"&&ce.setContext(self),this.setAnimationLoop=function(I){Ct=I,$.setAnimationLoop(I),I===null?ce.stop():ce.start()},$.addEventListener("sessionstart",ht),$.addEventListener("sessionend",re),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;C!==null&&C.renderStart(I,W);let tt=$.enabled===!0&&$.isPresenting===!0,J=A!==null&&(K===null||tt)&&A.begin(E,K);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(W),W=$.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,W,K),w=it.get(I,S.length),w.init(W),w.state.textureUnits=Yt.getTextureUnits(),S.push(w),Se.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?le.setFromArrayCamera(W):ne.setFromProjectionMatrix(Se,ki,W.reversedDepth),Sn=this.localClippingEnabled,Le=rt.init(this.clippingPlanes,Sn),b=Tt.get(I,x.length),b.init(),x.push(b),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){let Ft=E.xr.getDepthSensingMesh();Ft!==null&&cn(Ft,W,-1/0,E.sortObjects)}cn(I,W,0,E.sortObjects),b.finish(),C!==null&&C.updateLights(w.state.lightsArray),E.sortObjects===!0&&b.sort(Wt,Be),Qe=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Qe&&Et.addToRenderList(b,I),this.info.autoReset===!0&&this.info.reset(),Le===!0&&rt.beginShadows();let Q=w.state.shadowsArray;if(St.render(Q,I,W),Le===!0&&rt.endShadows(),(J&&A.hasRenderPass())===!1){let Ft=b.opaque,Rt=b.transmissive;if(w.setupLights(),W.isArrayCamera){let Nt=W.cameras;if(Rt.length>0)for(let Xt=0,Kt=Nt.length;Xt<Kt;Xt++){let xe=Nt[Xt];Te(Ft,Rt,I,xe)}Qe&&Et.render(I);for(let Xt=0,Kt=Nt.length;Xt<Kt;Xt++){let xe=Nt[Xt];un(b,I,xe,xe.viewport)}}else Rt.length>0&&Te(Ft,Rt,I,W),Qe&&Et.render(I),un(b,I,W)}K!==null&&G===0&&(Yt.updateMultisampleRenderTarget(K),Yt.updateRenderTargetMipmap(K)),J&&A.end(E),I.isScene===!0&&I.onAfterRender(E,I,W),B.resetDefaultState(),q=-1,et=null,S.pop(),S.length>0?(w=S[S.length-1],Yt.setTextureUnits(w.state.textureUnits),Le===!0&&rt.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,C!==null&&C.renderEnd()};function cn(I,W,tt,J){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)tt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLight)w.pushLight(I),I.castShadow&&w.pushShadow(I);else if(I.isSprite){let Ft=W.isArrayCamera?le:ne;if(!I.frustumCulled||I.intersectsFrustum(Ft)){J&&ke.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Se);let Rt=dt.update(I),Nt=I.material;Nt.visible&&b.push(I,Rt,Nt,tt,ke.z,null,W)}}else if(I.isMesh||I.isLine||I.isPoints){let Ft=W.isArrayCamera?le:ne;if(!I.frustumCulled||I.intersectsFrustum(Ft)){let Rt=dt.update(I),Nt=I.material;if(J&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ke.copy(I.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),ke.copy(Rt.boundingSphere.center)),ke.applyMatrix4(I.matrixWorld).applyMatrix4(Se)),Array.isArray(Nt)){let Xt=Rt.groups;for(let Kt=0,xe=Xt.length;Kt<xe;Kt++){let zt=Xt[Kt],pe=Nt[zt.materialIndex];pe&&pe.visible&&b.push(I,Rt,pe,tt,ke.z,zt,W)}}else Nt.visible&&b.push(I,Rt,Nt,tt,ke.z,null,W)}}}let bt=I.children;for(let Ft=0,Rt=bt.length;Ft<Rt;Ft++)cn(bt[Ft],W,tt,J)}function un(I,W,tt,J){let{opaque:Q,transmissive:bt,transparent:Ft}=I;w.setupLightsView(tt),Le===!0&&rt.setGlobalState(E.clippingPlanes,tt),J&&_t.viewport(ft.copy(J)),Q.length>0&&gn(Q,W,tt),bt.length>0&&gn(bt,W,tt),Ft.length>0&&gn(Ft,W,tt),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Te(I,W,tt,J){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[J.id]===void 0){let zt=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[J.id]=new fn(1,1,{generateMipmaps:!0,type:zt?Li:xi,minFilter:Xr,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let bt=w.state.transmissionRenderTarget[J.id],Ft=J.viewport||ft;bt.setSize(Ft.z*E.transmissionResolutionScale,Ft.w*E.transmissionResolutionScale);let Rt=E.getRenderTarget(),Nt=E.getActiveCubeFace(),Xt=E.getActiveMipmapLevel();E.setRenderTarget(bt),E.getClearColor(at),Mt=E.getClearAlpha(),Mt<1&&E.setClearColor(16777215,.5),E.clear(),Qe&&Et.render(tt);let Kt=E.toneMapping;E.toneMapping=ms;let xe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),w.setupLightsView(J),Le===!0&&rt.setGlobalState(E.clippingPlanes,J),gn(I,tt,J),Yt.updateMultisampleRenderTarget(bt),Yt.updateRenderTargetMipmap(bt),ze.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let pe=0,hn=W.length;pe<hn;pe++){let tn=W[pe],{object:Ze,geometry:Wn,material:Bt,group:ei}=tn;if(Bt.side===He&&Ze.layers.test(J.layers)){let Ce=Bt.side;Bt.side=Fn,Bt.needsUpdate=!0,ue(Ze,tt,J,Wn,Bt,ei),Bt.side=Ce,Bt.needsUpdate=!0,zt=!0}}zt===!0&&(Yt.updateMultisampleRenderTarget(bt),Yt.updateRenderTargetMipmap(bt))}E.setRenderTarget(Rt,Nt,Xt),E.setClearColor(at,Mt),xe!==void 0&&(J.viewport=xe),E.toneMapping=Kt}function gn(I,W,tt){let J=W.isScene===!0?W.overrideMaterial:null;for(let Q=0,bt=I.length;Q<bt;Q++){let Ft=I[Q],{object:Rt,geometry:Nt,group:Xt}=Ft,Kt=Ft.material;Kt.allowOverride===!0&&J!==null&&(Kt=J),Rt.layers.test(tt.layers)&&ue(Rt,W,tt,Nt,Kt,Xt)}}function ue(I,W,tt,J,Q,bt){C!==null&&Q.isNodeMaterial&&C.setObject(I,Q),I.onBeforeRender(E,W,tt,J,Q,bt),I.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Q.onBeforeRender(E,W,tt,J,I,bt),Q.transparent===!0&&Q.side===He&&Q.forceSinglePass===!1?(Q.side=Fn,Q.needsUpdate=!0,E.renderBufferDirect(tt,W,J,Q,I,bt),Q.side=Ki,Q.needsUpdate=!0,E.renderBufferDirect(tt,W,J,Q,I,bt),Q.side=He):E.renderBufferDirect(tt,W,J,Q,I,bt),I.onAfterRender(E,W,tt,J,Q,bt)}function Wi(I){let W=0;for(let tt of I)tt.texture!==null&&W++;return W}function Nn(I,W,tt){W.isScene!==!0&&(W=ln);let J=Ht.get(I),Q=w.state.lights,bt=w.state.shadowsArray,Ft=Q.state.version,Rt=ct.getParameters(I,Q.state,bt,W,tt,w.state.lightProbeGridArray),Nt=ct.getProgramCacheKey(Rt),Xt=J.programs;J.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;let Kt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;J.envMap=F.get(I.envMap||J.environment,Kt),J.envMapRotation=J.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,Xt===void 0&&(I.addEventListener("dispose",N),Xt=new Map,J.programs=Xt,J.programVariants=new Map);let xe=Xt.get(Nt);if(xe!==void 0){if(J.currentProgram===xe&&J.lightsStateVersion===Ft)return xn(I,Rt),xe}else Rt.uniforms=ct.getUniforms(I),C!==null&&I.isNodeMaterial&&C.build(I,tt,Rt),I.onBeforeCompile(Rt,E),xe=ct.acquireProgram(Rt,Nt),Xt.set(Nt,xe),J.uniforms=Rt.uniforms;let zt=J.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(zt.clippingPlanes=rt.uniform),xn(I,Rt),J.needsLights=We(I),J.lightsStateVersion=Ft,J.needsLights&&(zt.ambientLightColor.value=Q.state.ambient,zt.sunLights.value=Q.state.sun,zt.sunLightShadows.value=Q.state.sunShadow,zt.directionalLights.value=Q.state.directional,zt.directionalLightShadows.value=Q.state.directionalShadow,zt.spotLights.value=Q.state.spot,zt.spotLightShadows.value=Q.state.spotShadow,zt.rectAreaLights.value=Q.state.rectArea,zt.ltc_1.value=Q.state.rectAreaLTC1,zt.ltc_2.value=Q.state.rectAreaLTC2,zt.pointLights.value=Q.state.point,zt.pointLightShadows.value=Q.state.pointShadow,zt.hemisphereLights.value=Q.state.hemi,zt.sunShadowMatrix.value=Q.state.sunShadowMatrix,zt.sunShadowCascade.value=Q.state.sunShadowCascade,zt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,zt.spotLightMatrix.value=Q.state.spotLightMatrix,zt.spotLightMap.value=Q.state.spotLightMap,zt.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=Wi(w.state.lightProbeGridArray),J.currentProgram=xe,J.uniformsList=null,xe}function Oi(I,W,tt,J,Q){let bt=Ht.get(I),Ft=bt.currentProgram.id+","+J+","+Q,Rt=bt.programVariants.get(Ft);return Rt===void 0?(Rt=Nn(I,W,tt),bt.programVariants.set(Ft,Rt)):(bt.currentProgram=Rt,bt.uniformsList=null,bt.outputColorSpace=J,bt.toneMapping=Q),Rt}function rn(I){if(I.uniformsList===null){let W=I.currentProgram.getUniforms();I.uniformsList=Ja.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function xn(I,W){let tt=Ht.get(I);tt.outputColorSpace=W.outputColorSpace,tt.batching=W.batching,tt.batchingColor=W.batchingColor,tt.instancing=W.instancing,tt.instancingColor=W.instancingColor,tt.instancingMorph=W.instancingMorph,tt.skinning=W.skinning,tt.morphTargets=W.morphTargets,tt.morphNormals=W.morphNormals,tt.morphColors=W.morphColors,tt.morphTargetsCount=W.morphTargetsCount,tt.numClippingPlanes=W.numClippingPlanes,tt.numIntersection=W.numClipIntersection,tt.vertexAlphas=W.vertexAlphas,tt.vertexTangents=W.vertexTangents,tt.toneMapping=W.toneMapping}function ti(I,W,tt,J,Q){W.isScene!==!0&&(W=ln),Yt.resetTextureUnits();let bt=W.fog,Ft=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Rt=K===null?E.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:me.workingColorSpace,Nt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Xt=F.get(J.envMap||Ft,Nt),Kt=J.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,xe=!!tt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),zt=!!tt.morphAttributes.position,pe=!!tt.morphAttributes.normal,hn=!!tt.morphAttributes.color,tn=ms;J.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(tn=E.toneMapping);let Ze=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Wn=Ze!==void 0?Ze.length:0,Bt=Ht.get(J),ei=w.state.lights;if(Le===!0&&(Sn===!0||I!==et)){let en=I===et&&J.id===q;rt.setState(J,I,en)}let Ce=!1,Ir=!1;J.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==ei.state.version||Q.isBatchedMesh&&Bt.batching===!1||!Q.isBatchedMesh&&Bt.batching===!0||Q.isBatchedMesh&&Bt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Bt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Bt.instancing===!1||!Q.isInstancedMesh&&Bt.instancing===!0||Q.isSkinnedMesh&&Bt.skinning===!1||!Q.isSkinnedMesh&&Bt.skinning===!0||Q.isInstancedMesh&&Bt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Bt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Bt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Bt.instancingMorph===!1&&Q.morphTexture!==null||Bt.envMap!==Xt||J.fog===!0&&Bt.fog!==bt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==rt.numPlanes||Bt.numIntersection!==rt.numIntersection)||Bt.vertexAlphas!==Kt||Bt.vertexTangents!==xe||Bt.morphTargets!==zt||Bt.morphNormals!==pe||Bt.morphColors!==hn||Bt.morphTargetsCount!==Wn||Bt.numLightProbeGrids!==Wi(w.state.lightProbeGridArray)?Ce=!0:(Bt.outputColorSpace!==Rt||Bt.toneMapping!==tn)&&(Ir=!0):(Ce=!0,Bt.__version=J.version);let Xn=Bt.currentProgram;(Ce===!0||Ir===!0)&&(Xn=Ir===!0?Oi(J,W,Q,Rt,tn):Nn(J,W,Q),C&&J.isNodeMaterial&&C.onUpdateProgram(J,Xn,Bt));let Cc=!1,js=!1,Lr=!1,be=Xn.getUniforms(),In=Bt.uniforms;if(_t.useProgram(Xn.program)&&(Cc=!0,js=!0,Lr=!0),J.id!==q&&(q=J.id,js=!0),Cc||et!==I){_t.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),be.setValue(X,"projectionMatrix",I.projectionMatrix),be.setValue(X,"viewMatrix",I.matrixWorldInverse);let Tn=be.map.cameraPosition;Tn!==void 0&&Tn.setValue(X,mn.setFromMatrixPosition(I.matrixWorld)),Ee.logarithmicDepthBuffer&&be.setValue(X,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&be.setValue(X,"isOrthographic",I.isOrthographicCamera===!0),et!==I&&(et=I,js=!0,Lr=!0)}if(Bt.needsLights&&(ei.state.sunShadowMap.length>0&&be.setValue(X,"sunShadowMap",ei.state.sunShadowMap,Yt),ei.state.directionalShadowMap.length>0&&be.setValue(X,"directionalShadowMap",ei.state.directionalShadowMap,Yt),ei.state.spotShadowMap.length>0&&be.setValue(X,"spotShadowMap",ei.state.spotShadowMap,Yt),ei.state.pointShadowMap.length>0&&be.setValue(X,"pointShadowMap",ei.state.pointShadowMap,Yt)),Q.isSkinnedMesh){be.setOptional(X,Q,"bindMatrix"),be.setOptional(X,Q,"bindMatrixInverse");let en=Q.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),be.setValue(X,"boneTexture",en.boneTexture,Yt))}Q.isBatchedMesh&&(be.setOptional(X,Q,"batchingTexture"),be.setValue(X,"batchingTexture",Q._matricesTexture,Yt),be.setOptional(X,Q,"batchingIdTexture"),be.setValue(X,"batchingIdTexture",Q._indirectTexture,Yt),be.setOptional(X,Q,"batchingColorTexture"),Q._colorsTexture!==null&&be.setValue(X,"batchingColorTexture",Q._colorsTexture,Yt));let Xi=tt.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&V.update(Q,tt,Xn),(js||Bt.receiveShadow!==Q.receiveShadow)&&(Bt.receiveShadow=Q.receiveShadow,be.setValue(X,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(In.envMapIntensity.value=W.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=ST()),js){if(be.setValue(X,"toneMappingExposure",E.toneMappingExposure),Bt.needsLights&&Gn(In,Lr),bt&&J.fog===!0&&yt.refreshFogUniforms(In,bt),yt.refreshMaterialUniforms(In,J,At,Vt,w.state.transmissionRenderTarget[I.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let en=v,Tn=0;for(let ss of w.state.lightProbeGridArray)ss.texture!==null&&(en.textures[Tn]=ss.texture,en.min[Tn]=ss.boundingBox.min,en.max[Tn]=ss.boundingBox.max,en.resolution[Tn]=ss.resolution,en.intensity[Tn]=ss.intensity,Tn++);for(let ss in en)en[ss].length=Tn;In.probesSH.value=en.textures,In.probesMin.value=en.min,In.probesMax.value=en.max,In.probesResolution.value=en.resolution,In.probesIntensity.value=en.intensity}Ja.upload(X,rn(Bt),In,Yt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ja.upload(X,rn(Bt),In,Yt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&be.setValue(X,"center",Q.center),be.setValue(X,"modelViewMatrix",Q.modelViewMatrix),be.setValue(X,"normalMatrix",Q.normalMatrix),be.setValue(X,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){let en=J.uniformsGroups;for(let Tn=0,ss=en.length;Tn<ss;Tn++){let hg=en[Tn];H.update(hg,Xn),H.bind(hg,Xn)}}return Xn}function Gn(I,W){I.ambientLightColor.needsUpdate=W,I.sunLights.needsUpdate=W,I.sunLightShadows.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function We(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(I,W,tt){let J=Ht.get(I);J.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ht.get(I.texture).__webglTexture=W,Ht.get(I.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:tt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,W){let tt=Ht.get(I);tt.__webglFramebuffer=W,tt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(I,W=0,tt=0){K=I,z=W,G=tt;let J=null,Q=!1,bt=!1;if(I){let Rt=Ht.get(I);if(Rt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(X.FRAMEBUFFER,Rt.__webglFramebuffer),ft.copy(I.viewport),wt.copy(I.scissor),Dt=I.scissorTest,_t.viewport(ft),_t.scissor(wt),_t.setScissorTest(Dt),q=-1;return}else if(Rt.__webglFramebuffer===void 0)Yt.setupRenderTarget(I);else if(Rt.__hasExternalTextures)Yt.rebindTextures(I,Ht.get(I.texture).__webglTexture,Ht.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Kt=I.depthTexture;if(Rt.__boundDepthTexture!==Kt){if(Kt!==null&&Ht.has(Kt)&&(I.width!==Kt.image.width||I.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(I)}}let Nt=I.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(bt=!0);let Xt=Ht.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Xt[W])?J=Xt[W][tt]:J=Xt[W],Q=!0):I.samples>0&&Yt.useMultisampledRTT(I)===!1?J=Ht.get(I).__webglMultisampledFramebuffer:Array.isArray(Xt)?J=Xt[tt]:J=Xt,ft.copy(I.viewport),wt.copy(I.scissor),Dt=I.scissorTest}else ft.copy(kt).multiplyScalar(At).round(),wt.copy(se).multiplyScalar(At).round(),Dt=Ie;if(tt!==0&&(J=R),_t.bindFramebuffer(X.FRAMEBUFFER,J)&&_t.drawBuffers(I,J),_t.viewport(ft),_t.scissor(wt),_t.setScissorTest(Dt),Q){let Rt=Ht.get(I.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,Rt.__webglTexture,tt)}else if(bt){let Rt=W;for(let Nt=0;Nt<I.textures.length;Nt++){let Xt=Ht.get(I.textures[Nt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Nt,Xt.__webglTexture,tt,Rt)}}else if(I!==null&&tt!==0){let Rt=Ht.get(I.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Rt.__webglTexture,tt)}q=-1};function Pn(I){let W=Ht.get(I);return(W.__readFormat!==I.format||W.__readType!==I.type)&&(W.__readFormat=I.format,W.__readType=I.type,W.__formatReadable=Ee.textureFormatReadable(I.format),W.__typeReadable=Ee.textureTypeReadable(I.type)),W}this.readRenderTargetPixels=function(I,W,tt,J,Q,bt,Ft,Rt=0){if(!(I&&I.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Ht.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Nt=Nt[Ft]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let Xt=_t.getBoundFramebuffer(X.READ_FRAMEBUFFER);_t.bindFramebuffer(X.READ_FRAMEBUFFER,Nt);try{let Kt=I.textures[Rt],xe=Kt.format,zt=Kt.type;I.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Rt);let pe=Pn(Kt);if(pe.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-J&&tt>=0&&tt<=I.height-Q&&X.readPixels(W,tt,J,Q,vt.convert(xe),vt.convert(zt),bt)}finally{_t.bindFramebuffer(X.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(I,W,tt,J,Q,bt,Ft,Rt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Ht.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Nt=Nt[Ft]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(W>=0&&W<=I.width-J&&tt>=0&&tt<=I.height-Q){let Xt=_t.getBoundFramebuffer(X.READ_FRAMEBUFFER);_t.bindFramebuffer(X.READ_FRAMEBUFFER,Nt);let Kt=I.textures[Rt],xe=Kt.format,zt=Kt.type;I.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Rt);let pe=Pn(Kt);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,hn),X.bufferData(X.PIXEL_PACK_BUFFER,bt.byteLength,X.STREAM_READ),X.readPixels(W,tt,J,Q,vt.convert(xe),vt.convert(zt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(X.READ_FRAMEBUFFER,Xt);let tn=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await $0(X,tn,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,hn),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,bt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(hn),X.deleteSync(tn),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,W=null,tt=0){let J=Math.pow(2,-tt),Q=Math.floor(I.image.width*J),bt=Math.floor(I.image.height*J),Ft=W!==null?W.x:0,Rt=W!==null?W.y:0;Yt.setTexture2D(I,0),_t.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,tt,0,0,Ft,Rt,Q,bt),_t.unbindTexture()},this.copyTextureToTexture=function(I,W,tt=null,J=null,Q=0,bt=0){let Ft,Rt,Nt,Xt,Kt,xe,zt,pe,hn,tn=I.isCompressedTexture?I.mipmaps[bt]:I.image;if(tt!==null)Ft=tt.max.x-tt.min.x,Rt=tt.max.y-tt.min.y,Nt=tt.isBox3?tt.max.z-tt.min.z:1,Xt=tt.min.x,Kt=tt.min.y,xe=tt.isBox3?tt.min.z:0;else{let be=Math.pow(2,-Q);Ft=Math.floor(I.width*be),Rt=Math.floor(I.height*be),I.isDataArrayTexture?Nt=tn.depth:I.isData3DTexture?Nt=Math.floor(tn.depth*be):Nt=1,Xt=0,Kt=0,xe=0}J!==null?(zt=J.x,pe=J.y,hn=J.z):(zt=0,pe=0,hn=0);let Ze=vt.convert(W.format),Wn=vt.convert(W.type),Bt;W.isData3DTexture?(Yt.setTexture3D(W,0),Bt=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Yt.setTexture2DArray(W,0),Bt=X.TEXTURE_2D_ARRAY):(Yt.setTexture2D(W,0),Bt=X.TEXTURE_2D),_t.activeTexture(X.TEXTURE0),_t.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),_t.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),_t.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let ei=_t.getParameter(X.UNPACK_ROW_LENGTH),Ce=_t.getParameter(X.UNPACK_IMAGE_HEIGHT),Ir=_t.getParameter(X.UNPACK_SKIP_PIXELS),Xn=_t.getParameter(X.UNPACK_SKIP_ROWS),Cc=_t.getParameter(X.UNPACK_SKIP_IMAGES);_t.pixelStorei(X.UNPACK_ROW_LENGTH,tn.width),_t.pixelStorei(X.UNPACK_IMAGE_HEIGHT,tn.height),_t.pixelStorei(X.UNPACK_SKIP_PIXELS,Xt),_t.pixelStorei(X.UNPACK_SKIP_ROWS,Kt),_t.pixelStorei(X.UNPACK_SKIP_IMAGES,xe);let js=I.isDataArrayTexture||I.isData3DTexture,Lr=W.isDataArrayTexture||W.isData3DTexture;if(I.isDepthTexture){let be=Ht.get(I),In=Ht.get(W),Xi=Ht.get(be.__renderTarget),en=Ht.get(In.__renderTarget);_t.bindFramebuffer(X.READ_FRAMEBUFFER,Xi.__webglFramebuffer),_t.bindFramebuffer(X.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let Tn=0;Tn<Nt;Tn++)js&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ht.get(I).__webglTexture,Q,xe+Tn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ht.get(W).__webglTexture,bt,hn+Tn)),X.blitFramebuffer(Xt,Kt,Xt+Ft,Kt+Rt,zt,pe,zt+Ft,pe+Rt,X.DEPTH_BUFFER_BIT,X.NEAREST);_t.bindFramebuffer(X.READ_FRAMEBUFFER,null),_t.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(Q!==0||I.isRenderTargetTexture||Ht.has(I)){let be=Ht.get(I),In=Ht.get(W);_t.bindFramebuffer(X.READ_FRAMEBUFFER,L),_t.bindFramebuffer(X.DRAW_FRAMEBUFFER,U);for(let Xi=0;Xi<Nt;Xi++)js?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,be.__webglTexture,Q,xe+Xi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,be.__webglTexture,Q),Lr?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,In.__webglTexture,bt,hn+Xi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,In.__webglTexture,bt),Q!==0?X.blitFramebuffer(Xt,Kt,Xt+Ft,Kt+Rt,zt,pe,zt+Ft,pe+Rt,X.COLOR_BUFFER_BIT,X.NEAREST):Lr?X.copyTexSubImage3D(Bt,bt,zt,pe,hn+Xi,Xt,Kt,Ft,Rt):X.copyTexSubImage2D(Bt,bt,zt,pe,Xt,Kt,Ft,Rt);_t.bindFramebuffer(X.READ_FRAMEBUFFER,null),_t.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Lr?I.isDataTexture||I.isData3DTexture?X.texSubImage3D(Bt,bt,zt,pe,hn,Ft,Rt,Nt,Ze,Wn,tn.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(Bt,bt,zt,pe,hn,tn.width,tn.height,Nt,Ze,tn.data):X.texSubImage3D(Bt,bt,zt,pe,hn,Ft,Rt,Nt,Ze,Wn,tn):I.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,bt,zt,pe,Ft,Rt,Ze,Wn,tn.data):I.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,bt,zt,pe,tn.width,tn.height,Ze,tn.data):X.texSubImage2D(X.TEXTURE_2D,bt,zt,pe,Ft,Rt,Ze,Wn,tn);_t.pixelStorei(X.UNPACK_ROW_LENGTH,ei),_t.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ce),_t.pixelStorei(X.UNPACK_SKIP_PIXELS,Ir),_t.pixelStorei(X.UNPACK_SKIP_ROWS,Xn),_t.pixelStorei(X.UNPACK_SKIP_IMAGES,Cc),bt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(Bt),_t.unbindTexture()},this.initRenderTarget=function(I){Ht.get(I).__webglFramebuffer===void 0&&Yt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Yt.setTextureCube(I,0):I.isData3DTexture?Yt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Yt.setTexture2DArray(I,0):Yt.setTexture2D(I,0),_t.unbindTexture()},this.resetState=function(){z=0,G=0,K=null,_t.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Fx=new ye,Zh=new O,to=class extends El{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Qt(t,3)),this.setAttribute("uv",new Qt(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new hr(e,6,1);this.setAttribute("instanceStart",new Ai(s,3,0)),this.setAttribute("instanceEnd",new Ai(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new hr(e,6,1);this.setAttribute("instanceColorStart",new Ai(s,3,0)),this.setAttribute("instanceColorEnd",new Ai(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Ml(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ye);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Fx.setFromBufferAttribute(e),this.boundingBox.union(Fx))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Zh.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Zh)),Zh.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zh));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Pt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new mt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ui.line={uniforms:Vl.merge([Pt.common,Pt.fog,Pt.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var eo=class extends dn{constructor(t){super({type:"LineMaterial",uniforms:Vl.clone(ui.line.uniforms),vertexShader:ui.line.vertexShader,fragmentShader:ui.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var jp=new _e,Ox=new O,Bx=new O,On=new _e,Bn=new _e,ys=new _e,Qp=new O,tm=new Ot,kn=new Un,kx=new O,Jh=new ye,Kh=new wn,_s=new _e,vs,$r;function zx(i,t,e){return _s.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),_s.multiplyScalar(1/_s.w),_s.x=$r/e.width,_s.y=$r/e.height,_s.applyMatrix4(i.projectionMatrixInverse),_s.multiplyScalar(1/_s.w),Math.abs(Math.max(_s.x,_s.y))}function bT(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,l=a;o<l;o++){kn.start.fromBufferAttribute(s,o),kn.end.fromBufferAttribute(r,o),kn.applyMatrix4(e);let c=new O,h=new O;vs.distanceSqToSegment(kn.start,kn.end,h,c),h.distanceTo(c)<$r*.5&&t.push({point:h,pointOnLine:c,distance:vs.origin.distanceTo(h),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function wT(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,h=Math.min(o.instanceCount,l.count),u=-t.near;vs.at(1,ys),ys.w=1,ys.applyMatrix4(t.matrixWorldInverse),ys.applyMatrix4(n),ys.multiplyScalar(1/ys.w),ys.x*=r.x/2,ys.y*=r.y/2,ys.z=0,Qp.copy(ys),tm.multiplyMatrices(t.matrixWorldInverse,a);for(let f=0,d=h;f<d;f++){if(On.fromBufferAttribute(l,f),Bn.fromBufferAttribute(c,f),On.w=1,Bn.w=1,On.applyMatrix4(tm),Bn.applyMatrix4(tm),On.z>u&&Bn.z>u)continue;if(On.z>u){let M=On.z-Bn.z,v=(On.z-u)/M;On.lerp(Bn,v)}else if(Bn.z>u){let M=Bn.z-On.z,v=(Bn.z-u)/M;Bn.lerp(On,v)}On.applyMatrix4(n),Bn.applyMatrix4(n),On.multiplyScalar(1/On.w),Bn.multiplyScalar(1/Bn.w),On.x*=r.x/2,On.y*=r.y/2,Bn.x*=r.x/2,Bn.y*=r.y/2,kn.start.copy(On),kn.start.z=0,kn.end.copy(Bn),kn.end.z=0;let y=kn.closestPointToPointParameter(Qp,!0);kn.at(y,kx);let m=zl.lerp(On.z,Bn.z,y),p=m>=-1&&m<=1,_=Qp.distanceTo(kx)<$r*.5;if(p&&_){kn.start.fromBufferAttribute(l,f),kn.end.fromBufferAttribute(c,f),kn.start.applyMatrix4(a),kn.end.applyMatrix4(a);let M=new O,v=new O;vs.distanceSqToSegment(kn.start,kn.end,v,M),e.push({point:v,pointOnLine:M,distance:vs.origin.distanceTo(v),object:i,face:null,faceIndex:f,uv:null,uv1:null})}}}var jh=class extends ie{constructor(t=new to,e=new eo({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,l=e.count;a<l;a++,o+=2)Ox.fromBufferAttribute(e,a),Bx.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Ox.distanceTo(Bx);let r=t.attributes.instanceDistanceStart;if(r!==void 0&&r.count===e.count)r.data.array=s,r.data.needsUpdate=!0;else{let a=new hr(s,2,1);t.setAttribute("instanceDistanceStart",new Ai(a,1,0)),t.setAttribute("instanceDistanceEnd",new Ai(a,1,1))}return this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;vs=t.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;$r=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),Kh.copy(o.boundingSphere).applyMatrix4(a);let c;if(n)c=$r*.5;else{let u=Math.max(s.near,Kh.distanceToPoint(vs.origin));c=zx(s,u,l.resolution)}if(Kh.radius+=c,vs.intersectsSphere(Kh)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Jh.copy(o.boundingBox).applyMatrix4(a);let h;if(n)h=$r*.5;else{let u=Math.max(s.near,Jh.distanceToPoint(vs.origin));h=zx(s,u,l.resolution)}Jh.expandByScalar(h),vs.intersectsBox(Jh)!==!1&&(n?bT(this,e):wT(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(jp),this.material.uniforms.resolution.value.set(jp.z,jp.w))}};var TT=new Os(-1,1,1,-1,0,1),em=class extends Ue{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}},AT=new em,Qh=class{constructor(t){this._mesh=new ie(AT,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,TT)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var no=Math.pow(2,-24),Xl=Symbol("SKIP_GENERATION"),tf={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Xl]:!1};function Je(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function ql(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function nm(i,t,e){for(let n=0;n<3;n++){let s=t[i+2*n],r=t[i+2*n+1],a=s-r,o=s+r;a<e[n]&&(e[n]=a),o>e[n+3]&&(e[n+3]=o)}}function ef(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}function ve(i,t){return t[i+15]===65535}function Fe(i,t){return t[i+6]}function qe(i,t){return t[i+14]}function Re(i){return i+8}function Pe(i,t){let e=t[i+6];return i+e*8}function io(i,t){return t[i+7]}function nf(i,t,e,n,s){let r=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,h=-1/0,u=1/0,f=1/0,d=1/0,g=-1/0,y=-1/0,m=-1/0,p=i.offset||0;for(let _=(t-p)*6,M=(t+e-p)*6;_<M;_+=6){let v=i[_+0],b=i[_+1],w=v-b,x=v+b;w<r&&(r=w),x>l&&(l=x),v<u&&(u=v),v>g&&(g=v);let S=i[_+2],A=i[_+3],E=S-A,T=S+A;E<a&&(a=E),T>c&&(c=T),S<f&&(f=S),S>y&&(y=S);let C=i[_+4],R=i[_+5],L=C-R,U=C+R;L<o&&(o=L),U>h&&(h=U),C<d&&(d=C),C>m&&(m=C)}n[0]=r,n[1]=a,n[2]=o,n[3]=l,n[4]=c,n[5]=h,s[0]=u,s[1]=f,s[2]=d,s[3]=g,s[4]=y,s[5]=m}var Ss=8,sm=8,im=new Int32Array(Ss),Ms=new Float32Array(Ss*6),so=new Float32Array(Ss*6),ji=new Float32Array(6),sf=new Float32Array(6),pr=new Int32Array(sm),Hx=new Float32Array(sm*6);function RT(i,t,e,n){for(let s=0;s<3;s++){let r=t[i+2*s],a=t[i+2*s+1],o=r-a,l=r+a;o<e[n+s]&&(e[n+s]=o),l>e[n+s+3]&&(e[n+s+3]=l)}}function Gx(i,t){let e=i[t+3]-i[t],n=i[t+4]-i[t+1],s=i[t+5]-i[t+2];return 2*(e*n+n*s+s*e)}function Wx(i,t,e,n,s,r){let a=-1,o=0;if(r===0)a=ql(t),a!==-1&&(o=(t[a]+t[a+3])/2);else if(r===1)a=ql(i),a!==-1&&(o=PT(e,n,s,a));else if(r===2){let l=ef(i),c=1.25*s,h=e.offset||0,u=(n-h)*6,f=(n+s-h)*6;for(let d=0;d<3;d++){let g=t[d],p=(t[d+3]-g)/Ss;if(s<sm){for(let _=0;_<s;_++){let M=u+_*6,v=e[M+2*d],b=_;for(;b>0&&e[pr[b-1]+2*d]>v;)pr[b]=pr[b-1],b--;pr[b]=M}for(let _=0;_<3;_++)ji[_]=1/0,ji[_+3]=-1/0,sf[_]=1/0,sf[_+3]=-1/0;for(let _=s-1;_>=0;_--)nm(pr[_],e,sf),Hx.set(sf,_*6);for(let _=0;_<s-1;_++){nm(pr[_],e,ji);let M=e[pr[_+1]+2*d];if(e[pr[_]+2*d]===M)continue;let v=_+1,b=s-v,w=ef(ji)/l,x=Gx(Hx,v*6)/l,S=1+1.25*(w*v+x*b);S<c&&(a=d,c=S,o=M)}}else{for(let v=0;v<Ss;v++){im[v]=0;for(let b=0;b<3;b++)Ms[v*6+b]=1/0,Ms[v*6+b+3]=-1/0}for(let v=u;v<f;v+=6){let x=~~((e[v+2*d]-g)/p);x>=Ss&&(x=Ss-1),im[x]++,RT(v,e,Ms,x*6)}let _=(Ss-1)*6;for(let v=0;v<6;v++)so[_+v]=Ms[_+v];for(let v=Ss-2;v>=0;v--){let b=v*6,w=b+6;for(let x=0;x<3;x++)so[b+x]=Math.min(Ms[b+x],so[w+x]),so[b+x+3]=Math.max(Ms[b+x+3],so[w+x+3])}let M=0;for(let v=0;v<Ss-1;v++){let b=v*6,w=im[v];if(w!==0)for(let T=0;T<3;T++)M===0?(ji[T]=Ms[b+T],ji[T+3]=Ms[b+T+3]):(ji[T]=Math.min(ji[T],Ms[b+T]),ji[T+3]=Math.max(ji[T+3],Ms[b+T+3]));M+=w;let x=0,S=0;M!==0&&(x=ef(ji)/l);let A=s-M;A!==0&&(S=Gx(so,b+6)/l);let E=1+1.25*(x*M+S*A);E<c&&(a=d,c=E,o=g+p+v*p)}}}}else typeof r=="function"?{axis:a,pos:o}=r(i,t,e,n,s,e.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:a,pos:o}}function PT(i,t,e,n){let s=0,r=i.offset;for(let a=t,o=t+e;a<o;a++)s+=i[(a-r)*6+n*2];return s/e}function Xx(i,t,e,n,s,r){let a=n,o=n+s-1,l=r.pos,c=r.axis*2,h=e.offset||0;for(;;){for(;a<=o&&e[(a-h)*6+c]<l;)a++;for(;a<=o&&e[(o-h)*6+c]>=l;)o--;if(a<o){for(let u=0;u<t;u++){let f=i[a*t+u];i[a*t+u]=i[o*t+u],i[o*t+u]=f}for(let u=0;u<6;u++){let f=a-h,d=o-h,g=e[f*6+u];e[f*6+u]=e[d*6+u],e[d*6+u]=g}a++,o--}else return a}}var IT=Math.pow(2,32),ro=new Float32Array(6),rf=new Float32Array(6);function LT(i,t,e,n,s,r){let{maxDepth:a,verbose:o,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:f=!1}=s,d=i.primitiveBuffer,g=i.primitiveBufferStride,y=f?SharedArrayBuffer:ArrayBuffer,m=new y(32*Math.max(1,2*Math.ceil(n)-1)),p=new Float32Array(m),_=new Uint32Array(m),M=new Uint16Array(m),v=0,b=!1;return nf(t,e,n,ro,rf),S(e,n,0),m.slice(0,v*32);function w(A){u&&u((A-r.offset)/r.count)}function x(A,E,T){let C=A*2;_[A+6]=E,M[C+14]=T,M[C+15]=65535,w(E+T)}function S(A,E,T){let C=v++,R=C*8;p.set(ro,R),!b&&T>=a&&(b=!0,o&&console.warn(`BVH: Max depth of ${a} reached when generating BVH. Consider increasing maxDepth.`));let L=E>c;if(E<=l&&!L||T>=a){x(R,A,E);return}let U=Wx(ro,rf,t,A,E,h),z=U.axis===-1?-1:Xx(d,g,t,A,E,U);if(U.axis===-1||z===A||z===A+E){if(!L){x(R,A,E);return}U.axis=Math.max(0,ql(ro)),z=A+Math.max(1,Math.floor(E/2))}_[R+7]=U.axis;let G=z-A;nf(t,A,G,ro,rf),S(A,G,T+1);let K=v-C;if(K>IT)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");_[R+6]=K;let q=E-G;nf(t,z,q,ro,rf),S(z,q,T+1)}}function qx(i,t){let e=i.getRootRanges(t.range),n=e[0],s=e[e.length-1],r={offset:n.offset,count:s.offset+s.count-n.offset},a=new Float32Array(6*r.count);a.offset=r.offset,i.computePrimitiveBounds(r.offset,r.count,a),i._roots=e.map(o=>LT(i,a,o.offset,o.count,t,r))}var mr=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var rm=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},ge=new rm;var gr,oo,ao=[],af=new mr(()=>new ye);function Yx(i,t,e,n,s,r){gr=af.getPrimitive(),oo=af.getPrimitive(),ao.push(gr,oo),ge.setBuffer(i._roots[t]);let a=am(0,i.geometry,e,n,s,r);ge.clearBuffer(),af.releasePrimitive(gr),af.releasePrimitive(oo),ao.pop(),ao.pop();let o=ao.length;return o>0&&(oo=ao[o-1],gr=ao[o-2]),a}function am(i,t,e,n,s=null,r=0,a=0){let{float32Array:o,uint16Array:l,uint32Array:c}=ge,h=i*2;if(ve(h,l)){let f=Fe(i,c),d=qe(h,l);return Je(i,o,gr),n(f,d,!1,a,r+i/8,gr)}else{let E=function(C){let{uint16Array:R,uint32Array:L}=ge,U=C*2;for(;!ve(U,R);)C=Re(C),U=C*2;return Fe(C,L)},T=function(C){let{uint16Array:R,uint32Array:L}=ge,U=C*2;for(;!ve(U,R);)C=Pe(C,L),U=C*2;return Fe(C,L)+qe(U,R)},f=Re(i),d=Pe(i,c),g=f,y=d,m,p,_,M;if(s&&(_=gr,M=oo,Je(g,o,_),Je(y,o,M),m=s(_),p=s(M),p<m)){g=d,y=f;let C=m;m=p,p=C,_=M}_||(_=gr,Je(g,o,_));let v=ve(g*2,l),b=e(_,v,m,a+1,r+g/8),w;if(b===2){let C=E(g),L=T(g)-C;w=n(C,L,!0,a+1,r+g/8,_)}else w=b&&am(g,t,e,n,s,r,a+1);if(w)return!0;M=oo,Je(y,o,M);let x=ve(y*2,l),S=e(M,x,p,a+1,r+y/8),A;if(S===2){let C=E(y),L=T(y)-C;A=n(C,L,!0,a+1,r+y/8,M)}else A=S&&am(y,t,e,n,s,r,a+1);return!!A}}var Yl=new ge.constructor,of=new ge.constructor,xr=new mr(()=>new ye),lo=new ye,co=new ye,lm=new ye,cm=new ye,um=!1;function $x(i,t,e,n){if(um)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");um=!0;let s=i._roots,r=t._roots,a,o=0,l=0,c=new Ot().copy(e).invert();for(let h=0,u=s.length;h<u;h++){Yl.setBuffer(s[h]),l=0;let f=xr.getPrimitive();Je(0,Yl.float32Array,f),f.applyMatrix4(c);for(let d=0,g=r.length;d<g&&(of.setBuffer(r[d]),a=Qi(0,0,e,c,n,o,l,0,0,f),of.clearBuffer(),l+=r[d].byteLength/32,!a);d++);if(xr.releasePrimitive(f),Yl.clearBuffer(),o+=s[h].byteLength/32,a)break}return um=!1,a}function Qi(i,t,e,n,s,r=0,a=0,o=0,l=0,c=null,h=!1){let u,f;h?(u=of,f=Yl):(u=Yl,f=of);let d=u.float32Array,g=u.uint32Array,y=u.uint16Array,m=f.float32Array,p=f.uint32Array,_=f.uint16Array,M=i*2,v=t*2,b=ve(M,y),w=ve(v,_),x=!1;if(w&&b)h?x=s(Fe(t,p),qe(t*2,_),Fe(i,g),qe(i*2,y),l,a+t/8,o,r+i/8):x=s(Fe(i,g),qe(i*2,y),Fe(t,p),qe(t*2,_),o,r+i/8,l,a+t/8);else if(w){let S=xr.getPrimitive();Je(t,m,S),S.applyMatrix4(e);let A=Re(i),E=Pe(i,g);Je(A,d,lo),Je(E,d,co);let T=S.intersectsBox(lo),C=S.intersectsBox(co);x=T&&Qi(t,A,n,e,s,a,r,l,o+1,S,!h)||C&&Qi(t,E,n,e,s,a,r,l,o+1,S,!h),xr.releasePrimitive(S)}else{let S=Re(t),A=Pe(t,p);Je(S,m,lm),Je(A,m,cm);let E=c.intersectsBox(lm),T=c.intersectsBox(cm);if(E&&T)x=Qi(i,S,e,n,s,r,a,o,l+1,c,h)||Qi(i,A,e,n,s,r,a,o,l+1,c,h);else if(E)if(b)x=Qi(i,S,e,n,s,r,a,o,l+1,c,h);else{let C=xr.getPrimitive();C.copy(lm).applyMatrix4(e);let R=Re(i),L=Pe(i,g);Je(R,d,lo),Je(L,d,co);let U=C.intersectsBox(lo),z=C.intersectsBox(co);x=U&&Qi(S,R,n,e,s,a,r,l,o+1,C,!h)||z&&Qi(S,L,n,e,s,a,r,l,o+1,C,!h),xr.releasePrimitive(C)}else if(T)if(b)x=Qi(i,A,e,n,s,r,a,o,l+1,c,h);else{let C=xr.getPrimitive();C.copy(cm).applyMatrix4(e);let R=Re(i),L=Pe(i,g);Je(R,d,lo),Je(L,d,co);let U=C.intersectsBox(lo),z=C.intersectsBox(co);x=U&&Qi(A,R,n,e,s,a,r,l,o+1,C,!h)||z&&Qi(A,L,n,e,s,a,r,l,o+1,C,!h),xr.releasePrimitive(C)}}return x}var lf=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,a)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=a,this.buffer=i=r._roots[a],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let a=r*2;for(;!ve(a,e);)r=Re(r),a=r*2;return Fe(r,t)},this.getRangeEnd=r=>{let a=r*2;for(;!ve(a,e);)r=Pe(r,t),a=r*2;return Fe(r,t)+qe(a,e)};let s=(r,a,o)=>{let l=a*2,c=ve(l,e);if(!r(o,c,a)&&!c){let u=Re(a),f=Pe(a,t);s(r,u,o+1),s(r,f,o+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{s(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((a,o,l)=>{if(o){let c=l*2,h=t[l+6],u=e[c+14];return r(a,o,new Float32Array(i,l*4,6),h,u)}else{let c=io(l,t);return r(a,o,new Float32Array(i,l*4,6),c)}})}}};var Zx="0.10.1";var Jx=new ye,uo=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=Zx);var cf=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...tf,...t},qx(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,s){let r=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=t,f=t+e;u<f;u++){this.writePrimitiveBounds(u,uo,0);let[d,g,y,m,p,_]=uo;d<r&&(r=d),m>l&&(l=m),g<a&&(a=g),p>c&&(c=p),y<o&&(o=y),_>h&&(h=_)}return n[s+0]=r,n[s+1]=a,n[s+2]=o,n[s+3]=l,n[s+4]=c,n[s+5]=h,n}computePrimitiveBounds(t,e,n){let s=n.offset||0;for(let r=t,a=t+e;r<a;r++){this.writePrimitiveBounds(r,uo,0);let[o,l,c,h,u,f]=uo,d=(o+h)/2,g=(l+u)/2,y=(c+f)/2,m=(h-o)/2,p=(u-l)/2,_=(f-c)/2,M=(r-s)*6;n[M+0]=d,n[M+1]=m+(Math.abs(d)+m)*no,n[M+2]=g,n[M+3]=p+(Math.abs(g)+p)*no,n[M+4]=y,n[M+5]=_+(Math.abs(y)+_)*no}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){let n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,s=e.length;n<s;n++)e[n]+=t}else{let n=this._roots;for(let s=0;s<n.length;s++){let r=n[s],a=new Uint32Array(r),o=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let h=8*c,u=2*h;ve(u,o)&&(a[h+6]+=t)}}}}traverse(t,e=0){lf.setBVH(this,e),lf.traverse(t),lf.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let s=t[e],r=new Uint32Array(s),a=new Uint16Array(s),o=new Float32Array(s),l=s.byteLength/32;for(let c=l-1;c>=0;c--){let h=c*8,u=h*2;if(ve(u,a)){let d=Fe(h,r),g=qe(u,a);this.writePrimitiveRangeBounds(d,g,uo,0),o.set(uo,h)}else{let d=Re(h),g=Pe(h,r);for(let y=0;y<3;y++){let m=o[d+y],p=o[d+y+3],_=o[g+y],M=o[g+y+3];o[h+y]=m<_?m:_,o[h+y+3]=p>M?p:M}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{Je(0,new Float32Array(n),Jx),t.union(Jx)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:a,iterate:o}=t;if(s&&r){let u=s;s=(f,d,g,y,m)=>u(f,d,g,y,m)?!0:o(f,d,this,r,g,y,a)}else s||(r?s=(u,f,d,g)=>o(u,f,this,r,d,g,a):s=(u,f,d)=>d);let l=!1,c=0,h=this._roots;for(let u=0,f=h.length;u<f;u++){let d=h[u];if(l=Yx(this,u,n,s,e,c),l)break;c+=d.byteLength/32}return l}bvhcast(t,e,n){let{intersectsRanges:s}=n;return $x(this,t,e,s)}};function Kx(){return typeof SharedArrayBuffer<"u"}function hm(i){return i.index?i.index.count:i.attributes.position.count}function yr(i){return hm(i)/3}function DT(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function jx(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=DT(e,n);i.setIndex(new Xe(s,1));for(let r=0;r<e;r++)s[r]=r}}function UT(i,t,e){let n=hm(i)/e,s=t||i.drawRange,r=s.start/e,a=(s.start+s.count)/e,o=Math.max(0,r),l=Math.min(n,a)-o;return{offset:Math.floor(o),count:Math.floor(l)}}function FT(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function fm(i,t,e){let n=UT(i,t,e),s=FT(i,e);if(!s.length)return[n];let r=[],a=n.offset,o=n.offset+n.count,l=hm(i)/e,c=[];for(let f of s){let{offset:d,count:g}=f,y=d,m=isFinite(g)?g:l-d,p=d+m;y<o&&p>a&&(c.push({pos:Math.max(a,y),isStart:!0}),c.push({pos:Math.min(o,p),isStart:!1}))}c.sort((f,d)=>f.pos!==d.pos?f.pos-d.pos:f.type==="end"?-1:1);let h=0,u=null;for(let f of c){let d=f.pos;h!==0&&d!==u&&r.push({offset:u,count:d-u}),h+=f.isStart?1:-1,u=d}return r}function OT(i,t){let e=i[i.length-1],n=e.offset+e.count>2**16,s=i.reduce((c,h)=>c+h.count,0),r=n?4:2,a=t?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),o=n?new Uint32Array(a):new Uint16Array(a),l=0;for(let c=0;c<i.length;c++){let{offset:h,count:u}=i[c];for(let f=0;f<u;f++)o[l+f]=h+f;l+=u}return o}var uf=class extends cf{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!Kx())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...tf,...e},e[Xl]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let s=fm(e,t.range,n),r=OT(s,t.useSharedArrayBuffer);this._indirectBuffer=r}else jx(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new ye))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:fm(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var Di=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,a=t.length;r<a;r++){let l=t[r][e];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,a=e.length;r<a;r++){let o=e[r],l=t.dot(o);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};Di.prototype.setFromBox=(function(){let i=new O;return function(e,n){let s=n.min,r=n.max,a=1/0,o=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*h+r.z*(1-h);let u=e.dot(i);a=Math.min(u,a),o=Math.max(u,o)}this.min=a,this.max=o}})();var BT=(function(){let i=new O,t=new O,e=new O;return function(s,r,a){let o=s.start,l=i,c=r.start,h=t;e.subVectors(o,c),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let u=e.dot(h),f=h.dot(l),d=h.dot(h),g=e.dot(l),m=l.dot(l)*d-f*f,p,_;m!==0?p=(u*f-g*d)/m:p=0,_=(u+p*f)/d,a.x=p,a.y=_}})(),$l=(function(){let i=new mt,t=new O,e=new O;return function(s,r,a,o){BT(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,a),r.at(c,o);return}else if(l>=0&&l<=1){c<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else if(c>=0&&c<=1){l<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else{let h;l<0?h=s.start:h=s.end;let u;c<0?u=r.start:u=r.end;let f=t,d=e;if(s.closestPointToPoint(u,!0,t),r.closestPointToPoint(h,!0,e),f.distanceToSquared(u)<=d.distanceToSquared(h)){a.copy(f),o.copy(u);return}else{a.copy(h),o.copy(d);return}}}})(),Qx=(function(){let i=new O,t=new O,e=new An,n=new Un;return function(r,a){let{radius:o,center:l}=r,{a:c,b:h,c:u}=a;if(n.start=c,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=o||(n.start=c,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=o)||(n.start=h,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=o))return!0;let y=a.getPlane(e);if(Math.abs(y.distanceToPoint(l))<=o){let p=y.projectPoint(l,t);if(a.containsPoint(p))return!0}return!1}})();var kT=["x","y","z"],Hs=1e-15,ty=Hs*Hs;function Vi(i){return Math.abs(i)<Hs}var zn=class extends gi{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new O),this.satBounds=new Array(4).fill().map(()=>new Di),this.points=[this.a,this.b,this.c],this.plane=new An,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Un,this.needsUpdate=!0}intersectsSphere(t){return Qx(t,this)}update(){let t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,a=this.satBounds,o=r[0],l=a[0];this.getNormal(o),l.setFromPoints(o,s);let c=r[1],h=a[1];c.subVectors(t,e),h.setFromPoints(c,s);let u=r[2],f=a[2];u.subVectors(e,n),f.setFromPoints(u,s);let d=r[3],g=a[3];d.subVectors(n,t),g.setFromPoints(d,s);let y=c.length(),m=u.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,y<Hs?m<Hs||p<Hs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):m<Hs?p<Hs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):p<Hs&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(o,t),this.needsUpdate=!1}};zn.prototype.closestPointToSegment=(function(){let i=new O,t=new O,e=new Un;return function(s,r=null,a=null){this.needsUpdate&&this.update();let{start:o,end:l}=s,c=this.points,h,u=1/0,f=this.plane.distanceToPoint(o),d=this.plane.distanceToPoint(l);if(f*d<0&&this.plane.intersectLine(s,i)!==null&&this.containsPoint(i))return r&&r.copy(i),a&&a.copy(i),0;for(let g=0;g<3;g++){let y=(g+1)%3;e.start.copy(c[g]),e.end.copy(c[y]),$l(e,s,i,t),h=i.distanceToSquared(t),h<u&&(u=h,r&&r.copy(i),a&&a.copy(t))}return this.closestPointToPoint(o,i),h=o.distanceToSquared(i),h<u&&(u=h,r&&r.copy(i),a&&a.copy(o)),this.closestPointToPoint(l,i),h=l.distanceToSquared(i),h<u&&(u=h,r&&r.copy(i),a&&a.copy(l)),Math.sqrt(u)}})();zn.prototype.intersectsTriangle=(function(){let i=new zn,t=new Di,e=new Di,n=new O,s=new O,r=new O,a=new O,o=new Un,l=new Un,c=new O,h=new mt,u=new mt;function f(M,v,b,w){let x=n;!M.isDegenerateIntoPoint&&!M.isDegenerateIntoSegment?x.copy(M.plane.normal):x.copy(v.plane.normal);let S=M.satBounds,A=M.satAxes;for(let C=1;C<4;C++){let R=S[C],L=A[C];if(t.setFromPoints(L,v.points),R.isSeparated(t)||(a.copy(x).cross(L),t.setFromPoints(a,M.points),e.setFromPoints(a,v.points),t.isSeparated(e)))return!1}let E=v.satBounds,T=v.satAxes;for(let C=1;C<4;C++){let R=E[C],L=T[C];if(t.setFromPoints(L,M.points),R.isSeparated(t)||(a.crossVectors(x,L),t.setFromPoints(a,M.points),e.setFromPoints(a,v.points),t.isSeparated(e)))return!1}return b&&(w||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),b.start.set(0,0,0),b.end.set(0,0,0)),!0}function d(M,v,b,w,x,S,A,E,T,C,R){let L=A/(A-E);C.x=w+(x-w)*L,R.start.subVectors(v,M).multiplyScalar(L).add(M),L=A/(A-T),C.y=w+(S-w)*L,R.end.subVectors(b,M).multiplyScalar(L).add(M)}function g(M,v,b,w,x,S,A,E,T,C,R){if(x>0)d(M.c,M.a,M.b,w,v,b,T,A,E,C,R);else if(S>0)d(M.b,M.a,M.c,b,v,w,E,A,T,C,R);else if(E*T>0||A!=0)d(M.a,M.b,M.c,v,b,w,A,E,T,C,R);else if(E!=0)d(M.b,M.a,M.c,b,v,w,E,A,T,C,R);else if(T!=0)d(M.c,M.a,M.b,w,v,b,T,A,E,C,R);else return!0;return!1}function y(M,v,b,w){let x=v.degenerateSegment,S=M.plane.distanceToPoint(x.start),A=M.plane.distanceToPoint(x.end);return Vi(S)?Vi(A)?f(M,v,b,w):(b&&(b.start.copy(x.start),b.end.copy(x.start)),M.containsPoint(x.start)):Vi(A)?(b&&(b.start.copy(x.end),b.end.copy(x.end)),M.containsPoint(x.end)):M.plane.intersectLine(x,n)!=null?(b&&(b.start.copy(n),b.end.copy(n)),M.containsPoint(n)):!1}function m(M,v,b){let w=v.a;return Vi(M.plane.distanceToPoint(w))&&M.containsPoint(w)?(b&&(b.start.copy(w),b.end.copy(w)),!0):!1}function p(M,v,b){let w=M.degenerateSegment,x=v.a;return w.closestPointToPoint(x,!0,n),x.distanceToSquared(n)<ty?(b&&(b.start.copy(x),b.end.copy(x)),!0):!1}function _(M,v,b,w){if(M.isDegenerateIntoSegment)if(v.isDegenerateIntoSegment){let x=M.degenerateSegment,S=v.degenerateSegment,A=s,E=r;x.delta(A),S.delta(E);let T=n.subVectors(S.start,x.start),C=A.x*E.y-A.y*E.x;if(Vi(C))return!1;let R=(T.x*E.y-T.y*E.x)/C,L=-(A.x*T.y-A.y*T.x)/C;if(R<0||R>1||L<0||L>1)return!1;let U=x.start.z+A.z*R,z=S.start.z+E.z*L;return Vi(U-z)?(b&&(b.start.copy(x.start).addScaledVector(A,R),b.end.copy(x.start).addScaledVector(A,R)),!0):!1}else return v.isDegenerateIntoPoint?p(M,v,b):y(v,M,b,w);else{if(M.isDegenerateIntoPoint)return v.isDegenerateIntoPoint?v.a.distanceToSquared(M.a)<ty?(b&&(b.start.copy(M.a),b.end.copy(M.a)),!0):!1:v.isDegenerateIntoSegment?p(v,M,b):m(v,M,b);if(v.isDegenerateIntoPoint)return m(M,v,b);if(v.isDegenerateIntoSegment)return y(M,v,b,w)}}return function(v,b=null,w=!1){this.needsUpdate&&this.update(),v.isExtendedTriangle?v.needsUpdate&&v.update():(i.copy(v),i.update(),v=i);let x=_(this,v,b,w);if(x!==void 0)return x;let S=this.plane,A=v.plane,E=A.distanceToPoint(this.a),T=A.distanceToPoint(this.b),C=A.distanceToPoint(this.c);Vi(E)&&(E=0),Vi(T)&&(T=0),Vi(C)&&(C=0);let R=E*T,L=E*C;if(R>0&&L>0)return!1;let U=S.distanceToPoint(v.a),z=S.distanceToPoint(v.b),G=S.distanceToPoint(v.c);Vi(U)&&(U=0),Vi(z)&&(z=0),Vi(G)&&(G=0);let K=U*z,q=U*G;if(K>0&&q>0)return!1;s.copy(S.normal),r.copy(A.normal);let et=s.cross(r),ft=0,wt=Math.abs(et.x),Dt=Math.abs(et.y);Dt>wt&&(wt=Dt,ft=1),Math.abs(et.z)>wt&&(ft=2);let Mt=kT[ft],It=this.a[Mt],Vt=this.b[Mt],At=this.c[Mt],Wt=v.a[Mt],Be=v.b[Mt],kt=v.c[Mt];if(g(this,It,Vt,At,R,L,E,T,C,h,o))return f(this,v,b,w);if(g(v,Wt,Be,kt,K,q,U,z,G,u,l))return f(this,v,b,w);if(h.y<h.x){let se=h.y;h.y=h.x,h.x=se,c.copy(o.start),o.start.copy(o.end),o.end.copy(c)}if(u.y<u.x){let se=u.y;u.y=u.x,u.x=se,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<u.x||u.y<h.x?!1:(b&&(u.x>h.x?b.start.copy(l.start):b.start.copy(o.start),u.y<h.y?b.end.copy(l.end):b.end.copy(o.end)),!0)}})();zn.prototype.distanceToPoint=(function(){let i=new O;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();zn.prototype.distanceToTriangle=(function(){let i=new O,t=new O,e=["a","b","c"],n=new Un,s=new Un;return function(a,o=null,l=null){let c=o||l?n:null;if(this.intersectsTriangle(a,c,!0))return(o||l)&&(o&&c.getCenter(o),l&&c.getCenter(l)),0;let h=1/0;for(let u=0;u<3;u++){let f,d=e[u],g=a[d];this.closestPointToPoint(g,i),f=g.distanceToSquared(i),f<h&&(h=f,o&&o.copy(i),l&&l.copy(g));let y=this[d];a.closestPointToPoint(y,i),f=y.distanceToSquared(i),f<h&&(h=f,o&&o.copy(y),l&&l.copy(i))}for(let u=0;u<3;u++){let f=e[u],d=e[(u+1)%3];n.set(this[f],this[d]);for(let g=0;g<3;g++){let y=e[g],m=e[(g+1)%3];s.set(a[y],a[m]),$l(n,s,i,t);let p=i.distanceToSquared(t);p<h&&(h=p,o&&o.copy(i),l&&l.copy(t))}}return Math.sqrt(h)}})();var pn=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new O,this.max=new O,this.matrix=new Ot,this.invMatrix=new Ot,this.points=new Array(8).fill().map(()=>new O),this.satAxes=new Array(3).fill().map(()=>new O),this.satBounds=new Array(3).fill().map(()=>new Di),this.alignedSatBounds=new Array(3).fill().map(()=>new Di),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};pn.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let f=1*c|2*h|4*u,d=s[f];d.x=c?n.x:e.x,d.y=h?n.y:e.y,d.z=u?n.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,a=this.satAxes,o=s[0];for(let c=0;c<3;c++){let h=a[c],u=r[c],f=1<<c,d=s[f];h.subVectors(o,d),u.setFromPoints(h,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();pn.prototype.intersectsBox=(function(){let i=new Di;return function(e){this.needsUpdate&&this.update();let n=e.min,s=e.max,r=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,o[0].isSeparated(i)||(i.min=n.y,i.max=s.y,o[1].isSeparated(i))||(i.min=n.z,i.max=s.z,o[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){let c=a[l],h=r[l];if(i.setFromBox(c,e),h.isSeparated(i))return!1}return!0}})();pn.prototype.intersectsTriangle=(function(){let i=new zn,t=new Array(3),e=new Di,n=new Di,s=new O;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(i.copy(a),i.update(),a=i);let o=this.satBounds,l=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let f=0;f<3;f++){let d=o[f],g=l[f];if(e.setFromPoints(g,t),d.isSeparated(e))return!1}let c=a.satBounds,h=a.satAxes,u=this.points;for(let f=0;f<3;f++){let d=c[f],g=h[f];if(e.setFromPoints(g,u),d.isSeparated(e))return!1}for(let f=0;f<3;f++){let d=l[f];for(let g=0;g<4;g++){let y=h[g];if(s.crossVectors(d,y),e.setFromPoints(s,t),n.setFromPoints(s,u),e.isSeparated(n))return!1}}return!0}})();pn.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();pn.prototype.distanceToPoint=(function(){let i=new O;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();pn.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new Un),e=new Array(12).fill().map(()=>new Un),n=new O,s=new O;return function(a,o=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(l||c)&&(a.getCenter(s),this.closestPointToPoint(s,n),a.clampPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;let h=o*o,u=a.min,f=a.max,d=this.points,g=1/0;for(let m=0;m<8;m++){let p=d[m];s.copy(p).clamp(u,f);let _=p.distanceToSquared(s);if(_<g&&(g=_,l&&l.copy(p),c&&c.copy(s),_<h))return Math.sqrt(_)}let y=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let _=0;_<=1;_++){let M=(m+1)%3,v=(m+2)%3,b=p<<M|_<<v,w=1<<m|p<<M|_<<v,x=d[b],S=d[w];t[y].set(x,S);let E=i[m],T=i[M],C=i[v],R=e[y],L=R.start,U=R.end;L[E]=u[E],L[T]=p?u[T]:f[T],L[C]=_?u[C]:f[C],U[E]=f[E],U[T]=p?u[T]:f[T],U[C]=_?u[C]:f[C],y++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let _=0;_<=1;_++){s.x=m?f.x:u.x,s.y=p?f.y:u.y,s.z=_?f.z:u.z,this.closestPointToPoint(s,n);let M=s.distanceToSquared(n);if(M<g&&(g=M,l&&l.copy(n),c&&c.copy(s),M<h))return Math.sqrt(M)}for(let m=0;m<12;m++){let p=t[m];for(let _=0;_<12;_++){let M=e[_];$l(p,M,n,s);let v=n.distanceToSquared(s);if(v<g&&(g=v,l&&l.copy(n),c&&c.copy(s),v<h))return Math.sqrt(v)}}return Math.sqrt(g)}})();var dm=class extends mr{constructor(){super(()=>new zn)}},hi=new dm;var Zl=new O,pm=new O;function ey(i,t,e={},n=0,s=1/0){let r=n*n,a=s*s,o=1/0,l=null;if(i.shapecast({boundsTraverseOrder:h=>(Zl.copy(t).clamp(h.min,h.max),Zl.distanceToSquared(t)),intersectsBounds:(h,u,f)=>f<o&&f<a,intersectsTriangle:(h,u)=>{h.closestPointToPoint(t,Zl);let f=t.distanceToSquared(Zl);return f<o&&(pm.copy(Zl),o=f,l=u),f<r}}),o===1/0)return null;let c=Math.sqrt(o);return e.point?e.point.copy(pm):e.point=pm.clone(),e.distance=c,e.faceIndex=l,e}var hf=parseInt("188")>=169,zT=parseInt("188")<=161,Zr=new O,Jr=new O,Kr=new O,ff=new mt,df=new mt,pf=new mt,ny=new O,iy=new O,sy=new O,Jl=new O;function VT(i,t,e,n,s,r,a,o){let l;if(r===Fn?l=i.intersectTriangle(n,e,t,!0,s):l=i.intersectTriangle(t,e,n,r!==He,s),l===null)return null;let c=i.origin.distanceTo(s);return c<a||c>o?null:{distance:c,point:s.clone()}}function ry(i,t,e,n,s,r,a,o,l,c,h){Zr.fromBufferAttribute(t,r),Jr.fromBufferAttribute(t,a),Kr.fromBufferAttribute(t,o);let u=VT(i,Zr,Jr,Kr,Jl,l,c,h);if(u){if(n){ff.fromBufferAttribute(n,r),df.fromBufferAttribute(n,a),pf.fromBufferAttribute(n,o),u.uv=new mt;let d=gi.getInterpolation(Jl,Zr,Jr,Kr,ff,df,pf,u.uv);hf||(u.uv=d)}if(s){ff.fromBufferAttribute(s,r),df.fromBufferAttribute(s,a),pf.fromBufferAttribute(s,o),u.uv1=new mt;let d=gi.getInterpolation(Jl,Zr,Jr,Kr,ff,df,pf,u.uv1);hf||(u.uv1=d),zT&&(u.uv2=u.uv1)}if(e){ny.fromBufferAttribute(e,r),iy.fromBufferAttribute(e,a),sy.fromBufferAttribute(e,o),u.normal=new O;let d=gi.getInterpolation(Jl,Zr,Jr,Kr,ny,iy,sy,u.normal);u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1),hf||(u.normal=d)}let f={a:r,b:a,c:o,normal:new O,materialIndex:0};if(gi.getNormal(Zr,Jr,Kr,f.normal),u.face=f,u.faceIndex=r,hf){let d=new O;gi.getBarycoord(Jl,Zr,Jr,Kr,d),u.barycoord=d}}return u}function ay(i){return i&&i.isMaterial?i.side:i}function ho(i,t,e,n,s,r,a){let o=n*3,l=o+0,c=o+1,h=o+2,{index:u,groups:f}=i;i.index&&(l=u.getX(l),c=u.getX(c),h=u.getX(h));let{position:d,normal:g,uv:y,uv1:m}=i.attributes;if(Array.isArray(t)){let p=n*3;for(let _=0,M=f.length;_<M;_++){let{start:v,count:b,materialIndex:w}=f[_];if(p>=v&&p<v+b){let x=ay(t[w]),S=ry(e,d,g,y,m,l,c,h,x,r,a);if(S)if(S.faceIndex=n,S.face.materialIndex=w,s)s.push(S);else return S}}}else{let p=ay(t),_=ry(e,d,g,y,m,l,c,h,p,r,a);if(_)if(_.faceIndex=n,_.face.materialIndex=0,s)s.push(_);else return _}return null}function sn(i,t,e,n){let s=i.a,r=i.b,a=i.c,o=t,l=t+1,c=t+2;e&&(o=e.getX(o),l=e.getX(l),c=e.getX(c)),s.x=n.getX(o),s.y=n.getY(o),s.z=n.getZ(o),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),a.x=n.getX(c),a.y=n.getY(c),a.z=n.getZ(c)}function oy(i,t,e,n,s,r,a,o){let{geometry:l,_indirectBuffer:c}=i;for(let h=n,u=n+s;h<u;h++)ho(l,t,e,h,r,a,o)}function ly(i,t,e,n,s,r,a){let{geometry:o,_indirectBuffer:l}=i,c=1/0,h=null;for(let u=n,f=n+s;u<f;u++){let d;d=ho(o,t,e,u,null,r,a),d&&d.distance<c&&(h=d,c=d.distance)}return h}function cy(i,t,e,n,s,r,a){let{geometry:o}=e,{index:l}=o,c=o.attributes.position;for(let h=i,u=t+i;h<u;h++){let f;if(f=h,sn(a,f*3,l,c),a.needsUpdate=!0,n(a,f,s,r))return!0}return!1}function uy(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,a,o,l,c=0,h=i._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],a=new Uint32Array(r),o=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(f,d,g=!1){let y=f*2;if(ve(y,o)){let m=Fe(f,a),p=qe(y,o),_=1/0,M=1/0,v=1/0,b=-1/0,w=-1/0,x=-1/0;for(let S=3*m,A=3*(m+p);S<A;S++){let E=n[S],T=s.getX(E),C=s.getY(E),R=s.getZ(E);T<_&&(_=T),T>b&&(b=T),C<M&&(M=C),C>w&&(w=C),R<v&&(v=R),R>x&&(x=R)}return l[f+0]!==_||l[f+1]!==M||l[f+2]!==v||l[f+3]!==b||l[f+4]!==w||l[f+5]!==x?(l[f+0]=_,l[f+1]=M,l[f+2]=v,l[f+3]=b,l[f+4]=w,l[f+5]=x,!0):!1}else{let m=Re(f),p=Pe(f,a),_=g,M=!1,v=!1;if(t){if(!_){let E=m/8+d/32,T=p/8+d/32;M=t.has(E),v=t.has(T),_=!M&&!v}}else M=!0,v=!0;let b=_||M,w=_||v,x=!1;b&&(x=u(m,d,_));let S=!1;w&&(S=u(p,d,_));let A=x||S;if(A)for(let E=0;E<3;E++){let T=m+E,C=p+E,R=l[T],L=l[T+3],U=l[C],z=l[C+3];l[f+E]=R<U?R:U,l[f+E+3]=L>z?L:z}return A}}}function Kn(i,t,e,n,s){let r,a,o,l,c,h,u=1/e.direction.x,f=1/e.direction.y,d=1/e.direction.z,g=e.origin.x,y=e.origin.y,m=e.origin.z,p=t[i],_=t[i+3],M=t[i+1],v=t[i+3+1],b=t[i+2],w=t[i+3+2];return u>=0?(r=(p-g)*u,a=(_-g)*u):(r=(_-g)*u,a=(p-g)*u),f>=0?(o=(M-y)*f,l=(v-y)*f):(o=(v-y)*f,l=(M-y)*f),r>l||o>a||((o>r||isNaN(r))&&(r=o),(l<a||isNaN(a))&&(a=l),d>=0?(c=(b-m)*d,h=(w-m)*d):(c=(w-m)*d,h=(b-m)*d),r>h||c>a)?!1:((c>r||r!==r)&&(r=c),(h<a||a!==a)&&(a=h),r<=s&&a>=n)}function hy(i,t,e,n,s,r,a,o){let{geometry:l,_indirectBuffer:c}=i;for(let h=n,u=n+s;h<u;h++){let f=c?c[h]:h;ho(l,t,e,f,r,a,o)}}function fy(i,t,e,n,s,r,a){let{geometry:o,_indirectBuffer:l}=i,c=1/0,h=null;for(let u=n,f=n+s;u<f;u++){let d;d=ho(o,t,e,l?l[u]:u,null,r,a),d&&d.distance<c&&(h=d,c=d.distance)}return h}function dy(i,t,e,n,s,r,a){let{geometry:o}=e,{index:l}=o,c=o.attributes.position;for(let h=i,u=t+i;h<u;h++){let f;if(f=e.resolveTriangleIndex(h),sn(a,f*3,l,c),a.needsUpdate=!0,n(a,f,s,r))return!0}return!1}function py(i,t,e,n,s,r,a){ge.setBuffer(i._roots[t]),Kn(0,ge.float32Array,n,r,a)&&mm(0,i,e,n,s,r,a),ge.clearBuffer()}function mm(i,t,e,n,s,r,a){let{float32Array:o,uint16Array:l,uint32Array:c}=ge,h=i*2;if(ve(h,l)){let f=Fe(i,c),d=qe(h,l);oy(t,e,n,f,d,s,r,a)}else{let f=Re(i);Kn(f,o,n,r,a)&&mm(f,t,e,n,s,r,a);let d=Pe(i,c);Kn(d,o,n,r,a)&&mm(d,t,e,n,s,r,a)}}var HT=["x","y","z"];function my(i,t,e,n,s,r){ge.setBuffer(i._roots[t]);let a=null;return Kn(0,ge.float32Array,n,s,r)&&(a=gm(0,i,e,n,s,r)),ge.clearBuffer(),a}function gm(i,t,e,n,s,r){let{float32Array:a,uint16Array:o,uint32Array:l}=ge,c=i*2;if(ve(c,o)){let u=Fe(i,l),f=qe(c,o);return ly(t,e,n,u,f,s,r)}else{let u=io(i,l),f=HT[u],g=n.direction[f]>=0,y,m;g?(y=Re(i),m=Pe(i,l)):(y=Pe(i,l),m=Re(i));let _=Kn(y,a,n,s,r)?gm(y,t,e,n,s,r):null;if(_){let b=_.point[f];if(g?b<=a[m+u]:b>=a[m+u+3])return _}let v=Kn(m,a,n,s,r)?gm(m,t,e,n,s,r):null;return _&&v?_.distance<=v.distance?_:v:_||v||null}}var mf=new ye,fo=new zn,po=new zn,Kl=new Ot,gy=new pn,gf=new pn;function xy(i,t,e,n){ge.setBuffer(i._roots[t]);let s=xm(0,i,e,n);return ge.clearBuffer(),s}function xm(i,t,e,n,s=null){let{float32Array:r,uint16Array:a,uint32Array:o}=ge,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),gy.set(e.boundingBox.min,e.boundingBox.max,n),s=gy),ve(l,a)){let h=t.geometry,u=h.index,f=h.attributes.position,d=e.index,g=e.attributes.position,y=Fe(i,o),m=qe(l,a);if(Kl.copy(n).invert(),e.boundsTree)return Je(i,r,gf),gf.matrix.copy(Kl),gf.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:_=>gf.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(n),_.b.applyMatrix4(n),_.c.applyMatrix4(n),_.needsUpdate=!0;for(let M=y*3,v=(m+y)*3;M<v;M+=3)if(sn(po,M,u,f),po.needsUpdate=!0,_.intersectsTriangle(po))return!0;return!1}});{let p=yr(e);for(let _=y*3,M=(m+y)*3;_<M;_+=3){sn(fo,_,u,f),fo.a.applyMatrix4(Kl),fo.b.applyMatrix4(Kl),fo.c.applyMatrix4(Kl),fo.needsUpdate=!0;for(let v=0,b=p*3;v<b;v+=3)if(sn(po,v,d,g),po.needsUpdate=!0,fo.intersectsTriangle(po))return!0}}}else{let h=Re(i),u=Pe(i,o);return Je(h,r,mf),!!(s.intersectsBox(mf)&&xm(h,t,e,n,s)||(Je(u,r,mf),s.intersectsBox(mf)&&xm(u,t,e,n,s)))}}var xf=new Ot,ym=new pn,jl=new pn,GT=new O,WT=new O,XT=new O,qT=new O;function yy(i,t,e,n={},s={},r=0,a=1/0){t.boundingBox||t.computeBoundingBox(),ym.set(t.boundingBox.min,t.boundingBox.max,e),ym.needsUpdate=!0;let o=i.geometry,l=o.attributes.position,c=o.index,h=t.attributes.position,u=t.index,f=hi.getPrimitive(),d=hi.getPrimitive(),g=GT,y=WT,m=null,p=null;s&&(m=XT,p=qT);let _=1/0,M=null,v=null;return xf.copy(e).invert(),jl.matrix.copy(xf),i.shapecast({boundsTraverseOrder:b=>ym.distanceToBox(b),intersectsBounds:(b,w,x)=>x<_&&x<a?(w&&(jl.min.copy(b.min),jl.max.copy(b.max),jl.needsUpdate=!0),!0):!1,intersectsRange:(b,w)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:S=>jl.distanceToBox(S),intersectsBounds:(S,A,E)=>E<_&&E<a,intersectsRange:(S,A)=>{for(let E=S,T=S+A;E<T;E++){sn(d,3*E,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let C=b,R=b+w;C<R;C++){sn(f,3*C,c,l),f.needsUpdate=!0;let L=f.distanceToTriangle(d,g,m);if(L<_&&(y.copy(g),p&&p.copy(m),_=L,M=C,v=E),L<r)return!0}}}});{let x=yr(t);for(let S=0,A=x;S<A;S++){sn(d,3*S,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let E=b,T=b+w;E<T;E++){sn(f,3*E,c,l),f.needsUpdate=!0;let C=f.distanceToTriangle(d,g,m);if(C<_&&(y.copy(g),p&&p.copy(m),_=C,M=E,v=S),C<r)return!0}}}}}),hi.releasePrimitive(f),hi.releasePrimitive(d),_===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=_,n.faceIndex=M,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(xf),y.applyMatrix4(xf),s.distance=y.sub(s.point).length(),s.faceIndex=v),n)}function _y(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,a,o,l,c=0,h=i._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],a=new Uint32Array(r),o=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(f,d,g=!1){let y=f*2;if(ve(y,o)){let m=Fe(f,a),p=qe(y,o),_=1/0,M=1/0,v=1/0,b=-1/0,w=-1/0,x=-1/0;for(let S=m,A=m+p;S<A;S++){let E=3*i.resolveTriangleIndex(S);for(let T=0;T<3;T++){let C=E+T;C=n?n[C]:C;let R=s.getX(C),L=s.getY(C),U=s.getZ(C);R<_&&(_=R),R>b&&(b=R),L<M&&(M=L),L>w&&(w=L),U<v&&(v=U),U>x&&(x=U)}}return l[f+0]!==_||l[f+1]!==M||l[f+2]!==v||l[f+3]!==b||l[f+4]!==w||l[f+5]!==x?(l[f+0]=_,l[f+1]=M,l[f+2]=v,l[f+3]=b,l[f+4]=w,l[f+5]=x,!0):!1}else{let m=Re(f),p=Pe(f,a),_=g,M=!1,v=!1;if(t){if(!_){let E=m/8+d/32,T=p/8+d/32;M=t.has(E),v=t.has(T),_=!M&&!v}}else M=!0,v=!0;let b=_||M,w=_||v,x=!1;b&&(x=u(m,d,_));let S=!1;w&&(S=u(p,d,_));let A=x||S;if(A)for(let E=0;E<3;E++){let T=m+E,C=p+E,R=l[T],L=l[T+3],U=l[C],z=l[C+3];l[f+E]=R<U?R:U,l[f+E+3]=L>z?L:z}return A}}}function vy(i,t,e,n,s,r,a){ge.setBuffer(i._roots[t]),Kn(0,ge.float32Array,n,r,a)&&_m(0,i,e,n,s,r,a),ge.clearBuffer()}function _m(i,t,e,n,s,r,a){let{float32Array:o,uint16Array:l,uint32Array:c}=ge,h=i*2;if(ve(h,l)){let f=Fe(i,c),d=qe(h,l);hy(t,e,n,f,d,s,r,a)}else{let f=Re(i);Kn(f,o,n,r,a)&&_m(f,t,e,n,s,r,a);let d=Pe(i,c);Kn(d,o,n,r,a)&&_m(d,t,e,n,s,r,a)}}var YT=["x","y","z"];function My(i,t,e,n,s,r){ge.setBuffer(i._roots[t]);let a=null;return Kn(0,ge.float32Array,n,s,r)&&(a=vm(0,i,e,n,s,r)),ge.clearBuffer(),a}function vm(i,t,e,n,s,r){let{float32Array:a,uint16Array:o,uint32Array:l}=ge,c=i*2;if(ve(c,o)){let u=Fe(i,l),f=qe(c,o);return fy(t,e,n,u,f,s,r)}else{let u=io(i,l),f=YT[u],g=n.direction[f]>=0,y,m;g?(y=Re(i),m=Pe(i,l)):(y=Pe(i,l),m=Re(i));let _=Kn(y,a,n,s,r)?vm(y,t,e,n,s,r):null;if(_){let b=_.point[f];if(g?b<=a[m+u]:b>=a[m+u+3])return _}let v=Kn(m,a,n,s,r)?vm(m,t,e,n,s,r):null;return _&&v?_.distance<=v.distance?_:v:_||v||null}}var yf=new ye,mo=new zn,go=new zn,Ql=new Ot,Sy=new pn,_f=new pn;function by(i,t,e,n){ge.setBuffer(i._roots[t]);let s=Mm(0,i,e,n);return ge.clearBuffer(),s}function Mm(i,t,e,n,s=null){let{float32Array:r,uint16Array:a,uint32Array:o}=ge,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Sy.set(e.boundingBox.min,e.boundingBox.max,n),s=Sy),ve(l,a)){let h=t.geometry,u=h.index,f=h.attributes.position,d=e.index,g=e.attributes.position,y=Fe(i,o),m=qe(l,a);if(Ql.copy(n).invert(),e.boundsTree)return Je(i,r,_f),_f.matrix.copy(Ql),_f.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:_=>_f.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(n),_.b.applyMatrix4(n),_.c.applyMatrix4(n),_.needsUpdate=!0;for(let M=y,v=m+y;M<v;M++)if(sn(go,3*t.resolveTriangleIndex(M),u,f),go.needsUpdate=!0,_.intersectsTriangle(go))return!0;return!1}});{let p=yr(e);for(let _=y,M=m+y;_<M;_++){let v=t.resolveTriangleIndex(_);sn(mo,3*v,u,f),mo.a.applyMatrix4(Ql),mo.b.applyMatrix4(Ql),mo.c.applyMatrix4(Ql),mo.needsUpdate=!0;for(let b=0,w=p*3;b<w;b+=3)if(sn(go,b,d,g),go.needsUpdate=!0,mo.intersectsTriangle(go))return!0}}}else{let h=Re(i),u=Pe(i,o);return Je(h,r,yf),!!(s.intersectsBox(yf)&&Mm(h,t,e,n,s)||(Je(u,r,yf),s.intersectsBox(yf)&&Mm(u,t,e,n,s)))}}var vf=new Ot,Sm=new pn,tc=new pn,$T=new O,ZT=new O,JT=new O,KT=new O;function wy(i,t,e,n={},s={},r=0,a=1/0){t.boundingBox||t.computeBoundingBox(),Sm.set(t.boundingBox.min,t.boundingBox.max,e),Sm.needsUpdate=!0;let o=i.geometry,l=o.attributes.position,c=o.index,h=t.attributes.position,u=t.index,f=hi.getPrimitive(),d=hi.getPrimitive(),g=$T,y=ZT,m=null,p=null;s&&(m=JT,p=KT);let _=1/0,M=null,v=null;return vf.copy(e).invert(),tc.matrix.copy(vf),i.shapecast({boundsTraverseOrder:b=>Sm.distanceToBox(b),intersectsBounds:(b,w,x)=>x<_&&x<a?(w&&(tc.min.copy(b.min),tc.max.copy(b.max),tc.needsUpdate=!0),!0):!1,intersectsRange:(b,w)=>{if(t.boundsTree){let x=t.boundsTree;return x.shapecast({boundsTraverseOrder:S=>tc.distanceToBox(S),intersectsBounds:(S,A,E)=>E<_&&E<a,intersectsRange:(S,A)=>{for(let E=S,T=S+A;E<T;E++){let C=x.resolveTriangleIndex(E);sn(d,3*C,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let R=b,L=b+w;R<L;R++){let U=i.resolveTriangleIndex(R);sn(f,3*U,c,l),f.needsUpdate=!0;let z=f.distanceToTriangle(d,g,m);if(z<_&&(y.copy(g),p&&p.copy(m),_=z,M=R,v=E),z<r)return!0}}}})}else{let x=yr(t);for(let S=0,A=x;S<A;S++){sn(d,3*S,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let E=b,T=b+w;E<T;E++){let C=i.resolveTriangleIndex(E);sn(f,3*C,c,l),f.needsUpdate=!0;let R=f.distanceToTriangle(d,g,m);if(R<_&&(y.copy(g),p&&p.copy(m),_=R,M=E,v=S),R<r)return!0}}}}}),hi.releasePrimitive(f),hi.releasePrimitive(d),_===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=_,n.faceIndex=M,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(vf),y.applyMatrix4(vf),s.distance=y.sub(s.point).length(),s.faceIndex=v),n)}function bm(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}var Mf=new pn,Sf=new Us,Ty=new O,Ay=new Ot,Ey=new O,wm=["getX","getY","getZ"],bf=class i extends uf{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,s=t._roots,r=t._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(o.roots=s.map(l=>l.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=r?r.slice():null):(o.roots=s,o.index=a?a.array:null,o.indirectBuffer=r),o}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:a}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let o=new i(e,{...n,[Xl]:!0});if(o._roots=r,o._indirectBuffer=a||null,n.setIndex){let c=e.getIndex();if(c===null){let h=new Xe(t.index,1,!1);e.setIndex(h)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return o;function l(c){for(let h=0;h<c.length;h++){let u=c[h],f=new Uint32Array(u),d=new Uint16Array(u);for(let g=0,y=u.byteLength/32;g<y;g++){let m=8*g,p=2*m;ve(p,d)||(f[m+6]=f[m+6]/8-g)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let s=this.geometry,r=this._indirectBuffer,a=s.attributes.position,o=s.index?s.index.array:null,c=(r?r[t]:t)*3,h=c+0,u=c+1,f=c+2;o&&(h=o[h],u=o[u],f=o[f]);for(let d=0;d<3;d++){let g=a[wm[d]](h),y=a[wm[d]](u),m=a[wm[d]](f),p=g;y<p&&(p=y),m<p&&(p=m);let _=g;y>_&&(_=y),m>_&&(_=m),e[n+d]=p,e[n+d+3]=_}return e}computePrimitiveBounds(t,e,n){let s=this.geometry,r=this._indirectBuffer,a=s.attributes.position,o=s.index?s.index.array:null,l=a.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=a.array,h=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let f=["getX","getY","getZ"],d=n.offset;for(let g=t,y=t+e;g<y;g++){let p=(r?r[g]:g)*3,_=(g-d)*6,M=p+0,v=p+1,b=p+2;o&&(M=o[M],v=o[v],b=o[b]),l||(M=M*u+h,v=v*u+h,b=b*u+h);for(let w=0;w<3;w++){let x,S,A;l?(x=a[f[w]](M),S=a[f[w]](v),A=a[f[w]](b)):(x=c[M+w],S=c[v+w],A=c[b+w]);let E=x;S<E&&(E=S),A<E&&(E=A);let T=x;S>T&&(T=S),A>T&&(T=A);let C=(T-E)/2,R=w*2;n[_+R+0]=E+C,n[_+R+1]=C+(Math.abs(E)+C)*no}}return n}raycastObject3D(t,e,n=[]){let{material:s}=t;if(s===void 0)return;Ay.copy(t.matrixWorld).invert(),Sf.copy(e.ray).applyMatrix4(Ay),Ey.setFromMatrixScale(t.matrixWorld),Ty.copy(Sf.direction).multiply(Ey);let r=Ty.length(),a=e.near/r,o=e.far/r;if(e.firstHitOnly===!0){let l=this.raycastFirst(Sf,s,a,o);l=bm(l,t,e),l&&n.push(l)}else{let l=this.raycast(Sf,s,a,o);for(let c=0,h=l.length;c<h;c++){let u=bm(l[c],t,e);u&&n.push(u)}}return n}refit(t=null){return(this.indirect?_y:uy)(this,t)}raycast(t,e=Ki,n=0,s=1/0){let r=this._roots,a=[],o=this.indirect?vy:py;for(let l=0,c=r.length;l<c;l++)o(this,l,e,t,a,n,s);return a}raycastFirst(t,e=Ki,n=0,s=1/0){let r=this._roots,a=null,o=this.indirect?My:my;for(let l=0,c=r.length;l<c;l++){let h=o(this,l,e,t,n,s);h!=null&&(a==null||h.distance<a.distance)&&(a=h)}return a}intersectsGeometry(t,e){let n=!1,s=this._roots,r=this.indirect?by:xy;for(let a=0,o=s.length;a<o&&(n=r(this,a,t,e),!n);a++);return n}shapecast(t){let e=hi.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?dy:cy});return hi.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n,a=hi.getPrimitive(),o=this.geometry.index,l=this.geometry.attributes.position,c=hi.getPrimitive(),h=t.geometry.index,u=t.geometry.attributes.position;if(r){if(!(t instanceof i))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let f=(d,g,y,m,p,_,M,v)=>{for(let b=y,w=y+m;b<w;b++){let x=t.resolveTriangleIndex(b);sn(c,x*3,h,u),c.a.applyMatrix4(e),c.b.applyMatrix4(e),c.c.applyMatrix4(e),c.needsUpdate=!0;for(let S=d,A=d+g;S<A;S++){let E=this.resolveTriangleIndex(S);if(sn(a,E*3,o,l),a.needsUpdate=!0,r(a,c,E,x,p,_,M,v))return!0}}return!1};if(s){let d=s;s=function(g,y,m,p,_,M,v,b){return d(g,y,m,p,_,M,v,b)?!0:f(g,y,m,p,_,M,v,b)}}else s=f}return super.bvhcast(t,e,{intersectsRanges:s})}intersectsBox(t,e){return Mf.set(t.min,t.max,e),Mf.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Mf.intersectsBox(n),intersectsTriangle:n=>Mf.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,a=1/0){return(this.indirect?wy:yy)(this,t,e,n,s,r,a)}closestPointToPoint(t,e={},n=0,s=1/0){return ey(this,t,e,n,s)}};var II=parseInt("188")>=166,xo={Mesh:ie.prototype.raycast,Line:rr.prototype.raycast,LineSegments:ka.prototype.raycast,LineLoop:za.prototype.raycast,Points:Va.prototype.raycast,BatchedMesh:al.prototype.raycast},Vn=new ie,wf=[];function Cy(i,t){if(this.isBatchedMesh)jT.call(this,i,t);else{let{geometry:e}=this;if(e.boundsTree)e.boundsTree.raycastObject3D(this,i,t);else{let n;if(this instanceof ie)n=xo.Mesh;else if(this instanceof ka)n=xo.LineSegments;else if(this instanceof za)n=xo.LineLoop;else if(this instanceof rr)n=xo.Line;else if(this instanceof Va)n=xo.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,i,t)}}}function jT(i,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,r=this.matrixWorld;Vn.material=this.material,Vn.geometry=this.geometry;let a=Vn.geometry.boundsTree,o=Vn.geometry.drawRange;Vn.geometry.boundingSphere===null&&(Vn.geometry.boundingSphere=new wn);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let h=n[l].geometryIndex;if(Vn.geometry.boundsTree=e[h],this.getMatrixAt(l,Vn.matrixWorld).premultiply(r),!Vn.geometry.boundsTree){this.getBoundingBoxAt(h,Vn.geometry.boundingBox),this.getBoundingSphereAt(h,Vn.geometry.boundingSphere);let u=s[h];Vn.geometry.setDrawRange(u.start,u.count)}Vn.raycast(i,wf);for(let u=0,f=wf.length;u<f;u++){let d=wf[u];d.object=this,d.batchId=l,t.push(d)}wf.length=0}Vn.geometry.boundsTree=a,Vn.geometry.drawRange=o,Vn.material=null,Vn.geometry=null}else xo.BatchedMesh.call(this,i,t)}var QT={area:0,text:1,arrow:2,scatter:3,pin:4},Ry=i=>i.stand?4:i.kind==="shape"?0:QT[i.kind];function Tf(i){let t=i.filter(e=>Number.isFinite(e.z)).sort((e,n)=>e.z-n.z);for(let e of i)if(!Number.isFinite(e.z)){let n=t.length;for(;n&&Ry(t[n-1])>Ry(e);)n--;t.splice(n,0,e)}return t.forEach((e,n)=>{e.z=n}),t}function Py(i,t,e,n){let s=Tf(i),r=s.indexOf(t),a=s.length-1;if(e==="front")return r<a?a:null;if(e==="back")return r>0?0:null;let o=e==="up"?1:-1;for(let l=r+o;l>=0&&l<=a;l+=o)if(n(t,s[l]))return l;return null}function Iy(i,t,e){let n=Tf(i);n.splice(n.indexOf(t),1),n.splice(e,0,t),n.forEach((s,r)=>{s.z=r})}var ec=i=>i.alias?"":i.key,Ef=i=>{let t={};for(let e in i||{})t[e]=new Set(i[e]);return t};function ts(i){if(i.lines)return i.lines;let t=0;for(let s of i.parts)s.e0=t,t+=s.edges.length/6;let e=new Float32Array(t*6),n=new Uint32Array(t);return i.parts.forEach((s,r)=>{let a=s.edges.length;for(let o=0;o<a;o++)e[s.e0*6+o]=s.edges[o];n.fill(r,s.e0,s.e0+a/6)}),i.lines={n:t,pos:e,part:n,id:s=>{let r=i.parts[n[s]];return r.edgeIds[s-r.e0]}}}function Ly(i,t,e,n){let s=ts(i),r={};for(let o of e){let l=ec(i.parts[s.part[o]]);(r[l]=r[l]||[]).push(s.id(o))}let a={...t};for(let o in r){let l=new Set(a[o]);for(let c of r[o])n?l.add(c):l.delete(c);l.size?a[o]=[...l]:delete a[o]}return a}var yo=(i,t)=>(i=Math.imul(i^t,2654435761),i^i>>>15),Af=(i,t,e=0)=>{let n=Math.round(i[t]*1e3),s=Math.round(i[t+1]*1e3),r=Math.round(i[t+2]*1e3);return(yo(yo(yo(e+17,n),s),r)>>>6)*67108864+(yo(yo(yo(e+9176,r),n),s)>>>6)},Tm=(i,t,e)=>Af(i,t*6,e)+Af(i,t*6+3,e),Ny=(i,t)=>{let e=i[t*6+3]-i[t*6],n=i[t*6+4]-i[t*6+1],s=i[t*6+5]-i[t*6+2],r=Math.hypot(e,n,s)||1e-9;return[e/r,n/r,s/r,r]};function Dy(i){let t=16;for(;t<i*2;)t*=2;let e=new Float64Array(t),n=new Int32Array(t).fill(-1),s=0,r=a=>{let o=a%4294967291&t-1;for(;n[o]>=0&&e[o]!==a;)o=o+1&t-1;return o};return{get:a=>n[r(a)],add:a=>{let o=r(a);return n[o]<0&&(e[o]=a,n[o]=s++),n[o]}}}function tA(i){if(i.end)return i;let t=i.n*2,e=Dy(t);i.end=new Int32Array(t),i.head=new Int32Array(t).fill(-1),i.next=new Int32Array(t);for(let n=0;n<t;n++){let s=e.add(Af(i.pos,n*3,i.part[n>>1]));i.end[n]=s,i.next[n]=i.head[s],i.head[s]=n}return i}function Am(i,t,e=()=>!0){let n=tA(i).pos,s=[t],r=new Set(s);for(let a of[0,1]){let o=t,l=a;for(;;){let c=-1,h=-2,u=0,f=o*6,d=l?1:-1,g=(n[f+3]-n[f])*d,y=(n[f+4]-n[f+1])*d,m=(n[f+5]-n[f+2])*d,p=Math.sqrt(g*g+y*y+m*m)||1e-9;for(let _=i.head[i.end[o*2+l]];_>=0;_=i.next[_]){let M=_>>1;if(M===o||!e(M))continue;u++;let v=M*6,b=_&1?-1:1,w=(n[v+3]-n[v])*b,x=(n[v+4]-n[v+1])*b,S=(n[v+5]-n[v+2])*b,A=(g*w+y*x+m*S)/(p*(Math.sqrt(w*w+x*x+S*S)||1e-9));A>h&&(h=A,c=_)}if(c<0||h<(u===1?.855:.9999)||r.has(c>>1))break;o=c>>1,l=c&1?0:1,r.add(o),s.push(o)}}return s}function Em(i,t,e){let n=new Set(t);for(let s of t.slice(0,60)){let r=i.pos,a=s*6,o=Ny(r,s);for(let l of e){if(n.has(l))continue;let c=!0;for(let h of[l*6,l*6+3]){let u=r[h]-r[a],f=r[h+1]-r[a+1],d=r[h+2]-r[a+2],g=u*o[0]+f*o[1]+d*o[2];if(g<-.002||g>o[3]+.002||Math.hypot(u-g*o[0],f-g*o[1],d-g*o[2])>.002){c=!1;break}}c&&n.add(l)}}return[...n]}function Uy(i,t,e){let n=new Set(t.map(r=>Tm(i.pos,r))),s=new Set(t);for(let r of e)n.has(Tm(i.pos,r))&&s.add(r);return[...s]}function Fy(i){let t=ts(i);if(t.kind)return t;let e=t.n,n=i.pos,s=Dy(e),r=new Int32Array(e),a=new Int32Array(e).fill(-1),o=new Uint8Array(e),l=new Float32Array(e*3),c=new Uint8Array(e);for(let y=0;y<e;y++)r[y]=s.add(Tm(t.pos,y,t.part[y]));let h=new Int32Array(e).fill(-1),u=[0,0,0];for(let y=0;y<i.tris;y++){let m=y*9,p=i.triFace[y],_=i.faces[p],M=!1,v,b,w;for(let x=0;x<3;x++)u[x]=Af(n,m+x*3,_.part);for(let x=0;x<3;x++){let S=s.get(u[x]+u[(x+1)%3]);if(!(S<0||h[S]===p||a[S]===p)){if(h[S]=p,!M){M=!0;let A=n[m+3]-n[m],E=n[m+4]-n[m+1],T=n[m+5]-n[m+2],C=n[m+6]-n[m],R=n[m+7]-n[m+1],L=n[m+8]-n[m+2];v=E*L-T*R,b=T*C-A*L,w=A*R-E*C;let U=Math.sqrt(v*v+b*b+w*w)||1e-9;v/=U,b/=U,w/=U}o[S]?o[S]===1&&(c[S]=+(i.faces[a[S]].color===_.color&&Math.abs(l[S*3]*v+l[S*3+1]*b+l[S*3+2]*w)>.99999)):(a[S]=p,l[S*3]=v,l[S*3+1]=b,l[S*3+2]=w),o[S]<3&&o[S]++}}}let f=new Uint8Array(e),d=new Float32Array(e),g=new Uint8Array(e);for(let y=0;y<e;y++){let m=r[y];f[y]=o[m]?o[m]===2&&c[m]?2:0:1}for(let y=0;y<e;y++)if(!g[y]){let m=Am(t,y),p=0;for(let _ of m)p+=Ny(t.pos,_)[3];for(let _ of m)g[_]||(g[_]=1,d[_]=p)}return t.kind=f,t.len=d,t}var Cf=i=>i.alias?i.alias:i.key.split("/").reduce((t,e)=>(t.push(t.length?t[t.length-1]+"/"+e:e),t),[]);function Cm(i){if(i.tree)return i.tree;let t=new Map;return i.parts.forEach((e,n)=>{for(let s of e.alias?[e.key]:Cf(e)){let r=t.get(s);r||t.set(s,r={parts:[],y0:1/0,y1:-1/0}),r.parts.push(n),r.y0=Math.min(r.y0,e.y0),r.y1=Math.max(r.y1,e.y1)}}),i.tree=t}var Oy=i=>i&&i.k>0&&i.k!==1,Rm=i=>Object.keys(i).filter(t=>Oy(i[t])).sort().map(t=>t+"="+i[t].k).join("|");function jr(i,t){if(!Rm(t))return i.parts.map(()=>[1,0]);let e=Cm(i);return i.parts.map(n=>{let s=1,r=0;if(n.y1<n.y0)return[s,r];for(let a of n.alias?[n.key]:Cf(n).reverse())if(Oy(t[a])){let o=t[a].k,l=e.get(a).y0;s*=o,r=r*o+l*(1-o)}return[s,r]})}function Rf(i,t){let e=i.pos.slice(),n=[...i.min],s=[...i.max];n[1]=1/0,s[1]=-1/0;for(let a=0;a<i.tris;a++){let[o,l]=t[i.faces[i.triFace[a]].part];for(let c=a*9+1;c<a*9+9;c+=3){let h=e[c]=e[c]*o+l;h<n[1]&&(n[1]=h),h>s[1]&&(s[1]=h)}}let r=i.parts.map((a,o)=>{let[l,c]=t[o];return l===1&&!c?a:{...a,y0:a.y0*l+c,y1:a.y1*l+c,edges:a.edges.map((h,u)=>u%3===1?h*l+c:h)}});return{...i,pos:e,parts:r,min:n,max:s,tree:null,lines:null,frames:null}}function nc(i,t,e){let n=jr(i,t),s=1/0,r=-1/0,a=1/0,o=-1/0;for(let l of e.parts){let c=i.parts[l],[h,u]=n[l];c.y1<c.y0||(s=Math.min(s,c.y0),r=Math.max(r,c.y1),a=Math.min(a,c.y0*h+u),o=Math.max(o,c.y1*h+u))}return{built:Math.max(0,r-s),now:Math.max(0,o-a)}}function Pm(i,t,e,n){let{built:s,now:r}=nc(i,t,e);if(s<.05)return;let a=t[e.k]&&t[e.k].k||1,o=Math.round(a*n/r*1e5)/1e5,l={...t[e.k],k:o};Math.abs(o-1)<1e-4&&delete l.k,Object.keys(l).length?t[e.k]=l:delete t[e.k]}var Im={arrow:"\u05D7\u05E6\u05D9\u05DD",area:"\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05E0\u05D9\u05DD",shape:"\u05E6\u05D5\u05E8\u05D5\u05EA",tree:"\u05E2\u05E6\u05D9\u05DD",man:"\u05D0\u05E0\u05E9\u05D9\u05DD",pin:"\u05D0\u05D9\u05D9\u05E7\u05D5\u05E0\u05D9\u05DD",text:"\u05D8\u05E7\u05E1\u05D8\u05D9\u05DD"},By="m:",Pf=i=>"d:"+(i.kind==="scatter"?i.what:i.kind),Hn=(i,t)=>!!(i.off||t&&t[Pf(i)]);function _o(i,t={}){let e=i.layers.map(s=>!!t["m:"+s]),n=!!t[By];return(s,r=-1)=>r<0&&!s.layers.length?n:r>=0&&e[r]||s.layers.some(a=>e[a])}function ky(i){let t=new Set,e=(n,s)=>{s>=0&&t.add(s),n.layers.forEach(r=>t.add(r)),s<0&&!n.layers.length&&t.add(-1)};return i.faces.forEach(n=>e(i.parts[n.part],n.layer)),i.parts.forEach(n=>{n.edgeLayers&&n.edgeLayers.forEach(s=>e(n,s))}),[...i.layers.map((n,s)=>[s,"m:"+n,n]),[-1,By,"\u05DC\u05DC\u05D0 \u05E9\u05DB\u05D1\u05D4"]].filter(n=>t.has(n[0])).map(n=>n.slice(1))}var fi=(i,t,e)=>new O(i,t,e);function Nm(i){let t=[0];for(let s=1;s<i.length;s++)t.push(t[s-1]+i[s].distanceTo(i[s-1]));let e=t[t.length-1],n=s=>{let r=1;for(;r<i.length-1&&t[r]<=s*e;)r++;return r};return{getLength:()=>e,getPointAt:s=>{let r=n(s);return i[r-1].clone().lerp(i[r],(s*e-t[r-1])/(t[r]-t[r-1]))},getTangentAt:s=>{let r=n(s);return i[r].clone().sub(i[r-1]).normalize()}}}var vr=(i,t)=>i.straight||(i.pts[t][3]?i.pts[t][3]===1:i.kind==="area");function Dm(i,t,e,n){let s=i.length,r=[];return i.forEach((a,o)=>{if(t[o]||!e||s<3||!n&&(!o||o===s-1))return r.push(a);let l=i[(o+s-1)%s],c=i[(o+1)%s],h=Math.min(a.distanceTo(l),a.distanceTo(c))/2*e;if(h<.001)return r.push(a);let u=a.clone().addScaledVector(l.clone().sub(a).normalize(),h),f=a.clone().addScaledVector(c.clone().sub(a).normalize(),h);for(let d=0;d<=16;d++){let g=d/16;r.push(u.clone().multiplyScalar((1-g)*(1-g)).addScaledVector(a,2*g*(1-g)).addScaledVector(f,g*g))}}),r.filter((a,o)=>!o||a.distanceTo(r[o-1])>.001)}function vo({pts:i,w:t,heads:e,from:n,to:s,flat:r,lift:a,grow:o=0}){if(i.length<2)return null;let l=Nm(i),c=l.getLength(),h=Math.min(t*1.25,c*.3),u=h*1.75,f=e===2?u:0,d=e?c-u:c,g=t/2+o,y=[],m=[],p=[],_=[],M=new Jt,v=fi(0,1,0),b=R=>{if(r)return r.clone();let L=R.clone().cross(v).setY(0);return L.lengthSq()<1e-8?fi(1,0,0):L.normalize()},w=(R,L,U,z)=>{let G=zl.clamp(R/c,0,1),K=l.getTangentAt(G),q=l.getPointAt(G).addScaledVector(K,R-G*c);q.y+=a,z=z||b(K),M.lerpColors(n,s,Math.min(1,(e===2?Math.abs(G-.5)*2:G)*1.2));for(let et of[-1,1])y.push(q.x+z.x*L*et,q.y+z.y*L*et,q.z+z.z*L*et),m.push(M.r,M.g,M.b),p.push((R-f)/t,et*L/t,U?1:0)},x=R=>{let L=y.length/3;R.forEach(U=>w(...U));for(let U=1;U<R.length;U++){let z=L+U*2;_.push(z-2,z-1,z,z-1,z+1,z)}},S=[],A=[],E=0;for(let R=1;R<i.length-1;R++){if(E+=i[R].distanceTo(i[R-1]),E<=f||E>=d)continue;let L=b(i[R].clone().sub(i[R-1]).normalize()),U=b(i[R+1].clone().sub(i[R]).normalize()),z=L.clone().add(U),G=Math.sqrt(Math.max(0,(1+L.dot(U))/2));if(G<.3){S.push([E-.001,g,!1,L],[E+.001,g,!1,U]),A.push([E,g]);continue}S.push([E,g,!1,z.normalize().multiplyScalar(1/G)]),A.push([E,g*Math.sqrt(1-G*G)/G])}let T=R=>A.every(([L,U])=>Math.abs(R-L)>U+.001);for(let R=0;R<=40;R++){let L=f+(d-f)*R/40;(!R||R===40||T(L))&&S.push([L,g,!1])}o&&(e||S.push([c+o,g,!1]),e!==2&&S.push([-o,g,!1])),x(S.sort((R,L)=>R[0]-L[0])),e&&x([[d-o,h+o*1.9,!0],[c+o*2,.001,!0]]),e===2&&x([[-o*2,.001,!0],[f+o,h+o*1.9,!0]]);let C=new Ue;return C.setAttribute("position",new Qt(y,3)),C.setAttribute("color",new Qt(m,3)),C.setAttribute("ds",new Qt(p,3)),C.setIndex(_),C}var eA=i=>{let t=2166136261;for(let e of i)t=Math.imul(t^e.charCodeAt(0),16777619);return()=>(t=Math.imul(t^t>>>15,2246822507)+2654435769|0,(t>>>0)/4294967296)};function Hy(i,t){let e=eA(i.seed||i.id),n=i.what==="tree",s=i.what==="car",r=[],a=t.length>1?Nm(t.filter((y,m)=>!m||y.distanceTo(t[m-1])>.001)):null,o=a?a.getLength():0,l=o?Math.min(1500,Math.max(1,Math.round(o/i.gap))):0;for(let y=0;y<=l;y++){let m=l?a.getPointAt(y/l):t[0].clone(),p=l?i.gap:0;if(s){let _=a?a.getTangentAt(Math.min(.9999,Math.max(1e-4,l?y/l:.5))):fi(0,0,1),M=y%2?-1:1,v=(e()-.5)*p*.35;m.addScaledVector(_,v).add(fi(-_.z,0,_.x).multiplyScalar(M*i.h*(a?1.15:0))),r.push(new Ot().compose(m,new li().setFromAxisAngle(fi(0,1,0),Math.atan2(_.x*M,_.z*M)),fi(1,1,1).multiplyScalar(i.h*(.95+e()*.12))));continue}n?(m.x+=(e()-.5)*p*.15,m.z+=(e()-.5)*p*.15):(m.x+=(e()-.5)*p*1.6,m.z+=(e()-.5)*p*1.6),r.push(new Ot().compose(m,new li().setFromAxisAngle(fi(0,1,0),e()*6.28),fi(1,1,1).multiplyScalar(i.h*(n?.8+e()*.4:.93+e()*.14))))}let c=(y,m,p,_)=>new yl(_,2).translate(y,m,p),h=(y,m,p,_,M,v)=>new Vr(p,_,M,7).rotateX(v*3).translate(y,m,0),u=(y,m,p,_,M)=>new ar(y,m,p).translate(0,_,M),f=()=>{let y=u(1.02,.42,1.5,.78,-.12),m=y.attributes.position;for(let p=0;p<m.count;p++)m.getY(p)>.8&&(m.setZ(p,m.getZ(p)*.68),m.setX(p,m.getX(p)*.86));return y.computeVertexNormals(),y},d=s?[[u(1.16,.4,2.9,.4,0),!0],[f(),!1],[u(1.18,.3,.46,.17,.88),!1],[u(1.18,.3,.46,.17,-.88),!1]]:n?[[new Vr(.022,.026,.5,8).translate(0,.25,0),!1],[new vl(.29,22,16).translate(0,.71,0),!0]]:[[h(-.055,.24,.032,.024,.48,.05),!0],[h(.055,.24,.032,.024,.48,-.05),!0],[new Vr(.1,.068,.37,10).scale(1,1,.62).translate(0,.645,0),!0],[c(0,.845,0,.082).scale(1,1,.62).translate(0,-.03,0),!0],[c(0,.93,0,.062),!0],[h(-.118,.64,.026,.02,.36,-.06),!0],[h(.118,.64,.026,.02,.36,.06),!0]],g=!n&&nA(a,t[0],e,r,l);return d.map(([y,m],p)=>{let _=new sl(y,new Pi({color:m?i.color:s?"#2a3138":"#5d524a"}),r.length);return r.forEach((M,v)=>_.setMatrixAt(v,M)),_.castShadow=_.receiveShadow=!0,!p&&g&&(_.userData.walk=g),_})}function nA(i,t,e,n,s){if(!i){let o=e()*6.28,l=fi(Math.sin(o)*6,0,Math.cos(o)*6);i=Nm([t.clone().sub(l),t.clone().add(l)])}let r=i.getLength(),a=n.map((o,l)=>s?l/s*r:r/2);return{path:i,at:a,off:n.map((o,l)=>fi().setFromMatrixPosition(o).sub(i.getPointAt(a[l]/r)))}}function Um(i,t,[e,n,s],r,a){let o=document.createElement("canvas"),l=o.getContext("2d"),c=160,h=`600 ${c}px "Segoe UI",Arial,sans-serif`;l.font=h,o.width=Math.min(8e3,Math.ceil(l.measureText(i.text).width)+40),o.height=c*1.4,l.font=h,l.textAlign="center",l.textBaseline="middle",l.direction=/[\u0590-\u06ff]/.test(i.text)?"rtl":"ltr",l.fillStyle="#fff",l.fillText(i.text,o.width/2,o.height/2,o.width);let u=new zr(o),f=r*1.4,d=f*o.width/o.height,g=[];u.anisotropy=8;let y=(p,_)=>{let M=new ie(p,_);M.matrixAutoUpdate=!1,M.matrix.makeBasis(e,n,s).setPosition(t),M.matrixWorld.copy(M.matrix),M.receiveShadow=!0,g.push(M)};if(i.plate){let p=d/2+f*.1,_=f/2,M=f*.16,v=new Ga;v.moveTo(M-p,-_),v.lineTo(p-M,-_),v.quadraticCurveTo(p,-_,p,M-_),v.lineTo(p,_-M),v.quadraticCurveTo(p,_,p-M,_),v.lineTo(M-p,_),v.quadraticCurveTo(-p,_,-p,_-M),v.lineTo(-p,M-_),v.quadraticCurveTo(-p,-_,M-p,-_),y(new _l(v,6),new a({color:i.bg,transparent:!0,depthWrite:!1}))}y(new Ri(d,f),new a({map:u,color:i.color,transparent:!0,depthWrite:!1}));let m=l.direction==="rtl";return g[g.length-1].userData.write=(p,_)=>{l.clearRect(0,0,o.width,o.height),l.textAlign=_?m?"right":"left":"center",l.fillText(p,_?m?o.width-20:20:o.width/2,o.height/2,o.width),u.needsUpdate=!0},g}var bs=(i,t,e,n)=>{i.beginPath(),i.arc(t,e,n,0,7),i.fill()},ic=(i,t)=>i.fill(new Path2D(t),"evenodd"),If=(i,t,e)=>{i.lineWidth=e,i.lineJoin="round",i.stroke(new Path2D(t))},zy=(i,t)=>{let e=62,n=()=>(i.font=`700 ${e}px "Segoe UI",Arial,sans-serif`,i.measureText(t)),s=n();s.width>78&&(e*=78/s.width,s=n()),i.textAlign="center",i.textBaseline="alphabetic",i.fillText(t,0,(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2)},Lf={},Fm=i=>Promise.all((i||[]).filter(t=>!Lf[t.id]).map(t=>new Promise(e=>{let n=new Image;n.onload=()=>{Lf[t.id]={i:n,tint:t.tint},e()},n.onerror=e,n.src=t.src})));async function Gy(i){let t=await new Promise((d,g)=>{let y=new FileReader;y.onload=()=>d(y.result),y.onerror=g,y.readAsDataURL(i)}),e=await new Promise((d,g)=>{let y=new Image;y.onload=()=>d(y),y.onerror=g,y.src=t}),n=160,s=document.createElement("canvas"),r=s.getContext("2d"),a=e.naturalWidth||n,o=e.naturalHeight||n,l=n/Math.max(a,o);s.width=s.height=n,r.drawImage(e,(n-a*l)/2,(n-o*l)/2,a*l,o*l);let c=r.getImageData((n-a*l)/2,(n-o*l)/2,Math.max(1,Math.floor(a*l)),Math.max(1,Math.floor(o*l))).data,h=0,u=[255,255,255],f=[0,0,0];for(let d=0;d<c.length;d+=4)if(c[d+3]<30)h++;else if(c[d+3]>200)for(let g=0;g<3;g++)u[g]=Math.min(u[g],c[d+g]),f[g]=Math.max(f[g],c[d+g]);return{name:i.name.replace(/\.[^.]*$/,"").slice(0,40),src:s.toDataURL("image/png"),tint:h>c.length/4*.05&&f.every((d,g)=>d-u[g]<40)}}function iA(i,{i:t,tint:e},n){if(!e){i.beginPath(),i.arc(0,0,53,0,7),i.clip(),i.drawImage(t,-53,-53,106,106);return}let s=document.createElement("canvas"),r=s.getContext("2d");s.width=s.height=160,r.drawImage(t,0,0),r.globalCompositeOperation="source-in",r.fillStyle=n,r.fillRect(0,0,160,160),i.drawImage(s,-36,-36,72,72)}var _r={person:["\u05D0\u05D3\u05DD",i=>{bs(i,0,-24,9),bs(i,0,-3,10),i.fillRect(-10,-3,20,17),i.fillRect(-8,8,7,26),i.fillRect(1,8,7,26)}],car:["\u05E8\u05DB\u05D1",i=>{i.beginPath(),[[-31,12],[-31,-1],[-20,-4],[-11,-17],[12,-17],[21,-4],[31,0],[31,12]].forEach((t,e)=>e?i.lineTo(...t):i.moveTo(...t)),i.fill(),bs(i,-17,13,7.5),bs(i,17,13,7.5)}],tree:["\u05E2\u05E5",i=>{bs(i,0,-16,14),bs(i,-12,-3,12),bs(i,12,-3,12),i.fillRect(-3,2,6,28)}],sun:["\u05E9\u05DE\u05E9",i=>{bs(i,0,0,13);for(let t=0;t<8;t++){let e=t*Math.PI/4;i.beginPath(),i.moveTo(20*Math.cos(e),20*Math.sin(e)),i.lineTo(29*Math.cos(e),29*Math.sin(e)),i.stroke()}}],wind:["\u05E8\u05D5\u05D7",i=>{for(let[t,e,n]of[[-9,12,9],[3,20,9]])i.beginPath(),i.moveTo(-28,t),i.lineTo(e,t),i.arc(e,t-n,n,Math.PI/2,-Math.PI*.8,!0),i.stroke();i.beginPath(),i.moveTo(-28,15),i.lineTo(8,15),i.arc(8,23,8,-Math.PI/2,Math.PI*.7),i.stroke()}],entry:["\u05DB\u05E0\u05D9\u05E1\u05D4",i=>{i.beginPath(),[[-22,-13],[0,20],[22,-13]].forEach((t,e)=>e?i.lineTo(...t):i.moveTo(...t)),i.closePath(),i.fill()}],bus:["\u05D0\u05D5\u05D8\u05D5\u05D1\u05D5\u05E1",i=>{ic(i,"M-27-19H27a4 4 0 0 1 4 4V13H-31V-15a4 4 0 0 1 4-4zM-25-13V-1H-11V-13zM-7-13V-1H7V-13zM11-13V-1H25V-13z"),bs(i,-17,14,6.5),bs(i,17,14,6.5)}],train:["\u05E8\u05DB\u05D1\u05EA",i=>{ic(i,"M-11-29H11a9 9 0 0 1 9 9V9a9 9 0 0 1-9 9H-11a9 9 0 0 1-9-9V-20a9 9 0 0 1 9-9zM-13-20V-4H13V-20zM-14 7a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0zM7 7a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0z"),If(i,"M-9 20L-17 30M9 20L17 30M-13 25H13",4)}],bike:["\u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD",i=>If(i,"M-30 9a11 11 0 1 0 22 0a11 11 0 1 0-22 0zM8 9a11 11 0 1 0 22 0a11 11 0 1 0-22 0zM-19 9L-9-9H12L0 9H-19M-11-15L0 9M19 9L10-18H18M-16-16H-6",4)],moto:["\u05D0\u05D5\u05E4\u05E0\u05D5\u05E2",i=>{If(i,"M-29 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0zM11 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0zM20 12L8-19H0",5),ic(i,"M-30-7H-9L-3-12H11L15 0L5 12H-8L-15 1H-26z")}],leaf:["\u05E2\u05DC\u05D4",i=>{ic(i,"M-17 19C-32-10-6-27 27-27C28 6 10 28-12 20L9-7z"),If(i,"M-13 18L-23 29",5)}],building:["\u05D1\u05E0\u05D9\u05D9\u05DF",i=>ic(i,"M-18-29H18V28H5V15H-5V28H-18zM-11-22V-15H-4V-22zM4-22V-15H11V-22zM-11-10V-3H-4V-10zM4-10V-3H11V-10zM-11 2V9H-4V2zM4 2V9H11V2z")],star:["\u05DB\u05D5\u05DB\u05D1",i=>{i.beginPath();for(let t=0;t<10;t++){let e=t*Math.PI/5-Math.PI/2,n=t%2?13:32;i.lineTo(n*Math.cos(e),2+n*Math.sin(e))}i.closePath(),i.fill()}],money:["\u05DB\u05E1\u05E3",i=>zy(i,"\u20AA")],letter:["\u05D0\u05D5\u05EA",(i,t)=>zy(i,t.letter||"\u05D0")]},Lm=i=>{let t=parseInt(i.slice(1),16);return(t>>16)*.3+(t>>8&255)*.59+(t&255)*.11>170};function Nf(i,t){let e=i.fill||(t?i.color:"#ffffff"),n=i.line||(t?"#ffffff":i.color),s=[!i.noFill&&e,!i.noLine&&n,i.color,"#1f2a33"].find(r=>r&&!Lm(r));return{fill:e,line:n,sign:i.noFill||Lm(e)?!i.noLine&&!Lm(n)?n:s:"#ffffff",stem:s}}function Df(i,t,{fill:e,line:n,sign:s,letter:r}){i.save(),i.translate(i.canvas.width/2,i.canvas.height/2),i.scale(i.canvas.width/128,i.canvas.width/128),i.beginPath(),i.arc(0,0,57,0,7),e&&(i.fillStyle=e,i.fill()),n&&(i.lineWidth=4,i.strokeStyle=n,i.stroke()),i.fillStyle=i.strokeStyle=s,i.lineWidth=5,i.lineCap="round",_r[t]?_r[t][1](i,{letter:r}):Lf[t]&&iA(i,Lf[t],s),i.restore()}var Vy=(i,t=0)=>Array.from({length:i},(e,n)=>[Math.cos(t+n*2*Math.PI/i)/2,Math.sin(t+n*2*Math.PI/i)/2]),Uf={rect:["\u05DE\u05DC\u05D1\u05DF",[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]],circle:["\u05E2\u05D9\u05D2\u05D5\u05DC",Vy(72)],tri:["\u05DE\u05E9\u05D5\u05DC\u05E9",[[-.5,-.433],[.5,-.433],[0,.433]]],hex:["\u05DE\u05E9\u05D5\u05E9\u05D4",Vy(6)],half:["\u05D7\u05E6\u05D9 \u05E2\u05D9\u05D2\u05D5\u05DC",Array.from({length:37},(i,t)=>[Math.cos(t*Math.PI/36)/2,Math.sin(t*Math.PI/36)/2-.2])],cross:["\u05E4\u05DC\u05D5\u05E1",[[-.17,-.5],[.17,-.5],[.17,-.17],[.5,-.17],[.5,.17],[.17,.17],[.17,.5],[-.17,.5],[-.17,.17],[-.5,.17],[-.5,-.17],[-.17,-.17]]]};function Wy(i){if(i.y>.98||i.lengthSq()<.5)return[fi(1,0,0),fi(0,0,-1),fi(0,1,0)];let t=Math.abs(i.y)>.98?fi(0,0,1):fi(0,1,0).addScaledVector(i,-i.y).normalize();return[t.clone().cross(i),t,i]}function Om(i,t,[e,n,s]){let r=(i.rot||0)*Math.PI/180,a=Math.cos(r),o=Math.sin(r),l=Uf[i.shape][1].map(([g,y])=>(g*=i.w,y*=i.d,[g*a-y*o,g*o+y*a])),c=g=>{let y=l[g%l.length];return t.clone().addScaledVector(e,y[0]).addScaledVector(n,y[1])},h=[],u=[],f=[];for(let g of Ti.triangulateShape(l.map(y=>new mt(...y)),[]))for(let y of g)h.push(...c(y).toArray()),u.push(s.x,s.y,s.z);l.forEach((g,y)=>f.push(...c(y).toArray(),...c(y+1).toArray()));let d=new Ue;return d.setAttribute("position",new Qt(h,3)),d.setAttribute("normal",new Qt(u,3)),{body:d,lines:f,low:-Math.min(...l.map(g=>g[1]))}}var oe=(i,t,e)=>new O(i,t,e),_i=i=>new Jt(i),ws=_i("#ffffff"),sA=`varying vec2 v;uniform sampler2D dep,nor;uniform mat4 P,Pi;uniform float radius,seed,rows;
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
  gl_FragColor=vec4(o/8.*keep,0.,0.,1.);}`,rA=`uniform sampler2D dep,nor,cut;uniform mat4 P,Pi;uniform vec2 res;uniform float r,seed,wob,cell,cuts;uniform vec3 color;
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
}`,sc=(i,t)=>{let e=1,n=0;for(;i;)e/=t,n+=e*(i%t),i=Math.floor(i/t);return n},aA=192,Ff=class{constructor(t){this.cv=t,this.gl=new Xh({canvas:t,preserveDrawingBuffer:!0}),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=Gr,this.scene=new ps,this.scene.background=ws.clone(),this.sun=new Tl(16777215,1),this.sun.castShadow=!0;let e=this.gl.capabilities.maxTextureSize>=8192?4096:2048;this.sun.shadow.mapSize.set(e,e),this.amb=new Al(16777215,1),this.scene.add(this.sun,this.sun.target,this.amb),this.base=new ri,this.marks=new ri,this.scene.add(this.base,this.marks),this.ray=new Cl,this.n=0,this.samples=this.max=+new URLSearchParams(location.search).get("n")||aA;let n="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";this.blend=new dn({depthTest:!1,vertexShader:n,uniforms:{a:{value:null},b:{value:null},k:{value:1}},fragmentShader:"varying vec2 v;uniform sampler2D a,b;uniform float k;void main(){gl_FragColor=mix(texture2D(a,v),texture2D(b,v),k);}"}),this.out=new dn({depthTest:!1,vertexShader:n,uniforms:{a:{value:null},fade:{value:1}},fragmentShader:`varying vec2 v;uniform sampler2D a;uniform float fade;void main(){float s=1.42-1.12*fade,f=fade>0.?smoothstep(s,s+.18+.24*fade,length((v-.5)*2.)):0.;gl_FragColor=vec4(mix(min(texture2D(a,v).rgb,1.),vec3(1.),f),1.);
#include <colorspace_fragment>
}`}),this.solid=new ps,this.aoU={aoMap:{value:null},aoRes:{value:new mt(1,1)},aoK:{value:0}},this.solidU={solidMap:{value:null},solidRes:this.aoU.aoRes},this.aoMat=new dn({depthTest:!1,vertexShader:n,fragmentShader:sA,uniforms:{dep:{value:null},nor:{value:null},P:{value:null},Pi:{value:null},radius:{value:1},seed:{value:0},rows:{value:1}}}),this.quad=new Qh(this.blend),this.acc=[]}dispose(t){t.traverse(e=>{e.isInstancedMesh&&e.dispose(),!e.isSprite&&e.geometry&&e.geometry.dispose(),e.material&&(e.material.map&&e.material.map.dispose(),e.material.dispose())}),t.clear()}flat(t){let e=t.onBeforeCompile,n=t.customProgramCacheKey();return Object.assign(t,{transparent:!0,depthTest:!1,depthWrite:!1}),t.onBeforeCompile=s=>{e.call(t,s),Object.assign(s.uniforms,this.solidU),s.fragmentShader=`uniform sampler2D solidMap;uniform vec2 solidRes;
`+s.fragmentShader.replace("void main() {",`void main() {
if(gl_FragCoord.z>texture2D(solidMap,gl_FragCoord.xy/solidRes).r)discard;`)},t.customProgramCacheKey=()=>"flat"+n,t}textured(t){t.vertexShader=`attribute vec2 aU;attribute vec2 aT;attribute vec3 aF;varying vec2 vU;varying vec2 vT;varying vec3 vF;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vU=aU;vT=aT;vF=aF;`),t.fragmentShader=`varying vec2 vU;varying vec2 vT;varying vec3 vF;
`+Lo+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(vT.x>-.5)diffuseColor.rgb=mix(diffuseColor.rgb,vF,pattern(floor(vT.x+.5),vU/vT.y));`)}patternPics(t,e,n){let s=n.length,r=48,a=new fn(r*s,r,{depthBuffer:!1}),o=new Uint8Array(r*s*r*4),l=u=>{let f=parseInt(u.slice(1),16);return new O((f>>16)/255,(f>>8&255)/255,(f&255)/255)};this.sampler||(this.sampler=new dn({uniforms:{n:{value:1},fg:{value:null},bg:{value:null}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform float n;uniform vec3 fg,bg;"+Lo+"void main(){float id=floor(u.x*n),m=0.;vec2 p=vec2(fract(u.x*n),u.y)*3.2;for(int i=0;i<16;i++)m+=pattern(id,p+vec2(mod(float(i),4.),floor(float(i)/4.))/4.*3.2/48.+.02);gl_FragColor=vec4(mix(bg,fg,m/16.),1.);}"}));let c=this.sampler.uniforms;c.n.value=Object.keys(Qs).length,c.fg.value=l(t),c.bg.value=l(e),this.quad.material=this.sampler;let h=this.gl.getRenderTarget();this.gl.setRenderTarget(a),this.quad.render(this.gl),this.gl.readRenderTargetPixels(a,0,0,r*s,r,o),this.gl.setRenderTarget(h),a.dispose(),n.forEach((u,f)=>{u.width=u.height=r;let d=u.getContext("2d"),g=d.createImageData(r,r);for(let y=0;y<r;y++)g.data.set(o.subarray((y*r*s+f*r)*4,(y*r*s+f*r+r)*4),(r-1-y)*r*4);d.putImageData(g,0,0)})}shaded(t,e,n=""){return t.onBeforeCompile=s=>{Object.assign(s.uniforms,this.aoU),s.fragmentShader=`uniform sampler2D aoMap;uniform vec2 aoRes;uniform float aoK;
`+s.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
{float o=aoK*texture2D(aoMap,gl_FragCoord.xy/aoRes).r;gl_FragColor.rgb*=exp(-o*vec3(2.1,2.2,2.25));}`),e&&e(s)},t.customProgramCacheKey=()=>"ao"+(n||!!e),t}setModel(t){this.m0=this.m=t,this.posed="",this.setPick(),this.diag0=this.diag}setPick(){let t=this.m,e=new Ue;e.setAttribute("position",new Xe(t.pos,3)),this.pick=null,t.tris&&(e.boundsTree=new bf(e),this.pick=new ie(e,new Ei({side:He})),this.pick.raycast=Cy),this.diag=t.tris?Math.hypot(t.max[0]-t.min[0],t.max[1]-t.min[1],t.max[2]-t.min[2]):100}pose(t){let e=Rm(t);e!==this.posed&&(this.posed=e,this.m=e?Rf(this.m0,jr(this.m0,t)):this.m0,this.setPick())}setCamera(t){this.camData=t;let e=.0254,n=this.m.origin,s=u=>oe(u[0]*e-n[0],u[2]*e-n[2],-(u[1]*e-n[1])),r=s(t.eye),a=s(t.target),o=oe(t.up[0],t.up[2],-t.up[1]),l=t.w/t.h,c=a.clone().sub(r).normalize(),h=this.m0.tris?oe(...[0,1,2].map(u=>(this.m0.min[u]+this.m0.max[u])/2)):oe(0,0,0);if(t.persp){let u=r.distanceTo(h)+this.diag0*2+10;this.cam=new si(t.fov,l,Math.max(.1,u/2e4),u),this.cam.position.copy(r);let f=this.m.tris?Math.max(1,h.clone().sub(r).dot(c)):r.distanceTo(a);this.unit=2*Math.tan(t.fov*Math.PI/360)*f/100,this.focus=r.clone().addScaledVector(c,f)}else{let u=t.height*e/2,f=this.diag0*1.5+10,d=r.clone().addScaledVector(c,h.clone().sub(r).dot(c)-f);this.cam=new Os(-u*l,u*l,u,-u,.01,f*2),this.cam.position.copy(d),this.unit=2*u/100,this.focus=d.clone().addScaledVector(c,f)}this.cam.up.copy(o),this.cam.lookAt(this.cam.position.clone().add(c)),this.cam.updateMatrixWorld(),this.cam.updateProjectionMatrix(),this.dir=c,this.reset()}resize(t,e,n){this.W=Math.max(2,Math.round(t)),this.H=Math.max(2,Math.round(e)),this.gl.setPixelRatio(n),this.gl.setSize(this.W,this.H,!1);let s=this.gl.getDrawingBufferSize(new mt),r={type:Li};[this.rt,this.pre,this.cutRT,this.ao,...this.acc].forEach(a=>a&&a.dispose()),this.pre=new fn(s.x,s.y,{...r,minFilter:we,magFilter:we,depthTexture:new Ji(s.x,s.y,yi)}),this.solidU.solidMap.value=this.pre.depthTexture,this.cutRT=new fn(s.x,s.y,{minFilter:we,magFilter:we,depthTexture:this.pre.depthTexture}),this.ao=new fn(s.x,s.y,{minFilter:we,magFilter:we,depthBuffer:!1}),this.aoU.aoMap.value=this.ao.texture,this.aoU.aoRes.value.copy(s),this.rt=new fn(s.x,s.y,r),this.acc=[0,1].map(()=>new fn(s.x,s.y,{...r,depthBuffer:!1})),this.reset()}reset(){this.n=0}look(t,e,n){let s=this.m.parts[t],r={},a=o=>{let l=n[o];l&&(r={...r,...l})};return s.alias?s.alias.forEach(a):s.key.split("/").reduce((o,l)=>{let c=o?o+"/"+l:l;return a(c),c},""),e!==null&&a(Mo(s,this.m.faces[e])),r}faceInfo(t,e,n=this.used){let s=this.m,r=t.style,a=Object.fromEntries(t.fillTypes.map(c=>[c.id,c])),o=_o(s,e.hide),l=_i(r.base);return s.faces.map((c,h)=>{let u=this.look(c.part,h,e.paint),f=fd(u.t,a),d=o(s.parts[c.part],c.layer)?"h":u.m||"";return d!=="h"&&u.t&&n.add(u.t),{mode:d,top:f?_i(f.color):r.materials&&c.color>=0?new Jt(c.color):l,grad:f&&f.grad,tex:f&&f.tex}})}buildBase(t){this.pose(t.schemes[t.cur].paint);let{m:e}=this,n=t.style,s=t.schemes[t.cur].paint,r=_o(e,t.schemes[t.cur].hide);this.used=new Set,this.dispose(this.base),this.solid.children.forEach(S=>S.material.dispose()),this.solid.clear(),this.shift=[],this.cutScene&&this.dispose(this.cutScene),this.cutScene=null;let a=ts(e),o=Ef(t.cut),l=[];this.seen=[],this.seenCut=[];let c=_i(n.base),h=this.faceInfo(t,t.schemes[t.cur]);this.info=h;let u=[0,0];for(let S=0;S<e.tris;S++){let A=h[e.triFace[S]].mode;A!=="h"&&u[A==="x"?1:0]++}let f=h.some(S=>S.tex&&S.mode!=="h"),d=f&&Rc(e),g=[0,0],y=new Map,m=S=>{let A=y.get(S);return A||y.set(S,A=_i(S)),A},p=u.map(S=>({p:new Float32Array(S*9),c:new Float32Array(S*9),n:new Float32Array(S*9),i:0,...f?{u:new Float32Array(S*6),t:new Float32Array(S*6).fill(-1),f:new Float32Array(S*9)}:{}})),_=oe(),M=oe(),v=oe(),b=c.clone().lerp(ws,.3),w=new Jt;for(let S=0;S<e.tris;S++){let A=e.faces[e.triFace[S]],E=h[e.triFace[S]];if(E.mode==="h")continue;let T=p[E.mode==="x"?1:0],C=e.parts[A.part],R=S*9;_.fromArray(e.pos,R),M.fromArray(e.pos,R+3).sub(_),v.fromArray(e.pos,R+6).sub(_),M.cross(v).normalize();for(let L=0;L<3;L++){for(let U=0;U<3;U++)T.p[T.i+U]=e.pos[R+L*3+U];if(M.toArray(T.n,T.i),E.tex){let U=T.i/3*2;Pc(d,A.part,S,e.pos[R+L*3],e.pos[R+L*3+1],e.pos[R+L*3+2],C.y0,g),T.u[U]=g[0],T.u[U+1]=g[1],T.t[U]=Io(E.tex.p),T.t[U+1]=E.tex.s,m(E.tex.fg).toArray(T.f,T.i)}w.copy(E.top),E.grad&&C.y1-C.y0>.3&&w.lerpColors(b,E.top,(e.pos[R+L*3+1]-C.y0)/(C.y1-C.y0)),w.toArray(T.c,T.i),T.i+=3}}p.forEach((S,A)=>{if(!S.i)return;let E=new Ue;E.setAttribute("position",new Xe(S.p,3)),E.setAttribute("color",new Xe(S.c,3)),E.setAttribute("normal",new Xe(S.n,3)),f&&(E.setAttribute("aU",new Xe(S.u,2)),E.setAttribute("aT",new Xe(S.t,2)),E.setAttribute("aF",new Xe(S.f,3)));let T=new ie(E,new Pi({vertexColors:!0,side:He,shadowSide:He,transparent:!!A,opacity:A?.22:1,depthWrite:!A,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));T.castShadow=!A,T.receiveShadow=!0,T.renderOrder=A?8:0,this.base.add(T),A&&f&&(T.material.onBeforeCompile=C=>this.textured(C),T.material.customProgramCacheKey=()=>"tex"),A||(this.shaded(T.material,f?C=>this.textured(C):null,f&&"tex"),this.solid.add(new ie(E,new or({side:He,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}))))});let x=[[],[]];if(e.parts.forEach((S,A)=>{let E=this.look(A,null,s).m;if(E==="h")return;let T=x[E==="x"?1:0],C=S.edgeLayers;if(!C&&r(S))return;let R=o[ec(S)];for(let L=0;L<S.edges.length;L+=6)if(!C||!r(S,C[L/6])){if(R&&R.has(S.edgeIds[L/6])){this.seenCut.push(S.e0+L/6);continue}this.seen.push(S.e0+L/6);for(let U=0;U<6;U++)T.push(S.edges[L+U])}}),n.sketch>0){let[S,A]=this.sketch(x[0],n.sketch),E=-.35*n.sketch;x[0]=S,x[1]=this.sketch(x[1],n.sketch)[0],n.edgeW>0&&(S.length&&this.shift.push([this.line(this.base,S,n.edge,n.edgeW),E]),A.length&&this.shift.push([this.line(this.base,A,_i(n.edge).lerp(ws,.3),Math.max(.4,n.edgeW*.6)),E]))}else n.edgeW>0&&x[0].length&&this.shift.push([this.line(this.base,x[0],n.edge,n.edgeW),0,n.edgeW]);n.edgeW>0&&x[1].length&&this.line(this.base,x[1],_i(n.edge).lerp(ws,.45),Math.max(.6,n.edgeW*.7)),this.outlineOf(n,a,l),this.groundOf(n),this.scene.background.set(n.groundOn?n.ground:"#ffffff"),this.style=n,this.reset()}outlineOf(t,e,n){let s=this.m;if(this.goneOf=[],this.edgeU=null,t.sil>0&&s.tris){this.edgeU={dep:this.solidU.solidMap,nor:{value:null},P:{value:null},Pi:{value:null},res:this.aoU.aoRes,cut:{value:null},cuts:{value:0},r:{value:1},seed:{value:0},wob:{value:0},cell:{value:1},color:{value:_i(t.edge)}};let r=new ie(new Ri(2,2),new dn({vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:rA,uniforms:this.edgeU,transparent:!0,depthTest:!1,depthWrite:!1}));if(r.frustumCulled=!1,r.renderOrder=5,r.name="outline",this.base.add(r),this.seenCut.length){let a=u=>`${Math.round(e.pos[u]*1e3)},${Math.round(e.pos[u+1]*1e3)},${Math.round(e.pos[u+2]*1e3)}`,o=new Set(this.seenCut.flatMap(u=>[a(u*6),a(u*6+3)])),l=new Set;for(let u of this.seen)for(let f of[a(u*6),a(u*6+3)])o.has(f)&&l.add(f);let c=t.sil+1.5,h=c/2*this.unit*100/this.H;for(let u of this.seenCut){let f=oe().fromArray(e.pos,u*6),d=oe().fromArray(e.pos,u*6+3),g=d.clone().sub(f),y=g.length(),m=l.has(a(u*6))?h:0,p=l.has(a(u*6+3))?h:0;y<=m+p||(g.divideScalar(y),f.addScaledVector(g,m),d.addScaledVector(g,-p),n.push(f.x,f.y,f.z,d.x,d.y,d.z),this.goneOf.push(e.part[u]))}if(n.length){this.cutScene=new ps;let u=this.line(this.cutScene,n,"#ffffff",c);u.material.depthWrite=!1,this.shift.push([u,0,c])}}}}groundOf(t){let e=this.m;if(t.groundOn&&e.tris){let n=Math.max(this.diag*3,200),s=new Ri(n*2,n*2);s.rotateX(-Math.PI/2),s.translate(0,e.min[1]-Math.max(.03,this.diag*2e-4),0);let r=Math.max(this.diag*.9,1),a=new Pi({color:t.ground,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:3});this.shaded(a,l=>{l.uniforms.bg={value:_i(t.ground)},l.uniforms.fadeR={value:new mt(r,r*3)},l.vertexShader=`varying vec2 gP;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
gP=position.xz;`),l.fragmentShader=`varying vec2 gP;uniform vec3 bg;uniform vec2 fadeR;
`+l.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=mix(gl_FragColor.rgb,bg,smoothstep(fadeR.x,fadeR.y,length(gP)));`)});let o=new ie(s,a);o.receiveShadow=!0,this.base.add(o),this.solid.add(new ie(s,new or({transparent:!0,opacity:.7,blending:Bs,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:3})))}}sketch(t,e,n=1){let s=[[],[]],r=this.unit*e,a=oe().setFromMatrixColumn(this.cam.matrixWorld,0),o=oe().setFromMatrixColumn(this.cam.matrixWorld,1),l=oe(),c=oe(),h=oe(),u=oe(),f=oe(),d=oe(),g=t.length/6>6e4,y=g?1:2,m=1,p=()=>(m=Math.imul(m^m>>>15,2246822507)+2654435769|0,(m>>>0)/4294967296*2-1);for(let _=0;_<t.length;_+=6){l.fromArray(t,_),c.fromArray(t,_+3),h.copy(c).sub(l);let M=h.length(),v=h.dot(a),b=h.dot(o),w=Math.hypot(v,b);if(M<1e-6)continue;if(w<M*.02){for(let E=0;E<y;E++)s[E].push(l.x,l.y,l.z,c.x,c.y,c.z);continue}m=Math.imul(Math.round((l.x+c.x)*50),73856093)^Math.imul(Math.round((l.y+c.y)*50),19349663)^Math.imul(Math.round((l.z+c.z)*50),83492791)||1,p(),u.copy(a).multiplyScalar(-b/w).addScaledVector(o,v/w),h.multiplyScalar(1/M);let x=Math.min(r*.32,M*.05),S=Math.min(r*1.1,M*.1)*n,A=g?2:Math.min(8,Math.max(3,Math.ceil(w/this.unit/2.5)));for(let E=0;E<y;E++){let T=-S*(.5+.5*p()),C=M+S*(.5+.5*p()),R=p()*x,L=p()*x,U=p()*x*.8,z=p()*3,G=2+p();for(let K=0;K<=A;K++){let q=K/A;d.copy(l).addScaledVector(h,T+(C-T)*q).addScaledVector(u,R+(L-R)*q+U*Math.sin(Math.PI*q)+x*.35*Math.sin(z+q*G*6)),K&&s[E].push(f.x,f.y,f.z,d.x,d.y,d.z),f.copy(d)}}}return s}line(t,e,n,s){let r=new to;r.setPositions(e);let a=new jh(r,new eo({color:n,linewidth:s}));return a.frustumCulled=!1,t.add(a),a}pageScale(t){let e=this.focus,n=this.cam;return n.isPerspectiveCamera?this.unit*Math.max(.02,t.clone().sub(n.position).dot(this.dir)/e.clone().sub(n.position).dot(this.dir)):this.unit}toModel(t){let e=this.m.origin;return[t.x+e[0],e[1]-t.z,t.y+e[2]]}toLocal(t){let e=this.m.origin;return oe(t[0]-e[0],t[2]-e[2],-(t[1]-e[1]))}toWorld(t){let e=this.m.origin;return[t.x+e[0],-t.z+e[1],t.y+e[2]]}buildMarks(t,e){this.dispose(this.marks),this.front=[];let n=t.style,s=this.unit,r=s*.06,a=t.schemes[t.cur].hide,o=Object.fromEntries(t.arrowTypes.map(u=>[u.id,u])),l=Object.fromEntries(t.fillTypes.map(u=>[u.id,u])),c=Tf(e||t.schemes[t.cur].items),h=c.map(u=>u.kind).lastIndexOf("scatter");c.forEach((u,f)=>{if(!e&&Hn(u,a))return;let d=10+f*.1,g=this.marks.children.length,y={},m=u.pts.map(p=>this.toLocal(p));if(u.kind==="arrow"){let p=o[u.type];if(!p||m.length<2)return;let _=p.width*s,M=u.vertical?0:r*(2+f*.05),v=_i(p.color).lerp(ws,n.fade*(p.heads===2||p.dash!=="solid"?.5:1)),b={pts:Dm(m,m.map((E,T)=>vr(u,T)),u.round??.7),w:_,heads:p.heads,from:v,to:_i(p.color),flat:u.vertical?this.dir.clone().cross(oe(0,1,0)).normalize():null,lift:M},w=E=>{let T=new Ei({vertexColors:!0,side:He,...E});return lA(T,p.dash,!!e),T},x=vo(b);if(!x)return;if(n.halo&&p.dash==="solid"){let E=new ie(vo({...b,grow:s*.3,from:ws,to:ws}),this.flat(new Ei({vertexColors:!0,side:He})));E.renderOrder=d-.03,this.marks.add(E)}y.grow=E=>{let T=b.pts,C=[],R=0;for(let L=1;L<T.length;L++)R+=T[L].distanceTo(T[L-1]);R*=E;for(let L=0;L<T.length;L++){let U=L?T[L].distanceTo(T[L-1]):0;if(L&&U>=R){C.push(T[L-1].clone().lerp(T[L],U?R/U:1));break}C.push(T[L]),R-=U}return L=>vo({...b,...L,pts:E<1?C:T})},y.halo={grow:s*.3,from:ws,to:ws};let S=new ie(x,this.flat(w({})));S.renderOrder=d,S.userData.id=u.id,this.marks.add(S);let A=new ie(x,w({transparent:!0,opacity:.3,depthFunc:Ia,depthWrite:!1}));A.renderOrder=10+Math.max(f,h)*.1+.03,this.marks.add(A),this.front.push([A,.8])}else if(u.kind==="area"){let p=fd(u.type,l);if(!p||m.length<3)return;m=this.areaLine(u);let _=Ti.triangulateShape(m.map(R=>new mt(R.x,-R.z)),[]),M=m.reduce((R,L)=>R.add(L),oe(0,0,0)).multiplyScalar(1/m.length),v=new Ue,b=[],w=[],x=Math.max(...m.map(R=>R.distanceTo(M))),S=_i(p.color),A=_i(p.color).lerp(ws,.65),E=new Jt;m.forEach(R=>{b.push(R.x,R.y+r,R.z),(p.grad?E.lerpColors(S,A,R.distanceTo(M)/x):E.copy(S)).toArray(w,w.length)});let T=_.flat();if(p.grad&&oA(m,M)&&(b.push(M.x,M.y+r,M.z),w.push(S.r,S.g,S.b),T=m.flatMap((R,L)=>[L,(L+1)%m.length,m.length])),v.setAttribute("position",new Qt(b,3)),v.setAttribute("color",new Qt(w,3)),v.setAttribute("normal",new Qt(b.map((R,L)=>L%3===1?1:0),3)),v.setIndex(T),p.tex){let R=0,L=0,U=u.pts.map(ft=>this.toLocal(ft));U.forEach((ft,wt)=>{let Dt=ft.distanceTo(U[(wt+1)%U.length]);Dt>L&&(L=Dt,R=wt)});let z=U[R],G=U[(R+1)%U.length].clone().sub(z).divideScalar(L||1),K=b.length/3,q=[],et=_i(p.tex.fg);for(let ft=0;ft<K;ft++){let wt=b[ft*3]-z.x,Dt=b[ft*3+2]-z.z;q.push(wt*G.x+Dt*G.z,wt*G.z-Dt*G.x)}v.setAttribute("aU",new Qt(q,2)),v.setAttribute("aT",new Qt(Array(K).fill([Io(p.tex.p),p.tex.s]).flat(),2)),v.setAttribute("aF",new Qt(Array(K).fill([et.r,et.g,et.b]).flat(),3))}for(let R=0;R<T.length;R+=3){let[L,U,z]=[0,1,2].map(G=>T[R+G]*3);(b[z]-b[L])*(b[U+2]-b[L+2])-(b[U]-b[L])*(b[z+2]-b[L+2])<0&&([T[R+1],T[R+2]]=[T[R+2],T[R+1]])}v.setIndex(T);let C=new ie(v,new Pi({vertexColors:!0,side:He,transparent:!0,opacity:.85,depthWrite:!1}));this.flat(this.shaded(C.material,p.tex?R=>this.textured(R):null,p.tex&&"tex")),C.receiveShadow=!0,C.renderOrder=d,C.userData.id=u.id,this.marks.add(C)}else if(u.kind==="shape"){let p=m[0],_={color:u.fill,side:He},M,v,b=0;if(u.stand){v=this.facing(),M=new Ei({..._,transparent:!0,depthTest:!1,depthWrite:!1}),b=Om(u,p,v).low;let A=u.stem===!1?0:this.pageScale(p)*4;p.copy(this.raise(p,b+A,A,u.noLine?u.fill:u.line,d))}else v=Wy(this.normal(u.n)),p.addScaledVector(v[2],r),M=this.flat(this.shaded(new Pi({..._,opacity:.9})));let{body:w,lines:x}=Om(u,p,v);M.visible=!u.noFill;let S=new ie(w,M);if(S.receiveShadow=!u.stand,S.renderOrder=d,S.userData.id=u.id,this.marks.add(S),!u.noLine){let A=this.line(this.marks,x,u.line,u.lw);u.stand?(A.material.transparent=!0,A.material.depthTest=!1):this.flat(A.material),A.renderOrder=d+.02}}else if(u.kind==="scatter")for(let p of Hy(u,m))p.userData.id=u.id,p.material.transparent=!0,p.renderOrder=d,this.marks.add(p);else if(u.kind==="text"){if(!u.text)return;let p;if(u.stand){let _=this.pageScale(m[0]),M=u.size*_,v=u.stem===!1?0:_*4,b=this.facing(),w=this.raise(m[0],M*.7+v,v,u.plate?u.bg:u.color,d);p=Um(u,w,b,M,Ei),p.forEach(x=>{x.material.depthTest=!1})}else{let _=this.normal(u.n),M=m[1].clone().sub(m[0]);if(M.addScaledVector(_,-M.dot(_)),M.lengthSq()<1e-6)return;M.normalize(),M.dot(this.facing()[0])<0&&M.negate(),p=Um(u,m[0].lerp(m[1],.5).addScaledVector(_,r*2),[M,_.clone().cross(M),_],u.size*s,Pi),p.forEach(v=>this.flat(v.material))}p.forEach((_,M)=>{_.userData.id=u.id,_.renderOrder=d+M*.01,this.marks.add(_)})}else if(u.kind==="pin"){let p=Nf(u,n.pin==="solid"),_=this.pageScale(m[0]),M=_*9,v=document.createElement("canvas");v.width=v.height=256,Df(v.getContext("2d"),u.icon,{...p,fill:!u.noFill&&p.fill,line:!u.noLine&&p.line,letter:u.letter});let b=new zr(v);b.colorSpace=ii;let w=new il(new Ba({map:b,depthTest:!1})),x=m[0];w.position.copy(x).add(oe(0,M,0)),w.scale.setScalar(_*7.5),w.renderOrder=d,this.marks.add(w);let S=this.line(this.marks,[x.x,x.y,x.z,x.x,x.y+M-(u.noFill?_*3.4:0),x.z],p.stem,1.4);S.material.depthTest=!1,S.material.transparent=!0,S.renderOrder=d-.03}if(e){let p=new ri;p.userData={it:u,...y},p.add(...this.marks.children.slice(g)),this.marks.add(p)}}),this.reset()}sunBearing(){return Math.round((Math.atan2(this.dir.x,-this.dir.z)*180/Math.PI+180+42)%360)}areaLine(t){return Dm(t.pts.map(e=>this.toLocal(e)),t.pts.map((e,n)=>vr(t,n)),t.round??.7,!0)}bag(){let{base:t,marks:e,solid:n,shift:s,front:r,edgeU:a,cutScene:o,info:l,m:c,used:h,seen:u,seenCut:f,before:d,onStep:g,style:y}=this;return{base:t,marks:e,solid:n,shift:s,front:r,edgeU:a,cutScene:o,info:l,m:c,used:h,seen:u,seenCut:f,before:d,onStep:g,style:y}}mount(t){this.scene.remove(this.base,this.marks),Object.assign(this,t),this.scene.add(this.base,this.marks),this.reset()}emptyBag(){return{base:new ri,marks:new ri,solid:new ps,shift:[],front:[],edgeU:null,cutScene:null,info:null,m:this.m,used:new Set,seen:[],seenCut:[],before:null,onStep:null,style:this.style}}drop(t){this.dispose(t.base),this.dispose(t.marks),t.solid.children.forEach(e=>e.material.dispose()),t.cutScene&&this.dispose(t.cutScene)}step(t){if(this.n>=this.max||!this.cam||!this.rt)return!1;let e=this.style,n=this.n+1;this.onStep&&this.onStep(n);let s=e.shadow*.8,r=e.ao*.8,a=Math.max(1,(s+r)/.93);s/=a,r/=a;let o=!r||n%3===1,l=r?o?(n+2)/3:n-Math.floor((n+2)/3):n,c=sc(l,2),h=2*Math.PI*sc(l,3),[u,f]=this.hour||[e.el*Math.PI/180,e.az*Math.PI/180],d=oe(Math.sin(f)*Math.cos(u),Math.sin(u),-Math.cos(f)*Math.cos(u));if(o){let A=d.clone().cross(oe(0,1,0)).normalize(),E=A.clone().cross(d),T=e.blur*.16*Math.sqrt(c);d.addScaledVector(A,T*Math.cos(h)).addScaledVector(E,T*Math.sin(h)).normalize()}else{let A=.04+.96*c,E=Math.sqrt(1-A*A);d.set(E*Math.cos(h),A,E*Math.sin(h))}let g=this.sun,y=this.camData.w/this.camData.h,m=Math.min(this.diag/2+1,this.unit*100*Math.max(1,y)),p=this.m.tris?oe(...[0,1,2].map(A=>(this.m.min[A]+this.m.max[A])/2)):oe(0,0,0),_=m<this.diag/2?this.focus:p,M=this.diag+m+10,v=g.shadow.camera,b=2*m/g.shadow.mapSize.x;g.target.position.copy(_),g.position.copy(_).addScaledVector(d,M),v.left=v.bottom=-m,v.right=v.top=m,v.near=.1,v.far=M*2,v.updateProjectionMatrix(),v.up.set(Math.cos(n*2.4),.01,Math.sin(n*2.4)),g.shadow.normalBias=b*2.6,g.shadow.bias=-b*.6/(M*2);let w=e.warm||0;g.color.setRGB(1,1-.05*w,1-.12*w),o||g.color.setRGB(1-.06*w,1-.06*w,1),g.intensity=Math.PI*(o?s/(this.hour?Math.max(.3,Math.sin(u)):Math.sin(u))*(r?3:1):r/.52*1.5),this.amb.intensity=Math.PI*(1-s-r);let x=(A,E)=>{if(this.cam.isPerspectiveCamera){let T=1+E*this.unit/this.focus.distanceTo(this.cam.position);A.scale.setScalar(T),A.position.copy(this.cam.position).multiplyScalar(1-T)}else A.position.copy(this.dir).multiplyScalar(E*this.unit)};this.shift.forEach(([A,E,T])=>x(A,E-(T||0)*75/this.H)),this.front.forEach(([A,E])=>x(A,-E));{let[A,E,T]=this.view||[0,0,1];this.cam.setViewOffset(this.W,this.H,A+(sc(n,5)-.5)/T,E+(sc(n,7)-.5)/T,this.W/T,this.H/T)}if(this.aoU.aoK.value=e.face||0,(e.face||this.edgeU||this.marks.children.length)&&(this.gl.setRenderTarget(this.pre),this.gl.setClearColor(0,0),this.gl.render(this.solid,this.cam)),e.face){let A=this.aoMat.uniforms;A.dep.value=this.pre.depthTexture,A.nor.value=this.pre.texture,A.P.value=this.cam.projectionMatrix,A.Pi.value=this.cam.projectionMatrixInverse,A.radius.value=e.reach*this.unit,A.seed.value=n,A.rows.value=this.ao.height,this.quad.material=this.aoMat,this.gl.setRenderTarget(this.ao),this.quad.render(this.gl)}if(this.edgeU){let A=this.edgeU,E=this.pre.height/this.H;if(A.nor.value=this.pre.texture,A.P.value=this.cam.projectionMatrix,A.Pi.value=this.cam.projectionMatrixInverse,A.cuts.value=this.cutScene?1:0,A.cut.value=this.cutRT.texture,this.cutScene){let T=this.gl;T.autoClear=!1,T.setRenderTarget(this.cutRT),T.setClearColor(0,1),T.clear(!0,!1,!1),T.render(this.cutScene,this.cam),T.autoClear=!0}A.r.value=Math.max(1,e.sil*.25*E),A.seed.value=sc(n,2),A.wob.value=(e.sketch||0)*this.H*.009*E,A.cell.value=this.H*.08*E}this.before&&this.before(),this.gl.setRenderTarget(this.rt),this.gl.render(this.scene,this.cam),this.look2();let S=this.blend.uniforms;return S.a.value=this.acc[0].texture,S.b.value=this.rt.texture,S.k.value=1/n,this.quad.material=this.blend,this.gl.setRenderTarget(this.acc[1]),this.quad.render(this.gl),this.acc.reverse(),this.n=n,t||this.present(),!0}look2(){if(this.view){let[t,e,n]=this.view;this.cam.setViewOffset(this.W,this.H,t,e,this.W/n,this.H/n)}else this.cam.clearViewOffset();this.flatN=null}crop(t){this.view=t,this.cam&&this.look2()}present(){this.out.uniforms.a.value=this.acc[0].texture,this.out.uniforms.fade.value=+this.style.vignette,this.quad.material=this.out,this.gl.setRenderTarget(null),this.quad.render(this.gl)}aim(t,e){return this.ray.setFromCamera(new mt(t/this.W*2-1,1-e/this.H*2),this.cam),this.ray}hit(t,e,n){if(!this.pick)return null;for(let s of this.aim(t,e).intersectObject(this.pick)){let r=Math.floor(this.pick.geometry.index.getX(s.faceIndex*3)/3),a=this.m.triFace[r],o=this.info[a].mode;if(!(o==="h"||n&&o==="x"))return{point:s.point,face:a,part:this.m.faces[a].part,tri:r}}return null}ends2(t){let e=ts(this.m).pos,n=t*6,s=this.flatM||(this.flatM=new Ot),r=s.elements,a=[];this.flatN!==this.cam&&(s.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse),this.flatN=this.cam);for(let o of[n,n+3]){let l=e[o],c=e[o+1],h=e[o+2],u=r[3]*l+r[7]*c+r[11]*h+r[15];if(u<=1e-6)return null;a.push(((r[0]*l+r[4]*c+r[8]*h+r[12])/u+1)/2*this.W,(1-(r[1]*l+r[5]*c+r[9]*h+r[13])/u)/2*this.H)}return a}lineSeen(t,e=[.5,.15,.85]){let n=ts(this.m).pos,s=t*6,r=oe();return e.some(a=>{r.set(n[s]+(n[s+3]-n[s])*a,n[s+1]+(n[s+4]-n[s+1])*a,n[s+2]+(n[s+5]-n[s+2])*a);let[o,l]=this.project(r);if(o<0||l<0||o>this.W||l>this.H)return!1;let c=this.hit(o,l,!0);return!c||r.sub(c.point).dot(this.dir)<.05+this.unit*.3})}lineAt(t,e,n,s=9){let r=[];for(let o of n){let l=this.ends2(o);if(!l)continue;let[c,h,u,f]=l;if(Math.max(c,u)<t-s||Math.min(c,u)>t+s||Math.max(h,f)<e-s||Math.min(h,f)>e+s)continue;let d=u-c,g=f-h,y=Math.min(1,Math.max(0,((t-c)*d+(e-h)*g)/(d*d+g*g||1))),m=Math.hypot(c+d*y-t,h+g*y-e);m<s&&r.push([m,o,y])}r.sort((o,l)=>o[0]-l[0]);let a=r.find(([,o,l])=>this.lineSeen(o,[l,Math.min(.98,l+.02),Math.max(.02,l-.02)]));return a?a[1]:null}linesIn(t,e,n,s,r,a){let o=(l,c)=>l>=t&&l<=n&&c>=e&&c<=s;return r.filter(l=>{let c=this.ends2(l);if(!c)return!1;let[h,u,f,d]=c;if(o(h,u)&&o(f,d))return this.lineSeen(l);if(!a)return!1;let g=0,y=1;for(let[m,p]of[[h-f,h-t],[f-h,n-h],[u-d,u-e],[d-u,s-u]])if(m)m<0?g=Math.max(g,p/m):y=Math.min(y,p/m);else if(p<0)return!1;return g<=y&&this.lineSeen(l,[(g+y)/2,g,y])})}unitPath({tris:t}){let e=new Ot().multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse),n=new _e,s=this.m.pos,r=this.W,a=this.H,o=(c,h)=>(n.set(c[h],c[h+1],c[h+2],1).applyMatrix4(e),n.w>1e-6?[Math.round((n.x/n.w+1)*r*5)/10,Math.round((1-n.y/n.w)*a*5)/10]:null),l="";if(t.length>3e4){let c=[];for(let f of t)for(let d=0;d<9;d+=3){let g=o(s,f*9+d);g&&c.push(g)}c.sort((f,d)=>f[0]-d[0]||f[1]-d[1]);let h=f=>{let d=[];for(let g of f){for(;d.length>1;){let[y,m]=d.slice(-2);if((m[0]-y[0])*(g[1]-y[1])-(m[1]-y[1])*(g[0]-y[0])<=0)d.pop();else break}d.push(g)}return d.slice(0,-1)},u=[...h(c),...h(c.reverse())];u.length&&(l="M"+u.join("L")+"Z")}else for(let c of t){let h=o(s,c*9),u=o(s,c*9+3),f=o(s,c*9+6);if(!h||!u||!f)continue;let d=(u[0]-h[0])*(f[1]-h[1])-(u[1]-h[1])*(f[0]-h[0]);Math.abs(d)>.01&&(l+=d>0?`M${h}L${u}L${f}Z`:`M${h}L${f}L${u}Z`)}return l}facing(){return[0,1,2].map(t=>oe().setFromMatrixColumn(this.cam.matrixWorld,t))}raise(t,e,n,s,r){let a=Math.max(.25,this.facing()[1].y);if(n){let o=this.line(this.marks,[t.x,t.y,t.z,t.x,t.y+n/a,t.z],s,1.4);o.material.depthTest=!1,o.material.transparent=!0,o.renderOrder=r-.03}return t.clone().add(oe(0,e/a,0))}onSurface(t,e,n,s){return this.aim(t,e).ray.intersectPlane(new An().setFromNormalAndCoplanarPoint(this.normal(n),s),oe())}normal(t){return t?oe(t[0],t[2],-t[1]):oe(0,1,0)}surface(t,e){let n=this.hit(t,e);if(!n)return null;let[s,r,a]=[0,1,2].map(l=>oe().fromArray(this.m.pos,n.tri*9+l*3)),o=r.sub(s).cross(a.sub(s)).normalize();return o.dot(this.ray.ray.direction)>0&&o.negate(),{point:n.point,n:[o.x,-o.z,o.y].map(l=>Math.round(l*1e5)/1e5),rot:o.y>.98?this.bearing(n):0}}bearing(t){let e=[0,1,2].map(s=>oe().fromArray(this.m.pos,t.tri*9+s*3)),n=e.map((s,r)=>e[(r+1)%3].clone().sub(s)).sort((s,r)=>s.length()-r.length())[1];return Math.hypot(n.x,n.z)<.001?0:Math.round((Math.atan2(-n.z,n.x)*180/Math.PI+360)%90*10)/10}markAt(t,e,n){for(let s of[0,4,8])for(let r=0;r<(s?8:1);r++){let a=this.markHit(t+s*Math.cos(r*.785),e+s*Math.sin(r*.785),s?n.filter(o=>o.kind==="arrow"):n);if(a)return a}return null}extent(t){let e=[],n=(s,r=0)=>{let a=this.project(s);e.push([a[0]-r,a[1]-r],[a[0]+r,a[1]+r])};if(t.kind==="pin"){let s=this.toLocal(t.pts[0]);n(s),n(s.clone().add(oe(0,this.pageScale(s)*9,0)),this.H*.038)}else{let s=oe(),r=new Ot;for(let a of this.marks.children)if(a.userData.id===t.id){let o=a.geometry;if(a.isInstancedMesh){o.computeBoundingBox();let{min:l,max:c}=o.boundingBox;for(let h=0;h<a.count;h++)a.getMatrixAt(h,r),n(s.copy(l).applyMatrix4(r)),n(s.copy(c).applyMatrix4(r))}else{let l=o.attributes.position;for(let c=0;c<l.count;c++)n(s.fromBufferAttribute(l,c).applyMatrix4(a.matrix))}}}return[Math.min(...e.map(s=>s[0])),Math.min(...e.map(s=>s[1])),Math.max(...e.map(s=>s[0])),Math.max(...e.map(s=>s[1]))]}overlaps(t,e){let n=this.extent(t),s=this.extent(e);return n[0]<s[2]&&s[0]<n[2]&&n[1]<s[3]&&s[1]<n[3]}markHit(t,e,n){let s=[];for(let r of n)if(r.kind==="pin"){let a=this.toLocal(r.pts[0]),o=a.clone().add(oe(0,this.pageScale(a)*9,0)),l=this.project(o);Math.hypot(l[0]-t,l[1]-e)<this.H*.038&&s.push(r)}for(let r of this.aim(t,e).intersectObjects(this.marks.children.filter(a=>a.userData.id))){let a=n.find(o=>o.id===r.object.userData.id);a&&s.push(a)}return s.length?s.sort((r,a)=>a.z-r.z)[0].id:null}onPlane(t,e,n){return this.aim(t,e).ray.intersectPlane(new An(oe(0,1,0),-n),oe())}onVertical(t,e,n){let s=this.dir.clone().setY(0);if(s.lengthSq()<1e-6)return null;let r=this.aim(t,e).ray.intersectPlane(new An().setFromNormalAndCoplanarPoint(s.normalize(),n),oe());return r?oe(n.x,r.y,n.z):null}snap(t,e,n){let s=null,r=9;for(let a=0;a<3;a++){let o=oe().fromArray(this.m.pos,t.tri*9+a*3),l=this.project(o),c=Math.hypot(l[0]-e,l[1]-n);c<r&&(r=c,s=o)}return s}project(t){let e=t.clone().project(this.cam);return[(e.x+1)/2*this.W,(1-e.y)/2*this.H]}},Mo=(i,t)=>`f:${i.alias?"":i.key}:${t.pid}`,oA=(i,t)=>{let e=0;return i.every((n,s)=>{let r=i[(s+1)%i.length],a=Math.sign((n.x-t.x)*(r.z-t.z)-(r.x-t.x)*(n.z-t.z));return e||(e=a),a===e&&a!==0})};function lA(i,t,e){if(e){let s=i.userData.flow={flow:{value:0},glow:{value:0}},r="(vD.x-flow)",a={dashed:`mod(${r},3.2)>2.`,dotted:`length(vec2(mod(${r},1.8)-.9,vD.y))>.5`}[t];i.onBeforeCompile=o=>{Object.assign(o.uniforms,s),o.vertexShader=`attribute vec3 ds;varying vec3 vD;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vD=ds;`),o.fragmentShader=`uniform float flow,glow;varying vec3 vD;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${a?`if(vD.z<.5&&${a})discard;`:`float gl=mod(${r},8.)/8.;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),glow*.75*smoothstep(.35,.95,gl)*(1.-smoothstep(.95,1.,gl)));`}`)},i.customProgramCacheKey=()=>"flow"+t;return}if(t==="solid")return;let n=t==="dashed"?"mod(vD.x,3.2)>2.":"length(vec2(mod(vD.x,1.8)-.9,vD.y))>.5";i.onBeforeCompile=s=>{s.vertexShader=`attribute vec3 ds;varying vec3 vD;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vD=ds;`),s.fragmentShader=`varying vec3 vD;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(vD.z<.5&&${n})discard;`)},i.customProgramCacheKey=()=>t}function rc(i,t,e=""){let n=i.parts[t.part],s=()=>Bm(i,Mo(n,i.faces[t.face]),"face",[t.face]);if(n.alias)return s();let r=e&&(n.key===e||n.key.startsWith(e+"/"));if(r&&n.key===e)return s();let a=r?e.length+1:0,o=n.key.indexOf("/",a),l=o<0?n.key:n.key.slice(0,o);return ac(i,l)}var Of=(i,t)=>Bm(i,i.parts[t].key,"body",i.faces.flatMap((e,n)=>e.part===t?[n]:[]),[t]);function ac(i,t){let e=i.parts.flatMap((s,r)=>!s.alias&&(s.key===t||s.key.startsWith(t+"/"))?[r]:[]),n=new Set(e);return Bm(i,t,"group",i.faces.flatMap((s,r)=>n.has(s.part)?[r]:[]),e)}function Bm(i,t,e,n,s=[]){let r=new Set(n),a=[];for(let o=0;o<i.tris;o++)r.has(i.triFace[o])&&a.push(o);return{k:t,kind:e,faces:n,parts:s,part:i.faces[n[0]]?i.faces[n[0]].part:s[0],tris:a}}var cA=(i,t,e)=>{if(t.kind==="face")return e===t.k;if(t.kind==="group")return e===t.k||e.startsWith(t.k+"/")||e.startsWith(`f:${t.k}:`)||e.startsWith(`f:${t.k}/`);let n=i.parts[t.part];return n.alias.includes(e)||t.faces.some(s=>Mo(n,i.faces[s])===e)};function Xy(i,t,e,n,s,r){let a=t,o={type:["t"],x:["m"],h:["m"],solid:["m"],none:["t","m"]}[n];for(let l of Object.keys(a))if(cA(i,e,l)){a[l]={...a[l]};for(let c of o)delete a[l][c];Object.keys(a[l]).length||delete a[l]}if(n==="type")a[e.k]={...a[e.k],t:s};else if(n==="x"||n==="h")a[e.k]={...a[e.k],m:n};else{let l=r(e.part,e.kind==="face"?e.faces[0]:null,a);for(let c of o)l[c]&&(a[e.k]={...a[e.k],[c]:""})}}var Gs={vol:{rise:"\u05E2\u05D5\u05DC\u05D4 \u05DE\u05D4\u05E7\u05E8\u05E7\u05E2",cards:"\u05E7\u05D5\u05DE\u05D5\u05EA \u05E0\u05E2\u05E8\u05DE\u05D5\u05EA \u05DB\u05DE\u05D5 \u05E7\u05DC\u05E4\u05D9\u05DD",blocks:"\u05E0\u05D1\u05E0\u05D4 \u05DE\u05D7\u05DC\u05E7\u05D9\u05DD",popcorn:"\u05E4\u05D5\u05E4\u05E7\u05D5\u05E8\u05DF",floors:"\u05E7\u05D5\u05DE\u05D4 \u05D0\u05D7\u05E8 \u05E7\u05D5\u05DE\u05D4",stretch:"\u05E0\u05DE\u05EA\u05D7 \u05DC\u05D2\u05D5\u05D1\u05D4",drop:"\u05E0\u05D5\u05D7\u05EA \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",pop:"\u05E7\u05D5\u05E4\u05E5 \u05DC\u05DE\u05E7\u05D5\u05DD",slide:"\u05DE\u05D7\u05DC\u05D9\u05E7 \u05DE\u05D4\u05E6\u05D3",draw:"\u05DE\u05E9\u05D5\u05E8\u05D8\u05D8 \u05D5\u05DE\u05EA\u05DE\u05DC\u05D0",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},size:{smooth:"\u05E9\u05D9\u05E0\u05D5\u05D9 \u05E8\u05E6\u05D9\u05E3",spring:"\u05E7\u05E4\u05D9\u05E6\u05D9",floors:"\u05D1\u05DE\u05D3\u05E8\u05D2\u05D5\u05EA"},paint:{up:"\u05DE\u05DC\u05DE\u05D8\u05D4 \u05DC\u05DE\u05E2\u05DC\u05D4",down:"\u05DE\u05DC\u05DE\u05E2\u05DC\u05D4 \u05DC\u05DE\u05D8\u05D4",side:"\u05DE\u05E6\u05D3 \u05DC\u05E6\u05D3",center:"\u05DE\u05D4\u05D0\u05DE\u05E6\u05E2 \u05D4\u05D7\u05D5\u05E6\u05D4",scan:"\u05E1\u05E8\u05D9\u05E7\u05EA \u05D0\u05D5\u05E8",fade:"\u05D4\u05EA\u05D7\u05DC\u05E4\u05D5\u05EA \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},area:{spread:"\u05E0\u05E4\u05E8\u05E9 \u05DE\u05D4\u05DE\u05E8\u05DB\u05D6",popcorn:"\u05E4\u05D5\u05E4\u05E7\u05D5\u05E8\u05DF",pop:"\u05E7\u05D5\u05E4\u05E5 \u05DC\u05DE\u05E7\u05D5\u05DD",drop:"\u05E0\u05D5\u05D7\u05EA \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},arrow:{draw:"\u05DE\u05E6\u05D8\u05D9\u05D9\u05E8 \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05E7\u05D5",flow:"\u05D6\u05D5\u05E8\u05DD \u05DB\u05DC \u05D4\u05D6\u05DE\u05DF",popcorn:"\u05E4\u05D5\u05E4\u05E7\u05D5\u05E8\u05DF",pop:"\u05D2\u05D3\u05DC \u05DE\u05D4\u05D0\u05DE\u05E6\u05E2",drop:"\u05E0\u05D5\u05D7\u05EA \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},plant:{pop:"\u05E6\u05E6\u05D9\u05DD \u05D1\u05D6\u05D4 \u05D0\u05D7\u05E8 \u05D6\u05D4",popcorn:"\u05E4\u05D5\u05E4\u05E7\u05D5\u05E8\u05DF",grow:"\u05E6\u05D5\u05DE\u05D7\u05D9\u05DD \u05D9\u05D7\u05D3",drop:"\u05E0\u05D5\u05D7\u05EA\u05D9\u05DD \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},man:{walk:"\u05D4\u05D5\u05DC\u05DB\u05D9\u05DD",stand:"\u05E2\u05D5\u05DE\u05D3\u05D9\u05DD \u05D1\u05DE\u05E7\u05D5\u05DD",popcorn:"\u05E4\u05D5\u05E4\u05E7\u05D5\u05E8\u05DF",pop:"\u05E6\u05E6\u05D9\u05DD \u05D1\u05D6\u05D4 \u05D0\u05D7\u05E8 \u05D6\u05D4",drop:"\u05E0\u05D5\u05D7\u05EA\u05D9\u05DD \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},car:{drive:"\u05E0\u05D5\u05E1\u05E2\u05D5\u05EA",stand:"\u05E2\u05D5\u05DE\u05D3\u05D5\u05EA \u05D1\u05DE\u05E7\u05D5\u05DD",popcorn:"\u05E4\u05D5\u05E4\u05E7\u05D5\u05E8\u05DF",pop:"\u05E6\u05E6\u05D5\u05EA \u05D1\u05D6\u05D5 \u05D0\u05D7\u05E8 \u05D6\u05D5",drop:"\u05E0\u05D5\u05D7\u05EA\u05D5\u05EA \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},sign:{pop:"\u05E7\u05D5\u05E4\u05E5 \u05DC\u05DE\u05E7\u05D5\u05DD",type:"\u05DB\u05EA\u05D9\u05D1\u05D4 \u05D0\u05D5\u05EA \u05D0\u05D7\u05E8 \u05D0\u05D5\u05EA",count:"\u05DE\u05E1\u05E4\u05E8 \u05E9\u05E8\u05E5",popcorn:"\u05E4\u05D5\u05E4\u05E7\u05D5\u05E8\u05DF",drop:"\u05E0\u05D5\u05D7\u05EA \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",slide:"\u05DE\u05D7\u05DC\u05D9\u05E7 \u05DE\u05D4\u05E6\u05D3",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},out:{sink:"\u05E9\u05D5\u05E7\u05E2",unstack:"\u05DE\u05EA\u05E4\u05E8\u05E7 \u05E7\u05D5\u05DE\u05D4 \u05E7\u05D5\u05DE\u05D4",shrink:"\u05DE\u05EA\u05DB\u05D5\u05D5\u05E5",fly:"\u05E2\u05E3 \u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05E0\u05E2\u05DC\u05DD \u05D1\u05D4\u05D3\u05E8\u05D2\u05D4"},line:{close:"\u05E0\u05E1\u05D2\u05E8 \u05E1\u05D1\u05D9\u05D1",both:"\u05DE\u05E9\u05E0\u05D9 \u05D4\u05E6\u05D3\u05D3\u05D9\u05DD",up:"\u05DE\u05DC\u05DE\u05D8\u05D4 \u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA",run:"\u05E8\u05E5 \u05DE\u05E1\u05D1\u05D9\u05D1 \u05D5\u05E0\u05E2\u05DC\u05DD",flash:"\u05DE\u05D4\u05D1\u05D4\u05D1 \u05D5\u05E0\u05E9\u05D0\u05E8"},focus:{pale:"\u05D4\u05E1\u05D1\u05D9\u05D1\u05D4 \u05D3\u05D5\u05D4\u05D4",dark:"\u05D4\u05E1\u05D1\u05D9\u05D1\u05D4 \u05DE\u05D7\u05E9\u05D9\u05DB\u05D4",spot:"\u05D6\u05E8\u05E7\u05D5\u05E8"},explode:{lift:"\u05D4\u05E7\u05D5\u05DE\u05D5\u05EA \u05E0\u05E4\u05E8\u05D3\u05D5\u05EA \u05DC\u05D2\u05D5\u05D1\u05D4",drawer:"\u05D4\u05E7\u05D5\u05DE\u05D5\u05EA \u05E0\u05E9\u05DC\u05E4\u05D5\u05EA \u05DC\u05E6\u05D3\u05D3\u05D9\u05DD"},waves:{radar:"\u05D2\u05DC\u05D9\u05DD \u05D7\u05D5\u05D6\u05E8\u05D9\u05DD",grow:"\u05E2\u05D9\u05D2\u05D5\u05DC \u05E9\u05E0\u05E4\u05EA\u05D7"},sun:{smooth:"\u05D9\u05D5\u05DD \u05E8\u05E6\u05D9\u05E3",steps:"\u05E9\u05E2\u05D4 \u05D0\u05D7\u05E8 \u05E9\u05E2\u05D4"},cam:{smooth:"\u05D4\u05EA\u05E7\u05E8\u05D1\u05D5\u05EA \u05E8\u05DB\u05D4",steady:"\u05D4\u05EA\u05E7\u05E8\u05D1\u05D5\u05EA \u05D0\u05D7\u05D9\u05D3\u05D4"}},Bf={build:["\u05D1\u05E0\u05D9\u05D9\u05D4",{vol:"rise",size:"smooth",paint:"up",area:"spread",arrow:"draw",plant:"pop",man:"walk",car:"drive",sign:"pop",out:"sink",line:"close"}],draw:["\u05E9\u05E8\u05D8\u05D5\u05D8",{vol:"draw",size:"smooth",paint:"side",area:"spread",arrow:"draw",plant:"grow",man:"walk",car:"drive",sign:"fade",out:"fade",line:"both"}],land:["\u05E0\u05D7\u05D9\u05EA\u05D4",{vol:"drop",size:"spring",paint:"down",area:"drop",arrow:"drop",plant:"drop",man:"walk",car:"drive",sign:"drop",out:"fly",line:"close"}],stack:["\u05E2\u05E8\u05D9\u05DE\u05D4",{vol:"cards",size:"floors",paint:"up",area:"popcorn",arrow:"draw",plant:"popcorn",man:"walk",car:"drive",sign:"popcorn",out:"unstack",line:"close"}],calm:["\u05E8\u05D2\u05D5\u05E2",{vol:"fade",size:"smooth",paint:"fade",area:"fade",arrow:"fade",plant:"fade",man:"stand",car:"stand",sign:"fade",out:"fade",line:"fade"}]};function es(i,t,e,n){let s=(i.schemes[t].vid||{}).fx||{},r=o=>o&&Gs[e][o],a=n!==void 0&&s[e+"/"+n];return r(a)?a:r(s[e])?s[e]:(Bf[(i.video||{}).style]||Bf.build)[1][e]||Object.keys(Gs[e])[0]}var ta=i=>Math.min(1,Math.max(0,i)),Ln=i=>(i=ta(i),i*i*(3-2*i)),Qr=i=>(i=ta(i),i<=0?0:1+2.4*(i-1)**3+1.4*(i-1)**2),Mr=i=>{if(i=ta(i),i<.62)return(i/.62)**2;let t=(i-.62)/.38;return 1-.07*Math.sin(Math.PI*Math.min(1,t*1.5))*(t<.667?1:0)},Sr=i=>{if(i=ta(i),i>=1)return[1,1,0];if(i<.16){let e=.22*Ln(i/.16);return[e*1.15,e*.8,0]}if(i<.6){let e=(i-.16)/.44,n=.22+.78*Ln(e*1.5);return[n*(1-.08*Math.sin(Math.PI*e)),n*(1+.14*Math.sin(Math.PI*e)),4*e*(1-e)]}if(i<.78){let e=Math.sin(Math.PI*(i-.6)/.18);return[1+.13*e,1-.24*e,0]}let t=(i-.78)/.22;return[1-.02*Math.sin(Math.PI*t),1+.04*Math.sin(Math.PI*t),.5*t*(1-t)]},oc="#1f2a33",km="#d2512c",uA="#f1ede7";function zm(i,t,e,n){let s=i.getContext("2d"),r=i.width,a=i.height,o=a/60;s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,r,a),s.setTransform(o,0,0,o,r/2,0),s.lineJoin=s.lineCap="round";let l=(p,_,M=oc,v=1.1)=>{s.beginPath(),p.forEach((b,w)=>w?s.lineTo(...b):s.moveTo(...b)),s.closePath(),_&&(s.fillStyle=_,s.fill()),M&&(s.strokeStyle=M,s.lineWidth=v,s.stroke())},c=(p,_,M)=>[(p-_)*.87,47+(p+_)*.5-M],h=()=>l([c(-17,-17,0),c(17,-17,0),c(17,17,0),c(-17,17,0)],"#e3e7ea",null),u=(p,_,M=0,v=[uA,"#d9d4cd","#c3beb7"],b=oc)=>{_<=.2||p<=.2||(l([c(-p,p,M),c(p,p,M),c(p,p,M+_),c(-p,p,M+_)],v[1],b),l([c(p,p,M),c(p,-p,M),c(p,-p,M+_),c(p,p,M+_)],v[2],b),l([c(-p,-p,M+_),c(p,-p,M+_),c(p,p,M+_),c(-p,p,M+_)],v[0],b))},f=["#e2714f",km,"#a83f21"],d=ta(n),g=Ln(d),y=Qr(d),m=(1-Mr(d))*60;if(h(),t==="vol"||t==="out"){let p=t==="out"?1-d:d,_={sink:"rise",shrink:"pop",fly:"drop",unstack:"cards"}[e]||e;if((_==="rise"||_==="stretch")&&(u(11,26*Ln(p)),_==="stretch"&&p>.1))for(let M of[1,2]){let v=26*Ln(p)*M/3;s.beginPath(),s.moveTo(...c(-11,11,v)),s.lineTo(...c(11,11,v)),s.lineTo(...c(11,-11,v)),s.stroke()}if(_==="floors"){let M=Math.min(4,p*4.6);for(let v=0;v<4;v++){let b=Ln(M-v);b>0&&u(11,6.5*b,v*6.5)}}if(_==="drop"&&u(11,26,t==="out"?Ln(d)*60:m),_==="pop"){let M=t==="out"?Ln(p):y;u(11*M,26*M)}if((_==="slide"||_==="fade")&&(s.globalAlpha=Ln(p),s.translate(_==="slide"?(1-Ln(p))*26:0,0),u(11,26)),_==="popcorn"){let[M,v,b]=Sr(p);u(11*M,26*v,b*13)}if(_==="cards")for(let M=0;M<6;M++){let v=ta((p-M/5*.55)/.45),b=(1-v)**3;v<=0||(s.save(),s.translate((M%2?1:-1)*b*9,0),u(11,4.4,M*4.4+b*30),s.restore())}if(_==="blocks"){let M=(v,b,w)=>{s.save(),s.translate((v-b)*.87,(v+b)*.5),u(5.5,8.7,w),s.restore()};[0,1,2].forEach(v=>[[-5.5,-5.5],[5.5,-5.5],[-5.5,5.5],[5.5,5.5]].forEach(([b,w],x)=>{let S=ta((p-(v*4+x)/11*.7)/.3);S>0&&M(b,w,v*8.7+(1-S)**3*26)}))}if(_==="draw"){let M=[[[-11,11,0],[11,11,0]],[[11,11,0],[11,-11,0]],[[-11,11,0],[-11,11,26]],[[11,11,0],[11,11,26]],[[11,-11,0],[11,-11,26]],[[-11,11,26],[11,11,26]],[[11,11,26],[11,-11,26]],[[-11,11,26],[-11,-11,26]],[[-11,-11,26],[11,-11,26]]],v=Ln(p/.6);if(s.globalAlpha=Ln((p-.5)/.5),u(11,26,0,void 0,null),s.globalAlpha=1,s.strokeStyle=oc,s.lineWidth=1.1,v>0)for(let[b,w]of M)s.beginPath(),s.moveTo(...c(...b)),s.lineTo(...c(...b.map((x,S)=>x+(w[S]-x)*v))),s.stroke()}}else if(t==="size"){let p=e==="spring"?Qr(d):e==="floors"?Math.floor(d*4)/4+Ln(d*4%1)/4:g;u(11,10+18*p)}else if(t==="paint"){u(11,26),s.save(),s.beginPath();let p=20;(e==="up"||e==="scan")&&s.rect(-p,60-52*d,2*p,60),e==="down"&&s.rect(-p,6,2*p,54*d),e==="side"&&s.rect(-p,0,2*p*d,60),e==="center"&&s.rect(-p*d,0,2*p*d,60),e==="fade"&&(s.globalAlpha=g,s.rect(-p,0,2*p,60)),s.clip(),u(11,26,0,f),s.restore(),e==="scan"&&d<1&&(s.globalAlpha=.9,s.shadowColor="#7fd0ff",s.shadowBlur=8,s.fillStyle="#fff",s.fillRect(-11,59-52*d,22,2.4))}else if(t==="line"){u(11,26);let p=[c(11,11,0),c(-11,11,0),c(-11,11,26),c(-11,-11,26),c(11,-11,26),c(11,-11,0),c(11,11,0)],_=(M,v)=>{let b=M.slice(1).reduce((w,x,S)=>w+Math.hypot(x[0]-M[S][0],x[1]-M[S][1]),0)*v;if(!(b<=0)){s.beginPath(),s.moveTo(...M[0]);for(let w=1;w<M.length&&b>0;w++){let x=Math.hypot(M[w][0]-M[w-1][0],M[w][1]-M[w-1][1]),S=Math.min(1,b/x);s.lineTo(M[w-1][0]+(M[w][0]-M[w-1][0])*S,M[w-1][1]+(M[w][1]-M[w-1][1])*S),b-=x}s.stroke()}};if(s.strokeStyle="#111",s.lineWidth=3,e==="close"&&_(p,g),e==="both"&&(_(p.slice(0,4),g),_([...p].reverse().slice(0,4),g)),e==="flash"&&(s.globalAlpha=d>=1?1:.5-.5*Math.cos(d*5*Math.PI),_(p,1)),e==="run"&&d<1){let M=p.slice(1).reduce((v,b,w)=>v+Math.hypot(b[0]-p[w][0],b[1]-p[w][1]),0);s.setLineDash([M*.3,M*3]),s.lineDashOffset=-(g*1.3-.3)*M,_(p,1),s.setLineDash([])}e==="up"&&(s.beginPath(),s.rect(-20,60-56*g,40,60),s.clip(),_(p,1)),e==="fade"&&(s.globalAlpha=g,_(p,1))}else if(t==="focus"){u(9,22);let p=e==="dark"?"#10161c":"#ffffff";s.save(),s.globalAlpha=.75*Math.min(1,g*1.6),s.fillStyle=p,s.beginPath(),s.rect(-40,0,80,60),e==="spot"&&s.arc(0,36,17,0,7,!0),s.fill(),s.restore(),e!=="spot"&&u(9,22,0,f)}else if(t==="explode"){let p=Math.sin(Math.PI*Math.min(1,d*1.05))**.6||0;for(let _=0;_<4;_++)s.save(),e==="drawer"&&s.translate((_%2?1:-1)*p*11,0),u(10,5.4,_*5.4+(e==="lift"?_*p*5:0),_%2?f:void 0),s.restore()}else if(t==="waves"){s.strokeStyle=s.fillStyle="#2f7f9e",s.lineWidth=1.6;let p=(_,M)=>{s.globalAlpha=M,s.beginPath(),s.ellipse(0,42,_,_*.57,0,0,7),s.stroke()};if(e==="radar")for(let _=0;_<3;_++){let M=(d*1.4+_/3)%1;p(M*32,1-M)}else s.globalAlpha=.22,s.beginPath(),s.ellipse(0,42,30*g,17*g,0,0,7),s.fill(),p(30*g,1);s.globalAlpha=1,s.beginPath(),s.arc(0,42,2.4,0,7),s.fill()}else if(t==="sun"){let p=e==="steps"?Math.floor(d*5)/5+Ln(d*5%1*2)/5:d,_=Math.PI*(.12+.76*p),M=Math.cos(_),v=Math.sin(_),b=-M*26/Math.max(.35,v);l([c(-9,9,0),c(9,9,0),c(9,-9,0)].flatMap((w,x)=>x===1?[w]:[w,[w[0]+b*.8,w[1]+3]]).slice(0,5),"rgba(40,50,60,.28)",null),u(9,18),s.strokeStyle="#c9ced3",s.lineWidth=1,s.beginPath(),s.arc(0,42,36,Math.PI*1.1,Math.PI*1.9),s.stroke(),s.fillStyle="#f0a92e",s.beginPath(),s.arc(M*36,42-v*36,4.6,0,7),s.fill()}else if(t==="cam"){let p=1+.8*(e==="steady"?d:g);s.translate(0,34),s.scale(p,p),s.translate(0,-34);for(let[_,M,v]of[[-26,-6,12],[24,-8,9],[0,0,20],[-20,14,8]])s.save(),s.translate(_,M),u(6,v,0,v===20?f:void 0),s.restore()}else if(t==="car"){let p=e==="drive",_=[[-34,22],[34,56],[34,44],[-34,10]].map(([M,v])=>[M,v+4]);l(_,"#c9ced3",null),[[-12,1],[10,-1]].forEach(([M,v],b)=>{let w=e==="pop"||e==="popcorn"||e==="drop"?(d-b*.25)/.7:d,[x,S,A]=e==="popcorn"?Sr(w):e==="pop"?[Qr(w),Qr(w),0]:[1,1,0];if(x<=0||e==="drop"&&w<=0)return;s.save(),e==="fade"&&(s.globalAlpha=Ln(d));let E=M+(p?v*(d-.5)*26:0);s.translate(E,37+E*.5+v*3.4-A*12-(e==="drop"?(1-Mr(w))*60:0)),s.scale(x,S);let T=(R,L,U,z,G,K)=>{let q=(et,ft,wt)=>[(et-ft)*.87,(et+ft)*.5-wt];l([q(R,L+z,0),q(R+U,L+z,0),q(R+U,L+z,G),q(R,L+z,G)].map(et=>[et[0],et[1]-(K[3]||0)]),K[1],null),l([q(R+U,L+z,0),q(R+U,L,0),q(R+U,L,G),q(R+U,L+z,G)].map(et=>[et[0],et[1]-(K[3]||0)]),K[2],null),l([q(R,L,G),q(R+U,L,G),q(R+U,L+z,G),q(R,L+z,G)].map(et=>[et[0],et[1]-(K[3]||0)]),K[0],null)};T(-8,-3,16,6,3.4,b?["#4aa0c0","#2f7f9e","#235f77"]:f),T(-4.5,-2.6,8,5.2,2.8,["#eef1f3","#55606a","#3a444c",3.4]),s.restore()})}else if(t==="sign"&&(e==="type"||e==="count"))if(s.fillStyle=oc,s.font="700 15px Arial,sans-serif",s.textBaseline="middle",e==="count")s.textAlign="center",s.fillText(Math.round(12400*g).toLocaleString("en"),0,34);else{let p="\u05E8\u05D7\u05D5\u05D1",_=Math.ceil(d*p.length);s.direction="rtl",s.textAlign="right",s.fillText(p.slice(0,_),18,34),d<1&&s.fillRect(17-s.measureText(p.slice(0,_)).width,26,1.4,15)}else if(t==="man"){let p=e==="walk";[[-12,1],[2,-1],[13,1]].forEach(([_,M],v)=>{let b=e==="pop"||e==="popcorn"||e==="drop"?(d-v*.2)/.6:d,[w,x,S]=e==="popcorn"?Sr(b):e==="pop"?[Qr(b),Qr(b),0]:[1,1,0];if(w<=0||e==="drop"&&b<=0)return;s.save(),e==="fade"&&(s.globalAlpha=Ln(d)),s.translate(_+(p?M*(d-.5)*13:0),52-v%2*7-S*12-(e==="drop"?(1-Mr(b))*60:0)),s.scale(w*M,x);let A=p?Math.sin(d*19+v)*.55:.08,E=(T,C,R,L)=>{s.lineWidth=L,s.beginPath(),s.moveTo(0,T),s.lineTo(Math.sin(R)*C,T+Math.cos(R)*C),s.stroke()};s.strokeStyle=s.fillStyle=["#2f7f9e",oc,km][v],E(-12,12,A,2.6),E(-12,12,-A,2.6),E(-20,9,-A,1.8),E(-20,9,A,1.8),E(-20,9,0,5),s.beginPath(),s.arc(0,-26,3.3,0,7),s.fill(),s.restore()})}else{let p=t==="plant"?[-11,0,11]:[0];(e==="fade"||e==="slide")&&(s.globalAlpha=g),p.forEach((_,M)=>{let v=t==="plant"&&e!=="fade"&&e!=="grow"?(d-M*.25)/.5:d,b={fade:1,slide:1,drop:1,draw:1,flow:1,grow:Ln(v),spread:Ln(v)}[e]??Qr(v),[w,x,S]=e==="popcorn"?Sr(v):[b,b,0];if(w<=0||e==="drop"&&v<=0)return;s.save();let[A,E]=c(_,-_*.2,0);if(s.translate(A+(e==="slide"?(1-g)*24:0),E-(e==="drop"?(1-Mr(v))*60:0)-S*14),s.scale(w,x),t==="plant"&&(s.strokeStyle="#5d524a",s.lineWidth=1.6,s.beginPath(),s.moveTo(0,0),s.lineTo(0,-9),s.stroke(),s.fillStyle="#5f8f86",s.beginPath(),s.arc(0,-13,5.6,0,7),s.fill()),t==="area"&&l([[-20,0],[-2,-10],[19,0],[1,10]],"#7fb069",null),t==="sign"&&(s.strokeStyle="#2f7f9e",s.lineWidth=1.4,s.beginPath(),s.moveTo(0,0),s.lineTo(0,-16),s.stroke(),s.fillStyle="#2f7f9e",s.beginPath(),s.arc(0,-24,9,0,7),s.fill(),s.fillStyle="#fff",s.beginPath(),s.arc(0,-24,3.4,0,7),s.fill()),t==="arrow"){let T=e==="draw"?Math.max(.05,g):1,C=e==="flow",R=-22+40*T,L=10-20*T;s.strokeStyle=s.fillStyle=km,s.lineWidth=5,s.lineCap="butt",s.beginPath(),s.moveTo(-22,10),s.lineTo(R-5,L+2.5),s.stroke(),C&&(s.strokeStyle="#fff",s.lineWidth=3,s.setLineDash([6,9]),s.lineDashOffset=-d*45,s.beginPath(),s.moveTo(-22,10),s.lineTo(R-5,L+2.5),s.stroke(),s.setLineDash([])),s.save(),s.translate(R,L),s.rotate(-.464),s.beginPath(),s.moveTo(5,0),s.lineTo(-6,-7),s.lineTo(-6,7),s.fill(),s.restore()}s.restore()})}}function Ws(i,t,e){let n=[],s=i,r=0,a=Math.min(...i.map(t)),o=Math.max(...i.map(t));for(;r<e.length&&e[r]<=a;)r++;for(;r<e.length&&e[r]<o&&s.length>1;r++){let l=e[r],c=[],h=[],u=s.length;for(let f=0;f<u;f++){let d=s[f],g=s[(f+1)%u],y=t(d)-l,m=t(g)-l;if((y<=0?c:h).push(d),u===2&&f)break;if(y*m<0){let p=y/(y-m),_=d.map((M,v)=>M+(g[v]-M)*p);c.push(_),h.push(_)}}u===2&&h.length===2&&t(h[0])>t(h[1])&&h.reverse(),c.length>1&&n.push([c,r]),s=h}return s.length>1&&n.push([s,r]),n}function Vm(i,t,e,n,s,r){let a=g=>Math.round(g[0]*200)+","+Math.round(g[1]*200),o=new Map,l=(g,y)=>{let m=a(g);o.has(m)||o.set(m,[]),o.get(m).push(y)};for(let g of i){let y=[],m=g.map(p=>t(p)-e);if(!(m.every(p=>p<=0)||m.every(p=>p>0))){for(let p=0;p<3;p++){let _=m[p],M=m[(p+1)%3];if(_<=0!=M<=0){let v=_/(_-M),b=g[p].map((w,x)=>w+(g[(p+1)%3][x]-w)*v);y.push([n(b),s(b)])}}y.length===2&&a(y[0])!==a(y[1])&&(l(y[0],y[1]),l(y[1],y[0]))}}let c=[];for(let[g,y]of o)for(;y.length;){let m=[],p=g,_=!1;for(let M=0;M<5e3;M++){let v=o.get(p);if(!v||!v.length)break;let b=v.pop(),w=a(b),x=o.get(w),S=x?x.findIndex(A=>a(A)===p):-1;if(S>=0&&x.splice(S,1),m.push(new mt(...b)),p=w,p===g){_=!0;break}}_&&m.length>2&&c.push(m)}let h=g=>Math.abs(Ti.area(g)),u=(g,y)=>{let m=!1;for(let p=0,_=y.length-1;p<y.length;_=p++)y[p].y>g.y!=y[_].y>g.y&&g.x<(y[_].x-y[p].x)*(g.y-y[p].y)/(y[_].y-y[p].y)+y[p].x&&(m=!m);return m},f=c.map(g=>({l:g,a:h(g),holes:[]})).filter(g=>g.a>.01).sort((g,y)=>y.a-g.a).slice(0,300),d=[];f.forEach((g,y)=>{let m=g.l[0].clone().lerp(g.l[1],.5),p=f.slice(0,y).filter(_=>u(m,_.l));if(g.depth=p.length,g.depth%2){let _=p.reverse().find(M=>M.depth%2===0);_&&_.holes.push(g.l)}});for(let g of f)if(g.depth%2===0){let y=[...g.l,...g.holes.flat()],m=[];try{m=Ti.triangulateShape(g.l,g.holes)}catch{}for(let p of m)d.push(p.map(_=>r(y[_].x,y[_].y)))}return d}function Hm(i,t,e,n){let s=new Map,r=new Map;for(let v of t){let b=i.parts[v].edges;for(let w=0;w<b.length;w+=6){let x=b[w+3]-b[w],S=b[w+5]-b[w+2],A=Math.hypot(x,S);if(Math.abs(b[w+4]-b[w+1])>.02||A<1)continue;let E=Math.round(b[w+1]*20)/20,T=Math.round((Math.atan2(S,x)*180/Math.PI%90+90)%90)%90;s.set(E,(s.get(E)||0)+A),r.set(T,(r.get(T)||0)+A)}}let a=[...s.keys()],o=n-e,l=3.2*Math.max(1,Math.ceil(o/3.2/30)),c=[],h=e;for(;n-h>l*1.5;){let v=h+l;if(h=a.filter(w=>w>h+l*.7&&w<h+l*1.5).sort((w,x)=>Math.abs(w-v)-Math.abs(x-v))[0]??v,n-h<1.4)break;c.push(h+.01)}let u=([...r].sort((v,b)=>b[1]-v[1])[0]||[0])[0]*Math.PI/180,f=Math.cos(u),d=Math.sin(u),g=v=>v[0]*f+v[2]*d,y=v=>v[2]*f-v[0]*d,m=[1/0,-1/0,1/0,-1/0];for(let v of t){let b=i.parts[v].edges;for(let w=0;w<b.length;w+=3){let x=[b[w],0,b[w+2]],S=g(x),A=y(x);m[0]=Math.min(m[0],S),m[1]=Math.max(m[1],S),m[2]=Math.min(m[2],A),m[3]=Math.max(m[3],A)}}isFinite(m[0])||m.fill(0);let p=Math.min(6,Math.max(1,Math.round((m[1]-m[0])/9))),_=Math.min(4,Math.max(1,Math.round((m[3]-m[2])/9))),M=(v,b,w)=>Array.from({length:w-1},(x,S)=>v+(b-v)*(S+1)/w+.0137);return{y:c,u:M(m[0],m[1],p),w:M(m[2],m[3],_),U:g,W:y,c:f,s:d,floors:c.length+1,blocks:(c.length+1)*p*_,order:(v,b,w)=>(v*_+w)*p+b}}var So=i=>i[1];function Gm(i,t,e){for(let[n,s]of Ws(t,So,i.y))for(let[r,a]of Ws(n,i.U,i.u))for(let[o,l]of Ws(r,i.W,i.w))e(o,s,i.order(s,a,l))}function qy(i,t,e){let n=(l,c,h)=>[l*i.c-c*i.s,h,l*i.s+c*i.c],s=(l,c)=>{let h=l[1].map((f,d)=>f-l[0][d]),u=l[2].map((f,d)=>f-l[0][d]);return(h[1]*u[2]-h[2]*u[1])*c[0]+(h[2]*u[0]-h[0]*u[2])*c[1]+(h[0]*u[1]-h[1]*u[0])*c[2]<0?[...l].reverse():l},r=[i.c,0,i.s],a=[-i.s,0,i.c],o=l=>l.map(c=>-c);i.y.forEach((l,c)=>{for(let h of Vm(t,So,l,i.U,i.W,(u,f)=>n(u,f,l)))for(let[u,f]of Ws(s(h,[0,1,0]),i.U,i.u))for(let[d,g]of Ws(u,i.W,i.w))e(d,c,i.order(c,f,g))}),i.u.forEach((l,c)=>{for(let h of Vm(t,i.U,l,i.W,So,(u,f)=>n(l,u,f)))for(let[u,f]of[[r,0],[o(r),1]])for(let[d,g]of Ws(s(h,u),So,i.y))for(let[y,m]of Ws(d,i.W,i.w))e(y,g,i.order(g,c+f,m))}),i.w.forEach((l,c)=>{for(let h of Vm(t,i.W,l,i.U,So,(u,f)=>n(u,l,f)))for(let[u,f]of[[a,0],[o(a),1]])for(let[d,g]of Ws(s(h,u),So,i.y))for(let[y,m]of Ws(d,i.U,i.u))e(y,g,i.order(g,m,c+f))})}var Ui=(i,t,e)=>new O(i,t,e),Xs=i=>new Jt(i),kf=Xs("#ffffff"),lc=1024,vi=5,Rn=i=>Math.min(1,Math.max(0,i)),_n=i=>(i=Rn(i),i*i*i*(i*(i*6-15)+10)),qm=i=>{i=Rn(i);let t=1.4;return i<=0?0:1+(t+1)*(i-1)**3+t*(i-1)**2},Ky=i=>(i=Rn(i),i>=1?1:1-Math.cos(i*14)*Math.exp(-5.5*i)*(1-i)),Ym=(i,t)=>{i=Rn(i);let e=Math.min(14,Math.max(2,Math.round(t/3))),n=Math.floor(i*e);return i>=1?1:(n+_n((i*e-n)*1.5))/e},br={out:["\u05DE\u05D4 \u05E9\u05D9\u05D5\u05E8\u05D3",.5],vol:["\u05E0\u05E4\u05D7\u05D9\u05DD",1.7],size:["\u05D2\u05D5\u05D1\u05D4",1.4],paint:["\u05E6\u05D1\u05D9\u05E2\u05D4",1],area:["\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05E0\u05D9\u05DD",.8],arrow:["\u05D7\u05E6\u05D9\u05DD",1.1],plant:["\u05E2\u05E6\u05D9\u05DD",.9],man:["\u05D0\u05E0\u05E9\u05D9\u05DD",1],car:["\u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA",1],sign:["\u05E1\u05D9\u05DE\u05D5\u05E0\u05D9\u05DD \u05D5\u05D8\u05E7\u05E1\u05D8",.7],line:["\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8",1.2],focus:["\u05DE\u05D9\u05E7\u05D5\u05D3",1],explode:["\u05E4\u05D9\u05E8\u05D5\u05E7 \u05DC\u05E7\u05D5\u05DE\u05D5\u05EA",1],waves:["\u05D2\u05DC\u05D9\u05DD",1],sun:["\u05E9\u05DE\u05E9",1],cam:["\u05D6\u05D5\u05DD",1]},Hf={man:[0,1],car:[0,1],waves:[0,1],focus:[.1,.8],explode:[.1,.8],sun:[.05,.9],cam:[0,1]},Yy=["line","focus","explode","waves","sun","cam"],$y=i=>({area:"area",arrow:"arrow",scatter:{tree:"plant",car:"car"}[i.what]||"man"})[i.kind]||"sign",jy=`uniform highp sampler2D anim;uniform float far;uniform vec3 aside;in vec3 aK;bool aOff;float aFade;float aDraw;
vec4 aRow(float i,int r){int k=int(i+.5)*${vi}+r;return texelFetch(anim,ivec2(k%${lc},k/${lc}),0);}
vec3 aMove0(vec3 p,float i){vec4 a=aRow(i,0),b=aRow(i,1);float v=b.y;aOff=aK.z>.5;aFade=1.;aDraw=1.;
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
    aOff=w<=0.||aK.z<-.5;float q=(1.-w)*(1.-w)*(1.-w),h=fract(sin(k*12.9898+e.x)*43758.5453)-.5,t=h*q*(f==8?.9:.5);
    vec2 g=p.xz-e.xy;p.xz=e.xy+vec2(g.x*cos(t)-g.y*sin(t),g.x*sin(t)+g.y*cos(t))+aside.xz*q*h*1.6;p.y+=q*far*.32;}
  else{aDraw=min(1.,v/.6);aFade=clamp((v-.5)*2.,0.,1.);}
  return p;}
vec3 aMove(vec3 p,float i){p=aMove0(p,i);vec4 x=aRow(i,4);if(x.w>0.){vec4 b=aRow(i,1);if(abs(b.x)<.5||b.y>=1.){aOff=aK.z<-.5;float n=max(1.,x.z-1.),e=clamp(x.w*1.6-.6*(1.-aK.x/n),0.,1.);e=e*e*(3.-2.*e);p.y+=x.x*aK.x*e;p.xz+=aside.xz*x.y*(mod(aK.x,2.)<.5?-1.:1.)*e;}}return p;}
`,Zy={rise:0,floors:0,sink:0,drop:1,fly:1,stretch:2,pop:3,shrink:3,slide:4,fade:5,draw:6,popcorn:7,cards:8,unstack:8,blocks:9},hA={up:0,down:1,side:2,center:3,fade:4,scan:5},$m=`uniform float seed;float aGrain(){return fract(seed+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))));}
`,Qy=`attribute vec3 aX;attribute float aZ;varying vec3 vX;varying vec2 vY;
`+jy,t_="vec4 aR=aRow(aX.x,2);float aW=aR.z<.5||aR.z>4.5?aX.y:aR.z<1.5?1.-aX.y:aR.z<2.5?aZ:aZ;vX=vec3(aR.x,aW,aX.z);vY=vec2(aFade,aR.z>4.5?3.:aR.z>3.5?2.:aR.z>2.5?1.:0.);",fA=`float aP=vY.y>.5&&vY.y<1.5?abs(vX.y-.5)*2.:vX.y;float aShow=vX.x>=1.?1.:vX.x<=0.?0.:vY.y>1.5&&vY.y<2.5?vX.x:smoothstep(aP-.004,aP+.004,vX.x*1.01-.005);
`,e_=i=>fA+(i?"float aT=.5;":"float aT=vY.y>1.5&&vY.y<2.5?1.-aGrain():.5;")+`if(vX.z>.5&&aShow<aT||vX.z<-.5&&aShow>=aT||vY.x<1.&&vY.x<=${i?".5":"aGrain()"})discard;
`;function zf(i,t,e,n,s){Object.assign(i.uniforms,t),i.vertexShader=Qy+(e?`attribute vec3 aC;varying vec3 vA;
`:"")+(e&&n?`attribute vec2 aU;attribute vec2 aT;attribute vec3 aF;attribute vec2 aT0;attribute vec3 aF0;varying vec2 vU;varying vec4 vT;varying vec3 vF;varying vec3 vF0;
`:"")+i.vertexShader.replace("#include <begin_vertex>","vec3 transformed=aMove(position,aX.x);"+t_+(e?"vA=aC;":"")+(e&&n?"vU=aU;vT=vec4(aT,aT0);vF=aF;vF0=aF0;":"")).replace("#include <project_vertex>",`#include <project_vertex>
if(aOff)gl_Position=vec4(2.,2.,2.,1.);`),i.fragmentShader=`varying vec3 vX;varying vec2 vY;
`+$m+(e?`varying vec3 vA;
`:"")+(e&&n?`varying vec2 vU;varying vec4 vT;varying vec3 vF;varying vec3 vF0;
`+Lo:"")+i.fragmentShader.replace("void main() {",`void main() {
`+e_(s)),e&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>","{vec3 b=vColor.rgb,a=vA;"+(n?"if(vT.x>-.5)b=mix(b,vF,pattern(floor(vT.x+.5),vU/vT.y));if(vT.z>-.5)a=mix(a,vF0,pattern(floor(vT.z+.5),vU/vT.w));":"")+"diffuseColor.rgb*=mix(a,b,aShow);if(vY.y>2.5&&vX.x>0.&&vX.x<1.&&abs(vX.z)<.5){float d=(vX.y-vX.x)*15.;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.25,1.4,1.5),exp(-d*d)*.95);}}"))}var Wm=(i,t,e)=>(i.onBeforeCompile=t,i.customProgramCacheKey=()=>e,i),dA=`uniform sampler2D mask;uniform vec2 res,mid;uniform vec2 tall;uniform float r,t,how;uniform vec3 color;
void main(){vec2 d=gl_FragCoord.xy-mid;float a=fract(atan(-d.x,-d.y)/6.28318+1.);if(how>.5&&how<1.5)a=min(a,1.-a)*2.;if(how>1.5&&how<2.5)a=(gl_FragCoord.y-tall.x)/(tall.y-tall.x)*.96+.02;if(how<2.5&&a>t)discard;if(how>3.5&&how<4.5&&(a>t*1.3||a<t*1.3-.3))discard;
  float lo=1.,hi=0.;for(int i=0;i<24;i++){float w=float(i)*(i<16?.3927:.7854),q=i<16?r:r*.5;float m=texture2D(mask,(gl_FragCoord.xy+vec2(cos(w),sin(w))*q)/res).r;lo=min(lo,m);hi=max(hi,m);}
  if(hi-lo<.5)discard;gl_FragColor=vec4(color,how>4.5||how>2.5&&how<3.5?min(1.,t):1.);}`;function Vf(i,t){let e=Cm(i),n=new Map,s=r=>i.parts[r].y1>=i.parts[r].y0;for(let r of t){let a=i.parts[r],o=a.alias?[a.key]:Cf(a),l=o.find(c=>e.get(c).parts.every(h=>t.has(h)||!s(h)))||o[o.length-1];n.has(l)||n.set(l,[]),n.get(l).push(r)}return[...n].map(([r,a])=>({k:r,l:a}))}var qs=({id:i,z:t,seed:e,...n})=>JSON.stringify(n),Jy=i=>i.items.filter(t=>!Hn(t,i.hide)).map(t=>t.kind==="scatter"?{...t,seed:qs(t)}:t),n_=(i,t)=>t&&!(i.fillTypes.find(e=>e.id===t)||{}).hide;function i_(i,t){let e=i.m0,n=new Set;for(let s of t.schemes){let r=jr(e,s.paint);e.faces.forEach((a,o)=>{let l=e.parts[a.part];if(n.has(a.part)||l.y1-l.y0<.5)return;let c=i.look(a.part,o,s.paint);(n_(t,c.t)||r[a.part][0]!==1)&&n.add(a.part)})}return n}var pA=i=>{let t=new Map;for(let e of i.schemes)for(let n of new Set(e.items.filter(s=>!Hn(s,e.hide)).map(qs)))t.set(n,(t.get(n)||0)+1);return e=>i.schemes.length>1&&t.get(e)===i.schemes.length};function s_(i,t,e,n){let s=t.schemes[e],r=i.m0,a=t.style,o={arrow:!0,color:"#d2232a",line:!0,order:"seq",...t.video},l=i.bag(),c=t.schemes[e-1],h,u=!e,f=Jy(s);if(u){c={...s,paint:Object.fromEntries(Object.entries(s.paint).map(([p,_])=>[p,n_(t,_.t)?{..._,t:void 0}:_]))};let m=pA(t);h=f.filter(p=>m(qs(p)))}else h=Jy(c);let d=jr(r,c.paint),g=jr(r,s.paint),y=i.emptyBag();i.mount(y),i.style=a;try{let m=new Set,p=new Set,_=i.faceInfo(t,c,m),M=i.faceInfo(t,s,p),v=r.parts.length;u&&r.faces.forEach((D,N)=>{n.has(D.part)&&(_[N]={..._[N],mode:"h"})});let b=new Uint8Array(v),w=new Uint8Array(v),x=new Int8Array(v);r.faces.forEach((D,N)=>{_[N].mode!=="h"&&(b[D.part]=1),M[N].mode!=="h"&&(w[D.part]=1)});let S=new Set,A=new Set,E=new Set;r.parts.forEach((D,N)=>{let k=D.y1-D.y0>.3;k&&!b[N]&&w[N]?(x[N]=1,S.add(N),d[N]=g[N]):k&&b[N]&&!w[N]?(x[N]=-1,A.add(N),g[N]=d[N]):(Math.abs(d[N][0]-g[N][0])>1e-6||Math.abs(d[N][1]-g[N][1])>1e-4)&&E.add(N)});let T=g.some(D=>D[0]!==1||D[1])?Rf(r,g):r;y.m=i.m=T;let C=i.facing()[0],R=i.faceInfo(t,{...s,paint:{},hide:{}},new Set),L=(D,N)=>D.mode===N.mode&&D.top.equals(N.top)&&!D.grad==!N.grad&&JSON.stringify(D.tex||0)===JSON.stringify(N.tex||0),U=new Uint8Array(r.faces.length),z=new Uint8Array(v),G=new Float32Array(U.length).fill(1/0),K=new Float32Array(U.length).fill(-1/0),q=G.slice(),et=K.slice();r.faces.forEach((D,N)=>{let k=x[D.part];k>0?_[N]={...R[N],mode:M[N].mode}:k<0&&(M[N]=_[N]),!L(_[N],M[N])&&(_[N].mode!=="h"||M[N].mode!=="h")&&(U[N]=1)});let ft=new Set;r.faces.forEach((D,N)=>{U[N]&&ft.add(D.part)});for(let D=0;D<T.tris;D++){let N=T.triFace[D];if(U[N])for(let k=D*9;k<D*9+9;k+=3){let Z=T.pos[k]*C.x+T.pos[k+1]*C.y+T.pos[k+2]*C.z,gt=T.pos[k+1];Z<G[N]&&(G[N]=Z),Z>K[N]&&(K[N]=Z),gt<q[N]&&(q[N]=gt),gt>et[N]&&(et[N]=gt)}}r.faces.forEach((D,N)=>{U[N]&&et[N]-q[N]>.3&&(z[D.part]=1)});let wt=D=>D.reduce((N,k)=>[Math.min(N[0],T.parts[k].y0),Math.max(N[1],T.parts[k].y1)],[1/0,-1/0]),Dt=({k:D,l:N})=>{let[k,Z]=wt(N),gt=N.reduce((Ct,Lt)=>T.parts[Lt].y1>T.parts[Ct].y1?Lt:Ct,N[0]);return{k:D,l:N,a:k,b:Z,top:gt}},at=new Map,Mt=D=>at.get(D),It=new Set([...S,...E,...A,...ft]);for(let D=0;D<T.tris;D++){let N=T.faces[T.triFace[D]].part;if(!It.has(N))continue;let k=at.get(N);k||at.set(N,k=[1/0,-1/0,1/0,-1/0]);for(let Z=D*9;Z<D*9+9;Z+=3)k[0]=Math.min(k[0],T.pos[Z]),k[1]=Math.max(k[1],T.pos[Z]),k[2]=Math.min(k[2],T.pos[Z+2]),k[3]=Math.max(k[3],T.pos[Z+2])}let Vt=D=>{let N=Mt(D.top);return N?(N[0]+N[1])/2*C.x+(N[2]+N[3])/2*C.z:0},At=D=>(D.forEach(N=>{N.x=Vt(N)}),D.sort((N,k)=>Math.abs(N.a-k.a)>.5?N.a-k.a:N.x-k.x),D.forEach((N,k)=>{N.turn=D.length>1?k/(D.length-1):0}),D),Wt=At(Vf(r,S).map(Dt)),Be=At(Vf(r,E).map(Dt)),kt=Vf(r,A).map(Dt),se=At(Vf(r,ft).map(Dt)),Ie=D=>o.order==="all"||D.length<2?0:.75*(1-1/D.length),ne=Math.max(1,Math.ceil(v*vi/lc)),le=new Float32Array(lc*ne*4),Le=new hs(le,lc,ne,oi,Dn),Sn=(D,N,...k)=>le.set(k,(D*vi+N)*4),Se=T.parts.map(D=>[D.y0,D.y1]),mn=new Map;se.forEach(D=>{D.side=[1/0,-1/0],D.l.forEach(N=>mn.set(N,D))}),r.faces.forEach((D,N)=>{if(U[N]){let k=mn.get(D.part).side;k[0]=Math.min(k[0],G[N]),k[1]=Math.max(k[1],K[N])}}),T.parts.forEach((D,N)=>{let[k,Z]=g[N],[gt,Ct]=d[N];Sn(N,0,gt/k,Ct-Z*gt/k,D.y0,D.y1),Sn(N,1,x[N],1,D.y0,n.has(N)?1:0),Sn(N,2,1,0,0,0)});for(let D of[...Wt,...kt]){let N=D.l.map(Mt).filter(Boolean),k=[0,1,2,3].map(Z=>Math[Z%2?"max":"min"](...N.map(gt=>gt[Z])));for(let Z of D.l)le[Z*vi*4+2]=D.a,le[Z*vi*4+3]=D.b,Sn(Z,3,(k[0]+k[1])/2,(k[2]+k[3])/2,0,0)}let ke=new Map;for(let D of[...Wt,...kt]){D.cut=Hm(T,D.l,D.a,D.b);for(let N of D.l)ke.set(N,D.cut)}y.open=new Map;for(let{key:D}of(s.vid||{}).explode||[]){let N=r_(T,D);if(!N.length)continue;let[k,Z]=wt(N),gt=Hm(T,N,k,Z);y.open.set(D,{l:N,n:gt.floors});for(let Ct of N)ke.set(Ct,gt);for(let Ct of[...Wt,...kt])Ct.l.every(Lt=>N.includes(Lt))&&(Ct.cut=gt)}let ln=y.cast=[],Qe=(D,N,k)=>D.forEach((Z,gt)=>ln.push({k:N,id:Z.k,name:{group:Z.k,parts:Z.l},turn:Z.turn||0,gap:N==="out"?0:Ie(D),set:k(Z)})),Ae=D=>(N,k)=>{let Z=Zy[k]>7,[gt,Ct,Lt]=k==="popcorn"?Sr(N):Z?[D.cut.floors,N,0]:[0,0,0],ht=k==="floors"?Ym(N,D.b-D.a):k==="drop"?Mr(N):k==="pop"?qm(N):k==="popcorn"||Z?Ct:_n(N);for(let re of D.l)le[(re*vi+3)*4+2]=gt,le[(re*vi+3)*4+3]=Z?D.cut.blocks:Lt*i.unit*12,le[(re*vi+1)*4+1]=N<=0?0:Math.max(1e-4,ht),le[(re*vi+2)*4+1]=Zy[k];Le.needsUpdate=!0};Qe(Wt,"vol",Ae),Qe(kt,"out",D=>(N,k)=>Ae(D)(N,k)),Qe(Be,"size",D=>(N,k)=>{let Z=k==="spring"?Ky(N):k==="floors"?Ym(N,15):_n(N);for(let gt of D.l)le[(gt*vi+1)*4+1]=Z;Le.needsUpdate=!0}),Qe(se,"paint",D=>(N,k)=>{for(let Z of D.l)le[(Z*vi+2)*4]=_n(N),le[(Z*vi+2)*4+2]=hA[k];Le.needsUpdate=!0}),Le.needsUpdate=!0;let X=y.u={anim:{value:Le},seed:{value:0},far:{value:i.unit*95/Math.max(.4,i.facing()[1].y)},aside:{value:C.clone().multiplyScalar(i.unit*16)}};y.onStep=D=>{X.seed.value=D*.61803399%1};let Ne=[..._,...M].some(D=>D.tex&&D.mode!=="h"),ze=Ne&&Rc(T),Ee=[0,0],_t=[0,1].map(()=>({n:0})),Ve=new Uint8Array(U.length);r.faces.forEach((D,N)=>{let k=_[N].mode,Z=M[N].mode;Ve[N]=(k===""||Z===""?1:0)|(k==="x"||Z==="x"?2:0)});let Ht=[],Yt=new Map;for(let D=0;D<T.tris;D++){let N=T.triFace[D],k=Ve[N],Z=T.faces[N].part;if(k&&ke.has(Z)){let gt=D*9,Ct=[0,3,6].map(Lt=>[T.pos[gt+Lt],T.pos[gt+Lt+1],T.pos[gt+Lt+2]]);Yt.has(Z)||Yt.set(Z,[]),Yt.get(Z).push([Ct,N]),Gm(ke.get(Z),Ct,(Lt,ht,re)=>{for(let ce=2;ce<Lt.length;ce++)Ht.push([N,D,[...Lt[0],...Lt[ce-1],...Lt[ce]],ht,re,0])})}else k&1&&_t[0].n++,k&2&&_t[1].n++}for(let[D,N]of Yt){let k=N.filter(gt=>Ve[gt[1]]&1);if(!k.length)continue;let Z=k.reduce((gt,Ct)=>Math.min(...Ct[0].map(Lt=>Lt[1]))>Math.min(...gt[0].map(Lt=>Lt[1]))?Ct:gt)[1];qy(ke.get(D),k.map(gt=>gt[0]),(gt,Ct,Lt)=>{for(let ht=2;ht<gt.length;ht++)Ht.push([Z,-1,[...gt[0],...gt[ht-1],...gt[ht]],Ct,Lt,1])})}for(let[D,,,,,N]of Ht)Ve[D]&1&&_t[0].n++,Ve[D]&2&&!N&&_t[1].n++;_t.forEach(D=>{let N=D.n*3;Object.assign(D,{i:0,position:new Float32Array(N*3),normal:new Float32Array(N*3),color:new Float32Array(N*3),aC:new Float32Array(N*3),aX:new Float32Array(N*3),aK:new Float32Array(N*3),aZ:new Float32Array(N)}),Ne&&Object.assign(D,{aU:new Float32Array(N*2),aT:new Float32Array(N*2).fill(-1),aT0:new Float32Array(N*2).fill(-1),aF:new Float32Array(N*3),aF0:new Float32Array(N*3)})});let F=Ui(),P=Ui(),j=Ui(),dt=new Jt,ct=Xs(a.base).lerp(kf,.3),yt=new Map,Tt=D=>{let N=yt.get(D);return N||yt.set(D,N=Xs(D)),N},it=(D,N,k,Z,gt)=>{dt.copy(D.top),D.grad&&N.y1-N.y0>.3&&dt.lerpColors(ct,D.top,(k-N.y0)/(N.y1-N.y0)),dt.toArray(Z,gt)},rt=(D,N,k,Z,gt,Ct,Lt)=>{let ht=Ve[D];if(!ht)return;let re=T.faces[D],ce=T.parts[re.part],cn=_[D],un=M[D],Te=mn.get(re.part);F.fromArray(k,Z),P.fromArray(k,Z+3).sub(F),j.fromArray(k,Z+6).sub(F),P.cross(j).normalize();for(let gn=0;gn<2;gn++){if(!(ht&1<<gn)||gn&&Lt)continue;let ue=_t[gn],Wi=gn?"x":"",Nn=cn.mode===Wi,Oi=un.mode===Wi,rn=Nn&&Oi?0:Oi?1:-1,xn=Nn?cn:un,ti=Oi?un:cn;for(let Gn=0;Gn<3;Gn++){let We=ue.i*3,Pn=k[Z+Gn*3],I=k[Z+Gn*3+1],W=k[Z+Gn*3+2];ue.aK[We]=gt,ue.aK[We+1]=Ct,ue.aK[We+2]=Lt,ue.position[We]=Pn,ue.position[We+1]=I,ue.position[We+2]=W,P.toArray(ue.normal,We),it(ti,ce,I,ue.color,We),it(xn,ce,I,ue.aC,We);let tt=U[D]?z[re.part]?(I-Te.a)/Math.max(.01,Te.b-Te.a):(Pn*C.x+I*C.y+W*C.z-G[D])/Math.max(.01,K[D]-G[D]):0;if(ue.aX[We]=re.part,U[D]){let J=Te.side;ue.aZ[ue.i]=Rn((Pn*C.x+I*C.y+W*C.z-J[0])/Math.max(.01,J[1]-J[0]))}if(ue.aX[We+1]=Rn(tt),ue.aX[We+2]=rn,Ne&&N>=0&&(xn.tex||ti.tex)){let J=ue.i*2;Pc(ze,re.part,N,Pn,I,W,ce.y0,Ee),ue.aU[J]=Ee[0],ue.aU[J+1]=Ee[1];for(let[Q,bt,Ft]of[[ti,ue.aT,ue.aF],[xn,ue.aT0,ue.aF0]])Q.tex&&(bt[J]=Io(Q.tex.p),bt[J+1]=Q.tex.s,Tt(Q.tex.fg).toArray(Ft,We))}ue.i++}}};for(let D=0;D<T.tris;D++)ke.has(T.faces[T.triFace[D]].part)||rt(T.triFace[D],D,T.pos,D*9,0,0,0);for(let[D,N,k,Z,gt,Ct]of Ht)rt(D,N,k,0,Z,gt,Ct);y.mask=new ps;let St={polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1};_t.forEach((D,N)=>{if(!D.n)return;let k=new Ue;for(let[Lt,ht]of[["position",3],["normal",3],["color",3],["aC",3],["aX",3],["aK",3],["aZ",1],...Ne?[["aU",2],["aT",2],["aT0",2],["aF",3],["aF0",3]]:[]])k.setAttribute(Lt,new Xe(D[Lt],ht));let Z=new Pi({vertexColors:!0,side:He,shadowSide:He,transparent:!!N,opacity:N?.22:1,depthWrite:!N,...St}),gt="film"+(Ne?"tex":""),Ct=new ie(k,Z);if(N)Wm(Z,Lt=>zf(Lt,X,!0,Ne),gt+"x");else{i.shaded(Z,ce=>zf(ce,X,!0,Ne),gt),Ct.customDepthMaterial=Wm(new Xa,ce=>zf(ce,X),"filmdepth");let Lt=new ie(k,Wm(new or({side:He,...St}),ce=>zf(ce,X,!1,!1,!0),"filmnormal"));Lt.frustumCulled=!1,y.solid.add(Lt);let ht=new dn({side:He,uniforms:X,vertexShader:Qy+"varying float vS;void main(){vec3 p=aMove(position,aX.x);"+t_+"vS=aRow(aX.x,2).w;gl_Position=aOff?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec3 vX;varying vec2 vY;varying float vS;"+$m+"void main(){"+e_(!0)+"gl_FragColor=vec4(vS,0.,0.,1.);}"}),re=new ie(k,ht);re.frustumCulled=!1,y.mask.add(re),y.body={on:new Float32Array(v),free:()=>ht.dispose()}}Ct.castShadow=!N,Ct.receiveShadow=!0,Ct.frustumCulled=!1,Ct.renderOrder=N?8:0,y.base.add(Ct)});let Et=[0,1].map(()=>({p:[],a:[],k:[]})),V=Ef(t.cut),st=_o(T,c.hide),pt=_o(T,s.hide);T.parts.forEach((D,N)=>{let k=D.edgeLayers,Z=V[ec(D)],gt=x[N]>0||u&&n.has(N)?"h":i.look(N,null,c.paint).m||"",Ct=i.look(N,null,s.paint).m||"";for(let Lt=0;Lt<D.edges.length;Lt+=6){let ht=k?k[Lt/6]:-1,re=(Te,gn)=>Te!=="h"&&!(k?gn(D,ht):gn(D)),ce=re(gt,st),cn=re(Ct,pt);if(!ce&&!cn)continue;if(Z&&Z.has(D.edgeIds[Lt/6])){y.seenCut.push(D.e0+Lt/6);continue}y.seen.push(D.e0+Lt/6);let un=(Te,gn)=>{let ue=Et[Te==="x"?1:0],Wi=(Oi,rn,xn)=>{ue.p.push(...Oi[0],...Oi[1]),ue.a.push(N,gn),ue.k.push(rn,xn,0)},Nn=[[D.edges[Lt],D.edges[Lt+1],D.edges[Lt+2]],[D.edges[Lt+3],D.edges[Lt+4],D.edges[Lt+5]]];ke.has(N)?Gm(ke.get(N),Nn,Wi):Wi(Nn,0,0)};x[N]?un(x[N]>0?Ct:gt,0):ce&&cn&&gt==="x"==(Ct==="x")?un(Ct,0):(ce&&un(gt,-1),cn&&un(Ct,1))}}),a.edgeW>0&&(Et[0].p.length&&y.shift.push([Xm(i.line(y.base,Et[0].p,a.edge,a.edgeW),Et[0].a,X,Et[0].k),0,a.edgeW]),Et[1].p.length&&Xm(i.line(y.base,Et[1].p,Xs(a.edge).lerp(kf,.45),Math.max(.6,a.edgeW*.7)),Et[1].a,X,Et[1].k));let vt=[];i.seen=y.seen,i.seenCut=y.seenCut,i.shift=y.shift,i.outlineOf(a,ts(T),vt),i.cutScene&&Xm(i.cutScene.children[0],i.goneOf.flatMap(D=>[D,0]),X),i.groundOf(a);let B=h.map(qs),H=[],Y=[];for(let D of f){let N=B.indexOf(qs(D));N<0?Y.push(D):(B[N]=null,H.push(D))}let $=h.filter((D,N)=>B[N]!==null),xt=new Map([...Y.map(D=>[D,1]),...$.map(D=>[D,-1])]);i.buildMarks(t,[...f,...$]);let lt={};for(let D of i.marks.children){let N=D.userData.it,k=xt.get(N),Z=$y(N),gt=Z==="man"||Z==="car";if(!k&&!gt&&Z!=="arrow")continue;let Ct=k<0?"out":$y(N),Lt=lt[Ct]=lt[Ct]||[],ht={k:Ct,id:N.id,name:{it:N},set:MA(i,D,X),stay:!k,same:gt&&qs(N)};Lt.push(ht),ln.push(ht)}y.idle=lt.arrow&&lt.arrow.every(D=>D.stay);for(let D in lt)lt[D].filter(N=>!N.stay).forEach((N,k,Z)=>{N.gap=Z.length>1&&D!=="out"&&!Hf[D]?.6:0,N.turn=Z.length>1?k/(Z.length-1):0});if(y.arrows=[],o.arrow)for(let D of[...Wt,...Be].sort((N,k)=>k.b-k.a-N.b+N.a).slice(0,12)){let N=Mt(D.top),k=D.top,Z=T.parts[k].y1,gt=x[k]>0?D.a:Z*d[k][0]/g[k][0]+d[k][1]-g[k][1]*d[k][0]/g[k][0];if(!N||Math.abs(Z-gt)<1)continue;let Ct=i.unit*9/Math.max(.4,i.facing()[1].y),Lt=Z<gt,ht=Ui(0,Lt?Ct:0,0),re=Ui(0,Lt?0:Ct,0),ce=Xs(o.color),cn={pts:[ht,re],w:i.unit*1.9,heads:1,from:ce,to:ce,flat:i.dir.clone().cross(Ui(0,1,0)).normalize(),lift:0},un=new ri;for(let[Te,gn]of[[{grow:i.unit*.35,from:kf,to:kf},0],[{},1]]){let ue=new ie(vo({...cn,...Te}),new Ei({vertexColors:!0,side:He,transparent:!0,depthTest:!1,depthWrite:!1}));ue.renderOrder=90+gn,ue.frustumCulled=!1,un.add(ue)}un.position.set((N[0]+N[1])/2,0,(N[2]+N[3])/2),i.marks.add(un),y.arrows.push({G:un,id:D.k,k:x[k]>0?"vol":"size",from:gt,to:Z,tall:D.b-D.a,gap:i.unit*.8})}return y.has=Object.keys(br).filter(D=>({out:kt.length||$.length,vol:Wt.length,size:Be.length,paint:se.length,line:0})[D]??lt[D]),y.legend=[{used:m,items:h},{used:p,items:f}],y.before=()=>y.rings.forEach(D=>D.draw()),i.info=M,i.reset(),Object.assign(y,i.bag(),{u:X,cast:ln,arrows:y.arrows,has:y.has,legend:y.legend,before:y.before,onStep:y.onStep,open:y.open,idle:y.idle,subj:n,edge:a.edge,m:T,center:mA(i,T,n)}),Zm(i,t,e,y),y}finally{i.mount(l)}}function Xm(i,t,e,n){i.geometry.setAttribute("aK",new sr(new Float32Array(n||Array.from({length:t.length/2*3},(o,l)=>l%3===2?-1:0)),3)),i.geometry.setAttribute("aL",new sr(new Float32Array(t),2));let s=i.material;Object.assign(s.uniforms,e);let r=s.vertexShader;r=`attribute vec2 aL;varying float vL;
`+jy+r.replace("void main() {",`void main() {
vec3 aS=aMove(instanceStart,aL.x),aE=aMove(instanceEnd,aL.x);bool aNo=aOff||aDraw<=0.;vL=aDraw<1.?1.:aFade;aE=mix(aS,aE,aDraw);if(abs(aL.y)>.5){float w=aRow(aL.x,2).x;aNo=aNo||(aL.y>0.?w<.5:w>=.5);}`).replace("vec4( instanceStart, 1.0 )","vec4( aS, 1.0 )").replace("vec4( instanceEnd, 1.0 )","vec4( aE, 1.0 )");let a=r.lastIndexOf("}");return s.vertexShader=r.slice(0,a)+`if(aNo)gl_Position=vec4(2.,2.,2.,1.);
}`,s.fragmentShader=`varying float vL;
`+$m+s.fragmentShader.replace("void main() {",`void main() {
if(vL<1.&&vL<=aGrain())discard;`),s.needsUpdate=!0,i}var r_=(i,t)=>i.parts.flatMap((e,n)=>e.key===t||!e.alias&&e.key.startsWith(t+"/")?[n]:[]);function mA(i,t,e){let n=[1/0,-1/0,1/0,-1/0];for(let s=0;s<t.tris;s++)if(e.has(t.faces[t.triFace[s]].part))for(let r=0;r<9;r+=3){let[a,o]=i.project(Ui().fromArray(t.pos,s*9+r));n[0]=Math.min(n[0],a),n[1]=Math.max(n[1],a),n[2]=Math.min(n[2],o),n[3]=Math.max(n[3],o)}return n[0]<n[1]?[(n[0]+n[1])/2/i.W,(n[2]+n[3])/2/i.H].map(Rn):[.5,.5]}function Zm(i,t,e,n){let s=[],r=n.m,a=m=>r_(r,m),o=t.schemes[e].vid||{},l=m=>t.schemes[e].items.find(p=>p.id===m&&!Hn(p,t.schemes[e].hide));for(let m=0;m<=e;m++)for(let p of(t.schemes[m].vid||{}).rings||[]){if(m<e&&(p.keep===!1||es(t,m,"line",p.key)==="run"))continue;let _=t.schemes[m].items.find(w=>w.id===p.key),M=_&&(m===e?_:t.schemes[e].items.find(w=>qs(w)===qs(_)));if(_&&!M||M&&Hn(M,t.schemes[e].hide))continue;let v=_?[]:a(p.key);if(!_&&!v.length)continue;let b=s.findIndex(w=>w.id===p.key);b>=0&&s.splice(b,1),s.push({id:p.key,color:p.color,w:p.w||1,parts:v,it:M,still:m<e})}(t.video||{}).line!==!1&&n.subj.size&&e===t.schemes.length-1&&s.push({id:"project",w:1,parts:[...n.subj],label:"\u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05DB\u05D5\u05DC\u05D5"});let c=((o.focus||{}).keys||[]).map(m=>({parts:l(m)?[]:a(m),it:l(m)})).filter(m=>m.it||m.parts.length);c.length&&s.push({id:"focus",veil:o.focus.w||.75,parts:c.flatMap(m=>m.parts),its:c.flatMap(m=>m.it?[m.it]:[])});let h=[o.explode,o.waves,o.sun,o.zoom],u=JSON.stringify([s,h]);if(u===n.ringSign)return;n.ringSign=u,(n.rings||[]).forEach(m=>m.free()),n.rings=s.map(m=>vA(i,n,m));let f=n.rings.find(m=>m.id==="focus"),d=(m,p,_)=>({k:m,id:m,name:{label:p,parts:[]},turn:0,gap:0,set:_}),g=[...f?[{...d("focus","\u05DE\u05D9\u05E7\u05D5\u05D3",f.set),name:{label:"\u05DE\u05D9\u05E7\u05D5\u05D3",parts:f.parts}}]:[],...(o.explode||[]).filter(m=>n.open.has(m.key)).map(m=>({k:"explode",id:m.key,name:{group:m.key,parts:n.open.get(m.key).l},turn:0,gap:0,set:xA(n,m)}))];for(let m of o.waves||[]){let p=yA(i,n,m);n.rings.push(p),g.push({k:"waves",id:m.key,name:{label:"\u05D2\u05DC",pt:m.pt,parts:[]},turn:0,gap:0,set:p.set})}o.sun&&g.push(d("sun","\u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05E9\u05DE\u05E9",()=>{})),o.zoom&&g.push(d("cam","\u05D6\u05D5\u05DD",()=>{}));let y=n.rings.filter(m=>m.line&&!m.still);n.cast=n.cast.filter(m=>!Yy.includes(m.k)).concat(g,y.map((m,p)=>({k:"line",id:m.id,name:{it:m.it,group:m.id,parts:m.parts,label:m.label},turn:y.length>1?p/(y.length-1):0,gap:y.length>1?.5:0,set:m.set}))),n.has=Object.keys(br).filter(m=>Yy.includes(m)?n.cast.some(p=>p.k===m):n.has.includes(m))}var gA=i=>_n(Rn(Math.min(i,1-i)/.28)),xA=(i,t)=>(e,n)=>{let{l:s,n:r}=i.open.get(t.key),a=i.u.anim.value,o=a.image.data,l=t.w||2.4;for(let c of s)o.set([n==="drawer"?l*.12:l,n==="drawer"?l*.22:0,r,e<=0||e>=1?0:Rn(Math.min(e,1-e)/.3)],(c*vi+4)*4);a.needsUpdate=!0};function yA(i,t,e){let n={t:{value:0},secs:{value:0},how:{value:0},color:{value:Xs(e.color)},thick:{value:i.unit*.5/e.w}},s=i.toLocal(e.pt);s.y+=i.unit*.08;let r=i.flat(new dn({uniforms:n,side:He,vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float t,secs,how,thick;uniform vec3 color;
void main() {float d=length(v),a=0.;if(d>1.||t<=0.)discard;if(how<.5){float s=fract(d*3.-secs*.75);a=(1.-smoothstep(.0,.05+thick*3.,min(s,1.-s)))*(1.-d)*1.3+.1*(1.-d);a*=smoothstep(0.,.12,t)*(1.-smoothstep(.88,1.,t));}
else{float r=t;if(d>r)discard;a=.2+.75*smoothstep(r-thick*1.6,r-thick*.8,d);}
gl_FragColor=vec4(color,min(1.,a));}`})),a=new ie(new Ri(2*e.w,2*e.w).rotateX(-Math.PI/2),r);return a.position.copy(s),a.renderOrder=9,a.visible=!1,t.base.add(a),{id:e.key,set(o,l,c){o=Rn(o),a.visible=o>0&&!(l==="radar"&&o>=1),n.how.value=l==="grow"?1:0,n.t.value=l==="grow"?_n(o*1.6):o,n.secs.value=c},draw(){},free(){a.removeFromParent(),a.geometry.dispose(),r.dispose()}}}var _A=`uniform sampler2D mask;uniform vec2 res,mid;uniform float t,how,spot,power;uniform vec3 color;
void main(){float m=texture2D(mask,gl_FragCoord.xy/res).r;if(how>1.5)m=max(m,1.-smoothstep(spot*.9,spot*1.12,length(gl_FragCoord.xy-mid)));float a=t*power*(1.-m);if(a<=0.)discard;gl_FragColor=vec4(color,a);}`;function vA(i,t,{id:e,color:n,w:s,parts:r,it:a,its:o=a?[a]:[],label:l,still:c,veil:h}){let u=t.m,f=new Set(r),d=new Ei({color:"#ffffff",side:He,depthTest:!(a&&a.stand),polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),g=[];for(let v of o){let b=g.length,w=t.marks.children.find(x=>x.userData.it&&x.userData.it.id===v.id);w&&w.traverse(x=>{if(x.isMesh&&!x.isLineSegments2&&!x.isInstancedMesh&&g.length===b){let S=new ie(x.geometry,d);S.matrixAutoUpdate=!1,S.frustumCulled=!1,g.push([S,x])}})}let y={mask:{value:null},res:i.aoU.aoRes,mid:{value:new mt},tall:{value:new mt(0,1)},how:{value:0},r:{value:1},t:{value:0},spot:{value:1},power:{value:h||1},color:{value:n?Xs(n):Xs(t.edge).lerp(Xs("#111418"),.85)}},m=new ie(new Ri(2,2),new dn({vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:h?_A:dA,uniforms:y,transparent:!0,depthTest:!1,depthWrite:!1}));m.frustumCulled=!1,m.renderOrder=h?70:a?60:6,m.visible=!1,t.base.add(m);let p=null,_=null,M=()=>{let v=[1/0,-1/0,1/0,-1/0],b=w=>{let[x,S]=i.project(w);v[0]=Math.min(v[0],x),v[1]=Math.max(v[1],x),v[2]=Math.min(v[2],S),v[3]=Math.max(v[3],S)};for(let[,w]of g){let x=w.geometry.attributes.position;for(let S=0;S<x.count;S++)b(Ui().fromBufferAttribute(x,S).applyMatrix4(w.matrix))}for(let w=0;r.length&&w<u.tris;w++)if(f.has(u.faces[u.triFace[w]].part))for(let x=0;x<9;x+=3)b(Ui().fromArray(u.pos,w*9+x));return v};return{id:e,parts:r,it:a,label:l,still:c,line:!h,set(v,b){if(h){y.t.value=gA(v),m.visible=y.t.value>0,y.how.value=Object.keys(Gs.focus).indexOf(b),y.color.value.set(b==="pale"?"#ffffff":"#0c1116");return}v=Rn(v),m.visible=v>0&&!(b==="run"&&v>=1),y.how.value=Object.keys(Gs.line).indexOf(b),y.t.value=b==="flash"?v>=1?1:.5-.5*Math.cos(v*5*Math.PI):v>=1?2:_n(v)},draw(){if(!m.visible)return;let v=i.pre.width,b=i.pre.height;if(!p||p.width!==v||p.height!==b){p&&p.dispose(),p=new fn(v,b,{minFilter:we,magFilter:we});let w=M(),[x,S,A]=i.view||[0,0,1];_=[w[0]/A+x,w[1]/A+x,w[2]/A+S,w[3]/A+S]}{let[w,x,S]=i.view||[0,0,1],A=[(_[0]-w)*S,(_[1]-w)*S,(_[2]-x)*S,(_[3]-x)*S];y.mid.value.set((A[0]+A[1])/2/i.W*v,(1-(A[2]+A[3])/2/i.H)*b),y.tall.value.set((1-A[3]/i.H)*b,(1-A[2]/i.H)*b),y.spot.value=Math.hypot((A[1]-A[0])/i.W*v,(A[3]-A[2])/i.H*b)/2}if(t.body){let w=t.body.on;w.fill(0);for(let A of r)w[A]=1;let x=t.u.anim.value,S=x.image.data;for(let A=0;A<w.length;A++)S[(A*vi+2)*4+3]=w[A]>0?1:0;x.needsUpdate=!0}for(let[w,x]of g)x.updateWorldMatrix(!0,!1),w.geometry=x.geometry,w.matrix.copy(x.matrixWorld),t.mask.add(w);y.mask.value=p.texture,y.r.value=Math.max(1,b*.0024*s),i.gl.setRenderTarget(p),i.gl.setClearColor(0,1),i.gl.render(t.mask,i.cam);for(let[w]of g)t.mask.remove(w)},free(){p&&p.dispose(),d.dispose(),m.removeFromParent(),m.geometry.dispose(),m.material.dispose()}}}function MA(i,t,e){let{it:n,grow:s,halo:r}=t.userData,a=n.pts.map(T=>i.toLocal(T)),o=n.kind==="pin"||n.stand||a.length<2?a[0]:a.reduce((T,C)=>T.add(C),Ui(0,0,0)).divideScalar(a.length),l=t.children.map(T=>({o:T,a:T.material.opacity,t:T.material.transparent,cast:T.castShadow})),c=new Ot,h=new Ot,u=n.kind==="scatter"&&l.map(({o:T})=>(T.frustumCulled=!1,Array.from({length:T.count},(C,R)=>{let L=new Ot;return T.getMatrixAt(R,L),L}))),f=T=>l.forEach(({o:C},R)=>{u[R].forEach((L,U)=>C.setMatrixAt(U,T(L,C.count>1?U/(C.count-1)*.7:0,C.count>1?.3:1))),C.instanceMatrix.needsUpdate=!0}),d=T=>{let C=s(T),R=new Map;l.forEach(({o:L},U)=>{let z=r&&l.length>2&&!U?"halo":"arrow";R.has(z)||R.set(z,C(z==="halo"?r:{}));let G=L.geometry;L.geometry=R.get(z)||G,L.geometry!==G&&G.dispose()})},g=T=>{T=Math.max(1e-4,T),t.scale.setScalar(T),t.position.copy(o).multiplyScalar(1-T)},y=T=>l.forEach(({o:C,a:R,t:L,cast:U})=>{let z=C.material;z.opacity=R*T,z.transparent!==(L||T<1)&&(z.transparent=L||T<1,z.needsUpdate=!0),C.castShadow=U&&T>.5}),m=u&&l[0].o.userData.walk,p=T=>{let C=Math.sin(T*78.233+1.7)*43758.5453;return C-Math.floor(C)},_=12*i.unit,M=(T,C)=>l.forEach(({o:R})=>{let L=R.material.userData.flow;L&&(L.flow.value=T,L.glow.value=C)}),v=n.kind==="text"&&l.map(T=>T.o.userData.write).find(Boolean),b=v&&/\d[\d,]*(\.\d+)?/.exec(n.text),w=n.text,x=(T,C)=>{T!==w&&(v(T||" ",C&&T!==n.text),w=T)},S=-1,A="",E=-1;return(T,C,R=0,L=!1,U=!1)=>{if(T=Rn(T),!(T===S&&C===A&&R===E)){if(E=R,C!=="flow"&&A==="flow"&&M(0,0),C==="flow"){A!=="flow"&&(t.scale.setScalar(1),t.position.set(0,0,0),y(1)),S=T,A=C,t.visible=T>0,t.visible&&!U&&d(Math.max(.02,_n(T))),M(R*3.2,1);return}if(m&&(C==="walk"||C==="drive"||R>0))return S=T,A="walk",t.visible=T>0,t.scale.setScalar(1),t.position.set(0,0,0),y(1),SA(m,l,u,R,L,n.h,n.what==="car",z=>U?1:_n((T-p(z)*.7)/.3));if(C!==A&&(t.scale.setScalar(1),t.position.set(0,0,0),y(1),s&&d(1),u&&f(z=>z),v&&x(n.text),A=C),S=T,t.visible=T>0,!!t.visible){if(v&&C==="type")return x([...n.text].slice(0,Math.ceil(T*[...n.text].length)).join(""),!0);if(b&&C==="count"){let z=(b[1]||".").length-1,G=(parseFloat(b[0].replace(/,/g,""))*_n(T)).toFixed(z);return x(n.text.replace(b[0],T>=1?b[0]:b[0].includes(",")?(+G).toLocaleString("en",{minimumFractionDigits:z}):G))}if((C==="type"||C==="count")&&(C="pop"),C==="draw")d(Math.max(.02,_n(T)));else if(C==="fade")y(_n(T));else if(C==="slide")y(_n(T)),t.position.copy(e.aside.value).multiplyScalar(1-_n(T));else if(C==="fly")t.position.y=(1-_n(T))*e.far.value;else if(C==="drop")u?f((z,G,K)=>h.multiplyMatrices(c.makeTranslation(0,T-G<=0?e.far.value*3:(1-Mr((T-G)/K))*e.far.value,0),z)):t.position.y=(1-Mr(T))*e.far.value;else if(C==="popcorn")if(u)l.forEach(({o:z},G)=>{u[G].forEach((K,q)=>{let[et,ft,wt]=Sr((T-(u[G].length>1?p(q)*.65:0))/(u[G].length>1?.35:1));z.setMatrixAt(q,new Ot().makeTranslation(0,wt*n.h*1.3,0).multiply(K).multiply(c.makeScale(Math.max(1e-4,et),Math.max(1e-4,ft),Math.max(1e-4,et))))}),z.instanceMatrix.needsUpdate=!0});else{let[z,G,K]=Sr(T);t.scale.set(Math.max(1e-4,z),Math.max(1e-4,G),Math.max(1e-4,z)),t.position.copy(o).multiply(Ui(1-z,1-G,1-z)),t.position.y+=K*_}else u?f((z,G,K)=>{let q=Math.max(1e-4,C==="pop"?qm((T-G)/K):_n(T));return h.multiplyMatrices(z,c.makeScale(q,q,q))}):g(C==="pop"?qm(T):_n(T))}}}}function SA({path:i,at:t,off:e},n,s,r,a,o,l,c){let h=i.getLength(),u=3,f=h+2*u,d=new Ot,g=new Ot,y=new Ot,m=new li,p=Ui(0,1,0),_=Ui(),M=v=>{let b=Math.sin(v*127.1+3.3)*43758.5453;return b-Math.floor(b)};s[0].forEach((v,b)=>{let w=l?b%2?-1:1:M(b)<.5?-1:1,x=l?o*5:o*(.85+.35*M(b+.37)),S=r*x,A=((t[b]+u+w*S)%f+f)%f-u,E=Math.min(h,Math.max(0,A)),T=i.getTangentAt(Math.min(.9999,Math.max(1e-4,E/h))),C=i.getPointAt(E/h).addScaledVector(T,A-E).add(e[b]),R=Rn(Math.min(A+u,h+u-A)/1.2),L=_.setFromMatrixScale(v).x*R*c(b),U=S/(o*.82)*Math.PI*2+M(b+.7)*6.28,z=a&&!l?Math.sin(U)*.5:0;C.y+=a&&!l?Math.abs(Math.cos(U))*.02*o:0,d.compose(C,m.setFromAxisAngle(p,Math.atan2(T.x*w,T.z*w)),_.setScalar(Math.max(1e-4,L))),n.forEach(({o:G},K)=>{let q=!l&&[[1,.48],[-1,.48],0,0,0,[-.8,.8],[.8,.8]][K];q?G.setMatrixAt(b,g.copy(d).multiply(y.makeTranslation(0,q[1],0)).multiply(y.makeRotationX(z*q[0])).multiply(y.makeTranslation(0,-q[1],0))):G.setMatrixAt(b,d)})}),n.forEach(({o:v})=>{v.instanceMatrix.needsUpdate=!0})}function bA(i,t,e,n){let s=0;for(let r=0;r<=t;r++){let a=i.schemes[r],o=a.vid||{},l=r===t?{id:e.id}:a.items.find(u=>u.kind==="scatter"&&qs(u)===e.same&&!Hn(u,a.hide));if(!l){s=0;continue}if(!["walk","drive"].includes(es(i,r,e.k,l.id)))continue;let[c,h]=(o.t||{})[e.k+"/"+l.id]||(o.t||{})[e.k]||[0,1];s+=(o.dur||4)*(r===t?Math.min(h,Math.max(0,n-c)):h)}return s}function bo(i,t={}){let e=i.has.filter(l=>!Hf[l]&&!(l==="arrow"&&i.idle)),n=e.map(l=>br[l][1]),s={},r=0;e.forEach((l,c)=>{s[l]=[r,n[c]],r+=n[c]*(l==="line"?1:.72)});let a=e[e.length-1],o=a?s[a][0]+s[a][1]:1;for(let l in s)s[l]=[.03+s[l][0]/o*.85,s[l][1]/o*.85];for(let l of i.has)s[l]||(s[l]=[...Hf[l]||[0,1]]);for(let l in t.t||{})s[l]&&(s[l]=t.t[l]);return s}var cc=(i,t,e={})=>{let n=(e.t||{})[i.k+"/"+i.id],s=t[i.k];return n||(s?[s[0]+s[1]*i.turn*i.gap,s[1]*(1-i.gap)]:[0,1])};function Gf(i,t,e,n,s){let r=t.schemes[e].vid||{},a=bo(n,r),o=new Map,l=t.schemes.slice(0,e).reduce((u,f)=>u+((f.vid||{}).dur||4),0)+s*(r.dur||4),c=e&&r.trans&&r.trans.k!=="none",h=u=>c&&!Hf[u]&&u!=="line";for(let u of n.cast){let[f,d]=cc(u,a,r),g=Rn((s-f)/d),y=es(t,e,u.k,u.id);if(u.k==="man"||u.k==="car"){let m=y==="walk"||y==="drive";u.set(u.stay||c?1:Rn(g*3),y,bA(t,e,u,s),m&&g>0&&(g<1||f+d>=1),u.stay||c);continue}if(h(u.k)){u.set(u.k==="out"?0:1,y,y==="flow"?l:0,!1,!0),(u.k==="vol"||u.k==="size")&&o.set(u.k+u.id,[1,y]);continue}u.set(u.stay?1:u.k==="out"?1-g:g,y,y==="flow"||u.k==="waves"?l:0,!1,u.stay),(u.k==="vol"||u.k==="size")&&o.set(u.k+u.id,[g,y])}for(let{G:u,k:f,id:d,from:g,to:y,tall:m,gap:p}of n.arrows){let[_,M]=o.get(f+d),v=f==="vol"&&!["rise","floors","stretch"].includes(M)?0:Math.min(1,_*7,(1-_)*7),b=M==="floors"?Ym(_,f==="size"?15:m):M==="spring"?Ky(_):_n(_);u.visible=v>0,v>0&&(u.scale.setScalar(_n(v)),u.position.y=g+(y-g)*b+p)}for(let u of n.rings)u.still&&u.set(1,"close");i.hour=wA(t,e,s,r,a),i.crop(TA(i,t,e,s,a,n)),n.clock=i.hour&&r.sun&&r.sun.clock!==!1?i.hour[2]:null,i.reset()}function wA(i,t,e,n,s){let r=null,a=0;for(let f=0;f<=t;f++){let d=(i.schemes[f].vid||{}).sun;if(d&&(r=d,a=d.b,f===t)){let[g,y]=s.sun,m=Rn((e-g)/y),p=Math.max(1,Math.round(Math.abs(d.b-d.a)));a=d.a+(d.b-d.a)*(es(i,t,"sun","sun")==="steps"?m>=1?1:(Math.floor(m*p)+_n(m*p%1*2.5))/p:m)}}if(!r)return null;let o=32*Math.PI/180,l=({summer:23.44,winter:-23.44}[r.s]||0)*Math.PI/180,c=(a-12)*Math.PI/12,h=Math.sin(o)*Math.sin(l)+Math.cos(o)*Math.cos(l)*Math.cos(c);return[Math.max(.07,Math.asin(h)),Math.atan2(-Math.cos(l)*Math.sin(c),Math.cos(o)*Math.sin(l)-Math.sin(o)*Math.cos(l)*Math.cos(c)),a]}function TA(i,t,e,n,s,r){let a=1,o=[.5,.5];for(let l=0;l<=e;l++){let c=(t.schemes[l].vid||{}).zoom;if(!c)continue;let h=c.at==="mid"?[.5,.5]:r.center,u=1;if(l===e){let[f,d]=s.cam;u=Rn((n-f)/d),es(t,e,"cam","cam")!=="steady"&&(u=_n(u))}a===1&&(o=h),o=o.map((f,d)=>f+(h[d]-f)*u),a=a*(c.to/a)**u}return a<1.001?null:[Rn(o[0]-.5/a)*i.W,Rn(o[1]-.5/a)*i.H,a].map((l,c)=>c<2?Math.min(l,(c?i.H:i.W)*(1-1/a)):l)}function a_(i,t){t.rings.forEach(e=>e.free()),t.body&&t.body.free(),t.u.anim.value.dispose(),t.base.traverse(e=>{e.customDepthMaterial&&e.customDepthMaterial.dispose()}),i.drop(t)}var AA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12-7.500z"/></svg>',EA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/></svg>',CA={out:"#8a939a",vol:"#d2512c",size:"#a8553a",paint:"#e0a24f",area:"#7fb069",arrow:"#2f7f9e",plant:"#5f8f86",man:"#3f6f8f",car:"#55606a",focus:"#5a6b78",explode:"#b3563a",waves:"#2f7f9e",sun:"#d99a2b",cam:"#6b7d5a",sign:"#7b6a9b",line:"#1f2a33"},o_=i=>{let t=Math.floor(i+1e-6);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},wr=i=>(Math.round(i*10)/10).toString();function l_(i){let{el:t,row:e,range:n,seg:s,check:r,swatch:a,change:o,busy:l,note:c}=i,h=B=>document.querySelector(B),u=!1,f=[],d=[],g="",y=0,m=!1,p=0,_=0,M=12,v=0,b=null,w=null,x=-1,S=null,A={k:""},E=null,T=0,C=new Set,R=matchMedia("(prefers-reduced-motion: reduce)").matches,L='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',U=()=>i.state(),z=()=>i.renderer(),G=()=>({arrow:!0,color:"#d2232a",line:!0,order:"seq",...U().video}),K=B=>(U().schemes[B].vid||{}).dur||4,q=()=>U().schemes.reduce((B,H,Y)=>B+K(Y),0),et=B=>U().schemes.slice(0,B).reduce((H,Y,$)=>H+K($),0),ft=B=>{let H=U().schemes.length,Y=0;for(;Y<H-1&&B>=et(Y+1)-1e-6;)Y++;return[Y,Math.min(1,(B-et(Y))/K(Y))]},wt=()=>JSON.stringify([U().schemes.map(B=>[B.paint,B.items,B.hide,((B.vid||{}).explode||[]).map(H=>H.key)]),U().style,U().fillTypes,U().arrowTypes,U().cut,U().icons.length,{...G(),style:0,line:0}]),Dt=B=>U().schemes[B].vid||(U().schemes[B].vid={});function at(){w&&z()&&z().mount(w),f.forEach(B=>a_(z(),B)),f=[],x=-1,Mt.clear(),z()&&(z().hour=null,z().crop(null))}let Mt=new Map,It=t("canvas",{id:"cover"});h("#gl").after(It);let Vt=B=>{let H=B&&Dt(B).trans;return H&&H.k!=="none"?{len:1,...H}:null};function At(B){if(Mt.has(B))return Mt.get(B);let H=z(),Y=t("canvas",{width:H.cv.width,height:H.cv.height});H.mount(f[B]),Gf(H,U(),B,f[B],1-1e-6);for(let $=0;$<Math.min(24,H.samples);$++)H.step(!0);return H.present(),Y.getContext("2d").drawImage(H.cv,0,0),Mt.set(B,Y),H.mount(f[x]),Y}function Wt(B,H){let Y=Vt(B),$=Y?H*K(B)/Y.len:1,xt=z().cv.width,lt=z().cv.height,D=f[B].clock,N=$<1&&At(B-1);(It.width!==xt||It.height!==lt)&&(It.width=xt,It.height=lt);let k=It.getContext("2d");if(k.clearRect(0,0,xt,lt),N){let Z=$*$*(3-2*$);if(k.save(),Y.k==="dissolve"&&(k.globalAlpha=1-Z,k.drawImage(N,0,0)),Y.k==="wipe"){let gt=xt*(1-Z);k.beginPath(),k.rect(0,0,gt,lt),k.clip(),k.drawImage(N,0,0),k.fillStyle="#ffffff",k.fillRect(gt-xt*.004,0,xt*.004,lt)}Y.k==="blur"&&(k.globalAlpha=1-Z,k.filter=`blur(${Math.round(xt*.02*Z)}px)`,k.drawImage(N,0,0)),Y.k==="white"&&($<.5&&k.drawImage(N,0,0),k.globalAlpha=1-Math.abs($*2-1),k.fillStyle="#ffffff",k.fillRect(0,0,xt,lt)),k.restore()}if(D!=null){let Z=Math.round(D*12)*5,gt=lt/700;k.save(),k.font=`700 ${26*gt}px "Segoe UI",Arial,sans-serif`,k.textAlign="center",k.textBaseline="middle",k.fillStyle="#ffffffe0",k.fillRect(xt-118*gt,20*gt,98*gt,42*gt),k.fillStyle="#1f2a33",k.fillText(`${Math.floor(Z/60)}:${String(Z%60).padStart(2,"0")}`,xt-69*gt,42*gt),k.restore()}}function Be(){at();let B=z(),H=i_(B,U());f=U().schemes.map((Y,$)=>s_(B,U(),$,H)),d=f.map((Y,$)=>{B.mount(Y),Gf(B,U(),$,Y,1);for(let k=0;k<6;k++)B.step(!0);B.present();let xt=t("canvas",{width:300,height:170}),lt=B.cv.width,D=B.cv.height,N=Math.min(lt/300,D/170)*.8;return xt.getContext("2d").drawImage(B.cv,(lt-300*N)/2,(D-170*N)/2,300*N,170*N,0,0,300,170),xt}),x=-1,g=wt()}function kt(B,H){y=Math.max(0,Math.min(q(),B)),H||le(),se(),Se()}function se(){let[B,H]=ft(y),Y=z();if(B!==x){Y.mount(f[B]),Ae&&Y.setPick();let $=x<0;x=B,$||(mn(),Et())}H<1&&Vt(B)&&H*K(B)<Vt(B).len&&At(B-1),Gf(Y,U(),B,f[B],H),Wt(B,H),Sn()}let Ie=(B,H,Y)=>{y=et(B)+H*K(B),ne(et(B)+Math.min(1,Y)*K(B))};function ne(B=q()){E=null,Qe(),y>=B-.01&&(y=0),p=B,m=!0,_=0,v=0,M=Math.min(12,z().samples),Se()}function le(){m&&(m=!1,Se(),Qe())}function Le(B){let H=z();if(!f.length)return;if(m||Tt(B),!m){do H.step();while(H.n%3&&H.n<H.max);return}let Y=_?Math.min(1,(B-_)/1e3):0;_=B,v=v*.8+(Y>.045?.2:0),v>.6&&M>3&&(M=Math.max(3,Math.floor(M/2/3)*3),v=0),y=Math.min(p,y+Y),se();for(let $=0;$<M;$++)H.step($<M-1);Se(),y>=p&&(p<q()&&(y=p-.001),le(),Se())}function Sn(){if(x<0)return;let B=f[x],[,H]=ft(y),Y=bo(B,U().schemes[x].vid),$=["paint","area","arrow","vol"].find(lt=>Y[lt]),xt=!$||H>=Y[$][0]+Y[$][1]/2;i.legend(B.legend[xt?1:0])}function Se(){if(!S)return;let[B,H]=ft(y);S.play.innerHTML=m?EA:AA,S.play.setAttribute("aria-label",m?"\u05E2\u05E6\u05D9\u05E8\u05D4":"\u05E0\u05D9\u05D2\u05D5\u05DF"),S.time.textContent=o_(y),S.all.textContent=`\u05DE\u05EA\u05D5\u05DA ${o_(q())}`,S.scrub.max=q(),(document.activeElement!==S.scrub||m)&&(S.scrub.value=y),S.cards.querySelectorAll(".step").forEach((Y,$)=>{Y.setAttribute("aria-pressed",$===B),Y.style.setProperty("--p",$<B?1:$===B?H:0)}),S.rows.style.setProperty("--p",H)}function mn(){let B=ft(y)[0],H=f[B],Y=U().schemes;if(!S||!H)return;S.cards.replaceChildren(...Y.map((k,Z)=>t("button",{className:"step",onclick:()=>{kt(et(Z))}},d[Z],t("span",{},t("b",{textContent:`${Z+1}. ${k.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD"}`}),t("small",{textContent:`${wr(K(Z))} \u05E9\u05E0'`}))))),H.has.includes(A.k)?A.id!==void 0&&!H.cast.some(k=>k.k===A.k&&k.id===A.id)&&(A={k:A.k}):A={k:H.has[0]||""};let $=bo(H,Y[B].vid),xt=S.rows.scrollTop,lt=k=>H.cast.filter(Z=>Z.k===k),D=(k,Z)=>{let gt=Z?`${k}/${Z.id}`:k,Ct=()=>Z?cc(Z,$,Y[B].vid):$[k],Lt=Z?ke(Z,lt(k).indexOf(Z)):br[k][0],ht=Z?[]:lt(k),re=ht.length>0,ce=es(U(),B,k,Z&&Z.id),cn=ht.some(rn=>es(U(),B,k,rn.id)!==ce),un=A.k===k&&A.id===(Z?Z.id:void 0),Te=t("i",{tabIndex:0,"data-bar":gt,role:"slider","aria-label":`\u05EA\u05D6\u05DE\u05D5\u05DF: ${Lt}`}),gn=()=>{let[rn,xn]=Ct();Te.style.insetInlineStart=rn*100+"%",Te.style.width=xn*100+"%",Te.setAttribute("aria-valuemin",0),Te.setAttribute("aria-valuemax",wr(K(B))),Te.setAttribute("aria-valuenow",wr(rn*K(B))),Te.setAttribute("aria-valuetext",`\u05DE\u05EA\u05D7\u05D9\u05DC \u05D1-${wr(rn*K(B))}, \u05E0\u05DE\u05E9\u05DA ${wr(xn*K(B))} \u05E9\u05E0\u05D9\u05D5\u05EA`)};gn(),Te.style.background=CA[k],Z&&(Te.style.opacity=.75),N.push(gn);let ue=(rn,xn)=>{let ti=Math.max(.04,Math.min(1,xn)),Gn=Math.max(0,Math.min(1-ti,rn)),We=[Gn,ti].map(Pn=>Math.round(Pn*1e4)/1e4);Z||($[k]=We),Dt(B).t={...Dt(B).t,[gt]:We},N.forEach(Pn=>Pn()),se()};Te.onpointerdown=rn=>{let xn=Te.getBoundingClientRect(),ti=Te.parentElement.getBoundingClientRect().width,Gn=rn.clientX,[We,Pn]=Ct(),I=xn.width<30?6:9,W=xn.right-Gn<I?"from":Gn-xn.left<I?"to":"all",tt=!1;le(),Te.setPointerCapture(rn.pointerId),Te.onpointermove=J=>{let Q=(Gn-J.clientX)/ti;if(!(!tt&&Math.abs(Q*ti)<2))if(tt||(i.snap(),tt=!0),W==="all")ue(We+Q,Pn);else if(W==="to")ue(We,Math.min(1-We,Pn+Q));else{let bt=Math.max(0,Math.min(We+Pn-.04,We+Q));ue(bt,We+Pn-bt)}},Te.onpointerup=Te.onpointercancel=()=>{Te.onpointermove=null,tt?(i.after("film"),Et()):ln(k,Z&&Z.id)}},Te.onkeydown=rn=>{let xn={ArrowLeft:.02,ArrowRight:-.02}[rn.key];if(!xn)return;rn.preventDefault(),rn.stopPropagation(),i.snap();let[ti,Gn]=Ct();rn.shiftKey?ue(ti,Math.min(1-ti,Gn+xn)):ue(ti+xn,Gn),i.after("film");let We=[...S.rows.querySelectorAll("[data-bar]")].find(Pn=>Pn.dataset.bar===gt);We&&We.focus()};let Wi=()=>ln(k,Z&&Z.id),Nn=C.has(k),Oi=t("div",{className:"track"+(Z?" sub":"")+(un?" on":"")},re?t("button",{className:"caret",innerHTML:L,"aria-expanded":Nn,"aria-label":`${Nn?"\u05E1\u05D2\u05D9\u05E8\u05EA":"\u05E4\u05EA\u05D9\u05D7\u05EA"} ${Lt}`,onclick:()=>{Nn?C.delete(k):C.add(k),mn()}}):t("span"),t("button",{className:"nm",textContent:Lt+(ht.length>1?` (${ht.length})`:""),title:Lt,"aria-pressed":un,onclick:Wi}),t("button",{className:"fx",textContent:cn?"\u05DB\u05DE\u05D4 \u05D0\u05E4\u05E7\u05D8\u05D9\u05DD":Gs[k][ce],onclick:Wi}),t("div",{},Te));return Oi.onpointerenter=()=>{E={k,id:Z&&Z.id},Qe()},Oi.onpointerleave=()=>{E=null,Qe()},[Oi,...re&&Nn?ht.slice(0,60).flatMap(rn=>D(k,rn)):[],...re&&Nn&&ht.length>60?[t("p",{className:"dim",textContent:`\u05D5\u05E2\u05D5\u05D3 ${ht.length-60}. \u05D4\u05DD \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05D0\u05EA \u05D4\u05D0\u05E4\u05E7\u05D8 \u05E9\u05DC \u05D4\u05E9\u05DB\u05D1\u05D4`})]:[]]},N=[];S.rows.replaceChildren(...H.has.flatMap(k=>D(k)),...H.has.length?[]:[t("p",{className:"dim",textContent:B?"\u05D0\u05D9\u05DF \u05D4\u05D1\u05D3\u05DC \u05D1\u05D9\u05DF \u05D4\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4 \u05DC\u05DE\u05D1\u05D8 \u05E9\u05DC\u05E4\u05E0\u05D9\u05D5, \u05D5\u05DC\u05DB\u05DF \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05D6\u05D6.":"\u05D0\u05D9\u05DF \u05DE\u05D4 \u05DC\u05D4\u05E0\u05E4\u05D9\u05E9 \u05DB\u05D0\u05DF: \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05E0\u05E6\u05D1\u05E2 \u05D0\u05E3 \u05D2\u05D5\u05E3 \u05D5\u05DC\u05D0 \u05E0\u05D5\u05E1\u05E4\u05D5 \u05E1\u05D9\u05DE\u05D5\u05E0\u05D9\u05DD."})]),S.rows.scrollTop=xt,Qe(),Se()}let ke=(B,H)=>B.name.label||B.name.it?B.name.label||i.itemName(B.name.it)||"\u05E1\u05D9\u05DE\u05D5\u05DF":i.model().names[B.name.group]||`${B.k==="paint"?"\u05D2\u05D5\u05E3":"\u05E0\u05E4\u05D7"} ${H+1}`;function ln(B,H){le(),A=H===void 0?{k:B}:{k:B,id:H},mn(),Et()}function Qe(){let B=h("#over");if(!u||x<0)return;B.replaceChildren();let H=X?{aim:X}:E||(A.id!==void 0?A:null),Y=z(),$=f[x];if(!H||m||!Y.cam)return;let xt=(k,Z)=>{let gt=document.createElementNS("http://www.w3.org/2000/svg",k);for(let Ct in Z)gt.setAttribute(Ct,Z[Ct]);return B.append(gt),gt};if(H.aim&&H.aim.pt)return;let lt=H.aim?[{name:H.aim.it?{it:H.aim.it}:{parts:[...new Set(H.aim.tris.map(k=>Y.m.faces[Y.m.triFace[k]].part))]}}]:$.cast.filter(k=>k.k===H.k&&(H.id===void 0||k.id===H.id)),D=new Set(lt.flatMap(k=>k.name.parts||[])),N=Y.m;if(D.size){let k=[];for(let Z=0;Z<N.tris;Z++)D.has(N.faces[N.triFace[Z]].part)&&k.push(Z);xt("filter",{id:"ring",x:0,y:0,width:Y.W,height:Y.H,filterUnits:"userSpaceOnUse","color-interpolation-filters":"sRGB"}).innerHTML='<feComponentTransfer in="SourceAlpha" result="a"><feFuncA type="linear" slope="8"/></feComponentTransfer><feMorphology in="a" operator="dilate" radius="2.5" result="b"/><feFlood flood-color="#0b84c4"/><feComposite operator="in" in2="b"/><feComposite operator="out" in2="a"/>',xt("path",{d:Y.unitPath({tris:k}),class:"unit",filter:"url(#ring)"})}for(let k of lt)if(k.name.pt){let[Z,gt]=Y.project(Y.toLocal(k.name.pt));xt("circle",{cx:Z,cy:gt,r:6,class:"dot"})}for(let k of lt)if(k.name.it){let Z=k.name.it.pts.map(gt=>Y.project(Y.toLocal(gt)));Z.length>1&&xt("polyline",{points:Z.map(gt=>gt.join()).join(" "),class:"guide"}),Z.forEach(([gt,Ct])=>xt("circle",{cx:gt,cy:Ct,r:5,class:"dot"}))}}let Ae="",X=null,Ne=null,ze=B=>Dt(B).rings||[],Ee=(B,H)=>{let Y=ft(y)[0],$=f[Y],xt=$.cast.find(lt=>lt.k===B&&lt.id===H);if(C.add(B),ln(B,H),xt){let[lt,D]=cc(xt,bo($,Dt(Y)),Dt(Y));Ie(Y,Math.max(0,lt-.01),lt+D)}};function _t(B,H){let Y=ft(y)[0];o(()=>{let $=ze(Y).filter(xt=>xt.key!==H);Dt(Y).rings=$.some(xt=>xt.key===B)?$:[...$,{key:B,color:"#111418",w:1.6}]},"film"),Ee("line",B)}function Ve(B,H,Y,$){if(B==="line")return _t(H,Y);let xt=ft(y)[0],lt=Dt(xt);o(()=>{if(B==="focus"){let D=((lt.focus||{}).keys||[]).filter(N=>N!==Y);lt.focus={w:.75,...lt.focus,keys:D.includes(H)?D:[...D,H]}}if(B==="explode"){let D=(lt.explode||[]).filter(N=>N.key!==Y&&N.key!==H&&!N.key.startsWith(H+"/")&&!H.startsWith(N.key+"/"));lt.explode=[...D,{key:H,w:2.4}]}B==="waves"&&(lt.waves=[...lt.waves||[],{key:H,pt:$,color:"#2f7f9e",w:Math.max(5,Math.round(z().unit*14))}]),B==="sun"&&(lt.sun={a:8,b:17,s:"equal"}),B==="cam"&&(lt.zoom={to:1.5})},"film"),Ee(B,B==="focus"||B==="sun"||B==="cam"?B:H)}function Ht(B){if(Ae==="waves"){let Ct=z(),Lt=h("#frame").getBoundingClientRect(),ht=B.clientX-Lt.left,re=B.clientY-Lt.top,ce=Ct.hit(ht,re);return ce?[{key:Math.random().toString(36).slice(2,9),pt:Ct.toModel(ce.point)}]:[]}let H=z(),Y=h("#frame").getBoundingClientRect(),$=B.clientX-Y.left,xt=B.clientY-Y.top,lt=H.m,D=H.hit($,xt);if(D&&H.m.parts[D.part].y1-H.m.parts[D.part].y0>.5){let Ct=lt.parts[D.part];if(Ct.alias)return[Of(lt,D.part)].map(ht=>({key:ht.k,tris:ht.tris}));let Lt=[rc(lt,D)];for(let ht=Ct.key.indexOf("/",Lt[0].k.length+1);Lt[Lt.length-1].k!==Ct.key&&(Lt.push(ac(lt,ht<0?Ct.key:Ct.key.slice(0,ht))),!(ht<0));ht=Ct.key.indexOf("/",ht+1));return Lt.map(ht=>({key:ht.k,tris:ht.tris}))}let k=f[x].marks.children.filter(Ct=>Ct.visible&&Ct.userData.it&&["area","shape","arrow"].includes(Ct.userData.it.kind)&&U().schemes[x].items.includes(Ct.userData.it)),Z=H.aim($,xt),gt=k.reverse().find(Ct=>Ct.children.some(Lt=>Lt.isMesh&&!Lt.isLineSegments2&&Z.intersectObject(Lt,!1).length));return gt&&Ae!=="explode"?[{key:gt.userData.it.id,it:gt.userData.it}]:[]}let Yt=B=>{let H=Ne?B.findIndex(Y=>Y.key===Ne):-1;return B[(H+1)%B.length]};function F(B){Ae=B,X=Ne=null,document.body.classList.toggle("aiming",!!B),B&&(le(),z().setPick(),kt(et(ft(y)[0])+K(ft(y)[0])-.001)),Et(),Qe()}h("#frame").addEventListener("pointermove",B=>{!u||!Ae||m||(X=Ht(B)[0]||null,Qe())}),h("#frame").addEventListener("pointerdown",B=>{if(!u||!Ae||B.button)return;if(B.preventDefault(),B.stopPropagation(),m){le();return}let H=Ht(B);if(!H.length)return;let Y=Yt(H),$=Ne&&H.some(xt=>xt.key===Ne)&&H.length>1?Ne:null;X=null,Ve(Ae,Y.key,$,Y.pt),Ae==="waves"?F(""):Ne=Y.key},!0);let P={line:"\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8",focus:"\u05DE\u05D9\u05E7\u05D5\u05D3",explode:"\u05E4\u05D9\u05E8\u05D5\u05E7 \u05DC\u05E7\u05D5\u05DE\u05D5\u05EA",waves:"\u05D2\u05DC\u05D9\u05DD \u05DE\u05E0\u05E7\u05D5\u05D3\u05D4",sun:"\u05DE\u05E1\u05DC\u05D5\u05DC \u05E9\u05DE\u05E9",cam:"\u05D6\u05D5\u05DD"},j={line:"\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4 \u05E2\u05DC \u05E0\u05E4\u05D7 \u05D0\u05D5 \u05E6\u05D5\u05E8\u05D4",focus:"\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05DE\u05D4 \u05E9\u05D9\u05D9\u05E9\u05D0\u05E8 \u05D1\u05D5\u05DC\u05D8. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D1\u05D7\u05D5\u05E8 \u05DB\u05DE\u05D4",explode:"\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D4\u05E0\u05E4\u05D7 \u05E9\u05D9\u05D9\u05E4\u05EA\u05D7 \u05DC\u05E7\u05D5\u05DE\u05D5\u05EA",waves:"\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05E9\u05DE\u05DE\u05E0\u05D4 \u05D4\u05D2\u05DC\u05D9\u05DD \u05DE\u05EA\u05E4\u05E9\u05D8\u05D9\u05DD"};function dt(){let B=ft(y)[0],H=Dt(B),{k:Y,id:$}=A,xt=G(),lt=ht=>`${Math.floor(ht)}:${ht%1?"30":"00"}`,D=ht=>{if(Ae)return F(Ae===ht?"":ht);ht==="sun"||ht==="cam"?H[ht==="cam"?"zoom":ht]?ln(ht,ht):Ve(ht):F(ht)},N={line:"rings",explode:"explode",waves:"waves"}[Y],k=$!==void 0&&(N?(H[N]||[]).find(ht=>ht.key===$):{focus:H.focus,sun:H.sun,cam:H.zoom}[Y]),Z=(ht,re)=>{k[ht]=re,i.after("film",!0)},gt=(ht,re)=>o(()=>{(N?H[N].find(ce=>ce.key===$):H[Y==="cam"?"zoom":Y])[ht]=re},"film"),Ct=()=>{Ne=null,o(()=>{N?H[N]=H[N].filter(ht=>ht.key!==$):delete H[Y==="cam"?"zoom":Y];for(let ht of["fx","t"])if(H[ht])for(let re of[`${Y}/${$}`,...N&&(H[N]||[]).length?[]:[Y]])delete H[ht][re]},"film")};return[...k?[t("p",{className:"which",textContent:P[Y]}),...{line:()=>[t("div",{className:"paint"},a("line","\u05E6\u05D1\u05E2 \u05D4\u05E7\u05D5",k.color,ht=>Z("color",ht))),e("\u05E2\u05D5\u05D1\u05D9",n(k.w,.6,5,.2,ht=>Z("w",ht))),r("\u05E0\u05E9\u05D0\u05E8 \u05D2\u05DD \u05D1\u05E9\u05DC\u05D1\u05D9\u05DD \u05D4\u05D1\u05D0\u05D9\u05DD",k.keep!==!1,ht=>gt("keep",ht))],focus:()=>[e("\u05E2\u05D5\u05E6\u05DE\u05D4",n(k.w,.2,1,.05,ht=>Z("w",ht)))],explode:()=>[e("\u05DE\u05E8\u05D5\u05D5\u05D7",n(k.w,.5,8,.1,ht=>Z("w",ht)))],waves:()=>[t("div",{className:"paint"},a("line","\u05E6\u05D1\u05E2 \u05D4\u05D2\u05DC\u05D9\u05DD",k.color,ht=>Z("color",ht))),e("\u05E8\u05D3\u05D9\u05D5\u05E1",n(k.w,5,Math.max(200,Math.round(z().unit*60)),5,ht=>{Z("w",ht),h("#far").textContent=`${ht} \u05DE'`})),t("p",{id:"far",className:"dim",textContent:`${k.w} \u05DE'`})],sun:()=>[e("\u05DE\u05E9\u05E2\u05D4",n(k.a,5,19,.5,ht=>{Z("a",ht),h("#hours").textContent=`${lt(k.a)} \u05E2\u05D3 ${lt(k.b)}`})),e("\u05E2\u05D3 \u05E9\u05E2\u05D4",n(k.b,5,19,.5,ht=>{Z("b",ht),h("#hours").textContent=`${lt(k.a)} \u05E2\u05D3 ${lt(k.b)}`})),t("p",{id:"hours",className:"dim",textContent:`${lt(k.a)} \u05E2\u05D3 ${lt(k.b)}`}),s({summer:"\u05E7\u05D9\u05E5",equal:"\u05D0\u05D1\u05D9\u05D1 \u05D5\u05E1\u05EA\u05D9\u05D5",winter:"\u05D7\u05D5\u05E8\u05E3"},k.s,ht=>gt("s",ht)),r("\u05DC\u05D4\u05E6\u05D9\u05D2 \u05E9\u05E2\u05D4 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4",k.clock!==!1,ht=>gt("clock",ht)),t("p",{className:"dim",textContent:"\u05DE\u05D7\u05D5\u05E9\u05D1 \u05DC\u05E7\u05D5 \u05D4\u05E8\u05D5\u05D7\u05D1 \u05E9\u05DC \u05D9\u05E9\u05E8\u05D0\u05DC. \u05D4\u05E6\u05E4\u05D5\u05DF \u05D4\u05D5\u05D0 \u05D4\u05E6\u05D9\u05E8 \u05D4\u05D9\u05E8\u05D5\u05E7 \u05E9\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC."})],cam:()=>[e("\u05E4\u05D9 \u05DB\u05DE\u05D4",n(k.to,1,4,.1,ht=>Z("to",ht))),s({proj:"\u05D0\u05DC \u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8",mid:"\u05D0\u05DC \u05DE\u05E8\u05DB\u05D6 \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4"},k.at||"proj",ht=>gt("at",ht))]}[Y](),t("button",{className:"ghost",textContent:{line:"\u05D4\u05E1\u05E8\u05EA \u05D4\u05E7\u05D5",focus:"\u05D4\u05E1\u05E8\u05EA \u05D4\u05DE\u05D9\u05E7\u05D5\u05D3",explode:"\u05D4\u05E1\u05E8\u05EA \u05D4\u05E4\u05D9\u05E8\u05D5\u05E7",waves:"\u05D4\u05E1\u05E8\u05EA \u05D4\u05D2\u05DC\u05D9\u05DD",sun:"\u05D4\u05E1\u05E8\u05EA \u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05E9\u05DE\u05E9",cam:"\u05D4\u05E1\u05E8\u05EA \u05D4\u05D6\u05D5\u05DD"}[Y],onclick:Ct})]:[],t("div",{className:"adds"},...Object.entries(P).map(([ht,re])=>t("button",{textContent:re,"data-add":ht,"aria-pressed":Ae===ht,onclick:()=>D(ht)}))),...Ae?[t("p",{className:"dim",textContent:j[Ae]+(Ae==="waves"?".":". \u05DC\u05D7\u05D9\u05E6\u05D4 \u05E0\u05D5\u05E1\u05E4\u05EA \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05E7\u05D5\u05DD \u05E2\u05D5\u05D1\u05E8\u05EA \u05DC\u05D7\u05DC\u05E7 \u05D4\u05E4\u05E0\u05D9\u05DE\u05D9 \u05D9\u05D5\u05EA\u05E8.")}),t("button",{textContent:"\u05E1\u05D9\u05D5\u05DD \u05D4\u05D1\u05D7\u05D9\u05E8\u05D4",onclick:()=>F("")})]:[],r("\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8 \u05E1\u05D1\u05D9\u05D1 \u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05DB\u05D5\u05DC\u05D5 \u05D1\u05E1\u05D5\u05E3 \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF",xt.line,ht=>o(()=>{U().video={...U().video,line:ht}},"film"))]}function ct(B){if(!B)return[];let H=Dt(B).trans||{k:"none"};return[t("p",{textContent:"\u05DB\u05E0\u05D9\u05E1\u05D4 \u05DC\u05E9\u05DC\u05D1"}),s({none:"\u05E8\u05E6\u05E3",dissolve:"\u05D4\u05DE\u05E1\u05D4",wipe:"\u05DE\u05D7\u05D9\u05E7\u05D4",blur:"\u05D8\u05E9\u05D8\u05D5\u05E9",white:"\u05D4\u05D1\u05D6\u05E7"},H.k,Y=>o(()=>{Y==="none"?delete Dt(B).trans:Dt(B).trans={len:1,...Dt(B).trans,k:Y}},"film")),...H.k!=="none"?[e("\u05D0\u05D5\u05E8\u05DA \u05D4\u05DE\u05E2\u05D1\u05E8",n(H.len,.3,3,.1,Y=>{Dt(B).trans.len=Y,i.after("film",!0)})),t("p",{className:"dim",textContent:"\u05D1\u05DE\u05E2\u05D1\u05E8 \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05DE\u05EA\u05D7\u05DC\u05E4\u05EA \u05D1\u05D1\u05EA \u05D0\u05D7\u05EA, \u05D5\u05D4\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05E9\u05DC \u05D4\u05E9\u05DC\u05D1 \u05DC\u05D0 \u05DE\u05D5\u05E0\u05E4\u05E9\u05D9\u05DD \u05D1\u05E0\u05E4\u05E8\u05D3."})]:[]]}let yt=[];function Tt(B){if(B-T<33)return;T=B;let H=B/1e3%2.6/1.5;for(let{cv:Y,k:$,fx:xt,b:lt}of yt){let D=!R||lt.matches(":hover,:focus-visible"),N=D?Math.min(1,H):$==="out"?.4:.6;Y.was!==N&&(Y.was=N,zm(Y,$,xt,N))}}function it(B,H){let{k:Y,id:$}=A,xt=ft(y)[0],lt=$===void 0?Y:`${Y}/${$}`,D=(ht,re,ce)=>{let cn={...Dt(ht).fx};if(ce?cn[re]=ce:delete cn[re],$===void 0)for(let un in cn)un.startsWith(Y+"/")&&delete cn[un];Dt(ht).fx=cn,Object.keys(cn).length||delete Dt(ht).fx};o(()=>{H?U().schemes.forEach((ht,re)=>D(re,Y,B)):D(xt,lt,B)},"film");let N=h(`.lib [data-fx=${B}]`);N&&!H&&N.focus();let k=f[xt],Z=bo(k,Dt(xt)),gt=$!==void 0&&k.cast.find(ht=>ht.k===Y&&ht.id===$),[Ct,Lt]=gt?cc(gt,Z,Dt(xt)):Z[Y];B&&Ie(xt,Math.max(0,Ct-.01),Ct+Lt)}let rt=(B,H)=>!H||!H.name.it||!["type","count"].includes(B)||H.name.it.kind==="text"&&(B==="type"||/\d/.test(H.name.it.text));function St(){let B=ft(y)[0],H=f[B],{k:Y,id:$}=A;if(yt=[],!Y)return[t("p",{className:"dim",textContent:"\u05D0\u05D9\u05DF \u05E9\u05DB\u05D1\u05D5\u05EA \u05D1\u05E9\u05DC\u05D1 \u05D4\u05D6\u05D4."})];let xt=es(U(),B,Y,$),lt=(U().schemes[B].vid||{}).fx||{},D=$!==void 0&&H.cast.find(Z=>Z.k===Y&&Z.id===$),N=D?`${br[Y][0]} \u203A ${ke(D,H.cast.filter(Z=>Z.k===Y).indexOf(D))}`:br[Y][0],k=t("div",{className:"lib",role:"group","aria-label":`\u05D0\u05E4\u05E7\u05D8 \u05DC${N}`},...Object.entries(Gs[Y]).filter(([Z])=>rt(Z,D)).map(([Z,gt])=>{let Ct=t("canvas",{width:176,height:132}),Lt=t("button",{"data-fx":Z,"aria-pressed":Z===xt,onclick:()=>it(Z)},Ct,t("span",{textContent:gt}));return yt.push({cv:Ct,k:Y,fx:Z,b:Lt}),Lt}));return yt.forEach(Z=>zm(Z.cv,Z.k,Z.fx,.6)),[t("p",{className:"which",textContent:N}),k,...D&&lt[`${Y}/${$}`]?[t("button",{className:"ghost",textContent:`\u05DB\u05DE\u05D5 \u05E9\u05D0\u05E8 \u05D4\u05E9\u05DB\u05D1\u05D4: ${Gs[Y][es(U(),B,Y)]}`,onclick:()=>it(null)})]:[],...D&&(Y==="vol"||Y==="size"||Y==="paint"||Y==="area"||D.name.it&&D.name.it.kind==="shape")&&!ze(B).some(Z=>Z.key===$)?[t("button",{textContent:"\u05DC\u05D4\u05D5\u05E1\u05D9\u05E3 \u05E1\u05D1\u05D9\u05D1\u05D5 \u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8",onclick:()=>_t($)})]:[],...!D&&lt[Y]?[t("button",{className:"ghost",textContent:"\u05D7\u05D6\u05E8\u05D4 \u05DC\u05E1\u05D2\u05E0\u05D5\u05DF \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF",onclick:()=>it(null)})]:[],...U().schemes.length>1?[t("button",{textContent:`\u05D4\u05D0\u05E4\u05E7\u05D8 \u05D4\u05D6\u05D4 \u05DC"${br[Y][0]}" \u05D1\u05DB\u05DC \u05D4\u05E9\u05DC\u05D1\u05D9\u05DD`,onclick:()=>it(xt,!0)})]:[]]}function Et(){let B=ft(y)[0],H=U().schemes[B],Y=G(),$=(N,k)=>o(()=>{U().video={...U().video,[N]:k}},"film"),xt=(N,...k)=>t("section",{},t("h2",{textContent:N}),t("div",{className:"body"},...k)),lt=h("#panel").scrollTop,D=U().schemes.some(N=>N.vid&&N.vid.fx);h("#panel").replaceChildren(xt("\u05E1\u05D2\u05E0\u05D5\u05DF \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF",s(Object.fromEntries(Object.entries(Bf).map(([N,k])=>[N,k[0]])),Y.style||"build",N=>{$("style",N)}),...D?[t("button",{className:"ghost",textContent:"\u05D1\u05D9\u05D8\u05D5\u05DC \u05DB\u05DC \u05D4\u05D0\u05E4\u05E7\u05D8\u05D9\u05DD \u05E9\u05E0\u05D1\u05D7\u05E8\u05D5 \u05D1\u05D9\u05D3",onclick:()=>o(()=>U().schemes.forEach(N=>{N.vid&&delete N.vid.fx}),"film")})]:[]),xt("\u05E1\u05E4\u05E8\u05D9\u05D9\u05EA \u05D0\u05E0\u05D9\u05DE\u05E6\u05D9\u05D5\u05EA",...St()),xt("\u05D4\u05D5\u05E1\u05E4\u05EA \u05D0\u05E4\u05E7\u05D8 \u05DC\u05E9\u05DC\u05D1",...dt()),xt(`\u05D4\u05E9\u05DC\u05D1: ${H.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD"}`,e("\u05DE\u05E9\u05DA",n(K(B),1,12,.5,N=>{let k=ft(y)[1];Dt(B).dur=N,y=et(B)+Math.min(.999,k)*N,i.after("film"),h("#len").textContent=`${wr(N)} \u05E9\u05E0\u05D9\u05D5\u05EA`})),t("p",{id:"len",className:"dim",textContent:`${wr(K(B))} \u05E9\u05E0\u05D9\u05D5\u05EA`}),t("button",{textContent:"\u05E0\u05D9\u05D2\u05D5\u05DF \u05D4\u05E9\u05DC\u05D1 \u05D4\u05D6\u05D4",onclick:()=>Ie(B,0,1)}),...ct(B),...(H.vid||{}).t?[t("button",{className:"ghost",textContent:"\u05D4\u05D7\u05D6\u05E8\u05EA \u05D4\u05EA\u05D6\u05DE\u05D5\u05DF \u05D4\u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9",onclick:()=>{o(()=>{delete H.vid.t},"film")}})]:[]),xt("\u05E1\u05D3\u05E8 \u05D4\u05E0\u05E4\u05D7\u05D9\u05DD \u05D5\u05D7\u05E6\u05D9\u05DD",s({seq:"\u05D1\u05D6\u05D4 \u05D0\u05D7\u05E8 \u05D6\u05D4",all:"\u05DB\u05D5\u05DC\u05DD \u05D9\u05D7\u05D3"},Y.order,N=>$("order",N)),r("\u05D7\u05E5 \u05DE\u05DC\u05D5\u05D5\u05D4 \u05DB\u05DC \u05E0\u05E4\u05D7 \u05E9\u05D2\u05D3\u05DC \u05D0\u05D5 \u05E7\u05D8\u05DF",Y.arrow,N=>$("arrow",N)),...Y.arrow?[t("div",{className:"paint"},a("line","\u05E6\u05D1\u05E2 \u05D4\u05D7\u05E5",Y.color,N=>{U().video={...U().video,color:N},i.after("film",!0)}))]:[],t("p",{className:"dim",textContent:'\u05DB\u05D3\u05D9 \u05E9\u05E0\u05E4\u05D7 \u05D9\u05D2\u05D1\u05D4 \u05D0\u05D5 \u05D9\u05D5\u05E0\u05DE\u05DA \u05D1\u05D9\u05DF \u05E9\u05DC\u05D1\u05D9\u05DD: \u05D1\u05DE\u05E6\u05D1 \u05E1\u05D8\u05D9\u05DC\u05E1 \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5 \u05D5\u05E7\u05D5\u05D1\u05E2\u05D9\u05DD \u05EA\u05D7\u05EA "\u05E6\u05D1\u05D9\u05E2\u05D4" \u05D0\u05EA \u05D4\u05D2\u05D5\u05D1\u05D4 \u05E9\u05DC\u05D5 \u05D1\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4.'}))),h("#panel").scrollTop=lt}function V(B){if(u){if(wt()===g&&(Mt.clear(),z().crop(null),f.forEach((H,Y)=>Zm(z(),U(),Y,H))),wt()!==g){if(B){clearTimeout(V.t),V.t=setTimeout(()=>V(),250);return}le();let H=y;Be(),y=Math.min(H,q())}y=Math.min(y,q()),se(),B?S.cards.querySelectorAll("small").forEach((H,Y)=>{H.textContent=`${wr(K(Y))} \u05E9\u05E0'`}):(mn(),(!document.activeElement||document.activeElement.type!=="range")&&Et()),Se()}}function st(){if(!(u||!U())){if(u=!0,document.body.classList.add("film"),l("\u05DE\u05DB\u05D9\u05DF \u05D0\u05EA \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF\u2026"),!S){let B=t("button",{className:"play",onclick:()=>m?le():ne()}),H=t("input",{type:"range",min:0,step:.01,"aria-label":"\u05DE\u05D9\u05E7\u05D5\u05DD \u05D1\u05E1\u05E8\u05D8\u05D5\u05DF",oninput:Y=>kt(+Y.target.value)});S={play:B,scrub:H,time:t("b"),all:t("span",{className:"dim"}),cards:t("div",{className:"steps"}),rows:t("div",{className:"tracks"})},h("#film").append(t("div",{className:"top"},B,S.time,S.all,H),S.cards,S.rows)}h("#film").hidden=!1,h("#panel").replaceChildren(),setTimeout(()=>{if(!u)return;let B=z();b=B.camData,i.angle(),i.fit(),w=B.bag();try{Be(),y=0,se(),mn(),Et(),c("")}catch(H){throw pt(),c("\u05D4\u05DB\u05E0\u05EA \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF \u05E0\u05DB\u05E9\u05DC\u05D4: "+H.message,!0),H}finally{l("")}},60)}}function pt(){u&&(u=!1,m=!1,Ae="",X=Ne=null,document.body.classList.remove("aiming"),clearTimeout(V.t),at(),w=null,d=[],S.cards.replaceChildren(),S.rows.replaceChildren(),h("#film").hidden=!0,It.width=It.width,yt=[],E=null,document.body.classList.remove("film"),z().hour=null,z().crop(null),b&&z().setCamera(b),b=null,i.fit(),i.all(),z().setPick())}return{get on(){return u},light:Qe,enter:st,leave:pt,refresh:V,tick:Le,legend:Sn,key:B=>{B.code!=="Space"||/^(BUTTON|SELECT)$/.test(B.target.tagName)||(B.preventDefault(),m?le():ne())},seek:kt,play:ne,pause:le,resized(){x>=0&&z().reset()},get debug(){return{T:y,playing:m,clips:f,start:et,total:q,q:M}}}}var Ut=i=>document.querySelector(i),$s=window.sketchup,ot=(i,t={},...e)=>{let n=document.createElement(i);for(let s in t)s.startsWith("data-")||s.startsWith("aria-")?n.setAttribute(s,t[s]):n[s]=t[s];return n.append(...e),n},Zs=(i,...t)=>{$s&&$s[i]&&$s[i](...t)},nt,Me,ut,qt="select",jt=null,ae=null,ea=null,vn=null,Ke=null,wo=null,Fi=!1,Hi=[],c_,Cr=null,xc="#e2553d",To="#e2553d",yc=null,dc="person",R_=[],Qm={color:"#2f7f9e",letter:"\u05D0"},_c={shape:"rect",stand:!1,stem:!0,w:0,d:0,fill:"#f2b26b",line:"#1f2a33",lw:1.5},tg=!1,P_={tree:{what:"tree",gap:8,h:7,color:"#5f8f86"},man:{what:"man",gap:5,h:1.75,color:"#737b82"},car:{what:"car",gap:14,h:1.6,color:"#e9ebec"}},pc={text:"\u05E9\u05DD \u05D4\u05E8\u05D7\u05D5\u05D1",size:2.2,color:"#3a3f44",bg:"#ffffff",plate:!1,stand:!1,stem:!0},Yf=P_.tree,de=()=>ut.schemes[ut.cur],di=i=>de().items.find(t=>t.id===i),Wf,u_;window.AXO={begin(i){u_=i,Wf=[]},chunk(i){Wf.push(i)},end(){let i=JSON.parse(Wf.join(""));Wf=null,u_==="scene"?RA(i):PA(i)},error(i){Fi=!1,Ts(""),$e("\u05E9\u05D2\u05D9\u05D0\u05D4: "+i,!0)},exportReady(i){td&&td(i)}};function RA(i){Mn&&Mn.on&&ng(!1);let t=!ut;try{Me=fg(i)}catch(r){return AXO.error(r.message)}let e=t||"state"in i,n=nt.camData;nt.setModel(Me),nt.setCamera(i.cam),ed={w:i.cam.w,h:i.cam.h},e&&($f=null),("state"in i||t)&&(ut=pg(i.state,i.office),Hi=[],Cr=ut.fillTypes[0].id,yc=ut.arrowTypes[0].id,ut.style.az===null&&(ut.style.az=nt.sunBearing()),ut.icons.length&&Fm(ut.icons).then(()=>{an("marks"),Gt()})),R_=ky(Me),e?wc=i.cam:(de().cam||ut.cam)&&nd(n),ae=jt=null,Ge=[],is="",Si=new Set,Ar.key="",Ts(""),id(),Mc(),Tc();let s=DA();Me.tris?s?$e(`${s} \u05E6\u05D1\u05D9\u05E2\u05D5\u05EA \u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D5 \u05D1\u05DE\u05D5\u05D3\u05DC \u05D4\u05DE\u05E2\u05D5\u05D3\u05DB\u05DF: \u05D4\u05E0\u05E4\u05D7\u05D9\u05DD \u05E0\u05DE\u05D7\u05E7\u05D5 \u05D0\u05D5 \u05E0\u05D1\u05E0\u05D5 \u05DE\u05D7\u05D3\u05E9`,!0):$e(`\u05E0\u05D8\u05E2\u05E0\u05D5 ${Me.tris.toLocaleString()} \u05DE\u05E9\u05D5\u05DC\u05E9\u05D9\u05DD`):$e("\u05D4\u05DE\u05D5\u05D3\u05DC \u05E8\u05D9\u05E7, \u05D0\u05D5 \u05E9\u05D4\u05DB\u05D5\u05DC \u05D1\u05D5 \u05DE\u05D5\u05E1\u05EA\u05E8",!0)}var h_=0;function PA(i){ut.style.sketch&&(clearTimeout(h_),h_=setTimeout(()=>nt.buildBase(ut),200)),Ut("#write")&&Ut("#write").blur();let t=nt.camData;ed={w:i.w,h:i.h},nt.setCamera(i),nt.buildMarks(ut),ae=null,ia(),Math.abs(t.w/t.h-i.w/i.h)>1e-4?Mc():Oe(),$e("\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E2\u05D5\u05D3\u05DB\u05E0\u05D4")}var wc,ed,$f=null,vc=i=>({eye:i.eye,target:i.target,up:i.up,persp:!!i.persp,...i.persp?{fov:i.fov}:{height:i.height}}),ag=(i,t)=>{let e=r=>[...r.eye,...r.target,...r.up,r.persp?-r.fov:r.height],n=e(i),s=e(t);return!!i.persp==!!t.persp&&n.every((r,a)=>Math.abs(r-s[a])<.001*Math.max(1,Math.abs(r)*.001))},Zf=i=>i.cam||ut.cam||wc,Jf=()=>!!nt.camData&&!ag(Zf(de()),nt.camData),nd=i=>nt.setCamera({...vc(i),...ed});function id(){let i=de(),t=i.id+JSON.stringify(i.cam||ut.cam||0);return t===$f?!1:($f=t,ag(Zf(i),nt.camData)?(ia(),!1):(nd(Zf(i)),Zs("follow_view",JSON.stringify(nt.camData)),ia(),!0))}function ia(){let i=Jf();I_(i)}function I_(i){let t=de(),e=t.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD",n=Ut("#cam-view");n.lastElementChild.textContent=e,n.title=i?"\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4":"\u05D6\u05D5 \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4",n.setAttribute("aria-label",`${e}, \u05D7\u05D6\u05E8\u05D4 \u05DC\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4`),Ut("#cam-save").hidden=!i}function IA(){if(Ut("#menu"))return As();let i=de(),t=(s,r)=>{nd(s),Zs("follow_view",JSON.stringify(nt.camData)),nt.buildBase(ut),nt.buildMarks(ut),ae=null,ia(),Oe(),$e(Jf()?`\u05DE\u05D5\u05E6\u05D2\u05EA ${r}. "\u05E9\u05DE\u05D9\u05E8\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA" \u05EA\u05E7\u05D1\u05E2 \u05D0\u05D5\u05EA\u05D4 \u05D1\u05DE\u05D1\u05D8 "${i.name}"`:"\u05D6\u05D5 \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4 \u05E9\u05DC \u05D4\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4")},e=[["\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E9\u05D5\u05EA\u05E4\u05EA",i.cam?"":"\u05E9\u05DE\u05D5\u05E8\u05D4 \u05DB\u05D0\u05DF",()=>t(ut.cam||wc,"\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E9\u05D5\u05EA\u05E4\u05EA")],...ut.schemes.filter(s=>s.cam).map(s=>[s.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD",s===i?"\u05E9\u05DE\u05D5\u05E8\u05D4 \u05DB\u05D0\u05DF":"",()=>t(s.cam,`\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05DC "${s.name}"`)])];Jf()&&e.push(["\u05E9\u05DE\u05D9\u05E8\u05D4 \u05DB\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E9\u05D5\u05EA\u05E4\u05EA","",()=>{let s=vc(nt.camData);fe(()=>{ut.cam=s,delete i.cam}),ia(),Gt(),$e("\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E0\u05E9\u05DE\u05E8\u05D4 \u05DC\u05DB\u05DC \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD \u05E9\u05D0\u05D9\u05DF \u05DC\u05D4\u05DD \u05D6\u05D5\u05D5\u05D9\u05EA \u05DE\u05E9\u05DC\u05D4\u05DD")}]),$s&&$s.set_view&&e.push(["\u05E4\u05EA\u05D9\u05D7\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05E1\u05E7\u05E6'\u05D0\u05E4","",()=>Zs("set_view",JSON.stringify(vc(nt.camData)))]);let n=Ut("#cam").getBoundingClientRect();$_("\u05D1\u05D7\u05D9\u05E8\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA",e,n.left,n.bottom+4)}function LA(i,t){fe(()=>{ag(t,ut.cam||wc)?delete i.cam:i.cam=vc(t)}),ia(),Gt(),$e(`\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E0\u05E9\u05DE\u05E8\u05D4 \u05D1\u05DE\u05D1\u05D8 "${i.name}"`)}function NA(){$f=null,id()&&(nt.buildBase(ut),nt.buildMarks(ut)),ia(),Oe()}function DA(){let i=new Set;return Me.parts.forEach(t=>{t.alias?t.alias.forEach(e=>i.add(e)):t.key.split("/").reduce((e,n)=>{let s=e?e+"/"+n:n;return i.add(s),s},"")}),Me.faces.forEach(t=>i.add(Mo(Me.parts[t.part],t))),new Set(ut.schemes.flatMap(t=>Object.keys(t.paint)).filter(t=>!i.has(t))).size}var aa=()=>{Hi.push(JSON.stringify(ut)),Hi.length>60&&Hi.shift()};function fe(i,t="all"){aa(),i(),an(t)}function an(i,t){if(Mn&&Mn.on){Mn.refresh(t||i!=="film"),eg();return}i!=="view"&&id()&&(i="all"),i==="view"?nt.n&&nt.present():(i!=="marks"&&nt.buildBase(ut),i!=="base"&&nt.buildMarks(ut)),Oe(),cd(),eg()}function eg(){clearTimeout(c_),c_=setTimeout(()=>Zs("save_state",JSON.stringify(ut)),250)}var Mn=null;function ng(i){i===Mn.on||Fi||(i?(As(),document.activeElement&&document.activeElement.blur(),ae=jt=Ke=null,qt!=="select"&&sd("select"),Ro(),Oe(),Mn.enter()):Mn.leave(),Ut("#still-mode").setAttribute("aria-pressed",!i),Ut("#film-mode").setAttribute("aria-pressed",i),i&&(Ut("#hint").textContent="\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E9\u05DB\u05D1\u05D4 \u05D1\u05E6\u05D9\u05E8 \u05D4\u05D6\u05DE\u05DF \u05D5\u05D0\u05E4\u05E7\u05D8 \u05DE\u05D4\u05E1\u05E4\u05E8\u05D9\u05D9\u05D4 \xB7 \u05D2\u05D5\u05E8\u05E8\u05D9\u05DD \u05E4\u05E1 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E7\u05D3\u05D9\u05DD \u05D0\u05D5 \u05DC\u05D0\u05D7\u05E8, \u05D5\u05D0\u05EA \u05E7\u05E6\u05D5\u05EA\u05D9\u05D5 \u05DB\u05D3\u05D9 \u05DC\u05E7\u05E6\u05E8 \u05D0\u05D5 \u05DC\u05D4\u05D0\u05E8\u05D9\u05DA \xB7 \u05E8\u05D5\u05D5\u05D7: \u05E0\u05D9\u05D2\u05D5\u05DF"))}function f_(){if(Mn.on)return Hi.length?(Mn.pause(),ut=JSON.parse(Hi.pop()),Mn.refresh(),eg()):void 0;if(ae)return ae.pts.pop(),ae.pts.length||(ae=null),Oe();Hi.length&&(ut=JSON.parse(Hi.pop()),di(jt)||(jt=null),Ke=null,Si=new Set,an("all"),Gt(),Co())}function Tc(){id(),nt.buildBase(ut),nt.buildMarks(ut),Co(),Gt(),Oe(),cd()}function Mc(){if(!nt.camData||Fi)return;let i=Ut("#stage").getBoundingClientRect(),t=nt.camData.w/nt.camData.h,e=Math.min(i.width-32,(i.height-32)*t),n=e/t,s=Ut("#frame");s.style.width=Math.round(e)+"px",s.style.height=Math.round(n)+"px",nt.resize(e,n,Math.min(devicePixelRatio||1,2)),Ut("#over").setAttribute("viewBox",`0 0 ${nt.W} ${nt.H}`),Oe(),Mn&&Mn.on?(Mn.legend(),Mn.light()):cd()}var $e=(i,t)=>{let e=Ut("#note");e.textContent=i,e.className=t?"bad":""},Ts=i=>{Ut("#busy").textContent=i,Ut("#busy").hidden=!i},UA=()=>{fe(()=>{ut.schemes.push({id:pi(),name:"\u05DE\u05D1\u05D8 "+(ut.schemes.length+1),paint:{},items:[]}),ut.cur=ut.schemes.length-1}),jt=null,Co(),Gt()},FA=()=>{fe(()=>{let i=JSON.parse(JSON.stringify(de()));i.id=pi(),i.name+=" (\u05E2\u05D5\u05EA\u05E7)",i.items.forEach(t=>t.id=pi()),ut.schemes.splice(ut.cur+1,0,i),ut.cur++}),jt=null,Co(),Gt()};function Co(){I_(Jf()),Ut("#tabs").replaceChildren(...ut.schemes.map((t,e)=>ot("button",{textContent:t.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD","aria-pressed":e===ut.cur,onclick:()=>{ut.cur=e,jt=ae=null,Tc()}})))}var OA={select:'<path class="s" d="M6 3.5v15l4-3.6 2.6 5.6 2.4-1.1-2.6-5.5H18z"/>',area:'<path d="M11 18.500 6 20 3.500 7.500 15 3.500l3 5" stroke-dasharray="2.800 2.300"/><g class="s"><circle cx="6" cy="20" r="1.600"/><circle cx="3.500" cy="7.500" r="1.600"/><circle cx="15" cy="3.500" r="1.600"/></g><g transform="translate(9.200 8.800) scale(.64)" stroke-width="2.400"><path d="m11 3 8 8-7.500 7.500a1.500 1.500 0 0 1-2.100 0L3.900 13a1.500 1.500 0 0 1 0-2.100z"/><path class="s" d="M3.600 12h14.400l-6.800 6.600a1.400 1.400 0 0 1-1.600 0z"/><path class="s" d="M20.500 14.500s1.700 2.600 1.700 3.800a1.700 1.700 0 0 1-3.400 0c0-1.200 1.700-3.800 1.700-3.800z"/></g>',shape:'<path d="M3.500 12.500h9v8h-9z"/><circle cx="16.500" cy="15.500" r="4.700"/><path d="M11 3l4.500 7h-9z"/>',arrow:'<path d="M4 19C5 11 10 8 18 7.500"/><path d="m14 3.500 5 4-4.500 4.500"/>',vert:'<path d="M12 17V4M7.500 8.500 12 4l4.500 4.500M5 20.500h14"/>',pin:'<path d="M12 21.500s7-6.300 7-11.500a7 7 0 0 0-14 0c0 5.200 7 11.500 7 11.500z"/><circle class="s" cx="12" cy="10" r="2.300"/>',text:'<path d="M5 7.500V4.500h14v3M12 4.500v15M9 19.500h6"/>',clean:'<path d="M3 5.500h6M3 9.500h3" stroke-dasharray="2 2"/><path d="m14.500 5 6 6-8 8h-4l-3.500-3.500a1.200 1.200 0 0 1 0-1.700zM10 9.500l6 6M12.500 19h8"/>',scatter:'<circle cx="8" cy="8.500" r="5"/><path d="M8 9.500v11"/><circle class="s" cx="18" cy="9.500" r="1.800"/><path d="M18 13v4.500M15.800 14h4.400M18 17.500l-1.600 3M18 17.500l1.600 3"/>'},L_={select:["\u05D1\u05D7\u05D9\u05E8\u05D4","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D1\u05D5\u05D7\u05E8\u05EA \u05D2\u05D5\u05E3 \u05D0\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8, Shift \u05DE\u05D5\u05E1\u05D9\u05E3 \u05D2\u05D5\u05E4\u05D9\u05DD \xB7 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4: \u05DB\u05E0\u05D9\u05E1\u05D4 \u05DC\u05EA\u05D5\u05DA \u05E7\u05D1\u05D5\u05E6\u05D4, \u05D0\u05D5 \u05E2\u05E8\u05D9\u05DB\u05EA \u05D8\u05E7\u05E1\u05D8 \xB7 \u05E7\u05DC\u05D9\u05E7 \u05D9\u05DE\u05E0\u05D9 \u05E4\u05D5\u05EA\u05D7 \u05EA\u05E4\u05E8\u05D9\u05D8"],area:["\u05E6\u05D1\u05D9\u05E2\u05EA \u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05E4\u05D9\u05E0\u05D5\u05EA \u05D4\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF. Enter \u05D0\u05D5 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05DC\u05E1\u05D9\u05D5\u05DD, Esc \u05DE\u05D1\u05D8\u05DC \u05D5\u05D7\u05D5\u05D6\u05E8 \u05DC\u05D1\u05D7\u05D9\u05E8\u05D4."],shape:["\u05E6\u05D5\u05E8\u05D5\u05EA","\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E6\u05D5\u05E8\u05D4 \u05D1\u05E4\u05D0\u05E0\u05DC \u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D4\u05DE\u05E9\u05D8\u05D7: \u05E7\u05E8\u05E7\u05E2, \u05D2\u05D2 \u05D0\u05D5 \u05E7\u05D9\u05E8."],arrow:["\u05D7\u05E5","\u05D4\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4 \u05E7\u05D5\u05D1\u05E2\u05EA \u05D0\u05EA \u05D4\u05D2\u05D5\u05D1\u05D4, \u05D5\u05D4\u05E9\u05D0\u05E8 \u05E0\u05E9\u05D0\u05E8\u05D5\u05EA \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E9\u05D5\u05E8. Enter \u05D0\u05D5 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05DC\u05E1\u05D9\u05D5\u05DD."],vert:["\u05D7\u05E5 \u05D0\u05E0\u05DB\u05D9","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC, \u05D5\u05D0\u05D6 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DE\u05E2\u05DC \u05D0\u05D5 \u05DE\u05EA\u05D7\u05EA \u05DC\u05E7\u05D1\u05D9\u05E2\u05EA \u05D4\u05D0\u05D5\u05E8\u05DA \u05D5\u05D4\u05DB\u05D9\u05D5\u05D5\u05DF."],pin:["\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC \u05DE\u05E6\u05D9\u05D1\u05D4 \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF."],text:["\u05D8\u05E7\u05E1\u05D8","\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8 \u05D1\u05E6\u05D3. \u05E2\u05DC \u05D4\u05DE\u05E9\u05D8\u05D7: \u05E9\u05EA\u05D9 \u05DC\u05D7\u05D9\u05E6\u05D5\u05EA \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05DB\u05D9\u05D5\u05D5\u05DF. \u05DE\u05D5\u05DC \u05D4\u05E6\u05D5\u05E4\u05D4: \u05DC\u05D7\u05D9\u05E6\u05D4 \u05D0\u05D7\u05EA."],clean:["\u05E0\u05D9\u05E7\u05D5\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD","\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05E7\u05D5\u05D5\u05D9\u05DD \u05DE\u05D9\u05D5\u05EA\u05E8\u05D9\u05DD \u05E9\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC \u05D5\u05DE\u05D5\u05D7\u05E7\u05D9\u05DD. Delete \u05DE\u05D5\u05D7\u05E7, Esc \u05DE\u05D1\u05D8\u05DC \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05D5\u05DF."],scatter:["\u05E2\u05E6\u05D9\u05DD \u05D5\u05D0\u05E0\u05E9\u05D9\u05DD","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DC\u05D0\u05D5\u05E8\u05DA \u05E7\u05D5 \u05D5\u05BEEnter \u05DE\u05E1\u05D9\u05D9\u05DD. \u05E0\u05E7\u05D5\u05D3\u05D4 \u05D0\u05D7\u05EA \u05D5\u05BEEnter \u05DE\u05E6\u05D9\u05D1\u05D9\u05DD \u05E4\u05E8\u05D9\u05D8 \u05D1\u05D5\u05D3\u05D3."]};function sd(i){i!==qt&&(Si=new Set,Ye=null,Pr=null,ns=!1),qt=i,i==="clean"&&VA(),i!=="select"&&(Eo&&(je.shut.paint=!0,Po()),Eo=!1,k_("item")),ae=null,jt=i==="select"?jt:null,Ke=null,ea=null,Gt(),Oe()}var Qn=(i,...t)=>ot("label",{className:"row"},ot("span",{textContent:i}),...t),Es=(i,t,e,n,s)=>{let r=!1;return ot("input",{type:"range",min:t,max:e,step:n,value:i,oninput:a=>{r||(aa(),r=!0),s(+a.target.value)},onchange:()=>{r=!1}})},rd={texFg:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.500" y="3.500" width="17" height="17" rx="1.500" fill="#fff" stroke="#1f2a33" stroke-width="1.4"/><g style="fill:var(--c)"><circle cx="8" cy="8" r="2.300"/><circle cx="16" cy="8" r="2.300"/><circle cx="12" cy="12" r="2.300"/><circle cx="8" cy="16" r="2.300"/><circle cx="16" cy="16" r="2.300"/></g></svg>',texBg:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect style="fill:var(--c)" stroke="#1f2a33" stroke-width="1.4" x="3.500" y="3.500" width="17" height="17" rx="1.500"/><g fill="#fff" stroke="none"><circle cx="8" cy="8" r="2.300"/><circle cx="16" cy="8" r="2.300"/><circle cx="12" cy="12" r="2.300"/><circle cx="8" cy="16" r="2.300"/><circle cx="16" cy="16" r="2.300"/></g></svg>',edge:'<svg viewBox="0 0 24 24"><path class="o" d="M4 20 20 4"/><path class="c" d="M4 20 20 4"/></svg>',base:'<svg viewBox="0 0 24 24"><path class="f" d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path class="l" d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>',ground:'<svg viewBox="0 0 24 24"><path class="f" d="m12 11 10 5-10 5-10-5z"/><path class="l" d="M8.5 13V6.5L12 5l3.5 1.5V13L12 14.7z" fill="#fff"/></svg>',fill:'<svg viewBox="0 0 24 24"><circle class="f" cx="12" cy="12" r="9"/></svg>',line:'<svg viewBox="0 0 24 24"><circle class="o" cx="12" cy="12" r="8"/><circle class="c" cx="12" cy="12" r="8"/></svg>',noFill:'<svg viewBox="0 0 24 24"><circle class="l" cx="12" cy="12" r="9"/><path class="no" d="M5.600 18.400 18.400 5.600"/></svg>',noLine:'<svg viewBox="0 0 24 24"><circle class="l" cx="12" cy="12" r="9" stroke-dasharray="2.500 3.200"/><path class="no" d="M5.600 18.400 18.400 5.600"/></svg>',text:'<svg viewBox="0 0 24 24"><path class="l" d="M6 5.500V3.500h12v2M12 3.500V14M9.500 14h5"/><path class="f" d="M3.500 17.500h17v4h-17z"/></svg>',tree:'<svg viewBox="0 0 24 24"><path class="l" d="M12 14v7.500"/><circle class="f" cx="12" cy="9" r="6.500"/></svg>',man:'<svg viewBox="0 0 24 24"><circle class="f" cx="12" cy="5" r="2.800"/><path class="f" d="M8 10h8v6h-1.500v6h-5v-6H8z"/></svg>',area:'<svg viewBox="0 0 24 24"><path class="f" d="M4 7 17 4l3.500 11L9 20z"/></svg>',arrow:'<svg viewBox="0 0 24 24"><path class="o" d="M4 19 18 6M10.500 5H19v8.500"/><path class="c" d="M4 19 18 6M10.500 5H19v8.500"/></svg>'},Gi=(i,t,e,n)=>{let s=ot("label",{className:"swatch","data-tip":t,innerHTML:rd[i]}),r=a=>s.style.setProperty("--c",a);return s.append(BA(e,a=>{r(a),n(a)},t)),r(e),s},BA=(i,t,e)=>{let n=!1;return ot("input",{type:"color",value:i,"aria-label":e,oninput:s=>{n||(aa(),n=!0),t(s.target.value)},onchange:()=>{n=!1}})},Js=(i,t,e)=>ot("label",{className:"chk"},ot("input",{type:"checkbox",checked:t,onchange:n=>e(n.target.checked)}),i),ig=(i,t,e,n)=>{let s=ot("select",{"aria-label":n||"",onchange:r=>e(r.target.value)},...Object.entries(i).map(([r,a])=>ot("option",{value:r,textContent:a})));return s.value=t,s},Rr=(i,t,e)=>ot("div",{className:"seg"},...Object.entries(i).map(([n,s])=>ot("button",{textContent:s,"aria-pressed":n===t,onclick:()=>e(n)}))),Jm={solid:["\u05D0\u05D8\u05D5\u05DD",'<path d="m12 3.500 7.500 4.200v8.600L12 20.500l-7.500-4.200V7.700z" fill="currentColor"/><path d="m4.500 7.700 7.500 4.200 7.500-4.200M12 11.900v8.600" class="cut"/>'],x:["\u05E9\u05E7\u05D5\u05E3",'<path d="m12 3.500 7.500 4.200v8.600L12 20.500l-7.500-4.200V7.700zM4.500 7.700l7.500 4.200 7.500-4.200M12 11.900v8.600"/><path d="M12 3.500v8.400M4.500 16.300l7.500-4.400 7.500 4.400" stroke-dasharray="1.500 2.200" stroke-width="1.200"/>'],h:["\u05D4\u05E1\u05EA\u05E8\u05D4",'<path d="M3 12s3.300-5.500 9-5.500S21 12 21 12s-3.300 5.500-9 5.500S3 12 3 12z"/><circle cx="12" cy="12" r="2.500"/><path d="m4.500 19.500 15-15"/>'],none:["\u05E0\u05D9\u05E7\u05D5\u05D9",'<path d="m13.500 4.500 6 6-8.500 8.500H7.500L4 15.500a1.200 1.200 0 0 1 0-1.700zM9 9l6 6M11 19h9"/>']},kA=(i,t,e)=>ot("div",{className:"seg looks",role:"group","aria-label":"\u05DE\u05E8\u05D0\u05D4"},...i.map(n=>ot("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${Jm[n][1]}</svg>`,"data-tip":Jm[n][0],"aria-label":Jm[n][0],"data-look":n,"aria-pressed":n===t,onclick:()=>{e(n);let s=Ut(`[data-look=${n}]`);s&&s.focus({preventScroll:!0})}})));function N_(i,t,e,n,s){let r=ut.schemes.some(a=>a.items.some(o=>o.type===t.id)||Object.values(a.paint).some(o=>o.t===t.id));return ot("div",{className:"type"+(e?" on":"")},ot("button",{className:"use",title:"\u05D1\u05D7\u05D9\u05E8\u05D4","aria-label":"\u05D1\u05D7\u05D9\u05E8\u05EA "+t.name,"aria-pressed":e,onclick:n}),Gi(i===ut.arrowTypes?"arrow":"area","\u05E6\u05D1\u05E2 "+t.name,t.color,a=>{t.color=a,an("all")}),ot("input",{type:"text",value:t.name,"aria-label":"\u05E9\u05DD",onchange:a=>fe(()=>{t.name=a.target.value})}),ot("button",{className:"x",textContent:"\xD7",title:r?"\u05D4\u05E1\u05D5\u05D2 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D5\u05DC\u05DB\u05DF \u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05D5\u05EA\u05D5":"\u05DE\u05D7\u05D9\u05E7\u05D4",disabled:r||i.length<2,onclick:()=>{fe(()=>{i.splice(i.indexOf(t),1)}),Cr=ut.fillTypes[0].id,yc=ut.arrowTypes[0].id,Gt()}}),...e?s:[])}function d_(i,t){return[...ut.arrowTypes.map(e=>N_(ut.arrowTypes,e,e.id===i,()=>t(e.id),[ot("div",{className:"sub"},ig({solid:"\u05E8\u05E6\u05D9\u05E3",dashed:"\u05DE\u05E7\u05D5\u05D5\u05E7\u05D5",dotted:"\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA"},e.dash,n=>fe(()=>{e.dash=n},"marks"),"\u05E1\u05D5\u05D2 \u05E7\u05D5"),ig({1:"\u05E8\u05D0\u05E9 \u05D0\u05D7\u05D3",2:"\u05E9\u05E0\u05D9 \u05E8\u05D0\u05E9\u05D9\u05DD",0:"\u05D1\u05DC\u05D9 \u05E8\u05D0\u05E9"},e.heads,n=>fe(()=>{e.heads=+n},"marks"),"\u05E8\u05D0\u05E9\u05D9 \u05D7\u05E5"),Qn("\u05E2\u05D5\u05D1\u05D9",Es(e.width,.4,5,.1,n=>{e.width=n,an("marks")})))])),ot("button",{className:"ghost",textContent:"+ \u05E1\u05D5\u05D2 \u05D7\u05E5",onclick:()=>{let e=pi();fe(()=>ut.arrowTypes.push({id:e,name:"\u05E1\u05D5\u05D2 \u05D7\u05D3\u05E9",color:"#7a5bb5",width:1.7,dash:"solid",heads:1}),"marks"),t(e)}})]}var Ao=null,D_=i=>la(i)?"plain":Nr(i)?"tex":"type";function sg(i,t,e,n){Ao||(Ao={p:"dots",fg:"#8d8782",bg:"#f6f3ef",s:Math.max(.3,+(nt.unit*1.6).toPrecision(1))});let s=n?n.way:D_(t),r=[...new Set(ut.schemes.flatMap(l=>[...Object.values(l.paint).map(c=>c.t),...l.items.map(c=>c.type)]).filter(la))].slice(-8),a=n?[...new Set([To,...r])]:r,o=n?n.now:t;return n&&s==="plain"&&!la(t)&&(t=To),[Rr({plain:"\u05E6\u05D1\u05E2 \u05D7\u05D5\u05E4\u05E9\u05D9",type:"\u05DC\u05E4\u05D9 \u05D9\u05D9\u05E2\u05D5\u05D3",tex:"\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4"},s,l=>{l!==s&&(n?n.set(l):e(l==="plain"?To:l==="tex"?hd(Ao):Cr))}),...s==="plain"?[ot("div",{className:"paint wrap"},Gi(i,"\u05D1\u05D7\u05D9\u05E8\u05EA \u05E6\u05D1\u05E2",t,l=>{To=l,e(l,!0)}),...a.map(l=>{let c=ot("button",{className:"chip",title:"\u05E6\u05D1\u05E2 \u05E9\u05DB\u05D1\u05E8 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9","aria-label":"\u05E6\u05D1\u05E2 \u05E9\u05DB\u05D1\u05E8 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 "+l,"aria-pressed":l===o,onclick:()=>{To=l,e(l)}});return c.style.background=l,c}))]:s==="tex"?zA(Nr(o)?oa(o):null,e):KA(o,e)]}function zA(i,t){i&&(Ao=i);let e={...i||Ao},n=Object.keys(Qs).map(()=>ot("canvas")),s=()=>nt.patternPics(e.fg,e.bg,n),r=h=>{Ao={...e},t(hd(e),h)};s();let a=Math.log(.1),o=Math.log(30),l=h=>`${h<1?Math.round(h*100)+' \u05E1"\u05DE':+h.toFixed(1)+" \u05DE'"}`,c=Es((Math.log(e.s)-a)/(o-a),0,1,.01,h=>{e.s=+Math.exp(a+h*(o-a)).toPrecision(2),c.previousElementSibling.textContent=`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 ${l(e.s)}`,r(!0)});return c.setAttribute("aria-label","\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DC \u05D4\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4"),[ot("div",{className:"icons tex"},...Object.entries(Qs).map(([h,u],f)=>ot("button",{"data-tip":u,"aria-label":u,"data-tex":h,"aria-pressed":!!i&&h===e.p,onclick:()=>{e.p=h,r();let d=Ut(`[data-tex=${h}]`);d&&d.focus({preventScroll:!0})}},n[f]))),ot("div",{className:"paint"},Gi("texFg","\u05E6\u05D1\u05E2 \u05D4\u05D3\u05D5\u05D2\u05DE\u05D4",e.fg,h=>{e.fg=h,s(),r(!0)}),Gi("texBg","\u05E6\u05D1\u05E2 \u05D4\u05E8\u05E7\u05E2 \u05E9\u05DC \u05D4\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4",e.bg,h=>{e.bg=h,s(),r(!0)}),ot("button",{className:"swatch swap",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.500h13M14.500 5 18 8.500 14.500 12M19 15.500H6M9.500 12 6 15.500 9.500 19"/></svg>',"data-tip":"\u05D4\u05D7\u05DC\u05E4\u05D4 \u05D1\u05D9\u05DF \u05D4\u05E6\u05D1\u05E2\u05D9\u05DD","aria-label":"\u05D4\u05D7\u05DC\u05E4\u05D4 \u05D1\u05D9\u05DF \u05D4\u05E6\u05D1\u05E2\u05D9\u05DD",onclick:()=>{[e.fg,e.bg]=[e.bg,e.fg],r()}})),Qn(`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 ${l(e.s)}`,c)]}var Si=new Set,Ye=null,Pr=null,ns=!1,uc=40,Ar={key:"",on:new Map,t:0},Sc=()=>ns?nt.seenCut:nt.seen,hc=i=>i.toLocaleString(),Km=()=>Object.values(ut.cut||{}).reduce((i,t)=>i+t.length,0);function VA(){Me.lines&&Me.lines.kind||(Ts("\u05DE\u05D6\u05D4\u05D4 \u05E7\u05D5\u05D5\u05D9\u05DD\u2026"),setTimeout(()=>{let i=performance.now();Fy(Me),Ts(""),qt==="clean"&&Gt(),Me.lines.ms=Math.round(performance.now()-i)},30))}function Er(i){Si=new Set(i),Gt(),Oe()}var p_={free:["\u05E7\u05D5\u05D5\u05D9\u05DD \u05EA\u05DC\u05D5\u05E9\u05D9\u05DD","\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05DC\u05D0 \u05EA\u05D5\u05D7\u05DE\u05D9\u05DD \u05E9\u05D5\u05DD \u05DE\u05E9\u05D8\u05D7",(i,t)=>i.kind[t]===1],flat:["\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05D7\u05D5\u05E6\u05D9\u05DD \u05DE\u05E9\u05D8\u05D7","\u05E7\u05D5\u05D5\u05D9\u05DD \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05D7\u05DC\u05E7\u05D9\u05DD \u05E9\u05DC \u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E9\u05D5\u05E8, \u05D1\u05D0\u05D5\u05EA\u05D5 \u05E6\u05D1\u05E2. \u05DB\u05D5\u05DC\u05DC \u05D7\u05DC\u05D5\u05E7\u05D5\u05EA \u05DE\u05DB\u05D5\u05D5\u05E0\u05D5\u05EA, \u05DC\u05DE\u05E9\u05DC \u05E7\u05D5\u05D5\u05D9 \u05E7\u05D5\u05DE\u05D5\u05EA \u05E2\u05DC \u05D7\u05D6\u05D9\u05EA",(i,t)=>i.kind[t]===2],short:["\u05E7\u05D5\u05D5\u05D9\u05DD \u05E7\u05E6\u05E8\u05D9\u05DD","\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05DB\u05DC \u05D4\u05D0\u05D5\u05E8\u05DA \u05D4\u05E8\u05E6\u05D9\u05E3 \u05E9\u05DC\u05D4\u05DD \u05E7\u05E6\u05E8 \u05DE\u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05E0\u05D1\u05D7\u05E8\u05D4",(i,t)=>i.len[t]<uc/100]};function HA(){let i=Me.lines&&Me.lines.kind?Me.lines:null,t=Sc(),e=Si.size,n=ns?"\u05D4\u05D7\u05D6\u05E8\u05EA":"\u05DE\u05D7\u05D9\u05E7\u05EA",s=Object.entries(p_).map(([r,[a,o,l]])=>[r,a,o,i&&!ns?t.filter(c=>l(i,c)):[]]);return Mi("\u05E0\u05D9\u05E7\u05D5\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD",Rr({cut:"\u05DE\u05D7\u05D9\u05E7\u05D4",back:`\u05E9\u05D7\u05D6\u05D5\u05E8${Km()?` (${hc(Km())})`:""}`},ns?"back":"cut",r=>{ns=r==="back",Pr=null,Er([])}),...ut.style.edgeW>0?[]:[ot("p",{className:"warn",textContent:"\u05E2\u05D5\u05D1\u05D9 \u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05D1\u05E1\u05D2\u05E0\u05D5\u05DF \u05D4\u05D5\u05D0 0, \u05D5\u05DC\u05DB\u05DF \u05E7\u05D5\u05D5\u05D9 \u05D4\u05DE\u05D5\u05D3\u05DC \u05DC\u05D0 \u05DE\u05D5\u05E6\u05D2\u05D9\u05DD."})],ot("p",{className:"dim",textContent:ns?"\u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05E0\u05DE\u05D7\u05E7\u05D5 \u05DE\u05D5\u05E4\u05D9\u05E2\u05D9\u05DD \u05D1\u05DB\u05D7\u05D5\u05DC. \u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05D0\u05EA \u05DE\u05D4 \u05E9\u05E8\u05D5\u05E6\u05D9\u05DD \u05DC\u05D4\u05D7\u05D6\u05D9\u05E8.":"\u05DC\u05D7\u05D9\u05E6\u05D4 \u05DE\u05E1\u05DE\u05E0\u05EA \u05E7\u05D5, \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05D0\u05EA \u05DB\u05DC \u05D4\u05D4\u05DE\u05E9\u05DA \u05E9\u05DC\u05D5. \u05DE\u05E1\u05D2\u05E8\u05EA \u05DC\u05E6\u05D3 \u05D9\u05DE\u05D9\u05DF \u05DE\u05E1\u05DE\u05E0\u05EA \u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05DC\u05DE\u05D9\u05DD \u05E9\u05D1\u05EA\u05D5\u05DB\u05D4, \u05D5\u05DC\u05E6\u05D3 \u05E9\u05DE\u05D0\u05DC \u05D2\u05DD \u05DB\u05DC \u05E7\u05D5 \u05E9\u05D4\u05D9\u05D0 \u05E0\u05D5\u05D2\u05E2\u05EA \u05D1\u05D5. Shift \u05D5\u05DE\u05E1\u05D2\u05E8\u05EA \u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD \u05DE\u05D4\u05E1\u05D9\u05DE\u05D5\u05DF."}),...ns?[]:[ot("h3",{textContent:"\u05D6\u05D9\u05D4\u05D5\u05D9 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9"}),...s.flatMap(([r,a,o,l])=>{let c=l.length>0&&l.every(h=>Si.has(h));return[ot("button",{className:"find","data-find":r,title:o,disabled:!l.length,"aria-pressed":c,onclick:()=>{let h=new Set(Si);for(let u of l)c?h.delete(u):h.add(u);Er(h),Ut(`[data-find=${r}]`).focus({preventScroll:!0})}},ot("span",{textContent:a}),ot("b",{textContent:i?hc(l.length):"\u2026"})),...r==="short"?[Qn(`\u05E2\u05D3 ${uc} \u05E1"\u05DE`,ot("input",{type:"range",min:5,max:300,step:5,value:uc,"aria-label":"\u05D0\u05D5\u05E8\u05DA \u05DE\u05E8\u05D1\u05D9 \u05E9\u05DC \u05E7\u05D5 \u05E7\u05E6\u05E8",oninput:h=>{uc=+h.target.value,h.target.previousElementSibling.textContent=`\u05E2\u05D3 ${uc} \u05E1"\u05DE`,Ut("[data-find=short] b").textContent=i?hc(Sc().filter(u=>p_.short[2](i,u)).length):"\u2026"},onchange:()=>Gt()}))]:[]]})],ot("div",{className:"pair"},ot("button",{className:"main",id:"wipe",textContent:e?`${n} ${e===1?"\u05E7\u05D5 \u05D0\u05D7\u05D3":hc(e)+" \u05E7\u05D5\u05D5\u05D9\u05DD"}`:`${n} \u05D4\u05DE\u05E1\u05D5\u05DE\u05E0\u05D9\u05DD`,title:"Delete",disabled:!e,onclick:U_}),ot("button",{textContent:"\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05E1\u05D9\u05DE\u05D5\u05DF",title:"Esc",disabled:!e,onclick:()=>Er([])})),...ns?[ot("button",{className:"ghost",textContent:"\u05D4\u05D7\u05D6\u05E8\u05EA \u05DB\u05DC \u05DE\u05D4 \u05E9\u05E0\u05DE\u05D7\u05E7",disabled:!Km(),onclick:()=>{fe(()=>{delete ut.cut},"base"),Er([]),$e("\u05DB\u05DC \u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05D4\u05D5\u05D7\u05D6\u05E8\u05D5")}})]:[],ot("p",{className:"dim",textContent:"\u05D4\u05DE\u05D7\u05D9\u05E7\u05D4 \u05D7\u05DC\u05D4 \u05E2\u05DC \u05DB\u05DC \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD \u05D5\u05E2\u05DC \u05D4\u05D9\u05D9\u05E6\u05D5\u05D0. \u05D4\u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3 \u05D5\u05D4\u05E7\u05D5\u05D1\u05E5 \u05D1\u05E1\u05E7\u05E6'\u05D0\u05E4 \u05DC\u05D0 \u05DE\u05E9\u05EA\u05E0\u05D9\u05DD."}))}function U_(){let i=Si.size;if(!i)return;let t=ts(Me),e=Uy(t,[...Si],Sc()),n=!ns;fe(()=>{ut.cut=Ly(Me,ut.cut,e,n),Object.keys(ut.cut).length||delete ut.cut},"base"),Pr=null,Er([]);let s=i===1?"\u05E7\u05D5 \u05D0\u05D7\u05D3":hc(i)+" \u05E7\u05D5\u05D5\u05D9\u05DD";$e(n?`${i===1?"\u05E0\u05DE\u05D7\u05E7":"\u05E0\u05DE\u05D7\u05E7\u05D5"} ${s}. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D7\u05D6\u05D9\u05E8 \u05E2\u05DD "\u05D1\u05D9\u05D8\u05D5\u05DC \u05E4\u05E2\u05D5\u05DC\u05D4" \u05D0\u05D5 \u05D1\u05DC\u05E9\u05D5\u05E0\u05D9\u05EA \u05D4\u05E9\u05D7\u05D6\u05D5\u05E8`:`${i===1?"\u05D4\u05D5\u05D7\u05D6\u05E8":"\u05D4\u05D5\u05D7\u05D6\u05E8\u05D5"} ${s}`)}function GA(){if(!Ye)return;let i=Ye,t=ts(Me),e=Sc(),n=new Set(Si);if(Ye=null,i.moved){let r=nt.linesIn(Math.min(i.x,i.x1),Math.min(i.y,i.y1),Math.max(i.x,i.x1),Math.max(i.y,i.y1),e,i.x1<i.x);for(let a of r)i.off?n.delete(a):n.add(a);return Er(n)}let s=nt.lineAt(i.x,i.y,e);if(s===null)return Oe();if(i.twice){let r=new Set(e),a=n.has(s);for(let o of Em(t,Am(t,s,l=>r.has(l)),e))a?n.add(o):n.delete(o)}else{let r=!n.has(s)&&!i.off;for(let a of Em(t,[s],e))r?n.add(a):n.delete(a)}Er(n)}function WA(i){let t=nt.cam.matrixWorld.elements.join()+nt.cam.projectionMatrix.elements.join()+nt.W,e=t===Ar.key,n=s=>{let r="";for(let a of s){let o=nt.ends2(a);o&&(r+=`M${o[0].toFixed(1)} ${o[1].toFixed(1)}L${o[2].toFixed(1)} ${o[3].toFixed(1)}`)}return r};if(!e)clearTimeout(Ar.t),Ar.t=setTimeout(()=>{Ar={key:t,on:new Map,t:0},qt==="clean"&&Oe()},Ar.key?140:0);else{let s=a=>{let o=Ar.on.get(a);return o===void 0&&Ar.on.set(a,o=nt.lineSeen(a)),o},r=a=>a.length>2e4?a:a.filter(s);if(ns&&i("path",{d:n(r(nt.seenCut)),class:"gone"}),Si.size){let a=n(r([...Si]));i("path",{d:a,class:"marked halo"}),i("path",{d:a,class:"marked"})}}Pr!==null&&!Ye&&i("path",{d:n([Pr]),class:"nearline"}),Ye&&Ye.moved&&i("rect",{x:Math.min(Ye.x,Ye.x1),y:Math.min(Ye.y,Ye.y1),width:Math.abs(Ye.x1-Ye.x),height:Math.abs(Ye.y1-Ye.y),class:"box"+(Ye.x1<Ye.x?" touch":"")})}var Ge=[],is="",Kf=null,F_=()=>Ge.length>1?`\u05E0\u05D1\u05D7\u05E8\u05D5 ${Ge.length} \u05E4\u05E8\u05D9\u05D8\u05D9\u05DD \u05DE\u05D4\u05DE\u05D5\u05D3\u05DC`:Ge[0].kind==="face"?"\u05E0\u05D1\u05D7\u05E8 \u05DE\u05E9\u05D8\u05D7 \u05D0\u05D7\u05D3":Ge[0].kind==="body"?"\u05E0\u05D1\u05D7\u05E8 \u05D2\u05D5\u05E3 \u05D0\u05D7\u05D3":"\u05E0\u05D1\u05D7\u05E8\u05D4 \u05E7\u05D1\u05D5\u05E6\u05D4 \u05D0\u05D5 \u05E7\u05D5\u05DE\u05E4\u05D5\u05E0\u05E0\u05D8";function Ro(){Ge=[],is="",Kf=null,Eo&&qt==="select"&&(je.shut.paint=!0,Eo=!1,Po())}function bc(i){if(!i.length)return Ro();let t=!Ge.length;Ge=i,Kf=null,na("paint")||(Eo=!0,k_("paint")),t&&requestAnimationFrame(()=>{let e=Ut("[data-part=paint]");e&&Ge.length&&e.scrollIntoView({block:"nearest"})})}function XA(i,t,e){let n=nt.hit(i,t);if(!n){e||Ro();return}let s=Me.parts[n.part],r=is&&(s.key===is||s.key.startsWith(is+"/"));!e&&!r&&(is="");let a=s.alias&&Ge.find(c=>c.kind==="body"&&c.part===n.part),o=a||rc(Me,n,is),l=Ge.some(c=>c.k===o.k&&c.kind===o.kind);if(!e){l&&Ge.length===1||bc([o]);return}bc(l?Ge.filter(c=>c.k!==o.k||c.kind!==o.kind):[...Ge,o])}function qA(i,t,e){let n=nt.hit(i,t);if(!n)return;if(Me.parts[n.part].alias){let r=Of(Me,n.part);bc([...e?Ge.filter(a=>a.part!==n.part):[],r])}else{let r=Ge.length===1&&Ge[0];if(e||!r||r.kind!=="group"||!r.parts.includes(n.part))return;is=r.k,bc([rc(Me,n,is)])}Gt(),Oe()}function YA(){let i=Ge.length===1&&is;if(!i)return Ro();is=i.includes("/")?i.slice(0,i.lastIndexOf("/")):"",bc([ac(Me,i)])}function $A(){let i=new Set,t=new Set,e=de().paint;for(let n of Ge)for(let s of n.faces){let r=nt.look(Me.faces[s].part,s,e);i.add(r.t||""),t.add(r.m||"")}return{t:i.size===1?[...i][0]:void 0,m:t.size===1?[...t][0]:void 0}}function m_(i,t,e){let n=()=>{for(let s of Ge)Xy(Me,de().paint,s,i,t,(...r)=>nt.look(...r))};e?(n(),an("base")):(fe(n,"base"),Gt())}function ZA(){let i=Ge.filter(a=>a.kind!=="face"&&nc(Me,de().paint,a).built>.3);if(!i.length)return[];let t=i.map(a=>nc(Me,de().paint,a)),e=Math.max(...t.map(a=>a.built)),n=t[0].now,s=a=>`\u05D2\u05D5\u05D1\u05D4 ${Math.round(a*10)/10} \u05DE'`,r=Qn(s(n),Es(n,Math.max(.5,Math.round(e*.05)),Math.max(30,Math.ceil(e*3)),.5,a=>{for(let o of i)Pm(Me,de().paint,o,a);r.firstChild.textContent=s(a),an("all")}));return r.querySelector("input").setAttribute("aria-label","\u05D2\u05D5\u05D1\u05D4 \u05D4\u05E0\u05E4\u05D7 \u05D1\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4"),r.querySelector("input").addEventListener("change",()=>Gt()),r.title="\u05E8\u05E7 \u05D1\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4. \u05D4\u05DE\u05D5\u05D3\u05DC \u05D1\u05E1\u05E7\u05E6'\u05D0\u05E4 \u05DC\u05D0 \u05DE\u05E9\u05EA\u05E0\u05D4",[r,...t.some(a=>Math.abs(a.now-a.built)>.01)?[ot("button",{className:"ghost",textContent:"\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D2\u05D5\u05D1\u05D4 \u05D4\u05DE\u05E7\u05D5\u05E8\u05D9",onclick:()=>{fe(()=>{for(let a of i)Pm(Me,de().paint,a,nc(Me,de().paint,a).built)}),Gt()}})]:[]]}function JA(){let{t:i,m:t}=$A(),e=Kf??D_(i||xc||Cr);return Mi("\u05E6\u05D1\u05D9\u05E2\u05D4",ot("p",{textContent:F_()}),kA(["solid","x","h","none"],t===void 0?"":t||"solid",n=>m_(n)),...sg("base",i||(e==="plain"?To:Cr),(n,s)=>{O_(n,!0),m_("type",n,s)},{way:e,set:n=>{Kf=n,Gt()},now:i}),...ZA(),ot("button",{className:"ghost",textContent:"\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05D1\u05D7\u05D9\u05E8\u05D4",title:"Esc",onclick:()=>{Ro(),Gt(),Oe()}}))}var O_=(i,t)=>{la(i)||Nr(i)?xc=i:(xc=null,Cr=i),t||Gt()};function KA(i,t){return[...ut.fillTypes.map(e=>N_(ut.fillTypes,e,e.id===i,()=>t(e.id),[ot("div",{className:"sub"},Js("\u05D2\u05E8\u05D3\u05D9\u05D0\u05E0\u05D8",e.grad,n=>fe(()=>{e.grad=n})),Js("\u05D1\u05DE\u05E7\u05E8\u05D0",!e.hide,n=>fe(()=>{e.hide=!n},"marks")))])),ot("button",{className:"ghost",textContent:"+ \u05D9\u05D9\u05E2\u05D5\u05D3",onclick:()=>{let e=pi();fe(()=>ut.fillTypes.push({id:e,name:"\u05D9\u05D9\u05E2\u05D5\u05D3 \u05D7\u05D3\u05E9",color:"#c9a227",grad:!1})),t(e)}})]}var Mi=(i,...t)=>({t:i,k:t}),sa={views:"\u05DE\u05D1\u05D8\u05D9\u05DD \u05D5\u05E9\u05DB\u05D1\u05D5\u05EA",item:"\u05D0\u05DC\u05DE\u05E0\u05D8",paint:"\u05E6\u05D1\u05D9\u05E2\u05D4",style:"\u05E1\u05D2\u05E0\u05D5\u05DF"},mc=Object.keys(sa),B_="axo-panel-v1",je={order:mc,gone:{},shut:{views:!0,paint:!0}},Xf=!1,Eo=!1;try{let i=JSON.parse(localStorage.getItem(B_));i&&(je={order:[...i.order.filter(t=>sa[t]),...mc.filter(t=>!i.order.includes(t))],gone:i.gone||{},shut:i.shut||{}})}catch{}var Po=()=>{try{localStorage.setItem(B_,JSON.stringify(je))}catch{}},na=i=>!je.gone[i]&&!je.shut[i];function k_(i){na(i)||(je.gone[i]&&$e(`"${sa[i]}" \u05D4\u05D5\u05D7\u05D6\u05E8 \u05DC\u05E4\u05D0\u05E0\u05DC`),delete je.gone[i],delete je.shut[i],Po())}function g_(i){i==="paint"&&(Eo=!1),je.shut[i]?delete je.shut[i]:je.shut[i]=!0,Po(),Gt()}var z_=i=>{je.order=i,Po(),Gt()};function jA(i,t){if(i.button)return;i.preventDefault();let e=i.clientY,n=Ut(".choices"),s=f=>n.querySelector(`[data-row="${f}"]`),r=je.order.indexOf(t),a=s(je.order[1]).offsetTop-s(je.order[0]).offsetTop,o=je.order,l=!1,c=f=>{if(!l){if(Math.abs(f.clientY-e)<4)return;l=!0,n.classList.add("sorting"),s(t).classList.add("held")}let d=je.order.filter(g=>g!==t);d.splice(Math.max(0,Math.min(d.length,r+Math.round((f.clientY-e)/a))),0,t),o=d,o.forEach((g,y)=>{s(g).style.order=y+1})},h=f=>{removeEventListener("pointermove",c),removeEventListener("pointerup",h),removeEventListener("pointercancel",h),removeEventListener("keydown",u,!0),l&&(f.type==="pointerup"?z_(o):Gt())},u=f=>{f.key==="Escape"&&(f.preventDefault(),f.stopPropagation(),h(f))};addEventListener("pointermove",c),addEventListener("pointerup",h),addEventListener("pointercancel",h),addEventListener("keydown",u,!0)}function QA(i,t){let e=[...je.order],n=e.indexOf(i),s=n+t;s<0||s>=e.length||(e.splice(n,1),e.splice(s,0,i),z_(e),Ut(`[data-row="${i}"] .grab`).focus())}var V_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',tE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/></svg>',eE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16l-6.200 7.500V19l-3.600-2v-4.500z"/></svg>';function nE(i,{t,k:e}){let n=na(i);return ot("section",{"data-part":i},ot("div",{className:"head",onclick:()=>g_(i)},ot("button",{className:"fold",innerHTML:V_,title:n?"\u05E1\u05D2\u05D9\u05E8\u05D4":"\u05E4\u05EA\u05D9\u05D7\u05D4","aria-label":sa[i],"aria-expanded":String(n),onclick:s=>{s.stopPropagation(),g_(i),Ut(`[data-part="${i}"] .fold`).focus()}}),ot("h2",{textContent:t})),...n?[ot("div",{className:"body"},...e)]:[])}function iE(){let i=mc.filter(t=>!je.gone[t]).length;return ot("div",{className:"filter"},ot("button",{id:"filter",innerHTML:eE+`<span>\u05E1\u05D9\u05E0\u05D5\u05DF${i<mc.length?` (${i} \u05DE\u05EA\u05D5\u05DA ${mc.length})`:""}</span>`,title:"\u05D0\u05D9\u05DC\u05D5 \u05D7\u05DC\u05E7\u05D9\u05DD \u05D9\u05D5\u05E4\u05D9\u05E2\u05D5 \u05D1\u05E4\u05D0\u05E0\u05DC, \u05D5\u05D1\u05D0\u05D9\u05D6\u05D4 \u05E1\u05D3\u05E8","aria-expanded":String(Xf),onclick:()=>{Xf=!Xf,Gt(),Ut("#filter").focus()}}),...Xf?[ot("div",{className:"choices",role:"group","aria-label":"\u05DE\u05D4 \u05DC\u05D4\u05E6\u05D9\u05D2 \u05D1\u05E4\u05D0\u05E0\u05DC"},...je.order.map(t=>ot("div",{className:"choice","data-row":t},Js(sa[t],!je.gone[t],e=>{e?(delete je.gone[t],delete je.shut[t]):je.gone[t]=!0,Po(),Gt()}),ot("button",{className:"grab",innerHTML:tE,title:"\u05D2\u05E8\u05D9\u05E8\u05D4 \u05DC\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05E1\u05D3\u05E8","aria-label":`\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05DE\u05D9\u05E7\u05D5\u05DD \u05E9\u05DC ${sa[t]}, \u05D7\u05E6\u05D9\u05DD \u05DC\u05DE\u05E2\u05DC\u05D4 \u05D5\u05DC\u05DE\u05D8\u05D4`,onpointerdown:e=>jA(e,t),onkeydown:e=>{(e.key==="ArrowUp"||e.key==="ArrowDown")&&(e.preventDefault(),QA(t,e.key==="ArrowUp"?-1:1))}}))))]:[])}function Gt(){document.querySelectorAll("#tools [data-t]").forEach(o=>o.setAttribute("aria-pressed",o.dataset.t===qt)),Ut("#hint").textContent=L_[qt][1],Ge.length&&(jt||qt!=="select")&&Ro();let i=ut.style,t={},e=jt&&di(jt),n=de();if(na("views")&&(t.views=hE()),e){let o=(c,h,u="marks")=>{fe(()=>{e[c]=h},u),Gt()},l=[];e.kind==="arrow"&&l.push(...d_(e.type,c=>o("type",c)),...__(e),ot("button",{textContent:"\u05D4\u05D9\u05E4\u05D5\u05DA \u05DB\u05D9\u05D5\u05D5\u05DF",onclick:()=>o("pts",[...e.pts].reverse())})),e.kind==="area"&&l.push(ot("p",{textContent:`\u05E9\u05D8\u05D7: ${Math.round(xE(nt.areaLine(e))).toLocaleString()} \u05DE"\u05E8 (\u05D1\u05D4\u05D9\u05D8\u05DC)`}),...sg("area",e.type,(c,h)=>{h?(e.type=c,an("marks")):o("type",c)}),...__(e)),e.kind==="pin"&&l.push(C_(e.icon,c=>o("icon",c)),...E_(e.icon,e,!0),...M_(e,c=>{fe(c,"marks"),Gt()},()=>an("marks"))),e.kind==="text"&&l.push(...x_(e,c=>{fe(c,"marks"),Gt()},()=>an("marks"))),e.kind==="shape"&&l.push(...S_(e,c=>{fe(c,"marks"),Gt()},()=>an("marks"))),e.kind==="scatter"&&l.push(...y_(e,()=>an("marks"))),l.push(pE(),rE(e),...mE(e),ot("button",{className:"danger",textContent:"\u05DE\u05D7\u05D9\u05E7\u05D4",onclick:Ac})),t.item=Mi({arrow:"\u05D7\u05E5 \u05E0\u05D1\u05D7\u05E8",area:"\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF \u05E0\u05D1\u05D7\u05E8",pin:"\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05E0\u05D1\u05D7\u05E8",text:"\u05D8\u05E7\u05E1\u05D8 \u05E0\u05D1\u05D7\u05E8",scatter:"\u05E9\u05D5\u05E8\u05D4 \u05E0\u05D1\u05D7\u05E8\u05EA",shape:"\u05E6\u05D5\u05E8\u05D4 \u05E0\u05D1\u05D7\u05E8\u05EA"}[e.kind],...l)}let s=()=>Ge.length?JA():Mi("\u05E6\u05D1\u05D9\u05E2\u05D4",ot("p",{className:"dim",textContent:"\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05D2\u05D5\u05E3 \u05D0\u05D5 \u05DE\u05E9\u05D8\u05D7 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4, \u05D5\u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D9\u05D5\u05E4\u05D9\u05E2\u05D5 \u05DB\u05D0\u05DF. \u05D0\u05EA \u05E6\u05D1\u05E2 \u05D4\u05E7\u05E8\u05E7\u05E2 \u05DE\u05E9\u05E0\u05D9\u05DD \u05EA\u05D7\u05EA \u05E1\u05D2\u05E0\u05D5\u05DF \u2190 \u05E8\u05E7\u05E2."}),ot("button",{className:"ghost",textContent:"\u05D4\u05D7\u05D6\u05E8\u05EA \u05DB\u05DC \u05D4\u05DE\u05D5\u05E1\u05EA\u05E8\u05D9\u05DD \u05D5\u05D4\u05E9\u05E7\u05D5\u05E4\u05D9\u05DD",disabled:!Object.values(n.paint).some(o=>o.m),onclick:()=>fe(()=>{for(let o in n.paint)delete n.paint[o].m,Object.keys(n.paint[o]).length||delete n.paint[o]},"base")}));na("paint")&&(t.paint=s()),e||(qt==="clean"?t.item=HA():qt==="area"?t.item=Mi("\u05E6\u05D1\u05E2 \u05D4\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF",v_(),...sg("area",xc||Cr,O_)):qt==="arrow"||qt==="vert"?t.item=Mi("\u05E1\u05D5\u05D2 \u05D7\u05E5",...qt==="arrow"?[v_()]:[],...d_(yc,o=>{yc=o,Gt()})):qt==="pin"?t.item=Mi("\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF",C_(dc,o=>{dc=o,Gt()}),...E_(dc,Qm),...M_(Qm,o=>{o(),Gt()},()=>{})):qt==="shape"?(Y_(),t.item=Mi("\u05E6\u05D5\u05E8\u05D5\u05EA",...S_(_c,o=>{o(),Gt()},()=>{}))):qt==="text"?t.item=Mi("\u05D8\u05E7\u05E1\u05D8",...x_(pc,o=>{o(),ae=null,Gt(),Oe()},()=>{})):qt==="scatter"?t.item=Mi("\u05E2\u05E6\u05D9\u05DD, \u05D0\u05E0\u05E9\u05D9\u05DD \u05D5\u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA",Rr({tree:"\u05E2\u05E6\u05D9\u05DD",man:"\u05D0\u05E0\u05E9\u05D9\u05DD",car:"\u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA"},Yf.what,o=>{Yf=P_[o],Gt()}),...y_(Yf,()=>{})):t.item=Mi("\u05D0\u05DC\u05DE\u05E0\u05D8",ot("p",{className:"dim",textContent:Ge.length?`${F_()}. \u05E2\u05D5\u05E8\u05DB\u05D9\u05DD \u05EA\u05D7\u05EA "\u05E6\u05D1\u05D9\u05E2\u05D4". Shift \u05DE\u05D5\u05E1\u05D9\u05E3 \u05D0\u05D5 \u05DE\u05D5\u05E8\u05D9\u05D3, \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05E0\u05DB\u05E0\u05E1\u05EA \u05E4\u05E0\u05D9\u05DE\u05D4, Esc \u05D7\u05D5\u05D6\u05E8.`:"\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D2\u05D5\u05E3 \u05D0\u05D5 \u05E2\u05DC \u05D0\u05DC\u05DE\u05E0\u05D8 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4, \u05D0\u05D5 \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05DB\u05DC\u05D9 \u05DE\u05D4\u05E1\u05E8\u05D2\u05DC."}),...Ks&&qt==="select"?[ot("button",{textContent:`\u05D4\u05D3\u05D1\u05E7\u05EA "${ra(Ks.it)}" \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E7\u05D5\u05DD`,title:"Ctrl+V",onclick:ld})]:[]));let r=(o,l,c,h,u,f="base")=>Qn(o,Es(i[l],c,h,u,d=>{i[l]=d,an(f)}));na("style")&&(t.style=Mi("\u05E1\u05D2\u05E0\u05D5\u05DF",Rr(Object.fromEntries(Object.entries(Dr).map(([o,l])=>[o,l.name])),i.preset,o=>{fe(()=>{Object.assign(i,Dr[o],{preset:o})}),Gt()}),r("\u05DB\u05D9\u05D5\u05D5\u05DF \u05D4\u05E6\u05DC","az",0,360,1),r("\u05D2\u05D5\u05D1\u05D4 \u05D4\u05E9\u05DE\u05E9","el",15,80,1),r("\u05E2\u05D5\u05E6\u05DE\u05EA \u05E6\u05DC","shadow",0,1,.02),r("\u05E8\u05DB\u05D5\u05EA \u05E6\u05DC","blur",0,1,.02),r("\u05D4\u05E6\u05DC\u05DC\u05D4 \u05D1\u05D9\u05DF \u05E0\u05E4\u05D7\u05D9\u05DD","ao",0,1,.02),r("\u05D4\u05E6\u05DC\u05DC\u05D4 \u05E2\u05DC \u05D4\u05E4\u05D0\u05D5\u05EA","face",0,1,.02),r("\u05D8\u05D5\u05D5\u05D7 \u05D4\u05D4\u05E6\u05DC\u05DC\u05D4","reach",2,24,.5),r("\u05D7\u05D5\u05DD \u05D4\u05D0\u05D5\u05E8","warm",0,1,.02),ot("div",{className:"swatches",role:"group","aria-labelledby":"sw-title"},ot("span",{id:"sw-title",textContent:"\u05E6\u05D1\u05E2\u05D9\u05DD"}),ot("div",{},...[["\u05E7\u05D5\u05D5\u05D9\u05DD","edge","lines"],["\u05E0\u05E4\u05D7\u05D9\u05DD","base","solids"],["\u05E8\u05E7\u05E2","ground","ground"]].map(([o,l,c])=>{let h=ot("button",{className:"swatch","data-tip":o,"aria-label":o,id:c,"aria-expanded":String(wo===l),innerHTML:rd[l],onclick:()=>{wo=wo===l?null:l,Gt(),Ut("#"+h.id).focus()}});return h.style.setProperty("--c",i[l]),h}))),...wo==="edge"?[ot("div",{className:"lines",role:"group","aria-label":"\u05E7\u05D5\u05D5\u05D9\u05DD"},ot("div",{className:"paint"},Gi("edge","\u05E6\u05D1\u05E2 \u05D4\u05E7\u05D5",i.edge,o=>{i.edge=o,Ut("#lines").style.setProperty("--c",o),an("base")})),r("\u05E2\u05D5\u05D1\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD","edgeW",0,3,.1),r("\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8 \u05D7\u05D9\u05E6\u05D5\u05E0\u05D9","sil",0,9,.1),r("\u05E1\u05E7\u05D9\u05E6\u05EA\u05D9","sketch",0,1,.02))]:[],...wo==="base"?[ot("div",{className:"lines",role:"group","aria-label":"\u05E0\u05E4\u05D7\u05D9\u05DD"},ot("div",{className:"paint"},Gi("base","\u05E6\u05D1\u05E2 \u05D4\u05E0\u05E4\u05D7\u05D9\u05DD",i.base,o=>{i.base=o,Ut("#solids").style.setProperty("--c",o),an("base")})),Js("\u05E6\u05D1\u05E2\u05D9\u05DD \u05DE\u05E7\u05D5\u05E8\u05D9\u05D9\u05DD \u05DE\u05D4\u05DE\u05D5\u05D3\u05DC",i.materials,o=>fe(()=>{i.materials=o},"base")))]:[],...wo==="ground"?[ot("div",{className:"lines",role:"group","aria-label":"\u05E8\u05E7\u05E2"},ot("div",{className:"paint"},Gi("ground","\u05E6\u05D1\u05E2 \u05D4\u05E8\u05E7\u05E2",i.ground,o=>{i.ground=o,Ut("#ground").style.setProperty("--c",o),an("base")})),Js("\u05DE\u05E9\u05D8\u05D7 \u05E7\u05E8\u05E7\u05E2",i.groundOn,o=>fe(()=>{i.groundOn=o},"base")),r("\u05D3\u05D4\u05D9\u05D9\u05D4 \u05D1\u05E9\u05D5\u05DC\u05D9\u05D9\u05DD","vignette",0,1,.02,"view"),Js("\u05DE\u05E7\u05E8\u05D0",i.legend,o=>fe(()=>{i.legend=o},"marks")))]:[]));let a=Ut("#panel").scrollTop;Ut("#panel").replaceChildren(iE(),...je.order.filter(o=>!je.gone[o]).map(o=>nE(o,t[o]||Mi(sa[o])))),Ut("#panel").scrollTop=a}var H_=(i,t,e)=>[Rr({lie:"\u05E2\u05DC \u05D4\u05DE\u05E9\u05D8\u05D7",stand:"\u05DE\u05D5\u05DC \u05D4\u05E6\u05D5\u05E4\u05D4"},i.stand?"stand":"lie",n=>{n==="stand"!=!!i.stand&&t(()=>{i.stand=n==="stand",i.id&&e(),delete i.z})}),...i.stand?[Js("\u05E7\u05D5 \u05E9\u05DE\u05D7\u05D1\u05E8 \u05DC\u05E7\u05E8\u05E7\u05E2",i.stem!==!1,n=>t(()=>{i.stem=n}))]:[]];function x_(i,t,e){let n=()=>{let s=i.pts.map(r=>nt.toLocal(r));if(i.stand)i.pts=[nt.toWorld(s.length>1?s[0].clone().lerp(s[1],.5):s[0])];else{let r=nt.normal(i.n),a=nt.facing()[0];a.addScaledVector(r,-a.dot(r)).normalize().multiplyScalar(nt.unit*6),i.pts=[s[0].clone().sub(a),s[0].clone().add(a)].map(o=>nt.toWorld(o))}Ke=null};return[Qn("\u05D8\u05E7\u05E1\u05D8",ot("input",{type:"text",value:i.text,onchange:s=>{i.id&&aa(),i.text=s.target.value,e()}})),...H_(i,t,n),Qn("\u05D2\u05D5\u05D3\u05DC",Es(i.size,.6,8,.1,s=>{i.size=s,e()})),ot("div",{className:"paint"},Gi("text","\u05E6\u05D1\u05E2 \u05D4\u05D8\u05E7\u05E1\u05D8",i.color,s=>{i.color=s,e()}),ot("i"),Gi("area","\u05E6\u05D1\u05E2 \u05D4\u05E8\u05E7\u05E2",i.bg||"#ffffff",s=>{i.bg=s,i.plate=!0,Ut("[data-none=plate]").setAttribute("aria-pressed","false"),e()}),ot("button",{className:"swatch",innerHTML:rd.noFill,"data-tip":"\u05D1\u05DC\u05D9 \u05E8\u05E7\u05E2","aria-label":"\u05D1\u05DC\u05D9 \u05E8\u05E7\u05E2","data-none":"plate","aria-pressed":!i.plate,onclick:()=>{t(()=>{i.plate=!i.plate,i.bg=i.bg||"#ffffff"}),Ut("[data-none=plate]").focus()}}))]}var y_=(i,t)=>[Qn("\u05DE\u05E8\u05D5\u05D5\u05D7",Es(i.gap,1.5,i.what==="car"?60:25,.5,e=>{i.gap=e,t()})),Qn("\u05D2\u05D5\u05D1\u05D4",Es(i.h,i.what==="tree"?2:1,i.what==="tree"?18:5,.25,e=>{i.h=e,t()})),ot("div",{className:"paint"},Gi(i.what==="tree"?"tree":"man",{tree:"\u05E6\u05D1\u05E2 \u05D4\u05E2\u05E6\u05D9\u05DD",car:"\u05E6\u05D1\u05E2 \u05D4\u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA"}[i.what]||"\u05E6\u05D1\u05E2 \u05D4\u05D0\u05E0\u05E9\u05D9\u05DD",i.color,e=>{i.color=e,t()}))],sE={front:["\u05D4\u05D1\u05D0\u05D4 \u05DC\u05E7\u05D3\u05DE\u05D4",'<path class="s" d="M4 4h16v2.200H4z"/><path d="M12 20V9.500M7.500 14 12 9.500l4.500 4.500"/>'],up:["\u05E7\u05D3\u05D9\u05DE\u05D4",'<path d="M12 19V6M7 11l5-5 5 5"/>'],down:["\u05D0\u05D7\u05D5\u05E8\u05D4",'<path d="M12 5v13M7 13l5 5 5-5"/>'],back:["\u05D4\u05E2\u05D1\u05E8\u05D4 \u05DC\u05E8\u05E7\u05E2",'<path class="s" d="M4 17.800h16V20H4z"/><path d="M12 4v10.500M7.500 10l4.500 4.500 4.500-4.500"/>']},G_=(i,t)=>Py(de().items,i,t,(e,n)=>nt.overlaps(e,n));function W_(i){let t=jt&&di(jt);if(!t)return;let e=G_(t,i);if(e===null)return $e(i==="front"||i==="up"?"\u05D0\u05D9\u05DF \u05DE\u05E2\u05DC\u05D9\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8 \u05D7\u05D5\u05E4\u05E3":"\u05D0\u05D9\u05DF \u05DE\u05EA\u05D7\u05EA\u05D9\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8 \u05D7\u05D5\u05E4\u05E3");fe(()=>Iy(de().items,t,e),"marks"),Gt()}var rE=i=>ot("div",{className:"order",role:"group","aria-label":"\u05E1\u05D3\u05E8"},ot("span",{textContent:"\u05E1\u05D3\u05E8"}),...Object.entries(sE).map(([t,[e,n]])=>ot("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`,"data-tip":e,"aria-label":e,"data-order":t,disabled:G_(i,t)===null,onclick:()=>{W_(t);let s=Ut(`[data-order=${t}]`);s&&s.focus()}})));function __(i){if(i.vertical)return[];let t=o=>i.kind==="area"||o>0&&o<i.pts.length-1,e=i.pts.map((o,l)=>l).filter(t),n=o=>o.every(l=>vr(i,l))?"sharp":o.some(l=>vr(i,l))?"":"round",s=(o,l)=>{fe(()=>X_(i,o,l==="sharp"),"marks"),Gt()},r={sharp:"\u05D7\u05D3\u05D5\u05EA",round:"\u05DE\u05E2\u05D5\u05D2\u05DC\u05D5\u05EA"},a=[];return e.length&&a.push(Qn("\u05DB\u05DC \u05D4\u05E4\u05D9\u05E0\u05D5\u05EA",Rr(r,n(e),o=>s(e,o))),Qn("\u05E8\u05D3\u05D9\u05D5\u05E1",Es(i.round??.7,.05,1,.05,o=>{i.round=o,an("marks")}))),Ke!==null&&t(Ke)&&a.push(Qn("\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05E9\u05E0\u05D1\u05D7\u05E8\u05D4",Rr({sharp:"\u05D7\u05D3\u05D4",round:"\u05DE\u05E2\u05D5\u05D2\u05DC\u05EA"},n([Ke]),o=>s([Ke],o)))),Ke!==null&&a.push(ot("button",{textContent:"\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4",disabled:i.pts.length<=jf(i),onclick:()=>og(Ke)})),a}function X_(i,t,e){i.straight&&(i.pts.forEach(n=>{n[3]=1}),delete i.straight),t.forEach(n=>{i.pts[n][3]=e?1:2})}var jf=i=>({area:3,scatter:1,pin:1})[i.kind]||2,ad=i=>["arrow","area","scatter"].includes(i.kind)&&!i.vertical;function og(i){let t=di(jt);if(t){if(t.pts.length===1)return Ac();if(!ad(t)||t.pts.length<=jf(t))return $e(`\u05E6\u05E8\u05D9\u05DA \u05DC\u05E4\u05D7\u05D5\u05EA ${jf(t)} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05DC\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05DB\u05D5\u05DC: \u05D1\u05D7\u05D9\u05E8\u05D4 \u05DE\u05D7\u05D3\u05E9 \u05D5\u05BEDelete`,!0);fe(()=>t.pts.splice(i,1),"marks"),Ke=Math.min(i,t.pts.length-1),Gt(),Oe()}}var v_=()=>Js("\u05DB\u05DC \u05E0\u05E7\u05D5\u05D3\u05D4 \u05E0\u05E6\u05DE\u05D3\u05EA \u05DC\u05DE\u05E9\u05D8\u05D7 \u05E9\u05DE\u05EA\u05D7\u05EA\u05D9\u05D4",tg,i=>{tg=i});function M_(i,t,e){return q_(Nf(i,ut.style.pin==="solid"),i,t,e)}function q_(i,t,e,n){let s=(r,a,o,l)=>[Gi(a,r,i[a],c=>{t[a]=c,t[o]&&(delete t[o],Ut(`[data-none=${a}]`).setAttribute("aria-pressed","false")),n()}),ot("button",{className:"swatch",innerHTML:rd[o],"data-tip":l,"aria-label":l,"data-none":a,"aria-pressed":!!t[o],onclick:()=>{e(()=>{t[o]?delete t[o]:t[o]=!0}),Ut(`[data-none=${a}]`).focus()}})];return[ot("div",{className:"paint"},...s("\u05E6\u05D1\u05E2 \u05D4\u05DE\u05D9\u05DC\u05D5\u05D9","fill","noFill","\u05DE\u05D9\u05DC\u05D5\u05D9 \u05E9\u05E7\u05D5\u05E3"),ot("i"),...s("\u05E6\u05D1\u05E2 \u05E7\u05D5 \u05D4\u05DE\u05EA\u05D0\u05E8","line","noLine","\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8 \u05E9\u05E7\u05D5\u05E3"))]}var Y_=()=>{if(!_c.w){let i=Math.max(1,Math.round(nt.unit*10));Object.assign(_c,{w:i,d:i})}};function S_(i,t,e){let n=Math.max(i.w,i.d,Math.ceil(nt.unit*60)),s=(a,o,l=.5,c=n,h=.5)=>Qn(a,Es(i[o]||0,l,c,h,u=>{i[o]=u,e()})),r=a=>`<svg viewBox="-.62 -.62 1.24 1.24" aria-hidden="true"><path d="M${a.map(([o,l])=>o.toFixed(3)+" "+(-l).toFixed(3)).join("L")}Z"/></svg>`;return[ot("div",{className:"icons shapes"},...Object.entries(Uf).map(([a,[o,l]])=>ot("button",{innerHTML:r(l),"data-tip":o,"aria-label":o,"aria-pressed":a===i.shape,onclick:()=>t(()=>{i.shape=a})}))),...H_(i,t,()=>{i.rot=i.stand?0:i.turn||0}),s("\u05E8\u05D5\u05D7\u05D1","w"),s(i.stand?"\u05D2\u05D5\u05D1\u05D4":"\u05D0\u05D5\u05E8\u05DA","d"),...i.id?[s("\u05E1\u05D9\u05D1\u05D5\u05D1","rot",0,360,1)]:[],...q_(i,i,t,e),...i.noLine?[]:[s("\u05E2\u05D5\u05D1\u05D9 \u05D4\u05DE\u05EA\u05D0\u05E8","lw",.5,6,.1)]]}function gc(i){let t=de(),e=Pf(i),n=Hn(i,t.hide);fe(()=>{t.items.push(i),n&&delete t.hide[e]},"marks"),n&&$e(`\u05D4\u05E9\u05DB\u05D1\u05D4 "${Im[e.slice(2)]}" \u05D4\u05D9\u05D9\u05EA\u05D4 \u05DE\u05D5\u05E1\u05EA\u05E8\u05EA \u05D1\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4 \u05D5\u05D4\u05D5\u05E6\u05D2\u05D4 \u05DE\u05D7\u05D3\u05E9`),na("views")&&Gt()}var aE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle class="s" cx="12" cy="12" r="2.800"/><path class="off" d="M4 20 20 4"/></svg>',Tr=new Set,qf=null,b_=0;function ra(i){let t=e=>(e.find(n=>n.id===i.type)||Nr(i.type)&&{name:"\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4: "+Qs[oa(i.type).p]}||{name:"\u05E6\u05D1\u05E2 \u05D7\u05D5\u05E4\u05E9\u05D9"}).name;return{pin:()=>i.icon==="letter"?`\u05D0\u05D5\u05EA ${i.letter||"\u05D0"}`:_r[i.icon]?_r[i.icon][0]:(ut.icons.find(e=>e.id===i.icon)||{name:"\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF"}).name,text:()=>i.text,arrow:()=>t(ut.arrowTypes),area:()=>t(ut.fillTypes),shape:()=>Uf[i.shape][0],scatter:()=>i.pts.length>1?"\u05E9\u05D5\u05E8\u05D4":"\u05D1\u05D5\u05D3\u05D3"}[i.kind]()}function w_(i,t=null){ut.cur=i,qt="select",ae=null,Ke=null,jt=t&&di(t)&&!Hn(di(t),de().hide)?t:null,Tc()}var oE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 19.500l1-4.500L16 4.500l3.500 3.500L9 18.500zM13.500 7l3.500 3.500"/></svg>',lE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 7h15M9 7V4.500h6V7M6.500 7l1 13h9l1-13M10 10.500v6M14 10.500v6"/></svg>',fc=null;function T_(i){fc=i,Gt();let t=Ut(".rename");t.focus(),t.select()}async function cE(i){let t=ut.schemes.find(o=>o.id===i),e=t.items.length,n=Object.keys(t.paint).length,s=[...e?[e===1?"\u05D0\u05DC\u05DE\u05E0\u05D8 \u05D0\u05D7\u05D3 \u05E9\u05E1\u05D5\u05DE\u05DF":`${e} \u05D0\u05DC\u05DE\u05E0\u05D8\u05D9\u05DD \u05E9\u05E1\u05D5\u05DE\u05E0\u05D5`]:[],...n?[n===1?"\u05E6\u05D1\u05D9\u05E2\u05D4 \u05D0\u05D7\u05EA":`${n} \u05E6\u05D1\u05D9\u05E2\u05D5\u05EA`]:[]];Ut("#sure h2").textContent=`\u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05EA \u05D4\u05DE\u05D1\u05D8 "${t.name}"?`,Ut("#sure p").textContent=(s.length?`\u05D9\u05D9\u05DE\u05D7\u05E7\u05D5 \u05D2\u05DD ${s.join(" \u05D5\u05BE")}. `:"")+'\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05D7\u05D6\u05E8 \u05E2\u05DD "\u05D1\u05D9\u05D8\u05D5\u05DC \u05E4\u05E2\u05D5\u05DC\u05D4".';let r=Ut("#sure");if(r.returnValue="",r.showModal(),await new Promise(o=>r.addEventListener("close",o,{once:!0})),r.returnValue!=="yes")return;let a=ut.schemes.findIndex(o=>o.id===i);a<0||ut.schemes.length<2||(a===ut.cur&&(jt=ae=null,Ke=null),fe(()=>{ut.schemes.splice(a,1),(a<ut.cur||a===ut.cur&&a>0)&&ut.cur--}),Co(),Gt(),$e(`\u05D4\u05DE\u05D1\u05D8 "${t.name}" \u05E0\u05DE\u05D7\u05E7`))}var uE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.500h4l1.700-2.500h6.600L17 7.500h4v11.500H3z"/><circle cx="12" cy="13" r="3.600"/></svg>';function hE(){qf!==de().id&&(Tr.delete(qf),qf=de().id,Tr.add(qf));let i=l=>{Gt();let c=document.querySelector(`[data-k="${CSS.escape(l)}"]`);c&&c.focus({preventScroll:!0})},t=(l,c,h)=>{fe(()=>{h();let u=jt&&di(jt);u&&Hn(u,de().hide)&&(jt=null,Ke=null)},c),i(l)},e=(l,c,h,u,f,d="layer")=>ot("button",{className:d,innerHTML:aE,"data-k":l,"aria-pressed":c,"aria-label":h,title:c?"\u05D4\u05E1\u05EA\u05E8\u05D4":"\u05D4\u05E6\u05D2\u05D4",onclick:u},...f?[ot("span",{textContent:f})]:[]),n=(l,c)=>ot("button",{className:"caret",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',"data-k":">"+l,"aria-expanded":Tr.has(l),"aria-label":"\u05E4\u05EA\u05D9\u05D7\u05EA "+c,onclick:()=>{Tr.has(l)?Tr.delete(l):Tr.add(l),i(">"+l)}}),s=ut.schemes.map((l,c)=>{let h=l.hide||{},u=l.id,f=(g,y)=>t(`${u}|${g}`,y,()=>{l.hide={...l.hide},l.hide[g]?delete l.hide[g]:l.hide[g]=!0}),d=[];if(Tr.has(u)){for(let[g,y]of R_)d.push(ot("div",{className:"leaf"},e(`${u}|${g}`,!h[g],y,()=>f(g,"all"),y)));for(let[g,y]of Object.entries(Im)){let m="d:"+g,p=l.items.filter(w=>Pf(w)===m),_=`${u}|${m}`,M={},v=p.filter(w=>w.off).length;if(!p.length)continue;let b=e(_,!h[m],y,()=>f(m,"marks"),y);if(b.append(ot("small",{textContent:v&&!h[m]?`${p.length-v} \u05DE\u05EA\u05D5\u05DA ${p.length}`:p.length})),d.push(ot("div",{className:"leaf"},n(_,y),b)),Tr.has(_))for(let w of p){let x=ra(w),S=p.filter(T=>ra(T)===x).length>1,A=S?`${x} ${M[x]=(M[x]||0)+1}`:x,E=u+"|"+w.id;d.push(ot("div",{className:"one"+(h[m]?" dim":"")},e(E,!w.off,"\u05D4\u05E6\u05D2\u05EA "+A,()=>t(E,"marks",()=>{w.off?delete w.off:w.off=!0}),"","eye"),ot("button",{className:"pick",textContent:A,"aria-pressed":w.id===jt,title:"\u05D1\u05D7\u05D9\u05E8\u05D4 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4",onclick:()=>w_(c,w.id)})))}}}return ot("div",{className:"view"+(c===ut.cur?" on":"")},ot("div",{className:"folder"},n(u,l.name),...fc===u?[ot("input",{type:"text",className:"rename",value:l.name,"aria-label":"\u05E9\u05DD \u05D4\u05DE\u05D1\u05D8",onkeydown:g=>{g.stopPropagation(),g.key==="Enter"?g.target.blur():g.key==="Escape"&&(fc=null,i("="+u))},onblur:g=>{if(fc!==u)return;fc=null;let y=g.target.value.trim();y&&y!==l.name&&fe(()=>{l.name=y},"marks"),Co(),setTimeout(()=>i("="+u))}})]:[ot("button",{className:"name",textContent:l.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD",title:"\u05DE\u05E2\u05D1\u05E8 \u05DC\u05DE\u05D1\u05D8","aria-pressed":c===ut.cur,onclick:()=>w_(c),ondblclick:()=>T_(u)}),ot("button",{className:"act",innerHTML:oE,"data-k":"="+u,"aria-label":"\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05E9\u05DD \u05E9\u05DC "+l.name,title:"\u05E9\u05D9\u05E0\u05D5\u05D9 \u05E9\u05DD",onclick:()=>T_(u)}),ot("button",{className:"act",innerHTML:lE,"aria-label":"\u05DE\u05D7\u05D9\u05E7\u05EA "+l.name,title:ut.schemes.length<2?"\u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05D9\u05E9\u05D0\u05E8 \u05DE\u05D1\u05D8 \u05D0\u05D7\u05D3":"\u05DE\u05D7\u05D9\u05E7\u05D4",disabled:ut.schemes.length<2,onclick:()=>cE(u)})]),...d)}),r=de(),a=Object.keys(r.hide||{}).length||r.items.some(l=>l.off),o=ot("div",{className:"tree",onscroll:l=>{b_=l.target.scrollTop}},...s);return requestAnimationFrame(()=>{o.scrollTop=b_}),Mi("\u05DE\u05D1\u05D8\u05D9\u05DD \u05D5\u05E9\u05DB\u05D1\u05D5\u05EA",ot("div",{className:"pair views"},ot("button",{innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>\u05DE\u05D1\u05D8 \u05D7\u05D3\u05E9</span>',title:"\u05DE\u05D1\u05D8 \u05E8\u05D9\u05E7, \u05D1\u05DC\u05D9 \u05E6\u05D1\u05D9\u05E2\u05D5\u05EA \u05D5\u05D1\u05DC\u05D9 \u05D0\u05DC\u05DE\u05E0\u05D8\u05D9\u05DD",onclick:UA}),ot("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${Z_.copy[2]}</svg><span>\u05E9\u05DB\u05E4\u05D5\u05DC \u05DE\u05D1\u05D8</span>`,title:`\u05E2\u05D5\u05EA\u05E7 \u05E9\u05DC "${r.name}", \u05E2\u05DD \u05D4\u05E6\u05D1\u05D9\u05E2\u05D5\u05EA, \u05D4\u05D0\u05DC\u05DE\u05E0\u05D8\u05D9\u05DD \u05D5\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA`,onclick:FA})),o,ot("div",{className:"pair"},ot("button",{textContent:"\u05D4\u05E6\u05D2\u05EA \u05D4\u05DB\u05D5\u05DC",title:"\u05D1\u05DE\u05D1\u05D8 \u05D4\u05E0\u05D5\u05DB\u05D7\u05D9",disabled:!a,onclick:()=>t("","all",()=>{delete r.hide,r.items.forEach(l=>{delete l.off})})}),ot("button",{textContent:"\u05D4\u05D7\u05DC\u05D4 \u05E2\u05DC \u05DB\u05DC \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD",title:"\u05DE\u05E2\u05EA\u05D9\u05E7 \u05D0\u05EA \u05DE\u05E6\u05D1 \u05D4\u05E9\u05DB\u05D1\u05D5\u05EA \u05E9\u05DC \u05D4\u05DE\u05D1\u05D8 \u05D4\u05E0\u05D5\u05DB\u05D7\u05D9",disabled:ut.schemes.length<2,onclick:()=>{fe(()=>ut.schemes.forEach(l=>{l.hide={...r.hide}})),$e(`\u05D0\u05D5\u05EA\u05DF \u05E9\u05DB\u05D1\u05D5\u05EA \u05DE\u05D5\u05E6\u05D2\u05D5\u05EA \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D1\u05DB\u05DC ${ut.schemes.length} \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD`),Gt()}})))}var Ks=null;function od(){let i=jt&&di(jt);return i?(Ks={it:JSON.parse(JSON.stringify(i))},$e(`\u05D4\u05D5\u05E2\u05EA\u05E7: ${ra(i)}. \u05E2\u05D5\u05D1\u05E8\u05D9\u05DD \u05DC\u05DE\u05D1\u05D8 \u05D0\u05D7\u05E8 \u05D5\u05DE\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD \u05E2\u05DD Ctrl+V`),!0):!1}function ld(){if(!Ks)return;let i=JSON.parse(JSON.stringify(Ks.it)),t=de().items.some(e=>e.kind===i.kind&&JSON.stringify(e.pts)===JSON.stringify(i.pts)&&e.icon===i.icon&&e.text===i.text&&e.shape===i.shape);delete i.z,delete i.off,i.id=pi(),qt="select",ae=null,Ke=null,gc(i),jt=i.id,Gt(),Oe(),$e(t?"\u05D4\u05D5\u05D3\u05D1\u05E7 \u05D1\u05D3\u05D9\u05D5\u05E7 \u05DE\u05E2\u05DC \u05D0\u05D5\u05EA\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05D5\u05EA\u05D5 \u05D4\u05E6\u05D9\u05D3\u05D4":`\u05D4\u05D5\u05D3\u05D1\u05E7 \u05D1\u05DE\u05D1\u05D8 "${de().name}", \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E7\u05D5\u05DD`)}function lg(){if(!od())return!1;let i=ra(Ks.it);return Ac(),Oe(),$e(`\u05E0\u05D2\u05D6\u05E8: ${i}. \u05D4\u05D4\u05D3\u05D1\u05E7\u05D4 \u05EA\u05D7\u05D6\u05D9\u05E8 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E7\u05D5\u05DD, \u05D1\u05DB\u05DC \u05DE\u05D1\u05D8`),!0}function As(){let i=Ut("#menu");i&&i.remove()}function A_(i){if(qt==="clean"||(As(),!ut||Fi))return;if(ae)return Qf();let[t,e]=Ec(i),n=jt&&di(jt),s=n&&cg(n,t,e),r=s?jt:nt.markAt(t,e,de().items.filter(l=>!Hn(l,de().hide)));r&&(qt!=="select"&&sd("select"),Ke=s&&!s.add?s.i:null,jt=r,Gt(),Oe());let a=r&&di(r),o=[];if(a&&o.push(["\u05D4\u05E2\u05EA\u05E7\u05D4","Ctrl+C",()=>{od(),Gt()}],["\u05D2\u05D6\u05D9\u05E8\u05D4","Ctrl+X",lg]),Ks&&o.push(["\u05D4\u05D3\u05D1\u05E7\u05D4","Ctrl+V",ld]),a&&Ke!==null&&a.pts.length>jf(a)&&ad(a)){let l=Ke;o.push(["\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4","",()=>og(l)])}a&&o.push(["\u05DE\u05D7\u05D9\u05E7\u05D4",Ke===null?"Delete":"",()=>{Ac(),Oe()}]),o.length&&$_(a?ra(a):"\u05D4\u05D3\u05D1\u05E7\u05D4",o,i.clientX,i.clientY)}function $_(i,t,e,n){let s=ot("div",{id:"menu",role:"menu","aria-label":i,onkeydown:r=>{let a=[...s.children],o=a.indexOf(document.activeElement),l={ArrowDown:(o+1)%a.length,ArrowUp:(o-1+a.length)%a.length,Home:0,End:a.length-1}[r.key];l!==void 0?(r.preventDefault(),r.stopPropagation(),a[l].focus()):r.key==="Escape"||r.key==="Tab"?(r.preventDefault(),r.stopPropagation(),As()):/^(Enter| |Control|Meta|Shift|Alt)$/.test(r.key)||As()},oncontextmenu:r=>r.preventDefault()},...t.map(([r,a,o])=>ot("button",{role:"menuitem",className:r==="\u05DE\u05D7\u05D9\u05E7\u05D4"?"danger":"",onclick:()=>{As(),o()}},ot("span",{textContent:r}),ot("kbd",{textContent:a}))));document.body.append(s),s.style.left=Math.max(4,Math.min(e,innerWidth-s.offsetWidth-4))+"px",s.style.top=Math.max(4,Math.min(n,innerHeight-s.offsetHeight-4))+"px",s.firstChild.focus({preventScroll:!0})}function fE(i){let[t,e]=Ec(i),n=jt&&di(jt),s=n&&n.kind==="text"&&cg(n,t,e)?jt:nt.markAt(t,e,de().items.filter(d=>!Hn(d,de().hide))),r=s&&di(s);if(!r||r.kind!=="text")return;vn=null,jt=s,Gt(),Oe();let a=r.text,o=!1,l=!1,c=d=>{d!==r.text&&(o||(aa(),o=!0),r.text=d,an("marks"))},h=d=>{if(l)return;l=!0;let g=u.value.trim();u.remove(),d&&g&&g!==a?c(g):(o&&(r.text=a,Hi.pop(),an("marks")),d&&!g&&$e("\u05D8\u05E7\u05E1\u05D8 \u05E8\u05D9\u05E7 \u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8. \u05DC\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8: Delete")),Gt()},u=ot("input",{id:"write",type:"text",value:a,dir:"auto","aria-label":"\u05E2\u05E8\u05D9\u05DB\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8",oninput:()=>{f(),u.value.trim()&&c(u.value)},onblur:()=>h(!0),onkeydown:d=>{d.stopPropagation(),(d.key==="Enter"||d.key==="Escape")&&(d.preventDefault(),h(d.key==="Enter"))}}),f=()=>{u.style.width=Math.min(innerWidth-16,Math.max(120,u.value.length*11+36))+"px",u.style.left=Math.max(8,Math.min(i.clientX-u.offsetWidth/2,innerWidth-u.offsetWidth-8))+"px"};document.body.append(u),f(),u.style.top=Math.max(8,i.clientY-u.offsetHeight-14)+"px",u.focus(),u.select()}var jn=null;function dE(i){i.addEventListener("pointerdown",t=>{jn=t.button===2?{x:t.clientX,y:t.clientY,down:!0}:null}),i.addEventListener("pointermove",t=>{jn&&jn.down&&Math.hypot(t.clientX-jn.x,t.clientY-jn.y)>=4&&(jn.moved=!0)}),i.addEventListener("pointerup",t=>{!jn||t.button!==2||(jn.down=!1,jn.asked&&!jn.moved&&A_(t))}),i.addEventListener("pointercancel",()=>{jn=null}),i.addEventListener("contextmenu",t=>{t.preventDefault(),jn&&jn.down?jn.asked=!0:(!jn||!jn.moved)&&A_(t)}),addEventListener("pointerdown",t=>{t.target.closest("#menu, #cam-more")||As()},!0),addEventListener("wheel",As,!0),addEventListener("resize",As),addEventListener("blur",As)}var Z_={copy:["\u05D4\u05E2\u05EA\u05E7\u05D4","Ctrl+C",'<rect x="8.500" y="8.500" width="11" height="11.500" rx="1.500"/><path d="M15.500 8.500V5.500A1.500 1.500 0 0 0 14 4H6a1.500 1.500 0 0 0-1.500 1.500V14A1.500 1.500 0 0 0 6 15.500h2.500"/>',()=>{od(),Gt()}],cut:["\u05D2\u05D6\u05D9\u05E8\u05D4","Ctrl+X",'<circle cx="7" cy="18" r="2.500"/><circle cx="17" cy="18" r="2.500"/><path d="M8.400 15.900 16 4M15.600 15.900 8 4"/>',lg],paste:["\u05D4\u05D3\u05D1\u05E7\u05D4","Ctrl+V",'<path d="M9 5.500H6.500A1.500 1.500 0 0 0 5 7v12a1.500 1.500 0 0 0 1.500 1.500h11A1.500 1.500 0 0 0 19 19V7a1.500 1.500 0 0 0-1.500-1.500H15"/><rect x="9" y="3.500" width="6" height="4" rx="1"/><path d="M12 10.500v6.500m-2.700-2.700L12 17l2.700-2.700"/>',ld]},pE=()=>ot("div",{className:"order",role:"group","aria-label":"\u05E2\u05E8\u05D9\u05DB\u05D4"},ot("span",{textContent:"\u05E2\u05E8\u05D9\u05DB\u05D4"}),...Object.entries(Z_).map(([i,[t,e,n,s]])=>ot("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`,"data-tip":`${t} ${e}`,"aria-label":t,"data-clip":i,disabled:i==="paste"&&!Ks,onclick:()=>{s();let r=Ut(`[data-clip=${i}]`);r&&r.focus()}}))),mE=i=>ut.schemes.length<2?[]:[Qn("\u05D4\u05E2\u05EA\u05E7\u05D4 \u05DC\u05DE\u05D1\u05D8",ig({"":"\u05D1\u05D7\u05D9\u05E8\u05EA \u05DE\u05D1\u05D8\u2026",...Object.fromEntries(ut.schemes.map((t,e)=>[e,t.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD"]).filter(([t])=>t!==ut.cur).map(([t,e])=>["v"+t,e]))},"",t=>{if(!t)return;let e=ut.schemes[+t.slice(1)];fe(()=>{let n=JSON.parse(JSON.stringify(i));n.id=pi(),delete n.z,e.items.push(n)},"marks"),$e(`\u05D4\u05D5\u05E2\u05EA\u05E7 \u05DC\u05DE\u05D1\u05D8 "${e.name}"${Hn(i,e.hide)?", \u05D0\u05D1\u05DC \u05D4\u05E9\u05DB\u05D1\u05D4 \u05E9\u05DC\u05D5 \u05DE\u05D5\u05E1\u05EA\u05E8\u05EA \u05E9\u05DD":""}`),Gt()},"\u05D4\u05E2\u05EA\u05E7\u05D4 \u05DC\u05DE\u05D1\u05D8"))],E_=(i,t,e)=>{if(i==="letter")return[Qn("\u05D0\u05D5\u05EA",ot("input",{type:"text",maxLength:3,value:t.letter||"\u05D0",onchange:r=>{e&&aa(),t.letter=r.target.value.trim()||"\u05D0",an("marks")}}))];let n=ut.icons.find(r=>r.id===i);if(!n)return[];let s=ut.schemes.some(r=>r.items.some(a=>a.icon===i&&a.id!==(e&&t.id)));return e?[]:[ot("button",{className:"ghost",textContent:"\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05D4\u05E8\u05E9\u05D9\u05DE\u05D4",disabled:s,title:s?"\u05D4\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D5\u05DC\u05DB\u05DF \u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05D5\u05EA\u05D5":"",onclick:()=>{fe(()=>{ut.icons.splice(ut.icons.indexOf(n),1)},"marks"),dc="person",Gt()}})]},gE=i=>ot("label",{className:"add","data-tip":"\u05D4\u05D5\u05E1\u05E4\u05EA \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05E7\u05D5\u05D1\u05E5",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'},ot("input",{type:"file",accept:"image/png,image/svg+xml,image/jpeg,image/webp","aria-label":"\u05D4\u05D5\u05E1\u05E4\u05EA \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05E7\u05D5\u05D1\u05E5",onchange:async t=>{let e=t.target.files[0];if(!e)return;let n;try{n={id:"u"+pi(),...await Gy(e)}}catch{return $e("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E7\u05E8\u05D5\u05D0 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5. \u05D0\u05E4\u05E9\u05E8 PNG, SVG \u05D0\u05D5 JPG",!0)}await Fm([n]),fe(()=>ut.icons.push(n),"marks"),i(n.id)}})),C_=(i,t)=>ot("div",{className:"icons"},...[...Object.keys(_r),...ut.icons.map(e=>e.id)].map(e=>{let n=ot("canvas",{width:80,height:80});Df(n.getContext("2d"),e,{fill:"#ffffff",line:"#1f2a33",sign:"#1f2a33"});let s=_r[e]?_r[e][0]:ut.icons.find(r=>r.id===e).name;return ot("button",{title:s,"aria-label":s,"aria-pressed":e===i,onclick:()=>t(e)},n)}),gE(t)),xE=i=>Math.abs(i.reduce((t,e,n)=>{let s=i[(n+1)%i.length];return t+e.x*s.z-s.x*e.z},0))/2;function Ac(){if(!jt)return;let i=jt;jt=null,fe(()=>{de().items=de().items.filter(t=>t.id!==i)},"marks"),Gt()}var Ec=i=>{let t=Ut("#over").getBoundingClientRect();return[i.clientX-t.left,i.clientY-t.top]};function J_(i,t){if(qt==="vert"&&ae)return nt.onVertical(i,t,ae.pts[0]);if(qt==="text"&&ae&&ae.n)return nt.onSurface(i,t,ae.n,ae.pts[0]);let e=nt.hit(i,t,!0),n=e&&qt!=="text"&&qt!=="scatter"&&nt.snap(e,i,t);if(ae&&(!tg||qt==="text")){let s=ae.pts[0].y,r=nt.onPlane(i,t,s);return n&&r&&Math.abs(n.y-s)<.5?(n.y=s,n):r}return e?n||e.point:nt.onPlane(i,t,ae?ae.pts[ae.pts.length-1].y:Me.min[1])}function Qf(){if(!ae)return;let i={area:3,scatter:1}[qt]||2,t=ae.pts,e=ae.n;if(ae=null,t.length<i)return Oe();let n={id:pi(),kind:qt==="area"?"area":"arrow",type:qt==="area"?xc||Cr:yc,pts:t.map(s=>nt.toWorld(s))};qt==="vert"&&(n.vertical=!0),(qt==="text"||qt==="scatter")&&(delete n.type,Object.assign(n,{kind:qt},qt==="text"?{...pc,n:e}:Yf)),gc(n)}var Ys={};function K_(i){let t=i.pts.map(s=>nt.toLocal(s)),e=t.length,n=t.map((s,r)=>({i:r,p:s,at:nt.project(s)}));if(ad(i)&&e>1)for(let s=0;s<(i.kind==="area"?e:e-1);s++){let r=t[s].clone().lerp(t[(s+1)%e],.5),a=n[s].at,o=n[(s+1)%e].at;Math.hypot(a[0]-o[0],a[1]-o[1])>34&&n.push({i:s+1,p:r,at:nt.project(r),add:!0})}return n}var cg=(i,t,e)=>K_(i).map(n=>({...n,d:Math.hypot(n.at[0]-t,n.at[1]-e)})).filter(n=>n.d<11).sort((n,s)=>n.d-s.d)[0];function yE(){if(Ut("#note").classList.contains("bad")&&$e(""),qt==="clean"&&(Ye||Si.size)){Ye=null,Er([]);return}if(qt!=="select")return sd("select");Ke!==null?Ke=null:Ge.length?YA():jt=null,Gt(),Oe()}function _E(i){if(!ut||Fi||i.button)return;let[t,e]=Ec(i);if(qt==="clean"){let s=i.timeStamp-Ys.t<400&&Ys.at&&Math.hypot(Ys.at[0]-t,Ys.at[1]-e)<6;Ys={at:[t,e],t:s?0:i.timeStamp},Ye={x:t,y:e,x1:t,y1:e,off:i.shiftKey,twice:s},Ut("#over").setPointerCapture(i.pointerId);return}if(qt==="select"){let s=jt&&di(jt),r=s&&cg(s,t,e),a=o=>{vn={x:t,y:e,before:JSON.stringify(ut),...o},Ut("#over").setPointerCapture(i.pointerId)};if(r&&r.add)fe(()=>s.pts.splice(r.i,0,nt.toWorld(r.p)),"marks"),Ke=r.i,a({it:s,i:r.i,saved:!0});else if(r){let o=Ys.i===r.i&&Ys.id===jt&&i.timeStamp-Ys.t<400;Ys={i:r.i,id:jt,t:o?0:i.timeStamp},Ke=r.i,o&&(s.kind==="area"||s.kind==="arrow"&&!s.vertical&&r.i>0&&r.i<s.pts.length-1)?fe(()=>X_(s,[r.i],!vr(s,r.i)),"marks"):a({it:s,i:r.i})}else{jt=i.shiftKey&&Ge.length?null:nt.markAt(t,e,de().items.filter(c=>!Hn(c,de().hide))),Ke=null;let o=jt&&di(jt),l=o&&(o.kind==="text"&&o.n?nt.onSurface(t,e,o.n,nt.toLocal(o.pts[0])):nt.onPlane(t,e,nt.toLocal(o.pts[0]).y));l&&a({it:o,from:l,pts:o.pts.map(c=>[...c])}),jt||XA(t,e,i.shiftKey)}Gt(),Oe();return}let n=J_(t,e);if(n){if(qt==="pin")return gc({id:pi(),kind:"pin",icon:dc,...Qm,pts:[nt.toWorld(n)]});if(qt==="shape"){Y_();let s=nt.surface(t,e),r=s?s.rot:0;return gc({id:pi(),kind:"shape",..._c,n:s?s.n:[0,0,1],turn:r,rot:_c.stand?0:r,pts:[nt.toWorld(n)]})}if(qt==="text"&&!ae){let s=nt.surface(t,e),r=s?s.n:[0,0,1];if(pc.stand)return pc.text?gc({id:pi(),kind:"text",...pc,n:r,pts:[nt.toWorld(n)]}):$e("\u05E7\u05D5\u05D3\u05DD \u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8 \u05D1\u05E6\u05D3",!0);ae={pts:[n],n:r}}else ae?n.distanceTo(ae.pts[ae.pts.length-1])>nt.unit*.15&&ae.pts.push(n):ae={pts:[n]};if((qt==="vert"||qt==="text")&&ae.pts.length===2)return Qf();Oe()}}function vE(i){if(!ut||Fi)return;let[t,e]=Ec(i);if(qt==="clean")return Ye?(Ye.x1=t,Ye.y1=e,Ye.moved=Ye.moved||Math.hypot(t-Ye.x,e-Ye.y)>4,Pr=null):i.buttons||(Pr=nt.lineAt(t,e,Sc())),Oe();if(vn){if(!vn.moved&&Math.hypot(t-vn.x,e-vn.y)<4)return;vn.moved=!0,vn.saved||(Hi.push(vn.before),Hi.length>60&&Hi.shift(),vn.saved=!0);let{it:n,i:s}=vn;if(n.kind==="shape"||n.kind==="text"&&n.stand){let[o,l]=nt.project(nt.toLocal(vn.start||(vn.start=n.pts[0]))),c=t-vn.x+o,h=e-vn.y+l,u=nt.surface(c,h),f=u?u.point:nt.onPlane(c,h,nt.toLocal(n.pts[0]).y);if(!f)return;let d=u?u.n:[0,0,1],g=!n.n||d.some((y,m)=>Math.abs(y-n.n[m])>.02);n.pts=[nt.toWorld(f)],g&&(n.n=d,n.turn=u?u.rot:0,n.kind==="shape"&&!n.stand&&(n.rot=n.turn)),an("marks");return}if(vn.from){let o=n.kind==="text"&&n.n?nt.onSurface(t,e,n.n,vn.from):nt.onPlane(t,e,vn.from.y);if(o){let l=nt.toWorld(vn.from),c=nt.toWorld(o);n.pts=vn.pts.map(h=>[h[0]+c[0]-l[0],h[1]+c[1]-l[1],h[2]+c[2]-l[2],...h.slice(3)]),an("marks")}return}let r=nt.toLocal(n.pts[s]),a;if(n.vertical)a=s?nt.onVertical(t,e,nt.toLocal(n.pts[0])):nt.onPlane(t,e,r.y);else if(n.kind==="pin"){let o=nt.hit(t,e);a=o?o.point:nt.onPlane(t,e,r.y)}else n.kind==="text"&&n.n?a=nt.onSurface(t,e,n.n,r):a=nt.onPlane(t,e,r.y);if(a){let o=nt.toWorld(a);n.vertical&&!s&&(n.pts[1]=[o[0],o[1],n.pts[1][2]]),n.pts[s]=[...o,...n.pts[s].slice(3)],an("marks")}return}ea=["area","arrow","vert","text","scatter"].includes(qt)?J_(t,e):null,Oe()}function Oe(){let i=Ut("#over");if(!ut||!nt.cam)return;i.replaceChildren(),i.dataset.tool=qt;let t=(n,s)=>{let r=document.createElementNS("http://www.w3.org/2000/svg",n);for(let a in s)r.setAttribute(a,s[a]);return i.append(r),r};if(qt==="clean")return WA(t);if(ae){let n=[...ae.pts,...ea?[ea]:[]].map(s=>nt.project(s));t(qt==="area"?"polygon":"polyline",{points:n.map(s=>s.join()).join(" "),class:"draft"}),n.forEach(s=>t("circle",{cx:s[0],cy:s[1],r:4,class:"dot"}))}else if(ea&&qt!=="select"){let n=nt.project(ea);t("circle",{cx:n[0],cy:n[1],r:4,class:"dot"})}if(Ge.length){let n=t("filter",{id:"ring",x:0,y:0,width:nt.W,height:nt.H,filterUnits:"userSpaceOnUse","color-interpolation-filters":"sRGB"});n.innerHTML='<feComponentTransfer in="SourceAlpha" result="a"><feFuncA type="linear" slope="8"/></feComponentTransfer><feMorphology in="a" operator="dilate" radius="2.5" result="b"/><feFlood flood-color="#0b84c4"/><feComposite operator="in" in2="b"/><feComposite operator="out" in2="a"/>';for(let s of Ge)t("path",{d:nt.unitPath(s),class:"unit",filter:"url(#ring)"})}let e=jt&&di(jt);if(e){e.pts.length>1&&!e.vertical&&t(e.kind==="area"?"polygon":"polyline",{points:e.pts.map(n=>nt.project(nt.toLocal(n)).join()).join(" "),class:"guide"});for(let n of K_(e)){let[s,r]=n.at;if(n.add){t("circle",{cx:s,cy:r,r:7,class:"plus"}),t("path",{d:`M${s-3.5} ${r}h7M${s} ${r-3.5}v7`,class:"plussign"});continue}let a=n.i===Ke?" on":"";ad(e)&&e.kind!=="scatter"&&vr(e,n.i)?t("rect",{x:s-6,y:r-6,width:12,height:12,class:"grip"+a,"data-i":n.i}):t("circle",{cx:s,cy:r,r:7,class:"grip"+a,"data-i":n.i})}}}function ug(i){let t=de(),e=new Set(i?[...i.items.map(n=>n.type),...i.used]:[...t.items.filter(n=>!Hn(n,t.hide)).map(n=>n.type),...nt.used||[]]);return ut.style.legend?[...ut.fillTypes.filter(n=>e.has(n.id)&&!n.hide).map(n=>({t:n})),...ut.arrowTypes.filter(n=>e.has(n.id)&&!n.hide).map(n=>({t:n,line:!0}))]:[]}function j_(i,t,e,n){let s=e/700,r=t-22*s,a=e-(n.length*25+8)*s;if(i.direction="rtl",i.textAlign="right",i.textBaseline="middle",i.font=`${15*s}px "Segoe UI",Arial,sans-serif`,n.length){let o=Math.max(...n.map(l=>i.measureText(l.t.name).width))+62*s;i.fillStyle="#ffffffe0",i.fillRect(r-o+11*s,a-19*s,o,(n.length*25+13)*s)}for(let{t:o,line:l}of n){if(i.fillStyle=i.strokeStyle=o.color,!l)i.fillRect(r-30*s,a-7*s,30*s,14*s);else{let c=Math.max(2,Math.min(6,o.width*2))*s;i.lineWidth=c,i.lineCap=o.dash==="dotted"?"round":"butt",i.setLineDash(o.dash==="dashed"?[c*2,c*1.2]:o.dash==="dotted"?[.01,c*1.8]:[]),i.beginPath(),i.moveTo(r-30*s,a),i.lineTo(r,a),i.stroke(),i.setLineDash([])}i.fillStyle="#23292e",i.fillText(o.name,r-40*s,a),a+=25*s}}function cd(i=ug()){if(!ut||!nt.W)return;let t=Ut("#legend"),e=Math.min(devicePixelRatio||1,2);t.width=nt.W*e,t.height=nt.H*e,j_(t.getContext("2d"),t.width,t.height,i)}var td=null,Q_=()=>new Promise(i=>setTimeout(i,0)),jm=(i,...t)=>new Promise(e=>$s[i](...t,{onCompleted:e}));async function ME(i){for(nt.resize(nt.W,nt.H,i/nt.W),nt.max=nt.samples;nt.step();)nt.n%4===0&&await Q_();let t=ot("canvas",{width:nt.cv.width,height:nt.cv.height}),e=t.getContext("2d");return e.drawImage(nt.cv,0,0),j_(e,t.width,t.height,ug()),t.toDataURL("image/png").split(",")[1]}async function rg(i){if(Fi||!ut)return;Fi=!0,ae=null,Oe();let t=ut.cur,e=+Ut("#size").value,n=[],s=nt.camData;try{if(!($s?await new Promise(a=>{td=a,Zs("export_begin",de().name,i)}):!0))return $e("\u05D4\u05D9\u05D9\u05E6\u05D5\u05D0 \u05D1\u05D5\u05D8\u05DC");for(let a=0;a<ut.schemes.length;a++){if(!i&&a!==t)continue;ut.cur=a,Ts(`\u05DE\u05D9\u05D9\u05E6\u05D0: ${de().name}`),await Q_(),i&&nd(Zf(de())),nt.buildBase(ut),nt.buildMarks(ut);let o=await ME(e),l=`${String(a+1).padStart(2,"0")} ${de().name}`;if(n.push(o),$s){await jm("export_file",l);for(let c=0;c<o.length;c+=1e6)await jm("export_chunk",o.slice(c,c+1e6));await jm("export_write")}}$s&&i&&Zs("export_done"),Fi&&$e(n.length>1?`\u05D9\u05D5\u05E6\u05D0\u05D5 ${n.length} \u05EA\u05DE\u05D5\u05E0\u05D5\u05EA`:"\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D9\u05D5\u05E6\u05D0\u05D4")}catch(r){$e("\u05D4\u05D9\u05D9\u05E6\u05D5\u05D0 \u05E0\u05DB\u05E9\u05DC: "+r.message,!0)}finally{td=null,Fi=!1,ut.cur=t,nt.setCamera(s),Ts(""),Mc(),Tc()}return n}function SE(){try{nt=new Ff(Ut("#gl"))}catch{Ts("\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05D4\u05E4\u05E2\u05D9\u05DC \u05EA\u05E6\u05D5\u05D2\u05EA \u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3 (WebGL). \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E2\u05D3\u05DB\u05DF \u05D0\u05EA \u05DE\u05E0\u05D4\u05DC \u05D4\u05D4\u05EA\u05E7\u05DF \u05E9\u05DC \u05DB\u05E8\u05D8\u05D9\u05E1 \u05D4\u05DE\u05E1\u05DA.");return}Ut("#tools").append(...Object.entries(L_).map(([t,e])=>ot("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${OA[t]}</svg>`,"data-t":t,"data-tip":e[0],"aria-label":e[0],onclick:()=>sd(t)})));let i=Ut("#over");i.addEventListener("pointerdown",_E),i.addEventListener("pointermove",vE),i.addEventListener("pointerup",()=>{vn=null,GA()}),i.addEventListener("pointercancel",()=>{Ye=null,Oe()}),i.addEventListener("pointerleave",()=>{ea=null,Pr=null,Oe()}),i.addEventListener("dblclick",t=>{if(qt!=="clean"){if(qt!=="select")return Qf();!ut||Fi||(jt?fE(t):qA(...Ec(t),t.shiftKey))}}),dE(i),addEventListener("keydown",t=>{if(!(!ut||Fi||document.querySelector("dialog[open]"))){if((t.ctrlKey||t.metaKey)&&t.code==="KeyZ"&&t.target.type!=="text")return t.preventDefault(),f_();if(Mn.on)return Mn.key(t);if(t.key==="Escape")return document.querySelector("dialog[open]")?void 0:(t.preventDefault(),t.target.blur&&t.target.blur(),yE());if(!(/^(INPUT|SELECT)$/.test(t.target.tagName)&&t.target.type==="text")){if((t.ctrlKey||t.metaKey)&&!t.shiftKey&&!t.altKey&&/^Key[CXV]$/.test(t.code)){(t.code==="KeyV"?Ks:!String(getSelection())&&(t.code==="KeyX"?lg():od()))&&(t.preventDefault(),t.code==="KeyV"?ld():Gt());return}if((t.ctrlKey||t.metaKey)&&/^Bracket/.test(t.code)){t.preventDefault();let e=t.code==="BracketRight";return W_(t.shiftKey?e?"front":"back":e?"up":"down")}t.key==="Enter"&&ae?(t.preventDefault(),Qf()):(t.key==="Delete"||t.key==="Backspace")&&(qt==="clean"?U_():Ke!==null?og(Ke):Ac())}}}),Ut("#cam-view").prepend(ot("span",{className:"ic",innerHTML:uE})),Ut("#cam-view").onclick=NA,Ut("#cam-more").innerHTML=V_,Ut("#cam-more").onclick=IA,Ut("#cam-save").onclick=()=>LA(de(),nt.camData),Ut("#undo").onclick=f_,Ut("#view").onclick=()=>Zs("refresh_view"),Ut("#refresh").onclick=()=>{Ts("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05DE\u05D5\u05D3\u05DC\u2026"),setTimeout(()=>Zs("refresh"),60)},Ut("#one").onclick=()=>rg(!1),Ut("#many").onclick=()=>rg(!0),Mn=l_({itemName:ra,model:()=>Me,el:ot,row:Qn,range:Es,seg:Rr,check:Js,swatch:Gi,change:fe,snap:aa,after:an,busy:Ts,note:$e,fit:Mc,all:Tc,state:()=>ut,renderer:()=>nt,legend:t=>cd(ug(t)),angle:()=>nt.setCamera({...vc(ut.cam||wc),...ed})}),Ut("#still-mode").onclick=()=>ng(!1),Ut("#film-mode").onclick=()=>{ut&&ng(!0)},new ResizeObserver(Mc).observe(Ut("#stage")),(function t(e){if(Mn.on)Mn.tick(e);else if(ut&&!Fi)do nt.step();while(nt.n%3&&nt.n<nt.max);requestAnimationFrame(t)})(),Ts("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05DE\u05D5\u05D3\u05DC\u2026"),setTimeout(()=>Zs("ready"),60)}window.AXO.debug={get S(){return ut},get R(){return nt},exportPng:rg,get model(){return Me},units:()=>Ge,marked:()=>[...Si],get film(){return Mn}};SE();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
