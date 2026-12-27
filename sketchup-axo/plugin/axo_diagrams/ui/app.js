(()=>{var Vf=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer};function zm(i){let[t,e,n]=i.origin,s=i.defs.map(d=>({...d,p:new Float32Array(Vf(d.p)),f:new Uint32Array(Vf(d.f)),e:new Float32Array(Vf(d.e))})),r=0;for(let d of i.inst)r+=s[d.d].f.length;let a=new Float32Array(r*9),o=new Uint32Array(r),l=[],c=[],f=0;for(let d of i.inst){let p=s[d.d],_=d.t,m=p.o,g=(x,M,A,T)=>{let E=x[M]+m[0],I=x[M+1]+m[1],R=x[M+2]+m[2],L=_[15]||1,F=(_[0]*E+_[4]*I+_[8]*R+_[12])/L-t,H=(_[1]*E+_[5]*I+_[9]*R+_[13])/L-e,V=(_[2]*E+_[6]*I+_[10]*R+_[14])/L-n;A[T]=F*.0254,A[T+1]=V*.0254,A[T+2]=-H*.0254},y=l.length,S=f,v=d.k?null:Ty(p),b=c.length,w=x=>c.push({key:x,y0:1/0,y1:-1/0,edges:[],edgeIds:[],alias:null,layers:d.l||[],edgeLayers:p.el?[]:null});if(v)for(let x=0;x<v.n;x++)w("r"),c[b+x].alias=[];else w(d.k);if(p.fp.forEach((x,M)=>{let A=b+(v?v.face[M]:0);v&&c[A].alias.push("r"+x),l.push({part:A,pid:x,layer:p.fl?p.fl[M]:-1,color:p.fc[M]>=0?p.fc[M]:d.c})}),v)for(let x=b;x<c.length;x++){let M=c[x].alias;c[x].key=M.length?M[0]:"r-edges"}for(let x=0;x<p.f.length;x++,f++){for(let A=0;A<3;A++)g(p.p,(x*3+A)*3,a,f*9+A*3);o[f]=y+p.f[x];let M=c[l[o[f]].part];for(let A=1;A<9;A+=3)M.y0=Math.min(M.y0,a[f*9+A]),M.y1=Math.max(M.y1,a[f*9+A])}for(let x=0;x<p.e.length;x+=6){let M=[0,0,0,0,0,0];g(p.e,x,M,0),g(p.e,x+3,M,3);let A=v?v.at(p.e,x):0,T=c[b+A];T.edges.push(...M),T.edgeIds.push(p.ep?p.ep[x/6]:x/6),T.edgeLayers&&T.edgeLayers.push(p.el[x/6])}}let u=[1/0,1/0,1/0],h=[-1/0,-1/0,-1/0];for(let d=0;d<a.length;d++){let p=d%3;a[d]<u[p]&&(u[p]=a[d]),a[d]>h[p]&&(h[p]=a[d])}return{layers:i.layers||[],pos:a,triFace:o,faces:l,parts:c,min:u,max:h,tris:r,origin:[t*.0254,e*.0254,n*.0254]}}function Ty(i){let t=new Map,e=[],n=(h,d)=>`${Math.round(h[d]*1e3)},${Math.round(h[d+1]*1e3)},${Math.round(h[d+2]*1e3)}`,s=h=>{let d=t.get(h);return d===void 0&&(d=e.length,e.push(d),t.set(h,d)),d},r=h=>{for(;e[h]!==h;)e[h]=e[e[h]],h=e[h];return h},a=(h,d)=>{e[r(h)]=r(d)},o=new Array(i.fp.length).fill(-1);for(let h=0;h<i.f.length;h++){let d=s(n(i.p,h*9)),p=s(n(i.p,h*9+3)),_=s(n(i.p,h*9+6));a(d,p),a(p,_),o[i.f[h]]<0?o[i.f[h]]=d:a(o[i.f[h]],d)}for(let h=0;h<i.e.length;h+=6)a(s(n(i.e,h)),s(n(i.e,h+3)));let l=new Map,c=h=>{let d=r(h);return l.has(d)||l.set(d,l.size),l.get(d)},f=o.map(h=>c(h<0?s("none"):h)),u=(h,d)=>c(s(n(h,d)));for(let h=0;h<i.e.length;h+=6)u(i.e,h);return{face:f,at:u,n:l.size}}var Ls={dots:"\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA",grid:"\u05DE\u05E9\u05D1\u05E6\u05D5\u05EA",sand:"\u05D7\u05D5\u05DC",check:"\u05E9\u05D7\u05DE\u05D8",hatch:"\u05E7\u05D5\u05D5\u05D9\u05DD \u05D0\u05DC\u05DB\u05E1\u05D5\u05E0\u05D9\u05D9\u05DD",cross:"\u05E9\u05EA\u05D9 \u05D5\u05E2\u05E8\u05D1 \u05D0\u05DC\u05DB\u05E1\u05D5\u05E0\u05D9",planks:"\u05D3\u05E7",brick:"\u05DC\u05D1\u05E0\u05D9\u05DD",hex:"\u05DE\u05E9\u05D5\u05E9\u05D9\u05DD",pebbles:"\u05D7\u05DC\u05D5\u05E7\u05D9\u05DD",grass:"\u05D3\u05E9\u05D0",waves:"\u05DE\u05D9\u05DD"},cr=i=>typeof i=="string"&&i.startsWith("tx:"),kr=i=>{let[,t,e,n,s]=i.split(":");return{p:t in Ls?t:"dots",fg:e,bg:n,s:+s||3}},Hf=i=>["tx",i.p,i.fg,i.bg,+(+i.s).toPrecision(3)].join(":"),ho=i=>Math.max(0,Object.keys(Ls).indexOf(i)),fo=`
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
`;function hc(i){if(i.frames)return i.frames;let t=i.pos,e=i.parts.map(()=>({l:0,x:1,z:0,ox:0,oz:0})),n=new Float32Array(i.tris*3);for(let s=0;s<i.tris;s++){let r=s*9,a=t[r+3]-t[r],o=t[r+4]-t[r+1],l=t[r+5]-t[r+2],c=t[r+6]-t[r],f=t[r+7]-t[r+1],u=t[r+8]-t[r+2],h=o*u-l*f,d=l*c-a*u,p=a*f-o*c,_=Math.hypot(h,d,p)||1e-9;n[s*3]=h/_,n[s*3+1]=d/_,n[s*3+2]=p/_}return i.parts.forEach((s,r)=>{let a=e[r];for(let o=0;o<s.edges.length;o+=6){let l=s.edges[o+3]-s.edges[o],c=s.edges[o+4]-s.edges[o+1],f=s.edges[o+5]-s.edges[o+2],u=Math.hypot(l,f);u>a.l+.001&&Math.abs(c)<u*.01&&Object.assign(a,{l:u,x:l/u,z:f/u,ox:s.edges[o],oz:s.edges[o+2]})}}),i.frames={N:n,best:e}}function fc(i,t,e,n,s,r,a,o){let l=i.best[t],c=i.N[e*3],f=i.N[e*3+1],u=i.N[e*3+2];if(n-=l.ox,r-=l.oz,Math.abs(f)>.7){o[0]=n*l.x+r*l.z,o[1]=n*l.z-r*l.x;return}let h=Math.hypot(c,u)||1,d=u<0||u===0&&c<0?-1:1,p=Math.sqrt(Math.max(1e-6,1-f*f));o[0]=(n*u-r*c)/h*d,o[1]=(s-a)/p}var qn=()=>Math.random().toString(36).slice(2,9),ur={model:{name:"\u05DE\u05D0\u05E7\u05D8",edge:"#8d8782",edgeW:.7,sil:0,sketch:0,base:"#f6f3ef",ground:"#eeebe6",shadow:.6,ao:.44,face:.7,reach:9,blur:.2,warm:.35,fade:.2,halo:!0,pin:"solid",vignette:0,el:42},soft:{name:"\u05E8\u05DA \u05D5\u05E0\u05D5\u05E4\u05D9",edge:"#8b8f92",edgeW:.9,sil:0,sketch:0,base:"#ffffff",ground:"#fbfaf7",shadow:.4,ao:.5,face:.5,reach:9,blur:.6,warm:.3,vignette:.5,fade:.6,halo:!1,pin:"solid"},line:{name:"\u05E7\u05D5\u05D5\u05D9",edge:"#141414",edgeW:1.4,sil:4.5,sketch:0,base:"#ffffff",ground:"#ffffff",shadow:.3,ao:0,face:0,reach:9,blur:0,warm:0,vignette:.5,fade:0,halo:!0,pin:"line"},vivid:{name:"\u05E6\u05D1\u05E2 \u05E8\u05D5\u05D5\u05D9",edge:"#4a4d52",edgeW:1,sil:2.6,sketch:0,base:"#f6f7f8",ground:"#ffffff",shadow:.34,ao:.42,face:.45,reach:9,blur:.25,warm:0,vignette:.5,fade:.25,halo:!0,pin:"solid"}},Vr=i=>typeof i=="string"&&i[0]==="#",Gf=(i,t)=>Vr(i)?{id:i,color:i,grad:!1}:cr(i)?{id:i,color:kr(i).bg,grad:!1,tex:kr(i)}:t[i],km={id:"road",name:"\u05DB\u05D1\u05D9\u05E9",color:"#6b6967",grad:!1,hide:!0},Ay=()=>({v:2,arrowTypes:[{id:"car",name:"\u05E8\u05DB\u05D1",color:"#e2553d",width:2.4,dash:"solid",heads:1},{id:"ped",name:"\u05D4\u05D5\u05DC\u05DB\u05D9 \u05E8\u05D2\u05DC",color:"#2f7f9e",width:1.7,dash:"dashed",heads:2},{id:"bike",name:"\u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD",color:"#5d9a5b",width:1.1,dash:"dotted",heads:2},{id:"serv",name:"\u05E9\u05D9\u05E8\u05D5\u05EA \u05D5\u05D7\u05D9\u05E8\u05D5\u05DD",color:"#7b8087",width:1.1,dash:"dashed",heads:1}],fillTypes:[{id:"res",name:"\u05DE\u05D2\u05D5\u05E8\u05D9\u05DD",color:"#f2b26b",grad:!1},{id:"com",name:"\u05DE\u05E1\u05D7\u05E8",color:"#d9604c",grad:!1},{id:"pub",name:"\u05E6\u05D9\u05D1\u05D5\u05E8\u05D9",color:"#5b8fc7",grad:!1},{id:"off",name:"\u05EA\u05E2\u05E1\u05D5\u05E7\u05D4",color:"#9a7fb8",grad:!1},{id:"grn",name:"\u05E9\u05D8\u05D7 \u05D9\u05E8\u05D5\u05E7",color:"#7fb069",grad:!0},km],style:{az:null,materials:!1,preset:"model",...ur.model,groundOn:!0,legend:!0},schemes:[{id:qn(),name:"\u05DE\u05E6\u05D1 \u05E7\u05D9\u05D9\u05DD",paint:{},items:[]}],icons:[],cur:0});function Vm(i,t){let e=Ay(),n=o=>{try{return o?JSON.parse(o):null}catch{return null}},s=n(i),r=n(t),a=s||r;if(a)for(let o of["arrowTypes","fillTypes"])Array.isArray(a[o])&&a[o].length&&(e[o]=a[o]);if(a&&a.style){Object.assign(e.style,a.style);let o=ur[e.style.preset]||{};for(let l in o)a.style[l]===void 0&&(e.style[l]=o[l]);if(e.style.vignette=e.style.vignette===!0?.5:+e.style.vignette||0,a.v!==2){let l=ur[e.style.preset]||ur.soft;for(let c of["shadow","ao","blur","warm"])e.style[c]=l[c];e.fillTypes.some(c=>c.id==="road")||e.fillTypes.push(km)}}return s&&s.cam&&Array.isArray(s.cam.eye)&&(e.cam=s.cam),s&&s.cut&&typeof s.cut=="object"&&(e.cut=s.cut),s&&s.video&&typeof s.video=="object"&&(e.video=s.video),e.icons=s&&Array.isArray(s.icons)?s.icons:[],s&&Array.isArray(s.schemes)&&s.schemes.length&&(e.schemes=s.schemes,e.cur=Math.min(s.cur||0,s.schemes.length-1)),e}var Vg=0,Nd=1,Hg=2;var vr=1,Gg=2,Ea=3,Ci=0,xn=1,ze=2,ys=0,Ca=1,Dd=2,Ud=3,Fd=4,Wg=5;var Mr=100,Xg=101,qg=102,Yg=103,$g=104,Zg=200,Jg=201,Kg=202,jg=203,Od=204,Bd=205,Qg=206,t0=207,e0=208,n0=209,i0=210,s0=211,r0=212,a0=213,o0=214,Qc=0,tu=1,eu=2,ca=3,nu=4,iu=5,ua=6,su=7,Ou=0,l0=1,c0=2,Zi=0,zd=1,kd=2,Vd=3,Hd=4,Gd=5,Wd=6,Xd=7;var qd=300,vs=301,Gs=302,ul=303,hl=304,ru=1e3,Hi=1001,au=1002,Me=1003,Bu=1004;var Yd=1005;var Bn=1006,u0=1007;var Sr=1008;var Zn=1009,$d=1010,Zd=1011,Ra=1012,zu=1013,Jn=1014,mn=1015,li=1016,ku=1017,Vu=1018,br=1020,Jd=35902,Kd=35899,jd=1021,Qd=1022,zn=1023,qi=1026,Ji=1027,Hu=1028,fl=1029,Ws=1030,Gu=1031;var Wu=1033,dl=33776,pl=33777,ml=33778,gl=33779,Xu=35840,qu=35841,Yu=35842,$u=35843,Zu=36196,Ju=37492,Ku=37496,ju=37488,Qu=37489,xl=37490,th=37491,eh=37808,nh=37809,ih=37810,sh=37811,rh=37812,ah=37813,oh=37814,lh=37815,ch=37816,uh=37817,hh=37818,fh=37819,dh=37820,ph=37821,mh=36492,gh=36494,xh=36495,_h=36283,yh=36284,_l=36285,vh=36286;var Ro=2300,ou=2301,Kc=2302,vd=2303,Md=2400,Sd=2401,bd=2402;var h0=3200;var yl=0,f0=1,Ms="",Un="srgb",Po="srgb-linear",Io="linear",Ee="srgb";var jc=7680;var d0=519,p0=512,m0=513,g0=514,tp=515,x0=516,_0=517,ep=518,np=519,ip=35044;var sp="300 es",di=2e3,ha=2001;function Ey(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hm(i,t){let e=i.length;for(i.push(t);e>0;){let n=e-1>>1;if(i[n]<=t)break;i[e]=i[n],e=n}i[e]=t}function Gm(i){let t=i[0],e=i.pop(),n=i.length;if(n===0)return t;let s=0,r;for(;(r=2*s+1)<n&&(r+1<n&&i[r+1]<i[r]&&r++,!(i[r]>=e));)i[s]=i[r],s=r;return i[s]=e,t}var Cy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cy.Float16Array=Float16Array);function Ry(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function y0(){let i=Lo("canvas");return i.style.display="block",i}var Wm={},fa=null;function No(...i){let t="THREE."+i.shift();fa?fa("log",t,...i):console.log(t,...i)}function v0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=v0(i);let t="THREE."+i.shift();if(fa)fa("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=v0(i);let t="THREE."+i.shift();if(fa)fa("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gi(...i){let t=i.join(" ");t in Wm||(Wm[t]=!0,Yt(...i))}function M0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var S0={[Qc]:Qc,[eu]:ua,[nu]:nu,[ca]:iu,[tu]:tu,[ua]:eu,[su]:su,[iu]:ca},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xm=1234567,To=Math.PI/180,da=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function rp(i,t){return(i%t+t)%t}function Py(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Iy(i,t,e){return i!==t?(e-i)/(t-i):0}function Ao(i,t,e){return(1-e)*i+e*t}function Ly(i,t,e,n){return Ao(i,t,1-Math.exp(-e*n))}function Ny(i,t=1){return t-Math.abs(rp(i,t*2)-t)}function Dy(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Uy(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Fy(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Oy(i,t){return i+Math.random()*(t-i)}function By(i){return i*(.5-Math.random())}function zy(i){i!==void 0&&(Xm=i);let t=Xm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ky(i){return i*To}function Vy(i){return i*da}function Hy(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Gy(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function vl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wy(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),f=a((t+n)/2),u=r((t-n)/2),h=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*f,l*u,l*h,o*c);break;case"YZY":i.set(l*h,o*f,l*u,o*c);break;case"ZXZ":i.set(l*u,l*h,o*f,o*c);break;case"XZX":i.set(o*f,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*f,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*f,o*c);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ap(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function op(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ml={DEG2RAD:To,RAD2DEG:da,generateUUID:Ss,clamp:ne,euclideanModulo:rp,mapLinear:Py,inverseLerp:Iy,lerp:Ao,damp:Ly,pingpong:Ny,smoothstep:Dy,smootherstep:Uy,randInt:Fy,randFloat:Oy,randFloatSpread:By,seededRandom:zy,degToRad:ky,radToDeg:Vy,isPowerOfTwo:Hy,ceilPowerOfTwo:Gy,floorPowerOfTwo:vl,setQuaternionFromProperEuler:Wy,normalize:op,denormalize:ap},dp=class dp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dp.prototype.isVector2=!0;var ct=dp,pi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],h=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==h||c!==d||f!==p){let m=l*h+c*d+f*p+u*_;m<0&&(h=-h,d=-d,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);g=Math.sin(g*y)/S,o=Math.sin(o*y)/S,l=l*g+h*o,c=c*g+d*o,f=f*g+p*o,u=u*g+_*o}else{l=l*g+h*o,c=c*g+d*o,f=f*g+p*o,u=u*g+_*o;let y=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=y,c*=y,f*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],u=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+f*u+l*d-c*h,t[e+1]=l*p+f*h+c*u-o*d,t[e+2]=c*p+f*d+o*h-l*u,t[e+3]=f*p-o*u-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),u=o(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"YXZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"ZXY":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"ZYX":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"YZX":this._x=h*f*u+c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u-h*d*p;break;case"XZY":this._x=h*f*u-c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u+h*d*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=n+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pp=class pp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*f,this.y=n+l*f+o*c-r*u,this.z=s+l*u+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wf.copy(this).projectOnVector(t),this.sub(Wf)}reflect(t){return this.sub(Wf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pp.prototype.isVector3=!0;var D=pp,Wf=new D,qm=new pi,mp=class mp{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],y=s[1],S=s[4],v=s[7],b=s[2],w=s[5],x=s[8];return r[0]=a*_+o*y+l*b,r[3]=a*m+o*S+l*w,r[6]=a*g+o*v+l*x,r[1]=c*_+f*y+u*b,r[4]=c*m+f*S+u*w,r[7]=c*g+f*v+u*x,r[2]=h*_+d*y+p*b,r[5]=h*m+d*S+p*w,r[8]=h*g+d*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=f*a-o*c,h=o*l-f*r,d=c*r-a*l,p=e*u+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-f*n)*_,t[2]=(o*n-s*a)*_,t[3]=h*_,t[4]=(f*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xf.makeScale(t,e)),this}rotate(t){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xf.makeRotation(-t)),this}translate(t,e){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mp.prototype.isMatrix3=!0;var te=mp,Xf=new te,Ym=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$m=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xy(){let i={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=la(s.r),s.g=la(s.g),s.b=la(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?Io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Po]:{primaries:t,whitePoint:n,transfer:Io,toXYZ:Ym,fromXYZ:$m,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Ym,fromXYZ:$m,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),i}var he=Xy();function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function la(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hr,lu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hr===void 0&&(Hr=Lo("canvas")),Hr.width=t.width,Hr.height=t.height;let s=Hr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ps(e[n]/255)*255):e[n]=ps(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qy=0,pa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qf(s[a].image)):r.push(qf(s[a]))}else r=qf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var Yy=0,Yf=new D,kn=class i extends Yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hi,s=Hi,r=Bn,a=Sr,o=zn,l=Zn,c=i.DEFAULT_ANISOTROPY,f=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yy++}),this.uuid=Ss(),this.name="",this.source=new pa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yf).x}get height(){return this.source.getSize(Yf).y}get depth(){return this.source.getSize(Yf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ru:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case au:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ru:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case au:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=qd;kn.DEFAULT_ANISOTROPY=1;var gp=class gp{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(d+1)/2,b=(g+1)/2,w=(f+h)/4,x=(u+_)/4,M=(p+m)/4;return S>v&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=x/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=M/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-_)/y,this.z=(h-f)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gp.prototype.isVector4=!0;var ge=gp,cu=class extends Yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new kn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new pa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends cu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Do=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uu=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fu=class Fu{constructor(t,e,n,s,r,a,o,l,c,f,u,h,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,u,h,d,p,_,m)}set(t,e,n,s,r,a,o,l,c,f,u,h,d,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=u,g[14]=h,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Gr.setFromMatrixColumn(t,0).length(),r=1/Gr.setFromMatrixColumn(t,1).length(),a=1/Gr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*f,d=a*u,p=o*f,_=o*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=h-_*c,e[9]=-o*l,e[2]=_-h*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*f,d=l*u,p=c*f,_=c*u;e[0]=h+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=_+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*f,d=l*u,p=c*f,_=c*u;e[0]=h-_*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=_-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*f,d=a*u,p=o*f,_=o*u;e[0]=l*f,e[4]=p*c-d,e[8]=h*c+_,e[1]=l*u,e[5]=_*c+h,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*f,e[4]=_-h*u,e[8]=p*u+d,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*u+p,e[10]=h-_*u}else if(t.order==="XZY"){let h=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+_,e[5]=a*f,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*f,e[10]=_*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($y,t,Zy)}lookAt(t,e,n){let s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Ns.crossVectors(n,ni),Ns.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Ns.crossVectors(n,ni)),Ns.normalize(),dc.crossVectors(ni,Ns),s[0]=Ns.x,s[4]=dc.x,s[8]=ni.x,s[1]=Ns.y,s[5]=dc.y,s[9]=ni.y,s[2]=Ns.z,s[6]=dc.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],y=n[3],S=n[7],v=n[11],b=n[15],w=s[0],x=s[4],M=s[8],A=s[12],T=s[1],E=s[5],I=s[9],R=s[13],L=s[2],F=s[6],H=s[10],V=s[14],J=s[3],q=s[7],tt=s[11],ut=s[15];return r[0]=a*w+o*T+l*L+c*J,r[4]=a*x+o*E+l*F+c*q,r[8]=a*M+o*I+l*H+c*tt,r[12]=a*A+o*R+l*V+c*ut,r[1]=f*w+u*T+h*L+d*J,r[5]=f*x+u*E+h*F+d*q,r[9]=f*M+u*I+h*H+d*tt,r[13]=f*A+u*R+h*V+d*ut,r[2]=p*w+_*T+m*L+g*J,r[6]=p*x+_*E+m*F+g*q,r[10]=p*M+_*I+m*H+g*tt,r[14]=p*A+_*R+m*V+g*ut,r[3]=y*w+S*T+v*L+b*J,r[7]=y*x+S*E+v*F+b*q,r[11]=y*M+S*I+v*H+b*tt,r[15]=y*A+S*R+v*V+b*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15],y=l*d-c*h,S=o*d-c*u,v=o*h-l*u,b=a*d-c*f,w=a*h-l*f,x=a*u-o*f;return e*(_*y-m*S+g*v)-n*(p*y-m*b+g*w)+s*(p*S-_*b+g*x)-r*(p*v-_*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],y=e*o-n*a,S=e*l-s*a,v=e*c-r*a,b=n*l-s*o,w=n*c-r*o,x=s*c-r*l,M=f*_-u*p,A=f*m-h*p,T=f*g-d*p,E=u*m-h*_,I=u*g-d*_,R=h*g-d*m,L=y*R-S*I+v*E+b*T-w*A+x*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/L;return t[0]=(o*R-l*I+c*E)*F,t[1]=(s*I-n*R-r*E)*F,t[2]=(_*x-m*w+g*b)*F,t[3]=(h*w-u*x-d*b)*F,t[4]=(l*T-a*R-c*A)*F,t[5]=(e*R-s*T+r*A)*F,t[6]=(m*v-p*x-g*S)*F,t[7]=(f*x-h*v+d*S)*F,t[8]=(a*I-o*T+c*M)*F,t[9]=(n*T-e*I-r*M)*F,t[10]=(p*w-_*v+g*y)*F,t[11]=(u*v-f*w-d*y)*F,t[12]=(o*A-a*E-l*M)*F,t[13]=(e*E-n*A+s*M)*F,t[14]=(_*S-p*b-m*y)*F,t[15]=(f*b-u*S+h*y)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,u=o+o,h=r*c,d=r*f,p=r*u,_=a*f,m=a*u,g=o*u,y=l*c,S=l*f,v=l*u,b=n.x,w=n.y,x=n.z;return s[0]=(1-(_+g))*b,s[1]=(d+v)*b,s[2]=(p-S)*b,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(h+g))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(p+S)*x,s[9]=(m-y)*x,s[10]=(1-(h+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Gr.set(s[0],s[1],s[2]).length(),o=Gr.set(s[4],s[5],s[6]).length(),l=Gr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bi.copy(this);let c=1/a,f=1/o,u=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=f,bi.elements[5]*=f,bi.elements[6]*=f,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,e.setFromRotationMatrix(bi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=di,l=!1){let c=this.elements,f=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===di)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ha)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=di,l=!1){let c=this.elements,f=2/(e-t),u=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===di)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===ha)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Fu.prototype.isMatrix4=!0;var Ft=Fu,Gr=new D,bi=new Ft,$y=new D(0,0,0),Zy=new D(1,1,1),Ns=new D,dc=new D,ni=new D,Zm=new Ft,Jm=new pi,ms=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jm.setFromEuler(this),this.setFromQuaternion(Jm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ms.DEFAULT_ORDER="XYZ";var ma=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jy=0,Km=new D,Wr=new pi,cs=new Ft,pc=new D,po=new D,Ky=new D,jy=new pi,jm=new D(1,0,0),Qm=new D(0,1,0),tg=new D(0,0,1),eg={type:"added"},Qy={type:"removed"},Xr={type:"childadded",child:null},$f={type:"childremoved",child:null},Zf=!0,Jf=!0,Cn=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new ms,n=new pi,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new te}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=Zf,this.matrixWorldAutoUpdate=Jf,this.matrixWorldNeedsUpdate=!1,this.layers=new ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(jm,t)}rotateY(t){return this.rotateOnAxis(Qm,t)}rotateZ(t){return this.rotateOnAxis(tg,t)}translateOnAxis(t,e){return Km.copy(t).applyQuaternion(this.quaternion),this.position.add(Km.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jm,t)}translateY(t){return this.translateOnAxis(Qm,t)}translateZ(t){return this.translateOnAxis(tg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pc.copy(t):pc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(po,pc,this.up):cs.lookAt(pc,po,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(cs),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eg),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qy),$f.child=t,this.dispatchEvent($f),$f.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eg),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,t,Ky),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,jy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),u=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jf=t}};Cn.DEFAULT_UP=new D(0,1,0);var On=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},tv={type:"move"},ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},b0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Kf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=rp(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Kf(a,r,t+1/3),this.g=Kf(a,r,t),this.b=Kf(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Un){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){let n=b0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=la(t.r),this.g=la(t.g),this.b=la(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return he.workingToColorSpace(An.copy(this),t),Math.round(ne(An.r*255,0,255))*65536+Math.round(ne(An.g*255,0,255))*256+Math.round(ne(An.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(An.copy(this),e);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Un){he.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,s=An.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(hr),wi.s===0&&(wi.h=hr.h),hr.s===0&&(hr.h=wi.h);let n=Ao(wi.h,hr.h,e),s=Ao(wi.s,hr.s,e),r=Ao(wi.l,hr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Zt;Zt.NAMES=b0;var $i=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ms,this.environmentIntensity=1,this.environmentRotation=new ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ti=new D,us=new D,jf=new D,hs=new D,qr=new D,Yr=new D,ng=new D,Qf=new D,td=new D,ed=new D,nd=new ge,id=new ge,sd=new ge,$n=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ti.subVectors(t,e),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ti.subVectors(s,e),us.subVectors(n,e),jf.subVectors(t,e);let a=Ti.dot(Ti),o=Ti.dot(us),l=Ti.dot(jf),c=us.dot(us),f=us.dot(jf),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(c*l-o*f)*h,p=(a*f-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hs.x),l.addScaledVector(a,hs.y),l.addScaledVector(o,hs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return nd.setScalar(0),id.setScalar(0),sd.setScalar(0),nd.fromBufferAttribute(t,e),id.fromBufferAttribute(t,n),sd.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(nd,r.x),a.addScaledVector(id,r.y),a.addScaledVector(sd,r.z),a}static isFrontFacing(t,e,n,s){return Ti.subVectors(n,e),us.subVectors(t,e),Ti.cross(us).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Ti.cross(us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;qr.subVectors(s,n),Yr.subVectors(r,n),Qf.subVectors(t,n);let l=qr.dot(Qf),c=Yr.dot(Qf);if(l<=0&&c<=0)return e.copy(n);td.subVectors(t,s);let f=qr.dot(td),u=Yr.dot(td);if(f>=0&&u<=f)return e.copy(s);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(qr,a);ed.subVectors(t,r);let d=qr.dot(ed),p=Yr.dot(ed);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Yr,o);let m=f*p-d*u;if(m<=0&&u-f>=0&&d-p>=0)return ng.subVectors(r,s),o=(u-f)/(u-f+(d-p)),e.copy(s).addScaledVector(ng,o);let g=1/(m+_+h);return a=_*g,o=h*g,e.copy(n).addScaledVector(qr,a).addScaledVector(Yr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},me=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ai):Ai.fromBufferAttribute(r,a),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mc.copy(n.boundingBox)),mc.applyMatrix4(t.matrixWorld),this.union(mc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(mo),gc.subVectors(this.max,mo),$r.subVectors(t.a,mo),Zr.subVectors(t.b,mo),Jr.subVectors(t.c,mo),!rd(ev,$r,Zr,Jr,gc)))return!1;Ds.subVectors(Zr,$r),Us.subVectors(Jr,Zr),fr.subVectors($r,Jr);let e=[0,-Ds.z,Ds.y,0,-Us.z,Us.y,0,-fr.z,fr.y,Ds.z,0,-Ds.x,Us.z,0,-Us.x,fr.z,0,-fr.x,-Ds.y,Ds.x,0,-Us.y,Us.x,0,-fr.y,fr.x,0];return rd(e,$r,Zr,Jr,gc)?(xc.crossVectors(Ds,Us),e=[xc.x,xc.y,xc.z],rd(e,$r,Zr,Jr,gc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fs=[new D,new D,new D,new D,new D,new D,new D,new D],Ai=new D,mc=new me,$r=new D,Zr=new D,Jr=new D,Ds=new D,Us=new D,fr=new D,mo=new D,gc=new D,xc=new D,dr=new D,ev=[1,0,0,0,1,0,0,0,1];function rd(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){dr.fromArray(i,r);let o=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),l=t.dot(dr),c=e.dot(dr),f=n.dot(dr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var on=new D,_c=new ct,nv=0,Ne=class extends Yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ip,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?Mh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_c.fromBufferAttribute(this,e),_c.applyMatrix3(t),this.setXY(e,_c.x,_c.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ap(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):op(t,this.array)}};var Uo=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fo=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},iv=new me,go=new D,ad=new D,ln=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):iv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(go,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ad.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(ad)),this.expandByPoint(go.copy(t.center).sub(ad))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sv=0,fi=new Ft,od=new Cn,Kr=new D,ii=new me,xo=new me,Bi=new D,yc=new D,vc=new D,Ce=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ey(t)?Fo:Uo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,n){return fi.makeTranslation(t,e,n),this.applyMatrix4(fi),this}scale(t,e,n){return fi.makeScale(t,e,n),this.applyMatrix4(fi),this}lookAt(t){return od.lookAt(t),od.updateMatrix(),this.applyMatrix4(od.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new me);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(yc.addVectors(this.boundingBox.min,ii.min),vc.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(yc),this.boundingBox.expandByPoint(vc)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xo.setFromBufferAttribute(o),this.morphTargetsRelative?(yc.addVectors(ii.min,xo.min),vc.addVectors(ii.max,xo.max),ii.expandByPoint(yc),ii.expandByPoint(vc)):(ii.expandByPoint(xo.min),ii.expandByPoint(xo.max))}ii.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Bi.fromBufferAttribute(o,c),l&&(Kr.fromBufferAttribute(t,c),Bi.add(Kr)),s=Math.max(s,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new D,l[A]=new D;let f=new D,u=new D,h=new D,d=new ct,p=new ct,_=new ct,m=new D,g=new D;function y(A,T,E){c[A]=c[T]=c[E]=1,f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,E),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,E),u.sub(f),h.sub(f),p.sub(d),_.sub(d);let I=1/(p.x*_.y-_.x*p.y);isFinite(I)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(I),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(I),o[A].add(m),o[T].add(m),o[E].add(m),l[A].add(g),l[T].add(g),l[E].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,T=S.length;A<T;++A){let E=S[A],I=E.start,R=E.count;for(let L=I,F=Math.min(t.count,I+R);L<F;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new D,b=new D,w=new D,x=new D;function M(A){w.fromBufferAttribute(s,A),x.copy(w);let T=o[A];v.copy(T),v.sub(w.multiplyScalar(w.dot(T))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),b.crossVectors(x,T);let I=b.dot(l[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,I)}for(let A=0,T=n.count;A<T;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,f=new D,u=new D;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(f),l.add(f),c.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bi.fromBufferAttribute(t,e),Bi.normalize(),t.setXYZ(e,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f),d=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*f;for(let g=0;g<f;g++)h[p++]=c[d++]}return new Ne(h,f,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,u=c.length;f<u;f++){let h=c[f],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],u=r[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ip,this.updateRanges=[],this.version=0,this.uuid=Ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ig(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ig(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ig(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ss()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Dn=new D,si=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Mh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){No("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){No("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ap(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):op(t,this.data.array)}},ld=new D,rv=new D,av=new te,hn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ld.subVectors(n,e).cross(rv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ld),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||av.getNormalMatrix(t),s=this.coplanarPoint(ld).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ov=0,mi=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=Ca,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Od,this.blendDst=Bd,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=d0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jc,this.stencilZFail=jc,this.stencilZPass=jc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xa=class extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jr,_o=new D,Qr=new D,ta=new D,ea=new ct,yo=new ct,w0=new Ft,Mc=new D,vo=new D,Sc=new D,sg=new ct,cd=new ct,rg=new ct,Bo=class extends Cn{constructor(t=new xa){if(super(),this.isSprite=!0,this.type="Sprite",jr===void 0){jr=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Oo(e,5);jr.setIndex([0,1,2,0,2,3]),jr.setAttribute("position",new si(n,3,0,!1)),jr.setAttribute("uv",new si(n,2,3,!1))}this.geometry=jr,this.material=t,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qr.setFromMatrixScale(this.matrixWorld),w0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ta.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-ta.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;bc(Mc.set(-.5,-.5,0),ta,a,Qr,s,r),bc(vo.set(.5,-.5,0),ta,a,Qr,s,r),bc(Sc.set(.5,.5,0),ta,a,Qr,s,r),sg.set(0,0),cd.set(1,0),rg.set(1,1);let o=t.ray.intersectTriangle(Mc,vo,Sc,!1,_o);if(o===null&&(bc(vo.set(-.5,.5,0),ta,a,Qr,s,r),cd.set(0,1),o=t.ray.intersectTriangle(Mc,Sc,vo,!1,_o),o===null))return;let l=t.ray.origin.distanceTo(_o);l<t.near||l>t.far||e.push({distance:l,point:_o.clone(),uv:$n.getInterpolation(_o,Mc,vo,Sc,sg,cd,rg,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function bc(i,t,e,n,s,r){ea.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(yo.x=r*ea.x-s*ea.y,yo.y=s*ea.x+r*ea.y):yo.copy(ea),i.copy(t),i.x+=yo.x,i.y+=yo.y,i.applyMatrix4(w0)}var ds=new D,ud=new D,wc=new D,Tc=new D,gs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ds.copy(this.origin).addScaledVector(this.direction,e),ds.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ud.copy(t).add(e).multiplyScalar(.5),wc.copy(e).sub(t).normalize(),Tc.copy(this.origin).sub(ud);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wc),o=Tc.dot(this.direction),l=-Tc.dot(wc),c=Tc.lengthSq(),f=Math.abs(1-a*a),u,h,d,p;if(f>0)if(u=a*l-o,h=a*o-l,p=r*f,u>=0)if(h>=-p)if(h<=p){let _=1/f;u*=_,h*=_,d=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h<=-p?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c):h<=p?(u=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ud).addScaledVector(wc,h),d}intersectSphere(t,e){if(t.radius<0)return null;ds.subVectors(t.center,this.origin);let n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ds)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,y=n.y-a.y,S=n.z-a.z,v=Math.abs(l),b=Math.abs(c),w=Math.abs(f),x,M,A,T,E,I,R,L,F,H,V,J;if(v>=b&&v>=w?(A=l,I=u,F=p,J=g,l>=0?(x=c,M=f,T=h,E=d,R=_,L=m,H=y,V=S):(x=f,M=c,T=d,E=h,R=m,L=_,H=S,V=y)):b>=w?(A=c,I=h,F=_,J=y,c>=0?(x=f,M=l,T=d,E=u,R=m,L=p,H=S,V=g):(x=l,M=f,T=u,E=d,R=p,L=m,H=g,V=S)):(A=f,I=d,F=m,J=S,f>=0?(x=l,M=c,T=u,E=h,R=p,L=_,H=g,V=y):(x=c,M=l,T=h,E=u,R=_,L=p,H=y,V=g)),A===0)return null;let q=x/A,tt=M/A,ut=1/A,yt=T-q*I,Bt=E-tt*I,et=R-q*F,ft=L-tt*F,wt=H-q*J,Ot=V-tt*J,gt=wt*ft-Ot*et,kt=yt*Ot-Bt*wt,Oe=et*Bt-ft*yt;if(s){if(gt<0||kt<0||Oe<0)return null}else if((gt<0||kt<0||Oe<0)&&(gt>0||kt>0||Oe>0))return null;let zt=gt+kt+Oe;if(zt===0)return null;let ue=ut*(gt*I+kt*F+Oe*J);return(zt>0?ue<0:ue>0)?null:this.at(ue/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gi=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=Ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ag=new Ft,pr=new gs,Ac=new ln,og=new D,Ec=new D,Cc=new D,Rc=new D,lg=new D,cg=new D,ug=new D,Pc=new ct,Ic=new ct,Lc=new ct,hd=new ge,Nc=new ge,hg=new D,Dc=new D,ie=class extends Cn{constructor(t=new Ce,e=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Nc.setScalar(0);for(let c=0,f=a.length;c<f;c++){let u=l[c];u!==0&&(hd.fromBufferAttribute(a[c],e),o?Nc.addScaledVector(hd,u):Nc.addScaledVector(hd.sub(n),u))}n.add(Nc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ac.copy(n.boundingSphere),Ac.applyMatrix4(r),pr.copy(t.ray).recast(t.near),!(Ac.containsPoint(pr.origin)===!1&&(pr.intersectSphere(Ac,og)===null||pr.origin.distanceToSquared(og)>(t.far-t.near)**2))&&(ag.copy(r).invert(),pr.copy(t.ray).applyMatrix4(ag),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,b=S;v<b;v+=3){let w=o.getX(v),x=o.getX(v+1),M=o.getX(v+2);s=Uc(this,g,t,n,c,f,u,w,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let y=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);s=Uc(this,a,t,n,c,f,u,y,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,b=S;v<b;v+=3){let w=v,x=v+1,M=v+2;s=Uc(this,g,t,n,c,f,u,w,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let y=m,S=m+1,v=m+2;s=Uc(this,a,t,n,c,f,u,y,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function lv(i,t,e,n,s,r,a,o){let l;if(t.side===xn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ci,o),l===null)return null;Dc.copy(o),Dc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Dc);return c<e.near||c>e.far?null:{distance:c,point:Dc.clone(),object:i}}function Uc(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ec),i.getVertexAttribute("position",l,Cc),i.getVertexAttribute("position",c,Rc);let f=lv(i,t,e,n,Ec,Cc,Rc,hg);if(f){let u=new D;$n.getBarycoord(hg,Ec,Cc,Rc,u),s&&(i.getVertexAttribute("uv",o,Pc),i.getVertexAttribute("uv",l,Ic),i.getVertexAttribute("uv",c,Lc),f.uv=new ct().addScaledVector(Pc,u.x).addScaledVector(Ic,u.y).addScaledVector(Lc,u.z)),r&&(i.getVertexAttribute("uv1",o,Pc),i.getVertexAttribute("uv1",l,Ic),i.getVertexAttribute("uv1",c,Lc),f.uv1=new ct().addScaledVector(Pc,u.x).addScaledVector(Ic,u.y).addScaledVector(Lc,u.z)),a&&(i.getVertexAttribute("normal",o,lg),i.getVertexAttribute("normal",l,cg),i.getVertexAttribute("normal",c,ug),f.normal=new D().addScaledVector(lg,u.x).addScaledVector(cg,u.y).addScaledVector(ug,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new D,materialIndex:0};$n.getNormal(Ec,Cc,Rc,h.normal),f.face=h,f.barycoord=u}return f}var Wi=class extends kn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Me,f=Me,u,h){super(null,a,o,l,c,f,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},na=new Ft,fg=new Ft,Fc=[],dg=new me,cv=new Ft,Mo=new ie,So=new ln,zo=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new me),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,na),dg.copy(t.boundingBox).applyMatrix4(na),this.boundingBox.union(dg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,na),So.copy(t.boundingSphere).applyMatrix4(na),this.boundingSphere.union(So)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(n),t.ray.intersectsSphere(So)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,na),fg.multiplyMatrices(n,na),Mo.matrixWorld=fg,Mo.raycast(t,Fc);for(let a=0,o=Fc.length;a<o;a++){let l=Fc[a];l.instanceId=r,l.object=this,e.push(l)}Fc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(s*this.count),s,this.count,Hu,mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},mr=new ln,uv=new ct(.5,.5),Oc=new D,xs=class{constructor(t=new hn,e=new hn,n=new hn,s=new hn,r=new hn,a=new hn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],u=r[5],h=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],y=r[12],S=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-a,d-f,g-p,b-y).normalize(),s[1].setComponents(c+a,d+f,g+p,b+y).normalize(),s[2].setComponents(c+o,d+u,g+_,b+S).normalize(),s[3].setComponents(c-o,d-u,g-_,b-S).normalize(),n)s[4].setComponents(l,h,m,v).normalize(),s[5].setComponents(c-l,d-h,g-m,b-v).normalize();else if(s[4].setComponents(c-l,d-h,g-m,b-v).normalize(),e===di)s[5].setComponents(c+l,d+h,g+m,b+v).normalize();else if(e===ha)s[5].setComponents(l,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(t){mr.center.set(0,0,0);let e=uv.distanceTo(t.center);return mr.radius=.7071067811865476+e,mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Oc.x=s.normal.x>0?t.max.x:t.min.x,Oc.y=s.normal.y>0?t.max.y:t.min.y,Oc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pg=new Ft,ko=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];pg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xs),n[s].setFromProjectionMatrix(pg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};function hv(i,t){return i-t}function fv(i,t){return i.z-t.z}function dv(i,t){return t.z-i.z}var wd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},Yn=new Ft,pv=new Zt(1,1,1),mv=new xs,gv=new ko,Bc=new me,zi=new ln,fd=new D,mg=new D,gg=new D,xv=new D,dd=new wd,En=new ie,zc=[];function _v(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,i.getComponent(r,a))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function ki(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var Vo=class extends ie{constructor(t,e,n=e*2,s){super(new Ce,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new Wi(e,t,t,fl,Jn)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Wi(e,t,t,zn,mn);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Wi(e,t,t,zn,mn);n.colorSpace=he.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,f=new o.constructor(n*l),u=new Ne(f,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new Ne(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=t.getAttribute(n),r=e.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new me);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Yn),this.getBoundingBoxAt(r,Bc).applyMatrix4(Yn),t.union(Bc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Yn),this.getBoundingSphereAt(r,zi).applyMatrix4(Yn),t.union(zi)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(s=Gm(this._availableInstanceIds),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Yn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(pv.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Gm(this._availableGeometryIds),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(s&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let f in n.attributes){let u=e.getAttribute(f),h=n.getAttribute(f);_v(u,h,l);let d=u.itemSize;for(let p=u.count,_=c;p<_;p++){let m=l+p;for(let g=0;g<d;g++)h.setComponent(m,g,0)}h.needsUpdate=!0,h.addUpdateRange(l*d,c*d)}if(s){let f=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let h=0;h<a.count;h++)r.setX(f+h,l+a.getX(h));for(let h=a.count,d=u;h<d;h++)r.setX(f+h,l);r.needsUpdate=!0,r.addUpdateRange(f,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,Hm(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,Hm(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:f,vertexStart:u,reservedIndexCount:h}=c,d=r.index,p=d.array,_=t-u;for(let m=f;m<f+h;m++)p[m]=p[m]+_;d.array.copyWithin(e,f,f+h),d.addUpdateRange(e,h),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:f,reservedVertexCount:u}=c,h=r.attributes;for(let d in h){let p=h[d],{array:_,itemSize:m}=p;_.copyWithin(t*m,f*m,(f+u)*m),p.addUpdateRange(t*m,u*m),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new me,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let f=l;a&&(f=a.getX(f)),r.expandByPoint(fd.fromBufferAttribute(o,f))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new ln;this.getBoundingBoxAt(t,Bc),Bc.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=s.start,f=s.start+s.count;c<f;c++){let u=c;a&&(u=a.getX(u)),fd.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(fd))}r.radius=Math.sqrt(l),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(hv);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);ki(this._multiDrawCounts,s),ki(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);ki(this._mergedDrawCounts,a),ki(this._mergedDrawStarts,o),ki(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,f=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),ki(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),f.dispose(),this._initMatricesTexture(),ki(f.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),ki(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ce,this._initializeGeometry(r));let a=this.geometry;r.index&&ki(r.index.array,a.index.array);for(let o in r.attributes)ki(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),zi.copy(this.boundingSphere),zi.applyMatrix4(r),t.ray.intersectsSphere(zi)!==!1){En.material=this.material,En.geometry.index=a.index,En.geometry.attributes=a.attributes,En.geometry.boundingBox===null&&(En.geometry.boundingBox=new me),En.geometry.boundingSphere===null&&(En.geometry.boundingSphere=new ln);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,f=s[c];En.geometry.setDrawRange(f.start,f.count),this.getMatrixAt(o,En.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,En.geometry.boundingBox),this.getBoundingSphereAt(c,En.geometry.boundingSphere),En.raycast(t,zc);for(let u=0,h=zc.length;u<h;u++){let d=zc[u];d.object=this,d.batchId=o,e.push(d)}zc.length=0}En.material=null,En.geometry.index=null,En.geometry.attributes={},En.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,s="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,f=this._multiDrawStarts,u=this._multiDrawCounts,h=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,_=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,y=t.isArrayCamera?gv:mv;m&&(t.isArrayCamera?y.setFromArrayCamera(t):(Yn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),y.setFromProjectionMatrix(Yn,t.coordinateSystem,t.reversedDepth)));let S=0,v=0;if(this.sortObjects){Yn.copy(this.matrixWorld).invert(),mg.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Yn),gg.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Yn);for(let x=0,M=c.length;x<M;x++)if(c[x].visible&&c[x].active){let A=c[x].geometryIndex;this.getMatrixAt(x,Yn),this.getBoundingSphereAt(A,zi).applyMatrix4(Yn);let T=!1;if(m&&(T=!y.intersectsSphere(zi)),!T){let E=_[A],I=xv.subVectors(zi.center,mg).dot(gg);dd.push(E.start,E.count,I,x)}}let b=dd.list,w=this.customSort;w===null?b.sort(n.transparent?dv:fv):w.call(this,b,t);for(let x=0,M=b.length;x<M;x++){let A=b[x],T=A.start*o*l,E=A.count*l;s==="merged"?v>0&&h[v-1]===T&&d[v-1]===E?p[v-1]++:(h[v]=T,d[v]=E,p[v]=1,v++):(f[S]=T,u[S]=E),g[S]=A.index,S++}dd.reset()}else for(let b=0,w=c.length;b<w;b++)if(c[b].visible&&c[b].active){let x=c[b].geometryIndex,M=!1;if(m&&(this.getMatrixAt(b,Yn),this.getBoundingSphereAt(x,zi).applyMatrix4(Yn),M=!y.intersectsSphere(zi)),!M){let A=_[x],T=A.start*o*l,E=A.count*l;s==="merged"?v>0&&h[v-1]===T&&d[v-1]===E?p[v-1]++:(h[v]=T,d[v]=E,p[v]=1,v++):(f[S]=T,u[S]=E),g[S]=b,S++}}r.needsUpdate=!0,this._multiDrawCount=S,this._mergedDrawCount=v,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,s,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(t,e,n,s,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}},hu=class extends mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},fu=new D,du=new D,xg=new Ft,bo=new gs,kc=new ln,pd=new D,_g=new D,Os=class extends Cn{constructor(t=new Ce,e=new hu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)fu.fromBufferAttribute(e,s-1),du.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=fu.distanceTo(du);t.setAttribute("lineDistance",new Qt(n,1))}else Yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kc.copy(n.boundingSphere),kc.applyMatrix4(s),kc.radius+=r,t.ray.intersectsSphere(kc)===!1)return;xg.copy(s).invert(),bo.copy(t.ray).applyMatrix4(xg);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=d,m=p-1;_<m;_+=c){let g=f.getX(_),y=f.getX(_+1),S=Vc(this,t,bo,l,g,y,_);S&&e.push(S)}if(this.isLineLoop){let _=f.getX(p-1),m=f.getX(d),g=Vc(this,t,bo,l,_,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=d,m=p-1;_<m;_+=c){let g=Vc(this,t,bo,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=Vc(this,t,bo,l,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vc(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(fu.fromBufferAttribute(o,s),du.fromBufferAttribute(o,r),e.distanceSqToSegment(fu,du,pd,_g)>n)return;pd.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(pd);if(!(c<t.near||c>t.far))return{distance:c,point:_g.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var yg=new D,vg=new D,_a=class extends Os{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)yg.fromBufferAttribute(e,s),vg.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+yg.distanceTo(vg);t.setAttribute("lineDistance",new Qt(n,1))}else Yt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ya=class extends Os{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},pu=class extends mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mg=new Ft,Td=new gs,Hc=new ln,Gc=new D,va=class extends Cn{constructor(t=new Ce,e=new pu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hc.copy(n.boundingSphere),Hc.applyMatrix4(s),Hc.radius+=r,t.ray.intersectsSphere(Hc)===!1)return;Mg.copy(s).invert(),Td.copy(t.ray).applyMatrix4(Mg);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=h,_=d;p<_;p++){let m=c.getX(p);Gc.fromBufferAttribute(u,m),Sg(Gc,m,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=h,_=d;p<_;p++)Gc.fromBufferAttribute(u,p),Sg(Gc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sg(i,t,e,n,s,r,a){let o=Td.distanceSqToPoint(i);if(o<e){let l=new D;Td.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ho=class extends kn{constructor(t=[],e=vs,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xr=class extends kn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends kn{constructor(t,e,n=Jn,s,r,a,o=Me,l=Me,c,f=qi,u=1){if(f!==qi&&f!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Go=class extends Ei{constructor(t,e=Jn,n=vs,s,r,a=Me,o=Me,l,c=qi){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wo=class extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ma=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],u=[],h=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(u,2));function p(_,m,g,y,S,v,b,w,x,M,A){let T=v/x,E=b/M,I=v/2,R=b/2,L=w/2,F=x+1,H=M+1,V=0,J=0,q=new D;for(let tt=0;tt<H;tt++){let ut=tt*E-R;for(let yt=0;yt<F;yt++){let Bt=yt*T-I;q[_]=Bt*y,q[m]=ut*S,q[g]=L,c.push(q.x,q.y,q.z),q[_]=0,q[m]=0,q[g]=w>0?1:-1,f.push(q.x,q.y,q.z),u.push(yt/x),u.push(1-tt/M),V+=1}}for(let tt=0;tt<M;tt++)for(let ut=0;ut<x;ut++){let yt=h+ut+F*tt,Bt=h+ut+F*(tt+1),et=h+(ut+1)+F*(tt+1),ft=h+(ut+1)+F*tt;l.push(yt,Bt,ft),l.push(Bt,et,ft),J+=6}o.addGroup(d,J,A),d+=J,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var _r=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],h=[],d=[],p=0,_=[],m=n/2,g=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function y(){let v=new D,b=new D,w=0,x=(e-t)/n;for(let M=0;M<=r;M++){let A=[],T=M/r,E=T*(e-t)+t;for(let I=0;I<=s;I++){let R=I/s,L=R*l+o,F=Math.sin(L),H=Math.cos(L);b.x=E*F,b.y=-T*n+m,b.z=E*H,u.push(b.x,b.y,b.z),v.set(F,x,H).normalize(),h.push(v.x,v.y,v.z),d.push(R,1-T),A.push(p++)}_.push(A)}for(let M=0;M<s;M++)for(let A=0;A<r;A++){let T=_[A][M],E=_[A+1][M],I=_[A+1][M+1],R=_[A][M+1];(t>0||A!==0)&&(f.push(T,E,R),w+=3),(e>0||A!==r-1)&&(f.push(E,I,R),w+=3)}c.addGroup(g,w,0),g+=w}function S(v){let b=p,w=new ct,x=new D,M=0,A=v===!0?t:e,T=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*T,0),h.push(0,T,0),d.push(.5,.5),p++;let E=p;for(let I=0;I<=s;I++){let L=I/s*l+o,F=Math.cos(L),H=Math.sin(L);x.x=A*H,x.y=m*T,x.z=A*F,u.push(x.x,x.y,x.z),h.push(0,T,0),w.x=F*.5+.5,w.y=H*.5*T+.5,d.push(w.x,w.y),p++}for(let I=0;I<s;I++){let R=b+I,L=E+I;v===!0?f.push(L,L+1,R):f.push(L+1,L,R),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var mu=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),f(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let S=new D,v=new D,b=new D;for(let w=0;w<e.length;w+=3)d(e[w+0],S),d(e[w+1],v),d(e[w+2],b),l(S,v,b,y)}function l(y,S,v,b){let w=b+1,x=[];for(let M=0;M<=w;M++){x[M]=[];let A=y.clone().lerp(v,M/w),T=S.clone().lerp(v,M/w),E=w-M;for(let I=0;I<=E;I++)I===0&&M===w?x[M][I]=A:x[M][I]=A.clone().lerp(T,I/E)}for(let M=0;M<w;M++)for(let A=0;A<2*(w-M)-1;A++){let T=Math.floor(A/2);A%2===0?(h(x[M][T+1]),h(x[M+1][T]),h(x[M][T])):(h(x[M][T+1]),h(x[M+1][T+1]),h(x[M+1][T]))}}function c(y){let S=new D;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(y),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function f(){let y=new D;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let v=m(y)/2/Math.PI+.5,b=g(y)/Math.PI+.5;a.push(v,1-b)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let S=a[y+0],v=a[y+2],b=a[y+4],w=Math.max(S,v,b),x=Math.min(S,v,b);w>.9&&x<.1&&(S<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,S){let v=y*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function p(){let y=new D,S=new D,v=new D,b=new D,w=new ct,x=new ct,M=new ct;for(let A=0,T=0;A<r.length;A+=9,T+=6){y.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),w.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),M.set(a[T+4],a[T+5]),b.copy(y).add(S).add(v).divideScalar(3);let E=m(b);_(w,T+0,y,E),_(x,T+2,S,E),_(M,T+4,v,E)}}function _(y,S,v,b){b<0&&y.x===1&&(a[S]=y.x-1),v.x===0&&v.z===0&&(a[S]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],h=n[s+1]-f,d=(a-f)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ct:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Ft;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Sa=class extends ri{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*f-d*u+this.aX,c=h*u+d*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gu=class extends Sa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lp(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,u){let h=(a-r)/c-(o-r)/(c+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+u)+(l-o)/u;h*=f,d*=f,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var bg=new D,wg=new D,md=new lp,gd=new lp,xd=new lp,xu=class extends ri{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(wg.subVectors(s[0],s[1]).add(s[0]),c=wg);let u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(bg.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=bg),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),md.initNonuniformCatmullRom(c.x,u.x,h.x,f.x,p,_,m),gd.initNonuniformCatmullRom(c.y,u.y,h.y,f.y,p,_,m),xd.initNonuniformCatmullRom(c.z,u.z,h.z,f.z,p,_,m)}else this.curveType==="catmullrom"&&(md.initCatmullRom(c.x,u.x,h.x,f.x,this.tension),gd.initCatmullRom(c.y,u.y,h.y,f.y,this.tension),xd.initCatmullRom(c.z,u.z,h.z,f.z,this.tension));return n.set(md.calc(l),gd.calc(l),xd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Tg(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function yv(i,t){let e=1-i;return e*e*t}function vv(i,t){return 2*(1-i)*i*t}function Mv(i,t){return i*i*t}function Eo(i,t,e,n){return yv(i,t)+vv(i,e)+Mv(i,n)}function Sv(i,t){let e=1-i;return e*e*e*t}function bv(i,t){let e=1-i;return 3*e*e*i*t}function wv(i,t){return 3*(1-i)*i*i*t}function Tv(i,t){return i*i*i*t}function Co(i,t,e,n,s){return Sv(i,t)+bv(i,e)+wv(i,n)+Tv(i,s)}var Xo=class extends ri{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Co(t,s.x,r.x,a.x,o.x),Co(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_u=class extends ri{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Co(t,s.x,r.x,a.x,o.x),Co(t,s.y,r.y,a.y,o.y),Co(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qo=class extends ri{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yu=class extends ri{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends ri{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Eo(t,s.x,r.x,a.x),Eo(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vu=class extends ri{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Eo(t,s.x,r.x,a.x),Eo(t,s.y,r.y,a.y),Eo(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Tg(o,l.x,c.x,f.x,u.x),Tg(o,l.y,c.y,f.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},Ag=Object.freeze({__proto__:null,ArcCurve:gu,CatmullRomCurve3:xu,CubicBezierCurve:Xo,CubicBezierCurve3:_u,EllipseCurve:Sa,LineCurve:qo,LineCurve3:yu,QuadraticBezierCurve:Yo,QuadraticBezierCurve3:vu,SplineCurve:$o}),Mu=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ag[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ag[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Zo=class extends Mu{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qo(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Yo(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Xo(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $o(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Sa(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ba=class extends Zo{constructor(t){super(t),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Zo().fromJSON(s))}return this}};function Av(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=T0(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Iv(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let f=o,u=l;for(let h=e;h<s;h+=e){let d=i[h],p=i[h+1];d<o&&(o=d),p<l&&(l=p),d>f&&(f=d),p>u&&(u=p)}c=Math.max(f-o,u-l),c=c!==0?32767/c:0}return Jo(r,a,e,o,l,c,0),a}function T0(i,t,e,n,s){let r;if(s===Hv(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Eg(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Eg(a/n|0,i[a],i[a+1],r);return r&&wa(r,r.next)&&(jo(r),r=r.next),r}function yr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(wa(e,e.next)||Qe(e.prev,e,e.next)===0)){if(jo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Jo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Fv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Cv(i,n,s,r):Ev(i)){t.push(l.i,i.i,c.i),jo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Rv(yr(i),t),Jo(i,t,e,n,s,r,2)):a===2&&Pv(i,t,e,n,s,r):Jo(yr(i),t,e,n,s,r,1);break}}}function Ev(i){let t=i.prev,e=i,n=i.next;if(Qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,f=Math.min(s,r,a),u=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=h&&p.y>=u&&p.y<=d&&wo(s,o,r,l,a,c,p.x,p.y)&&Qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Cv(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Qe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,u=r.y,h=a.y,d=Math.min(o,l,c),p=Math.min(f,u,h),_=Math.max(o,l,c),m=Math.max(f,u,h),g=Ad(d,p,t,e,n),y=Ad(_,m,t,e,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=g&&v&&v.z<=y;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&wo(o,f,l,u,c,h,S.x,S.y)&&Qe(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&wo(o,f,l,u,c,h,v.x,v.y)&&Qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&wo(o,f,l,u,c,h,S.x,S.y)&&Qe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&wo(o,f,l,u,c,h,v.x,v.y)&&Qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Rv(i,t){let e=i;do{let n=e.prev,s=e.next.next;!wa(n,s)&&E0(n,e,e.next,s)&&Ko(n,s)&&Ko(s,n)&&(t.push(n.i,e.i,s.i),jo(e),jo(e.next),e=i=s),e=e.next}while(e!==i);return yr(e)}function Pv(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zv(a,o)){let l=C0(a,o);a=yr(a,a.next),l=yr(l,l.next),Jo(a,t,e,n,s,r,0),Jo(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Iv(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=T0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Bv(c))}s.sort(Lv);for(let r=0;r<s.length;r++)e=Nv(s[r],e);return e}function Lv(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Nv(i,t){let e=Dv(i,t);if(!e)return t;let n=C0(e,i);return yr(n,n.next),yr(e,e.next)}function Dv(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(wa(i,e))return e;do{if(wa(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&A0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ko(e,i)&&(u<f||u===f&&(e.x>a.x||e.x===a.x&&Uv(a,e)))&&(a=e,f=u)}e=e.next}while(e!==o);return a}function Uv(i,t){return Qe(i.prev,i,t.prev)<0&&Qe(t.next,i,i.next)<0}function Fv(i,t,e,n){let s=i;do s.z===0&&(s.z=Ad(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ov(s)}function Ov(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Ad(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function A0(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function wo(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&A0(i,t,e,n,s,r,a,o)}function zv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!kv(i,t)&&(Ko(i,t)&&Ko(t,i)&&Vv(i,t)&&(Qe(i.prev,i,t.prev)||Qe(i,t.prev,t))||wa(i,t)&&Qe(i.prev,i,i.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function wa(i,t){return i.x===t.x&&i.y===t.y}function E0(i,t,e,n){let s=Xc(Qe(i,t,e)),r=Xc(Qe(i,t,n)),a=Xc(Qe(e,n,i)),o=Xc(Qe(e,n,t));return!!(s!==r&&a!==o||s===0&&Wc(i,e,t)||r===0&&Wc(i,n,t)||a===0&&Wc(e,i,n)||o===0&&Wc(e,t,n))}function Wc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Xc(i){return i>0?1:i<0?-1:0}function kv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&E0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ko(i,t){return Qe(i.prev,i,i.next)<0?Qe(i,t,i.next)>=0&&Qe(i,i.prev,t)>=0:Qe(i,t,i.prev)<0||Qe(i,i.next,t)<0}function Vv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function C0(i,t){let e=Ed(i.i,i.x,i.y),n=Ed(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Eg(i,t,e,n){let s=Ed(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ed(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hv(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Cd=class{static triangulate(t,e,n=2){return Av(t,e,n)}},Xi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Cg(t),Rg(n,t);let a=t.length;e.forEach(Cg);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Rg(n,e[l]);let o=Cd.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Cg(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Rg(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Qo=class i extends mu{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var xi=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,u=t/o,h=e/l,d=[],p=[],_=[],m=[];for(let g=0;g<f;g++){let y=g*h-a;for(let S=0;S<c;S++){let v=S*u-r;p.push(v,-y,0),_.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let S=y+c*g,v=y+c*(g+1),b=y+1+c*(g+1),w=y+1+c*g;d.push(S,v,w),d.push(v,b,w)}this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var tl=class i extends Ce{constructor(t=new ba([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(a,2));function c(f){let u=s.length/3,h=f.extractPoints(e),d=h.shape,p=h.holes;Xi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];Xi.isClockWise(y)===!0&&(p[m]=y.reverse())}let _=Xi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];d=d.concat(y)}for(let m=0,g=d.length;m<g;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=_.length;m<g;m++){let y=_[m],S=y[0]+u,v=y[1]+u,b=y[2]+u;n.push(S,v,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Gv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Gv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var el=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],u=new D,h=new D,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],S=g/n,v=a+S*o,b=t*Math.cos(v),w=Math.sqrt(t*t-b*b),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let A=M/e,T=s+A*r;u.x=-w*Math.cos(T),u.y=b,u.z=w*Math.sin(T),p.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),m.push(A+x,1-S),y.push(c++)}f.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let S=f[g][y+1],v=f[g][y],b=f[g+1][y],w=f[g+1][y+1];(g!==0||a>0)&&d.push(S,v,w),(g!==n-1||l<Math.PI)&&d.push(v,b,w)}this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var nl=class extends Ce{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new D,r=new D;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,f=l.length;c<f;++c){let u=l[c],h=u.start,d=u.count;for(let p=h,_=Math.min(o.count,h+d);p<_;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),y=o.getX(p+(m+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,y),Pg(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let f=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,f),r.fromBufferAttribute(a,u),Pg(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Qt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Pg(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function wr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ig(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ig(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=wr(i[e]);for(let s in n)t[s]=n[s]}return t}function Ig(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Sl={clone:wr,merge:Rn},Xv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xv,this.fragmentShader=qv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wr(t.uniforms),this.uniformsGroups=Wv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Su=class extends sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Bs=class extends mi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},ai=class extends mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=Ou,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ta=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bu=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ia(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wu=class extends zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Md,endingEnd:Md}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sd:r=t,o=2*e-n;break;case bd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sd:a=t,l=2*n-e;break;case bd:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-h*m+2*h*_-h*p,y=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,S=(-1-d)*m+(1.5+d)*_+.5*p,v=d*m-d*_;for(let b=0;b!==o;++b)r[b]=g*a[f+b]+y*a[c+b]+S*a[l+b]+v*a[u+b];return r}},Tu=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),u=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[l+h]*f;return r}},Au=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Eu=class extends zs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=d*h+p*2,y=u[g],S=u[g+1],v=t*h+p*2,b=f[v],w=f[v+1],x=$v(n,e,y,b,s);r[p]=R0(x,_,S,w,m)}return r}};function R0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Yv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function $v(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=R0(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Yv(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ia(e,this.TimeBufferType),this.values=ia(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ia(t.times,Array),values:ia(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),qc(t.settings)&&(n.settings={inTangents:ia(t.settings.inTangents,Array),outTangents:ia(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Au(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Eu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ro:e=this.InterpolantFactoryMethodDiscrete;break;case ou:e=this.InterpolantFactoryMethodLinear;break;case Kc:e=this.InterpolantFactoryMethodSmooth;break;case vd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return ou;case this.InterpolantFactoryMethodSmooth:return Kc;case this.InterpolantFactoryMethodBezier:return vd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;qc(this.settings)&&(Lg(this.settings.inTangents,t),Lg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;qc(this.settings)&&(Ng(this.settings.inTangents,t),Ng(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ry(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[h+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,qc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ng(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=ou;var ks=class extends oi{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Ro;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Cu=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Cu.prototype.ValueTypeName="color";var Ru=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Ru.prototype.ValueTypeName="number";var Pu=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)pi.slerpFlat(r,0,a,c-o,a,c,l);return r}},il=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Pu(this.times,this.values,this.getValueSize(),t)}};il.prototype.ValueTypeName="quaternion";il.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends oi{constructor(t,e,n){super(t,e,n)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Ro;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Iu=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Iu.prototype.ValueTypeName="vector";var Lu=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},P0=new Lu,Nu=class{constructor(t){this.manager=t!==void 0?t:P0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nu.DEFAULT_MATERIAL_NAME="__DEFAULT";var sl=class extends Cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var _d=new Ft,Dg=new D,Ug=new D,Du=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Dg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dg),Ug.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ug),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){_d.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(_d,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ha||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(_d)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yc=new D,$c=new pi,Vi=new D,rl=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yc,$c,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yc,$c,Vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Yc,$c,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yc,$c,Vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fs=new D,Fg=new ct,Og=new ct,Fn=class extends rl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return da*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,Fg,Og),e.subVectors(Og,Fg)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(To*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _s=class extends rl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rd=class extends Du{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},al=class extends sl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new Rd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ol=class extends sl{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ll=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Hs=class extends Oo{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var sa=-90,ra=1,Aa=class extends Cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fn(sa,ra,t,e);s.layers=this.layers,this.add(s);let r=new Fn(sa,ra,t,e);r.layers=this.layers,this.add(r);let a=new Fn(sa,ra,t,e);a.layers=this.layers,this.add(a);let o=new Fn(sa,ra,t,e);o.layers=this.layers,this.add(o);let l=new Fn(sa,ra,t,e);l.layers=this.layers,this.add(l);let c=new Fn(sa,ra,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Uu=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var up="\\[\\]\\.:\\/",Zv=new RegExp("["+up+"]","g"),hp="[^"+up+"]",Jv="[^"+up.replace("\\.","")+"]",Kv=/((?:WC+[\/:])*)/.source.replace("WC",hp),jv=/(WCOD+)?/.source.replace("WCOD",Jv),Qv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hp),tM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hp),eM=new RegExp("^"+Kv+jv+Qv+tM+"$"),nM=["material","materials","bones","map"],Zc=["__proto__","constructor","prototype"],Pd=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zv,"")}static parseTrackName(t){let e=eM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zc.includes(n)||Zc.includes(e.objectIndex)||Zc.includes(s)||Zc.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Pd;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HA=new Float32Array(1);var Bg=new Ft,cl=class{constructor(t,e,n=0,s=1/0){this.ray=new gs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bg),this}intersectObject(t,e=!0,n=[]){return Id(t,this,n,e),n.sort(zg),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Id(t[s],this,n,e);return n.sort(zg),n}};function zg(i,t){return i.distance-t.distance}function Id(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Id(r[a],t,e,!0)}}var xp=class xp{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};xp.prototype.isMatrix2=!0;var Ld=xp;var kg=new D,Jc=new D,aa=new D,oa=new D,yd=new D,iM=new D,sM=new D,gn=class{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){kg.subVectors(t,this.start),Jc.subVectors(this.end,this.start);let n=Jc.dot(Jc);if(n===0)return 0;let r=Jc.dot(kg)/n;return e&&(r=ne(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=iM,n=sM){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,f=t.end;aa.subVectors(c,o),oa.subVectors(f,l),yd.subVectors(o,l);let u=aa.dot(aa),h=oa.dot(oa),d=oa.dot(yd);if(u<=s&&h<=s)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=s)r=0,a=d/h,a=ne(a,0,1);else{let p=aa.dot(yd);if(h<=s)a=0,r=ne(-p/u,0,1);else{let _=aa.dot(oa),m=u*h-_*_;m!==0?r=ne((_*d-p*h)/m,0,1):r=0,a=(_*r+d)/h,a<0?(a=0,r=ne(-p/u,0,1)):a>1&&(a=1,r=ne((_-p)/u,0,1))}}return e.copy(o).addScaledVector(aa,r),n.copy(l).addScaledVector(oa,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function fp(i,t,e,n){let s=rM(n);switch(e){case jd:return i*t;case Hu:return i*t/s.components*s.byteLength;case fl:return i*t/s.components*s.byteLength;case Ws:return i*t*2/s.components*s.byteLength;case Gu:return i*t*2/s.components*s.byteLength;case Qd:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case Wu:return i*t*4/s.components*s.byteLength;case dl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qu:case $u:return Math.max(i,16)*Math.max(t,8)/4;case Xu:case Yu:return Math.max(i,8)*Math.max(t,8)/2;case Zu:case Ju:case ju:case Qu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ku:case xl:case th:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ih:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ah:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case lh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ch:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case uh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ph:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mh:case gh:case xh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _h:case yh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _l:case vh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rM(i){switch(i){case Zn:case $d:return{byteLength:1,components:1};case Ra:case Zd:case li:return{byteLength:2,components:1};case ku:case Vu:return{byteLength:2,components:4};case Jn:case zu:case mn:return{byteLength:4,components:1};case Jd:case Kd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function j0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function aM(i){let t=new WeakMap;function e(l,c){let f=l.array,u=l.usage,h=f.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,f,u),l.onUploadCallback();let p;if(f instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=i.HALF_FLOAT;else if(f instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=i.SHORT;else if(f instanceof Uint32Array)p=i.UNSIGNED_INT;else if(f instanceof Int32Array)p=i.INT;else if(f instanceof Int8Array)p=i.BYTE;else if(f instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,f){let u=c.array,h=c.updateRanges;if(i.bindBuffer(f,l),h.length===0)i.bufferSubData(f,0,u);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let _=h[d],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){let m=h[p];i.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var oM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lM=`#ifdef USE_ALPHAHASH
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
#endif`,cM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dM=`#ifdef USE_AOMAP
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
#endif`,pM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mM=`#ifdef USE_BATCHING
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
#endif`,gM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_M=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vM=`#ifdef USE_IRIDESCENCE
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
#endif`,MM=`#ifdef USE_BUMPMAP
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
#endif`,SM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,TM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,AM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,EM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,CM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,RM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,PM=`#define PI 3.141592653589793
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
} // validated`,IM=`vec3 transformedNormal = objectNormal;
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
#endif`,LM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,NM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,DM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,UM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,FM="gl_FragColor = linearToOutputTexel( gl_FragColor );",OM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,BM=`#ifdef USE_ENVMAP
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
#endif`,zM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kM=`#ifdef USE_ENVMAP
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
#endif`,VM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HM=`#ifdef USE_ENVMAP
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
#endif`,GM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,WM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,XM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,YM=`#ifdef USE_GRADIENTMAP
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
}`,$M=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ZM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,JM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,KM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jM=`#ifdef USE_ANISOTROPY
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
#endif`,QM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iS=`PhysicalMaterial material;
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
#endif`,sS=`uniform sampler2D dfgLUT;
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
}`,rS=`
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
#endif`,aS=`#if defined( RE_IndirectDiffuse )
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
#endif`,oS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gS=`#if defined( USE_POINTS_UV )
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
#endif`,xS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_S=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vS=`#if defined( USE_MORPHCOLORS )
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
#endif`,MS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,SS=`#ifdef USE_MORPHTARGETS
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
#endif`,bS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,TS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,AS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ES=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,RS=`#ifdef USE_NORMALMAP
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
#endif`,PS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,LS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,NS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,DS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,US=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,FS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,OS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,BS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,VS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,HS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,GS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,WS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,XS=`float getShadowMask() {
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
}`,qS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,YS=`#ifdef USE_SKINNING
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
#endif`,$S=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ZS=`#ifdef USE_SKINNING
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
#endif`,JS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,KS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,QS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tb=`#ifdef USE_TRANSMISSION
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
#endif`,eb=`#ifdef USE_TRANSMISSION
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
#endif`,nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ab=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ob=`uniform sampler2D t2D;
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
}`,lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cb=`uniform float backgroundBlurriness;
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
}`,ub=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fb=`#include <common>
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
}`,db=`#if DEPTH_PACKING == 3200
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
}`,pb=`#define DISTANCE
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
}`,mb=`#define DISTANCE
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
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_b=`uniform float scale;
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
}`,yb=`uniform vec3 diffuse;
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
}`,vb=`#include <common>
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
}`,Mb=`uniform vec3 diffuse;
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
}`,Sb=`#define LAMBERT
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
}`,bb=`#define LAMBERT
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
}`,wb=`#define MATCAP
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
}`,Tb=`#define MATCAP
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
}`,Ab=`#define NORMAL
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
}`,Eb=`#define NORMAL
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
}`,Cb=`#define PHONG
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
}`,Rb=`#define PHONG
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
}`,Pb=`#define STANDARD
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
}`,Ib=`#define STANDARD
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
}`,Lb=`#define TOON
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
}`,Nb=`#define TOON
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
}`,Db=`uniform float size;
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
}`,Ub=`uniform vec3 diffuse;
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
}`,Fb=`#include <common>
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
}`,Ob=`uniform vec3 color;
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
}`,Bb=`uniform float rotation;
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
}`,zb=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:oM,alphahash_pars_fragment:lM,alphamap_fragment:cM,alphamap_pars_fragment:uM,alphatest_fragment:hM,alphatest_pars_fragment:fM,aomap_fragment:dM,aomap_pars_fragment:pM,batching_pars_vertex:mM,batching_vertex:gM,begin_vertex:xM,beginnormal_vertex:_M,bsdfs:yM,iridescence_fragment:vM,bumpmap_pars_fragment:MM,clipping_planes_fragment:SM,clipping_planes_pars_fragment:bM,clipping_planes_pars_vertex:wM,clipping_planes_vertex:TM,color_fragment:AM,color_pars_fragment:EM,color_pars_vertex:CM,color_vertex:RM,common:PM,defaultnormal_vertex:IM,displacementmap_pars_vertex:LM,displacementmap_vertex:NM,emissivemap_fragment:DM,emissivemap_pars_fragment:UM,colorspace_fragment:FM,colorspace_pars_fragment:OM,envmap_fragment:BM,envmap_common_pars_fragment:zM,envmap_pars_fragment:kM,envmap_pars_vertex:VM,envmap_physical_pars_fragment:jM,envmap_vertex:HM,fog_vertex:GM,fog_pars_vertex:WM,fog_fragment:XM,fog_pars_fragment:qM,gradientmap_pars_fragment:YM,lightmap_pars_fragment:$M,lights_lambert_fragment:ZM,lights_lambert_pars_fragment:JM,lights_pars_begin:KM,lights_toon_fragment:QM,lights_toon_pars_fragment:tS,lights_phong_fragment:eS,lights_phong_pars_fragment:nS,lights_physical_fragment:iS,lights_physical_pars_fragment:sS,lights_fragment_begin:rS,lights_fragment_maps:aS,lights_fragment_end:oS,lightprobes_pars_fragment:lS,logdepthbuf_fragment:cS,logdepthbuf_pars_fragment:uS,logdepthbuf_pars_vertex:hS,logdepthbuf_vertex:fS,map_fragment:dS,map_pars_fragment:pS,map_particle_fragment:mS,map_particle_pars_fragment:gS,metalnessmap_fragment:xS,metalnessmap_pars_fragment:_S,morphinstance_vertex:yS,morphcolor_vertex:vS,morphnormal_vertex:MS,morphtarget_pars_vertex:SS,morphtarget_vertex:bS,normal_fragment_begin:wS,normal_fragment_maps:TS,normal_pars_fragment:AS,normal_pars_vertex:ES,normal_vertex:CS,normalmap_pars_fragment:RS,clearcoat_normal_fragment_begin:PS,clearcoat_normal_fragment_maps:IS,clearcoat_pars_fragment:LS,iridescence_pars_fragment:NS,opaque_fragment:DS,packing:US,premultiplied_alpha_fragment:FS,project_vertex:OS,dithering_fragment:BS,dithering_pars_fragment:zS,roughnessmap_fragment:kS,roughnessmap_pars_fragment:VS,shadowmap_pars_fragment:HS,shadowmap_pars_vertex:GS,shadowmap_vertex:WS,shadowmask_pars_fragment:XS,skinbase_vertex:qS,skinning_pars_vertex:YS,skinning_vertex:$S,skinnormal_vertex:ZS,specularmap_fragment:JS,specularmap_pars_fragment:KS,tonemapping_fragment:jS,tonemapping_pars_fragment:QS,transmission_fragment:tb,transmission_pars_fragment:eb,uv_pars_fragment:nb,uv_pars_vertex:ib,uv_vertex:sb,worldpos_vertex:rb,background_vert:ab,background_frag:ob,backgroundCube_vert:lb,backgroundCube_frag:cb,cube_vert:ub,cube_frag:hb,depth_vert:fb,depth_frag:db,distance_vert:pb,distance_frag:mb,equirect_vert:gb,equirect_frag:xb,linedashed_vert:_b,linedashed_frag:yb,meshbasic_vert:vb,meshbasic_frag:Mb,meshlambert_vert:Sb,meshlambert_frag:bb,meshmatcap_vert:wb,meshmatcap_frag:Tb,meshnormal_vert:Ab,meshnormal_frag:Eb,meshphong_vert:Cb,meshphong_frag:Rb,meshphysical_vert:Pb,meshphysical_frag:Ib,meshtoon_vert:Lb,meshtoon_frag:Nb,points_vert:Db,points_frag:Ub,shadow_vert:Fb,shadow_frag:Ob,sprite_vert:Bb,sprite_frag:zb},Tl=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ho(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ma(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:ys});r.uniforms.tEquirect.value=e;let a=new ie(s,r),o=e.minFilter;return e.minFilter===Sr&&(e.minFilter=Bn),new Aa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},wh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Aa(1,10,null),this._boxMesh=new ie(new Ma(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===vs||t.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=L0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=I0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=I0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Th(i,t,e){return new Tl(i,{minFilter:Sr,generateMipmaps:t,type:li,colorSpace:Po,depthBuffer:e})}function La(i,t,e){return new sn({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:xn,blending:ys,depthTest:!1,depthWrite:!1})}function I0(i){return La(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function L0(i){return La(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var kb=256,N0=256,Vb=512,vp=class{constructor(t){this._cubeMapGenerator=new wh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(vl(6/r),16),kb),o=Math.min(2*a,N0),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Th(a,!1,!1),n.texture.minFilter=Bn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Hb());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===vs||t.mapping===Gs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(vl(s),N0),Vb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Th(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Hb(){return La("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Vn={basic:{uniforms:Rn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Rn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Rn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Rn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Rn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Rn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Rn([St.points,St.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Rn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Rn([St.common,St.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Rn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Rn([St.sprite,St.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Rn([St.common,St.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Rn([St.lights,St.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Vn.physical={uniforms:Rn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Sh={r:0,b:0,g:0},Gb=new Ft,Q0=new te;Q0.set(-1,0,0,0,1,0,0,0,1);function Wb(i,t,e,n,s,r){let a=new Zt(0),o=s===!0?0:1,l,c,f=null,u=0,h=null,d=new WeakMap,p=null;function _(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let x=w.mapping;(x===vs||x===Gs||x===ul||x===hl)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(b):w=t.get(w)}return w}function m(b){let w=b.background,x=d.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(b,x));let M=b.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==M){let A=w.image;if(!(A&&(w.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new vp(i)),x.renderTarget=p.fromTexture(w,M,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(b){let w=!1,x=_(b);x===null?S(a,o):x&&x.isColor&&(S(x,1),w=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,w){let x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new ie(new Ma(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:wr(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gb.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Q0),c.material.toneMapped=he.getTransfer(x.colorSpace)!==Ee,(f!==x||u!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,h=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ie(new xi(2,2),new sn({name:"BackgroundMaterial",uniforms:wr(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=he.getTransfer(x.colorSpace)!==Ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,u=x.version,h=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function S(b,w){b.getRGB(Sh,cp(i)),e.buffers.color.setClear(Sh.r,Sh.g,Sh.b,w,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,S(a,o)},render:g,addToRenderList:y,dispose:v}}function Xb(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(E,I,R,L,F){let H=!1,V=u(E,L,R,I);r!==V&&(r=V,c(r.object)),H=d(E,L,R,F),H&&p(E,L,R,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(E,I,R,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function f(E){return i.deleteVertexArray(E)}function u(E,I,R,L){let F=L.wireframe===!0,H=n[I.id];H===void 0&&(H={},n[I.id]=H);let V=E.isInstancedMesh===!0?E.id:0,J=H[V];J===void 0&&(J={},H[V]=J);let q=J[R.id];q===void 0&&(q={},J[R.id]=q);let tt=q[F];return tt===void 0&&(tt=h(l()),q[F]=tt),tt}function h(E){let I=[],R=[],L=[];for(let F=0;F<e;F++)I[F]=0,R[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:R,attributeDivisors:L,object:E,attributes:{},index:null}}function d(E,I,R,L){let F=r.attributes,H=I.attributes,V=0,J=R.getAttributes();for(let q in J)if(J[q].location>=0){let ut=F[q],yt=H[q];if(yt===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(yt=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(yt=E.instanceColor)),ut===void 0||ut.attribute!==yt||yt&&ut.data!==yt.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function p(E,I,R,L){let F={},H=I.attributes,V=0,J=R.getAttributes();for(let q in J)if(J[q].location>=0){let ut=H[q];ut===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(ut=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(ut=E.instanceColor));let yt={};yt.attribute=ut,ut&&ut.data&&(yt.data=ut.data),F[q]=yt,V++}r.attributes=F,r.attributesNum=V,r.index=L}function _(){let E=r.newAttributes;for(let I=0,R=E.length;I<R;I++)E[I]=0}function m(E){g(E,0)}function g(E,I){let R=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;R[E]=1,L[E]===0&&(i.enableVertexAttribArray(E),L[E]=1),F[E]!==I&&(i.vertexAttribDivisor(E,I),F[E]=I)}function y(){let E=r.newAttributes,I=r.enabledAttributes;for(let R=0,L=I.length;R<L;R++)I[R]!==E[R]&&(i.disableVertexAttribArray(R),I[R]=0)}function S(E,I,R,L,F,H,V){V===!0?i.vertexAttribIPointer(E,I,R,F,H):i.vertexAttribPointer(E,I,R,L,F,H)}function v(E,I,R,L){_();let F=L.attributes,H=R.getAttributes(),V=I.defaultAttributeValues;for(let J in H){let q=H[J];if(q.location>=0){let tt=F[J];if(tt===void 0&&(J==="instanceMatrix"&&E.instanceMatrix&&(tt=E.instanceMatrix),J==="instanceColor"&&E.instanceColor&&(tt=E.instanceColor)),tt!==void 0){let ut=tt.normalized,yt=tt.itemSize,Bt=t.get(tt);if(Bt===void 0)continue;let et=Bt.buffer,ft=Bt.type,wt=Bt.bytesPerElement,Ot=ft===i.INT||ft===i.UNSIGNED_INT||tt.gpuType===zu;if(tt.isInterleavedBufferAttribute){let gt=tt.data,kt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Oe=tt.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let zt=0;zt<q.locationSize;zt++)g(q.location+zt,gt.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let zt=0;zt<q.locationSize;zt++)m(q.location+zt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let zt=0;zt<q.locationSize;zt++)S(q.location+zt,yt/q.locationSize,ft,ut,kt*wt,(Oe+yt/q.locationSize*zt)*wt,Ot)}else{if(tt.isInstancedBufferAttribute){for(let gt=0;gt<q.locationSize;gt++)g(q.location+gt,tt.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let gt=0;gt<q.locationSize;gt++)m(q.location+gt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let gt=0;gt<q.locationSize;gt++)S(q.location+gt,yt/q.locationSize,ft,ut,yt*wt,yt/q.locationSize*gt*wt,Ot)}}else if(V!==void 0){let ut=V[J];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(q.location,ut);break;case 3:i.vertexAttrib3fv(q.location,ut);break;case 4:i.vertexAttrib4fv(q.location,ut);break;default:i.vertexAttrib1fv(q.location,ut)}}}}y()}function b(){A();for(let E in n){let I=n[E];for(let R in I){let L=I[R];for(let F in L){let H=L[F];for(let V in H)f(H[V].object),delete H[V];delete L[F]}}delete n[E]}}function w(E){if(n[E.id]===void 0)return;let I=n[E.id];for(let R in I){let L=I[R];for(let F in L){let H=L[F];for(let V in H)f(H[V].object),delete H[V];delete L[F]}}delete n[E.id]}function x(E){for(let I in n){let R=n[I];for(let L in R){let F=R[L];if(F[E.id]===void 0)continue;let H=F[E.id];for(let V in H)f(H[V].object),delete H[V];delete F[E.id]}}}function M(E){for(let I in n){let R=n[I],L=E.isInstancedMesh===!0?E.id:0,F=R[L];if(F!==void 0){for(let H in F){let V=F[H];for(let J in V)f(V[J].object),delete V[J];delete F[H]}delete R[L],Object.keys(R).length===0&&delete n[I]}}}function A(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function qb(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yb(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==zn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Zn&&x!==mn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Yt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,maxSamples:b,samples:w}}function $b(i){let t=this,e=null,n=0,s=!1,r=!1,a=new hn,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||s;return s=h,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?f(null):c();else{let y=r?0:n,S=y*4,v=g.clippingState||null;l.value=v,v=f(p,h,S,d);for(let b=0;b!==S;++b)v[b]=e[b];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,h,d,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,v=d;S!==_;++S,v+=4)a.copy(u[S]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var D0=256,Zb=3,Jb=20,tx=256,ex=16,Kb=3,jb=new D,Qb=new Zt,Ah=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=jb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Qb));let m=new Aa(n,s,f);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(D0,vl(t))}_fromTexture(t,e){t.mapping===vs||t.mapping===Gs?this._setSize(t.image.length===0?D0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Th(t,!1,!1),n=Math.log2(t)-Zb;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Th(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=t1(),this._integrationMaterial=e1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ex);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Kb)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(tx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=n1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function t1(){return La("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tx}u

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
	`)}function e1(){return La("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ex}},`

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
	`)}function n1(){return La("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jb}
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
	`)}function i1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===ul||d===hl)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new Tl(p.height);return _.fromEquirectangularTexture(i,h),t.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===ul||d===hl,_=d===vs||d===Gs;if(p||_){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Ah(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Ah(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,d){return d===ul?h.mapping=vs:d===hl&&(h.mapping=Gs),h}function l(h){let d=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function s1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gi("WebGLRenderer: "+n+" extension not supported."),s}}}function r1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function f(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,S=m.count>=65535?Fo:Uo,v=new S(Math.ceil(y/3)*6,1),b=v.array;if(_!==null){let x=_.array;g=_.version;for(let M=0,A=0;M<y;M+=3){let T=x[M+0],E=x[M+1],I=x[M+2];b[A++]=T,b[A++]=E,b[A++]=E,b[A++]=I,b[A++]=I,b[A++]=T}}else{g=m.version;for(let x=0,M=0;x<y;x+=3){let A=x+0,T=x+1,E=x+2;b[M++]=A,b[M++]=T,b[M++]=T,b[M++]=E,b[M++]=E,b[M++]=A}}v.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,v)}function h(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:f,getWireframeAttribute:h,dispose:d}}function a1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){i.drawElements(n,h,r,u*a),e.update(h,n,1)}function c(u,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,u*a,d),e.update(h,n,d))}function f(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=h[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function o1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function l1(i,t,e){let n=new WeakMap,s=new ge;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==u){let A=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let v=o.attributes.position.count*S,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*b*4*u),x=new Do(w,v,b,u);x.type=mn,x.needsUpdate=!0;let M=S*4;for(let T=0;T<u;T++){let E=m[T],I=g[T],R=y[T],L=v*b*4*T;for(let F=0;F<E.count;F++){let H=F*M;d===!0&&(s.fromBufferAttribute(E,F),w[L+H+0]=s.x,w[L+H+1]=s.y,w[L+H+2]=s.z,w[L+H+3]=0),p===!0&&(s.fromBufferAttribute(I,F),w[L+H+4]=s.x,w[L+H+5]=s.y,w[L+H+6]=s.z,w[L+H+7]=0),_===!0&&(s.fromBufferAttribute(R,F),w[L+H+8]=s.x,w[L+H+9]=s.y,w[L+H+10]=s.z,w[L+H+11]=R.itemSize===4?s.w:1)}}h={count:u,texture:x,size:new ct(v,b)},n.set(o,h),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function c1(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var u1={[zd]:"LINEAR_TONE_MAPPING",[kd]:"REINHARD_TONE_MAPPING",[Vd]:"CINEON_TONE_MAPPING",[Hd]:"ACES_FILMIC_TONE_MAPPING",[Wd]:"AGX_TONE_MAPPING",[Xd]:"NEUTRAL_TONE_MAPPING",[Gd]:"CUSTOM_TONE_MAPPING"};function h1(i,t,e,n,s,r){let a=new en(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Ce;f.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let u=new Su({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ie(f,u),d=new _s(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,y=null,S=[],v=!1,b=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let M=0;M<S.length;M++){let A=S[M];A.setSize&&A.setSize(w,x)}},this.setEffects=function(w){S=w,v=S.length>0&&S[0].isRenderPass===!0;let x=a.width,M=a.height;S.length>0&&o===null&&(o=new en(x,M,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new en(x,M,{type:li,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&S.some(T=>T.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Ei(x,M),r===!0&&(c.format=Ji,c.type=br)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let T=0;T<S.length;T++){let E=S[T];E.setSize&&E.setSize(x,M),A&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===Zi&&S.length===0)return!1;if(y=x,x!==null){let M=x.width,A=x.height;(a.width!==M||a.height!==A)&&this.setSize(M,A)}return v===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Zi,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),M=(x-b)/1e3;b=x;let A=a,T=o;for(let E=0;E<S.length;E++){let I=S[E];I.enabled!==!1&&(I.render(w,T,A,M),I.needsSwap!==!1&&(A=T,T=T===o?l:o))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,u.defines={},he.getTransfer(p)===Ee&&(u.defines.SRGB_TRANSFER="");let E=u1[_];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(y),w.render(h,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}var nx=new kn,ix=new Ei(1,1),sx=new Go(1),rx=new Do,ax=new uu,ox=new Ho,U0=[],F0=[],O0=new Float32Array(16),B0=new Float32Array(9),z0=new Float32Array(4);function Na(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=U0[s];if(r===void 0&&(r=new Float32Array(s),U0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ch(i,t){let e=F0[t];e===void 0&&(e=new Int32Array(t),F0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function f1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),dn(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),dn(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),dn(e,t)}}function g1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;z0.set(n),i.uniformMatrix2fv(this.addr,!1,z0),dn(e,n)}}function x1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;B0.set(n),i.uniformMatrix3fv(this.addr,!1,B0),dn(e,n)}}function _1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;O0.set(n),i.uniformMatrix4fv(this.addr,!1,O0),dn(e,n)}}function y1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),dn(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),dn(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),dn(e,t)}}function b1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),dn(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),dn(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),dn(e,t)}}function Rh(i){return i.version===0&&(i.compareFunction=np,i.needsUpdate=!0),i}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rh(ix):r=nx,e.setTexture2D(t||r,s)}function C1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ax,s)}function R1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rh(sx):r=ox,e.setTextureCube(t||r,s)}function P1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rx,s)}function I1(i){switch(i){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return _1;case 5124:case 35670:return y1;case 35667:case 35671:return v1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return b1;case 36294:return w1;case 36295:return T1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return P1}}function L1(i,t){i.uniform1fv(this.addr,t)}function N1(i,t){let e=Na(t,this.size,2);i.uniform2fv(this.addr,e)}function D1(i,t){let e=Na(t,this.size,3);i.uniform3fv(this.addr,e)}function U1(i,t){let e=Na(t,this.size,4);i.uniform4fv(this.addr,e)}function F1(i,t){let e=Na(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function O1(i,t){let e=Na(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function B1(i,t){let e=Na(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function z1(i,t){i.uniform1iv(this.addr,t)}function k1(i,t){i.uniform2iv(this.addr,t)}function V1(i,t){i.uniform3iv(this.addr,t)}function H1(i,t){i.uniform4iv(this.addr,t)}function G1(i,t){i.uniform1uiv(this.addr,t)}function W1(i,t){i.uniform2uiv(this.addr,t)}function X1(i,t){i.uniform3uiv(this.addr,t)}function q1(i,t){i.uniform4uiv(this.addr,t)}function Y1(i,t,e){let n=this.cache,s=t.length,r=Ch(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Rh(ix):a=nx;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function $1(i,t,e){let n=this.cache,s=t.length,r=Ch(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ax,r[a])}function Z1(i,t,e){let n=this.cache,s=t.length,r=Ch(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Rh(sx):a=ox;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function J1(i,t,e){let n=this.cache,s=t.length,r=Ch(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||rx,r[a])}function K1(i){switch(i){case 5126:return L1;case 35664:return N1;case 35665:return D1;case 35666:return U1;case 35674:return F1;case 35675:return O1;case 35676:return B1;case 5124:case 35670:return z1;case 35667:case 35671:return k1;case 35668:case 35672:return V1;case 35669:case 35673:return H1;case 5125:return G1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return J1}}var Mp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=I1(e.type)}},Sp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K1(e.type)}},bp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},_p=/(\w+)(\])?(\[|\.)?/g;function k0(i,t){i.seq.push(t),i.map[t.id]=t}function j1(i,t,e){let n=i.name,s=n.length;for(_p.lastIndex=0;;){let r=_p.exec(n),a=_p.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){k0(e,c===void 0?new Mp(o,i,t):new Sp(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new bp(o),k0(e,u)),e=u}}}var Pa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);j1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function V0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Q1=37297,tw=0;function ew(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var H0=new te;function nw(i){he._getMatrix(H0,he.workingColorSpace,i);let t=`mat3( ${H0.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Io:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function G0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ew(i.getShaderSource(t),o)}else return r}function iw(i,t){let e=nw(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sw={[zd]:"Linear",[kd]:"Reinhard",[Vd]:"Cineon",[Hd]:"ACESFilmic",[Wd]:"AgX",[Xd]:"Neutral",[Gd]:"Custom"};function rw(i,t){let e=sw[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bh=new D;function aw(){he.getLuminanceCoefficients(bh);let i=bh.x.toFixed(4),t=bh.y.toFixed(4),e=bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ow(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wl).join(`
`)}function lw(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cw(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function wl(i){return i!==""}function W0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function X0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uw=/^[ \t]*#include +<([\w\d./]+)>/gm;function wp(i){return i.replace(uw,hw)}function hw(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wp(e)}var fw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q0(i){return i.replace(fw,dw)}function dw(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Y0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var pw={[vr]:"SHADOWMAP_TYPE_PCF",[Ea]:"SHADOWMAP_TYPE_VSM"};function mw(i){return pw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gw={[Gs]:"ENVMAP_MODE_REFRACTION"};function xw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _w={[Ou]:"ENVMAP_BLENDING_MULTIPLY",[l0]:"ENVMAP_BLENDING_MIX",[c0]:"ENVMAP_BLENDING_ADD"};function yw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_w[i.combine]||"ENVMAP_BLENDING_NONE"}function vw(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=mw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=xw(e),u=yw(e),h=ow(e),d=lw(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(wl).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(wl).join(`
`),m.length>0&&(m+=`
`)):(_=[Y0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wl).join(`
`),m=[Y0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?ae.tonemapping_pars_fragment:"",e.toneMapping!==Zi?rw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,iw("linearToOutputTexel",e.outputColorSpace),aw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wl).join(`
`)),a=wp(a),a=W0(a,e),a=X0(a,e),o=wp(o),o=W0(o,e),o=X0(o,e),a=q0(a),o=q0(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===sp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+a,S=g+m+o,v=V0(s,s.VERTEX_SHADER,y),b=V0(s,s.FRAGMENT_SHADER,S);s.attachShader(p,v),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(T){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(v)||"",R=s.getShaderInfoLog(b)||"",L=E.trim(),F=I.trim(),H=R.trim(),V=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,b);else{let q=G0(s,v,"vertex"),tt=G0(s,b,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+q+`
`+tt)}else L!==""?Yt("WebGLProgram: Program Info Log:",L):(F===""||H==="")&&(J=!1);J&&(T.diagnostics={runnable:V,programLog:L,vertexShader:{log:F,prefix:_},fragmentShader:{log:H,prefix:m}})}s.deleteShader(v),s.deleteShader(b),x=new Pa(s,p),M=cw(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,Q1)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tw++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=b,this}var Mw=0,Tp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ap(t),e.set(t,n)),n}},Ap=class{constructor(t){this.id=Mw++,this.code=t,this.usedTimes=0}};function Sw(i){return i===Ws||i===xl||i===_l}function bw(i,t,e,n,s,r){let a=new ma,o=new Tp,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,A,T,E,I){let R=T.fog,L=E.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||F,H),J=h[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Yt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let tt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ut=tt!==void 0?tt.length:0,yt=0;L.morphAttributes.position!==void 0&&(yt=1),L.morphAttributes.normal!==void 0&&(yt=2),L.morphAttributes.color!==void 0&&(yt=3);let Bt,et,ft,wt;if(J){let mt=Vn[J];Bt=mt.vertexShader,et=mt.fragmentShader}else{Bt=x.vertexShader,et=x.fragmentShader;let mt=o.getVertexShaderStage(x),Xt=o.getFragmentShaderStage(x);o.update(x,mt,Xt),ft=mt.id,wt=Xt.id}let Ot=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),kt=E.isInstancedMesh===!0,Oe=E.isBatchedMesh===!0,zt=!!x.map,ue=!!x.matcap,ot=!!V,xt=ot&&V.isPMREMTexture===!0,Nt=!!x.aoMap,Dt=!!x.lightMap,Jt=!!x.bumpMap&&x.wireframe===!1,Et=!!x.normalMap,_e=!!x.displacementMap,de=!!x.emissiveMap,Le=!!x.metalnessMap,Ge=!!x.roughnessMap,Je=x.anisotropy>0,k=x.clearcoat>0,qe=x.diffuseRoughness>0,ye=x.dispersion>0,Ae=x.retroreflectivity>0,ht=x.iridescence>0,We=x.sheen>0,Ht=x.transmission>0,qt=Je&&!!x.anisotropyMap,N=k&&!!x.clearcoatMap,C=k&&!!x.clearcoatNormalMap,G=k&&!!x.clearcoatRoughnessMap,lt=qe&&!!x.diffuseRoughnessMap,st=ht&&!!x.iridescenceMap,dt=ht&&!!x.iridescenceThicknessMap,_t=We&&!!x.sheenColorMap,j=We&&!!x.sheenRoughnessMap,nt=!!x.specularMap,pt=!!x.specularColorMap,Ct=!!x.specularIntensityMap,B=Ht&&!!x.transmissionMap,K=Ht&&!!x.thicknessMap,O=!!x.gradientMap,U=!!x.alphaMap,Y=x.alphaTest>0,rt=!!x.alphaHash,bt=!!x.extensions,Q=Zi;x.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(Q=i.toneMapping);let Pt=xt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Tt={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:Bt,fragmentShader:et,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Oe,batchingColor:Oe&&E._colorsTexture!==null,instancing:kt,instancingColor:kt&&E.instanceColor!==null,instancingMorph:kt&&E.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:zt,matcap:ue,envMap:ot,envMapMode:ot&&V.mapping,envMapPMREM:xt,envMapMaxLod:xt?Pt.length-1:null,envMapSize:xt?Pt[0].width:null,aoMap:Nt,lightMap:Dt,bumpMap:Jt,normalMap:Et,displacementMap:_e,emissiveMap:de,normalMapObjectSpace:Et&&x.normalMapType===f0,normalMapTangentSpace:Et&&x.normalMapType===yl,packedNormalMap:Et&&x.normalMapType===yl&&Sw(x.normalMap.format),metalnessMap:Le,roughnessMap:Ge,anisotropy:Je,anisotropyMap:qt,clearcoat:k,clearcoatMap:N,clearcoatNormalMap:C,clearcoatRoughnessMap:G,diffuseRoughness:qe,diffuseRoughnessMap:lt,dispersion:ye,retroreflection:Ae,iridescence:ht,iridescenceMap:st,iridescenceThicknessMap:dt,sheen:We,sheenColorMap:_t,sheenRoughnessMap:j,specularMap:nt,specularColorMap:pt,specularIntensityMap:Ct,transmission:Ht,transmissionMap:B,thicknessMap:K,gradientMap:O,opaque:x.transparent===!1&&x.blending===Ca&&x.alphaToCoverage===!1,alphaMap:U,alphaTest:Y,alphaHash:rt,combine:x.combine,mapUv:zt&&d(x.map.channel),aoMapUv:Nt&&d(x.aoMap.channel),lightMapUv:Dt&&d(x.lightMap.channel),bumpMapUv:Jt&&d(x.bumpMap.channel),normalMapUv:Et&&d(x.normalMap.channel),displacementMapUv:_e&&d(x.displacementMap.channel),emissiveMapUv:de&&d(x.emissiveMap.channel),metalnessMapUv:Le&&d(x.metalnessMap.channel),roughnessMapUv:Ge&&d(x.roughnessMap.channel),anisotropyMapUv:qt&&d(x.anisotropyMap.channel),clearcoatMapUv:N&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(x.sheenRoughnessMap.channel),specularMapUv:nt&&d(x.specularMap.channel),specularColorMapUv:pt&&d(x.specularColorMap.channel),specularIntensityMapUv:Ct&&d(x.specularIntensityMap.channel),transmissionMapUv:B&&d(x.transmissionMap.channel),thicknessMapUv:K&&d(x.thicknessMap.channel),alphaMapUv:U&&d(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Et||Je),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!L.attributes.uv&&(zt||U),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Et===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:yt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Q,decodeVideoTexture:zt&&x.map.isVideoTexture===!0&&he.getTransfer(x.map.colorSpace)===Ee,decodeVideoTextureEmissive:de&&x.emissiveMap.isVideoTexture===!0&&he.getTransfer(x.emissiveMap.colorSpace)===Ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ze,flipSided:x.side===xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:bt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&x.extensions.multiDraw===!0||Oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)M.push(A),M.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let M=h[x.type],A;if(M){let T=Vn[M];A=Sl.clone(T.uniforms)}else A=x.uniforms;return A}function S(x,M){let A=f.get(M);return A!==void 0?++A.usedTimes:(A=new vw(i,M,x,s),c.push(A),f.set(M,A)),A}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:w}}function ww(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Tw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Z0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,_,m,g){let y=i[t];return y===void 0?(y={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:g},i[t]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=p,y.materialVariant=a(h),y.groupOrder=_,y.renderOrder=h.renderOrder,y.z=m,y.group=g),t++,y}function l(h,d,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);let S=o(h,d,p,_,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(h,d,p,_,m,g){let y=o(h,d,p,_,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function f(h,d){e.length>1&&e.sort(h||Tw),n.length>1&&n.sort(d||$0),s.length>1&&s.sort(d||$0)}function u(){for(let h=t,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:f}}function Aw(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Z0,i.set(n,[a])):s>=r.length?(a=new Z0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ew(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Zt};break;case"SpotLight":e={position:new D,direction:new D,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Cw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Rw=0;function Pw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Iw(i){let t=new Ew,e=Cw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Ft,a=new Ft;function o(c){let f=0,u=0,h=0,d=0,p=0,_=0,m=0,g=0,y=0,S=0,v=0,b=0,w=0,x=0,M=0,A=0;c.sort(Pw);for(let E=0,I=c.length;E<I;E++){let R=c[E],L=R.color,F=R.intensity,H=R.distance,V=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ws?V=R.shadow.map.texture:V=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=L.r*F,u+=L.g*F,h+=L.b*F;else if(R.isSunLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,tt=e.get(R);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=V;let ut=q.getViewportCount();for(let yt=0;yt<ut;yt++)n.sunShadowMatrix[_+yt]=q.getMatrix(yt),n.sunShadowCascade[_+yt]=q._cascadeData[yt];_+=ut,p++}n.sun[d]=J,d++}else if(R.isDirectionalLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,tt=e.get(R);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=R.shadow.matrix,b++}n.directional[m]=J,m++}else if(R.isSpotLight){let J=t.get(R);J.position.setFromMatrixPosition(R.matrixWorld),J.color.copy(L).multiplyScalar(F),J.distance=H,J.coneCos=Math.cos(R.angle),J.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),J.decay=R.decay,n.spot[y]=J;let q=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,q.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[y]=q.matrix,R.castShadow){let tt=e.get(R);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,n.spotShadow[y]=tt,n.spotShadowMap[y]=V,x++}y++}else if(R.isRectAreaLight){let J=t.get(R);J.color.copy(L).multiplyScalar(F),J.halfWidth.set(R.width*.5,0,0),J.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=J,S++}else if(R.isPointLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),J.distance=R.distance,J.decay=R.decay,R.castShadow){let q=R.shadow,tt=e.get(R);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,tt.shadowCameraNear=q.camera.near,tt.shadowCameraFar=q.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=R.shadow.matrix,w++}n.point[g]=J,g++}else if(R.isHemisphereLight){let J=t.get(R);J.skyColor.copy(R.color).multiplyScalar(F),J.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[v]=J,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let T=n.hash;(T.sunLength!==d||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==y||T.rectAreaLength!==S||T.hemiLength!==v||T.numSunShadows!==p||T.numDirectionalShadows!==b||T.numPointShadows!==w||T.numSpotShadows!==x||T.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,T.sunLength=d,T.directionalLength=m,T.pointLength=g,T.spotLength=y,T.rectAreaLength=S,T.hemiLength=v,T.numSunShadows=p,T.numDirectionalShadows=b,T.numPointShadows=w,T.numSpotShadows=x,T.numSpotMaps=M,n.version=Rw++)}function l(c,f){let u=0,h=0,d=0,p=0,_=0,m=0,g=f.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let v=c[y];if(v.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),h++}else if(v.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function J0(i){let t=new Iw(i),e=[],n=[],s=[];function r(u){f.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Lw(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new J0(i),t.set(s,[o])):r>=a.length?(o=new J0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Nw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dw=`uniform sampler2D shadow_pass;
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
}`,Uw=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Fw=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],K0=new Ft,bl=new D,yp=new D;function Ow(i,t,e){let n=new xs,s=new ct,r=new ct,a=new ge,o=new Ta,l=new bu,c={},f=e.maxTextureSize,u={[Ci]:xn,[xn]:Ci,[ze]:ze},h=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Nw,fragmentShader:Dw}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ce;p.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ie(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let g=this.type;this.render=function(w,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Gg&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let A=i.getRenderTarget(),T=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ys),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let R=g!==this.type;R&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(F=>F.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,F=w.length;L<F;L++){let H=w[L],V=H.shadow;if(V===void 0){Yt("WebGLShadowMap:",H,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let J=V.getFrameExtents();s.multiply(J),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/J.x),s.x=r.x*J.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/J.y),s.y=r.y*J.y,V.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||R===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ea){if(H.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new en(s.x,s.y,{format:Ws,type:li,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),V.map.texture.name=H.name+".shadowMap",V.map.depthTexture=new Ei(s.x,s.y,mn),V.map.depthTexture.name=H.name+".shadowMapDepth",V.map.depthTexture.format=qi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Me,V.map.depthTexture.magFilter=Me}else H.isPointLight?(V.map=new Tl(s.x),V.map.depthTexture=new Go(s.x,Jn)):(V.map=new en(s.x,s.y),V.map.depthTexture=new Ei(s.x,s.y,Jn)),V.map.depthTexture.name=H.name+".shadowMap",V.map.depthTexture.format=qi,this.type===vr?(V.map.depthTexture.compareFunction=q?ep:tp,V.map.depthTexture.minFilter=Bn,V.map.depthTexture.magFilter=Bn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Me,V.map.depthTexture.magFilter=Me);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();H.isPointLight!==!0&&V.updateMatrices(H,M);let ut=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let yt=0;yt<tt;yt++){let Bt=V.getCamera(yt);if(H.isPointLight){let et=V.camera,ft=V.matrix,wt=H.distance||et.far;wt!==et.far&&(et.far=wt,et.updateProjectionMatrix()),bl.setFromMatrixPosition(H.matrixWorld),et.position.copy(bl),yp.copy(et.position),yp.add(Uw[yt]),et.up.copy(Fw[yt]),et.lookAt(yp),et.updateMatrixWorld(),ft.makeTranslation(-bl.x,-bl.y,-bl.z),K0.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),V._frustum.setFromProjectionMatrix(K0,et.coordinateSystem,et.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(V.map),i.clear());let et=V.getViewport(yt);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),I.viewport(a)}n=V.getFrustum(yt),v(x,M,Bt,H,ut,this.type)}V.isPointLightShadow!==!0&&this.type===Ea&&y(V,M),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,T,E)};function y(w,x){let M=t.update(_);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new en(s.x,s.y,{format:Ws,type:li}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,M,h,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,M,d,_,null)}function S(w,x,M,A){let T=null,E=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)T=E;else if(T=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=T.uuid,R=x.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let F=L[R];F===void 0&&(F=T.clone(),L[R]=F,x.addEventListener("dispose",b)),T=F}if(T.visible=x.visible,T.wireframe=x.wireframe,A===Ea?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:u[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=i.properties.get(T);I.light=M}return T}function v(w,x,M,A,T,E){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===Ea)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let L=t.update(w),F=w.material;if(Array.isArray(F)){let H=L.groups;for(let V=0,J=H.length;V<J;V++){let q=H[V],tt=F[q.materialIndex];if(tt&&tt.visible){let ut=S(w,tt,A,E);w.onBeforeShadow(i,w,x,M,L,ut,q),i.renderBufferDirect(M,null,L,ut,w,q),w.onAfterShadow(i,w,x,M,L,ut,q)}}}else if(F.visible){let H=S(w,F,A,E);w.onBeforeShadow(i,w,x,M,L,H,null),i.renderBufferDirect(M,null,L,H,w,null),w.onAfterShadow(i,w,x,M,L,H,null)}}let R=w.children;for(let L=0,F=R.length;L<F;L++)v(R[L],x,M,A,T,E)}function b(w){w.target.removeEventListener("dispose",b);for(let M in c){let A=c[M],T=w.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function Bw(i,t){function e(){let B=!1,K=new ge,O=null,U=new ge(0,0,0,0);return{setMask:function(Y){O!==Y&&!B&&(i.colorMask(Y,Y,Y,Y),O=Y)},setLocked:function(Y){B=Y},setClear:function(Y,rt,bt,Q,Pt){Pt===!0&&(Y*=Q,rt*=Q,bt*=Q),K.set(Y,rt,bt,Q),U.equals(K)===!1&&(i.clearColor(Y,rt,bt,Q),U.copy(K))},reset:function(){B=!1,O=null,U.set(-1,0,0,0)}}}function n(){let B=!1,K=!1,O=null,U=null,Y=null;return{setReversed:function(rt){if(K!==rt){let bt=t.get("EXT_clip_control");rt?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),K=rt;let Q=Y;Y=null,this.setClear(Q)}},getReversed:function(){return K},setTest:function(rt){rt?gt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(rt){O!==rt&&!B&&(i.depthMask(rt),O=rt)},setFunc:function(rt){if(K&&(rt=S0[rt]),U!==rt){switch(rt){case Qc:i.depthFunc(i.NEVER);break;case tu:i.depthFunc(i.ALWAYS);break;case eu:i.depthFunc(i.LESS);break;case ca:i.depthFunc(i.LEQUAL);break;case nu:i.depthFunc(i.EQUAL);break;case iu:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case su:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}U=rt}},setLocked:function(rt){B=rt},setClear:function(rt){Y!==rt&&(Y=rt,K&&(rt=1-rt),i.clearDepth(rt))},reset:function(){B=!1,O=null,U=null,Y=null,K=!1}}}function s(){let B=!1,K=null,O=null,U=null,Y=null,rt=null,bt=null,Q=null,Pt=null;return{setTest:function(Tt){B||(Tt?gt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Tt){K!==Tt&&!B&&(i.stencilMask(Tt),K=Tt)},setFunc:function(Tt,mt,Xt){(O!==Tt||U!==mt||Y!==Xt)&&(i.stencilFunc(Tt,mt,Xt),O=Tt,U=mt,Y=Xt)},setOp:function(Tt,mt,Xt){(rt!==Tt||bt!==mt||Q!==Xt)&&(i.stencilOp(Tt,mt,Xt),rt=Tt,bt=mt,Q=Xt)},setLocked:function(Tt){B=Tt},setClear:function(Tt){Pt!==Tt&&(i.clearStencil(Tt),Pt=Tt)},reset:function(){B=!1,K=null,O=null,U=null,Y=null,rt=null,bt=null,Q=null,Pt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},u={},h={},d=new WeakMap,p=[],_=null,m=!1,g=null,y=null,S=null,v=null,b=null,w=null,x=null,M=new Zt(0,0,0),A=0,T=!1,E=null,I=null,R=null,L=null,F=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=J>=2);let tt=null,ut={},yt=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),et=new ge().fromArray(yt),ft=new ge().fromArray(Bt);function wt(B,K,O,U){let Y=new Uint8Array(4),rt=i.createTexture();i.bindTexture(B,rt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<O;bt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,U,0,i.RGBA,i.UNSIGNED_BYTE,Y):i.texImage2D(K+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Y);return rt}let Ot={};Ot[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(i.DEPTH_TEST),a.setFunc(ca),Et(!1),_e(Nd),gt(i.CULL_FACE),Dt(ys);function gt(B){f[B]!==!0&&(i.enable(B),f[B]=!0)}function kt(B){f[B]!==!1&&(i.disable(B),f[B]=!1)}function Oe(B,K){return B===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===K&&h[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),h[i.DRAW_FRAMEBUFFER]=K,h[i.READ_FRAMEBUFFER]=K,!0):h[B]===K?!1:(i.bindFramebuffer(B,K),h[B]=K,!0)}function zt(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),h[B]||null}function ue(B,K){let O=p,U=!1;if(B){O=d.get(K),O===void 0&&(O=[],d.set(K,O));let Y=B.textures;if(O.length!==Y.length||O[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,bt=Y.length;rt<bt;rt++)O[rt]=i.COLOR_ATTACHMENT0+rt;O.length=Y.length,U=!0}}else O[0]!==i.BACK&&(O[0]=i.BACK,U=!0);U&&i.drawBuffers(O)}function ot(B){return _!==B?(i.useProgram(B),_=B,!0):!1}let xt={[Mr]:i.FUNC_ADD,[Xg]:i.FUNC_SUBTRACT,[qg]:i.FUNC_REVERSE_SUBTRACT};xt[Yg]=i.MIN,xt[$g]=i.MAX;let Nt={[Zg]:i.ZERO,[Jg]:i.ONE,[Kg]:i.SRC_COLOR,[Od]:i.SRC_ALPHA,[i0]:i.SRC_ALPHA_SATURATE,[e0]:i.DST_COLOR,[Qg]:i.DST_ALPHA,[jg]:i.ONE_MINUS_SRC_COLOR,[Bd]:i.ONE_MINUS_SRC_ALPHA,[n0]:i.ONE_MINUS_DST_COLOR,[t0]:i.ONE_MINUS_DST_ALPHA,[s0]:i.CONSTANT_COLOR,[r0]:i.ONE_MINUS_CONSTANT_COLOR,[a0]:i.CONSTANT_ALPHA,[o0]:i.ONE_MINUS_CONSTANT_ALPHA};function Dt(B,K,O,U,Y,rt,bt,Q,Pt,Tt){if(B===ys){m===!0&&(kt(i.BLEND),m=!1);return}if(m===!1&&(gt(i.BLEND),m=!0),B!==Wg){if(B!==g||Tt!==T){if((y!==Mr||b!==Mr)&&(i.blendEquation(i.FUNC_ADD),y=Mr,b=Mr),Tt)switch(B){case Ca:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dd:i.blendFunc(i.ONE,i.ONE);break;case Ud:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",B);break}else switch(B){case Ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ud:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fd:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",B);break}S=null,v=null,w=null,x=null,M.set(0,0,0),A=0,g=B,T=Tt}return}Y=Y||K,rt=rt||O,bt=bt||U,(K!==y||Y!==b)&&(i.blendEquationSeparate(xt[K],xt[Y]),y=K,b=Y),(O!==S||U!==v||rt!==w||bt!==x)&&(i.blendFuncSeparate(Nt[O],Nt[U],Nt[rt],Nt[bt]),S=O,v=U,w=rt,x=bt),(Q.equals(M)===!1||Pt!==A)&&(i.blendColor(Q.r,Q.g,Q.b,Pt),M.copy(Q),A=Pt),g=B,T=!1}function Jt(B,K){B.side===ze?kt(i.CULL_FACE):gt(i.CULL_FACE);let O=B.side===xn;K&&(O=!O),Et(O),B.blending===Ca&&B.transparent===!1?Dt(ys):Dt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let U=B.stencilWrite;o.setTest(U),U&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Le(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(B){E!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),E=B)}function _e(B){B!==Vg?(gt(i.CULL_FACE),B!==I&&(B===Nd?i.cullFace(i.BACK):B===Hg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),I=B}function de(B){B!==R&&(V&&i.lineWidth(B),R=B)}function Le(B,K,O){B?(gt(i.POLYGON_OFFSET_FILL),(L!==K||F!==O)&&(L=K,F=O,a.getReversed()&&(K=-K,O=-O),i.polygonOffset(K,O))):kt(i.POLYGON_OFFSET_FILL)}function Ge(B){B?gt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function Je(B){B===void 0&&(B=i.TEXTURE0+H-1),tt!==B&&(i.activeTexture(B),tt=B)}function k(B,K,O){O===void 0&&(tt===null?O=i.TEXTURE0+H-1:O=tt);let U=ut[O];U===void 0&&(U={type:void 0,texture:void 0},ut[O]=U),(U.type!==B||U.texture!==K)&&(tt!==O&&(i.activeTexture(O),tt=O),i.bindTexture(B,K||Ot[B]),U.type=B,U.texture=K)}function qe(){let B=ut[tt];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function Ae(){try{i.compressedTexImage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function ht(){try{i.texSubImage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function We(){try{i.texSubImage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function N(){try{i.texStorage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function C(){try{i.texStorage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function G(){try{i.texImage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function lt(){try{i.texImage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function st(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function dt(B,K){u[B]!==K&&(i.pixelStorei(B,K),u[B]=K)}function _t(B){et.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),et.copy(B))}function j(B){ft.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ft.copy(B))}function nt(B,K){let O=c.get(K);O===void 0&&(O=new WeakMap,c.set(K,O));let U=O.get(B);U===void 0&&(U=i.getUniformBlockIndex(K,B.name),i.uniformBlockBinding(K,U,U),O.set(B,U))}function pt(B,K,O){let Y=c.get(K).get(B);l[Y]!==O&&(i.bindBufferBase(i.UNIFORM_BUFFER,Y,O),l[Y]=O)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},tt=null,ut={},h={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,y=null,S=null,v=null,b=null,w=null,x=null,M=new Zt(0,0,0),A=0,T=!1,E=null,I=null,R=null,L=null,F=null,et.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:kt,bindFramebuffer:Oe,getBoundFramebuffer:zt,drawBuffers:ue,useProgram:ot,setBlending:Dt,setMaterial:Jt,setFlipSided:Et,setCullFace:_e,setLineWidth:de,setPolygonOffset:Le,setScissorTest:Ge,activeTexture:Je,bindTexture:k,unbindTexture:qe,compressedTexImage2D:ye,compressedTexImage3D:Ae,texImage2D:G,texImage3D:lt,pixelStorei:dt,getParameter:st,updateUBOMapping:nt,uniformBlockBinding:pt,texStorage2D:N,texStorage3D:C,texSubImage2D:ht,texSubImage3D:We,compressedTexSubImage2D:Ht,compressedTexSubImage3D:qt,scissor:_t,viewport:j,reset:Ct}}function zw(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,f=new WeakMap,u=new Set,h,d=new WeakMap,p=new Set,_=new FinalizationRegistry(N=>p.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,C){return m?new OffscreenCanvas(N,C):Lo("canvas")}function y(N,C,G){let lt=1,st=qt(N);if((st.width>G||st.height>G)&&(lt=G/Math.max(st.width,st.height)),lt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let dt=Math.floor(lt*st.width),_t=Math.floor(lt*st.height);h===void 0&&(h=g(dt,_t));let j=C?g(dt,_t):h;return j.width=dt,j.height=_t,j.getContext("2d").drawImage(N,0,0,dt,_t),Yt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+dt+"x"+_t+")."),j}else return"data"in N&&Yt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),N;return N}function S(N){return N.type===mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function v(N){i.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(N,C,G,lt,st,dt=!1){if(N!==null){if(i[N]!==void 0)return i[N];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _t;lt&&(_t=t.get("EXT_texture_norm16"),_t||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=C;if(C===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8),G===i.UNSIGNED_SHORT&&_t&&(j=_t.R16_EXT),G===i.SHORT&&_t&&(j=_t.R16_SNORM_EXT)),C===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),C===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8),G===i.UNSIGNED_SHORT&&_t&&(j=_t.RG16_EXT),G===i.SHORT&&_t&&(j=_t.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),C===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),C===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),C===i.RGB&&(G===i.UNSIGNED_SHORT&&_t&&(j=_t.RGB16_EXT),G===i.SHORT&&_t&&(j=_t.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),C===i.RGBA){let nt=dt?Io:he.getTransfer(st);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=nt===Ee?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&_t&&(j=_t.RGBA16_EXT),G===i.SHORT&&_t&&(j=_t.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(N,C){let G;return N?C===null||C===Jn||C===br?G=i.DEPTH24_STENCIL8:C===mn?G=i.DEPTH32F_STENCIL8:C===Ra&&(G=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Jn||C===br?G=i.DEPTH_COMPONENT24:C===mn?G=i.DEPTH_COMPONENT32F:C===Ra&&(G=i.DEPTH_COMPONENT16),G}function M(N,C){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Me&&N.minFilter!==Bn?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function A(N){let C=new WeakRef(N);n.get(N).__ref=C,p.add(C),_.register(N,C,C)}function T(N){let C=n.get(N).__ref;C!==void 0&&(p.delete(C),_.unregister(C))}function E(N){R(N.target)}function I(N){L(N.target)}function R(N){N.removeEventListener("dispose",E),T(N),H(N),N.isVideoTexture&&f.delete(N),N.isHTMLTexture&&u.delete(N)}function L(N){N.removeEventListener("dispose",I),T(N),J(N)}function F(){for(let N of p){let C=N.deref();C!==void 0&&(C.isRenderTarget===!0?L(C):R(C))}p.clear(),u.clear()}function H(N){let C=n.get(N);if(C.__webglInit===void 0)return;let G=N.source,lt=d.get(G);if(lt){let st=lt[C.__cacheKey];st.usedTimes--,st.usedTimes===0&&V(N),Object.keys(lt).length===0&&d.delete(G)}n.remove(N)}function V(N){let C=n.get(N);i.deleteTexture(C.__webglTexture);let G=N.source,lt=d.get(G);delete lt[C.__cacheKey],a.memory.textures--}function J(N){let C=n.get(N);C.__depthDisposeCallback&&C.__depthDisposeCallback();let G=N.depthTexture;if(G&&G.renderTarget===N&&R(G),N.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(C.__webglFramebuffer[st]))for(let dt=0;dt<C.__webglFramebuffer[st].length;dt++)i.deleteFramebuffer(C.__webglFramebuffer[st][dt]);else i.deleteFramebuffer(C.__webglFramebuffer[st]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[st])}else{if(Array.isArray(C.__webglFramebuffer))for(let st=0;st<C.__webglFramebuffer.length;st++)i.deleteFramebuffer(C.__webglFramebuffer[st]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let st=0;st<C.__webglColorRenderbuffer.length;st++)C.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[st]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let lt=N.textures;for(let st=0,dt=lt.length;st<dt;st++){let _t=n.get(lt[st]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(lt[st])}n.remove(N)}let q=0;function tt(){q=0}function ut(){return q}function yt(N){q=N}function Bt(){let N=q;return N>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,N}function et(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.mipmapsAutoUpdate),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function ft(N,C){let G=n.get(N);if(N.isVideoTexture&&We(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&G.__version!==N.version){let lt=N.image;if(lt===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(G,N,C);return}}else N.isExternalTexture&&(G.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+C)}function wt(N,C){let G=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){Dt(G,N,C);return}else N.isExternalTexture&&(G.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+C)}function Ot(N,C){let G=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){Dt(G,N,C);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+C)}function gt(N,C){let G=n.get(N);if(N.version>0&&G.__version!==N.version){Jt(G,N,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+C)}let kt={[ru]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[au]:i.MIRRORED_REPEAT},Oe={[Me]:i.NEAREST,[Bu]:i.NEAREST_MIPMAP_NEAREST,[Yd]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[u0]:i.LINEAR_MIPMAP_NEAREST,[Sr]:i.LINEAR_MIPMAP_LINEAR},zt={[p0]:i.NEVER,[np]:i.ALWAYS,[m0]:i.LESS,[tp]:i.LEQUAL,[g0]:i.EQUAL,[ep]:i.GEQUAL,[x0]:i.GREATER,[_0]:i.NOTEQUAL};function ue(N,C){let G=C.magFilter,lt=C.minFilter;if(C.type===mn&&C.format!==qi&&C.format!==Ji&&t.has("OES_texture_float_linear")===!1&&((G!==Me||lt!==Me&&lt!==Bu)&&Gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Me,lt=lt!==Me&&lt!==Bn&&C.mipmaps.length>0?Bu:Me),i.texParameteri(N,i.TEXTURE_WRAP_S,kt[C.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,kt[C.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,kt[C.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Oe[G]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Oe[lt]),C.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,zt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Me||C.minFilter!==Yd&&C.minFilter!==Sr||C.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ot(N,C){let G=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",E),A(C));let lt=C.source,st=d.get(lt);st===void 0&&(st={},d.set(lt,st));let dt=et(C);if(dt!==N.__cacheKey){st[dt]===void 0&&(st[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),st[dt].usedTimes++;let _t=st[N.__cacheKey];_t!==void 0&&(st[N.__cacheKey].usedTimes--,_t.usedTimes===0&&V(C)),N.__cacheKey=dt,N.__webglTexture=st[dt].texture}return G}function xt(N,C,G){return Math.floor(Math.floor(N/G)/C)}function Nt(N,C,G,lt){let dt=N.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,G,lt,C.data);else{dt.sort((Ct,B)=>Ct.start-B.start);let _t=0;for(let Ct=1;Ct<dt.length;Ct++){let B=dt[_t],K=dt[Ct],O=B.start+B.count,U=xt(K.start,C.width,4),Y=xt(B.start,C.width,4);K.start<=O+1&&U===Y&&xt(K.start+K.count-1,C.width,4)===U?B.count=Math.max(B.count,K.start+K.count-B.start):(++_t,dt[_t]=K)}dt.length=_t+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Ct=0,B=dt.length;Ct<B;Ct++){let K=dt[Ct],O=Math.floor(K.start/4),U=Math.ceil(K.count/4),Y=O%C.width,rt=Math.floor(O/C.width),bt=U,Q=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt),e.texSubImage2D(i.TEXTURE_2D,0,Y,rt,bt,Q,G,lt,C.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function Dt(N,C,G){let lt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(lt=i.TEXTURE_3D);let st=ot(N,C),dt=C.source;e.bindTexture(lt,N.__webglTexture,i.TEXTURE0+G);let _t=n.get(dt);if(dt.version!==_t.__version||st===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Q=he.getPrimaries(he.workingColorSpace),Pt=C.colorSpace===Ms?null:he.getPrimaries(C.colorSpace),Tt=C.colorSpace===Ms||Q===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let nt=y(C.image,!1,s.maxTextureSize);nt=Ht(C,nt);let pt=r.convert(C.format,C.colorSpace),Ct=r.convert(C.type),B=w(C.internalFormat,pt,Ct,C.normalized,C.colorSpace,C.isVideoTexture);ue(lt,C);let K,O=C.mipmaps,U=C.isVideoTexture!==!0,Y=_t.__version===void 0||st===!0,rt=dt.dataReady,bt=M(C,nt);if(C.isDepthTexture)B=x(C.format===Ji,C.type),Y&&(U?e.texStorage2D(i.TEXTURE_2D,1,B,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,B,nt.width,nt.height,0,pt,Ct,null));else if(C.isDataTexture)if(O.length>0){U&&Y&&e.texStorage2D(i.TEXTURE_2D,bt,B,O[0].width,O[0].height);for(let Q=0,Pt=O.length;Q<Pt;Q++)K=O[Q],U?rt&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,K.width,K.height,pt,Ct,K.data):e.texImage2D(i.TEXTURE_2D,Q,B,K.width,K.height,0,pt,Ct,K.data);C.generateMipmaps=!1}else U?(Y&&e.texStorage2D(i.TEXTURE_2D,bt,B,nt.width,nt.height),rt&&Nt(C,nt,pt,Ct)):e.texImage2D(i.TEXTURE_2D,0,B,nt.width,nt.height,0,pt,Ct,nt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){U&&Y&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,B,O[0].width,O[0].height,nt.depth);for(let Q=0,Pt=O.length;Q<Pt;Q++)if(K=O[Q],C.format!==zn)if(pt!==null)if(U){if(rt)if(C.layerUpdates.size>0){let Tt=fp(K.width,K.height,C.format,C.type);for(let mt of C.layerUpdates){let Xt=K.data.subarray(mt*Tt/K.data.BYTES_PER_ELEMENT,(mt+1)*Tt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,mt,K.width,K.height,1,pt,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,K.width,K.height,nt.depth,pt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,B,K.width,K.height,nt.depth,0,K.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,K.width,K.height,nt.depth,pt,Ct,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,B,K.width,K.height,nt.depth,0,pt,Ct,K.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{U&&Y&&e.texStorage2D(i.TEXTURE_2D,bt,B,O[0].width,O[0].height);for(let Q=0,Pt=O.length;Q<Pt;Q++)K=O[Q],C.format!==zn?pt!==null?U?rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,K.width,K.height,pt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,B,K.width,K.height,0,K.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?rt&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,K.width,K.height,pt,Ct,K.data):e.texImage2D(i.TEXTURE_2D,Q,B,K.width,K.height,0,pt,Ct,K.data)}else if(C.isDataArrayTexture)if(U){if(Y&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,B,nt.width,nt.height,nt.depth),rt)if(C.layerUpdates.size>0){let Q=fp(nt.width,nt.height,C.format,C.type);for(let Pt of C.layerUpdates){let Tt=nt.data.subarray(Pt*Q/nt.data.BYTES_PER_ELEMENT,(Pt+1)*Q/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,nt.width,nt.height,1,pt,Ct,Tt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,Ct,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,nt.width,nt.height,nt.depth,0,pt,Ct,nt.data);else if(C.isData3DTexture)U?(Y&&e.texStorage3D(i.TEXTURE_3D,bt,B,nt.width,nt.height,nt.depth),rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,Ct,nt.data)):e.texImage3D(i.TEXTURE_3D,0,B,nt.width,nt.height,nt.depth,0,pt,Ct,nt.data);else if(C.isFramebufferTexture){if(Y)if(U)e.texStorage2D(i.TEXTURE_2D,bt,B,nt.width,nt.height);else{let Q=nt.width,Pt=nt.height;for(let Tt=0;Tt<bt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,B,Q,Pt,0,pt,Ct,null),Q>>=1,Pt>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Q=i.canvas;if(Q.getAttribute("content")!=="drawable"&&Q.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==Q){Q.appendChild(nt),u.add(C),Q.onpaint=Xt=>{let ee=Xt.changedElements;for(let Ke of u)ee.includes(Ke.image)&&(Ke.needsUpdate=!0)},Q.requestPaint();return}let Pt;try{Pt=Q.getElementImageDefaultSize(nt)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;Q.requestPaint();return}let Tt=Math.ceil(Pt.width),mt=Math.ceil(Pt.height);if(Tt===0||mt===0)return;(Y||N.__width!==Tt||N.__height!==mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,mt,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Tt,N.__height=mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:Tt,height:mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(O.length>0){if(U&&Y){let Q=qt(O[0]);e.texStorage2D(i.TEXTURE_2D,bt,B,Q.width,Q.height)}for(let Q=0,Pt=O.length;Q<Pt;Q++)K=O[Q],U?rt&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,pt,Ct,K):e.texImage2D(i.TEXTURE_2D,Q,B,pt,Ct,K);C.generateMipmaps=!1}else if(U){if(Y){let Q=qt(nt);e.texStorage2D(i.TEXTURE_2D,bt,B,Q.width,Q.height)}rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Ct,nt)}else e.texImage2D(i.TEXTURE_2D,0,B,pt,Ct,nt);S(C)&&C.mipmapsAutoUpdate===!0&&v(lt),_t.__version=dt.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Jt(N,C,G){if(C.image.length!==6)return;let lt=ot(N,C),st=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+G);let dt=n.get(st);if(st.version!==dt.__version||lt===!0){e.activeTexture(i.TEXTURE0+G);let _t=he.getPrimaries(he.workingColorSpace),j=C.colorSpace===Ms?null:he.getPrimaries(C.colorSpace),nt=C.colorSpace===Ms||_t===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let pt=C.isCompressedTexture||C.image[0].isCompressedTexture,Ct=C.image[0]&&C.image[0].isDataTexture,B=[];for(let mt=0;mt<6;mt++)!pt&&!Ct?B[mt]=y(C.image[mt],!0,s.maxCubemapSize):B[mt]=Ct?C.image[mt].image:C.image[mt],B[mt]=Ht(C,B[mt]);let K=B[0],O=r.convert(C.format,C.colorSpace),U=r.convert(C.type),Y=w(C.internalFormat,O,U,C.normalized,C.colorSpace),rt=C.isVideoTexture!==!0,bt=dt.__version===void 0||lt===!0,Q=st.dataReady,Pt=M(C,K);ue(i.TEXTURE_CUBE_MAP,C);let Tt;if(C.isDepthTexture){if(Y=x(C.format===Ji,C.type),bt)if(rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Y,K.width,K.height);else for(let mt=0;mt<6;mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Y,K.width,K.height,0,O,U,null)}else if(pt){rt&&bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Y,K.width,K.height);for(let mt=0;mt<6;mt++){Tt=B[mt].mipmaps;for(let Xt=0;Xt<Tt.length;Xt++){let ee=Tt[Xt];C.format!==zn?O!==null?rt?Q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt,0,0,ee.width,ee.height,O,ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt,Y,ee.width,ee.height,0,ee.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt,0,0,ee.width,ee.height,O,U,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt,Y,ee.width,ee.height,0,O,U,ee.data)}}}else{if(Tt=C.mipmaps,rt&&bt){Tt.length>0&&Pt++;let mt=qt(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Y,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(Ct){rt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,B[mt].width,B[mt].height,O,U,B[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Y,B[mt].width,B[mt].height,0,O,U,B[mt].data);for(let Xt=0;Xt<Tt.length;Xt++){let Ke=Tt[Xt].image[mt].image;rt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt+1,0,0,Ke.width,Ke.height,O,U,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt+1,Y,Ke.width,Ke.height,0,O,U,Ke.data)}}else{rt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,O,U,B[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Y,O,U,B[mt]);for(let Xt=0;Xt<Tt.length;Xt++){let ee=Tt[Xt];rt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt+1,0,0,O,U,ee.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt+1,Y,O,U,ee.image[mt])}}}S(C)&&C.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),dt.__version=st.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Et(N,C,G,lt,st,dt){let _t=r.convert(G.format,G.colorSpace),j=r.convert(G.type),nt=w(G.internalFormat,_t,j,G.normalized,G.colorSpace),pt=n.get(C),Ct=n.get(G);if(Ct.__renderTarget=C,!pt.__hasExternalTextures){let B=Math.max(1,C.width>>dt),K=Math.max(1,C.height>>dt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,dt,nt,B,K,C.depth,0,_t,j,null):e.texImage2D(st,dt,nt,B,K,0,_t,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),ht(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,st,Ct.__webglTexture,0,Ae(C)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,st,Ct.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(N,C,G){if(i.bindRenderbuffer(i.RENDERBUFFER,N),C.depthBuffer){let lt=C.depthTexture,st=lt&&lt.isDepthTexture?lt.type:null,dt=x(C.stencilBuffer,st),_t=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(C),dt,C.width,C.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(C),dt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,dt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,N)}else{let lt=C.textures;for(let st=0;st<lt.length;st++){let dt=lt[st],_t=r.convert(dt.format,dt.colorSpace),j=r.convert(dt.type),nt=w(dt.internalFormat,_t,j,dt.normalized,dt.colorSpace);ht(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(C),nt,C.width,C.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(C),nt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,nt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(N,C,G){let lt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(C.depthTexture);st.__renderTarget=C;let dt=lt?C.depthTexture.image[0]:C.depthTexture.image;(!st.__webglTexture||dt.width!==C.width||dt.height!==C.height)&&(dt.width=C.width,dt.height=C.height,C.depthTexture.needsUpdate=!0),lt?gt(C.depthTexture,0):ft(C.depthTexture,0);let _t=st.__webglTexture,j=Ae(C),nt=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,pt=C.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===qi)ht(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,nt,_t,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pt,nt,_t,0);else if(C.depthTexture.format===Ji)ht(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,nt,_t,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pt,nt,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(N){let C=n.get(N),G=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let lt=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),lt){let st=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,lt.removeEventListener("dispose",st)};lt.addEventListener("dispose",st),C.__depthDisposeCallback=st}C.__boundDepthTexture=lt}if(N.depthTexture&&!C.__autoAllocateDepthBuffer)if(G)for(let lt=0;lt<6;lt++)de(C.__webglFramebuffer[lt],N,lt);else N.texture.mipmaps.length>0?de(C.__webglFramebuffer[0],N,0):de(C.__webglFramebuffer,N,0);else if(G){C.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[lt]),C.__webglDepthbuffer[lt]===void 0)C.__webglDepthbuffer[lt]=i.createRenderbuffer(),_e(C.__webglDepthbuffer[lt],N,!1);else{let st=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=C.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,dt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),_e(C.__webglDepthbuffer,N,!1);else{let st=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(N,C,G){let lt=n.get(N);C!==void 0&&Et(lt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Le(N)}function Je(N){let C=N.texture,G=n.get(N),lt=n.get(C);N.addEventListener("dispose",I),A(N);let st=N.textures,dt=N.isWebGLCubeRenderTarget===!0,_t=st.length>1;if(_t||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=C.version,a.memory.textures++),dt){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(C.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let nt=0;nt<C.mipmaps.length;nt++)G.__webglFramebuffer[j][nt]=i.createFramebuffer()}else G.__webglFramebuffer[j]=i.createFramebuffer()}else{if(C.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<C.mipmaps.length;j++)G.__webglFramebuffer[j]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(_t)for(let j=0,nt=st.length;j<nt;j++){let pt=n.get(st[j]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&ht(N)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<st.length;j++){let nt=st[j];G.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let pt=r.convert(nt.format,nt.colorSpace),Ct=r.convert(nt.type),B=w(nt.internalFormat,pt,Ct,nt.normalized,nt.colorSpace,N.isXRRenderTarget===!0),K=Ae(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,B,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,G.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(G.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),ue(i.TEXTURE_CUBE_MAP,C);for(let j=0;j<6;j++)if(C.mipmaps.length>0)for(let nt=0;nt<C.mipmaps.length;nt++)Et(G.__webglFramebuffer[j][nt],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,nt);else Et(G.__webglFramebuffer[j],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(C)?v(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let j=0,nt=st.length;j<nt;j++){let pt=st[j],Ct=n.get(pt),B=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(B=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Ct.__webglTexture),ue(B,pt),Et(G.__webglFramebuffer,N,pt,i.COLOR_ATTACHMENT0+j,B,0),S(pt)&&v(B)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(j=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,lt.__webglTexture),ue(j,C),C.mipmaps.length>0)for(let nt=0;nt<C.mipmaps.length;nt++)Et(G.__webglFramebuffer[nt],N,C,i.COLOR_ATTACHMENT0,j,nt);else Et(G.__webglFramebuffer,N,C,i.COLOR_ATTACHMENT0,j,0);S(C)?v(j):C.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Le(N)}function k(N){let C=N.textures;for(let G=0,lt=C.length;G<lt;G++){let st=C[G];if(S(st)&&st.mipmapsAutoUpdate===!0){let dt=b(N),_t=n.get(st).__webglTexture;e.bindTexture(dt,_t),v(dt),e.unbindTexture()}}}let qe=[];function ye(N){if(N.samples>0){if(ht(N)===!1){let C=N.textures,G=N.width,lt=N.height,st=i.COLOR_BUFFER_BIT,dt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(N),j=C.length>1;if(j)for(let pt=0;pt<C.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let pt=0;pt<C.length;pt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);let Ct=n.get(C[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,G,lt,0,0,G,lt,st,i.NEAREST),l===!0&&(qe.length=0,qe.push(i.COLOR_ATTACHMENT0+pt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&qe.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let pt=0;pt<C.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);let Ct=n.get(C[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let C=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ae(N){return Math.min(s.maxSamples,N.samples)}function ht(N){let C=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function We(N){let C=a.render.frame;f.get(N)!==C&&(f.set(N,C),N.update())}function Ht(N,C){let G=N.colorSpace,lt=N.format,st=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||G!==Po&&G!==Ms&&(he.getTransfer(G)===Ee?(lt!==zn||st!==Zn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",G)),C}function qt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=tt,this.getTextureUnits=ut,this.setTextureUnits=yt,this.setTexture2D=ft,this.setTexture2DArray=wt,this.setTexture3D=Ot,this.setTextureCube=gt,this.rebindTextures=Ge,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=ht,this.dispose=F}function kw(i,t){function e(n,s=Ms){let r,a=he.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===ku)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$d)return i.BYTE;if(n===Zd)return i.SHORT;if(n===Ra)return i.UNSIGNED_SHORT;if(n===zu)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===jd)return i.ALPHA;if(n===Qd)return i.RGB;if(n===zn)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===Hu)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===Ws)return i.RG;if(n===Gu)return i.RG_INTEGER;if(n===Wu)return i.RGBA_INTEGER;if(n===dl||n===pl||n===ml||n===gl)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xu||n===qu||n===Yu||n===$u)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$u)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zu||n===Ju||n===Ku||n===ju||n===Qu||n===xl||n===th)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zu||n===Ju)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ku)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ju)return r.COMPRESSED_R11_EAC;if(n===Qu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xl)return r.COMPRESSED_RG11_EAC;if(n===th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===eh||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===lh||n===ch||n===uh||n===hh||n===fh||n===dh||n===ph)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===eh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ih)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ah)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ch)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dh)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ph)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mh||n===gh||n===xh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mh)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_h||n===yh||n===_l||n===vh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_h)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Vw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hw=`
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

}`,Ep=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new sn({vertexShader:Vw,fragmentShader:Hw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cp=class extends Yi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new Ep,g={},y=e.getContextAttributes(),S=null,v=null,b=[],w=[],x=new ct,M=null,A=null,T=new Fn;T.viewport=new ge;let E=new Fn;E.viewport=new ge;let I=[T,E],R=new Uu,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ft=b[et];return ft===void 0&&(ft=new ga,b[et]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(et){let ft=b[et];return ft===void 0&&(ft=new ga,b[et]=ft),ft.getGripSpace()},this.getHand=function(et){let ft=b[et];return ft===void 0&&(ft=new ga,b[et]=ft),ft.getHandSpace()};function H(et){let ft=w.indexOf(et.inputSource);if(ft===-1)return;let wt=b[ft];wt!==void 0&&(wt.update(et.inputSource,et.frame,c||a),wt.dispatchEvent({type:et.type,data:et.inputSource}))}function V(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let et=0;et<b.length;et++){let ft=w[et];ft!==null&&(w[et]=null,b[et].disconnect(ft))}L=null,F=null,m.reset();for(let et in g)delete g[et];if(t.setRenderTarget(S),d=null,h=null,u=null,s=null,v=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),A!==null){let et=A.camera;et.fov=A.fov,et.zoom=A.zoom,et.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ot=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=y.stencil?Ji:qi,Ot=y.stencil?br:Jn);let kt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(kt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new en(h.textureWidth,h.textureHeight,{format:zn,type:Zn,depthTexture:new Ei(h.textureWidth,h.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let wt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new en(d.framebufferWidth,d.framebufferHeight,{format:zn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(et){for(let ft=0;ft<et.removed.length;ft++){let wt=et.removed[ft],Ot=w.indexOf(wt);Ot>=0&&(w[Ot]=null,b[Ot].disconnect(wt))}for(let ft=0;ft<et.added.length;ft++){let wt=et.added[ft],Ot=w.indexOf(wt);if(Ot===-1){for(let kt=0;kt<b.length;kt++)if(kt>=w.length){w.push(wt),Ot=kt;break}else if(w[kt]===null){w[kt]=wt,Ot=kt;break}if(Ot===-1)break}let gt=b[Ot];gt&&gt.connect(wt)}}function q(et,ft){ft===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ft.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let ft=et.near,wt=et.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),R.near=E.near=T.near=ft,R.far=E.far=T.far=wt,(L!==R.near||F!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,F=R.far),R.layers.mask=et.layers.mask|6,T.layers.mask=R.layers.mask&-5,E.layers.mask=R.layers.mask&-3;let Ot=et.parent,gt=R.cameras;q(R,Ot);for(let kt=0;kt<gt.length;kt++)q(gt[kt],Ot);R.projectionMatrix.copy(T.projectionMatrix),R.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&et.isPerspectiveCamera&&(A={camera:et,fov:et.fov,zoom:et.zoom}),tt(et,R,Ot)};function tt(et,ft,wt){wt===null?et.matrix.copy(ft.matrixWorld):(et.matrix.copy(wt.matrixWorld),et.matrix.invert(),et.matrix.multiply(ft.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ft.projectionMatrix),et.projectionMatrixInverse.copy(ft.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=da*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(et){l=et,h!==null&&(h.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(et){return g[et]};let ut=null;function yt(et,ft){if(f=ft.getViewerPose(c||a),p=ft,f!==null){let wt=f.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Ot=!1;wt.length!==R.cameras.length&&(R.cameras.length=0,Ot=!0);for(let zt=0;zt<wt.length;zt++){let ue=wt[zt],ot=null;if(d!==null)ot=d.getViewport(ue);else{let Nt=u.getViewSubImage(h,ue);ot=Nt.viewport,zt===0&&(t.setRenderTargetTextures(v,Nt.colorTexture,Nt.depthStencilTexture),t.setRenderTarget(v))}let xt=I[zt];xt===void 0&&(xt=new Fn,xt.layers.enable(zt),xt.viewport=new ge,I[zt]=xt),xt.matrix.fromArray(ue.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(ue.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(ot.x,ot.y,ot.width,ot.height),zt===0&&(R.matrix.copy(xt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ot===!0&&R.cameras.push(xt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let zt=u.getDepthInformation(wt[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,s.renderState)}if(gt&&gt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let zt=0;zt<wt.length;zt++){let ue=wt[zt].camera;if(ue){let ot=g[ue];ot||(ot=new Wo,g[ue]=ot);let xt=u.getCameraImage(ue);ot.sourceTexture=xt}}}}for(let wt=0;wt<b.length;wt++){let Ot=w[wt],gt=b[wt];Ot!==null&&gt!==void 0&&gt.update(Ot,ft,c||a)}ut&&ut(et,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}let Bt=new j0;Bt.setAnimationLoop(yt),this.setAnimationLoop=function(et){ut=et},this.dispose=function(){}}},Gw=new Ft,lx=new te;lx.set(-1,0,0,0,1,0,0,0,1);function Ww(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,cp(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,S,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===xn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===xn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),S=y.envMap,v=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Gw.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(lx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xw(i,t,e,n){let s={},r={};function a(y,S){let v=S.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,S){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",m));let b=S.program;n.updateUBOMapping(y,b);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let S=i.createBuffer(),v=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],v=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,x=v.length;w<x;w++){let M=v[w];if(Array.isArray(M))for(let A=0,T=M.length;A<T;A++)f(M[A],w,A,b);else f(M,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,S,v,b){if(h(y,S,v,b)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let A=0;A<x.length;A++){let T=x[A],E=_(T,!0);u(T,y.__data,M),M+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,S,v){typeof y=="number"||typeof y=="boolean"?S[v]=y:y.isMatrix3?(S[v]=y.elements[0],S[v+1]=y.elements[1],S[v+2]=y.elements[2],S[v+3]=0,S[v+4]=y.elements[3],S[v+5]=y.elements[4],S[v+6]=y.elements[5],S[v+7]=0,S[v+8]=y.elements[6],S[v+9]=y.elements[7],S[v+10]=y.elements[8],S[v+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-v),v):y.toArray(S,v)}function h(y,S,v,b){let w=y.value,x=S+"_"+v;if(Array.isArray(w)){b[x]===void 0&&(b[x]=[]);let M=b[x],A=!1;for(let T=0;T<w.length;T++)d(w[T],M,T)===!0&&(A=!0);return A}return d(w,b,x)}function d(y,S,v){if(S[v]===void 0)return typeof y=="number"||typeof y=="boolean"?S[v]=y:ArrayBuffer.isView(y)?S[v]=y.slice():S[v]=y.clone(),!0;{let b=S[v];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return S[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let S=y.uniforms,v=0,b=16;for(let x=0,M=S.length;x<M;x++){let A=Array.isArray(S[x])?S[x]:[S[x]];for(let T=0,E=A.length;T<E;T++){let I=A[T],R=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(S[x])||Array.isArray(I.value),F=v;for(let V=0,J=R.length;V<J;V++){let q=R[V],tt=_(q,L),ut=v%b,yt=ut%tt.boundary,Bt=ut+yt;v+=yt,Bt!==0&&b-Bt<tt.storage&&(v+=b-Bt),V===0&&(F=v),v+=tt.storage}let H=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new H((v-F)/Float32Array.BYTES_PER_ELEMENT),I.__offset=F}}let w=v%b;return w>0&&(v+=b-w),y.__size=v,y.__cache={},this}function _(y,S){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let S=y.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var qw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function Yw(){return Ki===null&&(Ki=new Wi(qw,16,16,Ws,li),Ki.name="DFG_LUT",Ki.minFilter=Bn,Ki.magFilter=Bn,Ki.wrapS=Hi,Ki.wrapT=Hi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var Eh=class{constructor(t={}){let{canvas:e=y0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Zn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,m=new Set([Wu,Gu,fl]),g=new Set([Zn,Jn,Ra,br,ku,Vu]),y=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,x=[],M=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,I=null,R=null,L=null,F=null;this._outputColorSpace=Un;let H=0,V=0,J=null,q=-1,tt=null,ut=new ge,yt=new ge,Bt=null,et=new Zt(0),ft=0,wt=e.width,Ot=e.height,gt=1,kt=null,Oe=null,zt=new ge(0,0,wt,Ot),ue=new ge(0,0,wt,Ot),ot=!1,xt=new xs,Nt=new ko,Dt=!1,Jt=!1,Et=new Ft,_e=new D,de=new ge,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function Je(){return J===null?gt:1}let k=n;function qe(P,z){return e.getContext(P,z)}let ye,Ae,ht,We,Ht,qt,N,C,G,lt,st,dt,_t,j,nt,pt,Ct,B,K,O,U,Y,rt;try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),k===null){let z="webgl2";if(k=qe(z,P),k===null)throw qe(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}bt()}catch(P){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),$t("WebGLRenderer: "+P.message),P}function bt(){ye=new s1(k),ye.init(),U=new kw(k,ye),Ae=new Yb(k,ye,t,U),ht=new Bw(k,ye),Ae.reversedDepthBuffer&&h&&ht.buffers.depth.setReversed(!0),R=k.createFramebuffer(),L=k.createFramebuffer(),F=k.createFramebuffer(),We=new o1(k),Ht=new ww,qt=new zw(k,ye,ht,Ht,Ae,U,We),N=new i1(T),C=new aM(k),Y=new Xb(k,C),G=new r1(k,C,We,Y),lt=new c1(k,G,C,Y,We),B=new l1(k,Ae,qt),nt=new $b(Ht),st=new bw(T,N,ye,Ae,Y,nt),dt=new Ww(T,Ht),_t=new Aw,j=new Lw(ye),Ct=new Wb(T,N,ht,lt,p,l),pt=new Ow(T,lt,Ae),rt=new Xw(k,We,Ae,ht),K=new qb(k,ye,We),O=new a1(k,ye,We),We.programs=st.programs,T.capabilities=Ae,T.extensions=ye,T.properties=Ht,T.renderLists=_t,T.shadowMap=pt,T.state=ht,T.info=We}_!==Zn&&(A=new h1(_,e.width,e.height,o,s,r));let Q=new Cp(T,k);this.xr=Q,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let P=ye.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ye.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(P){P===void 0||P===gt||(gt=P,this.setSize(wt,Ot,!1))},this.getSize=function(P){return P.set(wt,Ot)},this.setSize=function(P,z,$=!0){if(Q.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=P,Ot=z,e.width=Math.floor(P*gt),e.height=Math.floor(z*gt),$===!0&&(e.style.width=P+"px",e.style.height=z+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,P,z)},this.getDrawingBufferSize=function(P){return P.set(wt*gt,Ot*gt).floor()},this.setDrawingBufferSize=function(P,z,$){wt=P,Ot=z,gt=$,e.width=Math.floor(P*$),e.height=Math.floor(z*$),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,P,z)},this.setEffects=function(P){if(_===Zn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let z=0;z<P.length;z++)if(P[z].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ut)},this.getViewport=function(P){return P.copy(zt)},this.setViewport=function(P,z,$,W){P.isVector4?zt.set(P.x,P.y,P.z,P.w):zt.set(P,z,$,W),ht.viewport(ut.copy(zt).multiplyScalar(Je()).round())},this.getScissor=function(P){return P.copy(ue)},this.setScissor=function(P,z,$,W){P.isVector4?ue.set(P.x,P.y,P.z,P.w):ue.set(P,z,$,W),ht.scissor(yt.copy(ue).multiplyScalar(Je()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(P){ht.setScissorTest(ot=P)},this.setOpaqueSort=function(P){kt=P},this.setTransparentSort=function(P){Oe=P},this.getClearColor=function(P){return P.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(P=!0,z=!0,$=!0){let W=0;if(P){let X=!1;if(J!==null){let vt=J.texture.format;X=m.has(vt)}if(X){let vt=J.texture.type,It=g.has(vt),Mt=Ct.getClearColor(),At=Ct.getClearAlpha(),Gt=Mt.r,Kt=Mt.g,pe=Mt.b;It?(y[0]=Gt,y[1]=Kt,y[2]=pe,y[3]=At,k.clearBufferuiv(k.COLOR,0,y)):(S[0]=Gt,S[1]=Kt,S[2]=pe,S[3]=At,k.clearBufferiv(k.COLOR,0,S))}else W|=k.COLOR_BUFFER_BIT}z&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),I=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),A!==null&&A.dispose(),Ct.dispose(),_t.dispose(),j.dispose(),qt.dispose(),Ht.dispose(),N.dispose(),lt.dispose(),G.dispose(),Y.dispose(),rt.dispose(),st.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Ui),Q.removeEventListener("sessionend",Br),ei.stop()};function Pt(P){P.preventDefault(),No("WebGLRenderer: Context Lost."),E=!0}function Tt(){No("WebGLRenderer: Context Restored."),E=!1;let P=We.autoReset,z=pt.enabled,$=pt.autoUpdate,W=pt.needsUpdate,X=pt.type;bt(),We.autoReset=P,pt.enabled=z,pt.autoUpdate=$,pt.needsUpdate=W,pt.type=X}function mt(P){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Xt(P){let z=P.target;z.removeEventListener("dispose",Xt),ee(z)}function ee(P){Ke(P),Ht.remove(P)}function Ke(P){let z=Ht.get(P).programs;z!==void 0&&(z.forEach(function($){st.releaseProgram($)}),(P.isShaderMaterial||P.isNodeMaterial)&&st.releaseShaderCache(P))}this.renderBufferDirect=function(P,z,$,W,X,vt){z===null&&(z=Le);let It=X.isMesh&&X.matrixWorld.determinantAffine()<0,Mt=Sy(P,z,$,W,X);ht.setMaterial(W,It);let At=$.index,Gt=1;if(W.wireframe===!0){if(At=G.getWireframeAttribute($),At===void 0)return;Gt=2}let Kt=$.drawRange,pe=$.attributes.position,Ut=Kt.start*Gt,ce=(Kt.start+Kt.count)*Gt;vt!==null&&(Ut=Math.max(Ut,vt.start*Gt),ce=Math.min(ce,(vt.start+vt.count)*Gt)),At!==null?(Ut=Math.max(Ut,0),ce=Math.min(ce,At.count)):pe!=null&&(Ut=Math.max(Ut,0),ce=Math.min(ce,pe.count));let tn=ce-Ut;if(tn<0||tn===1/0)return;Y.setup(X,W,Mt,$,At);let Xe,Be=K;if(At!==null&&(Xe=C.get(At),Be=O,Be.setIndex(Xe)),X.isMesh)W.wireframe===!0?(ht.setLineWidth(W.wireframeLinewidth*Je()),Be.setMode(k.LINES)):Be.setMode(k.TRIANGLES);else if(X.isLine){let bn=W.linewidth;bn===void 0&&(bn=1),ht.setLineWidth(bn*Je()),X.isLineSegments?Be.setMode(k.LINES):X.isLineLoop?Be.setMode(k.LINE_LOOP):Be.setMode(k.LINE_STRIP)}else X.isPoints?Be.setMode(k.POINTS):X.isSprite&&Be.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Be.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let bn=X._multiDrawStarts,Lt=X._multiDrawCounts,Nn=X._multiDrawCount,be=At?C.get(At).bytesPerElement:1,or=Ht.get(W).currentProgram.getUniforms();for(let wn=0;wn<Nn;wn++)or.setValue(k,"_gl_DrawID",wn),Be.render(bn[wn]/be,Lt[wn])}else if(X.isInstancedMesh)Be.renderInstances(Ut,tn,X.count);else if($.isInstancedBufferGeometry){let bn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Lt=Math.min($.instanceCount,bn);Be.renderInstances(Ut,tn,Lt)}else Be.render(Ut,tn)};function Mi(P,z,$,W){I!==null&&P.isNodeMaterial&&I.setObject(W,P),Dt===!0&&nt.setState(P,$,!1),P.transparent===!0&&P.side===ze&&P.forceSinglePass===!1?(P.side=xn,P.needsUpdate=!0,Fi(P,z,W),P.side=Ci,P.needsUpdate=!0,Fi(P,z,W),P.side=ze):Fi(P,z,W)}this.compile=function(P,z,$=null){$===null&&($=P),I!==null&&I.renderStart(P,z,$),w=j.get($),w.init(z),M.push(w),$.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),P!==$&&P.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),Jt=this.localClippingEnabled,Dt=nt.init(this.clippingPlanes,Jt),Dt===!0&&nt.setGlobalState(this.clippingPlanes,z),I!==null&&pt.render(w.state.shadowsArray,$,z);let W=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let vt=X.material;if(vt)if(Array.isArray(vt))for(let It=0;It<vt.length;It++){let Mt=vt[It];Mi(Mt,$,z,X),W.add(Mt)}else Mi(vt,$,z,X),W.add(vt)}),w=M.pop(),I!==null&&I.renderEnd(),W},this.compileAsync=function(P,z,$=null){let W=this.compile(P,z,$);return new Promise(X=>{function vt(){if(W.forEach(function(It){let At=Ht.get(It).currentProgram;(At===void 0||At.isReady())&&W.delete(It)}),W.size===0){X(P);return}setTimeout(vt,10)}ye.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Wn=null;function Di(P){Wn&&Wn(P)}function Ui(){ei.stop()}function Br(){ei.start()}let ei=new j0;ei.setAnimationLoop(Di),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(P){Wn=P,Q.setAnimationLoop(P),P===null?ei.stop():ei.start()},Q.addEventListener("sessionstart",Ui),Q.addEventListener("sessionend",Br),this.render=function(P,z){if(z!==void 0&&z.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;I!==null&&I.renderStart(P,z);let $=Q.enabled===!0&&Q.isPresenting===!0,W=A!==null&&(J===null||$)&&A.begin(T,J);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(z),z=Q.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,z,J),w=j.get(P,M.length),w.init(z),w.state.textureUnits=qt.getTextureUnits(),M.push(w),Et.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Nt.setFromArrayCamera(z):xt.setFromProjectionMatrix(Et,di,z.reversedDepth),Jt=this.localClippingEnabled,Dt=nt.init(this.clippingPlanes,Jt),b=_t.get(P,x.length),b.init(),x.push(b),this.info.render.frame++,Q.enabled===!0&&Q.isPresenting===!0){let It=T.xr.getDepthSensingMesh();It!==null&&Xn(It,z,-1/0,T.sortObjects)}Xn(P,z,0,T.sortObjects),b.finish(),I!==null&&I.updateLights(w.state.lightsArray),T.sortObjects===!0&&b.sort(kt,Oe),Ge=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ge&&Ct.addToRenderList(b,P),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&nt.beginShadows();let X=w.state.shadowsArray;if(pt.render(X,P,z),Dt===!0&&nt.endShadows(),(W&&A.hasRenderPass())===!1){let It=b.opaque,Mt=b.transmissive;if(w.setupLights(),z.isArrayCamera){let At=z.cameras;if(Mt.length>0)for(let Gt=0,Kt=At.length;Gt<Kt;Gt++){let pe=At[Gt];ls(It,Mt,P,pe)}Ge&&Ct.render(P);for(let Gt=0,Kt=At.length;Gt<Kt;Gt++){let pe=At[Gt];zr(b,P,pe,pe.viewport)}}else Mt.length>0&&ls(It,Mt,P,z),Ge&&Ct.render(P),zr(b,P,z)}J!==null&&V===0&&(qt.updateMultisampleRenderTarget(J),qt.updateRenderTargetMipmap(J)),W&&A.end(T),P.isScene===!0&&P.onAfterRender(T,P,z),Y.resetDefaultState(),q=-1,tt=null,M.pop(),M.length>0?(w=M[M.length-1],qt.setTextureUnits(w.state.textureUnits),Dt===!0&&nt.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,I!==null&&I.renderEnd()};function Xn(P,z,$,W){if(P.visible===!1)return;if(P.layers.test(z.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(z);else if(P.isLight)w.pushLight(P),P.castShadow&&w.pushShadow(P);else if(P.isSprite){let It=z.isArrayCamera?Nt:xt;if(!P.frustumCulled||P.intersectsFrustum(It)){W&&de.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Et);let Mt=lt.update(P),At=P.material;At.visible&&b.push(P,Mt,At,$,de.z,null,z)}}else if(P.isMesh||P.isLine||P.isPoints){let It=z.isArrayCamera?Nt:xt;if(!P.frustumCulled||P.intersectsFrustum(It)){let Mt=lt.update(P),At=P.material;if(W&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),de.copy(P.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),de.copy(Mt.boundingSphere.center)),de.applyMatrix4(P.matrixWorld).applyMatrix4(Et)),Array.isArray(At)){let Gt=Mt.groups;for(let Kt=0,pe=Gt.length;Kt<pe;Kt++){let Ut=Gt[Kt],ce=At[Ut.materialIndex];ce&&ce.visible&&b.push(P,Mt,ce,$,de.z,Ut,z)}}else At.visible&&b.push(P,Mt,At,$,de.z,null,z)}}}let vt=P.children;for(let It=0,Mt=vt.length;It<Mt;It++)Xn(vt[It],z,$,W)}function zr(P,z,$,W){let{opaque:X,transmissive:vt,transparent:It}=P;w.setupLightsView($),Dt===!0&&nt.setGlobalState(T.clippingPlanes,$),W&&ht.viewport(ut.copy(W)),X.length>0&&Ps(X,z,$),vt.length>0&&Ps(vt,z,$),It.length>0&&Ps(It,z,$),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function ls(P,z,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Ut=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new en(1,1,{generateMipmaps:!0,type:Ut?li:Zn,minFilter:Sr,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let vt=w.state.transmissionRenderTarget[W.id],It=W.viewport||ut;vt.setSize(It.z*T.transmissionResolutionScale,It.w*T.transmissionResolutionScale);let Mt=T.getRenderTarget(),At=T.getActiveCubeFace(),Gt=T.getActiveMipmapLevel();T.setRenderTarget(vt),T.getClearColor(et),ft=T.getClearAlpha(),ft<1&&T.setClearColor(16777215,.5),T.clear(),Ge&&Ct.render($);let Kt=T.toneMapping;T.toneMapping=Zi;let pe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),Dt===!0&&nt.setGlobalState(T.clippingPlanes,W),Ps(P,$,W),qt.updateMultisampleRenderTarget(vt),qt.updateRenderTargetMipmap(vt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ce=0,tn=z.length;ce<tn;ce++){let Xe=z[ce],{object:Be,geometry:bn,material:Lt,group:Nn}=Xe;if(Lt.side===ze&&Be.layers.test(W.layers)){let be=Lt.side;Lt.side=xn,Lt.needsUpdate=!0,oc(Be,$,W,bn,Lt,Nn),Lt.side=be,Lt.needsUpdate=!0,Ut=!0}}Ut===!0&&(qt.updateMultisampleRenderTarget(vt),qt.updateRenderTargetMipmap(vt))}T.setRenderTarget(Mt,At,Gt),T.setClearColor(et,ft),pe!==void 0&&(W.viewport=pe),T.toneMapping=Kt}function Ps(P,z,$){let W=z.isScene===!0?z.overrideMaterial:null;for(let X=0,vt=P.length;X<vt;X++){let It=P[X],{object:Mt,geometry:At,group:Gt}=It,Kt=It.material;Kt.allowOverride===!0&&W!==null&&(Kt=W),Mt.layers.test($.layers)&&oc(Mt,z,$,At,Kt,Gt)}}function oc(P,z,$,W,X,vt){I!==null&&X.isNodeMaterial&&I.setObject(P,X),P.onBeforeRender(T,z,$,W,X,vt),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(T,z,$,W,P,vt),X.transparent===!0&&X.side===ze&&X.forceSinglePass===!1?(X.side=xn,X.needsUpdate=!0,T.renderBufferDirect($,z,W,X,P,vt),X.side=Ci,X.needsUpdate=!0,T.renderBufferDirect($,z,W,X,P,vt),X.side=ze):T.renderBufferDirect($,z,W,X,P,vt),P.onAfterRender(T,z,$,W,X,vt)}function ar(P){let z=0;for(let $ of P)$.texture!==null&&z++;return z}function Fi(P,z,$){z.isScene!==!0&&(z=Le);let W=Ht.get(P),X=w.state.lights,vt=w.state.shadowsArray,It=X.state.version,Mt=st.getParameters(P,X.state,vt,z,$,w.state.lightProbeGridArray),At=st.getProgramCacheKey(Mt),Gt=W.programs;W.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let Kt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;W.envMap=N.get(P.envMap||W.environment,Kt),W.envMapRotation=W.environment!==null&&P.envMap===null?z.environmentRotation:P.envMapRotation,Gt===void 0&&(P.addEventListener("dispose",Xt),Gt=new Map,W.programs=Gt,W.programVariants=new Map);let pe=Gt.get(At);if(pe!==void 0){if(W.currentProgram===pe&&W.lightsStateVersion===It)return Fm(P,Mt),pe}else Mt.uniforms=st.getUniforms(P),I!==null&&P.isNodeMaterial&&I.build(P,$,Mt),P.onBeforeCompile(Mt,T),pe=st.acquireProgram(Mt,At),Gt.set(At,pe),W.uniforms=Mt.uniforms;let Ut=W.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ut.clippingPlanes=nt.uniform),Fm(P,Mt),W.needsLights=wy(P),W.lightsStateVersion=It,W.needsLights&&(Ut.ambientLightColor.value=X.state.ambient,Ut.sunLights.value=X.state.sun,Ut.sunLightShadows.value=X.state.sunShadow,Ut.directionalLights.value=X.state.directional,Ut.directionalLightShadows.value=X.state.directionalShadow,Ut.spotLights.value=X.state.spot,Ut.spotLightShadows.value=X.state.spotShadow,Ut.rectAreaLights.value=X.state.rectArea,Ut.ltc_1.value=X.state.rectAreaLTC1,Ut.ltc_2.value=X.state.rectAreaLTC2,Ut.pointLights.value=X.state.point,Ut.pointLightShadows.value=X.state.pointShadow,Ut.hemisphereLights.value=X.state.hemi,Ut.sunShadowMatrix.value=X.state.sunShadowMatrix,Ut.sunShadowCascade.value=X.state.sunShadowCascade,Ut.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ut.spotLightMatrix.value=X.state.spotLightMatrix,Ut.spotLightMap.value=X.state.spotLightMap,Ut.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=ar(w.state.lightProbeGridArray),W.currentProgram=pe,W.uniformsList=null,pe}function lc(P,z,$,W,X){let vt=Ht.get(P),It=vt.currentProgram.id+","+W+","+X,Mt=vt.programVariants.get(It);return Mt===void 0?(Mt=Fi(P,z,$),vt.programVariants.set(It,Mt)):(vt.currentProgram=Mt,vt.uniformsList=null,vt.outputColorSpace=W,vt.toneMapping=X),Mt}function cc(P){if(P.uniformsList===null){let z=P.currentProgram.getUniforms();P.uniformsList=Pa.seqWithValue(z.seq,P.uniforms)}return P.uniformsList}function Fm(P,z){let $=Ht.get(P);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Sy(P,z,$,W,X){z.isScene!==!0&&(z=Le),qt.resetTextureUnits();let vt=z.fog,It=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,Mt=J===null?T.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:he.workingColorSpace,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Gt=N.get(W.envMap||It,At),Kt=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pe=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ut=!!$.morphAttributes.position,ce=!!$.morphAttributes.normal,tn=!!$.morphAttributes.color,Xe=Zi;W.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Xe=T.toneMapping);let Be=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,bn=Be!==void 0?Be.length:0,Lt=Ht.get(W),Nn=w.state.lights;if(Dt===!0&&(Jt===!0||P!==tt)){let Ye=P===tt&&W.id===q;nt.setState(W,P,Ye)}let be=!1,or=!1;W.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Nn.state.version||X.isBatchedMesh&&Lt.batching===!1||!X.isBatchedMesh&&Lt.batching===!0||X.isBatchedMesh&&Lt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Lt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Lt.instancing===!1||!X.isInstancedMesh&&Lt.instancing===!0||X.isSkinnedMesh&&Lt.skinning===!1||!X.isSkinnedMesh&&Lt.skinning===!0||X.isInstancedMesh&&Lt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Lt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Lt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Lt.instancingMorph===!1&&X.morphTexture!==null||Lt.envMap!==Gt||W.fog===!0&&Lt.fog!==vt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==nt.numPlanes||Lt.numIntersection!==nt.numIntersection)||Lt.vertexAlphas!==Kt||Lt.vertexTangents!==pe||Lt.morphTargets!==Ut||Lt.morphNormals!==ce||Lt.morphColors!==tn||Lt.morphTargetsCount!==bn||Lt.numLightProbeGrids!==ar(w.state.lightProbeGridArray)?be=!0:(Lt.outputColorSpace!==Mt||Lt.toneMapping!==Xe)&&(or=!0):(be=!0,Lt.__version=W.version);let wn=Lt.currentProgram;(be===!0||or===!0)&&(wn=or===!0?lc(W,z,X,Mt,Xe):Fi(W,z,X),I&&W.isNodeMaterial&&I.onUpdateProgram(W,wn,Lt));let uc=!1,Is=!1,lr=!1,ve=wn.getUniforms(),pn=Lt.uniforms;if(ht.useProgram(wn.program)&&(uc=!0,Is=!0,lr=!0),W.id!==q&&(q=W.id,Is=!0),uc||tt!==P){ht.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ve.setValue(k,"projectionMatrix",P.projectionMatrix),ve.setValue(k,"viewMatrix",P.matrixWorldInverse);let un=ve.map.cameraPosition;un!==void 0&&un.setValue(k,_e.setFromMatrixPosition(P.matrixWorld)),Ae.logarithmicDepthBuffer&&ve.setValue(k,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ve.setValue(k,"isOrthographic",P.isOrthographicCamera===!0),tt!==P&&(tt=P,Is=!0,lr=!0)}if(Lt.needsLights&&(Nn.state.sunShadowMap.length>0&&ve.setValue(k,"sunShadowMap",Nn.state.sunShadowMap,qt),Nn.state.directionalShadowMap.length>0&&ve.setValue(k,"directionalShadowMap",Nn.state.directionalShadowMap,qt),Nn.state.spotShadowMap.length>0&&ve.setValue(k,"spotShadowMap",Nn.state.spotShadowMap,qt),Nn.state.pointShadowMap.length>0&&ve.setValue(k,"pointShadowMap",Nn.state.pointShadowMap,qt)),X.isSkinnedMesh){ve.setOptional(k,X,"bindMatrix"),ve.setOptional(k,X,"bindMatrixInverse");let Ye=X.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),ve.setValue(k,"boneTexture",Ye.boneTexture,qt))}X.isBatchedMesh&&(ve.setOptional(k,X,"batchingTexture"),ve.setValue(k,"batchingTexture",X._matricesTexture,qt),ve.setOptional(k,X,"batchingIdTexture"),ve.setValue(k,"batchingIdTexture",X._indirectTexture,qt),ve.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&ve.setValue(k,"batchingColorTexture",X._colorsTexture,qt));let Si=$.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&B.update(X,$,wn),(Is||Lt.receiveShadow!==X.receiveShadow)&&(Lt.receiveShadow=X.receiveShadow,ve.setValue(k,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(pn.envMapIntensity.value=z.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Yw()),Is){if(ve.setValue(k,"toneMappingExposure",T.toneMappingExposure),Lt.needsLights&&by(pn,lr),vt&&W.fog===!0&&dt.refreshFogUniforms(pn,vt),dt.refreshMaterialUniforms(pn,W,gt,Ot,w.state.transmissionRenderTarget[P.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Ye=v,un=0;for(let Oi of w.state.lightProbeGridArray)Oi.texture!==null&&(Ye.textures[un]=Oi.texture,Ye.min[un]=Oi.boundingBox.min,Ye.max[un]=Oi.boundingBox.max,Ye.resolution[un]=Oi.resolution,Ye.intensity[un]=Oi.intensity,un++);for(let Oi in Ye)Ye[Oi].length=un;pn.probesSH.value=Ye.textures,pn.probesMin.value=Ye.min,pn.probesMax.value=Ye.max,pn.probesResolution.value=Ye.resolution,pn.probesIntensity.value=Ye.intensity}Pa.upload(k,cc(Lt),pn,qt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Pa.upload(k,cc(Lt),pn,qt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ve.setValue(k,"center",X.center),ve.setValue(k,"modelViewMatrix",X.modelViewMatrix),ve.setValue(k,"normalMatrix",X.normalMatrix),ve.setValue(k,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Ye=W.uniformsGroups;for(let un=0,Oi=Ye.length;un<Oi;un++){let Bm=Ye[un];rt.update(Bm,wn),rt.bind(Bm,wn)}}return wn}function by(P,z){P.ambientLightColor.needsUpdate=z,P.sunLights.needsUpdate=z,P.sunLightShadows.needsUpdate=z,P.directionalLights.needsUpdate=z,P.directionalLightShadows.needsUpdate=z,P.pointLights.needsUpdate=z,P.pointLightShadows.needsUpdate=z,P.spotLights.needsUpdate=z,P.spotLightShadows.needsUpdate=z,P.rectAreaLights.needsUpdate=z,P.hemisphereLights.needsUpdate=z}function wy(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(P,z,$){let W=Ht.get(P);W.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ht.get(P.texture).__webglTexture=z,Ht.get(P.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,z){let $=Ht.get(P);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(P,z=0,$=0){J=P,H=z,V=$;let W=null,X=!1,vt=!1;if(P){let Mt=Ht.get(P);if(Mt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(k.FRAMEBUFFER,Mt.__webglFramebuffer),ut.copy(P.viewport),yt.copy(P.scissor),Bt=P.scissorTest,ht.viewport(ut),ht.scissor(yt),ht.setScissorTest(Bt),q=-1;return}else if(Mt.__webglFramebuffer===void 0)qt.setupRenderTarget(P);else if(Mt.__hasExternalTextures)qt.rebindTextures(P,Ht.get(P.texture).__webglTexture,Ht.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Kt=P.depthTexture;if(Mt.__boundDepthTexture!==Kt){if(Kt!==null&&Ht.has(Kt)&&(P.width!==Kt.image.width||P.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(P)}}let At=P.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(vt=!0);let Gt=Ht.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Gt[z])?W=Gt[z][$]:W=Gt[z],X=!0):P.samples>0&&qt.useMultisampledRTT(P)===!1?W=Ht.get(P).__webglMultisampledFramebuffer:Array.isArray(Gt)?W=Gt[$]:W=Gt,ut.copy(P.viewport),yt.copy(P.scissor),Bt=P.scissorTest}else ut.copy(zt).multiplyScalar(gt).round(),yt.copy(ue).multiplyScalar(gt).round(),Bt=ot;if($!==0&&(W=R),ht.bindFramebuffer(k.FRAMEBUFFER,W)&&ht.drawBuffers(P,W),ht.viewport(ut),ht.scissor(yt),ht.setScissorTest(Bt),X){let Mt=Ht.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,Mt.__webglTexture,$)}else if(vt){let Mt=z;for(let At=0;At<P.textures.length;At++){let Gt=Ht.get(P.textures[At]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+At,Gt.__webglTexture,$,Mt)}}else if(P!==null&&$!==0){let Mt=Ht.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Mt.__webglTexture,$)}q=-1};function Om(P){let z=Ht.get(P);return(z.__readFormat!==P.format||z.__readType!==P.type)&&(z.__readFormat=P.format,z.__readType=P.type,z.__formatReadable=Ae.textureFormatReadable(P.format),z.__typeReadable=Ae.textureTypeReadable(P.type)),z}this.readRenderTargetPixels=function(P,z,$,W,X,vt,It,Mt=0){if(!(P&&P.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ht.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It]),Array.isArray(At)&&(At=At[0]),At){let Gt=ht.getBoundFramebuffer(k.READ_FRAMEBUFFER);ht.bindFramebuffer(k.READ_FRAMEBUFFER,At);try{let Kt=P.textures[Mt],pe=Kt.format,Ut=Kt.type;P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Mt);let ce=Om(Kt);if(ce.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=P.width-W&&$>=0&&$<=P.height-X&&k.readPixels(z,$,W,X,U.convert(pe),U.convert(Ut),vt)}finally{ht.bindFramebuffer(k.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(P,z,$,W,X,vt,It,Mt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ht.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&It!==void 0&&(At=At[It]),Array.isArray(At)&&(At=At[0]),At)if(z>=0&&z<=P.width-W&&$>=0&&$<=P.height-X){let Gt=ht.getBoundFramebuffer(k.READ_FRAMEBUFFER);ht.bindFramebuffer(k.READ_FRAMEBUFFER,At);let Kt=P.textures[Mt],pe=Kt.format,Ut=Kt.type;P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Mt);let ce=Om(Kt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,tn),k.bufferData(k.PIXEL_PACK_BUFFER,vt.byteLength,k.STREAM_READ),k.readPixels(z,$,W,X,U.convert(pe),U.convert(Ut),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(k.READ_FRAMEBUFFER,Gt);let Xe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await M0(k,Xe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,tn),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,vt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(tn),k.deleteSync(Xe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,z=null,$=0){let W=Math.pow(2,-$),X=Math.floor(P.image.width*W),vt=Math.floor(P.image.height*W),It=z!==null?z.x:0,Mt=z!==null?z.y:0;qt.setTexture2D(P,0),ht.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,It,Mt,X,vt),ht.unbindTexture()},this.copyTextureToTexture=function(P,z,$=null,W=null,X=0,vt=0){let It,Mt,At,Gt,Kt,pe,Ut,ce,tn,Xe=P.isCompressedTexture?P.mipmaps[vt]:P.image;if($!==null)It=$.max.x-$.min.x,Mt=$.max.y-$.min.y,At=$.isBox3?$.max.z-$.min.z:1,Gt=$.min.x,Kt=$.min.y,pe=$.isBox3?$.min.z:0;else{let ve=Math.pow(2,-X);It=Math.floor(P.width*ve),Mt=Math.floor(P.height*ve),P.isDataArrayTexture?At=Xe.depth:P.isData3DTexture?At=Math.floor(Xe.depth*ve):At=1,Gt=0,Kt=0,pe=0}W!==null?(Ut=W.x,ce=W.y,tn=W.z):(Ut=0,ce=0,tn=0);let Be=U.convert(z.format),bn=U.convert(z.type),Lt;z.isData3DTexture?(qt.setTexture3D(z,0),Lt=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(qt.setTexture2DArray(z,0),Lt=k.TEXTURE_2D_ARRAY):(qt.setTexture2D(z,0),Lt=k.TEXTURE_2D),ht.activeTexture(k.TEXTURE0),ht.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),ht.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ht.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let Nn=ht.getParameter(k.UNPACK_ROW_LENGTH),be=ht.getParameter(k.UNPACK_IMAGE_HEIGHT),or=ht.getParameter(k.UNPACK_SKIP_PIXELS),wn=ht.getParameter(k.UNPACK_SKIP_ROWS),uc=ht.getParameter(k.UNPACK_SKIP_IMAGES);ht.pixelStorei(k.UNPACK_ROW_LENGTH,Xe.width),ht.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Xe.height),ht.pixelStorei(k.UNPACK_SKIP_PIXELS,Gt),ht.pixelStorei(k.UNPACK_SKIP_ROWS,Kt),ht.pixelStorei(k.UNPACK_SKIP_IMAGES,pe);let Is=P.isDataArrayTexture||P.isData3DTexture,lr=z.isDataArrayTexture||z.isData3DTexture;if(P.isDepthTexture){let ve=Ht.get(P),pn=Ht.get(z),Si=Ht.get(ve.__renderTarget),Ye=Ht.get(pn.__renderTarget);ht.bindFramebuffer(k.READ_FRAMEBUFFER,Si.__webglFramebuffer),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let un=0;un<At;un++)Is&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ht.get(P).__webglTexture,X,pe+un),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ht.get(z).__webglTexture,vt,tn+un)),k.blitFramebuffer(Gt,Kt,Gt+It,Kt+Mt,Ut,ce,Ut+It,ce+Mt,k.DEPTH_BUFFER_BIT,k.NEAREST);ht.bindFramebuffer(k.READ_FRAMEBUFFER,null),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||P.isRenderTargetTexture||Ht.has(P)){let ve=Ht.get(P),pn=Ht.get(z);ht.bindFramebuffer(k.READ_FRAMEBUFFER,L),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,F);for(let Si=0;Si<At;Si++)Is?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ve.__webglTexture,X,pe+Si):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ve.__webglTexture,X),lr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pn.__webglTexture,vt,tn+Si):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pn.__webglTexture,vt),X!==0?k.blitFramebuffer(Gt,Kt,Gt+It,Kt+Mt,Ut,ce,Ut+It,ce+Mt,k.COLOR_BUFFER_BIT,k.NEAREST):lr?k.copyTexSubImage3D(Lt,vt,Ut,ce,tn+Si,Gt,Kt,It,Mt):k.copyTexSubImage2D(Lt,vt,Ut,ce,Gt,Kt,It,Mt);ht.bindFramebuffer(k.READ_FRAMEBUFFER,null),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else lr?P.isDataTexture||P.isData3DTexture?k.texSubImage3D(Lt,vt,Ut,ce,tn,It,Mt,At,Be,bn,Xe.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Lt,vt,Ut,ce,tn,Xe.width,Xe.height,At,Be,Xe.data):k.texSubImage3D(Lt,vt,Ut,ce,tn,It,Mt,At,Be,bn,Xe):P.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,vt,Ut,ce,It,Mt,Be,bn,Xe.data):P.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,vt,Ut,ce,Xe.width,Xe.height,Be,Xe.data):k.texSubImage2D(k.TEXTURE_2D,vt,Ut,ce,It,Mt,Be,bn,Xe);ht.pixelStorei(k.UNPACK_ROW_LENGTH,Nn),ht.pixelStorei(k.UNPACK_IMAGE_HEIGHT,be),ht.pixelStorei(k.UNPACK_SKIP_PIXELS,or),ht.pixelStorei(k.UNPACK_SKIP_ROWS,wn),ht.pixelStorei(k.UNPACK_SKIP_IMAGES,uc),vt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(Lt),ht.unbindTexture()},this.initRenderTarget=function(P){Ht.get(P).__webglFramebuffer===void 0&&qt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?qt.setTextureCube(P,0):P.isData3DTexture?qt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?qt.setTexture2DArray(P,0):qt.setTexture2D(P,0),ht.unbindTexture()},this.resetState=function(){H=0,V=0,J=null,ht.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var cx=new me,Ph=new D,Da=class extends ll{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Qt(t,3)),this.setAttribute("uv",new Qt(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new Hs(e,6,1);this.setAttribute("instanceStart",new si(s,3,0)),this.setAttribute("instanceEnd",new si(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new Hs(e,6,1);this.setAttribute("instanceColorStart",new si(s,3,0)),this.setAttribute("instanceColorEnd",new si(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new nl(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new me);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),cx.setFromBufferAttribute(e),this.boundingBox.union(cx))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ph.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ph)),Ph.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ph));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};St.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ct},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Vn.line={uniforms:Sl.merge([St.common,St.fog,St.line]),vertexShader:`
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
		`};var Ua=class extends sn{constructor(t){super({type:"LineMaterial",uniforms:Sl.clone(Vn.line.uniforms),vertexShader:Vn.line.vertexShader,fragmentShader:Vn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Pp=new ge,ux=new D,hx=new D,_n=new ge,yn=new ge,ji=new ge,Ip=new D,Lp=new Ft,vn=new gn,fx=new D,Ih=new me,Lh=new ln,Qi=new ge,ts,Tr;function dx(i,t,e){return Qi.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),Qi.multiplyScalar(1/Qi.w),Qi.x=Tr/e.width,Qi.y=Tr/e.height,Qi.applyMatrix4(i.projectionMatrixInverse),Qi.multiplyScalar(1/Qi.w),Math.abs(Math.max(Qi.x,Qi.y))}function $w(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,l=a;o<l;o++){vn.start.fromBufferAttribute(s,o),vn.end.fromBufferAttribute(r,o),vn.applyMatrix4(e);let c=new D,f=new D;ts.distanceSqToSegment(vn.start,vn.end,f,c),f.distanceTo(c)<Tr*.5&&t.push({point:f,pointOnLine:c,distance:ts.origin.distanceTo(f),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function Zw(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,f=Math.min(o.instanceCount,l.count),u=-t.near;ts.at(1,ji),ji.w=1,ji.applyMatrix4(t.matrixWorldInverse),ji.applyMatrix4(n),ji.multiplyScalar(1/ji.w),ji.x*=r.x/2,ji.y*=r.y/2,ji.z=0,Ip.copy(ji),Lp.multiplyMatrices(t.matrixWorldInverse,a);for(let h=0,d=f;h<d;h++){if(_n.fromBufferAttribute(l,h),yn.fromBufferAttribute(c,h),_n.w=1,yn.w=1,_n.applyMatrix4(Lp),yn.applyMatrix4(Lp),_n.z>u&&yn.z>u)continue;if(_n.z>u){let S=_n.z-yn.z,v=(_n.z-u)/S;_n.lerp(yn,v)}else if(yn.z>u){let S=yn.z-_n.z,v=(yn.z-u)/S;yn.lerp(_n,v)}_n.applyMatrix4(n),yn.applyMatrix4(n),_n.multiplyScalar(1/_n.w),yn.multiplyScalar(1/yn.w),_n.x*=r.x/2,_n.y*=r.y/2,yn.x*=r.x/2,yn.y*=r.y/2,vn.start.copy(_n),vn.start.z=0,vn.end.copy(yn),vn.end.z=0;let _=vn.closestPointToPointParameter(Ip,!0);vn.at(_,fx);let m=Ml.lerp(_n.z,yn.z,_),g=m>=-1&&m<=1,y=Ip.distanceTo(fx)<Tr*.5;if(g&&y){vn.start.fromBufferAttribute(l,h),vn.end.fromBufferAttribute(c,h),vn.start.applyMatrix4(a),vn.end.applyMatrix4(a);let S=new D,v=new D;ts.distanceSqToSegment(vn.start,vn.end,v,S),e.push({point:v,pointOnLine:S,distance:ts.origin.distanceTo(v),object:i,face:null,faceIndex:h,uv:null,uv1:null})}}}var Nh=class extends ie{constructor(t=new Da,e=new Ua({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,l=e.count;a<l;a++,o+=2)ux.fromBufferAttribute(e,a),hx.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+ux.distanceTo(hx);let r=t.attributes.instanceDistanceStart;if(r!==void 0&&r.count===e.count)r.data.array=s,r.data.needsUpdate=!0;else{let a=new Hs(s,2,1);t.setAttribute("instanceDistanceStart",new si(a,1,0)),t.setAttribute("instanceDistanceEnd",new si(a,1,1))}return this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;ts=t.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;Tr=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),Lh.copy(o.boundingSphere).applyMatrix4(a);let c;if(n)c=Tr*.5;else{let u=Math.max(s.near,Lh.distanceToPoint(ts.origin));c=dx(s,u,l.resolution)}if(Lh.radius+=c,ts.intersectsSphere(Lh)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Ih.copy(o.boundingBox).applyMatrix4(a);let f;if(n)f=Tr*.5;else{let u=Math.max(s.near,Ih.distanceToPoint(ts.origin));f=dx(s,u,l.resolution)}Ih.expandByScalar(f),ts.intersectsBox(Ih)!==!1&&(n?$w(this,e):Zw(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Pp),this.material.uniforms.resolution.value.set(Pp.z,Pp.w))}};var Jw=new _s(-1,1,1,-1,0,1),Np=class extends Ce{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}},Kw=new Np,Dh=class{constructor(t){this._mesh=new ie(Kw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Jw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Fa=Math.pow(2,-24),Al=Symbol("SKIP_GENERATION"),Uh={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Al]:!1};function ke(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function El(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function Dp(i,t,e){for(let n=0;n<3;n++){let s=t[i+2*n],r=t[i+2*n+1],a=s-r,o=s+r;a<e[n]&&(e[n]=a),o>e[n+3]&&(e[n+3]=o)}}function Fh(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}function xe(i,t){return t[i+15]===65535}function Re(i,t){return t[i+6]}function De(i,t){return t[i+14]}function we(i){return i+8}function Te(i,t){let e=t[i+6];return i+e*8}function Oa(i,t){return t[i+7]}function Oh(i,t,e,n,s){let r=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,f=-1/0,u=1/0,h=1/0,d=1/0,p=-1/0,_=-1/0,m=-1/0,g=i.offset||0;for(let y=(t-g)*6,S=(t+e-g)*6;y<S;y+=6){let v=i[y+0],b=i[y+1],w=v-b,x=v+b;w<r&&(r=w),x>l&&(l=x),v<u&&(u=v),v>p&&(p=v);let M=i[y+2],A=i[y+3],T=M-A,E=M+A;T<a&&(a=T),E>c&&(c=E),M<h&&(h=M),M>_&&(_=M);let I=i[y+4],R=i[y+5],L=I-R,F=I+R;L<o&&(o=L),F>f&&(f=F),I<d&&(d=I),I>m&&(m=I)}n[0]=r,n[1]=a,n[2]=o,n[3]=l,n[4]=c,n[5]=f,s[0]=u,s[1]=h,s[2]=d,s[3]=p,s[4]=_,s[5]=m}var ns=8,Fp=8,Up=new Int32Array(ns),es=new Float32Array(ns*6),Ba=new Float32Array(ns*6),Ri=new Float32Array(6),Bh=new Float32Array(6),Xs=new Int32Array(Fp),mx=new Float32Array(Fp*6);function tT(i,t,e,n){for(let s=0;s<3;s++){let r=t[i+2*s],a=t[i+2*s+1],o=r-a,l=r+a;o<e[n+s]&&(e[n+s]=o),l>e[n+s+3]&&(e[n+s+3]=l)}}function gx(i,t){let e=i[t+3]-i[t],n=i[t+4]-i[t+1],s=i[t+5]-i[t+2];return 2*(e*n+n*s+s*e)}function xx(i,t,e,n,s,r){let a=-1,o=0;if(r===0)a=El(t),a!==-1&&(o=(t[a]+t[a+3])/2);else if(r===1)a=El(i),a!==-1&&(o=eT(e,n,s,a));else if(r===2){let l=Fh(i),c=1.25*s,f=e.offset||0,u=(n-f)*6,h=(n+s-f)*6;for(let d=0;d<3;d++){let p=t[d],g=(t[d+3]-p)/ns;if(s<Fp){for(let y=0;y<s;y++){let S=u+y*6,v=e[S+2*d],b=y;for(;b>0&&e[Xs[b-1]+2*d]>v;)Xs[b]=Xs[b-1],b--;Xs[b]=S}for(let y=0;y<3;y++)Ri[y]=1/0,Ri[y+3]=-1/0,Bh[y]=1/0,Bh[y+3]=-1/0;for(let y=s-1;y>=0;y--)Dp(Xs[y],e,Bh),mx.set(Bh,y*6);for(let y=0;y<s-1;y++){Dp(Xs[y],e,Ri);let S=e[Xs[y+1]+2*d];if(e[Xs[y]+2*d]===S)continue;let v=y+1,b=s-v,w=Fh(Ri)/l,x=gx(mx,v*6)/l,M=1+1.25*(w*v+x*b);M<c&&(a=d,c=M,o=S)}}else{for(let v=0;v<ns;v++){Up[v]=0;for(let b=0;b<3;b++)es[v*6+b]=1/0,es[v*6+b+3]=-1/0}for(let v=u;v<h;v+=6){let x=~~((e[v+2*d]-p)/g);x>=ns&&(x=ns-1),Up[x]++,tT(v,e,es,x*6)}let y=(ns-1)*6;for(let v=0;v<6;v++)Ba[y+v]=es[y+v];for(let v=ns-2;v>=0;v--){let b=v*6,w=b+6;for(let x=0;x<3;x++)Ba[b+x]=Math.min(es[b+x],Ba[w+x]),Ba[b+x+3]=Math.max(es[b+x+3],Ba[w+x+3])}let S=0;for(let v=0;v<ns-1;v++){let b=v*6,w=Up[v];if(w!==0)for(let E=0;E<3;E++)S===0?(Ri[E]=es[b+E],Ri[E+3]=es[b+E+3]):(Ri[E]=Math.min(Ri[E],es[b+E]),Ri[E+3]=Math.max(Ri[E+3],es[b+E+3]));S+=w;let x=0,M=0;S!==0&&(x=Fh(Ri)/l);let A=s-S;A!==0&&(M=gx(Ba,b+6)/l);let T=1+1.25*(x*S+M*A);T<c&&(a=d,c=T,o=p+g+v*g)}}}}else typeof r=="function"?{axis:a,pos:o}=r(i,t,e,n,s,e.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:a,pos:o}}function eT(i,t,e,n){let s=0,r=i.offset;for(let a=t,o=t+e;a<o;a++)s+=i[(a-r)*6+n*2];return s/e}function _x(i,t,e,n,s,r){let a=n,o=n+s-1,l=r.pos,c=r.axis*2,f=e.offset||0;for(;;){for(;a<=o&&e[(a-f)*6+c]<l;)a++;for(;a<=o&&e[(o-f)*6+c]>=l;)o--;if(a<o){for(let u=0;u<t;u++){let h=i[a*t+u];i[a*t+u]=i[o*t+u],i[o*t+u]=h}for(let u=0;u<6;u++){let h=a-f,d=o-f,p=e[h*6+u];e[h*6+u]=e[d*6+u],e[d*6+u]=p}a++,o--}else return a}}var nT=Math.pow(2,32),za=new Float32Array(6),zh=new Float32Array(6);function iT(i,t,e,n,s,r){let{maxDepth:a,verbose:o,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:f,onProgress:u,useSharedArrayBuffer:h=!1}=s,d=i.primitiveBuffer,p=i.primitiveBufferStride,_=h?SharedArrayBuffer:ArrayBuffer,m=new _(32*Math.max(1,2*Math.ceil(n)-1)),g=new Float32Array(m),y=new Uint32Array(m),S=new Uint16Array(m),v=0,b=!1;return Oh(t,e,n,za,zh),M(e,n,0),m.slice(0,v*32);function w(A){u&&u((A-r.offset)/r.count)}function x(A,T,E){let I=A*2;y[A+6]=T,S[I+14]=E,S[I+15]=65535,w(T+E)}function M(A,T,E){let I=v++,R=I*8;g.set(za,R),!b&&E>=a&&(b=!0,o&&console.warn(`BVH: Max depth of ${a} reached when generating BVH. Consider increasing maxDepth.`));let L=T>c;if(T<=l&&!L||E>=a){x(R,A,T);return}let F=xx(za,zh,t,A,T,f),H=F.axis===-1?-1:_x(d,p,t,A,T,F);if(F.axis===-1||H===A||H===A+T){if(!L){x(R,A,T);return}F.axis=Math.max(0,El(za)),H=A+Math.max(1,Math.floor(T/2))}y[R+7]=F.axis;let V=H-A;Oh(t,A,V,za,zh),M(A,V,E+1);let J=v-I;if(J>nT)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");y[R+6]=J;let q=T-V;Oh(t,H,q,za,zh),M(H,q,E+1)}}function yx(i,t){let e=i.getRootRanges(t.range),n=e[0],s=e[e.length-1],r={offset:n.offset,count:s.offset+s.count-n.offset},a=new Float32Array(6*r.count);a.offset=r.offset,i.computePrimitiveBounds(r.offset,r.count,a),i._roots=e.map(o=>iT(i,a,o.offset,o.count,t,r))}var qs=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Op=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},fe=new Op;var Ys,Va,ka=[],kh=new qs(()=>new me);function vx(i,t,e,n,s,r){Ys=kh.getPrimitive(),Va=kh.getPrimitive(),ka.push(Ys,Va),fe.setBuffer(i._roots[t]);let a=Bp(0,i.geometry,e,n,s,r);fe.clearBuffer(),kh.releasePrimitive(Ys),kh.releasePrimitive(Va),ka.pop(),ka.pop();let o=ka.length;return o>0&&(Va=ka[o-1],Ys=ka[o-2]),a}function Bp(i,t,e,n,s=null,r=0,a=0){let{float32Array:o,uint16Array:l,uint32Array:c}=fe,f=i*2;if(xe(f,l)){let h=Re(i,c),d=De(f,l);return ke(i,o,Ys),n(h,d,!1,a,r+i/8,Ys)}else{let T=function(I){let{uint16Array:R,uint32Array:L}=fe,F=I*2;for(;!xe(F,R);)I=we(I),F=I*2;return Re(I,L)},E=function(I){let{uint16Array:R,uint32Array:L}=fe,F=I*2;for(;!xe(F,R);)I=Te(I,L),F=I*2;return Re(I,L)+De(F,R)},h=we(i),d=Te(i,c),p=h,_=d,m,g,y,S;if(s&&(y=Ys,S=Va,ke(p,o,y),ke(_,o,S),m=s(y),g=s(S),g<m)){p=d,_=h;let I=m;m=g,g=I,y=S}y||(y=Ys,ke(p,o,y));let v=xe(p*2,l),b=e(y,v,m,a+1,r+p/8),w;if(b===2){let I=T(p),L=E(p)-I;w=n(I,L,!0,a+1,r+p/8,y)}else w=b&&Bp(p,t,e,n,s,r,a+1);if(w)return!0;S=Va,ke(_,o,S);let x=xe(_*2,l),M=e(S,x,g,a+1,r+_/8),A;if(M===2){let I=T(_),L=E(_)-I;A=n(I,L,!0,a+1,r+_/8,S)}else A=M&&Bp(_,t,e,n,s,r,a+1);return!!A}}var Cl=new fe.constructor,Vh=new fe.constructor,$s=new qs(()=>new me),Ha=new me,Ga=new me,kp=new me,Vp=new me,Hp=!1;function Mx(i,t,e,n){if(Hp)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Hp=!0;let s=i._roots,r=t._roots,a,o=0,l=0,c=new Ft().copy(e).invert();for(let f=0,u=s.length;f<u;f++){Cl.setBuffer(s[f]),l=0;let h=$s.getPrimitive();ke(0,Cl.float32Array,h),h.applyMatrix4(c);for(let d=0,p=r.length;d<p&&(Vh.setBuffer(r[d]),a=Pi(0,0,e,c,n,o,l,0,0,h),Vh.clearBuffer(),l+=r[d].byteLength/32,!a);d++);if($s.releasePrimitive(h),Cl.clearBuffer(),o+=s[f].byteLength/32,a)break}return Hp=!1,a}function Pi(i,t,e,n,s,r=0,a=0,o=0,l=0,c=null,f=!1){let u,h;f?(u=Vh,h=Cl):(u=Cl,h=Vh);let d=u.float32Array,p=u.uint32Array,_=u.uint16Array,m=h.float32Array,g=h.uint32Array,y=h.uint16Array,S=i*2,v=t*2,b=xe(S,_),w=xe(v,y),x=!1;if(w&&b)f?x=s(Re(t,g),De(t*2,y),Re(i,p),De(i*2,_),l,a+t/8,o,r+i/8):x=s(Re(i,p),De(i*2,_),Re(t,g),De(t*2,y),o,r+i/8,l,a+t/8);else if(w){let M=$s.getPrimitive();ke(t,m,M),M.applyMatrix4(e);let A=we(i),T=Te(i,p);ke(A,d,Ha),ke(T,d,Ga);let E=M.intersectsBox(Ha),I=M.intersectsBox(Ga);x=E&&Pi(t,A,n,e,s,a,r,l,o+1,M,!f)||I&&Pi(t,T,n,e,s,a,r,l,o+1,M,!f),$s.releasePrimitive(M)}else{let M=we(t),A=Te(t,g);ke(M,m,kp),ke(A,m,Vp);let T=c.intersectsBox(kp),E=c.intersectsBox(Vp);if(T&&E)x=Pi(i,M,e,n,s,r,a,o,l+1,c,f)||Pi(i,A,e,n,s,r,a,o,l+1,c,f);else if(T)if(b)x=Pi(i,M,e,n,s,r,a,o,l+1,c,f);else{let I=$s.getPrimitive();I.copy(kp).applyMatrix4(e);let R=we(i),L=Te(i,p);ke(R,d,Ha),ke(L,d,Ga);let F=I.intersectsBox(Ha),H=I.intersectsBox(Ga);x=F&&Pi(M,R,n,e,s,a,r,l,o+1,I,!f)||H&&Pi(M,L,n,e,s,a,r,l,o+1,I,!f),$s.releasePrimitive(I)}else if(E)if(b)x=Pi(i,A,e,n,s,r,a,o,l+1,c,f);else{let I=$s.getPrimitive();I.copy(Vp).applyMatrix4(e);let R=we(i),L=Te(i,p);ke(R,d,Ha),ke(L,d,Ga);let F=I.intersectsBox(Ha),H=I.intersectsBox(Ga);x=F&&Pi(A,R,n,e,s,a,r,l,o+1,I,!f)||H&&Pi(A,L,n,e,s,a,r,l,o+1,I,!f),$s.releasePrimitive(I)}}return x}var Hh=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,a)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=a,this.buffer=i=r._roots[a],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let a=r*2;for(;!xe(a,e);)r=we(r),a=r*2;return Re(r,t)},this.getRangeEnd=r=>{let a=r*2;for(;!xe(a,e);)r=Te(r,t),a=r*2;return Re(r,t)+De(a,e)};let s=(r,a,o)=>{let l=a*2,c=xe(l,e);if(!r(o,c,a)&&!c){let u=we(a),h=Te(a,t);s(r,u,o+1),s(r,h,o+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{s(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((a,o,l)=>{if(o){let c=l*2,f=t[l+6],u=e[c+14];return r(a,o,new Float32Array(i,l*4,6),f,u)}else{let c=Oa(l,t);return r(a,o,new Float32Array(i,l*4,6),c)}})}}};var Sx="0.10.1";var bx=new me,Wa=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=Sx);var Gh=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...Uh,...t},yx(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,s){let r=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,f=-1/0;for(let u=t,h=t+e;u<h;u++){this.writePrimitiveBounds(u,Wa,0);let[d,p,_,m,g,y]=Wa;d<r&&(r=d),m>l&&(l=m),p<a&&(a=p),g>c&&(c=g),_<o&&(o=_),y>f&&(f=y)}return n[s+0]=r,n[s+1]=a,n[s+2]=o,n[s+3]=l,n[s+4]=c,n[s+5]=f,n}computePrimitiveBounds(t,e,n){let s=n.offset||0;for(let r=t,a=t+e;r<a;r++){this.writePrimitiveBounds(r,Wa,0);let[o,l,c,f,u,h]=Wa,d=(o+f)/2,p=(l+u)/2,_=(c+h)/2,m=(f-o)/2,g=(u-l)/2,y=(h-c)/2,S=(r-s)*6;n[S+0]=d,n[S+1]=m+(Math.abs(d)+m)*Fa,n[S+2]=p,n[S+3]=g+(Math.abs(p)+g)*Fa,n[S+4]=_,n[S+5]=y+(Math.abs(_)+y)*Fa}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){let n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,s=e.length;n<s;n++)e[n]+=t}else{let n=this._roots;for(let s=0;s<n.length;s++){let r=n[s],a=new Uint32Array(r),o=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let f=8*c,u=2*f;xe(u,o)&&(a[f+6]+=t)}}}}traverse(t,e=0){Hh.setBVH(this,e),Hh.traverse(t),Hh.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let s=t[e],r=new Uint32Array(s),a=new Uint16Array(s),o=new Float32Array(s),l=s.byteLength/32;for(let c=l-1;c>=0;c--){let f=c*8,u=f*2;if(xe(u,a)){let d=Re(f,r),p=De(u,a);this.writePrimitiveRangeBounds(d,p,Wa,0),o.set(Wa,f)}else{let d=we(f),p=Te(f,r);for(let _=0;_<3;_++){let m=o[d+_],g=o[d+_+3],y=o[p+_],S=o[p+_+3];o[f+_]=m<y?m:y,o[f+_+3]=g>S?g:S}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{ke(0,new Float32Array(n),bx),t.union(bx)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:a,iterate:o}=t;if(s&&r){let u=s;s=(h,d,p,_,m)=>u(h,d,p,_,m)?!0:o(h,d,this,r,p,_,a)}else s||(r?s=(u,h,d,p)=>o(u,h,this,r,d,p,a):s=(u,h,d)=>d);let l=!1,c=0,f=this._roots;for(let u=0,h=f.length;u<h;u++){let d=f[u];if(l=vx(this,u,n,s,e,c),l)break;c+=d.byteLength/32}return l}bvhcast(t,e,n){let{intersectsRanges:s}=n;return Mx(this,t,e,s)}};function wx(){return typeof SharedArrayBuffer<"u"}function Gp(i){return i.index?i.index.count:i.attributes.position.count}function Zs(i){return Gp(i)/3}function rT(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function Tx(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=rT(e,n);i.setIndex(new Ne(s,1));for(let r=0;r<e;r++)s[r]=r}}function aT(i,t,e){let n=Gp(i)/e,s=t||i.drawRange,r=s.start/e,a=(s.start+s.count)/e,o=Math.max(0,r),l=Math.min(n,a)-o;return{offset:Math.floor(o),count:Math.floor(l)}}function oT(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Wp(i,t,e){let n=aT(i,t,e),s=oT(i,e);if(!s.length)return[n];let r=[],a=n.offset,o=n.offset+n.count,l=Gp(i)/e,c=[];for(let h of s){let{offset:d,count:p}=h,_=d,m=isFinite(p)?p:l-d,g=d+m;_<o&&g>a&&(c.push({pos:Math.max(a,_),isStart:!0}),c.push({pos:Math.min(o,g),isStart:!1}))}c.sort((h,d)=>h.pos!==d.pos?h.pos-d.pos:h.type==="end"?-1:1);let f=0,u=null;for(let h of c){let d=h.pos;f!==0&&d!==u&&r.push({offset:u,count:d-u}),f+=h.isStart?1:-1,u=d}return r}function lT(i,t){let e=i[i.length-1],n=e.offset+e.count>2**16,s=i.reduce((c,f)=>c+f.count,0),r=n?4:2,a=t?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),o=n?new Uint32Array(a):new Uint16Array(a),l=0;for(let c=0;c<i.length;c++){let{offset:f,count:u}=i[c];for(let h=0;h<u;h++)o[l+h]=f+h;l+=u}return o}var Wh=class extends Gh{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!wx())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...Uh,...e},e[Al]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let s=Wp(e,t.range,n),r=lT(s,t.useSharedArrayBuffer);this._indirectBuffer=r}else Tx(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new me))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Wp(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var ui=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,a=t.length;r<a;r++){let l=t[r][e];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,a=e.length;r<a;r++){let o=e[r],l=t.dot(o);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};ui.prototype.setFromBox=(function(){let i=new D;return function(e,n){let s=n.min,r=n.max,a=1/0,o=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let f=0;f<=1;f++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*f+r.z*(1-f);let u=e.dot(i);a=Math.min(u,a),o=Math.max(u,o)}this.min=a,this.max=o}})();var cT=(function(){let i=new D,t=new D,e=new D;return function(s,r,a){let o=s.start,l=i,c=r.start,f=t;e.subVectors(o,c),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let u=e.dot(f),h=f.dot(l),d=f.dot(f),p=e.dot(l),m=l.dot(l)*d-h*h,g,y;m!==0?g=(u*h-p*d)/m:g=0,y=(u+g*h)/d,a.x=g,a.y=y}})(),Rl=(function(){let i=new ct,t=new D,e=new D;return function(s,r,a,o){cT(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,a),r.at(c,o);return}else if(l>=0&&l<=1){c<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else if(c>=0&&c<=1){l<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else{let f;l<0?f=s.start:f=s.end;let u;c<0?u=r.start:u=r.end;let h=t,d=e;if(s.closestPointToPoint(u,!0,t),r.closestPointToPoint(f,!0,e),h.distanceToSquared(u)<=d.distanceToSquared(f)){a.copy(h),o.copy(u);return}else{a.copy(f),o.copy(d);return}}}})(),Ax=(function(){let i=new D,t=new D,e=new hn,n=new gn;return function(r,a){let{radius:o,center:l}=r,{a:c,b:f,c:u}=a;if(n.start=c,n.end=f,n.closestPointToPoint(l,!0,i).distanceTo(l)<=o||(n.start=c,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=o)||(n.start=f,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=o))return!0;let _=a.getPlane(e);if(Math.abs(_.distanceToPoint(l))<=o){let g=_.projectPoint(l,t);if(a.containsPoint(g))return!0}return!1}})();var uT=["x","y","z"],bs=1e-15,Ex=bs*bs;function _i(i){return Math.abs(i)<bs}var Mn=class extends $n{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new ui),this.points=[this.a,this.b,this.c],this.plane=new hn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new gn,this.needsUpdate=!0}intersectsSphere(t){return Ax(t,this)}update(){let t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,a=this.satBounds,o=r[0],l=a[0];this.getNormal(o),l.setFromPoints(o,s);let c=r[1],f=a[1];c.subVectors(t,e),f.setFromPoints(c,s);let u=r[2],h=a[2];u.subVectors(e,n),h.setFromPoints(u,s);let d=r[3],p=a[3];d.subVectors(n,t),p.setFromPoints(d,s);let _=c.length(),m=u.length(),g=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,_<bs?m<bs||g<bs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):m<bs?g<bs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):g<bs&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(o,t),this.needsUpdate=!1}};Mn.prototype.closestPointToSegment=(function(){let i=new D,t=new D,e=new gn;return function(s,r=null,a=null){this.needsUpdate&&this.update();let{start:o,end:l}=s,c=this.points,f,u=1/0,h=this.plane.distanceToPoint(o),d=this.plane.distanceToPoint(l);if(h*d<0&&this.plane.intersectLine(s,i)!==null&&this.containsPoint(i))return r&&r.copy(i),a&&a.copy(i),0;for(let p=0;p<3;p++){let _=(p+1)%3;e.start.copy(c[p]),e.end.copy(c[_]),Rl(e,s,i,t),f=i.distanceToSquared(t),f<u&&(u=f,r&&r.copy(i),a&&a.copy(t))}return this.closestPointToPoint(o,i),f=o.distanceToSquared(i),f<u&&(u=f,r&&r.copy(i),a&&a.copy(o)),this.closestPointToPoint(l,i),f=l.distanceToSquared(i),f<u&&(u=f,r&&r.copy(i),a&&a.copy(l)),Math.sqrt(u)}})();Mn.prototype.intersectsTriangle=(function(){let i=new Mn,t=new ui,e=new ui,n=new D,s=new D,r=new D,a=new D,o=new gn,l=new gn,c=new D,f=new ct,u=new ct;function h(S,v,b,w){let x=n;!S.isDegenerateIntoPoint&&!S.isDegenerateIntoSegment?x.copy(S.plane.normal):x.copy(v.plane.normal);let M=S.satBounds,A=S.satAxes;for(let I=1;I<4;I++){let R=M[I],L=A[I];if(t.setFromPoints(L,v.points),R.isSeparated(t)||(a.copy(x).cross(L),t.setFromPoints(a,S.points),e.setFromPoints(a,v.points),t.isSeparated(e)))return!1}let T=v.satBounds,E=v.satAxes;for(let I=1;I<4;I++){let R=T[I],L=E[I];if(t.setFromPoints(L,S.points),R.isSeparated(t)||(a.crossVectors(x,L),t.setFromPoints(a,S.points),e.setFromPoints(a,v.points),t.isSeparated(e)))return!1}return b&&(w||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),b.start.set(0,0,0),b.end.set(0,0,0)),!0}function d(S,v,b,w,x,M,A,T,E,I,R){let L=A/(A-T);I.x=w+(x-w)*L,R.start.subVectors(v,S).multiplyScalar(L).add(S),L=A/(A-E),I.y=w+(M-w)*L,R.end.subVectors(b,S).multiplyScalar(L).add(S)}function p(S,v,b,w,x,M,A,T,E,I,R){if(x>0)d(S.c,S.a,S.b,w,v,b,E,A,T,I,R);else if(M>0)d(S.b,S.a,S.c,b,v,w,T,A,E,I,R);else if(T*E>0||A!=0)d(S.a,S.b,S.c,v,b,w,A,T,E,I,R);else if(T!=0)d(S.b,S.a,S.c,b,v,w,T,A,E,I,R);else if(E!=0)d(S.c,S.a,S.b,w,v,b,E,A,T,I,R);else return!0;return!1}function _(S,v,b,w){let x=v.degenerateSegment,M=S.plane.distanceToPoint(x.start),A=S.plane.distanceToPoint(x.end);return _i(M)?_i(A)?h(S,v,b,w):(b&&(b.start.copy(x.start),b.end.copy(x.start)),S.containsPoint(x.start)):_i(A)?(b&&(b.start.copy(x.end),b.end.copy(x.end)),S.containsPoint(x.end)):S.plane.intersectLine(x,n)!=null?(b&&(b.start.copy(n),b.end.copy(n)),S.containsPoint(n)):!1}function m(S,v,b){let w=v.a;return _i(S.plane.distanceToPoint(w))&&S.containsPoint(w)?(b&&(b.start.copy(w),b.end.copy(w)),!0):!1}function g(S,v,b){let w=S.degenerateSegment,x=v.a;return w.closestPointToPoint(x,!0,n),x.distanceToSquared(n)<Ex?(b&&(b.start.copy(x),b.end.copy(x)),!0):!1}function y(S,v,b,w){if(S.isDegenerateIntoSegment)if(v.isDegenerateIntoSegment){let x=S.degenerateSegment,M=v.degenerateSegment,A=s,T=r;x.delta(A),M.delta(T);let E=n.subVectors(M.start,x.start),I=A.x*T.y-A.y*T.x;if(_i(I))return!1;let R=(E.x*T.y-E.y*T.x)/I,L=-(A.x*E.y-A.y*E.x)/I;if(R<0||R>1||L<0||L>1)return!1;let F=x.start.z+A.z*R,H=M.start.z+T.z*L;return _i(F-H)?(b&&(b.start.copy(x.start).addScaledVector(A,R),b.end.copy(x.start).addScaledVector(A,R)),!0):!1}else return v.isDegenerateIntoPoint?g(S,v,b):_(v,S,b,w);else{if(S.isDegenerateIntoPoint)return v.isDegenerateIntoPoint?v.a.distanceToSquared(S.a)<Ex?(b&&(b.start.copy(S.a),b.end.copy(S.a)),!0):!1:v.isDegenerateIntoSegment?g(v,S,b):m(v,S,b);if(v.isDegenerateIntoPoint)return m(S,v,b);if(v.isDegenerateIntoSegment)return _(S,v,b,w)}}return function(v,b=null,w=!1){this.needsUpdate&&this.update(),v.isExtendedTriangle?v.needsUpdate&&v.update():(i.copy(v),i.update(),v=i);let x=y(this,v,b,w);if(x!==void 0)return x;let M=this.plane,A=v.plane,T=A.distanceToPoint(this.a),E=A.distanceToPoint(this.b),I=A.distanceToPoint(this.c);_i(T)&&(T=0),_i(E)&&(E=0),_i(I)&&(I=0);let R=T*E,L=T*I;if(R>0&&L>0)return!1;let F=M.distanceToPoint(v.a),H=M.distanceToPoint(v.b),V=M.distanceToPoint(v.c);_i(F)&&(F=0),_i(H)&&(H=0),_i(V)&&(V=0);let J=F*H,q=F*V;if(J>0&&q>0)return!1;s.copy(M.normal),r.copy(A.normal);let tt=s.cross(r),ut=0,yt=Math.abs(tt.x),Bt=Math.abs(tt.y);Bt>yt&&(yt=Bt,ut=1),Math.abs(tt.z)>yt&&(ut=2);let ft=uT[ut],wt=this.a[ft],Ot=this.b[ft],gt=this.c[ft],kt=v.a[ft],Oe=v.b[ft],zt=v.c[ft];if(p(this,wt,Ot,gt,R,L,T,E,I,f,o))return h(this,v,b,w);if(p(v,kt,Oe,zt,J,q,F,H,V,u,l))return h(this,v,b,w);if(f.y<f.x){let ue=f.y;f.y=f.x,f.x=ue,c.copy(o.start),o.start.copy(o.end),o.end.copy(c)}if(u.y<u.x){let ue=u.y;u.y=u.x,u.x=ue,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return f.y<u.x||u.y<f.x?!1:(b&&(u.x>f.x?b.start.copy(l.start):b.start.copy(o.start),u.y<f.y?b.end.copy(l.end):b.end.copy(o.end)),!0)}})();Mn.prototype.distanceToPoint=(function(){let i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Mn.prototype.distanceToTriangle=(function(){let i=new D,t=new D,e=["a","b","c"],n=new gn,s=new gn;return function(a,o=null,l=null){let c=o||l?n:null;if(this.intersectsTriangle(a,c,!0))return(o||l)&&(o&&c.getCenter(o),l&&c.getCenter(l)),0;let f=1/0;for(let u=0;u<3;u++){let h,d=e[u],p=a[d];this.closestPointToPoint(p,i),h=p.distanceToSquared(i),h<f&&(f=h,o&&o.copy(i),l&&l.copy(p));let _=this[d];a.closestPointToPoint(_,i),h=_.distanceToSquared(i),h<f&&(f=h,o&&o.copy(_),l&&l.copy(i))}for(let u=0;u<3;u++){let h=e[u],d=e[(u+1)%3];n.set(this[h],this[d]);for(let p=0;p<3;p++){let _=e[p],m=e[(p+1)%3];s.set(a[_],a[m]),Rl(n,s,i,t);let g=i.distanceToSquared(t);g<f&&(f=g,o&&o.copy(i),l&&l.copy(t))}}return Math.sqrt(f)}})();var nn=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new Ft,this.invMatrix=new Ft,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new ui),this.alignedSatBounds=new Array(3).fill().map(()=>new ui),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};nn.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let f=0;f<=1;f++)for(let u=0;u<=1;u++){let h=1*c|2*f|4*u,d=s[h];d.x=c?n.x:e.x,d.y=f?n.y:e.y,d.z=u?n.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,a=this.satAxes,o=s[0];for(let c=0;c<3;c++){let f=a[c],u=r[c],h=1<<c,d=s[h];f.subVectors(o,d),u.setFromPoints(f,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();nn.prototype.intersectsBox=(function(){let i=new ui;return function(e){this.needsUpdate&&this.update();let n=e.min,s=e.max,r=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,o[0].isSeparated(i)||(i.min=n.y,i.max=s.y,o[1].isSeparated(i))||(i.min=n.z,i.max=s.z,o[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){let c=a[l],f=r[l];if(i.setFromBox(c,e),f.isSeparated(i))return!1}return!0}})();nn.prototype.intersectsTriangle=(function(){let i=new Mn,t=new Array(3),e=new ui,n=new ui,s=new D;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(i.copy(a),i.update(),a=i);let o=this.satBounds,l=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let h=0;h<3;h++){let d=o[h],p=l[h];if(e.setFromPoints(p,t),d.isSeparated(e))return!1}let c=a.satBounds,f=a.satAxes,u=this.points;for(let h=0;h<3;h++){let d=c[h],p=f[h];if(e.setFromPoints(p,u),d.isSeparated(e))return!1}for(let h=0;h<3;h++){let d=l[h];for(let p=0;p<4;p++){let _=f[p];if(s.crossVectors(d,_),e.setFromPoints(s,t),n.setFromPoints(s,u),e.isSeparated(n))return!1}}return!0}})();nn.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();nn.prototype.distanceToPoint=(function(){let i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();nn.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new gn),e=new Array(12).fill().map(()=>new gn),n=new D,s=new D;return function(a,o=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(l||c)&&(a.getCenter(s),this.closestPointToPoint(s,n),a.clampPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;let f=o*o,u=a.min,h=a.max,d=this.points,p=1/0;for(let m=0;m<8;m++){let g=d[m];s.copy(g).clamp(u,h);let y=g.distanceToSquared(s);if(y<p&&(p=y,l&&l.copy(g),c&&c.copy(s),y<f))return Math.sqrt(y)}let _=0;for(let m=0;m<3;m++)for(let g=0;g<=1;g++)for(let y=0;y<=1;y++){let S=(m+1)%3,v=(m+2)%3,b=g<<S|y<<v,w=1<<m|g<<S|y<<v,x=d[b],M=d[w];t[_].set(x,M);let T=i[m],E=i[S],I=i[v],R=e[_],L=R.start,F=R.end;L[T]=u[T],L[E]=g?u[E]:h[E],L[I]=y?u[I]:h[I],F[T]=h[T],F[E]=g?u[E]:h[E],F[I]=y?u[I]:h[I],_++}for(let m=0;m<=1;m++)for(let g=0;g<=1;g++)for(let y=0;y<=1;y++){s.x=m?h.x:u.x,s.y=g?h.y:u.y,s.z=y?h.z:u.z,this.closestPointToPoint(s,n);let S=s.distanceToSquared(n);if(S<p&&(p=S,l&&l.copy(n),c&&c.copy(s),S<f))return Math.sqrt(S)}for(let m=0;m<12;m++){let g=t[m];for(let y=0;y<12;y++){let S=e[y];Rl(g,S,n,s);let v=n.distanceToSquared(s);if(v<p&&(p=v,l&&l.copy(n),c&&c.copy(s),v<f))return Math.sqrt(v)}}return Math.sqrt(p)}})();var Xp=class extends qs{constructor(){super(()=>new Mn)}},Hn=new Xp;var Pl=new D,qp=new D;function Cx(i,t,e={},n=0,s=1/0){let r=n*n,a=s*s,o=1/0,l=null;if(i.shapecast({boundsTraverseOrder:f=>(Pl.copy(t).clamp(f.min,f.max),Pl.distanceToSquared(t)),intersectsBounds:(f,u,h)=>h<o&&h<a,intersectsTriangle:(f,u)=>{f.closestPointToPoint(t,Pl);let h=t.distanceToSquared(Pl);return h<o&&(qp.copy(Pl),o=h,l=u),h<r}}),o===1/0)return null;let c=Math.sqrt(o);return e.point?e.point.copy(qp):e.point=qp.clone(),e.distance=c,e.faceIndex=l,e}var Xh=parseInt("188")>=169,hT=parseInt("188")<=161,Ar=new D,Er=new D,Cr=new D,qh=new ct,Yh=new ct,$h=new ct,Rx=new D,Px=new D,Ix=new D,Il=new D;function fT(i,t,e,n,s,r,a,o){let l;if(r===xn?l=i.intersectTriangle(n,e,t,!0,s):l=i.intersectTriangle(t,e,n,r!==ze,s),l===null)return null;let c=i.origin.distanceTo(s);return c<a||c>o?null:{distance:c,point:s.clone()}}function Lx(i,t,e,n,s,r,a,o,l,c,f){Ar.fromBufferAttribute(t,r),Er.fromBufferAttribute(t,a),Cr.fromBufferAttribute(t,o);let u=fT(i,Ar,Er,Cr,Il,l,c,f);if(u){if(n){qh.fromBufferAttribute(n,r),Yh.fromBufferAttribute(n,a),$h.fromBufferAttribute(n,o),u.uv=new ct;let d=$n.getInterpolation(Il,Ar,Er,Cr,qh,Yh,$h,u.uv);Xh||(u.uv=d)}if(s){qh.fromBufferAttribute(s,r),Yh.fromBufferAttribute(s,a),$h.fromBufferAttribute(s,o),u.uv1=new ct;let d=$n.getInterpolation(Il,Ar,Er,Cr,qh,Yh,$h,u.uv1);Xh||(u.uv1=d),hT&&(u.uv2=u.uv1)}if(e){Rx.fromBufferAttribute(e,r),Px.fromBufferAttribute(e,a),Ix.fromBufferAttribute(e,o),u.normal=new D;let d=$n.getInterpolation(Il,Ar,Er,Cr,Rx,Px,Ix,u.normal);u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1),Xh||(u.normal=d)}let h={a:r,b:a,c:o,normal:new D,materialIndex:0};if($n.getNormal(Ar,Er,Cr,h.normal),u.face=h,u.faceIndex=r,Xh){let d=new D;$n.getBarycoord(Il,Ar,Er,Cr,d),u.barycoord=d}}return u}function Nx(i){return i&&i.isMaterial?i.side:i}function Xa(i,t,e,n,s,r,a){let o=n*3,l=o+0,c=o+1,f=o+2,{index:u,groups:h}=i;i.index&&(l=u.getX(l),c=u.getX(c),f=u.getX(f));let{position:d,normal:p,uv:_,uv1:m}=i.attributes;if(Array.isArray(t)){let g=n*3;for(let y=0,S=h.length;y<S;y++){let{start:v,count:b,materialIndex:w}=h[y];if(g>=v&&g<v+b){let x=Nx(t[w]),M=Lx(e,d,p,_,m,l,c,f,x,r,a);if(M)if(M.faceIndex=n,M.face.materialIndex=w,s)s.push(M);else return M}}}else{let g=Nx(t),y=Lx(e,d,p,_,m,l,c,f,g,r,a);if(y)if(y.faceIndex=n,y.face.materialIndex=0,s)s.push(y);else return y}return null}function Ze(i,t,e,n){let s=i.a,r=i.b,a=i.c,o=t,l=t+1,c=t+2;e&&(o=e.getX(o),l=e.getX(l),c=e.getX(c)),s.x=n.getX(o),s.y=n.getY(o),s.z=n.getZ(o),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),a.x=n.getX(c),a.y=n.getY(c),a.z=n.getZ(c)}function Dx(i,t,e,n,s,r,a,o){let{geometry:l,_indirectBuffer:c}=i;for(let f=n,u=n+s;f<u;f++)Xa(l,t,e,f,r,a,o)}function Ux(i,t,e,n,s,r,a){let{geometry:o,_indirectBuffer:l}=i,c=1/0,f=null;for(let u=n,h=n+s;u<h;u++){let d;d=Xa(o,t,e,u,null,r,a),d&&d.distance<c&&(f=d,c=d.distance)}return f}function Fx(i,t,e,n,s,r,a){let{geometry:o}=e,{index:l}=o,c=o.attributes.position;for(let f=i,u=t+i;f<u;f++){let h;if(h=f,Ze(a,h*3,l,c),a.needsUpdate=!0,n(a,h,s,r))return!0}return!1}function Ox(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,a,o,l,c=0,f=i._roots;for(let h=0,d=f.length;h<d;h++)r=f[h],a=new Uint32Array(r),o=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(h,d,p=!1){let _=h*2;if(xe(_,o)){let m=Re(h,a),g=De(_,o),y=1/0,S=1/0,v=1/0,b=-1/0,w=-1/0,x=-1/0;for(let M=3*m,A=3*(m+g);M<A;M++){let T=n[M],E=s.getX(T),I=s.getY(T),R=s.getZ(T);E<y&&(y=E),E>b&&(b=E),I<S&&(S=I),I>w&&(w=I),R<v&&(v=R),R>x&&(x=R)}return l[h+0]!==y||l[h+1]!==S||l[h+2]!==v||l[h+3]!==b||l[h+4]!==w||l[h+5]!==x?(l[h+0]=y,l[h+1]=S,l[h+2]=v,l[h+3]=b,l[h+4]=w,l[h+5]=x,!0):!1}else{let m=we(h),g=Te(h,a),y=p,S=!1,v=!1;if(t){if(!y){let T=m/8+d/32,E=g/8+d/32;S=t.has(T),v=t.has(E),y=!S&&!v}}else S=!0,v=!0;let b=y||S,w=y||v,x=!1;b&&(x=u(m,d,y));let M=!1;w&&(M=u(g,d,y));let A=x||M;if(A)for(let T=0;T<3;T++){let E=m+T,I=g+T,R=l[E],L=l[E+3],F=l[I],H=l[I+3];l[h+T]=R<F?R:F,l[h+T+3]=L>H?L:H}return A}}}function Pn(i,t,e,n,s){let r,a,o,l,c,f,u=1/e.direction.x,h=1/e.direction.y,d=1/e.direction.z,p=e.origin.x,_=e.origin.y,m=e.origin.z,g=t[i],y=t[i+3],S=t[i+1],v=t[i+3+1],b=t[i+2],w=t[i+3+2];return u>=0?(r=(g-p)*u,a=(y-p)*u):(r=(y-p)*u,a=(g-p)*u),h>=0?(o=(S-_)*h,l=(v-_)*h):(o=(v-_)*h,l=(S-_)*h),r>l||o>a||((o>r||isNaN(r))&&(r=o),(l<a||isNaN(a))&&(a=l),d>=0?(c=(b-m)*d,f=(w-m)*d):(c=(w-m)*d,f=(b-m)*d),r>f||c>a)?!1:((c>r||r!==r)&&(r=c),(f<a||a!==a)&&(a=f),r<=s&&a>=n)}function Bx(i,t,e,n,s,r,a,o){let{geometry:l,_indirectBuffer:c}=i;for(let f=n,u=n+s;f<u;f++){let h=c?c[f]:f;Xa(l,t,e,h,r,a,o)}}function zx(i,t,e,n,s,r,a){let{geometry:o,_indirectBuffer:l}=i,c=1/0,f=null;for(let u=n,h=n+s;u<h;u++){let d;d=Xa(o,t,e,l?l[u]:u,null,r,a),d&&d.distance<c&&(f=d,c=d.distance)}return f}function kx(i,t,e,n,s,r,a){let{geometry:o}=e,{index:l}=o,c=o.attributes.position;for(let f=i,u=t+i;f<u;f++){let h;if(h=e.resolveTriangleIndex(f),Ze(a,h*3,l,c),a.needsUpdate=!0,n(a,h,s,r))return!0}return!1}function Vx(i,t,e,n,s,r,a){fe.setBuffer(i._roots[t]),Pn(0,fe.float32Array,n,r,a)&&Yp(0,i,e,n,s,r,a),fe.clearBuffer()}function Yp(i,t,e,n,s,r,a){let{float32Array:o,uint16Array:l,uint32Array:c}=fe,f=i*2;if(xe(f,l)){let h=Re(i,c),d=De(f,l);Dx(t,e,n,h,d,s,r,a)}else{let h=we(i);Pn(h,o,n,r,a)&&Yp(h,t,e,n,s,r,a);let d=Te(i,c);Pn(d,o,n,r,a)&&Yp(d,t,e,n,s,r,a)}}var dT=["x","y","z"];function Hx(i,t,e,n,s,r){fe.setBuffer(i._roots[t]);let a=null;return Pn(0,fe.float32Array,n,s,r)&&(a=$p(0,i,e,n,s,r)),fe.clearBuffer(),a}function $p(i,t,e,n,s,r){let{float32Array:a,uint16Array:o,uint32Array:l}=fe,c=i*2;if(xe(c,o)){let u=Re(i,l),h=De(c,o);return Ux(t,e,n,u,h,s,r)}else{let u=Oa(i,l),h=dT[u],p=n.direction[h]>=0,_,m;p?(_=we(i),m=Te(i,l)):(_=Te(i,l),m=we(i));let y=Pn(_,a,n,s,r)?$p(_,t,e,n,s,r):null;if(y){let b=y.point[h];if(p?b<=a[m+u]:b>=a[m+u+3])return y}let v=Pn(m,a,n,s,r)?$p(m,t,e,n,s,r):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}var Zh=new me,qa=new Mn,Ya=new Mn,Ll=new Ft,Gx=new nn,Jh=new nn;function Wx(i,t,e,n){fe.setBuffer(i._roots[t]);let s=Zp(0,i,e,n);return fe.clearBuffer(),s}function Zp(i,t,e,n,s=null){let{float32Array:r,uint16Array:a,uint32Array:o}=fe,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Gx.set(e.boundingBox.min,e.boundingBox.max,n),s=Gx),xe(l,a)){let f=t.geometry,u=f.index,h=f.attributes.position,d=e.index,p=e.attributes.position,_=Re(i,o),m=De(l,a);if(Ll.copy(n).invert(),e.boundsTree)return ke(i,r,Jh),Jh.matrix.copy(Ll),Jh.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>Jh.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let S=_*3,v=(m+_)*3;S<v;S+=3)if(Ze(Ya,S,u,h),Ya.needsUpdate=!0,y.intersectsTriangle(Ya))return!0;return!1}});{let g=Zs(e);for(let y=_*3,S=(m+_)*3;y<S;y+=3){Ze(qa,y,u,h),qa.a.applyMatrix4(Ll),qa.b.applyMatrix4(Ll),qa.c.applyMatrix4(Ll),qa.needsUpdate=!0;for(let v=0,b=g*3;v<b;v+=3)if(Ze(Ya,v,d,p),Ya.needsUpdate=!0,qa.intersectsTriangle(Ya))return!0}}}else{let f=we(i),u=Te(i,o);return ke(f,r,Zh),!!(s.intersectsBox(Zh)&&Zp(f,t,e,n,s)||(ke(u,r,Zh),s.intersectsBox(Zh)&&Zp(u,t,e,n,s)))}}var Kh=new Ft,Jp=new nn,Nl=new nn,pT=new D,mT=new D,gT=new D,xT=new D;function Xx(i,t,e,n={},s={},r=0,a=1/0){t.boundingBox||t.computeBoundingBox(),Jp.set(t.boundingBox.min,t.boundingBox.max,e),Jp.needsUpdate=!0;let o=i.geometry,l=o.attributes.position,c=o.index,f=t.attributes.position,u=t.index,h=Hn.getPrimitive(),d=Hn.getPrimitive(),p=pT,_=mT,m=null,g=null;s&&(m=gT,g=xT);let y=1/0,S=null,v=null;return Kh.copy(e).invert(),Nl.matrix.copy(Kh),i.shapecast({boundsTraverseOrder:b=>Jp.distanceToBox(b),intersectsBounds:(b,w,x)=>x<y&&x<a?(w&&(Nl.min.copy(b.min),Nl.max.copy(b.max),Nl.needsUpdate=!0),!0):!1,intersectsRange:(b,w)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:M=>Nl.distanceToBox(M),intersectsBounds:(M,A,T)=>T<y&&T<a,intersectsRange:(M,A)=>{for(let T=M,E=M+A;T<E;T++){Ze(d,3*T,u,f),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let I=b,R=b+w;I<R;I++){Ze(h,3*I,c,l),h.needsUpdate=!0;let L=h.distanceToTriangle(d,p,m);if(L<y&&(_.copy(p),g&&g.copy(m),y=L,S=I,v=T),L<r)return!0}}}});{let x=Zs(t);for(let M=0,A=x;M<A;M++){Ze(d,3*M,u,f),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let T=b,E=b+w;T<E;T++){Ze(h,3*T,c,l),h.needsUpdate=!0;let I=h.distanceToTriangle(d,p,m);if(I<y&&(_.copy(p),g&&g.copy(m),y=I,S=T,v=M),I<r)return!0}}}}}),Hn.releasePrimitive(h),Hn.releasePrimitive(d),y===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=y,n.faceIndex=S,s&&(s.point?s.point.copy(g):s.point=g.clone(),s.point.applyMatrix4(Kh),_.applyMatrix4(Kh),s.distance=_.sub(s.point).length(),s.faceIndex=v),n)}function qx(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,a,o,l,c=0,f=i._roots;for(let h=0,d=f.length;h<d;h++)r=f[h],a=new Uint32Array(r),o=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(h,d,p=!1){let _=h*2;if(xe(_,o)){let m=Re(h,a),g=De(_,o),y=1/0,S=1/0,v=1/0,b=-1/0,w=-1/0,x=-1/0;for(let M=m,A=m+g;M<A;M++){let T=3*i.resolveTriangleIndex(M);for(let E=0;E<3;E++){let I=T+E;I=n?n[I]:I;let R=s.getX(I),L=s.getY(I),F=s.getZ(I);R<y&&(y=R),R>b&&(b=R),L<S&&(S=L),L>w&&(w=L),F<v&&(v=F),F>x&&(x=F)}}return l[h+0]!==y||l[h+1]!==S||l[h+2]!==v||l[h+3]!==b||l[h+4]!==w||l[h+5]!==x?(l[h+0]=y,l[h+1]=S,l[h+2]=v,l[h+3]=b,l[h+4]=w,l[h+5]=x,!0):!1}else{let m=we(h),g=Te(h,a),y=p,S=!1,v=!1;if(t){if(!y){let T=m/8+d/32,E=g/8+d/32;S=t.has(T),v=t.has(E),y=!S&&!v}}else S=!0,v=!0;let b=y||S,w=y||v,x=!1;b&&(x=u(m,d,y));let M=!1;w&&(M=u(g,d,y));let A=x||M;if(A)for(let T=0;T<3;T++){let E=m+T,I=g+T,R=l[E],L=l[E+3],F=l[I],H=l[I+3];l[h+T]=R<F?R:F,l[h+T+3]=L>H?L:H}return A}}}function Yx(i,t,e,n,s,r,a){fe.setBuffer(i._roots[t]),Pn(0,fe.float32Array,n,r,a)&&Kp(0,i,e,n,s,r,a),fe.clearBuffer()}function Kp(i,t,e,n,s,r,a){let{float32Array:o,uint16Array:l,uint32Array:c}=fe,f=i*2;if(xe(f,l)){let h=Re(i,c),d=De(f,l);Bx(t,e,n,h,d,s,r,a)}else{let h=we(i);Pn(h,o,n,r,a)&&Kp(h,t,e,n,s,r,a);let d=Te(i,c);Pn(d,o,n,r,a)&&Kp(d,t,e,n,s,r,a)}}var _T=["x","y","z"];function $x(i,t,e,n,s,r){fe.setBuffer(i._roots[t]);let a=null;return Pn(0,fe.float32Array,n,s,r)&&(a=jp(0,i,e,n,s,r)),fe.clearBuffer(),a}function jp(i,t,e,n,s,r){let{float32Array:a,uint16Array:o,uint32Array:l}=fe,c=i*2;if(xe(c,o)){let u=Re(i,l),h=De(c,o);return zx(t,e,n,u,h,s,r)}else{let u=Oa(i,l),h=_T[u],p=n.direction[h]>=0,_,m;p?(_=we(i),m=Te(i,l)):(_=Te(i,l),m=we(i));let y=Pn(_,a,n,s,r)?jp(_,t,e,n,s,r):null;if(y){let b=y.point[h];if(p?b<=a[m+u]:b>=a[m+u+3])return y}let v=Pn(m,a,n,s,r)?jp(m,t,e,n,s,r):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}var jh=new me,$a=new Mn,Za=new Mn,Dl=new Ft,Zx=new nn,Qh=new nn;function Jx(i,t,e,n){fe.setBuffer(i._roots[t]);let s=Qp(0,i,e,n);return fe.clearBuffer(),s}function Qp(i,t,e,n,s=null){let{float32Array:r,uint16Array:a,uint32Array:o}=fe,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Zx.set(e.boundingBox.min,e.boundingBox.max,n),s=Zx),xe(l,a)){let f=t.geometry,u=f.index,h=f.attributes.position,d=e.index,p=e.attributes.position,_=Re(i,o),m=De(l,a);if(Dl.copy(n).invert(),e.boundsTree)return ke(i,r,Qh),Qh.matrix.copy(Dl),Qh.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>Qh.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let S=_,v=m+_;S<v;S++)if(Ze(Za,3*t.resolveTriangleIndex(S),u,h),Za.needsUpdate=!0,y.intersectsTriangle(Za))return!0;return!1}});{let g=Zs(e);for(let y=_,S=m+_;y<S;y++){let v=t.resolveTriangleIndex(y);Ze($a,3*v,u,h),$a.a.applyMatrix4(Dl),$a.b.applyMatrix4(Dl),$a.c.applyMatrix4(Dl),$a.needsUpdate=!0;for(let b=0,w=g*3;b<w;b+=3)if(Ze(Za,b,d,p),Za.needsUpdate=!0,$a.intersectsTriangle(Za))return!0}}}else{let f=we(i),u=Te(i,o);return ke(f,r,jh),!!(s.intersectsBox(jh)&&Qp(f,t,e,n,s)||(ke(u,r,jh),s.intersectsBox(jh)&&Qp(u,t,e,n,s)))}}var tf=new Ft,tm=new nn,Ul=new nn,yT=new D,vT=new D,MT=new D,ST=new D;function Kx(i,t,e,n={},s={},r=0,a=1/0){t.boundingBox||t.computeBoundingBox(),tm.set(t.boundingBox.min,t.boundingBox.max,e),tm.needsUpdate=!0;let o=i.geometry,l=o.attributes.position,c=o.index,f=t.attributes.position,u=t.index,h=Hn.getPrimitive(),d=Hn.getPrimitive(),p=yT,_=vT,m=null,g=null;s&&(m=MT,g=ST);let y=1/0,S=null,v=null;return tf.copy(e).invert(),Ul.matrix.copy(tf),i.shapecast({boundsTraverseOrder:b=>tm.distanceToBox(b),intersectsBounds:(b,w,x)=>x<y&&x<a?(w&&(Ul.min.copy(b.min),Ul.max.copy(b.max),Ul.needsUpdate=!0),!0):!1,intersectsRange:(b,w)=>{if(t.boundsTree){let x=t.boundsTree;return x.shapecast({boundsTraverseOrder:M=>Ul.distanceToBox(M),intersectsBounds:(M,A,T)=>T<y&&T<a,intersectsRange:(M,A)=>{for(let T=M,E=M+A;T<E;T++){let I=x.resolveTriangleIndex(T);Ze(d,3*I,u,f),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let R=b,L=b+w;R<L;R++){let F=i.resolveTriangleIndex(R);Ze(h,3*F,c,l),h.needsUpdate=!0;let H=h.distanceToTriangle(d,p,m);if(H<y&&(_.copy(p),g&&g.copy(m),y=H,S=R,v=T),H<r)return!0}}}})}else{let x=Zs(t);for(let M=0,A=x;M<A;M++){Ze(d,3*M,u,f),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let T=b,E=b+w;T<E;T++){let I=i.resolveTriangleIndex(T);Ze(h,3*I,c,l),h.needsUpdate=!0;let R=h.distanceToTriangle(d,p,m);if(R<y&&(_.copy(p),g&&g.copy(m),y=R,S=T,v=M),R<r)return!0}}}}}),Hn.releasePrimitive(h),Hn.releasePrimitive(d),y===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=y,n.faceIndex=S,s&&(s.point?s.point.copy(g):s.point=g.clone(),s.point.applyMatrix4(tf),_.applyMatrix4(tf),s.distance=_.sub(s.point).length(),s.faceIndex=v),n)}function em(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}var ef=new nn,nf=new gs,jx=new D,Qx=new Ft,t_=new D,nm=["getX","getY","getZ"],sf=class i extends Wh{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,s=t._roots,r=t._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(o.roots=s.map(l=>l.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=r?r.slice():null):(o.roots=s,o.index=a?a.array:null,o.indirectBuffer=r),o}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:a}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let o=new i(e,{...n,[Al]:!0});if(o._roots=r,o._indirectBuffer=a||null,n.setIndex){let c=e.getIndex();if(c===null){let f=new Ne(t.index,1,!1);e.setIndex(f)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return o;function l(c){for(let f=0;f<c.length;f++){let u=c[f],h=new Uint32Array(u),d=new Uint16Array(u);for(let p=0,_=u.byteLength/32;p<_;p++){let m=8*p,g=2*m;xe(g,d)||(h[m+6]=h[m+6]/8-p)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let s=this.geometry,r=this._indirectBuffer,a=s.attributes.position,o=s.index?s.index.array:null,c=(r?r[t]:t)*3,f=c+0,u=c+1,h=c+2;o&&(f=o[f],u=o[u],h=o[h]);for(let d=0;d<3;d++){let p=a[nm[d]](f),_=a[nm[d]](u),m=a[nm[d]](h),g=p;_<g&&(g=_),m<g&&(g=m);let y=p;_>y&&(y=_),m>y&&(y=m),e[n+d]=g,e[n+d+3]=y}return e}computePrimitiveBounds(t,e,n){let s=this.geometry,r=this._indirectBuffer,a=s.attributes.position,o=s.index?s.index.array:null,l=a.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=a.array,f=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let h=["getX","getY","getZ"],d=n.offset;for(let p=t,_=t+e;p<_;p++){let g=(r?r[p]:p)*3,y=(p-d)*6,S=g+0,v=g+1,b=g+2;o&&(S=o[S],v=o[v],b=o[b]),l||(S=S*u+f,v=v*u+f,b=b*u+f);for(let w=0;w<3;w++){let x,M,A;l?(x=a[h[w]](S),M=a[h[w]](v),A=a[h[w]](b)):(x=c[S+w],M=c[v+w],A=c[b+w]);let T=x;M<T&&(T=M),A<T&&(T=A);let E=x;M>E&&(E=M),A>E&&(E=A);let I=(E-T)/2,R=w*2;n[y+R+0]=T+I,n[y+R+1]=I+(Math.abs(T)+I)*Fa}}return n}raycastObject3D(t,e,n=[]){let{material:s}=t;if(s===void 0)return;Qx.copy(t.matrixWorld).invert(),nf.copy(e.ray).applyMatrix4(Qx),t_.setFromMatrixScale(t.matrixWorld),jx.copy(nf.direction).multiply(t_);let r=jx.length(),a=e.near/r,o=e.far/r;if(e.firstHitOnly===!0){let l=this.raycastFirst(nf,s,a,o);l=em(l,t,e),l&&n.push(l)}else{let l=this.raycast(nf,s,a,o);for(let c=0,f=l.length;c<f;c++){let u=em(l[c],t,e);u&&n.push(u)}}return n}refit(t=null){return(this.indirect?qx:Ox)(this,t)}raycast(t,e=Ci,n=0,s=1/0){let r=this._roots,a=[],o=this.indirect?Yx:Vx;for(let l=0,c=r.length;l<c;l++)o(this,l,e,t,a,n,s);return a}raycastFirst(t,e=Ci,n=0,s=1/0){let r=this._roots,a=null,o=this.indirect?$x:Hx;for(let l=0,c=r.length;l<c;l++){let f=o(this,l,e,t,n,s);f!=null&&(a==null||f.distance<a.distance)&&(a=f)}return a}intersectsGeometry(t,e){let n=!1,s=this._roots,r=this.indirect?Jx:Wx;for(let a=0,o=s.length;a<o&&(n=r(this,a,t,e),!n);a++);return n}shapecast(t){let e=Hn.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?kx:Fx});return Hn.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n,a=Hn.getPrimitive(),o=this.geometry.index,l=this.geometry.attributes.position,c=Hn.getPrimitive(),f=t.geometry.index,u=t.geometry.attributes.position;if(r){if(!(t instanceof i))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let h=(d,p,_,m,g,y,S,v)=>{for(let b=_,w=_+m;b<w;b++){let x=t.resolveTriangleIndex(b);Ze(c,x*3,f,u),c.a.applyMatrix4(e),c.b.applyMatrix4(e),c.c.applyMatrix4(e),c.needsUpdate=!0;for(let M=d,A=d+p;M<A;M++){let T=this.resolveTriangleIndex(M);if(Ze(a,T*3,o,l),a.needsUpdate=!0,r(a,c,T,x,g,y,S,v))return!0}}return!1};if(s){let d=s;s=function(p,_,m,g,y,S,v,b){return d(p,_,m,g,y,S,v,b)?!0:h(p,_,m,g,y,S,v,b)}}else s=h}return super.bvhcast(t,e,{intersectsRanges:s})}intersectsBox(t,e){return ef.set(t.min,t.max,e),ef.needsUpdate=!0,this.shapecast({intersectsBounds:n=>ef.intersectsBox(n),intersectsTriangle:n=>ef.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,a=1/0){return(this.indirect?Kx:Xx)(this,t,e,n,s,r,a)}closestPointToPoint(t,e={},n=0,s=1/0){return Cx(this,t,e,n,s)}};var qP=parseInt("188")>=166,Ja={Mesh:ie.prototype.raycast,Line:Os.prototype.raycast,LineSegments:_a.prototype.raycast,LineLoop:ya.prototype.raycast,Points:va.prototype.raycast,BatchedMesh:Vo.prototype.raycast},Sn=new ie,rf=[];function e_(i,t){if(this.isBatchedMesh)bT.call(this,i,t);else{let{geometry:e}=this;if(e.boundsTree)e.boundsTree.raycastObject3D(this,i,t);else{let n;if(this instanceof ie)n=Ja.Mesh;else if(this instanceof _a)n=Ja.LineSegments;else if(this instanceof ya)n=Ja.LineLoop;else if(this instanceof Os)n=Ja.Line;else if(this instanceof va)n=Ja.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,i,t)}}}function bT(i,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,r=this.matrixWorld;Sn.material=this.material,Sn.geometry=this.geometry;let a=Sn.geometry.boundsTree,o=Sn.geometry.drawRange;Sn.geometry.boundingSphere===null&&(Sn.geometry.boundingSphere=new ln);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let f=n[l].geometryIndex;if(Sn.geometry.boundsTree=e[f],this.getMatrixAt(l,Sn.matrixWorld).premultiply(r),!Sn.geometry.boundsTree){this.getBoundingBoxAt(f,Sn.geometry.boundingBox),this.getBoundingSphereAt(f,Sn.geometry.boundingSphere);let u=s[f];Sn.geometry.setDrawRange(u.start,u.count)}Sn.raycast(i,rf);for(let u=0,h=rf.length;u<h;u++){let d=rf[u];d.object=this,d.batchId=l,t.push(d)}rf.length=0}Sn.geometry.boundsTree=a,Sn.geometry.drawRange=o,Sn.material=null,Sn.geometry=null}else Ja.BatchedMesh.call(this,i,t)}var wT={area:0,text:1,arrow:2,scatter:3,pin:4},n_=i=>i.stand?4:i.kind==="shape"?0:wT[i.kind];function af(i){let t=i.filter(e=>Number.isFinite(e.z)).sort((e,n)=>e.z-n.z);for(let e of i)if(!Number.isFinite(e.z)){let n=t.length;for(;n&&n_(t[n-1])>n_(e);)n--;t.splice(n,0,e)}return t.forEach((e,n)=>{e.z=n}),t}function i_(i,t,e,n){let s=af(i),r=s.indexOf(t),a=s.length-1;if(e==="front")return r<a?a:null;if(e==="back")return r>0?0:null;let o=e==="up"?1:-1;for(let l=r+o;l>=0&&l<=a;l+=o)if(n(t,s[l]))return l;return null}function s_(i,t,e){let n=af(i);n.splice(n.indexOf(t),1),n.splice(e,0,t),n.forEach((s,r)=>{s.z=r})}var Fl=i=>i.alias?"":i.key,lf=i=>{let t={};for(let e in i||{})t[e]=new Set(i[e]);return t};function Ii(i){if(i.lines)return i.lines;let t=0;for(let s of i.parts)s.e0=t,t+=s.edges.length/6;let e=new Float32Array(t*6),n=new Uint32Array(t);return i.parts.forEach((s,r)=>{let a=s.edges.length;for(let o=0;o<a;o++)e[s.e0*6+o]=s.edges[o];n.fill(r,s.e0,s.e0+a/6)}),i.lines={n:t,pos:e,part:n,id:s=>{let r=i.parts[n[s]];return r.edgeIds[s-r.e0]}}}function r_(i,t,e,n){let s=Ii(i),r={};for(let o of e){let l=Fl(i.parts[s.part[o]]);(r[l]=r[l]||[]).push(s.id(o))}let a={...t};for(let o in r){let l=new Set(a[o]);for(let c of r[o])n?l.add(c):l.delete(c);l.size?a[o]=[...l]:delete a[o]}return a}var Ka=(i,t)=>(i=Math.imul(i^t,2654435761),i^i>>>15),of=(i,t,e=0)=>{let n=Math.round(i[t]*1e3),s=Math.round(i[t+1]*1e3),r=Math.round(i[t+2]*1e3);return(Ka(Ka(Ka(e+17,n),s),r)>>>6)*67108864+(Ka(Ka(Ka(e+9176,r),n),s)>>>6)},im=(i,t,e)=>of(i,t*6,e)+of(i,t*6+3,e),a_=(i,t)=>{let e=i[t*6+3]-i[t*6],n=i[t*6+4]-i[t*6+1],s=i[t*6+5]-i[t*6+2],r=Math.hypot(e,n,s)||1e-9;return[e/r,n/r,s/r,r]};function o_(i){let t=16;for(;t<i*2;)t*=2;let e=new Float64Array(t),n=new Int32Array(t).fill(-1),s=0,r=a=>{let o=a%4294967291&t-1;for(;n[o]>=0&&e[o]!==a;)o=o+1&t-1;return o};return{get:a=>n[r(a)],add:a=>{let o=r(a);return n[o]<0&&(e[o]=a,n[o]=s++),n[o]}}}function TT(i){if(i.end)return i;let t=i.n*2,e=o_(t);i.end=new Int32Array(t),i.head=new Int32Array(t).fill(-1),i.next=new Int32Array(t);for(let n=0;n<t;n++){let s=e.add(of(i.pos,n*3,i.part[n>>1]));i.end[n]=s,i.next[n]=i.head[s],i.head[s]=n}return i}function sm(i,t,e=()=>!0){let n=TT(i).pos,s=[t],r=new Set(s);for(let a of[0,1]){let o=t,l=a;for(;;){let c=-1,f=-2,u=0,h=o*6,d=l?1:-1,p=(n[h+3]-n[h])*d,_=(n[h+4]-n[h+1])*d,m=(n[h+5]-n[h+2])*d,g=Math.sqrt(p*p+_*_+m*m)||1e-9;for(let y=i.head[i.end[o*2+l]];y>=0;y=i.next[y]){let S=y>>1;if(S===o||!e(S))continue;u++;let v=S*6,b=y&1?-1:1,w=(n[v+3]-n[v])*b,x=(n[v+4]-n[v+1])*b,M=(n[v+5]-n[v+2])*b,A=(p*w+_*x+m*M)/(g*(Math.sqrt(w*w+x*x+M*M)||1e-9));A>f&&(f=A,c=y)}if(c<0||f<(u===1?.855:.9999)||r.has(c>>1))break;o=c>>1,l=c&1?0:1,r.add(o),s.push(o)}}return s}function rm(i,t,e){let n=new Set(t);for(let s of t.slice(0,60)){let r=i.pos,a=s*6,o=a_(r,s);for(let l of e){if(n.has(l))continue;let c=!0;for(let f of[l*6,l*6+3]){let u=r[f]-r[a],h=r[f+1]-r[a+1],d=r[f+2]-r[a+2],p=u*o[0]+h*o[1]+d*o[2];if(p<-.002||p>o[3]+.002||Math.hypot(u-p*o[0],h-p*o[1],d-p*o[2])>.002){c=!1;break}}c&&n.add(l)}}return[...n]}function l_(i,t,e){let n=new Set(t.map(r=>im(i.pos,r))),s=new Set(t);for(let r of e)n.has(im(i.pos,r))&&s.add(r);return[...s]}function c_(i){let t=Ii(i);if(t.kind)return t;let e=t.n,n=i.pos,s=o_(e),r=new Int32Array(e),a=new Int32Array(e).fill(-1),o=new Uint8Array(e),l=new Float32Array(e*3),c=new Uint8Array(e);for(let _=0;_<e;_++)r[_]=s.add(im(t.pos,_,t.part[_]));let f=new Int32Array(e).fill(-1),u=[0,0,0];for(let _=0;_<i.tris;_++){let m=_*9,g=i.triFace[_],y=i.faces[g],S=!1,v,b,w;for(let x=0;x<3;x++)u[x]=of(n,m+x*3,y.part);for(let x=0;x<3;x++){let M=s.get(u[x]+u[(x+1)%3]);if(!(M<0||f[M]===g||a[M]===g)){if(f[M]=g,!S){S=!0;let A=n[m+3]-n[m],T=n[m+4]-n[m+1],E=n[m+5]-n[m+2],I=n[m+6]-n[m],R=n[m+7]-n[m+1],L=n[m+8]-n[m+2];v=T*L-E*R,b=E*I-A*L,w=A*R-T*I;let F=Math.sqrt(v*v+b*b+w*w)||1e-9;v/=F,b/=F,w/=F}o[M]?o[M]===1&&(c[M]=+(i.faces[a[M]].color===y.color&&Math.abs(l[M*3]*v+l[M*3+1]*b+l[M*3+2]*w)>.99999)):(a[M]=g,l[M*3]=v,l[M*3+1]=b,l[M*3+2]=w),o[M]<3&&o[M]++}}}let h=new Uint8Array(e),d=new Float32Array(e),p=new Uint8Array(e);for(let _=0;_<e;_++){let m=r[_];h[_]=o[m]?o[m]===2&&c[m]?2:0:1}for(let _=0;_<e;_++)if(!p[_]){let m=sm(t,_),g=0;for(let y of m)g+=a_(t.pos,y)[3];for(let y of m)p[y]||(p[y]=1,d[y]=g)}return t.kind=h,t.len=d,t}var cf=i=>i.alias?i.alias:i.key.split("/").reduce((t,e)=>(t.push(t.length?t[t.length-1]+"/"+e:e),t),[]);function am(i){if(i.tree)return i.tree;let t=new Map;return i.parts.forEach((e,n)=>{for(let s of e.alias?[e.key]:cf(e)){let r=t.get(s);r||t.set(s,r={parts:[],y0:1/0,y1:-1/0}),r.parts.push(n),r.y0=Math.min(r.y0,e.y0),r.y1=Math.max(r.y1,e.y1)}}),i.tree=t}var u_=i=>i&&i.k>0&&i.k!==1,om=i=>Object.keys(i).filter(t=>u_(i[t])).sort().map(t=>t+"="+i[t].k).join("|");function Rr(i,t){if(!om(t))return i.parts.map(()=>[1,0]);let e=am(i);return i.parts.map(n=>{let s=1,r=0;if(n.y1<n.y0)return[s,r];for(let a of n.alias?[n.key]:cf(n).reverse())if(u_(t[a])){let o=t[a].k,l=e.get(a).y0;s*=o,r=r*o+l*(1-o)}return[s,r]})}function uf(i,t){let e=i.pos.slice(),n=[...i.min],s=[...i.max];n[1]=1/0,s[1]=-1/0;for(let a=0;a<i.tris;a++){let[o,l]=t[i.faces[i.triFace[a]].part];for(let c=a*9+1;c<a*9+9;c+=3){let f=e[c]=e[c]*o+l;f<n[1]&&(n[1]=f),f>s[1]&&(s[1]=f)}}let r=i.parts.map((a,o)=>{let[l,c]=t[o];return l===1&&!c?a:{...a,y0:a.y0*l+c,y1:a.y1*l+c,edges:a.edges.map((f,u)=>u%3===1?f*l+c:f)}});return{...i,pos:e,parts:r,min:n,max:s,tree:null,lines:null,frames:null}}function Ol(i,t,e){let n=Rr(i,t),s=1/0,r=-1/0,a=1/0,o=-1/0;for(let l of e.parts){let c=i.parts[l],[f,u]=n[l];c.y1<c.y0||(s=Math.min(s,c.y0),r=Math.max(r,c.y1),a=Math.min(a,c.y0*f+u),o=Math.max(o,c.y1*f+u))}return{built:Math.max(0,r-s),now:Math.max(0,o-a)}}function lm(i,t,e,n){let{built:s,now:r}=Ol(i,t,e);if(s<.05)return;let a=t[e.k]&&t[e.k].k||1,o=Math.round(a*n/r*1e5)/1e5,l={...t[e.k],k:o};Math.abs(o-1)<1e-4&&delete l.k,Object.keys(l).length?t[e.k]=l:delete t[e.k]}var cm={arrow:"\u05D7\u05E6\u05D9\u05DD",area:"\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05E0\u05D9\u05DD",shape:"\u05E6\u05D5\u05E8\u05D5\u05EA",tree:"\u05E2\u05E6\u05D9\u05DD",man:"\u05D0\u05E0\u05E9\u05D9\u05DD",pin:"\u05D0\u05D9\u05D9\u05E7\u05D5\u05E0\u05D9\u05DD",text:"\u05D8\u05E7\u05E1\u05D8\u05D9\u05DD"},h_="m:",hf=i=>"d:"+(i.kind==="scatter"?i.what:i.kind),Kn=(i,t)=>!!(i.off||t&&t[hf(i)]);function ja(i,t={}){let e=i.layers.map(s=>!!t["m:"+s]),n=!!t[h_];return(s,r=-1)=>r<0&&!s.layers.length?n:r>=0&&e[r]||s.layers.some(a=>e[a])}function f_(i){let t=new Set,e=(n,s)=>{s>=0&&t.add(s),n.layers.forEach(r=>t.add(r)),s<0&&!n.layers.length&&t.add(-1)};return i.faces.forEach(n=>e(i.parts[n.part],n.layer)),i.parts.forEach(n=>{n.edgeLayers&&n.edgeLayers.forEach(s=>e(n,s))}),[...i.layers.map((n,s)=>[s,"m:"+n,n]),[-1,h_,"\u05DC\u05DC\u05D0 \u05E9\u05DB\u05D1\u05D4"]].filter(n=>t.has(n[0])).map(n=>n.slice(1))}var ws=(i,t,e)=>new D(i,t,e);function m_(i){let t=[0];for(let s=1;s<i.length;s++)t.push(t[s-1]+i[s].distanceTo(i[s-1]));let e=t[t.length-1],n=s=>{let r=1;for(;r<i.length-1&&t[r]<=s*e;)r++;return r};return{getLength:()=>e,getPointAt:s=>{let r=n(s);return i[r-1].clone().lerp(i[r],(s*e-t[r-1])/(t[r]-t[r-1]))},getTangentAt:s=>{let r=n(s);return i[r].clone().sub(i[r-1]).normalize()}}}var Ks=(i,t)=>i.straight||(i.pts[t][3]?i.pts[t][3]===1:i.kind==="area");function hm(i,t,e,n){let s=i.length,r=[];return i.forEach((a,o)=>{if(t[o]||!e||s<3||!n&&(!o||o===s-1))return r.push(a);let l=i[(o+s-1)%s],c=i[(o+1)%s],f=Math.min(a.distanceTo(l),a.distanceTo(c))/2*e;if(f<.001)return r.push(a);let u=a.clone().addScaledVector(l.clone().sub(a).normalize(),f),h=a.clone().addScaledVector(c.clone().sub(a).normalize(),f);for(let d=0;d<=16;d++){let p=d/16;r.push(u.clone().multiplyScalar((1-p)*(1-p)).addScaledVector(a,2*p*(1-p)).addScaledVector(h,p*p))}}),r.filter((a,o)=>!o||a.distanceTo(r[o-1])>.001)}function Qa({pts:i,w:t,heads:e,from:n,to:s,flat:r,lift:a,grow:o=0}){if(i.length<2)return null;let l=m_(i),c=l.getLength(),f=Math.min(t*1.25,c*.3),u=f*1.75,h=e===2?u:0,d=e?c-u:c,p=t/2+o,_=[],m=[],g=[],y=[],S=new Zt,v=ws(0,1,0),b=R=>{if(r)return r.clone();let L=R.clone().cross(v).setY(0);return L.lengthSq()<1e-8?ws(1,0,0):L.normalize()},w=(R,L,F,H)=>{let V=Ml.clamp(R/c,0,1),J=l.getTangentAt(V),q=l.getPointAt(V).addScaledVector(J,R-V*c);q.y+=a,H=H||b(J),S.lerpColors(n,s,Math.min(1,(e===2?Math.abs(V-.5)*2:V)*1.2));for(let tt of[-1,1])_.push(q.x+H.x*L*tt,q.y+H.y*L*tt,q.z+H.z*L*tt),m.push(S.r,S.g,S.b),g.push((R-h)/t,tt*L/t,F?1:0)},x=R=>{let L=_.length/3;R.forEach(F=>w(...F));for(let F=1;F<R.length;F++){let H=L+F*2;y.push(H-2,H-1,H,H-1,H+1,H)}},M=[],A=[],T=0;for(let R=1;R<i.length-1;R++){if(T+=i[R].distanceTo(i[R-1]),T<=h||T>=d)continue;let L=b(i[R].clone().sub(i[R-1]).normalize()),F=b(i[R+1].clone().sub(i[R]).normalize()),H=L.clone().add(F),V=Math.sqrt(Math.max(0,(1+L.dot(F))/2));if(V<.3){M.push([T-.001,p,!1,L],[T+.001,p,!1,F]),A.push([T,p]);continue}M.push([T,p,!1,H.normalize().multiplyScalar(1/V)]),A.push([T,p*Math.sqrt(1-V*V)/V])}let E=R=>A.every(([L,F])=>Math.abs(R-L)>F+.001);for(let R=0;R<=40;R++){let L=h+(d-h)*R/40;(!R||R===40||E(L))&&M.push([L,p,!1])}o&&(e||M.push([c+o,p,!1]),e!==2&&M.push([-o,p,!1])),x(M.sort((R,L)=>R[0]-L[0])),e&&x([[d-o,f+o*1.9,!0],[c+o*2,.001,!0]]),e===2&&x([[-o*2,.001,!0],[h+o,f+o*1.9,!0]]);let I=new Ce;return I.setAttribute("position",new Qt(_,3)),I.setAttribute("color",new Qt(m,3)),I.setAttribute("ds",new Qt(g,3)),I.setIndex(y),I}var AT=i=>{let t=2166136261;for(let e of i)t=Math.imul(t^e.charCodeAt(0),16777619);return()=>(t=Math.imul(t^t>>>15,2246822507)+2654435769|0,(t>>>0)/4294967296)};function g_(i,t){let e=AT(i.seed||i.id),n=i.what==="tree",s=[],r=t.length>1?m_(t.filter((u,h)=>!h||u.distanceTo(t[h-1])>.001)):null,a=r?r.getLength():0,o=a?Math.min(1500,Math.max(1,Math.round(a/i.gap))):0;for(let u=0;u<=o;u++){let h=o?r.getPointAt(u/o):t[0].clone(),d=o?i.gap:0;n?(h.x+=(e()-.5)*d*.15,h.z+=(e()-.5)*d*.15):(h.x+=(e()-.5)*d*1.6,h.z+=(e()-.5)*d*1.6),s.push(new Ft().compose(h,new pi().setFromAxisAngle(ws(0,1,0),e()*6.28),ws(1,1,1).multiplyScalar(i.h*(n?.8+e()*.4:.93+e()*.14))))}let l=(u,h,d,p)=>new Qo(p,2).translate(u,h,d),c=(u,h,d,p,_,m)=>new _r(d,p,_,7).rotateX(m*3).translate(u,h,0);return(n?[[new _r(.022,.026,.5,8).translate(0,.25,0),!1],[new el(.29,22,16).translate(0,.71,0),!0]]:[[c(-.055,.24,.032,.024,.48,.05),!0],[c(.055,.24,.032,.024,.48,-.05),!0],[new _r(.1,.068,.37,10).scale(1,1,.62).translate(0,.645,0),!0],[l(0,.845,0,.082).scale(1,1,.62).translate(0,-.03,0),!0],[l(0,.93,0,.062),!0],[c(-.118,.64,.026,.02,.36,-.06),!0],[c(.118,.64,.026,.02,.36,.06),!0]]).map(([u,h])=>{let d=new zo(u,new ai({color:h?i.color:"#5d524a"}),s.length);return s.forEach((p,_)=>d.setMatrixAt(_,p)),d.castShadow=d.receiveShadow=!0,d})}function fm(i,t,[e,n,s],r,a){let o=document.createElement("canvas"),l=o.getContext("2d"),c=160,f=`600 ${c}px "Segoe UI",Arial,sans-serif`;l.font=f,o.width=Math.min(8e3,Math.ceil(l.measureText(i.text).width)+40),o.height=c*1.4,l.font=f,l.textAlign="center",l.textBaseline="middle",l.direction=/[\u0590-\u06ff]/.test(i.text)?"rtl":"ltr",l.fillStyle="#fff",l.fillText(i.text,o.width/2,o.height/2,o.width);let u=new xr(o),h=r*1.4,d=h*o.width/o.height,p=[];u.anisotropy=8;let _=(m,g)=>{let y=new ie(m,g);y.matrixAutoUpdate=!1,y.matrix.makeBasis(e,n,s).setPosition(t),y.matrixWorld.copy(y.matrix),y.receiveShadow=!0,p.push(y)};if(i.plate){let m=d/2+h*.1,g=h/2,y=h*.16,S=new ba;S.moveTo(y-m,-g),S.lineTo(m-y,-g),S.quadraticCurveTo(m,-g,m,y-g),S.lineTo(m,g-y),S.quadraticCurveTo(m,g,m-y,g),S.lineTo(y-m,g),S.quadraticCurveTo(-m,g,-m,g-y),S.lineTo(-m,y-g),S.quadraticCurveTo(-m,-g,y-m,-g),_(new tl(S,6),new a({color:i.bg,transparent:!0,depthWrite:!1}))}return _(new xi(d,h),new a({map:u,color:i.color,transparent:!0,depthWrite:!1})),p}var is=(i,t,e,n)=>{i.beginPath(),i.arc(t,e,n,0,7),i.fill()},Bl=(i,t)=>i.fill(new Path2D(t),"evenodd"),ff=(i,t,e)=>{i.lineWidth=e,i.lineJoin="round",i.stroke(new Path2D(t))},d_=(i,t)=>{let e=62,n=()=>(i.font=`700 ${e}px "Segoe UI",Arial,sans-serif`,i.measureText(t)),s=n();s.width>78&&(e*=78/s.width,s=n()),i.textAlign="center",i.textBaseline="alphabetic",i.fillText(t,0,(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2)},df={},dm=i=>Promise.all((i||[]).filter(t=>!df[t.id]).map(t=>new Promise(e=>{let n=new Image;n.onload=()=>{df[t.id]={i:n,tint:t.tint},e()},n.onerror=e,n.src=t.src})));async function x_(i){let t=await new Promise((d,p)=>{let _=new FileReader;_.onload=()=>d(_.result),_.onerror=p,_.readAsDataURL(i)}),e=await new Promise((d,p)=>{let _=new Image;_.onload=()=>d(_),_.onerror=p,_.src=t}),n=160,s=document.createElement("canvas"),r=s.getContext("2d"),a=e.naturalWidth||n,o=e.naturalHeight||n,l=n/Math.max(a,o);s.width=s.height=n,r.drawImage(e,(n-a*l)/2,(n-o*l)/2,a*l,o*l);let c=r.getImageData((n-a*l)/2,(n-o*l)/2,Math.max(1,Math.floor(a*l)),Math.max(1,Math.floor(o*l))).data,f=0,u=[255,255,255],h=[0,0,0];for(let d=0;d<c.length;d+=4)if(c[d+3]<30)f++;else if(c[d+3]>200)for(let p=0;p<3;p++)u[p]=Math.min(u[p],c[d+p]),h[p]=Math.max(h[p],c[d+p]);return{name:i.name.replace(/\.[^.]*$/,"").slice(0,40),src:s.toDataURL("image/png"),tint:f>c.length/4*.05&&h.every((d,p)=>d-u[p]<40)}}function ET(i,{i:t,tint:e},n){if(!e){i.beginPath(),i.arc(0,0,53,0,7),i.clip(),i.drawImage(t,-53,-53,106,106);return}let s=document.createElement("canvas"),r=s.getContext("2d");s.width=s.height=160,r.drawImage(t,0,0),r.globalCompositeOperation="source-in",r.fillStyle=n,r.fillRect(0,0,160,160),i.drawImage(s,-36,-36,72,72)}var Js={person:["\u05D0\u05D3\u05DD",i=>{is(i,0,-24,9),is(i,0,-3,10),i.fillRect(-10,-3,20,17),i.fillRect(-8,8,7,26),i.fillRect(1,8,7,26)}],car:["\u05E8\u05DB\u05D1",i=>{i.beginPath(),[[-31,12],[-31,-1],[-20,-4],[-11,-17],[12,-17],[21,-4],[31,0],[31,12]].forEach((t,e)=>e?i.lineTo(...t):i.moveTo(...t)),i.fill(),is(i,-17,13,7.5),is(i,17,13,7.5)}],tree:["\u05E2\u05E5",i=>{is(i,0,-16,14),is(i,-12,-3,12),is(i,12,-3,12),i.fillRect(-3,2,6,28)}],sun:["\u05E9\u05DE\u05E9",i=>{is(i,0,0,13);for(let t=0;t<8;t++){let e=t*Math.PI/4;i.beginPath(),i.moveTo(20*Math.cos(e),20*Math.sin(e)),i.lineTo(29*Math.cos(e),29*Math.sin(e)),i.stroke()}}],wind:["\u05E8\u05D5\u05D7",i=>{for(let[t,e,n]of[[-9,12,9],[3,20,9]])i.beginPath(),i.moveTo(-28,t),i.lineTo(e,t),i.arc(e,t-n,n,Math.PI/2,-Math.PI*.8,!0),i.stroke();i.beginPath(),i.moveTo(-28,15),i.lineTo(8,15),i.arc(8,23,8,-Math.PI/2,Math.PI*.7),i.stroke()}],entry:["\u05DB\u05E0\u05D9\u05E1\u05D4",i=>{i.beginPath(),[[-22,-13],[0,20],[22,-13]].forEach((t,e)=>e?i.lineTo(...t):i.moveTo(...t)),i.closePath(),i.fill()}],bus:["\u05D0\u05D5\u05D8\u05D5\u05D1\u05D5\u05E1",i=>{Bl(i,"M-27-19H27a4 4 0 0 1 4 4V13H-31V-15a4 4 0 0 1 4-4zM-25-13V-1H-11V-13zM-7-13V-1H7V-13zM11-13V-1H25V-13z"),is(i,-17,14,6.5),is(i,17,14,6.5)}],train:["\u05E8\u05DB\u05D1\u05EA",i=>{Bl(i,"M-11-29H11a9 9 0 0 1 9 9V9a9 9 0 0 1-9 9H-11a9 9 0 0 1-9-9V-20a9 9 0 0 1 9-9zM-13-20V-4H13V-20zM-14 7a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0zM7 7a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0z"),ff(i,"M-9 20L-17 30M9 20L17 30M-13 25H13",4)}],bike:["\u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD",i=>ff(i,"M-30 9a11 11 0 1 0 22 0a11 11 0 1 0-22 0zM8 9a11 11 0 1 0 22 0a11 11 0 1 0-22 0zM-19 9L-9-9H12L0 9H-19M-11-15L0 9M19 9L10-18H18M-16-16H-6",4)],moto:["\u05D0\u05D5\u05E4\u05E0\u05D5\u05E2",i=>{ff(i,"M-29 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0zM11 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0zM20 12L8-19H0",5),Bl(i,"M-30-7H-9L-3-12H11L15 0L5 12H-8L-15 1H-26z")}],leaf:["\u05E2\u05DC\u05D4",i=>{Bl(i,"M-17 19C-32-10-6-27 27-27C28 6 10 28-12 20L9-7z"),ff(i,"M-13 18L-23 29",5)}],building:["\u05D1\u05E0\u05D9\u05D9\u05DF",i=>Bl(i,"M-18-29H18V28H5V15H-5V28H-18zM-11-22V-15H-4V-22zM4-22V-15H11V-22zM-11-10V-3H-4V-10zM4-10V-3H11V-10zM-11 2V9H-4V2zM4 2V9H11V2z")],star:["\u05DB\u05D5\u05DB\u05D1",i=>{i.beginPath();for(let t=0;t<10;t++){let e=t*Math.PI/5-Math.PI/2,n=t%2?13:32;i.lineTo(n*Math.cos(e),2+n*Math.sin(e))}i.closePath(),i.fill()}],money:["\u05DB\u05E1\u05E3",i=>d_(i,"\u20AA")],letter:["\u05D0\u05D5\u05EA",(i,t)=>d_(i,t.letter||"\u05D0")]},um=i=>{let t=parseInt(i.slice(1),16);return(t>>16)*.3+(t>>8&255)*.59+(t&255)*.11>170};function pf(i,t){let e=i.fill||(t?i.color:"#ffffff"),n=i.line||(t?"#ffffff":i.color),s=[!i.noFill&&e,!i.noLine&&n,i.color,"#1f2a33"].find(r=>r&&!um(r));return{fill:e,line:n,sign:i.noFill||um(e)?!i.noLine&&!um(n)?n:s:"#ffffff",stem:s}}function mf(i,t,{fill:e,line:n,sign:s,letter:r}){i.save(),i.translate(i.canvas.width/2,i.canvas.height/2),i.scale(i.canvas.width/128,i.canvas.width/128),i.beginPath(),i.arc(0,0,57,0,7),e&&(i.fillStyle=e,i.fill()),n&&(i.lineWidth=4,i.strokeStyle=n,i.stroke()),i.fillStyle=i.strokeStyle=s,i.lineWidth=5,i.lineCap="round",Js[t]?Js[t][1](i,{letter:r}):df[t]&&ET(i,df[t],s),i.restore()}var p_=(i,t=0)=>Array.from({length:i},(e,n)=>[Math.cos(t+n*2*Math.PI/i)/2,Math.sin(t+n*2*Math.PI/i)/2]),gf={rect:["\u05DE\u05DC\u05D1\u05DF",[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]],circle:["\u05E2\u05D9\u05D2\u05D5\u05DC",p_(72)],tri:["\u05DE\u05E9\u05D5\u05DC\u05E9",[[-.5,-.433],[.5,-.433],[0,.433]]],hex:["\u05DE\u05E9\u05D5\u05E9\u05D4",p_(6)],half:["\u05D7\u05E6\u05D9 \u05E2\u05D9\u05D2\u05D5\u05DC",Array.from({length:37},(i,t)=>[Math.cos(t*Math.PI/36)/2,Math.sin(t*Math.PI/36)/2-.2])],cross:["\u05E4\u05DC\u05D5\u05E1",[[-.17,-.5],[.17,-.5],[.17,-.17],[.5,-.17],[.5,.17],[.17,.17],[.17,.5],[-.17,.5],[-.17,.17],[-.5,.17],[-.5,-.17],[-.17,-.17]]]};function __(i){if(i.y>.98||i.lengthSq()<.5)return[ws(1,0,0),ws(0,0,-1),ws(0,1,0)];let t=Math.abs(i.y)>.98?ws(0,0,1):ws(0,1,0).addScaledVector(i,-i.y).normalize();return[t.clone().cross(i),t,i]}function pm(i,t,[e,n,s]){let r=(i.rot||0)*Math.PI/180,a=Math.cos(r),o=Math.sin(r),l=gf[i.shape][1].map(([p,_])=>(p*=i.w,_*=i.d,[p*a-_*o,p*o+_*a])),c=p=>{let _=l[p%l.length];return t.clone().addScaledVector(e,_[0]).addScaledVector(n,_[1])},f=[],u=[],h=[];for(let p of Xi.triangulateShape(l.map(_=>new ct(..._)),[]))for(let _ of p)f.push(...c(_).toArray()),u.push(s.x,s.y,s.z);l.forEach((p,_)=>h.push(...c(_).toArray(),...c(_+1).toArray()));let d=new Ce;return d.setAttribute("position",new Qt(f,3)),d.setAttribute("normal",new Qt(u,3)),{body:d,lines:h,low:-Math.min(...l.map(p=>p[1]))}}var re=(i,t,e)=>new D(i,t,e),jn=i=>new Zt(i),ss=jn("#ffffff"),CT=`varying vec2 v;uniform sampler2D dep,nor;uniform mat4 P,Pi;uniform float radius,seed,rows;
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
  gl_FragColor=vec4(o/8.*keep,0.,0.,1.);}`,RT=`uniform sampler2D dep,nor,cut;uniform mat4 P,Pi;uniform vec2 res;uniform float r,seed,wob,cell,cuts;uniform vec3 color;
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
}`,zl=(i,t)=>{let e=1,n=0;for(;i;)e/=t,n+=e*(i%t),i=Math.floor(i/t);return n},PT=192,xf=class{constructor(t){this.cv=t,this.gl=new Eh({canvas:t,preserveDrawingBuffer:!0}),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=vr,this.scene=new $i,this.scene.background=ss.clone(),this.sun=new al(16777215,1),this.sun.castShadow=!0;let e=this.gl.capabilities.maxTextureSize>=8192?4096:2048;this.sun.shadow.mapSize.set(e,e),this.amb=new ol(16777215,1),this.scene.add(this.sun,this.sun.target,this.amb),this.base=new On,this.marks=new On,this.scene.add(this.base,this.marks),this.ray=new cl,this.n=0,this.samples=this.max=+new URLSearchParams(location.search).get("n")||PT;let n="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";this.blend=new sn({depthTest:!1,vertexShader:n,uniforms:{a:{value:null},b:{value:null},k:{value:1}},fragmentShader:"varying vec2 v;uniform sampler2D a,b;uniform float k;void main(){gl_FragColor=mix(texture2D(a,v),texture2D(b,v),k);}"}),this.out=new sn({depthTest:!1,vertexShader:n,uniforms:{a:{value:null},fade:{value:1}},fragmentShader:`varying vec2 v;uniform sampler2D a;uniform float fade;void main(){float s=1.42-1.12*fade,f=fade>0.?smoothstep(s,s+.18+.24*fade,length((v-.5)*2.)):0.;gl_FragColor=vec4(mix(min(texture2D(a,v).rgb,1.),vec3(1.),f),1.);
#include <colorspace_fragment>
}`}),this.solid=new $i,this.aoU={aoMap:{value:null},aoRes:{value:new ct(1,1)},aoK:{value:0}},this.solidU={solidMap:{value:null},solidRes:this.aoU.aoRes},this.aoMat=new sn({depthTest:!1,vertexShader:n,fragmentShader:CT,uniforms:{dep:{value:null},nor:{value:null},P:{value:null},Pi:{value:null},radius:{value:1},seed:{value:0},rows:{value:1}}}),this.quad=new Dh(this.blend),this.acc=[]}dispose(t){t.traverse(e=>{e.isInstancedMesh&&e.dispose(),!e.isSprite&&e.geometry&&e.geometry.dispose(),e.material&&(e.material.map&&e.material.map.dispose(),e.material.dispose())}),t.clear()}flat(t){let e=t.onBeforeCompile,n=t.customProgramCacheKey();return Object.assign(t,{transparent:!0,depthTest:!1,depthWrite:!1}),t.onBeforeCompile=s=>{e.call(t,s),Object.assign(s.uniforms,this.solidU),s.fragmentShader=`uniform sampler2D solidMap;uniform vec2 solidRes;
`+s.fragmentShader.replace("void main() {",`void main() {
if(gl_FragCoord.z>texture2D(solidMap,gl_FragCoord.xy/solidRes).r)discard;`)},t.customProgramCacheKey=()=>"flat"+n,t}textured(t){t.vertexShader=`attribute vec2 aU;attribute vec2 aT;attribute vec3 aF;varying vec2 vU;varying vec2 vT;varying vec3 vF;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vU=aU;vT=aT;vF=aF;`),t.fragmentShader=`varying vec2 vU;varying vec2 vT;varying vec3 vF;
`+fo+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(vT.x>-.5)diffuseColor.rgb=mix(diffuseColor.rgb,vF,pattern(floor(vT.x+.5),vU/vT.y));`)}patternPics(t,e,n){let s=n.length,r=48,a=new en(r*s,r,{depthBuffer:!1}),o=new Uint8Array(r*s*r*4),l=u=>{let h=parseInt(u.slice(1),16);return new D((h>>16)/255,(h>>8&255)/255,(h&255)/255)};this.sampler||(this.sampler=new sn({uniforms:{n:{value:1},fg:{value:null},bg:{value:null}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform float n;uniform vec3 fg,bg;"+fo+"void main(){float id=floor(u.x*n),m=0.;vec2 p=vec2(fract(u.x*n),u.y)*3.2;for(int i=0;i<16;i++)m+=pattern(id,p+vec2(mod(float(i),4.),floor(float(i)/4.))/4.*3.2/48.+.02);gl_FragColor=vec4(mix(bg,fg,m/16.),1.);}"}));let c=this.sampler.uniforms;c.n.value=Object.keys(Ls).length,c.fg.value=l(t),c.bg.value=l(e),this.quad.material=this.sampler;let f=this.gl.getRenderTarget();this.gl.setRenderTarget(a),this.quad.render(this.gl),this.gl.readRenderTargetPixels(a,0,0,r*s,r,o),this.gl.setRenderTarget(f),a.dispose(),n.forEach((u,h)=>{u.width=u.height=r;let d=u.getContext("2d"),p=d.createImageData(r,r);for(let _=0;_<r;_++)p.data.set(o.subarray((_*r*s+h*r)*4,(_*r*s+h*r+r)*4),(r-1-_)*r*4);d.putImageData(p,0,0)})}shaded(t,e,n=""){return t.onBeforeCompile=s=>{Object.assign(s.uniforms,this.aoU),s.fragmentShader=`uniform sampler2D aoMap;uniform vec2 aoRes;uniform float aoK;
`+s.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
{float o=aoK*texture2D(aoMap,gl_FragCoord.xy/aoRes).r;gl_FragColor.rgb*=exp(-o*vec3(2.1,2.2,2.25));}`),e&&e(s)},t.customProgramCacheKey=()=>"ao"+(n||!!e),t}setModel(t){this.m0=this.m=t,this.posed="",this.setPick(),this.diag0=this.diag}setPick(){let t=this.m,e=new Ce;e.setAttribute("position",new Ne(t.pos,3)),this.pick=null,t.tris&&(e.boundsTree=new sf(e),this.pick=new ie(e,new gi({side:ze})),this.pick.raycast=e_),this.diag=t.tris?Math.hypot(t.max[0]-t.min[0],t.max[1]-t.min[1],t.max[2]-t.min[2]):100}pose(t){let e=om(t);e!==this.posed&&(this.posed=e,this.m=e?uf(this.m0,Rr(this.m0,t)):this.m0,this.setPick())}setCamera(t){this.camData=t;let e=.0254,n=this.m.origin,s=u=>re(u[0]*e-n[0],u[2]*e-n[2],-(u[1]*e-n[1])),r=s(t.eye),a=s(t.target),o=re(t.up[0],t.up[2],-t.up[1]),l=t.w/t.h,c=a.clone().sub(r).normalize(),f=this.m0.tris?re(...[0,1,2].map(u=>(this.m0.min[u]+this.m0.max[u])/2)):re(0,0,0);if(t.persp){let u=r.distanceTo(f)+this.diag0*2+10;this.cam=new Fn(t.fov,l,Math.max(.1,u/2e4),u),this.cam.position.copy(r);let h=this.m.tris?Math.max(1,f.clone().sub(r).dot(c)):r.distanceTo(a);this.unit=2*Math.tan(t.fov*Math.PI/360)*h/100,this.focus=r.clone().addScaledVector(c,h)}else{let u=t.height*e/2,h=this.diag0*1.5+10,d=r.clone().addScaledVector(c,f.clone().sub(r).dot(c)-h);this.cam=new _s(-u*l,u*l,u,-u,.01,h*2),this.cam.position.copy(d),this.unit=2*u/100,this.focus=d.clone().addScaledVector(c,h)}this.cam.up.copy(o),this.cam.lookAt(this.cam.position.clone().add(c)),this.cam.updateMatrixWorld(),this.cam.updateProjectionMatrix(),this.dir=c,this.reset()}resize(t,e,n){this.W=Math.max(2,Math.round(t)),this.H=Math.max(2,Math.round(e)),this.gl.setPixelRatio(n),this.gl.setSize(this.W,this.H,!1);let s=this.gl.getDrawingBufferSize(new ct),r={type:li};[this.rt,this.pre,this.cutRT,this.ao,...this.acc].forEach(a=>a&&a.dispose()),this.pre=new en(s.x,s.y,{...r,minFilter:Me,magFilter:Me,depthTexture:new Ei(s.x,s.y,Jn)}),this.solidU.solidMap.value=this.pre.depthTexture,this.cutRT=new en(s.x,s.y,{minFilter:Me,magFilter:Me,depthTexture:this.pre.depthTexture}),this.ao=new en(s.x,s.y,{minFilter:Me,magFilter:Me,depthBuffer:!1}),this.aoU.aoMap.value=this.ao.texture,this.aoU.aoRes.value.copy(s),this.rt=new en(s.x,s.y,r),this.acc=[0,1].map(()=>new en(s.x,s.y,{...r,depthBuffer:!1})),this.reset()}reset(){this.n=0}look(t,e,n){let s=this.m.parts[t],r={},a=o=>{let l=n[o];l&&(r={...r,...l})};return s.alias?s.alias.forEach(a):s.key.split("/").reduce((o,l)=>{let c=o?o+"/"+l:l;return a(c),c},""),e!==null&&a(to(s,this.m.faces[e])),r}faceInfo(t,e,n=this.used){let s=this.m,r=t.style,a=Object.fromEntries(t.fillTypes.map(c=>[c.id,c])),o=ja(s,e.hide),l=jn(r.base);return s.faces.map((c,f)=>{let u=this.look(c.part,f,e.paint),h=Gf(u.t,a),d=o(s.parts[c.part],c.layer)?"h":u.m||"";return d!=="h"&&u.t&&n.add(u.t),{mode:d,top:h?jn(h.color):r.materials&&c.color>=0?new Zt(c.color):l,grad:h&&h.grad,tex:h&&h.tex}})}buildBase(t){this.pose(t.schemes[t.cur].paint);let{m:e}=this,n=t.style,s=t.schemes[t.cur].paint,r=ja(e,t.schemes[t.cur].hide);this.used=new Set,this.dispose(this.base),this.solid.children.forEach(M=>M.material.dispose()),this.solid.clear(),this.shift=[],this.cutScene&&this.dispose(this.cutScene),this.cutScene=null;let a=Ii(e),o=lf(t.cut),l=[];this.seen=[],this.seenCut=[];let c=jn(n.base),f=this.faceInfo(t,t.schemes[t.cur]);this.info=f;let u=[0,0];for(let M=0;M<e.tris;M++){let A=f[e.triFace[M]].mode;A!=="h"&&u[A==="x"?1:0]++}let h=f.some(M=>M.tex&&M.mode!=="h"),d=h&&hc(e),p=[0,0],_=new Map,m=M=>{let A=_.get(M);return A||_.set(M,A=jn(M)),A},g=u.map(M=>({p:new Float32Array(M*9),c:new Float32Array(M*9),n:new Float32Array(M*9),i:0,...h?{u:new Float32Array(M*6),t:new Float32Array(M*6).fill(-1),f:new Float32Array(M*9)}:{}})),y=re(),S=re(),v=re(),b=c.clone().lerp(ss,.3),w=new Zt;for(let M=0;M<e.tris;M++){let A=e.faces[e.triFace[M]],T=f[e.triFace[M]];if(T.mode==="h")continue;let E=g[T.mode==="x"?1:0],I=e.parts[A.part],R=M*9;y.fromArray(e.pos,R),S.fromArray(e.pos,R+3).sub(y),v.fromArray(e.pos,R+6).sub(y),S.cross(v).normalize();for(let L=0;L<3;L++){for(let F=0;F<3;F++)E.p[E.i+F]=e.pos[R+L*3+F];if(S.toArray(E.n,E.i),T.tex){let F=E.i/3*2;fc(d,A.part,M,e.pos[R+L*3],e.pos[R+L*3+1],e.pos[R+L*3+2],I.y0,p),E.u[F]=p[0],E.u[F+1]=p[1],E.t[F]=ho(T.tex.p),E.t[F+1]=T.tex.s,m(T.tex.fg).toArray(E.f,E.i)}w.copy(T.top),T.grad&&I.y1-I.y0>.3&&w.lerpColors(b,T.top,(e.pos[R+L*3+1]-I.y0)/(I.y1-I.y0)),w.toArray(E.c,E.i),E.i+=3}}g.forEach((M,A)=>{if(!M.i)return;let T=new Ce;T.setAttribute("position",new Ne(M.p,3)),T.setAttribute("color",new Ne(M.c,3)),T.setAttribute("normal",new Ne(M.n,3)),h&&(T.setAttribute("aU",new Ne(M.u,2)),T.setAttribute("aT",new Ne(M.t,2)),T.setAttribute("aF",new Ne(M.f,3)));let E=new ie(T,new ai({vertexColors:!0,side:ze,shadowSide:ze,transparent:!!A,opacity:A?.22:1,depthWrite:!A,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));E.castShadow=!A,E.receiveShadow=!0,E.renderOrder=A?8:0,this.base.add(E),A&&h&&(E.material.onBeforeCompile=I=>this.textured(I),E.material.customProgramCacheKey=()=>"tex"),A||(this.shaded(E.material,h?I=>this.textured(I):null,h&&"tex"),this.solid.add(new ie(T,new Bs({side:ze,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}))))});let x=[[],[]];if(e.parts.forEach((M,A)=>{let T=this.look(A,null,s).m;if(T==="h")return;let E=x[T==="x"?1:0],I=M.edgeLayers;if(!I&&r(M))return;let R=o[Fl(M)];for(let L=0;L<M.edges.length;L+=6)if(!I||!r(M,I[L/6])){if(R&&R.has(M.edgeIds[L/6])){this.seenCut.push(M.e0+L/6);continue}this.seen.push(M.e0+L/6);for(let F=0;F<6;F++)E.push(M.edges[L+F])}}),n.sketch>0){let[M,A]=this.sketch(x[0],n.sketch),T=-.35*n.sketch;x[0]=M,x[1]=this.sketch(x[1],n.sketch)[0],n.edgeW>0&&(M.length&&this.shift.push([this.line(this.base,M,n.edge,n.edgeW),T]),A.length&&this.shift.push([this.line(this.base,A,jn(n.edge).lerp(ss,.3),Math.max(.4,n.edgeW*.6)),T]))}else n.edgeW>0&&x[0].length&&this.shift.push([this.line(this.base,x[0],n.edge,n.edgeW),0,n.edgeW]);n.edgeW>0&&x[1].length&&this.line(this.base,x[1],jn(n.edge).lerp(ss,.45),Math.max(.6,n.edgeW*.7)),this.outlineOf(n,a,l),this.groundOf(n),this.scene.background.set(n.groundOn?n.ground:"#ffffff"),this.style=n,this.reset()}outlineOf(t,e,n){let s=this.m;if(this.goneOf=[],this.edgeU=null,t.sil>0&&s.tris){this.edgeU={dep:this.solidU.solidMap,nor:{value:null},P:{value:null},Pi:{value:null},res:this.aoU.aoRes,cut:{value:null},cuts:{value:0},r:{value:1},seed:{value:0},wob:{value:0},cell:{value:1},color:{value:jn(t.edge)}};let r=new ie(new xi(2,2),new sn({vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:RT,uniforms:this.edgeU,transparent:!0,depthTest:!1,depthWrite:!1}));if(r.frustumCulled=!1,r.renderOrder=5,r.name="outline",this.base.add(r),this.seenCut.length){let a=u=>`${Math.round(e.pos[u]*1e3)},${Math.round(e.pos[u+1]*1e3)},${Math.round(e.pos[u+2]*1e3)}`,o=new Set(this.seenCut.flatMap(u=>[a(u*6),a(u*6+3)])),l=new Set;for(let u of this.seen)for(let h of[a(u*6),a(u*6+3)])o.has(h)&&l.add(h);let c=t.sil+1.5,f=c/2*this.unit*100/this.H;for(let u of this.seenCut){let h=re().fromArray(e.pos,u*6),d=re().fromArray(e.pos,u*6+3),p=d.clone().sub(h),_=p.length(),m=l.has(a(u*6))?f:0,g=l.has(a(u*6+3))?f:0;_<=m+g||(p.divideScalar(_),h.addScaledVector(p,m),d.addScaledVector(p,-g),n.push(h.x,h.y,h.z,d.x,d.y,d.z),this.goneOf.push(e.part[u]))}if(n.length){this.cutScene=new $i;let u=this.line(this.cutScene,n,"#ffffff",c);u.material.depthWrite=!1,this.shift.push([u,0,c])}}}}groundOf(t){let e=this.m;if(t.groundOn&&e.tris){let n=Math.max(this.diag*3,200),s=new xi(n*2,n*2);s.rotateX(-Math.PI/2),s.translate(0,e.min[1]-Math.max(.03,this.diag*2e-4),0);let r=Math.max(this.diag*.9,1),a=new ai({color:t.ground,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:3});this.shaded(a,l=>{l.uniforms.bg={value:jn(t.ground)},l.uniforms.fadeR={value:new ct(r,r*3)},l.vertexShader=`varying vec2 gP;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
gP=position.xz;`),l.fragmentShader=`varying vec2 gP;uniform vec3 bg;uniform vec2 fadeR;
`+l.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=mix(gl_FragColor.rgb,bg,smoothstep(fadeR.x,fadeR.y,length(gP)));`)});let o=new ie(s,a);o.receiveShadow=!0,this.base.add(o),this.solid.add(new ie(s,new Bs({transparent:!0,opacity:.7,blending:ys,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:3})))}}sketch(t,e,n=1){let s=[[],[]],r=this.unit*e,a=re().setFromMatrixColumn(this.cam.matrixWorld,0),o=re().setFromMatrixColumn(this.cam.matrixWorld,1),l=re(),c=re(),f=re(),u=re(),h=re(),d=re(),p=t.length/6>6e4,_=p?1:2,m=1,g=()=>(m=Math.imul(m^m>>>15,2246822507)+2654435769|0,(m>>>0)/4294967296*2-1);for(let y=0;y<t.length;y+=6){l.fromArray(t,y),c.fromArray(t,y+3),f.copy(c).sub(l);let S=f.length(),v=f.dot(a),b=f.dot(o),w=Math.hypot(v,b);if(S<1e-6)continue;if(w<S*.02){for(let T=0;T<_;T++)s[T].push(l.x,l.y,l.z,c.x,c.y,c.z);continue}m=Math.imul(Math.round((l.x+c.x)*50),73856093)^Math.imul(Math.round((l.y+c.y)*50),19349663)^Math.imul(Math.round((l.z+c.z)*50),83492791)||1,g(),u.copy(a).multiplyScalar(-b/w).addScaledVector(o,v/w),f.multiplyScalar(1/S);let x=Math.min(r*.32,S*.05),M=Math.min(r*1.1,S*.1)*n,A=p?2:Math.min(8,Math.max(3,Math.ceil(w/this.unit/2.5)));for(let T=0;T<_;T++){let E=-M*(.5+.5*g()),I=S+M*(.5+.5*g()),R=g()*x,L=g()*x,F=g()*x*.8,H=g()*3,V=2+g();for(let J=0;J<=A;J++){let q=J/A;d.copy(l).addScaledVector(f,E+(I-E)*q).addScaledVector(u,R+(L-R)*q+F*Math.sin(Math.PI*q)+x*.35*Math.sin(H+q*V*6)),J&&s[T].push(h.x,h.y,h.z,d.x,d.y,d.z),h.copy(d)}}}return s}line(t,e,n,s){let r=new Da;r.setPositions(e);let a=new Nh(r,new Ua({color:n,linewidth:s}));return a.frustumCulled=!1,t.add(a),a}pageScale(t){let e=this.focus,n=this.cam;return n.isPerspectiveCamera?this.unit*Math.max(.02,t.clone().sub(n.position).dot(this.dir)/e.clone().sub(n.position).dot(this.dir)):this.unit}toLocal(t){let e=this.m.origin;return re(t[0]-e[0],t[2]-e[2],-(t[1]-e[1]))}toWorld(t){let e=this.m.origin;return[t.x+e[0],-t.z+e[1],t.y+e[2]]}buildMarks(t,e){this.dispose(this.marks),this.front=[];let n=t.style,s=this.unit,r=s*.06,a=t.schemes[t.cur].hide,o=Object.fromEntries(t.arrowTypes.map(u=>[u.id,u])),l=Object.fromEntries(t.fillTypes.map(u=>[u.id,u])),c=af(e||t.schemes[t.cur].items),f=c.map(u=>u.kind).lastIndexOf("scatter");c.forEach((u,h)=>{if(!e&&Kn(u,a))return;let d=10+h*.1,p=this.marks.children.length,_={},m=u.pts.map(g=>this.toLocal(g));if(u.kind==="arrow"){let g=o[u.type];if(!g||m.length<2)return;let y=g.width*s,S=u.vertical?0:r*(2+h*.05),v=jn(g.color).lerp(ss,n.fade*(g.heads===2||g.dash!=="solid"?.5:1)),b={pts:hm(m,m.map((T,E)=>Ks(u,E)),u.round??.7),w:y,heads:g.heads,from:v,to:jn(g.color),flat:u.vertical?this.dir.clone().cross(re(0,1,0)).normalize():null,lift:S},w=T=>{let E=new gi({vertexColors:!0,side:ze,...T});return LT(E,g.dash),E},x=Qa(b);if(!x)return;if(n.halo&&g.dash==="solid"){let T=new ie(Qa({...b,grow:s*.3,from:ss,to:ss}),this.flat(new gi({vertexColors:!0,side:ze})));T.renderOrder=d-.03,this.marks.add(T)}_.grow=T=>{let E=b.pts,I=[],R=0;for(let L=1;L<E.length;L++)R+=E[L].distanceTo(E[L-1]);R*=T;for(let L=0;L<E.length;L++){let F=L?E[L].distanceTo(E[L-1]):0;if(L&&F>=R){I.push(E[L-1].clone().lerp(E[L],F?R/F:1));break}I.push(E[L]),R-=F}return L=>Qa({...b,...L,pts:T<1?I:E})},_.halo={grow:s*.3,from:ss,to:ss};let M=new ie(x,this.flat(w({})));M.renderOrder=d,M.userData.id=u.id,this.marks.add(M);let A=new ie(x,w({transparent:!0,opacity:.3,depthFunc:ua,depthWrite:!1}));A.renderOrder=10+Math.max(h,f)*.1+.03,this.marks.add(A),this.front.push([A,.8])}else if(u.kind==="area"){let g=Gf(u.type,l);if(!g||m.length<3)return;m=this.areaLine(u);let y=Xi.triangulateShape(m.map(R=>new ct(R.x,-R.z)),[]),S=m.reduce((R,L)=>R.add(L),re(0,0,0)).multiplyScalar(1/m.length),v=new Ce,b=[],w=[],x=Math.max(...m.map(R=>R.distanceTo(S))),M=jn(g.color),A=jn(g.color).lerp(ss,.65),T=new Zt;m.forEach(R=>{b.push(R.x,R.y+r,R.z),(g.grad?T.lerpColors(M,A,R.distanceTo(S)/x):T.copy(M)).toArray(w,w.length)});let E=y.flat();if(g.grad&&IT(m,S)&&(b.push(S.x,S.y+r,S.z),w.push(M.r,M.g,M.b),E=m.flatMap((R,L)=>[L,(L+1)%m.length,m.length])),v.setAttribute("position",new Qt(b,3)),v.setAttribute("color",new Qt(w,3)),v.setAttribute("normal",new Qt(b.map((R,L)=>L%3===1?1:0),3)),v.setIndex(E),g.tex){let R=0,L=0,F=u.pts.map(ut=>this.toLocal(ut));F.forEach((ut,yt)=>{let Bt=ut.distanceTo(F[(yt+1)%F.length]);Bt>L&&(L=Bt,R=yt)});let H=F[R],V=F[(R+1)%F.length].clone().sub(H).divideScalar(L||1),J=b.length/3,q=[],tt=jn(g.tex.fg);for(let ut=0;ut<J;ut++){let yt=b[ut*3]-H.x,Bt=b[ut*3+2]-H.z;q.push(yt*V.x+Bt*V.z,yt*V.z-Bt*V.x)}v.setAttribute("aU",new Qt(q,2)),v.setAttribute("aT",new Qt(Array(J).fill([ho(g.tex.p),g.tex.s]).flat(),2)),v.setAttribute("aF",new Qt(Array(J).fill([tt.r,tt.g,tt.b]).flat(),3))}for(let R=0;R<E.length;R+=3){let[L,F,H]=[0,1,2].map(V=>E[R+V]*3);(b[H]-b[L])*(b[F+2]-b[L+2])-(b[F]-b[L])*(b[H+2]-b[L+2])<0&&([E[R+1],E[R+2]]=[E[R+2],E[R+1]])}v.setIndex(E);let I=new ie(v,new ai({vertexColors:!0,side:ze,transparent:!0,opacity:.85,depthWrite:!1}));this.flat(this.shaded(I.material,g.tex?R=>this.textured(R):null,g.tex&&"tex")),I.receiveShadow=!0,I.renderOrder=d,I.userData.id=u.id,this.marks.add(I)}else if(u.kind==="shape"){let g=m[0],y={color:u.fill,side:ze},S,v,b=0;if(u.stand){v=this.facing(),S=new gi({...y,transparent:!0,depthTest:!1,depthWrite:!1}),b=pm(u,g,v).low;let A=u.stem===!1?0:this.pageScale(g)*4;g.copy(this.raise(g,b+A,A,u.noLine?u.fill:u.line,d))}else v=__(this.normal(u.n)),g.addScaledVector(v[2],r),S=this.flat(this.shaded(new ai({...y,opacity:.9})));let{body:w,lines:x}=pm(u,g,v);S.visible=!u.noFill;let M=new ie(w,S);if(M.receiveShadow=!u.stand,M.renderOrder=d,M.userData.id=u.id,this.marks.add(M),!u.noLine){let A=this.line(this.marks,x,u.line,u.lw);u.stand?(A.material.transparent=!0,A.material.depthTest=!1):this.flat(A.material),A.renderOrder=d+.02}}else if(u.kind==="scatter")for(let g of g_(u,m))g.userData.id=u.id,g.material.transparent=!0,g.renderOrder=d,this.marks.add(g);else if(u.kind==="text"){if(!u.text)return;let g;if(u.stand){let y=this.pageScale(m[0]),S=u.size*y,v=u.stem===!1?0:y*4,b=this.facing(),w=this.raise(m[0],S*.7+v,v,u.plate?u.bg:u.color,d);g=fm(u,w,b,S,gi),g.forEach(x=>{x.material.depthTest=!1})}else{let y=this.normal(u.n),S=m[1].clone().sub(m[0]);if(S.addScaledVector(y,-S.dot(y)),S.lengthSq()<1e-6)return;S.normalize(),S.dot(this.facing()[0])<0&&S.negate(),g=fm(u,m[0].lerp(m[1],.5).addScaledVector(y,r*2),[S,y.clone().cross(S),y],u.size*s,ai),g.forEach(v=>this.flat(v.material))}g.forEach((y,S)=>{y.userData.id=u.id,y.renderOrder=d+S*.01,this.marks.add(y)})}else if(u.kind==="pin"){let g=pf(u,n.pin==="solid"),y=this.pageScale(m[0]),S=y*9,v=document.createElement("canvas");v.width=v.height=256,mf(v.getContext("2d"),u.icon,{...g,fill:!u.noFill&&g.fill,line:!u.noLine&&g.line,letter:u.letter});let b=new xr(v);b.colorSpace=Un;let w=new Bo(new xa({map:b,depthTest:!1})),x=m[0];w.position.copy(x).add(re(0,S,0)),w.scale.setScalar(y*7.5),w.renderOrder=d,this.marks.add(w);let M=this.line(this.marks,[x.x,x.y,x.z,x.x,x.y+S-(u.noFill?y*3.4:0),x.z],g.stem,1.4);M.material.depthTest=!1,M.material.transparent=!0,M.renderOrder=d-.03}if(e){let g=new On;g.userData={it:u,..._},g.add(...this.marks.children.slice(p)),this.marks.add(g)}}),this.reset()}sunBearing(){return Math.round((Math.atan2(this.dir.x,-this.dir.z)*180/Math.PI+180+42)%360)}areaLine(t){return hm(t.pts.map(e=>this.toLocal(e)),t.pts.map((e,n)=>Ks(t,n)),t.round??.7,!0)}bag(){let{base:t,marks:e,solid:n,shift:s,front:r,edgeU:a,cutScene:o,info:l,m:c,used:f,seen:u,seenCut:h,before:d,style:p}=this;return{base:t,marks:e,solid:n,shift:s,front:r,edgeU:a,cutScene:o,info:l,m:c,used:f,seen:u,seenCut:h,before:d,style:p}}mount(t){this.scene.remove(this.base,this.marks),Object.assign(this,t),this.scene.add(this.base,this.marks),this.reset()}emptyBag(){return{base:new On,marks:new On,solid:new $i,shift:[],front:[],edgeU:null,cutScene:null,info:null,m:this.m,used:new Set,seen:[],seenCut:[],before:null,style:this.style}}drop(t){this.dispose(t.base),this.dispose(t.marks),t.solid.children.forEach(e=>e.material.dispose()),t.cutScene&&this.dispose(t.cutScene)}step(t){if(this.n>=this.max||!this.cam||!this.rt)return!1;let e=this.style,n=this.n+1,s=e.shadow*.8,r=e.ao*.8,a=Math.max(1,(s+r)/.93);s/=a,r/=a;let o=!r||n%3===1,l=r?o?(n+2)/3:n-Math.floor((n+2)/3):n,c=zl(l,2),f=2*Math.PI*zl(l,3),u=e.el*Math.PI/180,h=e.az*Math.PI/180,d=re(Math.sin(h)*Math.cos(u),Math.sin(u),-Math.cos(h)*Math.cos(u));if(o){let A=d.clone().cross(re(0,1,0)).normalize(),T=A.clone().cross(d),E=e.blur*.16*Math.sqrt(c);d.addScaledVector(A,E*Math.cos(f)).addScaledVector(T,E*Math.sin(f)).normalize()}else{let A=.04+.96*c,T=Math.sqrt(1-A*A);d.set(T*Math.cos(f),A,T*Math.sin(f))}let p=this.sun,_=this.camData.w/this.camData.h,m=Math.min(this.diag/2+1,this.unit*100*Math.max(1,_)),g=this.m.tris?re(...[0,1,2].map(A=>(this.m.min[A]+this.m.max[A])/2)):re(0,0,0),y=m<this.diag/2?this.focus:g,S=this.diag+m+10,v=p.shadow.camera,b=2*m/p.shadow.mapSize.x;p.target.position.copy(y),p.position.copy(y).addScaledVector(d,S),v.left=v.bottom=-m,v.right=v.top=m,v.near=.1,v.far=S*2,v.updateProjectionMatrix(),v.up.set(Math.cos(n*2.4),.01,Math.sin(n*2.4)),p.shadow.normalBias=b*2.6,p.shadow.bias=-b*.6/(S*2);let w=e.warm||0;p.color.setRGB(1,1-.05*w,1-.12*w),o||p.color.setRGB(1-.06*w,1-.06*w,1),p.intensity=Math.PI*(o?s/Math.sin(u)*(r?3:1):r/.52*1.5),this.amb.intensity=Math.PI*(1-s-r);let x=(A,T)=>{if(this.cam.isPerspectiveCamera){let E=1+T*this.unit/this.focus.distanceTo(this.cam.position);A.scale.setScalar(E),A.position.copy(this.cam.position).multiplyScalar(1-E)}else A.position.copy(this.dir).multiplyScalar(T*this.unit)};if(this.shift.forEach(([A,T,E])=>x(A,T-(E||0)*75/this.H)),this.front.forEach(([A,T])=>x(A,-T)),this.cam.setViewOffset(this.W,this.H,zl(n,5)-.5,zl(n,7)-.5,this.W,this.H),this.aoU.aoK.value=e.face||0,(e.face||this.edgeU||this.marks.children.length)&&(this.gl.setRenderTarget(this.pre),this.gl.setClearColor(0,0),this.gl.render(this.solid,this.cam)),e.face){let A=this.aoMat.uniforms;A.dep.value=this.pre.depthTexture,A.nor.value=this.pre.texture,A.P.value=this.cam.projectionMatrix,A.Pi.value=this.cam.projectionMatrixInverse,A.radius.value=e.reach*this.unit,A.seed.value=n,A.rows.value=this.ao.height,this.quad.material=this.aoMat,this.gl.setRenderTarget(this.ao),this.quad.render(this.gl)}if(this.edgeU){let A=this.edgeU,T=this.pre.height/this.H;if(A.nor.value=this.pre.texture,A.P.value=this.cam.projectionMatrix,A.Pi.value=this.cam.projectionMatrixInverse,A.cuts.value=this.cutScene?1:0,A.cut.value=this.cutRT.texture,this.cutScene){let E=this.gl;E.autoClear=!1,E.setRenderTarget(this.cutRT),E.setClearColor(0,1),E.clear(!0,!1,!1),E.render(this.cutScene,this.cam),E.autoClear=!0}A.r.value=Math.max(1,e.sil*.25*T),A.seed.value=zl(n,2),A.wob.value=(e.sketch||0)*this.H*.009*T,A.cell.value=this.H*.08*T}this.before&&this.before(),this.gl.setRenderTarget(this.rt),this.gl.render(this.scene,this.cam),this.cam.clearViewOffset();let M=this.blend.uniforms;return M.a.value=this.acc[0].texture,M.b.value=this.rt.texture,M.k.value=1/n,this.quad.material=this.blend,this.gl.setRenderTarget(this.acc[1]),this.quad.render(this.gl),this.acc.reverse(),this.n=n,t||this.present(),!0}present(){this.out.uniforms.a.value=this.acc[0].texture,this.out.uniforms.fade.value=+this.style.vignette,this.quad.material=this.out,this.gl.setRenderTarget(null),this.quad.render(this.gl)}aim(t,e){return this.ray.setFromCamera(new ct(t/this.W*2-1,1-e/this.H*2),this.cam),this.ray}hit(t,e,n){if(!this.pick)return null;for(let s of this.aim(t,e).intersectObject(this.pick)){let r=Math.floor(this.pick.geometry.index.getX(s.faceIndex*3)/3),a=this.m.triFace[r],o=this.info[a].mode;if(!(o==="h"||n&&o==="x"))return{point:s.point,face:a,part:this.m.faces[a].part,tri:r}}return null}ends2(t){let e=Ii(this.m).pos,n=t*6,s=this.flatM||(this.flatM=new Ft),r=s.elements,a=[];this.flatN!==this.cam&&(s.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse),this.flatN=this.cam);for(let o of[n,n+3]){let l=e[o],c=e[o+1],f=e[o+2],u=r[3]*l+r[7]*c+r[11]*f+r[15];if(u<=1e-6)return null;a.push(((r[0]*l+r[4]*c+r[8]*f+r[12])/u+1)/2*this.W,(1-(r[1]*l+r[5]*c+r[9]*f+r[13])/u)/2*this.H)}return a}lineSeen(t,e=[.5,.15,.85]){let n=Ii(this.m).pos,s=t*6,r=re();return e.some(a=>{r.set(n[s]+(n[s+3]-n[s])*a,n[s+1]+(n[s+4]-n[s+1])*a,n[s+2]+(n[s+5]-n[s+2])*a);let[o,l]=this.project(r);if(o<0||l<0||o>this.W||l>this.H)return!1;let c=this.hit(o,l,!0);return!c||r.sub(c.point).dot(this.dir)<.05+this.unit*.3})}lineAt(t,e,n,s=9){let r=[];for(let o of n){let l=this.ends2(o);if(!l)continue;let[c,f,u,h]=l;if(Math.max(c,u)<t-s||Math.min(c,u)>t+s||Math.max(f,h)<e-s||Math.min(f,h)>e+s)continue;let d=u-c,p=h-f,_=Math.min(1,Math.max(0,((t-c)*d+(e-f)*p)/(d*d+p*p||1))),m=Math.hypot(c+d*_-t,f+p*_-e);m<s&&r.push([m,o,_])}r.sort((o,l)=>o[0]-l[0]);let a=r.find(([,o,l])=>this.lineSeen(o,[l,Math.min(.98,l+.02),Math.max(.02,l-.02)]));return a?a[1]:null}linesIn(t,e,n,s,r,a){let o=(l,c)=>l>=t&&l<=n&&c>=e&&c<=s;return r.filter(l=>{let c=this.ends2(l);if(!c)return!1;let[f,u,h,d]=c;if(o(f,u)&&o(h,d))return this.lineSeen(l);if(!a)return!1;let p=0,_=1;for(let[m,g]of[[f-h,f-t],[h-f,n-f],[u-d,u-e],[d-u,s-u]])if(m)m<0?p=Math.max(p,g/m):_=Math.min(_,g/m);else if(g<0)return!1;return p<=_&&this.lineSeen(l,[(p+_)/2,p,_])})}unitPath({tris:t}){let e=new Ft().multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse),n=new ge,s=this.m.pos,r=this.W,a=this.H,o=(c,f)=>(n.set(c[f],c[f+1],c[f+2],1).applyMatrix4(e),n.w>1e-6?[Math.round((n.x/n.w+1)*r*5)/10,Math.round((1-n.y/n.w)*a*5)/10]:null),l="";if(t.length>3e4){let c=[];for(let h of t)for(let d=0;d<9;d+=3){let p=o(s,h*9+d);p&&c.push(p)}c.sort((h,d)=>h[0]-d[0]||h[1]-d[1]);let f=h=>{let d=[];for(let p of h){for(;d.length>1;){let[_,m]=d.slice(-2);if((m[0]-_[0])*(p[1]-_[1])-(m[1]-_[1])*(p[0]-_[0])<=0)d.pop();else break}d.push(p)}return d.slice(0,-1)},u=[...f(c),...f(c.reverse())];u.length&&(l="M"+u.join("L")+"Z")}else for(let c of t){let f=o(s,c*9),u=o(s,c*9+3),h=o(s,c*9+6);if(!f||!u||!h)continue;let d=(u[0]-f[0])*(h[1]-f[1])-(u[1]-f[1])*(h[0]-f[0]);Math.abs(d)>.01&&(l+=d>0?`M${f}L${u}L${h}Z`:`M${f}L${h}L${u}Z`)}return l}facing(){return[0,1,2].map(t=>re().setFromMatrixColumn(this.cam.matrixWorld,t))}raise(t,e,n,s,r){let a=Math.max(.25,this.facing()[1].y);if(n){let o=this.line(this.marks,[t.x,t.y,t.z,t.x,t.y+n/a,t.z],s,1.4);o.material.depthTest=!1,o.material.transparent=!0,o.renderOrder=r-.03}return t.clone().add(re(0,e/a,0))}onSurface(t,e,n,s){return this.aim(t,e).ray.intersectPlane(new hn().setFromNormalAndCoplanarPoint(this.normal(n),s),re())}normal(t){return t?re(t[0],t[2],-t[1]):re(0,1,0)}surface(t,e){let n=this.hit(t,e);if(!n)return null;let[s,r,a]=[0,1,2].map(l=>re().fromArray(this.m.pos,n.tri*9+l*3)),o=r.sub(s).cross(a.sub(s)).normalize();return o.dot(this.ray.ray.direction)>0&&o.negate(),{point:n.point,n:[o.x,-o.z,o.y].map(l=>Math.round(l*1e5)/1e5),rot:o.y>.98?this.bearing(n):0}}bearing(t){let e=[0,1,2].map(s=>re().fromArray(this.m.pos,t.tri*9+s*3)),n=e.map((s,r)=>e[(r+1)%3].clone().sub(s)).sort((s,r)=>s.length()-r.length())[1];return Math.hypot(n.x,n.z)<.001?0:Math.round((Math.atan2(-n.z,n.x)*180/Math.PI+360)%90*10)/10}markAt(t,e,n){for(let s of[0,4,8])for(let r=0;r<(s?8:1);r++){let a=this.markHit(t+s*Math.cos(r*.785),e+s*Math.sin(r*.785),s?n.filter(o=>o.kind==="arrow"):n);if(a)return a}return null}extent(t){let e=[],n=(s,r=0)=>{let a=this.project(s);e.push([a[0]-r,a[1]-r],[a[0]+r,a[1]+r])};if(t.kind==="pin"){let s=this.toLocal(t.pts[0]);n(s),n(s.clone().add(re(0,this.pageScale(s)*9,0)),this.H*.038)}else{let s=re(),r=new Ft;for(let a of this.marks.children)if(a.userData.id===t.id){let o=a.geometry;if(a.isInstancedMesh){o.computeBoundingBox();let{min:l,max:c}=o.boundingBox;for(let f=0;f<a.count;f++)a.getMatrixAt(f,r),n(s.copy(l).applyMatrix4(r)),n(s.copy(c).applyMatrix4(r))}else{let l=o.attributes.position;for(let c=0;c<l.count;c++)n(s.fromBufferAttribute(l,c).applyMatrix4(a.matrix))}}}return[Math.min(...e.map(s=>s[0])),Math.min(...e.map(s=>s[1])),Math.max(...e.map(s=>s[0])),Math.max(...e.map(s=>s[1]))]}overlaps(t,e){let n=this.extent(t),s=this.extent(e);return n[0]<s[2]&&s[0]<n[2]&&n[1]<s[3]&&s[1]<n[3]}markHit(t,e,n){let s=[];for(let r of n)if(r.kind==="pin"){let a=this.toLocal(r.pts[0]),o=a.clone().add(re(0,this.pageScale(a)*9,0)),l=this.project(o);Math.hypot(l[0]-t,l[1]-e)<this.H*.038&&s.push(r)}for(let r of this.aim(t,e).intersectObjects(this.marks.children.filter(a=>a.userData.id))){let a=n.find(o=>o.id===r.object.userData.id);a&&s.push(a)}return s.length?s.sort((r,a)=>a.z-r.z)[0].id:null}onPlane(t,e,n){return this.aim(t,e).ray.intersectPlane(new hn(re(0,1,0),-n),re())}onVertical(t,e,n){let s=this.dir.clone().setY(0);if(s.lengthSq()<1e-6)return null;let r=this.aim(t,e).ray.intersectPlane(new hn().setFromNormalAndCoplanarPoint(s.normalize(),n),re());return r?re(n.x,r.y,n.z):null}snap(t,e,n){let s=null,r=9;for(let a=0;a<3;a++){let o=re().fromArray(this.m.pos,t.tri*9+a*3),l=this.project(o),c=Math.hypot(l[0]-e,l[1]-n);c<r&&(r=c,s=o)}return s}project(t){let e=t.clone().project(this.cam);return[(e.x+1)/2*this.W,(1-e.y)/2*this.H]}},to=(i,t)=>`f:${i.alias?"":i.key}:${t.pid}`,IT=(i,t)=>{let e=0;return i.every((n,s)=>{let r=i[(s+1)%i.length],a=Math.sign((n.x-t.x)*(r.z-t.z)-(r.x-t.x)*(n.z-t.z));return e||(e=a),a===e&&a!==0})};function LT(i,t){if(t==="solid")return;let e=t==="dashed"?"mod(vD.x,3.2)>2.":"length(vec2(mod(vD.x,1.8)-.9,vD.y))>.5";i.onBeforeCompile=n=>{n.vertexShader=`attribute vec3 ds;varying vec3 vD;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vD=ds;`),n.fragmentShader=`varying vec3 vD;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(vD.z<.5&&${e})discard;`)},i.customProgramCacheKey=()=>t}function mm(i,t,e=""){let n=i.parts[t.part],s=()=>xm(i,to(n,i.faces[t.face]),"face",[t.face]);if(n.alias)return s();let r=e&&(n.key===e||n.key.startsWith(e+"/"));if(r&&n.key===e)return s();let a=r?e.length+1:0,o=n.key.indexOf("/",a),l=o<0?n.key:n.key.slice(0,o);return gm(i,l)}var y_=(i,t)=>xm(i,i.parts[t].key,"body",i.faces.flatMap((e,n)=>e.part===t?[n]:[]),[t]);function gm(i,t){let e=i.parts.flatMap((s,r)=>!s.alias&&(s.key===t||s.key.startsWith(t+"/"))?[r]:[]),n=new Set(e);return xm(i,t,"group",i.faces.flatMap((s,r)=>n.has(s.part)?[r]:[]),e)}function xm(i,t,e,n,s=[]){let r=new Set(n),a=[];for(let o=0;o<i.tris;o++)r.has(i.triFace[o])&&a.push(o);return{k:t,kind:e,faces:n,parts:s,part:i.faces[n[0]]?i.faces[n[0]].part:s[0],tris:a}}var NT=(i,t,e)=>{if(t.kind==="face")return e===t.k;if(t.kind==="group")return e===t.k||e.startsWith(t.k+"/")||e.startsWith(`f:${t.k}:`)||e.startsWith(`f:${t.k}/`);let n=i.parts[t.part];return n.alias.includes(e)||t.faces.some(s=>to(n,i.faces[s])===e)};function v_(i,t,e,n,s,r){let a=t,o={type:["t"],x:["m"],h:["m"],solid:["m"],none:["t","m"]}[n];for(let l of Object.keys(a))if(NT(i,e,l)){a[l]={...a[l]};for(let c of o)delete a[l][c];Object.keys(a[l]).length||delete a[l]}if(n==="type")a[e.k]={...a[e.k],t:s};else if(n==="x"||n==="h")a[e.k]={...a[e.k],m:n};else{let l=r(e.part,e.kind==="face"?e.faces[0]:null,a);for(let c of o)l[c]&&(a[e.k]={...a[e.k],[c]:""})}}var js=(i,t,e)=>new D(i,t,e),Pr=i=>new Zt(i),_f=Pr("#ffffff"),kl=1024,eo=4,Ir=i=>Math.min(1,Math.max(0,i)),no=i=>(i=Ir(i),i*i*i*(i*(i*6-15)+10)),DT=i=>{i=Ir(i);let t=1.4;return i<=0?0:1+(t+1)*(i-1)**3+t*(i-1)**2},Lr={out:["\u05DE\u05D4 \u05E9\u05D9\u05D5\u05E8\u05D3","\u05D9\u05D5\u05E6\u05D0 \u05DE\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4",.5],vol:["\u05E0\u05E4\u05D7\u05D9\u05DD","\u05E2\u05D5\u05DC\u05D9\u05DD",1.7],paint:["\u05E6\u05D1\u05D9\u05E2\u05D4","\u05DE\u05EA\u05DE\u05DC\u05D0\u05EA \u05DE\u05DC\u05DE\u05D8\u05D4",1],area:["\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05E0\u05D9\u05DD","\u05E0\u05E4\u05E8\u05E9\u05D9\u05DD",.8],arrow:["\u05D7\u05E6\u05D9\u05DD","\u05DE\u05E6\u05D8\u05D9\u05D9\u05E8\u05D9\u05DD",1.1],plant:["\u05E2\u05E6\u05D9\u05DD \u05D5\u05D0\u05E0\u05E9\u05D9\u05DD","\u05E6\u05E6\u05D9\u05DD",.9],sign:["\u05E1\u05D9\u05DE\u05D5\u05E0\u05D9\u05DD \u05D5\u05D8\u05E7\u05E1\u05D8","\u05E7\u05D5\u05E4\u05E6\u05D9\u05DD \u05DC\u05DE\u05E7\u05D5\u05DD",.7],line:["\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8","\u05E0\u05E1\u05D2\u05E8 \u05E1\u05D1\u05D9\u05D1 \u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8",1.2]},UT=i=>({area:"area",arrow:"arrow",scatter:"plant"})[i.kind]||"sign",S_=`uniform highp sampler2D anim;uniform float tV,tO,tP,gV,gP;bool aOff;
vec4 aRow(float i,int r){int k=int(i+.5)*${eo}+r;return texelFetch(anim,ivec2(k%${kl},k/${kl}),0);}
float aEase(float x){x=clamp(x,0.,1.);return x*x*x*(x*(x*6.-15.)+10.);}
float aTurn(float t,float n,float g){return aEase((t-n*g)/(1.-g));}
vec3 aMove(vec3 p,float i){vec4 a=aRow(i,0),b=aRow(i,1);float v=aTurn(tV,b.y,gV);aOff=false;
  if(abs(b.x)<.5){p.y=mix(a.x*p.y+a.y,p.y,v);return p;}
  if(b.x<0.)v=1.-aEase(tO);float top=mix(a.z,a.w,v);aOff=v<=0.||top<b.z-.001;p.y=min(p.y,top);return p;}
`,b_=`attribute vec3 aX;varying vec3 vX;
`+S_,FT=`float aShow=vX.x>=1.?1.:smoothstep(vX.y-.004,vX.y+.004,vX.x*1.01-.005);
`,w_=FT+`if(vX.z>.5&&aShow<.5||vX.z<-.5&&aShow>=.5)discard;
`;function yf(i,t,e,n){Object.assign(i.uniforms,t),i.vertexShader=b_+(e?`attribute vec3 aC;varying vec3 vA;
`:"")+(e&&n?`attribute vec2 aU;attribute vec2 aT;attribute vec3 aF;attribute vec2 aT0;attribute vec3 aF0;varying vec2 vU;varying vec4 vT;varying vec3 vF;varying vec3 vF0;
`:"")+i.vertexShader.replace("#include <begin_vertex>","vec3 transformed=aMove(position,aX.x);vX=vec3(aTurn(tP,aRow(aX.x,2).x,gP),aX.yz);"+(e?"vA=aC;":"")+(e&&n?"vU=aU;vT=vec4(aT,aT0);vF=aF;vF0=aF0;":"")).replace("#include <project_vertex>",`#include <project_vertex>
if(aOff)gl_Position=vec4(2.,2.,2.,1.);`),i.fragmentShader=`varying vec3 vX;
`+(e?`varying vec3 vA;
`:"")+(e&&n?`varying vec2 vU;varying vec4 vT;varying vec3 vF;varying vec3 vF0;
`+fo:"")+i.fragmentShader.replace("void main() {",`void main() {
`+w_),e&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>","{vec3 b=vColor.rgb,a=vA;"+(n?"if(vT.x>-.5)b=mix(b,vF,pattern(floor(vT.x+.5),vU/vT.y));if(vT.z>-.5)a=mix(a,vF0,pattern(floor(vT.z+.5),vU/vT.w));":"")+"diffuseColor.rgb*=mix(a,b,aShow);}"))}var _m=(i,t,e)=>(i.onBeforeCompile=t,i.customProgramCacheKey=()=>e,i),OT=`uniform sampler2D mask;uniform vec2 res,mid;uniform float r,t;uniform vec3 color;
void main(){vec2 d=gl_FragCoord.xy-mid;float a=fract(atan(-d.x,-d.y)/6.28318+1.);if(a>t)discard;
  float lo=1.,hi=0.;for(int i=0;i<24;i++){float w=float(i)*(i<16?.3927:.7854),q=i<16?r:r*.5;float m=texture2D(mask,(gl_FragCoord.xy+vec2(cos(w),sin(w))*q)/res).r;lo=min(lo,m);hi=max(hi,m);}
  if(hi-lo<.5)discard;gl_FragColor=vec4(color,1.);}`;function vf(i,t){let e=am(i),n=new Map,s=r=>i.parts[r].y1>=i.parts[r].y0;for(let r of t){let a=i.parts[r],o=a.alias?[a.key]:cf(a),l=o.find(c=>e.get(c).parts.every(f=>t.has(f)||!s(f)))||o[o.length-1];n.has(l)||n.set(l,[]),n.get(l).push(r)}return[...n.values()]}var Vl=({id:i,z:t,seed:e,...n})=>JSON.stringify(n),M_=i=>i.items.filter(t=>!Kn(t,i.hide)).map(t=>t.kind==="scatter"?{...t,seed:Vl(t)}:t),T_=(i,t)=>t&&!(i.fillTypes.find(e=>e.id===t)||{}).hide;function A_(i,t){let e=i.m0,n=new Set;for(let s of t.schemes){let r=Rr(e,s.paint);e.faces.forEach((a,o)=>{let l=e.parts[a.part];if(n.has(a.part)||l.y1-l.y0<.5)return;let c=i.look(a.part,o,s.paint);(T_(t,c.t)||r[a.part][0]!==1)&&n.add(a.part)})}return n}var BT=i=>{let t=new Map;for(let e of i.schemes)for(let n of new Set(e.items.filter(s=>!Kn(s,e.hide)).map(Vl)))t.set(n,(t.get(n)||0)+1);return e=>i.schemes.length>1&&t.get(e)===i.schemes.length};function E_(i,t,e,n){let s=t.schemes[e],r=i.m0,a=t.style,o={arrow:!0,color:"#d2232a",line:!0,order:"seq",...t.video},l=i.bag(),c=t.schemes[e-1],f,u=!e,h=M_(s);if(u){c={...s,paint:Object.fromEntries(Object.entries(s.paint).map(([g,y])=>[g,T_(t,y.t)?{...y,t:void 0}:y]))};let m=BT(t);f=h.filter(g=>m(Vl(g)))}else f=M_(c);let d=Rr(r,c.paint),p=Rr(r,s.paint),_=i.emptyBag();i.mount(_),i.style=a;try{let m=new Set,g=new Set,y=i.faceInfo(t,c,m),S=i.faceInfo(t,s,g),v=r.parts.length;u&&r.faces.forEach((O,U)=>{n.has(O.part)&&(y[U]={...y[U],mode:"h"})});let b=new Uint8Array(v),w=new Uint8Array(v),x=new Int8Array(v);r.faces.forEach((O,U)=>{y[U].mode!=="h"&&(b[O.part]=1),S[U].mode!=="h"&&(w[O.part]=1)});let M=new Set,A=new Set,T=new Set;r.parts.forEach((O,U)=>{let Y=O.y1-O.y0>.3;Y&&!b[U]&&w[U]?(x[U]=1,M.add(U),d[U]=p[U]):Y&&b[U]&&!w[U]?(x[U]=-1,A.add(U),p[U]=d[U]):(Math.abs(d[U][0]-p[U][0])>1e-6||Math.abs(d[U][1]-p[U][1])>1e-4)&&T.add(U)});let E=p.some(O=>O[0]!==1||O[1])?uf(r,p):r;_.m=i.m=E;let I=i.facing()[0],R=i.faceInfo(t,{...s,paint:{},hide:{}},new Set),L=(O,U)=>O.mode===U.mode&&O.top.equals(U.top)&&!O.grad==!U.grad&&JSON.stringify(O.tex||0)===JSON.stringify(U.tex||0),F=new Uint8Array(r.faces.length),H=new Uint8Array(v),V=new Float32Array(F.length).fill(1/0),J=new Float32Array(F.length).fill(-1/0),q=V.slice(),tt=J.slice();r.faces.forEach((O,U)=>{let Y=x[O.part];Y>0?y[U]={...R[U],mode:S[U].mode}:Y<0&&(S[U]=y[U]),!L(y[U],S[U])&&(y[U].mode!=="h"||S[U].mode!=="h")&&(F[U]=1)});let ut=new Set;r.faces.forEach((O,U)=>{F[U]&&ut.add(O.part)});for(let O=0;O<E.tris;O++){let U=E.triFace[O];if(F[U])for(let Y=O*9;Y<O*9+9;Y+=3){let rt=E.pos[Y]*I.x+E.pos[Y+1]*I.y+E.pos[Y+2]*I.z,bt=E.pos[Y+1];rt<V[U]&&(V[U]=rt),rt>J[U]&&(J[U]=rt),bt<q[U]&&(q[U]=bt),bt>tt[U]&&(tt[U]=bt)}}r.faces.forEach((O,U)=>{F[U]&&tt[U]-q[U]>.3&&(H[O.part]=1)});let yt=O=>O.reduce((U,Y)=>[Math.min(U[0],E.parts[Y].y0),Math.max(U[1],E.parts[Y].y1)],[1/0,-1/0]),Bt=O=>{let[U,Y]=yt(O),rt=O.reduce((bt,Q)=>E.parts[Q].y1>E.parts[bt].y1?Q:bt,O[0]);return{l:O,a:U,b:Y,top:rt}},et=new Map,ft=O=>et.get(O),wt=new Set([...M,...T,...A,...ut]);for(let O=0;O<E.tris;O++){let U=E.faces[E.triFace[O]].part;if(!wt.has(U))continue;let Y=et.get(U);Y||et.set(U,Y=[1/0,-1/0,1/0,-1/0]);for(let rt=O*9;rt<O*9+9;rt+=3)Y[0]=Math.min(Y[0],E.pos[rt]),Y[1]=Math.max(Y[1],E.pos[rt]),Y[2]=Math.min(Y[2],E.pos[rt+2]),Y[3]=Math.max(Y[3],E.pos[rt+2])}let Ot=O=>{let U=ft(O.top);return U?(U[0]+U[1])/2*I.x+(U[2]+U[3])/2*I.z:0},gt=O=>(O.forEach(U=>{U.x=Ot(U)}),O.sort((U,Y)=>Math.abs(U.a-Y.a)>.5?U.a-Y.a:U.x-Y.x),O.forEach((U,Y)=>{U.turn=O.length>1?Y/(O.length-1):0}),O),kt=gt([...vf(r,M),...vf(r,T)].map(Bt)),Oe=vf(r,A).map(Bt),zt=gt(vf(r,ut).map(Bt)),ue=O=>o.order==="all"||O.length<2?0:.75*(1-1/O.length),ot=Math.max(1,Math.ceil(v*eo/kl)),xt=new Float32Array(kl*ot*4),Nt=(O,U,...Y)=>xt.set(Y,(O*eo+U)*4),Dt=E.parts.map(O=>[O.y0,O.y1]),Jt=new Map;zt.forEach(O=>O.l.forEach(U=>Jt.set(U,O))),E.parts.forEach((O,U)=>{let[Y,rt]=p[U],[bt,Q]=d[U];Nt(U,0,bt/Y,Q-rt*bt/Y,O.y0,O.y1),Nt(U,1,x[U],0,O.y0,n.has(U)?1:0),Nt(U,2,Jt.has(U)?Jt.get(U).turn:0,0,0,0)});for(let O of[...kt,...Oe])for(let U of O.l)xt[U*eo*4+2]=O.a,xt[U*eo*4+3]=O.b,xt[(U*eo+1)*4+1]=O.turn||0;let Et=new Wi(xt,kl,ot,zn,mn);Et.needsUpdate=!0;let _e=_.u={anim:{value:Et},tV:{value:1},tO:{value:1},tP:{value:1},gV:{value:ue(kt)},gP:{value:ue(zt)}},de=[...y,...S].some(O=>O.tex&&O.mode!=="h"),Le=de&&hc(E),Ge=[0,0],Je=[0,1].map(()=>({n:0})),k=new Uint8Array(F.length);r.faces.forEach((O,U)=>{let Y=y[U].mode,rt=S[U].mode;k[U]=(Y===""||rt===""?1:0)|(Y==="x"||rt==="x"?2:0)});for(let O=0;O<E.tris;O++){let U=k[E.triFace[O]];U&1&&Je[0].n++,U&2&&Je[1].n++}Je.forEach(O=>{let U=O.n*3;Object.assign(O,{i:0,position:new Float32Array(U*3),normal:new Float32Array(U*3),color:new Float32Array(U*3),aC:new Float32Array(U*3),aX:new Float32Array(U*3)}),de&&Object.assign(O,{aU:new Float32Array(U*2),aT:new Float32Array(U*2).fill(-1),aT0:new Float32Array(U*2).fill(-1),aF:new Float32Array(U*3),aF0:new Float32Array(U*3)})});let qe=js(),ye=js(),Ae=js(),ht=new Zt,We=Pr(a.base).lerp(_f,.3),Ht=new Map,qt=O=>{let U=Ht.get(O);return U||Ht.set(O,U=Pr(O)),U},N=(O,U,Y,rt,bt)=>{ht.copy(O.top),O.grad&&U.y1-U.y0>.3&&ht.lerpColors(We,O.top,(Y-U.y0)/(U.y1-U.y0)),ht.toArray(rt,bt)};for(let O=0;O<E.tris;O++){let U=E.triFace[O],Y=k[U];if(!Y)continue;let rt=E.faces[U],bt=E.parts[rt.part],Q=O*9,Pt=y[U],Tt=S[U],mt=Jt.get(rt.part);qe.fromArray(E.pos,Q),ye.fromArray(E.pos,Q+3).sub(qe),Ae.fromArray(E.pos,Q+6).sub(qe),ye.cross(Ae).normalize();for(let Xt=0;Xt<2;Xt++){if(!(Y&1<<Xt))continue;let ee=Je[Xt],Ke=Xt?"x":"",Mi=Pt.mode===Ke,Wn=Tt.mode===Ke,Di=Mi&&Wn?0:Wn?1:-1,Ui=Mi?Pt:Tt,Br=Wn?Tt:Pt;for(let ei=0;ei<3;ei++){let Xn=ee.i*3,zr=E.pos[Q+ei*3],ls=E.pos[Q+ei*3+1],Ps=E.pos[Q+ei*3+2];ee.position[Xn]=zr,ee.position[Xn+1]=ls,ee.position[Xn+2]=Ps,ye.toArray(ee.normal,Xn),N(Br,bt,ls,ee.color,Xn),N(Ui,bt,ls,ee.aC,Xn);let oc=F[U]?H[rt.part]?(ls-mt.a)/Math.max(.01,mt.b-mt.a):(zr*I.x+ls*I.y+Ps*I.z-V[U])/Math.max(.01,J[U]-V[U]):0;if(ee.aX[Xn]=rt.part,ee.aX[Xn+1]=Ir(oc),ee.aX[Xn+2]=Di,de&&(Ui.tex||Br.tex)){let ar=ee.i*2;fc(Le,rt.part,O,zr,ls,Ps,bt.y0,Ge),ee.aU[ar]=Ge[0],ee.aU[ar+1]=Ge[1];for(let[Fi,lc,cc]of[[Br,ee.aT,ee.aF],[Ui,ee.aT0,ee.aF0]])Fi.tex&&(lc[ar]=ho(Fi.tex.p),lc[ar+1]=Fi.tex.s,qt(Fi.tex.fg).toArray(cc,Xn))}ee.i++}}}let C={polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1};Je.forEach((O,U)=>{if(!O.n)return;let Y=new Ce;for(let[Pt,Tt]of[["position",3],["normal",3],["color",3],["aC",3],["aX",3],...de?[["aU",2],["aT",2],["aT0",2],["aF",3],["aF0",3]]:[]])Y.setAttribute(Pt,new Ne(O[Pt],Tt));let rt=new ai({vertexColors:!0,side:ze,shadowSide:ze,transparent:!!U,opacity:U?.22:1,depthWrite:!U,...C}),bt="film"+(de?"tex":""),Q=new ie(Y,rt);if(U)_m(rt,Pt=>yf(Pt,_e,!0,de),bt+"x");else{i.shaded(rt,Tt=>yf(Tt,_e,!0,de),bt),Q.customDepthMaterial=_m(new Ta,Tt=>yf(Tt,_e),"filmdepth");let Pt=new ie(Y,_m(new Bs({side:ze,...C}),Tt=>yf(Tt,_e),"filmnormal"));Pt.frustumCulled=!1,_.solid.add(Pt),o.line&&n.size&&e===t.schemes.length-1&&zT(i,_,Y,_e,n,E,a)}Q.castShadow=!U,Q.receiveShadow=!0,Q.frustumCulled=!1,Q.renderOrder=U?8:0,_.base.add(Q)});let G=[0,1].map(()=>({p:[],a:[]})),lt=lf(t.cut),st=ja(E,c.hide),dt=ja(E,s.hide);E.parts.forEach((O,U)=>{let Y=O.edgeLayers,rt=lt[Fl(O)],bt=x[U]>0||u&&n.has(U)?"h":i.look(U,null,c.paint).m||"",Q=i.look(U,null,s.paint).m||"";for(let Pt=0;Pt<O.edges.length;Pt+=6){let Tt=Y?Y[Pt/6]:-1,mt=(Mi,Wn)=>Mi!=="h"&&!(Y?Wn(O,Tt):Wn(O)),Xt=mt(bt,st),ee=mt(Q,dt);if(!Xt&&!ee)continue;if(rt&&rt.has(O.edgeIds[Pt/6])){_.seenCut.push(O.e0+Pt/6);continue}_.seen.push(O.e0+Pt/6);let Ke=(Mi,Wn)=>{let Di=G[Mi==="x"?1:0];for(let Ui=0;Ui<6;Ui++)Di.p.push(O.edges[Pt+Ui]);Di.a.push(U,Wn)};x[U]?Ke(x[U]>0?Q:bt,0):Xt&&ee&&bt==="x"==(Q==="x")?Ke(Q,0):(Xt&&Ke(bt,-1),ee&&Ke(Q,1))}}),a.edgeW>0&&(G[0].p.length&&_.shift.push([ym(i.line(_.base,G[0].p,a.edge,a.edgeW),G[0].a,_e),0,a.edgeW]),G[1].p.length&&ym(i.line(_.base,G[1].p,Pr(a.edge).lerp(_f,.45),Math.max(.6,a.edgeW*.7)),G[1].a,_e));let _t=[];i.seen=_.seen,i.seenCut=_.seenCut,i.shift=_.shift,i.outlineOf(a,Ii(E),_t),i.cutScene&&ym(i.cutScene.children[0],i.goneOf.flatMap(O=>[O,0]),_e),i.groundOf(a);let j=f.map(Vl),nt=[],pt=[];for(let O of h){let U=j.indexOf(Vl(O));U<0?pt.push(O):(j[U]=null,nt.push(O))}let Ct=f.filter((O,U)=>j[U]!==null),B=new Map([...pt.map(O=>[O,1]),...Ct.map(O=>[O,-1])]);i.buildMarks(t,[...h,...Ct]);let K={};_.moving=[];for(let O of i.marks.children){let U=B.get(O.userData.it);if(!U)continue;let Y=U<0?"out":UT(O.userData.it),rt=K[Y]=K[Y]||[];rt.push(O),_.moving.push(kT(i,O,Y,rt.length-1))}if(_.moving.forEach(O=>{O.of=K[O.k].length}),_.arrows=[],o.arrow)for(let O of[...kt].sort((U,Y)=>Y.b-Y.a-U.b+U.a).slice(0,12)){let U=ft(O.top),Y=O.top,rt=E.parts[Y].y1,bt=x[Y]>0?O.a:rt*d[Y][0]/p[Y][0]+d[Y][1]-p[Y][1]*d[Y][0]/p[Y][0];if(!U||Math.abs(rt-bt)<1)continue;let Q=i.unit*9/Math.max(.4,i.facing()[1].y),Pt=rt<bt,Tt=js(0,Pt?Q:0,0),mt=js(0,Pt?0:Q,0),Xt=Pr(o.color),ee={pts:[Tt,mt],w:i.unit*1.9,heads:1,from:Xt,to:Xt,flat:i.dir.clone().cross(js(0,1,0)).normalize(),lift:0},Ke=new On;for(let[Mi,Wn]of[[{grow:i.unit*.35,from:_f,to:_f},0],[{},1]]){let Di=new ie(Qa({...ee,...Mi}),new gi({vertexColors:!0,side:ze,transparent:!0,depthTest:!1,depthWrite:!1}));Di.renderOrder=90+Wn,Di.frustumCulled=!1,Ke.add(Di)}Ke.position.set((U[0]+U[1])/2,0,(U[2]+U[3])/2),i.marks.add(Ke),_.arrows.push({G:Ke,g:O,from:bt,to:rt,gap:i.unit*.8})}return _.has=Object.keys(Lr).filter(O=>({out:Oe.length||Ct.length,vol:kt.length,paint:zt.length,line:_.ring})[O]??K[O]),_.verb=kt.length&&!M.size?"\u05DE\u05E9\u05E0\u05D9\u05DD \u05D2\u05D5\u05D1\u05D4":Lr.vol[1],_.legend=[{used:m,items:f},{used:g,items:h}],u&&(_.legend[0].used=m),i.reset(),Object.assign(_,i.bag(),{u:_e,moving:_.moving,arrows:_.arrows,has:_.has,verb:_.verb,legend:_.legend,ring:_.ring,before:_.before})}finally{i.mount(l)}}function ym(i,t,e){i.geometry.setAttribute("aL",new gr(new Float32Array(t),2));let n=i.material;Object.assign(n.uniforms,e);let s=n.vertexShader;s=`attribute vec2 aL;
`+S_+s.replace("void main() {",`void main() {
vec3 aS=aMove(instanceStart,aL.x),aE=aMove(instanceEnd,aL.x);bool aNo=aOff;if(abs(aL.y)>.5){float w=aTurn(tP,aRow(aL.x,2).x,gP);aNo=aNo||(aL.y>0.?w<.5:w>=.5);}`).replace("vec4( instanceStart, 1.0 )","vec4( aS, 1.0 )").replace("vec4( instanceEnd, 1.0 )","vec4( aE, 1.0 )");let r=s.lastIndexOf("}");return n.vertexShader=s.slice(0,r)+`if(aNo)gl_Position=vec4(2.,2.,2.,1.);
}`,n.needsUpdate=!0,i}function zT(i,t,e,n,s,r,a){let o=new $i,l=new sn({side:ze,uniforms:n,vertexShader:b_+"varying float vS;void main(){vec3 p=aMove(position,aX.x);vX=vec3(aTurn(tP,aRow(aX.x,2).x,gP),aX.yz);vS=aRow(aX.x,1).w;gl_Position=aOff?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec3 vX;varying float vS;void main(){"+w_+"gl_FragColor=vec4(vS,0.,0.,1.);}"}),c=new ie(e,l);c.frustumCulled=!1,o.add(c);let f={mask:{value:null},res:i.aoU.aoRes,mid:{value:new ct},r:{value:1},t:{value:0},color:{value:Pr(a.edge).lerp(Pr("#111418"),.85)}},u=new ie(new xi(2,2),new sn({vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:OT,uniforms:f,transparent:!0,depthTest:!1,depthWrite:!1}));u.frustumCulled=!1,u.renderOrder=6,u.visible=!1,t.base.add(u);let h=null;t.ring={q:f,quad:u,free(){l.dispose(),h&&h.dispose()},box(){let d=[1/0,-1/0,1/0,-1/0];for(let p=0;p<r.tris;p++)if(s.has(r.faces[r.triFace[p]].part))for(let _=0;_<9;_+=3){let[m,g]=i.project(js().fromArray(r.pos,p*9+_));d[0]=Math.min(d[0],m),d[1]=Math.max(d[1],m),d[2]=Math.min(d[2],g),d[3]=Math.max(d[3],g)}return d}},t.before=()=>{if(!u.visible)return;let d=i.pre.width,p=i.pre.height;if(!h||h.width!==d||h.height!==p){h&&h.dispose(),h=new en(d,p,{minFilter:Me,magFilter:Me});let _=t.ring.box();f.mid.value.set((_[0]+_[1])/2/i.W*d,(1-(_[2]+_[3])/2/i.H)*p)}f.mask.value=h.texture,f.r.value=Math.max(1,p*.0024),i.gl.setRenderTarget(h),i.gl.setClearColor(0,1),i.gl.render(o,i.cam)}}function kT(i,t,e,n){let{it:s,grow:r,halo:a}=t.userData,o=e==="out"?no:DT,l=s.pts.map(h=>i.toLocal(h)),c=s.kind==="pin"||s.stand||l.length<2?l[0]:l.reduce((h,d)=>h.add(d),js(0,0,0)).divideScalar(l.length),f;if(r)f=h=>{let d=r(Math.max(.02,no(h))),p=new Map;t.children.forEach((_,m)=>{let g=a&&t.children.length>2&&!m?"halo":"arrow";p.has(g)||p.set(g,d(g==="halo"?a:{}));let y=_.geometry;_.geometry=p.get(g)||y,_.geometry!==y&&y.dispose()})};else if(s.kind==="scatter"){let h=t.children.map(_=>(_.frustumCulled=!1,Array.from({length:_.count},(m,g)=>{let y=new Ft;return _.getMatrixAt(g,y),y}))),d=new Ft,p=new Ft;f=_=>t.children.forEach((m,g)=>{h[g].forEach((y,S)=>{let v=m.count>1?S/(m.count-1)*.7:0,b=Math.max(1e-4,o((_-v)/(m.count>1?.3:1)));d.makeScale(b,b,b),m.setMatrixAt(S,p.multiplyMatrices(y,d))}),m.instanceMatrix.needsUpdate=!0})}else f=h=>{let d=Math.max(1e-4,(s.kind==="area"?no:o)(h));t.scale.setScalar(d),t.position.copy(c).multiplyScalar(1-d)};let u=-1;return{k:e,i:n,of:1,set(h){h=Ir(h),h!==u&&(u=h,t.visible=h>0,h>0&&f(h))}}}function Hl(i,t={}){let e=i.has.map(o=>Lr[o][2]),n={},s=0;i.has.forEach((o,l)=>{n[o]=[s,e[l]],s+=e[l]*(o==="line"?1:.72)});let r=i.has[i.has.length-1],a=r?n[r][0]+n[r][1]:1;for(let o in n)n[o]=[.03+n[o][0]/a*.85,n[o][1]/a*.85];for(let o in t.t||{})n[o]&&(n[o]=t.t[o]);return n}function vm(i,t,e,n){let s=a=>e[a]?Ir((n-e[a][0])/e[a][1]):1,r=t.u;r.tV.value=s("vol"),r.tO.value=s("out"),r.tP.value=s("paint");for(let a of t.moving){let o=s(a.k),l=a.of>1?.6:0,c=(o-(a.of>1?a.i/(a.of-1):0)*l)/(1-l);a.set(a.k==="out"?1-Ir(o):c)}for(let{G:a,g:o,from:l,to:c,gap:f}of t.arrows){let u=Ir((r.tV.value-o.turn*r.gV.value)/(1-r.gV.value)),h=Math.min(1,u*7,(1-u)*7);a.visible=h>0,h>0&&(a.scale.setScalar(no(h)),a.position.y=l+(c-l)*no(u)+f)}if(t.ring){let a=s("line");t.ring.quad.visible=a>0,t.ring.q.t.value=a>=1?2:no(a)}i.reset()}function C_(i,t){t.ring&&t.ring.free(),t.u.anim.value.dispose(),t.base.traverse(e=>{e.customDepthMaterial&&e.customDepthMaterial.dispose()}),i.drop(t)}var VT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12-7.500z"/></svg>',HT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/></svg>',GT={out:"#8a939a",vol:"#d2512c",paint:"#e0a24f",area:"#7fb069",arrow:"#2f7f9e",plant:"#5f8f86",sign:"#7b6a9b",line:"#1f2a33"},R_=i=>{let t=Math.floor(i+1e-6);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Qs=i=>(Math.round(i*10)/10).toString();function P_(i){let{el:t,row:e,range:n,seg:s,check:r,swatch:a,change:o,busy:l,note:c}=i,f=ot=>document.querySelector(ot),u=!1,h=[],d=[],p="",_=0,m=!1,g=0,y=0,S=12,v=0,b=null,w=null,x=-1,M=null,A=()=>i.state(),T=()=>i.renderer(),E=()=>({arrow:!0,color:"#d2232a",line:!0,order:"seq",...A().video}),I=ot=>(A().schemes[ot].vid||{}).dur||4,R=()=>A().schemes.reduce((ot,xt,Nt)=>ot+I(Nt),0),L=ot=>A().schemes.slice(0,ot).reduce((xt,Nt,Dt)=>xt+I(Dt),0),F=ot=>{let xt=A().schemes.length,Nt=0;for(;Nt<xt-1&&ot>=L(Nt+1)-1e-6;)Nt++;return[Nt,Math.min(1,(ot-L(Nt))/I(Nt))]},H=()=>JSON.stringify([A().schemes.map(ot=>[ot.paint,ot.items,ot.hide]),A().style,A().fillTypes,A().arrowTypes,A().cut,A().icons.length,E()]),V=ot=>A().schemes[ot].vid||(A().schemes[ot].vid={});function J(){w&&T()&&T().mount(w),h.forEach(ot=>C_(T(),ot)),h=[],x=-1}function q(){J(),p=H();let ot=T(),xt=A_(ot,A());h=A().schemes.map((Nt,Dt)=>E_(ot,A(),Dt,xt)),d=h.map((Nt,Dt)=>{ot.mount(Nt),vm(ot,Nt,Hl(Nt,A().schemes[Dt].vid),1);for(let Le=0;Le<6;Le++)ot.step(!0);ot.present();let Jt=t("canvas",{width:300,height:170}),Et=ot.cv.width,_e=ot.cv.height,de=Math.min(Et/300,_e/170)*.8;return Jt.getContext("2d").drawImage(ot.cv,(Et-300*de)/2,(_e-170*de)/2,300*de,170*de,0,0,300,170),Jt}),x=-1}function tt(ot,xt){_=Math.max(0,Math.min(R(),ot)),xt||Bt(),ut(),wt()}function ut(){let[ot,xt]=F(_),Nt=T();if(ot!==x){Nt.mount(h[ot]);let Dt=x<0;x=ot,Dt||(Ot(),gt())}vm(Nt,h[ot],Hl(h[ot],A().schemes[ot].vid),xt),ft()}function yt(ot=R()){_>=ot-.01&&(_=0),g=ot,m=!0,y=0,v=0,S=Math.min(12,T().samples),wt()}function Bt(){m&&(m=!1,wt())}function et(ot){let xt=T();if(!h.length)return;if(!m){do xt.step();while(xt.n%3&&xt.n<xt.max);return}let Nt=y?Math.min(1,(ot-y)/1e3):0;y=ot,v=v*.8+(Nt>.045?.2:0),v>.6&&S>3&&(S=Math.max(3,Math.floor(S/2/3)*3),v=0),_=Math.min(g,_+Nt),ut();for(let Dt=0;Dt<S;Dt++)xt.step(Dt<S-1);wt(),_>=g&&(g<R()&&(_=g-.001),Bt(),wt())}function ft(){if(x<0)return;let ot=h[x],[,xt]=F(_),Nt=Hl(ot,A().schemes[x].vid),Dt=["paint","area","arrow","vol"].find(Et=>Nt[Et]),Jt=!Dt||xt>=Nt[Dt][0]+Nt[Dt][1]/2;i.legend(ot.legend[Jt?1:0])}function wt(){if(!M)return;let[ot,xt]=F(_);M.play.innerHTML=m?HT:VT,M.play.setAttribute("aria-label",m?"\u05E2\u05E6\u05D9\u05E8\u05D4":"\u05E0\u05D9\u05D2\u05D5\u05DF"),M.time.textContent=R_(_),M.all.textContent=`\u05DE\u05EA\u05D5\u05DA ${R_(R())}`,M.scrub.max=R(),(document.activeElement!==M.scrub||m)&&(M.scrub.value=_),M.cards.querySelectorAll(".step").forEach((Nt,Dt)=>{Nt.setAttribute("aria-pressed",Dt===ot),Nt.style.setProperty("--p",Dt<ot?1:Dt===ot?xt:0)}),M.rows.style.setProperty("--p",xt)}function Ot(){let ot=F(_)[0],xt=h[ot],Nt=A().schemes;if(!M||!xt)return;M.cards.replaceChildren(...Nt.map((Jt,Et)=>t("button",{className:"step",onclick:()=>{tt(L(Et))}},d[Et],t("span",{},t("b",{textContent:`${Et+1}. ${Jt.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD"}`}),t("small",{textContent:`${Qs(I(Et))} \u05E9\u05E0'`})))));let Dt=Hl(xt,Nt[ot].vid);M.rows.replaceChildren(...xt.has.map(Jt=>{let Et=t("i",{tabIndex:0,"data-bar":Jt,role:"slider","aria-label":`\u05EA\u05D6\u05DE\u05D5\u05DF: ${Lr[Jt][0]}`}),_e=()=>{Et.style.insetInlineStart=Dt[Jt][0]*100+"%",Et.style.width=Dt[Jt][1]*100+"%",Et.style.background=GT[Jt],Et.setAttribute("aria-valuemin",0),Et.setAttribute("aria-valuemax",Qs(I(ot))),Et.setAttribute("aria-valuenow",Qs(Dt[Jt][0]*I(ot))),Et.setAttribute("aria-valuetext",`\u05DE\u05EA\u05D7\u05D9\u05DC \u05D1-${Qs(Dt[Jt][0]*I(ot))}, \u05E0\u05DE\u05E9\u05DA ${Qs(Dt[Jt][1]*I(ot))} \u05E9\u05E0\u05D9\u05D5\u05EA`)};_e();let de=(Le,Ge)=>{let Je=Math.max(.04,Math.min(1,Ge)),k=Math.max(0,Math.min(1-Je,Le));Dt[Jt]=[k,Je].map(qe=>Math.round(qe*1e4)/1e4),V(ot).t={...V(ot).t,[Jt]:Dt[Jt]},_e(),ut()};return Et.onpointerdown=Le=>{let Ge=Et.getBoundingClientRect(),Je=Et.parentElement.getBoundingClientRect().width,k=Le.clientX,[qe,ye]=Dt[Jt],Ae=Ge.width<30?6:9,ht=Ge.right-k<Ae?"from":k-Ge.left<Ae?"to":"all",We=!1;Bt(),Et.setPointerCapture(Le.pointerId),Et.onpointermove=Ht=>{let qt=(k-Ht.clientX)/Je;if(!(!We&&Math.abs(qt*Je)<2))if(We||(i.snap(),We=!0),ht==="all")de(qe+qt,ye);else if(ht==="to")de(qe,Math.min(1-qe,ye+qt));else{let N=Math.max(0,Math.min(qe+ye-.04,qe+qt));de(N,qe+ye-N)}},Et.onpointerup=Et.onpointercancel=()=>{Et.onpointermove=null,We&&(i.after("film"),gt())}},Et.onkeydown=Le=>{let Ge={ArrowLeft:.02,ArrowRight:-.02}[Le.key];Ge&&(Le.preventDefault(),Le.stopPropagation(),i.snap(),Le.shiftKey?de(Dt[Jt][0],Math.min(1-Dt[Jt][0],Dt[Jt][1]+Ge)):de(Dt[Jt][0]+Ge,Dt[Jt][1]),i.after("film"))},t("div",{className:"track"},t("b",{textContent:Lr[Jt][0]}),t("span",{textContent:Jt==="vol"?xt.verb:Lr[Jt][1]}),t("div",{},Et))}),...xt.has.length?[]:[t("p",{className:"dim",textContent:ot?"\u05D0\u05D9\u05DF \u05D4\u05D1\u05D3\u05DC \u05D1\u05D9\u05DF \u05D4\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4 \u05DC\u05DE\u05D1\u05D8 \u05E9\u05DC\u05E4\u05E0\u05D9\u05D5, \u05D5\u05DC\u05DB\u05DF \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05D6\u05D6.":"\u05D0\u05D9\u05DF \u05DE\u05D4 \u05DC\u05D4\u05E0\u05E4\u05D9\u05E9 \u05DB\u05D0\u05DF: \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05E0\u05E6\u05D1\u05E2 \u05D0\u05E3 \u05D2\u05D5\u05E3 \u05D5\u05DC\u05D0 \u05E0\u05D5\u05E1\u05E4\u05D5 \u05E1\u05D9\u05DE\u05D5\u05E0\u05D9\u05DD."})]),wt()}function gt(){let ot=F(_)[0],xt=A().schemes[ot],Nt=E(),Dt=(Et,_e)=>o(()=>{A().video={...A().video,[Et]:_e}},"film"),Jt=(Et,..._e)=>t("section",{},t("h2",{textContent:Et}),t("div",{className:"body"},..._e));f("#panel").replaceChildren(Jt(`\u05D4\u05E9\u05DC\u05D1: ${xt.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD"}`,e("\u05DE\u05E9\u05DA",n(I(ot),1,12,.5,Et=>{let _e=F(_)[1];V(ot).dur=Et,_=L(ot)+Math.min(.999,_e)*Et,i.after("film"),f("#len").textContent=`${Qs(Et)} \u05E9\u05E0\u05D9\u05D5\u05EA`})),t("p",{id:"len",className:"dim",textContent:`${Qs(I(ot))} \u05E9\u05E0\u05D9\u05D5\u05EA`}),t("button",{textContent:"\u05E0\u05D9\u05D2\u05D5\u05DF \u05D4\u05E9\u05DC\u05D1 \u05D4\u05D6\u05D4",onclick:()=>{_=L(ot),yt(L(ot)+I(ot))}}),...(xt.vid||{}).t?[t("button",{className:"ghost",textContent:"\u05D4\u05D7\u05D6\u05E8\u05EA \u05D4\u05EA\u05D6\u05DE\u05D5\u05DF \u05D4\u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9",onclick:()=>{o(()=>{delete xt.vid.t},"film")}})]:[]),Jt("\u05E0\u05E4\u05D7\u05D9\u05DD",t("p",{textContent:"\u05E1\u05D3\u05E8"}),s({seq:"\u05D1\u05D6\u05D4 \u05D0\u05D7\u05E8 \u05D6\u05D4",all:"\u05DB\u05D5\u05DC\u05DD \u05D9\u05D7\u05D3"},Nt.order,Et=>Dt("order",Et)),r("\u05D7\u05E5 \u05DE\u05DC\u05D5\u05D5\u05D4 \u05DB\u05DC \u05E0\u05E4\u05D7 \u05E9\u05D2\u05D3\u05DC \u05D0\u05D5 \u05E7\u05D8\u05DF",Nt.arrow,Et=>Dt("arrow",Et)),...Nt.arrow?[t("div",{className:"paint"},a("line","\u05E6\u05D1\u05E2 \u05D4\u05D7\u05E5",Nt.color,Et=>{A().video={...A().video,color:Et},i.after("film",!0)}))]:[],t("p",{className:"dim",textContent:'\u05DB\u05D3\u05D9 \u05E9\u05E0\u05E4\u05D7 \u05D9\u05D2\u05D1\u05D4 \u05D0\u05D5 \u05D9\u05D5\u05E0\u05DE\u05DA \u05D1\u05D9\u05DF \u05E9\u05DC\u05D1\u05D9\u05DD: \u05D1\u05DE\u05E6\u05D1 \u05E1\u05D8\u05D9\u05DC\u05E1 \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5 \u05D5\u05E7\u05D5\u05D1\u05E2\u05D9\u05DD \u05EA\u05D7\u05EA "\u05E6\u05D1\u05D9\u05E2\u05D4" \u05D0\u05EA \u05D4\u05D2\u05D5\u05D1\u05D4 \u05E9\u05DC\u05D5 \u05D1\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4.'})),Jt("\u05E1\u05D9\u05D5\u05DD \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF",r("\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8 \u05E0\u05E1\u05D2\u05E8 \u05E1\u05D1\u05D9\u05D1 \u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8",Nt.line,Et=>Dt("line",Et))))}function kt(ot){if(u){if(H()!==p){if(ot){clearTimeout(kt.t),kt.t=setTimeout(()=>kt(),250);return}Bt();let xt=_;q(),_=Math.min(xt,R())}_=Math.min(_,R()),ut(),ot?M.cards.querySelectorAll("small").forEach((xt,Nt)=>{xt.textContent=`${Qs(I(Nt))} \u05E9\u05E0'`}):(Ot(),(!document.activeElement||document.activeElement.type!=="range")&&gt()),wt()}}function Oe(){if(!(u||!A())){if(u=!0,document.body.classList.add("film"),l("\u05DE\u05DB\u05D9\u05DF \u05D0\u05EA \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF\u2026"),!M){let ot=t("button",{className:"play",onclick:()=>m?Bt():yt()}),xt=t("input",{type:"range",min:0,step:.01,"aria-label":"\u05DE\u05D9\u05E7\u05D5\u05DD \u05D1\u05E1\u05E8\u05D8\u05D5\u05DF",oninput:Nt=>tt(+Nt.target.value)});M={play:ot,scrub:xt,time:t("b"),all:t("span",{className:"dim"}),cards:t("div",{className:"steps"}),rows:t("div",{className:"tracks"})},f("#film").append(t("div",{className:"top"},ot,M.time,M.all,xt),M.cards,M.rows)}f("#film").hidden=!1,f("#panel").replaceChildren(),setTimeout(()=>{if(!u)return;let ot=T();b=ot.camData,i.angle(),i.fit(),w=ot.bag();try{q(),_=0,ut(),Ot(),gt(),c("")}catch(xt){throw zt(),c("\u05D4\u05DB\u05E0\u05EA \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF \u05E0\u05DB\u05E9\u05DC\u05D4: "+xt.message,!0),xt}finally{l("")}},60)}}function zt(){u&&(u=!1,m=!1,clearTimeout(kt.t),J(),w=null,d=[],M.cards.replaceChildren(),M.rows.replaceChildren(),f("#film").hidden=!0,document.body.classList.remove("film"),b&&T().setCamera(b),b=null,i.fit(),i.all())}return{get on(){return u},enter:Oe,leave:zt,refresh:kt,tick:et,legend:ft,key:ot=>{ot.code!=="Space"||/^(BUTTON|SELECT)$/.test(ot.target.tagName)||(ot.preventDefault(),m?Bt():yt())},seek:tt,play:yt,pause:Bt,resized(){x>=0&&T().reset()},get debug(){return{T:_,playing:m,clips:h,start:L,total:R,q:S}}}}var Rt=i=>document.querySelector(i),As=window.sketchup,it=(i,t={},...e)=>{let n=document.createElement(i);for(let s in t)s.startsWith("data-")||s.startsWith("aria-")?n.setAttribute(s,t[s]):n[s]=t[s];return n.append(...e),n},Es=(i,...t)=>{As&&As[i]&&As[i](...t)},Z,Se,at,Wt="select",jt=null,se=null,Nr=null,an=null,Ve=null,io=null,hi=!1,yi=[],I_,ir=null,Jl="#e2553d",so="#e2553d",Kl=null,ql="person",K_=[],wm={color:"#2f7f9e",letter:"\u05D0"},jl={shape:"rect",stand:!1,stem:!0,w:0,d:0,fill:"#f2b26b",line:"#1f2a33",lw:1.5},Tm=!1,j_={tree:{what:"tree",gap:8,h:7,color:"#5f8f86"},man:{what:"man",gap:5,h:1.75,color:"#737b82"}},Yl={text:"\u05E9\u05DD \u05D4\u05E8\u05D7\u05D5\u05D1",size:2.2,color:"#3a3f44",bg:"#ffffff",plate:!1,stand:!1,stem:!0},wf=j_.tree,le=()=>at.schemes[at.cur],Gn=i=>le().items.find(t=>t.id===i),Mf,L_;window.AXO={begin(i){L_=i,Mf=[]},chunk(i){Mf.push(i)},end(){let i=JSON.parse(Mf.join(""));Mf=null,L_==="scene"?WT(i):XT(i)},error(i){hi=!1,rs(""),Fe("\u05E9\u05D2\u05D9\u05D0\u05D4: "+i,!0)},exportReady(i){If&&If(i)}};function WT(i){cn&&cn.on&&Em(!1);let t=!at;try{Se=zm(i)}catch(r){return AXO.error(r.message)}let e=t||"state"in i,n=Z.camData;Z.setModel(Se),Z.setCamera(i.cam),Lf={w:i.cam.w,h:i.cam.h},e&&(Tf=null),("state"in i||t)&&(at=Vm(i.state,i.office),yi=[],ir=at.fillTypes[0].id,Kl=at.arrowTypes[0].id,at.style.az===null&&(at.style.az=Z.sunBearing()),at.icons.length&&dm(at.icons).then(()=>{je("marks"),Vt()})),K_=f_(Se),e?ic=i.cam:(le().cam||at.cam)&&Nf(n),se=jt=null,Ie=[],Ni="",ti=new Set,er.key="",rs(""),Df(),tc(),sc();let s=ZT();Se.tris?s?Fe(`${s} \u05E6\u05D1\u05D9\u05E2\u05D5\u05EA \u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D5 \u05D1\u05DE\u05D5\u05D3\u05DC \u05D4\u05DE\u05E2\u05D5\u05D3\u05DB\u05DF: \u05D4\u05E0\u05E4\u05D7\u05D9\u05DD \u05E0\u05DE\u05D7\u05E7\u05D5 \u05D0\u05D5 \u05E0\u05D1\u05E0\u05D5 \u05DE\u05D7\u05D3\u05E9`,!0):Fe(`\u05E0\u05D8\u05E2\u05E0\u05D5 ${Se.tris.toLocaleString()} \u05DE\u05E9\u05D5\u05DC\u05E9\u05D9\u05DD`):Fe("\u05D4\u05DE\u05D5\u05D3\u05DC \u05E8\u05D9\u05E7, \u05D0\u05D5 \u05E9\u05D4\u05DB\u05D5\u05DC \u05D1\u05D5 \u05DE\u05D5\u05E1\u05EA\u05E8",!0)}var N_=0;function XT(i){at.style.sketch&&(clearTimeout(N_),N_=setTimeout(()=>Z.buildBase(at),200)),Rt("#write")&&Rt("#write").blur();let t=Z.camData;Lf={w:i.w,h:i.h},Z.setCamera(i),Z.buildMarks(at),se=null,Ur(),Math.abs(t.w/t.h-i.w/i.h)>1e-4?tc():Pe(),Fe("\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E2\u05D5\u05D3\u05DB\u05E0\u05D4")}var ic,Lf,Tf=null,Ql=i=>({eye:i.eye,target:i.target,up:i.up,persp:!!i.persp,...i.persp?{fov:i.fov}:{height:i.height}}),Im=(i,t)=>{let e=r=>[...r.eye,...r.target,...r.up,r.persp?-r.fov:r.height],n=e(i),s=e(t);return!!i.persp==!!t.persp&&n.every((r,a)=>Math.abs(r-s[a])<.001*Math.max(1,Math.abs(r)*.001))},Af=i=>i.cam||at.cam||ic,Ef=()=>!!Z.camData&&!Im(Af(le()),Z.camData),Nf=i=>Z.setCamera({...Ql(i),...Lf});function Df(){let i=le(),t=i.id+JSON.stringify(i.cam||at.cam||0);return t===Tf?!1:(Tf=t,Im(Af(i),Z.camData)?(Ur(),!1):(Nf(Af(i)),Es("follow_view",JSON.stringify(Z.camData)),Ur(),!0))}function Ur(){let i=Ef();Q_(i)}function Q_(i){let t=le(),e=t.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD",n=Rt("#cam-view");n.lastElementChild.textContent=e,n.title=i?"\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4":"\u05D6\u05D5 \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4",n.setAttribute("aria-label",`${e}, \u05D7\u05D6\u05E8\u05D4 \u05DC\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4`),Rt("#cam-save").hidden=!i}function qT(){if(Rt("#menu"))return as();let i=le(),t=(s,r)=>{Nf(s),Es("follow_view",JSON.stringify(Z.camData)),Z.buildBase(at),Z.buildMarks(at),se=null,Ur(),Pe(),Fe(Ef()?`\u05DE\u05D5\u05E6\u05D2\u05EA ${r}. "\u05E9\u05DE\u05D9\u05E8\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA" \u05EA\u05E7\u05D1\u05E2 \u05D0\u05D5\u05EA\u05D4 \u05D1\u05DE\u05D1\u05D8 "${i.name}"`:"\u05D6\u05D5 \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4 \u05E9\u05DC \u05D4\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4")},e=[["\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E9\u05D5\u05EA\u05E4\u05EA",i.cam?"":"\u05E9\u05DE\u05D5\u05E8\u05D4 \u05DB\u05D0\u05DF",()=>t(at.cam||ic,"\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E9\u05D5\u05EA\u05E4\u05EA")],...at.schemes.filter(s=>s.cam).map(s=>[s.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD",s===i?"\u05E9\u05DE\u05D5\u05E8\u05D4 \u05DB\u05D0\u05DF":"",()=>t(s.cam,`\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05DC "${s.name}"`)])];Ef()&&e.push(["\u05E9\u05DE\u05D9\u05E8\u05D4 \u05DB\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E9\u05D5\u05EA\u05E4\u05EA","",()=>{let s=Ql(Z.camData);oe(()=>{at.cam=s,delete i.cam}),Ur(),Vt(),Fe("\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E0\u05E9\u05DE\u05E8\u05D4 \u05DC\u05DB\u05DC \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD \u05E9\u05D0\u05D9\u05DF \u05DC\u05D4\u05DD \u05D6\u05D5\u05D5\u05D9\u05EA \u05DE\u05E9\u05DC\u05D4\u05DD")}]),As&&As.set_view&&e.push(["\u05E4\u05EA\u05D9\u05D7\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05E1\u05E7\u05E6'\u05D0\u05E4","",()=>Es("set_view",JSON.stringify(Ql(Z.camData)))]);let n=Rt("#cam").getBoundingClientRect();gy("\u05D1\u05D7\u05D9\u05E8\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA",e,n.left,n.bottom+4)}function YT(i,t){oe(()=>{Im(t,at.cam||ic)?delete i.cam:i.cam=Ql(t)}),Ur(),Vt(),Fe(`\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E0\u05E9\u05DE\u05E8\u05D4 \u05D1\u05DE\u05D1\u05D8 "${i.name}"`)}function $T(){Tf=null,Df()&&(Z.buildBase(at),Z.buildMarks(at)),Ur(),Pe()}function ZT(){let i=new Set;return Se.parts.forEach(t=>{t.alias?t.alias.forEach(e=>i.add(e)):t.key.split("/").reduce((e,n)=>{let s=e?e+"/"+n:n;return i.add(s),s},"")}),Se.faces.forEach(t=>i.add(to(Se.parts[t.part],t))),new Set(at.schemes.flatMap(t=>Object.keys(t.paint)).filter(t=>!i.has(t))).size}var Or=()=>{yi.push(JSON.stringify(at)),yi.length>60&&yi.shift()};function oe(i,t="all"){Or(),i(),je(t)}function je(i,t){if(cn&&cn.on){cn.refresh(t||i!=="film"),Am();return}i!=="view"&&Df()&&(i="all"),i==="view"?Z.n&&Z.present():(i!=="marks"&&Z.buildBase(at),i!=="base"&&Z.buildMarks(at)),Pe(),kf(),Am()}function Am(){clearTimeout(I_),I_=setTimeout(()=>Es("save_state",JSON.stringify(at)),250)}var cn=null;function Em(i){i===cn.on||hi||(i?(as(),document.activeElement&&document.activeElement.blur(),se=jt=Ve=null,Wt!=="select"&&Uf("select"),co(),Pe(),cn.enter()):cn.leave(),Rt("#still-mode").setAttribute("aria-pressed",!i),Rt("#film-mode").setAttribute("aria-pressed",i),i&&(Rt("#hint").textContent="\u05D2\u05D5\u05E8\u05E8\u05D9\u05DD \u05E4\u05E1 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E7\u05D3\u05D9\u05DD \u05D0\u05D5 \u05DC\u05D0\u05D7\u05E8, \u05D5\u05D0\u05EA \u05D4\u05E7\u05E6\u05D5\u05D5\u05EA \u05E9\u05DC\u05D5 \u05DB\u05D3\u05D9 \u05DC\u05E7\u05E6\u05E8 \u05D0\u05D5 \u05DC\u05D4\u05D0\u05E8\u05D9\u05DA \xB7 \u05E8\u05D5\u05D5\u05D7: \u05E0\u05D9\u05D2\u05D5\u05DF \u05D5\u05E2\u05E6\u05D9\u05E8\u05D4"))}function D_(){if(cn.on)return yi.length?(cn.pause(),at=JSON.parse(yi.pop()),cn.refresh(),Am()):void 0;if(se)return se.pts.pop(),se.pts.length||(se=null),Pe();yi.length&&(at=JSON.parse(yi.pop()),Gn(jt)||(jt=null),Ve=null,ti=new Set,je("all"),Vt(),lo())}function sc(){Df(),Z.buildBase(at),Z.buildMarks(at),lo(),Vt(),Pe(),kf()}function tc(){if(!Z.camData||hi)return;let i=Rt("#stage").getBoundingClientRect(),t=Z.camData.w/Z.camData.h,e=Math.min(i.width-32,(i.height-32)*t),n=e/t,s=Rt("#frame");s.style.width=Math.round(e)+"px",s.style.height=Math.round(n)+"px",Z.resize(e,n,Math.min(devicePixelRatio||1,2)),Rt("#over").setAttribute("viewBox",`0 0 ${Z.W} ${Z.H}`),Pe(),cn&&cn.on?cn.legend():kf()}var Fe=(i,t)=>{let e=Rt("#note");e.textContent=i,e.className=t?"bad":""},rs=i=>{Rt("#busy").textContent=i,Rt("#busy").hidden=!i},JT=()=>{oe(()=>{at.schemes.push({id:qn(),name:"\u05DE\u05D1\u05D8 "+(at.schemes.length+1),paint:{},items:[]}),at.cur=at.schemes.length-1}),jt=null,lo(),Vt()},KT=()=>{oe(()=>{let i=JSON.parse(JSON.stringify(le()));i.id=qn(),i.name+=" (\u05E2\u05D5\u05EA\u05E7)",i.items.forEach(t=>t.id=qn()),at.schemes.splice(at.cur+1,0,i),at.cur++}),jt=null,lo(),Vt()};function lo(){Q_(Ef()),Rt("#tabs").replaceChildren(...at.schemes.map((t,e)=>it("button",{textContent:t.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD","aria-pressed":e===at.cur,onclick:()=>{at.cur=e,jt=se=null,sc()}})))}var jT={select:'<path class="s" d="M6 3.5v15l4-3.6 2.6 5.6 2.4-1.1-2.6-5.5H18z"/>',area:'<path d="M11 18.500 6 20 3.500 7.500 15 3.500l3 5" stroke-dasharray="2.800 2.300"/><g class="s"><circle cx="6" cy="20" r="1.600"/><circle cx="3.500" cy="7.500" r="1.600"/><circle cx="15" cy="3.500" r="1.600"/></g><g transform="translate(9.200 8.800) scale(.64)" stroke-width="2.400"><path d="m11 3 8 8-7.500 7.500a1.500 1.500 0 0 1-2.100 0L3.900 13a1.500 1.500 0 0 1 0-2.100z"/><path class="s" d="M3.600 12h14.400l-6.800 6.600a1.400 1.400 0 0 1-1.600 0z"/><path class="s" d="M20.500 14.500s1.700 2.600 1.700 3.800a1.700 1.700 0 0 1-3.400 0c0-1.200 1.700-3.800 1.700-3.800z"/></g>',shape:'<path d="M3.500 12.500h9v8h-9z"/><circle cx="16.500" cy="15.500" r="4.700"/><path d="M11 3l4.500 7h-9z"/>',arrow:'<path d="M4 19C5 11 10 8 18 7.500"/><path d="m14 3.500 5 4-4.500 4.500"/>',vert:'<path d="M12 17V4M7.500 8.500 12 4l4.500 4.500M5 20.500h14"/>',pin:'<path d="M12 21.500s7-6.300 7-11.500a7 7 0 0 0-14 0c0 5.200 7 11.500 7 11.500z"/><circle class="s" cx="12" cy="10" r="2.300"/>',text:'<path d="M5 7.500V4.500h14v3M12 4.500v15M9 19.500h6"/>',clean:'<path d="M3 5.500h6M3 9.500h3" stroke-dasharray="2 2"/><path d="m14.500 5 6 6-8 8h-4l-3.500-3.500a1.200 1.200 0 0 1 0-1.700zM10 9.500l6 6M12.500 19h8"/>',scatter:'<circle cx="8" cy="8.500" r="5"/><path d="M8 9.500v11"/><circle class="s" cx="18" cy="9.500" r="1.800"/><path d="M18 13v4.500M15.800 14h4.400M18 17.500l-1.600 3M18 17.500l1.600 3"/>'},ty={select:["\u05D1\u05D7\u05D9\u05E8\u05D4","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D1\u05D5\u05D7\u05E8\u05EA \u05D2\u05D5\u05E3 \u05D0\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8, Shift \u05DE\u05D5\u05E1\u05D9\u05E3 \u05D2\u05D5\u05E4\u05D9\u05DD \xB7 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4: \u05DB\u05E0\u05D9\u05E1\u05D4 \u05DC\u05EA\u05D5\u05DA \u05E7\u05D1\u05D5\u05E6\u05D4, \u05D0\u05D5 \u05E2\u05E8\u05D9\u05DB\u05EA \u05D8\u05E7\u05E1\u05D8 \xB7 \u05E7\u05DC\u05D9\u05E7 \u05D9\u05DE\u05E0\u05D9 \u05E4\u05D5\u05EA\u05D7 \u05EA\u05E4\u05E8\u05D9\u05D8"],area:["\u05E6\u05D1\u05D9\u05E2\u05EA \u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05E4\u05D9\u05E0\u05D5\u05EA \u05D4\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF. Enter \u05D0\u05D5 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05DC\u05E1\u05D9\u05D5\u05DD, Esc \u05DE\u05D1\u05D8\u05DC \u05D5\u05D7\u05D5\u05D6\u05E8 \u05DC\u05D1\u05D7\u05D9\u05E8\u05D4."],shape:["\u05E6\u05D5\u05E8\u05D5\u05EA","\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E6\u05D5\u05E8\u05D4 \u05D1\u05E4\u05D0\u05E0\u05DC \u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D4\u05DE\u05E9\u05D8\u05D7: \u05E7\u05E8\u05E7\u05E2, \u05D2\u05D2 \u05D0\u05D5 \u05E7\u05D9\u05E8."],arrow:["\u05D7\u05E5","\u05D4\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4 \u05E7\u05D5\u05D1\u05E2\u05EA \u05D0\u05EA \u05D4\u05D2\u05D5\u05D1\u05D4, \u05D5\u05D4\u05E9\u05D0\u05E8 \u05E0\u05E9\u05D0\u05E8\u05D5\u05EA \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E9\u05D5\u05E8. Enter \u05D0\u05D5 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05DC\u05E1\u05D9\u05D5\u05DD."],vert:["\u05D7\u05E5 \u05D0\u05E0\u05DB\u05D9","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC, \u05D5\u05D0\u05D6 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DE\u05E2\u05DC \u05D0\u05D5 \u05DE\u05EA\u05D7\u05EA \u05DC\u05E7\u05D1\u05D9\u05E2\u05EA \u05D4\u05D0\u05D5\u05E8\u05DA \u05D5\u05D4\u05DB\u05D9\u05D5\u05D5\u05DF."],pin:["\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC \u05DE\u05E6\u05D9\u05D1\u05D4 \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF."],text:["\u05D8\u05E7\u05E1\u05D8","\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8 \u05D1\u05E6\u05D3. \u05E2\u05DC \u05D4\u05DE\u05E9\u05D8\u05D7: \u05E9\u05EA\u05D9 \u05DC\u05D7\u05D9\u05E6\u05D5\u05EA \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05DB\u05D9\u05D5\u05D5\u05DF. \u05DE\u05D5\u05DC \u05D4\u05E6\u05D5\u05E4\u05D4: \u05DC\u05D7\u05D9\u05E6\u05D4 \u05D0\u05D7\u05EA."],clean:["\u05E0\u05D9\u05E7\u05D5\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD","\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05E7\u05D5\u05D5\u05D9\u05DD \u05DE\u05D9\u05D5\u05EA\u05E8\u05D9\u05DD \u05E9\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC \u05D5\u05DE\u05D5\u05D7\u05E7\u05D9\u05DD. Delete \u05DE\u05D5\u05D7\u05E7, Esc \u05DE\u05D1\u05D8\u05DC \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05D5\u05DF."],scatter:["\u05E2\u05E6\u05D9\u05DD \u05D5\u05D0\u05E0\u05E9\u05D9\u05DD","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DC\u05D0\u05D5\u05E8\u05DA \u05E7\u05D5 \u05D5\u05BEEnter \u05DE\u05E1\u05D9\u05D9\u05DD. \u05E0\u05E7\u05D5\u05D3\u05D4 \u05D0\u05D7\u05EA \u05D5\u05BEEnter \u05DE\u05E6\u05D9\u05D1\u05D9\u05DD \u05E4\u05E8\u05D9\u05D8 \u05D1\u05D5\u05D3\u05D3."]};function Uf(i){i!==Wt&&(ti=new Set,Ue=null,rr=null,Li=!1),Wt=i,i==="clean"&&nA(),i!=="select"&&(ao&&(He.shut.paint=!0,uo()),ao=!1,oy("item")),se=null,jt=i==="select"?jt:null,Ve=null,Nr=null,Vt(),Pe()}var Ln=(i,...t)=>it("label",{className:"row"},it("span",{textContent:i}),...t),os=(i,t,e,n,s)=>{let r=!1;return it("input",{type:"range",min:t,max:e,step:n,value:i,oninput:a=>{r||(Or(),r=!0),s(+a.target.value)},onchange:()=>{r=!1}})},Ff={texFg:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.500" y="3.500" width="17" height="17" rx="1.500" fill="#fff" stroke="#1f2a33" stroke-width="1.4"/><g style="fill:var(--c)"><circle cx="8" cy="8" r="2.300"/><circle cx="16" cy="8" r="2.300"/><circle cx="12" cy="12" r="2.300"/><circle cx="8" cy="16" r="2.300"/><circle cx="16" cy="16" r="2.300"/></g></svg>',texBg:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect style="fill:var(--c)" stroke="#1f2a33" stroke-width="1.4" x="3.500" y="3.500" width="17" height="17" rx="1.500"/><g fill="#fff" stroke="none"><circle cx="8" cy="8" r="2.300"/><circle cx="16" cy="8" r="2.300"/><circle cx="12" cy="12" r="2.300"/><circle cx="8" cy="16" r="2.300"/><circle cx="16" cy="16" r="2.300"/></g></svg>',edge:'<svg viewBox="0 0 24 24"><path class="o" d="M4 20 20 4"/><path class="c" d="M4 20 20 4"/></svg>',base:'<svg viewBox="0 0 24 24"><path class="f" d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path class="l" d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>',ground:'<svg viewBox="0 0 24 24"><path class="f" d="m12 11 10 5-10 5-10-5z"/><path class="l" d="M8.5 13V6.5L12 5l3.5 1.5V13L12 14.7z" fill="#fff"/></svg>',fill:'<svg viewBox="0 0 24 24"><circle class="f" cx="12" cy="12" r="9"/></svg>',line:'<svg viewBox="0 0 24 24"><circle class="o" cx="12" cy="12" r="8"/><circle class="c" cx="12" cy="12" r="8"/></svg>',noFill:'<svg viewBox="0 0 24 24"><circle class="l" cx="12" cy="12" r="9"/><path class="no" d="M5.600 18.400 18.400 5.600"/></svg>',noLine:'<svg viewBox="0 0 24 24"><circle class="l" cx="12" cy="12" r="9" stroke-dasharray="2.500 3.200"/><path class="no" d="M5.600 18.400 18.400 5.600"/></svg>',text:'<svg viewBox="0 0 24 24"><path class="l" d="M6 5.500V3.500h12v2M12 3.500V14M9.500 14h5"/><path class="f" d="M3.500 17.500h17v4h-17z"/></svg>',tree:'<svg viewBox="0 0 24 24"><path class="l" d="M12 14v7.500"/><circle class="f" cx="12" cy="9" r="6.500"/></svg>',man:'<svg viewBox="0 0 24 24"><circle class="f" cx="12" cy="5" r="2.800"/><path class="f" d="M8 10h8v6h-1.500v6h-5v-6H8z"/></svg>',area:'<svg viewBox="0 0 24 24"><path class="f" d="M4 7 17 4l3.500 11L9 20z"/></svg>',arrow:'<svg viewBox="0 0 24 24"><path class="o" d="M4 19 18 6M10.500 5H19v8.500"/><path class="c" d="M4 19 18 6M10.500 5H19v8.500"/></svg>'},vi=(i,t,e,n)=>{let s=it("label",{className:"swatch","data-tip":t,innerHTML:Ff[i]}),r=a=>s.style.setProperty("--c",a);return s.append(QT(e,a=>{r(a),n(a)},t)),r(e),s},QT=(i,t,e)=>{let n=!1;return it("input",{type:"color",value:i,"aria-label":e,oninput:s=>{n||(Or(),n=!0),t(s.target.value)},onchange:()=>{n=!1}})},Cs=(i,t,e)=>it("label",{className:"chk"},it("input",{type:"checkbox",checked:t,onchange:n=>e(n.target.checked)}),i),Cm=(i,t,e,n)=>{let s=it("select",{"aria-label":n||"",onchange:r=>e(r.target.value)},...Object.entries(i).map(([r,a])=>it("option",{value:r,textContent:a})));return s.value=t,s},sr=(i,t,e)=>it("div",{className:"seg"},...Object.entries(i).map(([n,s])=>it("button",{textContent:s,"aria-pressed":n===t,onclick:()=>e(n)}))),Mm={solid:["\u05D0\u05D8\u05D5\u05DD",'<path d="m12 3.500 7.500 4.200v8.600L12 20.500l-7.500-4.200V7.700z" fill="currentColor"/><path d="m4.500 7.700 7.500 4.200 7.500-4.200M12 11.900v8.600" class="cut"/>'],x:["\u05E9\u05E7\u05D5\u05E3",'<path d="m12 3.500 7.500 4.200v8.600L12 20.500l-7.500-4.200V7.700zM4.500 7.700l7.500 4.200 7.500-4.200M12 11.900v8.600"/><path d="M12 3.500v8.400M4.500 16.300l7.500-4.400 7.500 4.400" stroke-dasharray="1.500 2.200" stroke-width="1.200"/>'],h:["\u05D4\u05E1\u05EA\u05E8\u05D4",'<path d="M3 12s3.300-5.500 9-5.500S21 12 21 12s-3.300 5.500-9 5.500S3 12 3 12z"/><circle cx="12" cy="12" r="2.500"/><path d="m4.500 19.500 15-15"/>'],none:["\u05E0\u05D9\u05E7\u05D5\u05D9",'<path d="m13.500 4.500 6 6-8.500 8.500H7.500L4 15.500a1.200 1.200 0 0 1 0-1.700zM9 9l6 6M11 19h9"/>']},tA=(i,t,e)=>it("div",{className:"seg looks",role:"group","aria-label":"\u05DE\u05E8\u05D0\u05D4"},...i.map(n=>it("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${Mm[n][1]}</svg>`,"data-tip":Mm[n][0],"aria-label":Mm[n][0],"data-look":n,"aria-pressed":n===t,onclick:()=>{e(n);let s=Rt(`[data-look=${n}]`);s&&s.focus({preventScroll:!0})}})));function ey(i,t,e,n,s){let r=at.schemes.some(a=>a.items.some(o=>o.type===t.id)||Object.values(a.paint).some(o=>o.t===t.id));return it("div",{className:"type"+(e?" on":"")},it("button",{className:"use",title:"\u05D1\u05D7\u05D9\u05E8\u05D4","aria-label":"\u05D1\u05D7\u05D9\u05E8\u05EA "+t.name,"aria-pressed":e,onclick:n}),vi(i===at.arrowTypes?"arrow":"area","\u05E6\u05D1\u05E2 "+t.name,t.color,a=>{t.color=a,je("all")}),it("input",{type:"text",value:t.name,"aria-label":"\u05E9\u05DD",onchange:a=>oe(()=>{t.name=a.target.value})}),it("button",{className:"x",textContent:"\xD7",title:r?"\u05D4\u05E1\u05D5\u05D2 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D5\u05DC\u05DB\u05DF \u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05D5\u05EA\u05D5":"\u05DE\u05D7\u05D9\u05E7\u05D4",disabled:r||i.length<2,onclick:()=>{oe(()=>{i.splice(i.indexOf(t),1)}),ir=at.fillTypes[0].id,Kl=at.arrowTypes[0].id,Vt()}}),...e?s:[])}function U_(i,t){return[...at.arrowTypes.map(e=>ey(at.arrowTypes,e,e.id===i,()=>t(e.id),[it("div",{className:"sub"},Cm({solid:"\u05E8\u05E6\u05D9\u05E3",dashed:"\u05DE\u05E7\u05D5\u05D5\u05E7\u05D5",dotted:"\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA"},e.dash,n=>oe(()=>{e.dash=n},"marks"),"\u05E1\u05D5\u05D2 \u05E7\u05D5"),Cm({1:"\u05E8\u05D0\u05E9 \u05D0\u05D7\u05D3",2:"\u05E9\u05E0\u05D9 \u05E8\u05D0\u05E9\u05D9\u05DD",0:"\u05D1\u05DC\u05D9 \u05E8\u05D0\u05E9"},e.heads,n=>oe(()=>{e.heads=+n},"marks"),"\u05E8\u05D0\u05E9\u05D9 \u05D7\u05E5"),Ln("\u05E2\u05D5\u05D1\u05D9",os(e.width,.4,5,.1,n=>{e.width=n,je("marks")})))])),it("button",{className:"ghost",textContent:"+ \u05E1\u05D5\u05D2 \u05D7\u05E5",onclick:()=>{let e=qn();oe(()=>at.arrowTypes.push({id:e,name:"\u05E1\u05D5\u05D2 \u05D7\u05D3\u05E9",color:"#7a5bb5",width:1.7,dash:"solid",heads:1}),"marks"),t(e)}})]}var ro=null,ny=i=>Vr(i)?"plain":cr(i)?"tex":"type";function Rm(i,t,e,n){ro||(ro={p:"dots",fg:"#8d8782",bg:"#f6f3ef",s:Math.max(.3,+(Z.unit*1.6).toPrecision(1))});let s=n?n.way:ny(t),r=[...new Set(at.schemes.flatMap(l=>[...Object.values(l.paint).map(c=>c.t),...l.items.map(c=>c.type)]).filter(Vr))].slice(-8),a=n?[...new Set([so,...r])]:r,o=n?n.now:t;return n&&s==="plain"&&!Vr(t)&&(t=so),[sr({plain:"\u05E6\u05D1\u05E2 \u05D7\u05D5\u05E4\u05E9\u05D9",type:"\u05DC\u05E4\u05D9 \u05D9\u05D9\u05E2\u05D5\u05D3",tex:"\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4"},s,l=>{l!==s&&(n?n.set(l):e(l==="plain"?so:l==="tex"?Hf(ro):ir))}),...s==="plain"?[it("div",{className:"paint wrap"},vi(i,"\u05D1\u05D7\u05D9\u05E8\u05EA \u05E6\u05D1\u05E2",t,l=>{so=l,e(l,!0)}),...a.map(l=>{let c=it("button",{className:"chip",title:"\u05E6\u05D1\u05E2 \u05E9\u05DB\u05D1\u05E8 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9","aria-label":"\u05E6\u05D1\u05E2 \u05E9\u05DB\u05D1\u05E8 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 "+l,"aria-pressed":l===o,onclick:()=>{so=l,e(l)}});return c.style.background=l,c}))]:s==="tex"?eA(cr(o)?kr(o):null,e):fA(o,e)]}function eA(i,t){i&&(ro=i);let e={...i||ro},n=Object.keys(Ls).map(()=>it("canvas")),s=()=>Z.patternPics(e.fg,e.bg,n),r=f=>{ro={...e},t(Hf(e),f)};s();let a=Math.log(.1),o=Math.log(30),l=f=>`${f<1?Math.round(f*100)+' \u05E1"\u05DE':+f.toFixed(1)+" \u05DE'"}`,c=os((Math.log(e.s)-a)/(o-a),0,1,.01,f=>{e.s=+Math.exp(a+f*(o-a)).toPrecision(2),c.previousElementSibling.textContent=`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 ${l(e.s)}`,r(!0)});return c.setAttribute("aria-label","\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DC \u05D4\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4"),[it("div",{className:"icons tex"},...Object.entries(Ls).map(([f,u],h)=>it("button",{"data-tip":u,"aria-label":u,"data-tex":f,"aria-pressed":!!i&&f===e.p,onclick:()=>{e.p=f,r();let d=Rt(`[data-tex=${f}]`);d&&d.focus({preventScroll:!0})}},n[h]))),it("div",{className:"paint"},vi("texFg","\u05E6\u05D1\u05E2 \u05D4\u05D3\u05D5\u05D2\u05DE\u05D4",e.fg,f=>{e.fg=f,s(),r(!0)}),vi("texBg","\u05E6\u05D1\u05E2 \u05D4\u05E8\u05E7\u05E2 \u05E9\u05DC \u05D4\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4",e.bg,f=>{e.bg=f,s(),r(!0)}),it("button",{className:"swatch swap",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.500h13M14.500 5 18 8.500 14.500 12M19 15.500H6M9.500 12 6 15.500 9.500 19"/></svg>',"data-tip":"\u05D4\u05D7\u05DC\u05E4\u05D4 \u05D1\u05D9\u05DF \u05D4\u05E6\u05D1\u05E2\u05D9\u05DD","aria-label":"\u05D4\u05D7\u05DC\u05E4\u05D4 \u05D1\u05D9\u05DF \u05D4\u05E6\u05D1\u05E2\u05D9\u05DD",onclick:()=>{[e.fg,e.bg]=[e.bg,e.fg],r()}})),Ln(`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 ${l(e.s)}`,c)]}var ti=new Set,Ue=null,rr=null,Li=!1,Gl=40,er={key:"",on:new Map,t:0},ec=()=>Li?Z.seenCut:Z.seen,Wl=i=>i.toLocaleString(),Sm=()=>Object.values(at.cut||{}).reduce((i,t)=>i+t.length,0);function nA(){Se.lines&&Se.lines.kind||(rs("\u05DE\u05D6\u05D4\u05D4 \u05E7\u05D5\u05D5\u05D9\u05DD\u2026"),setTimeout(()=>{let i=performance.now();c_(Se),rs(""),Wt==="clean"&&Vt(),Se.lines.ms=Math.round(performance.now()-i)},30))}function nr(i){ti=new Set(i),Vt(),Pe()}var F_={free:["\u05E7\u05D5\u05D5\u05D9\u05DD \u05EA\u05DC\u05D5\u05E9\u05D9\u05DD","\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05DC\u05D0 \u05EA\u05D5\u05D7\u05DE\u05D9\u05DD \u05E9\u05D5\u05DD \u05DE\u05E9\u05D8\u05D7",(i,t)=>i.kind[t]===1],flat:["\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05D7\u05D5\u05E6\u05D9\u05DD \u05DE\u05E9\u05D8\u05D7","\u05E7\u05D5\u05D5\u05D9\u05DD \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05D7\u05DC\u05E7\u05D9\u05DD \u05E9\u05DC \u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E9\u05D5\u05E8, \u05D1\u05D0\u05D5\u05EA\u05D5 \u05E6\u05D1\u05E2. \u05DB\u05D5\u05DC\u05DC \u05D7\u05DC\u05D5\u05E7\u05D5\u05EA \u05DE\u05DB\u05D5\u05D5\u05E0\u05D5\u05EA, \u05DC\u05DE\u05E9\u05DC \u05E7\u05D5\u05D5\u05D9 \u05E7\u05D5\u05DE\u05D5\u05EA \u05E2\u05DC \u05D7\u05D6\u05D9\u05EA",(i,t)=>i.kind[t]===2],short:["\u05E7\u05D5\u05D5\u05D9\u05DD \u05E7\u05E6\u05E8\u05D9\u05DD","\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05DB\u05DC \u05D4\u05D0\u05D5\u05E8\u05DA \u05D4\u05E8\u05E6\u05D9\u05E3 \u05E9\u05DC\u05D4\u05DD \u05E7\u05E6\u05E8 \u05DE\u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05E0\u05D1\u05D7\u05E8\u05D4",(i,t)=>i.len[t]<Gl/100]};function iA(){let i=Se.lines&&Se.lines.kind?Se.lines:null,t=ec(),e=ti.size,n=Li?"\u05D4\u05D7\u05D6\u05E8\u05EA":"\u05DE\u05D7\u05D9\u05E7\u05EA",s=Object.entries(F_).map(([r,[a,o,l]])=>[r,a,o,i&&!Li?t.filter(c=>l(i,c)):[]]);return Qn("\u05E0\u05D9\u05E7\u05D5\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD",sr({cut:"\u05DE\u05D7\u05D9\u05E7\u05D4",back:`\u05E9\u05D7\u05D6\u05D5\u05E8${Sm()?` (${Wl(Sm())})`:""}`},Li?"back":"cut",r=>{Li=r==="back",rr=null,nr([])}),...at.style.edgeW>0?[]:[it("p",{className:"warn",textContent:"\u05E2\u05D5\u05D1\u05D9 \u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05D1\u05E1\u05D2\u05E0\u05D5\u05DF \u05D4\u05D5\u05D0 0, \u05D5\u05DC\u05DB\u05DF \u05E7\u05D5\u05D5\u05D9 \u05D4\u05DE\u05D5\u05D3\u05DC \u05DC\u05D0 \u05DE\u05D5\u05E6\u05D2\u05D9\u05DD."})],it("p",{className:"dim",textContent:Li?"\u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05E0\u05DE\u05D7\u05E7\u05D5 \u05DE\u05D5\u05E4\u05D9\u05E2\u05D9\u05DD \u05D1\u05DB\u05D7\u05D5\u05DC. \u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05D0\u05EA \u05DE\u05D4 \u05E9\u05E8\u05D5\u05E6\u05D9\u05DD \u05DC\u05D4\u05D7\u05D6\u05D9\u05E8.":"\u05DC\u05D7\u05D9\u05E6\u05D4 \u05DE\u05E1\u05DE\u05E0\u05EA \u05E7\u05D5, \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05D0\u05EA \u05DB\u05DC \u05D4\u05D4\u05DE\u05E9\u05DA \u05E9\u05DC\u05D5. \u05DE\u05E1\u05D2\u05E8\u05EA \u05DC\u05E6\u05D3 \u05D9\u05DE\u05D9\u05DF \u05DE\u05E1\u05DE\u05E0\u05EA \u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05DC\u05DE\u05D9\u05DD \u05E9\u05D1\u05EA\u05D5\u05DB\u05D4, \u05D5\u05DC\u05E6\u05D3 \u05E9\u05DE\u05D0\u05DC \u05D2\u05DD \u05DB\u05DC \u05E7\u05D5 \u05E9\u05D4\u05D9\u05D0 \u05E0\u05D5\u05D2\u05E2\u05EA \u05D1\u05D5. Shift \u05D5\u05DE\u05E1\u05D2\u05E8\u05EA \u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD \u05DE\u05D4\u05E1\u05D9\u05DE\u05D5\u05DF."}),...Li?[]:[it("h3",{textContent:"\u05D6\u05D9\u05D4\u05D5\u05D9 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9"}),...s.flatMap(([r,a,o,l])=>{let c=l.length>0&&l.every(f=>ti.has(f));return[it("button",{className:"find","data-find":r,title:o,disabled:!l.length,"aria-pressed":c,onclick:()=>{let f=new Set(ti);for(let u of l)c?f.delete(u):f.add(u);nr(f),Rt(`[data-find=${r}]`).focus({preventScroll:!0})}},it("span",{textContent:a}),it("b",{textContent:i?Wl(l.length):"\u2026"})),...r==="short"?[Ln(`\u05E2\u05D3 ${Gl} \u05E1"\u05DE`,it("input",{type:"range",min:5,max:300,step:5,value:Gl,"aria-label":"\u05D0\u05D5\u05E8\u05DA \u05DE\u05E8\u05D1\u05D9 \u05E9\u05DC \u05E7\u05D5 \u05E7\u05E6\u05E8",oninput:f=>{Gl=+f.target.value,f.target.previousElementSibling.textContent=`\u05E2\u05D3 ${Gl} \u05E1"\u05DE`,Rt("[data-find=short] b").textContent=i?Wl(ec().filter(u=>F_.short[2](i,u)).length):"\u2026"},onchange:()=>Vt()}))]:[]]})],it("div",{className:"pair"},it("button",{className:"main",id:"wipe",textContent:e?`${n} ${e===1?"\u05E7\u05D5 \u05D0\u05D7\u05D3":Wl(e)+" \u05E7\u05D5\u05D5\u05D9\u05DD"}`:`${n} \u05D4\u05DE\u05E1\u05D5\u05DE\u05E0\u05D9\u05DD`,title:"Delete",disabled:!e,onclick:iy}),it("button",{textContent:"\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05E1\u05D9\u05DE\u05D5\u05DF",title:"Esc",disabled:!e,onclick:()=>nr([])})),...Li?[it("button",{className:"ghost",textContent:"\u05D4\u05D7\u05D6\u05E8\u05EA \u05DB\u05DC \u05DE\u05D4 \u05E9\u05E0\u05DE\u05D7\u05E7",disabled:!Sm(),onclick:()=>{oe(()=>{delete at.cut},"base"),nr([]),Fe("\u05DB\u05DC \u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05D4\u05D5\u05D7\u05D6\u05E8\u05D5")}})]:[],it("p",{className:"dim",textContent:"\u05D4\u05DE\u05D7\u05D9\u05E7\u05D4 \u05D7\u05DC\u05D4 \u05E2\u05DC \u05DB\u05DC \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD \u05D5\u05E2\u05DC \u05D4\u05D9\u05D9\u05E6\u05D5\u05D0. \u05D4\u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3 \u05D5\u05D4\u05E7\u05D5\u05D1\u05E5 \u05D1\u05E1\u05E7\u05E6'\u05D0\u05E4 \u05DC\u05D0 \u05DE\u05E9\u05EA\u05E0\u05D9\u05DD."}))}function iy(){let i=ti.size;if(!i)return;let t=Ii(Se),e=l_(t,[...ti],ec()),n=!Li;oe(()=>{at.cut=r_(Se,at.cut,e,n),Object.keys(at.cut).length||delete at.cut},"base"),rr=null,nr([]);let s=i===1?"\u05E7\u05D5 \u05D0\u05D7\u05D3":Wl(i)+" \u05E7\u05D5\u05D5\u05D9\u05DD";Fe(n?`${i===1?"\u05E0\u05DE\u05D7\u05E7":"\u05E0\u05DE\u05D7\u05E7\u05D5"} ${s}. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D7\u05D6\u05D9\u05E8 \u05E2\u05DD "\u05D1\u05D9\u05D8\u05D5\u05DC \u05E4\u05E2\u05D5\u05DC\u05D4" \u05D0\u05D5 \u05D1\u05DC\u05E9\u05D5\u05E0\u05D9\u05EA \u05D4\u05E9\u05D7\u05D6\u05D5\u05E8`:`${i===1?"\u05D4\u05D5\u05D7\u05D6\u05E8":"\u05D4\u05D5\u05D7\u05D6\u05E8\u05D5"} ${s}`)}function sA(){if(!Ue)return;let i=Ue,t=Ii(Se),e=ec(),n=new Set(ti);if(Ue=null,i.moved){let r=Z.linesIn(Math.min(i.x,i.x1),Math.min(i.y,i.y1),Math.max(i.x,i.x1),Math.max(i.y,i.y1),e,i.x1<i.x);for(let a of r)i.off?n.delete(a):n.add(a);return nr(n)}let s=Z.lineAt(i.x,i.y,e);if(s===null)return Pe();if(i.twice){let r=new Set(e),a=n.has(s);for(let o of rm(t,sm(t,s,l=>r.has(l)),e))a?n.add(o):n.delete(o)}else{let r=!n.has(s)&&!i.off;for(let a of rm(t,[s],e))r?n.add(a):n.delete(a)}nr(n)}function rA(i){let t=Z.cam.matrixWorld.elements.join()+Z.cam.projectionMatrix.elements.join()+Z.W,e=t===er.key,n=s=>{let r="";for(let a of s){let o=Z.ends2(a);o&&(r+=`M${o[0].toFixed(1)} ${o[1].toFixed(1)}L${o[2].toFixed(1)} ${o[3].toFixed(1)}`)}return r};if(!e)clearTimeout(er.t),er.t=setTimeout(()=>{er={key:t,on:new Map,t:0},Wt==="clean"&&Pe()},er.key?140:0);else{let s=a=>{let o=er.on.get(a);return o===void 0&&er.on.set(a,o=Z.lineSeen(a)),o},r=a=>a.length>2e4?a:a.filter(s);if(Li&&i("path",{d:n(r(Z.seenCut)),class:"gone"}),ti.size){let a=n(r([...ti]));i("path",{d:a,class:"marked halo"}),i("path",{d:a,class:"marked"})}}rr!==null&&!Ue&&i("path",{d:n([rr]),class:"nearline"}),Ue&&Ue.moved&&i("rect",{x:Math.min(Ue.x,Ue.x1),y:Math.min(Ue.y,Ue.y1),width:Math.abs(Ue.x1-Ue.x),height:Math.abs(Ue.y1-Ue.y),class:"box"+(Ue.x1<Ue.x?" touch":"")})}var Ie=[],Ni="",Cf=null,sy=()=>Ie.length>1?`\u05E0\u05D1\u05D7\u05E8\u05D5 ${Ie.length} \u05E4\u05E8\u05D9\u05D8\u05D9\u05DD \u05DE\u05D4\u05DE\u05D5\u05D3\u05DC`:Ie[0].kind==="face"?"\u05E0\u05D1\u05D7\u05E8 \u05DE\u05E9\u05D8\u05D7 \u05D0\u05D7\u05D3":Ie[0].kind==="body"?"\u05E0\u05D1\u05D7\u05E8 \u05D2\u05D5\u05E3 \u05D0\u05D7\u05D3":"\u05E0\u05D1\u05D7\u05E8\u05D4 \u05E7\u05D1\u05D5\u05E6\u05D4 \u05D0\u05D5 \u05E7\u05D5\u05DE\u05E4\u05D5\u05E0\u05E0\u05D8";function co(){Ie=[],Ni="",Cf=null,ao&&Wt==="select"&&(He.shut.paint=!0,ao=!1,uo())}function nc(i){if(!i.length)return co();let t=!Ie.length;Ie=i,Cf=null,Dr("paint")||(ao=!0,oy("paint")),t&&requestAnimationFrame(()=>{let e=Rt("[data-part=paint]");e&&Ie.length&&e.scrollIntoView({block:"nearest"})})}function aA(i,t,e){let n=Z.hit(i,t);if(!n){e||co();return}let s=Se.parts[n.part],r=Ni&&(s.key===Ni||s.key.startsWith(Ni+"/"));!e&&!r&&(Ni="");let a=s.alias&&Ie.find(c=>c.kind==="body"&&c.part===n.part),o=a||mm(Se,n,Ni),l=Ie.some(c=>c.k===o.k&&c.kind===o.kind);if(!e){l&&Ie.length===1||nc([o]);return}nc(l?Ie.filter(c=>c.k!==o.k||c.kind!==o.kind):[...Ie,o])}function oA(i,t,e){let n=Z.hit(i,t);if(!n)return;if(Se.parts[n.part].alias){let r=y_(Se,n.part);nc([...e?Ie.filter(a=>a.part!==n.part):[],r])}else{let r=Ie.length===1&&Ie[0];if(e||!r||r.kind!=="group"||!r.parts.includes(n.part))return;Ni=r.k,nc([mm(Se,n,Ni)])}Vt(),Pe()}function lA(){let i=Ie.length===1&&Ni;if(!i)return co();Ni=i.includes("/")?i.slice(0,i.lastIndexOf("/")):"",nc([gm(Se,i)])}function cA(){let i=new Set,t=new Set,e=le().paint;for(let n of Ie)for(let s of n.faces){let r=Z.look(Se.faces[s].part,s,e);i.add(r.t||""),t.add(r.m||"")}return{t:i.size===1?[...i][0]:void 0,m:t.size===1?[...t][0]:void 0}}function O_(i,t,e){let n=()=>{for(let s of Ie)v_(Se,le().paint,s,i,t,(...r)=>Z.look(...r))};e?(n(),je("base")):(oe(n,"base"),Vt())}function uA(){let i=Ie.filter(a=>a.kind!=="face"&&Ol(Se,le().paint,a).built>.3);if(!i.length)return[];let t=i.map(a=>Ol(Se,le().paint,a)),e=Math.max(...t.map(a=>a.built)),n=t[0].now,s=a=>`\u05D2\u05D5\u05D1\u05D4 ${Math.round(a*10)/10} \u05DE'`,r=Ln(s(n),os(n,Math.max(.5,Math.round(e*.05)),Math.max(30,Math.ceil(e*3)),.5,a=>{for(let o of i)lm(Se,le().paint,o,a);r.firstChild.textContent=s(a),je("all")}));return r.querySelector("input").setAttribute("aria-label","\u05D2\u05D5\u05D1\u05D4 \u05D4\u05E0\u05E4\u05D7 \u05D1\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4"),r.querySelector("input").addEventListener("change",()=>Vt()),r.title="\u05E8\u05E7 \u05D1\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4. \u05D4\u05DE\u05D5\u05D3\u05DC \u05D1\u05E1\u05E7\u05E6'\u05D0\u05E4 \u05DC\u05D0 \u05DE\u05E9\u05EA\u05E0\u05D4",[r,...t.some(a=>Math.abs(a.now-a.built)>.01)?[it("button",{className:"ghost",textContent:"\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D2\u05D5\u05D1\u05D4 \u05D4\u05DE\u05E7\u05D5\u05E8\u05D9",onclick:()=>{oe(()=>{for(let a of i)lm(Se,le().paint,a,Ol(Se,le().paint,a).built)}),Vt()}})]:[]]}function hA(){let{t:i,m:t}=cA(),e=Cf??ny(i||Jl||ir);return Qn("\u05E6\u05D1\u05D9\u05E2\u05D4",it("p",{textContent:sy()}),tA(["solid","x","h","none"],t===void 0?"":t||"solid",n=>O_(n)),...Rm("base",i||(e==="plain"?so:ir),(n,s)=>{ry(n,!0),O_("type",n,s)},{way:e,set:n=>{Cf=n,Vt()},now:i}),...uA(),it("button",{className:"ghost",textContent:"\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05D1\u05D7\u05D9\u05E8\u05D4",title:"Esc",onclick:()=>{co(),Vt(),Pe()}}))}var ry=(i,t)=>{Vr(i)||cr(i)?Jl=i:(Jl=null,ir=i),t||Vt()};function fA(i,t){return[...at.fillTypes.map(e=>ey(at.fillTypes,e,e.id===i,()=>t(e.id),[it("div",{className:"sub"},Cs("\u05D2\u05E8\u05D3\u05D9\u05D0\u05E0\u05D8",e.grad,n=>oe(()=>{e.grad=n})),Cs("\u05D1\u05DE\u05E7\u05E8\u05D0",!e.hide,n=>oe(()=>{e.hide=!n},"marks")))])),it("button",{className:"ghost",textContent:"+ \u05D9\u05D9\u05E2\u05D5\u05D3",onclick:()=>{let e=qn();oe(()=>at.fillTypes.push({id:e,name:"\u05D9\u05D9\u05E2\u05D5\u05D3 \u05D7\u05D3\u05E9",color:"#c9a227",grad:!1})),t(e)}})]}var Qn=(i,...t)=>({t:i,k:t}),Fr={views:"\u05DE\u05D1\u05D8\u05D9\u05DD \u05D5\u05E9\u05DB\u05D1\u05D5\u05EA",item:"\u05D0\u05DC\u05DE\u05E0\u05D8",paint:"\u05E6\u05D1\u05D9\u05E2\u05D4",style:"\u05E1\u05D2\u05E0\u05D5\u05DF"},$l=Object.keys(Fr),ay="axo-panel-v1",He={order:$l,gone:{},shut:{views:!0,paint:!0}},Sf=!1,ao=!1;try{let i=JSON.parse(localStorage.getItem(ay));i&&(He={order:[...i.order.filter(t=>Fr[t]),...$l.filter(t=>!i.order.includes(t))],gone:i.gone||{},shut:i.shut||{}})}catch{}var uo=()=>{try{localStorage.setItem(ay,JSON.stringify(He))}catch{}},Dr=i=>!He.gone[i]&&!He.shut[i];function oy(i){Dr(i)||(He.gone[i]&&Fe(`"${Fr[i]}" \u05D4\u05D5\u05D7\u05D6\u05E8 \u05DC\u05E4\u05D0\u05E0\u05DC`),delete He.gone[i],delete He.shut[i],uo())}function B_(i){i==="paint"&&(ao=!1),He.shut[i]?delete He.shut[i]:He.shut[i]=!0,uo(),Vt()}var ly=i=>{He.order=i,uo(),Vt()};function dA(i,t){if(i.button)return;i.preventDefault();let e=i.clientY,n=Rt(".choices"),s=h=>n.querySelector(`[data-row="${h}"]`),r=He.order.indexOf(t),a=s(He.order[1]).offsetTop-s(He.order[0]).offsetTop,o=He.order,l=!1,c=h=>{if(!l){if(Math.abs(h.clientY-e)<4)return;l=!0,n.classList.add("sorting"),s(t).classList.add("held")}let d=He.order.filter(p=>p!==t);d.splice(Math.max(0,Math.min(d.length,r+Math.round((h.clientY-e)/a))),0,t),o=d,o.forEach((p,_)=>{s(p).style.order=_+1})},f=h=>{removeEventListener("pointermove",c),removeEventListener("pointerup",f),removeEventListener("pointercancel",f),removeEventListener("keydown",u,!0),l&&(h.type==="pointerup"?ly(o):Vt())},u=h=>{h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),f(h))};addEventListener("pointermove",c),addEventListener("pointerup",f),addEventListener("pointercancel",f),addEventListener("keydown",u,!0)}function pA(i,t){let e=[...He.order],n=e.indexOf(i),s=n+t;s<0||s>=e.length||(e.splice(n,1),e.splice(s,0,i),ly(e),Rt(`[data-row="${i}"] .grab`).focus())}var cy='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',mA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/></svg>',gA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16l-6.200 7.500V19l-3.600-2v-4.500z"/></svg>';function xA(i,{t,k:e}){let n=Dr(i);return it("section",{"data-part":i},it("div",{className:"head",onclick:()=>B_(i)},it("button",{className:"fold",innerHTML:cy,title:n?"\u05E1\u05D2\u05D9\u05E8\u05D4":"\u05E4\u05EA\u05D9\u05D7\u05D4","aria-label":Fr[i],"aria-expanded":String(n),onclick:s=>{s.stopPropagation(),B_(i),Rt(`[data-part="${i}"] .fold`).focus()}}),it("h2",{textContent:t})),...n?[it("div",{className:"body"},...e)]:[])}function _A(){let i=$l.filter(t=>!He.gone[t]).length;return it("div",{className:"filter"},it("button",{id:"filter",innerHTML:gA+`<span>\u05E1\u05D9\u05E0\u05D5\u05DF${i<$l.length?` (${i} \u05DE\u05EA\u05D5\u05DA ${$l.length})`:""}</span>`,title:"\u05D0\u05D9\u05DC\u05D5 \u05D7\u05DC\u05E7\u05D9\u05DD \u05D9\u05D5\u05E4\u05D9\u05E2\u05D5 \u05D1\u05E4\u05D0\u05E0\u05DC, \u05D5\u05D1\u05D0\u05D9\u05D6\u05D4 \u05E1\u05D3\u05E8","aria-expanded":String(Sf),onclick:()=>{Sf=!Sf,Vt(),Rt("#filter").focus()}}),...Sf?[it("div",{className:"choices",role:"group","aria-label":"\u05DE\u05D4 \u05DC\u05D4\u05E6\u05D9\u05D2 \u05D1\u05E4\u05D0\u05E0\u05DC"},...He.order.map(t=>it("div",{className:"choice","data-row":t},Cs(Fr[t],!He.gone[t],e=>{e?(delete He.gone[t],delete He.shut[t]):He.gone[t]=!0,uo(),Vt()}),it("button",{className:"grab",innerHTML:mA,title:"\u05D2\u05E8\u05D9\u05E8\u05D4 \u05DC\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05E1\u05D3\u05E8","aria-label":`\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05DE\u05D9\u05E7\u05D5\u05DD \u05E9\u05DC ${Fr[t]}, \u05D7\u05E6\u05D9\u05DD \u05DC\u05DE\u05E2\u05DC\u05D4 \u05D5\u05DC\u05DE\u05D8\u05D4`,onpointerdown:e=>dA(e,t),onkeydown:e=>{(e.key==="ArrowUp"||e.key==="ArrowDown")&&(e.preventDefault(),pA(t,e.key==="ArrowUp"?-1:1))}}))))]:[])}function Vt(){document.querySelectorAll("#tools [data-t]").forEach(o=>o.setAttribute("aria-pressed",o.dataset.t===Wt)),Rt("#hint").textContent=ty[Wt][1],Ie.length&&(jt||Wt!=="select")&&co();let i=at.style,t={},e=jt&&Gn(jt),n=le();if(Dr("views")&&(t.views=AA()),e){let o=(c,f,u="marks")=>{oe(()=>{e[c]=f},u),Vt()},l=[];e.kind==="arrow"&&l.push(...U_(e.type,c=>o("type",c)),...V_(e),it("button",{textContent:"\u05D4\u05D9\u05E4\u05D5\u05DA \u05DB\u05D9\u05D5\u05D5\u05DF",onclick:()=>o("pts",[...e.pts].reverse())})),e.kind==="area"&&l.push(it("p",{textContent:`\u05E9\u05D8\u05D7: ${Math.round(LA(Z.areaLine(e))).toLocaleString()} \u05DE"\u05E8 (\u05D1\u05D4\u05D9\u05D8\u05DC)`}),...Rm("area",e.type,(c,f)=>{f?(e.type=c,je("marks")):o("type",c)}),...V_(e)),e.kind==="pin"&&l.push(J_(e.icon,c=>o("icon",c)),...Z_(e.icon,e,!0),...G_(e,c=>{oe(c,"marks"),Vt()},()=>je("marks"))),e.kind==="text"&&l.push(...z_(e,c=>{oe(c,"marks"),Vt()},()=>je("marks"))),e.kind==="shape"&&l.push(...W_(e,c=>{oe(c,"marks"),Vt()},()=>je("marks"))),e.kind==="scatter"&&l.push(...k_(e,()=>je("marks"))),l.push(RA(),vA(e),...PA(e),it("button",{className:"danger",textContent:"\u05DE\u05D7\u05D9\u05E7\u05D4",onclick:rc})),t.item=Qn({arrow:"\u05D7\u05E5 \u05E0\u05D1\u05D7\u05E8",area:"\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF \u05E0\u05D1\u05D7\u05E8",pin:"\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05E0\u05D1\u05D7\u05E8",text:"\u05D8\u05E7\u05E1\u05D8 \u05E0\u05D1\u05D7\u05E8",scatter:"\u05E9\u05D5\u05E8\u05D4 \u05E0\u05D1\u05D7\u05E8\u05EA",shape:"\u05E6\u05D5\u05E8\u05D4 \u05E0\u05D1\u05D7\u05E8\u05EA"}[e.kind],...l)}let s=()=>Ie.length?hA():Qn("\u05E6\u05D1\u05D9\u05E2\u05D4",it("p",{className:"dim",textContent:"\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05D2\u05D5\u05E3 \u05D0\u05D5 \u05DE\u05E9\u05D8\u05D7 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4, \u05D5\u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D9\u05D5\u05E4\u05D9\u05E2\u05D5 \u05DB\u05D0\u05DF. \u05D0\u05EA \u05E6\u05D1\u05E2 \u05D4\u05E7\u05E8\u05E7\u05E2 \u05DE\u05E9\u05E0\u05D9\u05DD \u05EA\u05D7\u05EA \u05E1\u05D2\u05E0\u05D5\u05DF \u2190 \u05E8\u05E7\u05E2."}),it("button",{className:"ghost",textContent:"\u05D4\u05D7\u05D6\u05E8\u05EA \u05DB\u05DC \u05D4\u05DE\u05D5\u05E1\u05EA\u05E8\u05D9\u05DD \u05D5\u05D4\u05E9\u05E7\u05D5\u05E4\u05D9\u05DD",disabled:!Object.values(n.paint).some(o=>o.m),onclick:()=>oe(()=>{for(let o in n.paint)delete n.paint[o].m,Object.keys(n.paint[o]).length||delete n.paint[o]},"base")}));Dr("paint")&&(t.paint=s()),e||(Wt==="clean"?t.item=iA():Wt==="area"?t.item=Qn("\u05E6\u05D1\u05E2 \u05D4\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF",H_(),...Rm("area",Jl||ir,ry)):Wt==="arrow"||Wt==="vert"?t.item=Qn("\u05E1\u05D5\u05D2 \u05D7\u05E5",...Wt==="arrow"?[H_()]:[],...U_(Kl,o=>{Kl=o,Vt()})):Wt==="pin"?t.item=Qn("\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF",J_(ql,o=>{ql=o,Vt()}),...Z_(ql,wm),...G_(wm,o=>{o(),Vt()},()=>{})):Wt==="shape"?(my(),t.item=Qn("\u05E6\u05D5\u05E8\u05D5\u05EA",...W_(jl,o=>{o(),Vt()},()=>{}))):Wt==="text"?t.item=Qn("\u05D8\u05E7\u05E1\u05D8",...z_(Yl,o=>{o(),se=null,Vt(),Pe()},()=>{})):Wt==="scatter"?t.item=Qn("\u05E2\u05E6\u05D9\u05DD \u05D5\u05D0\u05E0\u05E9\u05D9\u05DD",sr({tree:"\u05E2\u05E6\u05D9\u05DD",man:"\u05D0\u05E0\u05E9\u05D9\u05DD"},wf.what,o=>{wf=j_[o],Vt()}),...k_(wf,()=>{})):t.item=Qn("\u05D0\u05DC\u05DE\u05E0\u05D8",it("p",{className:"dim",textContent:Ie.length?`${sy()}. \u05E2\u05D5\u05E8\u05DB\u05D9\u05DD \u05EA\u05D7\u05EA "\u05E6\u05D1\u05D9\u05E2\u05D4". Shift \u05DE\u05D5\u05E1\u05D9\u05E3 \u05D0\u05D5 \u05DE\u05D5\u05E8\u05D9\u05D3, \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05E0\u05DB\u05E0\u05E1\u05EA \u05E4\u05E0\u05D9\u05DE\u05D4, Esc \u05D7\u05D5\u05D6\u05E8.`:"\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D2\u05D5\u05E3 \u05D0\u05D5 \u05E2\u05DC \u05D0\u05DC\u05DE\u05E0\u05D8 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4, \u05D0\u05D5 \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05DB\u05DC\u05D9 \u05DE\u05D4\u05E1\u05E8\u05D2\u05DC."}),...Rs&&Wt==="select"?[it("button",{textContent:`\u05D4\u05D3\u05D1\u05E7\u05EA "${oo(Rs.it)}" \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E7\u05D5\u05DD`,title:"Ctrl+V",onclick:zf})]:[]));let r=(o,l,c,f,u,h="base")=>Ln(o,os(i[l],c,f,u,d=>{i[l]=d,je(h)}));Dr("style")&&(t.style=Qn("\u05E1\u05D2\u05E0\u05D5\u05DF",sr(Object.fromEntries(Object.entries(ur).map(([o,l])=>[o,l.name])),i.preset,o=>{oe(()=>{Object.assign(i,ur[o],{preset:o})}),Vt()}),r("\u05DB\u05D9\u05D5\u05D5\u05DF \u05D4\u05E6\u05DC","az",0,360,1),r("\u05D2\u05D5\u05D1\u05D4 \u05D4\u05E9\u05DE\u05E9","el",15,80,1),r("\u05E2\u05D5\u05E6\u05DE\u05EA \u05E6\u05DC","shadow",0,1,.02),r("\u05E8\u05DB\u05D5\u05EA \u05E6\u05DC","blur",0,1,.02),r("\u05D4\u05E6\u05DC\u05DC\u05D4 \u05D1\u05D9\u05DF \u05E0\u05E4\u05D7\u05D9\u05DD","ao",0,1,.02),r("\u05D4\u05E6\u05DC\u05DC\u05D4 \u05E2\u05DC \u05D4\u05E4\u05D0\u05D5\u05EA","face",0,1,.02),r("\u05D8\u05D5\u05D5\u05D7 \u05D4\u05D4\u05E6\u05DC\u05DC\u05D4","reach",2,24,.5),r("\u05D7\u05D5\u05DD \u05D4\u05D0\u05D5\u05E8","warm",0,1,.02),it("div",{className:"swatches",role:"group","aria-labelledby":"sw-title"},it("span",{id:"sw-title",textContent:"\u05E6\u05D1\u05E2\u05D9\u05DD"}),it("div",{},...[["\u05E7\u05D5\u05D5\u05D9\u05DD","edge","lines"],["\u05E0\u05E4\u05D7\u05D9\u05DD","base","solids"],["\u05E8\u05E7\u05E2","ground","ground"]].map(([o,l,c])=>{let f=it("button",{className:"swatch","data-tip":o,"aria-label":o,id:c,"aria-expanded":String(io===l),innerHTML:Ff[l],onclick:()=>{io=io===l?null:l,Vt(),Rt("#"+f.id).focus()}});return f.style.setProperty("--c",i[l]),f}))),...io==="edge"?[it("div",{className:"lines",role:"group","aria-label":"\u05E7\u05D5\u05D5\u05D9\u05DD"},it("div",{className:"paint"},vi("edge","\u05E6\u05D1\u05E2 \u05D4\u05E7\u05D5",i.edge,o=>{i.edge=o,Rt("#lines").style.setProperty("--c",o),je("base")})),r("\u05E2\u05D5\u05D1\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD","edgeW",0,3,.1),r("\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8 \u05D7\u05D9\u05E6\u05D5\u05E0\u05D9","sil",0,9,.1),r("\u05E1\u05E7\u05D9\u05E6\u05EA\u05D9","sketch",0,1,.02))]:[],...io==="base"?[it("div",{className:"lines",role:"group","aria-label":"\u05E0\u05E4\u05D7\u05D9\u05DD"},it("div",{className:"paint"},vi("base","\u05E6\u05D1\u05E2 \u05D4\u05E0\u05E4\u05D7\u05D9\u05DD",i.base,o=>{i.base=o,Rt("#solids").style.setProperty("--c",o),je("base")})),Cs("\u05E6\u05D1\u05E2\u05D9\u05DD \u05DE\u05E7\u05D5\u05E8\u05D9\u05D9\u05DD \u05DE\u05D4\u05DE\u05D5\u05D3\u05DC",i.materials,o=>oe(()=>{i.materials=o},"base")))]:[],...io==="ground"?[it("div",{className:"lines",role:"group","aria-label":"\u05E8\u05E7\u05E2"},it("div",{className:"paint"},vi("ground","\u05E6\u05D1\u05E2 \u05D4\u05E8\u05E7\u05E2",i.ground,o=>{i.ground=o,Rt("#ground").style.setProperty("--c",o),je("base")})),Cs("\u05DE\u05E9\u05D8\u05D7 \u05E7\u05E8\u05E7\u05E2",i.groundOn,o=>oe(()=>{i.groundOn=o},"base")),r("\u05D3\u05D4\u05D9\u05D9\u05D4 \u05D1\u05E9\u05D5\u05DC\u05D9\u05D9\u05DD","vignette",0,1,.02,"view"),Cs("\u05DE\u05E7\u05E8\u05D0",i.legend,o=>oe(()=>{i.legend=o},"marks")))]:[]));let a=Rt("#panel").scrollTop;Rt("#panel").replaceChildren(_A(),...He.order.filter(o=>!He.gone[o]).map(o=>xA(o,t[o]||Qn(Fr[o])))),Rt("#panel").scrollTop=a}var uy=(i,t,e)=>[sr({lie:"\u05E2\u05DC \u05D4\u05DE\u05E9\u05D8\u05D7",stand:"\u05DE\u05D5\u05DC \u05D4\u05E6\u05D5\u05E4\u05D4"},i.stand?"stand":"lie",n=>{n==="stand"!=!!i.stand&&t(()=>{i.stand=n==="stand",i.id&&e(),delete i.z})}),...i.stand?[Cs("\u05E7\u05D5 \u05E9\u05DE\u05D7\u05D1\u05E8 \u05DC\u05E7\u05E8\u05E7\u05E2",i.stem!==!1,n=>t(()=>{i.stem=n}))]:[]];function z_(i,t,e){let n=()=>{let s=i.pts.map(r=>Z.toLocal(r));if(i.stand)i.pts=[Z.toWorld(s.length>1?s[0].clone().lerp(s[1],.5):s[0])];else{let r=Z.normal(i.n),a=Z.facing()[0];a.addScaledVector(r,-a.dot(r)).normalize().multiplyScalar(Z.unit*6),i.pts=[s[0].clone().sub(a),s[0].clone().add(a)].map(o=>Z.toWorld(o))}Ve=null};return[Ln("\u05D8\u05E7\u05E1\u05D8",it("input",{type:"text",value:i.text,onchange:s=>{i.id&&Or(),i.text=s.target.value,e()}})),...uy(i,t,n),Ln("\u05D2\u05D5\u05D3\u05DC",os(i.size,.6,8,.1,s=>{i.size=s,e()})),it("div",{className:"paint"},vi("text","\u05E6\u05D1\u05E2 \u05D4\u05D8\u05E7\u05E1\u05D8",i.color,s=>{i.color=s,e()}),it("i"),vi("area","\u05E6\u05D1\u05E2 \u05D4\u05E8\u05E7\u05E2",i.bg||"#ffffff",s=>{i.bg=s,i.plate=!0,Rt("[data-none=plate]").setAttribute("aria-pressed","false"),e()}),it("button",{className:"swatch",innerHTML:Ff.noFill,"data-tip":"\u05D1\u05DC\u05D9 \u05E8\u05E7\u05E2","aria-label":"\u05D1\u05DC\u05D9 \u05E8\u05E7\u05E2","data-none":"plate","aria-pressed":!i.plate,onclick:()=>{t(()=>{i.plate=!i.plate,i.bg=i.bg||"#ffffff"}),Rt("[data-none=plate]").focus()}}))]}var k_=(i,t)=>[Ln("\u05DE\u05E8\u05D5\u05D5\u05D7",os(i.gap,1.5,25,.5,e=>{i.gap=e,t()})),Ln("\u05D2\u05D5\u05D1\u05D4",os(i.h,i.what==="tree"?2:1,i.what==="tree"?18:5,.25,e=>{i.h=e,t()})),it("div",{className:"paint"},vi(i.what==="tree"?"tree":"man",i.what==="tree"?"\u05E6\u05D1\u05E2 \u05D4\u05E2\u05E6\u05D9\u05DD":"\u05E6\u05D1\u05E2 \u05D4\u05D0\u05E0\u05E9\u05D9\u05DD",i.color,e=>{i.color=e,t()}))],yA={front:["\u05D4\u05D1\u05D0\u05D4 \u05DC\u05E7\u05D3\u05DE\u05D4",'<path class="s" d="M4 4h16v2.200H4z"/><path d="M12 20V9.500M7.500 14 12 9.500l4.500 4.500"/>'],up:["\u05E7\u05D3\u05D9\u05DE\u05D4",'<path d="M12 19V6M7 11l5-5 5 5"/>'],down:["\u05D0\u05D7\u05D5\u05E8\u05D4",'<path d="M12 5v13M7 13l5 5 5-5"/>'],back:["\u05D4\u05E2\u05D1\u05E8\u05D4 \u05DC\u05E8\u05E7\u05E2",'<path class="s" d="M4 17.800h16V20H4z"/><path d="M12 4v10.500M7.500 10l4.500 4.500 4.500-4.500"/>']},hy=(i,t)=>i_(le().items,i,t,(e,n)=>Z.overlaps(e,n));function fy(i){let t=jt&&Gn(jt);if(!t)return;let e=hy(t,i);if(e===null)return Fe(i==="front"||i==="up"?"\u05D0\u05D9\u05DF \u05DE\u05E2\u05DC\u05D9\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8 \u05D7\u05D5\u05E4\u05E3":"\u05D0\u05D9\u05DF \u05DE\u05EA\u05D7\u05EA\u05D9\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8 \u05D7\u05D5\u05E4\u05E3");oe(()=>s_(le().items,t,e),"marks"),Vt()}var vA=i=>it("div",{className:"order",role:"group","aria-label":"\u05E1\u05D3\u05E8"},it("span",{textContent:"\u05E1\u05D3\u05E8"}),...Object.entries(yA).map(([t,[e,n]])=>it("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`,"data-tip":e,"aria-label":e,"data-order":t,disabled:hy(i,t)===null,onclick:()=>{fy(t);let s=Rt(`[data-order=${t}]`);s&&s.focus()}})));function V_(i){if(i.vertical)return[];let t=o=>i.kind==="area"||o>0&&o<i.pts.length-1,e=i.pts.map((o,l)=>l).filter(t),n=o=>o.every(l=>Ks(i,l))?"sharp":o.some(l=>Ks(i,l))?"":"round",s=(o,l)=>{oe(()=>dy(i,o,l==="sharp"),"marks"),Vt()},r={sharp:"\u05D7\u05D3\u05D5\u05EA",round:"\u05DE\u05E2\u05D5\u05D2\u05DC\u05D5\u05EA"},a=[];return e.length&&a.push(Ln("\u05DB\u05DC \u05D4\u05E4\u05D9\u05E0\u05D5\u05EA",sr(r,n(e),o=>s(e,o))),Ln("\u05E8\u05D3\u05D9\u05D5\u05E1",os(i.round??.7,.05,1,.05,o=>{i.round=o,je("marks")}))),Ve!==null&&t(Ve)&&a.push(Ln("\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05E9\u05E0\u05D1\u05D7\u05E8\u05D4",sr({sharp:"\u05D7\u05D3\u05D4",round:"\u05DE\u05E2\u05D5\u05D2\u05DC\u05EA"},n([Ve]),o=>s([Ve],o)))),Ve!==null&&a.push(it("button",{textContent:"\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4",disabled:i.pts.length<=Rf(i),onclick:()=>Lm(Ve)})),a}function dy(i,t,e){i.straight&&(i.pts.forEach(n=>{n[3]=1}),delete i.straight),t.forEach(n=>{i.pts[n][3]=e?1:2})}var Rf=i=>({area:3,scatter:1,pin:1})[i.kind]||2,Of=i=>["arrow","area","scatter"].includes(i.kind)&&!i.vertical;function Lm(i){let t=Gn(jt);if(t){if(t.pts.length===1)return rc();if(!Of(t)||t.pts.length<=Rf(t))return Fe(`\u05E6\u05E8\u05D9\u05DA \u05DC\u05E4\u05D7\u05D5\u05EA ${Rf(t)} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05DC\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05DB\u05D5\u05DC: \u05D1\u05D7\u05D9\u05E8\u05D4 \u05DE\u05D7\u05D3\u05E9 \u05D5\u05BEDelete`,!0);oe(()=>t.pts.splice(i,1),"marks"),Ve=Math.min(i,t.pts.length-1),Vt(),Pe()}}var H_=()=>Cs("\u05DB\u05DC \u05E0\u05E7\u05D5\u05D3\u05D4 \u05E0\u05E6\u05DE\u05D3\u05EA \u05DC\u05DE\u05E9\u05D8\u05D7 \u05E9\u05DE\u05EA\u05D7\u05EA\u05D9\u05D4",Tm,i=>{Tm=i});function G_(i,t,e){return py(pf(i,at.style.pin==="solid"),i,t,e)}function py(i,t,e,n){let s=(r,a,o,l)=>[vi(a,r,i[a],c=>{t[a]=c,t[o]&&(delete t[o],Rt(`[data-none=${a}]`).setAttribute("aria-pressed","false")),n()}),it("button",{className:"swatch",innerHTML:Ff[o],"data-tip":l,"aria-label":l,"data-none":a,"aria-pressed":!!t[o],onclick:()=>{e(()=>{t[o]?delete t[o]:t[o]=!0}),Rt(`[data-none=${a}]`).focus()}})];return[it("div",{className:"paint"},...s("\u05E6\u05D1\u05E2 \u05D4\u05DE\u05D9\u05DC\u05D5\u05D9","fill","noFill","\u05DE\u05D9\u05DC\u05D5\u05D9 \u05E9\u05E7\u05D5\u05E3"),it("i"),...s("\u05E6\u05D1\u05E2 \u05E7\u05D5 \u05D4\u05DE\u05EA\u05D0\u05E8","line","noLine","\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8 \u05E9\u05E7\u05D5\u05E3"))]}var my=()=>{if(!jl.w){let i=Math.max(1,Math.round(Z.unit*10));Object.assign(jl,{w:i,d:i})}};function W_(i,t,e){let n=Math.max(i.w,i.d,Math.ceil(Z.unit*60)),s=(a,o,l=.5,c=n,f=.5)=>Ln(a,os(i[o]||0,l,c,f,u=>{i[o]=u,e()})),r=a=>`<svg viewBox="-.62 -.62 1.24 1.24" aria-hidden="true"><path d="M${a.map(([o,l])=>o.toFixed(3)+" "+(-l).toFixed(3)).join("L")}Z"/></svg>`;return[it("div",{className:"icons shapes"},...Object.entries(gf).map(([a,[o,l]])=>it("button",{innerHTML:r(l),"data-tip":o,"aria-label":o,"aria-pressed":a===i.shape,onclick:()=>t(()=>{i.shape=a})}))),...uy(i,t,()=>{i.rot=i.stand?0:i.turn||0}),s("\u05E8\u05D5\u05D7\u05D1","w"),s(i.stand?"\u05D2\u05D5\u05D1\u05D4":"\u05D0\u05D5\u05E8\u05DA","d"),...i.id?[s("\u05E1\u05D9\u05D1\u05D5\u05D1","rot",0,360,1)]:[],...py(i,i,t,e),...i.noLine?[]:[s("\u05E2\u05D5\u05D1\u05D9 \u05D4\u05DE\u05EA\u05D0\u05E8","lw",.5,6,.1)]]}function Zl(i){let t=le(),e=hf(i),n=Kn(i,t.hide);oe(()=>{t.items.push(i),n&&delete t.hide[e]},"marks"),n&&Fe(`\u05D4\u05E9\u05DB\u05D1\u05D4 "${cm[e.slice(2)]}" \u05D4\u05D9\u05D9\u05EA\u05D4 \u05DE\u05D5\u05E1\u05EA\u05E8\u05EA \u05D1\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4 \u05D5\u05D4\u05D5\u05E6\u05D2\u05D4 \u05DE\u05D7\u05D3\u05E9`),Dr("views")&&Vt()}var MA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle class="s" cx="12" cy="12" r="2.800"/><path class="off" d="M4 20 20 4"/></svg>',tr=new Set,bf=null,X_=0;function oo(i){let t=e=>(e.find(n=>n.id===i.type)||cr(i.type)&&{name:"\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4: "+Ls[kr(i.type).p]}||{name:"\u05E6\u05D1\u05E2 \u05D7\u05D5\u05E4\u05E9\u05D9"}).name;return{pin:()=>i.icon==="letter"?`\u05D0\u05D5\u05EA ${i.letter||"\u05D0"}`:Js[i.icon]?Js[i.icon][0]:(at.icons.find(e=>e.id===i.icon)||{name:"\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF"}).name,text:()=>i.text,arrow:()=>t(at.arrowTypes),area:()=>t(at.fillTypes),shape:()=>gf[i.shape][0],scatter:()=>i.pts.length>1?"\u05E9\u05D5\u05E8\u05D4":"\u05D1\u05D5\u05D3\u05D3"}[i.kind]()}function q_(i,t=null){at.cur=i,Wt="select",se=null,Ve=null,jt=t&&Gn(t)&&!Kn(Gn(t),le().hide)?t:null,sc()}var SA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 19.500l1-4.500L16 4.500l3.500 3.500L9 18.500zM13.500 7l3.500 3.500"/></svg>',bA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 7h15M9 7V4.500h6V7M6.500 7l1 13h9l1-13M10 10.500v6M14 10.500v6"/></svg>',Xl=null;function Y_(i){Xl=i,Vt();let t=Rt(".rename");t.focus(),t.select()}async function wA(i){let t=at.schemes.find(o=>o.id===i),e=t.items.length,n=Object.keys(t.paint).length,s=[...e?[e===1?"\u05D0\u05DC\u05DE\u05E0\u05D8 \u05D0\u05D7\u05D3 \u05E9\u05E1\u05D5\u05DE\u05DF":`${e} \u05D0\u05DC\u05DE\u05E0\u05D8\u05D9\u05DD \u05E9\u05E1\u05D5\u05DE\u05E0\u05D5`]:[],...n?[n===1?"\u05E6\u05D1\u05D9\u05E2\u05D4 \u05D0\u05D7\u05EA":`${n} \u05E6\u05D1\u05D9\u05E2\u05D5\u05EA`]:[]];Rt("#sure h2").textContent=`\u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05EA \u05D4\u05DE\u05D1\u05D8 "${t.name}"?`,Rt("#sure p").textContent=(s.length?`\u05D9\u05D9\u05DE\u05D7\u05E7\u05D5 \u05D2\u05DD ${s.join(" \u05D5\u05BE")}. `:"")+'\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05D7\u05D6\u05E8 \u05E2\u05DD "\u05D1\u05D9\u05D8\u05D5\u05DC \u05E4\u05E2\u05D5\u05DC\u05D4".';let r=Rt("#sure");if(r.returnValue="",r.showModal(),await new Promise(o=>r.addEventListener("close",o,{once:!0})),r.returnValue!=="yes")return;let a=at.schemes.findIndex(o=>o.id===i);a<0||at.schemes.length<2||(a===at.cur&&(jt=se=null,Ve=null),oe(()=>{at.schemes.splice(a,1),(a<at.cur||a===at.cur&&a>0)&&at.cur--}),lo(),Vt(),Fe(`\u05D4\u05DE\u05D1\u05D8 "${t.name}" \u05E0\u05DE\u05D7\u05E7`))}var TA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.500h4l1.700-2.500h6.600L17 7.500h4v11.500H3z"/><circle cx="12" cy="13" r="3.600"/></svg>';function AA(){bf!==le().id&&(tr.delete(bf),bf=le().id,tr.add(bf));let i=l=>{Vt();let c=document.querySelector(`[data-k="${CSS.escape(l)}"]`);c&&c.focus({preventScroll:!0})},t=(l,c,f)=>{oe(()=>{f();let u=jt&&Gn(jt);u&&Kn(u,le().hide)&&(jt=null,Ve=null)},c),i(l)},e=(l,c,f,u,h,d="layer")=>it("button",{className:d,innerHTML:MA,"data-k":l,"aria-pressed":c,"aria-label":f,title:c?"\u05D4\u05E1\u05EA\u05E8\u05D4":"\u05D4\u05E6\u05D2\u05D4",onclick:u},...h?[it("span",{textContent:h})]:[]),n=(l,c)=>it("button",{className:"caret",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',"data-k":">"+l,"aria-expanded":tr.has(l),"aria-label":"\u05E4\u05EA\u05D9\u05D7\u05EA "+c,onclick:()=>{tr.has(l)?tr.delete(l):tr.add(l),i(">"+l)}}),s=at.schemes.map((l,c)=>{let f=l.hide||{},u=l.id,h=(p,_)=>t(`${u}|${p}`,_,()=>{l.hide={...l.hide},l.hide[p]?delete l.hide[p]:l.hide[p]=!0}),d=[];if(tr.has(u)){for(let[p,_]of K_)d.push(it("div",{className:"leaf"},e(`${u}|${p}`,!f[p],_,()=>h(p,"all"),_)));for(let[p,_]of Object.entries(cm)){let m="d:"+p,g=l.items.filter(w=>hf(w)===m),y=`${u}|${m}`,S={},v=g.filter(w=>w.off).length;if(!g.length)continue;let b=e(y,!f[m],_,()=>h(m,"marks"),_);if(b.append(it("small",{textContent:v&&!f[m]?`${g.length-v} \u05DE\u05EA\u05D5\u05DA ${g.length}`:g.length})),d.push(it("div",{className:"leaf"},n(y,_),b)),tr.has(y))for(let w of g){let x=oo(w),M=g.filter(E=>oo(E)===x).length>1,A=M?`${x} ${S[x]=(S[x]||0)+1}`:x,T=u+"|"+w.id;d.push(it("div",{className:"one"+(f[m]?" dim":"")},e(T,!w.off,"\u05D4\u05E6\u05D2\u05EA "+A,()=>t(T,"marks",()=>{w.off?delete w.off:w.off=!0}),"","eye"),it("button",{className:"pick",textContent:A,"aria-pressed":w.id===jt,title:"\u05D1\u05D7\u05D9\u05E8\u05D4 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4",onclick:()=>q_(c,w.id)})))}}}return it("div",{className:"view"+(c===at.cur?" on":"")},it("div",{className:"folder"},n(u,l.name),...Xl===u?[it("input",{type:"text",className:"rename",value:l.name,"aria-label":"\u05E9\u05DD \u05D4\u05DE\u05D1\u05D8",onkeydown:p=>{p.stopPropagation(),p.key==="Enter"?p.target.blur():p.key==="Escape"&&(Xl=null,i("="+u))},onblur:p=>{if(Xl!==u)return;Xl=null;let _=p.target.value.trim();_&&_!==l.name&&oe(()=>{l.name=_},"marks"),lo(),setTimeout(()=>i("="+u))}})]:[it("button",{className:"name",textContent:l.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD",title:"\u05DE\u05E2\u05D1\u05E8 \u05DC\u05DE\u05D1\u05D8","aria-pressed":c===at.cur,onclick:()=>q_(c),ondblclick:()=>Y_(u)}),it("button",{className:"act",innerHTML:SA,"data-k":"="+u,"aria-label":"\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05E9\u05DD \u05E9\u05DC "+l.name,title:"\u05E9\u05D9\u05E0\u05D5\u05D9 \u05E9\u05DD",onclick:()=>Y_(u)}),it("button",{className:"act",innerHTML:bA,"aria-label":"\u05DE\u05D7\u05D9\u05E7\u05EA "+l.name,title:at.schemes.length<2?"\u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05D9\u05E9\u05D0\u05E8 \u05DE\u05D1\u05D8 \u05D0\u05D7\u05D3":"\u05DE\u05D7\u05D9\u05E7\u05D4",disabled:at.schemes.length<2,onclick:()=>wA(u)})]),...d)}),r=le(),a=Object.keys(r.hide||{}).length||r.items.some(l=>l.off),o=it("div",{className:"tree",onscroll:l=>{X_=l.target.scrollTop}},...s);return requestAnimationFrame(()=>{o.scrollTop=X_}),Qn("\u05DE\u05D1\u05D8\u05D9\u05DD \u05D5\u05E9\u05DB\u05D1\u05D5\u05EA",it("div",{className:"pair views"},it("button",{innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>\u05DE\u05D1\u05D8 \u05D7\u05D3\u05E9</span>',title:"\u05DE\u05D1\u05D8 \u05E8\u05D9\u05E7, \u05D1\u05DC\u05D9 \u05E6\u05D1\u05D9\u05E2\u05D5\u05EA \u05D5\u05D1\u05DC\u05D9 \u05D0\u05DC\u05DE\u05E0\u05D8\u05D9\u05DD",onclick:JT}),it("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${xy.copy[2]}</svg><span>\u05E9\u05DB\u05E4\u05D5\u05DC \u05DE\u05D1\u05D8</span>`,title:`\u05E2\u05D5\u05EA\u05E7 \u05E9\u05DC "${r.name}", \u05E2\u05DD \u05D4\u05E6\u05D1\u05D9\u05E2\u05D5\u05EA, \u05D4\u05D0\u05DC\u05DE\u05E0\u05D8\u05D9\u05DD \u05D5\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA`,onclick:KT})),o,it("div",{className:"pair"},it("button",{textContent:"\u05D4\u05E6\u05D2\u05EA \u05D4\u05DB\u05D5\u05DC",title:"\u05D1\u05DE\u05D1\u05D8 \u05D4\u05E0\u05D5\u05DB\u05D7\u05D9",disabled:!a,onclick:()=>t("","all",()=>{delete r.hide,r.items.forEach(l=>{delete l.off})})}),it("button",{textContent:"\u05D4\u05D7\u05DC\u05D4 \u05E2\u05DC \u05DB\u05DC \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD",title:"\u05DE\u05E2\u05EA\u05D9\u05E7 \u05D0\u05EA \u05DE\u05E6\u05D1 \u05D4\u05E9\u05DB\u05D1\u05D5\u05EA \u05E9\u05DC \u05D4\u05DE\u05D1\u05D8 \u05D4\u05E0\u05D5\u05DB\u05D7\u05D9",disabled:at.schemes.length<2,onclick:()=>{oe(()=>at.schemes.forEach(l=>{l.hide={...r.hide}})),Fe(`\u05D0\u05D5\u05EA\u05DF \u05E9\u05DB\u05D1\u05D5\u05EA \u05DE\u05D5\u05E6\u05D2\u05D5\u05EA \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D1\u05DB\u05DC ${at.schemes.length} \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD`),Vt()}})))}var Rs=null;function Bf(){let i=jt&&Gn(jt);return i?(Rs={it:JSON.parse(JSON.stringify(i))},Fe(`\u05D4\u05D5\u05E2\u05EA\u05E7: ${oo(i)}. \u05E2\u05D5\u05D1\u05E8\u05D9\u05DD \u05DC\u05DE\u05D1\u05D8 \u05D0\u05D7\u05E8 \u05D5\u05DE\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD \u05E2\u05DD Ctrl+V`),!0):!1}function zf(){if(!Rs)return;let i=JSON.parse(JSON.stringify(Rs.it)),t=le().items.some(e=>e.kind===i.kind&&JSON.stringify(e.pts)===JSON.stringify(i.pts)&&e.icon===i.icon&&e.text===i.text&&e.shape===i.shape);delete i.z,delete i.off,i.id=qn(),Wt="select",se=null,Ve=null,Zl(i),jt=i.id,Vt(),Pe(),Fe(t?"\u05D4\u05D5\u05D3\u05D1\u05E7 \u05D1\u05D3\u05D9\u05D5\u05E7 \u05DE\u05E2\u05DC \u05D0\u05D5\u05EA\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05D5\u05EA\u05D5 \u05D4\u05E6\u05D9\u05D3\u05D4":`\u05D4\u05D5\u05D3\u05D1\u05E7 \u05D1\u05DE\u05D1\u05D8 "${le().name}", \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E7\u05D5\u05DD`)}function Nm(){if(!Bf())return!1;let i=oo(Rs.it);return rc(),Pe(),Fe(`\u05E0\u05D2\u05D6\u05E8: ${i}. \u05D4\u05D4\u05D3\u05D1\u05E7\u05D4 \u05EA\u05D7\u05D6\u05D9\u05E8 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E7\u05D5\u05DD, \u05D1\u05DB\u05DC \u05DE\u05D1\u05D8`),!0}function as(){let i=Rt("#menu");i&&i.remove()}function $_(i){if(Wt==="clean"||(as(),!at||hi))return;if(se)return Pf();let[t,e]=ac(i),n=jt&&Gn(jt),s=n&&Dm(n,t,e),r=s?jt:Z.markAt(t,e,le().items.filter(l=>!Kn(l,le().hide)));r&&(Wt!=="select"&&Uf("select"),Ve=s&&!s.add?s.i:null,jt=r,Vt(),Pe());let a=r&&Gn(r),o=[];if(a&&o.push(["\u05D4\u05E2\u05EA\u05E7\u05D4","Ctrl+C",()=>{Bf(),Vt()}],["\u05D2\u05D6\u05D9\u05E8\u05D4","Ctrl+X",Nm]),Rs&&o.push(["\u05D4\u05D3\u05D1\u05E7\u05D4","Ctrl+V",zf]),a&&Ve!==null&&a.pts.length>Rf(a)&&Of(a)){let l=Ve;o.push(["\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4","",()=>Lm(l)])}a&&o.push(["\u05DE\u05D7\u05D9\u05E7\u05D4",Ve===null?"Delete":"",()=>{rc(),Pe()}]),o.length&&gy(a?oo(a):"\u05D4\u05D3\u05D1\u05E7\u05D4",o,i.clientX,i.clientY)}function gy(i,t,e,n){let s=it("div",{id:"menu",role:"menu","aria-label":i,onkeydown:r=>{let a=[...s.children],o=a.indexOf(document.activeElement),l={ArrowDown:(o+1)%a.length,ArrowUp:(o-1+a.length)%a.length,Home:0,End:a.length-1}[r.key];l!==void 0?(r.preventDefault(),r.stopPropagation(),a[l].focus()):r.key==="Escape"||r.key==="Tab"?(r.preventDefault(),r.stopPropagation(),as()):/^(Enter| |Control|Meta|Shift|Alt)$/.test(r.key)||as()},oncontextmenu:r=>r.preventDefault()},...t.map(([r,a,o])=>it("button",{role:"menuitem",className:r==="\u05DE\u05D7\u05D9\u05E7\u05D4"?"danger":"",onclick:()=>{as(),o()}},it("span",{textContent:r}),it("kbd",{textContent:a}))));document.body.append(s),s.style.left=Math.max(4,Math.min(e,innerWidth-s.offsetWidth-4))+"px",s.style.top=Math.max(4,Math.min(n,innerHeight-s.offsetHeight-4))+"px",s.firstChild.focus({preventScroll:!0})}function EA(i){let[t,e]=ac(i),n=jt&&Gn(jt),s=n&&n.kind==="text"&&Dm(n,t,e)?jt:Z.markAt(t,e,le().items.filter(d=>!Kn(d,le().hide))),r=s&&Gn(s);if(!r||r.kind!=="text")return;an=null,jt=s,Vt(),Pe();let a=r.text,o=!1,l=!1,c=d=>{d!==r.text&&(o||(Or(),o=!0),r.text=d,je("marks"))},f=d=>{if(l)return;l=!0;let p=u.value.trim();u.remove(),d&&p&&p!==a?c(p):(o&&(r.text=a,yi.pop(),je("marks")),d&&!p&&Fe("\u05D8\u05E7\u05E1\u05D8 \u05E8\u05D9\u05E7 \u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8. \u05DC\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8: Delete")),Vt()},u=it("input",{id:"write",type:"text",value:a,dir:"auto","aria-label":"\u05E2\u05E8\u05D9\u05DB\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8",oninput:()=>{h(),u.value.trim()&&c(u.value)},onblur:()=>f(!0),onkeydown:d=>{d.stopPropagation(),(d.key==="Enter"||d.key==="Escape")&&(d.preventDefault(),f(d.key==="Enter"))}}),h=()=>{u.style.width=Math.min(innerWidth-16,Math.max(120,u.value.length*11+36))+"px",u.style.left=Math.max(8,Math.min(i.clientX-u.offsetWidth/2,innerWidth-u.offsetWidth-8))+"px"};document.body.append(u),h(),u.style.top=Math.max(8,i.clientY-u.offsetHeight-14)+"px",u.focus(),u.select()}var In=null;function CA(i){i.addEventListener("pointerdown",t=>{In=t.button===2?{x:t.clientX,y:t.clientY,down:!0}:null}),i.addEventListener("pointermove",t=>{In&&In.down&&Math.hypot(t.clientX-In.x,t.clientY-In.y)>=4&&(In.moved=!0)}),i.addEventListener("pointerup",t=>{!In||t.button!==2||(In.down=!1,In.asked&&!In.moved&&$_(t))}),i.addEventListener("pointercancel",()=>{In=null}),i.addEventListener("contextmenu",t=>{t.preventDefault(),In&&In.down?In.asked=!0:(!In||!In.moved)&&$_(t)}),addEventListener("pointerdown",t=>{t.target.closest("#menu, #cam-more")||as()},!0),addEventListener("wheel",as,!0),addEventListener("resize",as),addEventListener("blur",as)}var xy={copy:["\u05D4\u05E2\u05EA\u05E7\u05D4","Ctrl+C",'<rect x="8.500" y="8.500" width="11" height="11.500" rx="1.500"/><path d="M15.500 8.500V5.500A1.500 1.500 0 0 0 14 4H6a1.500 1.500 0 0 0-1.500 1.500V14A1.500 1.500 0 0 0 6 15.500h2.500"/>',()=>{Bf(),Vt()}],cut:["\u05D2\u05D6\u05D9\u05E8\u05D4","Ctrl+X",'<circle cx="7" cy="18" r="2.500"/><circle cx="17" cy="18" r="2.500"/><path d="M8.400 15.900 16 4M15.600 15.900 8 4"/>',Nm],paste:["\u05D4\u05D3\u05D1\u05E7\u05D4","Ctrl+V",'<path d="M9 5.500H6.500A1.500 1.500 0 0 0 5 7v12a1.500 1.500 0 0 0 1.500 1.500h11A1.500 1.500 0 0 0 19 19V7a1.500 1.500 0 0 0-1.500-1.500H15"/><rect x="9" y="3.500" width="6" height="4" rx="1"/><path d="M12 10.500v6.500m-2.700-2.700L12 17l2.700-2.700"/>',zf]},RA=()=>it("div",{className:"order",role:"group","aria-label":"\u05E2\u05E8\u05D9\u05DB\u05D4"},it("span",{textContent:"\u05E2\u05E8\u05D9\u05DB\u05D4"}),...Object.entries(xy).map(([i,[t,e,n,s]])=>it("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`,"data-tip":`${t} ${e}`,"aria-label":t,"data-clip":i,disabled:i==="paste"&&!Rs,onclick:()=>{s();let r=Rt(`[data-clip=${i}]`);r&&r.focus()}}))),PA=i=>at.schemes.length<2?[]:[Ln("\u05D4\u05E2\u05EA\u05E7\u05D4 \u05DC\u05DE\u05D1\u05D8",Cm({"":"\u05D1\u05D7\u05D9\u05E8\u05EA \u05DE\u05D1\u05D8\u2026",...Object.fromEntries(at.schemes.map((t,e)=>[e,t.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD"]).filter(([t])=>t!==at.cur).map(([t,e])=>["v"+t,e]))},"",t=>{if(!t)return;let e=at.schemes[+t.slice(1)];oe(()=>{let n=JSON.parse(JSON.stringify(i));n.id=qn(),delete n.z,e.items.push(n)},"marks"),Fe(`\u05D4\u05D5\u05E2\u05EA\u05E7 \u05DC\u05DE\u05D1\u05D8 "${e.name}"${Kn(i,e.hide)?", \u05D0\u05D1\u05DC \u05D4\u05E9\u05DB\u05D1\u05D4 \u05E9\u05DC\u05D5 \u05DE\u05D5\u05E1\u05EA\u05E8\u05EA \u05E9\u05DD":""}`),Vt()},"\u05D4\u05E2\u05EA\u05E7\u05D4 \u05DC\u05DE\u05D1\u05D8"))],Z_=(i,t,e)=>{if(i==="letter")return[Ln("\u05D0\u05D5\u05EA",it("input",{type:"text",maxLength:3,value:t.letter||"\u05D0",onchange:r=>{e&&Or(),t.letter=r.target.value.trim()||"\u05D0",je("marks")}}))];let n=at.icons.find(r=>r.id===i);if(!n)return[];let s=at.schemes.some(r=>r.items.some(a=>a.icon===i&&a.id!==(e&&t.id)));return e?[]:[it("button",{className:"ghost",textContent:"\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05D4\u05E8\u05E9\u05D9\u05DE\u05D4",disabled:s,title:s?"\u05D4\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D5\u05DC\u05DB\u05DF \u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05D5\u05EA\u05D5":"",onclick:()=>{oe(()=>{at.icons.splice(at.icons.indexOf(n),1)},"marks"),ql="person",Vt()}})]},IA=i=>it("label",{className:"add","data-tip":"\u05D4\u05D5\u05E1\u05E4\u05EA \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05E7\u05D5\u05D1\u05E5",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'},it("input",{type:"file",accept:"image/png,image/svg+xml,image/jpeg,image/webp","aria-label":"\u05D4\u05D5\u05E1\u05E4\u05EA \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05E7\u05D5\u05D1\u05E5",onchange:async t=>{let e=t.target.files[0];if(!e)return;let n;try{n={id:"u"+qn(),...await x_(e)}}catch{return Fe("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E7\u05E8\u05D5\u05D0 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5. \u05D0\u05E4\u05E9\u05E8 PNG, SVG \u05D0\u05D5 JPG",!0)}await dm([n]),oe(()=>at.icons.push(n),"marks"),i(n.id)}})),J_=(i,t)=>it("div",{className:"icons"},...[...Object.keys(Js),...at.icons.map(e=>e.id)].map(e=>{let n=it("canvas",{width:80,height:80});mf(n.getContext("2d"),e,{fill:"#ffffff",line:"#1f2a33",sign:"#1f2a33"});let s=Js[e]?Js[e][0]:at.icons.find(r=>r.id===e).name;return it("button",{title:s,"aria-label":s,"aria-pressed":e===i,onclick:()=>t(e)},n)}),IA(t)),LA=i=>Math.abs(i.reduce((t,e,n)=>{let s=i[(n+1)%i.length];return t+e.x*s.z-s.x*e.z},0))/2;function rc(){if(!jt)return;let i=jt;jt=null,oe(()=>{le().items=le().items.filter(t=>t.id!==i)},"marks"),Vt()}var ac=i=>{let t=Rt("#over").getBoundingClientRect();return[i.clientX-t.left,i.clientY-t.top]};function _y(i,t){if(Wt==="vert"&&se)return Z.onVertical(i,t,se.pts[0]);if(Wt==="text"&&se&&se.n)return Z.onSurface(i,t,se.n,se.pts[0]);let e=Z.hit(i,t,!0),n=e&&Wt!=="text"&&Wt!=="scatter"&&Z.snap(e,i,t);if(se&&(!Tm||Wt==="text")){let s=se.pts[0].y,r=Z.onPlane(i,t,s);return n&&r&&Math.abs(n.y-s)<.5?(n.y=s,n):r}return e?n||e.point:Z.onPlane(i,t,se?se.pts[se.pts.length-1].y:Se.min[1])}function Pf(){if(!se)return;let i={area:3,scatter:1}[Wt]||2,t=se.pts,e=se.n;if(se=null,t.length<i)return Pe();let n={id:qn(),kind:Wt==="area"?"area":"arrow",type:Wt==="area"?Jl||ir:Kl,pts:t.map(s=>Z.toWorld(s))};Wt==="vert"&&(n.vertical=!0),(Wt==="text"||Wt==="scatter")&&(delete n.type,Object.assign(n,{kind:Wt},Wt==="text"?{...Yl,n:e}:wf)),Zl(n)}var Ts={};function yy(i){let t=i.pts.map(s=>Z.toLocal(s)),e=t.length,n=t.map((s,r)=>({i:r,p:s,at:Z.project(s)}));if(Of(i)&&e>1)for(let s=0;s<(i.kind==="area"?e:e-1);s++){let r=t[s].clone().lerp(t[(s+1)%e],.5),a=n[s].at,o=n[(s+1)%e].at;Math.hypot(a[0]-o[0],a[1]-o[1])>34&&n.push({i:s+1,p:r,at:Z.project(r),add:!0})}return n}var Dm=(i,t,e)=>yy(i).map(n=>({...n,d:Math.hypot(n.at[0]-t,n.at[1]-e)})).filter(n=>n.d<11).sort((n,s)=>n.d-s.d)[0];function NA(){if(Rt("#note").classList.contains("bad")&&Fe(""),Wt==="clean"&&(Ue||ti.size)){Ue=null,nr([]);return}if(Wt!=="select")return Uf("select");Ve!==null?Ve=null:Ie.length?lA():jt=null,Vt(),Pe()}function DA(i){if(!at||hi||i.button)return;let[t,e]=ac(i);if(Wt==="clean"){let s=i.timeStamp-Ts.t<400&&Ts.at&&Math.hypot(Ts.at[0]-t,Ts.at[1]-e)<6;Ts={at:[t,e],t:s?0:i.timeStamp},Ue={x:t,y:e,x1:t,y1:e,off:i.shiftKey,twice:s},Rt("#over").setPointerCapture(i.pointerId);return}if(Wt==="select"){let s=jt&&Gn(jt),r=s&&Dm(s,t,e),a=o=>{an={x:t,y:e,before:JSON.stringify(at),...o},Rt("#over").setPointerCapture(i.pointerId)};if(r&&r.add)oe(()=>s.pts.splice(r.i,0,Z.toWorld(r.p)),"marks"),Ve=r.i,a({it:s,i:r.i,saved:!0});else if(r){let o=Ts.i===r.i&&Ts.id===jt&&i.timeStamp-Ts.t<400;Ts={i:r.i,id:jt,t:o?0:i.timeStamp},Ve=r.i,o&&(s.kind==="area"||s.kind==="arrow"&&!s.vertical&&r.i>0&&r.i<s.pts.length-1)?oe(()=>dy(s,[r.i],!Ks(s,r.i)),"marks"):a({it:s,i:r.i})}else{jt=i.shiftKey&&Ie.length?null:Z.markAt(t,e,le().items.filter(c=>!Kn(c,le().hide))),Ve=null;let o=jt&&Gn(jt),l=o&&(o.kind==="text"&&o.n?Z.onSurface(t,e,o.n,Z.toLocal(o.pts[0])):Z.onPlane(t,e,Z.toLocal(o.pts[0]).y));l&&a({it:o,from:l,pts:o.pts.map(c=>[...c])}),jt||aA(t,e,i.shiftKey)}Vt(),Pe();return}let n=_y(t,e);if(n){if(Wt==="pin")return Zl({id:qn(),kind:"pin",icon:ql,...wm,pts:[Z.toWorld(n)]});if(Wt==="shape"){my();let s=Z.surface(t,e),r=s?s.rot:0;return Zl({id:qn(),kind:"shape",...jl,n:s?s.n:[0,0,1],turn:r,rot:jl.stand?0:r,pts:[Z.toWorld(n)]})}if(Wt==="text"&&!se){let s=Z.surface(t,e),r=s?s.n:[0,0,1];if(Yl.stand)return Yl.text?Zl({id:qn(),kind:"text",...Yl,n:r,pts:[Z.toWorld(n)]}):Fe("\u05E7\u05D5\u05D3\u05DD \u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8 \u05D1\u05E6\u05D3",!0);se={pts:[n],n:r}}else se?n.distanceTo(se.pts[se.pts.length-1])>Z.unit*.15&&se.pts.push(n):se={pts:[n]};if((Wt==="vert"||Wt==="text")&&se.pts.length===2)return Pf();Pe()}}function UA(i){if(!at||hi)return;let[t,e]=ac(i);if(Wt==="clean")return Ue?(Ue.x1=t,Ue.y1=e,Ue.moved=Ue.moved||Math.hypot(t-Ue.x,e-Ue.y)>4,rr=null):i.buttons||(rr=Z.lineAt(t,e,ec())),Pe();if(an){if(!an.moved&&Math.hypot(t-an.x,e-an.y)<4)return;an.moved=!0,an.saved||(yi.push(an.before),yi.length>60&&yi.shift(),an.saved=!0);let{it:n,i:s}=an;if(n.kind==="shape"||n.kind==="text"&&n.stand){let[o,l]=Z.project(Z.toLocal(an.start||(an.start=n.pts[0]))),c=t-an.x+o,f=e-an.y+l,u=Z.surface(c,f),h=u?u.point:Z.onPlane(c,f,Z.toLocal(n.pts[0]).y);if(!h)return;let d=u?u.n:[0,0,1],p=!n.n||d.some((_,m)=>Math.abs(_-n.n[m])>.02);n.pts=[Z.toWorld(h)],p&&(n.n=d,n.turn=u?u.rot:0,n.kind==="shape"&&!n.stand&&(n.rot=n.turn)),je("marks");return}if(an.from){let o=n.kind==="text"&&n.n?Z.onSurface(t,e,n.n,an.from):Z.onPlane(t,e,an.from.y);if(o){let l=Z.toWorld(an.from),c=Z.toWorld(o);n.pts=an.pts.map(f=>[f[0]+c[0]-l[0],f[1]+c[1]-l[1],f[2]+c[2]-l[2],...f.slice(3)]),je("marks")}return}let r=Z.toLocal(n.pts[s]),a;if(n.vertical)a=s?Z.onVertical(t,e,Z.toLocal(n.pts[0])):Z.onPlane(t,e,r.y);else if(n.kind==="pin"){let o=Z.hit(t,e);a=o?o.point:Z.onPlane(t,e,r.y)}else n.kind==="text"&&n.n?a=Z.onSurface(t,e,n.n,r):a=Z.onPlane(t,e,r.y);if(a){let o=Z.toWorld(a);n.vertical&&!s&&(n.pts[1]=[o[0],o[1],n.pts[1][2]]),n.pts[s]=[...o,...n.pts[s].slice(3)],je("marks")}return}Nr=["area","arrow","vert","text","scatter"].includes(Wt)?_y(t,e):null,Pe()}function Pe(){let i=Rt("#over");if(!at||!Z.cam)return;i.replaceChildren(),i.dataset.tool=Wt;let t=(n,s)=>{let r=document.createElementNS("http://www.w3.org/2000/svg",n);for(let a in s)r.setAttribute(a,s[a]);return i.append(r),r};if(Wt==="clean")return rA(t);if(se){let n=[...se.pts,...Nr?[Nr]:[]].map(s=>Z.project(s));t(Wt==="area"?"polygon":"polyline",{points:n.map(s=>s.join()).join(" "),class:"draft"}),n.forEach(s=>t("circle",{cx:s[0],cy:s[1],r:4,class:"dot"}))}else if(Nr&&Wt!=="select"){let n=Z.project(Nr);t("circle",{cx:n[0],cy:n[1],r:4,class:"dot"})}if(Ie.length){let n=t("filter",{id:"ring",x:0,y:0,width:Z.W,height:Z.H,filterUnits:"userSpaceOnUse","color-interpolation-filters":"sRGB"});n.innerHTML='<feComponentTransfer in="SourceAlpha" result="a"><feFuncA type="linear" slope="8"/></feComponentTransfer><feMorphology in="a" operator="dilate" radius="2.5" result="b"/><feFlood flood-color="#0b84c4"/><feComposite operator="in" in2="b"/><feComposite operator="out" in2="a"/>';for(let s of Ie)t("path",{d:Z.unitPath(s),class:"unit",filter:"url(#ring)"})}let e=jt&&Gn(jt);if(e){e.pts.length>1&&!e.vertical&&t(e.kind==="area"?"polygon":"polyline",{points:e.pts.map(n=>Z.project(Z.toLocal(n)).join()).join(" "),class:"guide"});for(let n of yy(e)){let[s,r]=n.at;if(n.add){t("circle",{cx:s,cy:r,r:7,class:"plus"}),t("path",{d:`M${s-3.5} ${r}h7M${s} ${r-3.5}v7`,class:"plussign"});continue}let a=n.i===Ve?" on":"";Of(e)&&e.kind!=="scatter"&&Ks(e,n.i)?t("rect",{x:s-6,y:r-6,width:12,height:12,class:"grip"+a,"data-i":n.i}):t("circle",{cx:s,cy:r,r:7,class:"grip"+a,"data-i":n.i})}}}function Um(i){let t=le(),e=new Set(i?[...i.items.map(n=>n.type),...i.used]:[...t.items.filter(n=>!Kn(n,t.hide)).map(n=>n.type),...Z.used||[]]);return at.style.legend?[...at.fillTypes.filter(n=>e.has(n.id)&&!n.hide).map(n=>({t:n})),...at.arrowTypes.filter(n=>e.has(n.id)&&!n.hide).map(n=>({t:n,line:!0}))]:[]}function vy(i,t,e,n){let s=e/700,r=t-22*s,a=e-(n.length*25+8)*s;if(i.direction="rtl",i.textAlign="right",i.textBaseline="middle",i.font=`${15*s}px "Segoe UI",Arial,sans-serif`,n.length){let o=Math.max(...n.map(l=>i.measureText(l.t.name).width))+62*s;i.fillStyle="#ffffffe0",i.fillRect(r-o+11*s,a-19*s,o,(n.length*25+13)*s)}for(let{t:o,line:l}of n){if(i.fillStyle=i.strokeStyle=o.color,!l)i.fillRect(r-30*s,a-7*s,30*s,14*s);else{let c=Math.max(2,Math.min(6,o.width*2))*s;i.lineWidth=c,i.lineCap=o.dash==="dotted"?"round":"butt",i.setLineDash(o.dash==="dashed"?[c*2,c*1.2]:o.dash==="dotted"?[.01,c*1.8]:[]),i.beginPath(),i.moveTo(r-30*s,a),i.lineTo(r,a),i.stroke(),i.setLineDash([])}i.fillStyle="#23292e",i.fillText(o.name,r-40*s,a),a+=25*s}}function kf(i=Um()){if(!at||!Z.W)return;let t=Rt("#legend"),e=Math.min(devicePixelRatio||1,2);t.width=Z.W*e,t.height=Z.H*e,vy(t.getContext("2d"),t.width,t.height,i)}var If=null,My=()=>new Promise(i=>setTimeout(i,0)),bm=(i,...t)=>new Promise(e=>As[i](...t,{onCompleted:e}));async function FA(i){for(Z.resize(Z.W,Z.H,i/Z.W),Z.max=Z.samples;Z.step();)Z.n%4===0&&await My();let t=it("canvas",{width:Z.cv.width,height:Z.cv.height}),e=t.getContext("2d");return e.drawImage(Z.cv,0,0),vy(e,t.width,t.height,Um()),t.toDataURL("image/png").split(",")[1]}async function Pm(i){if(hi||!at)return;hi=!0,se=null,Pe();let t=at.cur,e=+Rt("#size").value,n=[],s=Z.camData;try{if(!(As?await new Promise(a=>{If=a,Es("export_begin",le().name,i)}):!0))return Fe("\u05D4\u05D9\u05D9\u05E6\u05D5\u05D0 \u05D1\u05D5\u05D8\u05DC");for(let a=0;a<at.schemes.length;a++){if(!i&&a!==t)continue;at.cur=a,rs(`\u05DE\u05D9\u05D9\u05E6\u05D0: ${le().name}`),await My(),i&&Nf(Af(le())),Z.buildBase(at),Z.buildMarks(at);let o=await FA(e),l=`${String(a+1).padStart(2,"0")} ${le().name}`;if(n.push(o),As){await bm("export_file",l);for(let c=0;c<o.length;c+=1e6)await bm("export_chunk",o.slice(c,c+1e6));await bm("export_write")}}As&&i&&Es("export_done"),hi&&Fe(n.length>1?`\u05D9\u05D5\u05E6\u05D0\u05D5 ${n.length} \u05EA\u05DE\u05D5\u05E0\u05D5\u05EA`:"\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D9\u05D5\u05E6\u05D0\u05D4")}catch(r){Fe("\u05D4\u05D9\u05D9\u05E6\u05D5\u05D0 \u05E0\u05DB\u05E9\u05DC: "+r.message,!0)}finally{If=null,hi=!1,at.cur=t,Z.setCamera(s),rs(""),tc(),sc()}return n}function OA(){try{Z=new xf(Rt("#gl"))}catch{rs("\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05D4\u05E4\u05E2\u05D9\u05DC \u05EA\u05E6\u05D5\u05D2\u05EA \u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3 (WebGL). \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E2\u05D3\u05DB\u05DF \u05D0\u05EA \u05DE\u05E0\u05D4\u05DC \u05D4\u05D4\u05EA\u05E7\u05DF \u05E9\u05DC \u05DB\u05E8\u05D8\u05D9\u05E1 \u05D4\u05DE\u05E1\u05DA.");return}Rt("#tools").append(...Object.entries(ty).map(([t,e])=>it("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${jT[t]}</svg>`,"data-t":t,"data-tip":e[0],"aria-label":e[0],onclick:()=>Uf(t)})));let i=Rt("#over");i.addEventListener("pointerdown",DA),i.addEventListener("pointermove",UA),i.addEventListener("pointerup",()=>{an=null,sA()}),i.addEventListener("pointercancel",()=>{Ue=null,Pe()}),i.addEventListener("pointerleave",()=>{Nr=null,rr=null,Pe()}),i.addEventListener("dblclick",t=>{if(Wt!=="clean"){if(Wt!=="select")return Pf();!at||hi||(jt?EA(t):oA(...ac(t),t.shiftKey))}}),CA(i),addEventListener("keydown",t=>{if(!(!at||hi||document.querySelector("dialog[open]"))){if((t.ctrlKey||t.metaKey)&&t.code==="KeyZ"&&t.target.type!=="text")return t.preventDefault(),D_();if(cn.on)return cn.key(t);if(t.key==="Escape")return document.querySelector("dialog[open]")?void 0:(t.preventDefault(),t.target.blur&&t.target.blur(),NA());if(!(/^(INPUT|SELECT)$/.test(t.target.tagName)&&t.target.type==="text")){if((t.ctrlKey||t.metaKey)&&!t.shiftKey&&!t.altKey&&/^Key[CXV]$/.test(t.code)){(t.code==="KeyV"?Rs:!String(getSelection())&&(t.code==="KeyX"?Nm():Bf()))&&(t.preventDefault(),t.code==="KeyV"?zf():Vt());return}if((t.ctrlKey||t.metaKey)&&/^Bracket/.test(t.code)){t.preventDefault();let e=t.code==="BracketRight";return fy(t.shiftKey?e?"front":"back":e?"up":"down")}t.key==="Enter"&&se?(t.preventDefault(),Pf()):(t.key==="Delete"||t.key==="Backspace")&&(Wt==="clean"?iy():Ve!==null?Lm(Ve):rc())}}}),Rt("#cam-view").prepend(it("span",{className:"ic",innerHTML:TA})),Rt("#cam-view").onclick=$T,Rt("#cam-more").innerHTML=cy,Rt("#cam-more").onclick=qT,Rt("#cam-save").onclick=()=>YT(le(),Z.camData),Rt("#undo").onclick=D_,Rt("#view").onclick=()=>Es("refresh_view"),Rt("#refresh").onclick=()=>{rs("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05DE\u05D5\u05D3\u05DC\u2026"),setTimeout(()=>Es("refresh"),60)},Rt("#one").onclick=()=>Pm(!1),Rt("#many").onclick=()=>Pm(!0),cn=P_({el:it,row:Ln,range:os,seg:sr,check:Cs,swatch:vi,change:oe,snap:Or,after:je,busy:rs,note:Fe,fit:tc,all:sc,state:()=>at,renderer:()=>Z,legend:t=>kf(Um(t)),angle:()=>Z.setCamera({...Ql(at.cam||ic),...Lf})}),Rt("#still-mode").onclick=()=>Em(!1),Rt("#film-mode").onclick=()=>{at&&Em(!0)},new ResizeObserver(tc).observe(Rt("#stage")),(function t(e){if(cn.on)cn.tick(e);else if(at&&!hi)do Z.step();while(Z.n%3&&Z.n<Z.max);requestAnimationFrame(t)})(),rs("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05DE\u05D5\u05D3\u05DC\u2026"),setTimeout(()=>Es("ready"),60)}window.AXO.debug={get S(){return at},get R(){return Z},exportPng:Pm,get model(){return Se},units:()=>Ie,marked:()=>[...ti],get film(){return cn}};OA();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
