(()=>{var jf=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer};function tg(i){let[t,e,n]=i.origin,s=i.defs.map(d=>({...d,p:new Float32Array(jf(d.p)),f:new Uint32Array(jf(d.f)),e:new Float32Array(jf(d.e))})),r=0;for(let d of i.inst)r+=s[d.d].f.length;let a=new Float32Array(r*9),o=new Uint32Array(r),l=[],c=[],h=0;for(let d of i.inst){let p=s[d.d],_=d.t,g=p.o,m=(x,S,A,T)=>{let E=x[S]+g[0],I=x[S+1]+g[1],P=x[S+2]+g[2],N=_[15]||1,F=(_[0]*E+_[4]*I+_[8]*P+_[12])/N-t,H=(_[1]*E+_[5]*I+_[9]*P+_[13])/N-e,G=(_[2]*E+_[6]*I+_[10]*P+_[14])/N-n;A[T]=F*.0254,A[T+1]=G*.0254,A[T+2]=-H*.0254},y=l.length,M=h,v=d.k?null:V_(p),b=c.length,w=x=>c.push({key:x,y0:1/0,y1:-1/0,edges:[],edgeIds:[],alias:null,layers:d.l||[],edgeLayers:p.el?[]:null});if(v)for(let x=0;x<v.n;x++)w("r"),c[b+x].alias=[];else w(d.k);if(p.fp.forEach((x,S)=>{let A=b+(v?v.face[S]:0);v&&c[A].alias.push("r"+x),l.push({part:A,pid:x,layer:p.fl?p.fl[S]:-1,color:p.fc[S]>=0?p.fc[S]:d.c})}),v)for(let x=b;x<c.length;x++){let S=c[x].alias;c[x].key=S.length?S[0]:"r-edges"}for(let x=0;x<p.f.length;x++,h++){for(let A=0;A<3;A++)m(p.p,(x*3+A)*3,a,h*9+A*3);o[h]=y+p.f[x];let S=c[l[o[h]].part];for(let A=1;A<9;A+=3)S.y0=Math.min(S.y0,a[h*9+A]),S.y1=Math.max(S.y1,a[h*9+A])}for(let x=0;x<p.e.length;x+=6){let S=[0,0,0,0,0,0];m(p.e,x,S,0),m(p.e,x+3,S,3);let A=v?v.at(p.e,x):0,T=c[b+A];T.edges.push(...S),T.edgeIds.push(p.ep?p.ep[x/6]:x/6),T.edgeLayers&&T.edgeLayers.push(p.el[x/6])}}let u=[1/0,1/0,1/0],f=[-1/0,-1/0,-1/0];for(let d=0;d<a.length;d++){let p=d%3;a[d]<u[p]&&(u[p]=a[d]),a[d]>f[p]&&(f[p]=a[d])}return{names:i.names||{},layers:i.layers||[],pos:a,triFace:o,faces:l,parts:c,min:u,max:f,tris:r,origin:[t*.0254,e*.0254,n*.0254]}}function V_(i){let t=new Map,e=[],n=(f,d)=>`${Math.round(f[d]*1e3)},${Math.round(f[d+1]*1e3)},${Math.round(f[d+2]*1e3)}`,s=f=>{let d=t.get(f);return d===void 0&&(d=e.length,e.push(d),t.set(f,d)),d},r=f=>{for(;e[f]!==f;)e[f]=e[e[f]],f=e[f];return f},a=(f,d)=>{e[r(f)]=r(d)},o=new Array(i.fp.length).fill(-1);for(let f=0;f<i.f.length;f++){let d=s(n(i.p,f*9)),p=s(n(i.p,f*9+3)),_=s(n(i.p,f*9+6));a(d,p),a(p,_),o[i.f[f]]<0?o[i.f[f]]=d:a(o[i.f[f]],d)}for(let f=0;f<i.e.length;f+=6)a(s(n(i.e,f)),s(n(i.e,f+3)));let l=new Map,c=f=>{let d=r(f);return l.has(d)||l.set(d,l.size),l.get(d)},h=o.map(f=>c(f<0?s("none"):f)),u=(f,d)=>c(s(n(f,d)));for(let f=0;f<i.e.length;f+=6)u(i.e,f);return{face:h,at:u,n:l.size}}var zs={dots:"\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA",grid:"\u05DE\u05E9\u05D1\u05E6\u05D5\u05EA",sand:"\u05D7\u05D5\u05DC",check:"\u05E9\u05D7\u05DE\u05D8",hatch:"\u05E7\u05D5\u05D5\u05D9\u05DD \u05D0\u05DC\u05DB\u05E1\u05D5\u05E0\u05D9\u05D9\u05DD",cross:"\u05E9\u05EA\u05D9 \u05D5\u05E2\u05E8\u05D1 \u05D0\u05DC\u05DB\u05E1\u05D5\u05E0\u05D9",planks:"\u05D3\u05E7",brick:"\u05DC\u05D1\u05E0\u05D9\u05DD",hex:"\u05DE\u05E9\u05D5\u05E9\u05D9\u05DD",pebbles:"\u05D7\u05DC\u05D5\u05E7\u05D9\u05DD",grass:"\u05D3\u05E9\u05D0",waves:"\u05DE\u05D9\u05DD"},xr=i=>typeof i=="string"&&i.startsWith("tx:"),Jr=i=>{let[,t,e,n,s]=i.split(":");return{p:t in zs?t:"dots",fg:e,bg:n,s:+s||3}},Qf=i=>["tx",i.p,i.fg,i.bg,+(+i.s).toPrecision(3)].join(":"),vo=i=>Math.max(0,Object.keys(zs).indexOf(i)),Mo=`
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
`;function yc(i){if(i.frames)return i.frames;let t=i.pos,e=i.parts.map(()=>({l:0,x:1,z:0,ox:0,oz:0})),n=new Float32Array(i.tris*3);for(let s=0;s<i.tris;s++){let r=s*9,a=t[r+3]-t[r],o=t[r+4]-t[r+1],l=t[r+5]-t[r+2],c=t[r+6]-t[r],h=t[r+7]-t[r+1],u=t[r+8]-t[r+2],f=o*u-l*h,d=l*c-a*u,p=a*h-o*c,_=Math.hypot(f,d,p)||1e-9;n[s*3]=f/_,n[s*3+1]=d/_,n[s*3+2]=p/_}return i.parts.forEach((s,r)=>{let a=e[r];for(let o=0;o<s.edges.length;o+=6){let l=s.edges[o+3]-s.edges[o],c=s.edges[o+4]-s.edges[o+1],h=s.edges[o+5]-s.edges[o+2],u=Math.hypot(l,h);u>a.l+.001&&Math.abs(c)<u*.01&&Object.assign(a,{l:u,x:l/u,z:h/u,ox:s.edges[o],oz:s.edges[o+2]})}}),i.frames={N:n,best:e}}function _c(i,t,e,n,s,r,a,o){let l=i.best[t],c=i.N[e*3],h=i.N[e*3+1],u=i.N[e*3+2];if(n-=l.ox,r-=l.oz,Math.abs(h)>.7){o[0]=n*l.x+r*l.z,o[1]=n*l.z-r*l.x;return}let f=Math.hypot(c,u)||1,d=u<0||u===0&&c<0?-1:1,p=Math.sqrt(Math.max(1e-6,1-h*h));o[0]=(n*u-r*c)/f*d,o[1]=(s-a)/p}var Jn=()=>Math.random().toString(36).slice(2,9),yr={model:{name:"\u05DE\u05D0\u05E7\u05D8",edge:"#8d8782",edgeW:.7,sil:0,sketch:0,base:"#f6f3ef",ground:"#eeebe6",shadow:.6,ao:.44,face:.7,reach:9,blur:.2,warm:.35,fade:.2,halo:!0,pin:"solid",vignette:0,el:42},soft:{name:"\u05E8\u05DA \u05D5\u05E0\u05D5\u05E4\u05D9",edge:"#8b8f92",edgeW:.9,sil:0,sketch:0,base:"#ffffff",ground:"#fbfaf7",shadow:.4,ao:.5,face:.5,reach:9,blur:.6,warm:.3,vignette:.5,fade:.6,halo:!1,pin:"solid"},line:{name:"\u05E7\u05D5\u05D5\u05D9",edge:"#141414",edgeW:1.4,sil:4.5,sketch:0,base:"#ffffff",ground:"#ffffff",shadow:.3,ao:0,face:0,reach:9,blur:0,warm:0,vignette:.5,fade:0,halo:!0,pin:"line"},vivid:{name:"\u05E6\u05D1\u05E2 \u05E8\u05D5\u05D5\u05D9",edge:"#4a4d52",edgeW:1,sil:2.6,sketch:0,base:"#f6f7f8",ground:"#ffffff",shadow:.34,ao:.42,face:.45,reach:9,blur:.25,warm:0,vignette:.5,fade:.25,halo:!0,pin:"solid"}},Kr=i=>typeof i=="string"&&i[0]==="#",td=(i,t)=>Kr(i)?{id:i,color:i,grad:!1}:xr(i)?{id:i,color:Jr(i).bg,grad:!1,tex:Jr(i)}:t[i],eg={id:"road",name:"\u05DB\u05D1\u05D9\u05E9",color:"#6b6967",grad:!1,hide:!0},H_=()=>({v:2,arrowTypes:[{id:"car",name:"\u05E8\u05DB\u05D1",color:"#e2553d",width:2.4,dash:"solid",heads:1},{id:"ped",name:"\u05D4\u05D5\u05DC\u05DB\u05D9 \u05E8\u05D2\u05DC",color:"#2f7f9e",width:1.7,dash:"dashed",heads:2},{id:"bike",name:"\u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD",color:"#5d9a5b",width:1.1,dash:"dotted",heads:2},{id:"serv",name:"\u05E9\u05D9\u05E8\u05D5\u05EA \u05D5\u05D7\u05D9\u05E8\u05D5\u05DD",color:"#7b8087",width:1.1,dash:"dashed",heads:1}],fillTypes:[{id:"res",name:"\u05DE\u05D2\u05D5\u05E8\u05D9\u05DD",color:"#f2b26b",grad:!1},{id:"com",name:"\u05DE\u05E1\u05D7\u05E8",color:"#d9604c",grad:!1},{id:"pub",name:"\u05E6\u05D9\u05D1\u05D5\u05E8\u05D9",color:"#5b8fc7",grad:!1},{id:"off",name:"\u05EA\u05E2\u05E1\u05D5\u05E7\u05D4",color:"#9a7fb8",grad:!1},{id:"grn",name:"\u05E9\u05D8\u05D7 \u05D9\u05E8\u05D5\u05E7",color:"#7fb069",grad:!0},eg],style:{az:null,materials:!1,preset:"model",...yr.model,groundOn:!0,legend:!0},schemes:[{id:Jn(),name:"\u05DE\u05E6\u05D1 \u05E7\u05D9\u05D9\u05DD",paint:{},items:[]}],icons:[],cur:0});function ng(i,t){let e=H_(),n=o=>{try{return o?JSON.parse(o):null}catch{return null}},s=n(i),r=n(t),a=s||r;if(a)for(let o of["arrowTypes","fillTypes"])Array.isArray(a[o])&&a[o].length&&(e[o]=a[o]);if(a&&a.style){Object.assign(e.style,a.style);let o=yr[e.style.preset]||{};for(let l in o)a.style[l]===void 0&&(e.style[l]=o[l]);if(e.style.vignette=e.style.vignette===!0?.5:+e.style.vignette||0,a.v!==2){let l=yr[e.style.preset]||yr.soft;for(let c of["shadow","ao","blur","warm"])e.style[c]=l[c];e.fillTypes.some(c=>c.id==="road")||e.fillTypes.push(eg)}}return s&&s.cam&&Array.isArray(s.cam.eye)&&(e.cam=s.cam),s&&s.cut&&typeof s.cut=="object"&&(e.cut=s.cut),s&&s.video&&typeof s.video=="object"&&(e.video=s.video),e.icons=s&&Array.isArray(s.icons)?s.icons:[],s&&Array.isArray(s.schemes)&&s.schemes.length&&(e.schemes=s.schemes,e.cur=Math.min(s.cur||0,s.schemes.length-1)),e}var n0=0,Wd=1,i0=2;var Cr=1,s0=2,Oa=3,Fi=0,Mn=1,ze=2,As=0,Ba=1,Xd=2,qd=3,Yd=4,r0=5;var Rr=100,a0=101,o0=102,l0=103,c0=104,u0=200,h0=201,f0=202,d0=203,$d=204,Zd=205,p0=206,m0=207,g0=208,x0=209,y0=210,_0=211,v0=212,M0=213,S0=214,au=0,ou=1,lu=2,_a=3,cu=4,uu=5,va=6,hu=7,Wu=0,b0=1,w0=2,ns=0,Jd=1,Kd=2,jd=3,Qd=4,tp=5,ep=6,np=7;var ip=300,Es=301,Js=302,yl=303,_l=304,fu=1e3,Zi=1001,du=1002,ve=1003,Xu=1004;var sp=1005;var Wn=1006,T0=1007;var Pr=1008;var Qn=1009,rp=1010,ap=1011,za=1012,qu=1013,ti=1014,_n=1015,pi=1016,Yu=1017,$u=1018,Ir=1020,op=35902,lp=35899,cp=1021,up=1022,Xn=1023,Qi=1026,is=1027,Zu=1028,vl=1029,Ks=1030,Ju=1031;var Ku=1033,Ml=33776,Sl=33777,bl=33778,wl=33779,ju=35840,Qu=35841,th=35842,eh=35843,nh=36196,ih=37492,sh=37496,rh=37488,ah=37489,Tl=37490,oh=37491,lh=37808,ch=37809,uh=37810,hh=37811,fh=37812,dh=37813,ph=37814,mh=37815,gh=37816,xh=37817,yh=37818,_h=37819,vh=37820,Mh=37821,Sh=36492,bh=36494,wh=36495,Th=36283,Ah=36284,Al=36285,Eh=36286;var Oo=2300,pu=2301,su=2302,Id=2303,Ld=2400,Nd=2401,Dd=2402;var A0=3200;var El=0,E0=1,Cs="",Vn="srgb",Bo="srgb-linear",zo="linear",Ce="srgb";var ru=7680;var C0=519,R0=512,P0=513,I0=514,hp=515,L0=516,N0=517,fp=518,dp=519,pp=35044;var mp="300 es",Mi=2e3,Ma=2001;function G_(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ig(i,t){let e=i.length;for(i.push(t);e>0;){let n=e-1>>1;if(i[n]<=t)break;i[e]=i[n],e=n}i[e]=t}function sg(i){let t=i[0],e=i.pop(),n=i.length;if(n===0)return t;let s=0,r;for(;(r=2*s+1)<n&&(r+1<n&&i[r+1]<i[r]&&r++,!(i[r]>=e));)i[s]=i[r],s=r;return i[s]=e,t}var W_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(W_.Float16Array=Float16Array);function X_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function D0(){let i=ko("canvas");return i.style.display="block",i}var rg={},Sa=null;function Vo(...i){let t="THREE."+i.shift();Sa?Sa("log",t,...i):console.log(t,...i)}function U0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=U0(i);let t="THREE."+i.shift();if(Sa)Sa("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=U0(i);let t="THREE."+i.shift();if(Sa)Sa("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ji(...i){let t=i.join(" ");t in rg||(rg[t]=!0,Xt(...i))}function F0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var O0={[au]:au,[lu]:va,[cu]:cu,[_a]:uu,[ou]:ou,[va]:lu,[hu]:hu,[uu]:_a},ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ag=1234567,No=Math.PI/180,ba=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function gp(i,t){return(i%t+t)%t}function q_(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Y_(i,t,e){return i!==t?(e-i)/(t-i):0}function Do(i,t,e){return(1-e)*i+e*t}function $_(i,t,e,n){return Do(i,t,1-Math.exp(-e*n))}function Z_(i,t=1){return t-Math.abs(gp(i,t*2)-t)}function J_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function K_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function j_(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Q_(i,t){return i+Math.random()*(t-i)}function tv(i){return i*(.5-Math.random())}function ev(i){i!==void 0&&(ag=i);let t=ag+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nv(i){return i*No}function iv(i){return i*ba}function sv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function rv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Cl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function av(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ch(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Rl={DEG2RAD:No,RAD2DEG:ba,generateUUID:Rs,clamp:Qt,euclideanModulo:gp,mapLinear:q_,inverseLerp:Y_,lerp:Do,damp:$_,pingpong:Z_,smoothstep:J_,smootherstep:K_,randInt:j_,randFloat:Q_,randFloatSpread:tv,seededRandom:ev,degToRad:nv,radToDeg:iv,isPowerOfTwo:sv,ceilPowerOfTwo:rv,floorPowerOfTwo:Cl,setQuaternionFromProperEuler:av,normalize:yp,denormalize:xp},wp=class wp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wp.prototype.isVector2=!0;var dt=wp,Si=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*_;g<0&&(f=-f,d=-d,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);m=Math.sin(m*y)/M,o=Math.sin(o*y)/M,l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+_*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tp=class Tp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(og.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(og.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ed.copy(this).projectOnVector(t),this.sub(ed)}reflect(t){return this.sub(ed.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tp.prototype.isVector3=!0;var U=Tp,ed=new U,og=new Si,Ap=class Ap{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],g=s[3],m=s[6],y=s[1],M=s[4],v=s[7],b=s[2],w=s[5],x=s[8];return r[0]=a*_+o*y+l*b,r[3]=a*g+o*M+l*w,r[6]=a*m+o*v+l*x,r[1]=c*_+h*y+u*b,r[4]=c*g+h*M+u*w,r[7]=c*m+h*v+u*x,r[2]=f*_+d*y+p*b,r[5]=f*g+d*M+p*w,r[8]=f*m+d*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nd.makeScale(t,e)),this}rotate(t){return Ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nd.makeRotation(-t)),this}translate(t,e){return Ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ap.prototype.isMatrix3=!0;var Kt=Ap,nd=new Kt,lg=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cg=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ov(){let i={enabled:!0,workingColorSpace:Bo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=ya(s.r),s.g=ya(s.g),s.b=ya(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bo]:{primaries:t,whitePoint:n,transfer:zo,toXYZ:lg,fromXYZ:cg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:lg,fromXYZ:cg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),i}var ce=ov();function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ya(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jr,mu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{jr===void 0&&(jr=ko("canvas")),jr.width=t.width,jr.height=t.height;let s=jr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=jr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ko("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ms(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ms(e[n]/255)*255):e[n]=Ms(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lv=0,wa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(id(s[a].image)):r.push(id(s[a]))}else r=id(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function id(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var cv=0,sd=new U,qn=class i extends ts{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zi,s=Zi,r=Wn,a=Pr,o=Xn,l=Qn,c=i.DEFAULT_ANISOTROPY,h=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=Rs(),this.name="",this.source=new wa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sd).x}get height(){return this.source.getSize(sd).y}get depth(){return this.source.getSize(sd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ip)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fu:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case du:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fu:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case du:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=ip;qn.DEFAULT_ANISOTROPY=1;var Ep=class Ep{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(d+1)/2,b=(m+1)/2,w=(h+f)/4,x=(u+_)/4,S=(p+g)/4;return M>v&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=x/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ep.prototype.isVector4=!0;var me=Ep,gu=class extends ts{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends gu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ho=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xu=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gu=class Gu{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,g)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Qr.setFromMatrixColumn(t,0).length(),r=1/Qr.setFromMatrixColumn(t,1).length(),a=1/Qr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uv,t,hv)}lookAt(t,e,n){let s=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),ks.crossVectors(n,li),ks.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),ks.crossVectors(n,li)),ks.normalize(),vc.crossVectors(li,ks),s[0]=ks.x,s[4]=vc.x,s[8]=li.x,s[1]=ks.y,s[5]=vc.y,s[9]=li.y,s[2]=ks.z,s[6]=vc.z,s[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],y=n[3],M=n[7],v=n[11],b=n[15],w=s[0],x=s[4],S=s[8],A=s[12],T=s[1],E=s[5],I=s[9],P=s[13],N=s[2],F=s[6],H=s[10],G=s[14],K=s[3],X=s[7],rt=s[11],mt=s[15];return r[0]=a*w+o*T+l*N+c*K,r[4]=a*x+o*E+l*F+c*X,r[8]=a*S+o*I+l*H+c*rt,r[12]=a*A+o*P+l*G+c*mt,r[1]=h*w+u*T+f*N+d*K,r[5]=h*x+u*E+f*F+d*X,r[9]=h*S+u*I+f*H+d*rt,r[13]=h*A+u*P+f*G+d*mt,r[2]=p*w+_*T+g*N+m*K,r[6]=p*x+_*E+g*F+m*X,r[10]=p*S+_*I+g*H+m*rt,r[14]=p*A+_*P+g*G+m*mt,r[3]=y*w+M*T+v*N+b*K,r[7]=y*x+M*E+v*F+b*X,r[11]=y*S+M*I+v*H+b*rt,r[15]=y*A+M*P+v*G+b*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],g=t[11],m=t[15],y=l*d-c*f,M=o*d-c*u,v=o*f-l*u,b=a*d-c*h,w=a*f-l*h,x=a*u-o*h;return e*(_*y-g*M+m*v)-n*(p*y-g*b+m*w)+s*(p*M-_*b+m*x)-r*(p*v-_*w+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],g=t[14],m=t[15],y=e*o-n*a,M=e*l-s*a,v=e*c-r*a,b=n*l-s*o,w=n*c-r*o,x=s*c-r*l,S=h*_-u*p,A=h*g-f*p,T=h*m-d*p,E=u*g-f*_,I=u*m-d*_,P=f*m-d*g,N=y*P-M*I+v*E+b*T-w*A+x*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return t[0]=(o*P-l*I+c*E)*F,t[1]=(s*I-n*P-r*E)*F,t[2]=(_*x-g*w+m*b)*F,t[3]=(f*w-u*x-d*b)*F,t[4]=(l*T-a*P-c*A)*F,t[5]=(e*P-s*T+r*A)*F,t[6]=(g*v-p*x-m*M)*F,t[7]=(h*x-f*v+d*M)*F,t[8]=(a*I-o*T+c*S)*F,t[9]=(n*T-e*I-r*S)*F,t[10]=(p*w-_*v+m*y)*F,t[11]=(u*v-h*w-d*y)*F,t[12]=(o*A-a*E-l*S)*F,t[13]=(e*E-n*A+s*S)*F,t[14]=(_*M-p*b-g*y)*F,t[15]=(h*b-u*M+f*y)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,_=a*h,g=a*u,m=o*u,y=l*c,M=l*h,v=l*u,b=n.x,w=n.y,x=n.z;return s[0]=(1-(_+m))*b,s[1]=(d+v)*b,s[2]=(p-M)*b,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+m))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(p+M)*x,s[9]=(g-y)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Qr.set(s[0],s[1],s[2]).length(),o=Qr.set(s[4],s[5],s[6]).length(),l=Qr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ii.copy(this);let c=1/a,h=1/o,u=1/l;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=u,Ii.elements[9]*=u,Ii.elements[10]*=u,e.setFromRotationMatrix(Ii),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Mi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Mi)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ma)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Mi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Mi)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ma)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Gu.prototype.isMatrix4=!0;var Bt=Gu,Qr=new U,Ii=new Bt,uv=new U(0,0,0),hv=new U(1,1,1),ks=new U,vc=new U,li=new U,ug=new Bt,hg=new Si,Ss=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ug.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ug,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hg.setFromEuler(this),this.setFromQuaternion(hg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ss.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fv=0,fg=new U,ta=new Si,gs=new Bt,Mc=new U,So=new U,dv=new U,pv=new Si,dg=new U(1,0,0),pg=new U(0,1,0),mg=new U(0,0,1),gg={type:"added"},mv={type:"removed"},ea={type:"childadded",child:null},rd={type:"childremoved",child:null},ad=!0,od=!0,Nn=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Ss,n=new Si,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Kt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=ad,this.matrixWorldAutoUpdate=od,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ta.setFromAxisAngle(t,e),this.quaternion.multiply(ta),this}rotateOnWorldAxis(t,e){return ta.setFromAxisAngle(t,e),this.quaternion.premultiply(ta),this}rotateX(t){return this.rotateOnAxis(dg,t)}rotateY(t){return this.rotateOnAxis(pg,t)}rotateZ(t){return this.rotateOnAxis(mg,t)}translateOnAxis(t,e){return fg.copy(t).applyQuaternion(this.quaternion),this.position.add(fg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dg,t)}translateY(t){return this.translateOnAxis(pg,t)}translateZ(t){return this.translateOnAxis(mg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mc.copy(t):Mc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(So,Mc,this.up):gs.lookAt(Mc,So,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),ta.setFromRotationMatrix(gs),this.quaternion.premultiply(ta.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gg),ea.child=t,this.dispatchEvent(ea),ea.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mv),rd.child=t,this.dispatchEvent(rd),rd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gg),ea.child=t,this.dispatchEvent(ea),ea.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,t,dv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,pv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ad}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ad=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),od}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),od=t}};Nn.DEFAULT_UP=new U(0,1,0);var Gn=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gv={type:"move"},Aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Gn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},B0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},_r={h:0,s:0,l:0};function ld(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=gp(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ld(a,r,t+1/3),this.g=ld(a,r,t),this.b=ld(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Vn){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Vn){let n=B0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=ya(t.r),this.g=ya(t.g),this.b=ya(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Vn){return ce.workingToColorSpace(In.copy(this),t),Math.round(Qt(In.r*255,0,255))*65536+Math.round(Qt(In.g*255,0,255))*256+Math.round(Qt(In.b*255,0,255))}getHexString(t=Vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=Vn){ce.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==Vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(_r),Li.s===0&&(Li.h=_r.h),_r.s===0&&(_r.h=Li.h);let n=Do(Li.h,_r.h,e),s=Do(Li.s,_r.s,e),r=Do(Li.l,_r.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Yt;Yt.NAMES=B0;var es=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ss,this.environmentIntensity=1,this.environmentRotation=new Ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new U,xs=new U,cd=new U,ys=new U,na=new U,ia=new U,xg=new U,ud=new U,hd=new U,fd=new U,dd=new me,pd=new me,md=new me,jn=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ni.subVectors(t,e),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ni.subVectors(s,e),xs.subVectors(n,e),cd.subVectors(t,e);let a=Ni.dot(Ni),o=Ni.dot(xs),l=Ni.dot(cd),c=xs.dot(xs),h=xs.dot(cd),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ys.x),l.addScaledVector(a,ys.y),l.addScaledVector(o,ys.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return dd.setScalar(0),pd.setScalar(0),md.setScalar(0),dd.fromBufferAttribute(t,e),pd.fromBufferAttribute(t,n),md.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(dd,r.x),a.addScaledVector(pd,r.y),a.addScaledVector(md,r.z),a}static isFrontFacing(t,e,n,s){return Ni.subVectors(n,e),xs.subVectors(t,e),Ni.cross(xs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),Ni.cross(xs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;na.subVectors(s,n),ia.subVectors(r,n),ud.subVectors(t,n);let l=na.dot(ud),c=ia.dot(ud);if(l<=0&&c<=0)return e.copy(n);hd.subVectors(t,s);let h=na.dot(hd),u=ia.dot(hd);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(na,a);fd.subVectors(t,r);let d=na.dot(fd),p=ia.dot(fd);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(ia,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return xg.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(xg,o);let m=1/(g+_+f);return a=_*m,o=f*m,e.copy(n).addScaledVector(na,a).addScaledVector(ia,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},de=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Di):Di.fromBufferAttribute(r,a),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sc.copy(n.boundingBox)),Sc.applyMatrix4(t.matrixWorld),this.union(Sc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(bo),bc.subVectors(this.max,bo),sa.subVectors(t.a,bo),ra.subVectors(t.b,bo),aa.subVectors(t.c,bo),!gd(xv,sa,ra,aa,bc)))return!1;Vs.subVectors(ra,sa),Hs.subVectors(aa,ra),vr.subVectors(sa,aa);let e=[0,-Vs.z,Vs.y,0,-Hs.z,Hs.y,0,-vr.z,vr.y,Vs.z,0,-Vs.x,Hs.z,0,-Hs.x,vr.z,0,-vr.x,-Vs.y,Vs.x,0,-Hs.y,Hs.x,0,-vr.y,vr.x,0];return gd(e,sa,ra,aa,bc)?(wc.crossVectors(Vs,Hs),e=[wc.x,wc.y,wc.z],gd(e,sa,ra,aa,bc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_s),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_s=[new U,new U,new U,new U,new U,new U,new U,new U],Di=new U,Sc=new de,sa=new U,ra=new U,aa=new U,Vs=new U,Hs=new U,vr=new U,bo=new U,bc=new U,wc=new U,Mr=new U,xv=[1,0,0,0,1,0,0,0,1];function gd(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Mr.fromArray(i,r);let o=s.x*Math.abs(Mr.x)+s.y*Math.abs(Mr.y)+s.z*Math.abs(Mr.z),l=t.dot(Mr),c=e.dot(Mr),h=n.dot(Mr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ln=new U,Tc=new dt,yv=0,De=class extends ts{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pp,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?Ch(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tc.fromBufferAttribute(this,e),Tc.applyMatrix3(t),this.setXY(e,Tc.x,Tc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yp(t,this.array)}};var Go=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wo=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},_v=new de,wo=new U,xd=new U,cn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_v.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wo.subVectors(t,this.center);let e=wo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wo.copy(t.center).add(xd)),this.expandByPoint(wo.copy(t.center).sub(xd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vv=0,vi=new Bt,yd=new Nn,oa=new U,ci=new de,To=new de,Xi=new U,Ac=new U,Ec=new U,Re=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(G_(t)?Wo:Go)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,n){return vi.makeTranslation(t,e,n),this.applyMatrix4(vi),this}scale(t,e,n){return vi.makeScale(t,e,n),this.applyMatrix4(vi),this}lookAt(t){return yd.lookAt(t),yd.updateMatrix(),this.applyMatrix4(yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new de);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Ac.addVectors(this.boundingBox.min,ci.min),Ec.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Ac),this.boundingBox.expandByPoint(Ec)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];To.setFromBufferAttribute(o),this.morphTargetsRelative?(Ac.addVectors(ci.min,To.min),Ec.addVectors(ci.max,To.max),ci.expandByPoint(Ac),ci.expandByPoint(Ec)):(ci.expandByPoint(To.min),ci.expandByPoint(To.max))}ci.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Xi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xi.fromBufferAttribute(o,c),l&&(oa.fromBufferAttribute(t,c),Xi.add(oa)),s=Math.max(s,n.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new U,l[A]=new U;let h=new U,u=new U,f=new U,d=new dt,p=new dt,_=new dt,g=new U,m=new U;function y(A,T,E){c[A]=c[T]=c[E]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,E),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,E),u.sub(h),f.sub(h),p.sub(d),_.sub(d);let I=1/(p.x*_.y-_.x*p.y);isFinite(I)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(I),o[A].add(g),o[T].add(g),o[E].add(g),l[A].add(m),l[T].add(m),l[E].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,T=M.length;A<T;++A){let E=M[A],I=E.start,P=E.count;for(let N=I,F=Math.min(t.count,I+P);N<F;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new U,b=new U,w=new U,x=new U;function S(A){w.fromBufferAttribute(s,A),x.copy(w);let T=o[A];v.copy(T),v.sub(w.multiplyScalar(w.dot(T))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),b.crossVectors(x,T);let I=b.dot(l[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,I)}for(let A=0,T=n.count;A<T;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xi.fromBufferAttribute(t,e),Xi.normalize(),t.setXYZ(e,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new De(f,h,u)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pp,this.updateRanges=[],this.version=0,this.uuid=Rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=yg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=yg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yg(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Rs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var kn=new U,ui=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ch(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix4(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyNormalMatrix(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.transformDirection(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yp(t,this.data.array)}},_d=new U,Mv=new U,Sv=new Kt,fn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_d.subVectors(n,e).cross(Mv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(_d),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sv.getNormalMatrix(t),s=this.coplanarPoint(_d).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bv=0,bi=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=Ba,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$d,this.blendDst=Zd,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=_a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=C0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ru,this.stencilZFail=ru,this.stencilZPass=ru,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ea=class extends bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},la,Ao=new U,ca=new U,ua=new U,ha=new dt,Eo=new dt,z0=new Bt,Cc=new U,Co=new U,Rc=new U,_g=new dt,vd=new dt,vg=new dt,qo=class extends Nn{constructor(t=new Ea){if(super(),this.isSprite=!0,this.type="Sprite",la===void 0){la=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xo(e,5);la.setIndex([0,1,2,0,2,3]),la.setAttribute("position",new ui(n,3,0,!1)),la.setAttribute("uv",new ui(n,2,3,!1))}this.geometry=la,this.material=t,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ca.setFromMatrixScale(this.matrixWorld),z0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ua.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ca.multiplyScalar(-ua.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Pc(Cc.set(-.5,-.5,0),ua,a,ca,s,r),Pc(Co.set(.5,-.5,0),ua,a,ca,s,r),Pc(Rc.set(.5,.5,0),ua,a,ca,s,r),_g.set(0,0),vd.set(1,0),vg.set(1,1);let o=t.ray.intersectTriangle(Cc,Co,Rc,!1,Ao);if(o===null&&(Pc(Co.set(-.5,.5,0),ua,a,ca,s,r),vd.set(0,1),o=t.ray.intersectTriangle(Cc,Rc,Co,!1,Ao),o===null))return;let l=t.ray.origin.distanceTo(Ao);l<t.near||l>t.far||e.push({distance:l,point:Ao.clone(),uv:jn.getInterpolation(Ao,Cc,Co,Rc,_g,vd,vg,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Pc(i,t,e,n,s,r){ha.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Eo.x=r*ha.x-s*ha.y,Eo.y=s*ha.x+r*ha.y):Eo.copy(ha),i.copy(t),i.x+=Eo.x,i.y+=Eo.y,i.applyMatrix4(z0)}var vs=new U,Md=new U,Ic=new U,Lc=new U,bs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vs.copy(this.origin).addScaledVector(this.direction,e),vs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Md.copy(t).add(e).multiplyScalar(.5),Ic.copy(e).sub(t).normalize(),Lc.copy(this.origin).sub(Md);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ic),o=Lc.dot(this.direction),l=-Lc.dot(Ic),c=Lc.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Md).addScaledVector(Ic,f),d}intersectSphere(t,e){if(t.radius<0)return null;vs.subVectors(t.center,this.origin);let n=vs.dot(this.direction),s=vs.dot(vs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=n.x-a.x,y=n.y-a.y,M=n.z-a.z,v=Math.abs(l),b=Math.abs(c),w=Math.abs(h),x,S,A,T,E,I,P,N,F,H,G,K;if(v>=b&&v>=w?(A=l,I=u,F=p,K=m,l>=0?(x=c,S=h,T=f,E=d,P=_,N=g,H=y,G=M):(x=h,S=c,T=d,E=f,P=g,N=_,H=M,G=y)):b>=w?(A=c,I=f,F=_,K=y,c>=0?(x=h,S=l,T=d,E=u,P=g,N=p,H=M,G=m):(x=l,S=h,T=u,E=d,P=p,N=g,H=m,G=M)):(A=h,I=d,F=g,K=M,h>=0?(x=l,S=c,T=u,E=f,P=p,N=_,H=m,G=y):(x=c,S=l,T=f,E=u,P=_,N=p,H=y,G=m)),A===0)return null;let X=x/A,rt=S/A,mt=1/A,At=T-X*I,Ft=E-rt*I,at=P-X*F,_t=N-rt*F,It=H-X*K,Ut=G-rt*K,St=It*_t-Ut*at,Ht=At*Ut-Ft*It,fe=at*Ft-_t*At;if(s){if(St<0||Ht<0||fe<0)return null}else if((St<0||Ht<0||fe<0)&&(St>0||Ht>0||fe>0))return null;let kt=St+Ht+fe;if(kt===0)return null;let ie=mt*(St*I+Ht*F+fe*K);return(kt>0?ie<0:ie>0)?null:this.at(ie/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wi=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ss,this.combine=Wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Mg=new Bt,Sr=new bs,Nc=new cn,Sg=new U,Dc=new U,Uc=new U,Fc=new U,bg=new U,wg=new U,Tg=new U,Oc=new dt,Bc=new dt,zc=new dt,Sd=new me,kc=new me,Ag=new U,Vc=new U,te=class extends Nn{constructor(t=new Re,e=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){kc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Sd.fromBufferAttribute(a[c],e),o?kc.addScaledVector(Sd,u):kc.addScaledVector(Sd.sub(n),u))}n.add(kc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nc.copy(n.boundingSphere),Nc.applyMatrix4(r),Sr.copy(t.ray).recast(t.near),!(Nc.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(Nc,Sg)===null||Sr.origin.distanceToSquared(Sg)>(t.far-t.near)**2))&&(Mg.copy(r).invert(),Sr.copy(t.ray).applyMatrix4(Mg),!(n.boundingBox!==null&&Sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Sr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,b=M;v<b;v+=3){let w=o.getX(v),x=o.getX(v+1),S=o.getX(v+2);s=Hc(this,m,t,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let y=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);s=Hc(this,a,t,n,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,b=M;v<b;v+=3){let w=v,x=v+1,S=v+2;s=Hc(this,m,t,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let y=g,M=g+1,v=g+2;s=Hc(this,a,t,n,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function wv(i,t,e,n,s,r,a,o){let l;if(t.side===Mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Fi,o),l===null)return null;Vc.copy(o),Vc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vc);return c<e.near||c>e.far?null:{distance:c,point:Vc.clone(),object:i}}function Hc(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Dc),i.getVertexAttribute("position",l,Uc),i.getVertexAttribute("position",c,Fc);let h=wv(i,t,e,n,Dc,Uc,Fc,Ag);if(h){let u=new U;jn.getBarycoord(Ag,Dc,Uc,Fc,u),s&&(i.getVertexAttribute("uv",o,Oc),i.getVertexAttribute("uv",l,Bc),i.getVertexAttribute("uv",c,zc),h.uv=new dt().addScaledVector(Oc,u.x).addScaledVector(Bc,u.y).addScaledVector(zc,u.z)),r&&(i.getVertexAttribute("uv1",o,Oc),i.getVertexAttribute("uv1",l,Bc),i.getVertexAttribute("uv1",c,zc),h.uv1=new dt().addScaledVector(Oc,u.x).addScaledVector(Bc,u.y).addScaledVector(zc,u.z)),a&&(i.getVertexAttribute("normal",o,bg),i.getVertexAttribute("normal",l,wg),i.getVertexAttribute("normal",c,Tg),h.normal=new U().addScaledVector(bg,u.x).addScaledVector(wg,u.y).addScaledVector(Tg,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};jn.getNormal(Dc,Uc,Fc,f.normal),h.face=f,h.barycoord=u}return h}var Ki=class extends qn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ve,h=ve,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wr=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fa=new Bt,Eg=new Bt,Gc=[],Cg=new de,Tv=new Bt,Ro=new te,Po=new cn,Yo=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new de),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fa),Cg.copy(t.boundingBox).applyMatrix4(fa),this.boundingBox.union(Cg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fa),Po.copy(t.boundingSphere).applyMatrix4(fa),this.boundingSphere.union(Po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),t.ray.intersectsSphere(Po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fa),Eg.multiplyMatrices(n,fa),Ro.matrixWorld=Eg,Ro.raycast(t,Gc);for(let a=0,o=Gc.length;a<o;a++){let l=Gc[a];l.instanceId=r,l.object=this,e.push(l)}Gc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(s*this.count),s,this.count,Zu,_n));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},br=new cn,Av=new dt(.5,.5),Wc=new U,ws=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,a=new fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],y=r[12],M=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-a,d-h,m-p,b-y).normalize(),s[1].setComponents(c+a,d+h,m+p,b+y).normalize(),s[2].setComponents(c+o,d+u,m+_,b+M).normalize(),s[3].setComponents(c-o,d-u,m-_,b-M).normalize(),n)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,m-g,b-v).normalize();else if(s[4].setComponents(c-l,d-f,m-g,b-v).normalize(),e===Mi)s[5].setComponents(c+l,d+f,m+g,b+v).normalize();else if(e===Ma)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(t){br.center.set(0,0,0);let e=Av.distanceTo(t.center);return br.radius=.7071067811865476+e,br.applyMatrix4(t.matrixWorld),this.intersectsSphere(br)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wc.x=s.normal.x>0?t.max.x:t.min.x,Wc.y=s.normal.y>0?t.max.y:t.min.y,Wc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rg=new Bt,$o=class i{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Rg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ws),n[s].setFromProjectionMatrix(Rg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ws),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};function Ev(i,t){return i-t}function Cv(i,t){return i.z-t.z}function Rv(i,t){return t.z-i.z}var Ud=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},Kn=new Bt,Pv=new Yt(1,1,1),Iv=new ws,Lv=new $o,Xc=new de,qi=new cn,bd=new U,Pg=new U,Ig=new U,Nv=new U,wd=new Ud,Ln=new te,qc=[];function Dv(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,i.getComponent(r,a))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function Yi(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var Zo=class extends te{constructor(t,e,n=e*2,s){super(new Re,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new Ki(e,t,t,vl,ti)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Ki(e,t,t,Xn,_n);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Ki(e,t,t,Xn,_n);n.colorSpace=ce.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new De(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new De(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=t.getAttribute(n),r=e.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new de);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Kn),this.getBoundingBoxAt(r,Xc).applyMatrix4(Kn),t.union(Xc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Kn),this.getBoundingSphereAt(r,qi).applyMatrix4(Kn),t.union(qi)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(s=sg(this._availableInstanceIds),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Kn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Pv.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=sg(this._availableGeometryIds),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(s&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),f=n.getAttribute(h);Dv(u,f,l);let d=u.itemSize;for(let p=u.count,_=c;p<_;p++){let g=l+p;for(let m=0;m<d;m++)f.setComponent(g,m,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(s){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,ig(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,ig(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,p=d.array,_=t-u;for(let g=h;g<h+f;g++)p[g]=p[g]+_;d.array.copyWithin(e,h,h+f),d.addUpdateRange(e,f),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let p=f[d],{array:_,itemSize:g}=p;_.copyWithin(t*g,h*g,(h+u)*g),p.addUpdateRange(t*g,u*g),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new de,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(bd.fromBufferAttribute(o,h))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new cn;this.getBoundingBoxAt(t,Xc),Xc.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let u=c;a&&(u=a.getX(u)),bd.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(bd))}r.radius=Math.sqrt(l),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Ev);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);Yi(this._multiDrawCounts,s),Yi(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);Yi(this._mergedDrawCounts,a),Yi(this._mergedDrawStarts,o),Yi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Yi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Yi(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),Yi(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Re,this._initializeGeometry(r));let a=this.geometry;r.index&&Yi(r.index.array,a.index.array);for(let o in r.attributes)Yi(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),qi.copy(this.boundingSphere),qi.applyMatrix4(r),t.ray.intersectsSphere(qi)!==!1){Ln.material=this.material,Ln.geometry.index=a.index,Ln.geometry.attributes=a.attributes,Ln.geometry.boundingBox===null&&(Ln.geometry.boundingBox=new de),Ln.geometry.boundingSphere===null&&(Ln.geometry.boundingSphere=new cn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=s[c];Ln.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Ln.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Ln.geometry.boundingBox),this.getBoundingSphereAt(c,Ln.geometry.boundingSphere),Ln.raycast(t,qc);for(let u=0,f=qc.length;u<f;u++){let d=qc[u];d.object=this,d.batchId=o,e.push(d)}qc.length=0}Ln.material=null,Ln.geometry.index=null,Ln.geometry.attributes={},Ln.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,s="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,f=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,_=this._geometryInfo,g=this.perObjectFrustumCulled,m=r.image.data,y=t.isArrayCamera?Lv:Iv;g&&(t.isArrayCamera?y.setFromArrayCamera(t):(Kn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),y.setFromProjectionMatrix(Kn,t.coordinateSystem,t.reversedDepth)));let M=0,v=0;if(this.sortObjects){Kn.copy(this.matrixWorld).invert(),Pg.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Kn),Ig.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Kn);for(let x=0,S=c.length;x<S;x++)if(c[x].visible&&c[x].active){let A=c[x].geometryIndex;this.getMatrixAt(x,Kn),this.getBoundingSphereAt(A,qi).applyMatrix4(Kn);let T=!1;if(g&&(T=!y.intersectsSphere(qi)),!T){let E=_[A],I=Nv.subVectors(qi.center,Pg).dot(Ig);wd.push(E.start,E.count,I,x)}}let b=wd.list,w=this.customSort;w===null?b.sort(n.transparent?Rv:Cv):w.call(this,b,t);for(let x=0,S=b.length;x<S;x++){let A=b[x],T=A.start*o*l,E=A.count*l;s==="merged"?v>0&&f[v-1]===T&&d[v-1]===E?p[v-1]++:(f[v]=T,d[v]=E,p[v]=1,v++):(h[M]=T,u[M]=E),m[M]=A.index,M++}wd.reset()}else for(let b=0,w=c.length;b<w;b++)if(c[b].visible&&c[b].active){let x=c[b].geometryIndex,S=!1;if(g&&(this.getMatrixAt(b,Kn),this.getBoundingSphereAt(x,qi).applyMatrix4(Kn),S=!y.intersectsSphere(qi)),!S){let A=_[x],T=A.start*o*l,E=A.count*l;s==="merged"?v>0&&f[v-1]===T&&d[v-1]===E?p[v-1]++:(f[v]=T,d[v]=E,p[v]=1,v++):(h[M]=T,u[M]=E),m[M]=b,M++}}r.needsUpdate=!0,this._multiDrawCount=M,this._mergedDrawCount=v,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,s,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(t,e,n,s,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}},yu=class extends bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},_u=new U,vu=new U,Lg=new Bt,Io=new bs,Yc=new cn,Td=new U,Ng=new U,Ws=class extends Nn{constructor(t=new Re,e=new yu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)_u.fromBufferAttribute(e,s-1),vu.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=_u.distanceTo(vu);t.setAttribute("lineDistance",new Jt(n,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(s),Yc.radius+=r,t.ray.intersectsSphere(Yc)===!1)return;Lg.copy(s).invert(),Io.copy(t.ray).applyMatrix4(Lg);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=d,g=p-1;_<g;_+=c){let m=h.getX(_),y=h.getX(_+1),M=$c(this,t,Io,l,m,y,_);M&&e.push(M)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(d),m=$c(this,t,Io,l,_,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=d,g=p-1;_<g;_+=c){let m=$c(this,t,Io,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=$c(this,t,Io,l,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $c(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(_u.fromBufferAttribute(o,s),vu.fromBufferAttribute(o,r),e.distanceSqToSegment(_u,vu,Td,Ng)>n)return;Td.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Td);if(!(c<t.near||c>t.far))return{distance:c,point:Ng.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Dg=new U,Ug=new U,Ca=class extends Ws{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Dg.fromBufferAttribute(e,s),Ug.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Dg.distanceTo(Ug);t.setAttribute("lineDistance",new Jt(n,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ra=class extends Ws{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Mu=class extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fg=new Bt,Fd=new bs,Zc=new cn,Jc=new U,Pa=class extends Nn{constructor(t=new Re,e=new Mu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zc.copy(n.boundingSphere),Zc.applyMatrix4(s),Zc.radius+=r,t.ray.intersectsSphere(Zc)===!1)return;Fg.copy(s).invert(),Fd.copy(t.ray).applyMatrix4(Fg);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,_=d;p<_;p++){let g=c.getX(p);Jc.fromBufferAttribute(u,g),Og(Jc,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,_=d;p<_;p++)Jc.fromBufferAttribute(u,p),Og(Jc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Og(i,t,e,n,s,r,a){let o=Fd.distanceSqToPoint(i);if(o<e){let l=new U;Fd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Jo=class extends qn{constructor(t=[],e=Es,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Tr=class extends qn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends qn{constructor(t,e,n=ti,s,r,a,o=ve,l=ve,c,h=Qi,u=1){if(h!==Qi&&h!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ko=class extends Ui{constructor(t,e=ti,n=Es,s,r,a=ve,o=ve,l,c=Qi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jo=class extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ia=class i extends Re{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function p(_,g,m,y,M,v,b,w,x,S,A){let T=v/x,E=b/S,I=v/2,P=b/2,N=w/2,F=x+1,H=S+1,G=0,K=0,X=new U;for(let rt=0;rt<H;rt++){let mt=rt*E-P;for(let At=0;At<F;At++){let Ft=At*T-I;X[_]=Ft*y,X[g]=mt*M,X[m]=N,c.push(X.x,X.y,X.z),X[_]=0,X[g]=0,X[m]=w>0?1:-1,h.push(X.x,X.y,X.z),u.push(At/x),u.push(1-rt/S),G+=1}}for(let rt=0;rt<S;rt++)for(let mt=0;mt<x;mt++){let At=f+mt+F*rt,Ft=f+mt+F*(rt+1),at=f+(mt+1)+F*(rt+1),_t=f+(mt+1)+F*rt;l.push(At,Ft,_t),l.push(Ft,at,_t),K+=6}o.addGroup(d,K,A),d+=K,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ar=class i extends Re{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,_=[],g=n/2,m=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function y(){let v=new U,b=new U,w=0,x=(e-t)/n;for(let S=0;S<=r;S++){let A=[],T=S/r,E=T*(e-t)+t;for(let I=0;I<=s;I++){let P=I/s,N=P*l+o,F=Math.sin(N),H=Math.cos(N);b.x=E*F,b.y=-T*n+g,b.z=E*H,u.push(b.x,b.y,b.z),v.set(F,x,H).normalize(),f.push(v.x,v.y,v.z),d.push(P,1-T),A.push(p++)}_.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){let T=_[A][S],E=_[A+1][S],I=_[A+1][S+1],P=_[A][S+1];(t>0||A!==0)&&(h.push(T,E,P),w+=3),(e>0||A!==r-1)&&(h.push(E,I,P),w+=3)}c.addGroup(m,w,0),m+=w}function M(v){let b=p,w=new dt,x=new U,S=0,A=v===!0?t:e,T=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*T,0),f.push(0,T,0),d.push(.5,.5),p++;let E=p;for(let I=0;I<=s;I++){let N=I/s*l+o,F=Math.cos(N),H=Math.sin(N);x.x=A*H,x.y=g*T,x.z=A*F,u.push(x.x,x.y,x.z),f.push(0,T,0),w.x=F*.5+.5,w.y=H*.5*T+.5,d.push(w.x,w.y),p++}for(let I=0;I<s;I++){let P=b+I,N=E+I;v===!0?h.push(N,N+1,P):h.push(N+1,N,P),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Su=class i extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new U,v=new U,b=new U;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],v),d(e[w+2],b),l(M,v,b,y)}function l(y,M,v,b){let w=b+1,x=[];for(let S=0;S<=w;S++){x[S]=[];let A=y.clone().lerp(v,S/w),T=M.clone().lerp(v,S/w),E=w-S;for(let I=0;I<=E;I++)I===0&&S===w?x[S][I]=A:x[S][I]=A.clone().lerp(T,I/E)}for(let S=0;S<w;S++)for(let A=0;A<2*(w-S)-1;A++){let T=Math.floor(A/2);A%2===0?(f(x[S][T+1]),f(x[S+1][T]),f(x[S][T])):(f(x[S][T+1]),f(x[S+1][T+1]),f(x[S+1][T]))}}function c(y){let M=new U;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new U;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=g(y)/2/Math.PI+.5,b=m(y)/Math.PI+.5;a.push(v,1-b)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let M=a[y+0],v=a[y+2],b=a[y+4],w=Math.max(M,v,b),x=Math.min(M,v,b);w>.9&&x<.1&&(M<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,M){let v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let y=new U,M=new U,v=new U,b=new U,w=new dt,x=new dt,S=new dt;for(let A=0,T=0;A<r.length;A+=9,T+=6){y.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),w.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),b.copy(y).add(M).add(v).divideScalar(3);let E=g(b);_(w,T+0,y,E),_(x,T+2,M,E),_(S,T+4,v,E)}}function _(y,M,v,b){b<0&&y.x===1&&(a[M]=y.x-1),v.x===0&&v.z===0&&(a[M]=b/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new Bt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Qt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},La=class extends hi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},bu=class extends La{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _p(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Bg=new U,zg=new U,Ad=new _p,Ed=new _p,Cd=new _p,wu=class extends hi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(zg.subVectors(s[0],s[1]).add(s[0]),c=zg);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Bg.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bg),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Ad.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,_,g),Ed.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,_,g),Cd.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Ad.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ed.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Cd.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ad.calc(l),Ed.calc(l),Cd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kg(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Uv(i,t){let e=1-i;return e*e*t}function Fv(i,t){return 2*(1-i)*i*t}function Ov(i,t){return i*i*t}function Uo(i,t,e,n){return Uv(i,t)+Fv(i,e)+Ov(i,n)}function Bv(i,t){let e=1-i;return e*e*e*t}function zv(i,t){let e=1-i;return 3*e*e*i*t}function kv(i,t){return 3*(1-i)*i*i*t}function Vv(i,t){return i*i*i*t}function Fo(i,t,e,n,s){return Bv(i,t)+zv(i,e)+kv(i,n)+Vv(i,s)}var Qo=class extends hi{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fo(t,s.x,r.x,a.x,o.x),Fo(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tu=class extends hi{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fo(t,s.x,r.x,a.x,o.x),Fo(t,s.y,r.y,a.y,o.y),Fo(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tl=class extends hi{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Au=class extends hi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends hi{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Uo(t,s.x,r.x,a.x),Uo(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eu=class extends hi{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Uo(t,s.x,r.x,a.x),Uo(t,s.y,r.y,a.y),Uo(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(kg(o,l.x,c.x,h.x,u.x),kg(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Vg=Object.freeze({__proto__:null,ArcCurve:bu,CatmullRomCurve3:wu,CubicBezierCurve:Qo,CubicBezierCurve3:Tu,EllipseCurve:La,LineCurve:tl,LineCurve3:Au,QuadraticBezierCurve:el,QuadraticBezierCurve3:Eu,SplineCurve:nl}),Cu=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vg[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Vg[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},il=class extends Cu{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new tl(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new el(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Qo(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new nl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new La(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Na=class extends il{constructor(t){super(t),this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new il().fromJSON(s))}return this}};function Hv(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=k0(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Yv(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return sl(r,a,e,o,l,c,0),a}function k0(i,t,e,n,s){let r;if(s===sM(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Hg(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Hg(a/n|0,i[a],i[a+1],r);return r&&Da(r,r.next)&&(al(r),r=r.next),r}function Er(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Da(e,e.next)||Je(e.prev,e,e.next)===0)){if(al(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sl(i,t,e,n,s,r,a){if(!i)return;!a&&r&&jv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Wv(i,n,s,r):Gv(i)){t.push(l.i,i.i,c.i),al(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Xv(Er(i),t),sl(i,t,e,n,s,r,2)):a===2&&qv(i,t,e,n,s,r):sl(Er(i),t,e,n,s,r,1);break}}}function Gv(i){let t=i.prev,e=i,n=i.next;if(Je(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Lo(s,o,r,l,a,c,p.x,p.y)&&Je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Wv(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Je(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),_=Math.max(o,l,c),g=Math.max(h,u,f),m=Od(d,p,t,e,n),y=Od(_,g,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=m&&v&&v.z<=y;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Lo(o,h,l,u,c,f,M.x,M.y)&&Je(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Lo(o,h,l,u,c,f,v.x,v.y)&&Je(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Lo(o,h,l,u,c,f,M.x,M.y)&&Je(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Lo(o,h,l,u,c,f,v.x,v.y)&&Je(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Xv(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Da(n,s)&&H0(n,e,e.next,s)&&rl(n,s)&&rl(s,n)&&(t.push(n.i,e.i,s.i),al(e),al(e.next),e=i=s),e=e.next}while(e!==i);return Er(e)}function qv(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&eM(a,o)){let l=G0(a,o);a=Er(a,a.next),l=Er(l,l.next),sl(a,t,e,n,s,r,0),sl(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Yv(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=k0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(tM(c))}s.sort($v);for(let r=0;r<s.length;r++)e=Zv(s[r],e);return e}function $v(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zv(i,t){let e=Jv(i,t);if(!e)return t;let n=G0(e,i);return Er(n,n.next),Er(e,e.next)}function Jv(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Da(i,e))return e;do{if(Da(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&V0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);rl(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Kv(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Kv(i,t){return Je(i.prev,i,t.prev)<0&&Je(t.next,i,i.next)<0}function jv(i,t,e,n){let s=i;do s.z===0&&(s.z=Od(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qv(s)}function Qv(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Od(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function tM(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function V0(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Lo(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&V0(i,t,e,n,s,r,a,o)}function eM(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!nM(i,t)&&(rl(i,t)&&rl(t,i)&&iM(i,t)&&(Je(i.prev,i,t.prev)||Je(i,t.prev,t))||Da(i,t)&&Je(i.prev,i,i.next)>0&&Je(t.prev,t,t.next)>0)}function Je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Da(i,t){return i.x===t.x&&i.y===t.y}function H0(i,t,e,n){let s=jc(Je(i,t,e)),r=jc(Je(i,t,n)),a=jc(Je(e,n,i)),o=jc(Je(e,n,t));return!!(s!==r&&a!==o||s===0&&Kc(i,e,t)||r===0&&Kc(i,n,t)||a===0&&Kc(e,i,n)||o===0&&Kc(e,t,n))}function Kc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function jc(i){return i>0?1:i<0?-1:0}function nM(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&H0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function rl(i,t){return Je(i.prev,i,i.next)<0?Je(i,t,i.next)>=0&&Je(i,i.prev,t)>=0:Je(i,t,i.prev)<0||Je(i,i.next,t)<0}function iM(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function G0(i,t){let e=Bd(i.i,i.x,i.y),n=Bd(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hg(i,t,e,n){let s=Bd(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function al(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sM(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var zd=class{static triangulate(t,e,n=2){return Hv(t,e,n)}},ji=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Gg(t),Wg(n,t);let a=t.length;e.forEach(Gg);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Wg(n,e[l]);let o=zd.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Gg(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Wg(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ol=class i extends Su{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ti=class i extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let y=m*f-a;for(let M=0;M<c;M++){let v=M*u-r;p.push(v,-y,0),_.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let M=y+c*m,v=y+c*(m+1),b=y+1+c*(m+1),w=y+1+c*m;d.push(M,v,w),d.push(v,b,w)}this.setIndex(d),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ll=class i extends Re{constructor(t=new Na([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;ji.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let y=p[g];ji.isClockWise(y)===!0&&(p[g]=y.reverse())}let _=ji.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let y=p[g];d=d.concat(y)}for(let g=0,m=d.length;g<m;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,m=_.length;g<m;g++){let y=_[g],M=y[0]+u,v=y[1]+u,b=y[2]+u;n.push(M,v,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return rM(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function rM(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var cl=class i extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,f=new U,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let y=[],M=m/n,v=a+M*o,b=t*Math.cos(v),w=Math.sqrt(t*t-b*b),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let A=S/e,T=s+A*r;u.x=-w*Math.cos(T),u.y=b,u.z=w*Math.sin(T),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(A+x,1-M),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let M=h[m][y+1],v=h[m][y],b=h[m+1][y],w=h[m+1][y+1];(m!==0||a>0)&&d.push(M,v,w),(m!==n-1||l<Math.PI)&&d.push(v,b,w)}this.setIndex(d),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ul=class extends Re{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new U,r=new U;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let p=f,_=Math.min(o.count,f+d);p<_;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),y=o.getX(p+(g+1)%3);s.fromBufferAttribute(a,m),r.fromBufferAttribute(a,y),Xg(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Xg(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Jt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Xg(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function Lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(qg(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(qg(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=Lr(i[e]);for(let s in n)t[s]=n[s]}return t}function qg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function aM(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Pl={clone:Lr,merge:Dn},oM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oM,this.fragmentShader=lM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=aM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ru=class extends nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Xs=class extends bi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},fi=class extends bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ss,this.combine=Wu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ua=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=A0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pu=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function da(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var qs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Iu=class extends qs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ld,endingEnd:Ld}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nd:r=t,o=2*e-n;break;case Dd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nd:a=t,l=2*n-e;break;case Dd:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,y=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,M=(-1-d)*g+(1.5+d)*_+.5*p,v=d*g-d*_;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+y*a[c+b]+M*a[l+b]+v*a[u+b];return r}},Lu=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Nu=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Du=class extends qs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],m=d*f+p*2,y=u[m],M=u[m+1],v=t*f+p*2,b=h[v],w=h[v+1],x=uM(n,e,y,b,s);r[p]=W0(x,_,M,w,g)}return r}};function W0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function cM(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function uM(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=W0(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=cM(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var di=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=da(e,this.TimeBufferType),this.values=da(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:da(t.times,Array),values:da(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Qc(t.settings)&&(n.settings={inTangents:da(t.settings.inTangents,Array),outTangents:da(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Du(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Oo:e=this.InterpolantFactoryMethodDiscrete;break;case pu:e=this.InterpolantFactoryMethodLinear;break;case su:e=this.InterpolantFactoryMethodSmooth;break;case Id:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return pu;case this.InterpolantFactoryMethodSmooth:return su;case this.InterpolantFactoryMethodBezier:return Id}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Qc(this.settings)&&(Yg(this.settings.inTangents,t),Yg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Qc(this.settings)&&($g(this.settings.inTangents,t),$g(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&X_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===su,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[f+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function $g(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=pu;var Ys=class extends di{constructor(t,e,n){super(t,e,n)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=Oo;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Uu=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};Uu.prototype.ValueTypeName="color";var Fu=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};Fu.prototype.ValueTypeName="number";var Ou=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Si.slerpFlat(r,0,a,c-o,a,c,l);return r}},hl=class extends di{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ou(this.times,this.values,this.getValueSize(),t)}};hl.prototype.ValueTypeName="quaternion";hl.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends di{constructor(t,e,n){super(t,e,n)}};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Oo;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Bu=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};Bu.prototype.ValueTypeName="vector";var zu=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},X0=new zu,ku=class{constructor(t){this.manager=t!==void 0?t:X0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ku.DEFAULT_MATERIAL_NAME="__DEFAULT";var fl=class extends Nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Rd=new Bt,Zg=new U,Jg=new U,Vu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ws,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Zg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zg),Jg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Rd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Rd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ma||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Rd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tu=new U,eu=new Si,$i=new U,dl=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tu,eu,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tu,eu,$i.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(tu,eu,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tu,eu,$i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gs=new U,Kg=new dt,jg=new dt,Hn=class extends dl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z)}getViewSize(t,e){return this.getViewBounds(t,Kg,jg),e.subVectors(jg,Kg)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(No*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ts=class extends dl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kd=class extends Vu{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pl=class extends fl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new kd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ml=class extends fl{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var gl=class extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Zs=class extends Xo{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var pa=-90,ma=1,Fa=class extends Nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(pa,ma,t,e);s.layers=this.layers,this.add(s);let r=new Hn(pa,ma,t,e);r.layers=this.layers,this.add(r);let a=new Hn(pa,ma,t,e);a.layers=this.layers,this.add(a);let o=new Hn(pa,ma,t,e);o.layers=this.layers,this.add(o);let l=new Hn(pa,ma,t,e);l.layers=this.layers,this.add(l);let c=new Hn(pa,ma,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Hu=class extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mp="\\[\\]\\.:\\/",hM=new RegExp("["+Mp+"]","g"),Sp="[^"+Mp+"]",fM="[^"+Mp.replace("\\.","")+"]",dM=/((?:WC+[\/:])*)/.source.replace("WC",Sp),pM=/(WCOD+)?/.source.replace("WCOD",fM),mM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sp),gM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sp),xM=new RegExp("^"+dM+pM+mM+gM+"$"),yM=["material","materials","bones","map"],nu=["__proto__","constructor","prototype"],Vd=class{constructor(t,e,n){let s=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hM,"")}static parseTrackName(t){let e=xM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(nu.includes(n)||nu.includes(e.objectIndex)||nu.includes(s)||nu.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=Vd;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aE=new Float32Array(1);var Qg=new Bt,xl=class{constructor(t,e,n=0,s=1/0){this.ray=new bs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qg),this}intersectObject(t,e=!0,n=[]){return Hd(t,this,n,e),n.sort(t0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Hd(t[s],this,n,e);return n.sort(t0),n}};function t0(i,t){return i.distance-t.distance}function Hd(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Hd(r[a],t,e,!0)}}var Cp=class Cp{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Cp.prototype.isMatrix2=!0;var Gd=Cp;var e0=new U,iu=new U,ga=new U,xa=new U,Pd=new U,_M=new U,vM=new U,vn=class{constructor(t=new U,e=new U){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){e0.subVectors(t,this.start),iu.subVectors(this.end,this.start);let n=iu.dot(iu);if(n===0)return 0;let r=iu.dot(e0)/n;return e&&(r=Qt(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=_M,n=vM){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;ga.subVectors(c,o),xa.subVectors(h,l),Pd.subVectors(o,l);let u=ga.dot(ga),f=xa.dot(xa),d=xa.dot(Pd);if(u<=s&&f<=s)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=s)r=0,a=d/f,a=Qt(a,0,1);else{let p=ga.dot(Pd);if(f<=s)a=0,r=Qt(-p/u,0,1);else{let _=ga.dot(xa),g=u*f-_*_;g!==0?r=Qt((_*d-p*f)/g,0,1):r=0,a=(_*r+d)/f,a<0?(a=0,r=Qt(-p/u,0,1)):a>1&&(a=1,r=Qt((_-p)/u,0,1))}}return e.copy(o).addScaledVector(ga,r),n.copy(l).addScaledVector(xa,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function bp(i,t,e,n){let s=MM(n);switch(e){case cp:return i*t;case Zu:return i*t/s.components*s.byteLength;case vl:return i*t/s.components*s.byteLength;case Ks:return i*t*2/s.components*s.byteLength;case Ju:return i*t*2/s.components*s.byteLength;case up:return i*t*3/s.components*s.byteLength;case Xn:return i*t*4/s.components*s.byteLength;case Ku:return i*t*4/s.components*s.byteLength;case Ml:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bl:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qu:case eh:return Math.max(i,16)*Math.max(t,8)/4;case ju:case th:return Math.max(i,8)*Math.max(t,8)/2;case nh:case ih:case rh:case ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sh:case Tl:case oh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ch:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ph:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _h:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Mh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sh:case bh:case wh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Th:case Ah:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Al:case Eh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function MM(i){switch(i){case Qn:case rp:return{byteLength:1,components:1};case za:case ap:case pi:return{byteLength:2,components:1};case Yu:case $u:return{byteLength:2,components:4};case ti:case qu:case _n:return{byteLength:4,components:1};case op:case lp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function dx(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function SM(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let _=f[d],g=f[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let g=f[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var bM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wM=`#ifdef USE_ALPHAHASH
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
#endif`,TM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,AM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,EM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,CM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,RM=`#ifdef USE_AOMAP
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
#endif`,PM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,IM=`#ifdef USE_BATCHING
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
#endif`,LM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,NM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,DM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,UM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,FM=`#ifdef USE_IRIDESCENCE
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
#endif`,OM=`#ifdef USE_BUMPMAP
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
#endif`,BM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,VM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,HM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,GM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,WM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,XM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qM=`#define PI 3.141592653589793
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
} // validated`,YM=`vec3 transformedNormal = objectNormal;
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
#endif`,$M=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ZM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,JM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,KM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jM="gl_FragColor = linearToOutputTexel( gl_FragColor );",QM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tS=`#ifdef USE_ENVMAP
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
#endif`,eS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nS=`#ifdef USE_ENVMAP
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
#endif`,iS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sS=`#ifdef USE_ENVMAP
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
#endif`,rS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,aS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cS=`#ifdef USE_GRADIENTMAP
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
}`,uS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pS=`#ifdef USE_ANISOTROPY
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
#endif`,mS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_S=`PhysicalMaterial material;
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
#endif`,vS=`uniform sampler2D dfgLUT;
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
}`,MS=`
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
#endif`,SS=`#if defined( RE_IndirectDiffuse )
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
#endif`,bS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,TS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,AS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ES=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,RS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,PS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,IS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,LS=`#if defined( USE_POINTS_UV )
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
#endif`,NS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,DS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,US=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,FS=`#if defined( USE_MORPHCOLORS )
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
#endif`,OS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BS=`#ifdef USE_MORPHTARGETS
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
#endif`,zS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,VS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,HS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,XS=`#ifdef USE_NORMALMAP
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
#endif`,qS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,YS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$S=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ZS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,JS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,KS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,QS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o1=`float getShadowMask() {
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
}`,l1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,u1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h1=`#ifdef USE_SKINNING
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
#endif`,f1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g1=`#ifdef USE_TRANSMISSION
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
#endif`,x1=`#ifdef USE_TRANSMISSION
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b1=`uniform sampler2D t2D;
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`uniform float backgroundBlurriness;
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
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`#include <common>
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
}`,R1=`#if DEPTH_PACKING == 3200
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
}`,P1=`#define DISTANCE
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
}`,I1=`#define DISTANCE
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D1=`uniform float scale;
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
}`,U1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,O1=`uniform vec3 diffuse;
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
}`,B1=`#define LAMBERT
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
}`,z1=`#define LAMBERT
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
}`,k1=`#define MATCAP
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
}`,V1=`#define MATCAP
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
}`,H1=`#define NORMAL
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
}`,G1=`#define NORMAL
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
}`,W1=`#define PHONG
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
}`,X1=`#define PHONG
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
}`,q1=`#define STANDARD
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
}`,Y1=`#define STANDARD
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
}`,$1=`#define TOON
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
}`,Z1=`#define TOON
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
}`,J1=`uniform float size;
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
}`,K1=`uniform vec3 diffuse;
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
}`,j1=`#include <common>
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
}`,Q1=`uniform vec3 color;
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
}`,tb=`uniform float rotation;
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
}`,eb=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:bM,alphahash_pars_fragment:wM,alphamap_fragment:TM,alphamap_pars_fragment:AM,alphatest_fragment:EM,alphatest_pars_fragment:CM,aomap_fragment:RM,aomap_pars_fragment:PM,batching_pars_vertex:IM,batching_vertex:LM,begin_vertex:NM,beginnormal_vertex:DM,bsdfs:UM,iridescence_fragment:FM,bumpmap_pars_fragment:OM,clipping_planes_fragment:BM,clipping_planes_pars_fragment:zM,clipping_planes_pars_vertex:kM,clipping_planes_vertex:VM,color_fragment:HM,color_pars_fragment:GM,color_pars_vertex:WM,color_vertex:XM,common:qM,defaultnormal_vertex:YM,displacementmap_pars_vertex:$M,displacementmap_vertex:ZM,emissivemap_fragment:JM,emissivemap_pars_fragment:KM,colorspace_fragment:jM,colorspace_pars_fragment:QM,envmap_fragment:tS,envmap_common_pars_fragment:eS,envmap_pars_fragment:nS,envmap_pars_vertex:iS,envmap_physical_pars_fragment:pS,envmap_vertex:sS,fog_vertex:rS,fog_pars_vertex:aS,fog_fragment:oS,fog_pars_fragment:lS,gradientmap_pars_fragment:cS,lightmap_pars_fragment:uS,lights_lambert_fragment:hS,lights_lambert_pars_fragment:fS,lights_pars_begin:dS,lights_toon_fragment:mS,lights_toon_pars_fragment:gS,lights_phong_fragment:xS,lights_phong_pars_fragment:yS,lights_physical_fragment:_S,lights_physical_pars_fragment:vS,lights_fragment_begin:MS,lights_fragment_maps:SS,lights_fragment_end:bS,lightprobes_pars_fragment:wS,logdepthbuf_fragment:TS,logdepthbuf_pars_fragment:AS,logdepthbuf_pars_vertex:ES,logdepthbuf_vertex:CS,map_fragment:RS,map_pars_fragment:PS,map_particle_fragment:IS,map_particle_pars_fragment:LS,metalnessmap_fragment:NS,metalnessmap_pars_fragment:DS,morphinstance_vertex:US,morphcolor_vertex:FS,morphnormal_vertex:OS,morphtarget_pars_vertex:BS,morphtarget_vertex:zS,normal_fragment_begin:kS,normal_fragment_maps:VS,normal_pars_fragment:HS,normal_pars_vertex:GS,normal_vertex:WS,normalmap_pars_fragment:XS,clearcoat_normal_fragment_begin:qS,clearcoat_normal_fragment_maps:YS,clearcoat_pars_fragment:$S,iridescence_pars_fragment:ZS,opaque_fragment:JS,packing:KS,premultiplied_alpha_fragment:jS,project_vertex:QS,dithering_fragment:t1,dithering_pars_fragment:e1,roughnessmap_fragment:n1,roughnessmap_pars_fragment:i1,shadowmap_pars_fragment:s1,shadowmap_pars_vertex:r1,shadowmap_vertex:a1,shadowmask_pars_fragment:o1,skinbase_vertex:l1,skinning_pars_vertex:c1,skinning_vertex:u1,skinnormal_vertex:h1,specularmap_fragment:f1,specularmap_pars_fragment:d1,tonemapping_fragment:p1,tonemapping_pars_fragment:m1,transmission_fragment:g1,transmission_pars_fragment:x1,uv_pars_fragment:y1,uv_pars_vertex:_1,uv_vertex:v1,worldpos_vertex:M1,background_vert:S1,background_frag:b1,backgroundCube_vert:w1,backgroundCube_frag:T1,cube_vert:A1,cube_frag:E1,depth_vert:C1,depth_frag:R1,distance_vert:P1,distance_frag:I1,equirect_vert:L1,equirect_frag:N1,linedashed_vert:D1,linedashed_frag:U1,meshbasic_vert:F1,meshbasic_frag:O1,meshlambert_vert:B1,meshlambert_frag:z1,meshmatcap_vert:k1,meshmatcap_frag:V1,meshnormal_vert:H1,meshnormal_frag:G1,meshphong_vert:W1,meshphong_frag:X1,meshphysical_vert:q1,meshphysical_frag:Y1,meshtoon_vert:$1,meshtoon_frag:Z1,points_vert:J1,points_frag:K1,shadow_vert:j1,shadow_frag:Q1,sprite_vert:tb,sprite_frag:eb},Nl=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ia(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:As});r.uniforms.tEquirect.value=e;let a=new te(s,r),o=e.minFilter;return e.minFilter===Pr&&(e.minFilter=Wn),new Fa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ih=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fa(1,10,null),this._boxMesh=new te(new Ia(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Es||t.mapping===Js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Y0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=q0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Y0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=q0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lh(i,t,e){return new Nl(i,{minFilter:Pr,generateMipmaps:t,type:pi,colorSpace:Bo,depthBuffer:e})}function Ha(i,t,e){return new nn({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:Mn,blending:As,depthTest:!1,depthWrite:!1})}function q0(i){return Ha(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Y0(i){return Ha(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nb=256,$0=256,ib=512,Ip=class{constructor(t){this._cubeMapGenerator=new Ih(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Cl(6/r),16),nb),o=Math.min(2*a,$0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Lh(a,!1,!1),n.texture.minFilter=Wn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=sb());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Es||t.mapping===Js?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Cl(s),$0),ib);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function sb(){return Ha("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Yn={basic:{uniforms:Dn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Dn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Dn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Dn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Dn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Dn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Dn([Tt.points,Tt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Dn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Dn([Tt.common,Tt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Dn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Dn([Tt.sprite,Tt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:Dn([Tt.common,Tt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:Dn([Tt.lights,Tt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Yn.physical={uniforms:Dn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Rh={r:0,b:0,g:0},rb=new Bt,px=new Kt;px.set(-1,0,0,0,1,0,0,0,1);function ab(i,t,e,n,s,r){let a=new Yt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function _(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Es||x===Js||x===yl||x===_l)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(b):w=t.get(w)}return w}function g(b){let w=b.background,x=d.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(b,x));let S=b.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){let A=w.image;if(!(A&&(w.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Ip(i)),x.renderTarget=p.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(b){let w=!1,x=_(b);x===null?M(a,o):x&&x.isColor&&(M(x,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,w){let x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new te(new Ia(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Lr(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rb.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(px),c.material.toneMapped=ce.getTransfer(x.colorSpace)!==Ce,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new te(new Ti(2,2),new nn({name:"BackgroundMaterial",uniforms:Lr(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ce.getTransfer(x.colorSpace)!==Ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function M(b,w){b.getRGB(Rh,vp(i)),e.buffers.color.setClear(Rh.r,Rh.g,Rh.b,w,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),o=w,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,M(a,o)},render:m,addToRenderList:y,dispose:v}}function ob(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(E,I,P,N,F){let H=!1,G=u(E,N,P,I);r!==G&&(r=G,c(r.object)),H=d(E,N,P,F),H&&p(E,N,P,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(E,I,P,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,I,P,N){let F=N.wireframe===!0,H=n[I.id];H===void 0&&(H={},n[I.id]=H);let G=E.isInstancedMesh===!0?E.id:0,K=H[G];K===void 0&&(K={},H[G]=K);let X=K[P.id];X===void 0&&(X={},K[P.id]=X);let rt=X[F];return rt===void 0&&(rt=f(l()),X[F]=rt),rt}function f(E){let I=[],P=[],N=[];for(let F=0;F<e;F++)I[F]=0,P[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:N,object:E,attributes:{},index:null}}function d(E,I,P,N){let F=r.attributes,H=I.attributes,G=0,K=P.getAttributes();for(let X in K)if(K[X].location>=0){let mt=F[X],At=H[X];if(At===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(At=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(At=E.instanceColor)),mt===void 0||mt.attribute!==At||At&&mt.data!==At.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function p(E,I,P,N){let F={},H=I.attributes,G=0,K=P.getAttributes();for(let X in K)if(K[X].location>=0){let mt=H[X];mt===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(mt=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(mt=E.instanceColor));let At={};At.attribute=mt,mt&&mt.data&&(At.data=mt.data),F[X]=At,G++}r.attributes=F,r.attributesNum=G,r.index=N}function _(){let E=r.newAttributes;for(let I=0,P=E.length;I<P;I++)E[I]=0}function g(E){m(E,0)}function m(E,I){let P=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;P[E]=1,N[E]===0&&(i.enableVertexAttribArray(E),N[E]=1),F[E]!==I&&(i.vertexAttribDivisor(E,I),F[E]=I)}function y(){let E=r.newAttributes,I=r.enabledAttributes;for(let P=0,N=I.length;P<N;P++)I[P]!==E[P]&&(i.disableVertexAttribArray(P),I[P]=0)}function M(E,I,P,N,F,H,G){G===!0?i.vertexAttribIPointer(E,I,P,F,H):i.vertexAttribPointer(E,I,P,N,F,H)}function v(E,I,P,N){_();let F=N.attributes,H=P.getAttributes(),G=I.defaultAttributeValues;for(let K in H){let X=H[K];if(X.location>=0){let rt=F[K];if(rt===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(rt=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(rt=E.instanceColor)),rt!==void 0){let mt=rt.normalized,At=rt.itemSize,Ft=t.get(rt);if(Ft===void 0)continue;let at=Ft.buffer,_t=Ft.type,It=Ft.bytesPerElement,Ut=_t===i.INT||_t===i.UNSIGNED_INT||rt.gpuType===qu;if(rt.isInterleavedBufferAttribute){let St=rt.data,Ht=St.isInterleavedBuffer===!0?St.stride:St.itemSize,fe=rt.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let kt=0;kt<X.locationSize;kt++)m(X.location+kt,St.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let kt=0;kt<X.locationSize;kt++)g(X.location+kt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let kt=0;kt<X.locationSize;kt++)M(X.location+kt,At/X.locationSize,_t,mt,Ht*It,(fe+At/X.locationSize*kt)*It,Ut)}else{if(rt.isInstancedBufferAttribute){for(let St=0;St<X.locationSize;St++)m(X.location+St,rt.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let St=0;St<X.locationSize;St++)g(X.location+St);i.bindBuffer(i.ARRAY_BUFFER,at);for(let St=0;St<X.locationSize;St++)M(X.location+St,At/X.locationSize,_t,mt,At*It,At/X.locationSize*St*It,Ut)}}else if(G!==void 0){let mt=G[K];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(X.location,mt);break;case 3:i.vertexAttrib3fv(X.location,mt);break;case 4:i.vertexAttrib4fv(X.location,mt);break;default:i.vertexAttrib1fv(X.location,mt)}}}}y()}function b(){A();for(let E in n){let I=n[E];for(let P in I){let N=I[P];for(let F in N){let H=N[F];for(let G in H)h(H[G].object),delete H[G];delete N[F]}}delete n[E]}}function w(E){if(n[E.id]===void 0)return;let I=n[E.id];for(let P in I){let N=I[P];for(let F in N){let H=N[F];for(let G in H)h(H[G].object),delete H[G];delete N[F]}}delete n[E.id]}function x(E){for(let I in n){let P=n[I];for(let N in P){let F=P[N];if(F[E.id]===void 0)continue;let H=F[E.id];for(let G in H)h(H[G].object),delete H[G];delete F[E.id]}}}function S(E){for(let I in n){let P=n[I],N=E.isInstancedMesh===!0?E.id:0,F=P[N];if(F!==void 0){for(let H in F){let G=F[H];for(let K in G)h(G[K].object),delete G[K];delete F[H]}delete P[N],Object.keys(P).length===0&&delete n[I]}}}function A(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function lb(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cb(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Xn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Qn&&x!==_n&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:b,samples:w}}function ub(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,M=y*4,v=m.clippingState||null;l.value=v,v=h(p,f,M,d);for(let b=0;b!==M;++b)v[b]=e[b];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=d+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=d;M!==_;++M,v+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Z0=256,hb=3,fb=20,mx=256,gx=16,db=3,pb=new U,mb=new Yt,Nh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ih(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=pb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(mb));let g=new Fa(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Z0,Cl(t))}_fromTexture(t,e){t.mapping===Es||t.mapping===Js?this._setSize(t.image.length===0?Z0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Lh(t,!1,!1),n=Math.log2(t)-hb;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gb(),this._integrationMaterial=xb());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gx);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-db)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(mx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=yb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function gb(){return Ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mx}u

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
	`)}function xb(){return Ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gx}},`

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
	`)}function yb(){return Ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fb}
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
	`)}function _b(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===yl||d===_l)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Nl(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===yl||d===_l,_=d===Es||d===Js;if(p||_){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Nh(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Nh(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===yl?f.mapping=Es:d===_l&&(f.mapping=Js),f}function l(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function vb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ji("WebGLRenderer: "+n+" extension not supported."),s}}}function Mb(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=_!==null?_.count:g.count-1,M=g.count>=65535?Wo:Go,v=new M(Math.ceil(y/3)*6,1),b=v.array;if(_!==null){let x=_.array;m=_.version;for(let S=0,A=0;S<y;S+=3){let T=x[S+0],E=x[S+1],I=x[S+2];b[A++]=T,b[A++]=E,b[A++]=E,b[A++]=I,b[A++]=I,b[A++]=T}}else{m=g.version;for(let x=0,S=0;x<y;x+=3){let A=x+0,T=x+1,E=x+2;b[S++]=A,b[S++]=T,b[S++]=T,b[S++]=E,b[S++]=E,b[S++]=A}}v.version=m;let w=r.get(p);w&&t.remove(w),r.set(p,v)}function f(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Sb(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let g=0;g<d;g++)_+=f[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wb(i,t,e){let n=new WeakMap,s=new me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let A=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let v=o.attributes.position.count*M,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*b*4*u),x=new Ho(w,v,b,u);x.type=_n,x.needsUpdate=!0;let S=M*4;for(let T=0;T<u;T++){let E=g[T],I=m[T],P=y[T],N=v*b*4*T;for(let F=0;F<E.count;F++){let H=F*S;d===!0&&(s.fromBufferAttribute(E,F),w[N+H+0]=s.x,w[N+H+1]=s.y,w[N+H+2]=s.z,w[N+H+3]=0),p===!0&&(s.fromBufferAttribute(I,F),w[N+H+4]=s.x,w[N+H+5]=s.y,w[N+H+6]=s.z,w[N+H+7]=0),_===!0&&(s.fromBufferAttribute(P,F),w[N+H+8]=s.x,w[N+H+9]=s.y,w[N+H+10]=s.z,w[N+H+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new dt(v,b)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Tb(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ab={[Jd]:"LINEAR_TONE_MAPPING",[Kd]:"REINHARD_TONE_MAPPING",[jd]:"CINEON_TONE_MAPPING",[Qd]:"ACES_FILMIC_TONE_MAPPING",[ep]:"AGX_TONE_MAPPING",[np]:"NEUTRAL_TONE_MAPPING",[tp]:"CUSTOM_TONE_MAPPING"};function Eb(i,t,e,n,s,r){let a=new je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Re;h.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let u=new Ru({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new te(h,u),d=new Ts(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,y=null,M=[],v=!1,b=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let S=0;S<M.length;S++){let A=M[S];A.setSize&&A.setSize(w,x)}},this.setEffects=function(w){M=w,v=M.length>0&&M[0].isRenderPass===!0;let x=a.width,S=a.height;M.length>0&&o===null&&(o=new je(x,S,{type:pi,depthBuffer:!1,stencilBuffer:!1}),l=new je(x,S,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&M.some(T=>T.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Ui(x,S),r===!0&&(c.format=is,c.type=Ir)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let T=0;T<M.length;T++){let E=M[T];E.setSize&&E.setSize(x,S),A&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(w,x){if(g||w.toneMapping===ns&&M.length===0)return!1;if(y=x,x!==null){let S=x.width,A=x.height;(a.width!==S||a.height!==A)&&this.setSize(S,A)}return v===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=ns,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=m,g=!0;let x=performance.now(),S=(x-b)/1e3;b=x;let A=a,T=o;for(let E=0;E<M.length;E++){let I=M[E];I.enabled!==!1&&(I.render(w,T,A,S),I.needsSwap!==!1&&(A=T,T=T===o?l:o))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,u.defines={},ce.getTransfer(p)===Ce&&(u.defines.SRGB_TRANSFER="");let E=Ab[_];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(y),w.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var xx=new qn,yx=new Ui(1,1),_x=new Ko(1),vx=new Ho,Mx=new xu,Sx=new Jo,J0=[],K0=[],j0=new Float32Array(16),Q0=new Float32Array(9),tx=new Float32Array(4);function Ga(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=J0[s];if(r===void 0&&(r=new Float32Array(s),J0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Uh(i,t){let e=K0[t];e===void 0&&(e=new Int32Array(t),K0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Rb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2fv(this.addr,t),pn(e,t)}}function Pb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;i.uniform3fv(this.addr,t),pn(e,t)}}function Ib(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4fv(this.addr,t),pn(e,t)}}function Lb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;tx.set(n),i.uniformMatrix2fv(this.addr,!1,tx),pn(e,n)}}function Nb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;Q0.set(n),i.uniformMatrix3fv(this.addr,!1,Q0),pn(e,n)}}function Db(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;j0.set(n),i.uniformMatrix4fv(this.addr,!1,j0),pn(e,n)}}function Ub(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Fb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2iv(this.addr,t),pn(e,t)}}function Ob(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3iv(this.addr,t),pn(e,t)}}function Bb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4iv(this.addr,t),pn(e,t)}}function zb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function kb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2uiv(this.addr,t),pn(e,t)}}function Vb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3uiv(this.addr,t),pn(e,t)}}function Hb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4uiv(this.addr,t),pn(e,t)}}function Fh(i){return i.version===0&&(i.compareFunction=dp,i.needsUpdate=!0),i}function Gb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fh(yx):r=xx,e.setTexture2D(t||r,s)}function Wb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mx,s)}function Xb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fh(_x):r=Sx,e.setTextureCube(t||r,s)}function qb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vx,s)}function Yb(i){switch(i){case 5126:return Cb;case 35664:return Rb;case 35665:return Pb;case 35666:return Ib;case 35674:return Lb;case 35675:return Nb;case 35676:return Db;case 5124:case 35670:return Ub;case 35667:case 35671:return Fb;case 35668:case 35672:return Ob;case 35669:case 35673:return Bb;case 5125:return zb;case 36294:return kb;case 36295:return Vb;case 36296:return Hb;case 35678:case 36198:case 36298:case 36306:case 35682:return Gb;case 35679:case 36299:case 36307:return Wb;case 35680:case 36300:case 36308:case 36293:return Xb;case 36289:case 36303:case 36311:case 36292:return qb}}function $b(i,t){i.uniform1fv(this.addr,t)}function Zb(i,t){let e=Ga(t,this.size,2);i.uniform2fv(this.addr,e)}function Jb(i,t){let e=Ga(t,this.size,3);i.uniform3fv(this.addr,e)}function Kb(i,t){let e=Ga(t,this.size,4);i.uniform4fv(this.addr,e)}function jb(i,t){let e=Ga(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qb(i,t){let e=Ga(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tw(i,t){let e=Ga(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ew(i,t){i.uniform1iv(this.addr,t)}function nw(i,t){i.uniform2iv(this.addr,t)}function iw(i,t){i.uniform3iv(this.addr,t)}function sw(i,t){i.uniform4iv(this.addr,t)}function rw(i,t){i.uniform1uiv(this.addr,t)}function aw(i,t){i.uniform2uiv(this.addr,t)}function ow(i,t){i.uniform3uiv(this.addr,t)}function lw(i,t){i.uniform4uiv(this.addr,t)}function cw(i,t,e){let n=this.cache,s=t.length,r=Uh(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fh(yx):a=xx;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function uw(i,t,e){let n=this.cache,s=t.length,r=Uh(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Mx,r[a])}function hw(i,t,e){let n=this.cache,s=t.length,r=Uh(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fh(_x):a=Sx;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function fw(i,t,e){let n=this.cache,s=t.length,r=Uh(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||vx,r[a])}function dw(i){switch(i){case 5126:return $b;case 35664:return Zb;case 35665:return Jb;case 35666:return Kb;case 35674:return jb;case 35675:return Qb;case 35676:return tw;case 5124:case 35670:return ew;case 35667:case 35671:return nw;case 35668:case 35672:return iw;case 35669:case 35673:return sw;case 5125:return rw;case 36294:return aw;case 36295:return ow;case 36296:return lw;case 35678:case 36198:case 36298:case 36306:case 35682:return cw;case 35679:case 36299:case 36307:return uw;case 35680:case 36300:case 36308:case 36293:return hw;case 36289:case 36303:case 36311:case 36292:return fw}}var Lp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yb(e.type)}},Np=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dw(e.type)}},Dp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Rp=/(\w+)(\])?(\[|\.)?/g;function ex(i,t){i.seq.push(t),i.map[t.id]=t}function pw(i,t,e){let n=i.name,s=n.length;for(Rp.lastIndex=0;;){let r=Rp.exec(n),a=Rp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ex(e,c===void 0?new Lp(o,i,t):new Np(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Dp(o),ex(e,u)),e=u}}}var ka=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);pw(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function nx(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var mw=37297,gw=0;function xw(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ix=new Kt;function yw(i){ce._getMatrix(ix,ce.workingColorSpace,i);let t=`mat3( ${ix.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case zo:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sx(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+xw(i.getShaderSource(t),o)}else return r}function _w(i,t){let e=yw(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vw={[Jd]:"Linear",[Kd]:"Reinhard",[jd]:"Cineon",[Qd]:"ACESFilmic",[ep]:"AgX",[np]:"Neutral",[tp]:"Custom"};function Mw(i,t){let e=vw[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ph=new U;function Sw(){ce.getLuminanceCoefficients(Ph);let i=Ph.x.toFixed(4),t=Ph.y.toFixed(4),e=Ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ll).join(`
`)}function ww(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tw(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ll(i){return i!==""}function rx(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ax(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Aw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Up(i){return i.replace(Aw,Ew)}function Ew(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Up(e)}var Cw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ox(i){return i.replace(Cw,Rw)}function Rw(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lx(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Pw={[Cr]:"SHADOWMAP_TYPE_PCF",[Oa]:"SHADOWMAP_TYPE_VSM"};function Iw(i){return Pw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lw={[Js]:"ENVMAP_MODE_REFRACTION"};function Nw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Lw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dw={[Wu]:"ENVMAP_BLENDING_MULTIPLY",[b0]:"ENVMAP_BLENDING_MIX",[w0]:"ENVMAP_BLENDING_ADD"};function Uw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dw[i.combine]||"ENVMAP_BLENDING_NONE"}function Fw(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Iw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Nw(e),u=Uw(e),f=bw(e),d=ww(r),p=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ll).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ll).join(`
`),g.length>0&&(g+=`
`)):(_=[lx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ll).join(`
`),g=[lx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ns?"#define TONE_MAPPING":"",e.toneMapping!==ns?se.tonemapping_pars_fragment:"",e.toneMapping!==ns?Mw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,_w("linearToOutputTexel",e.outputColorSpace),Sw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ll).join(`
`)),a=Up(a),a=rx(a,e),a=ax(a,e),o=Up(o),o=rx(o,e),o=ax(o,e),a=ox(a),o=ox(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===mp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+_+a,M=m+g+o,v=nx(s,s.VERTEX_SHADER,y),b=nx(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(T){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(v)||"",P=s.getShaderInfoLog(b)||"",N=E.trim(),F=I.trim(),H=P.trim(),G=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,b);else{let X=sx(s,v,"vertex"),rt=sx(s,b,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+X+`
`+rt)}else N!==""?Xt("WebGLProgram: Program Info Log:",N):(F===""||H==="")&&(K=!1);K&&(T.diagnostics={runnable:G,programLog:N,vertexShader:{log:F,prefix:_},fragmentShader:{log:H,prefix:g}})}s.deleteShader(v),s.deleteShader(b),x=new ka(s,p),S=Tw(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,mw)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gw++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=b,this}var Ow=0,Fp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Op(t),e.set(t,n)),n}},Op=class{constructor(t){this.id=Ow++,this.code=t,this.usedTimes=0}};function Bw(i){return i===Ks||i===Tl||i===Al}function zw(i,t,e,n,s,r){let a=new Ta,o=new Fp,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,A,T,E,I){let P=T.fog,N=E.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||F,H),K=f[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Xt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let rt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,mt=rt!==void 0?rt.length:0,At=0;N.morphAttributes.position!==void 0&&(At=1),N.morphAttributes.normal!==void 0&&(At=2),N.morphAttributes.color!==void 0&&(At=3);let Ft,at,_t,It;if(K){let ot=Yn[K];Ft=ot.vertexShader,at=ot.fragmentShader}else{Ft=x.vertexShader,at=x.fragmentShader;let ot=o.getVertexShaderStage(x),Ct=o.getFragmentShaderStage(x);o.update(x,ot,Ct),_t=ot.id,It=Ct.id}let Ut=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Ht=E.isInstancedMesh===!0,fe=E.isBatchedMesh===!0,kt=!!x.map,ie=!!x.matcap,pe=!!G,jt=pe&&G.isPMREMTexture===!0,Ae=!!x.aoMap,Me=!!x.lightMap,$e=!!x.bumpMap&&x.wireframe===!1,Se=!!x.normalMap,gn=!!x.displacementMap,Ge=!!x.emissiveMap,on=!!x.metalnessMap,tn=!!x.roughnessMap,Ee=x.anisotropy>0,V=x.clearcoat>0,xn=x.diffuseRoughness>0,Le=x.dispersion>0,j=x.retroreflectivity>0,J=x.iridescence>0,pt=x.sheen>0,gt=x.transmission>0,Et=Ee&&!!x.anisotropyMap,L=V&&!!x.clearcoatMap,C=V&&!!x.clearcoatNormalMap,B=V&&!!x.clearcoatRoughnessMap,Y=xn&&!!x.diffuseRoughnessMap,W=J&&!!x.iridescenceMap,ht=J&&!!x.iridescenceThicknessMap,ft=pt&&!!x.sheenColorMap,et=pt&&!!x.sheenRoughnessMap,tt=!!x.specularMap,yt=!!x.specularColorMap,Pt=!!x.specularIntensityMap,O=gt&&!!x.transmissionMap,nt=gt&&!!x.thicknessMap,ct=!!x.gradientMap,xt=!!x.alphaMap,vt=x.alphaTest>0,Mt=!!x.alphaHash,z=!!x.extensions,D=ns;x.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(D=i.toneMapping);let $=jt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,st={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Ft,fragmentShader:at,defines:x.defines,customVertexShaderID:_t,customFragmentShaderID:It,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:fe,batchingColor:fe&&E._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&E.instanceColor!==null,instancingMorph:Ht&&E.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:kt,matcap:ie,envMap:pe,envMapMode:pe&&G.mapping,envMapPMREM:jt,envMapMaxLod:jt?$.length-1:null,envMapSize:jt?$[0].width:null,aoMap:Ae,lightMap:Me,bumpMap:$e,normalMap:Se,displacementMap:gn,emissiveMap:Ge,normalMapObjectSpace:Se&&x.normalMapType===E0,normalMapTangentSpace:Se&&x.normalMapType===El,packedNormalMap:Se&&x.normalMapType===El&&Bw(x.normalMap.format),metalnessMap:on,roughnessMap:tn,anisotropy:Ee,anisotropyMap:Et,clearcoat:V,clearcoatMap:L,clearcoatNormalMap:C,clearcoatRoughnessMap:B,diffuseRoughness:xn,diffuseRoughnessMap:Y,dispersion:Le,retroreflection:j,iridescence:J,iridescenceMap:W,iridescenceThicknessMap:ht,sheen:pt,sheenColorMap:ft,sheenRoughnessMap:et,specularMap:tt,specularColorMap:yt,specularIntensityMap:Pt,transmission:gt,transmissionMap:O,thicknessMap:nt,gradientMap:ct,opaque:x.transparent===!1&&x.blending===Ba&&x.alphaToCoverage===!1,alphaMap:xt,alphaTest:vt,alphaHash:Mt,combine:x.combine,mapUv:kt&&d(x.map.channel),aoMapUv:Ae&&d(x.aoMap.channel),lightMapUv:Me&&d(x.lightMap.channel),bumpMapUv:$e&&d(x.bumpMap.channel),normalMapUv:Se&&d(x.normalMap.channel),displacementMapUv:gn&&d(x.displacementMap.channel),emissiveMapUv:Ge&&d(x.emissiveMap.channel),metalnessMapUv:on&&d(x.metalnessMap.channel),roughnessMapUv:tn&&d(x.roughnessMap.channel),anisotropyMapUv:Et&&d(x.anisotropyMap.channel),clearcoatMapUv:L&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:W&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&d(x.sheenRoughnessMap.channel),specularMapUv:tt&&d(x.specularMap.channel),specularColorMapUv:yt&&d(x.specularColorMap.channel),specularIntensityMapUv:Pt&&d(x.specularIntensityMap.channel),transmissionMapUv:O&&d(x.transmissionMap.channel),thicknessMapUv:nt&&d(x.thicknessMap.channel),alphaMapUv:xt&&d(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Se||Ee),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!N.attributes.uv&&(kt||xt),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&Se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:At,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(ot=>ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:D,decodeVideoTexture:kt&&x.map.isVideoTexture===!0&&ce.getTransfer(x.map.colorSpace)===Ce,decodeVideoTextureEmissive:Ge&&x.emissiveMap.isVideoTexture===!0&&ce.getTransfer(x.emissiveMap.colorSpace)===Ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ze,flipSided:x.side===Mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:z&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(z&&x.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)S.push(A),S.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=f[x.type],A;if(S){let T=Yn[S];A=Pl.clone(T.uniforms)}else A=x.uniforms;return A}function M(x,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new Fw(i,S,x,s),c.push(A),h.set(S,A)),A}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:w}}function kw(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Vw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function cx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ux(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,_,g,m){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},i[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=g,y.group=m),t++,y}function l(f,d,p,_,g,m,y){y.reversedDepth===!0&&(g=-g);let M=o(f,d,p,_,g,m);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(f,d,p,_,g,m){let y=o(f,d,p,_,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||Vw),n.length>1&&n.sort(d||cx),s.length>1&&s.sort(d||cx)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Hw(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ux,i.set(n,[a])):s>=r.length?(a=new ux,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Yt};break;case"SpotLight":e={position:new U,direction:new U,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Ww(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xw=0;function qw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yw(i){let t=new Gw,e=Ww(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Bt,a=new Bt;function o(c){let h=0,u=0,f=0,d=0,p=0,_=0,g=0,m=0,y=0,M=0,v=0,b=0,w=0,x=0,S=0,A=0;c.sort(qw);for(let E=0,I=c.length;E<I;E++){let P=c[E],N=P.color,F=P.intensity,H=P.distance,G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ks?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*F,u+=N.g*F,f+=N.b*F;else if(P.isSunLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,rt=e.get(P);rt.shadowIntensity=X.intensity,rt.shadowBias=X.bias,rt.shadowNormalBias=X.normalBias,rt.shadowRadius=X.radius,rt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=rt,n.sunShadowMap[p]=G;let mt=X.getViewportCount();for(let At=0;At<mt;At++)n.sunShadowMatrix[_+At]=X.getMatrix(At),n.sunShadowCascade[_+At]=X._cascadeData[At];_+=mt,p++}n.sun[d]=K,d++}else if(P.isDirectionalLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,rt=e.get(P);rt.shadowIntensity=X.intensity,rt.shadowBias=X.bias,rt.shadowNormalBias=X.normalBias,rt.shadowRadius=X.radius,rt.shadowMapSize=X.mapSize,n.directionalShadow[g]=rt,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=P.shadow.matrix,b++}n.directional[g]=K,g++}else if(P.isSpotLight){let K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(N).multiplyScalar(F),K.distance=H,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[y]=K;let X=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,X.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[y]=X.matrix,P.castShadow){let rt=e.get(P);rt.shadowIntensity=X.intensity,rt.shadowBias=X.bias,rt.shadowNormalBias=X.normalBias,rt.shadowRadius=X.radius,rt.shadowMapSize=X.mapSize,n.spotShadow[y]=rt,n.spotShadowMap[y]=G,x++}y++}else if(P.isRectAreaLight){let K=t.get(P);K.color.copy(N).multiplyScalar(F),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=K,M++}else if(P.isPointLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let X=P.shadow,rt=e.get(P);rt.shadowIntensity=X.intensity,rt.shadowBias=X.bias,rt.shadowNormalBias=X.normalBias,rt.shadowRadius=X.radius,rt.shadowMapSize=X.mapSize,rt.shadowCameraNear=X.camera.near,rt.shadowCameraFar=X.camera.far,n.pointShadow[m]=rt,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=P.shadow.matrix,w++}n.point[m]=K,m++}else if(P.isHemisphereLight){let K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(F),K.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[v]=K,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==M||T.hemiLength!==v||T.numSunShadows!==p||T.numDirectionalShadows!==b||T.numPointShadows!==w||T.numSpotShadows!==x||T.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=M,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,T.sunLength=d,T.directionalLength=g,T.pointLength=m,T.spotLength=y,T.rectAreaLength=M,T.hemiLength=v,T.numSunShadows=p,T.numDirectionalShadows=b,T.numPointShadows=w,T.numSpotShadows=x,T.numSpotMaps=S,n.version=Xw++)}function l(c,h){let u=0,f=0,d=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(v.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function hx(i){let t=new Yw(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $w(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new hx(i),t.set(s,[o])):r>=a.length?(o=new hx(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Zw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jw=`uniform sampler2D shadow_pass;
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
}`,Kw=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],jw=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],fx=new Bt,Il=new U,Pp=new U;function Qw(i,t,e){let n=new ws,s=new dt,r=new dt,a=new me,o=new Ua,l=new Pu,c={},h=e.maxTextureSize,u={[Fi]:Mn,[Mn]:Fi,[ze]:ze},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Zw,fragmentShader:Jw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Re;p.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new te(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cr;let m=this.type;this.render=function(w,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===s0&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cr);let A=i.getRenderTarget(),T=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),I=i.state;I.setBlending(As),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=m!==this.type;P&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=w.length;N<F;N++){let H=w[N],G=H.shadow;if(G===void 0){Xt("WebGLShadowMap:",H,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let K=G.getFrameExtents();s.multiply(K),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,G.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||P===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Oa){if(H.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new je(s.x,s.y,{format:Ks,type:pi,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),G.map.texture.name=H.name+".shadowMap",G.map.depthTexture=new Ui(s.x,s.y,_n),G.map.depthTexture.name=H.name+".shadowMapDepth",G.map.depthTexture.format=Qi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ve,G.map.depthTexture.magFilter=ve}else H.isPointLight?(G.map=new Nl(s.x),G.map.depthTexture=new Ko(s.x,ti)):(G.map=new je(s.x,s.y),G.map.depthTexture=new Ui(s.x,s.y,ti)),G.map.depthTexture.name=H.name+".shadowMap",G.map.depthTexture.format=Qi,this.type===Cr?(G.map.depthTexture.compareFunction=X?fp:hp,G.map.depthTexture.minFilter=Wn,G.map.depthTexture.magFilter=Wn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ve,G.map.depthTexture.magFilter=ve);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let rt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();H.isPointLight!==!0&&G.updateMatrices(H,S);let mt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let At=0;At<rt;At++){let Ft=G.getCamera(At);if(H.isPointLight){let at=G.camera,_t=G.matrix,It=H.distance||at.far;It!==at.far&&(at.far=It,at.updateProjectionMatrix()),Il.setFromMatrixPosition(H.matrixWorld),at.position.copy(Il),Pp.copy(at.position),Pp.add(Kw[At]),at.up.copy(jw[At]),at.lookAt(Pp),at.updateMatrixWorld(),_t.makeTranslation(-Il.x,-Il.y,-Il.z),fx.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),G._frustum.setFromProjectionMatrix(fx,at.coordinateSystem,at.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,At),i.clear();else{At===0&&(i.setRenderTarget(G.map),i.clear());let at=G.getViewport(At);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),I.viewport(a)}n=G.getFrustum(At),v(x,S,Ft,H,mt,this.type)}G.isPointLightShadow!==!0&&this.type===Oa&&y(G,S),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(A,T,E)};function y(w,x){let S=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new je(s.x,s.y,{format:Ks,type:pi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,d,_,null)}function M(w,x,S,A){let T=null,E=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)T=E;else if(T=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=T.uuid,P=x.uuid,N=c[I];N===void 0&&(N={},c[I]=N);let F=N[P];F===void 0&&(F=T.clone(),N[P]=F,x.addEventListener("dispose",b)),T=F}if(T.visible=x.visible,T.wireframe=x.wireframe,A===Oa?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:u[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=i.properties.get(T);I.light=S}return T}function v(w,x,S,A,T,E){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===Oa)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let N=t.update(w),F=w.material;if(Array.isArray(F)){let H=N.groups;for(let G=0,K=H.length;G<K;G++){let X=H[G],rt=F[X.materialIndex];if(rt&&rt.visible){let mt=M(w,rt,A,E);w.onBeforeShadow(i,w,x,S,N,mt,X),i.renderBufferDirect(S,null,N,mt,w,X),w.onAfterShadow(i,w,x,S,N,mt,X)}}}else if(F.visible){let H=M(w,F,A,E);w.onBeforeShadow(i,w,x,S,N,H,null),i.renderBufferDirect(S,null,N,H,w,null),w.onAfterShadow(i,w,x,S,N,H,null)}}let P=w.children;for(let N=0,F=P.length;N<F;N++)v(P[N],x,S,A,T,E)}function b(w){w.target.removeEventListener("dispose",b);for(let S in c){let A=c[S],T=w.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function tT(i,t){function e(){let O=!1,nt=new me,ct=null,xt=new me(0,0,0,0);return{setMask:function(vt){ct!==vt&&!O&&(i.colorMask(vt,vt,vt,vt),ct=vt)},setLocked:function(vt){O=vt},setClear:function(vt,Mt,z,D,$){$===!0&&(vt*=D,Mt*=D,z*=D),nt.set(vt,Mt,z,D),xt.equals(nt)===!1&&(i.clearColor(vt,Mt,z,D),xt.copy(nt))},reset:function(){O=!1,ct=null,xt.set(-1,0,0,0)}}}function n(){let O=!1,nt=!1,ct=null,xt=null,vt=null;return{setReversed:function(Mt){if(nt!==Mt){let z=t.get("EXT_clip_control");Mt?z.clipControlEXT(z.LOWER_LEFT_EXT,z.ZERO_TO_ONE_EXT):z.clipControlEXT(z.LOWER_LEFT_EXT,z.NEGATIVE_ONE_TO_ONE_EXT),nt=Mt;let D=vt;vt=null,this.setClear(D)}},getReversed:function(){return nt},setTest:function(Mt){Mt?St(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(Mt){ct!==Mt&&!O&&(i.depthMask(Mt),ct=Mt)},setFunc:function(Mt){if(nt&&(Mt=O0[Mt]),xt!==Mt){switch(Mt){case au:i.depthFunc(i.NEVER);break;case ou:i.depthFunc(i.ALWAYS);break;case lu:i.depthFunc(i.LESS);break;case _a:i.depthFunc(i.LEQUAL);break;case cu:i.depthFunc(i.EQUAL);break;case uu:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case hu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Mt}},setLocked:function(Mt){O=Mt},setClear:function(Mt){vt!==Mt&&(vt=Mt,nt&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){O=!1,ct=null,xt=null,vt=null,nt=!1}}}function s(){let O=!1,nt=null,ct=null,xt=null,vt=null,Mt=null,z=null,D=null,$=null;return{setTest:function(st){O||(st?St(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(st){nt!==st&&!O&&(i.stencilMask(st),nt=st)},setFunc:function(st,ot,Ct){(ct!==st||xt!==ot||vt!==Ct)&&(i.stencilFunc(st,ot,Ct),ct=st,xt=ot,vt=Ct)},setOp:function(st,ot,Ct){(Mt!==st||z!==ot||D!==Ct)&&(i.stencilOp(st,ot,Ct),Mt=st,z=ot,D=Ct)},setLocked:function(st){O=st},setClear:function(st){$!==st&&(i.clearStencil(st),$=st)},reset:function(){O=!1,nt=null,ct=null,xt=null,vt=null,Mt=null,z=null,D=null,$=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],_=null,g=!1,m=null,y=null,M=null,v=null,b=null,w=null,x=null,S=new Yt(0,0,0),A=0,T=!1,E=null,I=null,P=null,N=null,F=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,K=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=K>=2);let rt=null,mt={},At=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),at=new me().fromArray(At),_t=new me().fromArray(Ft);function It(O,nt,ct,xt){let vt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(O,Mt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let z=0;z<ct;z++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(nt+z,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return Mt}let Ut={};Ut[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(i.DEPTH_TEST),a.setFunc(_a),Se(!1),gn(Wd),St(i.CULL_FACE),Me(As);function St(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Ht(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function fe(O,nt){return O===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===nt&&f[i.READ_FRAMEBUFFER]===nt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,nt),f[i.DRAW_FRAMEBUFFER]=nt,f[i.READ_FRAMEBUFFER]=nt,!0):f[O]===nt?!1:(i.bindFramebuffer(O,nt),f[O]=nt,!0)}function kt(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),f[O]||null}function ie(O,nt){let ct=p,xt=!1;if(O){ct=d.get(nt),ct===void 0&&(ct=[],d.set(nt,ct));let vt=O.textures;if(ct.length!==vt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,z=vt.length;Mt<z;Mt++)ct[Mt]=i.COLOR_ATTACHMENT0+Mt;ct.length=vt.length,xt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ct)}function pe(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let jt={[Rr]:i.FUNC_ADD,[a0]:i.FUNC_SUBTRACT,[o0]:i.FUNC_REVERSE_SUBTRACT};jt[l0]=i.MIN,jt[c0]=i.MAX;let Ae={[u0]:i.ZERO,[h0]:i.ONE,[f0]:i.SRC_COLOR,[$d]:i.SRC_ALPHA,[y0]:i.SRC_ALPHA_SATURATE,[g0]:i.DST_COLOR,[p0]:i.DST_ALPHA,[d0]:i.ONE_MINUS_SRC_COLOR,[Zd]:i.ONE_MINUS_SRC_ALPHA,[x0]:i.ONE_MINUS_DST_COLOR,[m0]:i.ONE_MINUS_DST_ALPHA,[_0]:i.CONSTANT_COLOR,[v0]:i.ONE_MINUS_CONSTANT_COLOR,[M0]:i.CONSTANT_ALPHA,[S0]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(O,nt,ct,xt,vt,Mt,z,D,$,st){if(O===As){g===!0&&(Ht(i.BLEND),g=!1);return}if(g===!1&&(St(i.BLEND),g=!0),O!==r0){if(O!==m||st!==T){if((y!==Rr||b!==Rr)&&(i.blendEquation(i.FUNC_ADD),y=Rr,b=Rr),st)switch(O){case Ba:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xd:i.blendFunc(i.ONE,i.ONE);break;case qd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",O);break}else switch(O){case Ba:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qd:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yd:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",O);break}M=null,v=null,w=null,x=null,S.set(0,0,0),A=0,m=O,T=st}return}vt=vt||nt,Mt=Mt||ct,z=z||xt,(nt!==y||vt!==b)&&(i.blendEquationSeparate(jt[nt],jt[vt]),y=nt,b=vt),(ct!==M||xt!==v||Mt!==w||z!==x)&&(i.blendFuncSeparate(Ae[ct],Ae[xt],Ae[Mt],Ae[z]),M=ct,v=xt,w=Mt,x=z),(D.equals(S)===!1||$!==A)&&(i.blendColor(D.r,D.g,D.b,$),S.copy(D),A=$),m=O,T=!1}function $e(O,nt){O.side===ze?Ht(i.CULL_FACE):St(i.CULL_FACE);let ct=O.side===Mn;nt&&(ct=!ct),Se(ct),O.blending===Ba&&O.transparent===!1?Me(As):Me(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let xt=O.stencilWrite;o.setTest(xt),xt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),on(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(O){E!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),E=O)}function gn(O){O!==n0?(St(i.CULL_FACE),O!==I&&(O===Wd?i.cullFace(i.BACK):O===i0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),I=O}function Ge(O){O!==P&&(G&&i.lineWidth(O),P=O)}function on(O,nt,ct){O?(St(i.POLYGON_OFFSET_FILL),(N!==nt||F!==ct)&&(N=nt,F=ct,a.getReversed()&&(nt=-nt,ct=-ct),i.polygonOffset(nt,ct))):Ht(i.POLYGON_OFFSET_FILL)}function tn(O){O?St(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function Ee(O){O===void 0&&(O=i.TEXTURE0+H-1),rt!==O&&(i.activeTexture(O),rt=O)}function V(O,nt,ct){ct===void 0&&(rt===null?ct=i.TEXTURE0+H-1:ct=rt);let xt=mt[ct];xt===void 0&&(xt={type:void 0,texture:void 0},mt[ct]=xt),(xt.type!==O||xt.texture!==nt)&&(rt!==ct&&(i.activeTexture(ct),rt=ct),i.bindTexture(O,nt||Ut[O]),xt.type=O,xt.texture=nt)}function xn(){let O=mt[rt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Le(){try{i.compressedTexImage2D(...arguments)}catch(O){qt("WebGLState:",O)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(O){qt("WebGLState:",O)}}function J(){try{i.texSubImage2D(...arguments)}catch(O){qt("WebGLState:",O)}}function pt(){try{i.texSubImage3D(...arguments)}catch(O){qt("WebGLState:",O)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){qt("WebGLState:",O)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(O){qt("WebGLState:",O)}}function L(){try{i.texStorage2D(...arguments)}catch(O){qt("WebGLState:",O)}}function C(){try{i.texStorage3D(...arguments)}catch(O){qt("WebGLState:",O)}}function B(){try{i.texImage2D(...arguments)}catch(O){qt("WebGLState:",O)}}function Y(){try{i.texImage3D(...arguments)}catch(O){qt("WebGLState:",O)}}function W(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function ht(O,nt){u[O]!==nt&&(i.pixelStorei(O,nt),u[O]=nt)}function ft(O){at.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),at.copy(O))}function et(O){_t.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),_t.copy(O))}function tt(O,nt){let ct=c.get(nt);ct===void 0&&(ct=new WeakMap,c.set(nt,ct));let xt=ct.get(O);xt===void 0&&(xt=i.getUniformBlockIndex(nt,O.name),i.uniformBlockBinding(nt,xt,xt),ct.set(O,xt))}function yt(O,nt,ct){let vt=c.get(nt).get(O);l[vt]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,ct),l[vt]=ct)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},rt=null,mt={},f={},l={},d=new WeakMap,p=[],_=null,g=!1,m=null,y=null,M=null,v=null,b=null,w=null,x=null,S=new Yt(0,0,0),A=0,T=!1,E=null,I=null,P=null,N=null,F=null,at.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Ht,bindFramebuffer:fe,getBoundFramebuffer:kt,drawBuffers:ie,useProgram:pe,setBlending:Me,setMaterial:$e,setFlipSided:Se,setCullFace:gn,setLineWidth:Ge,setPolygonOffset:on,setScissorTest:tn,activeTexture:Ee,bindTexture:V,unbindTexture:xn,compressedTexImage2D:Le,compressedTexImage3D:j,texImage2D:B,texImage3D:Y,pixelStorei:ht,getParameter:W,updateUBOMapping:tt,uniformBlockBinding:yt,texStorage2D:L,texStorage3D:C,texSubImage2D:J,texSubImage3D:pt,compressedTexSubImage2D:gt,compressedTexSubImage3D:Et,scissor:ft,viewport:et,reset:Pt}}function eT(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,C){return g?new OffscreenCanvas(L,C):ko("canvas")}function y(L,C,B){let Y=1,W=Et(L);if((W.width>B||W.height>B)&&(Y=B/Math.max(W.width,W.height)),Y<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ht=Math.floor(Y*W.width),ft=Math.floor(Y*W.height);f===void 0&&(f=m(ht,ft));let et=C?m(ht,ft):f;return et.width=ht,et.height=ft,et.getContext("2d").drawImage(L,0,0,ht,ft),Xt("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+ht+"x"+ft+")."),et}else return"data"in L&&Xt("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),L;return L}function M(L){return L.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function v(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,C,B,Y,W,ht=!1){if(L!==null){if(i[L]!==void 0)return i[L];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ft;Y&&(ft=t.get("EXT_texture_norm16"),ft||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=C;if(C===i.RED&&(B===i.FLOAT&&(et=i.R32F),B===i.HALF_FLOAT&&(et=i.R16F),B===i.UNSIGNED_BYTE&&(et=i.R8),B===i.UNSIGNED_SHORT&&ft&&(et=ft.R16_EXT),B===i.SHORT&&ft&&(et=ft.R16_SNORM_EXT)),C===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(et=i.R8UI),B===i.UNSIGNED_SHORT&&(et=i.R16UI),B===i.UNSIGNED_INT&&(et=i.R32UI),B===i.BYTE&&(et=i.R8I),B===i.SHORT&&(et=i.R16I),B===i.INT&&(et=i.R32I)),C===i.RG&&(B===i.FLOAT&&(et=i.RG32F),B===i.HALF_FLOAT&&(et=i.RG16F),B===i.UNSIGNED_BYTE&&(et=i.RG8),B===i.UNSIGNED_SHORT&&ft&&(et=ft.RG16_EXT),B===i.SHORT&&ft&&(et=ft.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(et=i.RG8UI),B===i.UNSIGNED_SHORT&&(et=i.RG16UI),B===i.UNSIGNED_INT&&(et=i.RG32UI),B===i.BYTE&&(et=i.RG8I),B===i.SHORT&&(et=i.RG16I),B===i.INT&&(et=i.RG32I)),C===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(et=i.RGB8UI),B===i.UNSIGNED_SHORT&&(et=i.RGB16UI),B===i.UNSIGNED_INT&&(et=i.RGB32UI),B===i.BYTE&&(et=i.RGB8I),B===i.SHORT&&(et=i.RGB16I),B===i.INT&&(et=i.RGB32I)),C===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),B===i.UNSIGNED_INT&&(et=i.RGBA32UI),B===i.BYTE&&(et=i.RGBA8I),B===i.SHORT&&(et=i.RGBA16I),B===i.INT&&(et=i.RGBA32I)),C===i.RGB&&(B===i.UNSIGNED_SHORT&&ft&&(et=ft.RGB16_EXT),B===i.SHORT&&ft&&(et=ft.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),C===i.RGBA){let tt=ht?zo:ce.getTransfer(W);B===i.FLOAT&&(et=i.RGBA32F),B===i.HALF_FLOAT&&(et=i.RGBA16F),B===i.UNSIGNED_BYTE&&(et=tt===Ce?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ft&&(et=ft.RGBA16_EXT),B===i.SHORT&&ft&&(et=ft.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(L,C){let B;return L?C===null||C===ti||C===Ir?B=i.DEPTH24_STENCIL8:C===_n?B=i.DEPTH32F_STENCIL8:C===za&&(B=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ti||C===Ir?B=i.DEPTH_COMPONENT24:C===_n?B=i.DEPTH_COMPONENT32F:C===za&&(B=i.DEPTH_COMPONENT16),B}function S(L,C){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==ve&&L.minFilter!==Wn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function A(L){let C=new WeakRef(L);n.get(L).__ref=C,p.add(C),_.register(L,C,C)}function T(L){let C=n.get(L).__ref;C!==void 0&&(p.delete(C),_.unregister(C))}function E(L){P(L.target)}function I(L){N(L.target)}function P(L){L.removeEventListener("dispose",E),T(L),H(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function N(L){L.removeEventListener("dispose",I),T(L),K(L)}function F(){for(let L of p){let C=L.deref();C!==void 0&&(C.isRenderTarget===!0?N(C):P(C))}p.clear(),u.clear()}function H(L){let C=n.get(L);if(C.__webglInit===void 0)return;let B=L.source,Y=d.get(B);if(Y){let W=Y[C.__cacheKey];W.usedTimes--,W.usedTimes===0&&G(L),Object.keys(Y).length===0&&d.delete(B)}n.remove(L)}function G(L){let C=n.get(L);i.deleteTexture(C.__webglTexture);let B=L.source,Y=d.get(B);delete Y[C.__cacheKey],a.memory.textures--}function K(L){let C=n.get(L);C.__depthDisposeCallback&&C.__depthDisposeCallback();let B=L.depthTexture;if(B&&B.renderTarget===L&&P(B),L.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(C.__webglFramebuffer[W]))for(let ht=0;ht<C.__webglFramebuffer[W].length;ht++)i.deleteFramebuffer(C.__webglFramebuffer[W][ht]);else i.deleteFramebuffer(C.__webglFramebuffer[W]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[W])}else{if(Array.isArray(C.__webglFramebuffer))for(let W=0;W<C.__webglFramebuffer.length;W++)i.deleteFramebuffer(C.__webglFramebuffer[W]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let W=0;W<C.__webglColorRenderbuffer.length;W++)C.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[W]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Y=L.textures;for(let W=0,ht=Y.length;W<ht;W++){let ft=n.get(Y[W]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(Y[W])}n.remove(L)}let X=0;function rt(){X=0}function mt(){return X}function At(L){X=L}function Ft(){let L=X;return L>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,L}function at(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.mipmapsAutoUpdate),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function _t(L,C){let B=n.get(L);if(L.isVideoTexture&&pt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&B.__version!==L.version){let Y=L.image;if(Y===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(B,L,C);return}}else L.isExternalTexture&&(B.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+C)}function It(L,C){let B=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&B.__version!==L.version){Me(B,L,C);return}else L.isExternalTexture&&(B.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+C)}function Ut(L,C){let B=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&B.__version!==L.version){Me(B,L,C);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+C)}function St(L,C){let B=n.get(L);if(L.version>0&&B.__version!==L.version){$e(B,L,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+C)}let Ht={[fu]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[du]:i.MIRRORED_REPEAT},fe={[ve]:i.NEAREST,[Xu]:i.NEAREST_MIPMAP_NEAREST,[sp]:i.NEAREST_MIPMAP_LINEAR,[Wn]:i.LINEAR,[T0]:i.LINEAR_MIPMAP_NEAREST,[Pr]:i.LINEAR_MIPMAP_LINEAR},kt={[R0]:i.NEVER,[dp]:i.ALWAYS,[P0]:i.LESS,[hp]:i.LEQUAL,[I0]:i.EQUAL,[fp]:i.GEQUAL,[L0]:i.GREATER,[N0]:i.NOTEQUAL};function ie(L,C){let B=C.magFilter,Y=C.minFilter;if(C.type===_n&&C.format!==Qi&&C.format!==is&&t.has("OES_texture_float_linear")===!1&&((B!==ve||Y!==ve&&Y!==Xu)&&Ji("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=ve,Y=Y!==ve&&Y!==Wn&&C.mipmaps.length>0?Xu:ve),i.texParameteri(L,i.TEXTURE_WRAP_S,Ht[C.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Ht[C.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Ht[C.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,fe[B]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,fe[Y]),C.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,kt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ve||C.minFilter!==sp&&C.minFilter!==Pr||C.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function pe(L,C){let B=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",E),A(C));let Y=C.source,W=d.get(Y);W===void 0&&(W={},d.set(Y,W));let ht=at(C);if(ht!==L.__cacheKey){W[ht]===void 0&&(W[ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),W[ht].usedTimes++;let ft=W[L.__cacheKey];ft!==void 0&&(W[L.__cacheKey].usedTimes--,ft.usedTimes===0&&G(C)),L.__cacheKey=ht,L.__webglTexture=W[ht].texture}return B}function jt(L,C,B){return Math.floor(Math.floor(L/B)/C)}function Ae(L,C,B,Y){let ht=L.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,B,Y,C.data);else{ht.sort((Pt,O)=>Pt.start-O.start);let ft=0;for(let Pt=1;Pt<ht.length;Pt++){let O=ht[ft],nt=ht[Pt],ct=O.start+O.count,xt=jt(nt.start,C.width,4),vt=jt(O.start,C.width,4);nt.start<=ct+1&&xt===vt&&jt(nt.start+nt.count-1,C.width,4)===xt?O.count=Math.max(O.count,nt.start+nt.count-O.start):(++ft,ht[ft]=nt)}ht.length=ft+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),yt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Pt=0,O=ht.length;Pt<O;Pt++){let nt=ht[Pt],ct=Math.floor(nt.start/4),xt=Math.ceil(nt.count/4),vt=ct%C.width,Mt=Math.floor(ct/C.width),z=xt,D=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,vt,Mt,z,D,B,Y,C.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function Me(L,C,B){let Y=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Y=i.TEXTURE_3D);let W=pe(L,C),ht=C.source;e.bindTexture(Y,L.__webglTexture,i.TEXTURE0+B);let ft=n.get(ht);if(ht.version!==ft.__version||W===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let D=ce.getPrimaries(ce.workingColorSpace),$=C.colorSpace===Cs?null:ce.getPrimaries(C.colorSpace),st=C.colorSpace===Cs||D===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let tt=y(C.image,!1,s.maxTextureSize);tt=gt(C,tt);let yt=r.convert(C.format,C.colorSpace),Pt=r.convert(C.type),O=w(C.internalFormat,yt,Pt,C.normalized,C.colorSpace,C.isVideoTexture);ie(Y,C);let nt,ct=C.mipmaps,xt=C.isVideoTexture!==!0,vt=ft.__version===void 0||W===!0,Mt=ht.dataReady,z=S(C,tt);if(C.isDepthTexture)O=x(C.format===is,C.type),vt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,O,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,O,tt.width,tt.height,0,yt,Pt,null));else if(C.isDataTexture)if(ct.length>0){xt&&vt&&e.texStorage2D(i.TEXTURE_2D,z,O,ct[0].width,ct[0].height);for(let D=0,$=ct.length;D<$;D++)nt=ct[D],xt?Mt&&e.texSubImage2D(i.TEXTURE_2D,D,0,0,nt.width,nt.height,yt,Pt,nt.data):e.texImage2D(i.TEXTURE_2D,D,O,nt.width,nt.height,0,yt,Pt,nt.data);C.generateMipmaps=!1}else xt?(vt&&e.texStorage2D(i.TEXTURE_2D,z,O,tt.width,tt.height),Mt&&Ae(C,tt,yt,Pt)):e.texImage2D(i.TEXTURE_2D,0,O,tt.width,tt.height,0,yt,Pt,tt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){xt&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,z,O,ct[0].width,ct[0].height,tt.depth);for(let D=0,$=ct.length;D<$;D++)if(nt=ct[D],C.format!==Xn)if(yt!==null)if(xt){if(Mt)if(C.layerUpdates.size>0){let st=bp(nt.width,nt.height,C.format,C.type);for(let ot of C.layerUpdates){let Ct=nt.data.subarray(ot*st/nt.data.BYTES_PER_ELEMENT,(ot+1)*st/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,ot,nt.width,nt.height,1,yt,Ct)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,0,nt.width,nt.height,tt.depth,yt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,D,O,nt.width,nt.height,tt.depth,0,nt.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,0,nt.width,nt.height,tt.depth,yt,Pt,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,D,O,nt.width,nt.height,tt.depth,0,yt,Pt,nt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{xt&&vt&&e.texStorage2D(i.TEXTURE_2D,z,O,ct[0].width,ct[0].height);for(let D=0,$=ct.length;D<$;D++)nt=ct[D],C.format!==Xn?yt!==null?xt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,D,0,0,nt.width,nt.height,yt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,D,O,nt.width,nt.height,0,nt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Mt&&e.texSubImage2D(i.TEXTURE_2D,D,0,0,nt.width,nt.height,yt,Pt,nt.data):e.texImage2D(i.TEXTURE_2D,D,O,nt.width,nt.height,0,yt,Pt,nt.data)}else if(C.isDataArrayTexture)if(xt){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,z,O,tt.width,tt.height,tt.depth),Mt)if(C.layerUpdates.size>0){let D=bp(tt.width,tt.height,C.format,C.type);for(let $ of C.layerUpdates){let st=tt.data.subarray($*D/tt.data.BYTES_PER_ELEMENT,($+1)*D/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,tt.width,tt.height,1,yt,Pt,st)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,yt,Pt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,tt.width,tt.height,tt.depth,0,yt,Pt,tt.data);else if(C.isData3DTexture)xt?(vt&&e.texStorage3D(i.TEXTURE_3D,z,O,tt.width,tt.height,tt.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,yt,Pt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,O,tt.width,tt.height,tt.depth,0,yt,Pt,tt.data);else if(C.isFramebufferTexture){if(vt)if(xt)e.texStorage2D(i.TEXTURE_2D,z,O,tt.width,tt.height);else{let D=tt.width,$=tt.height;for(let st=0;st<z;st++)e.texImage2D(i.TEXTURE_2D,st,O,D,$,0,yt,Pt,null),D>>=1,$>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let D=i.canvas;if(D.getAttribute("content")!=="drawable"&&D.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==D){D.appendChild(tt),u.add(C),D.onpaint=Ct=>{let zt=Ct.changedElements;for(let oe of u)zt.includes(oe.image)&&(oe.needsUpdate=!0)},D.requestPaint();return}let $;try{$=D.getElementImageDefaultSize(tt)}catch(Ct){if(Ct.name!=="InvalidStateError")throw Ct;D.requestPaint();return}let st=Math.ceil($.width),ot=Math.ceil($.height);if(st===0||ot===0)return;(vt||L.__width!==st||L.__height!==ot)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,st,ot,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=st,L.__height=ot),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:st,height:ot}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(xt&&vt){let D=Et(ct[0]);e.texStorage2D(i.TEXTURE_2D,z,O,D.width,D.height)}for(let D=0,$=ct.length;D<$;D++)nt=ct[D],xt?Mt&&e.texSubImage2D(i.TEXTURE_2D,D,0,0,yt,Pt,nt):e.texImage2D(i.TEXTURE_2D,D,O,yt,Pt,nt);C.generateMipmaps=!1}else if(xt){if(vt){let D=Et(tt);e.texStorage2D(i.TEXTURE_2D,z,O,D.width,D.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Pt,tt)}else e.texImage2D(i.TEXTURE_2D,0,O,yt,Pt,tt);M(C)&&C.mipmapsAutoUpdate===!0&&v(Y),ft.__version=ht.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function $e(L,C,B){if(C.image.length!==6)return;let Y=pe(L,C),W=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+B);let ht=n.get(W);if(W.version!==ht.__version||Y===!0){e.activeTexture(i.TEXTURE0+B);let ft=ce.getPrimaries(ce.workingColorSpace),et=C.colorSpace===Cs?null:ce.getPrimaries(C.colorSpace),tt=C.colorSpace===Cs||ft===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let yt=C.isCompressedTexture||C.image[0].isCompressedTexture,Pt=C.image[0]&&C.image[0].isDataTexture,O=[];for(let ot=0;ot<6;ot++)!yt&&!Pt?O[ot]=y(C.image[ot],!0,s.maxCubemapSize):O[ot]=Pt?C.image[ot].image:C.image[ot],O[ot]=gt(C,O[ot]);let nt=O[0],ct=r.convert(C.format,C.colorSpace),xt=r.convert(C.type),vt=w(C.internalFormat,ct,xt,C.normalized,C.colorSpace),Mt=C.isVideoTexture!==!0,z=ht.__version===void 0||Y===!0,D=W.dataReady,$=S(C,nt);ie(i.TEXTURE_CUBE_MAP,C);let st;if(C.isDepthTexture){if(vt=x(C.format===is,C.type),z)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,nt.width,nt.height);else for(let ot=0;ot<6;ot++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,vt,nt.width,nt.height,0,ct,xt,null)}else if(yt){Mt&&z&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$,vt,nt.width,nt.height);for(let ot=0;ot<6;ot++){st=O[ot].mipmaps;for(let Ct=0;Ct<st.length;Ct++){let zt=st[Ct];C.format!==Xn?ct!==null?Mt?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct,0,0,zt.width,zt.height,ct,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct,vt,zt.width,zt.height,0,zt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct,0,0,zt.width,zt.height,ct,xt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct,vt,zt.width,zt.height,0,ct,xt,zt.data)}}}else{if(st=C.mipmaps,Mt&&z){st.length>0&&$++;let ot=Et(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$,vt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Pt){Mt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,O[ot].width,O[ot].height,ct,xt,O[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,vt,O[ot].width,O[ot].height,0,ct,xt,O[ot].data);for(let Ct=0;Ct<st.length;Ct++){let oe=st[Ct].image[ot].image;Mt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct+1,0,0,oe.width,oe.height,ct,xt,oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct+1,vt,oe.width,oe.height,0,ct,xt,oe.data)}}else{Mt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,ct,xt,O[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,vt,ct,xt,O[ot]);for(let Ct=0;Ct<st.length;Ct++){let zt=st[Ct];Mt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct+1,0,0,ct,xt,zt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct+1,vt,ct,xt,zt.image[ot])}}}M(C)&&C.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ht.__version=W.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Se(L,C,B,Y,W,ht){let ft=r.convert(B.format,B.colorSpace),et=r.convert(B.type),tt=w(B.internalFormat,ft,et,B.normalized,B.colorSpace),yt=n.get(C),Pt=n.get(B);if(Pt.__renderTarget=C,!yt.__hasExternalTextures){let O=Math.max(1,C.width>>ht),nt=Math.max(1,C.height>>ht);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?e.texImage3D(W,ht,tt,O,nt,C.depth,0,ft,et,null):e.texImage2D(W,ht,tt,O,nt,0,ft,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),J(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,W,Pt.__webglTexture,0,j(C)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,W,Pt.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gn(L,C,B){if(i.bindRenderbuffer(i.RENDERBUFFER,L),C.depthBuffer){let Y=C.depthTexture,W=Y&&Y.isDepthTexture?Y.type:null,ht=x(C.stencilBuffer,W),ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;J(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j(C),ht,C.width,C.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,j(C),ht,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ht,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,L)}else{let Y=C.textures;for(let W=0;W<Y.length;W++){let ht=Y[W],ft=r.convert(ht.format,ht.colorSpace),et=r.convert(ht.type),tt=w(ht.internalFormat,ft,et,ht.normalized,ht.colorSpace);J(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j(C),tt,C.width,C.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,j(C),tt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,tt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(L,C,B){let Y=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(C.depthTexture);W.__renderTarget=C;let ht=Y?C.depthTexture.image[0]:C.depthTexture.image;(!W.__webglTexture||ht.width!==C.width||ht.height!==C.height)&&(ht.width=C.width,ht.height=C.height,C.depthTexture.needsUpdate=!0),Y?St(C.depthTexture,0):_t(C.depthTexture,0);let ft=W.__webglTexture,et=j(C),tt=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,yt=C.depthTexture.format===is?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Qi)J(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,tt,ft,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,yt,tt,ft,0);else if(C.depthTexture.format===is)J(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,tt,ft,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,yt,tt,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function on(L){let C=n.get(L),B=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let Y=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Y){let W=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Y.removeEventListener("dispose",W)};Y.addEventListener("dispose",W),C.__depthDisposeCallback=W}C.__boundDepthTexture=Y}if(L.depthTexture&&!C.__autoAllocateDepthBuffer)if(B)for(let Y=0;Y<6;Y++)Ge(C.__webglFramebuffer[Y],L,Y);else L.texture.mipmaps.length>0?Ge(C.__webglFramebuffer[0],L,0):Ge(C.__webglFramebuffer,L,0);else if(B){C.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Y]),C.__webglDepthbuffer[Y]===void 0)C.__webglDepthbuffer[Y]=i.createRenderbuffer(),gn(C.__webglDepthbuffer[Y],L,!1);else{let W=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=C.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,ht)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),gn(C.__webglDepthbuffer,L,!1);else{let W=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(L,C,B){let Y=n.get(L);C!==void 0&&Se(Y.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&on(L)}function Ee(L){let C=L.texture,B=n.get(L),Y=n.get(C);L.addEventListener("dispose",I),A(L);let W=L.textures,ht=L.isWebGLCubeRenderTarget===!0,ft=W.length>1;if(ft||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=C.version,a.memory.textures++),ht){B.__webglFramebuffer=[];for(let et=0;et<6;et++)if(C.mipmaps.length>0){B.__webglFramebuffer[et]=[];for(let tt=0;tt<C.mipmaps.length;tt++)B.__webglFramebuffer[et][tt]=i.createFramebuffer()}else B.__webglFramebuffer[et]=i.createFramebuffer()}else{if(C.mipmaps.length>0){B.__webglFramebuffer=[];for(let et=0;et<C.mipmaps.length;et++)B.__webglFramebuffer[et]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ft)for(let et=0,tt=W.length;et<tt;et++){let yt=n.get(W[et]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&J(L)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let et=0;et<W.length;et++){let tt=W[et];B.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[et]);let yt=r.convert(tt.format,tt.colorSpace),Pt=r.convert(tt.type),O=w(tt.internalFormat,yt,Pt,tt.normalized,tt.colorSpace,L.isXRRenderTarget===!0),nt=j(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,O,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,B.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),gn(B.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ie(i.TEXTURE_CUBE_MAP,C);for(let et=0;et<6;et++)if(C.mipmaps.length>0)for(let tt=0;tt<C.mipmaps.length;tt++)Se(B.__webglFramebuffer[et][tt],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,tt);else Se(B.__webglFramebuffer[et],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);M(C)?v(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let et=0,tt=W.length;et<tt;et++){let yt=W[et],Pt=n.get(yt),O=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,Pt.__webglTexture),ie(O,yt),Se(B.__webglFramebuffer,L,yt,i.COLOR_ATTACHMENT0+et,O,0),M(yt)&&v(O)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(et=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,Y.__webglTexture),ie(et,C),C.mipmaps.length>0)for(let tt=0;tt<C.mipmaps.length;tt++)Se(B.__webglFramebuffer[tt],L,C,i.COLOR_ATTACHMENT0,et,tt);else Se(B.__webglFramebuffer,L,C,i.COLOR_ATTACHMENT0,et,0);M(C)?v(et):C.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&on(L)}function V(L){let C=L.textures;for(let B=0,Y=C.length;B<Y;B++){let W=C[B];if(M(W)&&W.mipmapsAutoUpdate===!0){let ht=b(L),ft=n.get(W).__webglTexture;e.bindTexture(ht,ft),v(ht),e.unbindTexture()}}}let xn=[];function Le(L){if(L.samples>0){if(J(L)===!1){let C=L.textures,B=L.width,Y=L.height,W=i.COLOR_BUFFER_BIT,ht=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(L),et=C.length>1;if(et)for(let yt=0;yt<C.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let yt=0;yt<C.length;yt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[yt]);let Pt=n.get(C[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,B,Y,0,0,B,Y,W,i.NEAREST),l===!0&&(xn.length=0,xn.push(i.COLOR_ATTACHMENT0+yt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&xn.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let yt=0;yt<C.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[yt]);let Pt=n.get(C[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let C=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function j(L){return Math.min(s.maxSamples,L.samples)}function J(L){let C=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function pt(L){let C=a.render.frame;h.get(L)!==C&&(h.set(L,C),L.update())}function gt(L,C){let B=L.colorSpace,Y=L.format,W=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||B!==Bo&&B!==Cs&&(ce.getTransfer(B)===Ce?(Y!==Xn||W!==Qn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",B)),C}function Et(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=rt,this.getTextureUnits=mt,this.setTextureUnits=At,this.setTexture2D=_t,this.setTexture2DArray=It,this.setTexture3D=Ut,this.setTextureCube=St,this.rebindTextures=tn,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=on,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=J,this.dispose=F}function nT(i,t){function e(n,s=Cs){let r,a=ce.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===Yu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$u)return i.UNSIGNED_SHORT_5_5_5_1;if(n===op)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rp)return i.BYTE;if(n===ap)return i.SHORT;if(n===za)return i.UNSIGNED_SHORT;if(n===qu)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===pi)return i.HALF_FLOAT;if(n===cp)return i.ALPHA;if(n===up)return i.RGB;if(n===Xn)return i.RGBA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===Zu)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===Ks)return i.RG;if(n===Ju)return i.RG_INTEGER;if(n===Ku)return i.RGBA_INTEGER;if(n===Ml||n===Sl||n===bl||n===wl)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ml)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ml)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ju||n===Qu||n===th||n===eh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ju)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===th)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nh||n===ih||n===sh||n===rh||n===ah||n===Tl||n===oh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nh||n===ih)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rh)return r.COMPRESSED_R11_EAC;if(n===ah)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Tl)return r.COMPRESSED_RG11_EAC;if(n===oh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lh||n===ch||n===uh||n===hh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===yh||n===_h||n===vh||n===Mh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ch)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ph)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_h)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mh)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sh||n===bh||n===wh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sh)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Th||n===Ah||n===Al||n===Eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Th)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var iT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sT=`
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

}`,Bp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new nn({vertexShader:iT,fragmentShader:sT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zp=class extends ts{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new Bp,m={},y=e.getContextAttributes(),M=null,v=null,b=[],w=[],x=new dt,S=null,A=null,T=new Hn;T.viewport=new me;let E=new Hn;E.viewport=new me;let I=[T,E],P=new Hu,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let _t=b[at];return _t===void 0&&(_t=new Aa,b[at]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(at){let _t=b[at];return _t===void 0&&(_t=new Aa,b[at]=_t),_t.getGripSpace()},this.getHand=function(at){let _t=b[at];return _t===void 0&&(_t=new Aa,b[at]=_t),_t.getHandSpace()};function H(at){let _t=w.indexOf(at.inputSource);if(_t===-1)return;let It=b[_t];It!==void 0&&(It.update(at.inputSource,at.frame,c||a),It.dispatchEvent({type:at.type,data:at.inputSource}))}function G(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",K);for(let at=0;at<b.length;at++){let _t=w[at];_t!==null&&(w[at]=null,b[at].disconnect(_t))}N=null,F=null,g.reset();for(let at in m)delete m[at];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),A!==null){let at=A.camera;at.fov=A.fov,at.zoom=A.zoom,at.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){o=at,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",G),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Ut=null,St=null;y.depth&&(St=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=y.stencil?is:Qi,Ut=y.stencil?Ir:ti);let Ht={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new je(f.textureWidth,f.textureHeight,{format:Xn,type:Qn,depthTexture:new Ui(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let It={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new je(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(at){for(let _t=0;_t<at.removed.length;_t++){let It=at.removed[_t],Ut=w.indexOf(It);Ut>=0&&(w[Ut]=null,b[Ut].disconnect(It))}for(let _t=0;_t<at.added.length;_t++){let It=at.added[_t],Ut=w.indexOf(It);if(Ut===-1){for(let Ht=0;Ht<b.length;Ht++)if(Ht>=w.length){w.push(It),Ut=Ht;break}else if(w[Ht]===null){w[Ht]=It,Ut=Ht;break}if(Ut===-1)break}let St=b[Ut];St&&St.connect(It)}}function X(at,_t){_t===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(_t.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let _t=at.near,It=at.far;g.texture!==null&&(g.depthNear>0&&(_t=g.depthNear),g.depthFar>0&&(It=g.depthFar)),P.near=E.near=T.near=_t,P.far=E.far=T.far=It,(N!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,F=P.far),P.layers.mask=at.layers.mask|6,T.layers.mask=P.layers.mask&-5,E.layers.mask=P.layers.mask&-3;let Ut=at.parent,St=P.cameras;X(P,Ut);for(let Ht=0;Ht<St.length;Ht++)X(St[Ht],Ut);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&at.isPerspectiveCamera&&(A={camera:at,fov:at.fov,zoom:at.zoom}),rt(at,P,Ut)};function rt(at,_t,It){It===null?at.matrix.copy(_t.matrixWorld):(at.matrix.copy(It.matrixWorld),at.matrix.invert(),at.matrix.multiply(_t.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(_t.projectionMatrix),at.projectionMatrixInverse.copy(_t.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=ba*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(at){l=at,f!==null&&(f.fixedFoveation=at),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=at)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(at){return m[at]};let mt=null;function At(at,_t){if(h=_t.getViewerPose(c||a),p=_t,h!==null){let It=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Ut=!1;It.length!==P.cameras.length&&(P.cameras.length=0,Ut=!0);for(let kt=0;kt<It.length;kt++){let ie=It[kt],pe=null;if(d!==null)pe=d.getViewport(ie);else{let Ae=u.getViewSubImage(f,ie);pe=Ae.viewport,kt===0&&(t.setRenderTargetTextures(v,Ae.colorTexture,Ae.depthStencilTexture),t.setRenderTarget(v))}let jt=I[kt];jt===void 0&&(jt=new Hn,jt.layers.enable(kt),jt.viewport=new me,I[kt]=jt),jt.matrix.fromArray(ie.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(ie.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(pe.x,pe.y,pe.width,pe.height),kt===0&&(P.matrix.copy(jt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ut===!0&&P.cameras.push(jt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let kt=u.getDepthInformation(It[0]);kt&&kt.isValid&&kt.texture&&g.init(kt,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let kt=0;kt<It.length;kt++){let ie=It[kt].camera;if(ie){let pe=m[ie];pe||(pe=new jo,m[ie]=pe);let jt=u.getCameraImage(ie);pe.sourceTexture=jt}}}}for(let It=0;It<b.length;It++){let Ut=w[It],St=b[It];Ut!==null&&St!==void 0&&St.update(Ut,_t,c||a)}mt&&mt(at,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),p=null}let Ft=new dx;Ft.setAnimationLoop(At),this.setAnimationLoop=function(at){mt=at},this.dispose=function(){}}},rT=new Bt,bx=new Kt;bx.set(-1,0,0,0,1,0,0,0,1);function aT(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,vp(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),M=y.envMap,v=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(rT.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(bx),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oT(i,t,e,n){let s={},r={};function a(y,M){let v=M.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,M){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let b=M.program;n.updateUBOMapping(y,b);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let M=i.createBuffer(),v=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],v=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,x=v.length;w<x;w++){let S=v[w];if(Array.isArray(S))for(let A=0,T=S.length;A<T;A++)h(S[A],w,A,b);else h(S,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,v,b){if(f(y,M,v,b)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let A=0;A<x.length;A++){let T=x[A],E=_(T,!0);u(T,y.__data,S),S+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function f(y,M,v,b){let w=y.value,x=M+"_"+v;if(Array.isArray(w)){b[x]===void 0&&(b[x]=[]);let S=b[x],A=!1;for(let T=0;T<w.length;T++)d(w[T],S,T)===!0&&(A=!0);return A}return d(w,b,x)}function d(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let b=M[v];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let M=y.uniforms,v=0,b=16;for(let x=0,S=M.length;x<S;x++){let A=Array.isArray(M[x])?M[x]:[M[x]];for(let T=0,E=A.length;T<E;T++){let I=A[T],P=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(M[x])||Array.isArray(I.value),F=v;for(let G=0,K=P.length;G<K;G++){let X=P[G],rt=_(X,N),mt=v%b,At=mt%rt.boundary,Ft=mt+At;v+=At,Ft!==0&&b-Ft<rt.storage&&(v+=b-Ft),G===0&&(F=v),v+=rt.storage}let H=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new H((v-F)/Float32Array.BYTES_PER_ELEMENT),I.__offset=F}}let w=v%b;return w>0&&(v+=b-w),y.__size=v,y.__cache={},this}function _(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let M=y.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var lT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function cT(){return ss===null&&(ss=new Ki(lT,16,16,Ks,pi),ss.name="DFG_LUT",ss.minFilter=Wn,ss.magFilter=Wn,ss.wrapS=Zi,ss.wrapT=Zi,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var Dh=class{constructor(t={}){let{canvas:e=D0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Qn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,g=new Set([Ku,Ju,vl]),m=new Set([Qn,ti,za,Ir,Yu,$u]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,x=[],S=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,I=null,P=null,N=null,F=null;this._outputColorSpace=Vn;let H=0,G=0,K=null,X=-1,rt=null,mt=new me,At=new me,Ft=null,at=new Yt(0),_t=0,It=e.width,Ut=e.height,St=1,Ht=null,fe=null,kt=new me(0,0,It,Ut),ie=new me(0,0,It,Ut),pe=!1,jt=new ws,Ae=new $o,Me=!1,$e=!1,Se=new Bt,gn=new U,Ge=new me,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tn=!1;function Ee(){return K===null?St:1}let V=n;function xn(R,k){return e.getContext(R,k)}let Le,j,J,pt,gt,Et,L,C,B,Y,W,ht,ft,et,tt,yt,Pt,O,nt,ct,xt,vt,Mt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",ot,!1),V===null){let k="webgl2";if(V=xn(k,R),V===null)throw xn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}z()}catch(R){throw e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),qt("WebGLRenderer: "+R.message),R}function z(){Le=new vb(V),Le.init(),xt=new nT(V,Le),j=new cb(V,Le,t,xt),J=new tT(V,Le),j.reversedDepthBuffer&&f&&J.buffers.depth.setReversed(!0),P=V.createFramebuffer(),N=V.createFramebuffer(),F=V.createFramebuffer(),pt=new bb(V),gt=new kw,Et=new eT(V,Le,J,gt,j,xt,pt),L=new _b(T),C=new SM(V),vt=new ob(V,C),B=new Mb(V,C,pt,vt),Y=new Tb(V,B,C,vt,pt),O=new wb(V,j,Et),tt=new ub(gt),W=new zw(T,L,Le,j,vt,tt),ht=new aT(T,gt),ft=new Hw,et=new $w(Le),Pt=new ab(T,L,J,Y,p,l),yt=new Qw(T,Y,j),Mt=new oT(V,pt,j,J),nt=new lb(V,Le,pt),ct=new Sb(V,Le,pt),pt.programs=W.programs,T.capabilities=j,T.extensions=Le,T.properties=gt,T.renderLists=ft,T.shadowMap=yt,T.state=J,T.info=pt}_!==Qn&&(A=new Eb(_,e.width,e.height,o,s,r));let D=new zp(T,V);this.xr=D,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=Le.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Le.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(R){R===void 0||R===St||(St=R,this.setSize(It,Ut,!1))},this.getSize=function(R){return R.set(It,Ut)},this.setSize=function(R,k,Q=!0){if(D.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=R,Ut=k,e.width=Math.floor(R*St),e.height=Math.floor(k*St),Q===!0&&(e.style.width=R+"px",e.style.height=k+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(It*St,Ut*St).floor()},this.setDrawingBufferSize=function(R,k,Q){It=R,Ut=k,St=Q,e.width=Math.floor(R*Q),e.height=Math.floor(k*Q),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(_===Qn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(mt)},this.getViewport=function(R){return R.copy(kt)},this.setViewport=function(R,k,Q,q){R.isVector4?kt.set(R.x,R.y,R.z,R.w):kt.set(R,k,Q,q),J.viewport(mt.copy(kt).multiplyScalar(Ee()).round())},this.getScissor=function(R){return R.copy(ie)},this.setScissor=function(R,k,Q,q){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,k,Q,q),J.scissor(At.copy(ie).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(R){J.setScissorTest(pe=R)},this.setOpaqueSort=function(R){Ht=R},this.setTransparentSort=function(R){fe=R},this.getClearColor=function(R){return R.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,Q=!0){let q=0;if(R){let Z=!1;if(K!==null){let bt=K.texture.format;Z=g.has(bt)}if(Z){let bt=K.texture.type,Nt=m.has(bt),wt=Pt.getClearColor(),Rt=Pt.getClearAlpha(),Gt=wt.r,$t=wt.g,he=wt.b;Nt?(y[0]=Gt,y[1]=$t,y[2]=he,y[3]=Rt,V.clearBufferuiv(V.COLOR,0,y)):(M[0]=Gt,M[1]=$t,M[2]=he,M[3]=Rt,V.clearBufferiv(V.COLOR,0,M))}else q|=V.COLOR_BUFFER_BIT}k&&(q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),A!==null&&A.dispose(),Pt.dispose(),ft.dispose(),et.dispose(),Et.dispose(),gt.dispose(),L.dispose(),Y.dispose(),B.dispose(),vt.dispose(),Mt.dispose(),W.dispose(),D.dispose(),D.removeEventListener("sessionstart",yn),D.removeEventListener("sessionend",En),en.stop()};function $(R){R.preventDefault(),Vo("WebGLRenderer: Context Lost."),E=!0}function st(){Vo("WebGLRenderer: Context Restored."),E=!1;let R=pt.autoReset,k=yt.enabled,Q=yt.autoUpdate,q=yt.needsUpdate,Z=yt.type;z(),pt.autoReset=R,yt.enabled=k,yt.autoUpdate=Q,yt.needsUpdate=q,yt.type=Z}function ot(R){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ct(R){let k=R.target;k.removeEventListener("dispose",Ct),zt(k)}function zt(R){oe(R),gt.remove(R)}function oe(R){let k=gt.get(R).programs;k!==void 0&&(k.forEach(function(Q){W.releaseProgram(Q)}),(R.isShaderMaterial||R.isNodeMaterial)&&W.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,Q,q,Z,bt){k===null&&(k=on);let Nt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,wt=Zr(R,k,Q,q,Z);J.setMaterial(q,Nt);let Rt=Q.index,Gt=1;if(q.wireframe===!0){if(Rt=B.getWireframeAttribute(Q),Rt===void 0)return;Gt=2}let $t=Q.drawRange,he=Q.attributes.position,Ot=$t.start*Gt,le=($t.start+$t.count)*Gt;bt!==null&&(Ot=Math.max(Ot,bt.start*Gt),le=Math.min(le,(bt.start+bt.count)*Gt)),Rt!==null?(Ot=Math.max(Ot,0),le=Math.min(le,Rt.count)):he!=null&&(Ot=Math.max(Ot,0),le=Math.min(le,he.count));let Ke=le-Ot;if(Ke<0||Ke===1/0)return;vt.setup(Z,q,wt,Q,Rt);let We,Be=nt;if(Rt!==null&&(We=C.get(Rt),Be=ct,Be.setIndex(We)),Z.isMesh)q.wireframe===!0?(J.setLineWidth(q.wireframeLinewidth*Ee()),Be.setMode(V.LINES)):Be.setMode(V.TRIANGLES);else if(Z.isLine){let Cn=q.linewidth;Cn===void 0&&(Cn=1),J.setLineWidth(Cn*Ee()),Z.isLineSegments?Be.setMode(V.LINES):Z.isLineLoop?Be.setMode(V.LINE_LOOP):Be.setMode(V.LINE_STRIP)}else Z.isPoints?Be.setMode(V.POINTS):Z.isSprite&&Be.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Be.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Cn=Z._multiDrawStarts,Dt=Z._multiDrawCounts,zn=Z._multiDrawCount,be=Rt?C.get(Rt).bytesPerElement:1,mr=gt.get(q).currentProgram.getUniforms();for(let Rn=0;Rn<zn;Rn++)mr.setValue(V,"_gl_DrawID",Rn),Be.render(Cn[Rn]/be,Dt[Rn])}else if(Z.isInstancedMesh)Be.renderInstances(Ot,Ke,Z.count);else if(Q.isInstancedBufferGeometry){let Cn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Dt=Math.min(Q.instanceCount,Cn);Be.renderInstances(Ot,Ke,Dt)}else Be.render(Ot,Ke)};function Bn(R,k,Q,q){I!==null&&R.isNodeMaterial&&I.setObject(q,R),Me===!0&&tt.setState(R,Q,!1),R.transparent===!0&&R.side===ze&&R.forceSinglePass===!1?(R.side=Mn,R.needsUpdate=!0,oi(R,k,q),R.side=Fi,R.needsUpdate=!0,oi(R,k,q),R.side=ze):oi(R,k,q)}this.compile=function(R,k,Q=null){Q===null&&(Q=R),I!==null&&I.renderStart(R,k,Q),w=et.get(Q),w.init(k),S.push(w),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),R!==Q&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),$e=this.localClippingEnabled,Me=tt.init(this.clippingPlanes,$e),Me===!0&&tt.setGlobalState(this.clippingPlanes,k),I!==null&&yt.render(w.state.shadowsArray,Q,k);let q=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let bt=Z.material;if(bt)if(Array.isArray(bt))for(let Nt=0;Nt<bt.length;Nt++){let wt=bt[Nt];Bn(wt,Q,k,Z),q.add(wt)}else Bn(bt,Q,k,Z),q.add(bt)}),w=S.pop(),I!==null&&I.renderEnd(),q},this.compileAsync=function(R,k,Q=null){let q=this.compile(R,k,Q);return new Promise(Z=>{function bt(){if(q.forEach(function(Nt){let Rt=gt.get(Nt).currentProgram;(Rt===void 0||Rt.isReady())&&q.delete(Nt)}),q.size===0){Z(R);return}setTimeout(bt,10)}Le.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let un=null;function ye(R){un&&un(R)}function yn(){en.stop()}function En(){en.start()}let en=new dx;en.setAnimationLoop(ye),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(R){un=R,D.setAnimationLoop(R),R===null?en.stop():en.start()},D.addEventListener("sessionstart",yn),D.addEventListener("sessionend",En),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;I!==null&&I.renderStart(R,k);let Q=D.enabled===!0&&D.isPresenting===!0,q=A!==null&&(K===null||Q)&&A.begin(T,K);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),D.enabled===!0&&D.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(D.cameraAutoUpdate===!0&&D.updateCamera(k),k=D.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,k,K),w=et.get(R,S.length),w.init(k),w.state.textureUnits=Et.getTextureUnits(),S.push(w),Se.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Ae.setFromArrayCamera(k):jt.setFromProjectionMatrix(Se,Mi,k.reversedDepth),$e=this.localClippingEnabled,Me=tt.init(this.clippingPlanes,$e),b=ft.get(R,x.length),b.init(),x.push(b),this.info.render.frame++,D.enabled===!0&&D.isPresenting===!0){let Nt=T.xr.getDepthSensingMesh();Nt!==null&&_i(Nt,k,-1/0,T.sortObjects)}_i(R,k,0,T.sortObjects),b.finish(),I!==null&&I.updateLights(w.state.lightsArray),T.sortObjects===!0&&b.sort(Ht,fe),tn=D.enabled===!1||D.isPresenting===!1||D.hasDepthSensing()===!1,tn&&Pt.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),Me===!0&&tt.beginShadows();let Z=w.state.shadowsArray;if(yt.render(Z,R,k),Me===!0&&tt.endShadows(),(q&&A.hasRenderPass())===!1){let Nt=b.opaque,wt=b.transmissive;if(w.setupLights(),k.isArrayCamera){let Rt=k.cameras;if(wt.length>0)for(let Gt=0,$t=Rt.length;Gt<$t;Gt++){let he=Rt[Gt];Yr(Nt,wt,R,he)}tn&&Pt.render(R);for(let Gt=0,$t=Rt.length;Gt<$t;Gt++){let he=Rt[Gt];Hi(b,R,he,he.viewport)}}else wt.length>0&&Yr(Nt,wt,R,k),tn&&Pt.render(R),Hi(b,R,k)}K!==null&&G===0&&(Et.updateMultisampleRenderTarget(K),Et.updateRenderTargetMipmap(K)),q&&A.end(T),R.isScene===!0&&R.onAfterRender(T,R,k),vt.resetDefaultState(),X=-1,rt=null,S.pop(),S.length>0?(w=S[S.length-1],Et.setTextureUnits(w.state.textureUnits),Me===!0&&tt.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,I!==null&&I.renderEnd()};function _i(R,k,Q,q){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Nt=k.isArrayCamera?Ae:jt;if(!R.frustumCulled||R.intersectsFrustum(Nt)){q&&Ge.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Se);let wt=Y.update(R),Rt=R.material;Rt.visible&&b.push(R,wt,Rt,Q,Ge.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){let Nt=k.isArrayCamera?Ae:jt;if(!R.frustumCulled||R.intersectsFrustum(Nt)){let wt=Y.update(R),Rt=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ge.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Ge.copy(wt.boundingSphere.center)),Ge.applyMatrix4(R.matrixWorld).applyMatrix4(Se)),Array.isArray(Rt)){let Gt=wt.groups;for(let $t=0,he=Gt.length;$t<he;$t++){let Ot=Gt[$t],le=Rt[Ot.materialIndex];le&&le.visible&&b.push(R,wt,le,Q,Ge.z,Ot,k)}}else Rt.visible&&b.push(R,wt,Rt,Q,Ge.z,null,k)}}}let bt=R.children;for(let Nt=0,wt=bt.length;Nt<wt;Nt++)_i(bt[Nt],k,Q,q)}function Hi(R,k,Q,q){let{opaque:Z,transmissive:bt,transparent:Nt}=R;w.setupLightsView(Q),Me===!0&&tt.setGlobalState(T.clippingPlanes,Q),q&&J.viewport(mt.copy(q)),Z.length>0&&Gi(Z,k,Q),bt.length>0&&Gi(bt,k,Q),Nt.length>0&&Gi(Nt,k,Q),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Yr(R,k,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Ot=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new je(1,1,{generateMipmaps:!0,type:Ot?pi:Qn,minFilter:Pr,samples:Math.max(4,j.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let bt=w.state.transmissionRenderTarget[q.id],Nt=q.viewport||mt;bt.setSize(Nt.z*T.transmissionResolutionScale,Nt.w*T.transmissionResolutionScale);let wt=T.getRenderTarget(),Rt=T.getActiveCubeFace(),Gt=T.getActiveMipmapLevel();T.setRenderTarget(bt),T.getClearColor(at),_t=T.getClearAlpha(),_t<1&&T.setClearColor(16777215,.5),T.clear(),tn&&Pt.render(Q);let $t=T.toneMapping;T.toneMapping=ns;let he=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),Me===!0&&tt.setGlobalState(T.clippingPlanes,q),Gi(R,Q,q),Et.updateMultisampleRenderTarget(bt),Et.updateRenderTargetMipmap(bt),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let le=0,Ke=k.length;le<Ke;le++){let We=k[le],{object:Be,geometry:Cn,material:Dt,group:zn}=We;if(Dt.side===ze&&Be.layers.test(q.layers)){let be=Dt.side;Dt.side=Mn,Dt.needsUpdate=!0,ai(Be,Q,q,Cn,Dt,zn),Dt.side=be,Dt.needsUpdate=!0,Ot=!0}}Ot===!0&&(Et.updateMultisampleRenderTarget(bt),Et.updateRenderTargetMipmap(bt))}T.setRenderTarget(wt,Rt,Gt),T.setClearColor(at,_t),he!==void 0&&(q.viewport=he),T.toneMapping=$t}function Gi(R,k,Q){let q=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,bt=R.length;Z<bt;Z++){let Nt=R[Z],{object:wt,geometry:Rt,group:Gt}=Nt,$t=Nt.material;$t.allowOverride===!0&&q!==null&&($t=q),wt.layers.test(Q.layers)&&ai(wt,k,Q,Rt,$t,Gt)}}function ai(R,k,Q,q,Z,bt){I!==null&&Z.isNodeMaterial&&I.setObject(R,Z),R.onBeforeRender(T,k,Q,q,Z,bt),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(T,k,Q,q,R,bt),Z.transparent===!0&&Z.side===ze&&Z.forceSinglePass===!1?(Z.side=Mn,Z.needsUpdate=!0,T.renderBufferDirect(Q,k,q,Z,R,bt),Z.side=Fi,Z.needsUpdate=!0,T.renderBufferDirect(Q,k,q,Z,R,bt),Z.side=ze):T.renderBufferDirect(Q,k,q,Z,R,bt),R.onAfterRender(T,k,Q,q,Z,bt)}function pr(R){let k=0;for(let Q of R)Q.texture!==null&&k++;return k}function oi(R,k,Q){k.isScene!==!0&&(k=on);let q=gt.get(R),Z=w.state.lights,bt=w.state.shadowsArray,Nt=Z.state.version,wt=W.getParameters(R,Z.state,bt,k,Q,w.state.lightProbeGridArray),Rt=W.getProgramCacheKey(wt),Gt=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let $t=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=L.get(R.envMap||q.environment,$t),q.envMapRotation=q.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Gt===void 0&&(R.addEventListener("dispose",Ct),Gt=new Map,q.programs=Gt,q.programVariants=new Map);let he=Gt.get(Rt);if(he!==void 0){if(q.currentProgram===he&&q.lightsStateVersion===Nt)return Ri(R,wt),he}else wt.uniforms=W.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,Q,wt),R.onBeforeCompile(wt,T),he=W.acquireProgram(wt,Rt),Gt.set(Rt,he),q.uniforms=wt.uniforms;let Ot=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ot.clippingPlanes=tt.uniform),Ri(R,wt),q.needsLights=Kf(R),q.lightsStateVersion=Nt,q.needsLights&&(Ot.ambientLightColor.value=Z.state.ambient,Ot.sunLights.value=Z.state.sun,Ot.sunLightShadows.value=Z.state.sunShadow,Ot.directionalLights.value=Z.state.directional,Ot.directionalLightShadows.value=Z.state.directionalShadow,Ot.spotLights.value=Z.state.spot,Ot.spotLightShadows.value=Z.state.spotShadow,Ot.rectAreaLights.value=Z.state.rectArea,Ot.ltc_1.value=Z.state.rectAreaLTC1,Ot.ltc_2.value=Z.state.rectAreaLTC2,Ot.pointLights.value=Z.state.point,Ot.pointLightShadows.value=Z.state.pointShadow,Ot.hemisphereLights.value=Z.state.hemi,Ot.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ot.sunShadowCascade.value=Z.state.sunShadowCascade,Ot.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ot.spotLightMatrix.value=Z.state.spotLightMatrix,Ot.spotLightMap.value=Z.state.spotLightMap,Ot.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=pr(w.state.lightProbeGridArray),q.currentProgram=he,q.uniformsList=null,he}function $r(R,k,Q,q,Z){let bt=gt.get(R),Nt=bt.currentProgram.id+","+q+","+Z,wt=bt.programVariants.get(Nt);return wt===void 0?(wt=oi(R,k,Q),bt.programVariants.set(Nt,wt)):(bt.currentProgram=wt,bt.uniformsList=null,bt.outputColorSpace=q,bt.toneMapping=Z),wt}function mc(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=ka.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Ri(R,k){let Q=gt.get(R);Q.outputColorSpace=k.outputColorSpace,Q.batching=k.batching,Q.batchingColor=k.batchingColor,Q.instancing=k.instancing,Q.instancingColor=k.instancingColor,Q.instancingMorph=k.instancingMorph,Q.skinning=k.skinning,Q.morphTargets=k.morphTargets,Q.morphNormals=k.morphNormals,Q.morphColors=k.morphColors,Q.morphTargetsCount=k.morphTargetsCount,Q.numClippingPlanes=k.numClippingPlanes,Q.numIntersection=k.numClipIntersection,Q.vertexAlphas=k.vertexAlphas,Q.vertexTangents=k.vertexTangents,Q.toneMapping=k.toneMapping}function Zr(R,k,Q,q,Z){k.isScene!==!0&&(k=on),Et.resetTextureUnits();let bt=k.fog,Nt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,wt=K===null?T.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ce.workingColorSpace,Rt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Gt=L.get(q.envMap||Nt,Rt),$t=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,he=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ot=!!Q.morphAttributes.position,le=!!Q.morphAttributes.normal,Ke=!!Q.morphAttributes.color,We=ns;q.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(We=T.toneMapping);let Be=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Cn=Be!==void 0?Be.length:0,Dt=gt.get(q),zn=w.state.lights;if(Me===!0&&($e===!0||R!==rt)){let Xe=R===rt&&q.id===X;tt.setState(q,R,Xe)}let be=!1,mr=!1;q.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==zn.state.version||Z.isBatchedMesh&&Dt.batching===!1||!Z.isBatchedMesh&&Dt.batching===!0||Z.isBatchedMesh&&Dt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Dt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Dt.instancing===!1||!Z.isInstancedMesh&&Dt.instancing===!0||Z.isSkinnedMesh&&Dt.skinning===!1||!Z.isSkinnedMesh&&Dt.skinning===!0||Z.isInstancedMesh&&Dt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Dt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Dt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Dt.instancingMorph===!1&&Z.morphTexture!==null||Dt.envMap!==Gt||q.fog===!0&&Dt.fog!==bt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==tt.numPlanes||Dt.numIntersection!==tt.numIntersection)||Dt.vertexAlphas!==$t||Dt.vertexTangents!==he||Dt.morphTargets!==Ot||Dt.morphNormals!==le||Dt.morphColors!==Ke||Dt.morphTargetsCount!==Cn||Dt.numLightProbeGrids!==pr(w.state.lightProbeGridArray)?be=!0:(Dt.outputColorSpace!==wt||Dt.toneMapping!==We)&&(mr=!0):(be=!0,Dt.__version=q.version);let Rn=Dt.currentProgram;(be===!0||mr===!0)&&(Rn=mr===!0?$r(q,k,Z,wt,We):oi(q,k,Z),I&&q.isNodeMaterial&&I.onUpdateProgram(q,Rn,Dt));let xc=!1,Bs=!1,gr=!1,_e=Rn.getUniforms(),mn=Dt.uniforms;if(J.useProgram(Rn.program)&&(xc=!0,Bs=!0,gr=!0),q.id!==X&&(X=q.id,Bs=!0),xc||rt!==R){J.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),_e.setValue(V,"projectionMatrix",R.projectionMatrix),_e.setValue(V,"viewMatrix",R.matrixWorldInverse);let hn=_e.map.cameraPosition;hn!==void 0&&hn.setValue(V,gn.setFromMatrixPosition(R.matrixWorld)),j.logarithmicDepthBuffer&&_e.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&_e.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),rt!==R&&(rt=R,Bs=!0,gr=!0)}if(Dt.needsLights&&(zn.state.sunShadowMap.length>0&&_e.setValue(V,"sunShadowMap",zn.state.sunShadowMap,Et),zn.state.directionalShadowMap.length>0&&_e.setValue(V,"directionalShadowMap",zn.state.directionalShadowMap,Et),zn.state.spotShadowMap.length>0&&_e.setValue(V,"spotShadowMap",zn.state.spotShadowMap,Et),zn.state.pointShadowMap.length>0&&_e.setValue(V,"pointShadowMap",zn.state.pointShadowMap,Et)),Z.isSkinnedMesh){_e.setOptional(V,Z,"bindMatrix"),_e.setOptional(V,Z,"bindMatrixInverse");let Xe=Z.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),_e.setValue(V,"boneTexture",Xe.boneTexture,Et))}Z.isBatchedMesh&&(_e.setOptional(V,Z,"batchingTexture"),_e.setValue(V,"batchingTexture",Z._matricesTexture,Et),_e.setOptional(V,Z,"batchingIdTexture"),_e.setValue(V,"batchingIdTexture",Z._indirectTexture,Et),_e.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&_e.setValue(V,"batchingColorTexture",Z._colorsTexture,Et));let Pi=Q.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&O.update(Z,Q,Rn),(Bs||Dt.receiveShadow!==Z.receiveShadow)&&(Dt.receiveShadow=Z.receiveShadow,_e.setValue(V,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(mn.envMapIntensity.value=k.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=cT()),Bs){if(_e.setValue(V,"toneMappingExposure",T.toneMappingExposure),Dt.needsLights&&gc(mn,gr),bt&&q.fog===!0&&ht.refreshFogUniforms(mn,bt),ht.refreshMaterialUniforms(mn,q,St,Ut,w.state.transmissionRenderTarget[R.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Xe=v,hn=0;for(let Wi of w.state.lightProbeGridArray)Wi.texture!==null&&(Xe.textures[hn]=Wi.texture,Xe.min[hn]=Wi.boundingBox.min,Xe.max[hn]=Wi.boundingBox.max,Xe.resolution[hn]=Wi.resolution,Xe.intensity[hn]=Wi.intensity,hn++);for(let Wi in Xe)Xe[Wi].length=hn;mn.probesSH.value=Xe.textures,mn.probesMin.value=Xe.min,mn.probesMax.value=Xe.max,mn.probesResolution.value=Xe.resolution,mn.probesIntensity.value=Xe.intensity}ka.upload(V,mc(Dt),mn,Et)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ka.upload(V,mc(Dt),mn,Et),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&_e.setValue(V,"center",Z.center),_e.setValue(V,"modelViewMatrix",Z.modelViewMatrix),_e.setValue(V,"normalMatrix",Z.normalMatrix),_e.setValue(V,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Xe=q.uniformsGroups;for(let hn=0,Wi=Xe.length;hn<Wi;hn++){let Qm=Xe[hn];Mt.update(Qm,Rn),Mt.bind(Qm,Rn)}}return Rn}function gc(R,k){R.ambientLightColor.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function Kf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(R,k,Q){let q=gt.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),gt.get(R.texture).__webglTexture=k,gt.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let Q=gt.get(R);Q.__webglFramebuffer=k,Q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,Q=0){K=R,H=k,G=Q;let q=null,Z=!1,bt=!1;if(R){let wt=gt.get(R);if(wt.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(V.FRAMEBUFFER,wt.__webglFramebuffer),mt.copy(R.viewport),At.copy(R.scissor),Ft=R.scissorTest,J.viewport(mt),J.scissor(At),J.setScissorTest(Ft),X=-1;return}else if(wt.__webglFramebuffer===void 0)Et.setupRenderTarget(R);else if(wt.__hasExternalTextures)Et.rebindTextures(R,gt.get(R.texture).__webglTexture,gt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let $t=R.depthTexture;if(wt.__boundDepthTexture!==$t){if($t!==null&&gt.has($t)&&(R.width!==$t.image.width||R.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(R)}}let Rt=R.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(bt=!0);let Gt=gt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Gt[k])?q=Gt[k][Q]:q=Gt[k],Z=!0):R.samples>0&&Et.useMultisampledRTT(R)===!1?q=gt.get(R).__webglMultisampledFramebuffer:Array.isArray(Gt)?q=Gt[Q]:q=Gt,mt.copy(R.viewport),At.copy(R.scissor),Ft=R.scissorTest}else mt.copy(kt).multiplyScalar(St).round(),At.copy(ie).multiplyScalar(St).round(),Ft=pe;if(Q!==0&&(q=P),J.bindFramebuffer(V.FRAMEBUFFER,q)&&J.drawBuffers(R,q),J.viewport(mt),J.scissor(At),J.setScissorTest(Ft),Z){let wt=gt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+k,wt.__webglTexture,Q)}else if(bt){let wt=k;for(let Rt=0;Rt<R.textures.length;Rt++){let Gt=gt.get(R.textures[Rt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Rt,Gt.__webglTexture,Q,wt)}}else if(R!==null&&Q!==0){let wt=gt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,wt.__webglTexture,Q)}X=-1};function jm(R){let k=gt.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=j.textureFormatReadable(R.format),k.__typeReadable=j.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,Q,q,Z,bt,Nt,wt=0){if(!(R&&R.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Gt=J.getBoundFramebuffer(V.READ_FRAMEBUFFER);J.bindFramebuffer(V.READ_FRAMEBUFFER,Rt);try{let $t=R.textures[wt],he=$t.format,Ot=$t.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+wt);let le=jm($t);if(le.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-q&&Q>=0&&Q<=R.height-Z&&V.readPixels(k,Q,q,Z,xt.convert(he),xt.convert(Ot),bt)}finally{J.bindFramebuffer(V.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(R,k,Q,q,Z,bt,Nt,wt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(k>=0&&k<=R.width-q&&Q>=0&&Q<=R.height-Z){let Gt=J.getBoundFramebuffer(V.READ_FRAMEBUFFER);J.bindFramebuffer(V.READ_FRAMEBUFFER,Rt);let $t=R.textures[wt],he=$t.format,Ot=$t.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+wt);let le=jm($t);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ke),V.bufferData(V.PIXEL_PACK_BUFFER,bt.byteLength,V.STREAM_READ),V.readPixels(k,Q,q,Z,xt.convert(he),xt.convert(Ot),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),J.bindFramebuffer(V.READ_FRAMEBUFFER,Gt);let We=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await F0(V,We,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ke),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,bt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ke),V.deleteSync(We),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,Q=0){let q=Math.pow(2,-Q),Z=Math.floor(R.image.width*q),bt=Math.floor(R.image.height*q),Nt=k!==null?k.x:0,wt=k!==null?k.y:0;Et.setTexture2D(R,0),J.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,Q,0,0,Nt,wt,Z,bt),J.unbindTexture()},this.copyTextureToTexture=function(R,k,Q=null,q=null,Z=0,bt=0){let Nt,wt,Rt,Gt,$t,he,Ot,le,Ke,We=R.isCompressedTexture?R.mipmaps[bt]:R.image;if(Q!==null)Nt=Q.max.x-Q.min.x,wt=Q.max.y-Q.min.y,Rt=Q.isBox3?Q.max.z-Q.min.z:1,Gt=Q.min.x,$t=Q.min.y,he=Q.isBox3?Q.min.z:0;else{let _e=Math.pow(2,-Z);Nt=Math.floor(R.width*_e),wt=Math.floor(R.height*_e),R.isDataArrayTexture?Rt=We.depth:R.isData3DTexture?Rt=Math.floor(We.depth*_e):Rt=1,Gt=0,$t=0,he=0}q!==null?(Ot=q.x,le=q.y,Ke=q.z):(Ot=0,le=0,Ke=0);let Be=xt.convert(k.format),Cn=xt.convert(k.type),Dt;k.isData3DTexture?(Et.setTexture3D(k,0),Dt=V.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Et.setTexture2DArray(k,0),Dt=V.TEXTURE_2D_ARRAY):(Et.setTexture2D(k,0),Dt=V.TEXTURE_2D),J.activeTexture(V.TEXTURE0),J.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,k.flipY),J.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),J.pixelStorei(V.UNPACK_ALIGNMENT,k.unpackAlignment);let zn=J.getParameter(V.UNPACK_ROW_LENGTH),be=J.getParameter(V.UNPACK_IMAGE_HEIGHT),mr=J.getParameter(V.UNPACK_SKIP_PIXELS),Rn=J.getParameter(V.UNPACK_SKIP_ROWS),xc=J.getParameter(V.UNPACK_SKIP_IMAGES);J.pixelStorei(V.UNPACK_ROW_LENGTH,We.width),J.pixelStorei(V.UNPACK_IMAGE_HEIGHT,We.height),J.pixelStorei(V.UNPACK_SKIP_PIXELS,Gt),J.pixelStorei(V.UNPACK_SKIP_ROWS,$t),J.pixelStorei(V.UNPACK_SKIP_IMAGES,he);let Bs=R.isDataArrayTexture||R.isData3DTexture,gr=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let _e=gt.get(R),mn=gt.get(k),Pi=gt.get(_e.__renderTarget),Xe=gt.get(mn.__renderTarget);J.bindFramebuffer(V.READ_FRAMEBUFFER,Pi.__webglFramebuffer),J.bindFramebuffer(V.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let hn=0;hn<Rt;hn++)Bs&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,gt.get(R).__webglTexture,Z,he+hn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,gt.get(k).__webglTexture,bt,Ke+hn)),V.blitFramebuffer(Gt,$t,Gt+Nt,$t+wt,Ot,le,Ot+Nt,le+wt,V.DEPTH_BUFFER_BIT,V.NEAREST);J.bindFramebuffer(V.READ_FRAMEBUFFER,null),J.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||gt.has(R)){let _e=gt.get(R),mn=gt.get(k);J.bindFramebuffer(V.READ_FRAMEBUFFER,N),J.bindFramebuffer(V.DRAW_FRAMEBUFFER,F);for(let Pi=0;Pi<Rt;Pi++)Bs?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,_e.__webglTexture,Z,he+Pi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_e.__webglTexture,Z),gr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,mn.__webglTexture,bt,Ke+Pi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,mn.__webglTexture,bt),Z!==0?V.blitFramebuffer(Gt,$t,Gt+Nt,$t+wt,Ot,le,Ot+Nt,le+wt,V.COLOR_BUFFER_BIT,V.NEAREST):gr?V.copyTexSubImage3D(Dt,bt,Ot,le,Ke+Pi,Gt,$t,Nt,wt):V.copyTexSubImage2D(Dt,bt,Ot,le,Gt,$t,Nt,wt);J.bindFramebuffer(V.READ_FRAMEBUFFER,null),J.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else gr?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Dt,bt,Ot,le,Ke,Nt,wt,Rt,Be,Cn,We.data):k.isCompressedArrayTexture?V.compressedTexSubImage3D(Dt,bt,Ot,le,Ke,We.width,We.height,Rt,Be,We.data):V.texSubImage3D(Dt,bt,Ot,le,Ke,Nt,wt,Rt,Be,Cn,We):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,bt,Ot,le,Nt,wt,Be,Cn,We.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,bt,Ot,le,We.width,We.height,Be,We.data):V.texSubImage2D(V.TEXTURE_2D,bt,Ot,le,Nt,wt,Be,Cn,We);J.pixelStorei(V.UNPACK_ROW_LENGTH,zn),J.pixelStorei(V.UNPACK_IMAGE_HEIGHT,be),J.pixelStorei(V.UNPACK_SKIP_PIXELS,mr),J.pixelStorei(V.UNPACK_SKIP_ROWS,Rn),J.pixelStorei(V.UNPACK_SKIP_IMAGES,xc),bt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&V.generateMipmap(Dt),J.unbindTexture()},this.initRenderTarget=function(R){gt.get(R).__webglFramebuffer===void 0&&Et.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Et.setTextureCube(R,0):R.isData3DTexture?Et.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Et.setTexture2DArray(R,0):Et.setTexture2D(R,0),J.unbindTexture()},this.resetState=function(){H=0,G=0,K=null,J.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var wx=new de,Oh=new U,Wa=class extends gl{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Jt(t,3)),this.setAttribute("uv",new Jt(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new Zs(e,6,1);this.setAttribute("instanceStart",new ui(s,3,0)),this.setAttribute("instanceEnd",new ui(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new Zs(e,6,1);this.setAttribute("instanceColorStart",new ui(s,3,0)),this.setAttribute("instanceColorEnd",new ui(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new ul(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new de);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),wx.setFromBufferAttribute(e),this.boundingBox.union(wx))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Oh.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Oh)),Oh.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Oh));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Tt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new dt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Yn.line={uniforms:Pl.merge([Tt.common,Tt.fog,Tt.line]),vertexShader:`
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
		`};var Xa=class extends nn{constructor(t){super({type:"LineMaterial",uniforms:Pl.clone(Yn.line.uniforms),vertexShader:Yn.line.vertexShader,fragmentShader:Yn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Vp=new me,Tx=new U,Ax=new U,Sn=new me,bn=new me,rs=new me,Hp=new U,Gp=new Bt,wn=new vn,Ex=new U,Bh=new de,zh=new cn,as=new me,os,Nr;function Cx(i,t,e){return as.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),as.multiplyScalar(1/as.w),as.x=Nr/e.width,as.y=Nr/e.height,as.applyMatrix4(i.projectionMatrixInverse),as.multiplyScalar(1/as.w),Math.abs(Math.max(as.x,as.y))}function uT(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,l=a;o<l;o++){wn.start.fromBufferAttribute(s,o),wn.end.fromBufferAttribute(r,o),wn.applyMatrix4(e);let c=new U,h=new U;os.distanceSqToSegment(wn.start,wn.end,h,c),h.distanceTo(c)<Nr*.5&&t.push({point:h,pointOnLine:c,distance:os.origin.distanceTo(h),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function hT(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,h=Math.min(o.instanceCount,l.count),u=-t.near;os.at(1,rs),rs.w=1,rs.applyMatrix4(t.matrixWorldInverse),rs.applyMatrix4(n),rs.multiplyScalar(1/rs.w),rs.x*=r.x/2,rs.y*=r.y/2,rs.z=0,Hp.copy(rs),Gp.multiplyMatrices(t.matrixWorldInverse,a);for(let f=0,d=h;f<d;f++){if(Sn.fromBufferAttribute(l,f),bn.fromBufferAttribute(c,f),Sn.w=1,bn.w=1,Sn.applyMatrix4(Gp),bn.applyMatrix4(Gp),Sn.z>u&&bn.z>u)continue;if(Sn.z>u){let M=Sn.z-bn.z,v=(Sn.z-u)/M;Sn.lerp(bn,v)}else if(bn.z>u){let M=bn.z-Sn.z,v=(bn.z-u)/M;bn.lerp(Sn,v)}Sn.applyMatrix4(n),bn.applyMatrix4(n),Sn.multiplyScalar(1/Sn.w),bn.multiplyScalar(1/bn.w),Sn.x*=r.x/2,Sn.y*=r.y/2,bn.x*=r.x/2,bn.y*=r.y/2,wn.start.copy(Sn),wn.start.z=0,wn.end.copy(bn),wn.end.z=0;let _=wn.closestPointToPointParameter(Hp,!0);wn.at(_,Ex);let g=Rl.lerp(Sn.z,bn.z,_),m=g>=-1&&g<=1,y=Hp.distanceTo(Ex)<Nr*.5;if(m&&y){wn.start.fromBufferAttribute(l,f),wn.end.fromBufferAttribute(c,f),wn.start.applyMatrix4(a),wn.end.applyMatrix4(a);let M=new U,v=new U;os.distanceSqToSegment(wn.start,wn.end,v,M),e.push({point:v,pointOnLine:M,distance:os.origin.distanceTo(v),object:i,face:null,faceIndex:f,uv:null,uv1:null})}}}var kh=class extends te{constructor(t=new Wa,e=new Xa({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,l=e.count;a<l;a++,o+=2)Tx.fromBufferAttribute(e,a),Ax.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Tx.distanceTo(Ax);let r=t.attributes.instanceDistanceStart;if(r!==void 0&&r.count===e.count)r.data.array=s,r.data.needsUpdate=!0;else{let a=new Zs(s,2,1);t.setAttribute("instanceDistanceStart",new ui(a,1,0)),t.setAttribute("instanceDistanceEnd",new ui(a,1,1))}return this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;os=t.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;Nr=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),zh.copy(o.boundingSphere).applyMatrix4(a);let c;if(n)c=Nr*.5;else{let u=Math.max(s.near,zh.distanceToPoint(os.origin));c=Cx(s,u,l.resolution)}if(zh.radius+=c,os.intersectsSphere(zh)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Bh.copy(o.boundingBox).applyMatrix4(a);let h;if(n)h=Nr*.5;else{let u=Math.max(s.near,Bh.distanceToPoint(os.origin));h=Cx(s,u,l.resolution)}Bh.expandByScalar(h),os.intersectsBox(Bh)!==!1&&(n?uT(this,e):hT(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Vp),this.material.uniforms.resolution.value.set(Vp.z,Vp.w))}};var fT=new Ts(-1,1,1,-1,0,1),Wp=class extends Re{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}},dT=new Wp,Vh=class{constructor(t){this._mesh=new te(dT,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,fT)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var qa=Math.pow(2,-24),Dl=Symbol("SKIP_GENERATION"),Hh={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Dl]:!1};function ke(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function Ul(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function Xp(i,t,e){for(let n=0;n<3;n++){let s=t[i+2*n],r=t[i+2*n+1],a=s-r,o=s+r;a<e[n]&&(e[n]=a),o>e[n+3]&&(e[n+3]=o)}}function Gh(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}function ge(i,t){return t[i+15]===65535}function Pe(i,t){return t[i+6]}function Ue(i,t){return t[i+14]}function we(i){return i+8}function Te(i,t){let e=t[i+6];return i+e*8}function Ya(i,t){return t[i+7]}function Wh(i,t,e,n,s){let r=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,h=-1/0,u=1/0,f=1/0,d=1/0,p=-1/0,_=-1/0,g=-1/0,m=i.offset||0;for(let y=(t-m)*6,M=(t+e-m)*6;y<M;y+=6){let v=i[y+0],b=i[y+1],w=v-b,x=v+b;w<r&&(r=w),x>l&&(l=x),v<u&&(u=v),v>p&&(p=v);let S=i[y+2],A=i[y+3],T=S-A,E=S+A;T<a&&(a=T),E>c&&(c=E),S<f&&(f=S),S>_&&(_=S);let I=i[y+4],P=i[y+5],N=I-P,F=I+P;N<o&&(o=N),F>h&&(h=F),I<d&&(d=I),I>g&&(g=I)}n[0]=r,n[1]=a,n[2]=o,n[3]=l,n[4]=c,n[5]=h,s[0]=u,s[1]=f,s[2]=d,s[3]=p,s[4]=_,s[5]=g}var cs=8,Yp=8,qp=new Int32Array(cs),ls=new Float32Array(cs*6),$a=new Float32Array(cs*6),Oi=new Float32Array(6),Xh=new Float32Array(6),js=new Int32Array(Yp),Px=new Float32Array(Yp*6);function gT(i,t,e,n){for(let s=0;s<3;s++){let r=t[i+2*s],a=t[i+2*s+1],o=r-a,l=r+a;o<e[n+s]&&(e[n+s]=o),l>e[n+s+3]&&(e[n+s+3]=l)}}function Ix(i,t){let e=i[t+3]-i[t],n=i[t+4]-i[t+1],s=i[t+5]-i[t+2];return 2*(e*n+n*s+s*e)}function Lx(i,t,e,n,s,r){let a=-1,o=0;if(r===0)a=Ul(t),a!==-1&&(o=(t[a]+t[a+3])/2);else if(r===1)a=Ul(i),a!==-1&&(o=xT(e,n,s,a));else if(r===2){let l=Gh(i),c=1.25*s,h=e.offset||0,u=(n-h)*6,f=(n+s-h)*6;for(let d=0;d<3;d++){let p=t[d],m=(t[d+3]-p)/cs;if(s<Yp){for(let y=0;y<s;y++){let M=u+y*6,v=e[M+2*d],b=y;for(;b>0&&e[js[b-1]+2*d]>v;)js[b]=js[b-1],b--;js[b]=M}for(let y=0;y<3;y++)Oi[y]=1/0,Oi[y+3]=-1/0,Xh[y]=1/0,Xh[y+3]=-1/0;for(let y=s-1;y>=0;y--)Xp(js[y],e,Xh),Px.set(Xh,y*6);for(let y=0;y<s-1;y++){Xp(js[y],e,Oi);let M=e[js[y+1]+2*d];if(e[js[y]+2*d]===M)continue;let v=y+1,b=s-v,w=Gh(Oi)/l,x=Ix(Px,v*6)/l,S=1+1.25*(w*v+x*b);S<c&&(a=d,c=S,o=M)}}else{for(let v=0;v<cs;v++){qp[v]=0;for(let b=0;b<3;b++)ls[v*6+b]=1/0,ls[v*6+b+3]=-1/0}for(let v=u;v<f;v+=6){let x=~~((e[v+2*d]-p)/m);x>=cs&&(x=cs-1),qp[x]++,gT(v,e,ls,x*6)}let y=(cs-1)*6;for(let v=0;v<6;v++)$a[y+v]=ls[y+v];for(let v=cs-2;v>=0;v--){let b=v*6,w=b+6;for(let x=0;x<3;x++)$a[b+x]=Math.min(ls[b+x],$a[w+x]),$a[b+x+3]=Math.max(ls[b+x+3],$a[w+x+3])}let M=0;for(let v=0;v<cs-1;v++){let b=v*6,w=qp[v];if(w!==0)for(let E=0;E<3;E++)M===0?(Oi[E]=ls[b+E],Oi[E+3]=ls[b+E+3]):(Oi[E]=Math.min(Oi[E],ls[b+E]),Oi[E+3]=Math.max(Oi[E+3],ls[b+E+3]));M+=w;let x=0,S=0;M!==0&&(x=Gh(Oi)/l);let A=s-M;A!==0&&(S=Ix($a,b+6)/l);let T=1+1.25*(x*M+S*A);T<c&&(a=d,c=T,o=p+m+v*m)}}}}else typeof r=="function"?{axis:a,pos:o}=r(i,t,e,n,s,e.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:a,pos:o}}function xT(i,t,e,n){let s=0,r=i.offset;for(let a=t,o=t+e;a<o;a++)s+=i[(a-r)*6+n*2];return s/e}function Nx(i,t,e,n,s,r){let a=n,o=n+s-1,l=r.pos,c=r.axis*2,h=e.offset||0;for(;;){for(;a<=o&&e[(a-h)*6+c]<l;)a++;for(;a<=o&&e[(o-h)*6+c]>=l;)o--;if(a<o){for(let u=0;u<t;u++){let f=i[a*t+u];i[a*t+u]=i[o*t+u],i[o*t+u]=f}for(let u=0;u<6;u++){let f=a-h,d=o-h,p=e[f*6+u];e[f*6+u]=e[d*6+u],e[d*6+u]=p}a++,o--}else return a}}var yT=Math.pow(2,32),Za=new Float32Array(6),qh=new Float32Array(6);function _T(i,t,e,n,s,r){let{maxDepth:a,verbose:o,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:f=!1}=s,d=i.primitiveBuffer,p=i.primitiveBufferStride,_=f?SharedArrayBuffer:ArrayBuffer,g=new _(32*Math.max(1,2*Math.ceil(n)-1)),m=new Float32Array(g),y=new Uint32Array(g),M=new Uint16Array(g),v=0,b=!1;return Wh(t,e,n,Za,qh),S(e,n,0),g.slice(0,v*32);function w(A){u&&u((A-r.offset)/r.count)}function x(A,T,E){let I=A*2;y[A+6]=T,M[I+14]=E,M[I+15]=65535,w(T+E)}function S(A,T,E){let I=v++,P=I*8;m.set(Za,P),!b&&E>=a&&(b=!0,o&&console.warn(`BVH: Max depth of ${a} reached when generating BVH. Consider increasing maxDepth.`));let N=T>c;if(T<=l&&!N||E>=a){x(P,A,T);return}let F=Lx(Za,qh,t,A,T,h),H=F.axis===-1?-1:Nx(d,p,t,A,T,F);if(F.axis===-1||H===A||H===A+T){if(!N){x(P,A,T);return}F.axis=Math.max(0,Ul(Za)),H=A+Math.max(1,Math.floor(T/2))}y[P+7]=F.axis;let G=H-A;Wh(t,A,G,Za,qh),S(A,G,E+1);let K=v-I;if(K>yT)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");y[P+6]=K;let X=T-G;Wh(t,H,X,Za,qh),S(H,X,E+1)}}function Dx(i,t){let e=i.getRootRanges(t.range),n=e[0],s=e[e.length-1],r={offset:n.offset,count:s.offset+s.count-n.offset},a=new Float32Array(6*r.count);a.offset=r.offset,i.computePrimitiveBounds(r.offset,r.count,a),i._roots=e.map(o=>_T(i,a,o.offset,o.count,t,r))}var Qs=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var $p=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},ue=new $p;var tr,Ka,Ja=[],Yh=new Qs(()=>new de);function Ux(i,t,e,n,s,r){tr=Yh.getPrimitive(),Ka=Yh.getPrimitive(),Ja.push(tr,Ka),ue.setBuffer(i._roots[t]);let a=Zp(0,i.geometry,e,n,s,r);ue.clearBuffer(),Yh.releasePrimitive(tr),Yh.releasePrimitive(Ka),Ja.pop(),Ja.pop();let o=Ja.length;return o>0&&(Ka=Ja[o-1],tr=Ja[o-2]),a}function Zp(i,t,e,n,s=null,r=0,a=0){let{float32Array:o,uint16Array:l,uint32Array:c}=ue,h=i*2;if(ge(h,l)){let f=Pe(i,c),d=Ue(h,l);return ke(i,o,tr),n(f,d,!1,a,r+i/8,tr)}else{let T=function(I){let{uint16Array:P,uint32Array:N}=ue,F=I*2;for(;!ge(F,P);)I=we(I),F=I*2;return Pe(I,N)},E=function(I){let{uint16Array:P,uint32Array:N}=ue,F=I*2;for(;!ge(F,P);)I=Te(I,N),F=I*2;return Pe(I,N)+Ue(F,P)},f=we(i),d=Te(i,c),p=f,_=d,g,m,y,M;if(s&&(y=tr,M=Ka,ke(p,o,y),ke(_,o,M),g=s(y),m=s(M),m<g)){p=d,_=f;let I=g;g=m,m=I,y=M}y||(y=tr,ke(p,o,y));let v=ge(p*2,l),b=e(y,v,g,a+1,r+p/8),w;if(b===2){let I=T(p),N=E(p)-I;w=n(I,N,!0,a+1,r+p/8,y)}else w=b&&Zp(p,t,e,n,s,r,a+1);if(w)return!0;M=Ka,ke(_,o,M);let x=ge(_*2,l),S=e(M,x,m,a+1,r+_/8),A;if(S===2){let I=T(_),N=E(_)-I;A=n(I,N,!0,a+1,r+_/8,M)}else A=S&&Zp(_,t,e,n,s,r,a+1);return!!A}}var Fl=new ue.constructor,$h=new ue.constructor,er=new Qs(()=>new de),ja=new de,Qa=new de,Kp=new de,jp=new de,Qp=!1;function Fx(i,t,e,n){if(Qp)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Qp=!0;let s=i._roots,r=t._roots,a,o=0,l=0,c=new Bt().copy(e).invert();for(let h=0,u=s.length;h<u;h++){Fl.setBuffer(s[h]),l=0;let f=er.getPrimitive();ke(0,Fl.float32Array,f),f.applyMatrix4(c);for(let d=0,p=r.length;d<p&&($h.setBuffer(r[d]),a=Bi(0,0,e,c,n,o,l,0,0,f),$h.clearBuffer(),l+=r[d].byteLength/32,!a);d++);if(er.releasePrimitive(f),Fl.clearBuffer(),o+=s[h].byteLength/32,a)break}return Qp=!1,a}function Bi(i,t,e,n,s,r=0,a=0,o=0,l=0,c=null,h=!1){let u,f;h?(u=$h,f=Fl):(u=Fl,f=$h);let d=u.float32Array,p=u.uint32Array,_=u.uint16Array,g=f.float32Array,m=f.uint32Array,y=f.uint16Array,M=i*2,v=t*2,b=ge(M,_),w=ge(v,y),x=!1;if(w&&b)h?x=s(Pe(t,m),Ue(t*2,y),Pe(i,p),Ue(i*2,_),l,a+t/8,o,r+i/8):x=s(Pe(i,p),Ue(i*2,_),Pe(t,m),Ue(t*2,y),o,r+i/8,l,a+t/8);else if(w){let S=er.getPrimitive();ke(t,g,S),S.applyMatrix4(e);let A=we(i),T=Te(i,p);ke(A,d,ja),ke(T,d,Qa);let E=S.intersectsBox(ja),I=S.intersectsBox(Qa);x=E&&Bi(t,A,n,e,s,a,r,l,o+1,S,!h)||I&&Bi(t,T,n,e,s,a,r,l,o+1,S,!h),er.releasePrimitive(S)}else{let S=we(t),A=Te(t,m);ke(S,g,Kp),ke(A,g,jp);let T=c.intersectsBox(Kp),E=c.intersectsBox(jp);if(T&&E)x=Bi(i,S,e,n,s,r,a,o,l+1,c,h)||Bi(i,A,e,n,s,r,a,o,l+1,c,h);else if(T)if(b)x=Bi(i,S,e,n,s,r,a,o,l+1,c,h);else{let I=er.getPrimitive();I.copy(Kp).applyMatrix4(e);let P=we(i),N=Te(i,p);ke(P,d,ja),ke(N,d,Qa);let F=I.intersectsBox(ja),H=I.intersectsBox(Qa);x=F&&Bi(S,P,n,e,s,a,r,l,o+1,I,!h)||H&&Bi(S,N,n,e,s,a,r,l,o+1,I,!h),er.releasePrimitive(I)}else if(E)if(b)x=Bi(i,A,e,n,s,r,a,o,l+1,c,h);else{let I=er.getPrimitive();I.copy(jp).applyMatrix4(e);let P=we(i),N=Te(i,p);ke(P,d,ja),ke(N,d,Qa);let F=I.intersectsBox(ja),H=I.intersectsBox(Qa);x=F&&Bi(A,P,n,e,s,a,r,l,o+1,I,!h)||H&&Bi(A,N,n,e,s,a,r,l,o+1,I,!h),er.releasePrimitive(I)}}return x}var Zh=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,a)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=a,this.buffer=i=r._roots[a],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let a=r*2;for(;!ge(a,e);)r=we(r),a=r*2;return Pe(r,t)},this.getRangeEnd=r=>{let a=r*2;for(;!ge(a,e);)r=Te(r,t),a=r*2;return Pe(r,t)+Ue(a,e)};let s=(r,a,o)=>{let l=a*2,c=ge(l,e);if(!r(o,c,a)&&!c){let u=we(a),f=Te(a,t);s(r,u,o+1),s(r,f,o+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{s(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((a,o,l)=>{if(o){let c=l*2,h=t[l+6],u=e[c+14];return r(a,o,new Float32Array(i,l*4,6),h,u)}else{let c=Ya(l,t);return r(a,o,new Float32Array(i,l*4,6),c)}})}}};var Ox="0.10.1";var Bx=new de,to=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=Ox);var Jh=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...Hh,...t},Dx(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,s){let r=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=t,f=t+e;u<f;u++){this.writePrimitiveBounds(u,to,0);let[d,p,_,g,m,y]=to;d<r&&(r=d),g>l&&(l=g),p<a&&(a=p),m>c&&(c=m),_<o&&(o=_),y>h&&(h=y)}return n[s+0]=r,n[s+1]=a,n[s+2]=o,n[s+3]=l,n[s+4]=c,n[s+5]=h,n}computePrimitiveBounds(t,e,n){let s=n.offset||0;for(let r=t,a=t+e;r<a;r++){this.writePrimitiveBounds(r,to,0);let[o,l,c,h,u,f]=to,d=(o+h)/2,p=(l+u)/2,_=(c+f)/2,g=(h-o)/2,m=(u-l)/2,y=(f-c)/2,M=(r-s)*6;n[M+0]=d,n[M+1]=g+(Math.abs(d)+g)*qa,n[M+2]=p,n[M+3]=m+(Math.abs(p)+m)*qa,n[M+4]=_,n[M+5]=y+(Math.abs(_)+y)*qa}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){let n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,s=e.length;n<s;n++)e[n]+=t}else{let n=this._roots;for(let s=0;s<n.length;s++){let r=n[s],a=new Uint32Array(r),o=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let h=8*c,u=2*h;ge(u,o)&&(a[h+6]+=t)}}}}traverse(t,e=0){Zh.setBVH(this,e),Zh.traverse(t),Zh.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let s=t[e],r=new Uint32Array(s),a=new Uint16Array(s),o=new Float32Array(s),l=s.byteLength/32;for(let c=l-1;c>=0;c--){let h=c*8,u=h*2;if(ge(u,a)){let d=Pe(h,r),p=Ue(u,a);this.writePrimitiveRangeBounds(d,p,to,0),o.set(to,h)}else{let d=we(h),p=Te(h,r);for(let _=0;_<3;_++){let g=o[d+_],m=o[d+_+3],y=o[p+_],M=o[p+_+3];o[h+_]=g<y?g:y,o[h+_+3]=m>M?m:M}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{ke(0,new Float32Array(n),Bx),t.union(Bx)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:a,iterate:o}=t;if(s&&r){let u=s;s=(f,d,p,_,g)=>u(f,d,p,_,g)?!0:o(f,d,this,r,p,_,a)}else s||(r?s=(u,f,d,p)=>o(u,f,this,r,d,p,a):s=(u,f,d)=>d);let l=!1,c=0,h=this._roots;for(let u=0,f=h.length;u<f;u++){let d=h[u];if(l=Ux(this,u,n,s,e,c),l)break;c+=d.byteLength/32}return l}bvhcast(t,e,n){let{intersectsRanges:s}=n;return Fx(this,t,e,s)}};function zx(){return typeof SharedArrayBuffer<"u"}function tm(i){return i.index?i.index.count:i.attributes.position.count}function nr(i){return tm(i)/3}function MT(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function kx(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=MT(e,n);i.setIndex(new De(s,1));for(let r=0;r<e;r++)s[r]=r}}function ST(i,t,e){let n=tm(i)/e,s=t||i.drawRange,r=s.start/e,a=(s.start+s.count)/e,o=Math.max(0,r),l=Math.min(n,a)-o;return{offset:Math.floor(o),count:Math.floor(l)}}function bT(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function em(i,t,e){let n=ST(i,t,e),s=bT(i,e);if(!s.length)return[n];let r=[],a=n.offset,o=n.offset+n.count,l=tm(i)/e,c=[];for(let f of s){let{offset:d,count:p}=f,_=d,g=isFinite(p)?p:l-d,m=d+g;_<o&&m>a&&(c.push({pos:Math.max(a,_),isStart:!0}),c.push({pos:Math.min(o,m),isStart:!1}))}c.sort((f,d)=>f.pos!==d.pos?f.pos-d.pos:f.type==="end"?-1:1);let h=0,u=null;for(let f of c){let d=f.pos;h!==0&&d!==u&&r.push({offset:u,count:d-u}),h+=f.isStart?1:-1,u=d}return r}function wT(i,t){let e=i[i.length-1],n=e.offset+e.count>2**16,s=i.reduce((c,h)=>c+h.count,0),r=n?4:2,a=t?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),o=n?new Uint32Array(a):new Uint16Array(a),l=0;for(let c=0;c<i.length;c++){let{offset:h,count:u}=i[c];for(let f=0;f<u;f++)o[l+f]=h+f;l+=u}return o}var Kh=class extends Jh{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!zx())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...Hh,...e},e[Dl]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let s=em(e,t.range,n),r=wT(s,t.useSharedArrayBuffer);this._indirectBuffer=r}else kx(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new de))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:em(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var gi=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,a=t.length;r<a;r++){let l=t[r][e];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,a=e.length;r<a;r++){let o=e[r],l=t.dot(o);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};gi.prototype.setFromBox=(function(){let i=new U;return function(e,n){let s=n.min,r=n.max,a=1/0,o=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*h+r.z*(1-h);let u=e.dot(i);a=Math.min(u,a),o=Math.max(u,o)}this.min=a,this.max=o}})();var TT=(function(){let i=new U,t=new U,e=new U;return function(s,r,a){let o=s.start,l=i,c=r.start,h=t;e.subVectors(o,c),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let u=e.dot(h),f=h.dot(l),d=h.dot(h),p=e.dot(l),g=l.dot(l)*d-f*f,m,y;g!==0?m=(u*f-p*d)/g:m=0,y=(u+m*f)/d,a.x=m,a.y=y}})(),Ol=(function(){let i=new dt,t=new U,e=new U;return function(s,r,a,o){TT(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,a),r.at(c,o);return}else if(l>=0&&l<=1){c<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else if(c>=0&&c<=1){l<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else{let h;l<0?h=s.start:h=s.end;let u;c<0?u=r.start:u=r.end;let f=t,d=e;if(s.closestPointToPoint(u,!0,t),r.closestPointToPoint(h,!0,e),f.distanceToSquared(u)<=d.distanceToSquared(h)){a.copy(f),o.copy(u);return}else{a.copy(h),o.copy(d);return}}}})(),Vx=(function(){let i=new U,t=new U,e=new fn,n=new vn;return function(r,a){let{radius:o,center:l}=r,{a:c,b:h,c:u}=a;if(n.start=c,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=o||(n.start=c,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=o)||(n.start=h,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=o))return!0;let _=a.getPlane(e);if(Math.abs(_.distanceToPoint(l))<=o){let m=_.projectPoint(l,t);if(a.containsPoint(m))return!0}return!1}})();var AT=["x","y","z"],Ps=1e-15,Hx=Ps*Ps;function Ai(i){return Math.abs(i)<Ps}var Tn=class extends jn{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new U),this.satBounds=new Array(4).fill().map(()=>new gi),this.points=[this.a,this.b,this.c],this.plane=new fn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new vn,this.needsUpdate=!0}intersectsSphere(t){return Vx(t,this)}update(){let t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,a=this.satBounds,o=r[0],l=a[0];this.getNormal(o),l.setFromPoints(o,s);let c=r[1],h=a[1];c.subVectors(t,e),h.setFromPoints(c,s);let u=r[2],f=a[2];u.subVectors(e,n),f.setFromPoints(u,s);let d=r[3],p=a[3];d.subVectors(n,t),p.setFromPoints(d,s);let _=c.length(),g=u.length(),m=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,_<Ps?g<Ps||m<Ps?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):g<Ps?m<Ps?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):m<Ps&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(o,t),this.needsUpdate=!1}};Tn.prototype.closestPointToSegment=(function(){let i=new U,t=new U,e=new vn;return function(s,r=null,a=null){this.needsUpdate&&this.update();let{start:o,end:l}=s,c=this.points,h,u=1/0,f=this.plane.distanceToPoint(o),d=this.plane.distanceToPoint(l);if(f*d<0&&this.plane.intersectLine(s,i)!==null&&this.containsPoint(i))return r&&r.copy(i),a&&a.copy(i),0;for(let p=0;p<3;p++){let _=(p+1)%3;e.start.copy(c[p]),e.end.copy(c[_]),Ol(e,s,i,t),h=i.distanceToSquared(t),h<u&&(u=h,r&&r.copy(i),a&&a.copy(t))}return this.closestPointToPoint(o,i),h=o.distanceToSquared(i),h<u&&(u=h,r&&r.copy(i),a&&a.copy(o)),this.closestPointToPoint(l,i),h=l.distanceToSquared(i),h<u&&(u=h,r&&r.copy(i),a&&a.copy(l)),Math.sqrt(u)}})();Tn.prototype.intersectsTriangle=(function(){let i=new Tn,t=new gi,e=new gi,n=new U,s=new U,r=new U,a=new U,o=new vn,l=new vn,c=new U,h=new dt,u=new dt;function f(M,v,b,w){let x=n;!M.isDegenerateIntoPoint&&!M.isDegenerateIntoSegment?x.copy(M.plane.normal):x.copy(v.plane.normal);let S=M.satBounds,A=M.satAxes;for(let I=1;I<4;I++){let P=S[I],N=A[I];if(t.setFromPoints(N,v.points),P.isSeparated(t)||(a.copy(x).cross(N),t.setFromPoints(a,M.points),e.setFromPoints(a,v.points),t.isSeparated(e)))return!1}let T=v.satBounds,E=v.satAxes;for(let I=1;I<4;I++){let P=T[I],N=E[I];if(t.setFromPoints(N,M.points),P.isSeparated(t)||(a.crossVectors(x,N),t.setFromPoints(a,M.points),e.setFromPoints(a,v.points),t.isSeparated(e)))return!1}return b&&(w||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),b.start.set(0,0,0),b.end.set(0,0,0)),!0}function d(M,v,b,w,x,S,A,T,E,I,P){let N=A/(A-T);I.x=w+(x-w)*N,P.start.subVectors(v,M).multiplyScalar(N).add(M),N=A/(A-E),I.y=w+(S-w)*N,P.end.subVectors(b,M).multiplyScalar(N).add(M)}function p(M,v,b,w,x,S,A,T,E,I,P){if(x>0)d(M.c,M.a,M.b,w,v,b,E,A,T,I,P);else if(S>0)d(M.b,M.a,M.c,b,v,w,T,A,E,I,P);else if(T*E>0||A!=0)d(M.a,M.b,M.c,v,b,w,A,T,E,I,P);else if(T!=0)d(M.b,M.a,M.c,b,v,w,T,A,E,I,P);else if(E!=0)d(M.c,M.a,M.b,w,v,b,E,A,T,I,P);else return!0;return!1}function _(M,v,b,w){let x=v.degenerateSegment,S=M.plane.distanceToPoint(x.start),A=M.plane.distanceToPoint(x.end);return Ai(S)?Ai(A)?f(M,v,b,w):(b&&(b.start.copy(x.start),b.end.copy(x.start)),M.containsPoint(x.start)):Ai(A)?(b&&(b.start.copy(x.end),b.end.copy(x.end)),M.containsPoint(x.end)):M.plane.intersectLine(x,n)!=null?(b&&(b.start.copy(n),b.end.copy(n)),M.containsPoint(n)):!1}function g(M,v,b){let w=v.a;return Ai(M.plane.distanceToPoint(w))&&M.containsPoint(w)?(b&&(b.start.copy(w),b.end.copy(w)),!0):!1}function m(M,v,b){let w=M.degenerateSegment,x=v.a;return w.closestPointToPoint(x,!0,n),x.distanceToSquared(n)<Hx?(b&&(b.start.copy(x),b.end.copy(x)),!0):!1}function y(M,v,b,w){if(M.isDegenerateIntoSegment)if(v.isDegenerateIntoSegment){let x=M.degenerateSegment,S=v.degenerateSegment,A=s,T=r;x.delta(A),S.delta(T);let E=n.subVectors(S.start,x.start),I=A.x*T.y-A.y*T.x;if(Ai(I))return!1;let P=(E.x*T.y-E.y*T.x)/I,N=-(A.x*E.y-A.y*E.x)/I;if(P<0||P>1||N<0||N>1)return!1;let F=x.start.z+A.z*P,H=S.start.z+T.z*N;return Ai(F-H)?(b&&(b.start.copy(x.start).addScaledVector(A,P),b.end.copy(x.start).addScaledVector(A,P)),!0):!1}else return v.isDegenerateIntoPoint?m(M,v,b):_(v,M,b,w);else{if(M.isDegenerateIntoPoint)return v.isDegenerateIntoPoint?v.a.distanceToSquared(M.a)<Hx?(b&&(b.start.copy(M.a),b.end.copy(M.a)),!0):!1:v.isDegenerateIntoSegment?m(v,M,b):g(v,M,b);if(v.isDegenerateIntoPoint)return g(M,v,b);if(v.isDegenerateIntoSegment)return _(M,v,b,w)}}return function(v,b=null,w=!1){this.needsUpdate&&this.update(),v.isExtendedTriangle?v.needsUpdate&&v.update():(i.copy(v),i.update(),v=i);let x=y(this,v,b,w);if(x!==void 0)return x;let S=this.plane,A=v.plane,T=A.distanceToPoint(this.a),E=A.distanceToPoint(this.b),I=A.distanceToPoint(this.c);Ai(T)&&(T=0),Ai(E)&&(E=0),Ai(I)&&(I=0);let P=T*E,N=T*I;if(P>0&&N>0)return!1;let F=S.distanceToPoint(v.a),H=S.distanceToPoint(v.b),G=S.distanceToPoint(v.c);Ai(F)&&(F=0),Ai(H)&&(H=0),Ai(G)&&(G=0);let K=F*H,X=F*G;if(K>0&&X>0)return!1;s.copy(S.normal),r.copy(A.normal);let rt=s.cross(r),mt=0,At=Math.abs(rt.x),Ft=Math.abs(rt.y);Ft>At&&(At=Ft,mt=1),Math.abs(rt.z)>At&&(mt=2);let _t=AT[mt],It=this.a[_t],Ut=this.b[_t],St=this.c[_t],Ht=v.a[_t],fe=v.b[_t],kt=v.c[_t];if(p(this,It,Ut,St,P,N,T,E,I,h,o))return f(this,v,b,w);if(p(v,Ht,fe,kt,K,X,F,H,G,u,l))return f(this,v,b,w);if(h.y<h.x){let ie=h.y;h.y=h.x,h.x=ie,c.copy(o.start),o.start.copy(o.end),o.end.copy(c)}if(u.y<u.x){let ie=u.y;u.y=u.x,u.x=ie,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<u.x||u.y<h.x?!1:(b&&(u.x>h.x?b.start.copy(l.start):b.start.copy(o.start),u.y<h.y?b.end.copy(l.end):b.end.copy(o.end)),!0)}})();Tn.prototype.distanceToPoint=(function(){let i=new U;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Tn.prototype.distanceToTriangle=(function(){let i=new U,t=new U,e=["a","b","c"],n=new vn,s=new vn;return function(a,o=null,l=null){let c=o||l?n:null;if(this.intersectsTriangle(a,c,!0))return(o||l)&&(o&&c.getCenter(o),l&&c.getCenter(l)),0;let h=1/0;for(let u=0;u<3;u++){let f,d=e[u],p=a[d];this.closestPointToPoint(p,i),f=p.distanceToSquared(i),f<h&&(h=f,o&&o.copy(i),l&&l.copy(p));let _=this[d];a.closestPointToPoint(_,i),f=_.distanceToSquared(i),f<h&&(h=f,o&&o.copy(_),l&&l.copy(i))}for(let u=0;u<3;u++){let f=e[u],d=e[(u+1)%3];n.set(this[f],this[d]);for(let p=0;p<3;p++){let _=e[p],g=e[(p+1)%3];s.set(a[_],a[g]),Ol(n,s,i,t);let m=i.distanceToSquared(t);m<h&&(h=m,o&&o.copy(i),l&&l.copy(t))}}return Math.sqrt(h)}})();var Qe=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new U,this.max=new U,this.matrix=new Bt,this.invMatrix=new Bt,this.points=new Array(8).fill().map(()=>new U),this.satAxes=new Array(3).fill().map(()=>new U),this.satBounds=new Array(3).fill().map(()=>new gi),this.alignedSatBounds=new Array(3).fill().map(()=>new gi),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};Qe.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let f=1*c|2*h|4*u,d=s[f];d.x=c?n.x:e.x,d.y=h?n.y:e.y,d.z=u?n.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,a=this.satAxes,o=s[0];for(let c=0;c<3;c++){let h=a[c],u=r[c],f=1<<c,d=s[f];h.subVectors(o,d),u.setFromPoints(h,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Qe.prototype.intersectsBox=(function(){let i=new gi;return function(e){this.needsUpdate&&this.update();let n=e.min,s=e.max,r=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,o[0].isSeparated(i)||(i.min=n.y,i.max=s.y,o[1].isSeparated(i))||(i.min=n.z,i.max=s.z,o[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){let c=a[l],h=r[l];if(i.setFromBox(c,e),h.isSeparated(i))return!1}return!0}})();Qe.prototype.intersectsTriangle=(function(){let i=new Tn,t=new Array(3),e=new gi,n=new gi,s=new U;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(i.copy(a),i.update(),a=i);let o=this.satBounds,l=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let f=0;f<3;f++){let d=o[f],p=l[f];if(e.setFromPoints(p,t),d.isSeparated(e))return!1}let c=a.satBounds,h=a.satAxes,u=this.points;for(let f=0;f<3;f++){let d=c[f],p=h[f];if(e.setFromPoints(p,u),d.isSeparated(e))return!1}for(let f=0;f<3;f++){let d=l[f];for(let p=0;p<4;p++){let _=h[p];if(s.crossVectors(d,_),e.setFromPoints(s,t),n.setFromPoints(s,u),e.isSeparated(n))return!1}}return!0}})();Qe.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Qe.prototype.distanceToPoint=(function(){let i=new U;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Qe.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new vn),e=new Array(12).fill().map(()=>new vn),n=new U,s=new U;return function(a,o=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(l||c)&&(a.getCenter(s),this.closestPointToPoint(s,n),a.clampPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;let h=o*o,u=a.min,f=a.max,d=this.points,p=1/0;for(let g=0;g<8;g++){let m=d[g];s.copy(m).clamp(u,f);let y=m.distanceToSquared(s);if(y<p&&(p=y,l&&l.copy(m),c&&c.copy(s),y<h))return Math.sqrt(y)}let _=0;for(let g=0;g<3;g++)for(let m=0;m<=1;m++)for(let y=0;y<=1;y++){let M=(g+1)%3,v=(g+2)%3,b=m<<M|y<<v,w=1<<g|m<<M|y<<v,x=d[b],S=d[w];t[_].set(x,S);let T=i[g],E=i[M],I=i[v],P=e[_],N=P.start,F=P.end;N[T]=u[T],N[E]=m?u[E]:f[E],N[I]=y?u[I]:f[I],F[T]=f[T],F[E]=m?u[E]:f[E],F[I]=y?u[I]:f[I],_++}for(let g=0;g<=1;g++)for(let m=0;m<=1;m++)for(let y=0;y<=1;y++){s.x=g?f.x:u.x,s.y=m?f.y:u.y,s.z=y?f.z:u.z,this.closestPointToPoint(s,n);let M=s.distanceToSquared(n);if(M<p&&(p=M,l&&l.copy(n),c&&c.copy(s),M<h))return Math.sqrt(M)}for(let g=0;g<12;g++){let m=t[g];for(let y=0;y<12;y++){let M=e[y];Ol(m,M,n,s);let v=n.distanceToSquared(s);if(v<p&&(p=v,l&&l.copy(n),c&&c.copy(s),v<h))return Math.sqrt(v)}}return Math.sqrt(p)}})();var nm=class extends Qs{constructor(){super(()=>new Tn)}},$n=new nm;var Bl=new U,im=new U;function Gx(i,t,e={},n=0,s=1/0){let r=n*n,a=s*s,o=1/0,l=null;if(i.shapecast({boundsTraverseOrder:h=>(Bl.copy(t).clamp(h.min,h.max),Bl.distanceToSquared(t)),intersectsBounds:(h,u,f)=>f<o&&f<a,intersectsTriangle:(h,u)=>{h.closestPointToPoint(t,Bl);let f=t.distanceToSquared(Bl);return f<o&&(im.copy(Bl),o=f,l=u),f<r}}),o===1/0)return null;let c=Math.sqrt(o);return e.point?e.point.copy(im):e.point=im.clone(),e.distance=c,e.faceIndex=l,e}var jh=parseInt("188")>=169,ET=parseInt("188")<=161,Dr=new U,Ur=new U,Fr=new U,Qh=new dt,tf=new dt,ef=new dt,Wx=new U,Xx=new U,qx=new U,zl=new U;function CT(i,t,e,n,s,r,a,o){let l;if(r===Mn?l=i.intersectTriangle(n,e,t,!0,s):l=i.intersectTriangle(t,e,n,r!==ze,s),l===null)return null;let c=i.origin.distanceTo(s);return c<a||c>o?null:{distance:c,point:s.clone()}}function Yx(i,t,e,n,s,r,a,o,l,c,h){Dr.fromBufferAttribute(t,r),Ur.fromBufferAttribute(t,a),Fr.fromBufferAttribute(t,o);let u=CT(i,Dr,Ur,Fr,zl,l,c,h);if(u){if(n){Qh.fromBufferAttribute(n,r),tf.fromBufferAttribute(n,a),ef.fromBufferAttribute(n,o),u.uv=new dt;let d=jn.getInterpolation(zl,Dr,Ur,Fr,Qh,tf,ef,u.uv);jh||(u.uv=d)}if(s){Qh.fromBufferAttribute(s,r),tf.fromBufferAttribute(s,a),ef.fromBufferAttribute(s,o),u.uv1=new dt;let d=jn.getInterpolation(zl,Dr,Ur,Fr,Qh,tf,ef,u.uv1);jh||(u.uv1=d),ET&&(u.uv2=u.uv1)}if(e){Wx.fromBufferAttribute(e,r),Xx.fromBufferAttribute(e,a),qx.fromBufferAttribute(e,o),u.normal=new U;let d=jn.getInterpolation(zl,Dr,Ur,Fr,Wx,Xx,qx,u.normal);u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1),jh||(u.normal=d)}let f={a:r,b:a,c:o,normal:new U,materialIndex:0};if(jn.getNormal(Dr,Ur,Fr,f.normal),u.face=f,u.faceIndex=r,jh){let d=new U;jn.getBarycoord(zl,Dr,Ur,Fr,d),u.barycoord=d}}return u}function $x(i){return i&&i.isMaterial?i.side:i}function eo(i,t,e,n,s,r,a){let o=n*3,l=o+0,c=o+1,h=o+2,{index:u,groups:f}=i;i.index&&(l=u.getX(l),c=u.getX(c),h=u.getX(h));let{position:d,normal:p,uv:_,uv1:g}=i.attributes;if(Array.isArray(t)){let m=n*3;for(let y=0,M=f.length;y<M;y++){let{start:v,count:b,materialIndex:w}=f[y];if(m>=v&&m<v+b){let x=$x(t[w]),S=Yx(e,d,p,_,g,l,c,h,x,r,a);if(S)if(S.faceIndex=n,S.face.materialIndex=w,s)s.push(S);else return S}}}else{let m=$x(t),y=Yx(e,d,p,_,g,l,c,h,m,r,a);if(y)if(y.faceIndex=n,y.face.materialIndex=0,s)s.push(y);else return y}return null}function Ye(i,t,e,n){let s=i.a,r=i.b,a=i.c,o=t,l=t+1,c=t+2;e&&(o=e.getX(o),l=e.getX(l),c=e.getX(c)),s.x=n.getX(o),s.y=n.getY(o),s.z=n.getZ(o),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),a.x=n.getX(c),a.y=n.getY(c),a.z=n.getZ(c)}function Zx(i,t,e,n,s,r,a,o){let{geometry:l,_indirectBuffer:c}=i;for(let h=n,u=n+s;h<u;h++)eo(l,t,e,h,r,a,o)}function Jx(i,t,e,n,s,r,a){let{geometry:o,_indirectBuffer:l}=i,c=1/0,h=null;for(let u=n,f=n+s;u<f;u++){let d;d=eo(o,t,e,u,null,r,a),d&&d.distance<c&&(h=d,c=d.distance)}return h}function Kx(i,t,e,n,s,r,a){let{geometry:o}=e,{index:l}=o,c=o.attributes.position;for(let h=i,u=t+i;h<u;h++){let f;if(f=h,Ye(a,f*3,l,c),a.needsUpdate=!0,n(a,f,s,r))return!0}return!1}function jx(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,a,o,l,c=0,h=i._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],a=new Uint32Array(r),o=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(f,d,p=!1){let _=f*2;if(ge(_,o)){let g=Pe(f,a),m=Ue(_,o),y=1/0,M=1/0,v=1/0,b=-1/0,w=-1/0,x=-1/0;for(let S=3*g,A=3*(g+m);S<A;S++){let T=n[S],E=s.getX(T),I=s.getY(T),P=s.getZ(T);E<y&&(y=E),E>b&&(b=E),I<M&&(M=I),I>w&&(w=I),P<v&&(v=P),P>x&&(x=P)}return l[f+0]!==y||l[f+1]!==M||l[f+2]!==v||l[f+3]!==b||l[f+4]!==w||l[f+5]!==x?(l[f+0]=y,l[f+1]=M,l[f+2]=v,l[f+3]=b,l[f+4]=w,l[f+5]=x,!0):!1}else{let g=we(f),m=Te(f,a),y=p,M=!1,v=!1;if(t){if(!y){let T=g/8+d/32,E=m/8+d/32;M=t.has(T),v=t.has(E),y=!M&&!v}}else M=!0,v=!0;let b=y||M,w=y||v,x=!1;b&&(x=u(g,d,y));let S=!1;w&&(S=u(m,d,y));let A=x||S;if(A)for(let T=0;T<3;T++){let E=g+T,I=m+T,P=l[E],N=l[E+3],F=l[I],H=l[I+3];l[f+T]=P<F?P:F,l[f+T+3]=N>H?N:H}return A}}}function Un(i,t,e,n,s){let r,a,o,l,c,h,u=1/e.direction.x,f=1/e.direction.y,d=1/e.direction.z,p=e.origin.x,_=e.origin.y,g=e.origin.z,m=t[i],y=t[i+3],M=t[i+1],v=t[i+3+1],b=t[i+2],w=t[i+3+2];return u>=0?(r=(m-p)*u,a=(y-p)*u):(r=(y-p)*u,a=(m-p)*u),f>=0?(o=(M-_)*f,l=(v-_)*f):(o=(v-_)*f,l=(M-_)*f),r>l||o>a||((o>r||isNaN(r))&&(r=o),(l<a||isNaN(a))&&(a=l),d>=0?(c=(b-g)*d,h=(w-g)*d):(c=(w-g)*d,h=(b-g)*d),r>h||c>a)?!1:((c>r||r!==r)&&(r=c),(h<a||a!==a)&&(a=h),r<=s&&a>=n)}function Qx(i,t,e,n,s,r,a,o){let{geometry:l,_indirectBuffer:c}=i;for(let h=n,u=n+s;h<u;h++){let f=c?c[h]:h;eo(l,t,e,f,r,a,o)}}function ty(i,t,e,n,s,r,a){let{geometry:o,_indirectBuffer:l}=i,c=1/0,h=null;for(let u=n,f=n+s;u<f;u++){let d;d=eo(o,t,e,l?l[u]:u,null,r,a),d&&d.distance<c&&(h=d,c=d.distance)}return h}function ey(i,t,e,n,s,r,a){let{geometry:o}=e,{index:l}=o,c=o.attributes.position;for(let h=i,u=t+i;h<u;h++){let f;if(f=e.resolveTriangleIndex(h),Ye(a,f*3,l,c),a.needsUpdate=!0,n(a,f,s,r))return!0}return!1}function ny(i,t,e,n,s,r,a){ue.setBuffer(i._roots[t]),Un(0,ue.float32Array,n,r,a)&&sm(0,i,e,n,s,r,a),ue.clearBuffer()}function sm(i,t,e,n,s,r,a){let{float32Array:o,uint16Array:l,uint32Array:c}=ue,h=i*2;if(ge(h,l)){let f=Pe(i,c),d=Ue(h,l);Zx(t,e,n,f,d,s,r,a)}else{let f=we(i);Un(f,o,n,r,a)&&sm(f,t,e,n,s,r,a);let d=Te(i,c);Un(d,o,n,r,a)&&sm(d,t,e,n,s,r,a)}}var RT=["x","y","z"];function iy(i,t,e,n,s,r){ue.setBuffer(i._roots[t]);let a=null;return Un(0,ue.float32Array,n,s,r)&&(a=rm(0,i,e,n,s,r)),ue.clearBuffer(),a}function rm(i,t,e,n,s,r){let{float32Array:a,uint16Array:o,uint32Array:l}=ue,c=i*2;if(ge(c,o)){let u=Pe(i,l),f=Ue(c,o);return Jx(t,e,n,u,f,s,r)}else{let u=Ya(i,l),f=RT[u],p=n.direction[f]>=0,_,g;p?(_=we(i),g=Te(i,l)):(_=Te(i,l),g=we(i));let y=Un(_,a,n,s,r)?rm(_,t,e,n,s,r):null;if(y){let b=y.point[f];if(p?b<=a[g+u]:b>=a[g+u+3])return y}let v=Un(g,a,n,s,r)?rm(g,t,e,n,s,r):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}var nf=new de,no=new Tn,io=new Tn,kl=new Bt,sy=new Qe,sf=new Qe;function ry(i,t,e,n){ue.setBuffer(i._roots[t]);let s=am(0,i,e,n);return ue.clearBuffer(),s}function am(i,t,e,n,s=null){let{float32Array:r,uint16Array:a,uint32Array:o}=ue,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),sy.set(e.boundingBox.min,e.boundingBox.max,n),s=sy),ge(l,a)){let h=t.geometry,u=h.index,f=h.attributes.position,d=e.index,p=e.attributes.position,_=Pe(i,o),g=Ue(l,a);if(kl.copy(n).invert(),e.boundsTree)return ke(i,r,sf),sf.matrix.copy(kl),sf.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>sf.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let M=_*3,v=(g+_)*3;M<v;M+=3)if(Ye(io,M,u,f),io.needsUpdate=!0,y.intersectsTriangle(io))return!0;return!1}});{let m=nr(e);for(let y=_*3,M=(g+_)*3;y<M;y+=3){Ye(no,y,u,f),no.a.applyMatrix4(kl),no.b.applyMatrix4(kl),no.c.applyMatrix4(kl),no.needsUpdate=!0;for(let v=0,b=m*3;v<b;v+=3)if(Ye(io,v,d,p),io.needsUpdate=!0,no.intersectsTriangle(io))return!0}}}else{let h=we(i),u=Te(i,o);return ke(h,r,nf),!!(s.intersectsBox(nf)&&am(h,t,e,n,s)||(ke(u,r,nf),s.intersectsBox(nf)&&am(u,t,e,n,s)))}}var rf=new Bt,om=new Qe,Vl=new Qe,PT=new U,IT=new U,LT=new U,NT=new U;function ay(i,t,e,n={},s={},r=0,a=1/0){t.boundingBox||t.computeBoundingBox(),om.set(t.boundingBox.min,t.boundingBox.max,e),om.needsUpdate=!0;let o=i.geometry,l=o.attributes.position,c=o.index,h=t.attributes.position,u=t.index,f=$n.getPrimitive(),d=$n.getPrimitive(),p=PT,_=IT,g=null,m=null;s&&(g=LT,m=NT);let y=1/0,M=null,v=null;return rf.copy(e).invert(),Vl.matrix.copy(rf),i.shapecast({boundsTraverseOrder:b=>om.distanceToBox(b),intersectsBounds:(b,w,x)=>x<y&&x<a?(w&&(Vl.min.copy(b.min),Vl.max.copy(b.max),Vl.needsUpdate=!0),!0):!1,intersectsRange:(b,w)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:S=>Vl.distanceToBox(S),intersectsBounds:(S,A,T)=>T<y&&T<a,intersectsRange:(S,A)=>{for(let T=S,E=S+A;T<E;T++){Ye(d,3*T,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let I=b,P=b+w;I<P;I++){Ye(f,3*I,c,l),f.needsUpdate=!0;let N=f.distanceToTriangle(d,p,g);if(N<y&&(_.copy(p),m&&m.copy(g),y=N,M=I,v=T),N<r)return!0}}}});{let x=nr(t);for(let S=0,A=x;S<A;S++){Ye(d,3*S,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let T=b,E=b+w;T<E;T++){Ye(f,3*T,c,l),f.needsUpdate=!0;let I=f.distanceToTriangle(d,p,g);if(I<y&&(_.copy(p),m&&m.copy(g),y=I,M=T,v=S),I<r)return!0}}}}}),$n.releasePrimitive(f),$n.releasePrimitive(d),y===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=y,n.faceIndex=M,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(rf),_.applyMatrix4(rf),s.distance=_.sub(s.point).length(),s.faceIndex=v),n)}function oy(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,a,o,l,c=0,h=i._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],a=new Uint32Array(r),o=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(f,d,p=!1){let _=f*2;if(ge(_,o)){let g=Pe(f,a),m=Ue(_,o),y=1/0,M=1/0,v=1/0,b=-1/0,w=-1/0,x=-1/0;for(let S=g,A=g+m;S<A;S++){let T=3*i.resolveTriangleIndex(S);for(let E=0;E<3;E++){let I=T+E;I=n?n[I]:I;let P=s.getX(I),N=s.getY(I),F=s.getZ(I);P<y&&(y=P),P>b&&(b=P),N<M&&(M=N),N>w&&(w=N),F<v&&(v=F),F>x&&(x=F)}}return l[f+0]!==y||l[f+1]!==M||l[f+2]!==v||l[f+3]!==b||l[f+4]!==w||l[f+5]!==x?(l[f+0]=y,l[f+1]=M,l[f+2]=v,l[f+3]=b,l[f+4]=w,l[f+5]=x,!0):!1}else{let g=we(f),m=Te(f,a),y=p,M=!1,v=!1;if(t){if(!y){let T=g/8+d/32,E=m/8+d/32;M=t.has(T),v=t.has(E),y=!M&&!v}}else M=!0,v=!0;let b=y||M,w=y||v,x=!1;b&&(x=u(g,d,y));let S=!1;w&&(S=u(m,d,y));let A=x||S;if(A)for(let T=0;T<3;T++){let E=g+T,I=m+T,P=l[E],N=l[E+3],F=l[I],H=l[I+3];l[f+T]=P<F?P:F,l[f+T+3]=N>H?N:H}return A}}}function ly(i,t,e,n,s,r,a){ue.setBuffer(i._roots[t]),Un(0,ue.float32Array,n,r,a)&&lm(0,i,e,n,s,r,a),ue.clearBuffer()}function lm(i,t,e,n,s,r,a){let{float32Array:o,uint16Array:l,uint32Array:c}=ue,h=i*2;if(ge(h,l)){let f=Pe(i,c),d=Ue(h,l);Qx(t,e,n,f,d,s,r,a)}else{let f=we(i);Un(f,o,n,r,a)&&lm(f,t,e,n,s,r,a);let d=Te(i,c);Un(d,o,n,r,a)&&lm(d,t,e,n,s,r,a)}}var DT=["x","y","z"];function cy(i,t,e,n,s,r){ue.setBuffer(i._roots[t]);let a=null;return Un(0,ue.float32Array,n,s,r)&&(a=cm(0,i,e,n,s,r)),ue.clearBuffer(),a}function cm(i,t,e,n,s,r){let{float32Array:a,uint16Array:o,uint32Array:l}=ue,c=i*2;if(ge(c,o)){let u=Pe(i,l),f=Ue(c,o);return ty(t,e,n,u,f,s,r)}else{let u=Ya(i,l),f=DT[u],p=n.direction[f]>=0,_,g;p?(_=we(i),g=Te(i,l)):(_=Te(i,l),g=we(i));let y=Un(_,a,n,s,r)?cm(_,t,e,n,s,r):null;if(y){let b=y.point[f];if(p?b<=a[g+u]:b>=a[g+u+3])return y}let v=Un(g,a,n,s,r)?cm(g,t,e,n,s,r):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}var af=new de,so=new Tn,ro=new Tn,Hl=new Bt,uy=new Qe,of=new Qe;function hy(i,t,e,n){ue.setBuffer(i._roots[t]);let s=um(0,i,e,n);return ue.clearBuffer(),s}function um(i,t,e,n,s=null){let{float32Array:r,uint16Array:a,uint32Array:o}=ue,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),uy.set(e.boundingBox.min,e.boundingBox.max,n),s=uy),ge(l,a)){let h=t.geometry,u=h.index,f=h.attributes.position,d=e.index,p=e.attributes.position,_=Pe(i,o),g=Ue(l,a);if(Hl.copy(n).invert(),e.boundsTree)return ke(i,r,of),of.matrix.copy(Hl),of.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>of.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let M=_,v=g+_;M<v;M++)if(Ye(ro,3*t.resolveTriangleIndex(M),u,f),ro.needsUpdate=!0,y.intersectsTriangle(ro))return!0;return!1}});{let m=nr(e);for(let y=_,M=g+_;y<M;y++){let v=t.resolveTriangleIndex(y);Ye(so,3*v,u,f),so.a.applyMatrix4(Hl),so.b.applyMatrix4(Hl),so.c.applyMatrix4(Hl),so.needsUpdate=!0;for(let b=0,w=m*3;b<w;b+=3)if(Ye(ro,b,d,p),ro.needsUpdate=!0,so.intersectsTriangle(ro))return!0}}}else{let h=we(i),u=Te(i,o);return ke(h,r,af),!!(s.intersectsBox(af)&&um(h,t,e,n,s)||(ke(u,r,af),s.intersectsBox(af)&&um(u,t,e,n,s)))}}var lf=new Bt,hm=new Qe,Gl=new Qe,UT=new U,FT=new U,OT=new U,BT=new U;function fy(i,t,e,n={},s={},r=0,a=1/0){t.boundingBox||t.computeBoundingBox(),hm.set(t.boundingBox.min,t.boundingBox.max,e),hm.needsUpdate=!0;let o=i.geometry,l=o.attributes.position,c=o.index,h=t.attributes.position,u=t.index,f=$n.getPrimitive(),d=$n.getPrimitive(),p=UT,_=FT,g=null,m=null;s&&(g=OT,m=BT);let y=1/0,M=null,v=null;return lf.copy(e).invert(),Gl.matrix.copy(lf),i.shapecast({boundsTraverseOrder:b=>hm.distanceToBox(b),intersectsBounds:(b,w,x)=>x<y&&x<a?(w&&(Gl.min.copy(b.min),Gl.max.copy(b.max),Gl.needsUpdate=!0),!0):!1,intersectsRange:(b,w)=>{if(t.boundsTree){let x=t.boundsTree;return x.shapecast({boundsTraverseOrder:S=>Gl.distanceToBox(S),intersectsBounds:(S,A,T)=>T<y&&T<a,intersectsRange:(S,A)=>{for(let T=S,E=S+A;T<E;T++){let I=x.resolveTriangleIndex(T);Ye(d,3*I,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let P=b,N=b+w;P<N;P++){let F=i.resolveTriangleIndex(P);Ye(f,3*F,c,l),f.needsUpdate=!0;let H=f.distanceToTriangle(d,p,g);if(H<y&&(_.copy(p),m&&m.copy(g),y=H,M=P,v=T),H<r)return!0}}}})}else{let x=nr(t);for(let S=0,A=x;S<A;S++){Ye(d,3*S,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let T=b,E=b+w;T<E;T++){let I=i.resolveTriangleIndex(T);Ye(f,3*I,c,l),f.needsUpdate=!0;let P=f.distanceToTriangle(d,p,g);if(P<y&&(_.copy(p),m&&m.copy(g),y=P,M=T,v=S),P<r)return!0}}}}}),$n.releasePrimitive(f),$n.releasePrimitive(d),y===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=y,n.faceIndex=M,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(lf),_.applyMatrix4(lf),s.distance=_.sub(s.point).length(),s.faceIndex=v),n)}function fm(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}var cf=new Qe,uf=new bs,dy=new U,py=new Bt,my=new U,dm=["getX","getY","getZ"],hf=class i extends Kh{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,s=t._roots,r=t._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(o.roots=s.map(l=>l.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=r?r.slice():null):(o.roots=s,o.index=a?a.array:null,o.indirectBuffer=r),o}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:a}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let o=new i(e,{...n,[Dl]:!0});if(o._roots=r,o._indirectBuffer=a||null,n.setIndex){let c=e.getIndex();if(c===null){let h=new De(t.index,1,!1);e.setIndex(h)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return o;function l(c){for(let h=0;h<c.length;h++){let u=c[h],f=new Uint32Array(u),d=new Uint16Array(u);for(let p=0,_=u.byteLength/32;p<_;p++){let g=8*p,m=2*g;ge(m,d)||(f[g+6]=f[g+6]/8-p)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let s=this.geometry,r=this._indirectBuffer,a=s.attributes.position,o=s.index?s.index.array:null,c=(r?r[t]:t)*3,h=c+0,u=c+1,f=c+2;o&&(h=o[h],u=o[u],f=o[f]);for(let d=0;d<3;d++){let p=a[dm[d]](h),_=a[dm[d]](u),g=a[dm[d]](f),m=p;_<m&&(m=_),g<m&&(m=g);let y=p;_>y&&(y=_),g>y&&(y=g),e[n+d]=m,e[n+d+3]=y}return e}computePrimitiveBounds(t,e,n){let s=this.geometry,r=this._indirectBuffer,a=s.attributes.position,o=s.index?s.index.array:null,l=a.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=a.array,h=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let f=["getX","getY","getZ"],d=n.offset;for(let p=t,_=t+e;p<_;p++){let m=(r?r[p]:p)*3,y=(p-d)*6,M=m+0,v=m+1,b=m+2;o&&(M=o[M],v=o[v],b=o[b]),l||(M=M*u+h,v=v*u+h,b=b*u+h);for(let w=0;w<3;w++){let x,S,A;l?(x=a[f[w]](M),S=a[f[w]](v),A=a[f[w]](b)):(x=c[M+w],S=c[v+w],A=c[b+w]);let T=x;S<T&&(T=S),A<T&&(T=A);let E=x;S>E&&(E=S),A>E&&(E=A);let I=(E-T)/2,P=w*2;n[y+P+0]=T+I,n[y+P+1]=I+(Math.abs(T)+I)*qa}}return n}raycastObject3D(t,e,n=[]){let{material:s}=t;if(s===void 0)return;py.copy(t.matrixWorld).invert(),uf.copy(e.ray).applyMatrix4(py),my.setFromMatrixScale(t.matrixWorld),dy.copy(uf.direction).multiply(my);let r=dy.length(),a=e.near/r,o=e.far/r;if(e.firstHitOnly===!0){let l=this.raycastFirst(uf,s,a,o);l=fm(l,t,e),l&&n.push(l)}else{let l=this.raycast(uf,s,a,o);for(let c=0,h=l.length;c<h;c++){let u=fm(l[c],t,e);u&&n.push(u)}}return n}refit(t=null){return(this.indirect?oy:jx)(this,t)}raycast(t,e=Fi,n=0,s=1/0){let r=this._roots,a=[],o=this.indirect?ly:ny;for(let l=0,c=r.length;l<c;l++)o(this,l,e,t,a,n,s);return a}raycastFirst(t,e=Fi,n=0,s=1/0){let r=this._roots,a=null,o=this.indirect?cy:iy;for(let l=0,c=r.length;l<c;l++){let h=o(this,l,e,t,n,s);h!=null&&(a==null||h.distance<a.distance)&&(a=h)}return a}intersectsGeometry(t,e){let n=!1,s=this._roots,r=this.indirect?hy:ry;for(let a=0,o=s.length;a<o&&(n=r(this,a,t,e),!n);a++);return n}shapecast(t){let e=$n.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?ey:Kx});return $n.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n,a=$n.getPrimitive(),o=this.geometry.index,l=this.geometry.attributes.position,c=$n.getPrimitive(),h=t.geometry.index,u=t.geometry.attributes.position;if(r){if(!(t instanceof i))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let f=(d,p,_,g,m,y,M,v)=>{for(let b=_,w=_+g;b<w;b++){let x=t.resolveTriangleIndex(b);Ye(c,x*3,h,u),c.a.applyMatrix4(e),c.b.applyMatrix4(e),c.c.applyMatrix4(e),c.needsUpdate=!0;for(let S=d,A=d+p;S<A;S++){let T=this.resolveTriangleIndex(S);if(Ye(a,T*3,o,l),a.needsUpdate=!0,r(a,c,T,x,m,y,M,v))return!0}}return!1};if(s){let d=s;s=function(p,_,g,m,y,M,v,b){return d(p,_,g,m,y,M,v,b)?!0:f(p,_,g,m,y,M,v,b)}}else s=f}return super.bvhcast(t,e,{intersectsRanges:s})}intersectsBox(t,e){return cf.set(t.min,t.max,e),cf.needsUpdate=!0,this.shapecast({intersectsBounds:n=>cf.intersectsBox(n),intersectsTriangle:n=>cf.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,a=1/0){return(this.indirect?fy:ay)(this,t,e,n,s,r,a)}closestPointToPoint(t,e={},n=0,s=1/0){return Gx(this,t,e,n,s)}};var uI=parseInt("188")>=166,ao={Mesh:te.prototype.raycast,Line:Ws.prototype.raycast,LineSegments:Ca.prototype.raycast,LineLoop:Ra.prototype.raycast,Points:Pa.prototype.raycast,BatchedMesh:Zo.prototype.raycast},An=new te,ff=[];function gy(i,t){if(this.isBatchedMesh)zT.call(this,i,t);else{let{geometry:e}=this;if(e.boundsTree)e.boundsTree.raycastObject3D(this,i,t);else{let n;if(this instanceof te)n=ao.Mesh;else if(this instanceof Ca)n=ao.LineSegments;else if(this instanceof Ra)n=ao.LineLoop;else if(this instanceof Ws)n=ao.Line;else if(this instanceof Pa)n=ao.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,i,t)}}}function zT(i,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,r=this.matrixWorld;An.material=this.material,An.geometry=this.geometry;let a=An.geometry.boundsTree,o=An.geometry.drawRange;An.geometry.boundingSphere===null&&(An.geometry.boundingSphere=new cn);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let h=n[l].geometryIndex;if(An.geometry.boundsTree=e[h],this.getMatrixAt(l,An.matrixWorld).premultiply(r),!An.geometry.boundsTree){this.getBoundingBoxAt(h,An.geometry.boundingBox),this.getBoundingSphereAt(h,An.geometry.boundingSphere);let u=s[h];An.geometry.setDrawRange(u.start,u.count)}An.raycast(i,ff);for(let u=0,f=ff.length;u<f;u++){let d=ff[u];d.object=this,d.batchId=l,t.push(d)}ff.length=0}An.geometry.boundsTree=a,An.geometry.drawRange=o,An.material=null,An.geometry=null}else ao.BatchedMesh.call(this,i,t)}var kT={area:0,text:1,arrow:2,scatter:3,pin:4},xy=i=>i.stand?4:i.kind==="shape"?0:kT[i.kind];function df(i){let t=i.filter(e=>Number.isFinite(e.z)).sort((e,n)=>e.z-n.z);for(let e of i)if(!Number.isFinite(e.z)){let n=t.length;for(;n&&xy(t[n-1])>xy(e);)n--;t.splice(n,0,e)}return t.forEach((e,n)=>{e.z=n}),t}function yy(i,t,e,n){let s=df(i),r=s.indexOf(t),a=s.length-1;if(e==="front")return r<a?a:null;if(e==="back")return r>0?0:null;let o=e==="up"?1:-1;for(let l=r+o;l>=0&&l<=a;l+=o)if(n(t,s[l]))return l;return null}function _y(i,t,e){let n=df(i);n.splice(n.indexOf(t),1),n.splice(e,0,t),n.forEach((s,r)=>{s.z=r})}var Wl=i=>i.alias?"":i.key,mf=i=>{let t={};for(let e in i||{})t[e]=new Set(i[e]);return t};function zi(i){if(i.lines)return i.lines;let t=0;for(let s of i.parts)s.e0=t,t+=s.edges.length/6;let e=new Float32Array(t*6),n=new Uint32Array(t);return i.parts.forEach((s,r)=>{let a=s.edges.length;for(let o=0;o<a;o++)e[s.e0*6+o]=s.edges[o];n.fill(r,s.e0,s.e0+a/6)}),i.lines={n:t,pos:e,part:n,id:s=>{let r=i.parts[n[s]];return r.edgeIds[s-r.e0]}}}function vy(i,t,e,n){let s=zi(i),r={};for(let o of e){let l=Wl(i.parts[s.part[o]]);(r[l]=r[l]||[]).push(s.id(o))}let a={...t};for(let o in r){let l=new Set(a[o]);for(let c of r[o])n?l.add(c):l.delete(c);l.size?a[o]=[...l]:delete a[o]}return a}var oo=(i,t)=>(i=Math.imul(i^t,2654435761),i^i>>>15),pf=(i,t,e=0)=>{let n=Math.round(i[t]*1e3),s=Math.round(i[t+1]*1e3),r=Math.round(i[t+2]*1e3);return(oo(oo(oo(e+17,n),s),r)>>>6)*67108864+(oo(oo(oo(e+9176,r),n),s)>>>6)},pm=(i,t,e)=>pf(i,t*6,e)+pf(i,t*6+3,e),My=(i,t)=>{let e=i[t*6+3]-i[t*6],n=i[t*6+4]-i[t*6+1],s=i[t*6+5]-i[t*6+2],r=Math.hypot(e,n,s)||1e-9;return[e/r,n/r,s/r,r]};function Sy(i){let t=16;for(;t<i*2;)t*=2;let e=new Float64Array(t),n=new Int32Array(t).fill(-1),s=0,r=a=>{let o=a%4294967291&t-1;for(;n[o]>=0&&e[o]!==a;)o=o+1&t-1;return o};return{get:a=>n[r(a)],add:a=>{let o=r(a);return n[o]<0&&(e[o]=a,n[o]=s++),n[o]}}}function VT(i){if(i.end)return i;let t=i.n*2,e=Sy(t);i.end=new Int32Array(t),i.head=new Int32Array(t).fill(-1),i.next=new Int32Array(t);for(let n=0;n<t;n++){let s=e.add(pf(i.pos,n*3,i.part[n>>1]));i.end[n]=s,i.next[n]=i.head[s],i.head[s]=n}return i}function mm(i,t,e=()=>!0){let n=VT(i).pos,s=[t],r=new Set(s);for(let a of[0,1]){let o=t,l=a;for(;;){let c=-1,h=-2,u=0,f=o*6,d=l?1:-1,p=(n[f+3]-n[f])*d,_=(n[f+4]-n[f+1])*d,g=(n[f+5]-n[f+2])*d,m=Math.sqrt(p*p+_*_+g*g)||1e-9;for(let y=i.head[i.end[o*2+l]];y>=0;y=i.next[y]){let M=y>>1;if(M===o||!e(M))continue;u++;let v=M*6,b=y&1?-1:1,w=(n[v+3]-n[v])*b,x=(n[v+4]-n[v+1])*b,S=(n[v+5]-n[v+2])*b,A=(p*w+_*x+g*S)/(m*(Math.sqrt(w*w+x*x+S*S)||1e-9));A>h&&(h=A,c=y)}if(c<0||h<(u===1?.855:.9999)||r.has(c>>1))break;o=c>>1,l=c&1?0:1,r.add(o),s.push(o)}}return s}function gm(i,t,e){let n=new Set(t);for(let s of t.slice(0,60)){let r=i.pos,a=s*6,o=My(r,s);for(let l of e){if(n.has(l))continue;let c=!0;for(let h of[l*6,l*6+3]){let u=r[h]-r[a],f=r[h+1]-r[a+1],d=r[h+2]-r[a+2],p=u*o[0]+f*o[1]+d*o[2];if(p<-.002||p>o[3]+.002||Math.hypot(u-p*o[0],f-p*o[1],d-p*o[2])>.002){c=!1;break}}c&&n.add(l)}}return[...n]}function by(i,t,e){let n=new Set(t.map(r=>pm(i.pos,r))),s=new Set(t);for(let r of e)n.has(pm(i.pos,r))&&s.add(r);return[...s]}function wy(i){let t=zi(i);if(t.kind)return t;let e=t.n,n=i.pos,s=Sy(e),r=new Int32Array(e),a=new Int32Array(e).fill(-1),o=new Uint8Array(e),l=new Float32Array(e*3),c=new Uint8Array(e);for(let _=0;_<e;_++)r[_]=s.add(pm(t.pos,_,t.part[_]));let h=new Int32Array(e).fill(-1),u=[0,0,0];for(let _=0;_<i.tris;_++){let g=_*9,m=i.triFace[_],y=i.faces[m],M=!1,v,b,w;for(let x=0;x<3;x++)u[x]=pf(n,g+x*3,y.part);for(let x=0;x<3;x++){let S=s.get(u[x]+u[(x+1)%3]);if(!(S<0||h[S]===m||a[S]===m)){if(h[S]=m,!M){M=!0;let A=n[g+3]-n[g],T=n[g+4]-n[g+1],E=n[g+5]-n[g+2],I=n[g+6]-n[g],P=n[g+7]-n[g+1],N=n[g+8]-n[g+2];v=T*N-E*P,b=E*I-A*N,w=A*P-T*I;let F=Math.sqrt(v*v+b*b+w*w)||1e-9;v/=F,b/=F,w/=F}o[S]?o[S]===1&&(c[S]=+(i.faces[a[S]].color===y.color&&Math.abs(l[S*3]*v+l[S*3+1]*b+l[S*3+2]*w)>.99999)):(a[S]=m,l[S*3]=v,l[S*3+1]=b,l[S*3+2]=w),o[S]<3&&o[S]++}}}let f=new Uint8Array(e),d=new Float32Array(e),p=new Uint8Array(e);for(let _=0;_<e;_++){let g=r[_];f[_]=o[g]?o[g]===2&&c[g]?2:0:1}for(let _=0;_<e;_++)if(!p[_]){let g=mm(t,_),m=0;for(let y of g)m+=My(t.pos,y)[3];for(let y of g)p[y]||(p[y]=1,d[y]=m)}return t.kind=f,t.len=d,t}var gf=i=>i.alias?i.alias:i.key.split("/").reduce((t,e)=>(t.push(t.length?t[t.length-1]+"/"+e:e),t),[]);function xm(i){if(i.tree)return i.tree;let t=new Map;return i.parts.forEach((e,n)=>{for(let s of e.alias?[e.key]:gf(e)){let r=t.get(s);r||t.set(s,r={parts:[],y0:1/0,y1:-1/0}),r.parts.push(n),r.y0=Math.min(r.y0,e.y0),r.y1=Math.max(r.y1,e.y1)}}),i.tree=t}var Ty=i=>i&&i.k>0&&i.k!==1,ym=i=>Object.keys(i).filter(t=>Ty(i[t])).sort().map(t=>t+"="+i[t].k).join("|");function Or(i,t){if(!ym(t))return i.parts.map(()=>[1,0]);let e=xm(i);return i.parts.map(n=>{let s=1,r=0;if(n.y1<n.y0)return[s,r];for(let a of n.alias?[n.key]:gf(n).reverse())if(Ty(t[a])){let o=t[a].k,l=e.get(a).y0;s*=o,r=r*o+l*(1-o)}return[s,r]})}function xf(i,t){let e=i.pos.slice(),n=[...i.min],s=[...i.max];n[1]=1/0,s[1]=-1/0;for(let a=0;a<i.tris;a++){let[o,l]=t[i.faces[i.triFace[a]].part];for(let c=a*9+1;c<a*9+9;c+=3){let h=e[c]=e[c]*o+l;h<n[1]&&(n[1]=h),h>s[1]&&(s[1]=h)}}let r=i.parts.map((a,o)=>{let[l,c]=t[o];return l===1&&!c?a:{...a,y0:a.y0*l+c,y1:a.y1*l+c,edges:a.edges.map((h,u)=>u%3===1?h*l+c:h)}});return{...i,pos:e,parts:r,min:n,max:s,tree:null,lines:null,frames:null}}function Xl(i,t,e){let n=Or(i,t),s=1/0,r=-1/0,a=1/0,o=-1/0;for(let l of e.parts){let c=i.parts[l],[h,u]=n[l];c.y1<c.y0||(s=Math.min(s,c.y0),r=Math.max(r,c.y1),a=Math.min(a,c.y0*h+u),o=Math.max(o,c.y1*h+u))}return{built:Math.max(0,r-s),now:Math.max(0,o-a)}}function _m(i,t,e,n){let{built:s,now:r}=Xl(i,t,e);if(s<.05)return;let a=t[e.k]&&t[e.k].k||1,o=Math.round(a*n/r*1e5)/1e5,l={...t[e.k],k:o};Math.abs(o-1)<1e-4&&delete l.k,Object.keys(l).length?t[e.k]=l:delete t[e.k]}var vm={arrow:"\u05D7\u05E6\u05D9\u05DD",area:"\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05E0\u05D9\u05DD",shape:"\u05E6\u05D5\u05E8\u05D5\u05EA",tree:"\u05E2\u05E6\u05D9\u05DD",man:"\u05D0\u05E0\u05E9\u05D9\u05DD",pin:"\u05D0\u05D9\u05D9\u05E7\u05D5\u05E0\u05D9\u05DD",text:"\u05D8\u05E7\u05E1\u05D8\u05D9\u05DD"},Ay="m:",yf=i=>"d:"+(i.kind==="scatter"?i.what:i.kind),ei=(i,t)=>!!(i.off||t&&t[yf(i)]);function lo(i,t={}){let e=i.layers.map(s=>!!t["m:"+s]),n=!!t[Ay];return(s,r=-1)=>r<0&&!s.layers.length?n:r>=0&&e[r]||s.layers.some(a=>e[a])}function Ey(i){let t=new Set,e=(n,s)=>{s>=0&&t.add(s),n.layers.forEach(r=>t.add(r)),s<0&&!n.layers.length&&t.add(-1)};return i.faces.forEach(n=>e(i.parts[n.part],n.layer)),i.parts.forEach(n=>{n.edgeLayers&&n.edgeLayers.forEach(s=>e(n,s))}),[...i.layers.map((n,s)=>[s,"m:"+n,n]),[-1,Ay,"\u05DC\u05DC\u05D0 \u05E9\u05DB\u05D1\u05D4"]].filter(n=>t.has(n[0])).map(n=>n.slice(1))}var Is=(i,t,e)=>new U(i,t,e);function Py(i){let t=[0];for(let s=1;s<i.length;s++)t.push(t[s-1]+i[s].distanceTo(i[s-1]));let e=t[t.length-1],n=s=>{let r=1;for(;r<i.length-1&&t[r]<=s*e;)r++;return r};return{getLength:()=>e,getPointAt:s=>{let r=n(s);return i[r-1].clone().lerp(i[r],(s*e-t[r-1])/(t[r]-t[r-1]))},getTangentAt:s=>{let r=n(s);return i[r].clone().sub(i[r-1]).normalize()}}}var sr=(i,t)=>i.straight||(i.pts[t][3]?i.pts[t][3]===1:i.kind==="area");function Sm(i,t,e,n){let s=i.length,r=[];return i.forEach((a,o)=>{if(t[o]||!e||s<3||!n&&(!o||o===s-1))return r.push(a);let l=i[(o+s-1)%s],c=i[(o+1)%s],h=Math.min(a.distanceTo(l),a.distanceTo(c))/2*e;if(h<.001)return r.push(a);let u=a.clone().addScaledVector(l.clone().sub(a).normalize(),h),f=a.clone().addScaledVector(c.clone().sub(a).normalize(),h);for(let d=0;d<=16;d++){let p=d/16;r.push(u.clone().multiplyScalar((1-p)*(1-p)).addScaledVector(a,2*p*(1-p)).addScaledVector(f,p*p))}}),r.filter((a,o)=>!o||a.distanceTo(r[o-1])>.001)}function co({pts:i,w:t,heads:e,from:n,to:s,flat:r,lift:a,grow:o=0}){if(i.length<2)return null;let l=Py(i),c=l.getLength(),h=Math.min(t*1.25,c*.3),u=h*1.75,f=e===2?u:0,d=e?c-u:c,p=t/2+o,_=[],g=[],m=[],y=[],M=new Yt,v=Is(0,1,0),b=P=>{if(r)return r.clone();let N=P.clone().cross(v).setY(0);return N.lengthSq()<1e-8?Is(1,0,0):N.normalize()},w=(P,N,F,H)=>{let G=Rl.clamp(P/c,0,1),K=l.getTangentAt(G),X=l.getPointAt(G).addScaledVector(K,P-G*c);X.y+=a,H=H||b(K),M.lerpColors(n,s,Math.min(1,(e===2?Math.abs(G-.5)*2:G)*1.2));for(let rt of[-1,1])_.push(X.x+H.x*N*rt,X.y+H.y*N*rt,X.z+H.z*N*rt),g.push(M.r,M.g,M.b),m.push((P-f)/t,rt*N/t,F?1:0)},x=P=>{let N=_.length/3;P.forEach(F=>w(...F));for(let F=1;F<P.length;F++){let H=N+F*2;y.push(H-2,H-1,H,H-1,H+1,H)}},S=[],A=[],T=0;for(let P=1;P<i.length-1;P++){if(T+=i[P].distanceTo(i[P-1]),T<=f||T>=d)continue;let N=b(i[P].clone().sub(i[P-1]).normalize()),F=b(i[P+1].clone().sub(i[P]).normalize()),H=N.clone().add(F),G=Math.sqrt(Math.max(0,(1+N.dot(F))/2));if(G<.3){S.push([T-.001,p,!1,N],[T+.001,p,!1,F]),A.push([T,p]);continue}S.push([T,p,!1,H.normalize().multiplyScalar(1/G)]),A.push([T,p*Math.sqrt(1-G*G)/G])}let E=P=>A.every(([N,F])=>Math.abs(P-N)>F+.001);for(let P=0;P<=40;P++){let N=f+(d-f)*P/40;(!P||P===40||E(N))&&S.push([N,p,!1])}o&&(e||S.push([c+o,p,!1]),e!==2&&S.push([-o,p,!1])),x(S.sort((P,N)=>P[0]-N[0])),e&&x([[d-o,h+o*1.9,!0],[c+o*2,.001,!0]]),e===2&&x([[-o*2,.001,!0],[f+o,h+o*1.9,!0]]);let I=new Re;return I.setAttribute("position",new Jt(_,3)),I.setAttribute("color",new Jt(g,3)),I.setAttribute("ds",new Jt(m,3)),I.setIndex(y),I}var HT=i=>{let t=2166136261;for(let e of i)t=Math.imul(t^e.charCodeAt(0),16777619);return()=>(t=Math.imul(t^t>>>15,2246822507)+2654435769|0,(t>>>0)/4294967296)};function Iy(i,t){let e=HT(i.seed||i.id),n=i.what==="tree",s=[],r=t.length>1?Py(t.filter((u,f)=>!f||u.distanceTo(t[f-1])>.001)):null,a=r?r.getLength():0,o=a?Math.min(1500,Math.max(1,Math.round(a/i.gap))):0;for(let u=0;u<=o;u++){let f=o?r.getPointAt(u/o):t[0].clone(),d=o?i.gap:0;n?(f.x+=(e()-.5)*d*.15,f.z+=(e()-.5)*d*.15):(f.x+=(e()-.5)*d*1.6,f.z+=(e()-.5)*d*1.6),s.push(new Bt().compose(f,new Si().setFromAxisAngle(Is(0,1,0),e()*6.28),Is(1,1,1).multiplyScalar(i.h*(n?.8+e()*.4:.93+e()*.14))))}let l=(u,f,d,p)=>new ol(p,2).translate(u,f,d),c=(u,f,d,p,_,g)=>new Ar(d,p,_,7).rotateX(g*3).translate(u,f,0);return(n?[[new Ar(.022,.026,.5,8).translate(0,.25,0),!1],[new cl(.29,22,16).translate(0,.71,0),!0]]:[[c(-.055,.24,.032,.024,.48,.05),!0],[c(.055,.24,.032,.024,.48,-.05),!0],[new Ar(.1,.068,.37,10).scale(1,1,.62).translate(0,.645,0),!0],[l(0,.845,0,.082).scale(1,1,.62).translate(0,-.03,0),!0],[l(0,.93,0,.062),!0],[c(-.118,.64,.026,.02,.36,-.06),!0],[c(.118,.64,.026,.02,.36,.06),!0]]).map(([u,f])=>{let d=new Yo(u,new fi({color:f?i.color:"#5d524a"}),s.length);return s.forEach((p,_)=>d.setMatrixAt(_,p)),d.castShadow=d.receiveShadow=!0,d})}function bm(i,t,[e,n,s],r,a){let o=document.createElement("canvas"),l=o.getContext("2d"),c=160,h=`600 ${c}px "Segoe UI",Arial,sans-serif`;l.font=h,o.width=Math.min(8e3,Math.ceil(l.measureText(i.text).width)+40),o.height=c*1.4,l.font=h,l.textAlign="center",l.textBaseline="middle",l.direction=/[\u0590-\u06ff]/.test(i.text)?"rtl":"ltr",l.fillStyle="#fff",l.fillText(i.text,o.width/2,o.height/2,o.width);let u=new Tr(o),f=r*1.4,d=f*o.width/o.height,p=[];u.anisotropy=8;let _=(g,m)=>{let y=new te(g,m);y.matrixAutoUpdate=!1,y.matrix.makeBasis(e,n,s).setPosition(t),y.matrixWorld.copy(y.matrix),y.receiveShadow=!0,p.push(y)};if(i.plate){let g=d/2+f*.1,m=f/2,y=f*.16,M=new Na;M.moveTo(y-g,-m),M.lineTo(g-y,-m),M.quadraticCurveTo(g,-m,g,y-m),M.lineTo(g,m-y),M.quadraticCurveTo(g,m,g-y,m),M.lineTo(y-g,m),M.quadraticCurveTo(-g,m,-g,m-y),M.lineTo(-g,y-m),M.quadraticCurveTo(-g,-m,y-g,-m),_(new ll(M,6),new a({color:i.bg,transparent:!0,depthWrite:!1}))}return _(new Ti(d,f),new a({map:u,color:i.color,transparent:!0,depthWrite:!1})),p}var us=(i,t,e,n)=>{i.beginPath(),i.arc(t,e,n,0,7),i.fill()},ql=(i,t)=>i.fill(new Path2D(t),"evenodd"),_f=(i,t,e)=>{i.lineWidth=e,i.lineJoin="round",i.stroke(new Path2D(t))},Cy=(i,t)=>{let e=62,n=()=>(i.font=`700 ${e}px "Segoe UI",Arial,sans-serif`,i.measureText(t)),s=n();s.width>78&&(e*=78/s.width,s=n()),i.textAlign="center",i.textBaseline="alphabetic",i.fillText(t,0,(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2)},vf={},wm=i=>Promise.all((i||[]).filter(t=>!vf[t.id]).map(t=>new Promise(e=>{let n=new Image;n.onload=()=>{vf[t.id]={i:n,tint:t.tint},e()},n.onerror=e,n.src=t.src})));async function Ly(i){let t=await new Promise((d,p)=>{let _=new FileReader;_.onload=()=>d(_.result),_.onerror=p,_.readAsDataURL(i)}),e=await new Promise((d,p)=>{let _=new Image;_.onload=()=>d(_),_.onerror=p,_.src=t}),n=160,s=document.createElement("canvas"),r=s.getContext("2d"),a=e.naturalWidth||n,o=e.naturalHeight||n,l=n/Math.max(a,o);s.width=s.height=n,r.drawImage(e,(n-a*l)/2,(n-o*l)/2,a*l,o*l);let c=r.getImageData((n-a*l)/2,(n-o*l)/2,Math.max(1,Math.floor(a*l)),Math.max(1,Math.floor(o*l))).data,h=0,u=[255,255,255],f=[0,0,0];for(let d=0;d<c.length;d+=4)if(c[d+3]<30)h++;else if(c[d+3]>200)for(let p=0;p<3;p++)u[p]=Math.min(u[p],c[d+p]),f[p]=Math.max(f[p],c[d+p]);return{name:i.name.replace(/\.[^.]*$/,"").slice(0,40),src:s.toDataURL("image/png"),tint:h>c.length/4*.05&&f.every((d,p)=>d-u[p]<40)}}function GT(i,{i:t,tint:e},n){if(!e){i.beginPath(),i.arc(0,0,53,0,7),i.clip(),i.drawImage(t,-53,-53,106,106);return}let s=document.createElement("canvas"),r=s.getContext("2d");s.width=s.height=160,r.drawImage(t,0,0),r.globalCompositeOperation="source-in",r.fillStyle=n,r.fillRect(0,0,160,160),i.drawImage(s,-36,-36,72,72)}var ir={person:["\u05D0\u05D3\u05DD",i=>{us(i,0,-24,9),us(i,0,-3,10),i.fillRect(-10,-3,20,17),i.fillRect(-8,8,7,26),i.fillRect(1,8,7,26)}],car:["\u05E8\u05DB\u05D1",i=>{i.beginPath(),[[-31,12],[-31,-1],[-20,-4],[-11,-17],[12,-17],[21,-4],[31,0],[31,12]].forEach((t,e)=>e?i.lineTo(...t):i.moveTo(...t)),i.fill(),us(i,-17,13,7.5),us(i,17,13,7.5)}],tree:["\u05E2\u05E5",i=>{us(i,0,-16,14),us(i,-12,-3,12),us(i,12,-3,12),i.fillRect(-3,2,6,28)}],sun:["\u05E9\u05DE\u05E9",i=>{us(i,0,0,13);for(let t=0;t<8;t++){let e=t*Math.PI/4;i.beginPath(),i.moveTo(20*Math.cos(e),20*Math.sin(e)),i.lineTo(29*Math.cos(e),29*Math.sin(e)),i.stroke()}}],wind:["\u05E8\u05D5\u05D7",i=>{for(let[t,e,n]of[[-9,12,9],[3,20,9]])i.beginPath(),i.moveTo(-28,t),i.lineTo(e,t),i.arc(e,t-n,n,Math.PI/2,-Math.PI*.8,!0),i.stroke();i.beginPath(),i.moveTo(-28,15),i.lineTo(8,15),i.arc(8,23,8,-Math.PI/2,Math.PI*.7),i.stroke()}],entry:["\u05DB\u05E0\u05D9\u05E1\u05D4",i=>{i.beginPath(),[[-22,-13],[0,20],[22,-13]].forEach((t,e)=>e?i.lineTo(...t):i.moveTo(...t)),i.closePath(),i.fill()}],bus:["\u05D0\u05D5\u05D8\u05D5\u05D1\u05D5\u05E1",i=>{ql(i,"M-27-19H27a4 4 0 0 1 4 4V13H-31V-15a4 4 0 0 1 4-4zM-25-13V-1H-11V-13zM-7-13V-1H7V-13zM11-13V-1H25V-13z"),us(i,-17,14,6.5),us(i,17,14,6.5)}],train:["\u05E8\u05DB\u05D1\u05EA",i=>{ql(i,"M-11-29H11a9 9 0 0 1 9 9V9a9 9 0 0 1-9 9H-11a9 9 0 0 1-9-9V-20a9 9 0 0 1 9-9zM-13-20V-4H13V-20zM-14 7a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0zM7 7a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0z"),_f(i,"M-9 20L-17 30M9 20L17 30M-13 25H13",4)}],bike:["\u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD",i=>_f(i,"M-30 9a11 11 0 1 0 22 0a11 11 0 1 0-22 0zM8 9a11 11 0 1 0 22 0a11 11 0 1 0-22 0zM-19 9L-9-9H12L0 9H-19M-11-15L0 9M19 9L10-18H18M-16-16H-6",4)],moto:["\u05D0\u05D5\u05E4\u05E0\u05D5\u05E2",i=>{_f(i,"M-29 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0zM11 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0zM20 12L8-19H0",5),ql(i,"M-30-7H-9L-3-12H11L15 0L5 12H-8L-15 1H-26z")}],leaf:["\u05E2\u05DC\u05D4",i=>{ql(i,"M-17 19C-32-10-6-27 27-27C28 6 10 28-12 20L9-7z"),_f(i,"M-13 18L-23 29",5)}],building:["\u05D1\u05E0\u05D9\u05D9\u05DF",i=>ql(i,"M-18-29H18V28H5V15H-5V28H-18zM-11-22V-15H-4V-22zM4-22V-15H11V-22zM-11-10V-3H-4V-10zM4-10V-3H11V-10zM-11 2V9H-4V2zM4 2V9H11V2z")],star:["\u05DB\u05D5\u05DB\u05D1",i=>{i.beginPath();for(let t=0;t<10;t++){let e=t*Math.PI/5-Math.PI/2,n=t%2?13:32;i.lineTo(n*Math.cos(e),2+n*Math.sin(e))}i.closePath(),i.fill()}],money:["\u05DB\u05E1\u05E3",i=>Cy(i,"\u20AA")],letter:["\u05D0\u05D5\u05EA",(i,t)=>Cy(i,t.letter||"\u05D0")]},Mm=i=>{let t=parseInt(i.slice(1),16);return(t>>16)*.3+(t>>8&255)*.59+(t&255)*.11>170};function Mf(i,t){let e=i.fill||(t?i.color:"#ffffff"),n=i.line||(t?"#ffffff":i.color),s=[!i.noFill&&e,!i.noLine&&n,i.color,"#1f2a33"].find(r=>r&&!Mm(r));return{fill:e,line:n,sign:i.noFill||Mm(e)?!i.noLine&&!Mm(n)?n:s:"#ffffff",stem:s}}function Sf(i,t,{fill:e,line:n,sign:s,letter:r}){i.save(),i.translate(i.canvas.width/2,i.canvas.height/2),i.scale(i.canvas.width/128,i.canvas.width/128),i.beginPath(),i.arc(0,0,57,0,7),e&&(i.fillStyle=e,i.fill()),n&&(i.lineWidth=4,i.strokeStyle=n,i.stroke()),i.fillStyle=i.strokeStyle=s,i.lineWidth=5,i.lineCap="round",ir[t]?ir[t][1](i,{letter:r}):vf[t]&&GT(i,vf[t],s),i.restore()}var Ry=(i,t=0)=>Array.from({length:i},(e,n)=>[Math.cos(t+n*2*Math.PI/i)/2,Math.sin(t+n*2*Math.PI/i)/2]),bf={rect:["\u05DE\u05DC\u05D1\u05DF",[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]],circle:["\u05E2\u05D9\u05D2\u05D5\u05DC",Ry(72)],tri:["\u05DE\u05E9\u05D5\u05DC\u05E9",[[-.5,-.433],[.5,-.433],[0,.433]]],hex:["\u05DE\u05E9\u05D5\u05E9\u05D4",Ry(6)],half:["\u05D7\u05E6\u05D9 \u05E2\u05D9\u05D2\u05D5\u05DC",Array.from({length:37},(i,t)=>[Math.cos(t*Math.PI/36)/2,Math.sin(t*Math.PI/36)/2-.2])],cross:["\u05E4\u05DC\u05D5\u05E1",[[-.17,-.5],[.17,-.5],[.17,-.17],[.5,-.17],[.5,.17],[.17,.17],[.17,.5],[-.17,.5],[-.17,.17],[-.5,.17],[-.5,-.17],[-.17,-.17]]]};function Ny(i){if(i.y>.98||i.lengthSq()<.5)return[Is(1,0,0),Is(0,0,-1),Is(0,1,0)];let t=Math.abs(i.y)>.98?Is(0,0,1):Is(0,1,0).addScaledVector(i,-i.y).normalize();return[t.clone().cross(i),t,i]}function Tm(i,t,[e,n,s]){let r=(i.rot||0)*Math.PI/180,a=Math.cos(r),o=Math.sin(r),l=bf[i.shape][1].map(([p,_])=>(p*=i.w,_*=i.d,[p*a-_*o,p*o+_*a])),c=p=>{let _=l[p%l.length];return t.clone().addScaledVector(e,_[0]).addScaledVector(n,_[1])},h=[],u=[],f=[];for(let p of ji.triangulateShape(l.map(_=>new dt(..._)),[]))for(let _ of p)h.push(...c(_).toArray()),u.push(s.x,s.y,s.z);l.forEach((p,_)=>f.push(...c(_).toArray(),...c(_+1).toArray()));let d=new Re;return d.setAttribute("position",new Jt(h,3)),d.setAttribute("normal",new Jt(u,3)),{body:d,lines:f,low:-Math.min(...l.map(p=>p[1]))}}var ne=(i,t,e)=>new U(i,t,e),ni=i=>new Yt(i),hs=ni("#ffffff"),WT=`varying vec2 v;uniform sampler2D dep,nor;uniform mat4 P,Pi;uniform float radius,seed,rows;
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
  gl_FragColor=vec4(o/8.*keep,0.,0.,1.);}`,XT=`uniform sampler2D dep,nor,cut;uniform mat4 P,Pi;uniform vec2 res;uniform float r,seed,wob,cell,cuts;uniform vec3 color;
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
}`,Yl=(i,t)=>{let e=1,n=0;for(;i;)e/=t,n+=e*(i%t),i=Math.floor(i/t);return n},qT=192,wf=class{constructor(t){this.cv=t,this.gl=new Dh({canvas:t,preserveDrawingBuffer:!0}),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=Cr,this.scene=new es,this.scene.background=hs.clone(),this.sun=new pl(16777215,1),this.sun.castShadow=!0;let e=this.gl.capabilities.maxTextureSize>=8192?4096:2048;this.sun.shadow.mapSize.set(e,e),this.amb=new ml(16777215,1),this.scene.add(this.sun,this.sun.target,this.amb),this.base=new Gn,this.marks=new Gn,this.scene.add(this.base,this.marks),this.ray=new xl,this.n=0,this.samples=this.max=+new URLSearchParams(location.search).get("n")||qT;let n="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";this.blend=new nn({depthTest:!1,vertexShader:n,uniforms:{a:{value:null},b:{value:null},k:{value:1}},fragmentShader:"varying vec2 v;uniform sampler2D a,b;uniform float k;void main(){gl_FragColor=mix(texture2D(a,v),texture2D(b,v),k);}"}),this.out=new nn({depthTest:!1,vertexShader:n,uniforms:{a:{value:null},fade:{value:1}},fragmentShader:`varying vec2 v;uniform sampler2D a;uniform float fade;void main(){float s=1.42-1.12*fade,f=fade>0.?smoothstep(s,s+.18+.24*fade,length((v-.5)*2.)):0.;gl_FragColor=vec4(mix(min(texture2D(a,v).rgb,1.),vec3(1.),f),1.);
#include <colorspace_fragment>
}`}),this.solid=new es,this.aoU={aoMap:{value:null},aoRes:{value:new dt(1,1)},aoK:{value:0}},this.solidU={solidMap:{value:null},solidRes:this.aoU.aoRes},this.aoMat=new nn({depthTest:!1,vertexShader:n,fragmentShader:WT,uniforms:{dep:{value:null},nor:{value:null},P:{value:null},Pi:{value:null},radius:{value:1},seed:{value:0},rows:{value:1}}}),this.quad=new Vh(this.blend),this.acc=[]}dispose(t){t.traverse(e=>{e.isInstancedMesh&&e.dispose(),!e.isSprite&&e.geometry&&e.geometry.dispose(),e.material&&(e.material.map&&e.material.map.dispose(),e.material.dispose())}),t.clear()}flat(t){let e=t.onBeforeCompile,n=t.customProgramCacheKey();return Object.assign(t,{transparent:!0,depthTest:!1,depthWrite:!1}),t.onBeforeCompile=s=>{e.call(t,s),Object.assign(s.uniforms,this.solidU),s.fragmentShader=`uniform sampler2D solidMap;uniform vec2 solidRes;
`+s.fragmentShader.replace("void main() {",`void main() {
if(gl_FragCoord.z>texture2D(solidMap,gl_FragCoord.xy/solidRes).r)discard;`)},t.customProgramCacheKey=()=>"flat"+n,t}textured(t){t.vertexShader=`attribute vec2 aU;attribute vec2 aT;attribute vec3 aF;varying vec2 vU;varying vec2 vT;varying vec3 vF;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vU=aU;vT=aT;vF=aF;`),t.fragmentShader=`varying vec2 vU;varying vec2 vT;varying vec3 vF;
`+Mo+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(vT.x>-.5)diffuseColor.rgb=mix(diffuseColor.rgb,vF,pattern(floor(vT.x+.5),vU/vT.y));`)}patternPics(t,e,n){let s=n.length,r=48,a=new je(r*s,r,{depthBuffer:!1}),o=new Uint8Array(r*s*r*4),l=u=>{let f=parseInt(u.slice(1),16);return new U((f>>16)/255,(f>>8&255)/255,(f&255)/255)};this.sampler||(this.sampler=new nn({uniforms:{n:{value:1},fg:{value:null},bg:{value:null}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform float n;uniform vec3 fg,bg;"+Mo+"void main(){float id=floor(u.x*n),m=0.;vec2 p=vec2(fract(u.x*n),u.y)*3.2;for(int i=0;i<16;i++)m+=pattern(id,p+vec2(mod(float(i),4.),floor(float(i)/4.))/4.*3.2/48.+.02);gl_FragColor=vec4(mix(bg,fg,m/16.),1.);}"}));let c=this.sampler.uniforms;c.n.value=Object.keys(zs).length,c.fg.value=l(t),c.bg.value=l(e),this.quad.material=this.sampler;let h=this.gl.getRenderTarget();this.gl.setRenderTarget(a),this.quad.render(this.gl),this.gl.readRenderTargetPixels(a,0,0,r*s,r,o),this.gl.setRenderTarget(h),a.dispose(),n.forEach((u,f)=>{u.width=u.height=r;let d=u.getContext("2d"),p=d.createImageData(r,r);for(let _=0;_<r;_++)p.data.set(o.subarray((_*r*s+f*r)*4,(_*r*s+f*r+r)*4),(r-1-_)*r*4);d.putImageData(p,0,0)})}shaded(t,e,n=""){return t.onBeforeCompile=s=>{Object.assign(s.uniforms,this.aoU),s.fragmentShader=`uniform sampler2D aoMap;uniform vec2 aoRes;uniform float aoK;
`+s.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
{float o=aoK*texture2D(aoMap,gl_FragCoord.xy/aoRes).r;gl_FragColor.rgb*=exp(-o*vec3(2.1,2.2,2.25));}`),e&&e(s)},t.customProgramCacheKey=()=>"ao"+(n||!!e),t}setModel(t){this.m0=this.m=t,this.posed="",this.setPick(),this.diag0=this.diag}setPick(){let t=this.m,e=new Re;e.setAttribute("position",new De(t.pos,3)),this.pick=null,t.tris&&(e.boundsTree=new hf(e),this.pick=new te(e,new wi({side:ze})),this.pick.raycast=gy),this.diag=t.tris?Math.hypot(t.max[0]-t.min[0],t.max[1]-t.min[1],t.max[2]-t.min[2]):100}pose(t){let e=ym(t);e!==this.posed&&(this.posed=e,this.m=e?xf(this.m0,Or(this.m0,t)):this.m0,this.setPick())}setCamera(t){this.camData=t;let e=.0254,n=this.m.origin,s=u=>ne(u[0]*e-n[0],u[2]*e-n[2],-(u[1]*e-n[1])),r=s(t.eye),a=s(t.target),o=ne(t.up[0],t.up[2],-t.up[1]),l=t.w/t.h,c=a.clone().sub(r).normalize(),h=this.m0.tris?ne(...[0,1,2].map(u=>(this.m0.min[u]+this.m0.max[u])/2)):ne(0,0,0);if(t.persp){let u=r.distanceTo(h)+this.diag0*2+10;this.cam=new Hn(t.fov,l,Math.max(.1,u/2e4),u),this.cam.position.copy(r);let f=this.m.tris?Math.max(1,h.clone().sub(r).dot(c)):r.distanceTo(a);this.unit=2*Math.tan(t.fov*Math.PI/360)*f/100,this.focus=r.clone().addScaledVector(c,f)}else{let u=t.height*e/2,f=this.diag0*1.5+10,d=r.clone().addScaledVector(c,h.clone().sub(r).dot(c)-f);this.cam=new Ts(-u*l,u*l,u,-u,.01,f*2),this.cam.position.copy(d),this.unit=2*u/100,this.focus=d.clone().addScaledVector(c,f)}this.cam.up.copy(o),this.cam.lookAt(this.cam.position.clone().add(c)),this.cam.updateMatrixWorld(),this.cam.updateProjectionMatrix(),this.dir=c,this.reset()}resize(t,e,n){this.W=Math.max(2,Math.round(t)),this.H=Math.max(2,Math.round(e)),this.gl.setPixelRatio(n),this.gl.setSize(this.W,this.H,!1);let s=this.gl.getDrawingBufferSize(new dt),r={type:pi};[this.rt,this.pre,this.cutRT,this.ao,...this.acc].forEach(a=>a&&a.dispose()),this.pre=new je(s.x,s.y,{...r,minFilter:ve,magFilter:ve,depthTexture:new Ui(s.x,s.y,ti)}),this.solidU.solidMap.value=this.pre.depthTexture,this.cutRT=new je(s.x,s.y,{minFilter:ve,magFilter:ve,depthTexture:this.pre.depthTexture}),this.ao=new je(s.x,s.y,{minFilter:ve,magFilter:ve,depthBuffer:!1}),this.aoU.aoMap.value=this.ao.texture,this.aoU.aoRes.value.copy(s),this.rt=new je(s.x,s.y,r),this.acc=[0,1].map(()=>new je(s.x,s.y,{...r,depthBuffer:!1})),this.reset()}reset(){this.n=0}look(t,e,n){let s=this.m.parts[t],r={},a=o=>{let l=n[o];l&&(r={...r,...l})};return s.alias?s.alias.forEach(a):s.key.split("/").reduce((o,l)=>{let c=o?o+"/"+l:l;return a(c),c},""),e!==null&&a(uo(s,this.m.faces[e])),r}faceInfo(t,e,n=this.used){let s=this.m,r=t.style,a=Object.fromEntries(t.fillTypes.map(c=>[c.id,c])),o=lo(s,e.hide),l=ni(r.base);return s.faces.map((c,h)=>{let u=this.look(c.part,h,e.paint),f=td(u.t,a),d=o(s.parts[c.part],c.layer)?"h":u.m||"";return d!=="h"&&u.t&&n.add(u.t),{mode:d,top:f?ni(f.color):r.materials&&c.color>=0?new Yt(c.color):l,grad:f&&f.grad,tex:f&&f.tex}})}buildBase(t){this.pose(t.schemes[t.cur].paint);let{m:e}=this,n=t.style,s=t.schemes[t.cur].paint,r=lo(e,t.schemes[t.cur].hide);this.used=new Set,this.dispose(this.base),this.solid.children.forEach(S=>S.material.dispose()),this.solid.clear(),this.shift=[],this.cutScene&&this.dispose(this.cutScene),this.cutScene=null;let a=zi(e),o=mf(t.cut),l=[];this.seen=[],this.seenCut=[];let c=ni(n.base),h=this.faceInfo(t,t.schemes[t.cur]);this.info=h;let u=[0,0];for(let S=0;S<e.tris;S++){let A=h[e.triFace[S]].mode;A!=="h"&&u[A==="x"?1:0]++}let f=h.some(S=>S.tex&&S.mode!=="h"),d=f&&yc(e),p=[0,0],_=new Map,g=S=>{let A=_.get(S);return A||_.set(S,A=ni(S)),A},m=u.map(S=>({p:new Float32Array(S*9),c:new Float32Array(S*9),n:new Float32Array(S*9),i:0,...f?{u:new Float32Array(S*6),t:new Float32Array(S*6).fill(-1),f:new Float32Array(S*9)}:{}})),y=ne(),M=ne(),v=ne(),b=c.clone().lerp(hs,.3),w=new Yt;for(let S=0;S<e.tris;S++){let A=e.faces[e.triFace[S]],T=h[e.triFace[S]];if(T.mode==="h")continue;let E=m[T.mode==="x"?1:0],I=e.parts[A.part],P=S*9;y.fromArray(e.pos,P),M.fromArray(e.pos,P+3).sub(y),v.fromArray(e.pos,P+6).sub(y),M.cross(v).normalize();for(let N=0;N<3;N++){for(let F=0;F<3;F++)E.p[E.i+F]=e.pos[P+N*3+F];if(M.toArray(E.n,E.i),T.tex){let F=E.i/3*2;_c(d,A.part,S,e.pos[P+N*3],e.pos[P+N*3+1],e.pos[P+N*3+2],I.y0,p),E.u[F]=p[0],E.u[F+1]=p[1],E.t[F]=vo(T.tex.p),E.t[F+1]=T.tex.s,g(T.tex.fg).toArray(E.f,E.i)}w.copy(T.top),T.grad&&I.y1-I.y0>.3&&w.lerpColors(b,T.top,(e.pos[P+N*3+1]-I.y0)/(I.y1-I.y0)),w.toArray(E.c,E.i),E.i+=3}}m.forEach((S,A)=>{if(!S.i)return;let T=new Re;T.setAttribute("position",new De(S.p,3)),T.setAttribute("color",new De(S.c,3)),T.setAttribute("normal",new De(S.n,3)),f&&(T.setAttribute("aU",new De(S.u,2)),T.setAttribute("aT",new De(S.t,2)),T.setAttribute("aF",new De(S.f,3)));let E=new te(T,new fi({vertexColors:!0,side:ze,shadowSide:ze,transparent:!!A,opacity:A?.22:1,depthWrite:!A,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));E.castShadow=!A,E.receiveShadow=!0,E.renderOrder=A?8:0,this.base.add(E),A&&f&&(E.material.onBeforeCompile=I=>this.textured(I),E.material.customProgramCacheKey=()=>"tex"),A||(this.shaded(E.material,f?I=>this.textured(I):null,f&&"tex"),this.solid.add(new te(T,new Xs({side:ze,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}))))});let x=[[],[]];if(e.parts.forEach((S,A)=>{let T=this.look(A,null,s).m;if(T==="h")return;let E=x[T==="x"?1:0],I=S.edgeLayers;if(!I&&r(S))return;let P=o[Wl(S)];for(let N=0;N<S.edges.length;N+=6)if(!I||!r(S,I[N/6])){if(P&&P.has(S.edgeIds[N/6])){this.seenCut.push(S.e0+N/6);continue}this.seen.push(S.e0+N/6);for(let F=0;F<6;F++)E.push(S.edges[N+F])}}),n.sketch>0){let[S,A]=this.sketch(x[0],n.sketch),T=-.35*n.sketch;x[0]=S,x[1]=this.sketch(x[1],n.sketch)[0],n.edgeW>0&&(S.length&&this.shift.push([this.line(this.base,S,n.edge,n.edgeW),T]),A.length&&this.shift.push([this.line(this.base,A,ni(n.edge).lerp(hs,.3),Math.max(.4,n.edgeW*.6)),T]))}else n.edgeW>0&&x[0].length&&this.shift.push([this.line(this.base,x[0],n.edge,n.edgeW),0,n.edgeW]);n.edgeW>0&&x[1].length&&this.line(this.base,x[1],ni(n.edge).lerp(hs,.45),Math.max(.6,n.edgeW*.7)),this.outlineOf(n,a,l),this.groundOf(n),this.scene.background.set(n.groundOn?n.ground:"#ffffff"),this.style=n,this.reset()}outlineOf(t,e,n){let s=this.m;if(this.goneOf=[],this.edgeU=null,t.sil>0&&s.tris){this.edgeU={dep:this.solidU.solidMap,nor:{value:null},P:{value:null},Pi:{value:null},res:this.aoU.aoRes,cut:{value:null},cuts:{value:0},r:{value:1},seed:{value:0},wob:{value:0},cell:{value:1},color:{value:ni(t.edge)}};let r=new te(new Ti(2,2),new nn({vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:XT,uniforms:this.edgeU,transparent:!0,depthTest:!1,depthWrite:!1}));if(r.frustumCulled=!1,r.renderOrder=5,r.name="outline",this.base.add(r),this.seenCut.length){let a=u=>`${Math.round(e.pos[u]*1e3)},${Math.round(e.pos[u+1]*1e3)},${Math.round(e.pos[u+2]*1e3)}`,o=new Set(this.seenCut.flatMap(u=>[a(u*6),a(u*6+3)])),l=new Set;for(let u of this.seen)for(let f of[a(u*6),a(u*6+3)])o.has(f)&&l.add(f);let c=t.sil+1.5,h=c/2*this.unit*100/this.H;for(let u of this.seenCut){let f=ne().fromArray(e.pos,u*6),d=ne().fromArray(e.pos,u*6+3),p=d.clone().sub(f),_=p.length(),g=l.has(a(u*6))?h:0,m=l.has(a(u*6+3))?h:0;_<=g+m||(p.divideScalar(_),f.addScaledVector(p,g),d.addScaledVector(p,-m),n.push(f.x,f.y,f.z,d.x,d.y,d.z),this.goneOf.push(e.part[u]))}if(n.length){this.cutScene=new es;let u=this.line(this.cutScene,n,"#ffffff",c);u.material.depthWrite=!1,this.shift.push([u,0,c])}}}}groundOf(t){let e=this.m;if(t.groundOn&&e.tris){let n=Math.max(this.diag*3,200),s=new Ti(n*2,n*2);s.rotateX(-Math.PI/2),s.translate(0,e.min[1]-Math.max(.03,this.diag*2e-4),0);let r=Math.max(this.diag*.9,1),a=new fi({color:t.ground,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:3});this.shaded(a,l=>{l.uniforms.bg={value:ni(t.ground)},l.uniforms.fadeR={value:new dt(r,r*3)},l.vertexShader=`varying vec2 gP;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
gP=position.xz;`),l.fragmentShader=`varying vec2 gP;uniform vec3 bg;uniform vec2 fadeR;
`+l.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=mix(gl_FragColor.rgb,bg,smoothstep(fadeR.x,fadeR.y,length(gP)));`)});let o=new te(s,a);o.receiveShadow=!0,this.base.add(o),this.solid.add(new te(s,new Xs({transparent:!0,opacity:.7,blending:As,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:3})))}}sketch(t,e,n=1){let s=[[],[]],r=this.unit*e,a=ne().setFromMatrixColumn(this.cam.matrixWorld,0),o=ne().setFromMatrixColumn(this.cam.matrixWorld,1),l=ne(),c=ne(),h=ne(),u=ne(),f=ne(),d=ne(),p=t.length/6>6e4,_=p?1:2,g=1,m=()=>(g=Math.imul(g^g>>>15,2246822507)+2654435769|0,(g>>>0)/4294967296*2-1);for(let y=0;y<t.length;y+=6){l.fromArray(t,y),c.fromArray(t,y+3),h.copy(c).sub(l);let M=h.length(),v=h.dot(a),b=h.dot(o),w=Math.hypot(v,b);if(M<1e-6)continue;if(w<M*.02){for(let T=0;T<_;T++)s[T].push(l.x,l.y,l.z,c.x,c.y,c.z);continue}g=Math.imul(Math.round((l.x+c.x)*50),73856093)^Math.imul(Math.round((l.y+c.y)*50),19349663)^Math.imul(Math.round((l.z+c.z)*50),83492791)||1,m(),u.copy(a).multiplyScalar(-b/w).addScaledVector(o,v/w),h.multiplyScalar(1/M);let x=Math.min(r*.32,M*.05),S=Math.min(r*1.1,M*.1)*n,A=p?2:Math.min(8,Math.max(3,Math.ceil(w/this.unit/2.5)));for(let T=0;T<_;T++){let E=-S*(.5+.5*m()),I=M+S*(.5+.5*m()),P=m()*x,N=m()*x,F=m()*x*.8,H=m()*3,G=2+m();for(let K=0;K<=A;K++){let X=K/A;d.copy(l).addScaledVector(h,E+(I-E)*X).addScaledVector(u,P+(N-P)*X+F*Math.sin(Math.PI*X)+x*.35*Math.sin(H+X*G*6)),K&&s[T].push(f.x,f.y,f.z,d.x,d.y,d.z),f.copy(d)}}}return s}line(t,e,n,s){let r=new Wa;r.setPositions(e);let a=new kh(r,new Xa({color:n,linewidth:s}));return a.frustumCulled=!1,t.add(a),a}pageScale(t){let e=this.focus,n=this.cam;return n.isPerspectiveCamera?this.unit*Math.max(.02,t.clone().sub(n.position).dot(this.dir)/e.clone().sub(n.position).dot(this.dir)):this.unit}toLocal(t){let e=this.m.origin;return ne(t[0]-e[0],t[2]-e[2],-(t[1]-e[1]))}toWorld(t){let e=this.m.origin;return[t.x+e[0],-t.z+e[1],t.y+e[2]]}buildMarks(t,e){this.dispose(this.marks),this.front=[];let n=t.style,s=this.unit,r=s*.06,a=t.schemes[t.cur].hide,o=Object.fromEntries(t.arrowTypes.map(u=>[u.id,u])),l=Object.fromEntries(t.fillTypes.map(u=>[u.id,u])),c=df(e||t.schemes[t.cur].items),h=c.map(u=>u.kind).lastIndexOf("scatter");c.forEach((u,f)=>{if(!e&&ei(u,a))return;let d=10+f*.1,p=this.marks.children.length,_={},g=u.pts.map(m=>this.toLocal(m));if(u.kind==="arrow"){let m=o[u.type];if(!m||g.length<2)return;let y=m.width*s,M=u.vertical?0:r*(2+f*.05),v=ni(m.color).lerp(hs,n.fade*(m.heads===2||m.dash!=="solid"?.5:1)),b={pts:Sm(g,g.map((T,E)=>sr(u,E)),u.round??.7),w:y,heads:m.heads,from:v,to:ni(m.color),flat:u.vertical?this.dir.clone().cross(ne(0,1,0)).normalize():null,lift:M},w=T=>{let E=new wi({vertexColors:!0,side:ze,...T});return $T(E,m.dash),E},x=co(b);if(!x)return;if(n.halo&&m.dash==="solid"){let T=new te(co({...b,grow:s*.3,from:hs,to:hs}),this.flat(new wi({vertexColors:!0,side:ze})));T.renderOrder=d-.03,this.marks.add(T)}_.grow=T=>{let E=b.pts,I=[],P=0;for(let N=1;N<E.length;N++)P+=E[N].distanceTo(E[N-1]);P*=T;for(let N=0;N<E.length;N++){let F=N?E[N].distanceTo(E[N-1]):0;if(N&&F>=P){I.push(E[N-1].clone().lerp(E[N],F?P/F:1));break}I.push(E[N]),P-=F}return N=>co({...b,...N,pts:T<1?I:E})},_.halo={grow:s*.3,from:hs,to:hs};let S=new te(x,this.flat(w({})));S.renderOrder=d,S.userData.id=u.id,this.marks.add(S);let A=new te(x,w({transparent:!0,opacity:.3,depthFunc:va,depthWrite:!1}));A.renderOrder=10+Math.max(f,h)*.1+.03,this.marks.add(A),this.front.push([A,.8])}else if(u.kind==="area"){let m=td(u.type,l);if(!m||g.length<3)return;g=this.areaLine(u);let y=ji.triangulateShape(g.map(P=>new dt(P.x,-P.z)),[]),M=g.reduce((P,N)=>P.add(N),ne(0,0,0)).multiplyScalar(1/g.length),v=new Re,b=[],w=[],x=Math.max(...g.map(P=>P.distanceTo(M))),S=ni(m.color),A=ni(m.color).lerp(hs,.65),T=new Yt;g.forEach(P=>{b.push(P.x,P.y+r,P.z),(m.grad?T.lerpColors(S,A,P.distanceTo(M)/x):T.copy(S)).toArray(w,w.length)});let E=y.flat();if(m.grad&&YT(g,M)&&(b.push(M.x,M.y+r,M.z),w.push(S.r,S.g,S.b),E=g.flatMap((P,N)=>[N,(N+1)%g.length,g.length])),v.setAttribute("position",new Jt(b,3)),v.setAttribute("color",new Jt(w,3)),v.setAttribute("normal",new Jt(b.map((P,N)=>N%3===1?1:0),3)),v.setIndex(E),m.tex){let P=0,N=0,F=u.pts.map(mt=>this.toLocal(mt));F.forEach((mt,At)=>{let Ft=mt.distanceTo(F[(At+1)%F.length]);Ft>N&&(N=Ft,P=At)});let H=F[P],G=F[(P+1)%F.length].clone().sub(H).divideScalar(N||1),K=b.length/3,X=[],rt=ni(m.tex.fg);for(let mt=0;mt<K;mt++){let At=b[mt*3]-H.x,Ft=b[mt*3+2]-H.z;X.push(At*G.x+Ft*G.z,At*G.z-Ft*G.x)}v.setAttribute("aU",new Jt(X,2)),v.setAttribute("aT",new Jt(Array(K).fill([vo(m.tex.p),m.tex.s]).flat(),2)),v.setAttribute("aF",new Jt(Array(K).fill([rt.r,rt.g,rt.b]).flat(),3))}for(let P=0;P<E.length;P+=3){let[N,F,H]=[0,1,2].map(G=>E[P+G]*3);(b[H]-b[N])*(b[F+2]-b[N+2])-(b[F]-b[N])*(b[H+2]-b[N+2])<0&&([E[P+1],E[P+2]]=[E[P+2],E[P+1]])}v.setIndex(E);let I=new te(v,new fi({vertexColors:!0,side:ze,transparent:!0,opacity:.85,depthWrite:!1}));this.flat(this.shaded(I.material,m.tex?P=>this.textured(P):null,m.tex&&"tex")),I.receiveShadow=!0,I.renderOrder=d,I.userData.id=u.id,this.marks.add(I)}else if(u.kind==="shape"){let m=g[0],y={color:u.fill,side:ze},M,v,b=0;if(u.stand){v=this.facing(),M=new wi({...y,transparent:!0,depthTest:!1,depthWrite:!1}),b=Tm(u,m,v).low;let A=u.stem===!1?0:this.pageScale(m)*4;m.copy(this.raise(m,b+A,A,u.noLine?u.fill:u.line,d))}else v=Ny(this.normal(u.n)),m.addScaledVector(v[2],r),M=this.flat(this.shaded(new fi({...y,opacity:.9})));let{body:w,lines:x}=Tm(u,m,v);M.visible=!u.noFill;let S=new te(w,M);if(S.receiveShadow=!u.stand,S.renderOrder=d,S.userData.id=u.id,this.marks.add(S),!u.noLine){let A=this.line(this.marks,x,u.line,u.lw);u.stand?(A.material.transparent=!0,A.material.depthTest=!1):this.flat(A.material),A.renderOrder=d+.02}}else if(u.kind==="scatter")for(let m of Iy(u,g))m.userData.id=u.id,m.material.transparent=!0,m.renderOrder=d,this.marks.add(m);else if(u.kind==="text"){if(!u.text)return;let m;if(u.stand){let y=this.pageScale(g[0]),M=u.size*y,v=u.stem===!1?0:y*4,b=this.facing(),w=this.raise(g[0],M*.7+v,v,u.plate?u.bg:u.color,d);m=bm(u,w,b,M,wi),m.forEach(x=>{x.material.depthTest=!1})}else{let y=this.normal(u.n),M=g[1].clone().sub(g[0]);if(M.addScaledVector(y,-M.dot(y)),M.lengthSq()<1e-6)return;M.normalize(),M.dot(this.facing()[0])<0&&M.negate(),m=bm(u,g[0].lerp(g[1],.5).addScaledVector(y,r*2),[M,y.clone().cross(M),y],u.size*s,fi),m.forEach(v=>this.flat(v.material))}m.forEach((y,M)=>{y.userData.id=u.id,y.renderOrder=d+M*.01,this.marks.add(y)})}else if(u.kind==="pin"){let m=Mf(u,n.pin==="solid"),y=this.pageScale(g[0]),M=y*9,v=document.createElement("canvas");v.width=v.height=256,Sf(v.getContext("2d"),u.icon,{...m,fill:!u.noFill&&m.fill,line:!u.noLine&&m.line,letter:u.letter});let b=new Tr(v);b.colorSpace=Vn;let w=new qo(new Ea({map:b,depthTest:!1})),x=g[0];w.position.copy(x).add(ne(0,M,0)),w.scale.setScalar(y*7.5),w.renderOrder=d,this.marks.add(w);let S=this.line(this.marks,[x.x,x.y,x.z,x.x,x.y+M-(u.noFill?y*3.4:0),x.z],m.stem,1.4);S.material.depthTest=!1,S.material.transparent=!0,S.renderOrder=d-.03}if(e){let m=new Gn;m.userData={it:u,..._},m.add(...this.marks.children.slice(p)),this.marks.add(m)}}),this.reset()}sunBearing(){return Math.round((Math.atan2(this.dir.x,-this.dir.z)*180/Math.PI+180+42)%360)}areaLine(t){return Sm(t.pts.map(e=>this.toLocal(e)),t.pts.map((e,n)=>sr(t,n)),t.round??.7,!0)}bag(){let{base:t,marks:e,solid:n,shift:s,front:r,edgeU:a,cutScene:o,info:l,m:c,used:h,seen:u,seenCut:f,before:d,onStep:p,style:_}=this;return{base:t,marks:e,solid:n,shift:s,front:r,edgeU:a,cutScene:o,info:l,m:c,used:h,seen:u,seenCut:f,before:d,onStep:p,style:_}}mount(t){this.scene.remove(this.base,this.marks),Object.assign(this,t),this.scene.add(this.base,this.marks),this.reset()}emptyBag(){return{base:new Gn,marks:new Gn,solid:new es,shift:[],front:[],edgeU:null,cutScene:null,info:null,m:this.m,used:new Set,seen:[],seenCut:[],before:null,onStep:null,style:this.style}}drop(t){this.dispose(t.base),this.dispose(t.marks),t.solid.children.forEach(e=>e.material.dispose()),t.cutScene&&this.dispose(t.cutScene)}step(t){if(this.n>=this.max||!this.cam||!this.rt)return!1;let e=this.style,n=this.n+1;this.onStep&&this.onStep(n);let s=e.shadow*.8,r=e.ao*.8,a=Math.max(1,(s+r)/.93);s/=a,r/=a;let o=!r||n%3===1,l=r?o?(n+2)/3:n-Math.floor((n+2)/3):n,c=Yl(l,2),h=2*Math.PI*Yl(l,3),u=e.el*Math.PI/180,f=e.az*Math.PI/180,d=ne(Math.sin(f)*Math.cos(u),Math.sin(u),-Math.cos(f)*Math.cos(u));if(o){let A=d.clone().cross(ne(0,1,0)).normalize(),T=A.clone().cross(d),E=e.blur*.16*Math.sqrt(c);d.addScaledVector(A,E*Math.cos(h)).addScaledVector(T,E*Math.sin(h)).normalize()}else{let A=.04+.96*c,T=Math.sqrt(1-A*A);d.set(T*Math.cos(h),A,T*Math.sin(h))}let p=this.sun,_=this.camData.w/this.camData.h,g=Math.min(this.diag/2+1,this.unit*100*Math.max(1,_)),m=this.m.tris?ne(...[0,1,2].map(A=>(this.m.min[A]+this.m.max[A])/2)):ne(0,0,0),y=g<this.diag/2?this.focus:m,M=this.diag+g+10,v=p.shadow.camera,b=2*g/p.shadow.mapSize.x;p.target.position.copy(y),p.position.copy(y).addScaledVector(d,M),v.left=v.bottom=-g,v.right=v.top=g,v.near=.1,v.far=M*2,v.updateProjectionMatrix(),v.up.set(Math.cos(n*2.4),.01,Math.sin(n*2.4)),p.shadow.normalBias=b*2.6,p.shadow.bias=-b*.6/(M*2);let w=e.warm||0;p.color.setRGB(1,1-.05*w,1-.12*w),o||p.color.setRGB(1-.06*w,1-.06*w,1),p.intensity=Math.PI*(o?s/Math.sin(u)*(r?3:1):r/.52*1.5),this.amb.intensity=Math.PI*(1-s-r);let x=(A,T)=>{if(this.cam.isPerspectiveCamera){let E=1+T*this.unit/this.focus.distanceTo(this.cam.position);A.scale.setScalar(E),A.position.copy(this.cam.position).multiplyScalar(1-E)}else A.position.copy(this.dir).multiplyScalar(T*this.unit)};if(this.shift.forEach(([A,T,E])=>x(A,T-(E||0)*75/this.H)),this.front.forEach(([A,T])=>x(A,-T)),this.cam.setViewOffset(this.W,this.H,Yl(n,5)-.5,Yl(n,7)-.5,this.W,this.H),this.aoU.aoK.value=e.face||0,(e.face||this.edgeU||this.marks.children.length)&&(this.gl.setRenderTarget(this.pre),this.gl.setClearColor(0,0),this.gl.render(this.solid,this.cam)),e.face){let A=this.aoMat.uniforms;A.dep.value=this.pre.depthTexture,A.nor.value=this.pre.texture,A.P.value=this.cam.projectionMatrix,A.Pi.value=this.cam.projectionMatrixInverse,A.radius.value=e.reach*this.unit,A.seed.value=n,A.rows.value=this.ao.height,this.quad.material=this.aoMat,this.gl.setRenderTarget(this.ao),this.quad.render(this.gl)}if(this.edgeU){let A=this.edgeU,T=this.pre.height/this.H;if(A.nor.value=this.pre.texture,A.P.value=this.cam.projectionMatrix,A.Pi.value=this.cam.projectionMatrixInverse,A.cuts.value=this.cutScene?1:0,A.cut.value=this.cutRT.texture,this.cutScene){let E=this.gl;E.autoClear=!1,E.setRenderTarget(this.cutRT),E.setClearColor(0,1),E.clear(!0,!1,!1),E.render(this.cutScene,this.cam),E.autoClear=!0}A.r.value=Math.max(1,e.sil*.25*T),A.seed.value=Yl(n,2),A.wob.value=(e.sketch||0)*this.H*.009*T,A.cell.value=this.H*.08*T}this.before&&this.before(),this.gl.setRenderTarget(this.rt),this.gl.render(this.scene,this.cam),this.cam.clearViewOffset();let S=this.blend.uniforms;return S.a.value=this.acc[0].texture,S.b.value=this.rt.texture,S.k.value=1/n,this.quad.material=this.blend,this.gl.setRenderTarget(this.acc[1]),this.quad.render(this.gl),this.acc.reverse(),this.n=n,t||this.present(),!0}present(){this.out.uniforms.a.value=this.acc[0].texture,this.out.uniforms.fade.value=+this.style.vignette,this.quad.material=this.out,this.gl.setRenderTarget(null),this.quad.render(this.gl)}aim(t,e){return this.ray.setFromCamera(new dt(t/this.W*2-1,1-e/this.H*2),this.cam),this.ray}hit(t,e,n){if(!this.pick)return null;for(let s of this.aim(t,e).intersectObject(this.pick)){let r=Math.floor(this.pick.geometry.index.getX(s.faceIndex*3)/3),a=this.m.triFace[r],o=this.info[a].mode;if(!(o==="h"||n&&o==="x"))return{point:s.point,face:a,part:this.m.faces[a].part,tri:r}}return null}ends2(t){let e=zi(this.m).pos,n=t*6,s=this.flatM||(this.flatM=new Bt),r=s.elements,a=[];this.flatN!==this.cam&&(s.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse),this.flatN=this.cam);for(let o of[n,n+3]){let l=e[o],c=e[o+1],h=e[o+2],u=r[3]*l+r[7]*c+r[11]*h+r[15];if(u<=1e-6)return null;a.push(((r[0]*l+r[4]*c+r[8]*h+r[12])/u+1)/2*this.W,(1-(r[1]*l+r[5]*c+r[9]*h+r[13])/u)/2*this.H)}return a}lineSeen(t,e=[.5,.15,.85]){let n=zi(this.m).pos,s=t*6,r=ne();return e.some(a=>{r.set(n[s]+(n[s+3]-n[s])*a,n[s+1]+(n[s+4]-n[s+1])*a,n[s+2]+(n[s+5]-n[s+2])*a);let[o,l]=this.project(r);if(o<0||l<0||o>this.W||l>this.H)return!1;let c=this.hit(o,l,!0);return!c||r.sub(c.point).dot(this.dir)<.05+this.unit*.3})}lineAt(t,e,n,s=9){let r=[];for(let o of n){let l=this.ends2(o);if(!l)continue;let[c,h,u,f]=l;if(Math.max(c,u)<t-s||Math.min(c,u)>t+s||Math.max(h,f)<e-s||Math.min(h,f)>e+s)continue;let d=u-c,p=f-h,_=Math.min(1,Math.max(0,((t-c)*d+(e-h)*p)/(d*d+p*p||1))),g=Math.hypot(c+d*_-t,h+p*_-e);g<s&&r.push([g,o,_])}r.sort((o,l)=>o[0]-l[0]);let a=r.find(([,o,l])=>this.lineSeen(o,[l,Math.min(.98,l+.02),Math.max(.02,l-.02)]));return a?a[1]:null}linesIn(t,e,n,s,r,a){let o=(l,c)=>l>=t&&l<=n&&c>=e&&c<=s;return r.filter(l=>{let c=this.ends2(l);if(!c)return!1;let[h,u,f,d]=c;if(o(h,u)&&o(f,d))return this.lineSeen(l);if(!a)return!1;let p=0,_=1;for(let[g,m]of[[h-f,h-t],[f-h,n-h],[u-d,u-e],[d-u,s-u]])if(g)g<0?p=Math.max(p,m/g):_=Math.min(_,m/g);else if(m<0)return!1;return p<=_&&this.lineSeen(l,[(p+_)/2,p,_])})}unitPath({tris:t}){let e=new Bt().multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse),n=new me,s=this.m.pos,r=this.W,a=this.H,o=(c,h)=>(n.set(c[h],c[h+1],c[h+2],1).applyMatrix4(e),n.w>1e-6?[Math.round((n.x/n.w+1)*r*5)/10,Math.round((1-n.y/n.w)*a*5)/10]:null),l="";if(t.length>3e4){let c=[];for(let f of t)for(let d=0;d<9;d+=3){let p=o(s,f*9+d);p&&c.push(p)}c.sort((f,d)=>f[0]-d[0]||f[1]-d[1]);let h=f=>{let d=[];for(let p of f){for(;d.length>1;){let[_,g]=d.slice(-2);if((g[0]-_[0])*(p[1]-_[1])-(g[1]-_[1])*(p[0]-_[0])<=0)d.pop();else break}d.push(p)}return d.slice(0,-1)},u=[...h(c),...h(c.reverse())];u.length&&(l="M"+u.join("L")+"Z")}else for(let c of t){let h=o(s,c*9),u=o(s,c*9+3),f=o(s,c*9+6);if(!h||!u||!f)continue;let d=(u[0]-h[0])*(f[1]-h[1])-(u[1]-h[1])*(f[0]-h[0]);Math.abs(d)>.01&&(l+=d>0?`M${h}L${u}L${f}Z`:`M${h}L${f}L${u}Z`)}return l}facing(){return[0,1,2].map(t=>ne().setFromMatrixColumn(this.cam.matrixWorld,t))}raise(t,e,n,s,r){let a=Math.max(.25,this.facing()[1].y);if(n){let o=this.line(this.marks,[t.x,t.y,t.z,t.x,t.y+n/a,t.z],s,1.4);o.material.depthTest=!1,o.material.transparent=!0,o.renderOrder=r-.03}return t.clone().add(ne(0,e/a,0))}onSurface(t,e,n,s){return this.aim(t,e).ray.intersectPlane(new fn().setFromNormalAndCoplanarPoint(this.normal(n),s),ne())}normal(t){return t?ne(t[0],t[2],-t[1]):ne(0,1,0)}surface(t,e){let n=this.hit(t,e);if(!n)return null;let[s,r,a]=[0,1,2].map(l=>ne().fromArray(this.m.pos,n.tri*9+l*3)),o=r.sub(s).cross(a.sub(s)).normalize();return o.dot(this.ray.ray.direction)>0&&o.negate(),{point:n.point,n:[o.x,-o.z,o.y].map(l=>Math.round(l*1e5)/1e5),rot:o.y>.98?this.bearing(n):0}}bearing(t){let e=[0,1,2].map(s=>ne().fromArray(this.m.pos,t.tri*9+s*3)),n=e.map((s,r)=>e[(r+1)%3].clone().sub(s)).sort((s,r)=>s.length()-r.length())[1];return Math.hypot(n.x,n.z)<.001?0:Math.round((Math.atan2(-n.z,n.x)*180/Math.PI+360)%90*10)/10}markAt(t,e,n){for(let s of[0,4,8])for(let r=0;r<(s?8:1);r++){let a=this.markHit(t+s*Math.cos(r*.785),e+s*Math.sin(r*.785),s?n.filter(o=>o.kind==="arrow"):n);if(a)return a}return null}extent(t){let e=[],n=(s,r=0)=>{let a=this.project(s);e.push([a[0]-r,a[1]-r],[a[0]+r,a[1]+r])};if(t.kind==="pin"){let s=this.toLocal(t.pts[0]);n(s),n(s.clone().add(ne(0,this.pageScale(s)*9,0)),this.H*.038)}else{let s=ne(),r=new Bt;for(let a of this.marks.children)if(a.userData.id===t.id){let o=a.geometry;if(a.isInstancedMesh){o.computeBoundingBox();let{min:l,max:c}=o.boundingBox;for(let h=0;h<a.count;h++)a.getMatrixAt(h,r),n(s.copy(l).applyMatrix4(r)),n(s.copy(c).applyMatrix4(r))}else{let l=o.attributes.position;for(let c=0;c<l.count;c++)n(s.fromBufferAttribute(l,c).applyMatrix4(a.matrix))}}}return[Math.min(...e.map(s=>s[0])),Math.min(...e.map(s=>s[1])),Math.max(...e.map(s=>s[0])),Math.max(...e.map(s=>s[1]))]}overlaps(t,e){let n=this.extent(t),s=this.extent(e);return n[0]<s[2]&&s[0]<n[2]&&n[1]<s[3]&&s[1]<n[3]}markHit(t,e,n){let s=[];for(let r of n)if(r.kind==="pin"){let a=this.toLocal(r.pts[0]),o=a.clone().add(ne(0,this.pageScale(a)*9,0)),l=this.project(o);Math.hypot(l[0]-t,l[1]-e)<this.H*.038&&s.push(r)}for(let r of this.aim(t,e).intersectObjects(this.marks.children.filter(a=>a.userData.id))){let a=n.find(o=>o.id===r.object.userData.id);a&&s.push(a)}return s.length?s.sort((r,a)=>a.z-r.z)[0].id:null}onPlane(t,e,n){return this.aim(t,e).ray.intersectPlane(new fn(ne(0,1,0),-n),ne())}onVertical(t,e,n){let s=this.dir.clone().setY(0);if(s.lengthSq()<1e-6)return null;let r=this.aim(t,e).ray.intersectPlane(new fn().setFromNormalAndCoplanarPoint(s.normalize(),n),ne());return r?ne(n.x,r.y,n.z):null}snap(t,e,n){let s=null,r=9;for(let a=0;a<3;a++){let o=ne().fromArray(this.m.pos,t.tri*9+a*3),l=this.project(o),c=Math.hypot(l[0]-e,l[1]-n);c<r&&(r=c,s=o)}return s}project(t){let e=t.clone().project(this.cam);return[(e.x+1)/2*this.W,(1-e.y)/2*this.H]}},uo=(i,t)=>`f:${i.alias?"":i.key}:${t.pid}`,YT=(i,t)=>{let e=0;return i.every((n,s)=>{let r=i[(s+1)%i.length],a=Math.sign((n.x-t.x)*(r.z-t.z)-(r.x-t.x)*(n.z-t.z));return e||(e=a),a===e&&a!==0})};function $T(i,t){if(t==="solid")return;let e=t==="dashed"?"mod(vD.x,3.2)>2.":"length(vec2(mod(vD.x,1.8)-.9,vD.y))>.5";i.onBeforeCompile=n=>{n.vertexShader=`attribute vec3 ds;varying vec3 vD;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vD=ds;`),n.fragmentShader=`varying vec3 vD;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(vD.z<.5&&${e})discard;`)},i.customProgramCacheKey=()=>t}function Am(i,t,e=""){let n=i.parts[t.part],s=()=>Cm(i,uo(n,i.faces[t.face]),"face",[t.face]);if(n.alias)return s();let r=e&&(n.key===e||n.key.startsWith(e+"/"));if(r&&n.key===e)return s();let a=r?e.length+1:0,o=n.key.indexOf("/",a),l=o<0?n.key:n.key.slice(0,o);return Em(i,l)}var Dy=(i,t)=>Cm(i,i.parts[t].key,"body",i.faces.flatMap((e,n)=>e.part===t?[n]:[]),[t]);function Em(i,t){let e=i.parts.flatMap((s,r)=>!s.alias&&(s.key===t||s.key.startsWith(t+"/"))?[r]:[]),n=new Set(e);return Cm(i,t,"group",i.faces.flatMap((s,r)=>n.has(s.part)?[r]:[]),e)}function Cm(i,t,e,n,s=[]){let r=new Set(n),a=[];for(let o=0;o<i.tris;o++)r.has(i.triFace[o])&&a.push(o);return{k:t,kind:e,faces:n,parts:s,part:i.faces[n[0]]?i.faces[n[0]].part:s[0],tris:a}}var ZT=(i,t,e)=>{if(t.kind==="face")return e===t.k;if(t.kind==="group")return e===t.k||e.startsWith(t.k+"/")||e.startsWith(`f:${t.k}:`)||e.startsWith(`f:${t.k}/`);let n=i.parts[t.part];return n.alias.includes(e)||t.faces.some(s=>uo(n,i.faces[s])===e)};function Uy(i,t,e,n,s,r){let a=t,o={type:["t"],x:["m"],h:["m"],solid:["m"],none:["t","m"]}[n];for(let l of Object.keys(a))if(ZT(i,e,l)){a[l]={...a[l]};for(let c of o)delete a[l][c];Object.keys(a[l]).length||delete a[l]}if(n==="type")a[e.k]={...a[e.k],t:s};else if(n==="x"||n==="h")a[e.k]={...a[e.k],m:n};else{let l=r(e.part,e.kind==="face"?e.faces[0]:null,a);for(let c of o)l[c]&&(a[e.k]={...a[e.k],[c]:""})}}var Br={vol:{rise:"\u05E2\u05D5\u05DC\u05D4 \u05DE\u05D4\u05E7\u05E8\u05E7\u05E2",floors:"\u05E7\u05D5\u05DE\u05D4 \u05D0\u05D7\u05E8 \u05E7\u05D5\u05DE\u05D4",stretch:"\u05E0\u05DE\u05EA\u05D7 \u05DC\u05D2\u05D5\u05D1\u05D4",drop:"\u05E0\u05D5\u05D7\u05EA \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",pop:"\u05E7\u05D5\u05E4\u05E5 \u05DC\u05DE\u05E7\u05D5\u05DD",slide:"\u05DE\u05D7\u05DC\u05D9\u05E7 \u05DE\u05D4\u05E6\u05D3",draw:"\u05DE\u05E9\u05D5\u05E8\u05D8\u05D8 \u05D5\u05DE\u05EA\u05DE\u05DC\u05D0",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},size:{smooth:"\u05E9\u05D9\u05E0\u05D5\u05D9 \u05E8\u05E6\u05D9\u05E3",spring:"\u05E7\u05E4\u05D9\u05E6\u05D9",floors:"\u05D1\u05DE\u05D3\u05E8\u05D2\u05D5\u05EA"},paint:{up:"\u05DE\u05DC\u05DE\u05D8\u05D4 \u05DC\u05DE\u05E2\u05DC\u05D4",down:"\u05DE\u05DC\u05DE\u05E2\u05DC\u05D4 \u05DC\u05DE\u05D8\u05D4",side:"\u05DE\u05E6\u05D3 \u05DC\u05E6\u05D3",center:"\u05DE\u05D4\u05D0\u05DE\u05E6\u05E2 \u05D4\u05D7\u05D5\u05E6\u05D4",fade:"\u05D4\u05EA\u05D7\u05DC\u05E4\u05D5\u05EA \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},area:{spread:"\u05E0\u05E4\u05E8\u05E9 \u05DE\u05D4\u05DE\u05E8\u05DB\u05D6",pop:"\u05E7\u05D5\u05E4\u05E5 \u05DC\u05DE\u05E7\u05D5\u05DD",drop:"\u05E0\u05D5\u05D7\u05EA \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},arrow:{draw:"\u05DE\u05E6\u05D8\u05D9\u05D9\u05E8 \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05E7\u05D5",pop:"\u05D2\u05D3\u05DC \u05DE\u05D4\u05D0\u05DE\u05E6\u05E2",drop:"\u05E0\u05D5\u05D7\u05EA \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},plant:{pop:"\u05E6\u05E6\u05D9\u05DD \u05D1\u05D6\u05D4 \u05D0\u05D7\u05E8 \u05D6\u05D4",grow:"\u05E6\u05D5\u05DE\u05D7\u05D9\u05DD \u05D9\u05D7\u05D3",drop:"\u05E0\u05D5\u05D7\u05EA\u05D9\u05DD \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},sign:{pop:"\u05E7\u05D5\u05E4\u05E5 \u05DC\u05DE\u05E7\u05D5\u05DD",drop:"\u05E0\u05D5\u05D7\u05EA \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",slide:"\u05DE\u05D7\u05DC\u05D9\u05E7 \u05DE\u05D4\u05E6\u05D3",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},out:{sink:"\u05E9\u05D5\u05E7\u05E2",shrink:"\u05DE\u05EA\u05DB\u05D5\u05D5\u05E5",fly:"\u05E2\u05E3 \u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05E0\u05E2\u05DC\u05DD \u05D1\u05D4\u05D3\u05E8\u05D2\u05D4"},line:{close:"\u05E0\u05E1\u05D2\u05E8 \u05E1\u05D1\u05D9\u05D1",both:"\u05DE\u05E9\u05E0\u05D9 \u05D4\u05E6\u05D3\u05D3\u05D9\u05DD",up:"\u05DE\u05DC\u05DE\u05D8\u05D4 \u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"}},Tf={build:["\u05D1\u05E0\u05D9\u05D9\u05D4",{vol:"rise",size:"smooth",paint:"up",area:"spread",arrow:"draw",plant:"pop",sign:"pop",out:"sink",line:"close"}],draw:["\u05E9\u05E8\u05D8\u05D5\u05D8",{vol:"draw",size:"smooth",paint:"side",area:"spread",arrow:"draw",plant:"grow",sign:"fade",out:"fade",line:"both"}],land:["\u05E0\u05D7\u05D9\u05EA\u05D4",{vol:"drop",size:"spring",paint:"down",area:"drop",arrow:"drop",plant:"drop",sign:"drop",out:"fly",line:"close"}],calm:["\u05E8\u05D2\u05D5\u05E2",{vol:"fade",size:"smooth",paint:"fade",area:"fade",arrow:"fade",plant:"fade",sign:"fade",out:"fade",line:"fade"}]};function rr(i,t,e,n){let s=(i.schemes[t].vid||{}).fx||{},r=o=>o&&Br[e][o],a=n!==void 0&&s[e+"/"+n];return r(a)?a:r(s[e])?s[e]:(Tf[(i.video||{}).style]||Tf.build)[1][e]}var Af=i=>Math.min(1,Math.max(0,i)),xi=i=>(i=Af(i),i*i*(3-2*i)),Rm=i=>(i=Af(i),i<=0?0:1+2.4*(i-1)**3+1.4*(i-1)**2),ho=i=>{if(i=Af(i),i<.62)return(i/.62)**2;let t=(i-.62)/.38;return 1-.07*Math.sin(Math.PI*Math.min(1,t*1.5))*(t<.667?1:0)},Pm="#1f2a33",Fy="#d2512c",JT="#f1ede7";function Im(i,t,e,n){let s=i.getContext("2d"),r=i.width,a=i.height,o=a/60;s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,r,a),s.setTransform(o,0,0,o,r/2,0),s.lineJoin=s.lineCap="round";let l=(m,y,M=Pm,v=1.1)=>{s.beginPath(),m.forEach((b,w)=>w?s.lineTo(...b):s.moveTo(...b)),s.closePath(),y&&(s.fillStyle=y,s.fill()),M&&(s.strokeStyle=M,s.lineWidth=v,s.stroke())},c=(m,y,M)=>[(m-y)*.87,47+(m+y)*.5-M],h=()=>l([c(-17,-17,0),c(17,-17,0),c(17,17,0),c(-17,17,0)],"#e3e7ea",null),u=(m,y,M=0,v=[JT,"#d9d4cd","#c3beb7"],b=Pm)=>{y<=.2||m<=.2||(l([c(-m,m,M),c(m,m,M),c(m,m,M+y),c(-m,m,M+y)],v[1],b),l([c(m,m,M),c(m,-m,M),c(m,-m,M+y),c(m,m,M+y)],v[2],b),l([c(-m,-m,M+y),c(m,-m,M+y),c(m,m,M+y),c(-m,m,M+y)],v[0],b))},f=["#e2714f",Fy,"#a83f21"],d=Af(n),p=xi(d),_=Rm(d),g=(1-ho(d))*60;if(h(),t==="vol"||t==="out"){let m=t==="out"?1-d:d,y={sink:"rise",shrink:"pop",fly:"drop"}[e]||e;if((y==="rise"||y==="stretch")&&(u(11,26*xi(m)),y==="stretch"&&m>.1))for(let M of[1,2]){let v=26*xi(m)*M/3;s.beginPath(),s.moveTo(...c(-11,11,v)),s.lineTo(...c(11,11,v)),s.lineTo(...c(11,-11,v)),s.stroke()}if(y==="floors"){let M=Math.min(4,m*4.6);for(let v=0;v<4;v++){let b=xi(M-v);b>0&&u(11,6.5*b,v*6.5)}}if(y==="drop"&&u(11,26,t==="out"?xi(d)*60:g),y==="pop"){let M=t==="out"?xi(m):_;u(11*M,26*M)}if((y==="slide"||y==="fade")&&(s.globalAlpha=xi(m),s.translate(y==="slide"?(1-xi(m))*26:0,0),u(11,26)),y==="draw"){let M=[[[-11,11,0],[11,11,0]],[[11,11,0],[11,-11,0]],[[-11,11,0],[-11,11,26]],[[11,11,0],[11,11,26]],[[11,-11,0],[11,-11,26]],[[-11,11,26],[11,11,26]],[[11,11,26],[11,-11,26]],[[-11,11,26],[-11,-11,26]],[[-11,-11,26],[11,-11,26]]],v=xi(m/.6);if(s.globalAlpha=xi((m-.5)/.5),u(11,26,0,void 0,null),s.globalAlpha=1,s.strokeStyle=Pm,s.lineWidth=1.1,v>0)for(let[b,w]of M)s.beginPath(),s.moveTo(...c(...b)),s.lineTo(...c(...b.map((x,S)=>x+(w[S]-x)*v))),s.stroke()}}else if(t==="size"){let m=e==="spring"?Rm(d):e==="floors"?Math.floor(d*4)/4+xi(d*4%1)/4:p;u(11,10+18*m)}else if(t==="paint"){u(11,26),s.save(),s.beginPath();let m=20;e==="up"&&s.rect(-m,60-52*d,2*m,60),e==="down"&&s.rect(-m,6,2*m,54*d),e==="side"&&s.rect(-m,0,2*m*d,60),e==="center"&&s.rect(-m*d,0,2*m*d,60),e==="fade"&&(s.globalAlpha=p,s.rect(-m,0,2*m,60)),s.clip(),u(11,26,0,f),s.restore()}else if(t==="line"){u(11,26);let m=[c(11,11,0),c(-11,11,0),c(-11,11,26),c(-11,-11,26),c(11,-11,26),c(11,-11,0),c(11,11,0)],y=(M,v)=>{let b=M.slice(1).reduce((w,x,S)=>w+Math.hypot(x[0]-M[S][0],x[1]-M[S][1]),0)*v;if(!(b<=0)){s.beginPath(),s.moveTo(...M[0]);for(let w=1;w<M.length&&b>0;w++){let x=Math.hypot(M[w][0]-M[w-1][0],M[w][1]-M[w-1][1]),S=Math.min(1,b/x);s.lineTo(M[w-1][0]+(M[w][0]-M[w-1][0])*S,M[w-1][1]+(M[w][1]-M[w-1][1])*S),b-=x}s.stroke()}};s.strokeStyle="#111",s.lineWidth=3,e==="close"&&y(m,p),e==="both"&&(y(m.slice(0,4),p),y([...m].reverse().slice(0,4),p)),e==="up"&&(s.beginPath(),s.rect(-20,60-56*p,40,60),s.clip(),y(m,1)),e==="fade"&&(s.globalAlpha=p,y(m,1))}else{let m=t==="plant"?[-11,0,11]:[0];(e==="fade"||e==="slide")&&(s.globalAlpha=p),m.forEach((y,M)=>{let v=t==="plant"&&e!=="fade"&&e!=="grow"?(d-M*.25)/.5:d,b={fade:1,slide:1,drop:1,draw:1,grow:xi(v),spread:xi(v)}[e]??Rm(v);if(b<=0||e==="drop"&&v<=0)return;s.save();let[w,x]=c(y,-y*.2,0);if(s.translate(w+(e==="slide"?(1-p)*24:0),x-(e==="drop"?(1-ho(v))*60:0)),s.scale(b,b),t==="plant"&&(s.strokeStyle="#5d524a",s.lineWidth=1.6,s.beginPath(),s.moveTo(0,0),s.lineTo(0,-9),s.stroke(),s.fillStyle="#5f8f86",s.beginPath(),s.arc(0,-13,5.6,0,7),s.fill()),t==="area"&&l([[-20,0],[-2,-10],[19,0],[1,10]],"#7fb069",null),t==="sign"&&(s.strokeStyle="#2f7f9e",s.lineWidth=1.4,s.beginPath(),s.moveTo(0,0),s.lineTo(0,-16),s.stroke(),s.fillStyle="#2f7f9e",s.beginPath(),s.arc(0,-24,9,0,7),s.fill(),s.fillStyle="#fff",s.beginPath(),s.arc(0,-24,3.4,0,7),s.fill()),t==="arrow"){let S=e==="draw"?Math.max(.05,p):1,A=-22+40*S,T=10-20*S;s.strokeStyle=s.fillStyle=Fy,s.lineWidth=5,s.lineCap="butt",s.beginPath(),s.moveTo(-22,10),s.lineTo(A-5,T+2.5),s.stroke(),s.save(),s.translate(A,T),s.rotate(-.464),s.beginPath(),s.moveTo(5,0),s.lineTo(-6,-7),s.lineTo(-6,7),s.fill(),s.restore()}s.restore()})}}var ar=(i,t,e)=>new U(i,t,e),zr=i=>new Yt(i),Ef=zr("#ffffff"),$l=1024,fs=4,Ls=i=>Math.min(1,Math.max(0,i)),ii=i=>(i=Ls(i),i*i*i*(i*(i*6-15)+10)),Dm=i=>{i=Ls(i);let t=1.4;return i<=0?0:1+(t+1)*(i-1)**3+t*(i-1)**2},By=i=>(i=Ls(i),i>=1?1:1-Math.cos(i*14)*Math.exp(-5.5*i)*(1-i)),Um=(i,t)=>{i=Ls(i);let e=Math.min(14,Math.max(2,Math.round(t/3))),n=Math.floor(i*e);return i>=1?1:(n+ii((i*e-n)*1.5))/e},kr={out:["\u05DE\u05D4 \u05E9\u05D9\u05D5\u05E8\u05D3",.5],vol:["\u05E0\u05E4\u05D7\u05D9\u05DD",1.7],size:["\u05D2\u05D5\u05D1\u05D4",1.4],paint:["\u05E6\u05D1\u05D9\u05E2\u05D4",1],area:["\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05E0\u05D9\u05DD",.8],arrow:["\u05D7\u05E6\u05D9\u05DD",1.1],plant:["\u05E2\u05E6\u05D9\u05DD \u05D5\u05D0\u05E0\u05E9\u05D9\u05DD",.9],sign:["\u05E1\u05D9\u05DE\u05D5\u05E0\u05D9\u05DD \u05D5\u05D8\u05E7\u05E1\u05D8",.7],line:["\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8",1.2]},KT=i=>({area:"area",arrow:"arrow",scatter:"plant"})[i.kind]||"sign",zy=`uniform highp sampler2D anim;uniform float far;uniform vec3 aside;bool aOff;float aFade;float aDraw;
vec4 aRow(float i,int r){int k=int(i+.5)*${fs}+r;return texelFetch(anim,ivec2(k%${$l},k/${$l}),0);}
vec3 aMove(vec3 p,float i){vec4 a=aRow(i,0),b=aRow(i,1);float v=b.y;aOff=false;aFade=1.;aDraw=1.;
  if(abs(b.x)<.5){p.y=mix(a.x*p.y+a.y,p.y,v);return p;}
  if(v<=0.){aOff=true;return p;}
  int f=int(aRow(i,2).y+.5);
  if(f==0){float top=mix(a.z,a.w,v);aOff=top<b.z-.001;p.y=min(p.y,top);}
  else if(f==1)p.y+=(1.-v)*far;
  else if(f==2)p.y=a.z+(p.y-a.z)*v;
  else if(f==3){vec3 c=vec3(aRow(i,3).x,a.z,aRow(i,3).y);p=c+(p-c)*v;}
  else if(f==4){p+=aside*(1.-v);aFade=v;}
  else if(f==5)aFade=v;
  else{aDraw=min(1.,v/.6);aFade=clamp((v-.5)*2.,0.,1.);}
  return p;}
`,jT={rise:0,floors:0,sink:0,drop:1,fly:1,stretch:2,pop:3,shrink:3,slide:4,fade:5,draw:6},QT={up:0,down:1,side:2,center:3,fade:4},ky=`uniform float seed;float aGrain(){return fract(seed+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))));}
`,Vy=`attribute vec3 aX;attribute float aZ;varying vec3 vX;varying vec2 vY;
`+zy,Hy="vec4 aR=aRow(aX.x,2);float aW=aR.z<.5?aX.y:aR.z<1.5?1.-aX.y:aR.z<2.5?aZ:aZ;vX=vec3(aR.x,aW,aX.z);vY=vec2(aFade,aR.z>3.5?2.:aR.z>2.5?1.:0.);",tA=`float aP=vY.y>.5&&vY.y<1.5?abs(vX.y-.5)*2.:vX.y;float aShow=vX.x>=1.?1.:vX.x<=0.?0.:vY.y>1.5?vX.x:smoothstep(aP-.004,aP+.004,vX.x*1.01-.005);
`,Gy=i=>tA+(i?"float aT=.5;":"float aT=vY.y>1.5?1.-aGrain():.5;")+`if(vX.z>.5&&aShow<aT||vX.z<-.5&&aShow>=aT||vY.x<1.&&vY.x<=${i?".5":"aGrain()"})discard;
`;function Cf(i,t,e,n,s){Object.assign(i.uniforms,t),i.vertexShader=Vy+(e?`attribute vec3 aC;varying vec3 vA;
`:"")+(e&&n?`attribute vec2 aU;attribute vec2 aT;attribute vec3 aF;attribute vec2 aT0;attribute vec3 aF0;varying vec2 vU;varying vec4 vT;varying vec3 vF;varying vec3 vF0;
`:"")+i.vertexShader.replace("#include <begin_vertex>","vec3 transformed=aMove(position,aX.x);"+Hy+(e?"vA=aC;":"")+(e&&n?"vU=aU;vT=vec4(aT,aT0);vF=aF;vF0=aF0;":"")).replace("#include <project_vertex>",`#include <project_vertex>
if(aOff)gl_Position=vec4(2.,2.,2.,1.);`),i.fragmentShader=`varying vec3 vX;varying vec2 vY;
`+ky+(e?`varying vec3 vA;
`:"")+(e&&n?`varying vec2 vU;varying vec4 vT;varying vec3 vF;varying vec3 vF0;
`+Mo:"")+i.fragmentShader.replace("void main() {",`void main() {
`+Gy(s)),e&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>","{vec3 b=vColor.rgb,a=vA;"+(n?"if(vT.x>-.5)b=mix(b,vF,pattern(floor(vT.x+.5),vU/vT.y));if(vT.z>-.5)a=mix(a,vF0,pattern(floor(vT.z+.5),vU/vT.w));":"")+"diffuseColor.rgb*=mix(a,b,aShow);}"))}var Lm=(i,t,e)=>(i.onBeforeCompile=t,i.customProgramCacheKey=()=>e,i),eA=`uniform sampler2D mask;uniform vec2 res,mid;uniform vec2 tall;uniform float r,t,how;uniform vec3 color;
void main(){vec2 d=gl_FragCoord.xy-mid;float a=fract(atan(-d.x,-d.y)/6.28318+1.);if(how>.5&&how<1.5)a=min(a,1.-a)*2.;if(how>1.5&&how<2.5)a=(gl_FragCoord.y-tall.x)/(tall.y-tall.x)*.96+.02;if(how<2.5&&a>t)discard;
  float lo=1.,hi=0.;for(int i=0;i<24;i++){float w=float(i)*(i<16?.3927:.7854),q=i<16?r:r*.5;float m=texture2D(mask,(gl_FragCoord.xy+vec2(cos(w),sin(w))*q)/res).r;lo=min(lo,m);hi=max(hi,m);}
  if(hi-lo<.5)discard;gl_FragColor=vec4(color,how>2.5?min(1.,t):1.);}`;function Rf(i,t){let e=xm(i),n=new Map,s=r=>i.parts[r].y1>=i.parts[r].y0;for(let r of t){let a=i.parts[r],o=a.alias?[a.key]:gf(a),l=o.find(c=>e.get(c).parts.every(h=>t.has(h)||!s(h)))||o[o.length-1];n.has(l)||n.set(l,[]),n.get(l).push(r)}return[...n].map(([r,a])=>({k:r,l:a}))}var Zl=({id:i,z:t,seed:e,...n})=>JSON.stringify(n),Oy=i=>i.items.filter(t=>!ei(t,i.hide)).map(t=>t.kind==="scatter"?{...t,seed:Zl(t)}:t),Wy=(i,t)=>t&&!(i.fillTypes.find(e=>e.id===t)||{}).hide;function Xy(i,t){let e=i.m0,n=new Set;for(let s of t.schemes){let r=Or(e,s.paint);e.faces.forEach((a,o)=>{let l=e.parts[a.part];if(n.has(a.part)||l.y1-l.y0<.5)return;let c=i.look(a.part,o,s.paint);(Wy(t,c.t)||r[a.part][0]!==1)&&n.add(a.part)})}return n}var nA=i=>{let t=new Map;for(let e of i.schemes)for(let n of new Set(e.items.filter(s=>!ei(s,e.hide)).map(Zl)))t.set(n,(t.get(n)||0)+1);return e=>i.schemes.length>1&&t.get(e)===i.schemes.length};function qy(i,t,e,n){let s=t.schemes[e],r=i.m0,a=t.style,o={arrow:!0,color:"#d2232a",line:!0,order:"seq",...t.video},l=i.bag(),c=t.schemes[e-1],h,u=!e,f=Oy(s);if(u){c={...s,paint:Object.fromEntries(Object.entries(s.paint).map(([m,y])=>[m,Wy(t,y.t)?{...y,t:void 0}:y]))};let g=nA(t);h=f.filter(m=>g(Zl(m)))}else h=Oy(c);let d=Or(r,c.paint),p=Or(r,s.paint),_=i.emptyBag();i.mount(_),i.style=a;try{let g=new Set,m=new Set,y=i.faceInfo(t,c,g),M=i.faceInfo(t,s,m),v=r.parts.length;u&&r.faces.forEach((z,D)=>{n.has(z.part)&&(y[D]={...y[D],mode:"h"})});let b=new Uint8Array(v),w=new Uint8Array(v),x=new Int8Array(v);r.faces.forEach((z,D)=>{y[D].mode!=="h"&&(b[z.part]=1),M[D].mode!=="h"&&(w[z.part]=1)});let S=new Set,A=new Set,T=new Set;r.parts.forEach((z,D)=>{let $=z.y1-z.y0>.3;$&&!b[D]&&w[D]?(x[D]=1,S.add(D),d[D]=p[D]):$&&b[D]&&!w[D]?(x[D]=-1,A.add(D),p[D]=d[D]):(Math.abs(d[D][0]-p[D][0])>1e-6||Math.abs(d[D][1]-p[D][1])>1e-4)&&T.add(D)});let E=p.some(z=>z[0]!==1||z[1])?xf(r,p):r;_.m=i.m=E;let I=i.facing()[0],P=i.faceInfo(t,{...s,paint:{},hide:{}},new Set),N=(z,D)=>z.mode===D.mode&&z.top.equals(D.top)&&!z.grad==!D.grad&&JSON.stringify(z.tex||0)===JSON.stringify(D.tex||0),F=new Uint8Array(r.faces.length),H=new Uint8Array(v),G=new Float32Array(F.length).fill(1/0),K=new Float32Array(F.length).fill(-1/0),X=G.slice(),rt=K.slice();r.faces.forEach((z,D)=>{let $=x[z.part];$>0?y[D]={...P[D],mode:M[D].mode}:$<0&&(M[D]=y[D]),!N(y[D],M[D])&&(y[D].mode!=="h"||M[D].mode!=="h")&&(F[D]=1)});let mt=new Set;r.faces.forEach((z,D)=>{F[D]&&mt.add(z.part)});for(let z=0;z<E.tris;z++){let D=E.triFace[z];if(F[D])for(let $=z*9;$<z*9+9;$+=3){let st=E.pos[$]*I.x+E.pos[$+1]*I.y+E.pos[$+2]*I.z,ot=E.pos[$+1];st<G[D]&&(G[D]=st),st>K[D]&&(K[D]=st),ot<X[D]&&(X[D]=ot),ot>rt[D]&&(rt[D]=ot)}}r.faces.forEach((z,D)=>{F[D]&&rt[D]-X[D]>.3&&(H[z.part]=1)});let At=z=>z.reduce((D,$)=>[Math.min(D[0],E.parts[$].y0),Math.max(D[1],E.parts[$].y1)],[1/0,-1/0]),Ft=({k:z,l:D})=>{let[$,st]=At(D),ot=D.reduce((Ct,zt)=>E.parts[zt].y1>E.parts[Ct].y1?zt:Ct,D[0]);return{k:z,l:D,a:$,b:st,top:ot}},at=new Map,_t=z=>at.get(z),It=new Set([...S,...T,...A,...mt]);for(let z=0;z<E.tris;z++){let D=E.faces[E.triFace[z]].part;if(!It.has(D))continue;let $=at.get(D);$||at.set(D,$=[1/0,-1/0,1/0,-1/0]);for(let st=z*9;st<z*9+9;st+=3)$[0]=Math.min($[0],E.pos[st]),$[1]=Math.max($[1],E.pos[st]),$[2]=Math.min($[2],E.pos[st+2]),$[3]=Math.max($[3],E.pos[st+2])}let Ut=z=>{let D=_t(z.top);return D?(D[0]+D[1])/2*I.x+(D[2]+D[3])/2*I.z:0},St=z=>(z.forEach(D=>{D.x=Ut(D)}),z.sort((D,$)=>Math.abs(D.a-$.a)>.5?D.a-$.a:D.x-$.x),z.forEach((D,$)=>{D.turn=z.length>1?$/(z.length-1):0}),z),Ht=St(Rf(r,S).map(Ft)),fe=St(Rf(r,T).map(Ft)),kt=Rf(r,A).map(Ft),ie=St(Rf(r,mt).map(Ft)),pe=z=>o.order==="all"||z.length<2?0:.75*(1-1/z.length),jt=Math.max(1,Math.ceil(v*fs/$l)),Ae=new Float32Array($l*jt*4),Me=new Ki(Ae,$l,jt,Xn,_n),$e=(z,D,...$)=>Ae.set($,(z*fs+D)*4),Se=E.parts.map(z=>[z.y0,z.y1]),gn=new Map;ie.forEach(z=>{z.side=[1/0,-1/0],z.l.forEach(D=>gn.set(D,z))}),r.faces.forEach((z,D)=>{if(F[D]){let $=gn.get(z.part).side;$[0]=Math.min($[0],G[D]),$[1]=Math.max($[1],K[D])}}),E.parts.forEach((z,D)=>{let[$,st]=p[D],[ot,Ct]=d[D];$e(D,0,ot/$,Ct-st*ot/$,z.y0,z.y1),$e(D,1,x[D],1,z.y0,n.has(D)?1:0),$e(D,2,1,0,0,0)});for(let z of[...Ht,...kt]){let D=z.l.map(_t).filter(Boolean),$=[0,1,2,3].map(st=>Math[st%2?"max":"min"](...D.map(ot=>ot[st])));for(let st of z.l)Ae[st*fs*4+2]=z.a,Ae[st*fs*4+3]=z.b,$e(st,3,($[0]+$[1])/2,($[2]+$[3])/2,0,0)}let Ge=_.cast=[],on=(z,D,$)=>z.forEach((st,ot)=>Ge.push({k:D,id:st.k,name:{group:st.k,parts:st.l},turn:st.turn||0,gap:D==="out"?0:pe(z),set:$(st)})),tn=z=>(D,$)=>{let st=$==="floors"?Um(D,z.b-z.a):$==="drop"?ho(D):$==="pop"?Dm(D):ii(D);for(let ot of z.l)Ae[(ot*fs+1)*4+1]=D<=0?0:Math.max(1e-4,st),Ae[(ot*fs+2)*4+1]=jT[$];Me.needsUpdate=!0};on(Ht,"vol",tn),on(kt,"out",z=>(D,$)=>tn(z)(D,$)),on(fe,"size",z=>(D,$)=>{let st=$==="spring"?By(D):$==="floors"?Um(D,15):ii(D);for(let ot of z.l)Ae[(ot*fs+1)*4+1]=st;Me.needsUpdate=!0}),on(ie,"paint",z=>(D,$)=>{for(let st of z.l)Ae[(st*fs+2)*4]=ii(D),Ae[(st*fs+2)*4+2]=QT[$];Me.needsUpdate=!0}),Me.needsUpdate=!0;let Ee=_.u={anim:{value:Me},seed:{value:0},far:{value:i.unit*95/Math.max(.4,i.facing()[1].y)},aside:{value:I.clone().multiplyScalar(i.unit*16)}};_.onStep=z=>{Ee.seed.value=z*.61803399%1};let V=[...y,...M].some(z=>z.tex&&z.mode!=="h"),xn=V&&yc(E),Le=[0,0],j=[0,1].map(()=>({n:0})),J=new Uint8Array(F.length);r.faces.forEach((z,D)=>{let $=y[D].mode,st=M[D].mode;J[D]=($===""||st===""?1:0)|($==="x"||st==="x"?2:0)});for(let z=0;z<E.tris;z++){let D=J[E.triFace[z]];D&1&&j[0].n++,D&2&&j[1].n++}j.forEach(z=>{let D=z.n*3;Object.assign(z,{i:0,position:new Float32Array(D*3),normal:new Float32Array(D*3),color:new Float32Array(D*3),aC:new Float32Array(D*3),aX:new Float32Array(D*3),aZ:new Float32Array(D)}),V&&Object.assign(z,{aU:new Float32Array(D*2),aT:new Float32Array(D*2).fill(-1),aT0:new Float32Array(D*2).fill(-1),aF:new Float32Array(D*3),aF0:new Float32Array(D*3)})});let pt=ar(),gt=ar(),Et=ar(),L=new Yt,C=zr(a.base).lerp(Ef,.3),B=new Map,Y=z=>{let D=B.get(z);return D||B.set(z,D=zr(z)),D},W=(z,D,$,st,ot)=>{L.copy(z.top),z.grad&&D.y1-D.y0>.3&&L.lerpColors(C,z.top,($-D.y0)/(D.y1-D.y0)),L.toArray(st,ot)};for(let z=0;z<E.tris;z++){let D=E.triFace[z],$=J[D];if(!$)continue;let st=E.faces[D],ot=E.parts[st.part],Ct=z*9,zt=y[D],oe=M[D],Bn=gn.get(st.part);pt.fromArray(E.pos,Ct),gt.fromArray(E.pos,Ct+3).sub(pt),Et.fromArray(E.pos,Ct+6).sub(pt),gt.cross(Et).normalize();for(let un=0;un<2;un++){if(!($&1<<un))continue;let ye=j[un],yn=un?"x":"",En=zt.mode===yn,en=oe.mode===yn,_i=En&&en?0:en?1:-1,Hi=En?zt:oe,Yr=en?oe:zt;for(let Gi=0;Gi<3;Gi++){let ai=ye.i*3,pr=E.pos[Ct+Gi*3],oi=E.pos[Ct+Gi*3+1],$r=E.pos[Ct+Gi*3+2];ye.position[ai]=pr,ye.position[ai+1]=oi,ye.position[ai+2]=$r,gt.toArray(ye.normal,ai),W(Yr,ot,oi,ye.color,ai),W(Hi,ot,oi,ye.aC,ai);let mc=F[D]?H[st.part]?(oi-Bn.a)/Math.max(.01,Bn.b-Bn.a):(pr*I.x+oi*I.y+$r*I.z-G[D])/Math.max(.01,K[D]-G[D]):0;if(ye.aX[ai]=st.part,F[D]){let Ri=Bn.side;ye.aZ[ye.i]=Ls((pr*I.x+oi*I.y+$r*I.z-Ri[0])/Math.max(.01,Ri[1]-Ri[0]))}if(ye.aX[ai+1]=Ls(mc),ye.aX[ai+2]=_i,V&&(Hi.tex||Yr.tex)){let Ri=ye.i*2;_c(xn,st.part,z,pr,oi,$r,ot.y0,Le),ye.aU[Ri]=Le[0],ye.aU[Ri+1]=Le[1];for(let[Zr,gc,Kf]of[[Yr,ye.aT,ye.aF],[Hi,ye.aT0,ye.aF0]])Zr.tex&&(gc[Ri]=vo(Zr.tex.p),gc[Ri+1]=Zr.tex.s,Y(Zr.tex.fg).toArray(Kf,ai))}ye.i++}}}let ht={polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1};j.forEach((z,D)=>{if(!z.n)return;let $=new Re;for(let[zt,oe]of[["position",3],["normal",3],["color",3],["aC",3],["aX",3],["aZ",1],...V?[["aU",2],["aT",2],["aT0",2],["aF",3],["aF0",3]]:[]])$.setAttribute(zt,new De(z[zt],oe));let st=new fi({vertexColors:!0,side:ze,shadowSide:ze,transparent:!!D,opacity:D?.22:1,depthWrite:!D,...ht}),ot="film"+(V?"tex":""),Ct=new te($,st);if(D)Lm(st,zt=>Cf(zt,Ee,!0,V),ot+"x");else{i.shaded(st,oe=>Cf(oe,Ee,!0,V),ot),Ct.customDepthMaterial=Lm(new Ua,oe=>Cf(oe,Ee),"filmdepth");let zt=new te($,Lm(new Xs({side:ze,...ht}),oe=>Cf(oe,Ee,!1,!1,!0),"filmnormal"));zt.frustumCulled=!1,_.solid.add(zt),o.line&&n.size&&e===t.schemes.length-1&&iA(i,_,$,Ee,n,E,a)}Ct.castShadow=!D,Ct.receiveShadow=!0,Ct.frustumCulled=!1,Ct.renderOrder=D?8:0,_.base.add(Ct)});let ft=[0,1].map(()=>({p:[],a:[]})),et=mf(t.cut),tt=lo(E,c.hide),yt=lo(E,s.hide);E.parts.forEach((z,D)=>{let $=z.edgeLayers,st=et[Wl(z)],ot=x[D]>0||u&&n.has(D)?"h":i.look(D,null,c.paint).m||"",Ct=i.look(D,null,s.paint).m||"";for(let zt=0;zt<z.edges.length;zt+=6){let oe=$?$[zt/6]:-1,Bn=(En,en)=>En!=="h"&&!($?en(z,oe):en(z)),un=Bn(ot,tt),ye=Bn(Ct,yt);if(!un&&!ye)continue;if(st&&st.has(z.edgeIds[zt/6])){_.seenCut.push(z.e0+zt/6);continue}_.seen.push(z.e0+zt/6);let yn=(En,en)=>{let _i=ft[En==="x"?1:0];for(let Hi=0;Hi<6;Hi++)_i.p.push(z.edges[zt+Hi]);_i.a.push(D,en)};x[D]?yn(x[D]>0?Ct:ot,0):un&&ye&&ot==="x"==(Ct==="x")?yn(Ct,0):(un&&yn(ot,-1),ye&&yn(Ct,1))}}),a.edgeW>0&&(ft[0].p.length&&_.shift.push([Nm(i.line(_.base,ft[0].p,a.edge,a.edgeW),ft[0].a,Ee),0,a.edgeW]),ft[1].p.length&&Nm(i.line(_.base,ft[1].p,zr(a.edge).lerp(Ef,.45),Math.max(.6,a.edgeW*.7)),ft[1].a,Ee));let Pt=[];i.seen=_.seen,i.seenCut=_.seenCut,i.shift=_.shift,i.outlineOf(a,zi(E),Pt),i.cutScene&&Nm(i.cutScene.children[0],i.goneOf.flatMap(z=>[z,0]),Ee),i.groundOf(a);let O=h.map(Zl),nt=[],ct=[];for(let z of f){let D=O.indexOf(Zl(z));D<0?ct.push(z):(O[D]=null,nt.push(z))}let xt=h.filter((z,D)=>O[D]!==null),vt=new Map([...ct.map(z=>[z,1]),...xt.map(z=>[z,-1])]);i.buildMarks(t,[...f,...xt]);let Mt={};for(let z of i.marks.children){let D=vt.get(z.userData.it);if(!D)continue;let $=D<0?"out":KT(z.userData.it),st=Mt[$]=Mt[$]||[],ot={k:$,id:z.userData.it.id,name:{it:z.userData.it},set:sA(i,z,Ee)};st.push(ot),Ge.push(ot)}for(let z in Mt)Mt[z].forEach((D,$,st)=>{D.gap=st.length>1&&z!=="out"?.6:0,D.turn=st.length>1?$/(st.length-1):0});if(_.arrows=[],o.arrow)for(let z of[...Ht,...fe].sort((D,$)=>$.b-$.a-D.b+D.a).slice(0,12)){let D=_t(z.top),$=z.top,st=E.parts[$].y1,ot=x[$]>0?z.a:st*d[$][0]/p[$][0]+d[$][1]-p[$][1]*d[$][0]/p[$][0];if(!D||Math.abs(st-ot)<1)continue;let Ct=i.unit*9/Math.max(.4,i.facing()[1].y),zt=st<ot,oe=ar(0,zt?Ct:0,0),Bn=ar(0,zt?0:Ct,0),un=zr(o.color),ye={pts:[oe,Bn],w:i.unit*1.9,heads:1,from:un,to:un,flat:i.dir.clone().cross(ar(0,1,0)).normalize(),lift:0},yn=new Gn;for(let[En,en]of[[{grow:i.unit*.35,from:Ef,to:Ef},0],[{},1]]){let _i=new te(co({...ye,...En}),new wi({vertexColors:!0,side:ze,transparent:!0,depthTest:!1,depthWrite:!1}));_i.renderOrder=90+en,_i.frustumCulled=!1,yn.add(_i)}yn.position.set((D[0]+D[1])/2,0,(D[2]+D[3])/2),i.marks.add(yn),_.arrows.push({G:yn,id:z.k,k:x[$]>0?"vol":"size",from:ot,to:st,tall:z.b-z.a,gap:i.unit*.8})}return _.has=Object.keys(kr).filter(z=>({out:kt.length||xt.length,vol:Ht.length,size:fe.length,paint:ie.length,line:_.ring})[z]??Mt[z]),_.legend=[{used:g,items:h},{used:m,items:f}],i.reset(),Object.assign(_,i.bag(),{u:Ee,cast:Ge,arrows:_.arrows,has:_.has,legend:_.legend,ring:_.ring,before:_.before,onStep:_.onStep})}finally{i.mount(l)}}function Nm(i,t,e){i.geometry.setAttribute("aL",new wr(new Float32Array(t),2));let n=i.material;Object.assign(n.uniforms,e);let s=n.vertexShader;s=`attribute vec2 aL;varying float vL;
`+zy+s.replace("void main() {",`void main() {
vec3 aS=aMove(instanceStart,aL.x),aE=aMove(instanceEnd,aL.x);bool aNo=aOff||aDraw<=0.;vL=aDraw<1.?1.:aFade;aE=mix(aS,aE,aDraw);if(abs(aL.y)>.5){float w=aRow(aL.x,2).x;aNo=aNo||(aL.y>0.?w<.5:w>=.5);}`).replace("vec4( instanceStart, 1.0 )","vec4( aS, 1.0 )").replace("vec4( instanceEnd, 1.0 )","vec4( aE, 1.0 )");let r=s.lastIndexOf("}");return n.vertexShader=s.slice(0,r)+`if(aNo)gl_Position=vec4(2.,2.,2.,1.);
}`,n.fragmentShader=`varying float vL;
`+ky+n.fragmentShader.replace("void main() {",`void main() {
if(vL<1.&&vL<=aGrain())discard;`),n.needsUpdate=!0,i}function iA(i,t,e,n,s,r,a){let o=new es,l=new nn({side:ze,uniforms:n,vertexShader:Vy+"varying float vS;void main(){vec3 p=aMove(position,aX.x);"+Hy+"vS=aRow(aX.x,1).w;gl_Position=aOff?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec3 vX;varying vec2 vY;varying float vS;void main(){"+Gy(!0)+"gl_FragColor=vec4(vS,0.,0.,1.);}"}),c=new te(e,l);c.frustumCulled=!1,o.add(c);let h={mask:{value:null},res:i.aoU.aoRes,mid:{value:new dt},tall:{value:new dt(0,1)},how:{value:0},r:{value:1},t:{value:0},color:{value:zr(a.edge).lerp(zr("#111418"),.85)}},u=new te(new Ti(2,2),new nn({vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:eA,uniforms:h,transparent:!0,depthTest:!1,depthWrite:!1}));u.frustumCulled=!1,u.renderOrder=6,u.visible=!1,t.base.add(u);let f=null;t.ring={q:h,quad:u,free(){l.dispose(),f&&f.dispose()},box(){let d=[1/0,-1/0,1/0,-1/0];for(let p=0;p<r.tris;p++)if(s.has(r.faces[r.triFace[p]].part))for(let _=0;_<9;_+=3){let[g,m]=i.project(ar().fromArray(r.pos,p*9+_));d[0]=Math.min(d[0],g),d[1]=Math.max(d[1],g),d[2]=Math.min(d[2],m),d[3]=Math.max(d[3],m)}return d}},t.before=()=>{if(!u.visible)return;let d=i.pre.width,p=i.pre.height;if(!f||f.width!==d||f.height!==p){f&&f.dispose(),f=new je(d,p,{minFilter:ve,magFilter:ve});let _=t.ring.box();h.mid.value.set((_[0]+_[1])/2/i.W*d,(1-(_[2]+_[3])/2/i.H)*p),h.tall.value.set((1-_[3]/i.H)*p,(1-_[2]/i.H)*p)}h.mask.value=f.texture,h.r.value=Math.max(1,p*.0024),i.gl.setRenderTarget(f),i.gl.setClearColor(0,1),i.gl.render(o,i.cam)}}function sA(i,t,e){let{it:n,grow:s,halo:r}=t.userData,a=n.pts.map(y=>i.toLocal(y)),o=n.kind==="pin"||n.stand||a.length<2?a[0]:a.reduce((y,M)=>y.add(M),ar(0,0,0)).divideScalar(a.length),l=t.children.map(y=>({o:y,a:y.material.opacity,t:y.material.transparent,cast:y.castShadow})),c=new Bt,h=new Bt,u=n.kind==="scatter"&&l.map(({o:y})=>(y.frustumCulled=!1,Array.from({length:y.count},(M,v)=>{let b=new Bt;return y.getMatrixAt(v,b),b}))),f=y=>l.forEach(({o:M},v)=>{u[v].forEach((b,w)=>M.setMatrixAt(w,y(b,M.count>1?w/(M.count-1)*.7:0,M.count>1?.3:1))),M.instanceMatrix.needsUpdate=!0}),d=y=>{let M=s(y),v=new Map;l.forEach(({o:b},w)=>{let x=r&&l.length>2&&!w?"halo":"arrow";v.has(x)||v.set(x,M(x==="halo"?r:{}));let S=b.geometry;b.geometry=v.get(x)||S,b.geometry!==S&&S.dispose()})},p=y=>{y=Math.max(1e-4,y),t.scale.setScalar(y),t.position.copy(o).multiplyScalar(1-y)},_=y=>l.forEach(({o:M,a:v,t:b,cast:w})=>{let x=M.material;x.opacity=v*y,x.transparent!==(b||y<1)&&(x.transparent=b||y<1,x.needsUpdate=!0),M.castShadow=w&&y>.5}),g=-1,m="";return(y,M)=>{y=Ls(y),!(y===g&&M===m)&&(M!==m&&(t.scale.setScalar(1),t.position.set(0,0,0),_(1),s&&d(1),u&&f(v=>v),m=M),g=y,t.visible=y>0,t.visible&&(M==="draw"?d(Math.max(.02,ii(y))):M==="fade"?_(ii(y)):M==="slide"?(_(ii(y)),t.position.copy(e.aside.value).multiplyScalar(1-ii(y))):M==="fly"?t.position.y=(1-ii(y))*e.far.value:M==="drop"?u?f((v,b,w)=>h.multiplyMatrices(c.makeTranslation(0,y-b<=0?e.far.value*3:(1-ho((y-b)/w))*e.far.value,0),v)):t.position.y=(1-ho(y))*e.far.value:u?f((v,b,w)=>{let x=Math.max(1e-4,M==="pop"?Dm((y-b)/w):ii(y));return h.multiplyMatrices(v,c.makeScale(x,x,x))}):p(M==="pop"?Dm(y):ii(y))))}}function Jl(i,t={}){let e=i.has.map(o=>kr[o][1]),n={},s=0;i.has.forEach((o,l)=>{n[o]=[s,e[l]],s+=e[l]*(o==="line"?1:.72)});let r=i.has[i.has.length-1],a=r?n[r][0]+n[r][1]:1;for(let o in n)n[o]=[.03+n[o][0]/a*.85,n[o][1]/a*.85];for(let o in t.t||{})n[o]&&(n[o]=t.t[o]);return n}var Pf=(i,t,e={})=>{let n=(e.t||{})[i.k+"/"+i.id],s=t[i.k];return n||(s?[s[0]+s[1]*i.turn*i.gap,s[1]*(1-i.gap)]:[0,1])};function Fm(i,t,e,n,s){let r=t.schemes[e].vid||{},a=Jl(n,r),o=new Map;for(let l of n.cast){let[c,h]=Pf(l,a,r),u=Ls((s-c)/h),f=rr(t,e,l.k,l.id);l.set(l.k==="out"?1-u:u,f),(l.k==="vol"||l.k==="size")&&o.set(l.k+l.id,[u,f])}for(let{G:l,k:c,id:h,from:u,to:f,tall:d,gap:p}of n.arrows){let[_,g]=o.get(c+h),m=c==="vol"&&!["rise","floors","stretch"].includes(g)?0:Math.min(1,_*7,(1-_)*7),y=g==="floors"?Um(_,c==="size"?15:d):g==="spring"?By(_):ii(_);l.visible=m>0,m>0&&(l.scale.setScalar(ii(m)),l.position.y=u+(f-u)*y+p)}if(n.ring){let l=a.line,c=l?Ls((s-l[0])/l[1]):1,h=n.ring.q,u=rr(t,e,"line");n.ring.quad.visible=c>0,h.how.value=Object.keys(Br.line).indexOf(u),h.t.value=c>=1?2:ii(c)}i.reset()}function Yy(i,t){t.ring&&t.ring.free(),t.u.anim.value.dispose(),t.base.traverse(e=>{e.customDepthMaterial&&e.customDepthMaterial.dispose()}),i.drop(t)}var rA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12-7.500z"/></svg>',aA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/></svg>',oA={out:"#8a939a",vol:"#d2512c",size:"#a8553a",paint:"#e0a24f",area:"#7fb069",arrow:"#2f7f9e",plant:"#5f8f86",sign:"#7b6a9b",line:"#1f2a33"},$y=i=>{let t=Math.floor(i+1e-6);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},or=i=>(Math.round(i*10)/10).toString();function Zy(i){let{el:t,row:e,range:n,seg:s,check:r,swatch:a,change:o,busy:l,note:c}=i,h=j=>document.querySelector(j),u=!1,f=[],d=[],p="",_=0,g=!1,m=0,y=0,M=12,v=0,b=null,w=null,x=-1,S=null,A={k:""},T=null,E=0,I=new Set,P=matchMedia("(prefers-reduced-motion: reduce)").matches,N='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',F=()=>i.state(),H=()=>i.renderer(),G=()=>({arrow:!0,color:"#d2232a",line:!0,order:"seq",...F().video}),K=j=>(F().schemes[j].vid||{}).dur||4,X=()=>F().schemes.reduce((j,J,pt)=>j+K(pt),0),rt=j=>F().schemes.slice(0,j).reduce((J,pt,gt)=>J+K(gt),0),mt=j=>{let J=F().schemes.length,pt=0;for(;pt<J-1&&j>=rt(pt+1)-1e-6;)pt++;return[pt,Math.min(1,(j-rt(pt))/K(pt))]},At=()=>JSON.stringify([F().schemes.map(j=>[j.paint,j.items,j.hide]),F().style,F().fillTypes,F().arrowTypes,F().cut,F().icons.length,{...G(),style:0}]),Ft=j=>F().schemes[j].vid||(F().schemes[j].vid={});function at(){w&&H()&&H().mount(w),f.forEach(j=>Yy(H(),j)),f=[],x=-1}function _t(){at();let j=H(),J=Xy(j,F());f=F().schemes.map((pt,gt)=>qy(j,F(),gt,J)),d=f.map((pt,gt)=>{j.mount(pt),Fm(j,F(),gt,pt,1);for(let Y=0;Y<6;Y++)j.step(!0);j.present();let Et=t("canvas",{width:300,height:170}),L=j.cv.width,C=j.cv.height,B=Math.min(L/300,C/170)*.8;return Et.getContext("2d").drawImage(j.cv,(L-300*B)/2,(C-170*B)/2,300*B,170*B,0,0,300,170),Et}),x=-1,p=At()}function It(j,J){_=Math.max(0,Math.min(X(),j)),J||fe(),Ut(),pe()}function Ut(){let[j,J]=mt(_),pt=H();if(j!==x){pt.mount(f[j]);let gt=x<0;x=j,gt||(jt(),tn())}Fm(pt,F(),j,f[j],J),ie()}let St=(j,J,pt)=>{_=rt(j)+J*K(j),Ht(rt(j)+Math.min(1,pt)*K(j))};function Ht(j=X()){T=null,$e(),_>=j-.01&&(_=0),m=j,g=!0,y=0,v=0,M=Math.min(12,H().samples),pe()}function fe(){g&&(g=!1,pe(),$e())}function kt(j){let J=H();if(!f.length)return;if(g||gn(j),!g){do J.step();while(J.n%3&&J.n<J.max);return}let pt=y?Math.min(1,(j-y)/1e3):0;y=j,v=v*.8+(pt>.045?.2:0),v>.6&&M>3&&(M=Math.max(3,Math.floor(M/2/3)*3),v=0),_=Math.min(m,_+pt),Ut();for(let gt=0;gt<M;gt++)J.step(gt<M-1);pe(),_>=m&&(m<X()&&(_=m-.001),fe(),pe())}function ie(){if(x<0)return;let j=f[x],[,J]=mt(_),pt=Jl(j,F().schemes[x].vid),gt=["paint","area","arrow","vol"].find(L=>pt[L]),Et=!gt||J>=pt[gt][0]+pt[gt][1]/2;i.legend(j.legend[Et?1:0])}function pe(){if(!S)return;let[j,J]=mt(_);S.play.innerHTML=g?aA:rA,S.play.setAttribute("aria-label",g?"\u05E2\u05E6\u05D9\u05E8\u05D4":"\u05E0\u05D9\u05D2\u05D5\u05DF"),S.time.textContent=$y(_),S.all.textContent=`\u05DE\u05EA\u05D5\u05DA ${$y(X())}`,S.scrub.max=X(),(document.activeElement!==S.scrub||g)&&(S.scrub.value=_),S.cards.querySelectorAll(".step").forEach((pt,gt)=>{pt.setAttribute("aria-pressed",gt===j),pt.style.setProperty("--p",gt<j?1:gt===j?J:0)}),S.rows.style.setProperty("--p",J)}function jt(){let j=mt(_)[0],J=f[j],pt=F().schemes;if(!S||!J)return;S.cards.replaceChildren(...pt.map((Y,W)=>t("button",{className:"step",onclick:()=>{It(rt(W))}},d[W],t("span",{},t("b",{textContent:`${W+1}. ${Y.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD"}`}),t("small",{textContent:`${or(K(W))} \u05E9\u05E0'`}))))),J.has.includes(A.k)?A.id!==void 0&&!J.cast.some(Y=>Y.k===A.k&&Y.id===A.id)&&(A={k:A.k}):A={k:J.has[0]||""};let gt=Jl(J,pt[j].vid),Et=S.rows.scrollTop,L=Y=>J.cast.filter(W=>W.k===Y),C=(Y,W)=>{let ht=W?`${Y}/${W.id}`:Y,ft=()=>W?Pf(W,gt,pt[j].vid):gt[Y],et=W?Ae(W,L(Y).indexOf(W)):kr[Y][0],tt=W?[]:L(Y),yt=tt.length>1,Pt=rr(F(),j,Y,W&&W.id),O=tt.some($=>rr(F(),j,Y,$.id)!==Pt),nt=A.k===Y&&A.id===(W?W.id:void 0),ct=t("i",{tabIndex:0,"data-bar":ht,role:"slider","aria-label":`\u05EA\u05D6\u05DE\u05D5\u05DF: ${et}`}),xt=()=>{let[$,st]=ft();ct.style.insetInlineStart=$*100+"%",ct.style.width=st*100+"%",ct.setAttribute("aria-valuemin",0),ct.setAttribute("aria-valuemax",or(K(j))),ct.setAttribute("aria-valuenow",or($*K(j))),ct.setAttribute("aria-valuetext",`\u05DE\u05EA\u05D7\u05D9\u05DC \u05D1-${or($*K(j))}, \u05E0\u05DE\u05E9\u05DA ${or(st*K(j))} \u05E9\u05E0\u05D9\u05D5\u05EA`)};xt(),ct.style.background=oA[Y],W&&(ct.style.opacity=.75),B.push(xt);let vt=($,st)=>{let ot=Math.max(.04,Math.min(1,st)),Ct=Math.max(0,Math.min(1-ot,$)),zt=[Ct,ot].map(oe=>Math.round(oe*1e4)/1e4);W||(gt[Y]=zt),Ft(j).t={...Ft(j).t,[ht]:zt},B.forEach(oe=>oe()),Ut()};ct.onpointerdown=$=>{let st=ct.getBoundingClientRect(),ot=ct.parentElement.getBoundingClientRect().width,Ct=$.clientX,[zt,oe]=ft(),Bn=st.width<30?6:9,un=st.right-Ct<Bn?"from":Ct-st.left<Bn?"to":"all",ye=!1;fe(),ct.setPointerCapture($.pointerId),ct.onpointermove=yn=>{let En=(Ct-yn.clientX)/ot;if(!(!ye&&Math.abs(En*ot)<2))if(ye||(i.snap(),ye=!0),un==="all")vt(zt+En,oe);else if(un==="to")vt(zt,Math.min(1-zt,oe+En));else{let en=Math.max(0,Math.min(zt+oe-.04,zt+En));vt(en,zt+oe-en)}},ct.onpointerup=ct.onpointercancel=()=>{ct.onpointermove=null,ye?(i.after("film"),tn()):Me(Y,W&&W.id)}},ct.onkeydown=$=>{let st={ArrowLeft:.02,ArrowRight:-.02}[$.key];if(!st)return;$.preventDefault(),$.stopPropagation(),i.snap();let[ot,Ct]=ft();$.shiftKey?vt(ot,Math.min(1-ot,Ct+st)):vt(ot+st,Ct),i.after("film");let zt=[...S.rows.querySelectorAll("[data-bar]")].find(oe=>oe.dataset.bar===ht);zt&&zt.focus()};let Mt=()=>Me(Y,W&&W.id),z=I.has(Y),D=t("div",{className:"track"+(W?" sub":"")+(nt?" on":"")},yt?t("button",{className:"caret",innerHTML:N,"aria-expanded":z,"aria-label":`${z?"\u05E1\u05D2\u05D9\u05E8\u05EA":"\u05E4\u05EA\u05D9\u05D7\u05EA"} ${et}`,onclick:()=>{z?I.delete(Y):I.add(Y),jt()}}):t("span"),t("button",{className:"nm",textContent:et+(yt?` (${tt.length})`:""),title:et,"aria-pressed":nt,onclick:Mt}),t("button",{className:"fx",textContent:O?"\u05DB\u05DE\u05D4 \u05D0\u05E4\u05E7\u05D8\u05D9\u05DD":Br[Y][Pt],onclick:Mt}),t("div",{},ct));return D.onpointerenter=()=>{T={k:Y,id:W&&W.id},$e()},D.onpointerleave=()=>{T=null,$e()},[D,...yt&&z?tt.slice(0,60).flatMap($=>C(Y,$)):[],...yt&&z&&tt.length>60?[t("p",{className:"dim",textContent:`\u05D5\u05E2\u05D5\u05D3 ${tt.length-60}. \u05D4\u05DD \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05D0\u05EA \u05D4\u05D0\u05E4\u05E7\u05D8 \u05E9\u05DC \u05D4\u05E9\u05DB\u05D1\u05D4`})]:[]]},B=[];S.rows.replaceChildren(...J.has.flatMap(Y=>C(Y)),...J.has.length?[]:[t("p",{className:"dim",textContent:j?"\u05D0\u05D9\u05DF \u05D4\u05D1\u05D3\u05DC \u05D1\u05D9\u05DF \u05D4\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4 \u05DC\u05DE\u05D1\u05D8 \u05E9\u05DC\u05E4\u05E0\u05D9\u05D5, \u05D5\u05DC\u05DB\u05DF \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05D6\u05D6.":"\u05D0\u05D9\u05DF \u05DE\u05D4 \u05DC\u05D4\u05E0\u05E4\u05D9\u05E9 \u05DB\u05D0\u05DF: \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05E0\u05E6\u05D1\u05E2 \u05D0\u05E3 \u05D2\u05D5\u05E3 \u05D5\u05DC\u05D0 \u05E0\u05D5\u05E1\u05E4\u05D5 \u05E1\u05D9\u05DE\u05D5\u05E0\u05D9\u05DD."})]),S.rows.scrollTop=Et,$e(),pe()}let Ae=(j,J)=>j.name.it?i.itemName(j.name.it)||"\u05E1\u05D9\u05DE\u05D5\u05DF":i.model().names[j.name.group]||`${j.k==="paint"?"\u05D2\u05D5\u05E3":"\u05E0\u05E4\u05D7"} ${J+1}`;function Me(j,J){fe(),A=J===void 0?{k:j}:{k:j,id:J},jt(),tn()}function $e(){let j=h("#over");if(!u||x<0)return;j.replaceChildren();let J=T||(A.id!==void 0?A:null),pt=H(),gt=f[x];if(!J||g||!pt.cam)return;let Et=(Y,W)=>{let ht=document.createElementNS("http://www.w3.org/2000/svg",Y);for(let ft in W)ht.setAttribute(ft,W[ft]);return j.append(ht),ht},L=gt.cast.filter(Y=>Y.k===J.k&&(J.id===void 0||Y.id===J.id)),C=new Set(L.flatMap(Y=>Y.name.parts||[])),B=pt.m;if(C.size){let Y=[];for(let W=0;W<B.tris;W++)C.has(B.faces[B.triFace[W]].part)&&Y.push(W);Et("filter",{id:"ring",x:0,y:0,width:pt.W,height:pt.H,filterUnits:"userSpaceOnUse","color-interpolation-filters":"sRGB"}).innerHTML='<feComponentTransfer in="SourceAlpha" result="a"><feFuncA type="linear" slope="8"/></feComponentTransfer><feMorphology in="a" operator="dilate" radius="2.5" result="b"/><feFlood flood-color="#0b84c4"/><feComposite operator="in" in2="b"/><feComposite operator="out" in2="a"/>',Et("path",{d:pt.unitPath({tris:Y}),class:"unit",filter:"url(#ring)"})}for(let Y of L)if(Y.name.it){let W=Y.name.it.pts.map(ht=>pt.project(pt.toLocal(ht)));W.length>1&&Et("polyline",{points:W.map(ht=>ht.join()).join(" "),class:"guide"}),W.forEach(([ht,ft])=>Et("circle",{cx:ht,cy:ft,r:5,class:"dot"}))}}let Se=[];function gn(j){if(j-E<33)return;E=j;let J=j/1e3%2.6/1.5;for(let{cv:pt,k:gt,fx:Et,b:L}of Se){let C=!P||L.matches(":hover,:focus-visible"),B=C?Math.min(1,J):gt==="out"?.4:.6;pt.was!==B&&(pt.was=B,Im(pt,gt,Et,B))}}function Ge(j,J){let{k:pt,id:gt}=A,Et=mt(_)[0],L=gt===void 0?pt:`${pt}/${gt}`,C=(tt,yt,Pt)=>{let O={...Ft(tt).fx};if(Pt?O[yt]=Pt:delete O[yt],gt===void 0)for(let nt in O)nt.startsWith(pt+"/")&&delete O[nt];Ft(tt).fx=O,Object.keys(O).length||delete Ft(tt).fx};o(()=>{J?F().schemes.forEach((tt,yt)=>C(yt,pt,j)):C(Et,L,j)},"film");let B=h(`.lib [data-fx=${j}]`);B&&!J&&B.focus();let Y=f[Et],W=Jl(Y,Ft(Et)),ht=gt!==void 0&&Y.cast.find(tt=>tt.k===pt&&tt.id===gt),[ft,et]=ht?Pf(ht,W,Ft(Et)):W[pt];j&&St(Et,Math.max(0,ft-.01),ft+et)}function on(){let j=mt(_)[0],J=f[j],{k:pt,id:gt}=A;if(Se=[],!pt)return[t("p",{className:"dim",textContent:"\u05D0\u05D9\u05DF \u05E9\u05DB\u05D1\u05D5\u05EA \u05D1\u05E9\u05DC\u05D1 \u05D4\u05D6\u05D4."})];let Et=rr(F(),j,pt,gt),L=(F().schemes[j].vid||{}).fx||{},C=gt!==void 0&&J.cast.find(W=>W.k===pt&&W.id===gt),B=C?`${kr[pt][0]} \u203A ${Ae(C,J.cast.filter(W=>W.k===pt).indexOf(C))}`:kr[pt][0],Y=t("div",{className:"lib",role:"group","aria-label":`\u05D0\u05E4\u05E7\u05D8 \u05DC${B}`},...Object.entries(Br[pt]).map(([W,ht])=>{let ft=t("canvas",{width:176,height:132}),et=t("button",{"data-fx":W,"aria-pressed":W===Et,onclick:()=>Ge(W)},ft,t("span",{textContent:ht}));return Se.push({cv:ft,k:pt,fx:W,b:et}),et}));return Se.forEach(W=>Im(W.cv,W.k,W.fx,.6)),[t("p",{className:"which",textContent:B}),Y,...C&&L[`${pt}/${gt}`]?[t("button",{className:"ghost",textContent:`\u05DB\u05DE\u05D5 \u05E9\u05D0\u05E8 \u05D4\u05E9\u05DB\u05D1\u05D4: ${Br[pt][rr(F(),j,pt)]}`,onclick:()=>Ge(null)})]:[],...!C&&L[pt]?[t("button",{className:"ghost",textContent:"\u05D7\u05D6\u05E8\u05D4 \u05DC\u05E1\u05D2\u05E0\u05D5\u05DF \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF",onclick:()=>Ge(null)})]:[],...F().schemes.length>1?[t("button",{textContent:`\u05D4\u05D0\u05E4\u05E7\u05D8 \u05D4\u05D6\u05D4 \u05DC"${kr[pt][0]}" \u05D1\u05DB\u05DC \u05D4\u05E9\u05DC\u05D1\u05D9\u05DD`,onclick:()=>Ge(Et,!0)})]:[]]}function tn(){let j=mt(_)[0],J=F().schemes[j],pt=G(),gt=(B,Y)=>o(()=>{F().video={...F().video,[B]:Y}},"film"),Et=(B,...Y)=>t("section",{},t("h2",{textContent:B}),t("div",{className:"body"},...Y)),L=h("#panel").scrollTop,C=F().schemes.some(B=>B.vid&&B.vid.fx);h("#panel").replaceChildren(Et("\u05E1\u05D2\u05E0\u05D5\u05DF \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF",s(Object.fromEntries(Object.entries(Tf).map(([B,Y])=>[B,Y[0]])),pt.style||"build",B=>{gt("style",B)}),...C?[t("button",{className:"ghost",textContent:"\u05D1\u05D9\u05D8\u05D5\u05DC \u05DB\u05DC \u05D4\u05D0\u05E4\u05E7\u05D8\u05D9\u05DD \u05E9\u05E0\u05D1\u05D7\u05E8\u05D5 \u05D1\u05D9\u05D3",onclick:()=>o(()=>F().schemes.forEach(B=>{B.vid&&delete B.vid.fx}),"film")})]:[]),Et("\u05E1\u05E4\u05E8\u05D9\u05D9\u05EA \u05D0\u05E0\u05D9\u05DE\u05E6\u05D9\u05D5\u05EA",...on()),Et(`\u05D4\u05E9\u05DC\u05D1: ${J.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD"}`,e("\u05DE\u05E9\u05DA",n(K(j),1,12,.5,B=>{let Y=mt(_)[1];Ft(j).dur=B,_=rt(j)+Math.min(.999,Y)*B,i.after("film"),h("#len").textContent=`${or(B)} \u05E9\u05E0\u05D9\u05D5\u05EA`})),t("p",{id:"len",className:"dim",textContent:`${or(K(j))} \u05E9\u05E0\u05D9\u05D5\u05EA`}),t("button",{textContent:"\u05E0\u05D9\u05D2\u05D5\u05DF \u05D4\u05E9\u05DC\u05D1 \u05D4\u05D6\u05D4",onclick:()=>St(j,0,1)}),...(J.vid||{}).t?[t("button",{className:"ghost",textContent:"\u05D4\u05D7\u05D6\u05E8\u05EA \u05D4\u05EA\u05D6\u05DE\u05D5\u05DF \u05D4\u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9",onclick:()=>{o(()=>{delete J.vid.t},"film")}})]:[]),Et("\u05E1\u05D3\u05E8 \u05D4\u05E0\u05E4\u05D7\u05D9\u05DD \u05D5\u05D7\u05E6\u05D9\u05DD",s({seq:"\u05D1\u05D6\u05D4 \u05D0\u05D7\u05E8 \u05D6\u05D4",all:"\u05DB\u05D5\u05DC\u05DD \u05D9\u05D7\u05D3"},pt.order,B=>gt("order",B)),r("\u05D7\u05E5 \u05DE\u05DC\u05D5\u05D5\u05D4 \u05DB\u05DC \u05E0\u05E4\u05D7 \u05E9\u05D2\u05D3\u05DC \u05D0\u05D5 \u05E7\u05D8\u05DF",pt.arrow,B=>gt("arrow",B)),...pt.arrow?[t("div",{className:"paint"},a("line","\u05E6\u05D1\u05E2 \u05D4\u05D7\u05E5",pt.color,B=>{F().video={...F().video,color:B},i.after("film",!0)}))]:[],t("p",{className:"dim",textContent:'\u05DB\u05D3\u05D9 \u05E9\u05E0\u05E4\u05D7 \u05D9\u05D2\u05D1\u05D4 \u05D0\u05D5 \u05D9\u05D5\u05E0\u05DE\u05DA \u05D1\u05D9\u05DF \u05E9\u05DC\u05D1\u05D9\u05DD: \u05D1\u05DE\u05E6\u05D1 \u05E1\u05D8\u05D9\u05DC\u05E1 \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5 \u05D5\u05E7\u05D5\u05D1\u05E2\u05D9\u05DD \u05EA\u05D7\u05EA "\u05E6\u05D1\u05D9\u05E2\u05D4" \u05D0\u05EA \u05D4\u05D2\u05D5\u05D1\u05D4 \u05E9\u05DC\u05D5 \u05D1\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4.'})),Et("\u05E1\u05D9\u05D5\u05DD \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF",r("\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8 \u05E0\u05E1\u05D2\u05E8 \u05E1\u05D1\u05D9\u05D1 \u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8",pt.line,B=>gt("line",B)))),h("#panel").scrollTop=L}function Ee(j){if(u){if(At()!==p){if(j){clearTimeout(Ee.t),Ee.t=setTimeout(()=>Ee(),250);return}fe();let J=_;_t(),_=Math.min(J,X())}_=Math.min(_,X()),Ut(),j?S.cards.querySelectorAll("small").forEach((J,pt)=>{J.textContent=`${or(K(pt))} \u05E9\u05E0'`}):(jt(),(!document.activeElement||document.activeElement.type!=="range")&&tn()),pe()}}function V(){if(!(u||!F())){if(u=!0,document.body.classList.add("film"),l("\u05DE\u05DB\u05D9\u05DF \u05D0\u05EA \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF\u2026"),!S){let j=t("button",{className:"play",onclick:()=>g?fe():Ht()}),J=t("input",{type:"range",min:0,step:.01,"aria-label":"\u05DE\u05D9\u05E7\u05D5\u05DD \u05D1\u05E1\u05E8\u05D8\u05D5\u05DF",oninput:pt=>It(+pt.target.value)});S={play:j,scrub:J,time:t("b"),all:t("span",{className:"dim"}),cards:t("div",{className:"steps"}),rows:t("div",{className:"tracks"})},h("#film").append(t("div",{className:"top"},j,S.time,S.all,J),S.cards,S.rows)}h("#film").hidden=!1,h("#panel").replaceChildren(),setTimeout(()=>{if(!u)return;let j=H();b=j.camData,i.angle(),i.fit(),w=j.bag();try{_t(),_=0,Ut(),jt(),tn(),c("")}catch(J){throw xn(),c("\u05D4\u05DB\u05E0\u05EA \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF \u05E0\u05DB\u05E9\u05DC\u05D4: "+J.message,!0),J}finally{l("")}},60)}}function xn(){u&&(u=!1,g=!1,clearTimeout(Ee.t),at(),w=null,d=[],S.cards.replaceChildren(),S.rows.replaceChildren(),h("#film").hidden=!0,Se=[],T=null,document.body.classList.remove("film"),b&&H().setCamera(b),b=null,i.fit(),i.all())}return{get on(){return u},light:$e,enter:V,leave:xn,refresh:Ee,tick:kt,legend:ie,key:j=>{j.code!=="Space"||/^(BUTTON|SELECT)$/.test(j.target.tagName)||(j.preventDefault(),g?fe():Ht())},seek:It,play:Ht,pause:fe,resized(){x>=0&&H().reset()},get debug(){return{T:_,playing:g,clips:f,start:rt,total:X,q:M}}}}var Lt=i=>document.querySelector(i),Ds=window.sketchup,lt=(i,t={},...e)=>{let n=document.createElement(i);for(let s in t)s.startsWith("data-")||s.startsWith("aria-")?n.setAttribute(s,t[s]):n[s]=t[s];return n.append(...e),n},Us=(i,...t)=>{Ds&&Ds[i]&&Ds[i](...t)},it,xe,ut,Wt="select",Zt=null,ee=null,Vr=null,rn=null,Ve=null,fo=null,yi=!1,Ei=[],Jy,hr=null,sc="#e2553d",po="#e2553d",rc=null,tc="person",g_=[],km={color:"#2f7f9e",letter:"\u05D0"},ac={shape:"rect",stand:!1,stem:!0,w:0,d:0,fill:"#f2b26b",line:"#1f2a33",lw:1.5},Vm=!1,x_={tree:{what:"tree",gap:8,h:7,color:"#5f8f86"},man:{what:"man",gap:5,h:1.75,color:"#737b82"}},ec={text:"\u05E9\u05DD \u05D4\u05E8\u05D7\u05D5\u05D1",size:2.2,color:"#3a3f44",bg:"#ffffff",plate:!1,stand:!1,stem:!0},Df=x_.tree,ae=()=>ut.schemes[ut.cur],Zn=i=>ae().items.find(t=>t.id===i),If,Ky;window.AXO={begin(i){Ky=i,If=[]},chunk(i){If.push(i)},end(){let i=JSON.parse(If.join(""));If=null,Ky==="scene"?lA(i):cA(i)},error(i){yi=!1,ds(""),Oe("\u05E9\u05D2\u05D9\u05D0\u05D4: "+i,!0)},exportReady(i){Vf&&Vf(i)}};function lA(i){an&&an.on&&Gm(!1);let t=!ut;try{xe=tg(i)}catch(r){return AXO.error(r.message)}let e=t||"state"in i,n=it.camData;it.setModel(xe),it.setCamera(i.cam),Hf={w:i.cam.w,h:i.cam.h},e&&(Uf=null),("state"in i||t)&&(ut=ng(i.state,i.office),Ei=[],hr=ut.fillTypes[0].id,rc=ut.arrowTypes[0].id,ut.style.az===null&&(ut.style.az=it.sunBearing()),ut.icons.length&&wm(ut.icons).then(()=>{Ze("marks"),Vt()})),g_=Ey(xe),e?hc=i.cam:(ae().cam||ut.cam)&&Gf(n),ee=Zt=null,Ne=[],Vi="",ri=new Set,cr.key="",ds(""),Wf(),lc(),fc();let s=dA();xe.tris?s?Oe(`${s} \u05E6\u05D1\u05D9\u05E2\u05D5\u05EA \u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D5 \u05D1\u05DE\u05D5\u05D3\u05DC \u05D4\u05DE\u05E2\u05D5\u05D3\u05DB\u05DF: \u05D4\u05E0\u05E4\u05D7\u05D9\u05DD \u05E0\u05DE\u05D7\u05E7\u05D5 \u05D0\u05D5 \u05E0\u05D1\u05E0\u05D5 \u05DE\u05D7\u05D3\u05E9`,!0):Oe(`\u05E0\u05D8\u05E2\u05E0\u05D5 ${xe.tris.toLocaleString()} \u05DE\u05E9\u05D5\u05DC\u05E9\u05D9\u05DD`):Oe("\u05D4\u05DE\u05D5\u05D3\u05DC \u05E8\u05D9\u05E7, \u05D0\u05D5 \u05E9\u05D4\u05DB\u05D5\u05DC \u05D1\u05D5 \u05DE\u05D5\u05E1\u05EA\u05E8",!0)}var jy=0;function cA(i){ut.style.sketch&&(clearTimeout(jy),jy=setTimeout(()=>it.buildBase(ut),200)),Lt("#write")&&Lt("#write").blur();let t=it.camData;Hf={w:i.w,h:i.h},it.setCamera(i),it.buildMarks(ut),ee=null,Gr(),Math.abs(t.w/t.h-i.w/i.h)>1e-4?lc():Ie(),Oe("\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E2\u05D5\u05D3\u05DB\u05E0\u05D4")}var hc,Hf,Uf=null,oc=i=>({eye:i.eye,target:i.target,up:i.up,persp:!!i.persp,...i.persp?{fov:i.fov}:{height:i.height}}),Ym=(i,t)=>{let e=r=>[...r.eye,...r.target,...r.up,r.persp?-r.fov:r.height],n=e(i),s=e(t);return!!i.persp==!!t.persp&&n.every((r,a)=>Math.abs(r-s[a])<.001*Math.max(1,Math.abs(r)*.001))},Ff=i=>i.cam||ut.cam||hc,Of=()=>!!it.camData&&!Ym(Ff(ae()),it.camData),Gf=i=>it.setCamera({...oc(i),...Hf});function Wf(){let i=ae(),t=i.id+JSON.stringify(i.cam||ut.cam||0);return t===Uf?!1:(Uf=t,Ym(Ff(i),it.camData)?(Gr(),!1):(Gf(Ff(i)),Us("follow_view",JSON.stringify(it.camData)),Gr(),!0))}function Gr(){let i=Of();y_(i)}function y_(i){let t=ae(),e=t.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD",n=Lt("#cam-view");n.lastElementChild.textContent=e,n.title=i?"\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4":"\u05D6\u05D5 \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4",n.setAttribute("aria-label",`${e}, \u05D7\u05D6\u05E8\u05D4 \u05DC\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4`),Lt("#cam-save").hidden=!i}function uA(){if(Lt("#menu"))return ps();let i=ae(),t=(s,r)=>{Gf(s),Us("follow_view",JSON.stringify(it.camData)),it.buildBase(ut),it.buildMarks(ut),ee=null,Gr(),Ie(),Oe(Of()?`\u05DE\u05D5\u05E6\u05D2\u05EA ${r}. "\u05E9\u05DE\u05D9\u05E8\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA" \u05EA\u05E7\u05D1\u05E2 \u05D0\u05D5\u05EA\u05D4 \u05D1\u05DE\u05D1\u05D8 "${i.name}"`:"\u05D6\u05D5 \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4 \u05E9\u05DC \u05D4\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4")},e=[["\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E9\u05D5\u05EA\u05E4\u05EA",i.cam?"":"\u05E9\u05DE\u05D5\u05E8\u05D4 \u05DB\u05D0\u05DF",()=>t(ut.cam||hc,"\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E9\u05D5\u05EA\u05E4\u05EA")],...ut.schemes.filter(s=>s.cam).map(s=>[s.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD",s===i?"\u05E9\u05DE\u05D5\u05E8\u05D4 \u05DB\u05D0\u05DF":"",()=>t(s.cam,`\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05DC "${s.name}"`)])];Of()&&e.push(["\u05E9\u05DE\u05D9\u05E8\u05D4 \u05DB\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E9\u05D5\u05EA\u05E4\u05EA","",()=>{let s=oc(it.camData);re(()=>{ut.cam=s,delete i.cam}),Gr(),Vt(),Oe("\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E0\u05E9\u05DE\u05E8\u05D4 \u05DC\u05DB\u05DC \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD \u05E9\u05D0\u05D9\u05DF \u05DC\u05D4\u05DD \u05D6\u05D5\u05D5\u05D9\u05EA \u05DE\u05E9\u05DC\u05D4\u05DD")}]),Ds&&Ds.set_view&&e.push(["\u05E4\u05EA\u05D9\u05D7\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05E1\u05E7\u05E6'\u05D0\u05E4","",()=>Us("set_view",JSON.stringify(oc(it.camData)))]);let n=Lt("#cam").getBoundingClientRect();U_("\u05D1\u05D7\u05D9\u05E8\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA",e,n.left,n.bottom+4)}function hA(i,t){re(()=>{Ym(t,ut.cam||hc)?delete i.cam:i.cam=oc(t)}),Gr(),Vt(),Oe(`\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E0\u05E9\u05DE\u05E8\u05D4 \u05D1\u05DE\u05D1\u05D8 "${i.name}"`)}function fA(){Uf=null,Wf()&&(it.buildBase(ut),it.buildMarks(ut)),Gr(),Ie()}function dA(){let i=new Set;return xe.parts.forEach(t=>{t.alias?t.alias.forEach(e=>i.add(e)):t.key.split("/").reduce((e,n)=>{let s=e?e+"/"+n:n;return i.add(s),s},"")}),xe.faces.forEach(t=>i.add(uo(xe.parts[t.part],t))),new Set(ut.schemes.flatMap(t=>Object.keys(t.paint)).filter(t=>!i.has(t))).size}var qr=()=>{Ei.push(JSON.stringify(ut)),Ei.length>60&&Ei.shift()};function re(i,t="all"){qr(),i(),Ze(t)}function Ze(i,t){if(an&&an.on){an.refresh(t||i!=="film"),Hm();return}i!=="view"&&Wf()&&(i="all"),i==="view"?it.n&&it.present():(i!=="marks"&&it.buildBase(ut),i!=="base"&&it.buildMarks(ut)),Ie(),Jf(),Hm()}function Hm(){clearTimeout(Jy),Jy=setTimeout(()=>Us("save_state",JSON.stringify(ut)),250)}var an=null;function Gm(i){i===an.on||yi||(i?(ps(),document.activeElement&&document.activeElement.blur(),ee=Zt=Ve=null,Wt!=="select"&&Xf("select"),yo(),Ie(),an.enter()):an.leave(),Lt("#still-mode").setAttribute("aria-pressed",!i),Lt("#film-mode").setAttribute("aria-pressed",i),i&&(Lt("#hint").textContent="\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E9\u05DB\u05D1\u05D4 \u05D1\u05E6\u05D9\u05E8 \u05D4\u05D6\u05DE\u05DF \u05D5\u05D0\u05E4\u05E7\u05D8 \u05DE\u05D4\u05E1\u05E4\u05E8\u05D9\u05D9\u05D4 \xB7 \u05D2\u05D5\u05E8\u05E8\u05D9\u05DD \u05E4\u05E1 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E7\u05D3\u05D9\u05DD \u05D0\u05D5 \u05DC\u05D0\u05D7\u05E8, \u05D5\u05D0\u05EA \u05E7\u05E6\u05D5\u05EA\u05D9\u05D5 \u05DB\u05D3\u05D9 \u05DC\u05E7\u05E6\u05E8 \u05D0\u05D5 \u05DC\u05D4\u05D0\u05E8\u05D9\u05DA \xB7 \u05E8\u05D5\u05D5\u05D7: \u05E0\u05D9\u05D2\u05D5\u05DF"))}function Qy(){if(an.on)return Ei.length?(an.pause(),ut=JSON.parse(Ei.pop()),an.refresh(),Hm()):void 0;if(ee)return ee.pts.pop(),ee.pts.length||(ee=null),Ie();Ei.length&&(ut=JSON.parse(Ei.pop()),Zn(Zt)||(Zt=null),Ve=null,ri=new Set,Ze("all"),Vt(),xo())}function fc(){Wf(),it.buildBase(ut),it.buildMarks(ut),xo(),Vt(),Ie(),Jf()}function lc(){if(!it.camData||yi)return;let i=Lt("#stage").getBoundingClientRect(),t=it.camData.w/it.camData.h,e=Math.min(i.width-32,(i.height-32)*t),n=e/t,s=Lt("#frame");s.style.width=Math.round(e)+"px",s.style.height=Math.round(n)+"px",it.resize(e,n,Math.min(devicePixelRatio||1,2)),Lt("#over").setAttribute("viewBox",`0 0 ${it.W} ${it.H}`),Ie(),an&&an.on?(an.legend(),an.light()):Jf()}var Oe=(i,t)=>{let e=Lt("#note");e.textContent=i,e.className=t?"bad":""},ds=i=>{Lt("#busy").textContent=i,Lt("#busy").hidden=!i},pA=()=>{re(()=>{ut.schemes.push({id:Jn(),name:"\u05DE\u05D1\u05D8 "+(ut.schemes.length+1),paint:{},items:[]}),ut.cur=ut.schemes.length-1}),Zt=null,xo(),Vt()},mA=()=>{re(()=>{let i=JSON.parse(JSON.stringify(ae()));i.id=Jn(),i.name+=" (\u05E2\u05D5\u05EA\u05E7)",i.items.forEach(t=>t.id=Jn()),ut.schemes.splice(ut.cur+1,0,i),ut.cur++}),Zt=null,xo(),Vt()};function xo(){y_(Of()),Lt("#tabs").replaceChildren(...ut.schemes.map((t,e)=>lt("button",{textContent:t.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD","aria-pressed":e===ut.cur,onclick:()=>{ut.cur=e,Zt=ee=null,fc()}})))}var gA={select:'<path class="s" d="M6 3.5v15l4-3.6 2.6 5.6 2.4-1.1-2.6-5.5H18z"/>',area:'<path d="M11 18.500 6 20 3.500 7.500 15 3.500l3 5" stroke-dasharray="2.800 2.300"/><g class="s"><circle cx="6" cy="20" r="1.600"/><circle cx="3.500" cy="7.500" r="1.600"/><circle cx="15" cy="3.500" r="1.600"/></g><g transform="translate(9.200 8.800) scale(.64)" stroke-width="2.400"><path d="m11 3 8 8-7.500 7.500a1.500 1.500 0 0 1-2.100 0L3.900 13a1.500 1.500 0 0 1 0-2.100z"/><path class="s" d="M3.600 12h14.400l-6.800 6.600a1.400 1.400 0 0 1-1.600 0z"/><path class="s" d="M20.500 14.500s1.700 2.600 1.700 3.800a1.700 1.700 0 0 1-3.400 0c0-1.200 1.700-3.800 1.700-3.800z"/></g>',shape:'<path d="M3.500 12.500h9v8h-9z"/><circle cx="16.500" cy="15.500" r="4.700"/><path d="M11 3l4.500 7h-9z"/>',arrow:'<path d="M4 19C5 11 10 8 18 7.500"/><path d="m14 3.500 5 4-4.500 4.500"/>',vert:'<path d="M12 17V4M7.500 8.500 12 4l4.500 4.500M5 20.500h14"/>',pin:'<path d="M12 21.500s7-6.300 7-11.500a7 7 0 0 0-14 0c0 5.200 7 11.500 7 11.500z"/><circle class="s" cx="12" cy="10" r="2.300"/>',text:'<path d="M5 7.500V4.500h14v3M12 4.500v15M9 19.500h6"/>',clean:'<path d="M3 5.500h6M3 9.500h3" stroke-dasharray="2 2"/><path d="m14.500 5 6 6-8 8h-4l-3.500-3.500a1.200 1.200 0 0 1 0-1.700zM10 9.500l6 6M12.500 19h8"/>',scatter:'<circle cx="8" cy="8.500" r="5"/><path d="M8 9.500v11"/><circle class="s" cx="18" cy="9.500" r="1.800"/><path d="M18 13v4.500M15.800 14h4.400M18 17.500l-1.600 3M18 17.500l1.600 3"/>'},__={select:["\u05D1\u05D7\u05D9\u05E8\u05D4","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D1\u05D5\u05D7\u05E8\u05EA \u05D2\u05D5\u05E3 \u05D0\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8, Shift \u05DE\u05D5\u05E1\u05D9\u05E3 \u05D2\u05D5\u05E4\u05D9\u05DD \xB7 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4: \u05DB\u05E0\u05D9\u05E1\u05D4 \u05DC\u05EA\u05D5\u05DA \u05E7\u05D1\u05D5\u05E6\u05D4, \u05D0\u05D5 \u05E2\u05E8\u05D9\u05DB\u05EA \u05D8\u05E7\u05E1\u05D8 \xB7 \u05E7\u05DC\u05D9\u05E7 \u05D9\u05DE\u05E0\u05D9 \u05E4\u05D5\u05EA\u05D7 \u05EA\u05E4\u05E8\u05D9\u05D8"],area:["\u05E6\u05D1\u05D9\u05E2\u05EA \u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05E4\u05D9\u05E0\u05D5\u05EA \u05D4\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF. Enter \u05D0\u05D5 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05DC\u05E1\u05D9\u05D5\u05DD, Esc \u05DE\u05D1\u05D8\u05DC \u05D5\u05D7\u05D5\u05D6\u05E8 \u05DC\u05D1\u05D7\u05D9\u05E8\u05D4."],shape:["\u05E6\u05D5\u05E8\u05D5\u05EA","\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E6\u05D5\u05E8\u05D4 \u05D1\u05E4\u05D0\u05E0\u05DC \u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D4\u05DE\u05E9\u05D8\u05D7: \u05E7\u05E8\u05E7\u05E2, \u05D2\u05D2 \u05D0\u05D5 \u05E7\u05D9\u05E8."],arrow:["\u05D7\u05E5","\u05D4\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4 \u05E7\u05D5\u05D1\u05E2\u05EA \u05D0\u05EA \u05D4\u05D2\u05D5\u05D1\u05D4, \u05D5\u05D4\u05E9\u05D0\u05E8 \u05E0\u05E9\u05D0\u05E8\u05D5\u05EA \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E9\u05D5\u05E8. Enter \u05D0\u05D5 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05DC\u05E1\u05D9\u05D5\u05DD."],vert:["\u05D7\u05E5 \u05D0\u05E0\u05DB\u05D9","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC, \u05D5\u05D0\u05D6 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DE\u05E2\u05DC \u05D0\u05D5 \u05DE\u05EA\u05D7\u05EA \u05DC\u05E7\u05D1\u05D9\u05E2\u05EA \u05D4\u05D0\u05D5\u05E8\u05DA \u05D5\u05D4\u05DB\u05D9\u05D5\u05D5\u05DF."],pin:["\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC \u05DE\u05E6\u05D9\u05D1\u05D4 \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF."],text:["\u05D8\u05E7\u05E1\u05D8","\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8 \u05D1\u05E6\u05D3. \u05E2\u05DC \u05D4\u05DE\u05E9\u05D8\u05D7: \u05E9\u05EA\u05D9 \u05DC\u05D7\u05D9\u05E6\u05D5\u05EA \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05DB\u05D9\u05D5\u05D5\u05DF. \u05DE\u05D5\u05DC \u05D4\u05E6\u05D5\u05E4\u05D4: \u05DC\u05D7\u05D9\u05E6\u05D4 \u05D0\u05D7\u05EA."],clean:["\u05E0\u05D9\u05E7\u05D5\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD","\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05E7\u05D5\u05D5\u05D9\u05DD \u05DE\u05D9\u05D5\u05EA\u05E8\u05D9\u05DD \u05E9\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC \u05D5\u05DE\u05D5\u05D7\u05E7\u05D9\u05DD. Delete \u05DE\u05D5\u05D7\u05E7, Esc \u05DE\u05D1\u05D8\u05DC \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05D5\u05DF."],scatter:["\u05E2\u05E6\u05D9\u05DD \u05D5\u05D0\u05E0\u05E9\u05D9\u05DD","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DC\u05D0\u05D5\u05E8\u05DA \u05E7\u05D5 \u05D5\u05BEEnter \u05DE\u05E1\u05D9\u05D9\u05DD. \u05E0\u05E7\u05D5\u05D3\u05D4 \u05D0\u05D7\u05EA \u05D5\u05BEEnter \u05DE\u05E6\u05D9\u05D1\u05D9\u05DD \u05E4\u05E8\u05D9\u05D8 \u05D1\u05D5\u05D3\u05D3."]};function Xf(i){i!==Wt&&(ri=new Set,Fe=null,dr=null,ki=!1),Wt=i,i==="clean"&&vA(),i!=="select"&&(go&&(He.shut.paint=!0,_o()),go=!1,A_("item")),ee=null,Zt=i==="select"?Zt:null,Ve=null,Vr=null,Vt(),Ie()}var On=(i,...t)=>lt("label",{className:"row"},lt("span",{textContent:i}),...t),ms=(i,t,e,n,s)=>{let r=!1;return lt("input",{type:"range",min:t,max:e,step:n,value:i,oninput:a=>{r||(qr(),r=!0),s(+a.target.value)},onchange:()=>{r=!1}})},qf={texFg:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.500" y="3.500" width="17" height="17" rx="1.500" fill="#fff" stroke="#1f2a33" stroke-width="1.4"/><g style="fill:var(--c)"><circle cx="8" cy="8" r="2.300"/><circle cx="16" cy="8" r="2.300"/><circle cx="12" cy="12" r="2.300"/><circle cx="8" cy="16" r="2.300"/><circle cx="16" cy="16" r="2.300"/></g></svg>',texBg:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect style="fill:var(--c)" stroke="#1f2a33" stroke-width="1.4" x="3.500" y="3.500" width="17" height="17" rx="1.500"/><g fill="#fff" stroke="none"><circle cx="8" cy="8" r="2.300"/><circle cx="16" cy="8" r="2.300"/><circle cx="12" cy="12" r="2.300"/><circle cx="8" cy="16" r="2.300"/><circle cx="16" cy="16" r="2.300"/></g></svg>',edge:'<svg viewBox="0 0 24 24"><path class="o" d="M4 20 20 4"/><path class="c" d="M4 20 20 4"/></svg>',base:'<svg viewBox="0 0 24 24"><path class="f" d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path class="l" d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>',ground:'<svg viewBox="0 0 24 24"><path class="f" d="m12 11 10 5-10 5-10-5z"/><path class="l" d="M8.5 13V6.5L12 5l3.5 1.5V13L12 14.7z" fill="#fff"/></svg>',fill:'<svg viewBox="0 0 24 24"><circle class="f" cx="12" cy="12" r="9"/></svg>',line:'<svg viewBox="0 0 24 24"><circle class="o" cx="12" cy="12" r="8"/><circle class="c" cx="12" cy="12" r="8"/></svg>',noFill:'<svg viewBox="0 0 24 24"><circle class="l" cx="12" cy="12" r="9"/><path class="no" d="M5.600 18.400 18.400 5.600"/></svg>',noLine:'<svg viewBox="0 0 24 24"><circle class="l" cx="12" cy="12" r="9" stroke-dasharray="2.500 3.200"/><path class="no" d="M5.600 18.400 18.400 5.600"/></svg>',text:'<svg viewBox="0 0 24 24"><path class="l" d="M6 5.500V3.500h12v2M12 3.500V14M9.500 14h5"/><path class="f" d="M3.500 17.500h17v4h-17z"/></svg>',tree:'<svg viewBox="0 0 24 24"><path class="l" d="M12 14v7.500"/><circle class="f" cx="12" cy="9" r="6.500"/></svg>',man:'<svg viewBox="0 0 24 24"><circle class="f" cx="12" cy="5" r="2.800"/><path class="f" d="M8 10h8v6h-1.500v6h-5v-6H8z"/></svg>',area:'<svg viewBox="0 0 24 24"><path class="f" d="M4 7 17 4l3.500 11L9 20z"/></svg>',arrow:'<svg viewBox="0 0 24 24"><path class="o" d="M4 19 18 6M10.500 5H19v8.500"/><path class="c" d="M4 19 18 6M10.500 5H19v8.500"/></svg>'},Ci=(i,t,e,n)=>{let s=lt("label",{className:"swatch","data-tip":t,innerHTML:qf[i]}),r=a=>s.style.setProperty("--c",a);return s.append(xA(e,a=>{r(a),n(a)},t)),r(e),s},xA=(i,t,e)=>{let n=!1;return lt("input",{type:"color",value:i,"aria-label":e,oninput:s=>{n||(qr(),n=!0),t(s.target.value)},onchange:()=>{n=!1}})},Fs=(i,t,e)=>lt("label",{className:"chk"},lt("input",{type:"checkbox",checked:t,onchange:n=>e(n.target.checked)}),i),Wm=(i,t,e,n)=>{let s=lt("select",{"aria-label":n||"",onchange:r=>e(r.target.value)},...Object.entries(i).map(([r,a])=>lt("option",{value:r,textContent:a})));return s.value=t,s},fr=(i,t,e)=>lt("div",{className:"seg"},...Object.entries(i).map(([n,s])=>lt("button",{textContent:s,"aria-pressed":n===t,onclick:()=>e(n)}))),Om={solid:["\u05D0\u05D8\u05D5\u05DD",'<path d="m12 3.500 7.500 4.200v8.600L12 20.500l-7.500-4.200V7.700z" fill="currentColor"/><path d="m4.500 7.700 7.500 4.200 7.500-4.200M12 11.900v8.600" class="cut"/>'],x:["\u05E9\u05E7\u05D5\u05E3",'<path d="m12 3.500 7.500 4.200v8.600L12 20.500l-7.500-4.200V7.700zM4.500 7.700l7.500 4.200 7.500-4.200M12 11.900v8.600"/><path d="M12 3.500v8.400M4.500 16.300l7.500-4.400 7.500 4.400" stroke-dasharray="1.500 2.200" stroke-width="1.200"/>'],h:["\u05D4\u05E1\u05EA\u05E8\u05D4",'<path d="M3 12s3.300-5.500 9-5.500S21 12 21 12s-3.300 5.500-9 5.500S3 12 3 12z"/><circle cx="12" cy="12" r="2.500"/><path d="m4.500 19.500 15-15"/>'],none:["\u05E0\u05D9\u05E7\u05D5\u05D9",'<path d="m13.500 4.500 6 6-8.500 8.500H7.500L4 15.500a1.200 1.200 0 0 1 0-1.700zM9 9l6 6M11 19h9"/>']},yA=(i,t,e)=>lt("div",{className:"seg looks",role:"group","aria-label":"\u05DE\u05E8\u05D0\u05D4"},...i.map(n=>lt("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${Om[n][1]}</svg>`,"data-tip":Om[n][0],"aria-label":Om[n][0],"data-look":n,"aria-pressed":n===t,onclick:()=>{e(n);let s=Lt(`[data-look=${n}]`);s&&s.focus({preventScroll:!0})}})));function v_(i,t,e,n,s){let r=ut.schemes.some(a=>a.items.some(o=>o.type===t.id)||Object.values(a.paint).some(o=>o.t===t.id));return lt("div",{className:"type"+(e?" on":"")},lt("button",{className:"use",title:"\u05D1\u05D7\u05D9\u05E8\u05D4","aria-label":"\u05D1\u05D7\u05D9\u05E8\u05EA "+t.name,"aria-pressed":e,onclick:n}),Ci(i===ut.arrowTypes?"arrow":"area","\u05E6\u05D1\u05E2 "+t.name,t.color,a=>{t.color=a,Ze("all")}),lt("input",{type:"text",value:t.name,"aria-label":"\u05E9\u05DD",onchange:a=>re(()=>{t.name=a.target.value})}),lt("button",{className:"x",textContent:"\xD7",title:r?"\u05D4\u05E1\u05D5\u05D2 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D5\u05DC\u05DB\u05DF \u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05D5\u05EA\u05D5":"\u05DE\u05D7\u05D9\u05E7\u05D4",disabled:r||i.length<2,onclick:()=>{re(()=>{i.splice(i.indexOf(t),1)}),hr=ut.fillTypes[0].id,rc=ut.arrowTypes[0].id,Vt()}}),...e?s:[])}function t_(i,t){return[...ut.arrowTypes.map(e=>v_(ut.arrowTypes,e,e.id===i,()=>t(e.id),[lt("div",{className:"sub"},Wm({solid:"\u05E8\u05E6\u05D9\u05E3",dashed:"\u05DE\u05E7\u05D5\u05D5\u05E7\u05D5",dotted:"\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA"},e.dash,n=>re(()=>{e.dash=n},"marks"),"\u05E1\u05D5\u05D2 \u05E7\u05D5"),Wm({1:"\u05E8\u05D0\u05E9 \u05D0\u05D7\u05D3",2:"\u05E9\u05E0\u05D9 \u05E8\u05D0\u05E9\u05D9\u05DD",0:"\u05D1\u05DC\u05D9 \u05E8\u05D0\u05E9"},e.heads,n=>re(()=>{e.heads=+n},"marks"),"\u05E8\u05D0\u05E9\u05D9 \u05D7\u05E5"),On("\u05E2\u05D5\u05D1\u05D9",ms(e.width,.4,5,.1,n=>{e.width=n,Ze("marks")})))])),lt("button",{className:"ghost",textContent:"+ \u05E1\u05D5\u05D2 \u05D7\u05E5",onclick:()=>{let e=Jn();re(()=>ut.arrowTypes.push({id:e,name:"\u05E1\u05D5\u05D2 \u05D7\u05D3\u05E9",color:"#7a5bb5",width:1.7,dash:"solid",heads:1}),"marks"),t(e)}})]}var mo=null,M_=i=>Kr(i)?"plain":xr(i)?"tex":"type";function Xm(i,t,e,n){mo||(mo={p:"dots",fg:"#8d8782",bg:"#f6f3ef",s:Math.max(.3,+(it.unit*1.6).toPrecision(1))});let s=n?n.way:M_(t),r=[...new Set(ut.schemes.flatMap(l=>[...Object.values(l.paint).map(c=>c.t),...l.items.map(c=>c.type)]).filter(Kr))].slice(-8),a=n?[...new Set([po,...r])]:r,o=n?n.now:t;return n&&s==="plain"&&!Kr(t)&&(t=po),[fr({plain:"\u05E6\u05D1\u05E2 \u05D7\u05D5\u05E4\u05E9\u05D9",type:"\u05DC\u05E4\u05D9 \u05D9\u05D9\u05E2\u05D5\u05D3",tex:"\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4"},s,l=>{l!==s&&(n?n.set(l):e(l==="plain"?po:l==="tex"?Qf(mo):hr))}),...s==="plain"?[lt("div",{className:"paint wrap"},Ci(i,"\u05D1\u05D7\u05D9\u05E8\u05EA \u05E6\u05D1\u05E2",t,l=>{po=l,e(l,!0)}),...a.map(l=>{let c=lt("button",{className:"chip",title:"\u05E6\u05D1\u05E2 \u05E9\u05DB\u05D1\u05E8 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9","aria-label":"\u05E6\u05D1\u05E2 \u05E9\u05DB\u05D1\u05E8 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 "+l,"aria-pressed":l===o,onclick:()=>{po=l,e(l)}});return c.style.background=l,c}))]:s==="tex"?_A(xr(o)?Jr(o):null,e):PA(o,e)]}function _A(i,t){i&&(mo=i);let e={...i||mo},n=Object.keys(zs).map(()=>lt("canvas")),s=()=>it.patternPics(e.fg,e.bg,n),r=h=>{mo={...e},t(Qf(e),h)};s();let a=Math.log(.1),o=Math.log(30),l=h=>`${h<1?Math.round(h*100)+' \u05E1"\u05DE':+h.toFixed(1)+" \u05DE'"}`,c=ms((Math.log(e.s)-a)/(o-a),0,1,.01,h=>{e.s=+Math.exp(a+h*(o-a)).toPrecision(2),c.previousElementSibling.textContent=`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 ${l(e.s)}`,r(!0)});return c.setAttribute("aria-label","\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DC \u05D4\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4"),[lt("div",{className:"icons tex"},...Object.entries(zs).map(([h,u],f)=>lt("button",{"data-tip":u,"aria-label":u,"data-tex":h,"aria-pressed":!!i&&h===e.p,onclick:()=>{e.p=h,r();let d=Lt(`[data-tex=${h}]`);d&&d.focus({preventScroll:!0})}},n[f]))),lt("div",{className:"paint"},Ci("texFg","\u05E6\u05D1\u05E2 \u05D4\u05D3\u05D5\u05D2\u05DE\u05D4",e.fg,h=>{e.fg=h,s(),r(!0)}),Ci("texBg","\u05E6\u05D1\u05E2 \u05D4\u05E8\u05E7\u05E2 \u05E9\u05DC \u05D4\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4",e.bg,h=>{e.bg=h,s(),r(!0)}),lt("button",{className:"swatch swap",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.500h13M14.500 5 18 8.500 14.500 12M19 15.500H6M9.500 12 6 15.500 9.500 19"/></svg>',"data-tip":"\u05D4\u05D7\u05DC\u05E4\u05D4 \u05D1\u05D9\u05DF \u05D4\u05E6\u05D1\u05E2\u05D9\u05DD","aria-label":"\u05D4\u05D7\u05DC\u05E4\u05D4 \u05D1\u05D9\u05DF \u05D4\u05E6\u05D1\u05E2\u05D9\u05DD",onclick:()=>{[e.fg,e.bg]=[e.bg,e.fg],r()}})),On(`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 ${l(e.s)}`,c)]}var ri=new Set,Fe=null,dr=null,ki=!1,Kl=40,cr={key:"",on:new Map,t:0},cc=()=>ki?it.seenCut:it.seen,jl=i=>i.toLocaleString(),Bm=()=>Object.values(ut.cut||{}).reduce((i,t)=>i+t.length,0);function vA(){xe.lines&&xe.lines.kind||(ds("\u05DE\u05D6\u05D4\u05D4 \u05E7\u05D5\u05D5\u05D9\u05DD\u2026"),setTimeout(()=>{let i=performance.now();wy(xe),ds(""),Wt==="clean"&&Vt(),xe.lines.ms=Math.round(performance.now()-i)},30))}function ur(i){ri=new Set(i),Vt(),Ie()}var e_={free:["\u05E7\u05D5\u05D5\u05D9\u05DD \u05EA\u05DC\u05D5\u05E9\u05D9\u05DD","\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05DC\u05D0 \u05EA\u05D5\u05D7\u05DE\u05D9\u05DD \u05E9\u05D5\u05DD \u05DE\u05E9\u05D8\u05D7",(i,t)=>i.kind[t]===1],flat:["\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05D7\u05D5\u05E6\u05D9\u05DD \u05DE\u05E9\u05D8\u05D7","\u05E7\u05D5\u05D5\u05D9\u05DD \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05D7\u05DC\u05E7\u05D9\u05DD \u05E9\u05DC \u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E9\u05D5\u05E8, \u05D1\u05D0\u05D5\u05EA\u05D5 \u05E6\u05D1\u05E2. \u05DB\u05D5\u05DC\u05DC \u05D7\u05DC\u05D5\u05E7\u05D5\u05EA \u05DE\u05DB\u05D5\u05D5\u05E0\u05D5\u05EA, \u05DC\u05DE\u05E9\u05DC \u05E7\u05D5\u05D5\u05D9 \u05E7\u05D5\u05DE\u05D5\u05EA \u05E2\u05DC \u05D7\u05D6\u05D9\u05EA",(i,t)=>i.kind[t]===2],short:["\u05E7\u05D5\u05D5\u05D9\u05DD \u05E7\u05E6\u05E8\u05D9\u05DD","\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05DB\u05DC \u05D4\u05D0\u05D5\u05E8\u05DA \u05D4\u05E8\u05E6\u05D9\u05E3 \u05E9\u05DC\u05D4\u05DD \u05E7\u05E6\u05E8 \u05DE\u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05E0\u05D1\u05D7\u05E8\u05D4",(i,t)=>i.len[t]<Kl/100]};function MA(){let i=xe.lines&&xe.lines.kind?xe.lines:null,t=cc(),e=ri.size,n=ki?"\u05D4\u05D7\u05D6\u05E8\u05EA":"\u05DE\u05D7\u05D9\u05E7\u05EA",s=Object.entries(e_).map(([r,[a,o,l]])=>[r,a,o,i&&!ki?t.filter(c=>l(i,c)):[]]);return si("\u05E0\u05D9\u05E7\u05D5\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD",fr({cut:"\u05DE\u05D7\u05D9\u05E7\u05D4",back:`\u05E9\u05D7\u05D6\u05D5\u05E8${Bm()?` (${jl(Bm())})`:""}`},ki?"back":"cut",r=>{ki=r==="back",dr=null,ur([])}),...ut.style.edgeW>0?[]:[lt("p",{className:"warn",textContent:"\u05E2\u05D5\u05D1\u05D9 \u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05D1\u05E1\u05D2\u05E0\u05D5\u05DF \u05D4\u05D5\u05D0 0, \u05D5\u05DC\u05DB\u05DF \u05E7\u05D5\u05D5\u05D9 \u05D4\u05DE\u05D5\u05D3\u05DC \u05DC\u05D0 \u05DE\u05D5\u05E6\u05D2\u05D9\u05DD."})],lt("p",{className:"dim",textContent:ki?"\u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05E0\u05DE\u05D7\u05E7\u05D5 \u05DE\u05D5\u05E4\u05D9\u05E2\u05D9\u05DD \u05D1\u05DB\u05D7\u05D5\u05DC. \u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05D0\u05EA \u05DE\u05D4 \u05E9\u05E8\u05D5\u05E6\u05D9\u05DD \u05DC\u05D4\u05D7\u05D6\u05D9\u05E8.":"\u05DC\u05D7\u05D9\u05E6\u05D4 \u05DE\u05E1\u05DE\u05E0\u05EA \u05E7\u05D5, \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05D0\u05EA \u05DB\u05DC \u05D4\u05D4\u05DE\u05E9\u05DA \u05E9\u05DC\u05D5. \u05DE\u05E1\u05D2\u05E8\u05EA \u05DC\u05E6\u05D3 \u05D9\u05DE\u05D9\u05DF \u05DE\u05E1\u05DE\u05E0\u05EA \u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05DC\u05DE\u05D9\u05DD \u05E9\u05D1\u05EA\u05D5\u05DB\u05D4, \u05D5\u05DC\u05E6\u05D3 \u05E9\u05DE\u05D0\u05DC \u05D2\u05DD \u05DB\u05DC \u05E7\u05D5 \u05E9\u05D4\u05D9\u05D0 \u05E0\u05D5\u05D2\u05E2\u05EA \u05D1\u05D5. Shift \u05D5\u05DE\u05E1\u05D2\u05E8\u05EA \u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD \u05DE\u05D4\u05E1\u05D9\u05DE\u05D5\u05DF."}),...ki?[]:[lt("h3",{textContent:"\u05D6\u05D9\u05D4\u05D5\u05D9 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9"}),...s.flatMap(([r,a,o,l])=>{let c=l.length>0&&l.every(h=>ri.has(h));return[lt("button",{className:"find","data-find":r,title:o,disabled:!l.length,"aria-pressed":c,onclick:()=>{let h=new Set(ri);for(let u of l)c?h.delete(u):h.add(u);ur(h),Lt(`[data-find=${r}]`).focus({preventScroll:!0})}},lt("span",{textContent:a}),lt("b",{textContent:i?jl(l.length):"\u2026"})),...r==="short"?[On(`\u05E2\u05D3 ${Kl} \u05E1"\u05DE`,lt("input",{type:"range",min:5,max:300,step:5,value:Kl,"aria-label":"\u05D0\u05D5\u05E8\u05DA \u05DE\u05E8\u05D1\u05D9 \u05E9\u05DC \u05E7\u05D5 \u05E7\u05E6\u05E8",oninput:h=>{Kl=+h.target.value,h.target.previousElementSibling.textContent=`\u05E2\u05D3 ${Kl} \u05E1"\u05DE`,Lt("[data-find=short] b").textContent=i?jl(cc().filter(u=>e_.short[2](i,u)).length):"\u2026"},onchange:()=>Vt()}))]:[]]})],lt("div",{className:"pair"},lt("button",{className:"main",id:"wipe",textContent:e?`${n} ${e===1?"\u05E7\u05D5 \u05D0\u05D7\u05D3":jl(e)+" \u05E7\u05D5\u05D5\u05D9\u05DD"}`:`${n} \u05D4\u05DE\u05E1\u05D5\u05DE\u05E0\u05D9\u05DD`,title:"Delete",disabled:!e,onclick:S_}),lt("button",{textContent:"\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05E1\u05D9\u05DE\u05D5\u05DF",title:"Esc",disabled:!e,onclick:()=>ur([])})),...ki?[lt("button",{className:"ghost",textContent:"\u05D4\u05D7\u05D6\u05E8\u05EA \u05DB\u05DC \u05DE\u05D4 \u05E9\u05E0\u05DE\u05D7\u05E7",disabled:!Bm(),onclick:()=>{re(()=>{delete ut.cut},"base"),ur([]),Oe("\u05DB\u05DC \u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05D4\u05D5\u05D7\u05D6\u05E8\u05D5")}})]:[],lt("p",{className:"dim",textContent:"\u05D4\u05DE\u05D7\u05D9\u05E7\u05D4 \u05D7\u05DC\u05D4 \u05E2\u05DC \u05DB\u05DC \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD \u05D5\u05E2\u05DC \u05D4\u05D9\u05D9\u05E6\u05D5\u05D0. \u05D4\u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3 \u05D5\u05D4\u05E7\u05D5\u05D1\u05E5 \u05D1\u05E1\u05E7\u05E6'\u05D0\u05E4 \u05DC\u05D0 \u05DE\u05E9\u05EA\u05E0\u05D9\u05DD."}))}function S_(){let i=ri.size;if(!i)return;let t=zi(xe),e=by(t,[...ri],cc()),n=!ki;re(()=>{ut.cut=vy(xe,ut.cut,e,n),Object.keys(ut.cut).length||delete ut.cut},"base"),dr=null,ur([]);let s=i===1?"\u05E7\u05D5 \u05D0\u05D7\u05D3":jl(i)+" \u05E7\u05D5\u05D5\u05D9\u05DD";Oe(n?`${i===1?"\u05E0\u05DE\u05D7\u05E7":"\u05E0\u05DE\u05D7\u05E7\u05D5"} ${s}. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D7\u05D6\u05D9\u05E8 \u05E2\u05DD "\u05D1\u05D9\u05D8\u05D5\u05DC \u05E4\u05E2\u05D5\u05DC\u05D4" \u05D0\u05D5 \u05D1\u05DC\u05E9\u05D5\u05E0\u05D9\u05EA \u05D4\u05E9\u05D7\u05D6\u05D5\u05E8`:`${i===1?"\u05D4\u05D5\u05D7\u05D6\u05E8":"\u05D4\u05D5\u05D7\u05D6\u05E8\u05D5"} ${s}`)}function SA(){if(!Fe)return;let i=Fe,t=zi(xe),e=cc(),n=new Set(ri);if(Fe=null,i.moved){let r=it.linesIn(Math.min(i.x,i.x1),Math.min(i.y,i.y1),Math.max(i.x,i.x1),Math.max(i.y,i.y1),e,i.x1<i.x);for(let a of r)i.off?n.delete(a):n.add(a);return ur(n)}let s=it.lineAt(i.x,i.y,e);if(s===null)return Ie();if(i.twice){let r=new Set(e),a=n.has(s);for(let o of gm(t,mm(t,s,l=>r.has(l)),e))a?n.add(o):n.delete(o)}else{let r=!n.has(s)&&!i.off;for(let a of gm(t,[s],e))r?n.add(a):n.delete(a)}ur(n)}function bA(i){let t=it.cam.matrixWorld.elements.join()+it.cam.projectionMatrix.elements.join()+it.W,e=t===cr.key,n=s=>{let r="";for(let a of s){let o=it.ends2(a);o&&(r+=`M${o[0].toFixed(1)} ${o[1].toFixed(1)}L${o[2].toFixed(1)} ${o[3].toFixed(1)}`)}return r};if(!e)clearTimeout(cr.t),cr.t=setTimeout(()=>{cr={key:t,on:new Map,t:0},Wt==="clean"&&Ie()},cr.key?140:0);else{let s=a=>{let o=cr.on.get(a);return o===void 0&&cr.on.set(a,o=it.lineSeen(a)),o},r=a=>a.length>2e4?a:a.filter(s);if(ki&&i("path",{d:n(r(it.seenCut)),class:"gone"}),ri.size){let a=n(r([...ri]));i("path",{d:a,class:"marked halo"}),i("path",{d:a,class:"marked"})}}dr!==null&&!Fe&&i("path",{d:n([dr]),class:"nearline"}),Fe&&Fe.moved&&i("rect",{x:Math.min(Fe.x,Fe.x1),y:Math.min(Fe.y,Fe.y1),width:Math.abs(Fe.x1-Fe.x),height:Math.abs(Fe.y1-Fe.y),class:"box"+(Fe.x1<Fe.x?" touch":"")})}var Ne=[],Vi="",Bf=null,b_=()=>Ne.length>1?`\u05E0\u05D1\u05D7\u05E8\u05D5 ${Ne.length} \u05E4\u05E8\u05D9\u05D8\u05D9\u05DD \u05DE\u05D4\u05DE\u05D5\u05D3\u05DC`:Ne[0].kind==="face"?"\u05E0\u05D1\u05D7\u05E8 \u05DE\u05E9\u05D8\u05D7 \u05D0\u05D7\u05D3":Ne[0].kind==="body"?"\u05E0\u05D1\u05D7\u05E8 \u05D2\u05D5\u05E3 \u05D0\u05D7\u05D3":"\u05E0\u05D1\u05D7\u05E8\u05D4 \u05E7\u05D1\u05D5\u05E6\u05D4 \u05D0\u05D5 \u05E7\u05D5\u05DE\u05E4\u05D5\u05E0\u05E0\u05D8";function yo(){Ne=[],Vi="",Bf=null,go&&Wt==="select"&&(He.shut.paint=!0,go=!1,_o())}function uc(i){if(!i.length)return yo();let t=!Ne.length;Ne=i,Bf=null,Hr("paint")||(go=!0,A_("paint")),t&&requestAnimationFrame(()=>{let e=Lt("[data-part=paint]");e&&Ne.length&&e.scrollIntoView({block:"nearest"})})}function wA(i,t,e){let n=it.hit(i,t);if(!n){e||yo();return}let s=xe.parts[n.part],r=Vi&&(s.key===Vi||s.key.startsWith(Vi+"/"));!e&&!r&&(Vi="");let a=s.alias&&Ne.find(c=>c.kind==="body"&&c.part===n.part),o=a||Am(xe,n,Vi),l=Ne.some(c=>c.k===o.k&&c.kind===o.kind);if(!e){l&&Ne.length===1||uc([o]);return}uc(l?Ne.filter(c=>c.k!==o.k||c.kind!==o.kind):[...Ne,o])}function TA(i,t,e){let n=it.hit(i,t);if(!n)return;if(xe.parts[n.part].alias){let r=Dy(xe,n.part);uc([...e?Ne.filter(a=>a.part!==n.part):[],r])}else{let r=Ne.length===1&&Ne[0];if(e||!r||r.kind!=="group"||!r.parts.includes(n.part))return;Vi=r.k,uc([Am(xe,n,Vi)])}Vt(),Ie()}function AA(){let i=Ne.length===1&&Vi;if(!i)return yo();Vi=i.includes("/")?i.slice(0,i.lastIndexOf("/")):"",uc([Em(xe,i)])}function EA(){let i=new Set,t=new Set,e=ae().paint;for(let n of Ne)for(let s of n.faces){let r=it.look(xe.faces[s].part,s,e);i.add(r.t||""),t.add(r.m||"")}return{t:i.size===1?[...i][0]:void 0,m:t.size===1?[...t][0]:void 0}}function n_(i,t,e){let n=()=>{for(let s of Ne)Uy(xe,ae().paint,s,i,t,(...r)=>it.look(...r))};e?(n(),Ze("base")):(re(n,"base"),Vt())}function CA(){let i=Ne.filter(a=>a.kind!=="face"&&Xl(xe,ae().paint,a).built>.3);if(!i.length)return[];let t=i.map(a=>Xl(xe,ae().paint,a)),e=Math.max(...t.map(a=>a.built)),n=t[0].now,s=a=>`\u05D2\u05D5\u05D1\u05D4 ${Math.round(a*10)/10} \u05DE'`,r=On(s(n),ms(n,Math.max(.5,Math.round(e*.05)),Math.max(30,Math.ceil(e*3)),.5,a=>{for(let o of i)_m(xe,ae().paint,o,a);r.firstChild.textContent=s(a),Ze("all")}));return r.querySelector("input").setAttribute("aria-label","\u05D2\u05D5\u05D1\u05D4 \u05D4\u05E0\u05E4\u05D7 \u05D1\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4"),r.querySelector("input").addEventListener("change",()=>Vt()),r.title="\u05E8\u05E7 \u05D1\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4. \u05D4\u05DE\u05D5\u05D3\u05DC \u05D1\u05E1\u05E7\u05E6'\u05D0\u05E4 \u05DC\u05D0 \u05DE\u05E9\u05EA\u05E0\u05D4",[r,...t.some(a=>Math.abs(a.now-a.built)>.01)?[lt("button",{className:"ghost",textContent:"\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D2\u05D5\u05D1\u05D4 \u05D4\u05DE\u05E7\u05D5\u05E8\u05D9",onclick:()=>{re(()=>{for(let a of i)_m(xe,ae().paint,a,Xl(xe,ae().paint,a).built)}),Vt()}})]:[]]}function RA(){let{t:i,m:t}=EA(),e=Bf??M_(i||sc||hr);return si("\u05E6\u05D1\u05D9\u05E2\u05D4",lt("p",{textContent:b_()}),yA(["solid","x","h","none"],t===void 0?"":t||"solid",n=>n_(n)),...Xm("base",i||(e==="plain"?po:hr),(n,s)=>{w_(n,!0),n_("type",n,s)},{way:e,set:n=>{Bf=n,Vt()},now:i}),...CA(),lt("button",{className:"ghost",textContent:"\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05D1\u05D7\u05D9\u05E8\u05D4",title:"Esc",onclick:()=>{yo(),Vt(),Ie()}}))}var w_=(i,t)=>{Kr(i)||xr(i)?sc=i:(sc=null,hr=i),t||Vt()};function PA(i,t){return[...ut.fillTypes.map(e=>v_(ut.fillTypes,e,e.id===i,()=>t(e.id),[lt("div",{className:"sub"},Fs("\u05D2\u05E8\u05D3\u05D9\u05D0\u05E0\u05D8",e.grad,n=>re(()=>{e.grad=n})),Fs("\u05D1\u05DE\u05E7\u05E8\u05D0",!e.hide,n=>re(()=>{e.hide=!n},"marks")))])),lt("button",{className:"ghost",textContent:"+ \u05D9\u05D9\u05E2\u05D5\u05D3",onclick:()=>{let e=Jn();re(()=>ut.fillTypes.push({id:e,name:"\u05D9\u05D9\u05E2\u05D5\u05D3 \u05D7\u05D3\u05E9",color:"#c9a227",grad:!1})),t(e)}})]}var si=(i,...t)=>({t:i,k:t}),Wr={views:"\u05DE\u05D1\u05D8\u05D9\u05DD \u05D5\u05E9\u05DB\u05D1\u05D5\u05EA",item:"\u05D0\u05DC\u05DE\u05E0\u05D8",paint:"\u05E6\u05D1\u05D9\u05E2\u05D4",style:"\u05E1\u05D2\u05E0\u05D5\u05DF"},nc=Object.keys(Wr),T_="axo-panel-v1",He={order:nc,gone:{},shut:{views:!0,paint:!0}},Lf=!1,go=!1;try{let i=JSON.parse(localStorage.getItem(T_));i&&(He={order:[...i.order.filter(t=>Wr[t]),...nc.filter(t=>!i.order.includes(t))],gone:i.gone||{},shut:i.shut||{}})}catch{}var _o=()=>{try{localStorage.setItem(T_,JSON.stringify(He))}catch{}},Hr=i=>!He.gone[i]&&!He.shut[i];function A_(i){Hr(i)||(He.gone[i]&&Oe(`"${Wr[i]}" \u05D4\u05D5\u05D7\u05D6\u05E8 \u05DC\u05E4\u05D0\u05E0\u05DC`),delete He.gone[i],delete He.shut[i],_o())}function i_(i){i==="paint"&&(go=!1),He.shut[i]?delete He.shut[i]:He.shut[i]=!0,_o(),Vt()}var E_=i=>{He.order=i,_o(),Vt()};function IA(i,t){if(i.button)return;i.preventDefault();let e=i.clientY,n=Lt(".choices"),s=f=>n.querySelector(`[data-row="${f}"]`),r=He.order.indexOf(t),a=s(He.order[1]).offsetTop-s(He.order[0]).offsetTop,o=He.order,l=!1,c=f=>{if(!l){if(Math.abs(f.clientY-e)<4)return;l=!0,n.classList.add("sorting"),s(t).classList.add("held")}let d=He.order.filter(p=>p!==t);d.splice(Math.max(0,Math.min(d.length,r+Math.round((f.clientY-e)/a))),0,t),o=d,o.forEach((p,_)=>{s(p).style.order=_+1})},h=f=>{removeEventListener("pointermove",c),removeEventListener("pointerup",h),removeEventListener("pointercancel",h),removeEventListener("keydown",u,!0),l&&(f.type==="pointerup"?E_(o):Vt())},u=f=>{f.key==="Escape"&&(f.preventDefault(),f.stopPropagation(),h(f))};addEventListener("pointermove",c),addEventListener("pointerup",h),addEventListener("pointercancel",h),addEventListener("keydown",u,!0)}function LA(i,t){let e=[...He.order],n=e.indexOf(i),s=n+t;s<0||s>=e.length||(e.splice(n,1),e.splice(s,0,i),E_(e),Lt(`[data-row="${i}"] .grab`).focus())}var C_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',NA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/></svg>',DA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16l-6.200 7.500V19l-3.600-2v-4.500z"/></svg>';function UA(i,{t,k:e}){let n=Hr(i);return lt("section",{"data-part":i},lt("div",{className:"head",onclick:()=>i_(i)},lt("button",{className:"fold",innerHTML:C_,title:n?"\u05E1\u05D2\u05D9\u05E8\u05D4":"\u05E4\u05EA\u05D9\u05D7\u05D4","aria-label":Wr[i],"aria-expanded":String(n),onclick:s=>{s.stopPropagation(),i_(i),Lt(`[data-part="${i}"] .fold`).focus()}}),lt("h2",{textContent:t})),...n?[lt("div",{className:"body"},...e)]:[])}function FA(){let i=nc.filter(t=>!He.gone[t]).length;return lt("div",{className:"filter"},lt("button",{id:"filter",innerHTML:DA+`<span>\u05E1\u05D9\u05E0\u05D5\u05DF${i<nc.length?` (${i} \u05DE\u05EA\u05D5\u05DA ${nc.length})`:""}</span>`,title:"\u05D0\u05D9\u05DC\u05D5 \u05D7\u05DC\u05E7\u05D9\u05DD \u05D9\u05D5\u05E4\u05D9\u05E2\u05D5 \u05D1\u05E4\u05D0\u05E0\u05DC, \u05D5\u05D1\u05D0\u05D9\u05D6\u05D4 \u05E1\u05D3\u05E8","aria-expanded":String(Lf),onclick:()=>{Lf=!Lf,Vt(),Lt("#filter").focus()}}),...Lf?[lt("div",{className:"choices",role:"group","aria-label":"\u05DE\u05D4 \u05DC\u05D4\u05E6\u05D9\u05D2 \u05D1\u05E4\u05D0\u05E0\u05DC"},...He.order.map(t=>lt("div",{className:"choice","data-row":t},Fs(Wr[t],!He.gone[t],e=>{e?(delete He.gone[t],delete He.shut[t]):He.gone[t]=!0,_o(),Vt()}),lt("button",{className:"grab",innerHTML:NA,title:"\u05D2\u05E8\u05D9\u05E8\u05D4 \u05DC\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05E1\u05D3\u05E8","aria-label":`\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05DE\u05D9\u05E7\u05D5\u05DD \u05E9\u05DC ${Wr[t]}, \u05D7\u05E6\u05D9\u05DD \u05DC\u05DE\u05E2\u05DC\u05D4 \u05D5\u05DC\u05DE\u05D8\u05D4`,onpointerdown:e=>IA(e,t),onkeydown:e=>{(e.key==="ArrowUp"||e.key==="ArrowDown")&&(e.preventDefault(),LA(t,e.key==="ArrowUp"?-1:1))}}))))]:[])}function Vt(){document.querySelectorAll("#tools [data-t]").forEach(o=>o.setAttribute("aria-pressed",o.dataset.t===Wt)),Lt("#hint").textContent=__[Wt][1],Ne.length&&(Zt||Wt!=="select")&&yo();let i=ut.style,t={},e=Zt&&Zn(Zt),n=ae();if(Hr("views")&&(t.views=WA()),e){let o=(c,h,u="marks")=>{re(()=>{e[c]=h},u),Vt()},l=[];e.kind==="arrow"&&l.push(...t_(e.type,c=>o("type",c)),...a_(e),lt("button",{textContent:"\u05D4\u05D9\u05E4\u05D5\u05DA \u05DB\u05D9\u05D5\u05D5\u05DF",onclick:()=>o("pts",[...e.pts].reverse())})),e.kind==="area"&&l.push(lt("p",{textContent:`\u05E9\u05D8\u05D7: ${Math.round(JA(it.areaLine(e))).toLocaleString()} \u05DE"\u05E8 (\u05D1\u05D4\u05D9\u05D8\u05DC)`}),...Xm("area",e.type,(c,h)=>{h?(e.type=c,Ze("marks")):o("type",c)}),...a_(e)),e.kind==="pin"&&l.push(m_(e.icon,c=>o("icon",c)),...p_(e.icon,e,!0),...l_(e,c=>{re(c,"marks"),Vt()},()=>Ze("marks"))),e.kind==="text"&&l.push(...s_(e,c=>{re(c,"marks"),Vt()},()=>Ze("marks"))),e.kind==="shape"&&l.push(...c_(e,c=>{re(c,"marks"),Vt()},()=>Ze("marks"))),e.kind==="scatter"&&l.push(...r_(e,()=>Ze("marks"))),l.push(YA(),BA(e),...$A(e),lt("button",{className:"danger",textContent:"\u05DE\u05D7\u05D9\u05E7\u05D4",onclick:dc})),t.item=si({arrow:"\u05D7\u05E5 \u05E0\u05D1\u05D7\u05E8",area:"\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF \u05E0\u05D1\u05D7\u05E8",pin:"\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05E0\u05D1\u05D7\u05E8",text:"\u05D8\u05E7\u05E1\u05D8 \u05E0\u05D1\u05D7\u05E8",scatter:"\u05E9\u05D5\u05E8\u05D4 \u05E0\u05D1\u05D7\u05E8\u05EA",shape:"\u05E6\u05D5\u05E8\u05D4 \u05E0\u05D1\u05D7\u05E8\u05EA"}[e.kind],...l)}let s=()=>Ne.length?RA():si("\u05E6\u05D1\u05D9\u05E2\u05D4",lt("p",{className:"dim",textContent:"\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05D2\u05D5\u05E3 \u05D0\u05D5 \u05DE\u05E9\u05D8\u05D7 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4, \u05D5\u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D9\u05D5\u05E4\u05D9\u05E2\u05D5 \u05DB\u05D0\u05DF. \u05D0\u05EA \u05E6\u05D1\u05E2 \u05D4\u05E7\u05E8\u05E7\u05E2 \u05DE\u05E9\u05E0\u05D9\u05DD \u05EA\u05D7\u05EA \u05E1\u05D2\u05E0\u05D5\u05DF \u2190 \u05E8\u05E7\u05E2."}),lt("button",{className:"ghost",textContent:"\u05D4\u05D7\u05D6\u05E8\u05EA \u05DB\u05DC \u05D4\u05DE\u05D5\u05E1\u05EA\u05E8\u05D9\u05DD \u05D5\u05D4\u05E9\u05E7\u05D5\u05E4\u05D9\u05DD",disabled:!Object.values(n.paint).some(o=>o.m),onclick:()=>re(()=>{for(let o in n.paint)delete n.paint[o].m,Object.keys(n.paint[o]).length||delete n.paint[o]},"base")}));Hr("paint")&&(t.paint=s()),e||(Wt==="clean"?t.item=MA():Wt==="area"?t.item=si("\u05E6\u05D1\u05E2 \u05D4\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF",o_(),...Xm("area",sc||hr,w_)):Wt==="arrow"||Wt==="vert"?t.item=si("\u05E1\u05D5\u05D2 \u05D7\u05E5",...Wt==="arrow"?[o_()]:[],...t_(rc,o=>{rc=o,Vt()})):Wt==="pin"?t.item=si("\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF",m_(tc,o=>{tc=o,Vt()}),...p_(tc,km),...l_(km,o=>{o(),Vt()},()=>{})):Wt==="shape"?(D_(),t.item=si("\u05E6\u05D5\u05E8\u05D5\u05EA",...c_(ac,o=>{o(),Vt()},()=>{}))):Wt==="text"?t.item=si("\u05D8\u05E7\u05E1\u05D8",...s_(ec,o=>{o(),ee=null,Vt(),Ie()},()=>{})):Wt==="scatter"?t.item=si("\u05E2\u05E6\u05D9\u05DD \u05D5\u05D0\u05E0\u05E9\u05D9\u05DD",fr({tree:"\u05E2\u05E6\u05D9\u05DD",man:"\u05D0\u05E0\u05E9\u05D9\u05DD"},Df.what,o=>{Df=x_[o],Vt()}),...r_(Df,()=>{})):t.item=si("\u05D0\u05DC\u05DE\u05E0\u05D8",lt("p",{className:"dim",textContent:Ne.length?`${b_()}. \u05E2\u05D5\u05E8\u05DB\u05D9\u05DD \u05EA\u05D7\u05EA "\u05E6\u05D1\u05D9\u05E2\u05D4". Shift \u05DE\u05D5\u05E1\u05D9\u05E3 \u05D0\u05D5 \u05DE\u05D5\u05E8\u05D9\u05D3, \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05E0\u05DB\u05E0\u05E1\u05EA \u05E4\u05E0\u05D9\u05DE\u05D4, Esc \u05D7\u05D5\u05D6\u05E8.`:"\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D2\u05D5\u05E3 \u05D0\u05D5 \u05E2\u05DC \u05D0\u05DC\u05DE\u05E0\u05D8 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4, \u05D0\u05D5 \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05DB\u05DC\u05D9 \u05DE\u05D4\u05E1\u05E8\u05D2\u05DC."}),...Os&&Wt==="select"?[lt("button",{textContent:`\u05D4\u05D3\u05D1\u05E7\u05EA "${Xr(Os.it)}" \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E7\u05D5\u05DD`,title:"Ctrl+V",onclick:Zf})]:[]));let r=(o,l,c,h,u,f="base")=>On(o,ms(i[l],c,h,u,d=>{i[l]=d,Ze(f)}));Hr("style")&&(t.style=si("\u05E1\u05D2\u05E0\u05D5\u05DF",fr(Object.fromEntries(Object.entries(yr).map(([o,l])=>[o,l.name])),i.preset,o=>{re(()=>{Object.assign(i,yr[o],{preset:o})}),Vt()}),r("\u05DB\u05D9\u05D5\u05D5\u05DF \u05D4\u05E6\u05DC","az",0,360,1),r("\u05D2\u05D5\u05D1\u05D4 \u05D4\u05E9\u05DE\u05E9","el",15,80,1),r("\u05E2\u05D5\u05E6\u05DE\u05EA \u05E6\u05DC","shadow",0,1,.02),r("\u05E8\u05DB\u05D5\u05EA \u05E6\u05DC","blur",0,1,.02),r("\u05D4\u05E6\u05DC\u05DC\u05D4 \u05D1\u05D9\u05DF \u05E0\u05E4\u05D7\u05D9\u05DD","ao",0,1,.02),r("\u05D4\u05E6\u05DC\u05DC\u05D4 \u05E2\u05DC \u05D4\u05E4\u05D0\u05D5\u05EA","face",0,1,.02),r("\u05D8\u05D5\u05D5\u05D7 \u05D4\u05D4\u05E6\u05DC\u05DC\u05D4","reach",2,24,.5),r("\u05D7\u05D5\u05DD \u05D4\u05D0\u05D5\u05E8","warm",0,1,.02),lt("div",{className:"swatches",role:"group","aria-labelledby":"sw-title"},lt("span",{id:"sw-title",textContent:"\u05E6\u05D1\u05E2\u05D9\u05DD"}),lt("div",{},...[["\u05E7\u05D5\u05D5\u05D9\u05DD","edge","lines"],["\u05E0\u05E4\u05D7\u05D9\u05DD","base","solids"],["\u05E8\u05E7\u05E2","ground","ground"]].map(([o,l,c])=>{let h=lt("button",{className:"swatch","data-tip":o,"aria-label":o,id:c,"aria-expanded":String(fo===l),innerHTML:qf[l],onclick:()=>{fo=fo===l?null:l,Vt(),Lt("#"+h.id).focus()}});return h.style.setProperty("--c",i[l]),h}))),...fo==="edge"?[lt("div",{className:"lines",role:"group","aria-label":"\u05E7\u05D5\u05D5\u05D9\u05DD"},lt("div",{className:"paint"},Ci("edge","\u05E6\u05D1\u05E2 \u05D4\u05E7\u05D5",i.edge,o=>{i.edge=o,Lt("#lines").style.setProperty("--c",o),Ze("base")})),r("\u05E2\u05D5\u05D1\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD","edgeW",0,3,.1),r("\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8 \u05D7\u05D9\u05E6\u05D5\u05E0\u05D9","sil",0,9,.1),r("\u05E1\u05E7\u05D9\u05E6\u05EA\u05D9","sketch",0,1,.02))]:[],...fo==="base"?[lt("div",{className:"lines",role:"group","aria-label":"\u05E0\u05E4\u05D7\u05D9\u05DD"},lt("div",{className:"paint"},Ci("base","\u05E6\u05D1\u05E2 \u05D4\u05E0\u05E4\u05D7\u05D9\u05DD",i.base,o=>{i.base=o,Lt("#solids").style.setProperty("--c",o),Ze("base")})),Fs("\u05E6\u05D1\u05E2\u05D9\u05DD \u05DE\u05E7\u05D5\u05E8\u05D9\u05D9\u05DD \u05DE\u05D4\u05DE\u05D5\u05D3\u05DC",i.materials,o=>re(()=>{i.materials=o},"base")))]:[],...fo==="ground"?[lt("div",{className:"lines",role:"group","aria-label":"\u05E8\u05E7\u05E2"},lt("div",{className:"paint"},Ci("ground","\u05E6\u05D1\u05E2 \u05D4\u05E8\u05E7\u05E2",i.ground,o=>{i.ground=o,Lt("#ground").style.setProperty("--c",o),Ze("base")})),Fs("\u05DE\u05E9\u05D8\u05D7 \u05E7\u05E8\u05E7\u05E2",i.groundOn,o=>re(()=>{i.groundOn=o},"base")),r("\u05D3\u05D4\u05D9\u05D9\u05D4 \u05D1\u05E9\u05D5\u05DC\u05D9\u05D9\u05DD","vignette",0,1,.02,"view"),Fs("\u05DE\u05E7\u05E8\u05D0",i.legend,o=>re(()=>{i.legend=o},"marks")))]:[]));let a=Lt("#panel").scrollTop;Lt("#panel").replaceChildren(FA(),...He.order.filter(o=>!He.gone[o]).map(o=>UA(o,t[o]||si(Wr[o])))),Lt("#panel").scrollTop=a}var R_=(i,t,e)=>[fr({lie:"\u05E2\u05DC \u05D4\u05DE\u05E9\u05D8\u05D7",stand:"\u05DE\u05D5\u05DC \u05D4\u05E6\u05D5\u05E4\u05D4"},i.stand?"stand":"lie",n=>{n==="stand"!=!!i.stand&&t(()=>{i.stand=n==="stand",i.id&&e(),delete i.z})}),...i.stand?[Fs("\u05E7\u05D5 \u05E9\u05DE\u05D7\u05D1\u05E8 \u05DC\u05E7\u05E8\u05E7\u05E2",i.stem!==!1,n=>t(()=>{i.stem=n}))]:[]];function s_(i,t,e){let n=()=>{let s=i.pts.map(r=>it.toLocal(r));if(i.stand)i.pts=[it.toWorld(s.length>1?s[0].clone().lerp(s[1],.5):s[0])];else{let r=it.normal(i.n),a=it.facing()[0];a.addScaledVector(r,-a.dot(r)).normalize().multiplyScalar(it.unit*6),i.pts=[s[0].clone().sub(a),s[0].clone().add(a)].map(o=>it.toWorld(o))}Ve=null};return[On("\u05D8\u05E7\u05E1\u05D8",lt("input",{type:"text",value:i.text,onchange:s=>{i.id&&qr(),i.text=s.target.value,e()}})),...R_(i,t,n),On("\u05D2\u05D5\u05D3\u05DC",ms(i.size,.6,8,.1,s=>{i.size=s,e()})),lt("div",{className:"paint"},Ci("text","\u05E6\u05D1\u05E2 \u05D4\u05D8\u05E7\u05E1\u05D8",i.color,s=>{i.color=s,e()}),lt("i"),Ci("area","\u05E6\u05D1\u05E2 \u05D4\u05E8\u05E7\u05E2",i.bg||"#ffffff",s=>{i.bg=s,i.plate=!0,Lt("[data-none=plate]").setAttribute("aria-pressed","false"),e()}),lt("button",{className:"swatch",innerHTML:qf.noFill,"data-tip":"\u05D1\u05DC\u05D9 \u05E8\u05E7\u05E2","aria-label":"\u05D1\u05DC\u05D9 \u05E8\u05E7\u05E2","data-none":"plate","aria-pressed":!i.plate,onclick:()=>{t(()=>{i.plate=!i.plate,i.bg=i.bg||"#ffffff"}),Lt("[data-none=plate]").focus()}}))]}var r_=(i,t)=>[On("\u05DE\u05E8\u05D5\u05D5\u05D7",ms(i.gap,1.5,25,.5,e=>{i.gap=e,t()})),On("\u05D2\u05D5\u05D1\u05D4",ms(i.h,i.what==="tree"?2:1,i.what==="tree"?18:5,.25,e=>{i.h=e,t()})),lt("div",{className:"paint"},Ci(i.what==="tree"?"tree":"man",i.what==="tree"?"\u05E6\u05D1\u05E2 \u05D4\u05E2\u05E6\u05D9\u05DD":"\u05E6\u05D1\u05E2 \u05D4\u05D0\u05E0\u05E9\u05D9\u05DD",i.color,e=>{i.color=e,t()}))],OA={front:["\u05D4\u05D1\u05D0\u05D4 \u05DC\u05E7\u05D3\u05DE\u05D4",'<path class="s" d="M4 4h16v2.200H4z"/><path d="M12 20V9.500M7.500 14 12 9.500l4.500 4.500"/>'],up:["\u05E7\u05D3\u05D9\u05DE\u05D4",'<path d="M12 19V6M7 11l5-5 5 5"/>'],down:["\u05D0\u05D7\u05D5\u05E8\u05D4",'<path d="M12 5v13M7 13l5 5 5-5"/>'],back:["\u05D4\u05E2\u05D1\u05E8\u05D4 \u05DC\u05E8\u05E7\u05E2",'<path class="s" d="M4 17.800h16V20H4z"/><path d="M12 4v10.500M7.500 10l4.500 4.500 4.500-4.500"/>']},P_=(i,t)=>yy(ae().items,i,t,(e,n)=>it.overlaps(e,n));function I_(i){let t=Zt&&Zn(Zt);if(!t)return;let e=P_(t,i);if(e===null)return Oe(i==="front"||i==="up"?"\u05D0\u05D9\u05DF \u05DE\u05E2\u05DC\u05D9\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8 \u05D7\u05D5\u05E4\u05E3":"\u05D0\u05D9\u05DF \u05DE\u05EA\u05D7\u05EA\u05D9\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8 \u05D7\u05D5\u05E4\u05E3");re(()=>_y(ae().items,t,e),"marks"),Vt()}var BA=i=>lt("div",{className:"order",role:"group","aria-label":"\u05E1\u05D3\u05E8"},lt("span",{textContent:"\u05E1\u05D3\u05E8"}),...Object.entries(OA).map(([t,[e,n]])=>lt("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`,"data-tip":e,"aria-label":e,"data-order":t,disabled:P_(i,t)===null,onclick:()=>{I_(t);let s=Lt(`[data-order=${t}]`);s&&s.focus()}})));function a_(i){if(i.vertical)return[];let t=o=>i.kind==="area"||o>0&&o<i.pts.length-1,e=i.pts.map((o,l)=>l).filter(t),n=o=>o.every(l=>sr(i,l))?"sharp":o.some(l=>sr(i,l))?"":"round",s=(o,l)=>{re(()=>L_(i,o,l==="sharp"),"marks"),Vt()},r={sharp:"\u05D7\u05D3\u05D5\u05EA",round:"\u05DE\u05E2\u05D5\u05D2\u05DC\u05D5\u05EA"},a=[];return e.length&&a.push(On("\u05DB\u05DC \u05D4\u05E4\u05D9\u05E0\u05D5\u05EA",fr(r,n(e),o=>s(e,o))),On("\u05E8\u05D3\u05D9\u05D5\u05E1",ms(i.round??.7,.05,1,.05,o=>{i.round=o,Ze("marks")}))),Ve!==null&&t(Ve)&&a.push(On("\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05E9\u05E0\u05D1\u05D7\u05E8\u05D4",fr({sharp:"\u05D7\u05D3\u05D4",round:"\u05DE\u05E2\u05D5\u05D2\u05DC\u05EA"},n([Ve]),o=>s([Ve],o)))),Ve!==null&&a.push(lt("button",{textContent:"\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4",disabled:i.pts.length<=zf(i),onclick:()=>$m(Ve)})),a}function L_(i,t,e){i.straight&&(i.pts.forEach(n=>{n[3]=1}),delete i.straight),t.forEach(n=>{i.pts[n][3]=e?1:2})}var zf=i=>({area:3,scatter:1,pin:1})[i.kind]||2,Yf=i=>["arrow","area","scatter"].includes(i.kind)&&!i.vertical;function $m(i){let t=Zn(Zt);if(t){if(t.pts.length===1)return dc();if(!Yf(t)||t.pts.length<=zf(t))return Oe(`\u05E6\u05E8\u05D9\u05DA \u05DC\u05E4\u05D7\u05D5\u05EA ${zf(t)} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05DC\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05DB\u05D5\u05DC: \u05D1\u05D7\u05D9\u05E8\u05D4 \u05DE\u05D7\u05D3\u05E9 \u05D5\u05BEDelete`,!0);re(()=>t.pts.splice(i,1),"marks"),Ve=Math.min(i,t.pts.length-1),Vt(),Ie()}}var o_=()=>Fs("\u05DB\u05DC \u05E0\u05E7\u05D5\u05D3\u05D4 \u05E0\u05E6\u05DE\u05D3\u05EA \u05DC\u05DE\u05E9\u05D8\u05D7 \u05E9\u05DE\u05EA\u05D7\u05EA\u05D9\u05D4",Vm,i=>{Vm=i});function l_(i,t,e){return N_(Mf(i,ut.style.pin==="solid"),i,t,e)}function N_(i,t,e,n){let s=(r,a,o,l)=>[Ci(a,r,i[a],c=>{t[a]=c,t[o]&&(delete t[o],Lt(`[data-none=${a}]`).setAttribute("aria-pressed","false")),n()}),lt("button",{className:"swatch",innerHTML:qf[o],"data-tip":l,"aria-label":l,"data-none":a,"aria-pressed":!!t[o],onclick:()=>{e(()=>{t[o]?delete t[o]:t[o]=!0}),Lt(`[data-none=${a}]`).focus()}})];return[lt("div",{className:"paint"},...s("\u05E6\u05D1\u05E2 \u05D4\u05DE\u05D9\u05DC\u05D5\u05D9","fill","noFill","\u05DE\u05D9\u05DC\u05D5\u05D9 \u05E9\u05E7\u05D5\u05E3"),lt("i"),...s("\u05E6\u05D1\u05E2 \u05E7\u05D5 \u05D4\u05DE\u05EA\u05D0\u05E8","line","noLine","\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8 \u05E9\u05E7\u05D5\u05E3"))]}var D_=()=>{if(!ac.w){let i=Math.max(1,Math.round(it.unit*10));Object.assign(ac,{w:i,d:i})}};function c_(i,t,e){let n=Math.max(i.w,i.d,Math.ceil(it.unit*60)),s=(a,o,l=.5,c=n,h=.5)=>On(a,ms(i[o]||0,l,c,h,u=>{i[o]=u,e()})),r=a=>`<svg viewBox="-.62 -.62 1.24 1.24" aria-hidden="true"><path d="M${a.map(([o,l])=>o.toFixed(3)+" "+(-l).toFixed(3)).join("L")}Z"/></svg>`;return[lt("div",{className:"icons shapes"},...Object.entries(bf).map(([a,[o,l]])=>lt("button",{innerHTML:r(l),"data-tip":o,"aria-label":o,"aria-pressed":a===i.shape,onclick:()=>t(()=>{i.shape=a})}))),...R_(i,t,()=>{i.rot=i.stand?0:i.turn||0}),s("\u05E8\u05D5\u05D7\u05D1","w"),s(i.stand?"\u05D2\u05D5\u05D1\u05D4":"\u05D0\u05D5\u05E8\u05DA","d"),...i.id?[s("\u05E1\u05D9\u05D1\u05D5\u05D1","rot",0,360,1)]:[],...N_(i,i,t,e),...i.noLine?[]:[s("\u05E2\u05D5\u05D1\u05D9 \u05D4\u05DE\u05EA\u05D0\u05E8","lw",.5,6,.1)]]}function ic(i){let t=ae(),e=yf(i),n=ei(i,t.hide);re(()=>{t.items.push(i),n&&delete t.hide[e]},"marks"),n&&Oe(`\u05D4\u05E9\u05DB\u05D1\u05D4 "${vm[e.slice(2)]}" \u05D4\u05D9\u05D9\u05EA\u05D4 \u05DE\u05D5\u05E1\u05EA\u05E8\u05EA \u05D1\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4 \u05D5\u05D4\u05D5\u05E6\u05D2\u05D4 \u05DE\u05D7\u05D3\u05E9`),Hr("views")&&Vt()}var zA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle class="s" cx="12" cy="12" r="2.800"/><path class="off" d="M4 20 20 4"/></svg>',lr=new Set,Nf=null,u_=0;function Xr(i){let t=e=>(e.find(n=>n.id===i.type)||xr(i.type)&&{name:"\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4: "+zs[Jr(i.type).p]}||{name:"\u05E6\u05D1\u05E2 \u05D7\u05D5\u05E4\u05E9\u05D9"}).name;return{pin:()=>i.icon==="letter"?`\u05D0\u05D5\u05EA ${i.letter||"\u05D0"}`:ir[i.icon]?ir[i.icon][0]:(ut.icons.find(e=>e.id===i.icon)||{name:"\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF"}).name,text:()=>i.text,arrow:()=>t(ut.arrowTypes),area:()=>t(ut.fillTypes),shape:()=>bf[i.shape][0],scatter:()=>i.pts.length>1?"\u05E9\u05D5\u05E8\u05D4":"\u05D1\u05D5\u05D3\u05D3"}[i.kind]()}function h_(i,t=null){ut.cur=i,Wt="select",ee=null,Ve=null,Zt=t&&Zn(t)&&!ei(Zn(t),ae().hide)?t:null,fc()}var kA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 19.500l1-4.500L16 4.500l3.500 3.500L9 18.500zM13.500 7l3.500 3.500"/></svg>',VA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 7h15M9 7V4.500h6V7M6.500 7l1 13h9l1-13M10 10.500v6M14 10.500v6"/></svg>',Ql=null;function f_(i){Ql=i,Vt();let t=Lt(".rename");t.focus(),t.select()}async function HA(i){let t=ut.schemes.find(o=>o.id===i),e=t.items.length,n=Object.keys(t.paint).length,s=[...e?[e===1?"\u05D0\u05DC\u05DE\u05E0\u05D8 \u05D0\u05D7\u05D3 \u05E9\u05E1\u05D5\u05DE\u05DF":`${e} \u05D0\u05DC\u05DE\u05E0\u05D8\u05D9\u05DD \u05E9\u05E1\u05D5\u05DE\u05E0\u05D5`]:[],...n?[n===1?"\u05E6\u05D1\u05D9\u05E2\u05D4 \u05D0\u05D7\u05EA":`${n} \u05E6\u05D1\u05D9\u05E2\u05D5\u05EA`]:[]];Lt("#sure h2").textContent=`\u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05EA \u05D4\u05DE\u05D1\u05D8 "${t.name}"?`,Lt("#sure p").textContent=(s.length?`\u05D9\u05D9\u05DE\u05D7\u05E7\u05D5 \u05D2\u05DD ${s.join(" \u05D5\u05BE")}. `:"")+'\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05D7\u05D6\u05E8 \u05E2\u05DD "\u05D1\u05D9\u05D8\u05D5\u05DC \u05E4\u05E2\u05D5\u05DC\u05D4".';let r=Lt("#sure");if(r.returnValue="",r.showModal(),await new Promise(o=>r.addEventListener("close",o,{once:!0})),r.returnValue!=="yes")return;let a=ut.schemes.findIndex(o=>o.id===i);a<0||ut.schemes.length<2||(a===ut.cur&&(Zt=ee=null,Ve=null),re(()=>{ut.schemes.splice(a,1),(a<ut.cur||a===ut.cur&&a>0)&&ut.cur--}),xo(),Vt(),Oe(`\u05D4\u05DE\u05D1\u05D8 "${t.name}" \u05E0\u05DE\u05D7\u05E7`))}var GA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.500h4l1.700-2.500h6.600L17 7.500h4v11.500H3z"/><circle cx="12" cy="13" r="3.600"/></svg>';function WA(){Nf!==ae().id&&(lr.delete(Nf),Nf=ae().id,lr.add(Nf));let i=l=>{Vt();let c=document.querySelector(`[data-k="${CSS.escape(l)}"]`);c&&c.focus({preventScroll:!0})},t=(l,c,h)=>{re(()=>{h();let u=Zt&&Zn(Zt);u&&ei(u,ae().hide)&&(Zt=null,Ve=null)},c),i(l)},e=(l,c,h,u,f,d="layer")=>lt("button",{className:d,innerHTML:zA,"data-k":l,"aria-pressed":c,"aria-label":h,title:c?"\u05D4\u05E1\u05EA\u05E8\u05D4":"\u05D4\u05E6\u05D2\u05D4",onclick:u},...f?[lt("span",{textContent:f})]:[]),n=(l,c)=>lt("button",{className:"caret",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',"data-k":">"+l,"aria-expanded":lr.has(l),"aria-label":"\u05E4\u05EA\u05D9\u05D7\u05EA "+c,onclick:()=>{lr.has(l)?lr.delete(l):lr.add(l),i(">"+l)}}),s=ut.schemes.map((l,c)=>{let h=l.hide||{},u=l.id,f=(p,_)=>t(`${u}|${p}`,_,()=>{l.hide={...l.hide},l.hide[p]?delete l.hide[p]:l.hide[p]=!0}),d=[];if(lr.has(u)){for(let[p,_]of g_)d.push(lt("div",{className:"leaf"},e(`${u}|${p}`,!h[p],_,()=>f(p,"all"),_)));for(let[p,_]of Object.entries(vm)){let g="d:"+p,m=l.items.filter(w=>yf(w)===g),y=`${u}|${g}`,M={},v=m.filter(w=>w.off).length;if(!m.length)continue;let b=e(y,!h[g],_,()=>f(g,"marks"),_);if(b.append(lt("small",{textContent:v&&!h[g]?`${m.length-v} \u05DE\u05EA\u05D5\u05DA ${m.length}`:m.length})),d.push(lt("div",{className:"leaf"},n(y,_),b)),lr.has(y))for(let w of m){let x=Xr(w),S=m.filter(E=>Xr(E)===x).length>1,A=S?`${x} ${M[x]=(M[x]||0)+1}`:x,T=u+"|"+w.id;d.push(lt("div",{className:"one"+(h[g]?" dim":"")},e(T,!w.off,"\u05D4\u05E6\u05D2\u05EA "+A,()=>t(T,"marks",()=>{w.off?delete w.off:w.off=!0}),"","eye"),lt("button",{className:"pick",textContent:A,"aria-pressed":w.id===Zt,title:"\u05D1\u05D7\u05D9\u05E8\u05D4 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4",onclick:()=>h_(c,w.id)})))}}}return lt("div",{className:"view"+(c===ut.cur?" on":"")},lt("div",{className:"folder"},n(u,l.name),...Ql===u?[lt("input",{type:"text",className:"rename",value:l.name,"aria-label":"\u05E9\u05DD \u05D4\u05DE\u05D1\u05D8",onkeydown:p=>{p.stopPropagation(),p.key==="Enter"?p.target.blur():p.key==="Escape"&&(Ql=null,i("="+u))},onblur:p=>{if(Ql!==u)return;Ql=null;let _=p.target.value.trim();_&&_!==l.name&&re(()=>{l.name=_},"marks"),xo(),setTimeout(()=>i("="+u))}})]:[lt("button",{className:"name",textContent:l.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD",title:"\u05DE\u05E2\u05D1\u05E8 \u05DC\u05DE\u05D1\u05D8","aria-pressed":c===ut.cur,onclick:()=>h_(c),ondblclick:()=>f_(u)}),lt("button",{className:"act",innerHTML:kA,"data-k":"="+u,"aria-label":"\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05E9\u05DD \u05E9\u05DC "+l.name,title:"\u05E9\u05D9\u05E0\u05D5\u05D9 \u05E9\u05DD",onclick:()=>f_(u)}),lt("button",{className:"act",innerHTML:VA,"aria-label":"\u05DE\u05D7\u05D9\u05E7\u05EA "+l.name,title:ut.schemes.length<2?"\u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05D9\u05E9\u05D0\u05E8 \u05DE\u05D1\u05D8 \u05D0\u05D7\u05D3":"\u05DE\u05D7\u05D9\u05E7\u05D4",disabled:ut.schemes.length<2,onclick:()=>HA(u)})]),...d)}),r=ae(),a=Object.keys(r.hide||{}).length||r.items.some(l=>l.off),o=lt("div",{className:"tree",onscroll:l=>{u_=l.target.scrollTop}},...s);return requestAnimationFrame(()=>{o.scrollTop=u_}),si("\u05DE\u05D1\u05D8\u05D9\u05DD \u05D5\u05E9\u05DB\u05D1\u05D5\u05EA",lt("div",{className:"pair views"},lt("button",{innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>\u05DE\u05D1\u05D8 \u05D7\u05D3\u05E9</span>',title:"\u05DE\u05D1\u05D8 \u05E8\u05D9\u05E7, \u05D1\u05DC\u05D9 \u05E6\u05D1\u05D9\u05E2\u05D5\u05EA \u05D5\u05D1\u05DC\u05D9 \u05D0\u05DC\u05DE\u05E0\u05D8\u05D9\u05DD",onclick:pA}),lt("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${F_.copy[2]}</svg><span>\u05E9\u05DB\u05E4\u05D5\u05DC \u05DE\u05D1\u05D8</span>`,title:`\u05E2\u05D5\u05EA\u05E7 \u05E9\u05DC "${r.name}", \u05E2\u05DD \u05D4\u05E6\u05D1\u05D9\u05E2\u05D5\u05EA, \u05D4\u05D0\u05DC\u05DE\u05E0\u05D8\u05D9\u05DD \u05D5\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA`,onclick:mA})),o,lt("div",{className:"pair"},lt("button",{textContent:"\u05D4\u05E6\u05D2\u05EA \u05D4\u05DB\u05D5\u05DC",title:"\u05D1\u05DE\u05D1\u05D8 \u05D4\u05E0\u05D5\u05DB\u05D7\u05D9",disabled:!a,onclick:()=>t("","all",()=>{delete r.hide,r.items.forEach(l=>{delete l.off})})}),lt("button",{textContent:"\u05D4\u05D7\u05DC\u05D4 \u05E2\u05DC \u05DB\u05DC \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD",title:"\u05DE\u05E2\u05EA\u05D9\u05E7 \u05D0\u05EA \u05DE\u05E6\u05D1 \u05D4\u05E9\u05DB\u05D1\u05D5\u05EA \u05E9\u05DC \u05D4\u05DE\u05D1\u05D8 \u05D4\u05E0\u05D5\u05DB\u05D7\u05D9",disabled:ut.schemes.length<2,onclick:()=>{re(()=>ut.schemes.forEach(l=>{l.hide={...r.hide}})),Oe(`\u05D0\u05D5\u05EA\u05DF \u05E9\u05DB\u05D1\u05D5\u05EA \u05DE\u05D5\u05E6\u05D2\u05D5\u05EA \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D1\u05DB\u05DC ${ut.schemes.length} \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD`),Vt()}})))}var Os=null;function $f(){let i=Zt&&Zn(Zt);return i?(Os={it:JSON.parse(JSON.stringify(i))},Oe(`\u05D4\u05D5\u05E2\u05EA\u05E7: ${Xr(i)}. \u05E2\u05D5\u05D1\u05E8\u05D9\u05DD \u05DC\u05DE\u05D1\u05D8 \u05D0\u05D7\u05E8 \u05D5\u05DE\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD \u05E2\u05DD Ctrl+V`),!0):!1}function Zf(){if(!Os)return;let i=JSON.parse(JSON.stringify(Os.it)),t=ae().items.some(e=>e.kind===i.kind&&JSON.stringify(e.pts)===JSON.stringify(i.pts)&&e.icon===i.icon&&e.text===i.text&&e.shape===i.shape);delete i.z,delete i.off,i.id=Jn(),Wt="select",ee=null,Ve=null,ic(i),Zt=i.id,Vt(),Ie(),Oe(t?"\u05D4\u05D5\u05D3\u05D1\u05E7 \u05D1\u05D3\u05D9\u05D5\u05E7 \u05DE\u05E2\u05DC \u05D0\u05D5\u05EA\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05D5\u05EA\u05D5 \u05D4\u05E6\u05D9\u05D3\u05D4":`\u05D4\u05D5\u05D3\u05D1\u05E7 \u05D1\u05DE\u05D1\u05D8 "${ae().name}", \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E7\u05D5\u05DD`)}function Zm(){if(!$f())return!1;let i=Xr(Os.it);return dc(),Ie(),Oe(`\u05E0\u05D2\u05D6\u05E8: ${i}. \u05D4\u05D4\u05D3\u05D1\u05E7\u05D4 \u05EA\u05D7\u05D6\u05D9\u05E8 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E7\u05D5\u05DD, \u05D1\u05DB\u05DC \u05DE\u05D1\u05D8`),!0}function ps(){let i=Lt("#menu");i&&i.remove()}function d_(i){if(Wt==="clean"||(ps(),!ut||yi))return;if(ee)return kf();let[t,e]=pc(i),n=Zt&&Zn(Zt),s=n&&Jm(n,t,e),r=s?Zt:it.markAt(t,e,ae().items.filter(l=>!ei(l,ae().hide)));r&&(Wt!=="select"&&Xf("select"),Ve=s&&!s.add?s.i:null,Zt=r,Vt(),Ie());let a=r&&Zn(r),o=[];if(a&&o.push(["\u05D4\u05E2\u05EA\u05E7\u05D4","Ctrl+C",()=>{$f(),Vt()}],["\u05D2\u05D6\u05D9\u05E8\u05D4","Ctrl+X",Zm]),Os&&o.push(["\u05D4\u05D3\u05D1\u05E7\u05D4","Ctrl+V",Zf]),a&&Ve!==null&&a.pts.length>zf(a)&&Yf(a)){let l=Ve;o.push(["\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4","",()=>$m(l)])}a&&o.push(["\u05DE\u05D7\u05D9\u05E7\u05D4",Ve===null?"Delete":"",()=>{dc(),Ie()}]),o.length&&U_(a?Xr(a):"\u05D4\u05D3\u05D1\u05E7\u05D4",o,i.clientX,i.clientY)}function U_(i,t,e,n){let s=lt("div",{id:"menu",role:"menu","aria-label":i,onkeydown:r=>{let a=[...s.children],o=a.indexOf(document.activeElement),l={ArrowDown:(o+1)%a.length,ArrowUp:(o-1+a.length)%a.length,Home:0,End:a.length-1}[r.key];l!==void 0?(r.preventDefault(),r.stopPropagation(),a[l].focus()):r.key==="Escape"||r.key==="Tab"?(r.preventDefault(),r.stopPropagation(),ps()):/^(Enter| |Control|Meta|Shift|Alt)$/.test(r.key)||ps()},oncontextmenu:r=>r.preventDefault()},...t.map(([r,a,o])=>lt("button",{role:"menuitem",className:r==="\u05DE\u05D7\u05D9\u05E7\u05D4"?"danger":"",onclick:()=>{ps(),o()}},lt("span",{textContent:r}),lt("kbd",{textContent:a}))));document.body.append(s),s.style.left=Math.max(4,Math.min(e,innerWidth-s.offsetWidth-4))+"px",s.style.top=Math.max(4,Math.min(n,innerHeight-s.offsetHeight-4))+"px",s.firstChild.focus({preventScroll:!0})}function XA(i){let[t,e]=pc(i),n=Zt&&Zn(Zt),s=n&&n.kind==="text"&&Jm(n,t,e)?Zt:it.markAt(t,e,ae().items.filter(d=>!ei(d,ae().hide))),r=s&&Zn(s);if(!r||r.kind!=="text")return;rn=null,Zt=s,Vt(),Ie();let a=r.text,o=!1,l=!1,c=d=>{d!==r.text&&(o||(qr(),o=!0),r.text=d,Ze("marks"))},h=d=>{if(l)return;l=!0;let p=u.value.trim();u.remove(),d&&p&&p!==a?c(p):(o&&(r.text=a,Ei.pop(),Ze("marks")),d&&!p&&Oe("\u05D8\u05E7\u05E1\u05D8 \u05E8\u05D9\u05E7 \u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8. \u05DC\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8: Delete")),Vt()},u=lt("input",{id:"write",type:"text",value:a,dir:"auto","aria-label":"\u05E2\u05E8\u05D9\u05DB\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8",oninput:()=>{f(),u.value.trim()&&c(u.value)},onblur:()=>h(!0),onkeydown:d=>{d.stopPropagation(),(d.key==="Enter"||d.key==="Escape")&&(d.preventDefault(),h(d.key==="Enter"))}}),f=()=>{u.style.width=Math.min(innerWidth-16,Math.max(120,u.value.length*11+36))+"px",u.style.left=Math.max(8,Math.min(i.clientX-u.offsetWidth/2,innerWidth-u.offsetWidth-8))+"px"};document.body.append(u),f(),u.style.top=Math.max(8,i.clientY-u.offsetHeight-14)+"px",u.focus(),u.select()}var Fn=null;function qA(i){i.addEventListener("pointerdown",t=>{Fn=t.button===2?{x:t.clientX,y:t.clientY,down:!0}:null}),i.addEventListener("pointermove",t=>{Fn&&Fn.down&&Math.hypot(t.clientX-Fn.x,t.clientY-Fn.y)>=4&&(Fn.moved=!0)}),i.addEventListener("pointerup",t=>{!Fn||t.button!==2||(Fn.down=!1,Fn.asked&&!Fn.moved&&d_(t))}),i.addEventListener("pointercancel",()=>{Fn=null}),i.addEventListener("contextmenu",t=>{t.preventDefault(),Fn&&Fn.down?Fn.asked=!0:(!Fn||!Fn.moved)&&d_(t)}),addEventListener("pointerdown",t=>{t.target.closest("#menu, #cam-more")||ps()},!0),addEventListener("wheel",ps,!0),addEventListener("resize",ps),addEventListener("blur",ps)}var F_={copy:["\u05D4\u05E2\u05EA\u05E7\u05D4","Ctrl+C",'<rect x="8.500" y="8.500" width="11" height="11.500" rx="1.500"/><path d="M15.500 8.500V5.500A1.500 1.500 0 0 0 14 4H6a1.500 1.500 0 0 0-1.500 1.500V14A1.500 1.500 0 0 0 6 15.500h2.500"/>',()=>{$f(),Vt()}],cut:["\u05D2\u05D6\u05D9\u05E8\u05D4","Ctrl+X",'<circle cx="7" cy="18" r="2.500"/><circle cx="17" cy="18" r="2.500"/><path d="M8.400 15.900 16 4M15.600 15.900 8 4"/>',Zm],paste:["\u05D4\u05D3\u05D1\u05E7\u05D4","Ctrl+V",'<path d="M9 5.500H6.500A1.500 1.500 0 0 0 5 7v12a1.500 1.500 0 0 0 1.500 1.500h11A1.500 1.500 0 0 0 19 19V7a1.500 1.500 0 0 0-1.500-1.500H15"/><rect x="9" y="3.500" width="6" height="4" rx="1"/><path d="M12 10.500v6.500m-2.700-2.700L12 17l2.700-2.700"/>',Zf]},YA=()=>lt("div",{className:"order",role:"group","aria-label":"\u05E2\u05E8\u05D9\u05DB\u05D4"},lt("span",{textContent:"\u05E2\u05E8\u05D9\u05DB\u05D4"}),...Object.entries(F_).map(([i,[t,e,n,s]])=>lt("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`,"data-tip":`${t} ${e}`,"aria-label":t,"data-clip":i,disabled:i==="paste"&&!Os,onclick:()=>{s();let r=Lt(`[data-clip=${i}]`);r&&r.focus()}}))),$A=i=>ut.schemes.length<2?[]:[On("\u05D4\u05E2\u05EA\u05E7\u05D4 \u05DC\u05DE\u05D1\u05D8",Wm({"":"\u05D1\u05D7\u05D9\u05E8\u05EA \u05DE\u05D1\u05D8\u2026",...Object.fromEntries(ut.schemes.map((t,e)=>[e,t.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD"]).filter(([t])=>t!==ut.cur).map(([t,e])=>["v"+t,e]))},"",t=>{if(!t)return;let e=ut.schemes[+t.slice(1)];re(()=>{let n=JSON.parse(JSON.stringify(i));n.id=Jn(),delete n.z,e.items.push(n)},"marks"),Oe(`\u05D4\u05D5\u05E2\u05EA\u05E7 \u05DC\u05DE\u05D1\u05D8 "${e.name}"${ei(i,e.hide)?", \u05D0\u05D1\u05DC \u05D4\u05E9\u05DB\u05D1\u05D4 \u05E9\u05DC\u05D5 \u05DE\u05D5\u05E1\u05EA\u05E8\u05EA \u05E9\u05DD":""}`),Vt()},"\u05D4\u05E2\u05EA\u05E7\u05D4 \u05DC\u05DE\u05D1\u05D8"))],p_=(i,t,e)=>{if(i==="letter")return[On("\u05D0\u05D5\u05EA",lt("input",{type:"text",maxLength:3,value:t.letter||"\u05D0",onchange:r=>{e&&qr(),t.letter=r.target.value.trim()||"\u05D0",Ze("marks")}}))];let n=ut.icons.find(r=>r.id===i);if(!n)return[];let s=ut.schemes.some(r=>r.items.some(a=>a.icon===i&&a.id!==(e&&t.id)));return e?[]:[lt("button",{className:"ghost",textContent:"\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05D4\u05E8\u05E9\u05D9\u05DE\u05D4",disabled:s,title:s?"\u05D4\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D5\u05DC\u05DB\u05DF \u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05D5\u05EA\u05D5":"",onclick:()=>{re(()=>{ut.icons.splice(ut.icons.indexOf(n),1)},"marks"),tc="person",Vt()}})]},ZA=i=>lt("label",{className:"add","data-tip":"\u05D4\u05D5\u05E1\u05E4\u05EA \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05E7\u05D5\u05D1\u05E5",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'},lt("input",{type:"file",accept:"image/png,image/svg+xml,image/jpeg,image/webp","aria-label":"\u05D4\u05D5\u05E1\u05E4\u05EA \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05E7\u05D5\u05D1\u05E5",onchange:async t=>{let e=t.target.files[0];if(!e)return;let n;try{n={id:"u"+Jn(),...await Ly(e)}}catch{return Oe("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E7\u05E8\u05D5\u05D0 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5. \u05D0\u05E4\u05E9\u05E8 PNG, SVG \u05D0\u05D5 JPG",!0)}await wm([n]),re(()=>ut.icons.push(n),"marks"),i(n.id)}})),m_=(i,t)=>lt("div",{className:"icons"},...[...Object.keys(ir),...ut.icons.map(e=>e.id)].map(e=>{let n=lt("canvas",{width:80,height:80});Sf(n.getContext("2d"),e,{fill:"#ffffff",line:"#1f2a33",sign:"#1f2a33"});let s=ir[e]?ir[e][0]:ut.icons.find(r=>r.id===e).name;return lt("button",{title:s,"aria-label":s,"aria-pressed":e===i,onclick:()=>t(e)},n)}),ZA(t)),JA=i=>Math.abs(i.reduce((t,e,n)=>{let s=i[(n+1)%i.length];return t+e.x*s.z-s.x*e.z},0))/2;function dc(){if(!Zt)return;let i=Zt;Zt=null,re(()=>{ae().items=ae().items.filter(t=>t.id!==i)},"marks"),Vt()}var pc=i=>{let t=Lt("#over").getBoundingClientRect();return[i.clientX-t.left,i.clientY-t.top]};function O_(i,t){if(Wt==="vert"&&ee)return it.onVertical(i,t,ee.pts[0]);if(Wt==="text"&&ee&&ee.n)return it.onSurface(i,t,ee.n,ee.pts[0]);let e=it.hit(i,t,!0),n=e&&Wt!=="text"&&Wt!=="scatter"&&it.snap(e,i,t);if(ee&&(!Vm||Wt==="text")){let s=ee.pts[0].y,r=it.onPlane(i,t,s);return n&&r&&Math.abs(n.y-s)<.5?(n.y=s,n):r}return e?n||e.point:it.onPlane(i,t,ee?ee.pts[ee.pts.length-1].y:xe.min[1])}function kf(){if(!ee)return;let i={area:3,scatter:1}[Wt]||2,t=ee.pts,e=ee.n;if(ee=null,t.length<i)return Ie();let n={id:Jn(),kind:Wt==="area"?"area":"arrow",type:Wt==="area"?sc||hr:rc,pts:t.map(s=>it.toWorld(s))};Wt==="vert"&&(n.vertical=!0),(Wt==="text"||Wt==="scatter")&&(delete n.type,Object.assign(n,{kind:Wt},Wt==="text"?{...ec,n:e}:Df)),ic(n)}var Ns={};function B_(i){let t=i.pts.map(s=>it.toLocal(s)),e=t.length,n=t.map((s,r)=>({i:r,p:s,at:it.project(s)}));if(Yf(i)&&e>1)for(let s=0;s<(i.kind==="area"?e:e-1);s++){let r=t[s].clone().lerp(t[(s+1)%e],.5),a=n[s].at,o=n[(s+1)%e].at;Math.hypot(a[0]-o[0],a[1]-o[1])>34&&n.push({i:s+1,p:r,at:it.project(r),add:!0})}return n}var Jm=(i,t,e)=>B_(i).map(n=>({...n,d:Math.hypot(n.at[0]-t,n.at[1]-e)})).filter(n=>n.d<11).sort((n,s)=>n.d-s.d)[0];function KA(){if(Lt("#note").classList.contains("bad")&&Oe(""),Wt==="clean"&&(Fe||ri.size)){Fe=null,ur([]);return}if(Wt!=="select")return Xf("select");Ve!==null?Ve=null:Ne.length?AA():Zt=null,Vt(),Ie()}function jA(i){if(!ut||yi||i.button)return;let[t,e]=pc(i);if(Wt==="clean"){let s=i.timeStamp-Ns.t<400&&Ns.at&&Math.hypot(Ns.at[0]-t,Ns.at[1]-e)<6;Ns={at:[t,e],t:s?0:i.timeStamp},Fe={x:t,y:e,x1:t,y1:e,off:i.shiftKey,twice:s},Lt("#over").setPointerCapture(i.pointerId);return}if(Wt==="select"){let s=Zt&&Zn(Zt),r=s&&Jm(s,t,e),a=o=>{rn={x:t,y:e,before:JSON.stringify(ut),...o},Lt("#over").setPointerCapture(i.pointerId)};if(r&&r.add)re(()=>s.pts.splice(r.i,0,it.toWorld(r.p)),"marks"),Ve=r.i,a({it:s,i:r.i,saved:!0});else if(r){let o=Ns.i===r.i&&Ns.id===Zt&&i.timeStamp-Ns.t<400;Ns={i:r.i,id:Zt,t:o?0:i.timeStamp},Ve=r.i,o&&(s.kind==="area"||s.kind==="arrow"&&!s.vertical&&r.i>0&&r.i<s.pts.length-1)?re(()=>L_(s,[r.i],!sr(s,r.i)),"marks"):a({it:s,i:r.i})}else{Zt=i.shiftKey&&Ne.length?null:it.markAt(t,e,ae().items.filter(c=>!ei(c,ae().hide))),Ve=null;let o=Zt&&Zn(Zt),l=o&&(o.kind==="text"&&o.n?it.onSurface(t,e,o.n,it.toLocal(o.pts[0])):it.onPlane(t,e,it.toLocal(o.pts[0]).y));l&&a({it:o,from:l,pts:o.pts.map(c=>[...c])}),Zt||wA(t,e,i.shiftKey)}Vt(),Ie();return}let n=O_(t,e);if(n){if(Wt==="pin")return ic({id:Jn(),kind:"pin",icon:tc,...km,pts:[it.toWorld(n)]});if(Wt==="shape"){D_();let s=it.surface(t,e),r=s?s.rot:0;return ic({id:Jn(),kind:"shape",...ac,n:s?s.n:[0,0,1],turn:r,rot:ac.stand?0:r,pts:[it.toWorld(n)]})}if(Wt==="text"&&!ee){let s=it.surface(t,e),r=s?s.n:[0,0,1];if(ec.stand)return ec.text?ic({id:Jn(),kind:"text",...ec,n:r,pts:[it.toWorld(n)]}):Oe("\u05E7\u05D5\u05D3\u05DD \u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8 \u05D1\u05E6\u05D3",!0);ee={pts:[n],n:r}}else ee?n.distanceTo(ee.pts[ee.pts.length-1])>it.unit*.15&&ee.pts.push(n):ee={pts:[n]};if((Wt==="vert"||Wt==="text")&&ee.pts.length===2)return kf();Ie()}}function QA(i){if(!ut||yi)return;let[t,e]=pc(i);if(Wt==="clean")return Fe?(Fe.x1=t,Fe.y1=e,Fe.moved=Fe.moved||Math.hypot(t-Fe.x,e-Fe.y)>4,dr=null):i.buttons||(dr=it.lineAt(t,e,cc())),Ie();if(rn){if(!rn.moved&&Math.hypot(t-rn.x,e-rn.y)<4)return;rn.moved=!0,rn.saved||(Ei.push(rn.before),Ei.length>60&&Ei.shift(),rn.saved=!0);let{it:n,i:s}=rn;if(n.kind==="shape"||n.kind==="text"&&n.stand){let[o,l]=it.project(it.toLocal(rn.start||(rn.start=n.pts[0]))),c=t-rn.x+o,h=e-rn.y+l,u=it.surface(c,h),f=u?u.point:it.onPlane(c,h,it.toLocal(n.pts[0]).y);if(!f)return;let d=u?u.n:[0,0,1],p=!n.n||d.some((_,g)=>Math.abs(_-n.n[g])>.02);n.pts=[it.toWorld(f)],p&&(n.n=d,n.turn=u?u.rot:0,n.kind==="shape"&&!n.stand&&(n.rot=n.turn)),Ze("marks");return}if(rn.from){let o=n.kind==="text"&&n.n?it.onSurface(t,e,n.n,rn.from):it.onPlane(t,e,rn.from.y);if(o){let l=it.toWorld(rn.from),c=it.toWorld(o);n.pts=rn.pts.map(h=>[h[0]+c[0]-l[0],h[1]+c[1]-l[1],h[2]+c[2]-l[2],...h.slice(3)]),Ze("marks")}return}let r=it.toLocal(n.pts[s]),a;if(n.vertical)a=s?it.onVertical(t,e,it.toLocal(n.pts[0])):it.onPlane(t,e,r.y);else if(n.kind==="pin"){let o=it.hit(t,e);a=o?o.point:it.onPlane(t,e,r.y)}else n.kind==="text"&&n.n?a=it.onSurface(t,e,n.n,r):a=it.onPlane(t,e,r.y);if(a){let o=it.toWorld(a);n.vertical&&!s&&(n.pts[1]=[o[0],o[1],n.pts[1][2]]),n.pts[s]=[...o,...n.pts[s].slice(3)],Ze("marks")}return}Vr=["area","arrow","vert","text","scatter"].includes(Wt)?O_(t,e):null,Ie()}function Ie(){let i=Lt("#over");if(!ut||!it.cam)return;i.replaceChildren(),i.dataset.tool=Wt;let t=(n,s)=>{let r=document.createElementNS("http://www.w3.org/2000/svg",n);for(let a in s)r.setAttribute(a,s[a]);return i.append(r),r};if(Wt==="clean")return bA(t);if(ee){let n=[...ee.pts,...Vr?[Vr]:[]].map(s=>it.project(s));t(Wt==="area"?"polygon":"polyline",{points:n.map(s=>s.join()).join(" "),class:"draft"}),n.forEach(s=>t("circle",{cx:s[0],cy:s[1],r:4,class:"dot"}))}else if(Vr&&Wt!=="select"){let n=it.project(Vr);t("circle",{cx:n[0],cy:n[1],r:4,class:"dot"})}if(Ne.length){let n=t("filter",{id:"ring",x:0,y:0,width:it.W,height:it.H,filterUnits:"userSpaceOnUse","color-interpolation-filters":"sRGB"});n.innerHTML='<feComponentTransfer in="SourceAlpha" result="a"><feFuncA type="linear" slope="8"/></feComponentTransfer><feMorphology in="a" operator="dilate" radius="2.5" result="b"/><feFlood flood-color="#0b84c4"/><feComposite operator="in" in2="b"/><feComposite operator="out" in2="a"/>';for(let s of Ne)t("path",{d:it.unitPath(s),class:"unit",filter:"url(#ring)"})}let e=Zt&&Zn(Zt);if(e){e.pts.length>1&&!e.vertical&&t(e.kind==="area"?"polygon":"polyline",{points:e.pts.map(n=>it.project(it.toLocal(n)).join()).join(" "),class:"guide"});for(let n of B_(e)){let[s,r]=n.at;if(n.add){t("circle",{cx:s,cy:r,r:7,class:"plus"}),t("path",{d:`M${s-3.5} ${r}h7M${s} ${r-3.5}v7`,class:"plussign"});continue}let a=n.i===Ve?" on":"";Yf(e)&&e.kind!=="scatter"&&sr(e,n.i)?t("rect",{x:s-6,y:r-6,width:12,height:12,class:"grip"+a,"data-i":n.i}):t("circle",{cx:s,cy:r,r:7,class:"grip"+a,"data-i":n.i})}}}function Km(i){let t=ae(),e=new Set(i?[...i.items.map(n=>n.type),...i.used]:[...t.items.filter(n=>!ei(n,t.hide)).map(n=>n.type),...it.used||[]]);return ut.style.legend?[...ut.fillTypes.filter(n=>e.has(n.id)&&!n.hide).map(n=>({t:n})),...ut.arrowTypes.filter(n=>e.has(n.id)&&!n.hide).map(n=>({t:n,line:!0}))]:[]}function z_(i,t,e,n){let s=e/700,r=t-22*s,a=e-(n.length*25+8)*s;if(i.direction="rtl",i.textAlign="right",i.textBaseline="middle",i.font=`${15*s}px "Segoe UI",Arial,sans-serif`,n.length){let o=Math.max(...n.map(l=>i.measureText(l.t.name).width))+62*s;i.fillStyle="#ffffffe0",i.fillRect(r-o+11*s,a-19*s,o,(n.length*25+13)*s)}for(let{t:o,line:l}of n){if(i.fillStyle=i.strokeStyle=o.color,!l)i.fillRect(r-30*s,a-7*s,30*s,14*s);else{let c=Math.max(2,Math.min(6,o.width*2))*s;i.lineWidth=c,i.lineCap=o.dash==="dotted"?"round":"butt",i.setLineDash(o.dash==="dashed"?[c*2,c*1.2]:o.dash==="dotted"?[.01,c*1.8]:[]),i.beginPath(),i.moveTo(r-30*s,a),i.lineTo(r,a),i.stroke(),i.setLineDash([])}i.fillStyle="#23292e",i.fillText(o.name,r-40*s,a),a+=25*s}}function Jf(i=Km()){if(!ut||!it.W)return;let t=Lt("#legend"),e=Math.min(devicePixelRatio||1,2);t.width=it.W*e,t.height=it.H*e,z_(t.getContext("2d"),t.width,t.height,i)}var Vf=null,k_=()=>new Promise(i=>setTimeout(i,0)),zm=(i,...t)=>new Promise(e=>Ds[i](...t,{onCompleted:e}));async function tE(i){for(it.resize(it.W,it.H,i/it.W),it.max=it.samples;it.step();)it.n%4===0&&await k_();let t=lt("canvas",{width:it.cv.width,height:it.cv.height}),e=t.getContext("2d");return e.drawImage(it.cv,0,0),z_(e,t.width,t.height,Km()),t.toDataURL("image/png").split(",")[1]}async function qm(i){if(yi||!ut)return;yi=!0,ee=null,Ie();let t=ut.cur,e=+Lt("#size").value,n=[],s=it.camData;try{if(!(Ds?await new Promise(a=>{Vf=a,Us("export_begin",ae().name,i)}):!0))return Oe("\u05D4\u05D9\u05D9\u05E6\u05D5\u05D0 \u05D1\u05D5\u05D8\u05DC");for(let a=0;a<ut.schemes.length;a++){if(!i&&a!==t)continue;ut.cur=a,ds(`\u05DE\u05D9\u05D9\u05E6\u05D0: ${ae().name}`),await k_(),i&&Gf(Ff(ae())),it.buildBase(ut),it.buildMarks(ut);let o=await tE(e),l=`${String(a+1).padStart(2,"0")} ${ae().name}`;if(n.push(o),Ds){await zm("export_file",l);for(let c=0;c<o.length;c+=1e6)await zm("export_chunk",o.slice(c,c+1e6));await zm("export_write")}}Ds&&i&&Us("export_done"),yi&&Oe(n.length>1?`\u05D9\u05D5\u05E6\u05D0\u05D5 ${n.length} \u05EA\u05DE\u05D5\u05E0\u05D5\u05EA`:"\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D9\u05D5\u05E6\u05D0\u05D4")}catch(r){Oe("\u05D4\u05D9\u05D9\u05E6\u05D5\u05D0 \u05E0\u05DB\u05E9\u05DC: "+r.message,!0)}finally{Vf=null,yi=!1,ut.cur=t,it.setCamera(s),ds(""),lc(),fc()}return n}function eE(){try{it=new wf(Lt("#gl"))}catch{ds("\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05D4\u05E4\u05E2\u05D9\u05DC \u05EA\u05E6\u05D5\u05D2\u05EA \u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3 (WebGL). \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E2\u05D3\u05DB\u05DF \u05D0\u05EA \u05DE\u05E0\u05D4\u05DC \u05D4\u05D4\u05EA\u05E7\u05DF \u05E9\u05DC \u05DB\u05E8\u05D8\u05D9\u05E1 \u05D4\u05DE\u05E1\u05DA.");return}Lt("#tools").append(...Object.entries(__).map(([t,e])=>lt("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${gA[t]}</svg>`,"data-t":t,"data-tip":e[0],"aria-label":e[0],onclick:()=>Xf(t)})));let i=Lt("#over");i.addEventListener("pointerdown",jA),i.addEventListener("pointermove",QA),i.addEventListener("pointerup",()=>{rn=null,SA()}),i.addEventListener("pointercancel",()=>{Fe=null,Ie()}),i.addEventListener("pointerleave",()=>{Vr=null,dr=null,Ie()}),i.addEventListener("dblclick",t=>{if(Wt!=="clean"){if(Wt!=="select")return kf();!ut||yi||(Zt?XA(t):TA(...pc(t),t.shiftKey))}}),qA(i),addEventListener("keydown",t=>{if(!(!ut||yi||document.querySelector("dialog[open]"))){if((t.ctrlKey||t.metaKey)&&t.code==="KeyZ"&&t.target.type!=="text")return t.preventDefault(),Qy();if(an.on)return an.key(t);if(t.key==="Escape")return document.querySelector("dialog[open]")?void 0:(t.preventDefault(),t.target.blur&&t.target.blur(),KA());if(!(/^(INPUT|SELECT)$/.test(t.target.tagName)&&t.target.type==="text")){if((t.ctrlKey||t.metaKey)&&!t.shiftKey&&!t.altKey&&/^Key[CXV]$/.test(t.code)){(t.code==="KeyV"?Os:!String(getSelection())&&(t.code==="KeyX"?Zm():$f()))&&(t.preventDefault(),t.code==="KeyV"?Zf():Vt());return}if((t.ctrlKey||t.metaKey)&&/^Bracket/.test(t.code)){t.preventDefault();let e=t.code==="BracketRight";return I_(t.shiftKey?e?"front":"back":e?"up":"down")}t.key==="Enter"&&ee?(t.preventDefault(),kf()):(t.key==="Delete"||t.key==="Backspace")&&(Wt==="clean"?S_():Ve!==null?$m(Ve):dc())}}}),Lt("#cam-view").prepend(lt("span",{className:"ic",innerHTML:GA})),Lt("#cam-view").onclick=fA,Lt("#cam-more").innerHTML=C_,Lt("#cam-more").onclick=uA,Lt("#cam-save").onclick=()=>hA(ae(),it.camData),Lt("#undo").onclick=Qy,Lt("#view").onclick=()=>Us("refresh_view"),Lt("#refresh").onclick=()=>{ds("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05DE\u05D5\u05D3\u05DC\u2026"),setTimeout(()=>Us("refresh"),60)},Lt("#one").onclick=()=>qm(!1),Lt("#many").onclick=()=>qm(!0),an=Zy({itemName:Xr,model:()=>xe,el:lt,row:On,range:ms,seg:fr,check:Fs,swatch:Ci,change:re,snap:qr,after:Ze,busy:ds,note:Oe,fit:lc,all:fc,state:()=>ut,renderer:()=>it,legend:t=>Jf(Km(t)),angle:()=>it.setCamera({...oc(ut.cam||hc),...Hf})}),Lt("#still-mode").onclick=()=>Gm(!1),Lt("#film-mode").onclick=()=>{ut&&Gm(!0)},new ResizeObserver(lc).observe(Lt("#stage")),(function t(e){if(an.on)an.tick(e);else if(ut&&!yi)do it.step();while(it.n%3&&it.n<it.max);requestAnimationFrame(t)})(),ds("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05DE\u05D5\u05D3\u05DC\u2026"),setTimeout(()=>Us("ready"),60)}window.AXO.debug={get S(){return ut},get R(){return it},exportPng:qm,get model(){return xe},units:()=>Ne,marked:()=>[...ri],get film(){return an}};eE();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
