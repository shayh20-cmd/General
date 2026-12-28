(()=>{var ld=n=>{let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e.buffer};function ug(n){let[t,e,i]=n.origin,s=n.defs.map(d=>({...d,p:new Float32Array(ld(d.p)),f:new Uint32Array(ld(d.f)),e:new Float32Array(ld(d.e))})),r=0;for(let d of n.inst)r+=s[d.d].f.length;let a=new Float32Array(r*9),o=new Uint32Array(r),l=[],c=[],h=0;for(let d of n.inst){let p=s[d.d],y=d.t,g=p.o,m=(x,S,A,T)=>{let E=x[S]+g[0],I=x[S+1]+g[1],R=x[S+2]+g[2],L=y[15]||1,D=(y[0]*E+y[4]*I+y[8]*R+y[12])/L-t,H=(y[1]*E+y[5]*I+y[9]*R+y[13])/L-e,W=(y[2]*E+y[6]*I+y[10]*R+y[14])/L-i;A[T]=D*.0254,A[T+1]=W*.0254,A[T+2]=-H*.0254},_=l.length,M=h,v=d.k?null:K_(p),w=c.length,b=x=>c.push({key:x,y0:1/0,y1:-1/0,edges:[],edgeIds:[],alias:null,layers:d.l||[],edgeLayers:p.el?[]:null});if(v)for(let x=0;x<v.n;x++)b("r"),c[w+x].alias=[];else b(d.k);if(p.fp.forEach((x,S)=>{let A=w+(v?v.face[S]:0);v&&c[A].alias.push("r"+x),l.push({part:A,pid:x,layer:p.fl?p.fl[S]:-1,color:p.fc[S]>=0?p.fc[S]:d.c})}),v)for(let x=w;x<c.length;x++){let S=c[x].alias;c[x].key=S.length?S[0]:"r-edges"}for(let x=0;x<p.f.length;x++,h++){for(let A=0;A<3;A++)m(p.p,(x*3+A)*3,a,h*9+A*3);o[h]=_+p.f[x];let S=c[l[o[h]].part];for(let A=1;A<9;A+=3)S.y0=Math.min(S.y0,a[h*9+A]),S.y1=Math.max(S.y1,a[h*9+A])}for(let x=0;x<p.e.length;x+=6){let S=[0,0,0,0,0,0];m(p.e,x,S,0),m(p.e,x+3,S,3);let A=v?v.at(p.e,x):0,T=c[w+A];T.edges.push(...S),T.edgeIds.push(p.ep?p.ep[x/6]:x/6),T.edgeLayers&&T.edgeLayers.push(p.el[x/6])}}let u=[1/0,1/0,1/0],f=[-1/0,-1/0,-1/0];for(let d=0;d<a.length;d++){let p=d%3;a[d]<u[p]&&(u[p]=a[d]),a[d]>f[p]&&(f[p]=a[d])}return{names:n.names||{},layers:n.layers||[],pos:a,triFace:o,faces:l,parts:c,min:u,max:f,tris:r,origin:[t*.0254,e*.0254,i*.0254]}}function K_(n){let t=new Map,e=[],i=(f,d)=>`${Math.round(f[d]*1e3)},${Math.round(f[d+1]*1e3)},${Math.round(f[d+2]*1e3)}`,s=f=>{let d=t.get(f);return d===void 0&&(d=e.length,e.push(d),t.set(f,d)),d},r=f=>{for(;e[f]!==f;)e[f]=e[e[f]],f=e[f];return f},a=(f,d)=>{e[r(f)]=r(d)},o=new Array(n.fp.length).fill(-1);for(let f=0;f<n.f.length;f++){let d=s(i(n.p,f*9)),p=s(i(n.p,f*9+3)),y=s(i(n.p,f*9+6));a(d,p),a(p,y),o[n.f[f]]<0?o[n.f[f]]=d:a(o[n.f[f]],d)}for(let f=0;f<n.e.length;f+=6)a(s(i(n.e,f)),s(i(n.e,f+3)));let l=new Map,c=f=>{let d=r(f);return l.has(d)||l.set(d,l.size),l.get(d)},h=o.map(f=>c(f<0?s("none"):f)),u=(f,d)=>c(s(i(f,d)));for(let f=0;f<n.e.length;f+=6)u(n.e,f);return{face:h,at:u,n:l.size}}var $s={dots:"\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA",grid:"\u05DE\u05E9\u05D1\u05E6\u05D5\u05EA",sand:"\u05D7\u05D5\u05DC",check:"\u05E9\u05D7\u05DE\u05D8",hatch:"\u05E7\u05D5\u05D5\u05D9\u05DD \u05D0\u05DC\u05DB\u05E1\u05D5\u05E0\u05D9\u05D9\u05DD",cross:"\u05E9\u05EA\u05D9 \u05D5\u05E2\u05E8\u05D1 \u05D0\u05DC\u05DB\u05E1\u05D5\u05E0\u05D9",planks:"\u05D3\u05E7",brick:"\u05DC\u05D1\u05E0\u05D9\u05DD",hex:"\u05DE\u05E9\u05D5\u05E9\u05D9\u05DD",pebbles:"\u05D7\u05DC\u05D5\u05E7\u05D9\u05DD",grass:"\u05D3\u05E9\u05D0",waves:"\u05DE\u05D9\u05DD"},Cr=n=>typeof n=="string"&&n.startsWith("tx:"),sa=n=>{let[,t,e,i,s]=n.split(":");return{p:t in $s?t:"dots",fg:e,bg:i,s:+s||3}},cd=n=>["tx",n.p,n.fg,n.bg,+(+n.s).toPrecision(3)].join(":"),Po=n=>Math.max(0,Object.keys($s).indexOf(n)),Io=`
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
`;function Cc(n){if(n.frames)return n.frames;let t=n.pos,e=n.parts.map(()=>({l:0,x:1,z:0,ox:0,oz:0})),i=new Float32Array(n.tris*3);for(let s=0;s<n.tris;s++){let r=s*9,a=t[r+3]-t[r],o=t[r+4]-t[r+1],l=t[r+5]-t[r+2],c=t[r+6]-t[r],h=t[r+7]-t[r+1],u=t[r+8]-t[r+2],f=o*u-l*h,d=l*c-a*u,p=a*h-o*c,y=Math.hypot(f,d,p)||1e-9;i[s*3]=f/y,i[s*3+1]=d/y,i[s*3+2]=p/y}return n.parts.forEach((s,r)=>{let a=e[r];for(let o=0;o<s.edges.length;o+=6){let l=s.edges[o+3]-s.edges[o],c=s.edges[o+4]-s.edges[o+1],h=s.edges[o+5]-s.edges[o+2],u=Math.hypot(l,h);u>a.l+.001&&Math.abs(c)<u*.01&&Object.assign(a,{l:u,x:l/u,z:h/u,ox:s.edges[o],oz:s.edges[o+2]})}}),n.frames={N:i,best:e}}function Rc(n,t,e,i,s,r,a,o){let l=n.best[t],c=n.N[e*3],h=n.N[e*3+1],u=n.N[e*3+2];if(i-=l.ox,r-=l.oz,Math.abs(h)>.7){o[0]=i*l.x+r*l.z,o[1]=i*l.z-r*l.x;return}let f=Math.hypot(c,u)||1,d=u<0||u===0&&c<0?-1:1,p=Math.sqrt(Math.max(1e-6,1-h*h));o[0]=(i*u-r*c)/f*d,o[1]=(s-a)/p}var ri=()=>Math.random().toString(36).slice(2,9),Rr={model:{name:"\u05DE\u05D0\u05E7\u05D8",edge:"#8d8782",edgeW:.7,sil:0,sketch:0,base:"#f6f3ef",ground:"#eeebe6",shadow:.6,ao:.44,face:.7,reach:9,blur:.2,warm:.35,fade:.2,halo:!0,pin:"solid",vignette:0,el:42},soft:{name:"\u05E8\u05DA \u05D5\u05E0\u05D5\u05E4\u05D9",edge:"#8b8f92",edgeW:.9,sil:0,sketch:0,base:"#ffffff",ground:"#fbfaf7",shadow:.4,ao:.5,face:.5,reach:9,blur:.6,warm:.3,vignette:.5,fade:.6,halo:!1,pin:"solid"},line:{name:"\u05E7\u05D5\u05D5\u05D9",edge:"#141414",edgeW:1.4,sil:4.5,sketch:0,base:"#ffffff",ground:"#ffffff",shadow:.3,ao:0,face:0,reach:9,blur:0,warm:0,vignette:.5,fade:0,halo:!0,pin:"line"},vivid:{name:"\u05E6\u05D1\u05E2 \u05E8\u05D5\u05D5\u05D9",edge:"#4a4d52",edgeW:1,sil:2.6,sketch:0,base:"#f6f7f8",ground:"#ffffff",shadow:.34,ao:.42,face:.45,reach:9,blur:.25,warm:0,vignette:.5,fade:.25,halo:!0,pin:"solid"}},ra=n=>typeof n=="string"&&n[0]==="#",ud=(n,t)=>ra(n)?{id:n,color:n,grad:!1}:Cr(n)?{id:n,color:sa(n).bg,grad:!1,tex:sa(n)}:t[n],hg={id:"road",name:"\u05DB\u05D1\u05D9\u05E9",color:"#6b6967",grad:!1,hide:!0},j_=()=>({v:2,arrowTypes:[{id:"car",name:"\u05E8\u05DB\u05D1",color:"#e2553d",width:2.4,dash:"solid",heads:1},{id:"ped",name:"\u05D4\u05D5\u05DC\u05DB\u05D9 \u05E8\u05D2\u05DC",color:"#2f7f9e",width:1.7,dash:"dashed",heads:2},{id:"bike",name:"\u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD",color:"#5d9a5b",width:1.1,dash:"dotted",heads:2},{id:"serv",name:"\u05E9\u05D9\u05E8\u05D5\u05EA \u05D5\u05D7\u05D9\u05E8\u05D5\u05DD",color:"#7b8087",width:1.1,dash:"dashed",heads:1}],fillTypes:[{id:"res",name:"\u05DE\u05D2\u05D5\u05E8\u05D9\u05DD",color:"#f2b26b",grad:!1},{id:"com",name:"\u05DE\u05E1\u05D7\u05E8",color:"#d9604c",grad:!1},{id:"pub",name:"\u05E6\u05D9\u05D1\u05D5\u05E8\u05D9",color:"#5b8fc7",grad:!1},{id:"off",name:"\u05EA\u05E2\u05E1\u05D5\u05E7\u05D4",color:"#9a7fb8",grad:!1},{id:"grn",name:"\u05E9\u05D8\u05D7 \u05D9\u05E8\u05D5\u05E7",color:"#7fb069",grad:!0},hg],style:{az:null,materials:!1,preset:"model",...Rr.model,groundOn:!0,legend:!0},schemes:[{id:ri(),name:"\u05DE\u05E6\u05D1 \u05E7\u05D9\u05D9\u05DD",paint:{},items:[]}],icons:[],cur:0});function fg(n,t){let e=j_(),i=o=>{try{return o?JSON.parse(o):null}catch{return null}},s=i(n),r=i(t),a=s||r;if(a)for(let o of["arrowTypes","fillTypes"])Array.isArray(a[o])&&a[o].length&&(e[o]=a[o]);if(a&&a.style){Object.assign(e.style,a.style);let o=Rr[e.style.preset]||{};for(let l in o)a.style[l]===void 0&&(e.style[l]=o[l]);if(e.style.vignette=e.style.vignette===!0?.5:+e.style.vignette||0,a.v!==2){let l=Rr[e.style.preset]||Rr.soft;for(let c of["shadow","ao","blur","warm"])e.style[c]=l[c];e.fillTypes.some(c=>c.id==="road")||e.fillTypes.push(hg)}}return s&&s.cam&&Array.isArray(s.cam.eye)&&(e.cam=s.cam),s&&s.cut&&typeof s.cut=="object"&&(e.cut=s.cut),s&&s.video&&typeof s.video=="object"&&(e.video=s.video),e.icons=s&&Array.isArray(s.icons)?s.icons:[],s&&Array.isArray(s.schemes)&&s.schemes.length&&(e.schemes=s.schemes,e.cur=Math.min(s.cur||0,s.schemes.length-1)),e}var f0=0,tp=1,d0=2;var Br=1,p0=2,Xa=3,Wi=0,Cn=1,He=2,Ns=0,qa=1,ep=2,np=3,ip=4,m0=5;var kr=100,g0=101,x0=102,y0=103,_0=104,v0=200,M0=201,S0=202,b0=203,sp=204,rp=205,w0=206,T0=207,A0=208,E0=209,C0=210,R0=211,P0=212,I0=213,L0=214,gu=0,xu=1,yu=2,Ea=3,_u=4,vu=5,Ca=6,Mu=7,th=0,N0=1,D0=2,cs=0,ap=1,op=2,lp=3,cp=4,up=5,hp=6,fp=7;var dp=300,Ds=301,ar=302,Cl=303,Rl=304,Su=1e3,is=1001,bu=1002,Ee=1003,eh=1004;var pp=1005;var jn=1006,U0=1007;var zr=1008;var ci=1009,mp=1010,gp=1011,Ya=1012,nh=1013,ui=1014,An=1015,Ti=1016,ih=1017,sh=1018,Vr=1020,xp=35902,yp=35899,_p=1021,vp=1022,Qn=1023,as=1026,us=1027,rh=1028,Pl=1029,or=1030,ah=1031;var oh=1033,Il=33776,Ll=33777,Nl=33778,Dl=33779,lh=35840,ch=35841,uh=35842,hh=35843,fh=36196,dh=37492,ph=37496,mh=37488,gh=37489,Ul=37490,xh=37491,yh=37808,_h=37809,vh=37810,Mh=37811,Sh=37812,bh=37813,wh=37814,Th=37815,Ah=37816,Eh=37817,Ch=37818,Rh=37819,Ph=37820,Ih=37821,Lh=36492,Nh=36494,Dh=36495,Uh=36283,Fh=36284,Fl=36285,Oh=36286;var Yo=2300,wu=2301,pu=2302,Vd=2303,Hd=2400,Gd=2401,Wd=2402;var F0=3200;var Ol=0,O0=1,Us="",Zn="srgb",$o="srgb-linear",Zo="linear",De="srgb";var mu=7680;var B0=519,k0=512,z0=513,V0=514,Mp=515,H0=516,G0=517,Sp=518,bp=519,wp=35044;var Tp="300 es",Ii=2e3,Ra=2001;function Q_(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function dg(n,t){let e=n.length;for(n.push(t);e>0;){let i=e-1>>1;if(n[i]<=t)break;n[e]=n[i],e=i}n[e]=t}function pg(n){let t=n[0],e=n.pop(),i=n.length;if(i===0)return t;let s=0,r;for(;(r=2*s+1)<i&&(r+1<i&&n[r+1]<n[r]&&r++,!(n[r]>=e));)n[s]=n[r],s=r;return n[s]=e,t}var tv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(tv.Float16Array=Float16Array);function ev(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Jo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function W0(){let n=Jo("canvas");return n.style.display="block",n}var mg={},Pa=null;function Ko(...n){let t="THREE."+n.shift();Pa?Pa("log",t,...n):console.log(t,...n)}function X0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xt(...n){n=X0(n);let t="THREE."+n.shift();if(Pa)Pa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function qt(...n){n=X0(n);let t="THREE."+n.shift();if(Pa)Pa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ss(...n){let t=n.join(" ");t in mg||(mg[t]=!0,Xt(...n))}function q0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Y0={[gu]:gu,[yu]:Ca,[_u]:_u,[Ea]:vu,[xu]:xu,[Ca]:yu,[Mu]:Mu,[vu]:Ea},os=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gg=1234567,Go=Math.PI/180,Ia=180/Math.PI;function Fs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function Ap(n,t){return(n%t+t)%t}function nv(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function iv(n,t,e){return n!==t?(e-n)/(t-n):0}function Wo(n,t,e){return(1-e)*n+e*t}function sv(n,t,e,i){return Wo(n,t,1-Math.exp(-e*i))}function rv(n,t=1){return t-Math.abs(Ap(n,t*2)-t)}function av(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function ov(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function lv(n,t){return n+Math.floor(Math.random()*(t-n+1))}function cv(n,t){return n+Math.random()*(t-n)}function uv(n){return n*(.5-Math.random())}function hv(n){n!==void 0&&(gg=n);let t=gg+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fv(n){return n*Go}function dv(n){return n*Ia}function pv(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function mv(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Bl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function gv(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),f=a((t-i)/2),d=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*d,o*h,o*c);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ep(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Cp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var kl={DEG2RAD:Go,RAD2DEG:Ia,generateUUID:Fs,clamp:ee,euclideanModulo:Ap,mapLinear:nv,inverseLerp:iv,lerp:Wo,damp:sv,pingpong:rv,smoothstep:av,smootherstep:ov,randInt:lv,randFloat:cv,randFloatSpread:uv,seededRandom:hv,degToRad:fv,radToDeg:dv,isPowerOfTwo:pv,ceilPowerOfTwo:mv,floorPowerOfTwo:Bl,setQuaternionFromProperEuler:gv,normalize:Cp,denormalize:Ep},Dp=class Dp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dp.prototype.isVector2=!0;var pt=Dp,oi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*y;g<0&&(f=-f,d=-d,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),M=Math.sin(_);m=Math.sin(m*_)/M,o=Math.sin(o*_)/M,l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+y*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Up=class Up{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return hd.copy(this).projectOnVector(t),this.sub(hd)}reflect(t){return this.sub(hd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Up.prototype.isVector3=!0;var U=Up,hd=new U,xg=new oi,Fp=class Fp{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],y=s[0],g=s[3],m=s[6],_=s[1],M=s[4],v=s[7],w=s[2],b=s[5],x=s[8];return r[0]=a*y+o*_+l*w,r[3]=a*g+o*M+l*b,r[6]=a*m+o*v+l*x,r[1]=c*y+h*_+u*w,r[4]=c*g+h*M+u*b,r[7]=c*m+h*v+u*x,r[2]=f*y+d*_+p*w,r[5]=f*g+d*M+p*b,r[8]=f*m+d*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fd.makeScale(t,e)),this}rotate(t){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fd.makeRotation(-t)),this}translate(t,e){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Fp.prototype.isMatrix3=!0;var Qt=Fp,fd=new Qt,yg=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_g=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xv(){let n={enabled:!0,workingColorSpace:$o,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===De&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===De&&(s.r=Aa(s.r),s.g=Aa(s.g),s.b=Aa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Us?Zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$o]:{primaries:t,whitePoint:i,transfer:Zo,toXYZ:yg,fromXYZ:_g,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:t,whitePoint:i,transfer:De,toXYZ:yg,fromXYZ:_g,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),n}var pe=xv();function Cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Aa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var aa,Tu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{aa===void 0&&(aa=Jo("canvas")),aa.width=t.width,aa.height=t.height;let s=aa.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=aa}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cs(e[i]/255)*255):e[i]=Cs(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yv=0,La=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dd(s[a].image)):r.push(dd(s[a]))}else r=dd(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function dd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Tu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var _v=0,pd=new U,ti=class n extends os{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=is,s=is,r=jn,a=zr,o=Qn,l=ci,c=n.DEFAULT_ANISOTROPY,h=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=Fs(),this.name="",this.source=new La(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pd).x}get height(){return this.source.getSize(pd).y}get depth(){return this.source.getSize(pd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Su:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case bu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Su:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case bu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=dp;ti.DEFAULT_ANISOTROPY=1;var Op=class Op{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(d+1)/2,w=(m+1)/2,b=(h+f)/4,x=(u+y)/4,S=(p+g)/4;return M>v&&M>w?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=b/i,r=x/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=b/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=x/r,s=S/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Op.prototype.isVector4=!0;var be=Op,Au=class extends os{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ti({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new La(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Au{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},jo=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eu=class extends ti{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qu=class Qu{constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,p,y,g)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qu().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/oa.setFromMatrixColumn(t,0).length(),r=1/oa.setFromMatrixColumn(t,1).length(),a=1/oa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,y=c*u;e[0]=f+y*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,y=c*u;e[0]=f-y*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-y*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vv,t,Mv)}lookAt(t,e,i){let s=this.elements;return xi.subVectors(t,e),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),Zs.crossVectors(i,xi),Zs.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),Zs.crossVectors(i,xi)),Zs.normalize(),Pc.crossVectors(xi,Zs),s[0]=Zs.x,s[4]=Pc.x,s[8]=xi.x,s[1]=Zs.y,s[5]=Pc.y,s[9]=xi.y,s[2]=Zs.z,s[6]=Pc.z,s[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],y=i[6],g=i[10],m=i[14],_=i[3],M=i[7],v=i[11],w=i[15],b=s[0],x=s[4],S=s[8],A=s[12],T=s[1],E=s[5],I=s[9],R=s[13],L=s[2],D=s[6],H=s[10],W=s[14],tt=s[3],j=s[7],st=s[11],mt=s[15];return r[0]=a*b+o*T+l*L+c*tt,r[4]=a*x+o*E+l*D+c*j,r[8]=a*S+o*I+l*H+c*st,r[12]=a*A+o*R+l*W+c*mt,r[1]=h*b+u*T+f*L+d*tt,r[5]=h*x+u*E+f*D+d*j,r[9]=h*S+u*I+f*H+d*st,r[13]=h*A+u*R+f*W+d*mt,r[2]=p*b+y*T+g*L+m*tt,r[6]=p*x+y*E+g*D+m*j,r[10]=p*S+y*I+g*H+m*st,r[14]=p*A+y*R+g*W+m*mt,r[3]=_*b+M*T+v*L+w*tt,r[7]=_*x+M*E+v*D+w*j,r[11]=_*S+M*I+v*H+w*st,r[15]=_*A+M*R+v*W+w*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],y=t[7],g=t[11],m=t[15],_=l*d-c*f,M=o*d-c*u,v=o*f-l*u,w=a*d-c*h,b=a*f-l*h,x=a*u-o*h;return e*(y*_-g*M+m*v)-i*(p*_-g*w+m*b)+s*(p*M-y*w+m*x)-r*(p*v-y*b+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],y=t[13],g=t[14],m=t[15],_=e*o-i*a,M=e*l-s*a,v=e*c-r*a,w=i*l-s*o,b=i*c-r*o,x=s*c-r*l,S=h*y-u*p,A=h*g-f*p,T=h*m-d*p,E=u*g-f*y,I=u*m-d*y,R=f*m-d*g,L=_*R-M*I+v*E+w*T-b*A+x*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return t[0]=(o*R-l*I+c*E)*D,t[1]=(s*I-i*R-r*E)*D,t[2]=(y*x-g*b+m*w)*D,t[3]=(f*b-u*x-d*w)*D,t[4]=(l*T-a*R-c*A)*D,t[5]=(e*R-s*T+r*A)*D,t[6]=(g*v-p*x-m*M)*D,t[7]=(h*x-f*v+d*M)*D,t[8]=(a*I-o*T+c*S)*D,t[9]=(i*T-e*I-r*S)*D,t[10]=(p*b-y*v+m*_)*D,t[11]=(u*v-h*b-d*_)*D,t[12]=(o*A-a*E-l*S)*D,t[13]=(e*E-i*A+s*S)*D,t[14]=(y*M-p*w-g*_)*D,t[15]=(h*w-u*M+f*_)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,y=a*h,g=a*u,m=o*u,_=l*c,M=l*h,v=l*u,w=i.x,b=i.y,x=i.z;return s[0]=(1-(y+m))*w,s[1]=(d+v)*w,s[2]=(p-M)*w,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+m))*b,s[6]=(g+_)*b,s[7]=0,s[8]=(p+M)*x,s[9]=(g-_)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=oa.set(s[0],s[1],s[2]).length(),o=oa.set(s[4],s[5],s[6]).length(),l=oa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ki.copy(this);let c=1/a,h=1/o,u=1/l;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=h,ki.elements[5]*=h,ki.elements[6]*=h,ki.elements[8]*=u,ki.elements[9]*=u,ki.elements[10]*=u,e.setFromRotationMatrix(ki),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Ii,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===Ii)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ra)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ii,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===Ii)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ra)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Qu.prototype.isMatrix4=!0;var Lt=Qu,oa=new U,ki=new Lt,vv=new U(0,0,0),Mv=new U(1,1,1),Zs=new U,Pc=new U,xi=new U,vg=new Lt,Mg=new oi,Rs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vg,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mg.setFromEuler(this),this.setFromQuaternion(Mg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rs.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sv=0,Sg=new U,la=new oi,bs=new Lt,Ic=new U,Lo=new U,bv=new U,wv=new oi,bg=new U(1,0,0),wg=new U(0,1,0),Tg=new U(0,0,1),Ag={type:"added"},Tv={type:"removed"},ca={type:"childadded",child:null},md={type:"childremoved",child:null},gd=!0,xd=!0,kn=class n extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new Rs,i=new oi,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Qt}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=gd,this.matrixWorldAutoUpdate=xd,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return la.setFromAxisAngle(t,e),this.quaternion.multiply(la),this}rotateOnWorldAxis(t,e){return la.setFromAxisAngle(t,e),this.quaternion.premultiply(la),this}rotateX(t){return this.rotateOnAxis(bg,t)}rotateY(t){return this.rotateOnAxis(wg,t)}rotateZ(t){return this.rotateOnAxis(Tg,t)}translateOnAxis(t,e){return Sg.copy(t).applyQuaternion(this.quaternion),this.position.add(Sg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bg,t)}translateY(t){return this.translateOnAxis(wg,t)}translateZ(t){return this.translateOnAxis(Tg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ic.copy(t):Ic.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(Lo,Ic,this.up):bs.lookAt(Ic,Lo,this.up),this.quaternion.setFromRotationMatrix(bs),s&&(bs.extractRotation(s.matrixWorld),la.setFromRotationMatrix(bs),this.quaternion.premultiply(la.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ag),ca.child=t,this.dispatchEvent(ca),ca.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tv),md.child=t,this.dispatchEvent(md),md.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bs.multiply(t.parent.matrixWorld)),t.applyMatrix4(bs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ag),ca.child=t,this.dispatchEvent(ca),ca.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,bv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,wv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ss('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ss('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ss('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ss('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xd=t}};kn.DEFAULT_UP=new U(0,1,0);var Kn=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Av={type:"move"},Da=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Av)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Kn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},$0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function yd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=Ap(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=yd(a,r,t+1/3),this.g=yd(a,r,t),this.b=yd(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Zn){function i(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Zn){let i=$0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=Aa(t.r),this.g=Aa(t.g),this.b=Aa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Zn){return pe.workingToColorSpace(On.copy(this),t),Math.round(ee(On.r*255,0,255))*65536+Math.round(ee(On.g*255,0,255))*256+Math.round(ee(On.b*255,0,255))}getHexString(t=Zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(On.copy(this),e);let i=On.r,s=On.g,r=On.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=Zn){pe.workingToColorSpace(On.copy(this),t);let e=On.r,i=On.g,s=On.b;return t!==Zn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Pr),zi.s===0&&(zi.h=Pr.h),Pr.s===0&&(Pr.h=zi.h);let i=Wo(zi.h,Pr.h,e),s=Wo(zi.s,Pr.s,e),r=Wo(zi.l,Pr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Yt;Yt.NAMES=$0;var ls=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rs,this.environmentIntensity=1,this.environmentRotation=new Rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vi=new U,ws=new U,_d=new U,Ts=new U,ua=new U,ha=new U,Eg=new U,vd=new U,Md=new U,Sd=new U,bd=new be,wd=new be,Td=new be,li=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vi.subVectors(t,e),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vi.subVectors(s,e),ws.subVectors(i,e),_d.subVectors(t,e);let a=Vi.dot(Vi),o=Vi.dot(ws),l=Vi.dot(_d),c=ws.dot(ws),h=ws.dot(_d),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ts.x),l.addScaledVector(a,Ts.y),l.addScaledVector(o,Ts.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return bd.setScalar(0),wd.setScalar(0),Td.setScalar(0),bd.fromBufferAttribute(t,e),wd.fromBufferAttribute(t,i),Td.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(bd,r.x),a.addScaledVector(wd,r.y),a.addScaledVector(Td,r.z),a}static isFrontFacing(t,e,i,s){return Vi.subVectors(i,e),ws.subVectors(t,e),Vi.cross(ws).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),Vi.cross(ws).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ua.subVectors(s,i),ha.subVectors(r,i),vd.subVectors(t,i);let l=ua.dot(vd),c=ha.dot(vd);if(l<=0&&c<=0)return e.copy(i);Md.subVectors(t,s);let h=ua.dot(Md),u=ha.dot(Md);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ua,a);Sd.subVectors(t,r);let d=ua.dot(Sd),p=ha.dot(Sd);if(p>=0&&d<=p)return e.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(ha,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Eg.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Eg,o);let m=1/(g+y+f);return a=y*m,o=f*m,e.copy(i).addScaledVector(ua,a).addScaledVector(ha,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ve=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hi):Hi.fromBufferAttribute(r,a),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lc.copy(i.boundingBox)),Lc.applyMatrix4(t.matrixWorld),this.union(Lc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(No),Nc.subVectors(this.max,No),fa.subVectors(t.a,No),da.subVectors(t.b,No),pa.subVectors(t.c,No),!Ad(Ev,fa,da,pa,Nc)))return!1;Js.subVectors(da,fa),Ks.subVectors(pa,da),Ir.subVectors(fa,pa);let e=[0,-Js.z,Js.y,0,-Ks.z,Ks.y,0,-Ir.z,Ir.y,Js.z,0,-Js.x,Ks.z,0,-Ks.x,Ir.z,0,-Ir.x,-Js.y,Js.x,0,-Ks.y,Ks.x,0,-Ir.y,Ir.x,0];return Ad(e,fa,da,pa,Nc)?(Dc.crossVectors(Js,Ks),e=[Dc.x,Dc.y,Dc.z],Ad(e,fa,da,pa,Nc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(As),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},As=[new U,new U,new U,new U,new U,new U,new U,new U],Hi=new U,Lc=new ve,fa=new U,da=new U,pa=new U,Js=new U,Ks=new U,Ir=new U,No=new U,Nc=new U,Dc=new U,Lr=new U,Ev=[1,0,0,0,1,0,0,0,1];function Ad(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Lr.fromArray(n,r);let o=s.x*Math.abs(Lr.x)+s.y*Math.abs(Lr.y)+s.z*Math.abs(Lr.z),l=t.dot(Lr),c=e.dot(Lr),h=i.dot(Lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var yn=new U,Uc=new pt,Cv=0,Ve=class extends os{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wp,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?Bh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Uc.fromBufferAttribute(this,e),Uc.applyMatrix3(t),this.setXY(e,Uc.x,Uc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ep(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cp(t,this.array)}};var Qo=class extends Ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var tl=class extends Ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var jt=class extends Ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},Rv=new ve,Do=new U,Ed=new U,_n=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Rv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Do.subVectors(t,this.center);let e=Do.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Do,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ed.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Do.copy(t.center).add(Ed)),this.expandByPoint(Do.copy(t.center).sub(Ed))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pv=0,Pi=new Lt,Cd=new kn,ma=new U,yi=new ve,Uo=new ve,Qi=new U,Fc=new U,Oc=new U,Ue=class n extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Q_(t)?tl:Qo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,i){return Pi.makeTranslation(t,e,i),this.applyMatrix4(Pi),this}scale(t,e,i){return Pi.makeScale(t,e,i),this.applyMatrix4(Pi),this}lookAt(t){return Cd.lookAt(t),Cd.updateMatrix(),this.applyMatrix4(Cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ma).negate(),this.translate(ma.x,ma.y,ma.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ve);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(Fc.addVectors(this.boundingBox.min,yi.min),Oc.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Fc),this.boundingBox.expandByPoint(Oc)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Uo.setFromBufferAttribute(o),this.morphTargetsRelative?(Fc.addVectors(yi.min,Uo.min),Oc.addVectors(yi.max,Uo.max),yi.expandByPoint(Fc),yi.expandByPoint(Oc)):(yi.expandByPoint(Uo.min),yi.expandByPoint(Uo.max))}yi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Qi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Qi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qi.fromBufferAttribute(o,c),l&&(ma.fromBufferAttribute(t,c),Qi.add(ma)),s=Math.max(s,i.distanceToSquared(Qi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ve(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new U,l[A]=new U;let h=new U,u=new U,f=new U,d=new pt,p=new pt,y=new pt,g=new U,m=new U;function _(A,T,E){c[A]=c[T]=c[E]=1,h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,E),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,T),y.fromBufferAttribute(r,E),u.sub(h),f.sub(h),p.sub(d),y.sub(d);let I=1/(p.x*y.y-y.x*p.y);isFinite(I)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(I),o[A].add(g),o[T].add(g),o[E].add(g),l[A].add(m),l[T].add(m),l[E].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,T=M.length;A<T;++A){let E=M[A],I=E.start,R=E.count;for(let L=I,D=Math.min(t.count,I+R);L<D;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new U,w=new U,b=new U,x=new U;function S(A){b.fromBufferAttribute(s,A),x.copy(b);let T=o[A];v.copy(T),v.sub(b.multiplyScalar(b.dot(T))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),w.crossVectors(x,T);let I=w.dot(l[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,I)}for(let A=0,T=i.count;A<T;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qi.fromBufferAttribute(t,e),Qi.normalize(),t.setXYZ(e,Qi.x,Qi.y,Qi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Ve(f,h,u)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},el=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wp,this.updateRanges=[],this.version=0,this.uuid=Fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Cg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Fs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var $n=new U,vi=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Bh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix4(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$n.fromBufferAttribute(this,e),$n.applyNormalMatrix(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$n.fromBufferAttribute(this,e),$n.transformDirection(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ko("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ko("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ep(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cp(t,this.data.array)}},Rd=new U,Iv=new U,Lv=new Qt,Mn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Rd.subVectors(i,e).cross(Iv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Rd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Lv.getNormalMatrix(t),s=this.coplanarPoint(Rd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Nv=0,Li=class extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=qa,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sp,this.blendDst=rp,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=B0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mu,this.stencilZFail=mu,this.stencilZPass=mu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Mn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ua=class extends Li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ga,Fo=new U,xa=new U,ya=new U,_a=new pt,Oo=new pt,Z0=new Lt,Bc=new U,Bo=new U,kc=new U,Rg=new pt,Pd=new pt,Pg=new pt,nl=class extends kn{constructor(t=new Ua){if(super(),this.isSprite=!0,this.type="Sprite",ga===void 0){ga=new Ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new el(e,5);ga.setIndex([0,1,2,0,2,3]),ga.setAttribute("position",new vi(i,3,0,!1)),ga.setAttribute("uv",new vi(i,2,3,!1))}this.geometry=ga,this.material=t,this.center=new pt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xa.setFromMatrixScale(this.matrixWorld),Z0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ya.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xa.multiplyScalar(-ya.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;zc(Bc.set(-.5,-.5,0),ya,a,xa,s,r),zc(Bo.set(.5,-.5,0),ya,a,xa,s,r),zc(kc.set(.5,.5,0),ya,a,xa,s,r),Rg.set(0,0),Pd.set(1,0),Pg.set(1,1);let o=t.ray.intersectTriangle(Bc,Bo,kc,!1,Fo);if(o===null&&(zc(Bo.set(-.5,.5,0),ya,a,xa,s,r),Pd.set(0,1),o=t.ray.intersectTriangle(Bc,kc,Bo,!1,Fo),o===null))return;let l=t.ray.origin.distanceTo(Fo);l<t.near||l>t.far||e.push({distance:l,point:Fo.clone(),uv:li.getInterpolation(Fo,Bc,Bo,kc,Rg,Pd,Pg,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function zc(n,t,e,i,s,r){_a.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Oo.x=r*_a.x-s*_a.y,Oo.y=s*_a.x+r*_a.y):Oo.copy(_a),n.copy(t),n.x+=Oo.x,n.y+=Oo.y,n.applyMatrix4(Z0)}var Es=new U,Id=new U,Vc=new U,Hc=new U,Ps=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Es.copy(this.origin).addScaledVector(this.direction,e),Es.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Id.copy(t).add(e).multiplyScalar(.5),Vc.copy(e).sub(t).normalize(),Hc.copy(this.origin).sub(Id);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vc),o=Hc.dot(this.direction),l=-Hc.dot(Vc),c=Hc.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Id).addScaledVector(Vc,f),d}intersectSphere(t,e){if(t.radius<0)return null;Es.subVectors(t.center,this.origin);let i=Es.dot(this.direction),s=Es.dot(Es)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Es)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,y=e.y-a.y,g=e.z-a.z,m=i.x-a.x,_=i.y-a.y,M=i.z-a.z,v=Math.abs(l),w=Math.abs(c),b=Math.abs(h),x,S,A,T,E,I,R,L,D,H,W,tt;if(v>=w&&v>=b?(A=l,I=u,D=p,tt=m,l>=0?(x=c,S=h,T=f,E=d,R=y,L=g,H=_,W=M):(x=h,S=c,T=d,E=f,R=g,L=y,H=M,W=_)):w>=b?(A=c,I=f,D=y,tt=_,c>=0?(x=h,S=l,T=d,E=u,R=g,L=p,H=M,W=m):(x=l,S=h,T=u,E=d,R=p,L=g,H=m,W=M)):(A=h,I=d,D=g,tt=M,h>=0?(x=l,S=c,T=u,E=f,R=p,L=y,H=m,W=_):(x=c,S=l,T=f,E=u,R=y,L=p,H=_,W=m)),A===0)return null;let j=x/A,st=S/A,mt=1/A,bt=T-j*I,Rt=E-st*I,rt=R-j*D,_t=L-st*D,Ct=H-j*tt,Dt=W-st*tt,vt=Ct*_t-Dt*rt,kt=bt*Dt-Rt*Ct,fe=rt*Rt-_t*bt;if(s){if(vt<0||kt<0||fe<0)return null}else if((vt<0||kt<0||fe<0)&&(vt>0||kt>0||fe>0))return null;let Ot=vt+kt+fe;if(Ot===0)return null;let ae=mt*(vt*I+kt*D+fe*tt);return(Ot>0?ae<0:ae>0)?null:this.at(ae/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mi=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rs,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ig=new Lt,Nr=new Ps,Gc=new _n,Lg=new U,Wc=new U,Xc=new U,qc=new U,Ng=new U,Dg=new U,Ug=new U,Yc=new pt,$c=new pt,Zc=new pt,Ld=new be,Jc=new be,Fg=new U,Kc=new U,ne=class extends kn{constructor(t=new Ue,e=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Jc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Ld.fromBufferAttribute(a[c],e),o?Jc.addScaledVector(Ld,u):Jc.addScaledVector(Ld.sub(i),u))}i.add(Jc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gc.copy(i.boundingSphere),Gc.applyMatrix4(r),Nr.copy(t.ray).recast(t.near),!(Gc.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(Gc,Lg)===null||Nr.origin.distanceToSquared(Lg)>(t.far-t.near)**2))&&(Ig.copy(r).invert(),Nr.copy(t.ray).applyMatrix4(Ig),!(i.boundingBox!==null&&Nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Nr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,w=M;v<w;v+=3){let b=o.getX(v),x=o.getX(v+1),S=o.getX(v+2);s=jc(this,m,t,i,c,h,u,b,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let _=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);s=jc(this,a,t,i,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,w=M;v<w;v+=3){let b=v,x=v+1,S=v+2;s=jc(this,m,t,i,c,h,u,b,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let _=g,M=g+1,v=g+2;s=jc(this,a,t,i,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Dv(n,t,e,i,s,r,a,o){let l;if(t.side===Cn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Wi,o),l===null)return null;Kc.copy(o),Kc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Kc);return c<e.near||c>e.far?null:{distance:c,point:Kc.clone(),object:n}}function jc(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Wc),n.getVertexAttribute("position",l,Xc),n.getVertexAttribute("position",c,qc);let h=Dv(n,t,e,i,Wc,Xc,qc,Fg);if(h){let u=new U;li.getBarycoord(Fg,Wc,Xc,qc,u),s&&(n.getVertexAttribute("uv",o,Yc),n.getVertexAttribute("uv",l,$c),n.getVertexAttribute("uv",c,Zc),h.uv=new pt().addScaledVector(Yc,u.x).addScaledVector($c,u.y).addScaledVector(Zc,u.z)),r&&(n.getVertexAttribute("uv1",o,Yc),n.getVertexAttribute("uv1",l,$c),n.getVertexAttribute("uv1",c,Zc),h.uv1=new pt().addScaledVector(Yc,u.x).addScaledVector($c,u.y).addScaledVector(Zc,u.z)),a&&(n.getVertexAttribute("normal",o,Ng),n.getVertexAttribute("normal",l,Dg),n.getVertexAttribute("normal",c,Ug),h.normal=new U().addScaledVector(Ng,u.x).addScaledVector(Dg,u.y).addScaledVector(Ug,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};li.getNormal(Wc,Xc,qc,f.normal),h.face=f,h.barycoord=u}return h}var rs=class extends ti{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ee,h=Ee,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qs=class extends Ve{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},va=new Lt,Og=new Lt,Qc=[],Bg=new ve,Uv=new Lt,ko=new ne,zo=new _n,il=class extends ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Uv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ve),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,va),Bg.copy(t.boundingBox).applyMatrix4(va),this.boundingBox.union(Bg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,va),zo.copy(t.boundingSphere).applyMatrix4(va),this.boundingSphere.union(zo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ko.geometry=this.geometry,ko.material=this.material,ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(i),t.ray.intersectsSphere(zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,va),Og.multiplyMatrices(i,va),ko.matrixWorld=Og,ko.raycast(t,Qc);for(let a=0,o=Qc.length;a<o;a++){let l=Qc[a];l.instanceId=r,l.object=this,e.push(l)}Qc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new rs(new Float32Array(s*this.count),s,this.count,rh,An));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Dr=new _n,Fv=new pt(.5,.5),tu=new U,Is=class{constructor(t=new Mn,e=new Mn,i=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ii,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],y=r[9],g=r[10],m=r[11],_=r[12],M=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,m-p,w-_).normalize(),s[1].setComponents(c+a,d+h,m+p,w+_).normalize(),s[2].setComponents(c+o,d+u,m+y,w+M).normalize(),s[3].setComponents(c-o,d-u,m-y,w-M).normalize(),i)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,m-g,w-v).normalize();else if(s[4].setComponents(c-l,d-f,m-g,w-v).normalize(),e===Ii)s[5].setComponents(c+l,d+f,m+g,w+v).normalize();else if(e===Ra)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(t){Dr.center.set(0,0,0);let e=Fv.distanceTo(t.center);return Dr.radius=.7071067811865476+e,Dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(tu.x=s.normal.x>0?t.max.x:t.min.x,tu.y=s.normal.y>0?t.max.y:t.min.y,tu.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tu)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kg=new Lt,sl=class n{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];kg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Is),i[s].setFromProjectionMatrix(kg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Is),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};function Ov(n,t){return n-t}function Bv(n,t){return n.z-t.z}function kv(n,t){return t.z-n.z}var Xd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=i,o.index=s}reset(){this.list.length=0,this.index=0}},ai=new Lt,zv=new Yt(1,1,1),Vv=new Is,Hv=new sl,eu=new ve,ts=new _n,Nd=new U,zg=new U,Vg=new U,Gv=new U,Dd=new Xd,Bn=new ne,nu=[];function Wv(n,t,e=0){let i=t.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==t.array.constructor){let s=n.count;for(let r=0;r<s;r++)for(let a=0;a<i;a++)t.setComponent(r+e,a,n.getComponent(r,a))}else t.array.set(n.array,e*i);t.needsUpdate=!0}function es(n,t){if(n.constructor!==t.constructor){let e=Math.min(n.length,t.length);for(let i=0;i<e;i++)t[i]=n[i]}else{let e=Math.min(n.length,t.length);t.set(new n.constructor(n.buffer,0,e))}}var rl=class extends ne{constructor(t,e,i=e*2,s){super(new Ue,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,i=e[t-1];return i===void 0&&(i=this._createIndirectTexture(),e[t-1]=i),i}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new rs(e,t,t,Pl,ui)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),i=new rs(e,t,t,Qn,An);this._matricesTexture=i}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),i=new rs(e,t,t,Qn,An);i.colorSpace=pe.workingColorSpace,this._colorsTexture=i}_initializeGeometry(t){let e=this.geometry,i=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(i*l),u=new Ve(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=i>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new Ve(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in e.attributes){if(!t.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let s=t.getAttribute(i),r=e.getAttribute(i);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ve);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let i=0,s=e.length;i<s;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,ai),this.getBoundingBoxAt(r,eu).applyMatrix4(ai),t.union(eu)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let i=0,s=e.length;i<s;i++){if(e[i].active===!1)continue;let r=e[i].geometryIndex;this.getMatrixAt(i,ai),this.getBoundingSphereAt(r,ts).applyMatrix4(ai),t.union(ts)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(s=pg(this._availableInstanceIds),this._instanceInfo[s]=i):(s=this._instanceInfo.length,this._instanceInfo.push(i));let r=this._matricesTexture;ai.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(zv.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,i=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=i===-1?a.count:i),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=pg(this._availableGeometryIds),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let i=this.geometry,s=i.getIndex()!==null,r=i.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(s&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in i.attributes){let u=e.getAttribute(h),f=i.getAttribute(h);Wv(u,f,l);let d=u.itemSize;for(let p=u.count,y=c;p<y;p++){let g=l+p;for(let m=0;m<d;m++)f.setComponent(g,m,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(s){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let i=this._instanceInfo;for(let s=0,r=i.length;s<r;s++)i[s].active&&i[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,dg(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,dg(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,i=this._geometryInfo,s=i.map((a,o)=>o).sort((a,o)=>i[a].vertexStart-i[o].vertexStart),r=this.geometry;for(let a=0,o=i.length;a<o;a++){let l=s[a],c=i[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,p=d.array,y=t-u;for(let g=h;g<h+f;g++)p[g]=p[g]+y;d.array.copyWithin(e,h,h+f),d.addUpdateRange(e,f),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let p=f[d],{array:y,itemSize:g}=p;y.copyWithin(t*g,h*g,(h+u)*g),p.addUpdateRange(t*g,u*g),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new ve,a=i.index,o=i.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Nd.fromBufferAttribute(o,h))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let i=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new _n;this.getBoundingBoxAt(t,eu),eu.getCenter(r.center);let a=i.index,o=i.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Nd.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Nd))}r.radius=Math.sqrt(l),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let i=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),i.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let i=this._geometryInfo[t];return e.vertexStart=i.vertexStart,e.vertexCount=i.vertexCount,e.reservedVertexCount=i.reservedVertexCount,e.indexStart=i.indexStart,e.indexCount=i.indexCount,e.reservedIndexCount=i.reservedIndexCount,e.start=i.start,e.count=i.count,e}setInstanceCount(t){let e=this._availableInstanceIds,i=this._instanceInfo;for(e.sort(Ov);e[e.length-1]===i.length-1;)i.pop(),e.pop();if(t<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);es(this._multiDrawCounts,s),es(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);es(this._mergedDrawCounts,a),es(this._mergedDrawStarts,o),es(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),es(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),es(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),es(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let i=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...i.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ue,this._initializeGeometry(r));let a=this.geometry;r.index&&es(r.index.array,a.index.array);for(let o in r.attributes)es(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let i=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),ts.copy(this.boundingSphere),ts.applyMatrix4(r),t.ray.intersectsSphere(ts)!==!1){Bn.material=this.material,Bn.geometry.index=a.index,Bn.geometry.attributes=a.attributes,Bn.geometry.boundingBox===null&&(Bn.geometry.boundingBox=new ve),Bn.geometry.boundingSphere===null&&(Bn.geometry.boundingSphere=new _n);for(let o=0,l=i.length;o<l;o++){if(!i[o].visible||!i[o].active)continue;let c=i[o].geometryIndex,h=s[c];Bn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Bn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Bn.geometry.boundingBox),this.getBoundingSphereAt(c,Bn.geometry.boundingSphere),Bn.raycast(t,nu);for(let u=0,f=nu.length;u<f;u++){let d=nu[u];d.object=this,d.batchId=o,e.push(d)}nu.length=0}Bn.material=null,Bn.geometry.index=null,Bn.geometry.attributes={},Bn.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(i=>({...i,boundingBox:i.boundingBox!==null?i.boundingBox.clone():null,boundingSphere:i.boundingSphere!==null?i.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(i=>({...i})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,i,s="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=e.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;i.wireframe&&(l=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,f=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,y=this._geometryInfo,g=this.perObjectFrustumCulled,m=r.image.data,_=t.isArrayCamera?Hv:Vv;g&&(t.isArrayCamera?_.setFromArrayCamera(t):(ai.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(ai,t.coordinateSystem,t.reversedDepth)));let M=0,v=0;if(this.sortObjects){ai.copy(this.matrixWorld).invert(),zg.setFromMatrixPosition(t.matrixWorld).applyMatrix4(ai),Vg.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(ai);for(let x=0,S=c.length;x<S;x++)if(c[x].visible&&c[x].active){let A=c[x].geometryIndex;this.getMatrixAt(x,ai),this.getBoundingSphereAt(A,ts).applyMatrix4(ai);let T=!1;if(g&&(T=!_.intersectsSphere(ts)),!T){let E=y[A],I=Gv.subVectors(ts.center,zg).dot(Vg);Dd.push(E.start,E.count,I,x)}}let w=Dd.list,b=this.customSort;b===null?w.sort(i.transparent?kv:Bv):b.call(this,w,t);for(let x=0,S=w.length;x<S;x++){let A=w[x],T=A.start*o*l,E=A.count*l;s==="merged"?v>0&&f[v-1]===T&&d[v-1]===E?p[v-1]++:(f[v]=T,d[v]=E,p[v]=1,v++):(h[M]=T,u[M]=E),m[M]=A.index,M++}Dd.reset()}else for(let w=0,b=c.length;w<b;w++)if(c[w].visible&&c[w].active){let x=c[w].geometryIndex,S=!1;if(g&&(this.getMatrixAt(w,ai),this.getBoundingSphereAt(x,ts).applyMatrix4(ai),S=!_.intersectsSphere(ts)),!S){let A=y[x],T=A.start*o*l,E=A.count*l;s==="merged"?v>0&&f[v-1]===T&&d[v-1]===E?p[v-1]++:(f[v]=T,d[v]=E,p[v]=1,v++):(h[M]=T,u[M]=E),m[M]=w,M++}}r.needsUpdate=!0,this._multiDrawCount=M,this._mergedDrawCount=v,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,i,s,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(i,s,r)}onBeforeShadow(t,e,i,s,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}},Cu=class extends Li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ru=new U,Pu=new U,Hg=new Lt,Vo=new Ps,iu=new _n,Ud=new U,Gg=new U,tr=class extends kn{constructor(t=new Ue,e=new Cu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ru.fromBufferAttribute(e,s-1),Pu.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ru.distanceTo(Pu);t.setAttribute("lineDistance",new jt(i,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),iu.copy(i.boundingSphere),iu.applyMatrix4(s),iu.radius+=r,t.ray.intersectsSphere(iu)===!1)return;Hg.copy(s).invert(),Vo.copy(t.ray).applyMatrix4(Hg);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let y=d,g=p-1;y<g;y+=c){let m=h.getX(y),_=h.getX(y+1),M=su(this,t,Vo,l,m,_,y);M&&e.push(M)}if(this.isLineLoop){let y=h.getX(p-1),g=h.getX(d),m=su(this,t,Vo,l,y,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let y=d,g=p-1;y<g;y+=c){let m=su(this,t,Vo,l,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){let y=su(this,t,Vo,l,p-1,d,p-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function su(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Ru.fromBufferAttribute(o,s),Pu.fromBufferAttribute(o,r),e.distanceSqToSegment(Ru,Pu,Ud,Gg)>i)return;Ud.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ud);if(!(c<t.near||c>t.far))return{distance:c,point:Gg.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Wg=new U,Xg=new U,Fa=class extends tr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Wg.fromBufferAttribute(e,s),Xg.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Wg.distanceTo(Xg);t.setAttribute("lineDistance",new jt(i,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Oa=class extends tr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Iu=class extends Li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qg=new Lt,qd=new Ps,ru=new _n,au=new U,Ba=class extends kn{constructor(t=new Ue,e=new Iu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ru.copy(i.boundingSphere),ru.applyMatrix4(s),ru.radius+=r,t.ray.intersectsSphere(ru)===!1)return;qg.copy(s).invert(),qd.copy(t.ray).applyMatrix4(qg);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,y=d;p<y;p++){let g=c.getX(p);au.fromBufferAttribute(u,g),Yg(au,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,y=d;p<y;p++)au.fromBufferAttribute(u,p),Yg(au,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yg(n,t,e,i,s,r,a){let o=qd.distanceSqToPoint(n);if(o<e){let l=new U;qd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var al=class extends ti{constructor(t=[],e=Ds,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ur=class extends ti{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends ti{constructor(t,e,i=ui,s,r,a,o=Ee,l=Ee,c,h=as,u=1){if(h!==as&&h!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new La(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ol=class extends Gi{constructor(t,e=ui,i=Ds,s,r,a=Ee,o=Ee,l,c=as){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ll=class extends ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ka=class n extends Ue{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function p(y,g,m,_,M,v,w,b,x,S,A){let T=v/x,E=w/S,I=v/2,R=w/2,L=b/2,D=x+1,H=S+1,W=0,tt=0,j=new U;for(let st=0;st<H;st++){let mt=st*E-R;for(let bt=0;bt<D;bt++){let Rt=bt*T-I;j[y]=Rt*_,j[g]=mt*M,j[m]=L,c.push(j.x,j.y,j.z),j[y]=0,j[g]=0,j[m]=b>0?1:-1,h.push(j.x,j.y,j.z),u.push(bt/x),u.push(1-st/S),W+=1}}for(let st=0;st<S;st++)for(let mt=0;mt<x;mt++){let bt=f+mt+D*st,Rt=f+mt+D*(st+1),rt=f+(mt+1)+D*(st+1),_t=f+(mt+1)+D*st;l.push(bt,Rt,_t),l.push(Rt,rt,_t),tt+=6}o.addGroup(d,tt,A),d+=tt,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fr=class n extends Ue{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,y=[],g=i/2,m=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2));function _(){let v=new U,w=new U,b=0,x=(e-t)/i;for(let S=0;S<=r;S++){let A=[],T=S/r,E=T*(e-t)+t;for(let I=0;I<=s;I++){let R=I/s,L=R*l+o,D=Math.sin(L),H=Math.cos(L);w.x=E*D,w.y=-T*i+g,w.z=E*H,u.push(w.x,w.y,w.z),v.set(D,x,H).normalize(),f.push(v.x,v.y,v.z),d.push(R,1-T),A.push(p++)}y.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){let T=y[A][S],E=y[A+1][S],I=y[A+1][S+1],R=y[A][S+1];(t>0||A!==0)&&(h.push(T,E,R),b+=3),(e>0||A!==r-1)&&(h.push(E,I,R),b+=3)}c.addGroup(m,b,0),m+=b}function M(v){let w=p,b=new pt,x=new U,S=0,A=v===!0?t:e,T=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*T,0),f.push(0,T,0),d.push(.5,.5),p++;let E=p;for(let I=0;I<=s;I++){let L=I/s*l+o,D=Math.cos(L),H=Math.sin(L);x.x=A*H,x.y=g*T,x.z=A*D,u.push(x.x,x.y,x.z),f.push(0,T,0),b.x=D*.5+.5,b.y=H*.5*T+.5,d.push(b.x,b.y),p++}for(let I=0;I<s;I++){let R=w+I,L=E+I;v===!0?h.push(L,L+1,R):h.push(L+1,L,R),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Lu=class n extends Ue{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new U,v=new U,w=new U;for(let b=0;b<e.length;b+=3)d(e[b+0],M),d(e[b+1],v),d(e[b+2],w),l(M,v,w,_)}function l(_,M,v,w){let b=w+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let A=_.clone().lerp(v,S/b),T=M.clone().lerp(v,S/b),E=b-S;for(let I=0;I<=E;I++)I===0&&S===b?x[S][I]=A:x[S][I]=A.clone().lerp(T,I/E)}for(let S=0;S<b;S++)for(let A=0;A<2*(b-S)-1;A++){let T=Math.floor(A/2);A%2===0?(f(x[S][T+1]),f(x[S+1][T]),f(x[S][T])):(f(x[S][T+1]),f(x[S+1][T+1]),f(x[S+1][T]))}}function c(_){let M=new U;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let _=new U;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=g(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;a.push(v,1-w)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let M=a[_+0],v=a[_+2],w=a[_+4],b=Math.max(M,v,w),x=Math.min(M,v,w);b>.9&&x<.1&&(M<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let _=new U,M=new U,v=new U,w=new U,b=new pt,x=new pt,S=new pt;for(let A=0,T=0;A<r.length;A+=9,T+=6){_.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),b.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),w.copy(_).add(M).add(v).divideScalar(3);let E=g(w);y(b,T+0,_,E),y(x,T+2,M,E),y(S,T+4,v,E)}}function y(_,M,v,w){w<0&&_.x===1&&(a[M]=_.x-1),v.x===0&&v.z===0&&(a[M]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new U,s=[],r=[],a=[],o=new U,l=new Lt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ee(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ee(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},za=class extends Si{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nu=class extends za{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rp(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var $g=new U,Zg=new U,Fd=new Rp,Od=new Rp,Bd=new Rp,Du=class extends Si{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Zg.subVectors(s[0],s[1]).add(s[0]),c=Zg);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:($g.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$g),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Fd.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,y,g),Od.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,y,g),Bd.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Fd.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Od.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Bd.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Fd.calc(l),Od.calc(l),Bd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Jg(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Xv(n,t){let e=1-n;return e*e*t}function qv(n,t){return 2*(1-n)*n*t}function Yv(n,t){return n*n*t}function Xo(n,t,e,i){return Xv(n,t)+qv(n,e)+Yv(n,i)}function $v(n,t){let e=1-n;return e*e*e*t}function Zv(n,t){let e=1-n;return 3*e*e*n*t}function Jv(n,t){return 3*(1-n)*n*n*t}function Kv(n,t){return n*n*n*t}function qo(n,t,e,i,s){return $v(n,t)+Zv(n,e)+Jv(n,i)+Kv(n,s)}var cl=class extends Si{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(qo(t,s.x,r.x,a.x,o.x),qo(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uu=class extends Si{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(qo(t,s.x,r.x,a.x,o.x),qo(t,s.y,r.y,a.y,o.y),qo(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ul=class extends Si{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fu=class extends Si{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends Si{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Xo(t,s.x,r.x,a.x),Xo(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ou=class extends Si{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Xo(t,s.x,r.x,a.x),Xo(t,s.y,r.y,a.y),Xo(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends Si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Jg(o,l.x,c.x,h.x,u.x),Jg(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Kg=Object.freeze({__proto__:null,ArcCurve:Nu,CatmullRomCurve3:Du,CubicBezierCurve:cl,CubicBezierCurve3:Uu,EllipseCurve:za,LineCurve:ul,LineCurve3:Fu,QuadraticBezierCurve:hl,QuadraticBezierCurve3:Ou,SplineCurve:fl}),Bu=class extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kg[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Kg[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},dl=class extends Bu{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ul(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new hl(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new cl(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new fl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new za(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Va=class extends dl{constructor(t){super(t),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new dl().fromJSON(s))}return this}};function jv(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=J0(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=iM(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=n[f],p=n[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return pl(r,a,e,o,l,c,0),a}function J0(n,t,e,i,s){let r;if(s===pM(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=jg(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=jg(a/i|0,n[a],n[a+1],r);return r&&Ha(r,r.next)&&(gl(r),r=r.next),r}function Or(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ha(e,e.next)||rn(e.prev,e,e.next)===0)){if(gl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function pl(n,t,e,i,s,r,a){if(!n)return;!a&&r&&lM(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?tM(n,i,s,r):Qv(n)){t.push(l.i,n.i,c.i),gl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=eM(Or(n),t),pl(n,t,e,i,s,r,2)):a===2&&nM(n,t,e,i,s,r):pl(Or(n),t,e,i,s,r,1);break}}}function Qv(n){let t=n.prev,e=n,i=n.next;if(rn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ho(s,o,r,l,a,c,p.x,p.y)&&rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tM(n,t,e,i){let s=n.prev,r=n,a=n.next;if(rn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),y=Math.max(o,l,c),g=Math.max(h,u,f),m=Yd(d,p,t,e,i),_=Yd(y,g,t,e,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=m&&v&&v.z<=_;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Ho(o,h,l,u,c,f,M.x,M.y)&&rn(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=y&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ho(o,h,l,u,c,f,v.x,v.y)&&rn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=y&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Ho(o,h,l,u,c,f,M.x,M.y)&&rn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=y&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ho(o,h,l,u,c,f,v.x,v.y)&&rn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function eM(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ha(i,s)&&j0(i,e,e.next,s)&&ml(i,s)&&ml(s,i)&&(t.push(i.i,e.i,s.i),gl(e),gl(e.next),e=n=s),e=e.next}while(e!==n);return Or(e)}function nM(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hM(a,o)){let l=Q0(a,o);a=Or(a,a.next),l=Or(l,l.next),pl(a,t,e,i,s,r,0),pl(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function iM(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=J0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(uM(c))}s.sort(sM);for(let r=0;r<s.length;r++)e=rM(s[r],e);return e}function sM(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function rM(n,t){let e=aM(n,t);if(!e)return t;let i=Q0(e,n);return Or(i,i.next),Or(e,e.next)}function aM(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ha(n,e))return e;do{if(Ha(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&K0(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);ml(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&oM(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function oM(n,t){return rn(n.prev,n,t.prev)<0&&rn(t.next,n,n.next)<0}function lM(n,t,e,i){let s=n;do s.z===0&&(s.z=Yd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,cM(s)}function cM(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Yd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function uM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function K0(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Ho(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&K0(n,t,e,i,s,r,a,o)}function hM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!fM(n,t)&&(ml(n,t)&&ml(t,n)&&dM(n,t)&&(rn(n.prev,n,t.prev)||rn(n,t.prev,t))||Ha(n,t)&&rn(n.prev,n,n.next)>0&&rn(t.prev,t,t.next)>0)}function rn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ha(n,t){return n.x===t.x&&n.y===t.y}function j0(n,t,e,i){let s=lu(rn(n,t,e)),r=lu(rn(n,t,i)),a=lu(rn(e,i,n)),o=lu(rn(e,i,t));return!!(s!==r&&a!==o||s===0&&ou(n,e,t)||r===0&&ou(n,i,t)||a===0&&ou(e,n,i)||o===0&&ou(e,t,i))}function ou(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function lu(n){return n>0?1:n<0?-1:0}function fM(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&j0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ml(n,t){return rn(n.prev,n,n.next)<0?rn(n,t,n.next)>=0&&rn(n,n.prev,t)>=0:rn(n,t,n.prev)<0||rn(n,n.next,t)<0}function dM(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Q0(n,t){let e=$d(n.i,n.x,n.y),i=$d(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function jg(n,t,e,i){let s=$d(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function gl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $d(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pM(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Zd=class{static triangulate(t,e,i=2){return jv(t,e,i)}},_i=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Qg(t),t0(i,t);let a=t.length;e.forEach(Qg);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,t0(i,e[l]);let o=Zd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Qg(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function t0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var xl=class n extends Lu{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ni=class n extends Ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let _=m*f-a;for(let M=0;M<c;M++){let v=M*u-r;p.push(v,-_,0),y.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let M=_+c*m,v=_+c*(m+1),w=_+1+c*(m+1),b=_+1+c*m;d.push(M,v,b),d.push(v,w,b)}this.setIndex(d),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var yl=class n extends Ue{constructor(t=new Va([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new jt(s,3)),this.setAttribute("normal",new jt(r,3)),this.setAttribute("uv",new jt(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;_i.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];_i.isClockWise(_)===!0&&(p[g]=_.reverse())}let y=_i.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];d=d.concat(_)}for(let g=0,m=d.length;g<m;g++){let _=d[g];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,m=y.length;g<m;g++){let _=y[g],M=_[0]+u,v=_[1]+u,w=_[2]+u;i.push(M,v,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return mM(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function mM(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var _l=class n extends Ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,f=new U,d=[],p=[],y=[],g=[];for(let m=0;m<=i;m++){let _=[],M=m/i,v=a+M*o,w=t*Math.cos(v),b=Math.sqrt(t*t-w*w),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let A=S/e,T=s+A*r;u.x=-b*Math.cos(T),u.y=w,u.z=b*Math.sin(T),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),g.push(A+x,1-M),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let M=h[m][_+1],v=h[m][_],w=h[m+1][_],b=h[m+1][_+1];(m!==0||a>0)&&d.push(M,v,b),(m!==i-1||l<Math.PI)&&d.push(v,w,b)}this.setIndex(d),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var vl=class extends Ue{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,s=new U,r=new U;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let p=f,y=Math.min(o.count,f+d);p<y;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),_=o.getX(p+(g+1)%3);s.fromBufferAttribute(a,m),r.fromBufferAttribute(a,_),e0(s,r,i)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),e0(s,r,i)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new jt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function e0(n,t,e){let i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}function Hr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(n0(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(n0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function zn(n){let t={};for(let e=0;e<n.length;e++){let i=Hr(n[e]);for(let s in i)t[s]=i[s]}return t}function n0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function gM(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Pp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var zl={clone:Hr,merge:zn},xM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xM,this.fragmentShader=yM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hr(t.uniforms),this.uniformsGroups=gM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ku=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var er=class extends Li{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},bi=class extends Li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rs,this.combine=th,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ga=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=F0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zu=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ma(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function cu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var nr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vu=class extends nr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hd,endingEnd:Hd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gd:r=t,o=2*e-i;break;case Wd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gd:a=t,l=2*i-e;break;case Wd:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),y=p*p,g=y*p,m=-f*g+2*f*y-f*p,_=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*p+1,M=(-1-d)*g+(1.5+d)*y+.5*p,v=d*g-d*y;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+_*a[c+w]+M*a[l+w]+v*a[u+w];return r}},Hu=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Gu=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wu=class extends nr{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=d*f+p*2,_=u[m],M=u[m+1],v=t*f+p*2,w=h[v],b=h[v+1],x=vM(i,e,_,w,s);r[p]=tx(x,y,M,b,g)}return r}};function tx(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function _M(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function vM(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=tx(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=_M(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var wi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ma(e,this.TimeBufferType),this.values=Ma(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ma(t.times,Array),values:Ma(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),cu(t.settings)&&(i.settings={inTangents:Ma(t.settings.inTangents,Array),outTangents:Ma(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Gu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yo:e=this.InterpolantFactoryMethodDiscrete;break;case wu:e=this.InterpolantFactoryMethodLinear;break;case pu:e=this.InterpolantFactoryMethodSmooth;break;case Vd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return wu;case this.InterpolantFactoryMethodSmooth:return pu;case this.InterpolantFactoryMethodBezier:return Vd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;cu(this.settings)&&(i0(this.settings.inTangents,t),i0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;cu(this.settings)&&(s0(this.settings.inTangents,t),s0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ev(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pu,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let y=e[u+p];if(y!==e[f+p]||y!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,cu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function i0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function s0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=wu;var ir=class extends wi{constructor(t,e,i){super(t,e,i)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Yo;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Xu=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};Xu.prototype.ValueTypeName="color";var qu=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};qu.prototype.ValueTypeName="number";var Yu=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)oi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ml=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Yu(this.times,this.values,this.getValueSize(),t)}};Ml.prototype.ValueTypeName="quaternion";Ml.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends wi{constructor(t,e,i){super(t,e,i)}};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Yo;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var $u=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};$u.prototype.ValueTypeName="vector";var Zu=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ex=new Zu,Ju=class{constructor(t){this.manager=t!==void 0?t:ex,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ju.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sl=class extends kn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var kd=new Lt,r0=new U,a0=new U,Ku=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;r0.setFromMatrixPosition(t.matrixWorld),e.position.copy(r0),a0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(a0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){kd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(kd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ra||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(kd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},uu=new U,hu=new oi,ns=new U,bl=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uu,hu,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uu,hu,ns.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(uu,hu,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uu,hu,ns.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},js=new U,o0=new pt,l0=new pt,Jn=class extends bl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(js.x,js.y).multiplyScalar(-t/js.z),js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(js.x,js.y).multiplyScalar(-t/js.z)}getViewSize(t,e){return this.getViewBounds(t,o0,l0),e.subVectors(l0,o0)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Go*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ls=class extends bl{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jd=class extends Ku{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wl=class extends Sl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new Jd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Tl=class extends Sl{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Al=class extends Ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},rr=class extends el{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Sa=-90,ba=1,Wa=class extends kn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jn(Sa,ba,t,e);s.layers=this.layers,this.add(s);let r=new Jn(Sa,ba,t,e);r.layers=this.layers,this.add(r);let a=new Jn(Sa,ba,t,e);a.layers=this.layers,this.add(a);let o=new Jn(Sa,ba,t,e);o.layers=this.layers,this.add(o);let l=new Jn(Sa,ba,t,e);l.layers=this.layers,this.add(l);let c=new Jn(Sa,ba,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ju=class extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ip="\\[\\]\\.:\\/",MM=new RegExp("["+Ip+"]","g"),Lp="[^"+Ip+"]",SM="[^"+Ip.replace("\\.","")+"]",bM=/((?:WC+[\/:])*)/.source.replace("WC",Lp),wM=/(WCOD+)?/.source.replace("WCOD",SM),TM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lp),AM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lp),EM=new RegExp("^"+bM+wM+TM+AM+"$"),CM=["material","materials","bones","map"],fu=["__proto__","constructor","prototype"],Kd=class{constructor(t,e,i){let s=i||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Qe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(MM,"")}static parseTrackName(t){let e=EM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);CM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(fu.includes(i)||fu.includes(e.objectIndex)||fu.includes(s)||fu.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=Kd;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xE=new Float32Array(1);var c0=new Lt,El=class{constructor(t,e,i=0,s=1/0){this.ray=new Ps(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Na,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return c0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(c0),this}intersectObject(t,e=!0,i=[]){return jd(t,this,i,e),i.sort(u0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)jd(t[s],this,i,e);return i.sort(u0),i}};function u0(n,t){return n.distance-t.distance}function jd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)jd(r[a],t,e,!0)}}var Bp=class Bp{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Bp.prototype.isMatrix2=!0;var Qd=Bp;var h0=new U,du=new U,wa=new U,Ta=new U,zd=new U,RM=new U,PM=new U,En=class{constructor(t=new U,e=new U){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){h0.subVectors(t,this.start),du.subVectors(this.end,this.start);let i=du.dot(du);if(i===0)return 0;let r=du.dot(h0)/i;return e&&(r=ee(r,0,1)),r}closestPointToPoint(t,e,i){let s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=RM,i=PM){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;wa.subVectors(c,o),Ta.subVectors(h,l),zd.subVectors(o,l);let u=wa.dot(wa),f=Ta.dot(Ta),d=Ta.dot(zd);if(u<=s&&f<=s)return e.copy(o),i.copy(l),e.distanceToSquared(i);if(u<=s)r=0,a=d/f,a=ee(a,0,1);else{let p=wa.dot(zd);if(f<=s)a=0,r=ee(-p/u,0,1);else{let y=wa.dot(Ta),g=u*f-y*y;g!==0?r=ee((y*d-p*f)/g,0,1):r=0,a=(y*r+d)/f,a<0?(a=0,r=ee(-p/u,0,1)):a>1&&(a=1,r=ee((y-p)/u,0,1))}}return e.copy(o).addScaledVector(wa,r),i.copy(l).addScaledVector(Ta,a),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Np(n,t,e,i){let s=IM(i);switch(e){case _p:return n*t;case rh:return n*t/s.components*s.byteLength;case Pl:return n*t/s.components*s.byteLength;case or:return n*t*2/s.components*s.byteLength;case ah:return n*t*2/s.components*s.byteLength;case vp:return n*t*3/s.components*s.byteLength;case Qn:return n*t*4/s.components*s.byteLength;case oh:return n*t*4/s.components*s.byteLength;case Il:case Ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Nl:case Dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ch:case hh:return Math.max(n,16)*Math.max(t,8)/4;case lh:case uh:return Math.max(n,8)*Math.max(t,8)/2;case fh:case dh:case mh:case gh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ph:case Ul:case xh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _h:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case vh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case bh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case wh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Th:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Rh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ph:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Lh:case Nh:case Dh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Uh:case Fh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Fl:case Oh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function IM(n){switch(n){case ci:case mp:return{byteLength:1,components:1};case Ya:case gp:case Ti:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case ui:case nh:case An:return{byteLength:4,components:1};case xp:case yp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bx(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function LM(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let y=f[d],g=f[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,y=f.length;p<y;p++){let g=f[p];n.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var NM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,DM=`#ifdef USE_ALPHAHASH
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
#endif`,UM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,FM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,OM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,BM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kM=`#ifdef USE_AOMAP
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
#endif`,zM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,VM=`#ifdef USE_BATCHING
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
#endif`,HM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,GM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,WM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,XM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qM=`#ifdef USE_IRIDESCENCE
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
#endif`,YM=`#ifdef USE_BUMPMAP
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
#endif`,$M=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ZM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,JM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,KM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,QM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nS=`#define PI 3.141592653589793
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
} // validated`,iS=`vec3 transformedNormal = objectNormal;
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
#endif`,sS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,aS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lS="gl_FragColor = linearToOutputTexel( gl_FragColor );",cS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uS=`#ifdef USE_ENVMAP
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
#endif`,hS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fS=`#ifdef USE_ENVMAP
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
#endif`,dS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pS=`#ifdef USE_ENVMAP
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
#endif`,mS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_S=`#ifdef USE_GRADIENTMAP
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
}`,vS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,MS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,SS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wS=`#ifdef USE_ANISOTROPY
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
#endif`,TS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,AS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ES=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,CS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,RS=`PhysicalMaterial material;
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
#endif`,PS=`uniform sampler2D dfgLUT;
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
}`,IS=`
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
#endif`,LS=`#if defined( RE_IndirectDiffuse )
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
#endif`,NS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,DS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,US=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,FS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,BS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,VS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,HS=`#if defined( USE_POINTS_UV )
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
#endif`,GS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,WS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,XS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qS=`#if defined( USE_MORPHCOLORS )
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
#endif`,YS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$S=`#ifdef USE_MORPHTARGETS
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
#endif`,ZS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,KS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e1=`#ifdef USE_NORMALMAP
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
#endif`,n1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x1=`float getShadowMask() {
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
}`,y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,v1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,S1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N1=`uniform sampler2D t2D;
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform float backgroundBlurriness;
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`#include <common>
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
}`,k1=`#if DEPTH_PACKING == 3200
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
}`,z1=`#define DISTANCE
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
}`,V1=`#define DISTANCE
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`uniform float scale;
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
}`,X1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,Y1=`uniform vec3 diffuse;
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
}`,$1=`#define LAMBERT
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
}`,Z1=`#define LAMBERT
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
}`,J1=`#define MATCAP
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
}`,K1=`#define MATCAP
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
}`,j1=`#define NORMAL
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
}`,Q1=`#define NORMAL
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
}`,tb=`#define PHONG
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
}`,eb=`#define PHONG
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
}`,nb=`#define STANDARD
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
}`,ib=`#define STANDARD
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
}`,sb=`#define TOON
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
}`,rb=`#define TOON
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
}`,ab=`uniform float size;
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
}`,ob=`uniform vec3 diffuse;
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
}`,lb=`#include <common>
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
}`,cb=`uniform vec3 color;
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
}`,ub=`uniform float rotation;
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
}`,hb=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:NM,alphahash_pars_fragment:DM,alphamap_fragment:UM,alphamap_pars_fragment:FM,alphatest_fragment:OM,alphatest_pars_fragment:BM,aomap_fragment:kM,aomap_pars_fragment:zM,batching_pars_vertex:VM,batching_vertex:HM,begin_vertex:GM,beginnormal_vertex:WM,bsdfs:XM,iridescence_fragment:qM,bumpmap_pars_fragment:YM,clipping_planes_fragment:$M,clipping_planes_pars_fragment:ZM,clipping_planes_pars_vertex:JM,clipping_planes_vertex:KM,color_fragment:jM,color_pars_fragment:QM,color_pars_vertex:tS,color_vertex:eS,common:nS,defaultnormal_vertex:iS,displacementmap_pars_vertex:sS,displacementmap_vertex:rS,emissivemap_fragment:aS,emissivemap_pars_fragment:oS,colorspace_fragment:lS,colorspace_pars_fragment:cS,envmap_fragment:uS,envmap_common_pars_fragment:hS,envmap_pars_fragment:fS,envmap_pars_vertex:dS,envmap_physical_pars_fragment:wS,envmap_vertex:pS,fog_vertex:mS,fog_pars_vertex:gS,fog_fragment:xS,fog_pars_fragment:yS,gradientmap_pars_fragment:_S,lightmap_pars_fragment:vS,lights_lambert_fragment:MS,lights_lambert_pars_fragment:SS,lights_pars_begin:bS,lights_toon_fragment:TS,lights_toon_pars_fragment:AS,lights_phong_fragment:ES,lights_phong_pars_fragment:CS,lights_physical_fragment:RS,lights_physical_pars_fragment:PS,lights_fragment_begin:IS,lights_fragment_maps:LS,lights_fragment_end:NS,lightprobes_pars_fragment:DS,logdepthbuf_fragment:US,logdepthbuf_pars_fragment:FS,logdepthbuf_pars_vertex:OS,logdepthbuf_vertex:BS,map_fragment:kS,map_pars_fragment:zS,map_particle_fragment:VS,map_particle_pars_fragment:HS,metalnessmap_fragment:GS,metalnessmap_pars_fragment:WS,morphinstance_vertex:XS,morphcolor_vertex:qS,morphnormal_vertex:YS,morphtarget_pars_vertex:$S,morphtarget_vertex:ZS,normal_fragment_begin:JS,normal_fragment_maps:KS,normal_pars_fragment:jS,normal_pars_vertex:QS,normal_vertex:t1,normalmap_pars_fragment:e1,clearcoat_normal_fragment_begin:n1,clearcoat_normal_fragment_maps:i1,clearcoat_pars_fragment:s1,iridescence_pars_fragment:r1,opaque_fragment:a1,packing:o1,premultiplied_alpha_fragment:l1,project_vertex:c1,dithering_fragment:u1,dithering_pars_fragment:h1,roughnessmap_fragment:f1,roughnessmap_pars_fragment:d1,shadowmap_pars_fragment:p1,shadowmap_pars_vertex:m1,shadowmap_vertex:g1,shadowmask_pars_fragment:x1,skinbase_vertex:y1,skinning_pars_vertex:_1,skinning_vertex:v1,skinnormal_vertex:M1,specularmap_fragment:S1,specularmap_pars_fragment:b1,tonemapping_fragment:w1,tonemapping_pars_fragment:T1,transmission_fragment:A1,transmission_pars_fragment:E1,uv_pars_fragment:C1,uv_pars_vertex:R1,uv_vertex:P1,worldpos_vertex:I1,background_vert:L1,background_frag:N1,backgroundCube_vert:D1,backgroundCube_frag:U1,cube_vert:F1,cube_frag:O1,depth_vert:B1,depth_frag:k1,distance_vert:z1,distance_frag:V1,equirect_vert:H1,equirect_frag:G1,linedashed_vert:W1,linedashed_frag:X1,meshbasic_vert:q1,meshbasic_frag:Y1,meshlambert_vert:$1,meshlambert_frag:Z1,meshmatcap_vert:J1,meshmatcap_frag:K1,meshnormal_vert:j1,meshnormal_frag:Q1,meshphong_vert:tb,meshphong_frag:eb,meshphysical_vert:nb,meshphysical_frag:ib,meshtoon_vert:sb,meshtoon_frag:rb,points_vert:ab,points_frag:ob,shadow_vert:lb,shadow_frag:cb,sprite_vert:ub,sprite_frag:hb},Gl=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new al(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ka(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Ns});r.uniforms.tEquirect.value=e;let a=new ne(s,r),o=e.minFilter;return e.minFilter===zr&&(e.minFilter=jn),new Wa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Vh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Wa(1,10,null),this._boxMesh=new ne(new ka(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ds||t.mapping===ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=ix(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ix(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hh(n,t,e){return new Gl(n,{minFilter:zr,generateMipmaps:t,type:Ti,colorSpace:$o,depthBuffer:e})}function Ja(n,t,e){return new dn({name:n,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:Cn,blending:Ns,depthTest:!1,depthWrite:!1})}function nx(n){return Ja(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ix(n){return Ja(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fb=256,sx=256,db=512,Vp=class{constructor(t){this._cubeMapGenerator=new Vh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Bl(6/r),16),fb),o=Math.min(2*a,sx),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Hh(a,!1,!1),i.texture.minFilter=jn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=pb());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ds||t.mapping===ar?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bl(s),sx),db);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function pb(){return Ja("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ei={basic:{uniforms:zn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:zn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:zn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:zn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:zn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:zn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:zn([Tt.points,Tt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:zn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:zn([Tt.common,Tt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:zn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:zn([Tt.sprite,Tt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:zn([Tt.common,Tt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:zn([Tt.lights,Tt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ei.physical={uniforms:zn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var kh={r:0,b:0,g:0},mb=new Lt,wx=new Qt;wx.set(-1,0,0,0,1,0,0,0,1);function gb(n,t,e,i,s,r){let a=new Yt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function y(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Ds||x===ar||x===Cl||x===Rl)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(w):b=t.get(b)}return b}function g(w){let b=w.background,x=d.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Vp(n)),x.renderTarget=p.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(w){let b=!1,x=y(w);x===null?M(a,o):x&&x.isColor&&(M(x,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,b){let x=y(b);x&&x.isCubeTexture?(c===void 0&&(c=new ne(new ka(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Hr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mb.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wx),c.material.toneMapped=pe.getTransfer(x.colorSpace)!==De,(h!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ne(new Ni(2,2),new dn({name:"BackgroundMaterial",uniforms:Hr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=pe.getTransfer(x.colorSpace)!==De,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,b){w.getRGB(kh,Pp(n)),e.buffers.color.setClear(kh.r,kh.g,kh.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:m,addToRenderList:_,dispose:v}}function xb(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(E,I,R,L,D){let H=!1,W=u(E,L,R,I);r!==W&&(r=W,c(r.object)),H=d(E,L,R,D),H&&p(E,L,R,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(E,I,R,L),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function u(E,I,R,L){let D=L.wireframe===!0,H=i[I.id];H===void 0&&(H={},i[I.id]=H);let W=E.isInstancedMesh===!0?E.id:0,tt=H[W];tt===void 0&&(tt={},H[W]=tt);let j=tt[R.id];j===void 0&&(j={},tt[R.id]=j);let st=j[D];return st===void 0&&(st=f(l()),j[D]=st),st}function f(E){let I=[],R=[],L=[];for(let D=0;D<e;D++)I[D]=0,R[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:R,attributeDivisors:L,object:E,attributes:{},index:null}}function d(E,I,R,L){let D=r.attributes,H=I.attributes,W=0,tt=R.getAttributes();for(let j in tt)if(tt[j].location>=0){let mt=D[j],bt=H[j];if(bt===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(bt=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(bt=E.instanceColor)),mt===void 0||mt.attribute!==bt||bt&&mt.data!==bt.data)return!0;W++}return r.attributesNum!==W||r.index!==L}function p(E,I,R,L){let D={},H=I.attributes,W=0,tt=R.getAttributes();for(let j in tt)if(tt[j].location>=0){let mt=H[j];mt===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(mt=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(mt=E.instanceColor));let bt={};bt.attribute=mt,mt&&mt.data&&(bt.data=mt.data),D[j]=bt,W++}r.attributes=D,r.attributesNum=W,r.index=L}function y(){let E=r.newAttributes;for(let I=0,R=E.length;I<R;I++)E[I]=0}function g(E){m(E,0)}function m(E,I){let R=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;R[E]=1,L[E]===0&&(n.enableVertexAttribArray(E),L[E]=1),D[E]!==I&&(n.vertexAttribDivisor(E,I),D[E]=I)}function _(){let E=r.newAttributes,I=r.enabledAttributes;for(let R=0,L=I.length;R<L;R++)I[R]!==E[R]&&(n.disableVertexAttribArray(R),I[R]=0)}function M(E,I,R,L,D,H,W){W===!0?n.vertexAttribIPointer(E,I,R,D,H):n.vertexAttribPointer(E,I,R,L,D,H)}function v(E,I,R,L){y();let D=L.attributes,H=R.getAttributes(),W=I.defaultAttributeValues;for(let tt in H){let j=H[tt];if(j.location>=0){let st=D[tt];if(st===void 0&&(tt==="instanceMatrix"&&E.instanceMatrix&&(st=E.instanceMatrix),tt==="instanceColor"&&E.instanceColor&&(st=E.instanceColor)),st!==void 0){let mt=st.normalized,bt=st.itemSize,Rt=t.get(st);if(Rt===void 0)continue;let rt=Rt.buffer,_t=Rt.type,Ct=Rt.bytesPerElement,Dt=_t===n.INT||_t===n.UNSIGNED_INT||st.gpuType===nh;if(st.isInterleavedBufferAttribute){let vt=st.data,kt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,fe=st.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Ot=0;Ot<j.locationSize;Ot++)m(j.location+Ot,vt.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Ot=0;Ot<j.locationSize;Ot++)g(j.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let Ot=0;Ot<j.locationSize;Ot++)M(j.location+Ot,bt/j.locationSize,_t,mt,kt*Ct,(fe+bt/j.locationSize*Ot)*Ct,Dt)}else{if(st.isInstancedBufferAttribute){for(let vt=0;vt<j.locationSize;vt++)m(j.location+vt,st.meshPerAttribute);E.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let vt=0;vt<j.locationSize;vt++)g(j.location+vt);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let vt=0;vt<j.locationSize;vt++)M(j.location+vt,bt/j.locationSize,_t,mt,bt*Ct,bt/j.locationSize*vt*Ct,Dt)}}else if(W!==void 0){let mt=W[tt];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(j.location,mt);break;case 3:n.vertexAttrib3fv(j.location,mt);break;case 4:n.vertexAttrib4fv(j.location,mt);break;default:n.vertexAttrib1fv(j.location,mt)}}}}_()}function w(){A();for(let E in i){let I=i[E];for(let R in I){let L=I[R];for(let D in L){let H=L[D];for(let W in H)h(H[W].object),delete H[W];delete L[D]}}delete i[E]}}function b(E){if(i[E.id]===void 0)return;let I=i[E.id];for(let R in I){let L=I[R];for(let D in L){let H=L[D];for(let W in H)h(H[W].object),delete H[W];delete L[D]}}delete i[E.id]}function x(E){for(let I in i){let R=i[I];for(let L in R){let D=R[L];if(D[E.id]===void 0)continue;let H=D[E.id];for(let W in H)h(H[W].object),delete H[W];delete D[E.id]}}}function S(E){for(let I in i){let R=i[I],L=E.isInstancedMesh===!0?E.id:0,D=R[L];if(D!==void 0){for(let H in D){let W=D[H];for(let tt in W)h(W[tt].object),delete W[tt];delete D[H]}delete R[L],Object.keys(R).length===0&&delete i[I]}}}function A(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function yb(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _b(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Qn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ci&&x!==An&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:w,samples:b}}function vb(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Mn,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,M=_*4,v=m.clippingState||null;l.value=v,v=h(p,f,M,d);for(let w=0;w!==M;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=d+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=d;M!==y;++M,v+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var rx=256,Mb=3,Sb=20,Tx=256,Ax=16,bb=3,wb=new U,Tb=new Yt,Gh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=wb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Tb));let g=new Wa(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(rx,Bl(t))}_fromTexture(t,e){t.mapping===Ds||t.mapping===ar?this._setSize(t.image.length===0?rx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Hh(t,!1,!1),i=Math.log2(t)-Mb;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ab(),this._integrationMaterial=Eb());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ax);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-bb)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Tx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Cb());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Ab(){return Ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tx}u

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
	`)}function Eb(){return Ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ax}},`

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
	`)}function Cb(){return Ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sb}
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
	`)}function Rb(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Cl||d===Rl)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Gl(p.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Cl||d===Rl,y=d===Ds||d===ar;if(p||y){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Gh(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new Gh(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===Cl?f.mapping=Ds:d===Rl&&(f.mapping=ar),f}function l(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Pb(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ss("WebGLRenderer: "+i+" extension not supported."),s}}}function Ib(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function u(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=y!==null?y.count:g.count-1,M=g.count>=65535?tl:Qo,v=new M(Math.ceil(_/3)*6,1),w=v.array;if(y!==null){let x=y.array;m=y.version;for(let S=0,A=0;S<_;S+=3){let T=x[S+0],E=x[S+1],I=x[S+2];w[A++]=T,w[A++]=E,w[A++]=E,w[A++]=I,w[A++]=I,w[A++]=T}}else{m=g.version;for(let x=0,S=0;x<_;x+=3){let A=x+0,T=x+1,E=x+2;w[S++]=A,w[S++]=T,w[S++]=T,w[S++]=E,w[S++]=E,w[S++]=A}}v.version=m;let b=r.get(p);b&&t.remove(b),r.set(p,v)}function f(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Lb(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let y=0;for(let g=0;g<d;g++)y+=f[g];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Nb(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Db(n,t,e){let i=new WeakMap,s=new be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let A=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),y===!0&&(M=3);let v=o.attributes.position.count*M,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*w*4*u),x=new jo(b,v,w,u);x.type=An,x.needsUpdate=!0;let S=M*4;for(let T=0;T<u;T++){let E=g[T],I=m[T],R=_[T],L=v*w*4*T;for(let D=0;D<E.count;D++){let H=D*S;d===!0&&(s.fromBufferAttribute(E,D),b[L+H+0]=s.x,b[L+H+1]=s.y,b[L+H+2]=s.z,b[L+H+3]=0),p===!0&&(s.fromBufferAttribute(I,D),b[L+H+4]=s.x,b[L+H+5]=s.y,b[L+H+6]=s.z,b[L+H+7]=0),y===!0&&(s.fromBufferAttribute(R,D),b[L+H+8]=s.x,b[L+H+9]=s.y,b[L+H+10]=s.z,b[L+H+11]=R.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new pt(v,w)},i.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ub(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Fb={[ap]:"LINEAR_TONE_MAPPING",[op]:"REINHARD_TONE_MAPPING",[lp]:"CINEON_TONE_MAPPING",[cp]:"ACES_FILMIC_TONE_MAPPING",[hp]:"AGX_TONE_MAPPING",[fp]:"NEUTRAL_TONE_MAPPING",[up]:"CUSTOM_TONE_MAPPING"};function Ob(n,t,e,i,s,r){let a=new un(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ue;h.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new jt([0,2,0,0,2,0],2));let u=new ku({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ne(h,u),d=new Ls(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,_=null,M=[],v=!1,w=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<M.length;S++){let A=M[S];A.setSize&&A.setSize(b,x)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let x=a.width,S=a.height;M.length>0&&o===null&&(o=new un(x,S,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new un(x,S,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&M.some(T=>T.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Gi(x,S),r===!0&&(c.format=us,c.type=Vr)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let T=0;T<M.length;T++){let E=M[T];E.setSize&&E.setSize(x,S),A&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(b,x){if(g||b.toneMapping===cs&&M.length===0)return!1;if(_=x,x!==null){let S=x.width,A=x.height;(a.width!==S||a.height!==A)&&this.setSize(S,A)}return v===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=cs,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=m,g=!0;let x=performance.now(),S=(x-w)/1e3;w=x;let A=a,T=o;for(let E=0;E<M.length;E++){let I=M[E];I.enabled!==!1&&(I.render(b,T,A,S),I.needsSwap!==!1&&(A=T,T=T===o?l:o))}if(p!==b.outputColorSpace||y!==b.toneMapping){p=b.outputColorSpace,y=b.toneMapping,u.defines={},pe.getTransfer(p)===De&&(u.defines.SRGB_TRANSFER="");let E=Fb[y];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(_),b.render(f,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Ex=new ti,Cx=new Gi(1,1),Rx=new ol(1),Px=new jo,Ix=new Eu,Lx=new al,ax=[],ox=[],lx=new Float32Array(16),cx=new Float32Array(9),ux=new Float32Array(4);function Ka(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ax[s];if(r===void 0&&(r=new Float32Array(s),ax[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function bn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Xh(n,t){let e=ox[t];e===void 0&&(e=new Int32Array(t),ox[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Bb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function kb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;n.uniform2fv(this.addr,t),bn(e,t)}}function zb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;n.uniform3fv(this.addr,t),bn(e,t)}}function Vb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;n.uniform4fv(this.addr,t),bn(e,t)}}function Hb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,i))return;ux.set(i),n.uniformMatrix2fv(this.addr,!1,ux),bn(e,i)}}function Gb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,i))return;cx.set(i),n.uniformMatrix3fv(this.addr,!1,cx),bn(e,i)}}function Wb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,i))return;lx.set(i),n.uniformMatrix4fv(this.addr,!1,lx),bn(e,i)}}function Xb(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function qb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;n.uniform2iv(this.addr,t),bn(e,t)}}function Yb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;n.uniform3iv(this.addr,t),bn(e,t)}}function $b(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;n.uniform4iv(this.addr,t),bn(e,t)}}function Zb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Jb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;n.uniform2uiv(this.addr,t),bn(e,t)}}function Kb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;n.uniform3uiv(this.addr,t),bn(e,t)}}function jb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;n.uniform4uiv(this.addr,t),bn(e,t)}}function qh(n){return n.version===0&&(n.compareFunction=bp,n.needsUpdate=!0),n}function Qb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=qh(Cx):r=Ex,e.setTexture2D(t||r,s)}function tw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ix,s)}function ew(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=qh(Rx):r=Lx,e.setTextureCube(t||r,s)}function nw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Px,s)}function iw(n){switch(n){case 5126:return Bb;case 35664:return kb;case 35665:return zb;case 35666:return Vb;case 35674:return Hb;case 35675:return Gb;case 35676:return Wb;case 5124:case 35670:return Xb;case 35667:case 35671:return qb;case 35668:case 35672:return Yb;case 35669:case 35673:return $b;case 5125:return Zb;case 36294:return Jb;case 36295:return Kb;case 36296:return jb;case 35678:case 36198:case 36298:case 36306:case 35682:return Qb;case 35679:case 36299:case 36307:return tw;case 35680:case 36300:case 36308:case 36293:return ew;case 36289:case 36303:case 36311:case 36292:return nw}}function sw(n,t){n.uniform1fv(this.addr,t)}function rw(n,t){let e=Ka(t,this.size,2);n.uniform2fv(this.addr,e)}function aw(n,t){let e=Ka(t,this.size,3);n.uniform3fv(this.addr,e)}function ow(n,t){let e=Ka(t,this.size,4);n.uniform4fv(this.addr,e)}function lw(n,t){let e=Ka(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function cw(n,t){let e=Ka(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function uw(n,t){let e=Ka(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hw(n,t){n.uniform1iv(this.addr,t)}function fw(n,t){n.uniform2iv(this.addr,t)}function dw(n,t){n.uniform3iv(this.addr,t)}function pw(n,t){n.uniform4iv(this.addr,t)}function mw(n,t){n.uniform1uiv(this.addr,t)}function gw(n,t){n.uniform2uiv(this.addr,t)}function xw(n,t){n.uniform3uiv(this.addr,t)}function yw(n,t){n.uniform4uiv(this.addr,t)}function _w(n,t,e){let i=this.cache,s=t.length,r=Xh(e,s);Sn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=qh(Cx):a=Ex;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function vw(n,t,e){let i=this.cache,s=t.length,r=Xh(e,s);Sn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ix,r[a])}function Mw(n,t,e){let i=this.cache,s=t.length,r=Xh(e,s);Sn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=qh(Rx):a=Lx;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Sw(n,t,e){let i=this.cache,s=t.length,r=Xh(e,s);Sn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Px,r[a])}function bw(n){switch(n){case 5126:return sw;case 35664:return rw;case 35665:return aw;case 35666:return ow;case 35674:return lw;case 35675:return cw;case 35676:return uw;case 5124:case 35670:return hw;case 35667:case 35671:return fw;case 35668:case 35672:return dw;case 35669:case 35673:return pw;case 5125:return mw;case 36294:return gw;case 36295:return xw;case 36296:return yw;case 35678:case 36198:case 36298:case 36306:case 35682:return _w;case 35679:case 36299:case 36307:return vw;case 35680:case 36300:case 36308:case 36293:return Mw;case 36289:case 36303:case 36311:case 36292:return Sw}}var Hp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=iw(e.type)}},Gp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bw(e.type)}},Wp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},kp=/(\w+)(\])?(\[|\.)?/g;function hx(n,t){n.seq.push(t),n.map[t.id]=t}function ww(n,t,e){let i=n.name,s=i.length;for(kp.lastIndex=0;;){let r=kp.exec(i),a=kp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hx(e,c===void 0?new Hp(o,n,t):new Gp(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Wp(o),hx(e,u)),e=u}}}var $a=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ww(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function fx(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Tw=37297,Aw=0;function Ew(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var dx=new Qt;function Cw(n){pe._getMatrix(dx,pe.workingColorSpace,n);let t=`mat3( ${dx.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case Zo:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function px(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ew(n.getShaderSource(t),o)}else return r}function Rw(n,t){let e=Cw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Pw={[ap]:"Linear",[op]:"Reinhard",[lp]:"Cineon",[cp]:"ACESFilmic",[hp]:"AgX",[fp]:"Neutral",[up]:"Custom"};function Iw(n,t){let e=Pw[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zh=new U;function Lw(){pe.getLuminanceCoefficients(zh);let n=zh.x.toFixed(4),t=zh.y.toFixed(4),e=zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hl).join(`
`)}function Dw(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Uw(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Hl(n){return n!==""}function mx(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gx(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xp(n){return n.replace(Fw,Ow)}function Ow(n,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xp(e)}var Bw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xx(n){return n.replace(Bw,kw)}function kw(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yx(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var zw={[Br]:"SHADOWMAP_TYPE_PCF",[Xa]:"SHADOWMAP_TYPE_VSM"};function Vw(n){return zw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hw={[ar]:"ENVMAP_MODE_REFRACTION"};function Gw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Hw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ww={[th]:"ENVMAP_BLENDING_MULTIPLY",[N0]:"ENVMAP_BLENDING_MIX",[D0]:"ENVMAP_BLENDING_ADD"};function Xw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ww[n.combine]||"ENVMAP_BLENDING_NONE"}function qw(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Vw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Gw(e),u=Xw(e),f=Nw(e),d=Dw(r),p=s.createProgram(),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Hl).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Hl).join(`
`),g.length>0&&(g+=`
`)):(y=[yx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hl).join(`
`),g=[yx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cs?"#define TONE_MAPPING":"",e.toneMapping!==cs?oe.tonemapping_pars_fragment:"",e.toneMapping!==cs?Iw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Rw("linearToOutputTexel",e.outputColorSpace),Lw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hl).join(`
`)),a=Xp(a),a=mx(a,e),a=gx(a,e),o=Xp(o),o=mx(o,e),o=gx(o,e),a=xx(a),o=xx(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Tp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+y+a,M=m+g+o,v=fx(s,s.VERTEX_SHADER,_),w=fx(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(T){if(n.debug.checkShaderErrors){let E=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(v)||"",R=s.getShaderInfoLog(w)||"",L=E.trim(),D=I.trim(),H=R.trim(),W=!0,tt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,w);else{let j=px(s,v,"vertex"),st=px(s,w,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+j+`
`+st)}else L!==""?Xt("WebGLProgram: Program Info Log:",L):(D===""||H==="")&&(tt=!1);tt&&(T.diagnostics={runnable:W,programLog:L,vertexShader:{log:D,prefix:y},fragmentShader:{log:H,prefix:g}})}s.deleteShader(v),s.deleteShader(w),x=new $a(s,p),S=Uw(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,Tw)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Aw++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}var Yw=0,qp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Yp(t),e.set(t,i)),i}},Yp=class{constructor(t){this.id=Yw++,this.code=t,this.usedTimes=0}};function $w(n){return n===or||n===Ul||n===Fl}function Zw(n,t,e,i,s,r){let a=new Na,o=new qp,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,A,T,E,I){let R=T.fog,L=E.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=t.get(x.envMap||D,H),tt=f[x.type],j=i.precision;x.precision!==null&&(j=i.getMaxPrecision(x.precision),j!==x.precision&&Xt("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let st=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,mt=st!==void 0?st.length:0,bt=0;L.morphAttributes.position!==void 0&&(bt=1),L.morphAttributes.normal!==void 0&&(bt=2),L.morphAttributes.color!==void 0&&(bt=3);let Rt,rt,_t,Ct;if(tt){let O=ei[tt];Rt=O.vertexShader,rt=O.fragmentShader}else{Rt=x.vertexShader,rt=x.fragmentShader;let O=o.getVertexShaderStage(x),k=o.getFragmentShaderStage(x);o.update(x,O,k),_t=O.id,Ct=k.id}let Dt=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),kt=E.isInstancedMesh===!0,fe=E.isBatchedMesh===!0,Ot=!!x.map,ae=!!x.matcap,Me=!!W,te=Me&&W.isPMREMTexture===!0,Ce=!!x.aoMap,Re=!!x.lightMap,Je=!!x.bumpMap&&x.wireframe===!1,ye=!!x.normalMap,an=!!x.displacementMap,_e=!!x.emissiveMap,sn=!!x.metalnessMap,xn=!!x.roughnessMap,wn=x.anisotropy>0,V=x.clearcoat>0,on=x.diffuseRoughness>0,ze=x.dispersion>0,Se=x.retroreflectivity>0,yt=x.iridescence>0,Pe=x.sheen>0,zt=x.transmission>0,Bt=wn&&!!x.anisotropyMap,N=V&&!!x.clearcoatMap,C=V&&!!x.clearcoatNormalMap,J=V&&!!x.clearcoatRoughnessMap,dt=on&&!!x.diffuseRoughnessMap,B=yt&&!!x.iridescenceMap,$=yt&&!!x.iridescenceThicknessMap,q=Pe&&!!x.sheenColorMap,X=Pe&&!!x.sheenRoughnessMap,Y=!!x.specularMap,at=!!x.specularColorMap,ht=!!x.specularIntensityMap,F=zt&&!!x.transmissionMap,G=zt&&!!x.thicknessMap,K=!!x.gradientMap,ut=!!x.alphaMap,ft=x.alphaTest>0,gt=!!x.alphaHash,wt=!!x.extensions,ct=cs;x.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let $t=te?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,At={shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:Rt,fragmentShader:rt,defines:x.defines,customVertexShaderID:_t,customFragmentShaderID:Ct,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:fe,batchingColor:fe&&E._colorsTexture!==null,instancing:kt,instancingColor:kt&&E.instanceColor!==null,instancingMorph:kt&&E.morphTexture!==null,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:ae,envMap:Me,envMapMode:Me&&W.mapping,envMapPMREM:te,envMapMaxLod:te?$t.length-1:null,envMapSize:te?$t[0].width:null,aoMap:Ce,lightMap:Re,bumpMap:Je,normalMap:ye,displacementMap:an,emissiveMap:_e,normalMapObjectSpace:ye&&x.normalMapType===O0,normalMapTangentSpace:ye&&x.normalMapType===Ol,packedNormalMap:ye&&x.normalMapType===Ol&&$w(x.normalMap.format),metalnessMap:sn,roughnessMap:xn,anisotropy:wn,anisotropyMap:Bt,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:C,clearcoatRoughnessMap:J,diffuseRoughness:on,diffuseRoughnessMap:dt,dispersion:ze,retroreflection:Se,iridescence:yt,iridescenceMap:B,iridescenceThicknessMap:$,sheen:Pe,sheenColorMap:q,sheenRoughnessMap:X,specularMap:Y,specularColorMap:at,specularIntensityMap:ht,transmission:zt,transmissionMap:F,thicknessMap:G,gradientMap:K,opaque:x.transparent===!1&&x.blending===qa&&x.alphaToCoverage===!1,alphaMap:ut,alphaTest:ft,alphaHash:gt,combine:x.combine,mapUv:Ot&&d(x.map.channel),aoMapUv:Ce&&d(x.aoMap.channel),lightMapUv:Re&&d(x.lightMap.channel),bumpMapUv:Je&&d(x.bumpMap.channel),normalMapUv:ye&&d(x.normalMap.channel),displacementMapUv:an&&d(x.displacementMap.channel),emissiveMapUv:_e&&d(x.emissiveMap.channel),metalnessMapUv:sn&&d(x.metalnessMap.channel),roughnessMapUv:xn&&d(x.roughnessMap.channel),anisotropyMapUv:Bt&&d(x.anisotropyMap.channel),clearcoatMapUv:N&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:B&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:$&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:q&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:X&&d(x.sheenRoughnessMap.channel),specularMapUv:Y&&d(x.specularMap.channel),specularColorMapUv:at&&d(x.specularColorMap.channel),specularIntensityMapUv:ht&&d(x.specularIntensityMap.channel),transmissionMapUv:F&&d(x.transmissionMap.channel),thicknessMapUv:G&&d(x.thicknessMap.channel),alphaMapUv:ut&&d(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ye||wn),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!L.attributes.uv&&(Ot||ut),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:bt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(O=>O.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&pe.getTransfer(x.map.colorSpace)===De,decodeVideoTextureEmissive:_e&&x.emissiveMap.isVideoTexture===!0&&pe.getTransfer(x.emissiveMap.colorSpace)===De,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===He,flipSided:x.side===Cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:wt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&x.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)S.push(A),S.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let S=f[x.type],A;if(S){let T=ei[S];A=zl.clone(T.uniforms)}else A=x.uniforms;return A}function M(x,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new qw(n,S,x,s),c.push(A),h.set(S,A)),A}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:b}}function Jw(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Kw(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function _x(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vx(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,y,g,m){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:m},n[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=g,_.group=m),t++,_}function l(f,d,p,y,g,m,_){_.reversedDepth===!0&&(g=-g);let M=o(f,d,p,y,g,m);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(f,d,p,y,g,m){let _=o(f,d,p,y,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||Kw),i.length>1&&i.sort(d||_x),s.length>1&&s.sort(d||_x)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function jw(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new vx,n.set(i,[a])):s>=r.length?(a=new vx,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Qw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Yt};break;case"SpotLight":e={position:new U,direction:new U,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function tT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var eT=0;function nT(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function iT(n){let t=new Qw,e=tT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Lt,a=new Lt;function o(c){let h=0,u=0,f=0,d=0,p=0,y=0,g=0,m=0,_=0,M=0,v=0,w=0,b=0,x=0,S=0,A=0;c.sort(nT);for(let E=0,I=c.length;E<I;E++){let R=c[E],L=R.color,D=R.intensity,H=R.distance,W=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===or?W=R.shadow.map.texture:W=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=L.r*D,u+=L.g*D,f+=L.b*D;else if(R.isSunLight){let tt=t.get(R);if(tt.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,st=e.get(R);st.shadowIntensity=j.intensity,st.shadowBias=j.bias,st.shadowNormalBias=j.normalBias,st.shadowRadius=j.radius,st.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[p]=st,i.sunShadowMap[p]=W;let mt=j.getViewportCount();for(let bt=0;bt<mt;bt++)i.sunShadowMatrix[y+bt]=j.getMatrix(bt),i.sunShadowCascade[y+bt]=j._cascadeData[bt];y+=mt,p++}i.sun[d]=tt,d++}else if(R.isDirectionalLight){let tt=t.get(R);if(tt.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,st=e.get(R);st.shadowIntensity=j.intensity,st.shadowBias=j.bias,st.shadowNormalBias=j.normalBias,st.shadowRadius=j.radius,st.shadowMapSize=j.mapSize,i.directionalShadow[g]=st,i.directionalShadowMap[g]=W,i.directionalShadowMatrix[g]=R.shadow.matrix,w++}i.directional[g]=tt,g++}else if(R.isSpotLight){let tt=t.get(R);tt.position.setFromMatrixPosition(R.matrixWorld),tt.color.copy(L).multiplyScalar(D),tt.distance=H,tt.coneCos=Math.cos(R.angle),tt.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),tt.decay=R.decay,i.spot[_]=tt;let j=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,j.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[_]=j.matrix,R.castShadow){let st=e.get(R);st.shadowIntensity=j.intensity,st.shadowBias=j.bias,st.shadowNormalBias=j.normalBias,st.shadowRadius=j.radius,st.shadowMapSize=j.mapSize,i.spotShadow[_]=st,i.spotShadowMap[_]=W,x++}_++}else if(R.isRectAreaLight){let tt=t.get(R);tt.color.copy(L).multiplyScalar(D),tt.halfWidth.set(R.width*.5,0,0),tt.halfHeight.set(0,R.height*.5,0),i.rectArea[M]=tt,M++}else if(R.isPointLight){let tt=t.get(R);if(tt.color.copy(R.color).multiplyScalar(R.intensity),tt.distance=R.distance,tt.decay=R.decay,R.castShadow){let j=R.shadow,st=e.get(R);st.shadowIntensity=j.intensity,st.shadowBias=j.bias,st.shadowNormalBias=j.normalBias,st.shadowRadius=j.radius,st.shadowMapSize=j.mapSize,st.shadowCameraNear=j.camera.near,st.shadowCameraFar=j.camera.far,i.pointShadow[m]=st,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=R.shadow.matrix,b++}i.point[m]=tt,m++}else if(R.isHemisphereLight){let tt=t.get(R);tt.skyColor.copy(R.color).multiplyScalar(D),tt.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[v]=tt,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let T=i.hash;(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==_||T.rectAreaLength!==M||T.hemiLength!==v||T.numSunShadows!==p||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==x||T.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=g,i.spot.length=_,i.rectArea.length=M,i.point.length=m,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,T.sunLength=d,T.directionalLength=g,T.pointLength=m,T.spotLength=_,T.rectAreaLength=M,T.hemiLength=v,T.numSunShadows=p,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=x,T.numSpotMaps=S,i.version=eT++)}function l(c,h){let u=0,f=0,d=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let v=c[_];if(v.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(v.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let w=i.rectArea[y];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Mx(n){let t=new iT(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function sT(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Mx(n),t.set(s,[o])):r>=a.length?(o=new Mx(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var rT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aT=`uniform sampler2D shadow_pass;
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
}`,oT=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],lT=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Sx=new Lt,Vl=new U,zp=new U;function cT(n,t,e){let i=new Is,s=new pt,r=new pt,a=new be,o=new Ga,l=new zu,c={},h=e.maxTextureSize,u={[Wi]:Cn,[Cn]:Wi,[He]:He},f=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:rT,fragmentShader:aT}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ue;p.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ne(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Br;let m=this.type;this.render=function(b,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===p0&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Br);let A=n.getRenderTarget(),T=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Ns),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let R=m!==this.type;R&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(D=>D.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,D=b.length;L<D;L++){let H=b[L],W=H.shadow;if(W===void 0){Xt("WebGLShadowMap:",H,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let tt=W.getFrameExtents();s.multiply(tt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,W.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=j,W.map===null||R===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Xa){if(H.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new un(s.x,s.y,{format:or,type:Ti,minFilter:jn,magFilter:jn,generateMipmaps:!1}),W.map.texture.name=H.name+".shadowMap",W.map.depthTexture=new Gi(s.x,s.y,An),W.map.depthTexture.name=H.name+".shadowMapDepth",W.map.depthTexture.format=as,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ee,W.map.depthTexture.magFilter=Ee}else H.isPointLight?(W.map=new Gl(s.x),W.map.depthTexture=new ol(s.x,ui)):(W.map=new un(s.x,s.y),W.map.depthTexture=new Gi(s.x,s.y,ui)),W.map.depthTexture.name=H.name+".shadowMap",W.map.depthTexture.format=as,this.type===Br?(W.map.depthTexture.compareFunction=j?Sp:Mp,W.map.depthTexture.minFilter=jn,W.map.depthTexture.magFilter=jn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ee,W.map.depthTexture.magFilter=Ee);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let st=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();H.isPointLight!==!0&&W.updateMatrices(H,S);let mt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let bt=0;bt<st;bt++){let Rt=W.getCamera(bt);if(H.isPointLight){let rt=W.camera,_t=W.matrix,Ct=H.distance||rt.far;Ct!==rt.far&&(rt.far=Ct,rt.updateProjectionMatrix()),Vl.setFromMatrixPosition(H.matrixWorld),rt.position.copy(Vl),zp.copy(rt.position),zp.add(oT[bt]),rt.up.copy(lT[bt]),rt.lookAt(zp),rt.updateMatrixWorld(),_t.makeTranslation(-Vl.x,-Vl.y,-Vl.z),Sx.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Sx,rt.coordinateSystem,rt.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,bt),n.clear();else{bt===0&&(n.setRenderTarget(W.map),n.clear());let rt=W.getViewport(bt);a.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),I.viewport(a)}i=W.getFrustum(bt),v(x,S,Rt,H,mt,this.type)}W.isPointLightShadow!==!0&&this.type===Xa&&_(W,S),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(A,T,E)};function _(b,x){let S=t.update(y);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new un(s.x,s.y,{format:or,type:Ti}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,S,d,y,null)}function M(b,x,S,A){let T=null,E=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)T=E;else if(T=S.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=T.uuid,R=x.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let D=L[R];D===void 0&&(D=T.clone(),L[R]=D,x.addEventListener("dispose",w)),T=D}if(T.visible=x.visible,T.wireframe=x.wireframe,A===Xa?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:u[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=n.properties.get(T);I.light=S}return T}function v(b,x,S,A,T,E){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===Xa)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let L=t.update(b),D=b.material;if(Array.isArray(D)){let H=L.groups;for(let W=0,tt=H.length;W<tt;W++){let j=H[W],st=D[j.materialIndex];if(st&&st.visible){let mt=M(b,st,A,E);b.onBeforeShadow(n,b,x,S,L,mt,j),n.renderBufferDirect(S,null,L,mt,b,j),b.onAfterShadow(n,b,x,S,L,mt,j)}}}else if(D.visible){let H=M(b,D,A,E);b.onBeforeShadow(n,b,x,S,L,H,null),n.renderBufferDirect(S,null,L,H,b,null),b.onAfterShadow(n,b,x,S,L,H,null)}}let R=b.children;for(let L=0,D=R.length;L<D;L++)v(R[L],x,S,A,T,E)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let A=c[S],T=b.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function uT(n,t){function e(){let F=!1,G=new be,K=null,ut=new be(0,0,0,0);return{setMask:function(ft){K!==ft&&!F&&(n.colorMask(ft,ft,ft,ft),K=ft)},setLocked:function(ft){F=ft},setClear:function(ft,gt,wt,ct,$t){$t===!0&&(ft*=ct,gt*=ct,wt*=ct),G.set(ft,gt,wt,ct),ut.equals(G)===!1&&(n.clearColor(ft,gt,wt,ct),ut.copy(G))},reset:function(){F=!1,K=null,ut.set(-1,0,0,0)}}}function i(){let F=!1,G=!1,K=null,ut=null,ft=null;return{setReversed:function(gt){if(G!==gt){let wt=t.get("EXT_clip_control");gt?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),G=gt;let ct=ft;ft=null,this.setClear(ct)}},getReversed:function(){return G},setTest:function(gt){gt?vt(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(gt){K!==gt&&!F&&(n.depthMask(gt),K=gt)},setFunc:function(gt){if(G&&(gt=Y0[gt]),ut!==gt){switch(gt){case gu:n.depthFunc(n.NEVER);break;case xu:n.depthFunc(n.ALWAYS);break;case yu:n.depthFunc(n.LESS);break;case Ea:n.depthFunc(n.LEQUAL);break;case _u:n.depthFunc(n.EQUAL);break;case vu:n.depthFunc(n.GEQUAL);break;case Ca:n.depthFunc(n.GREATER);break;case Mu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=gt}},setLocked:function(gt){F=gt},setClear:function(gt){ft!==gt&&(ft=gt,G&&(gt=1-gt),n.clearDepth(gt))},reset:function(){F=!1,K=null,ut=null,ft=null,G=!1}}}function s(){let F=!1,G=null,K=null,ut=null,ft=null,gt=null,wt=null,ct=null,$t=null;return{setTest:function(At){F||(At?vt(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(At){G!==At&&!F&&(n.stencilMask(At),G=At)},setFunc:function(At,O,k){(K!==At||ut!==O||ft!==k)&&(n.stencilFunc(At,O,k),K=At,ut=O,ft=k)},setOp:function(At,O,k){(gt!==At||wt!==O||ct!==k)&&(n.stencilOp(At,O,k),gt=At,wt=O,ct=k)},setLocked:function(At){F=At},setClear:function(At){$t!==At&&(n.clearStencil(At),$t=At)},reset:function(){F=!1,G=null,K=null,ut=null,ft=null,gt=null,wt=null,ct=null,$t=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],y=null,g=!1,m=null,_=null,M=null,v=null,w=null,b=null,x=null,S=new Yt(0,0,0),A=0,T=!1,E=null,I=null,R=null,L=null,D=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,tt=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(j)[1]),W=tt>=1):j.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),W=tt>=2);let st=null,mt={},bt=n.getParameter(n.SCISSOR_BOX),Rt=n.getParameter(n.VIEWPORT),rt=new be().fromArray(bt),_t=new be().fromArray(Rt);function Ct(F,G,K,ut){let ft=new Uint8Array(4),gt=n.createTexture();n.bindTexture(F,gt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let wt=0;wt<K;wt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(G,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(G+wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return gt}let Dt={};Dt[n.TEXTURE_2D]=Ct(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=Ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[n.TEXTURE_2D_ARRAY]=Ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=Ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(n.DEPTH_TEST),a.setFunc(Ea),ye(!1),an(tp),vt(n.CULL_FACE),Re(Ns);function vt(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function kt(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function fe(F,G){return F===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===G&&f[n.READ_FRAMEBUFFER]===G?!1:(n.bindFramebuffer(n.FRAMEBUFFER,G),f[n.DRAW_FRAMEBUFFER]=G,f[n.READ_FRAMEBUFFER]=G,!0):f[F]===G?!1:(n.bindFramebuffer(F,G),f[F]=G,!0)}function Ot(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),f[F]||null}function ae(F,G){let K=p,ut=!1;if(F){K=d.get(G),K===void 0&&(K=[],d.set(G,K));let ft=F.textures;if(K.length!==ft.length||K[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,wt=ft.length;gt<wt;gt++)K[gt]=n.COLOR_ATTACHMENT0+gt;K.length=ft.length,ut=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ut=!0);ut&&n.drawBuffers(K)}function Me(F){return y!==F?(n.useProgram(F),y=F,!0):!1}let te={[kr]:n.FUNC_ADD,[g0]:n.FUNC_SUBTRACT,[x0]:n.FUNC_REVERSE_SUBTRACT};te[y0]=n.MIN,te[_0]=n.MAX;let Ce={[v0]:n.ZERO,[M0]:n.ONE,[S0]:n.SRC_COLOR,[sp]:n.SRC_ALPHA,[C0]:n.SRC_ALPHA_SATURATE,[A0]:n.DST_COLOR,[w0]:n.DST_ALPHA,[b0]:n.ONE_MINUS_SRC_COLOR,[rp]:n.ONE_MINUS_SRC_ALPHA,[E0]:n.ONE_MINUS_DST_COLOR,[T0]:n.ONE_MINUS_DST_ALPHA,[R0]:n.CONSTANT_COLOR,[P0]:n.ONE_MINUS_CONSTANT_COLOR,[I0]:n.CONSTANT_ALPHA,[L0]:n.ONE_MINUS_CONSTANT_ALPHA};function Re(F,G,K,ut,ft,gt,wt,ct,$t,At){if(F===Ns){g===!0&&(kt(n.BLEND),g=!1);return}if(g===!1&&(vt(n.BLEND),g=!0),F!==m0){if(F!==m||At!==T){if((_!==kr||w!==kr)&&(n.blendEquation(n.FUNC_ADD),_=kr,w=kr),At)switch(F){case qa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ep:n.blendFunc(n.ONE,n.ONE);break;case np:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ip:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qt("WebGLState: Invalid blending: ",F);break}else switch(F){case qa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ep:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case np:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ip:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",F);break}M=null,v=null,b=null,x=null,S.set(0,0,0),A=0,m=F,T=At}return}ft=ft||G,gt=gt||K,wt=wt||ut,(G!==_||ft!==w)&&(n.blendEquationSeparate(te[G],te[ft]),_=G,w=ft),(K!==M||ut!==v||gt!==b||wt!==x)&&(n.blendFuncSeparate(Ce[K],Ce[ut],Ce[gt],Ce[wt]),M=K,v=ut,b=gt,x=wt),(ct.equals(S)===!1||$t!==A)&&(n.blendColor(ct.r,ct.g,ct.b,$t),S.copy(ct),A=$t),m=F,T=!1}function Je(F,G){F.side===He?kt(n.CULL_FACE):vt(n.CULL_FACE);let K=F.side===Cn;G&&(K=!K),ye(K),F.blending===qa&&F.transparent===!1?Re(Ns):Re(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ut=F.stencilWrite;o.setTest(ut),ut&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),sn(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ye(F){E!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),E=F)}function an(F){F!==f0?(vt(n.CULL_FACE),F!==I&&(F===tp?n.cullFace(n.BACK):F===d0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),I=F}function _e(F){F!==R&&(W&&n.lineWidth(F),R=F)}function sn(F,G,K){F?(vt(n.POLYGON_OFFSET_FILL),(L!==G||D!==K)&&(L=G,D=K,a.getReversed()&&(G=-G,K=-K),n.polygonOffset(G,K))):kt(n.POLYGON_OFFSET_FILL)}function xn(F){F?vt(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function wn(F){F===void 0&&(F=n.TEXTURE0+H-1),st!==F&&(n.activeTexture(F),st=F)}function V(F,G,K){K===void 0&&(st===null?K=n.TEXTURE0+H-1:K=st);let ut=mt[K];ut===void 0&&(ut={type:void 0,texture:void 0},mt[K]=ut),(ut.type!==F||ut.texture!==G)&&(st!==K&&(n.activeTexture(K),st=K),n.bindTexture(F,G||Dt[F]),ut.type=F,ut.texture=G)}function on(){let F=mt[st];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ze(){try{n.compressedTexImage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function Se(){try{n.compressedTexImage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function yt(){try{n.texSubImage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function Pe(){try{n.texSubImage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function zt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function Bt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function N(){try{n.texStorage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function C(){try{n.texStorage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function J(){try{n.texImage2D(...arguments)}catch(F){qt("WebGLState:",F)}}function dt(){try{n.texImage3D(...arguments)}catch(F){qt("WebGLState:",F)}}function B(F){return u[F]!==void 0?u[F]:n.getParameter(F)}function $(F,G){u[F]!==G&&(n.pixelStorei(F,G),u[F]=G)}function q(F){rt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),rt.copy(F))}function X(F){_t.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),_t.copy(F))}function Y(F,G){let K=c.get(G);K===void 0&&(K=new WeakMap,c.set(G,K));let ut=K.get(F);ut===void 0&&(ut=n.getUniformBlockIndex(G,F.name),n.uniformBlockBinding(G,ut,ut),K.set(F,ut))}function at(F,G,K){let ft=c.get(G).get(F);l[ft]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,ft,K),l[ft]=K)}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},st=null,mt={},f={},l={},d=new WeakMap,p=[],y=null,g=!1,m=null,_=null,M=null,v=null,w=null,b=null,x=null,S=new Yt(0,0,0),A=0,T=!1,E=null,I=null,R=null,L=null,D=null,rt.set(0,0,n.canvas.width,n.canvas.height),_t.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:kt,bindFramebuffer:fe,getBoundFramebuffer:Ot,drawBuffers:ae,useProgram:Me,setBlending:Re,setMaterial:Je,setFlipSided:ye,setCullFace:an,setLineWidth:_e,setPolygonOffset:sn,setScissorTest:xn,activeTexture:wn,bindTexture:V,unbindTexture:on,compressedTexImage2D:ze,compressedTexImage3D:Se,texImage2D:J,texImage3D:dt,pixelStorei:$,getParameter:B,updateUBOMapping:Y,uniformBlockBinding:at,texStorage2D:N,texStorage3D:C,texSubImage2D:yt,texSubImage3D:Pe,compressedTexSubImage2D:zt,compressedTexSubImage3D:Bt,scissor:q,viewport:X,reset:ht}}function hT(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(N=>p.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,C){return g?new OffscreenCanvas(N,C):Jo("canvas")}function _(N,C,J){let dt=1,B=Bt(N);if((B.width>J||B.height>J)&&(dt=J/Math.max(B.width,B.height)),dt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let $=Math.floor(dt*B.width),q=Math.floor(dt*B.height);f===void 0&&(f=m($,q));let X=C?m($,q):f;return X.width=$,X.height=q,X.getContext("2d").drawImage(N,0,0,$,q),Xt("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+$+"x"+q+")."),X}else return"data"in N&&Xt("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),N;return N}function M(N){return N.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function v(N){n.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(N,C,J,dt,B,$=!1){if(N!==null){if(n[N]!==void 0)return n[N];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let q;dt&&(q=t.get("EXT_texture_norm16"),q||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=C;if(C===n.RED&&(J===n.FLOAT&&(X=n.R32F),J===n.HALF_FLOAT&&(X=n.R16F),J===n.UNSIGNED_BYTE&&(X=n.R8),J===n.UNSIGNED_SHORT&&q&&(X=q.R16_EXT),J===n.SHORT&&q&&(X=q.R16_SNORM_EXT)),C===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.R8UI),J===n.UNSIGNED_SHORT&&(X=n.R16UI),J===n.UNSIGNED_INT&&(X=n.R32UI),J===n.BYTE&&(X=n.R8I),J===n.SHORT&&(X=n.R16I),J===n.INT&&(X=n.R32I)),C===n.RG&&(J===n.FLOAT&&(X=n.RG32F),J===n.HALF_FLOAT&&(X=n.RG16F),J===n.UNSIGNED_BYTE&&(X=n.RG8),J===n.UNSIGNED_SHORT&&q&&(X=q.RG16_EXT),J===n.SHORT&&q&&(X=q.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.RG8UI),J===n.UNSIGNED_SHORT&&(X=n.RG16UI),J===n.UNSIGNED_INT&&(X=n.RG32UI),J===n.BYTE&&(X=n.RG8I),J===n.SHORT&&(X=n.RG16I),J===n.INT&&(X=n.RG32I)),C===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.RGB8UI),J===n.UNSIGNED_SHORT&&(X=n.RGB16UI),J===n.UNSIGNED_INT&&(X=n.RGB32UI),J===n.BYTE&&(X=n.RGB8I),J===n.SHORT&&(X=n.RGB16I),J===n.INT&&(X=n.RGB32I)),C===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),J===n.UNSIGNED_INT&&(X=n.RGBA32UI),J===n.BYTE&&(X=n.RGBA8I),J===n.SHORT&&(X=n.RGBA16I),J===n.INT&&(X=n.RGBA32I)),C===n.RGB&&(J===n.UNSIGNED_SHORT&&q&&(X=q.RGB16_EXT),J===n.SHORT&&q&&(X=q.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),C===n.RGBA){let Y=$?Zo:pe.getTransfer(B);J===n.FLOAT&&(X=n.RGBA32F),J===n.HALF_FLOAT&&(X=n.RGBA16F),J===n.UNSIGNED_BYTE&&(X=Y===De?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&q&&(X=q.RGBA16_EXT),J===n.SHORT&&q&&(X=q.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(N,C){let J;return N?C===null||C===ui||C===Vr?J=n.DEPTH24_STENCIL8:C===An?J=n.DEPTH32F_STENCIL8:C===Ya&&(J=n.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ui||C===Vr?J=n.DEPTH_COMPONENT24:C===An?J=n.DEPTH_COMPONENT32F:C===Ya&&(J=n.DEPTH_COMPONENT16),J}function S(N,C){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ee&&N.minFilter!==jn?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function A(N){let C=new WeakRef(N);i.get(N).__ref=C,p.add(C),y.register(N,C,C)}function T(N){let C=i.get(N).__ref;C!==void 0&&(p.delete(C),y.unregister(C))}function E(N){R(N.target)}function I(N){L(N.target)}function R(N){N.removeEventListener("dispose",E),T(N),H(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function L(N){N.removeEventListener("dispose",I),T(N),tt(N)}function D(){for(let N of p){let C=N.deref();C!==void 0&&(C.isRenderTarget===!0?L(C):R(C))}p.clear(),u.clear()}function H(N){let C=i.get(N);if(C.__webglInit===void 0)return;let J=N.source,dt=d.get(J);if(dt){let B=dt[C.__cacheKey];B.usedTimes--,B.usedTimes===0&&W(N),Object.keys(dt).length===0&&d.delete(J)}i.remove(N)}function W(N){let C=i.get(N);n.deleteTexture(C.__webglTexture);let J=N.source,dt=d.get(J);delete dt[C.__cacheKey],a.memory.textures--}function tt(N){let C=i.get(N);C.__depthDisposeCallback&&C.__depthDisposeCallback();let J=N.depthTexture;if(J&&J.renderTarget===N&&R(J),N.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(C.__webglFramebuffer[B]))for(let $=0;$<C.__webglFramebuffer[B].length;$++)n.deleteFramebuffer(C.__webglFramebuffer[B][$]);else n.deleteFramebuffer(C.__webglFramebuffer[B]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[B])}else{if(Array.isArray(C.__webglFramebuffer))for(let B=0;B<C.__webglFramebuffer.length;B++)n.deleteFramebuffer(C.__webglFramebuffer[B]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let B=0;B<C.__webglColorRenderbuffer.length;B++)C.__webglColorRenderbuffer[B]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[B]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let dt=N.textures;for(let B=0,$=dt.length;B<$;B++){let q=i.get(dt[B]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(dt[B])}i.remove(N)}let j=0;function st(){j=0}function mt(){return j}function bt(N){j=N}function Rt(){let N=j;return N>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,N}function rt(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.mipmapsAutoUpdate),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function _t(N,C){let J=i.get(N);if(N.isVideoTexture&&Pe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){let dt=N.image;if(dt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(J,N,C);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+C)}function Ct(N,C){let J=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){Re(J,N,C);return}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+C)}function Dt(N,C){let J=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){Re(J,N,C);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+C)}function vt(N,C){let J=i.get(N);if(N.version>0&&J.__version!==N.version){Je(J,N,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+C)}let kt={[Su]:n.REPEAT,[is]:n.CLAMP_TO_EDGE,[bu]:n.MIRRORED_REPEAT},fe={[Ee]:n.NEAREST,[eh]:n.NEAREST_MIPMAP_NEAREST,[pp]:n.NEAREST_MIPMAP_LINEAR,[jn]:n.LINEAR,[U0]:n.LINEAR_MIPMAP_NEAREST,[zr]:n.LINEAR_MIPMAP_LINEAR},Ot={[k0]:n.NEVER,[bp]:n.ALWAYS,[z0]:n.LESS,[Mp]:n.LEQUAL,[V0]:n.EQUAL,[Sp]:n.GEQUAL,[H0]:n.GREATER,[G0]:n.NOTEQUAL};function ae(N,C){let J=C.magFilter,dt=C.minFilter;if(C.type===An&&C.format!==as&&C.format!==us&&t.has("OES_texture_float_linear")===!1&&((J!==Ee||dt!==Ee&&dt!==eh)&&ss("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Ee,dt=dt!==Ee&&dt!==jn&&C.mipmaps.length>0?eh:Ee),n.texParameteri(N,n.TEXTURE_WRAP_S,kt[C.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,kt[C.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,kt[C.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,fe[J]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,fe[dt]),C.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Ot[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ee||C.minFilter!==pp&&C.minFilter!==zr||C.type===An&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Me(N,C){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",E),A(C));let dt=C.source,B=d.get(dt);B===void 0&&(B={},d.set(dt,B));let $=rt(C);if($!==N.__cacheKey){B[$]===void 0&&(B[$]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),B[$].usedTimes++;let q=B[N.__cacheKey];q!==void 0&&(B[N.__cacheKey].usedTimes--,q.usedTimes===0&&W(C)),N.__cacheKey=$,N.__webglTexture=B[$].texture}return J}function te(N,C,J){return Math.floor(Math.floor(N/J)/C)}function Ce(N,C,J,dt){let $=N.updateRanges;if($.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,J,dt,C.data);else{$.sort((ht,F)=>ht.start-F.start);let q=0;for(let ht=1;ht<$.length;ht++){let F=$[q],G=$[ht],K=F.start+F.count,ut=te(G.start,C.width,4),ft=te(F.start,C.width,4);G.start<=K+1&&ut===ft&&te(G.start+G.count-1,C.width,4)===ut?F.count=Math.max(F.count,G.start+G.count-F.start):(++q,$[q]=G)}$.length=q+1;let X=e.getParameter(n.UNPACK_ROW_LENGTH),Y=e.getParameter(n.UNPACK_SKIP_PIXELS),at=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let ht=0,F=$.length;ht<F;ht++){let G=$[ht],K=Math.floor(G.start/4),ut=Math.ceil(G.count/4),ft=K%C.width,gt=Math.floor(K/C.width),wt=ut,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(n.TEXTURE_2D,0,ft,gt,wt,ct,J,dt,C.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,X),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(n.UNPACK_SKIP_ROWS,at)}}function Re(N,C,J){let dt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(dt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(dt=n.TEXTURE_3D);let B=Me(N,C),$=C.source;e.bindTexture(dt,N.__webglTexture,n.TEXTURE0+J);let q=i.get($);if($.version!==q.__version||B===!0){if(e.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ct=pe.getPrimaries(pe.workingColorSpace),$t=C.colorSpace===Us?null:pe.getPrimaries(C.colorSpace),At=C.colorSpace===Us||ct===$t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let Y=_(C.image,!1,s.maxTextureSize);Y=zt(C,Y);let at=r.convert(C.format,C.colorSpace),ht=r.convert(C.type),F=b(C.internalFormat,at,ht,C.normalized,C.colorSpace,C.isVideoTexture);ae(dt,C);let G,K=C.mipmaps,ut=C.isVideoTexture!==!0,ft=q.__version===void 0||B===!0,gt=$.dataReady,wt=S(C,Y);if(C.isDepthTexture)F=x(C.format===us,C.type),ft&&(ut?e.texStorage2D(n.TEXTURE_2D,1,F,Y.width,Y.height):e.texImage2D(n.TEXTURE_2D,0,F,Y.width,Y.height,0,at,ht,null));else if(C.isDataTexture)if(K.length>0){ut&&ft&&e.texStorage2D(n.TEXTURE_2D,wt,F,K[0].width,K[0].height);for(let ct=0,$t=K.length;ct<$t;ct++)G=K[ct],ut?gt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,G.width,G.height,at,ht,G.data):e.texImage2D(n.TEXTURE_2D,ct,F,G.width,G.height,0,at,ht,G.data);C.generateMipmaps=!1}else ut?(ft&&e.texStorage2D(n.TEXTURE_2D,wt,F,Y.width,Y.height),gt&&Ce(C,Y,at,ht)):e.texImage2D(n.TEXTURE_2D,0,F,Y.width,Y.height,0,at,ht,Y.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ut&&ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,F,K[0].width,K[0].height,Y.depth);for(let ct=0,$t=K.length;ct<$t;ct++)if(G=K[ct],C.format!==Qn)if(at!==null)if(ut){if(gt)if(C.layerUpdates.size>0){let At=Np(G.width,G.height,C.format,C.type);for(let O of C.layerUpdates){let k=G.data.subarray(O*At/G.data.BYTES_PER_ELEMENT,(O+1)*At/G.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,O,G.width,G.height,1,at,k)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,G.width,G.height,Y.depth,at,G.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,F,G.width,G.height,Y.depth,0,G.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,G.width,G.height,Y.depth,at,ht,G.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,F,G.width,G.height,Y.depth,0,at,ht,G.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ut&&ft&&e.texStorage2D(n.TEXTURE_2D,wt,F,K[0].width,K[0].height);for(let ct=0,$t=K.length;ct<$t;ct++)G=K[ct],C.format!==Qn?at!==null?ut?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,G.width,G.height,at,G.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,F,G.width,G.height,0,G.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?gt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,G.width,G.height,at,ht,G.data):e.texImage2D(n.TEXTURE_2D,ct,F,G.width,G.height,0,at,ht,G.data)}else if(C.isDataArrayTexture)if(ut){if(ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,F,Y.width,Y.height,Y.depth),gt)if(C.layerUpdates.size>0){let ct=Np(Y.width,Y.height,C.format,C.type);for(let $t of C.layerUpdates){let At=Y.data.subarray($t*ct/Y.data.BYTES_PER_ELEMENT,($t+1)*ct/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$t,Y.width,Y.height,1,at,ht,At)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,at,ht,Y.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,F,Y.width,Y.height,Y.depth,0,at,ht,Y.data);else if(C.isData3DTexture)ut?(ft&&e.texStorage3D(n.TEXTURE_3D,wt,F,Y.width,Y.height,Y.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,at,ht,Y.data)):e.texImage3D(n.TEXTURE_3D,0,F,Y.width,Y.height,Y.depth,0,at,ht,Y.data);else if(C.isFramebufferTexture){if(ft)if(ut)e.texStorage2D(n.TEXTURE_2D,wt,F,Y.width,Y.height);else{let ct=Y.width,$t=Y.height;for(let At=0;At<wt;At++)e.texImage2D(n.TEXTURE_2D,At,F,ct,$t,0,at,ht,null),ct>>=1,$t>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ct=n.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==ct){ct.appendChild(Y),u.add(C),ct.onpaint=k=>{let nt=k.changedElements;for(let xt of u)nt.includes(xt.image)&&(xt.needsUpdate=!0)},ct.requestPaint();return}let $t;try{$t=ct.getElementImageDefaultSize(Y)}catch(k){if(k.name!=="InvalidStateError")throw k;ct.requestPaint();return}let At=Math.ceil($t.width),O=Math.ceil($t.height);if(At===0||O===0)return;(ft||N.__width!==At||N.__height!==O)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,At,O,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=At,N.__height=O),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Y,{width:At,height:O}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(K.length>0){if(ut&&ft){let ct=Bt(K[0]);e.texStorage2D(n.TEXTURE_2D,wt,F,ct.width,ct.height)}for(let ct=0,$t=K.length;ct<$t;ct++)G=K[ct],ut?gt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,at,ht,G):e.texImage2D(n.TEXTURE_2D,ct,F,at,ht,G);C.generateMipmaps=!1}else if(ut){if(ft){let ct=Bt(Y);e.texStorage2D(n.TEXTURE_2D,wt,F,ct.width,ct.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at,ht,Y)}else e.texImage2D(n.TEXTURE_2D,0,F,at,ht,Y);M(C)&&C.mipmapsAutoUpdate===!0&&v(dt),q.__version=$.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Je(N,C,J){if(C.image.length!==6)return;let dt=Me(N,C),B=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+J);let $=i.get(B);if(B.version!==$.__version||dt===!0){e.activeTexture(n.TEXTURE0+J);let q=pe.getPrimaries(pe.workingColorSpace),X=C.colorSpace===Us?null:pe.getPrimaries(C.colorSpace),Y=C.colorSpace===Us||q===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let at=C.isCompressedTexture||C.image[0].isCompressedTexture,ht=C.image[0]&&C.image[0].isDataTexture,F=[];for(let O=0;O<6;O++)!at&&!ht?F[O]=_(C.image[O],!0,s.maxCubemapSize):F[O]=ht?C.image[O].image:C.image[O],F[O]=zt(C,F[O]);let G=F[0],K=r.convert(C.format,C.colorSpace),ut=r.convert(C.type),ft=b(C.internalFormat,K,ut,C.normalized,C.colorSpace),gt=C.isVideoTexture!==!0,wt=$.__version===void 0||dt===!0,ct=B.dataReady,$t=S(C,G);ae(n.TEXTURE_CUBE_MAP,C);let At;if(C.isDepthTexture){if(ft=x(C.format===us,C.type),wt)if(gt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ft,G.width,G.height);else for(let O=0;O<6;O++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,ft,G.width,G.height,0,K,ut,null)}else if(at){gt&&wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,ft,G.width,G.height);for(let O=0;O<6;O++){At=F[O].mipmaps;for(let k=0;k<At.length;k++){let nt=At[k];C.format!==Qn?K!==null?gt?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,k,0,0,nt.width,nt.height,K,nt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,k,ft,nt.width,nt.height,0,nt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,k,0,0,nt.width,nt.height,K,ut,nt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,k,ft,nt.width,nt.height,0,K,ut,nt.data)}}}else{if(At=C.mipmaps,gt&&wt){At.length>0&&$t++;let O=Bt(F[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,ft,O.width,O.height)}for(let O=0;O<6;O++)if(ht){gt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,F[O].width,F[O].height,K,ut,F[O].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,ft,F[O].width,F[O].height,0,K,ut,F[O].data);for(let k=0;k<At.length;k++){let xt=At[k].image[O].image;gt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,k+1,0,0,xt.width,xt.height,K,ut,xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,k+1,ft,xt.width,xt.height,0,K,ut,xt.data)}}else{gt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,K,ut,F[O]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,ft,K,ut,F[O]);for(let k=0;k<At.length;k++){let nt=At[k];gt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,k+1,0,0,K,ut,nt.image[O]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,k+1,ft,K,ut,nt.image[O])}}}M(C)&&C.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),$.__version=B.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function ye(N,C,J,dt,B,$){let q=r.convert(J.format,J.colorSpace),X=r.convert(J.type),Y=b(J.internalFormat,q,X,J.normalized,J.colorSpace),at=i.get(C),ht=i.get(J);if(ht.__renderTarget=C,!at.__hasExternalTextures){let F=Math.max(1,C.width>>$),G=Math.max(1,C.height>>$);B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?e.texImage3D(B,$,Y,F,G,C.depth,0,q,X,null):e.texImage2D(B,$,Y,F,G,0,q,X,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),yt(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,B,ht.__webglTexture,0,Se(C)):(B===n.TEXTURE_2D||B>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,dt,B,ht.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function an(N,C,J){if(n.bindRenderbuffer(n.RENDERBUFFER,N),C.depthBuffer){let dt=C.depthTexture,B=dt&&dt.isDepthTexture?dt.type:null,$=x(C.stencilBuffer,B),q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;yt(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(C),$,C.width,C.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(C),$,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,$,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,N)}else{let dt=C.textures;for(let B=0;B<dt.length;B++){let $=dt[B],q=r.convert($.format,$.colorSpace),X=r.convert($.type),Y=b($.internalFormat,q,X,$.normalized,$.colorSpace);yt(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(C),Y,C.width,C.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(C),Y,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Y,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(N,C,J){let dt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let B=i.get(C.depthTexture);B.__renderTarget=C;let $=dt?C.depthTexture.image[0]:C.depthTexture.image;(!B.__webglTexture||$.width!==C.width||$.height!==C.height)&&($.width=C.width,$.height=C.height,C.depthTexture.needsUpdate=!0),dt?vt(C.depthTexture,0):_t(C.depthTexture,0);let q=B.__webglTexture,X=Se(C),Y=dt?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,at=C.depthTexture.format===us?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===as)yt(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,Y,q,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,at,Y,q,0);else if(C.depthTexture.format===us)yt(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,Y,q,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,at,Y,q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function sn(N){let C=i.get(N),J=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let dt=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),dt){let B=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,dt.removeEventListener("dispose",B)};dt.addEventListener("dispose",B),C.__depthDisposeCallback=B}C.__boundDepthTexture=dt}if(N.depthTexture&&!C.__autoAllocateDepthBuffer)if(J)for(let dt=0;dt<6;dt++)_e(C.__webglFramebuffer[dt],N,dt);else N.texture.mipmaps.length>0?_e(C.__webglFramebuffer[0],N,0):_e(C.__webglFramebuffer,N,0);else if(J){C.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[dt]),C.__webglDepthbuffer[dt]===void 0)C.__webglDepthbuffer[dt]=n.createRenderbuffer(),an(C.__webglDepthbuffer[dt],N,!1);else{let B=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=C.__webglDepthbuffer[dt];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,$)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),an(C.__webglDepthbuffer,N,!1);else{let B=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,$)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function xn(N,C,J){let dt=i.get(N);C!==void 0&&ye(dt.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&sn(N)}function wn(N){let C=N.texture,J=i.get(N),dt=i.get(C);N.addEventListener("dispose",I),A(N);let B=N.textures,$=N.isWebGLCubeRenderTarget===!0,q=B.length>1;if(q||(dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture()),dt.__version=C.version,a.memory.textures++),$){J.__webglFramebuffer=[];for(let X=0;X<6;X++)if(C.mipmaps.length>0){J.__webglFramebuffer[X]=[];for(let Y=0;Y<C.mipmaps.length;Y++)J.__webglFramebuffer[X][Y]=n.createFramebuffer()}else J.__webglFramebuffer[X]=n.createFramebuffer()}else{if(C.mipmaps.length>0){J.__webglFramebuffer=[];for(let X=0;X<C.mipmaps.length;X++)J.__webglFramebuffer[X]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(q)for(let X=0,Y=B.length;X<Y;X++){let at=i.get(B[X]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&yt(N)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let X=0;X<B.length;X++){let Y=B[X];J.__webglColorRenderbuffer[X]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[X]);let at=r.convert(Y.format,Y.colorSpace),ht=r.convert(Y.type),F=b(Y.internalFormat,at,ht,Y.normalized,Y.colorSpace,N.isXRRenderTarget===!0),G=Se(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,G,F,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,J.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),an(J.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,dt.__webglTexture),ae(n.TEXTURE_CUBE_MAP,C);for(let X=0;X<6;X++)if(C.mipmaps.length>0)for(let Y=0;Y<C.mipmaps.length;Y++)ye(J.__webglFramebuffer[X][Y],N,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,Y);else ye(J.__webglFramebuffer[X],N,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);M(C)?v(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(q){for(let X=0,Y=B.length;X<Y;X++){let at=B[X],ht=i.get(at),F=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(F=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(F,ht.__webglTexture),ae(F,at),ye(J.__webglFramebuffer,N,at,n.COLOR_ATTACHMENT0+X,F,0),M(at)&&v(F)}e.unbindTexture()}else{let X=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(X=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(X,dt.__webglTexture),ae(X,C),C.mipmaps.length>0)for(let Y=0;Y<C.mipmaps.length;Y++)ye(J.__webglFramebuffer[Y],N,C,n.COLOR_ATTACHMENT0,X,Y);else ye(J.__webglFramebuffer,N,C,n.COLOR_ATTACHMENT0,X,0);M(C)?v(X):C.mipmaps.length>0&&n.texParameteri(X,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&sn(N)}function V(N){let C=N.textures;for(let J=0,dt=C.length;J<dt;J++){let B=C[J];if(M(B)&&B.mipmapsAutoUpdate===!0){let $=w(N),q=i.get(B).__webglTexture;e.bindTexture($,q),v($),e.unbindTexture()}}}let on=[];function ze(N){if(N.samples>0){if(yt(N)===!1){let C=N.textures,J=N.width,dt=N.height,B=n.COLOR_BUFFER_BIT,$=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=i.get(N),X=C.length>1;if(X)for(let at=0;at<C.length;at++)e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let at=0;at<C.length;at++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(B|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(B|=n.STENCIL_BUFFER_BIT)),X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,q.__webglColorRenderbuffer[at]);let ht=i.get(C[at]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,J,dt,0,0,J,dt,B,n.NEAREST),l===!0&&(on.length=0,on.push(n.COLOR_ATTACHMENT0+at),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&on.push($),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,on))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let at=0;at<C.length;at++){e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,q.__webglColorRenderbuffer[at]);let ht=i.get(C[at]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let C=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Se(N){return Math.min(s.maxSamples,N.samples)}function yt(N){let C=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Pe(N){let C=a.render.frame;h.get(N)!==C&&(h.set(N,C),N.update())}function zt(N,C){let J=N.colorSpace,dt=N.format,B=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==$o&&J!==Us&&(pe.getTransfer(J)===De?(dt!==Qn||B!==ci)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",J)),C}function Bt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=st,this.getTextureUnits=mt,this.setTextureUnits=bt,this.setTexture2D=_t,this.setTexture2DArray=Ct,this.setTexture3D=Dt,this.setTextureCube=vt,this.rebindTextures=xn,this.setupRenderTarget=wn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=sn,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=yt,this.dispose=D}function fT(n,t){function e(i,s=Us){let r,a=pe.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===ih)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mp)return n.BYTE;if(i===gp)return n.SHORT;if(i===Ya)return n.UNSIGNED_SHORT;if(i===nh)return n.INT;if(i===ui)return n.UNSIGNED_INT;if(i===An)return n.FLOAT;if(i===Ti)return n.HALF_FLOAT;if(i===_p)return n.ALPHA;if(i===vp)return n.RGB;if(i===Qn)return n.RGBA;if(i===as)return n.DEPTH_COMPONENT;if(i===us)return n.DEPTH_STENCIL;if(i===rh)return n.RED;if(i===Pl)return n.RED_INTEGER;if(i===or)return n.RG;if(i===ah)return n.RG_INTEGER;if(i===oh)return n.RGBA_INTEGER;if(i===Il||i===Ll||i===Nl||i===Dl)if(a===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Il)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Il)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ll)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Nl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lh||i===ch||i===uh||i===hh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ch)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fh||i===dh||i===ph||i===mh||i===gh||i===Ul||i===xh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fh||i===dh)return a===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ph)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===mh)return r.COMPRESSED_R11_EAC;if(i===gh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ul)return r.COMPRESSED_RG11_EAC;if(i===xh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yh||i===_h||i===vh||i===Mh||i===Sh||i===bh||i===wh||i===Th||i===Ah||i===Eh||i===Ch||i===Rh||i===Ph||i===Ih)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_h)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Th)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ah)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ch)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ph)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ih)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lh||i===Nh||i===Dh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Lh)return a===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Uh||i===Fh||i===Fl||i===Oh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Uh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var dT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pT=`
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

}`,$p=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ll(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new dn({vertexShader:dT,fragmentShader:pT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new Ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zp=class extends os{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",g=new $p,m={},_=e.getContextAttributes(),M=null,v=null,w=[],b=[],x=new pt,S=null,A=null,T=new Jn;T.viewport=new be;let E=new Jn;E.viewport=new be;let I=[T,E],R=new ju,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let _t=w[rt];return _t===void 0&&(_t=new Da,w[rt]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(rt){let _t=w[rt];return _t===void 0&&(_t=new Da,w[rt]=_t),_t.getGripSpace()},this.getHand=function(rt){let _t=w[rt];return _t===void 0&&(_t=new Da,w[rt]=_t),_t.getHandSpace()};function H(rt){let _t=b.indexOf(rt.inputSource);if(_t===-1)return;let Ct=w[_t];Ct!==void 0&&(Ct.update(rt.inputSource,rt.frame,c||a),Ct.dispatchEvent({type:rt.type,data:rt.inputSource}))}function W(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",tt);for(let rt=0;rt<w.length;rt++){let _t=b[rt];_t!==null&&(b[rt]=null,w[rt].disconnect(_t))}L=null,D=null,g.reset();for(let rt in m)delete m[rt];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),A!==null){let rt=A.camera;rt.fov=A.fov,rt.zoom=A.zoom,rt.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){o=rt,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",W),s.addEventListener("inputsourceschange",tt),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Dt=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=_.stencil?us:as,Dt=_.stencil?Vr:ui);let kt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new un(f.textureWidth,f.textureHeight,{format:Qn,type:ci,depthTexture:new Gi(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ct={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new un(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt(rt){for(let _t=0;_t<rt.removed.length;_t++){let Ct=rt.removed[_t],Dt=b.indexOf(Ct);Dt>=0&&(b[Dt]=null,w[Dt].disconnect(Ct))}for(let _t=0;_t<rt.added.length;_t++){let Ct=rt.added[_t],Dt=b.indexOf(Ct);if(Dt===-1){for(let kt=0;kt<w.length;kt++)if(kt>=b.length){b.push(Ct),Dt=kt;break}else if(b[kt]===null){b[kt]=Ct,Dt=kt;break}if(Dt===-1)break}let vt=w[Dt];vt&&vt.connect(Ct)}}function j(rt,_t){_t===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(_t.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let _t=rt.near,Ct=rt.far;g.texture!==null&&(g.depthNear>0&&(_t=g.depthNear),g.depthFar>0&&(Ct=g.depthFar)),R.near=E.near=T.near=_t,R.far=E.far=T.far=Ct,(L!==R.near||D!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,D=R.far),R.layers.mask=rt.layers.mask|6,T.layers.mask=R.layers.mask&-5,E.layers.mask=R.layers.mask&-3;let Dt=rt.parent,vt=R.cameras;j(R,Dt);for(let kt=0;kt<vt.length;kt++)j(vt[kt],Dt);R.projectionMatrix.copy(T.projectionMatrix),R.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&rt.isPerspectiveCamera&&(A={camera:rt,fov:rt.fov,zoom:rt.zoom}),st(rt,R,Dt)};function st(rt,_t,Ct){Ct===null?rt.matrix.copy(_t.matrixWorld):(rt.matrix.copy(Ct.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(_t.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(_t.projectionMatrix),rt.projectionMatrixInverse.copy(_t.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=Ia*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(rt){l=rt,f!==null&&(f.fixedFoveation=rt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=rt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(rt){return m[rt]};let mt=null;function bt(rt,_t){if(h=_t.getViewerPose(c||a),p=_t,h!==null){let Ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Dt=!1;Ct.length!==R.cameras.length&&(R.cameras.length=0,Dt=!0);for(let Ot=0;Ot<Ct.length;Ot++){let ae=Ct[Ot],Me=null;if(d!==null)Me=d.getViewport(ae);else{let Ce=u.getViewSubImage(f,ae);Me=Ce.viewport,Ot===0&&(t.setRenderTargetTextures(v,Ce.colorTexture,Ce.depthStencilTexture),t.setRenderTarget(v))}let te=I[Ot];te===void 0&&(te=new Jn,te.layers.enable(Ot),te.viewport=new be,I[Ot]=te),te.matrix.fromArray(ae.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ae.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Me.x,Me.y,Me.width,Me.height),Ot===0&&(R.matrix.copy(te.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Dt===!0&&R.cameras.push(te)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Ot=u.getDepthInformation(Ct[0]);Ot&&Ot.isValid&&Ot.texture&&g.init(Ot,s.renderState)}if(vt&&vt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let Ot=0;Ot<Ct.length;Ot++){let ae=Ct[Ot].camera;if(ae){let Me=m[ae];Me||(Me=new ll,m[ae]=Me);let te=u.getCameraImage(ae);Me.sourceTexture=te}}}}for(let Ct=0;Ct<w.length;Ct++){let Dt=b[Ct],vt=w[Ct];Dt!==null&&vt!==void 0&&vt.update(Dt,_t,c||a)}mt&&mt(rt,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),p=null}let Rt=new bx;Rt.setAnimationLoop(bt),this.setAnimationLoop=function(rt){mt=rt},this.dispose=function(){}}},mT=new Lt,Nx=new Qt;Nx.set(-1,0,0,0,1,0,0,0,1);function gT(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Pp(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),M=_.envMap,v=_.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(mT.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Nx),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function xT(n,t,e,i){let s={},r={};function a(_,M){let v=M.program;i.uniformBlockBinding(_,v,s[_.id])}function o(_,M){let v=s[_.id];v===void 0&&(p(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",g));let w=M.program;i.updateUBOMapping(_,w);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=n.createBuffer(),v=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],v=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,x=v.length;b<x;b++){let S=v[b];if(Array.isArray(S))for(let A=0,T=S.length;A<T;A++)h(S[A],b,A,w);else h(S,b,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,M,v,w){if(f(_,M,v,w)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let A=0;A<x.length;A++){let T=x[A],E=y(T,!0);u(T,_.__data,S),S+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function u(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function f(_,M,v,w){let b=_.value,x=M+"_"+v;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let S=w[x],A=!1;for(let T=0;T<b.length;T++)d(b[T],S,T)===!0&&(A=!0);return A}return d(b,w,x)}function d(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let w=M[v];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let M=_.uniforms,v=0,w=16;for(let x=0,S=M.length;x<S;x++){let A=Array.isArray(M[x])?M[x]:[M[x]];for(let T=0,E=A.length;T<E;T++){let I=A[T],R=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(M[x])||Array.isArray(I.value),D=v;for(let W=0,tt=R.length;W<tt;W++){let j=R[W],st=y(j,L),mt=v%w,bt=mt%st.boundary,Rt=mt+bt;v+=bt,Rt!==0&&w-Rt<st.storage&&(v+=w-Rt),W===0&&(D=v),v+=st.storage}let H=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new H((v-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}let b=v%w;return b>0&&(v+=w-b),_.__size=v,_.__cache={},this}function y(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(_){let M=_.target;M.removeEventListener("dispose",g),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var yT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hs=null;function _T(){return hs===null&&(hs=new rs(yT,16,16,or,Ti),hs.name="DFG_LUT",hs.minFilter=jn,hs.magFilter=jn,hs.wrapS=is,hs.wrapT=is,hs.generateMipmaps=!1,hs.needsUpdate=!0),hs}var Wh=class{constructor(t={}){let{canvas:e=W0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ci}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=d,g=new Set([oh,ah,Pl]),m=new Set([ci,ui,Ya,Vr,ih,sh]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,x=[],S=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,I=null,R=null,L=null,D=null;this._outputColorSpace=Zn;let H=0,W=0,tt=null,j=-1,st=null,mt=new be,bt=new be,Rt=null,rt=new Yt(0),_t=0,Ct=e.width,Dt=e.height,vt=1,kt=null,fe=null,Ot=new be(0,0,Ct,Dt),ae=new be(0,0,Ct,Dt),Me=!1,te=new Is,Ce=new sl,Re=!1,Je=!1,ye=new Lt,an=new U,_e=new be,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xn=!1;function wn(){return tt===null?vt:1}let V=i;function on(P,z){return e.getContext(P,z)}let ze,Se,yt,Pe,zt,Bt,N,C,J,dt,B,$,q,X,Y,at,ht,F,G,K,ut,ft,gt;try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",O,!1),V===null){let z="webgl2";if(V=on(z,P),V===null)throw on(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}wt()}catch(P){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",O,!1),qt("WebGLRenderer: "+P.message),P}function wt(){ze=new Pb(V),ze.init(),ut=new fT(V,ze),Se=new _b(V,ze,t,ut),yt=new uT(V,ze),Se.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),R=V.createFramebuffer(),L=V.createFramebuffer(),D=V.createFramebuffer(),Pe=new Nb(V),zt=new Jw,Bt=new hT(V,ze,yt,zt,Se,ut,Pe),N=new Rb(T),C=new LM(V),ft=new xb(V,C),J=new Ib(V,C,Pe,ft),dt=new Ub(V,J,C,ft,Pe),F=new Db(V,Se,Bt),Y=new vb(zt),B=new Zw(T,N,ze,Se,ft,Y),$=new gT(T,zt),q=new jw,X=new sT(ze),ht=new gb(T,N,yt,dt,p,l),at=new cT(T,dt,Se),gt=new xT(V,Pe,Se,yt),G=new yb(V,ze,Pe),K=new Lb(V,ze,Pe),Pe.programs=B.programs,T.capabilities=Se,T.extensions=ze,T.properties=zt,T.renderLists=q,T.shadowMap=at,T.state=yt,T.info=Pe}y!==ci&&(A=new Ob(y,e.width,e.height,o,s,r));let ct=new Zp(T,V);this.xr=ct,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let P=ze.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ze.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(P){P===void 0||P===vt||(vt=P,this.setSize(Ct,Dt,!1))},this.getSize=function(P){return P.set(Ct,Dt)},this.setSize=function(P,z,et=!0){if(ct.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=P,Dt=z,e.width=Math.floor(P*vt),e.height=Math.floor(z*vt),et===!0&&(e.style.width=P+"px",e.style.height=z+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,P,z)},this.getDrawingBufferSize=function(P){return P.set(Ct*vt,Dt*vt).floor()},this.setDrawingBufferSize=function(P,z,et){Ct=P,Dt=z,vt=et,e.width=Math.floor(P*et),e.height=Math.floor(z*et),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,P,z)},this.setEffects=function(P){if(y===ci){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let z=0;z<P.length;z++)if(P[z].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(mt)},this.getViewport=function(P){return P.copy(Ot)},this.setViewport=function(P,z,et,Z){P.isVector4?Ot.set(P.x,P.y,P.z,P.w):Ot.set(P,z,et,Z),yt.viewport(mt.copy(Ot).multiplyScalar(wn()).round())},this.getScissor=function(P){return P.copy(ae)},this.setScissor=function(P,z,et,Z){P.isVector4?ae.set(P.x,P.y,P.z,P.w):ae.set(P,z,et,Z),yt.scissor(bt.copy(ae).multiplyScalar(wn()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(P){yt.setScissorTest(Me=P)},this.setOpaqueSort=function(P){kt=P},this.setTransparentSort=function(P){fe=P},this.getClearColor=function(P){return P.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(P=!0,z=!0,et=!0){let Z=0;if(P){let Q=!1;if(tt!==null){let Mt=tt.texture.format;Q=g.has(Mt)}if(Q){let Mt=tt.texture.type,It=m.has(Mt),St=ht.getClearColor(),Et=ht.getClearAlpha(),Gt=St.r,Zt=St.g,xe=St.b;It?(_[0]=Gt,_[1]=Zt,_[2]=xe,_[3]=Et,V.clearBufferuiv(V.COLOR,0,_)):(M[0]=Gt,M[1]=Zt,M[2]=xe,M[3]=Et,V.clearBufferiv(V.COLOR,0,M))}else Z|=V.COLOR_BUFFER_BIT}z&&(Z|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(Z|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&V.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),I=P},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",O,!1),A!==null&&A.dispose(),ht.dispose(),q.dispose(),X.dispose(),Bt.dispose(),zt.dispose(),N.dispose(),dt.dispose(),J.dispose(),ft.dispose(),gt.dispose(),B.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",se),ct.removeEventListener("sessionend",ge),ce.stop()};function $t(P){P.preventDefault(),Ko("WebGLRenderer: Context Lost."),E=!0}function At(){Ko("WebGLRenderer: Context Restored."),E=!1;let P=Pe.autoReset,z=at.enabled,et=at.autoUpdate,Z=at.needsUpdate,Q=at.type;wt(),Pe.autoReset=P,at.enabled=z,at.autoUpdate=et,at.needsUpdate=Z,at.type=Q}function O(P){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function k(P){let z=P.target;z.removeEventListener("dispose",k),nt(z)}function nt(P){xt(P),zt.remove(P)}function xt(P){let z=zt.get(P).programs;z!==void 0&&(z.forEach(function(et){B.releaseProgram(et)}),(P.isShaderMaterial||P.isNodeMaterial)&&B.releaseShaderCache(P))}this.renderBufferDirect=function(P,z,et,Z,Q,Mt){z===null&&(z=sn);let It=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,St=Ro(P,z,et,Z,Q);yt.setMaterial(Z,It);let Et=et.index,Gt=1;if(Z.wireframe===!0){if(Et=J.getWireframeAttribute(et),Et===void 0)return;Gt=2}let Zt=et.drawRange,xe=et.attributes.position,Ft=Zt.start*Gt,he=(Zt.start+Zt.count)*Gt;Mt!==null&&(Ft=Math.max(Ft,Mt.start*Gt),he=Math.min(he,(Mt.start+Mt.count)*Gt)),Et!==null?(Ft=Math.max(Ft,0),he=Math.min(he,Et.count)):xe!=null&&(Ft=Math.max(Ft,0),he=Math.min(he,xe.count));let cn=he-Ft;if(cn<0||cn===1/0)return;ft.setup(Q,Z,St,et,Et);let Ke,qe=G;if(Et!==null&&(Ke=C.get(Et),qe=K,qe.setIndex(Ke)),Q.isMesh)Z.wireframe===!0?(yt.setLineWidth(Z.wireframeLinewidth*wn()),qe.setMode(V.LINES)):qe.setMode(V.TRIANGLES);else if(Q.isLine){let Dn=Z.linewidth;Dn===void 0&&(Dn=1),yt.setLineWidth(Dn*wn()),Q.isLineSegments?qe.setMode(V.LINES):Q.isLineLoop?qe.setMode(V.LINE_LOOP):qe.setMode(V.LINE_STRIP)}else Q.isPoints?qe.setMode(V.POINTS):Q.isSprite&&qe.setMode(V.TRIANGLES);if(Q.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))qe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Dn=Q._multiDrawStarts,Nt=Q._multiDrawCounts,Yn=Q._multiDrawCount,Ie=Et?C.get(Et).bytesPerElement:1,Ar=zt.get(Z).currentProgram.getUniforms();for(let Un=0;Un<Yn;Un++)Ar.setValue(V,"_gl_DrawID",Un),qe.render(Dn[Un]/Ie,Nt[Un])}else if(Q.isInstancedMesh)qe.renderInstances(Ft,cn,Q.count);else if(et.isInstancedBufferGeometry){let Dn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Nt=Math.min(et.instanceCount,Dn);qe.renderInstances(Ft,cn,Nt)}else qe.render(Ft,cn)};function Ut(P,z,et,Z){I!==null&&P.isNodeMaterial&&I.setObject(Z,P),Re===!0&&Y.setState(P,et,!1),P.transparent===!0&&P.side===He&&P.forceSinglePass===!1?(P.side=Cn,P.needsUpdate=!0,mi(P,z,Z),P.side=Wi,P.needsUpdate=!0,mi(P,z,Z),P.side=He):mi(P,z,Z)}this.compile=function(P,z,et=null){et===null&&(et=P),I!==null&&I.renderStart(P,z,et),b=X.get(et),b.init(z),S.push(b),et.traverseVisible(function(Q){Q.isLight&&Q.layers.test(z.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),P!==et&&P.traverseVisible(function(Q){Q.isLight&&Q.layers.test(z.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),Je=this.localClippingEnabled,Re=Y.init(this.clippingPlanes,Je),Re===!0&&Y.setGlobalState(this.clippingPlanes,z),I!==null&&at.render(b.state.shadowsArray,et,z);let Z=new Set;return P.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Mt=Q.material;if(Mt)if(Array.isArray(Mt))for(let It=0;It<Mt.length;It++){let St=Mt[It];Ut(St,et,z,Q),Z.add(St)}else Ut(Mt,et,z,Q),Z.add(Mt)}),b=S.pop(),I!==null&&I.renderEnd(),Z},this.compileAsync=function(P,z,et=null){let Z=this.compile(P,z,et);return new Promise(Q=>{function Mt(){if(Z.forEach(function(It){let Et=zt.get(It).currentProgram;(Et===void 0||Et.isReady())&&Z.delete(It)}),Z.size===0){Q(P);return}setTimeout(Mt,10)}ze.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Kt=null;function Ht(P){Kt&&Kt(P)}function se(){ce.stop()}function ge(){ce.start()}let ce=new bx;ce.setAnimationLoop(Ht),typeof self<"u"&&ce.setContext(self),this.setAnimationLoop=function(P){Kt=P,ct.setAnimationLoop(P),P===null?ce.stop():ce.start()},ct.addEventListener("sessionstart",se),ct.addEventListener("sessionend",ge),this.render=function(P,z){if(z!==void 0&&z.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;I!==null&&I.renderStart(P,z);let et=ct.enabled===!0&&ct.isPresenting===!0,Z=A!==null&&(tt===null||et)&&A.begin(T,tt);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(z),z=ct.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,z,tt),b=X.get(P,S.length),b.init(z),b.state.textureUnits=Bt.getTextureUnits(),S.push(b),ye.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ce.setFromArrayCamera(z):te.setFromProjectionMatrix(ye,Ii,z.reversedDepth),Je=this.localClippingEnabled,Re=Y.init(this.clippingPlanes,Je),w=q.get(P,x.length),w.init(),x.push(w),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let It=T.xr.getDepthSensingMesh();It!==null&&ln(It,z,-1/0,T.sortObjects)}ln(P,z,0,T.sortObjects),w.finish(),I!==null&&I.updateLights(b.state.lightsArray),T.sortObjects===!0&&w.sort(kt,fe),xn=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,xn&&ht.addToRenderList(w,P),this.info.autoReset===!0&&this.info.reset(),Re===!0&&Y.beginShadows();let Q=b.state.shadowsArray;if(at.render(Q,P,z),Re===!0&&Y.endShadows(),(Z&&A.hasRenderPass())===!1){let It=w.opaque,St=w.transmissive;if(b.setupLights(),z.isArrayCamera){let Et=z.cameras;if(St.length>0)for(let Gt=0,Zt=Et.length;Gt<Zt;Gt++){let xe=Et[Gt];en(It,St,P,xe)}xn&&ht.render(P);for(let Gt=0,Zt=Et.length;Gt<Zt;Gt++){let xe=Et[Gt];Be(w,P,xe,xe.viewport)}}else St.length>0&&en(It,St,P,z),xn&&ht.render(P),Be(w,P,z)}tt!==null&&W===0&&(Bt.updateMultisampleRenderTarget(tt),Bt.updateRenderTargetMipmap(tt)),Z&&A.end(T),P.isScene===!0&&P.onAfterRender(T,P,z),ft.resetDefaultState(),j=-1,st=null,S.pop(),S.length>0?(b=S[S.length-1],Bt.setTextureUnits(b.state.textureUnits),Re===!0&&Y.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,I!==null&&I.renderEnd()};function ln(P,z,et,Z){if(P.visible===!1)return;if(P.layers.test(z.layers)){if(P.isGroup)et=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(z);else if(P.isLight)b.pushLight(P),P.castShadow&&b.pushShadow(P);else if(P.isSprite){let It=z.isArrayCamera?Ce:te;if(!P.frustumCulled||P.intersectsFrustum(It)){Z&&_e.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ye);let St=dt.update(P),Et=P.material;Et.visible&&w.push(P,St,Et,et,_e.z,null,z)}}else if(P.isMesh||P.isLine||P.isPoints){let It=z.isArrayCamera?Ce:te;if(!P.frustumCulled||P.intersectsFrustum(It)){let St=dt.update(P),Et=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),_e.copy(P.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),_e.copy(St.boundingSphere.center)),_e.applyMatrix4(P.matrixWorld).applyMatrix4(ye)),Array.isArray(Et)){let Gt=St.groups;for(let Zt=0,xe=Gt.length;Zt<xe;Zt++){let Ft=Gt[Zt],he=Et[Ft.materialIndex];he&&he.visible&&w.push(P,St,he,et,_e.z,Ft,z)}}else Et.visible&&w.push(P,St,Et,et,_e.z,null,z)}}}let Mt=P.children;for(let It=0,St=Mt.length;It<St;It++)ln(Mt[It],z,et,Z)}function Be(P,z,et,Z){let{opaque:Q,transmissive:Mt,transparent:It}=P;b.setupLightsView(et),Re===!0&&Y.setGlobalState(T.clippingPlanes,et),Z&&yt.viewport(mt.copy(Z)),Q.length>0&&fn(Q,z,et),Mt.length>0&&fn(Mt,z,et),It.length>0&&fn(It,z,et),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function en(P,z,et,Z){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0){let Ft=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Z.id]=new un(1,1,{generateMipmaps:!0,type:Ft?Ti:ci,minFilter:zr,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let Mt=b.state.transmissionRenderTarget[Z.id],It=Z.viewport||mt;Mt.setSize(It.z*T.transmissionResolutionScale,It.w*T.transmissionResolutionScale);let St=T.getRenderTarget(),Et=T.getActiveCubeFace(),Gt=T.getActiveMipmapLevel();T.setRenderTarget(Mt),T.getClearColor(rt),_t=T.getClearAlpha(),_t<1&&T.setClearColor(16777215,.5),T.clear(),xn&&ht.render(et);let Zt=T.toneMapping;T.toneMapping=cs;let xe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),Re===!0&&Y.setGlobalState(T.clippingPlanes,Z),fn(P,et,Z),Bt.updateMultisampleRenderTarget(Mt),Bt.updateRenderTargetMipmap(Mt),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let he=0,cn=z.length;he<cn;he++){let Ke=z[he],{object:qe,geometry:Dn,material:Nt,group:Yn}=Ke;if(Nt.side===He&&qe.layers.test(Z.layers)){let Ie=Nt.side;Nt.side=Cn,Nt.needsUpdate=!0,de(qe,et,Z,Dn,Nt,Yn),Nt.side=Ie,Nt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Bt.updateMultisampleRenderTarget(Mt),Bt.updateRenderTargetMipmap(Mt))}T.setRenderTarget(St,Et,Gt),T.setClearColor(rt,_t),xe!==void 0&&(Z.viewport=xe),T.toneMapping=Zt}function fn(P,z,et){let Z=z.isScene===!0?z.overrideMaterial:null;for(let Q=0,Mt=P.length;Q<Mt;Q++){let It=P[Q],{object:St,geometry:Et,group:Gt}=It,Zt=It.material;Zt.allowOverride===!0&&Z!==null&&(Zt=Z),St.layers.test(et.layers)&&de(St,z,et,Et,Zt,Gt)}}function de(P,z,et,Z,Q,Mt){I!==null&&Q.isNodeMaterial&&I.setObject(P,Q),P.onBeforeRender(T,z,et,Z,Q,Mt),P.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Q.onBeforeRender(T,z,et,Z,P,Mt),Q.transparent===!0&&Q.side===He&&Q.forceSinglePass===!1?(Q.side=Cn,Q.needsUpdate=!0,T.renderBufferDirect(et,z,Z,Q,P,Mt),Q.side=Wi,Q.needsUpdate=!0,T.renderBufferDirect(et,z,Z,Q,P,Mt),Q.side=He):T.renderBufferDirect(et,z,Z,Q,P,Mt),P.onAfterRender(T,z,et,Z,Q,Mt)}function pi(P){let z=0;for(let et of P)et.texture!==null&&z++;return z}function mi(P,z,et){z.isScene!==!0&&(z=sn);let Z=zt.get(P),Q=b.state.lights,Mt=b.state.shadowsArray,It=Q.state.version,St=B.getParameters(P,Q.state,Mt,z,et,b.state.lightProbeGridArray),Et=B.getProgramCacheKey(St),Gt=Z.programs;Z.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?z.environment:null,Z.fog=z.fog;let Zt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;Z.envMap=N.get(P.envMap||Z.environment,Zt),Z.envMapRotation=Z.environment!==null&&P.envMap===null?z.environmentRotation:P.envMapRotation,Gt===void 0&&(P.addEventListener("dispose",k),Gt=new Map,Z.programs=Gt,Z.programVariants=new Map);let xe=Gt.get(Et);if(xe!==void 0){if(Z.currentProgram===xe&&Z.lightsStateVersion===It)return qs(P,St),xe}else St.uniforms=B.getUniforms(P),I!==null&&P.isNodeMaterial&&I.build(P,et,St),P.onBeforeCompile(St,T),xe=B.acquireProgram(St,Et),Gt.set(Et,xe),Z.uniforms=St.uniforms;let Ft=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ft.clippingPlanes=Y.uniform),qs(P,St),Z.needsLights=qn(P),Z.lightsStateVersion=It,Z.needsLights&&(Ft.ambientLightColor.value=Q.state.ambient,Ft.sunLights.value=Q.state.sun,Ft.sunLightShadows.value=Q.state.sunShadow,Ft.directionalLights.value=Q.state.directional,Ft.directionalLightShadows.value=Q.state.directionalShadow,Ft.spotLights.value=Q.state.spot,Ft.spotLightShadows.value=Q.state.spotShadow,Ft.rectAreaLights.value=Q.state.rectArea,Ft.ltc_1.value=Q.state.rectAreaLTC1,Ft.ltc_2.value=Q.state.rectAreaLTC2,Ft.pointLights.value=Q.state.point,Ft.pointLightShadows.value=Q.state.pointShadow,Ft.hemisphereLights.value=Q.state.hemi,Ft.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ft.sunShadowCascade.value=Q.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Q.state.spotLightMatrix,Ft.spotLightMap.value=Q.state.spotLightMap,Ft.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=pi(b.state.lightProbeGridArray),Z.currentProgram=xe,Z.uniformsList=null,xe}function gi(P,z,et,Z,Q){let Mt=zt.get(P),It=Mt.currentProgram.id+","+Z+","+Q,St=Mt.programVariants.get(It);return St===void 0?(St=mi(P,z,et),Mt.programVariants.set(It,St)):(Mt.currentProgram=St,Mt.uniformsList=null,Mt.outputColorSpace=Z,Mt.toneMapping=Q),St}function Ss(P){if(P.uniformsList===null){let z=P.currentProgram.getUniforms();P.uniformsList=$a.seqWithValue(z.seq,P.uniforms)}return P.uniformsList}function qs(P,z){let et=zt.get(P);et.outputColorSpace=z.outputColorSpace,et.batching=z.batching,et.batchingColor=z.batchingColor,et.instancing=z.instancing,et.instancingColor=z.instancingColor,et.instancingMorph=z.instancingMorph,et.skinning=z.skinning,et.morphTargets=z.morphTargets,et.morphNormals=z.morphNormals,et.morphColors=z.morphColors,et.morphTargetsCount=z.morphTargetsCount,et.numClippingPlanes=z.numClippingPlanes,et.numIntersection=z.numClipIntersection,et.vertexAlphas=z.vertexAlphas,et.vertexTangents=z.vertexTangents,et.toneMapping=z.toneMapping}function Ro(P,z,et,Z,Q){z.isScene!==!0&&(z=sn),Bt.resetTextureUnits();let Mt=z.fog,It=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?z.environment:null,St=tt===null?T.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:pe.workingColorSpace,Et=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Gt=N.get(Z.envMap||It,Et),Zt=Z.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,xe=!!et.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ft=!!et.morphAttributes.position,he=!!et.morphAttributes.normal,cn=!!et.morphAttributes.color,Ke=cs;Z.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ke=T.toneMapping);let qe=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Dn=qe!==void 0?qe.length:0,Nt=zt.get(Z),Yn=b.state.lights;if(Re===!0&&(Je===!0||P!==st)){let je=P===st&&Z.id===j;Y.setState(Z,P,je)}let Ie=!1,Ar=!1;Z.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Yn.state.version||Q.isBatchedMesh&&Nt.batching===!1||!Q.isBatchedMesh&&Nt.batching===!0||Q.isBatchedMesh&&Nt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Nt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Nt.instancing===!1||!Q.isInstancedMesh&&Nt.instancing===!0||Q.isSkinnedMesh&&Nt.skinning===!1||!Q.isSkinnedMesh&&Nt.skinning===!0||Q.isInstancedMesh&&Nt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Nt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Nt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Nt.instancingMorph===!1&&Q.morphTexture!==null||Nt.envMap!==Gt||Z.fog===!0&&Nt.fog!==Mt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Y.numPlanes||Nt.numIntersection!==Y.numIntersection)||Nt.vertexAlphas!==Zt||Nt.vertexTangents!==xe||Nt.morphTargets!==Ft||Nt.morphNormals!==he||Nt.morphColors!==cn||Nt.morphTargetsCount!==Dn||Nt.numLightProbeGrids!==pi(b.state.lightProbeGridArray)?Ie=!0:(Nt.outputColorSpace!==St||Nt.toneMapping!==Ke)&&(Ar=!0):(Ie=!0,Nt.__version=Z.version);let Un=Nt.currentProgram;(Ie===!0||Ar===!0)&&(Un=Ar===!0?gi(Z,z,Q,St,Ke):mi(Z,z,Q),I&&Z.isNodeMaterial&&I.onUpdateProgram(Z,Un,Nt));let Ec=!1,Ys=!1,Er=!1,Ae=Un.getUniforms(),Tn=Nt.uniforms;if(yt.useProgram(Un.program)&&(Ec=!0,Ys=!0,Er=!0),Z.id!==j&&(j=Z.id,Ys=!0),Ec||st!==P){yt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ae.setValue(V,"projectionMatrix",P.projectionMatrix),Ae.setValue(V,"viewMatrix",P.matrixWorldInverse);let vn=Ae.map.cameraPosition;vn!==void 0&&vn.setValue(V,an.setFromMatrixPosition(P.matrixWorld)),Se.logarithmicDepthBuffer&&Ae.setValue(V,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ae.setValue(V,"isOrthographic",P.isOrthographicCamera===!0),st!==P&&(st=P,Ys=!0,Er=!0)}if(Nt.needsLights&&(Yn.state.sunShadowMap.length>0&&Ae.setValue(V,"sunShadowMap",Yn.state.sunShadowMap,Bt),Yn.state.directionalShadowMap.length>0&&Ae.setValue(V,"directionalShadowMap",Yn.state.directionalShadowMap,Bt),Yn.state.spotShadowMap.length>0&&Ae.setValue(V,"spotShadowMap",Yn.state.spotShadowMap,Bt),Yn.state.pointShadowMap.length>0&&Ae.setValue(V,"pointShadowMap",Yn.state.pointShadowMap,Bt)),Q.isSkinnedMesh){Ae.setOptional(V,Q,"bindMatrix"),Ae.setOptional(V,Q,"bindMatrixInverse");let je=Q.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Ae.setValue(V,"boneTexture",je.boneTexture,Bt))}Q.isBatchedMesh&&(Ae.setOptional(V,Q,"batchingTexture"),Ae.setValue(V,"batchingTexture",Q._matricesTexture,Bt),Ae.setOptional(V,Q,"batchingIdTexture"),Ae.setValue(V,"batchingIdTexture",Q._indirectTexture,Bt),Ae.setOptional(V,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ae.setValue(V,"batchingColorTexture",Q._colorsTexture,Bt));let Bi=et.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&F.update(Q,et,Un),(Ys||Nt.receiveShadow!==Q.receiveShadow)&&(Nt.receiveShadow=Q.receiveShadow,Ae.setValue(V,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&z.environment!==null&&(Tn.envMapIntensity.value=z.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=_T()),Ys){if(Ae.setValue(V,"toneMappingExposure",T.toneMappingExposure),Nt.needsLights&&wr(Tn,Er),Mt&&Z.fog===!0&&$.refreshFogUniforms(Tn,Mt),$.refreshMaterialUniforms(Tn,Z,vt,Dt,b.state.transmissionRenderTarget[P.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let je=v,vn=0;for(let ji of b.state.lightProbeGridArray)ji.texture!==null&&(je.textures[vn]=ji.texture,je.min[vn]=ji.boundingBox.min,je.max[vn]=ji.boundingBox.max,je.resolution[vn]=ji.resolution,je.intensity[vn]=ji.intensity,vn++);for(let ji in je)je[ji].length=vn;Tn.probesSH.value=je.textures,Tn.probesMin.value=je.min,Tn.probesMax.value=je.max,Tn.probesResolution.value=je.resolution,Tn.probesIntensity.value=je.intensity}$a.upload(V,Ss(Nt),Tn,Bt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&($a.upload(V,Ss(Nt),Tn,Bt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ae.setValue(V,"center",Q.center),Ae.setValue(V,"modelViewMatrix",Q.modelViewMatrix),Ae.setValue(V,"normalMatrix",Q.normalMatrix),Ae.setValue(V,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){let je=Z.uniformsGroups;for(let vn=0,ji=je.length;vn<ji;vn++){let cg=je[vn];gt.update(cg,Un),gt.bind(cg,Un)}}return Un}function wr(P,z){P.ambientLightColor.needsUpdate=z,P.sunLights.needsUpdate=z,P.sunLightShadows.needsUpdate=z,P.directionalLights.needsUpdate=z,P.directionalLightShadows.needsUpdate=z,P.pointLights.needsUpdate=z,P.pointLightShadows.needsUpdate=z,P.spotLights.needsUpdate=z,P.spotLightShadows.needsUpdate=z,P.rectAreaLights.needsUpdate=z,P.hemisphereLights.needsUpdate=z}function qn(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(P,z,et){let Z=zt.get(P);Z.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),zt.get(P.texture).__webglTexture=z,zt.get(P.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:et,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,z){let et=zt.get(P);et.__webglFramebuffer=z,et.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(P,z=0,et=0){tt=P,H=z,W=et;let Z=null,Q=!1,Mt=!1;if(P){let St=zt.get(P);if(St.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(V.FRAMEBUFFER,St.__webglFramebuffer),mt.copy(P.viewport),bt.copy(P.scissor),Rt=P.scissorTest,yt.viewport(mt),yt.scissor(bt),yt.setScissorTest(Rt),j=-1;return}else if(St.__webglFramebuffer===void 0)Bt.setupRenderTarget(P);else if(St.__hasExternalTextures)Bt.rebindTextures(P,zt.get(P.texture).__webglTexture,zt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Zt=P.depthTexture;if(St.__boundDepthTexture!==Zt){if(Zt!==null&&zt.has(Zt)&&(P.width!==Zt.image.width||P.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(P)}}let Et=P.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(Mt=!0);let Gt=zt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Gt[z])?Z=Gt[z][et]:Z=Gt[z],Q=!0):P.samples>0&&Bt.useMultisampledRTT(P)===!1?Z=zt.get(P).__webglMultisampledFramebuffer:Array.isArray(Gt)?Z=Gt[et]:Z=Gt,mt.copy(P.viewport),bt.copy(P.scissor),Rt=P.scissorTest}else mt.copy(Ot).multiplyScalar(vt).round(),bt.copy(ae).multiplyScalar(vt).round(),Rt=Me;if(et!==0&&(Z=R),yt.bindFramebuffer(V.FRAMEBUFFER,Z)&&yt.drawBuffers(P,Z),yt.viewport(mt),yt.scissor(bt),yt.setScissorTest(Rt),Q){let St=zt.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,St.__webglTexture,et)}else if(Mt){let St=z;for(let Et=0;Et<P.textures.length;Et++){let Gt=zt.get(P.textures[Et]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Et,Gt.__webglTexture,et,St)}}else if(P!==null&&et!==0){let St=zt.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,St.__webglTexture,et)}j=-1};function Tr(P){let z=zt.get(P);return(z.__readFormat!==P.format||z.__readType!==P.type)&&(z.__readFormat=P.format,z.__readType=P.type,z.__formatReadable=Se.textureFormatReadable(P.format),z.__typeReadable=Se.textureTypeReadable(P.type)),z}this.readRenderTargetPixels=function(P,z,et,Z,Q,Mt,It,St=0){if(!(P&&P.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=zt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&It!==void 0&&(Et=Et[It]),Array.isArray(Et)&&(Et=Et[0]),Et){let Gt=yt.getBoundFramebuffer(V.READ_FRAMEBUFFER);yt.bindFramebuffer(V.READ_FRAMEBUFFER,Et);try{let Zt=P.textures[St],xe=Zt.format,Ft=Zt.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+St);let he=Tr(Zt);if(he.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=P.width-Z&&et>=0&&et<=P.height-Q&&V.readPixels(z,et,Z,Q,ut.convert(xe),ut.convert(Ft),Mt)}finally{yt.bindFramebuffer(V.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(P,z,et,Z,Q,Mt,It,St=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=zt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&It!==void 0&&(Et=Et[It]),Array.isArray(Et)&&(Et=Et[0]),Et)if(z>=0&&z<=P.width-Z&&et>=0&&et<=P.height-Q){let Gt=yt.getBoundFramebuffer(V.READ_FRAMEBUFFER);yt.bindFramebuffer(V.READ_FRAMEBUFFER,Et);let Zt=P.textures[St],xe=Zt.format,Ft=Zt.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+St);let he=Tr(Zt);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,cn),V.bufferData(V.PIXEL_PACK_BUFFER,Mt.byteLength,V.STREAM_READ),V.readPixels(z,et,Z,Q,ut.convert(xe),ut.convert(Ft),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(V.READ_FRAMEBUFFER,Gt);let Ke=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await q0(V,Ke,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,cn),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Mt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(cn),V.deleteSync(Ke),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,z=null,et=0){let Z=Math.pow(2,-et),Q=Math.floor(P.image.width*Z),Mt=Math.floor(P.image.height*Z),It=z!==null?z.x:0,St=z!==null?z.y:0;Bt.setTexture2D(P,0),yt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,et,0,0,It,St,Q,Mt),yt.unbindTexture()},this.copyTextureToTexture=function(P,z,et=null,Z=null,Q=0,Mt=0){let It,St,Et,Gt,Zt,xe,Ft,he,cn,Ke=P.isCompressedTexture?P.mipmaps[Mt]:P.image;if(et!==null)It=et.max.x-et.min.x,St=et.max.y-et.min.y,Et=et.isBox3?et.max.z-et.min.z:1,Gt=et.min.x,Zt=et.min.y,xe=et.isBox3?et.min.z:0;else{let Ae=Math.pow(2,-Q);It=Math.floor(P.width*Ae),St=Math.floor(P.height*Ae),P.isDataArrayTexture?Et=Ke.depth:P.isData3DTexture?Et=Math.floor(Ke.depth*Ae):Et=1,Gt=0,Zt=0,xe=0}Z!==null?(Ft=Z.x,he=Z.y,cn=Z.z):(Ft=0,he=0,cn=0);let qe=ut.convert(z.format),Dn=ut.convert(z.type),Nt;z.isData3DTexture?(Bt.setTexture3D(z,0),Nt=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Bt.setTexture2DArray(z,0),Nt=V.TEXTURE_2D_ARRAY):(Bt.setTexture2D(z,0),Nt=V.TEXTURE_2D),yt.activeTexture(V.TEXTURE0),yt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),yt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),yt.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);let Yn=yt.getParameter(V.UNPACK_ROW_LENGTH),Ie=yt.getParameter(V.UNPACK_IMAGE_HEIGHT),Ar=yt.getParameter(V.UNPACK_SKIP_PIXELS),Un=yt.getParameter(V.UNPACK_SKIP_ROWS),Ec=yt.getParameter(V.UNPACK_SKIP_IMAGES);yt.pixelStorei(V.UNPACK_ROW_LENGTH,Ke.width),yt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ke.height),yt.pixelStorei(V.UNPACK_SKIP_PIXELS,Gt),yt.pixelStorei(V.UNPACK_SKIP_ROWS,Zt),yt.pixelStorei(V.UNPACK_SKIP_IMAGES,xe);let Ys=P.isDataArrayTexture||P.isData3DTexture,Er=z.isDataArrayTexture||z.isData3DTexture;if(P.isDepthTexture){let Ae=zt.get(P),Tn=zt.get(z),Bi=zt.get(Ae.__renderTarget),je=zt.get(Tn.__renderTarget);yt.bindFramebuffer(V.READ_FRAMEBUFFER,Bi.__webglFramebuffer),yt.bindFramebuffer(V.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let vn=0;vn<Et;vn++)Ys&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,zt.get(P).__webglTexture,Q,xe+vn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,zt.get(z).__webglTexture,Mt,cn+vn)),V.blitFramebuffer(Gt,Zt,Gt+It,Zt+St,Ft,he,Ft+It,he+St,V.DEPTH_BUFFER_BIT,V.NEAREST);yt.bindFramebuffer(V.READ_FRAMEBUFFER,null),yt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Q!==0||P.isRenderTargetTexture||zt.has(P)){let Ae=zt.get(P),Tn=zt.get(z);yt.bindFramebuffer(V.READ_FRAMEBUFFER,L),yt.bindFramebuffer(V.DRAW_FRAMEBUFFER,D);for(let Bi=0;Bi<Et;Bi++)Ys?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ae.__webglTexture,Q,xe+Bi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ae.__webglTexture,Q),Er?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Tn.__webglTexture,Mt,cn+Bi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Tn.__webglTexture,Mt),Q!==0?V.blitFramebuffer(Gt,Zt,Gt+It,Zt+St,Ft,he,Ft+It,he+St,V.COLOR_BUFFER_BIT,V.NEAREST):Er?V.copyTexSubImage3D(Nt,Mt,Ft,he,cn+Bi,Gt,Zt,It,St):V.copyTexSubImage2D(Nt,Mt,Ft,he,Gt,Zt,It,St);yt.bindFramebuffer(V.READ_FRAMEBUFFER,null),yt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Er?P.isDataTexture||P.isData3DTexture?V.texSubImage3D(Nt,Mt,Ft,he,cn,It,St,Et,qe,Dn,Ke.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(Nt,Mt,Ft,he,cn,Ke.width,Ke.height,Et,qe,Ke.data):V.texSubImage3D(Nt,Mt,Ft,he,cn,It,St,Et,qe,Dn,Ke):P.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Mt,Ft,he,It,St,qe,Dn,Ke.data):P.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Mt,Ft,he,Ke.width,Ke.height,qe,Ke.data):V.texSubImage2D(V.TEXTURE_2D,Mt,Ft,he,It,St,qe,Dn,Ke);yt.pixelStorei(V.UNPACK_ROW_LENGTH,Yn),yt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ie),yt.pixelStorei(V.UNPACK_SKIP_PIXELS,Ar),yt.pixelStorei(V.UNPACK_SKIP_ROWS,Un),yt.pixelStorei(V.UNPACK_SKIP_IMAGES,Ec),Mt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&V.generateMipmap(Nt),yt.unbindTexture()},this.initRenderTarget=function(P){zt.get(P).__webglFramebuffer===void 0&&Bt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Bt.setTextureCube(P,0):P.isData3DTexture?Bt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Bt.setTexture2DArray(P,0):Bt.setTexture2D(P,0),yt.unbindTexture()},this.resetState=function(){H=0,W=0,tt=null,yt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var Dx=new ve,$h=new U,ja=class extends Al{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new jt(t,3)),this.setAttribute("uv",new jt(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let i=this.attributes.instanceStart;if(i!==void 0&&i.count===e.length/6)i.data.array=e,i.data.needsUpdate=!0;else{let s=new rr(e,6,1);this.setAttribute("instanceStart",new vi(s,3,0)),this.setAttribute("instanceEnd",new vi(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let i=this.attributes.instanceColorStart;if(i!==void 0&&i.count===e.length/6)i.data.array=e,i.data.needsUpdate=!0;else{let s=new rr(e,6,1);this.setAttribute("instanceColorStart",new vi(s,3,0)),this.setAttribute("instanceColorEnd",new vi(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new vl(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ve);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Dx.setFromBufferAttribute(e),this.boundingBox.union(Dx))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)$h.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared($h)),$h.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared($h));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Tt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new pt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ei.line={uniforms:zl.merge([Tt.common,Tt.fog,Tt.line]),vertexShader:`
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
		`};var Qa=class extends dn{constructor(t){super({type:"LineMaterial",uniforms:zl.clone(ei.line.uniforms),vertexShader:ei.line.vertexShader,fragmentShader:ei.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Jp=new be,Ux=new U,Fx=new U,Rn=new be,Pn=new be,fs=new be,Kp=new U,jp=new Lt,In=new En,Ox=new U,Zh=new ve,Jh=new _n,ds=new be,ps,Gr;function Bx(n,t,e){return ds.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),ds.multiplyScalar(1/ds.w),ds.x=Gr/e.width,ds.y=Gr/e.height,ds.applyMatrix4(n.projectionMatrixInverse),ds.multiplyScalar(1/ds.w),Math.abs(Math.max(ds.x,ds.y))}function vT(n,t){let e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,a=Math.min(i.instanceCount,s.count);for(let o=0,l=a;o<l;o++){In.start.fromBufferAttribute(s,o),In.end.fromBufferAttribute(r,o),In.applyMatrix4(e);let c=new U,h=new U;ps.distanceSqToSegment(In.start,In.end,h,c),h.distanceTo(c)<Gr*.5&&t.push({point:h,pointOnLine:c,distance:ps.origin.distanceTo(h),object:n,face:null,faceIndex:o,uv:null,uv1:null})}}function MT(n,t,e){let i=t.projectionMatrix,r=n.material.resolution,a=n.matrixWorld,o=n.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,h=Math.min(o.instanceCount,l.count),u=-t.near;ps.at(1,fs),fs.w=1,fs.applyMatrix4(t.matrixWorldInverse),fs.applyMatrix4(i),fs.multiplyScalar(1/fs.w),fs.x*=r.x/2,fs.y*=r.y/2,fs.z=0,Kp.copy(fs),jp.multiplyMatrices(t.matrixWorldInverse,a);for(let f=0,d=h;f<d;f++){if(Rn.fromBufferAttribute(l,f),Pn.fromBufferAttribute(c,f),Rn.w=1,Pn.w=1,Rn.applyMatrix4(jp),Pn.applyMatrix4(jp),Rn.z>u&&Pn.z>u)continue;if(Rn.z>u){let M=Rn.z-Pn.z,v=(Rn.z-u)/M;Rn.lerp(Pn,v)}else if(Pn.z>u){let M=Pn.z-Rn.z,v=(Pn.z-u)/M;Pn.lerp(Rn,v)}Rn.applyMatrix4(i),Pn.applyMatrix4(i),Rn.multiplyScalar(1/Rn.w),Pn.multiplyScalar(1/Pn.w),Rn.x*=r.x/2,Rn.y*=r.y/2,Pn.x*=r.x/2,Pn.y*=r.y/2,In.start.copy(Rn),In.start.z=0,In.end.copy(Pn),In.end.z=0;let y=In.closestPointToPointParameter(Kp,!0);In.at(y,Ox);let g=kl.lerp(Rn.z,Pn.z,y),m=g>=-1&&g<=1,_=Kp.distanceTo(Ox)<Gr*.5;if(m&&_){In.start.fromBufferAttribute(l,f),In.end.fromBufferAttribute(c,f),In.start.applyMatrix4(a),In.end.applyMatrix4(a);let M=new U,v=new U;ps.distanceSqToSegment(In.start,In.end,v,M),e.push({point:v,pointOnLine:M,distance:ps.origin.distanceTo(v),object:n,face:null,faceIndex:f,uv:null,uv1:null})}}}var Kh=class extends ne{constructor(t=new ja,e=new Qa({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,l=e.count;a<l;a++,o+=2)Ux.fromBufferAttribute(e,a),Fx.fromBufferAttribute(i,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Ux.distanceTo(Fx);let r=t.attributes.instanceDistanceStart;if(r!==void 0&&r.count===e.count)r.data.array=s,r.data.needsUpdate=!0;else{let a=new rr(s,2,1);t.setAttribute("instanceDistanceStart",new vi(a,1,0)),t.setAttribute("instanceDistanceEnd",new vi(a,1,1))}return this}raycast(t,e){let i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;ps=t.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;Gr=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),Jh.copy(o.boundingSphere).applyMatrix4(a);let c;if(i)c=Gr*.5;else{let u=Math.max(s.near,Jh.distanceToPoint(ps.origin));c=Bx(s,u,l.resolution)}if(Jh.radius+=c,ps.intersectsSphere(Jh)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Zh.copy(o.boundingBox).applyMatrix4(a);let h;if(i)h=Gr*.5;else{let u=Math.max(s.near,Zh.distanceToPoint(ps.origin));h=Bx(s,u,l.resolution)}Zh.expandByScalar(h),ps.intersectsBox(Zh)!==!1&&(i?vT(this,e):MT(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Jp),this.material.uniforms.resolution.value.set(Jp.z,Jp.w))}};var ST=new Ls(-1,1,1,-1,0,1),Qp=class extends Ue{constructor(){super(),this.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new jt([0,2,0,0,2,0],2))}},bT=new Qp,jh=class{constructor(t){this._mesh=new ne(bT,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ST)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var to=Math.pow(2,-24),Wl=Symbol("SKIP_GENERATION"),Qh={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Wl]:!1};function Ye(n,t,e){return e.min.x=t[n],e.min.y=t[n+1],e.min.z=t[n+2],e.max.x=t[n+3],e.max.y=t[n+4],e.max.z=t[n+5],e}function Xl(n){let t=-1,e=-1/0;for(let i=0;i<3;i++){let s=n[i+3]-n[i];s>e&&(e=s,t=i)}return t}function tm(n,t,e){for(let i=0;i<3;i++){let s=t[n+2*i],r=t[n+2*i+1],a=s-r,o=s+r;a<e[i]&&(e[i]=a),o>e[i+3]&&(e[i+3]=o)}}function tf(n){let t=n[3]-n[0],e=n[4]-n[1],i=n[5]-n[2];return 2*(t*e+e*i+i*t)}function we(n,t){return t[n+15]===65535}function Fe(n,t){return t[n+6]}function Ge(n,t){return t[n+14]}function Le(n){return n+8}function Ne(n,t){let e=t[n+6];return n+e*8}function eo(n,t){return t[n+7]}function ef(n,t,e,i,s){let r=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,h=-1/0,u=1/0,f=1/0,d=1/0,p=-1/0,y=-1/0,g=-1/0,m=n.offset||0;for(let _=(t-m)*6,M=(t+e-m)*6;_<M;_+=6){let v=n[_+0],w=n[_+1],b=v-w,x=v+w;b<r&&(r=b),x>l&&(l=x),v<u&&(u=v),v>p&&(p=v);let S=n[_+2],A=n[_+3],T=S-A,E=S+A;T<a&&(a=T),E>c&&(c=E),S<f&&(f=S),S>y&&(y=S);let I=n[_+4],R=n[_+5],L=I-R,D=I+R;L<o&&(o=L),D>h&&(h=D),I<d&&(d=I),I>g&&(g=I)}i[0]=r,i[1]=a,i[2]=o,i[3]=l,i[4]=c,i[5]=h,s[0]=u,s[1]=f,s[2]=d,s[3]=p,s[4]=y,s[5]=g}var gs=8,nm=8,em=new Int32Array(gs),ms=new Float32Array(gs*6),no=new Float32Array(gs*6),Xi=new Float32Array(6),nf=new Float32Array(6),lr=new Int32Array(nm),zx=new Float32Array(nm*6);function AT(n,t,e,i){for(let s=0;s<3;s++){let r=t[n+2*s],a=t[n+2*s+1],o=r-a,l=r+a;o<e[i+s]&&(e[i+s]=o),l>e[i+s+3]&&(e[i+s+3]=l)}}function Vx(n,t){let e=n[t+3]-n[t],i=n[t+4]-n[t+1],s=n[t+5]-n[t+2];return 2*(e*i+i*s+s*e)}function Hx(n,t,e,i,s,r){let a=-1,o=0;if(r===0)a=Xl(t),a!==-1&&(o=(t[a]+t[a+3])/2);else if(r===1)a=Xl(n),a!==-1&&(o=ET(e,i,s,a));else if(r===2){let l=tf(n),c=1.25*s,h=e.offset||0,u=(i-h)*6,f=(i+s-h)*6;for(let d=0;d<3;d++){let p=t[d],m=(t[d+3]-p)/gs;if(s<nm){for(let _=0;_<s;_++){let M=u+_*6,v=e[M+2*d],w=_;for(;w>0&&e[lr[w-1]+2*d]>v;)lr[w]=lr[w-1],w--;lr[w]=M}for(let _=0;_<3;_++)Xi[_]=1/0,Xi[_+3]=-1/0,nf[_]=1/0,nf[_+3]=-1/0;for(let _=s-1;_>=0;_--)tm(lr[_],e,nf),zx.set(nf,_*6);for(let _=0;_<s-1;_++){tm(lr[_],e,Xi);let M=e[lr[_+1]+2*d];if(e[lr[_]+2*d]===M)continue;let v=_+1,w=s-v,b=tf(Xi)/l,x=Vx(zx,v*6)/l,S=1+1.25*(b*v+x*w);S<c&&(a=d,c=S,o=M)}}else{for(let v=0;v<gs;v++){em[v]=0;for(let w=0;w<3;w++)ms[v*6+w]=1/0,ms[v*6+w+3]=-1/0}for(let v=u;v<f;v+=6){let x=~~((e[v+2*d]-p)/m);x>=gs&&(x=gs-1),em[x]++,AT(v,e,ms,x*6)}let _=(gs-1)*6;for(let v=0;v<6;v++)no[_+v]=ms[_+v];for(let v=gs-2;v>=0;v--){let w=v*6,b=w+6;for(let x=0;x<3;x++)no[w+x]=Math.min(ms[w+x],no[b+x]),no[w+x+3]=Math.max(ms[w+x+3],no[b+x+3])}let M=0;for(let v=0;v<gs-1;v++){let w=v*6,b=em[v];if(b!==0)for(let E=0;E<3;E++)M===0?(Xi[E]=ms[w+E],Xi[E+3]=ms[w+E+3]):(Xi[E]=Math.min(Xi[E],ms[w+E]),Xi[E+3]=Math.max(Xi[E+3],ms[w+E+3]));M+=b;let x=0,S=0;M!==0&&(x=tf(Xi)/l);let A=s-M;A!==0&&(S=Vx(no,w+6)/l);let T=1+1.25*(x*M+S*A);T<c&&(a=d,c=T,o=p+m+v*m)}}}}else typeof r=="function"?{axis:a,pos:o}=r(n,t,e,i,s,e.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:a,pos:o}}function ET(n,t,e,i){let s=0,r=n.offset;for(let a=t,o=t+e;a<o;a++)s+=n[(a-r)*6+i*2];return s/e}function Gx(n,t,e,i,s,r){let a=i,o=i+s-1,l=r.pos,c=r.axis*2,h=e.offset||0;for(;;){for(;a<=o&&e[(a-h)*6+c]<l;)a++;for(;a<=o&&e[(o-h)*6+c]>=l;)o--;if(a<o){for(let u=0;u<t;u++){let f=n[a*t+u];n[a*t+u]=n[o*t+u],n[o*t+u]=f}for(let u=0;u<6;u++){let f=a-h,d=o-h,p=e[f*6+u];e[f*6+u]=e[d*6+u],e[d*6+u]=p}a++,o--}else return a}}var CT=Math.pow(2,32),io=new Float32Array(6),sf=new Float32Array(6);function RT(n,t,e,i,s,r){let{maxDepth:a,verbose:o,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:f=!1}=s,d=n.primitiveBuffer,p=n.primitiveBufferStride,y=f?SharedArrayBuffer:ArrayBuffer,g=new y(32*Math.max(1,2*Math.ceil(i)-1)),m=new Float32Array(g),_=new Uint32Array(g),M=new Uint16Array(g),v=0,w=!1;return ef(t,e,i,io,sf),S(e,i,0),g.slice(0,v*32);function b(A){u&&u((A-r.offset)/r.count)}function x(A,T,E){let I=A*2;_[A+6]=T,M[I+14]=E,M[I+15]=65535,b(T+E)}function S(A,T,E){let I=v++,R=I*8;m.set(io,R),!w&&E>=a&&(w=!0,o&&console.warn(`BVH: Max depth of ${a} reached when generating BVH. Consider increasing maxDepth.`));let L=T>c;if(T<=l&&!L||E>=a){x(R,A,T);return}let D=Hx(io,sf,t,A,T,h),H=D.axis===-1?-1:Gx(d,p,t,A,T,D);if(D.axis===-1||H===A||H===A+T){if(!L){x(R,A,T);return}D.axis=Math.max(0,Xl(io)),H=A+Math.max(1,Math.floor(T/2))}_[R+7]=D.axis;let W=H-A;ef(t,A,W,io,sf),S(A,W,E+1);let tt=v-I;if(tt>CT)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");_[R+6]=tt;let j=T-W;ef(t,H,j,io,sf),S(H,j,E+1)}}function Wx(n,t){let e=n.getRootRanges(t.range),i=e[0],s=e[e.length-1],r={offset:i.offset,count:s.offset+s.count-i.offset},a=new Float32Array(6*r.count);a.offset=r.offset,n.computePrimitiveBounds(r.offset,r.count,a),n._roots=e.map(o=>RT(n,a,o.offset,o.count,t,r))}var cr=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var im=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=i=>{e&&t.push(e),e=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},me=new im;var ur,ro,so=[],rf=new cr(()=>new ve);function Xx(n,t,e,i,s,r){ur=rf.getPrimitive(),ro=rf.getPrimitive(),so.push(ur,ro),me.setBuffer(n._roots[t]);let a=sm(0,n.geometry,e,i,s,r);me.clearBuffer(),rf.releasePrimitive(ur),rf.releasePrimitive(ro),so.pop(),so.pop();let o=so.length;return o>0&&(ro=so[o-1],ur=so[o-2]),a}function sm(n,t,e,i,s=null,r=0,a=0){let{float32Array:o,uint16Array:l,uint32Array:c}=me,h=n*2;if(we(h,l)){let f=Fe(n,c),d=Ge(h,l);return Ye(n,o,ur),i(f,d,!1,a,r+n/8,ur)}else{let T=function(I){let{uint16Array:R,uint32Array:L}=me,D=I*2;for(;!we(D,R);)I=Le(I),D=I*2;return Fe(I,L)},E=function(I){let{uint16Array:R,uint32Array:L}=me,D=I*2;for(;!we(D,R);)I=Ne(I,L),D=I*2;return Fe(I,L)+Ge(D,R)},f=Le(n),d=Ne(n,c),p=f,y=d,g,m,_,M;if(s&&(_=ur,M=ro,Ye(p,o,_),Ye(y,o,M),g=s(_),m=s(M),m<g)){p=d,y=f;let I=g;g=m,m=I,_=M}_||(_=ur,Ye(p,o,_));let v=we(p*2,l),w=e(_,v,g,a+1,r+p/8),b;if(w===2){let I=T(p),L=E(p)-I;b=i(I,L,!0,a+1,r+p/8,_)}else b=w&&sm(p,t,e,i,s,r,a+1);if(b)return!0;M=ro,Ye(y,o,M);let x=we(y*2,l),S=e(M,x,m,a+1,r+y/8),A;if(S===2){let I=T(y),L=E(y)-I;A=i(I,L,!0,a+1,r+y/8,M)}else A=S&&sm(y,t,e,i,s,r,a+1);return!!A}}var ql=new me.constructor,af=new me.constructor,hr=new cr(()=>new ve),ao=new ve,oo=new ve,am=new ve,om=new ve,lm=!1;function qx(n,t,e,i){if(lm)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");lm=!0;let s=n._roots,r=t._roots,a,o=0,l=0,c=new Lt().copy(e).invert();for(let h=0,u=s.length;h<u;h++){ql.setBuffer(s[h]),l=0;let f=hr.getPrimitive();Ye(0,ql.float32Array,f),f.applyMatrix4(c);for(let d=0,p=r.length;d<p&&(af.setBuffer(r[d]),a=qi(0,0,e,c,i,o,l,0,0,f),af.clearBuffer(),l+=r[d].byteLength/32,!a);d++);if(hr.releasePrimitive(f),ql.clearBuffer(),o+=s[h].byteLength/32,a)break}return lm=!1,a}function qi(n,t,e,i,s,r=0,a=0,o=0,l=0,c=null,h=!1){let u,f;h?(u=af,f=ql):(u=ql,f=af);let d=u.float32Array,p=u.uint32Array,y=u.uint16Array,g=f.float32Array,m=f.uint32Array,_=f.uint16Array,M=n*2,v=t*2,w=we(M,y),b=we(v,_),x=!1;if(b&&w)h?x=s(Fe(t,m),Ge(t*2,_),Fe(n,p),Ge(n*2,y),l,a+t/8,o,r+n/8):x=s(Fe(n,p),Ge(n*2,y),Fe(t,m),Ge(t*2,_),o,r+n/8,l,a+t/8);else if(b){let S=hr.getPrimitive();Ye(t,g,S),S.applyMatrix4(e);let A=Le(n),T=Ne(n,p);Ye(A,d,ao),Ye(T,d,oo);let E=S.intersectsBox(ao),I=S.intersectsBox(oo);x=E&&qi(t,A,i,e,s,a,r,l,o+1,S,!h)||I&&qi(t,T,i,e,s,a,r,l,o+1,S,!h),hr.releasePrimitive(S)}else{let S=Le(t),A=Ne(t,m);Ye(S,g,am),Ye(A,g,om);let T=c.intersectsBox(am),E=c.intersectsBox(om);if(T&&E)x=qi(n,S,e,i,s,r,a,o,l+1,c,h)||qi(n,A,e,i,s,r,a,o,l+1,c,h);else if(T)if(w)x=qi(n,S,e,i,s,r,a,o,l+1,c,h);else{let I=hr.getPrimitive();I.copy(am).applyMatrix4(e);let R=Le(n),L=Ne(n,p);Ye(R,d,ao),Ye(L,d,oo);let D=I.intersectsBox(ao),H=I.intersectsBox(oo);x=D&&qi(S,R,i,e,s,a,r,l,o+1,I,!h)||H&&qi(S,L,i,e,s,a,r,l,o+1,I,!h),hr.releasePrimitive(I)}else if(E)if(w)x=qi(n,A,e,i,s,r,a,o,l+1,c,h);else{let I=hr.getPrimitive();I.copy(om).applyMatrix4(e);let R=Le(n),L=Ne(n,p);Ye(R,d,ao),Ye(L,d,oo);let D=I.intersectsBox(ao),H=I.intersectsBox(oo);x=D&&qi(A,R,i,e,s,a,r,l,o+1,I,!h)||H&&qi(A,L,i,e,s,a,r,l,o+1,I,!h),hr.releasePrimitive(I)}}return x}var of=new class{constructor(){let n=null,t=null,e=null,i=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,a)=>{if(i)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=a,this.buffer=n=r._roots[a],this.uint16Array=e=new Uint16Array(n),this.uint32Array=t=new Uint32Array(n)},this.reset=()=>{this.root=null,this.buffer=n=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let a=r*2;for(;!we(a,e);)r=Le(r),a=r*2;return Fe(r,t)},this.getRangeEnd=r=>{let a=r*2;for(;!we(a,e);)r=Ne(r,t),a=r*2;return Fe(r,t)+Ge(a,e)};let s=(r,a,o)=>{let l=a*2,c=we(l,e);if(!r(o,c,a)&&!c){let u=Le(a),f=Ne(a,t);s(r,u,o+1),s(r,f,o+1)}};this.traverseBuffer=r=>{if(i)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");i=!0;try{s(r,0,0)}finally{i=!1}},this.traverse=r=>{this.traverseBuffer((a,o,l)=>{if(o){let c=l*2,h=t[l+6],u=e[c+14];return r(a,o,new Float32Array(n,l*4,6),h,u)}else{let c=eo(l,t);return r(a,o,new Float32Array(n,l*4,6),c)}})}}};var Yx="0.10.1";var $x=new ve,lo=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=Yx);var lf=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...Qh,...t},Wx(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,i,s){let r=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=t,f=t+e;u<f;u++){this.writePrimitiveBounds(u,lo,0);let[d,p,y,g,m,_]=lo;d<r&&(r=d),g>l&&(l=g),p<a&&(a=p),m>c&&(c=m),y<o&&(o=y),_>h&&(h=_)}return i[s+0]=r,i[s+1]=a,i[s+2]=o,i[s+3]=l,i[s+4]=c,i[s+5]=h,i}computePrimitiveBounds(t,e,i){let s=i.offset||0;for(let r=t,a=t+e;r<a;r++){this.writePrimitiveBounds(r,lo,0);let[o,l,c,h,u,f]=lo,d=(o+h)/2,p=(l+u)/2,y=(c+f)/2,g=(h-o)/2,m=(u-l)/2,_=(f-c)/2,M=(r-s)*6;i[M+0]=d,i[M+1]=g+(Math.abs(d)+g)*to,i[M+2]=p,i[M+3]=m+(Math.abs(p)+m)*to,i[M+4]=y,i[M+5]=_+(Math.abs(y)+_)*to}return i}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(i=>i+t>=2**16)){let i=e.buffer.constructor;e=new Uint32Array(new i(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let i=0,s=e.length;i<s;i++)e[i]+=t}else{let i=this._roots;for(let s=0;s<i.length;s++){let r=i[s],a=new Uint32Array(r),o=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let h=8*c,u=2*h;we(u,o)&&(a[h+6]+=t)}}}}traverse(t,e=0){of.setBVH(this,e),of.traverse(t),of.reset()}refit(){let t=this._roots;for(let e=0,i=t.length;e<i;e++){let s=t[e],r=new Uint32Array(s),a=new Uint16Array(s),o=new Float32Array(s),l=s.byteLength/32;for(let c=l-1;c>=0;c--){let h=c*8,u=h*2;if(we(u,a)){let d=Fe(h,r),p=Ge(u,a);this.writePrimitiveRangeBounds(d,p,lo,0),o.set(lo,h)}else{let d=Le(h),p=Ne(h,r);for(let y=0;y<3;y++){let g=o[d+y],m=o[d+y+3],_=o[p+y],M=o[p+y+3];o[h+y]=g<_?g:_,o[h+y+3]=m>M?m:M}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(i=>{Ye(0,new Float32Array(i),$x),t.union($x)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:i,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:a,iterate:o}=t;if(s&&r){let u=s;s=(f,d,p,y,g)=>u(f,d,p,y,g)?!0:o(f,d,this,r,p,y,a)}else s||(r?s=(u,f,d,p)=>o(u,f,this,r,d,p,a):s=(u,f,d)=>d);let l=!1,c=0,h=this._roots;for(let u=0,f=h.length;u<f;u++){let d=h[u];if(l=Xx(this,u,i,s,e,c),l)break;c+=d.byteLength/32}return l}bvhcast(t,e,i){let{intersectsRanges:s}=i;return qx(this,t,e,s)}};function Zx(){return typeof SharedArrayBuffer<"u"}function cm(n){return n.index?n.index.count:n.attributes.position.count}function fr(n){return cm(n)/3}function IT(n,t=ArrayBuffer){return n>65535?new Uint32Array(new t(4*n)):new Uint16Array(new t(2*n))}function Jx(n,t){if(!n.index){let e=n.attributes.position.count,i=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=IT(e,i);n.setIndex(new Ve(s,1));for(let r=0;r<e;r++)s[r]=r}}function LT(n,t,e){let i=cm(n)/e,s=t||n.drawRange,r=s.start/e,a=(s.start+s.count)/e,o=Math.max(0,r),l=Math.min(i,a)-o;return{offset:Math.floor(o),count:Math.floor(l)}}function NT(n,t){return n.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function um(n,t,e){let i=LT(n,t,e),s=NT(n,e);if(!s.length)return[i];let r=[],a=i.offset,o=i.offset+i.count,l=cm(n)/e,c=[];for(let f of s){let{offset:d,count:p}=f,y=d,g=isFinite(p)?p:l-d,m=d+g;y<o&&m>a&&(c.push({pos:Math.max(a,y),isStart:!0}),c.push({pos:Math.min(o,m),isStart:!1}))}c.sort((f,d)=>f.pos!==d.pos?f.pos-d.pos:f.type==="end"?-1:1);let h=0,u=null;for(let f of c){let d=f.pos;h!==0&&d!==u&&r.push({offset:u,count:d-u}),h+=f.isStart?1:-1,u=d}return r}function DT(n,t){let e=n[n.length-1],i=e.offset+e.count>2**16,s=n.reduce((c,h)=>c+h.count,0),r=i?4:2,a=t?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),o=i?new Uint32Array(a):new Uint16Array(a),l=0;for(let c=0;c<n.length;c++){let{offset:h,count:u}=n[c];for(let f=0;f<u;f++)o[l+f]=h+f;l+=u}return o}var cf=class extends lf{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!Zx())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?i=>this._indirectBuffer[i]:i=>i,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...Qh,...e},e[Wl]||this.init(e)}init(t){let{geometry:e,primitiveStride:i}=this;if(t.indirect){let s=um(e,t.range,i),r=DT(s,t.useSharedArrayBuffer);this._indirectBuffer=r}else Jx(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new ve))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:um(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var Ei=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let i=1/0,s=-1/0;for(let r=0,a=t.length;r<a;r++){let l=t[r][e];i=l<i?l:i,s=l>s?l:s}this.min=i,this.max=s}setFromPoints(t,e){let i=1/0,s=-1/0;for(let r=0,a=e.length;r<a;r++){let o=e[r],l=t.dot(o);i=l<i?l:i,s=l>s?l:s}this.min=i,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};Ei.prototype.setFromBox=(function(){let n=new U;return function(e,i){let s=i.min,r=i.max,a=1/0,o=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){n.x=s.x*l+r.x*(1-l),n.y=s.y*c+r.y*(1-c),n.z=s.z*h+r.z*(1-h);let u=e.dot(n);a=Math.min(u,a),o=Math.max(u,o)}this.min=a,this.max=o}})();var UT=(function(){let n=new U,t=new U,e=new U;return function(s,r,a){let o=s.start,l=n,c=r.start,h=t;e.subVectors(o,c),n.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let u=e.dot(h),f=h.dot(l),d=h.dot(h),p=e.dot(l),g=l.dot(l)*d-f*f,m,_;g!==0?m=(u*f-p*d)/g:m=0,_=(u+m*f)/d,a.x=m,a.y=_}})(),Yl=(function(){let n=new pt,t=new U,e=new U;return function(s,r,a,o){UT(s,r,n);let l=n.x,c=n.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,a),r.at(c,o);return}else if(l>=0&&l<=1){c<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else if(c>=0&&c<=1){l<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else{let h;l<0?h=s.start:h=s.end;let u;c<0?u=r.start:u=r.end;let f=t,d=e;if(s.closestPointToPoint(u,!0,t),r.closestPointToPoint(h,!0,e),f.distanceToSquared(u)<=d.distanceToSquared(h)){a.copy(f),o.copy(u);return}else{a.copy(h),o.copy(d);return}}}})(),Kx=(function(){let n=new U,t=new U,e=new Mn,i=new En;return function(r,a){let{radius:o,center:l}=r,{a:c,b:h,c:u}=a;if(i.start=c,i.end=h,i.closestPointToPoint(l,!0,n).distanceTo(l)<=o||(i.start=c,i.end=u,i.closestPointToPoint(l,!0,n).distanceTo(l)<=o)||(i.start=h,i.end=u,i.closestPointToPoint(l,!0,n).distanceTo(l)<=o))return!0;let y=a.getPlane(e);if(Math.abs(y.distanceToPoint(l))<=o){let m=y.projectPoint(l,t);if(a.containsPoint(m))return!0}return!1}})();var FT=["x","y","z"],Os=1e-15,jx=Os*Os;function Di(n){return Math.abs(n)<Os}var Ln=class extends li{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new U),this.satBounds=new Array(4).fill().map(()=>new Ei),this.points=[this.a,this.b,this.c],this.plane=new Mn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new En,this.needsUpdate=!0}intersectsSphere(t){return Kx(t,this)}update(){let t=this.a,e=this.b,i=this.c,s=this.points,r=this.satAxes,a=this.satBounds,o=r[0],l=a[0];this.getNormal(o),l.setFromPoints(o,s);let c=r[1],h=a[1];c.subVectors(t,e),h.setFromPoints(c,s);let u=r[2],f=a[2];u.subVectors(e,i),f.setFromPoints(u,s);let d=r[3],p=a[3];d.subVectors(i,t),p.setFromPoints(d,s);let y=c.length(),g=u.length(),m=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,y<Os?g<Os||m<Os?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(i)):g<Os?m<Os?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):m<Os&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(o,t),this.needsUpdate=!1}};Ln.prototype.closestPointToSegment=(function(){let n=new U,t=new U,e=new En;return function(s,r=null,a=null){this.needsUpdate&&this.update();let{start:o,end:l}=s,c=this.points,h,u=1/0,f=this.plane.distanceToPoint(o),d=this.plane.distanceToPoint(l);if(f*d<0&&this.plane.intersectLine(s,n)!==null&&this.containsPoint(n))return r&&r.copy(n),a&&a.copy(n),0;for(let p=0;p<3;p++){let y=(p+1)%3;e.start.copy(c[p]),e.end.copy(c[y]),Yl(e,s,n,t),h=n.distanceToSquared(t),h<u&&(u=h,r&&r.copy(n),a&&a.copy(t))}return this.closestPointToPoint(o,n),h=o.distanceToSquared(n),h<u&&(u=h,r&&r.copy(n),a&&a.copy(o)),this.closestPointToPoint(l,n),h=l.distanceToSquared(n),h<u&&(u=h,r&&r.copy(n),a&&a.copy(l)),Math.sqrt(u)}})();Ln.prototype.intersectsTriangle=(function(){let n=new Ln,t=new Ei,e=new Ei,i=new U,s=new U,r=new U,a=new U,o=new En,l=new En,c=new U,h=new pt,u=new pt;function f(M,v,w,b){let x=i;!M.isDegenerateIntoPoint&&!M.isDegenerateIntoSegment?x.copy(M.plane.normal):x.copy(v.plane.normal);let S=M.satBounds,A=M.satAxes;for(let I=1;I<4;I++){let R=S[I],L=A[I];if(t.setFromPoints(L,v.points),R.isSeparated(t)||(a.copy(x).cross(L),t.setFromPoints(a,M.points),e.setFromPoints(a,v.points),t.isSeparated(e)))return!1}let T=v.satBounds,E=v.satAxes;for(let I=1;I<4;I++){let R=T[I],L=E[I];if(t.setFromPoints(L,M.points),R.isSeparated(t)||(a.crossVectors(x,L),t.setFromPoints(a,M.points),e.setFromPoints(a,v.points),t.isSeparated(e)))return!1}return w&&(b||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),w.start.set(0,0,0),w.end.set(0,0,0)),!0}function d(M,v,w,b,x,S,A,T,E,I,R){let L=A/(A-T);I.x=b+(x-b)*L,R.start.subVectors(v,M).multiplyScalar(L).add(M),L=A/(A-E),I.y=b+(S-b)*L,R.end.subVectors(w,M).multiplyScalar(L).add(M)}function p(M,v,w,b,x,S,A,T,E,I,R){if(x>0)d(M.c,M.a,M.b,b,v,w,E,A,T,I,R);else if(S>0)d(M.b,M.a,M.c,w,v,b,T,A,E,I,R);else if(T*E>0||A!=0)d(M.a,M.b,M.c,v,w,b,A,T,E,I,R);else if(T!=0)d(M.b,M.a,M.c,w,v,b,T,A,E,I,R);else if(E!=0)d(M.c,M.a,M.b,b,v,w,E,A,T,I,R);else return!0;return!1}function y(M,v,w,b){let x=v.degenerateSegment,S=M.plane.distanceToPoint(x.start),A=M.plane.distanceToPoint(x.end);return Di(S)?Di(A)?f(M,v,w,b):(w&&(w.start.copy(x.start),w.end.copy(x.start)),M.containsPoint(x.start)):Di(A)?(w&&(w.start.copy(x.end),w.end.copy(x.end)),M.containsPoint(x.end)):M.plane.intersectLine(x,i)!=null?(w&&(w.start.copy(i),w.end.copy(i)),M.containsPoint(i)):!1}function g(M,v,w){let b=v.a;return Di(M.plane.distanceToPoint(b))&&M.containsPoint(b)?(w&&(w.start.copy(b),w.end.copy(b)),!0):!1}function m(M,v,w){let b=M.degenerateSegment,x=v.a;return b.closestPointToPoint(x,!0,i),x.distanceToSquared(i)<jx?(w&&(w.start.copy(x),w.end.copy(x)),!0):!1}function _(M,v,w,b){if(M.isDegenerateIntoSegment)if(v.isDegenerateIntoSegment){let x=M.degenerateSegment,S=v.degenerateSegment,A=s,T=r;x.delta(A),S.delta(T);let E=i.subVectors(S.start,x.start),I=A.x*T.y-A.y*T.x;if(Di(I))return!1;let R=(E.x*T.y-E.y*T.x)/I,L=-(A.x*E.y-A.y*E.x)/I;if(R<0||R>1||L<0||L>1)return!1;let D=x.start.z+A.z*R,H=S.start.z+T.z*L;return Di(D-H)?(w&&(w.start.copy(x.start).addScaledVector(A,R),w.end.copy(x.start).addScaledVector(A,R)),!0):!1}else return v.isDegenerateIntoPoint?m(M,v,w):y(v,M,w,b);else{if(M.isDegenerateIntoPoint)return v.isDegenerateIntoPoint?v.a.distanceToSquared(M.a)<jx?(w&&(w.start.copy(M.a),w.end.copy(M.a)),!0):!1:v.isDegenerateIntoSegment?m(v,M,w):g(v,M,w);if(v.isDegenerateIntoPoint)return g(M,v,w);if(v.isDegenerateIntoSegment)return y(M,v,w,b)}}return function(v,w=null,b=!1){this.needsUpdate&&this.update(),v.isExtendedTriangle?v.needsUpdate&&v.update():(n.copy(v),n.update(),v=n);let x=_(this,v,w,b);if(x!==void 0)return x;let S=this.plane,A=v.plane,T=A.distanceToPoint(this.a),E=A.distanceToPoint(this.b),I=A.distanceToPoint(this.c);Di(T)&&(T=0),Di(E)&&(E=0),Di(I)&&(I=0);let R=T*E,L=T*I;if(R>0&&L>0)return!1;let D=S.distanceToPoint(v.a),H=S.distanceToPoint(v.b),W=S.distanceToPoint(v.c);Di(D)&&(D=0),Di(H)&&(H=0),Di(W)&&(W=0);let tt=D*H,j=D*W;if(tt>0&&j>0)return!1;s.copy(S.normal),r.copy(A.normal);let st=s.cross(r),mt=0,bt=Math.abs(st.x),Rt=Math.abs(st.y);Rt>bt&&(bt=Rt,mt=1),Math.abs(st.z)>bt&&(mt=2);let _t=FT[mt],Ct=this.a[_t],Dt=this.b[_t],vt=this.c[_t],kt=v.a[_t],fe=v.b[_t],Ot=v.c[_t];if(p(this,Ct,Dt,vt,R,L,T,E,I,h,o))return f(this,v,w,b);if(p(v,kt,fe,Ot,tt,j,D,H,W,u,l))return f(this,v,w,b);if(h.y<h.x){let ae=h.y;h.y=h.x,h.x=ae,c.copy(o.start),o.start.copy(o.end),o.end.copy(c)}if(u.y<u.x){let ae=u.y;u.y=u.x,u.x=ae,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<u.x||u.y<h.x?!1:(w&&(u.x>h.x?w.start.copy(l.start):w.start.copy(o.start),u.y<h.y?w.end.copy(l.end):w.end.copy(o.end)),!0)}})();Ln.prototype.distanceToPoint=(function(){let n=new U;return function(e){return this.closestPointToPoint(e,n),e.distanceTo(n)}})();Ln.prototype.distanceToTriangle=(function(){let n=new U,t=new U,e=["a","b","c"],i=new En,s=new En;return function(a,o=null,l=null){let c=o||l?i:null;if(this.intersectsTriangle(a,c,!0))return(o||l)&&(o&&c.getCenter(o),l&&c.getCenter(l)),0;let h=1/0;for(let u=0;u<3;u++){let f,d=e[u],p=a[d];this.closestPointToPoint(p,n),f=p.distanceToSquared(n),f<h&&(h=f,o&&o.copy(n),l&&l.copy(p));let y=this[d];a.closestPointToPoint(y,n),f=y.distanceToSquared(n),f<h&&(h=f,o&&o.copy(y),l&&l.copy(n))}for(let u=0;u<3;u++){let f=e[u],d=e[(u+1)%3];i.set(this[f],this[d]);for(let p=0;p<3;p++){let y=e[p],g=e[(p+1)%3];s.set(a[y],a[g]),Yl(i,s,n,t);let m=n.distanceToSquared(t);m<h&&(h=m,o&&o.copy(n),l&&l.copy(t))}}return Math.sqrt(h)}})();var hn=class{constructor(t,e,i){this.isOrientedBox=!0,this.min=new U,this.max=new U,this.matrix=new Lt,this.invMatrix=new Lt,this.points=new Array(8).fill().map(()=>new U),this.satAxes=new Array(3).fill().map(()=>new U),this.satBounds=new Array(3).fill().map(()=>new Ei),this.alignedSatBounds=new Array(3).fill().map(()=>new Ei),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),i&&this.matrix.copy(i)}set(t,e,i){this.min.copy(t),this.max.copy(e),this.matrix.copy(i),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};hn.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,i=this.max,s=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let f=1*c|2*h|4*u,d=s[f];d.x=c?i.x:e.x,d.y=h?i.y:e.y,d.z=u?i.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,a=this.satAxes,o=s[0];for(let c=0;c<3;c++){let h=a[c],u=r[c],f=1<<c,d=s[f];h.subVectors(o,d),u.setFromPoints(h,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();hn.prototype.intersectsBox=(function(){let n=new Ei;return function(e){this.needsUpdate&&this.update();let i=e.min,s=e.max,r=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(n.min=i.x,n.max=s.x,o[0].isSeparated(n)||(n.min=i.y,n.max=s.y,o[1].isSeparated(n))||(n.min=i.z,n.max=s.z,o[2].isSeparated(n)))return!1;for(let l=0;l<3;l++){let c=a[l],h=r[l];if(n.setFromBox(c,e),h.isSeparated(n))return!1}return!0}})();hn.prototype.intersectsTriangle=(function(){let n=new Ln,t=new Array(3),e=new Ei,i=new Ei,s=new U;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(n.copy(a),n.update(),a=n);let o=this.satBounds,l=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let f=0;f<3;f++){let d=o[f],p=l[f];if(e.setFromPoints(p,t),d.isSeparated(e))return!1}let c=a.satBounds,h=a.satAxes,u=this.points;for(let f=0;f<3;f++){let d=c[f],p=h[f];if(e.setFromPoints(p,u),d.isSeparated(e))return!1}for(let f=0;f<3;f++){let d=l[f];for(let p=0;p<4;p++){let y=h[p];if(s.crossVectors(d,y),e.setFromPoints(s,t),i.setFromPoints(s,u),e.isSeparated(i))return!1}}return!0}})();hn.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();hn.prototype.distanceToPoint=(function(){let n=new U;return function(e){return this.closestPointToPoint(e,n),e.distanceTo(n)}})();hn.prototype.distanceToBox=(function(){let n=["x","y","z"],t=new Array(12).fill().map(()=>new En),e=new Array(12).fill().map(()=>new En),i=new U,s=new U;return function(a,o=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(l||c)&&(a.getCenter(s),this.closestPointToPoint(s,i),a.clampPoint(i,s),l&&l.copy(i),c&&c.copy(s)),0;let h=o*o,u=a.min,f=a.max,d=this.points,p=1/0;for(let g=0;g<8;g++){let m=d[g];s.copy(m).clamp(u,f);let _=m.distanceToSquared(s);if(_<p&&(p=_,l&&l.copy(m),c&&c.copy(s),_<h))return Math.sqrt(_)}let y=0;for(let g=0;g<3;g++)for(let m=0;m<=1;m++)for(let _=0;_<=1;_++){let M=(g+1)%3,v=(g+2)%3,w=m<<M|_<<v,b=1<<g|m<<M|_<<v,x=d[w],S=d[b];t[y].set(x,S);let T=n[g],E=n[M],I=n[v],R=e[y],L=R.start,D=R.end;L[T]=u[T],L[E]=m?u[E]:f[E],L[I]=_?u[I]:f[I],D[T]=f[T],D[E]=m?u[E]:f[E],D[I]=_?u[I]:f[I],y++}for(let g=0;g<=1;g++)for(let m=0;m<=1;m++)for(let _=0;_<=1;_++){s.x=g?f.x:u.x,s.y=m?f.y:u.y,s.z=_?f.z:u.z,this.closestPointToPoint(s,i);let M=s.distanceToSquared(i);if(M<p&&(p=M,l&&l.copy(i),c&&c.copy(s),M<h))return Math.sqrt(M)}for(let g=0;g<12;g++){let m=t[g];for(let _=0;_<12;_++){let M=e[_];Yl(m,M,i,s);let v=i.distanceToSquared(s);if(v<p&&(p=v,l&&l.copy(i),c&&c.copy(s),v<h))return Math.sqrt(v)}}return Math.sqrt(p)}})();var hm=class extends cr{constructor(){super(()=>new Ln)}},ni=new hm;var $l=new U,fm=new U;function Qx(n,t,e={},i=0,s=1/0){let r=i*i,a=s*s,o=1/0,l=null;if(n.shapecast({boundsTraverseOrder:h=>($l.copy(t).clamp(h.min,h.max),$l.distanceToSquared(t)),intersectsBounds:(h,u,f)=>f<o&&f<a,intersectsTriangle:(h,u)=>{h.closestPointToPoint(t,$l);let f=t.distanceToSquared($l);return f<o&&(fm.copy($l),o=f,l=u),f<r}}),o===1/0)return null;let c=Math.sqrt(o);return e.point?e.point.copy(fm):e.point=fm.clone(),e.distance=c,e.faceIndex=l,e}var uf=parseInt("188")>=169,OT=parseInt("188")<=161,Wr=new U,Xr=new U,qr=new U,hf=new pt,ff=new pt,df=new pt,ty=new U,ey=new U,ny=new U,Zl=new U;function BT(n,t,e,i,s,r,a,o){let l;if(r===Cn?l=n.intersectTriangle(i,e,t,!0,s):l=n.intersectTriangle(t,e,i,r!==He,s),l===null)return null;let c=n.origin.distanceTo(s);return c<a||c>o?null:{distance:c,point:s.clone()}}function iy(n,t,e,i,s,r,a,o,l,c,h){Wr.fromBufferAttribute(t,r),Xr.fromBufferAttribute(t,a),qr.fromBufferAttribute(t,o);let u=BT(n,Wr,Xr,qr,Zl,l,c,h);if(u){if(i){hf.fromBufferAttribute(i,r),ff.fromBufferAttribute(i,a),df.fromBufferAttribute(i,o),u.uv=new pt;let d=li.getInterpolation(Zl,Wr,Xr,qr,hf,ff,df,u.uv);uf||(u.uv=d)}if(s){hf.fromBufferAttribute(s,r),ff.fromBufferAttribute(s,a),df.fromBufferAttribute(s,o),u.uv1=new pt;let d=li.getInterpolation(Zl,Wr,Xr,qr,hf,ff,df,u.uv1);uf||(u.uv1=d),OT&&(u.uv2=u.uv1)}if(e){ty.fromBufferAttribute(e,r),ey.fromBufferAttribute(e,a),ny.fromBufferAttribute(e,o),u.normal=new U;let d=li.getInterpolation(Zl,Wr,Xr,qr,ty,ey,ny,u.normal);u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1),uf||(u.normal=d)}let f={a:r,b:a,c:o,normal:new U,materialIndex:0};if(li.getNormal(Wr,Xr,qr,f.normal),u.face=f,u.faceIndex=r,uf){let d=new U;li.getBarycoord(Zl,Wr,Xr,qr,d),u.barycoord=d}}return u}function sy(n){return n&&n.isMaterial?n.side:n}function co(n,t,e,i,s,r,a){let o=i*3,l=o+0,c=o+1,h=o+2,{index:u,groups:f}=n;n.index&&(l=u.getX(l),c=u.getX(c),h=u.getX(h));let{position:d,normal:p,uv:y,uv1:g}=n.attributes;if(Array.isArray(t)){let m=i*3;for(let _=0,M=f.length;_<M;_++){let{start:v,count:w,materialIndex:b}=f[_];if(m>=v&&m<v+w){let x=sy(t[b]),S=iy(e,d,p,y,g,l,c,h,x,r,a);if(S)if(S.faceIndex=i,S.face.materialIndex=b,s)s.push(S);else return S}}}else{let m=sy(t),_=iy(e,d,p,y,g,l,c,h,m,r,a);if(_)if(_.faceIndex=i,_.face.materialIndex=0,s)s.push(_);else return _}return null}function tn(n,t,e,i){let s=n.a,r=n.b,a=n.c,o=t,l=t+1,c=t+2;e&&(o=e.getX(o),l=e.getX(l),c=e.getX(c)),s.x=i.getX(o),s.y=i.getY(o),s.z=i.getZ(o),r.x=i.getX(l),r.y=i.getY(l),r.z=i.getZ(l),a.x=i.getX(c),a.y=i.getY(c),a.z=i.getZ(c)}function ry(n,t,e,i,s,r,a,o){let{geometry:l,_indirectBuffer:c}=n;for(let h=i,u=i+s;h<u;h++)co(l,t,e,h,r,a,o)}function ay(n,t,e,i,s,r,a){let{geometry:o,_indirectBuffer:l}=n,c=1/0,h=null;for(let u=i,f=i+s;u<f;u++){let d;d=co(o,t,e,u,null,r,a),d&&d.distance<c&&(h=d,c=d.distance)}return h}function oy(n,t,e,i,s,r,a){let{geometry:o}=e,{index:l}=o,c=o.attributes.position;for(let h=n,u=t+n;h<u;h++){let f;if(f=h,tn(a,f*3,l,c),a.needsUpdate=!0,i(a,f,s,r))return!0}return!1}function ly(n,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=n.geometry,i=e.index?e.index.array:null,s=e.attributes.position,r,a,o,l,c=0,h=n._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],a=new Uint32Array(r),o=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(f,d,p=!1){let y=f*2;if(we(y,o)){let g=Fe(f,a),m=Ge(y,o),_=1/0,M=1/0,v=1/0,w=-1/0,b=-1/0,x=-1/0;for(let S=3*g,A=3*(g+m);S<A;S++){let T=i[S],E=s.getX(T),I=s.getY(T),R=s.getZ(T);E<_&&(_=E),E>w&&(w=E),I<M&&(M=I),I>b&&(b=I),R<v&&(v=R),R>x&&(x=R)}return l[f+0]!==_||l[f+1]!==M||l[f+2]!==v||l[f+3]!==w||l[f+4]!==b||l[f+5]!==x?(l[f+0]=_,l[f+1]=M,l[f+2]=v,l[f+3]=w,l[f+4]=b,l[f+5]=x,!0):!1}else{let g=Le(f),m=Ne(f,a),_=p,M=!1,v=!1;if(t){if(!_){let T=g/8+d/32,E=m/8+d/32;M=t.has(T),v=t.has(E),_=!M&&!v}}else M=!0,v=!0;let w=_||M,b=_||v,x=!1;w&&(x=u(g,d,_));let S=!1;b&&(S=u(m,d,_));let A=x||S;if(A)for(let T=0;T<3;T++){let E=g+T,I=m+T,R=l[E],L=l[E+3],D=l[I],H=l[I+3];l[f+T]=R<D?R:D,l[f+T+3]=L>H?L:H}return A}}}function Vn(n,t,e,i,s){let r,a,o,l,c,h,u=1/e.direction.x,f=1/e.direction.y,d=1/e.direction.z,p=e.origin.x,y=e.origin.y,g=e.origin.z,m=t[n],_=t[n+3],M=t[n+1],v=t[n+3+1],w=t[n+2],b=t[n+3+2];return u>=0?(r=(m-p)*u,a=(_-p)*u):(r=(_-p)*u,a=(m-p)*u),f>=0?(o=(M-y)*f,l=(v-y)*f):(o=(v-y)*f,l=(M-y)*f),r>l||o>a||((o>r||isNaN(r))&&(r=o),(l<a||isNaN(a))&&(a=l),d>=0?(c=(w-g)*d,h=(b-g)*d):(c=(b-g)*d,h=(w-g)*d),r>h||c>a)?!1:((c>r||r!==r)&&(r=c),(h<a||a!==a)&&(a=h),r<=s&&a>=i)}function cy(n,t,e,i,s,r,a,o){let{geometry:l,_indirectBuffer:c}=n;for(let h=i,u=i+s;h<u;h++){let f=c?c[h]:h;co(l,t,e,f,r,a,o)}}function uy(n,t,e,i,s,r,a){let{geometry:o,_indirectBuffer:l}=n,c=1/0,h=null;for(let u=i,f=i+s;u<f;u++){let d;d=co(o,t,e,l?l[u]:u,null,r,a),d&&d.distance<c&&(h=d,c=d.distance)}return h}function hy(n,t,e,i,s,r,a){let{geometry:o}=e,{index:l}=o,c=o.attributes.position;for(let h=n,u=t+n;h<u;h++){let f;if(f=e.resolveTriangleIndex(h),tn(a,f*3,l,c),a.needsUpdate=!0,i(a,f,s,r))return!0}return!1}function fy(n,t,e,i,s,r,a){me.setBuffer(n._roots[t]),Vn(0,me.float32Array,i,r,a)&&dm(0,n,e,i,s,r,a),me.clearBuffer()}function dm(n,t,e,i,s,r,a){let{float32Array:o,uint16Array:l,uint32Array:c}=me,h=n*2;if(we(h,l)){let f=Fe(n,c),d=Ge(h,l);ry(t,e,i,f,d,s,r,a)}else{let f=Le(n);Vn(f,o,i,r,a)&&dm(f,t,e,i,s,r,a);let d=Ne(n,c);Vn(d,o,i,r,a)&&dm(d,t,e,i,s,r,a)}}var kT=["x","y","z"];function dy(n,t,e,i,s,r){me.setBuffer(n._roots[t]);let a=null;return Vn(0,me.float32Array,i,s,r)&&(a=pm(0,n,e,i,s,r)),me.clearBuffer(),a}function pm(n,t,e,i,s,r){let{float32Array:a,uint16Array:o,uint32Array:l}=me,c=n*2;if(we(c,o)){let u=Fe(n,l),f=Ge(c,o);return ay(t,e,i,u,f,s,r)}else{let u=eo(n,l),f=kT[u],p=i.direction[f]>=0,y,g;p?(y=Le(n),g=Ne(n,l)):(y=Ne(n,l),g=Le(n));let _=Vn(y,a,i,s,r)?pm(y,t,e,i,s,r):null;if(_){let w=_.point[f];if(p?w<=a[g+u]:w>=a[g+u+3])return _}let v=Vn(g,a,i,s,r)?pm(g,t,e,i,s,r):null;return _&&v?_.distance<=v.distance?_:v:_||v||null}}var pf=new ve,uo=new Ln,ho=new Ln,Jl=new Lt,py=new hn,mf=new hn;function my(n,t,e,i){me.setBuffer(n._roots[t]);let s=mm(0,n,e,i);return me.clearBuffer(),s}function mm(n,t,e,i,s=null){let{float32Array:r,uint16Array:a,uint32Array:o}=me,l=n*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),py.set(e.boundingBox.min,e.boundingBox.max,i),s=py),we(l,a)){let h=t.geometry,u=h.index,f=h.attributes.position,d=e.index,p=e.attributes.position,y=Fe(n,o),g=Ge(l,a);if(Jl.copy(i).invert(),e.boundsTree)return Ye(n,r,mf),mf.matrix.copy(Jl),mf.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:_=>mf.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(i),_.b.applyMatrix4(i),_.c.applyMatrix4(i),_.needsUpdate=!0;for(let M=y*3,v=(g+y)*3;M<v;M+=3)if(tn(ho,M,u,f),ho.needsUpdate=!0,_.intersectsTriangle(ho))return!0;return!1}});{let m=fr(e);for(let _=y*3,M=(g+y)*3;_<M;_+=3){tn(uo,_,u,f),uo.a.applyMatrix4(Jl),uo.b.applyMatrix4(Jl),uo.c.applyMatrix4(Jl),uo.needsUpdate=!0;for(let v=0,w=m*3;v<w;v+=3)if(tn(ho,v,d,p),ho.needsUpdate=!0,uo.intersectsTriangle(ho))return!0}}}else{let h=Le(n),u=Ne(n,o);return Ye(h,r,pf),!!(s.intersectsBox(pf)&&mm(h,t,e,i,s)||(Ye(u,r,pf),s.intersectsBox(pf)&&mm(u,t,e,i,s)))}}var gf=new Lt,gm=new hn,Kl=new hn,zT=new U,VT=new U,HT=new U,GT=new U;function gy(n,t,e,i={},s={},r=0,a=1/0){t.boundingBox||t.computeBoundingBox(),gm.set(t.boundingBox.min,t.boundingBox.max,e),gm.needsUpdate=!0;let o=n.geometry,l=o.attributes.position,c=o.index,h=t.attributes.position,u=t.index,f=ni.getPrimitive(),d=ni.getPrimitive(),p=zT,y=VT,g=null,m=null;s&&(g=HT,m=GT);let _=1/0,M=null,v=null;return gf.copy(e).invert(),Kl.matrix.copy(gf),n.shapecast({boundsTraverseOrder:w=>gm.distanceToBox(w),intersectsBounds:(w,b,x)=>x<_&&x<a?(b&&(Kl.min.copy(w.min),Kl.max.copy(w.max),Kl.needsUpdate=!0),!0):!1,intersectsRange:(w,b)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:S=>Kl.distanceToBox(S),intersectsBounds:(S,A,T)=>T<_&&T<a,intersectsRange:(S,A)=>{for(let T=S,E=S+A;T<E;T++){tn(d,3*T,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let I=w,R=w+b;I<R;I++){tn(f,3*I,c,l),f.needsUpdate=!0;let L=f.distanceToTriangle(d,p,g);if(L<_&&(y.copy(p),m&&m.copy(g),_=L,M=I,v=T),L<r)return!0}}}});{let x=fr(t);for(let S=0,A=x;S<A;S++){tn(d,3*S,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let T=w,E=w+b;T<E;T++){tn(f,3*T,c,l),f.needsUpdate=!0;let I=f.distanceToTriangle(d,p,g);if(I<_&&(y.copy(p),m&&m.copy(g),_=I,M=T,v=S),I<r)return!0}}}}}),ni.releasePrimitive(f),ni.releasePrimitive(d),_===1/0?null:(i.point?i.point.copy(y):i.point=y.clone(),i.distance=_,i.faceIndex=M,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(gf),y.applyMatrix4(gf),s.distance=y.sub(s.point).length(),s.faceIndex=v),i)}function xy(n,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=n.geometry,i=e.index?e.index.array:null,s=e.attributes.position,r,a,o,l,c=0,h=n._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],a=new Uint32Array(r),o=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(f,d,p=!1){let y=f*2;if(we(y,o)){let g=Fe(f,a),m=Ge(y,o),_=1/0,M=1/0,v=1/0,w=-1/0,b=-1/0,x=-1/0;for(let S=g,A=g+m;S<A;S++){let T=3*n.resolveTriangleIndex(S);for(let E=0;E<3;E++){let I=T+E;I=i?i[I]:I;let R=s.getX(I),L=s.getY(I),D=s.getZ(I);R<_&&(_=R),R>w&&(w=R),L<M&&(M=L),L>b&&(b=L),D<v&&(v=D),D>x&&(x=D)}}return l[f+0]!==_||l[f+1]!==M||l[f+2]!==v||l[f+3]!==w||l[f+4]!==b||l[f+5]!==x?(l[f+0]=_,l[f+1]=M,l[f+2]=v,l[f+3]=w,l[f+4]=b,l[f+5]=x,!0):!1}else{let g=Le(f),m=Ne(f,a),_=p,M=!1,v=!1;if(t){if(!_){let T=g/8+d/32,E=m/8+d/32;M=t.has(T),v=t.has(E),_=!M&&!v}}else M=!0,v=!0;let w=_||M,b=_||v,x=!1;w&&(x=u(g,d,_));let S=!1;b&&(S=u(m,d,_));let A=x||S;if(A)for(let T=0;T<3;T++){let E=g+T,I=m+T,R=l[E],L=l[E+3],D=l[I],H=l[I+3];l[f+T]=R<D?R:D,l[f+T+3]=L>H?L:H}return A}}}function yy(n,t,e,i,s,r,a){me.setBuffer(n._roots[t]),Vn(0,me.float32Array,i,r,a)&&xm(0,n,e,i,s,r,a),me.clearBuffer()}function xm(n,t,e,i,s,r,a){let{float32Array:o,uint16Array:l,uint32Array:c}=me,h=n*2;if(we(h,l)){let f=Fe(n,c),d=Ge(h,l);cy(t,e,i,f,d,s,r,a)}else{let f=Le(n);Vn(f,o,i,r,a)&&xm(f,t,e,i,s,r,a);let d=Ne(n,c);Vn(d,o,i,r,a)&&xm(d,t,e,i,s,r,a)}}var WT=["x","y","z"];function _y(n,t,e,i,s,r){me.setBuffer(n._roots[t]);let a=null;return Vn(0,me.float32Array,i,s,r)&&(a=ym(0,n,e,i,s,r)),me.clearBuffer(),a}function ym(n,t,e,i,s,r){let{float32Array:a,uint16Array:o,uint32Array:l}=me,c=n*2;if(we(c,o)){let u=Fe(n,l),f=Ge(c,o);return uy(t,e,i,u,f,s,r)}else{let u=eo(n,l),f=WT[u],p=i.direction[f]>=0,y,g;p?(y=Le(n),g=Ne(n,l)):(y=Ne(n,l),g=Le(n));let _=Vn(y,a,i,s,r)?ym(y,t,e,i,s,r):null;if(_){let w=_.point[f];if(p?w<=a[g+u]:w>=a[g+u+3])return _}let v=Vn(g,a,i,s,r)?ym(g,t,e,i,s,r):null;return _&&v?_.distance<=v.distance?_:v:_||v||null}}var xf=new ve,fo=new Ln,po=new Ln,jl=new Lt,vy=new hn,yf=new hn;function My(n,t,e,i){me.setBuffer(n._roots[t]);let s=_m(0,n,e,i);return me.clearBuffer(),s}function _m(n,t,e,i,s=null){let{float32Array:r,uint16Array:a,uint32Array:o}=me,l=n*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),vy.set(e.boundingBox.min,e.boundingBox.max,i),s=vy),we(l,a)){let h=t.geometry,u=h.index,f=h.attributes.position,d=e.index,p=e.attributes.position,y=Fe(n,o),g=Ge(l,a);if(jl.copy(i).invert(),e.boundsTree)return Ye(n,r,yf),yf.matrix.copy(jl),yf.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:_=>yf.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(i),_.b.applyMatrix4(i),_.c.applyMatrix4(i),_.needsUpdate=!0;for(let M=y,v=g+y;M<v;M++)if(tn(po,3*t.resolveTriangleIndex(M),u,f),po.needsUpdate=!0,_.intersectsTriangle(po))return!0;return!1}});{let m=fr(e);for(let _=y,M=g+y;_<M;_++){let v=t.resolveTriangleIndex(_);tn(fo,3*v,u,f),fo.a.applyMatrix4(jl),fo.b.applyMatrix4(jl),fo.c.applyMatrix4(jl),fo.needsUpdate=!0;for(let w=0,b=m*3;w<b;w+=3)if(tn(po,w,d,p),po.needsUpdate=!0,fo.intersectsTriangle(po))return!0}}}else{let h=Le(n),u=Ne(n,o);return Ye(h,r,xf),!!(s.intersectsBox(xf)&&_m(h,t,e,i,s)||(Ye(u,r,xf),s.intersectsBox(xf)&&_m(u,t,e,i,s)))}}var _f=new Lt,vm=new hn,Ql=new hn,XT=new U,qT=new U,YT=new U,$T=new U;function Sy(n,t,e,i={},s={},r=0,a=1/0){t.boundingBox||t.computeBoundingBox(),vm.set(t.boundingBox.min,t.boundingBox.max,e),vm.needsUpdate=!0;let o=n.geometry,l=o.attributes.position,c=o.index,h=t.attributes.position,u=t.index,f=ni.getPrimitive(),d=ni.getPrimitive(),p=XT,y=qT,g=null,m=null;s&&(g=YT,m=$T);let _=1/0,M=null,v=null;return _f.copy(e).invert(),Ql.matrix.copy(_f),n.shapecast({boundsTraverseOrder:w=>vm.distanceToBox(w),intersectsBounds:(w,b,x)=>x<_&&x<a?(b&&(Ql.min.copy(w.min),Ql.max.copy(w.max),Ql.needsUpdate=!0),!0):!1,intersectsRange:(w,b)=>{if(t.boundsTree){let x=t.boundsTree;return x.shapecast({boundsTraverseOrder:S=>Ql.distanceToBox(S),intersectsBounds:(S,A,T)=>T<_&&T<a,intersectsRange:(S,A)=>{for(let T=S,E=S+A;T<E;T++){let I=x.resolveTriangleIndex(T);tn(d,3*I,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let R=w,L=w+b;R<L;R++){let D=n.resolveTriangleIndex(R);tn(f,3*D,c,l),f.needsUpdate=!0;let H=f.distanceToTriangle(d,p,g);if(H<_&&(y.copy(p),m&&m.copy(g),_=H,M=R,v=T),H<r)return!0}}}})}else{let x=fr(t);for(let S=0,A=x;S<A;S++){tn(d,3*S,u,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let T=w,E=w+b;T<E;T++){let I=n.resolveTriangleIndex(T);tn(f,3*I,c,l),f.needsUpdate=!0;let R=f.distanceToTriangle(d,p,g);if(R<_&&(y.copy(p),m&&m.copy(g),_=R,M=T,v=S),R<r)return!0}}}}}),ni.releasePrimitive(f),ni.releasePrimitive(d),_===1/0?null:(i.point?i.point.copy(y):i.point=y.clone(),i.distance=_,i.faceIndex=M,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(_f),y.applyMatrix4(_f),s.distance=y.sub(s.point).length(),s.faceIndex=v),i)}function Mm(n,t,e){return n===null?null:(n.point.applyMatrix4(t.matrixWorld),n.distance=n.point.distanceTo(e.ray.origin),n.object=t,n)}var vf=new hn,Mf=new Ps,by=new U,wy=new Lt,Ty=new U,Sm=["getX","getY","getZ"],Sf=class n extends cf{static serialize(t,e={}){e={cloneBuffers:!0,...e};let i=t.geometry,s=t._roots,r=t._indirectBuffer,a=i.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(o.roots=s.map(l=>l.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=r?r.slice():null):(o.roots=s,o.index=a?a.array:null,o.indirectBuffer=r),o}static deserialize(t,e,i={}){i={setIndex:!0,indirect:!!t.indirectBuffer,...i};let{index:s,roots:r,indirectBuffer:a}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let o=new n(e,{...i,[Wl]:!0});if(o._roots=r,o._indirectBuffer=a||null,i.setIndex){let c=e.getIndex();if(c===null){let h=new Ve(t.index,1,!1);e.setIndex(h)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return o;function l(c){for(let h=0;h<c.length;h++){let u=c[h],f=new Uint32Array(u),d=new Uint16Array(u);for(let p=0,y=u.byteLength/32;p<y;p++){let g=8*p,m=2*g;we(m,d)||(f[g+6]=f[g+6]/8-p)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,i){let s=this.geometry,r=this._indirectBuffer,a=s.attributes.position,o=s.index?s.index.array:null,c=(r?r[t]:t)*3,h=c+0,u=c+1,f=c+2;o&&(h=o[h],u=o[u],f=o[f]);for(let d=0;d<3;d++){let p=a[Sm[d]](h),y=a[Sm[d]](u),g=a[Sm[d]](f),m=p;y<m&&(m=y),g<m&&(m=g);let _=p;y>_&&(_=y),g>_&&(_=g),e[i+d]=m,e[i+d+3]=_}return e}computePrimitiveBounds(t,e,i){let s=this.geometry,r=this._indirectBuffer,a=s.attributes.position,o=s.index?s.index.array:null,l=a.normalized;if(t<0||e+t-i.offset>i.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=a.array,h=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let f=["getX","getY","getZ"],d=i.offset;for(let p=t,y=t+e;p<y;p++){let m=(r?r[p]:p)*3,_=(p-d)*6,M=m+0,v=m+1,w=m+2;o&&(M=o[M],v=o[v],w=o[w]),l||(M=M*u+h,v=v*u+h,w=w*u+h);for(let b=0;b<3;b++){let x,S,A;l?(x=a[f[b]](M),S=a[f[b]](v),A=a[f[b]](w)):(x=c[M+b],S=c[v+b],A=c[w+b]);let T=x;S<T&&(T=S),A<T&&(T=A);let E=x;S>E&&(E=S),A>E&&(E=A);let I=(E-T)/2,R=b*2;i[_+R+0]=T+I,i[_+R+1]=I+(Math.abs(T)+I)*to}}return i}raycastObject3D(t,e,i=[]){let{material:s}=t;if(s===void 0)return;wy.copy(t.matrixWorld).invert(),Mf.copy(e.ray).applyMatrix4(wy),Ty.setFromMatrixScale(t.matrixWorld),by.copy(Mf.direction).multiply(Ty);let r=by.length(),a=e.near/r,o=e.far/r;if(e.firstHitOnly===!0){let l=this.raycastFirst(Mf,s,a,o);l=Mm(l,t,e),l&&i.push(l)}else{let l=this.raycast(Mf,s,a,o);for(let c=0,h=l.length;c<h;c++){let u=Mm(l[c],t,e);u&&i.push(u)}}return i}refit(t=null){return(this.indirect?xy:ly)(this,t)}raycast(t,e=Wi,i=0,s=1/0){let r=this._roots,a=[],o=this.indirect?yy:fy;for(let l=0,c=r.length;l<c;l++)o(this,l,e,t,a,i,s);return a}raycastFirst(t,e=Wi,i=0,s=1/0){let r=this._roots,a=null,o=this.indirect?_y:dy;for(let l=0,c=r.length;l<c;l++){let h=o(this,l,e,t,i,s);h!=null&&(a==null||h.distance<a.distance)&&(a=h)}return a}intersectsGeometry(t,e){let i=!1,s=this._roots,r=this.indirect?My:my;for(let a=0,o=s.length;a<o&&(i=r(this,a,t,e),!i);a++);return i}shapecast(t){let e=ni.getPrimitive(),i=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?hy:oy});return ni.releasePrimitive(e),i}bvhcast(t,e,i){let{intersectsRanges:s,intersectsTriangles:r}=i,a=ni.getPrimitive(),o=this.geometry.index,l=this.geometry.attributes.position,c=ni.getPrimitive(),h=t.geometry.index,u=t.geometry.attributes.position;if(r){if(!(t instanceof n))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let f=(d,p,y,g,m,_,M,v)=>{for(let w=y,b=y+g;w<b;w++){let x=t.resolveTriangleIndex(w);tn(c,x*3,h,u),c.a.applyMatrix4(e),c.b.applyMatrix4(e),c.c.applyMatrix4(e),c.needsUpdate=!0;for(let S=d,A=d+p;S<A;S++){let T=this.resolveTriangleIndex(S);if(tn(a,T*3,o,l),a.needsUpdate=!0,r(a,c,T,x,m,_,M,v))return!0}}return!1};if(s){let d=s;s=function(p,y,g,m,_,M,v,w){return d(p,y,g,m,_,M,v,w)?!0:f(p,y,g,m,_,M,v,w)}}else s=f}return super.bvhcast(t,e,{intersectsRanges:s})}intersectsBox(t,e){return vf.set(t.min,t.max,e),vf.needsUpdate=!0,this.shapecast({intersectsBounds:i=>vf.intersectsBox(i),intersectsTriangle:i=>vf.intersectsTriangle(i)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,i={},s={},r=0,a=1/0){return(this.indirect?Sy:gy)(this,t,e,i,s,r,a)}closestPointToPoint(t,e={},i=0,s=1/0){return Qx(this,t,e,i,s)}};var MI=parseInt("188")>=166,mo={Mesh:ne.prototype.raycast,Line:tr.prototype.raycast,LineSegments:Fa.prototype.raycast,LineLoop:Oa.prototype.raycast,Points:Ba.prototype.raycast,BatchedMesh:rl.prototype.raycast},Nn=new ne,bf=[];function Ay(n,t){if(this.isBatchedMesh)ZT.call(this,n,t);else{let{geometry:e}=this;if(e.boundsTree)e.boundsTree.raycastObject3D(this,n,t);else{let i;if(this instanceof ne)i=mo.Mesh;else if(this instanceof Fa)i=mo.LineSegments;else if(this instanceof Oa)i=mo.LineLoop;else if(this instanceof tr)i=mo.Line;else if(this instanceof Ba)i=mo.Points;else throw new Error("BVH: Fallback raycast function not found.");i.call(this,n,t)}}}function ZT(n,t){if(this.boundsTrees){let e=this.boundsTrees,i=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,r=this.matrixWorld;Nn.material=this.material,Nn.geometry=this.geometry;let a=Nn.geometry.boundsTree,o=Nn.geometry.drawRange;Nn.geometry.boundingSphere===null&&(Nn.geometry.boundingSphere=new _n);for(let l=0,c=i.length;l<c;l++){if(!this.getVisibleAt(l))continue;let h=i[l].geometryIndex;if(Nn.geometry.boundsTree=e[h],this.getMatrixAt(l,Nn.matrixWorld).premultiply(r),!Nn.geometry.boundsTree){this.getBoundingBoxAt(h,Nn.geometry.boundingBox),this.getBoundingSphereAt(h,Nn.geometry.boundingSphere);let u=s[h];Nn.geometry.setDrawRange(u.start,u.count)}Nn.raycast(n,bf);for(let u=0,f=bf.length;u<f;u++){let d=bf[u];d.object=this,d.batchId=l,t.push(d)}bf.length=0}Nn.geometry.boundsTree=a,Nn.geometry.drawRange=o,Nn.material=null,Nn.geometry=null}else mo.BatchedMesh.call(this,n,t)}var JT={area:0,text:1,arrow:2,scatter:3,pin:4},Ey=n=>n.stand?4:n.kind==="shape"?0:JT[n.kind];function wf(n){let t=n.filter(e=>Number.isFinite(e.z)).sort((e,i)=>e.z-i.z);for(let e of n)if(!Number.isFinite(e.z)){let i=t.length;for(;i&&Ey(t[i-1])>Ey(e);)i--;t.splice(i,0,e)}return t.forEach((e,i)=>{e.z=i}),t}function Cy(n,t,e,i){let s=wf(n),r=s.indexOf(t),a=s.length-1;if(e==="front")return r<a?a:null;if(e==="back")return r>0?0:null;let o=e==="up"?1:-1;for(let l=r+o;l>=0&&l<=a;l+=o)if(i(t,s[l]))return l;return null}function Ry(n,t,e){let i=wf(n);i.splice(i.indexOf(t),1),i.splice(e,0,t),i.forEach((s,r)=>{s.z=r})}var tc=n=>n.alias?"":n.key,Af=n=>{let t={};for(let e in n||{})t[e]=new Set(n[e]);return t};function Yi(n){if(n.lines)return n.lines;let t=0;for(let s of n.parts)s.e0=t,t+=s.edges.length/6;let e=new Float32Array(t*6),i=new Uint32Array(t);return n.parts.forEach((s,r)=>{let a=s.edges.length;for(let o=0;o<a;o++)e[s.e0*6+o]=s.edges[o];i.fill(r,s.e0,s.e0+a/6)}),n.lines={n:t,pos:e,part:i,id:s=>{let r=n.parts[i[s]];return r.edgeIds[s-r.e0]}}}function Py(n,t,e,i){let s=Yi(n),r={};for(let o of e){let l=tc(n.parts[s.part[o]]);(r[l]=r[l]||[]).push(s.id(o))}let a={...t};for(let o in r){let l=new Set(a[o]);for(let c of r[o])i?l.add(c):l.delete(c);l.size?a[o]=[...l]:delete a[o]}return a}var go=(n,t)=>(n=Math.imul(n^t,2654435761),n^n>>>15),Tf=(n,t,e=0)=>{let i=Math.round(n[t]*1e3),s=Math.round(n[t+1]*1e3),r=Math.round(n[t+2]*1e3);return(go(go(go(e+17,i),s),r)>>>6)*67108864+(go(go(go(e+9176,r),i),s)>>>6)},bm=(n,t,e)=>Tf(n,t*6,e)+Tf(n,t*6+3,e),Iy=(n,t)=>{let e=n[t*6+3]-n[t*6],i=n[t*6+4]-n[t*6+1],s=n[t*6+5]-n[t*6+2],r=Math.hypot(e,i,s)||1e-9;return[e/r,i/r,s/r,r]};function Ly(n){let t=16;for(;t<n*2;)t*=2;let e=new Float64Array(t),i=new Int32Array(t).fill(-1),s=0,r=a=>{let o=a%4294967291&t-1;for(;i[o]>=0&&e[o]!==a;)o=o+1&t-1;return o};return{get:a=>i[r(a)],add:a=>{let o=r(a);return i[o]<0&&(e[o]=a,i[o]=s++),i[o]}}}function KT(n){if(n.end)return n;let t=n.n*2,e=Ly(t);n.end=new Int32Array(t),n.head=new Int32Array(t).fill(-1),n.next=new Int32Array(t);for(let i=0;i<t;i++){let s=e.add(Tf(n.pos,i*3,n.part[i>>1]));n.end[i]=s,n.next[i]=n.head[s],n.head[s]=i}return n}function wm(n,t,e=()=>!0){let i=KT(n).pos,s=[t],r=new Set(s);for(let a of[0,1]){let o=t,l=a;for(;;){let c=-1,h=-2,u=0,f=o*6,d=l?1:-1,p=(i[f+3]-i[f])*d,y=(i[f+4]-i[f+1])*d,g=(i[f+5]-i[f+2])*d,m=Math.sqrt(p*p+y*y+g*g)||1e-9;for(let _=n.head[n.end[o*2+l]];_>=0;_=n.next[_]){let M=_>>1;if(M===o||!e(M))continue;u++;let v=M*6,w=_&1?-1:1,b=(i[v+3]-i[v])*w,x=(i[v+4]-i[v+1])*w,S=(i[v+5]-i[v+2])*w,A=(p*b+y*x+g*S)/(m*(Math.sqrt(b*b+x*x+S*S)||1e-9));A>h&&(h=A,c=_)}if(c<0||h<(u===1?.855:.9999)||r.has(c>>1))break;o=c>>1,l=c&1?0:1,r.add(o),s.push(o)}}return s}function Tm(n,t,e){let i=new Set(t);for(let s of t.slice(0,60)){let r=n.pos,a=s*6,o=Iy(r,s);for(let l of e){if(i.has(l))continue;let c=!0;for(let h of[l*6,l*6+3]){let u=r[h]-r[a],f=r[h+1]-r[a+1],d=r[h+2]-r[a+2],p=u*o[0]+f*o[1]+d*o[2];if(p<-.002||p>o[3]+.002||Math.hypot(u-p*o[0],f-p*o[1],d-p*o[2])>.002){c=!1;break}}c&&i.add(l)}}return[...i]}function Ny(n,t,e){let i=new Set(t.map(r=>bm(n.pos,r))),s=new Set(t);for(let r of e)i.has(bm(n.pos,r))&&s.add(r);return[...s]}function Dy(n){let t=Yi(n);if(t.kind)return t;let e=t.n,i=n.pos,s=Ly(e),r=new Int32Array(e),a=new Int32Array(e).fill(-1),o=new Uint8Array(e),l=new Float32Array(e*3),c=new Uint8Array(e);for(let y=0;y<e;y++)r[y]=s.add(bm(t.pos,y,t.part[y]));let h=new Int32Array(e).fill(-1),u=[0,0,0];for(let y=0;y<n.tris;y++){let g=y*9,m=n.triFace[y],_=n.faces[m],M=!1,v,w,b;for(let x=0;x<3;x++)u[x]=Tf(i,g+x*3,_.part);for(let x=0;x<3;x++){let S=s.get(u[x]+u[(x+1)%3]);if(!(S<0||h[S]===m||a[S]===m)){if(h[S]=m,!M){M=!0;let A=i[g+3]-i[g],T=i[g+4]-i[g+1],E=i[g+5]-i[g+2],I=i[g+6]-i[g],R=i[g+7]-i[g+1],L=i[g+8]-i[g+2];v=T*L-E*R,w=E*I-A*L,b=A*R-T*I;let D=Math.sqrt(v*v+w*w+b*b)||1e-9;v/=D,w/=D,b/=D}o[S]?o[S]===1&&(c[S]=+(n.faces[a[S]].color===_.color&&Math.abs(l[S*3]*v+l[S*3+1]*w+l[S*3+2]*b)>.99999)):(a[S]=m,l[S*3]=v,l[S*3+1]=w,l[S*3+2]=b),o[S]<3&&o[S]++}}}let f=new Uint8Array(e),d=new Float32Array(e),p=new Uint8Array(e);for(let y=0;y<e;y++){let g=r[y];f[y]=o[g]?o[g]===2&&c[g]?2:0:1}for(let y=0;y<e;y++)if(!p[y]){let g=wm(t,y),m=0;for(let _ of g)m+=Iy(t.pos,_)[3];for(let _ of g)p[_]||(p[_]=1,d[_]=m)}return t.kind=f,t.len=d,t}var Ef=n=>n.alias?n.alias:n.key.split("/").reduce((t,e)=>(t.push(t.length?t[t.length-1]+"/"+e:e),t),[]);function Am(n){if(n.tree)return n.tree;let t=new Map;return n.parts.forEach((e,i)=>{for(let s of e.alias?[e.key]:Ef(e)){let r=t.get(s);r||t.set(s,r={parts:[],y0:1/0,y1:-1/0}),r.parts.push(i),r.y0=Math.min(r.y0,e.y0),r.y1=Math.max(r.y1,e.y1)}}),n.tree=t}var Uy=n=>n&&n.k>0&&n.k!==1,Em=n=>Object.keys(n).filter(t=>Uy(n[t])).sort().map(t=>t+"="+n[t].k).join("|");function Yr(n,t){if(!Em(t))return n.parts.map(()=>[1,0]);let e=Am(n);return n.parts.map(i=>{let s=1,r=0;if(i.y1<i.y0)return[s,r];for(let a of i.alias?[i.key]:Ef(i).reverse())if(Uy(t[a])){let o=t[a].k,l=e.get(a).y0;s*=o,r=r*o+l*(1-o)}return[s,r]})}function Cf(n,t){let e=n.pos.slice(),i=[...n.min],s=[...n.max];i[1]=1/0,s[1]=-1/0;for(let a=0;a<n.tris;a++){let[o,l]=t[n.faces[n.triFace[a]].part];for(let c=a*9+1;c<a*9+9;c+=3){let h=e[c]=e[c]*o+l;h<i[1]&&(i[1]=h),h>s[1]&&(s[1]=h)}}let r=n.parts.map((a,o)=>{let[l,c]=t[o];return l===1&&!c?a:{...a,y0:a.y0*l+c,y1:a.y1*l+c,edges:a.edges.map((h,u)=>u%3===1?h*l+c:h)}});return{...n,pos:e,parts:r,min:i,max:s,tree:null,lines:null,frames:null}}function ec(n,t,e){let i=Yr(n,t),s=1/0,r=-1/0,a=1/0,o=-1/0;for(let l of e.parts){let c=n.parts[l],[h,u]=i[l];c.y1<c.y0||(s=Math.min(s,c.y0),r=Math.max(r,c.y1),a=Math.min(a,c.y0*h+u),o=Math.max(o,c.y1*h+u))}return{built:Math.max(0,r-s),now:Math.max(0,o-a)}}function Cm(n,t,e,i){let{built:s,now:r}=ec(n,t,e);if(s<.05)return;let a=t[e.k]&&t[e.k].k||1,o=Math.round(a*i/r*1e5)/1e5,l={...t[e.k],k:o};Math.abs(o-1)<1e-4&&delete l.k,Object.keys(l).length?t[e.k]=l:delete t[e.k]}var Rm={arrow:"\u05D7\u05E6\u05D9\u05DD",area:"\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05E0\u05D9\u05DD",shape:"\u05E6\u05D5\u05E8\u05D5\u05EA",tree:"\u05E2\u05E6\u05D9\u05DD",man:"\u05D0\u05E0\u05E9\u05D9\u05DD",pin:"\u05D0\u05D9\u05D9\u05E7\u05D5\u05E0\u05D9\u05DD",text:"\u05D8\u05E7\u05E1\u05D8\u05D9\u05DD"},Fy="m:",Rf=n=>"d:"+(n.kind==="scatter"?n.what:n.kind),Hn=(n,t)=>!!(n.off||t&&t[Rf(n)]);function xo(n,t={}){let e=n.layers.map(s=>!!t["m:"+s]),i=!!t[Fy];return(s,r=-1)=>r<0&&!s.layers.length?i:r>=0&&e[r]||s.layers.some(a=>e[a])}function Oy(n){let t=new Set,e=(i,s)=>{s>=0&&t.add(s),i.layers.forEach(r=>t.add(r)),s<0&&!i.layers.length&&t.add(-1)};return n.faces.forEach(i=>e(n.parts[i.part],i.layer)),n.parts.forEach(i=>{i.edgeLayers&&i.edgeLayers.forEach(s=>e(i,s))}),[...n.layers.map((i,s)=>[s,"m:"+i,i]),[-1,Fy,"\u05DC\u05DC\u05D0 \u05E9\u05DB\u05D1\u05D4"]].filter(i=>t.has(i[0])).map(i=>i.slice(1))}var $i=(n,t,e)=>new U(n,t,e);function Im(n){let t=[0];for(let s=1;s<n.length;s++)t.push(t[s-1]+n[s].distanceTo(n[s-1]));let e=t[t.length-1],i=s=>{let r=1;for(;r<n.length-1&&t[r]<=s*e;)r++;return r};return{getLength:()=>e,getPointAt:s=>{let r=i(s);return n[r-1].clone().lerp(n[r],(s*e-t[r-1])/(t[r]-t[r-1]))},getTangentAt:s=>{let r=i(s);return n[r].clone().sub(n[r-1]).normalize()}}}var pr=(n,t)=>n.straight||(n.pts[t][3]?n.pts[t][3]===1:n.kind==="area");function Lm(n,t,e,i){let s=n.length,r=[];return n.forEach((a,o)=>{if(t[o]||!e||s<3||!i&&(!o||o===s-1))return r.push(a);let l=n[(o+s-1)%s],c=n[(o+1)%s],h=Math.min(a.distanceTo(l),a.distanceTo(c))/2*e;if(h<.001)return r.push(a);let u=a.clone().addScaledVector(l.clone().sub(a).normalize(),h),f=a.clone().addScaledVector(c.clone().sub(a).normalize(),h);for(let d=0;d<=16;d++){let p=d/16;r.push(u.clone().multiplyScalar((1-p)*(1-p)).addScaledVector(a,2*p*(1-p)).addScaledVector(f,p*p))}}),r.filter((a,o)=>!o||a.distanceTo(r[o-1])>.001)}function yo({pts:n,w:t,heads:e,from:i,to:s,flat:r,lift:a,grow:o=0}){if(n.length<2)return null;let l=Im(n),c=l.getLength(),h=Math.min(t*1.25,c*.3),u=h*1.75,f=e===2?u:0,d=e?c-u:c,p=t/2+o,y=[],g=[],m=[],_=[],M=new Yt,v=$i(0,1,0),w=R=>{if(r)return r.clone();let L=R.clone().cross(v).setY(0);return L.lengthSq()<1e-8?$i(1,0,0):L.normalize()},b=(R,L,D,H)=>{let W=kl.clamp(R/c,0,1),tt=l.getTangentAt(W),j=l.getPointAt(W).addScaledVector(tt,R-W*c);j.y+=a,H=H||w(tt),M.lerpColors(i,s,Math.min(1,(e===2?Math.abs(W-.5)*2:W)*1.2));for(let st of[-1,1])y.push(j.x+H.x*L*st,j.y+H.y*L*st,j.z+H.z*L*st),g.push(M.r,M.g,M.b),m.push((R-f)/t,st*L/t,D?1:0)},x=R=>{let L=y.length/3;R.forEach(D=>b(...D));for(let D=1;D<R.length;D++){let H=L+D*2;_.push(H-2,H-1,H,H-1,H+1,H)}},S=[],A=[],T=0;for(let R=1;R<n.length-1;R++){if(T+=n[R].distanceTo(n[R-1]),T<=f||T>=d)continue;let L=w(n[R].clone().sub(n[R-1]).normalize()),D=w(n[R+1].clone().sub(n[R]).normalize()),H=L.clone().add(D),W=Math.sqrt(Math.max(0,(1+L.dot(D))/2));if(W<.3){S.push([T-.001,p,!1,L],[T+.001,p,!1,D]),A.push([T,p]);continue}S.push([T,p,!1,H.normalize().multiplyScalar(1/W)]),A.push([T,p*Math.sqrt(1-W*W)/W])}let E=R=>A.every(([L,D])=>Math.abs(R-L)>D+.001);for(let R=0;R<=40;R++){let L=f+(d-f)*R/40;(!R||R===40||E(L))&&S.push([L,p,!1])}o&&(e||S.push([c+o,p,!1]),e!==2&&S.push([-o,p,!1])),x(S.sort((R,L)=>R[0]-L[0])),e&&x([[d-o,h+o*1.9,!0],[c+o*2,.001,!0]]),e===2&&x([[-o*2,.001,!0],[f+o,h+o*1.9,!0]]);let I=new Ue;return I.setAttribute("position",new jt(y,3)),I.setAttribute("color",new jt(g,3)),I.setAttribute("ds",new jt(m,3)),I.setIndex(_),I}var jT=n=>{let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return()=>(t=Math.imul(t^t>>>15,2246822507)+2654435769|0,(t>>>0)/4294967296)};function zy(n,t){let e=jT(n.seed||n.id),i=n.what==="tree",s=[],r=t.length>1?Im(t.filter((f,d)=>!d||f.distanceTo(t[d-1])>.001)):null,a=r?r.getLength():0,o=a?Math.min(1500,Math.max(1,Math.round(a/n.gap))):0;for(let f=0;f<=o;f++){let d=o?r.getPointAt(f/o):t[0].clone(),p=o?n.gap:0;i?(d.x+=(e()-.5)*p*.15,d.z+=(e()-.5)*p*.15):(d.x+=(e()-.5)*p*1.6,d.z+=(e()-.5)*p*1.6),s.push(new Lt().compose(d,new oi().setFromAxisAngle($i(0,1,0),e()*6.28),$i(1,1,1).multiplyScalar(n.h*(i?.8+e()*.4:.93+e()*.14))))}let l=(f,d,p,y)=>new xl(y,2).translate(f,d,p),c=(f,d,p,y,g,m)=>new Fr(p,y,g,7).rotateX(m*3).translate(f,d,0),h=i?[[new Fr(.022,.026,.5,8).translate(0,.25,0),!1],[new _l(.29,22,16).translate(0,.71,0),!0]]:[[c(-.055,.24,.032,.024,.48,.05),!0],[c(.055,.24,.032,.024,.48,-.05),!0],[new Fr(.1,.068,.37,10).scale(1,1,.62).translate(0,.645,0),!0],[l(0,.845,0,.082).scale(1,1,.62).translate(0,-.03,0),!0],[l(0,.93,0,.062),!0],[c(-.118,.64,.026,.02,.36,-.06),!0],[c(.118,.64,.026,.02,.36,.06),!0]],u=!i&&QT(r,t[0],e,s,o);return h.map(([f,d],p)=>{let y=new il(f,new bi({color:d?n.color:"#5d524a"}),s.length);return s.forEach((g,m)=>y.setMatrixAt(m,g)),y.castShadow=y.receiveShadow=!0,!p&&u&&(y.userData.walk=u),y})}function QT(n,t,e,i,s){if(!n){let o=e()*6.28,l=$i(Math.sin(o)*6,0,Math.cos(o)*6);n=Im([t.clone().sub(l),t.clone().add(l)])}let r=n.getLength(),a=i.map((o,l)=>s?l/s*r:r/2);return{path:n,at:a,off:i.map((o,l)=>$i().setFromMatrixPosition(o).sub(n.getPointAt(a[l]/r)))}}function Nm(n,t,[e,i,s],r,a){let o=document.createElement("canvas"),l=o.getContext("2d"),c=160,h=`600 ${c}px "Segoe UI",Arial,sans-serif`;l.font=h,o.width=Math.min(8e3,Math.ceil(l.measureText(n.text).width)+40),o.height=c*1.4,l.font=h,l.textAlign="center",l.textBaseline="middle",l.direction=/[\u0590-\u06ff]/.test(n.text)?"rtl":"ltr",l.fillStyle="#fff",l.fillText(n.text,o.width/2,o.height/2,o.width);let u=new Ur(o),f=r*1.4,d=f*o.width/o.height,p=[];u.anisotropy=8;let y=(g,m)=>{let _=new ne(g,m);_.matrixAutoUpdate=!1,_.matrix.makeBasis(e,i,s).setPosition(t),_.matrixWorld.copy(_.matrix),_.receiveShadow=!0,p.push(_)};if(n.plate){let g=d/2+f*.1,m=f/2,_=f*.16,M=new Va;M.moveTo(_-g,-m),M.lineTo(g-_,-m),M.quadraticCurveTo(g,-m,g,_-m),M.lineTo(g,m-_),M.quadraticCurveTo(g,m,g-_,m),M.lineTo(_-g,m),M.quadraticCurveTo(-g,m,-g,m-_),M.lineTo(-g,_-m),M.quadraticCurveTo(-g,-m,_-g,-m),y(new yl(M,6),new a({color:n.bg,transparent:!0,depthWrite:!1}))}return y(new Ni(d,f),new a({map:u,color:n.color,transparent:!0,depthWrite:!1})),p}var xs=(n,t,e,i)=>{n.beginPath(),n.arc(t,e,i,0,7),n.fill()},nc=(n,t)=>n.fill(new Path2D(t),"evenodd"),Pf=(n,t,e)=>{n.lineWidth=e,n.lineJoin="round",n.stroke(new Path2D(t))},By=(n,t)=>{let e=62,i=()=>(n.font=`700 ${e}px "Segoe UI",Arial,sans-serif`,n.measureText(t)),s=i();s.width>78&&(e*=78/s.width,s=i()),n.textAlign="center",n.textBaseline="alphabetic",n.fillText(t,0,(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2)},If={},Dm=n=>Promise.all((n||[]).filter(t=>!If[t.id]).map(t=>new Promise(e=>{let i=new Image;i.onload=()=>{If[t.id]={i,tint:t.tint},e()},i.onerror=e,i.src=t.src})));async function Vy(n){let t=await new Promise((d,p)=>{let y=new FileReader;y.onload=()=>d(y.result),y.onerror=p,y.readAsDataURL(n)}),e=await new Promise((d,p)=>{let y=new Image;y.onload=()=>d(y),y.onerror=p,y.src=t}),i=160,s=document.createElement("canvas"),r=s.getContext("2d"),a=e.naturalWidth||i,o=e.naturalHeight||i,l=i/Math.max(a,o);s.width=s.height=i,r.drawImage(e,(i-a*l)/2,(i-o*l)/2,a*l,o*l);let c=r.getImageData((i-a*l)/2,(i-o*l)/2,Math.max(1,Math.floor(a*l)),Math.max(1,Math.floor(o*l))).data,h=0,u=[255,255,255],f=[0,0,0];for(let d=0;d<c.length;d+=4)if(c[d+3]<30)h++;else if(c[d+3]>200)for(let p=0;p<3;p++)u[p]=Math.min(u[p],c[d+p]),f[p]=Math.max(f[p],c[d+p]);return{name:n.name.replace(/\.[^.]*$/,"").slice(0,40),src:s.toDataURL("image/png"),tint:h>c.length/4*.05&&f.every((d,p)=>d-u[p]<40)}}function tA(n,{i:t,tint:e},i){if(!e){n.beginPath(),n.arc(0,0,53,0,7),n.clip(),n.drawImage(t,-53,-53,106,106);return}let s=document.createElement("canvas"),r=s.getContext("2d");s.width=s.height=160,r.drawImage(t,0,0),r.globalCompositeOperation="source-in",r.fillStyle=i,r.fillRect(0,0,160,160),n.drawImage(s,-36,-36,72,72)}var dr={person:["\u05D0\u05D3\u05DD",n=>{xs(n,0,-24,9),xs(n,0,-3,10),n.fillRect(-10,-3,20,17),n.fillRect(-8,8,7,26),n.fillRect(1,8,7,26)}],car:["\u05E8\u05DB\u05D1",n=>{n.beginPath(),[[-31,12],[-31,-1],[-20,-4],[-11,-17],[12,-17],[21,-4],[31,0],[31,12]].forEach((t,e)=>e?n.lineTo(...t):n.moveTo(...t)),n.fill(),xs(n,-17,13,7.5),xs(n,17,13,7.5)}],tree:["\u05E2\u05E5",n=>{xs(n,0,-16,14),xs(n,-12,-3,12),xs(n,12,-3,12),n.fillRect(-3,2,6,28)}],sun:["\u05E9\u05DE\u05E9",n=>{xs(n,0,0,13);for(let t=0;t<8;t++){let e=t*Math.PI/4;n.beginPath(),n.moveTo(20*Math.cos(e),20*Math.sin(e)),n.lineTo(29*Math.cos(e),29*Math.sin(e)),n.stroke()}}],wind:["\u05E8\u05D5\u05D7",n=>{for(let[t,e,i]of[[-9,12,9],[3,20,9]])n.beginPath(),n.moveTo(-28,t),n.lineTo(e,t),n.arc(e,t-i,i,Math.PI/2,-Math.PI*.8,!0),n.stroke();n.beginPath(),n.moveTo(-28,15),n.lineTo(8,15),n.arc(8,23,8,-Math.PI/2,Math.PI*.7),n.stroke()}],entry:["\u05DB\u05E0\u05D9\u05E1\u05D4",n=>{n.beginPath(),[[-22,-13],[0,20],[22,-13]].forEach((t,e)=>e?n.lineTo(...t):n.moveTo(...t)),n.closePath(),n.fill()}],bus:["\u05D0\u05D5\u05D8\u05D5\u05D1\u05D5\u05E1",n=>{nc(n,"M-27-19H27a4 4 0 0 1 4 4V13H-31V-15a4 4 0 0 1 4-4zM-25-13V-1H-11V-13zM-7-13V-1H7V-13zM11-13V-1H25V-13z"),xs(n,-17,14,6.5),xs(n,17,14,6.5)}],train:["\u05E8\u05DB\u05D1\u05EA",n=>{nc(n,"M-11-29H11a9 9 0 0 1 9 9V9a9 9 0 0 1-9 9H-11a9 9 0 0 1-9-9V-20a9 9 0 0 1 9-9zM-13-20V-4H13V-20zM-14 7a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0zM7 7a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0z"),Pf(n,"M-9 20L-17 30M9 20L17 30M-13 25H13",4)}],bike:["\u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD",n=>Pf(n,"M-30 9a11 11 0 1 0 22 0a11 11 0 1 0-22 0zM8 9a11 11 0 1 0 22 0a11 11 0 1 0-22 0zM-19 9L-9-9H12L0 9H-19M-11-15L0 9M19 9L10-18H18M-16-16H-6",4)],moto:["\u05D0\u05D5\u05E4\u05E0\u05D5\u05E2",n=>{Pf(n,"M-29 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0zM11 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0zM20 12L8-19H0",5),nc(n,"M-30-7H-9L-3-12H11L15 0L5 12H-8L-15 1H-26z")}],leaf:["\u05E2\u05DC\u05D4",n=>{nc(n,"M-17 19C-32-10-6-27 27-27C28 6 10 28-12 20L9-7z"),Pf(n,"M-13 18L-23 29",5)}],building:["\u05D1\u05E0\u05D9\u05D9\u05DF",n=>nc(n,"M-18-29H18V28H5V15H-5V28H-18zM-11-22V-15H-4V-22zM4-22V-15H11V-22zM-11-10V-3H-4V-10zM4-10V-3H11V-10zM-11 2V9H-4V2zM4 2V9H11V2z")],star:["\u05DB\u05D5\u05DB\u05D1",n=>{n.beginPath();for(let t=0;t<10;t++){let e=t*Math.PI/5-Math.PI/2,i=t%2?13:32;n.lineTo(i*Math.cos(e),2+i*Math.sin(e))}n.closePath(),n.fill()}],money:["\u05DB\u05E1\u05E3",n=>By(n,"\u20AA")],letter:["\u05D0\u05D5\u05EA",(n,t)=>By(n,t.letter||"\u05D0")]},Pm=n=>{let t=parseInt(n.slice(1),16);return(t>>16)*.3+(t>>8&255)*.59+(t&255)*.11>170};function Lf(n,t){let e=n.fill||(t?n.color:"#ffffff"),i=n.line||(t?"#ffffff":n.color),s=[!n.noFill&&e,!n.noLine&&i,n.color,"#1f2a33"].find(r=>r&&!Pm(r));return{fill:e,line:i,sign:n.noFill||Pm(e)?!n.noLine&&!Pm(i)?i:s:"#ffffff",stem:s}}function Nf(n,t,{fill:e,line:i,sign:s,letter:r}){n.save(),n.translate(n.canvas.width/2,n.canvas.height/2),n.scale(n.canvas.width/128,n.canvas.width/128),n.beginPath(),n.arc(0,0,57,0,7),e&&(n.fillStyle=e,n.fill()),i&&(n.lineWidth=4,n.strokeStyle=i,n.stroke()),n.fillStyle=n.strokeStyle=s,n.lineWidth=5,n.lineCap="round",dr[t]?dr[t][1](n,{letter:r}):If[t]&&tA(n,If[t],s),n.restore()}var ky=(n,t=0)=>Array.from({length:n},(e,i)=>[Math.cos(t+i*2*Math.PI/n)/2,Math.sin(t+i*2*Math.PI/n)/2]),Df={rect:["\u05DE\u05DC\u05D1\u05DF",[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]],circle:["\u05E2\u05D9\u05D2\u05D5\u05DC",ky(72)],tri:["\u05DE\u05E9\u05D5\u05DC\u05E9",[[-.5,-.433],[.5,-.433],[0,.433]]],hex:["\u05DE\u05E9\u05D5\u05E9\u05D4",ky(6)],half:["\u05D7\u05E6\u05D9 \u05E2\u05D9\u05D2\u05D5\u05DC",Array.from({length:37},(n,t)=>[Math.cos(t*Math.PI/36)/2,Math.sin(t*Math.PI/36)/2-.2])],cross:["\u05E4\u05DC\u05D5\u05E1",[[-.17,-.5],[.17,-.5],[.17,-.17],[.5,-.17],[.5,.17],[.17,.17],[.17,.5],[-.17,.5],[-.17,.17],[-.5,.17],[-.5,-.17],[-.17,-.17]]]};function Hy(n){if(n.y>.98||n.lengthSq()<.5)return[$i(1,0,0),$i(0,0,-1),$i(0,1,0)];let t=Math.abs(n.y)>.98?$i(0,0,1):$i(0,1,0).addScaledVector(n,-n.y).normalize();return[t.clone().cross(n),t,n]}function Um(n,t,[e,i,s]){let r=(n.rot||0)*Math.PI/180,a=Math.cos(r),o=Math.sin(r),l=Df[n.shape][1].map(([p,y])=>(p*=n.w,y*=n.d,[p*a-y*o,p*o+y*a])),c=p=>{let y=l[p%l.length];return t.clone().addScaledVector(e,y[0]).addScaledVector(i,y[1])},h=[],u=[],f=[];for(let p of _i.triangulateShape(l.map(y=>new pt(...y)),[]))for(let y of p)h.push(...c(y).toArray()),u.push(s.x,s.y,s.z);l.forEach((p,y)=>f.push(...c(y).toArray(),...c(y+1).toArray()));let d=new Ue;return d.setAttribute("position",new jt(h,3)),d.setAttribute("normal",new jt(u,3)),{body:d,lines:f,low:-Math.min(...l.map(p=>p[1]))}}var re=(n,t,e)=>new U(n,t,e),hi=n=>new Yt(n),ys=hi("#ffffff"),eA=`varying vec2 v;uniform sampler2D dep,nor;uniform mat4 P,Pi;uniform float radius,seed,rows;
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
  gl_FragColor=vec4(o/8.*keep,0.,0.,1.);}`,nA=`uniform sampler2D dep,nor,cut;uniform mat4 P,Pi;uniform vec2 res;uniform float r,seed,wob,cell,cuts;uniform vec3 color;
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
}`,ic=(n,t)=>{let e=1,i=0;for(;n;)e/=t,i+=e*(n%t),n=Math.floor(n/t);return i},iA=192,Uf=class{constructor(t){this.cv=t,this.gl=new Wh({canvas:t,preserveDrawingBuffer:!0}),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=Br,this.scene=new ls,this.scene.background=ys.clone(),this.sun=new wl(16777215,1),this.sun.castShadow=!0;let e=this.gl.capabilities.maxTextureSize>=8192?4096:2048;this.sun.shadow.mapSize.set(e,e),this.amb=new Tl(16777215,1),this.scene.add(this.sun,this.sun.target,this.amb),this.base=new Kn,this.marks=new Kn,this.scene.add(this.base,this.marks),this.ray=new El,this.n=0,this.samples=this.max=+new URLSearchParams(location.search).get("n")||iA;let i="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";this.blend=new dn({depthTest:!1,vertexShader:i,uniforms:{a:{value:null},b:{value:null},k:{value:1}},fragmentShader:"varying vec2 v;uniform sampler2D a,b;uniform float k;void main(){gl_FragColor=mix(texture2D(a,v),texture2D(b,v),k);}"}),this.out=new dn({depthTest:!1,vertexShader:i,uniforms:{a:{value:null},fade:{value:1}},fragmentShader:`varying vec2 v;uniform sampler2D a;uniform float fade;void main(){float s=1.42-1.12*fade,f=fade>0.?smoothstep(s,s+.18+.24*fade,length((v-.5)*2.)):0.;gl_FragColor=vec4(mix(min(texture2D(a,v).rgb,1.),vec3(1.),f),1.);
#include <colorspace_fragment>
}`}),this.solid=new ls,this.aoU={aoMap:{value:null},aoRes:{value:new pt(1,1)},aoK:{value:0}},this.solidU={solidMap:{value:null},solidRes:this.aoU.aoRes},this.aoMat=new dn({depthTest:!1,vertexShader:i,fragmentShader:eA,uniforms:{dep:{value:null},nor:{value:null},P:{value:null},Pi:{value:null},radius:{value:1},seed:{value:0},rows:{value:1}}}),this.quad=new jh(this.blend),this.acc=[]}dispose(t){t.traverse(e=>{e.isInstancedMesh&&e.dispose(),!e.isSprite&&e.geometry&&e.geometry.dispose(),e.material&&(e.material.map&&e.material.map.dispose(),e.material.dispose())}),t.clear()}flat(t){let e=t.onBeforeCompile,i=t.customProgramCacheKey();return Object.assign(t,{transparent:!0,depthTest:!1,depthWrite:!1}),t.onBeforeCompile=s=>{e.call(t,s),Object.assign(s.uniforms,this.solidU),s.fragmentShader=`uniform sampler2D solidMap;uniform vec2 solidRes;
`+s.fragmentShader.replace("void main() {",`void main() {
if(gl_FragCoord.z>texture2D(solidMap,gl_FragCoord.xy/solidRes).r)discard;`)},t.customProgramCacheKey=()=>"flat"+i,t}textured(t){t.vertexShader=`attribute vec2 aU;attribute vec2 aT;attribute vec3 aF;varying vec2 vU;varying vec2 vT;varying vec3 vF;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vU=aU;vT=aT;vF=aF;`),t.fragmentShader=`varying vec2 vU;varying vec2 vT;varying vec3 vF;
`+Io+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(vT.x>-.5)diffuseColor.rgb=mix(diffuseColor.rgb,vF,pattern(floor(vT.x+.5),vU/vT.y));`)}patternPics(t,e,i){let s=i.length,r=48,a=new un(r*s,r,{depthBuffer:!1}),o=new Uint8Array(r*s*r*4),l=u=>{let f=parseInt(u.slice(1),16);return new U((f>>16)/255,(f>>8&255)/255,(f&255)/255)};this.sampler||(this.sampler=new dn({uniforms:{n:{value:1},fg:{value:null},bg:{value:null}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform float n;uniform vec3 fg,bg;"+Io+"void main(){float id=floor(u.x*n),m=0.;vec2 p=vec2(fract(u.x*n),u.y)*3.2;for(int i=0;i<16;i++)m+=pattern(id,p+vec2(mod(float(i),4.),floor(float(i)/4.))/4.*3.2/48.+.02);gl_FragColor=vec4(mix(bg,fg,m/16.),1.);}"}));let c=this.sampler.uniforms;c.n.value=Object.keys($s).length,c.fg.value=l(t),c.bg.value=l(e),this.quad.material=this.sampler;let h=this.gl.getRenderTarget();this.gl.setRenderTarget(a),this.quad.render(this.gl),this.gl.readRenderTargetPixels(a,0,0,r*s,r,o),this.gl.setRenderTarget(h),a.dispose(),i.forEach((u,f)=>{u.width=u.height=r;let d=u.getContext("2d"),p=d.createImageData(r,r);for(let y=0;y<r;y++)p.data.set(o.subarray((y*r*s+f*r)*4,(y*r*s+f*r+r)*4),(r-1-y)*r*4);d.putImageData(p,0,0)})}shaded(t,e,i=""){return t.onBeforeCompile=s=>{Object.assign(s.uniforms,this.aoU),s.fragmentShader=`uniform sampler2D aoMap;uniform vec2 aoRes;uniform float aoK;
`+s.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
{float o=aoK*texture2D(aoMap,gl_FragCoord.xy/aoRes).r;gl_FragColor.rgb*=exp(-o*vec3(2.1,2.2,2.25));}`),e&&e(s)},t.customProgramCacheKey=()=>"ao"+(i||!!e),t}setModel(t){this.m0=this.m=t,this.posed="",this.setPick(),this.diag0=this.diag}setPick(){let t=this.m,e=new Ue;e.setAttribute("position",new Ve(t.pos,3)),this.pick=null,t.tris&&(e.boundsTree=new Sf(e),this.pick=new ne(e,new Mi({side:He})),this.pick.raycast=Ay),this.diag=t.tris?Math.hypot(t.max[0]-t.min[0],t.max[1]-t.min[1],t.max[2]-t.min[2]):100}pose(t){let e=Em(t);e!==this.posed&&(this.posed=e,this.m=e?Cf(this.m0,Yr(this.m0,t)):this.m0,this.setPick())}setCamera(t){this.camData=t;let e=.0254,i=this.m.origin,s=u=>re(u[0]*e-i[0],u[2]*e-i[2],-(u[1]*e-i[1])),r=s(t.eye),a=s(t.target),o=re(t.up[0],t.up[2],-t.up[1]),l=t.w/t.h,c=a.clone().sub(r).normalize(),h=this.m0.tris?re(...[0,1,2].map(u=>(this.m0.min[u]+this.m0.max[u])/2)):re(0,0,0);if(t.persp){let u=r.distanceTo(h)+this.diag0*2+10;this.cam=new Jn(t.fov,l,Math.max(.1,u/2e4),u),this.cam.position.copy(r);let f=this.m.tris?Math.max(1,h.clone().sub(r).dot(c)):r.distanceTo(a);this.unit=2*Math.tan(t.fov*Math.PI/360)*f/100,this.focus=r.clone().addScaledVector(c,f)}else{let u=t.height*e/2,f=this.diag0*1.5+10,d=r.clone().addScaledVector(c,h.clone().sub(r).dot(c)-f);this.cam=new Ls(-u*l,u*l,u,-u,.01,f*2),this.cam.position.copy(d),this.unit=2*u/100,this.focus=d.clone().addScaledVector(c,f)}this.cam.up.copy(o),this.cam.lookAt(this.cam.position.clone().add(c)),this.cam.updateMatrixWorld(),this.cam.updateProjectionMatrix(),this.dir=c,this.reset()}resize(t,e,i){this.W=Math.max(2,Math.round(t)),this.H=Math.max(2,Math.round(e)),this.gl.setPixelRatio(i),this.gl.setSize(this.W,this.H,!1);let s=this.gl.getDrawingBufferSize(new pt),r={type:Ti};[this.rt,this.pre,this.cutRT,this.ao,...this.acc].forEach(a=>a&&a.dispose()),this.pre=new un(s.x,s.y,{...r,minFilter:Ee,magFilter:Ee,depthTexture:new Gi(s.x,s.y,ui)}),this.solidU.solidMap.value=this.pre.depthTexture,this.cutRT=new un(s.x,s.y,{minFilter:Ee,magFilter:Ee,depthTexture:this.pre.depthTexture}),this.ao=new un(s.x,s.y,{minFilter:Ee,magFilter:Ee,depthBuffer:!1}),this.aoU.aoMap.value=this.ao.texture,this.aoU.aoRes.value.copy(s),this.rt=new un(s.x,s.y,r),this.acc=[0,1].map(()=>new un(s.x,s.y,{...r,depthBuffer:!1})),this.reset()}reset(){this.n=0}look(t,e,i){let s=this.m.parts[t],r={},a=o=>{let l=i[o];l&&(r={...r,...l})};return s.alias?s.alias.forEach(a):s.key.split("/").reduce((o,l)=>{let c=o?o+"/"+l:l;return a(c),c},""),e!==null&&a(_o(s,this.m.faces[e])),r}faceInfo(t,e,i=this.used){let s=this.m,r=t.style,a=Object.fromEntries(t.fillTypes.map(c=>[c.id,c])),o=xo(s,e.hide),l=hi(r.base);return s.faces.map((c,h)=>{let u=this.look(c.part,h,e.paint),f=ud(u.t,a),d=o(s.parts[c.part],c.layer)?"h":u.m||"";return d!=="h"&&u.t&&i.add(u.t),{mode:d,top:f?hi(f.color):r.materials&&c.color>=0?new Yt(c.color):l,grad:f&&f.grad,tex:f&&f.tex}})}buildBase(t){this.pose(t.schemes[t.cur].paint);let{m:e}=this,i=t.style,s=t.schemes[t.cur].paint,r=xo(e,t.schemes[t.cur].hide);this.used=new Set,this.dispose(this.base),this.solid.children.forEach(S=>S.material.dispose()),this.solid.clear(),this.shift=[],this.cutScene&&this.dispose(this.cutScene),this.cutScene=null;let a=Yi(e),o=Af(t.cut),l=[];this.seen=[],this.seenCut=[];let c=hi(i.base),h=this.faceInfo(t,t.schemes[t.cur]);this.info=h;let u=[0,0];for(let S=0;S<e.tris;S++){let A=h[e.triFace[S]].mode;A!=="h"&&u[A==="x"?1:0]++}let f=h.some(S=>S.tex&&S.mode!=="h"),d=f&&Cc(e),p=[0,0],y=new Map,g=S=>{let A=y.get(S);return A||y.set(S,A=hi(S)),A},m=u.map(S=>({p:new Float32Array(S*9),c:new Float32Array(S*9),n:new Float32Array(S*9),i:0,...f?{u:new Float32Array(S*6),t:new Float32Array(S*6).fill(-1),f:new Float32Array(S*9)}:{}})),_=re(),M=re(),v=re(),w=c.clone().lerp(ys,.3),b=new Yt;for(let S=0;S<e.tris;S++){let A=e.faces[e.triFace[S]],T=h[e.triFace[S]];if(T.mode==="h")continue;let E=m[T.mode==="x"?1:0],I=e.parts[A.part],R=S*9;_.fromArray(e.pos,R),M.fromArray(e.pos,R+3).sub(_),v.fromArray(e.pos,R+6).sub(_),M.cross(v).normalize();for(let L=0;L<3;L++){for(let D=0;D<3;D++)E.p[E.i+D]=e.pos[R+L*3+D];if(M.toArray(E.n,E.i),T.tex){let D=E.i/3*2;Rc(d,A.part,S,e.pos[R+L*3],e.pos[R+L*3+1],e.pos[R+L*3+2],I.y0,p),E.u[D]=p[0],E.u[D+1]=p[1],E.t[D]=Po(T.tex.p),E.t[D+1]=T.tex.s,g(T.tex.fg).toArray(E.f,E.i)}b.copy(T.top),T.grad&&I.y1-I.y0>.3&&b.lerpColors(w,T.top,(e.pos[R+L*3+1]-I.y0)/(I.y1-I.y0)),b.toArray(E.c,E.i),E.i+=3}}m.forEach((S,A)=>{if(!S.i)return;let T=new Ue;T.setAttribute("position",new Ve(S.p,3)),T.setAttribute("color",new Ve(S.c,3)),T.setAttribute("normal",new Ve(S.n,3)),f&&(T.setAttribute("aU",new Ve(S.u,2)),T.setAttribute("aT",new Ve(S.t,2)),T.setAttribute("aF",new Ve(S.f,3)));let E=new ne(T,new bi({vertexColors:!0,side:He,shadowSide:He,transparent:!!A,opacity:A?.22:1,depthWrite:!A,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));E.castShadow=!A,E.receiveShadow=!0,E.renderOrder=A?8:0,this.base.add(E),A&&f&&(E.material.onBeforeCompile=I=>this.textured(I),E.material.customProgramCacheKey=()=>"tex"),A||(this.shaded(E.material,f?I=>this.textured(I):null,f&&"tex"),this.solid.add(new ne(T,new er({side:He,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}))))});let x=[[],[]];if(e.parts.forEach((S,A)=>{let T=this.look(A,null,s).m;if(T==="h")return;let E=x[T==="x"?1:0],I=S.edgeLayers;if(!I&&r(S))return;let R=o[tc(S)];for(let L=0;L<S.edges.length;L+=6)if(!I||!r(S,I[L/6])){if(R&&R.has(S.edgeIds[L/6])){this.seenCut.push(S.e0+L/6);continue}this.seen.push(S.e0+L/6);for(let D=0;D<6;D++)E.push(S.edges[L+D])}}),i.sketch>0){let[S,A]=this.sketch(x[0],i.sketch),T=-.35*i.sketch;x[0]=S,x[1]=this.sketch(x[1],i.sketch)[0],i.edgeW>0&&(S.length&&this.shift.push([this.line(this.base,S,i.edge,i.edgeW),T]),A.length&&this.shift.push([this.line(this.base,A,hi(i.edge).lerp(ys,.3),Math.max(.4,i.edgeW*.6)),T]))}else i.edgeW>0&&x[0].length&&this.shift.push([this.line(this.base,x[0],i.edge,i.edgeW),0,i.edgeW]);i.edgeW>0&&x[1].length&&this.line(this.base,x[1],hi(i.edge).lerp(ys,.45),Math.max(.6,i.edgeW*.7)),this.outlineOf(i,a,l),this.groundOf(i),this.scene.background.set(i.groundOn?i.ground:"#ffffff"),this.style=i,this.reset()}outlineOf(t,e,i){let s=this.m;if(this.goneOf=[],this.edgeU=null,t.sil>0&&s.tris){this.edgeU={dep:this.solidU.solidMap,nor:{value:null},P:{value:null},Pi:{value:null},res:this.aoU.aoRes,cut:{value:null},cuts:{value:0},r:{value:1},seed:{value:0},wob:{value:0},cell:{value:1},color:{value:hi(t.edge)}};let r=new ne(new Ni(2,2),new dn({vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:nA,uniforms:this.edgeU,transparent:!0,depthTest:!1,depthWrite:!1}));if(r.frustumCulled=!1,r.renderOrder=5,r.name="outline",this.base.add(r),this.seenCut.length){let a=u=>`${Math.round(e.pos[u]*1e3)},${Math.round(e.pos[u+1]*1e3)},${Math.round(e.pos[u+2]*1e3)}`,o=new Set(this.seenCut.flatMap(u=>[a(u*6),a(u*6+3)])),l=new Set;for(let u of this.seen)for(let f of[a(u*6),a(u*6+3)])o.has(f)&&l.add(f);let c=t.sil+1.5,h=c/2*this.unit*100/this.H;for(let u of this.seenCut){let f=re().fromArray(e.pos,u*6),d=re().fromArray(e.pos,u*6+3),p=d.clone().sub(f),y=p.length(),g=l.has(a(u*6))?h:0,m=l.has(a(u*6+3))?h:0;y<=g+m||(p.divideScalar(y),f.addScaledVector(p,g),d.addScaledVector(p,-m),i.push(f.x,f.y,f.z,d.x,d.y,d.z),this.goneOf.push(e.part[u]))}if(i.length){this.cutScene=new ls;let u=this.line(this.cutScene,i,"#ffffff",c);u.material.depthWrite=!1,this.shift.push([u,0,c])}}}}groundOf(t){let e=this.m;if(t.groundOn&&e.tris){let i=Math.max(this.diag*3,200),s=new Ni(i*2,i*2);s.rotateX(-Math.PI/2),s.translate(0,e.min[1]-Math.max(.03,this.diag*2e-4),0);let r=Math.max(this.diag*.9,1),a=new bi({color:t.ground,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:3});this.shaded(a,l=>{l.uniforms.bg={value:hi(t.ground)},l.uniforms.fadeR={value:new pt(r,r*3)},l.vertexShader=`varying vec2 gP;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
gP=position.xz;`),l.fragmentShader=`varying vec2 gP;uniform vec3 bg;uniform vec2 fadeR;
`+l.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=mix(gl_FragColor.rgb,bg,smoothstep(fadeR.x,fadeR.y,length(gP)));`)});let o=new ne(s,a);o.receiveShadow=!0,this.base.add(o),this.solid.add(new ne(s,new er({transparent:!0,opacity:.7,blending:Ns,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:3})))}}sketch(t,e,i=1){let s=[[],[]],r=this.unit*e,a=re().setFromMatrixColumn(this.cam.matrixWorld,0),o=re().setFromMatrixColumn(this.cam.matrixWorld,1),l=re(),c=re(),h=re(),u=re(),f=re(),d=re(),p=t.length/6>6e4,y=p?1:2,g=1,m=()=>(g=Math.imul(g^g>>>15,2246822507)+2654435769|0,(g>>>0)/4294967296*2-1);for(let _=0;_<t.length;_+=6){l.fromArray(t,_),c.fromArray(t,_+3),h.copy(c).sub(l);let M=h.length(),v=h.dot(a),w=h.dot(o),b=Math.hypot(v,w);if(M<1e-6)continue;if(b<M*.02){for(let T=0;T<y;T++)s[T].push(l.x,l.y,l.z,c.x,c.y,c.z);continue}g=Math.imul(Math.round((l.x+c.x)*50),73856093)^Math.imul(Math.round((l.y+c.y)*50),19349663)^Math.imul(Math.round((l.z+c.z)*50),83492791)||1,m(),u.copy(a).multiplyScalar(-w/b).addScaledVector(o,v/b),h.multiplyScalar(1/M);let x=Math.min(r*.32,M*.05),S=Math.min(r*1.1,M*.1)*i,A=p?2:Math.min(8,Math.max(3,Math.ceil(b/this.unit/2.5)));for(let T=0;T<y;T++){let E=-S*(.5+.5*m()),I=M+S*(.5+.5*m()),R=m()*x,L=m()*x,D=m()*x*.8,H=m()*3,W=2+m();for(let tt=0;tt<=A;tt++){let j=tt/A;d.copy(l).addScaledVector(h,E+(I-E)*j).addScaledVector(u,R+(L-R)*j+D*Math.sin(Math.PI*j)+x*.35*Math.sin(H+j*W*6)),tt&&s[T].push(f.x,f.y,f.z,d.x,d.y,d.z),f.copy(d)}}}return s}line(t,e,i,s){let r=new ja;r.setPositions(e);let a=new Kh(r,new Qa({color:i,linewidth:s}));return a.frustumCulled=!1,t.add(a),a}pageScale(t){let e=this.focus,i=this.cam;return i.isPerspectiveCamera?this.unit*Math.max(.02,t.clone().sub(i.position).dot(this.dir)/e.clone().sub(i.position).dot(this.dir)):this.unit}toLocal(t){let e=this.m.origin;return re(t[0]-e[0],t[2]-e[2],-(t[1]-e[1]))}toWorld(t){let e=this.m.origin;return[t.x+e[0],-t.z+e[1],t.y+e[2]]}buildMarks(t,e){this.dispose(this.marks),this.front=[];let i=t.style,s=this.unit,r=s*.06,a=t.schemes[t.cur].hide,o=Object.fromEntries(t.arrowTypes.map(u=>[u.id,u])),l=Object.fromEntries(t.fillTypes.map(u=>[u.id,u])),c=wf(e||t.schemes[t.cur].items),h=c.map(u=>u.kind).lastIndexOf("scatter");c.forEach((u,f)=>{if(!e&&Hn(u,a))return;let d=10+f*.1,p=this.marks.children.length,y={},g=u.pts.map(m=>this.toLocal(m));if(u.kind==="arrow"){let m=o[u.type];if(!m||g.length<2)return;let _=m.width*s,M=u.vertical?0:r*(2+f*.05),v=hi(m.color).lerp(ys,i.fade*(m.heads===2||m.dash!=="solid"?.5:1)),w={pts:Lm(g,g.map((T,E)=>pr(u,E)),u.round??.7),w:_,heads:m.heads,from:v,to:hi(m.color),flat:u.vertical?this.dir.clone().cross(re(0,1,0)).normalize():null,lift:M},b=T=>{let E=new Mi({vertexColors:!0,side:He,...T});return rA(E,m.dash),E},x=yo(w);if(!x)return;if(i.halo&&m.dash==="solid"){let T=new ne(yo({...w,grow:s*.3,from:ys,to:ys}),this.flat(new Mi({vertexColors:!0,side:He})));T.renderOrder=d-.03,this.marks.add(T)}y.grow=T=>{let E=w.pts,I=[],R=0;for(let L=1;L<E.length;L++)R+=E[L].distanceTo(E[L-1]);R*=T;for(let L=0;L<E.length;L++){let D=L?E[L].distanceTo(E[L-1]):0;if(L&&D>=R){I.push(E[L-1].clone().lerp(E[L],D?R/D:1));break}I.push(E[L]),R-=D}return L=>yo({...w,...L,pts:T<1?I:E})},y.halo={grow:s*.3,from:ys,to:ys};let S=new ne(x,this.flat(b({})));S.renderOrder=d,S.userData.id=u.id,this.marks.add(S);let A=new ne(x,b({transparent:!0,opacity:.3,depthFunc:Ca,depthWrite:!1}));A.renderOrder=10+Math.max(f,h)*.1+.03,this.marks.add(A),this.front.push([A,.8])}else if(u.kind==="area"){let m=ud(u.type,l);if(!m||g.length<3)return;g=this.areaLine(u);let _=_i.triangulateShape(g.map(R=>new pt(R.x,-R.z)),[]),M=g.reduce((R,L)=>R.add(L),re(0,0,0)).multiplyScalar(1/g.length),v=new Ue,w=[],b=[],x=Math.max(...g.map(R=>R.distanceTo(M))),S=hi(m.color),A=hi(m.color).lerp(ys,.65),T=new Yt;g.forEach(R=>{w.push(R.x,R.y+r,R.z),(m.grad?T.lerpColors(S,A,R.distanceTo(M)/x):T.copy(S)).toArray(b,b.length)});let E=_.flat();if(m.grad&&sA(g,M)&&(w.push(M.x,M.y+r,M.z),b.push(S.r,S.g,S.b),E=g.flatMap((R,L)=>[L,(L+1)%g.length,g.length])),v.setAttribute("position",new jt(w,3)),v.setAttribute("color",new jt(b,3)),v.setAttribute("normal",new jt(w.map((R,L)=>L%3===1?1:0),3)),v.setIndex(E),m.tex){let R=0,L=0,D=u.pts.map(mt=>this.toLocal(mt));D.forEach((mt,bt)=>{let Rt=mt.distanceTo(D[(bt+1)%D.length]);Rt>L&&(L=Rt,R=bt)});let H=D[R],W=D[(R+1)%D.length].clone().sub(H).divideScalar(L||1),tt=w.length/3,j=[],st=hi(m.tex.fg);for(let mt=0;mt<tt;mt++){let bt=w[mt*3]-H.x,Rt=w[mt*3+2]-H.z;j.push(bt*W.x+Rt*W.z,bt*W.z-Rt*W.x)}v.setAttribute("aU",new jt(j,2)),v.setAttribute("aT",new jt(Array(tt).fill([Po(m.tex.p),m.tex.s]).flat(),2)),v.setAttribute("aF",new jt(Array(tt).fill([st.r,st.g,st.b]).flat(),3))}for(let R=0;R<E.length;R+=3){let[L,D,H]=[0,1,2].map(W=>E[R+W]*3);(w[H]-w[L])*(w[D+2]-w[L+2])-(w[D]-w[L])*(w[H+2]-w[L+2])<0&&([E[R+1],E[R+2]]=[E[R+2],E[R+1]])}v.setIndex(E);let I=new ne(v,new bi({vertexColors:!0,side:He,transparent:!0,opacity:.85,depthWrite:!1}));this.flat(this.shaded(I.material,m.tex?R=>this.textured(R):null,m.tex&&"tex")),I.receiveShadow=!0,I.renderOrder=d,I.userData.id=u.id,this.marks.add(I)}else if(u.kind==="shape"){let m=g[0],_={color:u.fill,side:He},M,v,w=0;if(u.stand){v=this.facing(),M=new Mi({..._,transparent:!0,depthTest:!1,depthWrite:!1}),w=Um(u,m,v).low;let A=u.stem===!1?0:this.pageScale(m)*4;m.copy(this.raise(m,w+A,A,u.noLine?u.fill:u.line,d))}else v=Hy(this.normal(u.n)),m.addScaledVector(v[2],r),M=this.flat(this.shaded(new bi({..._,opacity:.9})));let{body:b,lines:x}=Um(u,m,v);M.visible=!u.noFill;let S=new ne(b,M);if(S.receiveShadow=!u.stand,S.renderOrder=d,S.userData.id=u.id,this.marks.add(S),!u.noLine){let A=this.line(this.marks,x,u.line,u.lw);u.stand?(A.material.transparent=!0,A.material.depthTest=!1):this.flat(A.material),A.renderOrder=d+.02}}else if(u.kind==="scatter")for(let m of zy(u,g))m.userData.id=u.id,m.material.transparent=!0,m.renderOrder=d,this.marks.add(m);else if(u.kind==="text"){if(!u.text)return;let m;if(u.stand){let _=this.pageScale(g[0]),M=u.size*_,v=u.stem===!1?0:_*4,w=this.facing(),b=this.raise(g[0],M*.7+v,v,u.plate?u.bg:u.color,d);m=Nm(u,b,w,M,Mi),m.forEach(x=>{x.material.depthTest=!1})}else{let _=this.normal(u.n),M=g[1].clone().sub(g[0]);if(M.addScaledVector(_,-M.dot(_)),M.lengthSq()<1e-6)return;M.normalize(),M.dot(this.facing()[0])<0&&M.negate(),m=Nm(u,g[0].lerp(g[1],.5).addScaledVector(_,r*2),[M,_.clone().cross(M),_],u.size*s,bi),m.forEach(v=>this.flat(v.material))}m.forEach((_,M)=>{_.userData.id=u.id,_.renderOrder=d+M*.01,this.marks.add(_)})}else if(u.kind==="pin"){let m=Lf(u,i.pin==="solid"),_=this.pageScale(g[0]),M=_*9,v=document.createElement("canvas");v.width=v.height=256,Nf(v.getContext("2d"),u.icon,{...m,fill:!u.noFill&&m.fill,line:!u.noLine&&m.line,letter:u.letter});let w=new Ur(v);w.colorSpace=Zn;let b=new nl(new Ua({map:w,depthTest:!1})),x=g[0];b.position.copy(x).add(re(0,M,0)),b.scale.setScalar(_*7.5),b.renderOrder=d,this.marks.add(b);let S=this.line(this.marks,[x.x,x.y,x.z,x.x,x.y+M-(u.noFill?_*3.4:0),x.z],m.stem,1.4);S.material.depthTest=!1,S.material.transparent=!0,S.renderOrder=d-.03}if(e){let m=new Kn;m.userData={it:u,...y},m.add(...this.marks.children.slice(p)),this.marks.add(m)}}),this.reset()}sunBearing(){return Math.round((Math.atan2(this.dir.x,-this.dir.z)*180/Math.PI+180+42)%360)}areaLine(t){return Lm(t.pts.map(e=>this.toLocal(e)),t.pts.map((e,i)=>pr(t,i)),t.round??.7,!0)}bag(){let{base:t,marks:e,solid:i,shift:s,front:r,edgeU:a,cutScene:o,info:l,m:c,used:h,seen:u,seenCut:f,before:d,onStep:p,style:y}=this;return{base:t,marks:e,solid:i,shift:s,front:r,edgeU:a,cutScene:o,info:l,m:c,used:h,seen:u,seenCut:f,before:d,onStep:p,style:y}}mount(t){this.scene.remove(this.base,this.marks),Object.assign(this,t),this.scene.add(this.base,this.marks),this.reset()}emptyBag(){return{base:new Kn,marks:new Kn,solid:new ls,shift:[],front:[],edgeU:null,cutScene:null,info:null,m:this.m,used:new Set,seen:[],seenCut:[],before:null,onStep:null,style:this.style}}drop(t){this.dispose(t.base),this.dispose(t.marks),t.solid.children.forEach(e=>e.material.dispose()),t.cutScene&&this.dispose(t.cutScene)}step(t){if(this.n>=this.max||!this.cam||!this.rt)return!1;let e=this.style,i=this.n+1;this.onStep&&this.onStep(i);let s=e.shadow*.8,r=e.ao*.8,a=Math.max(1,(s+r)/.93);s/=a,r/=a;let o=!r||i%3===1,l=r?o?(i+2)/3:i-Math.floor((i+2)/3):i,c=ic(l,2),h=2*Math.PI*ic(l,3),u=e.el*Math.PI/180,f=e.az*Math.PI/180,d=re(Math.sin(f)*Math.cos(u),Math.sin(u),-Math.cos(f)*Math.cos(u));if(o){let A=d.clone().cross(re(0,1,0)).normalize(),T=A.clone().cross(d),E=e.blur*.16*Math.sqrt(c);d.addScaledVector(A,E*Math.cos(h)).addScaledVector(T,E*Math.sin(h)).normalize()}else{let A=.04+.96*c,T=Math.sqrt(1-A*A);d.set(T*Math.cos(h),A,T*Math.sin(h))}let p=this.sun,y=this.camData.w/this.camData.h,g=Math.min(this.diag/2+1,this.unit*100*Math.max(1,y)),m=this.m.tris?re(...[0,1,2].map(A=>(this.m.min[A]+this.m.max[A])/2)):re(0,0,0),_=g<this.diag/2?this.focus:m,M=this.diag+g+10,v=p.shadow.camera,w=2*g/p.shadow.mapSize.x;p.target.position.copy(_),p.position.copy(_).addScaledVector(d,M),v.left=v.bottom=-g,v.right=v.top=g,v.near=.1,v.far=M*2,v.updateProjectionMatrix(),v.up.set(Math.cos(i*2.4),.01,Math.sin(i*2.4)),p.shadow.normalBias=w*2.6,p.shadow.bias=-w*.6/(M*2);let b=e.warm||0;p.color.setRGB(1,1-.05*b,1-.12*b),o||p.color.setRGB(1-.06*b,1-.06*b,1),p.intensity=Math.PI*(o?s/Math.sin(u)*(r?3:1):r/.52*1.5),this.amb.intensity=Math.PI*(1-s-r);let x=(A,T)=>{if(this.cam.isPerspectiveCamera){let E=1+T*this.unit/this.focus.distanceTo(this.cam.position);A.scale.setScalar(E),A.position.copy(this.cam.position).multiplyScalar(1-E)}else A.position.copy(this.dir).multiplyScalar(T*this.unit)};if(this.shift.forEach(([A,T,E])=>x(A,T-(E||0)*75/this.H)),this.front.forEach(([A,T])=>x(A,-T)),this.cam.setViewOffset(this.W,this.H,ic(i,5)-.5,ic(i,7)-.5,this.W,this.H),this.aoU.aoK.value=e.face||0,(e.face||this.edgeU||this.marks.children.length)&&(this.gl.setRenderTarget(this.pre),this.gl.setClearColor(0,0),this.gl.render(this.solid,this.cam)),e.face){let A=this.aoMat.uniforms;A.dep.value=this.pre.depthTexture,A.nor.value=this.pre.texture,A.P.value=this.cam.projectionMatrix,A.Pi.value=this.cam.projectionMatrixInverse,A.radius.value=e.reach*this.unit,A.seed.value=i,A.rows.value=this.ao.height,this.quad.material=this.aoMat,this.gl.setRenderTarget(this.ao),this.quad.render(this.gl)}if(this.edgeU){let A=this.edgeU,T=this.pre.height/this.H;if(A.nor.value=this.pre.texture,A.P.value=this.cam.projectionMatrix,A.Pi.value=this.cam.projectionMatrixInverse,A.cuts.value=this.cutScene?1:0,A.cut.value=this.cutRT.texture,this.cutScene){let E=this.gl;E.autoClear=!1,E.setRenderTarget(this.cutRT),E.setClearColor(0,1),E.clear(!0,!1,!1),E.render(this.cutScene,this.cam),E.autoClear=!0}A.r.value=Math.max(1,e.sil*.25*T),A.seed.value=ic(i,2),A.wob.value=(e.sketch||0)*this.H*.009*T,A.cell.value=this.H*.08*T}this.before&&this.before(),this.gl.setRenderTarget(this.rt),this.gl.render(this.scene,this.cam),this.cam.clearViewOffset();let S=this.blend.uniforms;return S.a.value=this.acc[0].texture,S.b.value=this.rt.texture,S.k.value=1/i,this.quad.material=this.blend,this.gl.setRenderTarget(this.acc[1]),this.quad.render(this.gl),this.acc.reverse(),this.n=i,t||this.present(),!0}present(){this.out.uniforms.a.value=this.acc[0].texture,this.out.uniforms.fade.value=+this.style.vignette,this.quad.material=this.out,this.gl.setRenderTarget(null),this.quad.render(this.gl)}aim(t,e){return this.ray.setFromCamera(new pt(t/this.W*2-1,1-e/this.H*2),this.cam),this.ray}hit(t,e,i){if(!this.pick)return null;for(let s of this.aim(t,e).intersectObject(this.pick)){let r=Math.floor(this.pick.geometry.index.getX(s.faceIndex*3)/3),a=this.m.triFace[r],o=this.info[a].mode;if(!(o==="h"||i&&o==="x"))return{point:s.point,face:a,part:this.m.faces[a].part,tri:r}}return null}ends2(t){let e=Yi(this.m).pos,i=t*6,s=this.flatM||(this.flatM=new Lt),r=s.elements,a=[];this.flatN!==this.cam&&(s.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse),this.flatN=this.cam);for(let o of[i,i+3]){let l=e[o],c=e[o+1],h=e[o+2],u=r[3]*l+r[7]*c+r[11]*h+r[15];if(u<=1e-6)return null;a.push(((r[0]*l+r[4]*c+r[8]*h+r[12])/u+1)/2*this.W,(1-(r[1]*l+r[5]*c+r[9]*h+r[13])/u)/2*this.H)}return a}lineSeen(t,e=[.5,.15,.85]){let i=Yi(this.m).pos,s=t*6,r=re();return e.some(a=>{r.set(i[s]+(i[s+3]-i[s])*a,i[s+1]+(i[s+4]-i[s+1])*a,i[s+2]+(i[s+5]-i[s+2])*a);let[o,l]=this.project(r);if(o<0||l<0||o>this.W||l>this.H)return!1;let c=this.hit(o,l,!0);return!c||r.sub(c.point).dot(this.dir)<.05+this.unit*.3})}lineAt(t,e,i,s=9){let r=[];for(let o of i){let l=this.ends2(o);if(!l)continue;let[c,h,u,f]=l;if(Math.max(c,u)<t-s||Math.min(c,u)>t+s||Math.max(h,f)<e-s||Math.min(h,f)>e+s)continue;let d=u-c,p=f-h,y=Math.min(1,Math.max(0,((t-c)*d+(e-h)*p)/(d*d+p*p||1))),g=Math.hypot(c+d*y-t,h+p*y-e);g<s&&r.push([g,o,y])}r.sort((o,l)=>o[0]-l[0]);let a=r.find(([,o,l])=>this.lineSeen(o,[l,Math.min(.98,l+.02),Math.max(.02,l-.02)]));return a?a[1]:null}linesIn(t,e,i,s,r,a){let o=(l,c)=>l>=t&&l<=i&&c>=e&&c<=s;return r.filter(l=>{let c=this.ends2(l);if(!c)return!1;let[h,u,f,d]=c;if(o(h,u)&&o(f,d))return this.lineSeen(l);if(!a)return!1;let p=0,y=1;for(let[g,m]of[[h-f,h-t],[f-h,i-h],[u-d,u-e],[d-u,s-u]])if(g)g<0?p=Math.max(p,m/g):y=Math.min(y,m/g);else if(m<0)return!1;return p<=y&&this.lineSeen(l,[(p+y)/2,p,y])})}unitPath({tris:t}){let e=new Lt().multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse),i=new be,s=this.m.pos,r=this.W,a=this.H,o=(c,h)=>(i.set(c[h],c[h+1],c[h+2],1).applyMatrix4(e),i.w>1e-6?[Math.round((i.x/i.w+1)*r*5)/10,Math.round((1-i.y/i.w)*a*5)/10]:null),l="";if(t.length>3e4){let c=[];for(let f of t)for(let d=0;d<9;d+=3){let p=o(s,f*9+d);p&&c.push(p)}c.sort((f,d)=>f[0]-d[0]||f[1]-d[1]);let h=f=>{let d=[];for(let p of f){for(;d.length>1;){let[y,g]=d.slice(-2);if((g[0]-y[0])*(p[1]-y[1])-(g[1]-y[1])*(p[0]-y[0])<=0)d.pop();else break}d.push(p)}return d.slice(0,-1)},u=[...h(c),...h(c.reverse())];u.length&&(l="M"+u.join("L")+"Z")}else for(let c of t){let h=o(s,c*9),u=o(s,c*9+3),f=o(s,c*9+6);if(!h||!u||!f)continue;let d=(u[0]-h[0])*(f[1]-h[1])-(u[1]-h[1])*(f[0]-h[0]);Math.abs(d)>.01&&(l+=d>0?`M${h}L${u}L${f}Z`:`M${h}L${f}L${u}Z`)}return l}facing(){return[0,1,2].map(t=>re().setFromMatrixColumn(this.cam.matrixWorld,t))}raise(t,e,i,s,r){let a=Math.max(.25,this.facing()[1].y);if(i){let o=this.line(this.marks,[t.x,t.y,t.z,t.x,t.y+i/a,t.z],s,1.4);o.material.depthTest=!1,o.material.transparent=!0,o.renderOrder=r-.03}return t.clone().add(re(0,e/a,0))}onSurface(t,e,i,s){return this.aim(t,e).ray.intersectPlane(new Mn().setFromNormalAndCoplanarPoint(this.normal(i),s),re())}normal(t){return t?re(t[0],t[2],-t[1]):re(0,1,0)}surface(t,e){let i=this.hit(t,e);if(!i)return null;let[s,r,a]=[0,1,2].map(l=>re().fromArray(this.m.pos,i.tri*9+l*3)),o=r.sub(s).cross(a.sub(s)).normalize();return o.dot(this.ray.ray.direction)>0&&o.negate(),{point:i.point,n:[o.x,-o.z,o.y].map(l=>Math.round(l*1e5)/1e5),rot:o.y>.98?this.bearing(i):0}}bearing(t){let e=[0,1,2].map(s=>re().fromArray(this.m.pos,t.tri*9+s*3)),i=e.map((s,r)=>e[(r+1)%3].clone().sub(s)).sort((s,r)=>s.length()-r.length())[1];return Math.hypot(i.x,i.z)<.001?0:Math.round((Math.atan2(-i.z,i.x)*180/Math.PI+360)%90*10)/10}markAt(t,e,i){for(let s of[0,4,8])for(let r=0;r<(s?8:1);r++){let a=this.markHit(t+s*Math.cos(r*.785),e+s*Math.sin(r*.785),s?i.filter(o=>o.kind==="arrow"):i);if(a)return a}return null}extent(t){let e=[],i=(s,r=0)=>{let a=this.project(s);e.push([a[0]-r,a[1]-r],[a[0]+r,a[1]+r])};if(t.kind==="pin"){let s=this.toLocal(t.pts[0]);i(s),i(s.clone().add(re(0,this.pageScale(s)*9,0)),this.H*.038)}else{let s=re(),r=new Lt;for(let a of this.marks.children)if(a.userData.id===t.id){let o=a.geometry;if(a.isInstancedMesh){o.computeBoundingBox();let{min:l,max:c}=o.boundingBox;for(let h=0;h<a.count;h++)a.getMatrixAt(h,r),i(s.copy(l).applyMatrix4(r)),i(s.copy(c).applyMatrix4(r))}else{let l=o.attributes.position;for(let c=0;c<l.count;c++)i(s.fromBufferAttribute(l,c).applyMatrix4(a.matrix))}}}return[Math.min(...e.map(s=>s[0])),Math.min(...e.map(s=>s[1])),Math.max(...e.map(s=>s[0])),Math.max(...e.map(s=>s[1]))]}overlaps(t,e){let i=this.extent(t),s=this.extent(e);return i[0]<s[2]&&s[0]<i[2]&&i[1]<s[3]&&s[1]<i[3]}markHit(t,e,i){let s=[];for(let r of i)if(r.kind==="pin"){let a=this.toLocal(r.pts[0]),o=a.clone().add(re(0,this.pageScale(a)*9,0)),l=this.project(o);Math.hypot(l[0]-t,l[1]-e)<this.H*.038&&s.push(r)}for(let r of this.aim(t,e).intersectObjects(this.marks.children.filter(a=>a.userData.id))){let a=i.find(o=>o.id===r.object.userData.id);a&&s.push(a)}return s.length?s.sort((r,a)=>a.z-r.z)[0].id:null}onPlane(t,e,i){return this.aim(t,e).ray.intersectPlane(new Mn(re(0,1,0),-i),re())}onVertical(t,e,i){let s=this.dir.clone().setY(0);if(s.lengthSq()<1e-6)return null;let r=this.aim(t,e).ray.intersectPlane(new Mn().setFromNormalAndCoplanarPoint(s.normalize(),i),re());return r?re(i.x,r.y,i.z):null}snap(t,e,i){let s=null,r=9;for(let a=0;a<3;a++){let o=re().fromArray(this.m.pos,t.tri*9+a*3),l=this.project(o),c=Math.hypot(l[0]-e,l[1]-i);c<r&&(r=c,s=o)}return s}project(t){let e=t.clone().project(this.cam);return[(e.x+1)/2*this.W,(1-e.y)/2*this.H]}},_o=(n,t)=>`f:${n.alias?"":n.key}:${t.pid}`,sA=(n,t)=>{let e=0;return n.every((i,s)=>{let r=n[(s+1)%n.length],a=Math.sign((i.x-t.x)*(r.z-t.z)-(r.x-t.x)*(i.z-t.z));return e||(e=a),a===e&&a!==0})};function rA(n,t){if(t==="solid")return;let e=t==="dashed"?"mod(vD.x,3.2)>2.":"length(vec2(mod(vD.x,1.8)-.9,vD.y))>.5";n.onBeforeCompile=i=>{i.vertexShader=`attribute vec3 ds;varying vec3 vD;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vD=ds;`),i.fragmentShader=`varying vec3 vD;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(vD.z<.5&&${e})discard;`)},n.customProgramCacheKey=()=>t}function sc(n,t,e=""){let i=n.parts[t.part],s=()=>Fm(n,_o(i,n.faces[t.face]),"face",[t.face]);if(i.alias)return s();let r=e&&(i.key===e||i.key.startsWith(e+"/"));if(r&&i.key===e)return s();let a=r?e.length+1:0,o=i.key.indexOf("/",a),l=o<0?i.key:i.key.slice(0,o);return rc(n,l)}var Ff=(n,t)=>Fm(n,n.parts[t].key,"body",n.faces.flatMap((e,i)=>e.part===t?[i]:[]),[t]);function rc(n,t){let e=n.parts.flatMap((s,r)=>!s.alias&&(s.key===t||s.key.startsWith(t+"/"))?[r]:[]),i=new Set(e);return Fm(n,t,"group",n.faces.flatMap((s,r)=>i.has(s.part)?[r]:[]),e)}function Fm(n,t,e,i,s=[]){let r=new Set(i),a=[];for(let o=0;o<n.tris;o++)r.has(n.triFace[o])&&a.push(o);return{k:t,kind:e,faces:i,parts:s,part:n.faces[i[0]]?n.faces[i[0]].part:s[0],tris:a}}var aA=(n,t,e)=>{if(t.kind==="face")return e===t.k;if(t.kind==="group")return e===t.k||e.startsWith(t.k+"/")||e.startsWith(`f:${t.k}:`)||e.startsWith(`f:${t.k}/`);let i=n.parts[t.part];return i.alias.includes(e)||t.faces.some(s=>_o(i,n.faces[s])===e)};function Gy(n,t,e,i,s,r){let a=t,o={type:["t"],x:["m"],h:["m"],solid:["m"],none:["t","m"]}[i];for(let l of Object.keys(a))if(aA(n,e,l)){a[l]={...a[l]};for(let c of o)delete a[l][c];Object.keys(a[l]).length||delete a[l]}if(i==="type")a[e.k]={...a[e.k],t:s};else if(i==="x"||i==="h")a[e.k]={...a[e.k],m:i};else{let l=r(e.part,e.kind==="face"?e.faces[0]:null,a);for(let c of o)l[c]&&(a[e.k]={...a[e.k],[c]:""})}}var Kr={vol:{rise:"\u05E2\u05D5\u05DC\u05D4 \u05DE\u05D4\u05E7\u05E8\u05E7\u05E2",cards:"\u05E7\u05D5\u05DE\u05D5\u05EA \u05E0\u05E2\u05E8\u05DE\u05D5\u05EA \u05DB\u05DE\u05D5 \u05E7\u05DC\u05E4\u05D9\u05DD",blocks:"\u05E0\u05D1\u05E0\u05D4 \u05DE\u05D7\u05DC\u05E7\u05D9\u05DD",popcorn:"\u05E4\u05D5\u05E4\u05E7\u05D5\u05E8\u05DF",floors:"\u05E7\u05D5\u05DE\u05D4 \u05D0\u05D7\u05E8 \u05E7\u05D5\u05DE\u05D4",stretch:"\u05E0\u05DE\u05EA\u05D7 \u05DC\u05D2\u05D5\u05D1\u05D4",drop:"\u05E0\u05D5\u05D7\u05EA \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",pop:"\u05E7\u05D5\u05E4\u05E5 \u05DC\u05DE\u05E7\u05D5\u05DD",slide:"\u05DE\u05D7\u05DC\u05D9\u05E7 \u05DE\u05D4\u05E6\u05D3",draw:"\u05DE\u05E9\u05D5\u05E8\u05D8\u05D8 \u05D5\u05DE\u05EA\u05DE\u05DC\u05D0",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},size:{smooth:"\u05E9\u05D9\u05E0\u05D5\u05D9 \u05E8\u05E6\u05D9\u05E3",spring:"\u05E7\u05E4\u05D9\u05E6\u05D9",floors:"\u05D1\u05DE\u05D3\u05E8\u05D2\u05D5\u05EA"},paint:{up:"\u05DE\u05DC\u05DE\u05D8\u05D4 \u05DC\u05DE\u05E2\u05DC\u05D4",down:"\u05DE\u05DC\u05DE\u05E2\u05DC\u05D4 \u05DC\u05DE\u05D8\u05D4",side:"\u05DE\u05E6\u05D3 \u05DC\u05E6\u05D3",center:"\u05DE\u05D4\u05D0\u05DE\u05E6\u05E2 \u05D4\u05D7\u05D5\u05E6\u05D4",fade:"\u05D4\u05EA\u05D7\u05DC\u05E4\u05D5\u05EA \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},area:{spread:"\u05E0\u05E4\u05E8\u05E9 \u05DE\u05D4\u05DE\u05E8\u05DB\u05D6",popcorn:"\u05E4\u05D5\u05E4\u05E7\u05D5\u05E8\u05DF",pop:"\u05E7\u05D5\u05E4\u05E5 \u05DC\u05DE\u05E7\u05D5\u05DD",drop:"\u05E0\u05D5\u05D7\u05EA \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},arrow:{draw:"\u05DE\u05E6\u05D8\u05D9\u05D9\u05E8 \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05E7\u05D5",popcorn:"\u05E4\u05D5\u05E4\u05E7\u05D5\u05E8\u05DF",pop:"\u05D2\u05D3\u05DC \u05DE\u05D4\u05D0\u05DE\u05E6\u05E2",drop:"\u05E0\u05D5\u05D7\u05EA \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},plant:{pop:"\u05E6\u05E6\u05D9\u05DD \u05D1\u05D6\u05D4 \u05D0\u05D7\u05E8 \u05D6\u05D4",popcorn:"\u05E4\u05D5\u05E4\u05E7\u05D5\u05E8\u05DF",grow:"\u05E6\u05D5\u05DE\u05D7\u05D9\u05DD \u05D9\u05D7\u05D3",drop:"\u05E0\u05D5\u05D7\u05EA\u05D9\u05DD \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},man:{walk:"\u05D4\u05D5\u05DC\u05DB\u05D9\u05DD",stand:"\u05E2\u05D5\u05DE\u05D3\u05D9\u05DD \u05D1\u05DE\u05E7\u05D5\u05DD",popcorn:"\u05E4\u05D5\u05E4\u05E7\u05D5\u05E8\u05DF",pop:"\u05E6\u05E6\u05D9\u05DD \u05D1\u05D6\u05D4 \u05D0\u05D7\u05E8 \u05D6\u05D4",drop:"\u05E0\u05D5\u05D7\u05EA\u05D9\u05DD \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},sign:{pop:"\u05E7\u05D5\u05E4\u05E5 \u05DC\u05DE\u05E7\u05D5\u05DD",popcorn:"\u05E4\u05D5\u05E4\u05E7\u05D5\u05E8\u05DF",drop:"\u05E0\u05D5\u05D7\u05EA \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",slide:"\u05DE\u05D7\u05DC\u05D9\u05E7 \u05DE\u05D4\u05E6\u05D3",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA"},out:{sink:"\u05E9\u05D5\u05E7\u05E2",unstack:"\u05DE\u05EA\u05E4\u05E8\u05E7 \u05E7\u05D5\u05DE\u05D4 \u05E7\u05D5\u05DE\u05D4",shrink:"\u05DE\u05EA\u05DB\u05D5\u05D5\u05E5",fly:"\u05E2\u05E3 \u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05E0\u05E2\u05DC\u05DD \u05D1\u05D4\u05D3\u05E8\u05D2\u05D4"},line:{close:"\u05E0\u05E1\u05D2\u05E8 \u05E1\u05D1\u05D9\u05D1",both:"\u05DE\u05E9\u05E0\u05D9 \u05D4\u05E6\u05D3\u05D3\u05D9\u05DD",up:"\u05DE\u05DC\u05DE\u05D8\u05D4 \u05DC\u05DE\u05E2\u05DC\u05D4",fade:"\u05D4\u05D5\u05E4\u05E2\u05D4 \u05D4\u05D3\u05E8\u05D2\u05EA\u05D9\u05EA",run:"\u05E8\u05E5 \u05DE\u05E1\u05D1\u05D9\u05D1 \u05D5\u05E0\u05E2\u05DC\u05DD",flash:"\u05DE\u05D4\u05D1\u05D4\u05D1 \u05D5\u05E0\u05E9\u05D0\u05E8"}},Bf={build:["\u05D1\u05E0\u05D9\u05D9\u05D4",{vol:"rise",size:"smooth",paint:"up",area:"spread",arrow:"draw",plant:"pop",man:"walk",sign:"pop",out:"sink",line:"close"}],draw:["\u05E9\u05E8\u05D8\u05D5\u05D8",{vol:"draw",size:"smooth",paint:"side",area:"spread",arrow:"draw",plant:"grow",man:"walk",sign:"fade",out:"fade",line:"both"}],land:["\u05E0\u05D7\u05D9\u05EA\u05D4",{vol:"drop",size:"spring",paint:"down",area:"drop",arrow:"drop",plant:"drop",man:"walk",sign:"drop",out:"fly",line:"close"}],stack:["\u05E2\u05E8\u05D9\u05DE\u05D4",{vol:"cards",size:"floors",paint:"up",area:"popcorn",arrow:"draw",plant:"popcorn",man:"walk",sign:"popcorn",out:"unstack",line:"close"}],calm:["\u05E8\u05D2\u05D5\u05E2",{vol:"fade",size:"smooth",paint:"fade",area:"fade",arrow:"fade",plant:"fade",man:"stand",sign:"fade",out:"fade",line:"fade"}]};function Bs(n,t,e,i){let s=(n.schemes[t].vid||{}).fx||{},r=o=>o&&Kr[e][o],a=i!==void 0&&s[e+"/"+i];return r(a)?a:r(s[e])?s[e]:(Bf[(n.video||{}).style]||Bf.build)[1][e]}var $r=n=>Math.min(1,Math.max(0,n)),Gn=n=>(n=$r(n),n*n*(3-2*n)),ac=n=>(n=$r(n),n<=0?0:1+2.4*(n-1)**3+1.4*(n-1)**2),Zr=n=>{if(n=$r(n),n<.62)return(n/.62)**2;let t=(n-.62)/.38;return 1-.07*Math.sin(Math.PI*Math.min(1,t*1.5))*(t<.667?1:0)},Jr=n=>{if(n=$r(n),n>=1)return[1,1,0];if(n<.16){let e=.22*Gn(n/.16);return[e*1.15,e*.8,0]}if(n<.6){let e=(n-.16)/.44,i=.22+.78*Gn(e*1.5);return[i*(1-.08*Math.sin(Math.PI*e)),i*(1+.14*Math.sin(Math.PI*e)),4*e*(1-e)]}if(n<.78){let e=Math.sin(Math.PI*(n-.6)/.18);return[1+.13*e,1-.24*e,0]}let t=(n-.78)/.22;return[1-.02*Math.sin(Math.PI*t),1+.04*Math.sin(Math.PI*t),.5*t*(1-t)]},Of="#1f2a33",Om="#d2512c",oA="#f1ede7";function Bm(n,t,e,i){let s=n.getContext("2d"),r=n.width,a=n.height,o=a/60;s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,r,a),s.setTransform(o,0,0,o,r/2,0),s.lineJoin=s.lineCap="round";let l=(m,_,M=Of,v=1.1)=>{s.beginPath(),m.forEach((w,b)=>b?s.lineTo(...w):s.moveTo(...w)),s.closePath(),_&&(s.fillStyle=_,s.fill()),M&&(s.strokeStyle=M,s.lineWidth=v,s.stroke())},c=(m,_,M)=>[(m-_)*.87,47+(m+_)*.5-M],h=()=>l([c(-17,-17,0),c(17,-17,0),c(17,17,0),c(-17,17,0)],"#e3e7ea",null),u=(m,_,M=0,v=[oA,"#d9d4cd","#c3beb7"],w=Of)=>{_<=.2||m<=.2||(l([c(-m,m,M),c(m,m,M),c(m,m,M+_),c(-m,m,M+_)],v[1],w),l([c(m,m,M),c(m,-m,M),c(m,-m,M+_),c(m,m,M+_)],v[2],w),l([c(-m,-m,M+_),c(m,-m,M+_),c(m,m,M+_),c(-m,m,M+_)],v[0],w))},f=["#e2714f",Om,"#a83f21"],d=$r(i),p=Gn(d),y=ac(d),g=(1-Zr(d))*60;if(h(),t==="vol"||t==="out"){let m=t==="out"?1-d:d,_={sink:"rise",shrink:"pop",fly:"drop",unstack:"cards"}[e]||e;if((_==="rise"||_==="stretch")&&(u(11,26*Gn(m)),_==="stretch"&&m>.1))for(let M of[1,2]){let v=26*Gn(m)*M/3;s.beginPath(),s.moveTo(...c(-11,11,v)),s.lineTo(...c(11,11,v)),s.lineTo(...c(11,-11,v)),s.stroke()}if(_==="floors"){let M=Math.min(4,m*4.6);for(let v=0;v<4;v++){let w=Gn(M-v);w>0&&u(11,6.5*w,v*6.5)}}if(_==="drop"&&u(11,26,t==="out"?Gn(d)*60:g),_==="pop"){let M=t==="out"?Gn(m):y;u(11*M,26*M)}if((_==="slide"||_==="fade")&&(s.globalAlpha=Gn(m),s.translate(_==="slide"?(1-Gn(m))*26:0,0),u(11,26)),_==="popcorn"){let[M,v,w]=Jr(m);u(11*M,26*v,w*13)}if(_==="cards")for(let M=0;M<6;M++){let v=$r((m-M/5*.55)/.45),w=(1-v)**3;v<=0||(s.save(),s.translate((M%2?1:-1)*w*9,0),u(11,4.4,M*4.4+w*30),s.restore())}if(_==="blocks"){let M=(v,w,b)=>{s.save(),s.translate((v-w)*.87,(v+w)*.5),u(5.5,8.7,b),s.restore()};[0,1,2].forEach(v=>[[-5.5,-5.5],[5.5,-5.5],[-5.5,5.5],[5.5,5.5]].forEach(([w,b],x)=>{let S=$r((m-(v*4+x)/11*.7)/.3);S>0&&M(w,b,v*8.7+(1-S)**3*26)}))}if(_==="draw"){let M=[[[-11,11,0],[11,11,0]],[[11,11,0],[11,-11,0]],[[-11,11,0],[-11,11,26]],[[11,11,0],[11,11,26]],[[11,-11,0],[11,-11,26]],[[-11,11,26],[11,11,26]],[[11,11,26],[11,-11,26]],[[-11,11,26],[-11,-11,26]],[[-11,-11,26],[11,-11,26]]],v=Gn(m/.6);if(s.globalAlpha=Gn((m-.5)/.5),u(11,26,0,void 0,null),s.globalAlpha=1,s.strokeStyle=Of,s.lineWidth=1.1,v>0)for(let[w,b]of M)s.beginPath(),s.moveTo(...c(...w)),s.lineTo(...c(...w.map((x,S)=>x+(b[S]-x)*v))),s.stroke()}}else if(t==="size"){let m=e==="spring"?ac(d):e==="floors"?Math.floor(d*4)/4+Gn(d*4%1)/4:p;u(11,10+18*m)}else if(t==="paint"){u(11,26),s.save(),s.beginPath();let m=20;e==="up"&&s.rect(-m,60-52*d,2*m,60),e==="down"&&s.rect(-m,6,2*m,54*d),e==="side"&&s.rect(-m,0,2*m*d,60),e==="center"&&s.rect(-m*d,0,2*m*d,60),e==="fade"&&(s.globalAlpha=p,s.rect(-m,0,2*m,60)),s.clip(),u(11,26,0,f),s.restore()}else if(t==="line"){u(11,26);let m=[c(11,11,0),c(-11,11,0),c(-11,11,26),c(-11,-11,26),c(11,-11,26),c(11,-11,0),c(11,11,0)],_=(M,v)=>{let w=M.slice(1).reduce((b,x,S)=>b+Math.hypot(x[0]-M[S][0],x[1]-M[S][1]),0)*v;if(!(w<=0)){s.beginPath(),s.moveTo(...M[0]);for(let b=1;b<M.length&&w>0;b++){let x=Math.hypot(M[b][0]-M[b-1][0],M[b][1]-M[b-1][1]),S=Math.min(1,w/x);s.lineTo(M[b-1][0]+(M[b][0]-M[b-1][0])*S,M[b-1][1]+(M[b][1]-M[b-1][1])*S),w-=x}s.stroke()}};if(s.strokeStyle="#111",s.lineWidth=3,e==="close"&&_(m,p),e==="both"&&(_(m.slice(0,4),p),_([...m].reverse().slice(0,4),p)),e==="flash"&&(s.globalAlpha=d>=1?1:.5-.5*Math.cos(d*5*Math.PI),_(m,1)),e==="run"&&d<1){let M=m.slice(1).reduce((v,w,b)=>v+Math.hypot(w[0]-m[b][0],w[1]-m[b][1]),0);s.setLineDash([M*.3,M*3]),s.lineDashOffset=-(p*1.3-.3)*M,_(m,1),s.setLineDash([])}e==="up"&&(s.beginPath(),s.rect(-20,60-56*p,40,60),s.clip(),_(m,1)),e==="fade"&&(s.globalAlpha=p,_(m,1))}else if(t==="man"){let m=e==="walk";[[-12,1],[2,-1],[13,1]].forEach(([_,M],v)=>{let w=e==="pop"||e==="popcorn"||e==="drop"?(d-v*.2)/.6:d,[b,x,S]=e==="popcorn"?Jr(w):e==="pop"?[ac(w),ac(w),0]:[1,1,0];if(b<=0||e==="drop"&&w<=0)return;s.save(),e==="fade"&&(s.globalAlpha=Gn(d)),s.translate(_+(m?M*(d-.5)*13:0),52-v%2*7-S*12-(e==="drop"?(1-Zr(w))*60:0)),s.scale(b*M,x);let A=m?Math.sin(d*19+v)*.55:.08,T=(E,I,R,L)=>{s.lineWidth=L,s.beginPath(),s.moveTo(0,E),s.lineTo(Math.sin(R)*I,E+Math.cos(R)*I),s.stroke()};s.strokeStyle=s.fillStyle=["#2f7f9e",Of,Om][v],T(-12,12,A,2.6),T(-12,12,-A,2.6),T(-20,9,-A,1.8),T(-20,9,A,1.8),T(-20,9,0,5),s.beginPath(),s.arc(0,-26,3.3,0,7),s.fill(),s.restore()})}else{let m=t==="plant"?[-11,0,11]:[0];(e==="fade"||e==="slide")&&(s.globalAlpha=p),m.forEach((_,M)=>{let v=t==="plant"&&e!=="fade"&&e!=="grow"?(d-M*.25)/.5:d,w={fade:1,slide:1,drop:1,draw:1,grow:Gn(v),spread:Gn(v)}[e]??ac(v),[b,x,S]=e==="popcorn"?Jr(v):[w,w,0];if(b<=0||e==="drop"&&v<=0)return;s.save();let[A,T]=c(_,-_*.2,0);if(s.translate(A+(e==="slide"?(1-p)*24:0),T-(e==="drop"?(1-Zr(v))*60:0)-S*14),s.scale(b,x),t==="plant"&&(s.strokeStyle="#5d524a",s.lineWidth=1.6,s.beginPath(),s.moveTo(0,0),s.lineTo(0,-9),s.stroke(),s.fillStyle="#5f8f86",s.beginPath(),s.arc(0,-13,5.6,0,7),s.fill()),t==="area"&&l([[-20,0],[-2,-10],[19,0],[1,10]],"#7fb069",null),t==="sign"&&(s.strokeStyle="#2f7f9e",s.lineWidth=1.4,s.beginPath(),s.moveTo(0,0),s.lineTo(0,-16),s.stroke(),s.fillStyle="#2f7f9e",s.beginPath(),s.arc(0,-24,9,0,7),s.fill(),s.fillStyle="#fff",s.beginPath(),s.arc(0,-24,3.4,0,7),s.fill()),t==="arrow"){let E=e==="draw"?Math.max(.05,p):1,I=-22+40*E,R=10-20*E;s.strokeStyle=s.fillStyle=Om,s.lineWidth=5,s.lineCap="butt",s.beginPath(),s.moveTo(-22,10),s.lineTo(I-5,R+2.5),s.stroke(),s.save(),s.translate(I,R),s.rotate(-.464),s.beginPath(),s.moveTo(5,0),s.lineTo(-6,-7),s.lineTo(-6,7),s.fill(),s.restore()}s.restore()})}}function ks(n,t,e){let i=[],s=n,r=0,a=Math.min(...n.map(t)),o=Math.max(...n.map(t));for(;r<e.length&&e[r]<=a;)r++;for(;r<e.length&&e[r]<o&&s.length>1;r++){let l=e[r],c=[],h=[],u=s.length;for(let f=0;f<u;f++){let d=s[f],p=s[(f+1)%u],y=t(d)-l,g=t(p)-l;if((y<=0?c:h).push(d),u===2&&f)break;if(y*g<0){let m=y/(y-g),_=d.map((M,v)=>M+(p[v]-M)*m);c.push(_),h.push(_)}}u===2&&h.length===2&&t(h[0])>t(h[1])&&h.reverse(),c.length>1&&i.push([c,r]),s=h}return s.length>1&&i.push([s,r]),i}function km(n,t,e,i,s,r){let a=p=>Math.round(p[0]*200)+","+Math.round(p[1]*200),o=new Map,l=(p,y)=>{let g=a(p);o.has(g)||o.set(g,[]),o.get(g).push(y)};for(let p of n){let y=[],g=p.map(m=>t(m)-e);if(!(g.every(m=>m<=0)||g.every(m=>m>0))){for(let m=0;m<3;m++){let _=g[m],M=g[(m+1)%3];if(_<=0!=M<=0){let v=_/(_-M),w=p[m].map((b,x)=>b+(p[(m+1)%3][x]-b)*v);y.push([i(w),s(w)])}}y.length===2&&a(y[0])!==a(y[1])&&(l(y[0],y[1]),l(y[1],y[0]))}}let c=[];for(let[p,y]of o)for(;y.length;){let g=[],m=p,_=!1;for(let M=0;M<5e3;M++){let v=o.get(m);if(!v||!v.length)break;let w=v.pop(),b=a(w),x=o.get(b),S=x?x.findIndex(A=>a(A)===m):-1;if(S>=0&&x.splice(S,1),g.push(new pt(...w)),m=b,m===p){_=!0;break}}_&&g.length>2&&c.push(g)}let h=p=>Math.abs(_i.area(p)),u=(p,y)=>{let g=!1;for(let m=0,_=y.length-1;m<y.length;_=m++)y[m].y>p.y!=y[_].y>p.y&&p.x<(y[_].x-y[m].x)*(p.y-y[m].y)/(y[_].y-y[m].y)+y[m].x&&(g=!g);return g},f=c.map(p=>({l:p,a:h(p),holes:[]})).filter(p=>p.a>.01).sort((p,y)=>y.a-p.a).slice(0,300),d=[];f.forEach((p,y)=>{let g=p.l[0].clone().lerp(p.l[1],.5),m=f.slice(0,y).filter(_=>u(g,_.l));if(p.depth=m.length,p.depth%2){let _=m.reverse().find(M=>M.depth%2===0);_&&_.holes.push(p.l)}});for(let p of f)if(p.depth%2===0){let y=[...p.l,...p.holes.flat()],g=[];try{g=_i.triangulateShape(p.l,p.holes)}catch{}for(let m of g)d.push(m.map(_=>r(y[_].x,y[_].y)))}return d}function Wy(n,t,e,i){let s=new Map,r=new Map;for(let v of t){let w=n.parts[v].edges;for(let b=0;b<w.length;b+=6){let x=w[b+3]-w[b],S=w[b+5]-w[b+2],A=Math.hypot(x,S);if(Math.abs(w[b+4]-w[b+1])>.02||A<1)continue;let T=Math.round(w[b+1]*20)/20,E=Math.round((Math.atan2(S,x)*180/Math.PI%90+90)%90)%90;s.set(T,(s.get(T)||0)+A),r.set(E,(r.get(E)||0)+A)}}let a=[...s.keys()],o=i-e,l=3.2*Math.max(1,Math.ceil(o/3.2/30)),c=[],h=e;for(;i-h>l*1.5;){let v=h+l;if(h=a.filter(b=>b>h+l*.7&&b<h+l*1.5).sort((b,x)=>Math.abs(b-v)-Math.abs(x-v))[0]??v,i-h<1.4)break;c.push(h+.01)}let u=([...r].sort((v,w)=>w[1]-v[1])[0]||[0])[0]*Math.PI/180,f=Math.cos(u),d=Math.sin(u),p=v=>v[0]*f+v[2]*d,y=v=>v[2]*f-v[0]*d,g=[1/0,-1/0,1/0,-1/0];for(let v of t){let w=n.parts[v].edges;for(let b=0;b<w.length;b+=3){let x=[w[b],0,w[b+2]],S=p(x),A=y(x);g[0]=Math.min(g[0],S),g[1]=Math.max(g[1],S),g[2]=Math.min(g[2],A),g[3]=Math.max(g[3],A)}}isFinite(g[0])||g.fill(0);let m=Math.min(6,Math.max(1,Math.round((g[1]-g[0])/9))),_=Math.min(4,Math.max(1,Math.round((g[3]-g[2])/9))),M=(v,w,b)=>Array.from({length:b-1},(x,S)=>v+(w-v)*(S+1)/b+.0137);return{y:c,u:M(g[0],g[1],m),w:M(g[2],g[3],_),U:p,W:y,c:f,s:d,floors:c.length+1,blocks:(c.length+1)*m*_,order:(v,w,b)=>(v*_+b)*m+w}}var vo=n=>n[1];function zm(n,t,e){for(let[i,s]of ks(t,vo,n.y))for(let[r,a]of ks(i,n.U,n.u))for(let[o,l]of ks(r,n.W,n.w))e(o,s,n.order(s,a,l))}function Xy(n,t,e){let i=(l,c,h)=>[l*n.c-c*n.s,h,l*n.s+c*n.c],s=(l,c)=>{let h=l[1].map((f,d)=>f-l[0][d]),u=l[2].map((f,d)=>f-l[0][d]);return(h[1]*u[2]-h[2]*u[1])*c[0]+(h[2]*u[0]-h[0]*u[2])*c[1]+(h[0]*u[1]-h[1]*u[0])*c[2]<0?[...l].reverse():l},r=[n.c,0,n.s],a=[-n.s,0,n.c],o=l=>l.map(c=>-c);n.y.forEach((l,c)=>{for(let h of km(t,vo,l,n.U,n.W,(u,f)=>i(u,f,l)))for(let[u,f]of ks(s(h,[0,1,0]),n.U,n.u))for(let[d,p]of ks(u,n.W,n.w))e(d,c,n.order(c,f,p))}),n.u.forEach((l,c)=>{for(let h of km(t,n.U,l,n.W,vo,(u,f)=>i(l,u,f)))for(let[u,f]of[[r,0],[o(r),1]])for(let[d,p]of ks(s(h,u),vo,n.y))for(let[y,g]of ks(d,n.W,n.w))e(y,p,n.order(p,c+f,g))}),n.w.forEach((l,c)=>{for(let h of km(t,n.W,l,n.U,vo,(u,f)=>i(u,l,f)))for(let[u,f]of[[a,0],[o(a),1]])for(let[d,p]of ks(s(h,u),vo,n.y))for(let[y,g]of ks(d,n.U,n.u))e(y,p,n.order(p,g,c+f))})}var Ui=(n,t,e)=>new U(n,t,e),mr=n=>new Yt(n),kf=mr("#ffffff"),oc=1024,Ci=4,Zi=n=>Math.min(1,Math.max(0,n)),ii=n=>(n=Zi(n),n*n*n*(n*(n*6-15)+10)),Gm=n=>{n=Zi(n);let t=1.4;return n<=0?0:1+(t+1)*(n-1)**3+t*(n-1)**2},Zy=n=>(n=Zi(n),n>=1?1:1-Math.cos(n*14)*Math.exp(-5.5*n)*(1-n)),Wm=(n,t)=>{n=Zi(n);let e=Math.min(14,Math.max(2,Math.round(t/3))),i=Math.floor(n*e);return n>=1?1:(i+ii((n*e-i)*1.5))/e},gr={out:["\u05DE\u05D4 \u05E9\u05D9\u05D5\u05E8\u05D3",.5],vol:["\u05E0\u05E4\u05D7\u05D9\u05DD",1.7],size:["\u05D2\u05D5\u05D1\u05D4",1.4],paint:["\u05E6\u05D1\u05D9\u05E2\u05D4",1],area:["\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05E0\u05D9\u05DD",.8],arrow:["\u05D7\u05E6\u05D9\u05DD",1.1],plant:["\u05E2\u05E6\u05D9\u05DD",.9],man:["\u05D0\u05E0\u05E9\u05D9\u05DD",1],sign:["\u05E1\u05D9\u05DE\u05D5\u05E0\u05D9\u05DD \u05D5\u05D8\u05E7\u05E1\u05D8",.7],line:["\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8",1.2]},qy=n=>({area:"area",arrow:"arrow",scatter:n.what==="tree"?"plant":"man"})[n.kind]||"sign",Jy=`uniform highp sampler2D anim;uniform float far;uniform vec3 aside;in vec3 aK;bool aOff;float aFade;float aDraw;
vec4 aRow(float i,int r){int k=int(i+.5)*${Ci}+r;return texelFetch(anim,ivec2(k%${oc},k/${oc}),0);}
vec3 aMove(vec3 p,float i){vec4 a=aRow(i,0),b=aRow(i,1);float v=b.y;aOff=aK.z>.5;aFade=1.;aDraw=1.;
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
`,Yy={rise:0,floors:0,sink:0,drop:1,fly:1,stretch:2,pop:3,shrink:3,slide:4,fade:5,draw:6,popcorn:7,cards:8,unstack:8,blocks:9},lA={up:0,down:1,side:2,center:3,fade:4},Xm=`uniform float seed;float aGrain(){return fract(seed+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))));}
`,Ky=`attribute vec3 aX;attribute float aZ;varying vec3 vX;varying vec2 vY;
`+Jy,jy="vec4 aR=aRow(aX.x,2);float aW=aR.z<.5?aX.y:aR.z<1.5?1.-aX.y:aR.z<2.5?aZ:aZ;vX=vec3(aR.x,aW,aX.z);vY=vec2(aFade,aR.z>3.5?2.:aR.z>2.5?1.:0.);",cA=`float aP=vY.y>.5&&vY.y<1.5?abs(vX.y-.5)*2.:vX.y;float aShow=vX.x>=1.?1.:vX.x<=0.?0.:vY.y>1.5?vX.x:smoothstep(aP-.004,aP+.004,vX.x*1.01-.005);
`,Qy=n=>cA+(n?"float aT=.5;":"float aT=vY.y>1.5?1.-aGrain():.5;")+`if(vX.z>.5&&aShow<aT||vX.z<-.5&&aShow>=aT||vY.x<1.&&vY.x<=${n?".5":"aGrain()"})discard;
`;function zf(n,t,e,i,s){Object.assign(n.uniforms,t),n.vertexShader=Ky+(e?`attribute vec3 aC;varying vec3 vA;
`:"")+(e&&i?`attribute vec2 aU;attribute vec2 aT;attribute vec3 aF;attribute vec2 aT0;attribute vec3 aF0;varying vec2 vU;varying vec4 vT;varying vec3 vF;varying vec3 vF0;
`:"")+n.vertexShader.replace("#include <begin_vertex>","vec3 transformed=aMove(position,aX.x);"+jy+(e?"vA=aC;":"")+(e&&i?"vU=aU;vT=vec4(aT,aT0);vF=aF;vF0=aF0;":"")).replace("#include <project_vertex>",`#include <project_vertex>
if(aOff)gl_Position=vec4(2.,2.,2.,1.);`),n.fragmentShader=`varying vec3 vX;varying vec2 vY;
`+Xm+(e?`varying vec3 vA;
`:"")+(e&&i?`varying vec2 vU;varying vec4 vT;varying vec3 vF;varying vec3 vF0;
`+Io:"")+n.fragmentShader.replace("void main() {",`void main() {
`+Qy(s)),e&&(n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>","{vec3 b=vColor.rgb,a=vA;"+(i?"if(vT.x>-.5)b=mix(b,vF,pattern(floor(vT.x+.5),vU/vT.y));if(vT.z>-.5)a=mix(a,vF0,pattern(floor(vT.z+.5),vU/vT.w));":"")+"diffuseColor.rgb*=mix(a,b,aShow);}"))}var Vm=(n,t,e)=>(n.onBeforeCompile=t,n.customProgramCacheKey=()=>e,n),uA=`uniform sampler2D mask;uniform vec2 res,mid;uniform vec2 tall;uniform float r,t,how;uniform vec3 color;
void main(){vec2 d=gl_FragCoord.xy-mid;float a=fract(atan(-d.x,-d.y)/6.28318+1.);if(how>.5&&how<1.5)a=min(a,1.-a)*2.;if(how>1.5&&how<2.5)a=(gl_FragCoord.y-tall.x)/(tall.y-tall.x)*.96+.02;if(how<2.5&&a>t)discard;if(how>3.5&&how<4.5&&(a>t*1.3||a<t*1.3-.3))discard;
  float lo=1.,hi=0.;for(int i=0;i<24;i++){float w=float(i)*(i<16?.3927:.7854),q=i<16?r:r*.5;float m=texture2D(mask,(gl_FragCoord.xy+vec2(cos(w),sin(w))*q)/res).r;lo=min(lo,m);hi=max(hi,m);}
  if(hi-lo<.5)discard;gl_FragColor=vec4(color,how>4.5||how>2.5&&how<3.5?min(1.,t):1.);}`;function Vf(n,t){let e=Am(n),i=new Map,s=r=>n.parts[r].y1>=n.parts[r].y0;for(let r of t){let a=n.parts[r],o=a.alias?[a.key]:Ef(a),l=o.find(c=>e.get(c).parts.every(h=>t.has(h)||!s(h)))||o[o.length-1];i.has(l)||i.set(l,[]),i.get(l).push(r)}return[...i].map(([r,a])=>({k:r,l:a}))}var zs=({id:n,z:t,seed:e,...i})=>JSON.stringify(i),$y=n=>n.items.filter(t=>!Hn(t,n.hide)).map(t=>t.kind==="scatter"?{...t,seed:zs(t)}:t),t_=(n,t)=>t&&!(n.fillTypes.find(e=>e.id===t)||{}).hide;function e_(n,t){let e=n.m0,i=new Set;for(let s of t.schemes){let r=Yr(e,s.paint);e.faces.forEach((a,o)=>{let l=e.parts[a.part];if(i.has(a.part)||l.y1-l.y0<.5)return;let c=n.look(a.part,o,s.paint);(t_(t,c.t)||r[a.part][0]!==1)&&i.add(a.part)})}return i}var hA=n=>{let t=new Map;for(let e of n.schemes)for(let i of new Set(e.items.filter(s=>!Hn(s,e.hide)).map(zs)))t.set(i,(t.get(i)||0)+1);return e=>n.schemes.length>1&&t.get(e)===n.schemes.length};function n_(n,t,e,i){let s=t.schemes[e],r=n.m0,a=t.style,o={arrow:!0,color:"#d2232a",line:!0,order:"seq",...t.video},l=n.bag(),c=t.schemes[e-1],h,u=!e,f=$y(s);if(u){c={...s,paint:Object.fromEntries(Object.entries(s.paint).map(([m,_])=>[m,t_(t,_.t)?{..._,t:void 0}:_]))};let g=hA(t);h=f.filter(m=>g(zs(m)))}else h=$y(c);let d=Yr(r,c.paint),p=Yr(r,s.paint),y=n.emptyBag();n.mount(y),n.style=a;try{let g=new Set,m=new Set,_=n.faceInfo(t,c,g),M=n.faceInfo(t,s,m),v=r.parts.length;u&&r.faces.forEach((O,k)=>{i.has(O.part)&&(_[k]={..._[k],mode:"h"})});let w=new Uint8Array(v),b=new Uint8Array(v),x=new Int8Array(v);r.faces.forEach((O,k)=>{_[k].mode!=="h"&&(w[O.part]=1),M[k].mode!=="h"&&(b[O.part]=1)});let S=new Set,A=new Set,T=new Set;r.parts.forEach((O,k)=>{let nt=O.y1-O.y0>.3;nt&&!w[k]&&b[k]?(x[k]=1,S.add(k),d[k]=p[k]):nt&&w[k]&&!b[k]?(x[k]=-1,A.add(k),p[k]=d[k]):(Math.abs(d[k][0]-p[k][0])>1e-6||Math.abs(d[k][1]-p[k][1])>1e-4)&&T.add(k)});let E=p.some(O=>O[0]!==1||O[1])?Cf(r,p):r;y.m=n.m=E;let I=n.facing()[0],R=n.faceInfo(t,{...s,paint:{},hide:{}},new Set),L=(O,k)=>O.mode===k.mode&&O.top.equals(k.top)&&!O.grad==!k.grad&&JSON.stringify(O.tex||0)===JSON.stringify(k.tex||0),D=new Uint8Array(r.faces.length),H=new Uint8Array(v),W=new Float32Array(D.length).fill(1/0),tt=new Float32Array(D.length).fill(-1/0),j=W.slice(),st=tt.slice();r.faces.forEach((O,k)=>{let nt=x[O.part];nt>0?_[k]={...R[k],mode:M[k].mode}:nt<0&&(M[k]=_[k]),!L(_[k],M[k])&&(_[k].mode!=="h"||M[k].mode!=="h")&&(D[k]=1)});let mt=new Set;r.faces.forEach((O,k)=>{D[k]&&mt.add(O.part)});for(let O=0;O<E.tris;O++){let k=E.triFace[O];if(D[k])for(let nt=O*9;nt<O*9+9;nt+=3){let xt=E.pos[nt]*I.x+E.pos[nt+1]*I.y+E.pos[nt+2]*I.z,Ut=E.pos[nt+1];xt<W[k]&&(W[k]=xt),xt>tt[k]&&(tt[k]=xt),Ut<j[k]&&(j[k]=Ut),Ut>st[k]&&(st[k]=Ut)}}r.faces.forEach((O,k)=>{D[k]&&st[k]-j[k]>.3&&(H[O.part]=1)});let bt=O=>O.reduce((k,nt)=>[Math.min(k[0],E.parts[nt].y0),Math.max(k[1],E.parts[nt].y1)],[1/0,-1/0]),Rt=({k:O,l:k})=>{let[nt,xt]=bt(k),Ut=k.reduce((Kt,Ht)=>E.parts[Ht].y1>E.parts[Kt].y1?Ht:Kt,k[0]);return{k:O,l:k,a:nt,b:xt,top:Ut}},rt=new Map,_t=O=>rt.get(O),Ct=new Set([...S,...T,...A,...mt]);for(let O=0;O<E.tris;O++){let k=E.faces[E.triFace[O]].part;if(!Ct.has(k))continue;let nt=rt.get(k);nt||rt.set(k,nt=[1/0,-1/0,1/0,-1/0]);for(let xt=O*9;xt<O*9+9;xt+=3)nt[0]=Math.min(nt[0],E.pos[xt]),nt[1]=Math.max(nt[1],E.pos[xt]),nt[2]=Math.min(nt[2],E.pos[xt+2]),nt[3]=Math.max(nt[3],E.pos[xt+2])}let Dt=O=>{let k=_t(O.top);return k?(k[0]+k[1])/2*I.x+(k[2]+k[3])/2*I.z:0},vt=O=>(O.forEach(k=>{k.x=Dt(k)}),O.sort((k,nt)=>Math.abs(k.a-nt.a)>.5?k.a-nt.a:k.x-nt.x),O.forEach((k,nt)=>{k.turn=O.length>1?nt/(O.length-1):0}),O),kt=vt(Vf(r,S).map(Rt)),fe=vt(Vf(r,T).map(Rt)),Ot=Vf(r,A).map(Rt),ae=vt(Vf(r,mt).map(Rt)),Me=O=>o.order==="all"||O.length<2?0:.75*(1-1/O.length),te=Math.max(1,Math.ceil(v*Ci/oc)),Ce=new Float32Array(oc*te*4),Re=new rs(Ce,oc,te,Qn,An),Je=(O,k,...nt)=>Ce.set(nt,(O*Ci+k)*4),ye=E.parts.map(O=>[O.y0,O.y1]),an=new Map;ae.forEach(O=>{O.side=[1/0,-1/0],O.l.forEach(k=>an.set(k,O))}),r.faces.forEach((O,k)=>{if(D[k]){let nt=an.get(O.part).side;nt[0]=Math.min(nt[0],W[k]),nt[1]=Math.max(nt[1],tt[k])}}),E.parts.forEach((O,k)=>{let[nt,xt]=p[k],[Ut,Kt]=d[k];Je(k,0,Ut/nt,Kt-xt*Ut/nt,O.y0,O.y1),Je(k,1,x[k],1,O.y0,i.has(k)?1:0),Je(k,2,1,0,0,0)});for(let O of[...kt,...Ot]){let k=O.l.map(_t).filter(Boolean),nt=[0,1,2,3].map(xt=>Math[xt%2?"max":"min"](...k.map(Ut=>Ut[xt])));for(let xt of O.l)Ce[xt*Ci*4+2]=O.a,Ce[xt*Ci*4+3]=O.b,Je(xt,3,(nt[0]+nt[1])/2,(nt[2]+nt[3])/2,0,0)}let _e=new Map;for(let O of[...kt,...Ot]){O.cut=Wy(E,O.l,O.a,O.b);for(let k of O.l)_e.set(k,O.cut)}let sn=y.cast=[],xn=(O,k,nt)=>O.forEach((xt,Ut)=>sn.push({k,id:xt.k,name:{group:xt.k,parts:xt.l},turn:xt.turn||0,gap:k==="out"?0:Me(O),set:nt(xt)})),wn=O=>(k,nt)=>{let xt=Yy[nt]>7,[Ut,Kt,Ht]=nt==="popcorn"?Jr(k):xt?[O.cut.floors,k,0]:[0,0,0],se=nt==="floors"?Wm(k,O.b-O.a):nt==="drop"?Zr(k):nt==="pop"?Gm(k):nt==="popcorn"||xt?Kt:ii(k);for(let ge of O.l)Ce[(ge*Ci+3)*4+2]=Ut,Ce[(ge*Ci+3)*4+3]=xt?O.cut.blocks:Ht*n.unit*12,Ce[(ge*Ci+1)*4+1]=k<=0?0:Math.max(1e-4,se),Ce[(ge*Ci+2)*4+1]=Yy[nt];Re.needsUpdate=!0};xn(kt,"vol",wn),xn(Ot,"out",O=>(k,nt)=>wn(O)(k,nt)),xn(fe,"size",O=>(k,nt)=>{let xt=nt==="spring"?Zy(k):nt==="floors"?Wm(k,15):ii(k);for(let Ut of O.l)Ce[(Ut*Ci+1)*4+1]=xt;Re.needsUpdate=!0}),xn(ae,"paint",O=>(k,nt)=>{for(let xt of O.l)Ce[(xt*Ci+2)*4]=ii(k),Ce[(xt*Ci+2)*4+2]=lA[nt];Re.needsUpdate=!0}),Re.needsUpdate=!0;let V=y.u={anim:{value:Re},seed:{value:0},far:{value:n.unit*95/Math.max(.4,n.facing()[1].y)},aside:{value:I.clone().multiplyScalar(n.unit*16)}};y.onStep=O=>{V.seed.value=O*.61803399%1};let on=[..._,...M].some(O=>O.tex&&O.mode!=="h"),ze=on&&Cc(E),Se=[0,0],yt=[0,1].map(()=>({n:0})),Pe=new Uint8Array(D.length);r.faces.forEach((O,k)=>{let nt=_[k].mode,xt=M[k].mode;Pe[k]=(nt===""||xt===""?1:0)|(nt==="x"||xt==="x"?2:0)});let zt=[],Bt=new Map;for(let O=0;O<E.tris;O++){let k=E.triFace[O],nt=Pe[k],xt=E.faces[k].part;if(nt&&_e.has(xt)){let Ut=O*9,Kt=[0,3,6].map(Ht=>[E.pos[Ut+Ht],E.pos[Ut+Ht+1],E.pos[Ut+Ht+2]]);Bt.has(xt)||Bt.set(xt,[]),Bt.get(xt).push([Kt,k]),zm(_e.get(xt),Kt,(Ht,se,ge)=>{for(let ce=2;ce<Ht.length;ce++)zt.push([k,O,[...Ht[0],...Ht[ce-1],...Ht[ce]],se,ge,0])})}else nt&1&&yt[0].n++,nt&2&&yt[1].n++}for(let[O,k]of Bt){let nt=k.filter(Ut=>Pe[Ut[1]]&1);if(!nt.length)continue;let xt=nt.reduce((Ut,Kt)=>Math.min(...Kt[0].map(Ht=>Ht[1]))>Math.min(...Ut[0].map(Ht=>Ht[1]))?Kt:Ut)[1];Xy(_e.get(O),nt.map(Ut=>Ut[0]),(Ut,Kt,Ht)=>{for(let se=2;se<Ut.length;se++)zt.push([xt,-1,[...Ut[0],...Ut[se-1],...Ut[se]],Kt,Ht,1])})}for(let[O,,,,,k]of zt)Pe[O]&1&&yt[0].n++,Pe[O]&2&&!k&&yt[1].n++;yt.forEach(O=>{let k=O.n*3;Object.assign(O,{i:0,position:new Float32Array(k*3),normal:new Float32Array(k*3),color:new Float32Array(k*3),aC:new Float32Array(k*3),aX:new Float32Array(k*3),aK:new Float32Array(k*3),aZ:new Float32Array(k)}),on&&Object.assign(O,{aU:new Float32Array(k*2),aT:new Float32Array(k*2).fill(-1),aT0:new Float32Array(k*2).fill(-1),aF:new Float32Array(k*3),aF0:new Float32Array(k*3)})});let N=Ui(),C=Ui(),J=Ui(),dt=new Yt,B=mr(a.base).lerp(kf,.3),$=new Map,q=O=>{let k=$.get(O);return k||$.set(O,k=mr(O)),k},X=(O,k,nt,xt,Ut)=>{dt.copy(O.top),O.grad&&k.y1-k.y0>.3&&dt.lerpColors(B,O.top,(nt-k.y0)/(k.y1-k.y0)),dt.toArray(xt,Ut)},Y=(O,k,nt,xt,Ut,Kt,Ht)=>{let se=Pe[O];if(!se)return;let ge=E.faces[O],ce=E.parts[ge.part],ln=_[O],Be=M[O],en=an.get(ge.part);N.fromArray(nt,xt),C.fromArray(nt,xt+3).sub(N),J.fromArray(nt,xt+6).sub(N),C.cross(J).normalize();for(let fn=0;fn<2;fn++){if(!(se&1<<fn)||fn&&Ht)continue;let de=yt[fn],pi=fn?"x":"",mi=ln.mode===pi,gi=Be.mode===pi,Ss=mi&&gi?0:gi?1:-1,qs=mi?ln:Be,Ro=gi?Be:ln;for(let wr=0;wr<3;wr++){let qn=de.i*3,Tr=nt[xt+wr*3],P=nt[xt+wr*3+1],z=nt[xt+wr*3+2];de.aK[qn]=Ut,de.aK[qn+1]=Kt,de.aK[qn+2]=Ht,de.position[qn]=Tr,de.position[qn+1]=P,de.position[qn+2]=z,C.toArray(de.normal,qn),X(Ro,ce,P,de.color,qn),X(qs,ce,P,de.aC,qn);let et=D[O]?H[ge.part]?(P-en.a)/Math.max(.01,en.b-en.a):(Tr*I.x+P*I.y+z*I.z-W[O])/Math.max(.01,tt[O]-W[O]):0;if(de.aX[qn]=ge.part,D[O]){let Z=en.side;de.aZ[de.i]=Zi((Tr*I.x+P*I.y+z*I.z-Z[0])/Math.max(.01,Z[1]-Z[0]))}if(de.aX[qn+1]=Zi(et),de.aX[qn+2]=Ss,on&&k>=0&&(qs.tex||Ro.tex)){let Z=de.i*2;Rc(ze,ge.part,k,Tr,P,z,ce.y0,Se),de.aU[Z]=Se[0],de.aU[Z+1]=Se[1];for(let[Q,Mt,It]of[[Ro,de.aT,de.aF],[qs,de.aT0,de.aF0]])Q.tex&&(Mt[Z]=Po(Q.tex.p),Mt[Z+1]=Q.tex.s,q(Q.tex.fg).toArray(It,qn))}de.i++}}};for(let O=0;O<E.tris;O++)_e.has(E.faces[E.triFace[O]].part)||Y(E.triFace[O],O,E.pos,O*9,0,0,0);for(let[O,k,nt,xt,Ut,Kt]of zt)Y(O,k,nt,0,xt,Ut,Kt);y.mask=new ls;let at={polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1};yt.forEach((O,k)=>{if(!O.n)return;let nt=new Ue;for(let[Ht,se]of[["position",3],["normal",3],["color",3],["aC",3],["aX",3],["aK",3],["aZ",1],...on?[["aU",2],["aT",2],["aT0",2],["aF",3],["aF0",3]]:[]])nt.setAttribute(Ht,new Ve(O[Ht],se));let xt=new bi({vertexColors:!0,side:He,shadowSide:He,transparent:!!k,opacity:k?.22:1,depthWrite:!k,...at}),Ut="film"+(on?"tex":""),Kt=new ne(nt,xt);if(k)Vm(xt,Ht=>zf(Ht,V,!0,on),Ut+"x");else{n.shaded(xt,ce=>zf(ce,V,!0,on),Ut),Kt.customDepthMaterial=Vm(new Ga,ce=>zf(ce,V),"filmdepth");let Ht=new ne(nt,Vm(new er({side:He,...at}),ce=>zf(ce,V,!1,!1,!0),"filmnormal"));Ht.frustumCulled=!1,y.solid.add(Ht);let se=new dn({side:He,uniforms:V,vertexShader:Ky+"varying float vS;void main(){vec3 p=aMove(position,aX.x);"+jy+"vS=aRow(aX.x,2).w;gl_Position=aOff?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"varying vec3 vX;varying vec2 vY;varying float vS;"+Xm+"void main(){"+Qy(!0)+"gl_FragColor=vec4(vS,0.,0.,1.);}"}),ge=new ne(nt,se);ge.frustumCulled=!1,y.mask.add(ge),y.body={on:new Float32Array(v),free:()=>se.dispose()}}Kt.castShadow=!k,Kt.receiveShadow=!0,Kt.frustumCulled=!1,Kt.renderOrder=k?8:0,y.base.add(Kt)});let ht=[0,1].map(()=>({p:[],a:[],k:[]})),F=Af(t.cut),G=xo(E,c.hide),K=xo(E,s.hide);E.parts.forEach((O,k)=>{let nt=O.edgeLayers,xt=F[tc(O)],Ut=x[k]>0||u&&i.has(k)?"h":n.look(k,null,c.paint).m||"",Kt=n.look(k,null,s.paint).m||"";for(let Ht=0;Ht<O.edges.length;Ht+=6){let se=nt?nt[Ht/6]:-1,ge=(en,fn)=>en!=="h"&&!(nt?fn(O,se):fn(O)),ce=ge(Ut,G),ln=ge(Kt,K);if(!ce&&!ln)continue;if(xt&&xt.has(O.edgeIds[Ht/6])){y.seenCut.push(O.e0+Ht/6);continue}y.seen.push(O.e0+Ht/6);let Be=(en,fn)=>{let de=ht[en==="x"?1:0],pi=(gi,Ss,qs)=>{de.p.push(...gi[0],...gi[1]),de.a.push(k,fn),de.k.push(Ss,qs,0)},mi=[[O.edges[Ht],O.edges[Ht+1],O.edges[Ht+2]],[O.edges[Ht+3],O.edges[Ht+4],O.edges[Ht+5]]];_e.has(k)?zm(_e.get(k),mi,pi):pi(mi,0,0)};x[k]?Be(x[k]>0?Kt:Ut,0):ce&&ln&&Ut==="x"==(Kt==="x")?Be(Kt,0):(ce&&Be(Ut,-1),ln&&Be(Kt,1))}}),a.edgeW>0&&(ht[0].p.length&&y.shift.push([Hm(n.line(y.base,ht[0].p,a.edge,a.edgeW),ht[0].a,V,ht[0].k),0,a.edgeW]),ht[1].p.length&&Hm(n.line(y.base,ht[1].p,mr(a.edge).lerp(kf,.45),Math.max(.6,a.edgeW*.7)),ht[1].a,V,ht[1].k));let ut=[];n.seen=y.seen,n.seenCut=y.seenCut,n.shift=y.shift,n.outlineOf(a,Yi(E),ut),n.cutScene&&Hm(n.cutScene.children[0],n.goneOf.flatMap(O=>[O,0]),V),n.groundOf(a);let ft=h.map(zs),gt=[],wt=[];for(let O of f){let k=ft.indexOf(zs(O));k<0?wt.push(O):(ft[k]=null,gt.push(O))}let ct=h.filter((O,k)=>ft[k]!==null),$t=new Map([...wt.map(O=>[O,1]),...ct.map(O=>[O,-1])]);n.buildMarks(t,[...f,...ct]);let At={};for(let O of n.marks.children){let k=O.userData.it,nt=$t.get(k),xt=qy(k)==="man";if(!nt&&!xt)continue;let Ut=nt<0?"out":qy(k),Kt=At[Ut]=At[Ut]||[],Ht={k:Ut,id:k.id,name:{it:k},set:dA(n,O,V),stay:!nt,same:Ut==="man"&&zs(k)};Kt.push(Ht),sn.push(Ht)}for(let O in At)At[O].forEach((k,nt,xt)=>{k.gap=xt.length>1&&O!=="out"&&O!=="man"?.6:0,k.turn=xt.length>1?nt/(xt.length-1):0});if(y.arrows=[],o.arrow)for(let O of[...kt,...fe].sort((k,nt)=>nt.b-nt.a-k.b+k.a).slice(0,12)){let k=_t(O.top),nt=O.top,xt=E.parts[nt].y1,Ut=x[nt]>0?O.a:xt*d[nt][0]/p[nt][0]+d[nt][1]-p[nt][1]*d[nt][0]/p[nt][0];if(!k||Math.abs(xt-Ut)<1)continue;let Kt=n.unit*9/Math.max(.4,n.facing()[1].y),Ht=xt<Ut,se=Ui(0,Ht?Kt:0,0),ge=Ui(0,Ht?0:Kt,0),ce=mr(o.color),ln={pts:[se,ge],w:n.unit*1.9,heads:1,from:ce,to:ce,flat:n.dir.clone().cross(Ui(0,1,0)).normalize(),lift:0},Be=new Kn;for(let[en,fn]of[[{grow:n.unit*.35,from:kf,to:kf},0],[{},1]]){let de=new ne(yo({...ln,...en}),new Mi({vertexColors:!0,side:He,transparent:!0,depthTest:!1,depthWrite:!1}));de.renderOrder=90+fn,de.frustumCulled=!1,Be.add(de)}Be.position.set((k[0]+k[1])/2,0,(k[2]+k[3])/2),n.marks.add(Be),y.arrows.push({G:Be,id:O.k,k:x[nt]>0?"vol":"size",from:Ut,to:xt,tall:O.b-O.a,gap:n.unit*.8})}return y.has=Object.keys(gr).filter(O=>({out:Ot.length||ct.length,vol:kt.length,size:fe.length,paint:ae.length,line:0})[O]??At[O]),y.legend=[{used:g,items:h},{used:m,items:f}],y.before=()=>y.rings.forEach(O=>O.draw()),n.info=M,n.reset(),Object.assign(y,n.bag(),{u:V,cast:sn,arrows:y.arrows,has:y.has,legend:y.legend,before:y.before,onStep:y.onStep,subj:i,edge:a.edge,m:E}),qm(n,t,e,y),y}finally{n.mount(l)}}function Hm(n,t,e,i){n.geometry.setAttribute("aK",new Qs(new Float32Array(i||Array.from({length:t.length/2*3},(o,l)=>l%3===2?-1:0)),3)),n.geometry.setAttribute("aL",new Qs(new Float32Array(t),2));let s=n.material;Object.assign(s.uniforms,e);let r=s.vertexShader;r=`attribute vec2 aL;varying float vL;
`+Jy+r.replace("void main() {",`void main() {
vec3 aS=aMove(instanceStart,aL.x),aE=aMove(instanceEnd,aL.x);bool aNo=aOff||aDraw<=0.;vL=aDraw<1.?1.:aFade;aE=mix(aS,aE,aDraw);if(abs(aL.y)>.5){float w=aRow(aL.x,2).x;aNo=aNo||(aL.y>0.?w<.5:w>=.5);}`).replace("vec4( instanceStart, 1.0 )","vec4( aS, 1.0 )").replace("vec4( instanceEnd, 1.0 )","vec4( aE, 1.0 )");let a=r.lastIndexOf("}");return s.vertexShader=r.slice(0,a)+`if(aNo)gl_Position=vec4(2.,2.,2.,1.);
}`,s.fragmentShader=`varying float vL;
`+Xm+s.fragmentShader.replace("void main() {",`void main() {
if(vL<1.&&vL<=aGrain())discard;`),s.needsUpdate=!0,n}function qm(n,t,e,i){let s=[],r=i.m,a=c=>r.parts.flatMap((h,u)=>h.key===c||!h.alias&&h.key.startsWith(c+"/")?[u]:[]);for(let c=0;c<=e;c++)for(let h of(t.schemes[c].vid||{}).rings||[]){if(c<e&&(h.keep===!1||Bs(t,c,"line",h.key)==="run"))continue;let u=t.schemes[c].items.find(y=>y.id===h.key),f=u&&(c===e?u:t.schemes[e].items.find(y=>zs(y)===zs(u)));if(u&&!f||f&&Hn(f,t.schemes[e].hide))continue;let d=u?[]:a(h.key);if(!u&&!d.length)continue;let p=s.findIndex(y=>y.id===h.key);p>=0&&s.splice(p,1),s.push({id:h.key,color:h.color,w:h.w||1,parts:d,it:f,still:c<e})}(t.video||{}).line!==!1&&i.subj.size&&e===t.schemes.length-1&&s.push({id:"project",w:1,parts:[...i.subj],label:"\u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05DB\u05D5\u05DC\u05D5"});let o=JSON.stringify(s);if(o===i.ringSign)return;i.ringSign=o,(i.rings||[]).forEach(c=>c.free()),i.rings=s.map(c=>fA(n,i,c));let l=i.rings.filter(c=>!c.still);i.cast=i.cast.filter(c=>c.k!=="line").concat(l.map((c,h)=>({k:"line",id:c.id,name:{it:c.it,group:c.id,parts:c.parts,label:c.label},turn:l.length>1?h/(l.length-1):0,gap:l.length>1?.5:0,set:c.set}))),i.has=Object.keys(gr).filter(c=>c==="line"?l.length:i.has.includes(c))}function fA(n,t,{id:e,color:i,w:s,parts:r,it:a,label:o,still:l}){let c=t.m,h=new Set(r),u=a&&t.marks.children.find(_=>_.userData.it&&_.userData.it.id===a.id),f=new Mi({color:"#ffffff",side:He,depthTest:!(a&&a.stand),polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),d=[];u&&u.traverse(_=>{if(_.isMesh&&!_.isLineSegments2&&!_.isInstancedMesh&&!d.length){let M=new ne(_.geometry,f);M.matrixAutoUpdate=!1,M.frustumCulled=!1,d.push([M,_])}});let p={mask:{value:null},res:n.aoU.aoRes,mid:{value:new pt},tall:{value:new pt(0,1)},how:{value:0},r:{value:1},t:{value:0},color:{value:i?mr(i):mr(t.edge).lerp(mr("#111418"),.85)}},y=new ne(new Ni(2,2),new dn({vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:uA,uniforms:p,transparent:!0,depthTest:!1,depthWrite:!1}));y.frustumCulled=!1,y.renderOrder=a?60:6,y.visible=!1,t.base.add(y);let g=null,m=()=>{let _=[1/0,-1/0,1/0,-1/0],M=v=>{let[w,b]=n.project(v);_[0]=Math.min(_[0],w),_[1]=Math.max(_[1],w),_[2]=Math.min(_[2],b),_[3]=Math.max(_[3],b)};if(a)for(let[,v]of d){let w=v.geometry.attributes.position;for(let b=0;b<w.count;b++)M(Ui().fromBufferAttribute(w,b).applyMatrix4(v.matrix))}else for(let v=0;v<c.tris;v++)if(h.has(c.faces[c.triFace[v]].part))for(let w=0;w<9;w+=3)M(Ui().fromArray(c.pos,v*9+w));return _};return{id:e,parts:r,it:a,label:o,still:l,set(_,M){_=Zi(_),y.visible=_>0&&!(M==="run"&&_>=1),p.how.value=Object.keys(Kr.line).indexOf(M),p.t.value=M==="flash"?_>=1?1:.5-.5*Math.cos(_*5*Math.PI):_>=1?2:ii(_)},draw(){if(!y.visible)return;let _=n.pre.width,M=n.pre.height;if(!g||g.width!==_||g.height!==M){g&&g.dispose(),g=new un(_,M,{minFilter:Ee,magFilter:Ee});let v=m();p.mid.value.set((v[0]+v[1])/2/n.W*_,(1-(v[2]+v[3])/2/n.H)*M),p.tall.value.set((1-v[3]/n.H)*M,(1-v[2]/n.H)*M)}if(t.body){let v=t.body.on;if(v.fill(a?0:-1),!a)for(let x of r)v[x]=1;let w=t.u.anim.value,b=w.image.data;for(let x=0;x<v.length;x++)b[(x*Ci+2)*4+3]=v[x]>0?1:0;w.needsUpdate=!0}for(let[v,w]of d)w.updateWorldMatrix(!0,!1),v.geometry=w.geometry,v.matrix.copy(w.matrixWorld),t.mask.add(v);p.mask.value=g.texture,p.r.value=Math.max(1,M*.0024*s),n.gl.setRenderTarget(g),n.gl.setClearColor(0,1),n.gl.render(t.mask,n.cam);for(let[v]of d)t.mask.remove(v)},free(){g&&g.dispose(),f.dispose(),y.removeFromParent(),y.geometry.dispose(),y.material.dispose()}}}function dA(n,t,e){let{it:i,grow:s,halo:r}=t.userData,a=i.pts.map(b=>n.toLocal(b)),o=i.kind==="pin"||i.stand||a.length<2?a[0]:a.reduce((b,x)=>b.add(x),Ui(0,0,0)).divideScalar(a.length),l=t.children.map(b=>({o:b,a:b.material.opacity,t:b.material.transparent,cast:b.castShadow})),c=new Lt,h=new Lt,u=i.kind==="scatter"&&l.map(({o:b})=>(b.frustumCulled=!1,Array.from({length:b.count},(x,S)=>{let A=new Lt;return b.getMatrixAt(S,A),A}))),f=b=>l.forEach(({o:x},S)=>{u[S].forEach((A,T)=>x.setMatrixAt(T,b(A,x.count>1?T/(x.count-1)*.7:0,x.count>1?.3:1))),x.instanceMatrix.needsUpdate=!0}),d=b=>{let x=s(b),S=new Map;l.forEach(({o:A},T)=>{let E=r&&l.length>2&&!T?"halo":"arrow";S.has(E)||S.set(E,x(E==="halo"?r:{}));let I=A.geometry;A.geometry=S.get(E)||I,A.geometry!==I&&I.dispose()})},p=b=>{b=Math.max(1e-4,b),t.scale.setScalar(b),t.position.copy(o).multiplyScalar(1-b)},y=b=>l.forEach(({o:x,a:S,t:A,cast:T})=>{let E=x.material;E.opacity=S*b,E.transparent!==(A||b<1)&&(E.transparent=A||b<1,E.needsUpdate=!0),x.castShadow=T&&b>.5}),g=u&&l[0].o.userData.walk,m=b=>{let x=Math.sin(b*78.233+1.7)*43758.5453;return x-Math.floor(x)},_=12*n.unit,M=-1,v="",w=-1;return(b,x,S=0,A=!1,T=!1)=>{if(b=Zi(b),!(b===M&&x===v&&S===w)){if(w=S,g&&(x==="walk"||S>0))return M=b,v="walk",t.visible=b>0,t.scale.setScalar(1),t.position.set(0,0,0),y(1),pA(g,l,u,S,A,i.h,E=>T?1:ii((b-m(E)*.7)/.3));if(x!==v&&(t.scale.setScalar(1),t.position.set(0,0,0),y(1),s&&d(1),u&&f(E=>E),v=x),M=b,t.visible=b>0,!!t.visible)if(x==="draw")d(Math.max(.02,ii(b)));else if(x==="fade")y(ii(b));else if(x==="slide")y(ii(b)),t.position.copy(e.aside.value).multiplyScalar(1-ii(b));else if(x==="fly")t.position.y=(1-ii(b))*e.far.value;else if(x==="drop")u?f((E,I,R)=>h.multiplyMatrices(c.makeTranslation(0,b-I<=0?e.far.value*3:(1-Zr((b-I)/R))*e.far.value,0),E)):t.position.y=(1-Zr(b))*e.far.value;else if(x==="popcorn")if(u)l.forEach(({o:E},I)=>{u[I].forEach((R,L)=>{let[D,H,W]=Jr((b-(u[I].length>1?m(L)*.65:0))/(u[I].length>1?.35:1));E.setMatrixAt(L,new Lt().makeTranslation(0,W*i.h*1.3,0).multiply(R).multiply(c.makeScale(Math.max(1e-4,D),Math.max(1e-4,H),Math.max(1e-4,D))))}),E.instanceMatrix.needsUpdate=!0});else{let[E,I,R]=Jr(b);t.scale.set(Math.max(1e-4,E),Math.max(1e-4,I),Math.max(1e-4,E)),t.position.copy(o).multiply(Ui(1-E,1-I,1-E)),t.position.y+=R*_}else u?f((E,I,R)=>{let L=Math.max(1e-4,x==="pop"?Gm((b-I)/R):ii(b));return h.multiplyMatrices(E,c.makeScale(L,L,L))}):p(x==="pop"?Gm(b):ii(b))}}}function pA({path:n,at:t,off:e},i,s,r,a,o,l){let c=n.getLength(),h=3,u=c+2*h,f=new Lt,d=new Lt,p=new Lt,y=new oi,g=Ui(0,1,0),m=Ui(),_=M=>{let v=Math.sin(M*127.1+3.3)*43758.5453;return v-Math.floor(v)};s[0].forEach((M,v)=>{let w=_(v)<.5?-1:1,b=o*(.85+.35*_(v+.37)),x=r*b,S=((t[v]+h+w*x)%u+u)%u-h,A=Math.min(c,Math.max(0,S)),T=n.getTangentAt(Math.min(.9999,Math.max(1e-4,A/c))),E=n.getPointAt(A/c).addScaledVector(T,S-A).add(e[v]),I=Zi(Math.min(S+h,c+h-S)/1.2),R=m.setFromMatrixScale(M).x*I*l(v),L=x/(o*.82)*Math.PI*2+_(v+.7)*6.28,D=a?Math.sin(L)*.5:0;E.y+=a?Math.abs(Math.cos(L))*.02*o:0,f.compose(E,y.setFromAxisAngle(g,Math.atan2(T.x*w,T.z*w)),m.setScalar(Math.max(1e-4,R))),i.forEach(({o:H},W)=>{let tt=[[1,.48],[-1,.48],0,0,0,[-.8,.8],[.8,.8]][W];tt?H.setMatrixAt(v,d.copy(f).multiply(p.makeTranslation(0,tt[1],0)).multiply(p.makeRotationX(D*tt[0])).multiply(p.makeTranslation(0,-tt[1],0))):H.setMatrixAt(v,f)})}),i.forEach(({o:M})=>{M.instanceMatrix.needsUpdate=!0})}function mA(n,t,e,i){let s=0;for(let r=0;r<=t;r++){let a=n.schemes[r],o=a.vid||{},l=r===t?{id:e.id}:a.items.find(u=>u.kind==="scatter"&&zs(u)===e.same&&!Hn(u,a.hide));if(!l){s=0;continue}if(Bs(n,r,"man",l.id)!=="walk")continue;let[c,h]=(o.t||{})["man/"+l.id]||(o.t||{}).man||[0,1];s+=(o.dur||4)*(r===t?Math.min(h,Math.max(0,i-c)):h)}return s}function Mo(n,t={}){let e=n.has.filter(l=>l!=="man"),i=e.map(l=>gr[l][1]),s={},r=0;e.forEach((l,c)=>{s[l]=[r,i[c]],r+=i[c]*(l==="line"?1:.72)});let a=e[e.length-1],o=a?s[a][0]+s[a][1]:1;for(let l in s)s[l]=[.03+s[l][0]/o*.85,s[l][1]/o*.85];n.has.includes("man")&&(s.man=[0,1]);for(let l in t.t||{})s[l]&&(s[l]=t.t[l]);return s}var lc=(n,t,e={})=>{let i=(e.t||{})[n.k+"/"+n.id],s=t[n.k];return i||(s?[s[0]+s[1]*n.turn*n.gap,s[1]*(1-n.gap)]:[0,1])};function Ym(n,t,e,i,s){let r=t.schemes[e].vid||{},a=Mo(i,r),o=new Map;for(let l of i.cast){let[c,h]=lc(l,a,r),u=Zi((s-c)/h),f=Bs(t,e,l.k,l.id);if(l.k==="man"){l.set(l.stay?1:Zi(u*3),f,mA(t,e,l,s),f==="walk"&&u>0&&u<1||f==="walk"&&c+h>=1&&u>0,l.stay);continue}l.set(l.k==="out"?1-u:u,f),(l.k==="vol"||l.k==="size")&&o.set(l.k+l.id,[u,f])}for(let{G:l,k:c,id:h,from:u,to:f,tall:d,gap:p}of i.arrows){let[y,g]=o.get(c+h),m=c==="vol"&&!["rise","floors","stretch"].includes(g)?0:Math.min(1,y*7,(1-y)*7),_=g==="floors"?Wm(y,c==="size"?15:d):g==="spring"?Zy(y):ii(y);l.visible=m>0,m>0&&(l.scale.setScalar(ii(m)),l.position.y=u+(f-u)*_+p)}for(let l of i.rings)l.still&&l.set(1,"close");n.reset()}function i_(n,t){t.rings.forEach(e=>e.free()),t.body&&t.body.free(),t.u.anim.value.dispose(),t.base.traverse(e=>{e.customDepthMaterial&&e.customDepthMaterial.dispose()}),n.drop(t)}var gA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12-7.500z"/></svg>',xA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/></svg>',yA={out:"#8a939a",vol:"#d2512c",size:"#a8553a",paint:"#e0a24f",area:"#7fb069",arrow:"#2f7f9e",plant:"#5f8f86",man:"#3f6f8f",sign:"#7b6a9b",line:"#1f2a33"},s_=n=>{let t=Math.floor(n+1e-6);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},xr=n=>(Math.round(n*10)/10).toString();function r_(n){let{el:t,row:e,range:i,seg:s,check:r,swatch:a,change:o,busy:l,note:c}=n,h=B=>document.querySelector(B),u=!1,f=[],d=[],p="",y=0,g=!1,m=0,_=0,M=12,v=0,w=null,b=null,x=-1,S=null,A={k:""},T=null,E=0,I=new Set,R=matchMedia("(prefers-reduced-motion: reduce)").matches,L='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',D=()=>n.state(),H=()=>n.renderer(),W=()=>({arrow:!0,color:"#d2232a",line:!0,order:"seq",...D().video}),tt=B=>(D().schemes[B].vid||{}).dur||4,j=()=>D().schemes.reduce((B,$,q)=>B+tt(q),0),st=B=>D().schemes.slice(0,B).reduce(($,q,X)=>$+tt(X),0),mt=B=>{let $=D().schemes.length,q=0;for(;q<$-1&&B>=st(q+1)-1e-6;)q++;return[q,Math.min(1,(B-st(q))/tt(q))]},bt=()=>JSON.stringify([D().schemes.map(B=>[B.paint,B.items,B.hide]),D().style,D().fillTypes,D().arrowTypes,D().cut,D().icons.length,{...W(),style:0,line:0}]),Rt=B=>D().schemes[B].vid||(D().schemes[B].vid={});function rt(){b&&H()&&H().mount(b),f.forEach(B=>i_(H(),B)),f=[],x=-1}function _t(){rt();let B=H(),$=e_(B,D());f=D().schemes.map((q,X)=>n_(B,D(),X,$)),d=f.map((q,X)=>{B.mount(q),Ym(B,D(),X,q,1);for(let G=0;G<6;G++)B.step(!0);B.present();let Y=t("canvas",{width:300,height:170}),at=B.cv.width,ht=B.cv.height,F=Math.min(at/300,ht/170)*.8;return Y.getContext("2d").drawImage(B.cv,(at-300*F)/2,(ht-170*F)/2,300*F,170*F,0,0,300,170),Y}),x=-1,p=bt()}function Ct(B,$){y=Math.max(0,Math.min(j(),B)),$||fe(),Dt(),Me()}function Dt(){let[B,$]=mt(y),q=H();if(B!==x){q.mount(f[B]),ye&&q.setPick();let X=x<0;x=B,X||(te(),Bt())}Ym(q,D(),B,f[B],$),ae()}let vt=(B,$,q)=>{y=st(B)+$*tt(B),kt(st(B)+Math.min(1,q)*tt(B))};function kt(B=j()){T=null,Je(),y>=B-.01&&(y=0),m=B,g=!0,_=0,v=0,M=Math.min(12,H().samples),Me()}function fe(){g&&(g=!1,Me(),Je())}function Ot(B){let $=H();if(!f.length)return;if(g||yt(B),!g){do $.step();while($.n%3&&$.n<$.max);return}let q=_?Math.min(1,(B-_)/1e3):0;_=B,v=v*.8+(q>.045?.2:0),v>.6&&M>3&&(M=Math.max(3,Math.floor(M/2/3)*3),v=0),y=Math.min(m,y+q),Dt();for(let X=0;X<M;X++)$.step(X<M-1);Me(),y>=m&&(m<j()&&(y=m-.001),fe(),Me())}function ae(){if(x<0)return;let B=f[x],[,$]=mt(y),q=Mo(B,D().schemes[x].vid),X=["paint","area","arrow","vol"].find(at=>q[at]),Y=!X||$>=q[X][0]+q[X][1]/2;n.legend(B.legend[Y?1:0])}function Me(){if(!S)return;let[B,$]=mt(y);S.play.innerHTML=g?xA:gA,S.play.setAttribute("aria-label",g?"\u05E2\u05E6\u05D9\u05E8\u05D4":"\u05E0\u05D9\u05D2\u05D5\u05DF"),S.time.textContent=s_(y),S.all.textContent=`\u05DE\u05EA\u05D5\u05DA ${s_(j())}`,S.scrub.max=j(),(document.activeElement!==S.scrub||g)&&(S.scrub.value=y),S.cards.querySelectorAll(".step").forEach((q,X)=>{q.setAttribute("aria-pressed",X===B),q.style.setProperty("--p",X<B?1:X===B?$:0)}),S.rows.style.setProperty("--p",$)}function te(){let B=mt(y)[0],$=f[B],q=D().schemes;if(!S||!$)return;S.cards.replaceChildren(...q.map((G,K)=>t("button",{className:"step",onclick:()=>{Ct(st(K))}},d[K],t("span",{},t("b",{textContent:`${K+1}. ${G.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD"}`}),t("small",{textContent:`${xr(tt(K))} \u05E9\u05E0'`}))))),$.has.includes(A.k)?A.id!==void 0&&!$.cast.some(G=>G.k===A.k&&G.id===A.id)&&(A={k:A.k}):A={k:$.has[0]||""};let X=Mo($,q[B].vid),Y=S.rows.scrollTop,at=G=>$.cast.filter(K=>K.k===G),ht=(G,K)=>{let ut=K?`${G}/${K.id}`:G,ft=()=>K?lc(K,X,q[B].vid):X[G],gt=K?Ce(K,at(G).indexOf(K)):gr[G][0],wt=K?[]:at(G),ct=wt.length>0,$t=Bs(D(),B,G,K&&K.id),At=wt.some(se=>Bs(D(),B,G,se.id)!==$t),O=A.k===G&&A.id===(K?K.id:void 0),k=t("i",{tabIndex:0,"data-bar":ut,role:"slider","aria-label":`\u05EA\u05D6\u05DE\u05D5\u05DF: ${gt}`}),nt=()=>{let[se,ge]=ft();k.style.insetInlineStart=se*100+"%",k.style.width=ge*100+"%",k.setAttribute("aria-valuemin",0),k.setAttribute("aria-valuemax",xr(tt(B))),k.setAttribute("aria-valuenow",xr(se*tt(B))),k.setAttribute("aria-valuetext",`\u05DE\u05EA\u05D7\u05D9\u05DC \u05D1-${xr(se*tt(B))}, \u05E0\u05DE\u05E9\u05DA ${xr(ge*tt(B))} \u05E9\u05E0\u05D9\u05D5\u05EA`)};nt(),k.style.background=yA[G],K&&(k.style.opacity=.75),F.push(nt);let xt=(se,ge)=>{let ce=Math.max(.04,Math.min(1,ge)),ln=Math.max(0,Math.min(1-ce,se)),Be=[ln,ce].map(en=>Math.round(en*1e4)/1e4);K||(X[G]=Be),Rt(B).t={...Rt(B).t,[ut]:Be},F.forEach(en=>en()),Dt()};k.onpointerdown=se=>{let ge=k.getBoundingClientRect(),ce=k.parentElement.getBoundingClientRect().width,ln=se.clientX,[Be,en]=ft(),fn=ge.width<30?6:9,de=ge.right-ln<fn?"from":ln-ge.left<fn?"to":"all",pi=!1;fe(),k.setPointerCapture(se.pointerId),k.onpointermove=mi=>{let gi=(ln-mi.clientX)/ce;if(!(!pi&&Math.abs(gi*ce)<2))if(pi||(n.snap(),pi=!0),de==="all")xt(Be+gi,en);else if(de==="to")xt(Be,Math.min(1-Be,en+gi));else{let Ss=Math.max(0,Math.min(Be+en-.04,Be+gi));xt(Ss,Be+en-Ss)}},k.onpointerup=k.onpointercancel=()=>{k.onpointermove=null,pi?(n.after("film"),Bt()):Re(G,K&&K.id)}},k.onkeydown=se=>{let ge={ArrowLeft:.02,ArrowRight:-.02}[se.key];if(!ge)return;se.preventDefault(),se.stopPropagation(),n.snap();let[ce,ln]=ft();se.shiftKey?xt(ce,Math.min(1-ce,ln+ge)):xt(ce+ge,ln),n.after("film");let Be=[...S.rows.querySelectorAll("[data-bar]")].find(en=>en.dataset.bar===ut);Be&&Be.focus()};let Ut=()=>Re(G,K&&K.id),Kt=I.has(G),Ht=t("div",{className:"track"+(K?" sub":"")+(O?" on":"")},ct?t("button",{className:"caret",innerHTML:L,"aria-expanded":Kt,"aria-label":`${Kt?"\u05E1\u05D2\u05D9\u05E8\u05EA":"\u05E4\u05EA\u05D9\u05D7\u05EA"} ${gt}`,onclick:()=>{Kt?I.delete(G):I.add(G),te()}}):t("span"),t("button",{className:"nm",textContent:gt+(wt.length>1?` (${wt.length})`:""),title:gt,"aria-pressed":O,onclick:Ut}),t("button",{className:"fx",textContent:At?"\u05DB\u05DE\u05D4 \u05D0\u05E4\u05E7\u05D8\u05D9\u05DD":Kr[G][$t],onclick:Ut}),t("div",{},k));return Ht.onpointerenter=()=>{T={k:G,id:K&&K.id},Je()},Ht.onpointerleave=()=>{T=null,Je()},[Ht,...ct&&Kt?wt.slice(0,60).flatMap(se=>ht(G,se)):[],...ct&&Kt&&wt.length>60?[t("p",{className:"dim",textContent:`\u05D5\u05E2\u05D5\u05D3 ${wt.length-60}. \u05D4\u05DD \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05D0\u05EA \u05D4\u05D0\u05E4\u05E7\u05D8 \u05E9\u05DC \u05D4\u05E9\u05DB\u05D1\u05D4`})]:[]]},F=[];S.rows.replaceChildren(...$.has.flatMap(G=>ht(G)),...$.has.length?[]:[t("p",{className:"dim",textContent:B?"\u05D0\u05D9\u05DF \u05D4\u05D1\u05D3\u05DC \u05D1\u05D9\u05DF \u05D4\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4 \u05DC\u05DE\u05D1\u05D8 \u05E9\u05DC\u05E4\u05E0\u05D9\u05D5, \u05D5\u05DC\u05DB\u05DF \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05D6\u05D6.":"\u05D0\u05D9\u05DF \u05DE\u05D4 \u05DC\u05D4\u05E0\u05E4\u05D9\u05E9 \u05DB\u05D0\u05DF: \u05E2\u05D5\u05D3 \u05DC\u05D0 \u05E0\u05E6\u05D1\u05E2 \u05D0\u05E3 \u05D2\u05D5\u05E3 \u05D5\u05DC\u05D0 \u05E0\u05D5\u05E1\u05E4\u05D5 \u05E1\u05D9\u05DE\u05D5\u05E0\u05D9\u05DD."})]),S.rows.scrollTop=Y,Je(),Me()}let Ce=(B,$)=>B.name.label||B.name.it?B.name.label||n.itemName(B.name.it)||"\u05E1\u05D9\u05DE\u05D5\u05DF":n.model().names[B.name.group]||`${B.k==="paint"?"\u05D2\u05D5\u05E3":"\u05E0\u05E4\u05D7"} ${$+1}`;function Re(B,$){fe(),A=$===void 0?{k:B}:{k:B,id:$},te(),Bt()}function Je(){let B=h("#over");if(!u||x<0)return;B.replaceChildren();let $=an?{aim:an}:T||(A.id!==void 0?A:null),q=H(),X=f[x];if(!$||g||!q.cam)return;let Y=(G,K)=>{let ut=document.createElementNS("http://www.w3.org/2000/svg",G);for(let ft in K)ut.setAttribute(ft,K[ft]);return B.append(ut),ut},at=$.aim?[{name:$.aim.it?{it:$.aim.it}:{parts:[...new Set($.aim.tris.map(G=>q.m.faces[q.m.triFace[G]].part))]}}]:X.cast.filter(G=>G.k===$.k&&($.id===void 0||G.id===$.id)),ht=new Set(at.flatMap(G=>G.name.parts||[])),F=q.m;if(ht.size){let G=[];for(let K=0;K<F.tris;K++)ht.has(F.faces[F.triFace[K]].part)&&G.push(K);Y("filter",{id:"ring",x:0,y:0,width:q.W,height:q.H,filterUnits:"userSpaceOnUse","color-interpolation-filters":"sRGB"}).innerHTML='<feComponentTransfer in="SourceAlpha" result="a"><feFuncA type="linear" slope="8"/></feComponentTransfer><feMorphology in="a" operator="dilate" radius="2.5" result="b"/><feFlood flood-color="#0b84c4"/><feComposite operator="in" in2="b"/><feComposite operator="out" in2="a"/>',Y("path",{d:q.unitPath({tris:G}),class:"unit",filter:"url(#ring)"})}for(let G of at)if(G.name.it){let K=G.name.it.pts.map(ut=>q.project(q.toLocal(ut)));K.length>1&&Y("polyline",{points:K.map(ut=>ut.join()).join(" "),class:"guide"}),K.forEach(([ut,ft])=>Y("circle",{cx:ut,cy:ft,r:5,class:"dot"}))}}let ye=!1,an=null,_e=null,sn=B=>Rt(B).rings||[];function xn(B,$){let q=mt(y)[0];o(()=>{let at=sn(q).filter(ht=>ht.key!==$);Rt(q).rings=at.some(ht=>ht.key===B)?at:[...at,{key:B,color:"#111418",w:1.6}]},"film"),I.add("line"),Re("line",B);let X=f[q],Y=X.cast.find(at=>at.k==="line"&&at.id===B);if(Y){let[at,ht]=lc(Y,Mo(X,Rt(q)),Rt(q));vt(q,Math.max(0,at-.01),at+ht)}}function wn(B){let $=H(),q=h("#frame").getBoundingClientRect(),X=B.clientX-q.left,Y=B.clientY-q.top,at=$.m,ht=$.hit(X,Y);if(ht&&$.m.parts[ht.part].y1-$.m.parts[ht.part].y0>.5){let ft=at.parts[ht.part];if(ft.alias)return[Ff(at,ht.part)].map(wt=>({key:wt.k,tris:wt.tris}));let gt=[sc(at,ht)];for(let wt=ft.key.indexOf("/",gt[0].k.length+1);gt[gt.length-1].k!==ft.key&&(gt.push(rc(at,wt<0?ft.key:ft.key.slice(0,wt))),!(wt<0));wt=ft.key.indexOf("/",wt+1));return gt.map(wt=>({key:wt.k,tris:wt.tris}))}let G=f[x].marks.children.filter(ft=>ft.visible&&ft.userData.it&&["area","shape","arrow"].includes(ft.userData.it.kind)&&D().schemes[x].items.includes(ft.userData.it)),K=$.aim(X,Y),ut=G.reverse().find(ft=>ft.children.some(gt=>gt.isMesh&&!gt.isLineSegments2&&K.intersectObject(gt,!1).length));return ut?[{key:ut.userData.it.id,it:ut.userData.it}]:[]}let V=B=>{let $=_e?B.findIndex(q=>q.key===_e):-1;return B[($+1)%B.length]};function on(B){ye=B,an=_e=null,document.body.classList.toggle("aiming",B),B&&(fe(),H().setPick(),Ct(st(mt(y)[0])+tt(mt(y)[0])-.001)),Bt(),Je()}h("#frame").addEventListener("pointermove",B=>{!u||!ye||g||(an=wn(B)[0]||null,Je())}),h("#frame").addEventListener("pointerdown",B=>{if(!u||!ye||B.button)return;if(B.preventDefault(),B.stopPropagation(),g){fe();return}let $=wn(B);if(!$.length)return;let q=V($),X=_e&&$.some(Y=>Y.key===_e)&&$.length>1?_e:null;an=null,xn(q.key,X),_e=q.key},!0);function ze(){let B=mt(y)[0],$=A.k==="line"&&sn(B).find(Y=>Y.key===A.id),q=W(),X=(Y,at)=>{$[Y]=at,n.after("film",!0)};return[t("p",{className:"dim",textContent:ye?"\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4 \u05E2\u05DC \u05E0\u05E4\u05D7 \u05D0\u05D5 \u05E6\u05D5\u05E8\u05D4. \u05DC\u05D7\u05D9\u05E6\u05D4 \u05E0\u05D5\u05E1\u05E4\u05EA \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05E7\u05D5\u05DD \u05E2\u05D5\u05D1\u05E8\u05EA \u05DC\u05D7\u05DC\u05E7 \u05D4\u05E4\u05E0\u05D9\u05DE\u05D9 \u05D9\u05D5\u05EA\u05E8.":"\u05E7\u05D5 \u05E9\u05E0\u05E1\u05D2\u05E8 \u05E1\u05D1\u05D9\u05D1 \u05E0\u05E4\u05D7 \u05D0\u05D5 \u05E6\u05D5\u05E8\u05D4 \u05D1\u05E9\u05DC\u05D1 \u05D4\u05D6\u05D4."}),t("button",{textContent:ye?"\u05E1\u05D9\u05D5\u05DD \u05D4\u05D1\u05D7\u05D9\u05E8\u05D4":"\u05D1\u05D7\u05D9\u05E8\u05EA \u05E0\u05E4\u05D7 \u05D0\u05D5 \u05E6\u05D5\u05E8\u05D4 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4","aria-pressed":ye,onclick:()=>on(!ye)}),...$?[t("div",{className:"paint"},a("line","\u05E6\u05D1\u05E2 \u05D4\u05E7\u05D5",$.color,Y=>X("color",Y))),e("\u05E2\u05D5\u05D1\u05D9",i($.w,.6,5,.2,Y=>X("w",Y))),r("\u05E0\u05E9\u05D0\u05E8 \u05D2\u05DD \u05D1\u05E9\u05DC\u05D1\u05D9\u05DD \u05D4\u05D1\u05D0\u05D9\u05DD",$.keep!==!1,Y=>o(()=>{sn(B).find(at=>at.key===$.key).keep=Y},"film")),t("button",{className:"ghost",textContent:"\u05D4\u05E1\u05E8\u05EA \u05D4\u05E7\u05D5",onclick:()=>{_e=null,o(()=>{Rt(B).rings=sn(B).filter(Y=>Y.key!==$.key);for(let Y of["fx","t"])Rt(B)[Y]&&delete Rt(B)[Y]["line/"+$.key]},"film")}})]:[],r("\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8 \u05E1\u05D1\u05D9\u05D1 \u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05DB\u05D5\u05DC\u05D5 \u05D1\u05E1\u05D5\u05E3 \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF",q.line,Y=>o(()=>{D().video={...D().video,line:Y}},"film"))]}let Se=[];function yt(B){if(B-E<33)return;E=B;let $=B/1e3%2.6/1.5;for(let{cv:q,k:X,fx:Y,b:at}of Se){let ht=!R||at.matches(":hover,:focus-visible"),F=ht?Math.min(1,$):X==="out"?.4:.6;q.was!==F&&(q.was=F,Bm(q,X,Y,F))}}function Pe(B,$){let{k:q,id:X}=A,Y=mt(y)[0],at=X===void 0?q:`${q}/${X}`,ht=(wt,ct,$t)=>{let At={...Rt(wt).fx};if($t?At[ct]=$t:delete At[ct],X===void 0)for(let O in At)O.startsWith(q+"/")&&delete At[O];Rt(wt).fx=At,Object.keys(At).length||delete Rt(wt).fx};o(()=>{$?D().schemes.forEach((wt,ct)=>ht(ct,q,B)):ht(Y,at,B)},"film");let F=h(`.lib [data-fx=${B}]`);F&&!$&&F.focus();let G=f[Y],K=Mo(G,Rt(Y)),ut=X!==void 0&&G.cast.find(wt=>wt.k===q&&wt.id===X),[ft,gt]=ut?lc(ut,K,Rt(Y)):K[q];B&&vt(Y,Math.max(0,ft-.01),ft+gt)}function zt(){let B=mt(y)[0],$=f[B],{k:q,id:X}=A;if(Se=[],!q)return[t("p",{className:"dim",textContent:"\u05D0\u05D9\u05DF \u05E9\u05DB\u05D1\u05D5\u05EA \u05D1\u05E9\u05DC\u05D1 \u05D4\u05D6\u05D4."})];let Y=Bs(D(),B,q,X),at=(D().schemes[B].vid||{}).fx||{},ht=X!==void 0&&$.cast.find(K=>K.k===q&&K.id===X),F=ht?`${gr[q][0]} \u203A ${Ce(ht,$.cast.filter(K=>K.k===q).indexOf(ht))}`:gr[q][0],G=t("div",{className:"lib",role:"group","aria-label":`\u05D0\u05E4\u05E7\u05D8 \u05DC${F}`},...Object.entries(Kr[q]).map(([K,ut])=>{let ft=t("canvas",{width:176,height:132}),gt=t("button",{"data-fx":K,"aria-pressed":K===Y,onclick:()=>Pe(K)},ft,t("span",{textContent:ut}));return Se.push({cv:ft,k:q,fx:K,b:gt}),gt}));return Se.forEach(K=>Bm(K.cv,K.k,K.fx,.6)),[t("p",{className:"which",textContent:F}),G,...ht&&at[`${q}/${X}`]?[t("button",{className:"ghost",textContent:`\u05DB\u05DE\u05D5 \u05E9\u05D0\u05E8 \u05D4\u05E9\u05DB\u05D1\u05D4: ${Kr[q][Bs(D(),B,q)]}`,onclick:()=>Pe(null)})]:[],...ht&&(q==="vol"||q==="size"||q==="paint"||q==="area"||ht.name.it&&ht.name.it.kind==="shape")&&!sn(B).some(K=>K.key===X)?[t("button",{textContent:"\u05DC\u05D4\u05D5\u05E1\u05D9\u05E3 \u05E1\u05D1\u05D9\u05D1\u05D5 \u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8",onclick:()=>xn(X)})]:[],...!ht&&at[q]?[t("button",{className:"ghost",textContent:"\u05D7\u05D6\u05E8\u05D4 \u05DC\u05E1\u05D2\u05E0\u05D5\u05DF \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF",onclick:()=>Pe(null)})]:[],...D().schemes.length>1?[t("button",{textContent:`\u05D4\u05D0\u05E4\u05E7\u05D8 \u05D4\u05D6\u05D4 \u05DC"${gr[q][0]}" \u05D1\u05DB\u05DC \u05D4\u05E9\u05DC\u05D1\u05D9\u05DD`,onclick:()=>Pe(Y,!0)})]:[]]}function Bt(){let B=mt(y)[0],$=D().schemes[B],q=W(),X=(F,G)=>o(()=>{D().video={...D().video,[F]:G}},"film"),Y=(F,...G)=>t("section",{},t("h2",{textContent:F}),t("div",{className:"body"},...G)),at=h("#panel").scrollTop,ht=D().schemes.some(F=>F.vid&&F.vid.fx);h("#panel").replaceChildren(Y("\u05E1\u05D2\u05E0\u05D5\u05DF \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF",s(Object.fromEntries(Object.entries(Bf).map(([F,G])=>[F,G[0]])),q.style||"build",F=>{X("style",F)}),...ht?[t("button",{className:"ghost",textContent:"\u05D1\u05D9\u05D8\u05D5\u05DC \u05DB\u05DC \u05D4\u05D0\u05E4\u05E7\u05D8\u05D9\u05DD \u05E9\u05E0\u05D1\u05D7\u05E8\u05D5 \u05D1\u05D9\u05D3",onclick:()=>o(()=>D().schemes.forEach(F=>{F.vid&&delete F.vid.fx}),"film")})]:[]),Y("\u05E1\u05E4\u05E8\u05D9\u05D9\u05EA \u05D0\u05E0\u05D9\u05DE\u05E6\u05D9\u05D5\u05EA",...zt()),Y("\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8",...ze()),Y(`\u05D4\u05E9\u05DC\u05D1: ${$.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD"}`,e("\u05DE\u05E9\u05DA",i(tt(B),1,12,.5,F=>{let G=mt(y)[1];Rt(B).dur=F,y=st(B)+Math.min(.999,G)*F,n.after("film"),h("#len").textContent=`${xr(F)} \u05E9\u05E0\u05D9\u05D5\u05EA`})),t("p",{id:"len",className:"dim",textContent:`${xr(tt(B))} \u05E9\u05E0\u05D9\u05D5\u05EA`}),t("button",{textContent:"\u05E0\u05D9\u05D2\u05D5\u05DF \u05D4\u05E9\u05DC\u05D1 \u05D4\u05D6\u05D4",onclick:()=>vt(B,0,1)}),...($.vid||{}).t?[t("button",{className:"ghost",textContent:"\u05D4\u05D7\u05D6\u05E8\u05EA \u05D4\u05EA\u05D6\u05DE\u05D5\u05DF \u05D4\u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9",onclick:()=>{o(()=>{delete $.vid.t},"film")}})]:[]),Y("\u05E1\u05D3\u05E8 \u05D4\u05E0\u05E4\u05D7\u05D9\u05DD \u05D5\u05D7\u05E6\u05D9\u05DD",s({seq:"\u05D1\u05D6\u05D4 \u05D0\u05D7\u05E8 \u05D6\u05D4",all:"\u05DB\u05D5\u05DC\u05DD \u05D9\u05D7\u05D3"},q.order,F=>X("order",F)),r("\u05D7\u05E5 \u05DE\u05DC\u05D5\u05D5\u05D4 \u05DB\u05DC \u05E0\u05E4\u05D7 \u05E9\u05D2\u05D3\u05DC \u05D0\u05D5 \u05E7\u05D8\u05DF",q.arrow,F=>X("arrow",F)),...q.arrow?[t("div",{className:"paint"},a("line","\u05E6\u05D1\u05E2 \u05D4\u05D7\u05E5",q.color,F=>{D().video={...D().video,color:F},n.after("film",!0)}))]:[],t("p",{className:"dim",textContent:'\u05DB\u05D3\u05D9 \u05E9\u05E0\u05E4\u05D7 \u05D9\u05D2\u05D1\u05D4 \u05D0\u05D5 \u05D9\u05D5\u05E0\u05DE\u05DA \u05D1\u05D9\u05DF \u05E9\u05DC\u05D1\u05D9\u05DD: \u05D1\u05DE\u05E6\u05D1 \u05E1\u05D8\u05D9\u05DC\u05E1 \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5 \u05D5\u05E7\u05D5\u05D1\u05E2\u05D9\u05DD \u05EA\u05D7\u05EA "\u05E6\u05D1\u05D9\u05E2\u05D4" \u05D0\u05EA \u05D4\u05D2\u05D5\u05D1\u05D4 \u05E9\u05DC\u05D5 \u05D1\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4.'}))),h("#panel").scrollTop=at}function N(B){if(u){if(bt()===p&&f.forEach(($,q)=>qm(H(),D(),q,$)),bt()!==p){if(B){clearTimeout(N.t),N.t=setTimeout(()=>N(),250);return}fe();let $=y;_t(),y=Math.min($,j())}y=Math.min(y,j()),Dt(),B?S.cards.querySelectorAll("small").forEach(($,q)=>{$.textContent=`${xr(tt(q))} \u05E9\u05E0'`}):(te(),(!document.activeElement||document.activeElement.type!=="range")&&Bt()),Me()}}function C(){if(!(u||!D())){if(u=!0,document.body.classList.add("film"),l("\u05DE\u05DB\u05D9\u05DF \u05D0\u05EA \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF\u2026"),!S){let B=t("button",{className:"play",onclick:()=>g?fe():kt()}),$=t("input",{type:"range",min:0,step:.01,"aria-label":"\u05DE\u05D9\u05E7\u05D5\u05DD \u05D1\u05E1\u05E8\u05D8\u05D5\u05DF",oninput:q=>Ct(+q.target.value)});S={play:B,scrub:$,time:t("b"),all:t("span",{className:"dim"}),cards:t("div",{className:"steps"}),rows:t("div",{className:"tracks"})},h("#film").append(t("div",{className:"top"},B,S.time,S.all,$),S.cards,S.rows)}h("#film").hidden=!1,h("#panel").replaceChildren(),setTimeout(()=>{if(!u)return;let B=H();w=B.camData,n.angle(),n.fit(),b=B.bag();try{_t(),y=0,Dt(),te(),Bt(),c("")}catch($){throw J(),c("\u05D4\u05DB\u05E0\u05EA \u05D4\u05E1\u05E8\u05D8\u05D5\u05DF \u05E0\u05DB\u05E9\u05DC\u05D4: "+$.message,!0),$}finally{l("")}},60)}}function J(){u&&(u=!1,g=!1,ye=!1,an=_e=null,document.body.classList.remove("aiming"),clearTimeout(N.t),rt(),b=null,d=[],S.cards.replaceChildren(),S.rows.replaceChildren(),h("#film").hidden=!0,Se=[],T=null,document.body.classList.remove("film"),w&&H().setCamera(w),w=null,n.fit(),n.all(),H().setPick())}return{get on(){return u},light:Je,enter:C,leave:J,refresh:N,tick:Ot,legend:ae,key:B=>{B.code!=="Space"||/^(BUTTON|SELECT)$/.test(B.target.tagName)||(B.preventDefault(),g?fe():kt())},seek:Ct,play:kt,pause:fe,resized(){x>=0&&H().reset()},get debug(){return{T:y,playing:g,clips:f,start:st,total:j,q:M}}}}var Pt=n=>document.querySelector(n),Hs=window.sketchup,ot=(n,t={},...e)=>{let i=document.createElement(n);for(let s in t)s.startsWith("data-")||s.startsWith("aria-")?i.setAttribute(s,t[s]):i[s]=t[s];return i.append(...e),i},Gs=(n,...t)=>{Hs&&Hs[n]&&Hs[n](...t)},it,Te,lt,Wt="select",Jt=null,ie=null,jr=null,mn=null,$e=null,So=null,Ri=!1,Fi=[],a_,Mr=null,gc="#e2553d",bo="#e2553d",xc=null,fc="person",A_=[],Km={color:"#2f7f9e",letter:"\u05D0"},yc={shape:"rect",stand:!1,stem:!0,w:0,d:0,fill:"#f2b26b",line:"#1f2a33",lw:1.5},jm=!1,E_={tree:{what:"tree",gap:8,h:7,color:"#5f8f86"},man:{what:"man",gap:5,h:1.75,color:"#737b82"}},dc={text:"\u05E9\u05DD \u05D4\u05E8\u05D7\u05D5\u05D1",size:2.2,color:"#3a3f44",bg:"#ffffff",plate:!1,stand:!1,stem:!0},Xf=E_.tree,ue=()=>lt.schemes[lt.cur],si=n=>ue().items.find(t=>t.id===n),Hf,o_;window.AXO={begin(n){o_=n,Hf=[]},chunk(n){Hf.push(n)},end(){let n=JSON.parse(Hf.join(""));Hf=null,o_==="scene"?_A(n):vA(n)},error(n){Ri=!1,_s(""),Xe("\u05E9\u05D2\u05D9\u05D0\u05D4: "+n,!0)},exportReady(n){jf&&jf(n)}};function _A(n){gn&&gn.on&&tg(!1);let t=!lt;try{Te=ug(n)}catch(r){return AXO.error(r.message)}let e=t||"state"in n,i=it.camData;it.setModel(Te),it.setCamera(n.cam),Qf={w:n.cam.w,h:n.cam.h},e&&(qf=null),("state"in n||t)&&(lt=fg(n.state,n.office),Fi=[],Mr=lt.fillTypes[0].id,xc=lt.arrowTypes[0].id,lt.style.az===null&&(lt.style.az=it.sunBearing()),lt.icons.length&&Dm(lt.icons).then(()=>{nn("marks"),Vt()})),A_=Oy(Te),e?bc=n.cam:(ue().cam||lt.cam)&&td(i),ie=Jt=null,ke=[],Ki="",di=new Set,_r.key="",_s(""),ed(),vc(),wc();let s=wA();Te.tris?s?Xe(`${s} \u05E6\u05D1\u05D9\u05E2\u05D5\u05EA \u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D5 \u05D1\u05DE\u05D5\u05D3\u05DC \u05D4\u05DE\u05E2\u05D5\u05D3\u05DB\u05DF: \u05D4\u05E0\u05E4\u05D7\u05D9\u05DD \u05E0\u05DE\u05D7\u05E7\u05D5 \u05D0\u05D5 \u05E0\u05D1\u05E0\u05D5 \u05DE\u05D7\u05D3\u05E9`,!0):Xe(`\u05E0\u05D8\u05E2\u05E0\u05D5 ${Te.tris.toLocaleString()} \u05DE\u05E9\u05D5\u05DC\u05E9\u05D9\u05DD`):Xe("\u05D4\u05DE\u05D5\u05D3\u05DC \u05E8\u05D9\u05E7, \u05D0\u05D5 \u05E9\u05D4\u05DB\u05D5\u05DC \u05D1\u05D5 \u05DE\u05D5\u05E1\u05EA\u05E8",!0)}var l_=0;function vA(n){lt.style.sketch&&(clearTimeout(l_),l_=setTimeout(()=>it.buildBase(lt),200)),Pt("#write")&&Pt("#write").blur();let t=it.camData;Qf={w:n.w,h:n.h},it.setCamera(n),it.buildMarks(lt),ie=null,ta(),Math.abs(t.w/t.h-n.w/n.h)>1e-4?vc():Oe(),Xe("\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E2\u05D5\u05D3\u05DB\u05E0\u05D4")}var bc,Qf,qf=null,_c=n=>({eye:n.eye,target:n.target,up:n.up,persp:!!n.persp,...n.persp?{fov:n.fov}:{height:n.height}}),sg=(n,t)=>{let e=r=>[...r.eye,...r.target,...r.up,r.persp?-r.fov:r.height],i=e(n),s=e(t);return!!n.persp==!!t.persp&&i.every((r,a)=>Math.abs(r-s[a])<.001*Math.max(1,Math.abs(r)*.001))},Yf=n=>n.cam||lt.cam||bc,$f=()=>!!it.camData&&!sg(Yf(ue()),it.camData),td=n=>it.setCamera({..._c(n),...Qf});function ed(){let n=ue(),t=n.id+JSON.stringify(n.cam||lt.cam||0);return t===qf?!1:(qf=t,sg(Yf(n),it.camData)?(ta(),!1):(td(Yf(n)),Gs("follow_view",JSON.stringify(it.camData)),ta(),!0))}function ta(){let n=$f();C_(n)}function C_(n){let t=ue(),e=t.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD",i=Pt("#cam-view");i.lastElementChild.textContent=e,i.title=n?"\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4":"\u05D6\u05D5 \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4",i.setAttribute("aria-label",`${e}, \u05D7\u05D6\u05E8\u05D4 \u05DC\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4`),Pt("#cam-save").hidden=!n}function MA(){if(Pt("#menu"))return vs();let n=ue(),t=(s,r)=>{td(s),Gs("follow_view",JSON.stringify(it.camData)),it.buildBase(lt),it.buildMarks(lt),ie=null,ta(),Oe(),Xe($f()?`\u05DE\u05D5\u05E6\u05D2\u05EA ${r}. "\u05E9\u05DE\u05D9\u05E8\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA" \u05EA\u05E7\u05D1\u05E2 \u05D0\u05D5\u05EA\u05D4 \u05D1\u05DE\u05D1\u05D8 "${n.name}"`:"\u05D6\u05D5 \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4 \u05E9\u05DC \u05D4\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4")},e=[["\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E9\u05D5\u05EA\u05E4\u05EA",n.cam?"":"\u05E9\u05DE\u05D5\u05E8\u05D4 \u05DB\u05D0\u05DF",()=>t(lt.cam||bc,"\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E9\u05D5\u05EA\u05E4\u05EA")],...lt.schemes.filter(s=>s.cam).map(s=>[s.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD",s===n?"\u05E9\u05DE\u05D5\u05E8\u05D4 \u05DB\u05D0\u05DF":"",()=>t(s.cam,`\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05DC "${s.name}"`)])];$f()&&e.push(["\u05E9\u05DE\u05D9\u05E8\u05D4 \u05DB\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E9\u05D5\u05EA\u05E4\u05EA","",()=>{let s=_c(it.camData);le(()=>{lt.cam=s,delete n.cam}),ta(),Vt(),Xe("\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E0\u05E9\u05DE\u05E8\u05D4 \u05DC\u05DB\u05DC \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD \u05E9\u05D0\u05D9\u05DF \u05DC\u05D4\u05DD \u05D6\u05D5\u05D5\u05D9\u05EA \u05DE\u05E9\u05DC\u05D4\u05DD")}]),Hs&&Hs.set_view&&e.push(["\u05E4\u05EA\u05D9\u05D7\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05E1\u05E7\u05E6'\u05D0\u05E4","",()=>Gs("set_view",JSON.stringify(_c(it.camData)))]);let i=Pt("#cam").getBoundingClientRect();X_("\u05D1\u05D7\u05D9\u05E8\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA",e,i.left,i.bottom+4)}function SA(n,t){le(()=>{sg(t,lt.cam||bc)?delete n.cam:n.cam=_c(t)}),ta(),Vt(),Xe(`\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E0\u05E9\u05DE\u05E8\u05D4 \u05D1\u05DE\u05D1\u05D8 "${n.name}"`)}function bA(){qf=null,ed()&&(it.buildBase(lt),it.buildMarks(lt)),ta(),Oe()}function wA(){let n=new Set;return Te.parts.forEach(t=>{t.alias?t.alias.forEach(e=>n.add(e)):t.key.split("/").reduce((e,i)=>{let s=e?e+"/"+i:i;return n.add(s),s},"")}),Te.faces.forEach(t=>n.add(_o(Te.parts[t.part],t))),new Set(lt.schemes.flatMap(t=>Object.keys(t.paint)).filter(t=>!n.has(t))).size}var ia=()=>{Fi.push(JSON.stringify(lt)),Fi.length>60&&Fi.shift()};function le(n,t="all"){ia(),n(),nn(t)}function nn(n,t){if(gn&&gn.on){gn.refresh(t||n!=="film"),Qm();return}n!=="view"&&ed()&&(n="all"),n==="view"?it.n&&it.present():(n!=="marks"&&it.buildBase(lt),n!=="base"&&it.buildMarks(lt)),Oe(),od(),Qm()}function Qm(){clearTimeout(a_),a_=setTimeout(()=>Gs("save_state",JSON.stringify(lt)),250)}var gn=null;function tg(n){n===gn.on||Ri||(n?(vs(),document.activeElement&&document.activeElement.blur(),ie=Jt=$e=null,Wt!=="select"&&nd("select"),Eo(),Oe(),gn.enter()):gn.leave(),Pt("#still-mode").setAttribute("aria-pressed",!n),Pt("#film-mode").setAttribute("aria-pressed",n),n&&(Pt("#hint").textContent="\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E9\u05DB\u05D1\u05D4 \u05D1\u05E6\u05D9\u05E8 \u05D4\u05D6\u05DE\u05DF \u05D5\u05D0\u05E4\u05E7\u05D8 \u05DE\u05D4\u05E1\u05E4\u05E8\u05D9\u05D9\u05D4 \xB7 \u05D2\u05D5\u05E8\u05E8\u05D9\u05DD \u05E4\u05E1 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E7\u05D3\u05D9\u05DD \u05D0\u05D5 \u05DC\u05D0\u05D7\u05E8, \u05D5\u05D0\u05EA \u05E7\u05E6\u05D5\u05EA\u05D9\u05D5 \u05DB\u05D3\u05D9 \u05DC\u05E7\u05E6\u05E8 \u05D0\u05D5 \u05DC\u05D4\u05D0\u05E8\u05D9\u05DA \xB7 \u05E8\u05D5\u05D5\u05D7: \u05E0\u05D9\u05D2\u05D5\u05DF"))}function c_(){if(gn.on)return Fi.length?(gn.pause(),lt=JSON.parse(Fi.pop()),gn.refresh(),Qm()):void 0;if(ie)return ie.pts.pop(),ie.pts.length||(ie=null),Oe();Fi.length&&(lt=JSON.parse(Fi.pop()),si(Jt)||(Jt=null),$e=null,di=new Set,nn("all"),Vt(),Ao())}function wc(){ed(),it.buildBase(lt),it.buildMarks(lt),Ao(),Vt(),Oe(),od()}function vc(){if(!it.camData||Ri)return;let n=Pt("#stage").getBoundingClientRect(),t=it.camData.w/it.camData.h,e=Math.min(n.width-32,(n.height-32)*t),i=e/t,s=Pt("#frame");s.style.width=Math.round(e)+"px",s.style.height=Math.round(i)+"px",it.resize(e,i,Math.min(devicePixelRatio||1,2)),Pt("#over").setAttribute("viewBox",`0 0 ${it.W} ${it.H}`),Oe(),gn&&gn.on?(gn.legend(),gn.light()):od()}var Xe=(n,t)=>{let e=Pt("#note");e.textContent=n,e.className=t?"bad":""},_s=n=>{Pt("#busy").textContent=n,Pt("#busy").hidden=!n},TA=()=>{le(()=>{lt.schemes.push({id:ri(),name:"\u05DE\u05D1\u05D8 "+(lt.schemes.length+1),paint:{},items:[]}),lt.cur=lt.schemes.length-1}),Jt=null,Ao(),Vt()},AA=()=>{le(()=>{let n=JSON.parse(JSON.stringify(ue()));n.id=ri(),n.name+=" (\u05E2\u05D5\u05EA\u05E7)",n.items.forEach(t=>t.id=ri()),lt.schemes.splice(lt.cur+1,0,n),lt.cur++}),Jt=null,Ao(),Vt()};function Ao(){C_($f()),Pt("#tabs").replaceChildren(...lt.schemes.map((t,e)=>ot("button",{textContent:t.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD","aria-pressed":e===lt.cur,onclick:()=>{lt.cur=e,Jt=ie=null,wc()}})))}var EA={select:'<path class="s" d="M6 3.5v15l4-3.6 2.6 5.6 2.4-1.1-2.6-5.5H18z"/>',area:'<path d="M11 18.500 6 20 3.500 7.500 15 3.500l3 5" stroke-dasharray="2.800 2.300"/><g class="s"><circle cx="6" cy="20" r="1.600"/><circle cx="3.500" cy="7.500" r="1.600"/><circle cx="15" cy="3.500" r="1.600"/></g><g transform="translate(9.200 8.800) scale(.64)" stroke-width="2.400"><path d="m11 3 8 8-7.500 7.500a1.500 1.500 0 0 1-2.100 0L3.900 13a1.500 1.500 0 0 1 0-2.100z"/><path class="s" d="M3.600 12h14.400l-6.800 6.600a1.400 1.400 0 0 1-1.600 0z"/><path class="s" d="M20.500 14.500s1.700 2.600 1.700 3.800a1.700 1.700 0 0 1-3.400 0c0-1.200 1.700-3.800 1.700-3.800z"/></g>',shape:'<path d="M3.500 12.500h9v8h-9z"/><circle cx="16.500" cy="15.500" r="4.700"/><path d="M11 3l4.500 7h-9z"/>',arrow:'<path d="M4 19C5 11 10 8 18 7.500"/><path d="m14 3.500 5 4-4.500 4.500"/>',vert:'<path d="M12 17V4M7.500 8.500 12 4l4.500 4.500M5 20.500h14"/>',pin:'<path d="M12 21.500s7-6.300 7-11.500a7 7 0 0 0-14 0c0 5.200 7 11.500 7 11.500z"/><circle class="s" cx="12" cy="10" r="2.300"/>',text:'<path d="M5 7.500V4.500h14v3M12 4.500v15M9 19.500h6"/>',clean:'<path d="M3 5.500h6M3 9.500h3" stroke-dasharray="2 2"/><path d="m14.500 5 6 6-8 8h-4l-3.500-3.500a1.200 1.200 0 0 1 0-1.700zM10 9.500l6 6M12.500 19h8"/>',scatter:'<circle cx="8" cy="8.500" r="5"/><path d="M8 9.500v11"/><circle class="s" cx="18" cy="9.500" r="1.800"/><path d="M18 13v4.500M15.800 14h4.400M18 17.500l-1.600 3M18 17.500l1.600 3"/>'},R_={select:["\u05D1\u05D7\u05D9\u05E8\u05D4","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D1\u05D5\u05D7\u05E8\u05EA \u05D2\u05D5\u05E3 \u05D0\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8, Shift \u05DE\u05D5\u05E1\u05D9\u05E3 \u05D2\u05D5\u05E4\u05D9\u05DD \xB7 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4: \u05DB\u05E0\u05D9\u05E1\u05D4 \u05DC\u05EA\u05D5\u05DA \u05E7\u05D1\u05D5\u05E6\u05D4, \u05D0\u05D5 \u05E2\u05E8\u05D9\u05DB\u05EA \u05D8\u05E7\u05E1\u05D8 \xB7 \u05E7\u05DC\u05D9\u05E7 \u05D9\u05DE\u05E0\u05D9 \u05E4\u05D5\u05EA\u05D7 \u05EA\u05E4\u05E8\u05D9\u05D8"],area:["\u05E6\u05D1\u05D9\u05E2\u05EA \u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05E4\u05D9\u05E0\u05D5\u05EA \u05D4\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF. Enter \u05D0\u05D5 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05DC\u05E1\u05D9\u05D5\u05DD, Esc \u05DE\u05D1\u05D8\u05DC \u05D5\u05D7\u05D5\u05D6\u05E8 \u05DC\u05D1\u05D7\u05D9\u05E8\u05D4."],shape:["\u05E6\u05D5\u05E8\u05D5\u05EA","\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E6\u05D5\u05E8\u05D4 \u05D1\u05E4\u05D0\u05E0\u05DC \u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D4\u05DE\u05E9\u05D8\u05D7: \u05E7\u05E8\u05E7\u05E2, \u05D2\u05D2 \u05D0\u05D5 \u05E7\u05D9\u05E8."],arrow:["\u05D7\u05E5","\u05D4\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4 \u05E7\u05D5\u05D1\u05E2\u05EA \u05D0\u05EA \u05D4\u05D2\u05D5\u05D1\u05D4, \u05D5\u05D4\u05E9\u05D0\u05E8 \u05E0\u05E9\u05D0\u05E8\u05D5\u05EA \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E9\u05D5\u05E8. Enter \u05D0\u05D5 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05DC\u05E1\u05D9\u05D5\u05DD."],vert:["\u05D7\u05E5 \u05D0\u05E0\u05DB\u05D9","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC, \u05D5\u05D0\u05D6 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DE\u05E2\u05DC \u05D0\u05D5 \u05DE\u05EA\u05D7\u05EA \u05DC\u05E7\u05D1\u05D9\u05E2\u05EA \u05D4\u05D0\u05D5\u05E8\u05DA \u05D5\u05D4\u05DB\u05D9\u05D5\u05D5\u05DF."],pin:["\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC \u05DE\u05E6\u05D9\u05D1\u05D4 \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF."],text:["\u05D8\u05E7\u05E1\u05D8","\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8 \u05D1\u05E6\u05D3. \u05E2\u05DC \u05D4\u05DE\u05E9\u05D8\u05D7: \u05E9\u05EA\u05D9 \u05DC\u05D7\u05D9\u05E6\u05D5\u05EA \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05DB\u05D9\u05D5\u05D5\u05DF. \u05DE\u05D5\u05DC \u05D4\u05E6\u05D5\u05E4\u05D4: \u05DC\u05D7\u05D9\u05E6\u05D4 \u05D0\u05D7\u05EA."],clean:["\u05E0\u05D9\u05E7\u05D5\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD","\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05E7\u05D5\u05D5\u05D9\u05DD \u05DE\u05D9\u05D5\u05EA\u05E8\u05D9\u05DD \u05E9\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC \u05D5\u05DE\u05D5\u05D7\u05E7\u05D9\u05DD. Delete \u05DE\u05D5\u05D7\u05E7, Esc \u05DE\u05D1\u05D8\u05DC \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05D5\u05DF."],scatter:["\u05E2\u05E6\u05D9\u05DD \u05D5\u05D0\u05E0\u05E9\u05D9\u05DD","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DC\u05D0\u05D5\u05E8\u05DA \u05E7\u05D5 \u05D5\u05BEEnter \u05DE\u05E1\u05D9\u05D9\u05DD. \u05E0\u05E7\u05D5\u05D3\u05D4 \u05D0\u05D7\u05EA \u05D5\u05BEEnter \u05DE\u05E6\u05D9\u05D1\u05D9\u05DD \u05E4\u05E8\u05D9\u05D8 \u05D1\u05D5\u05D3\u05D3."]};function nd(n){n!==Wt&&(di=new Set,We=null,br=null,Ji=!1),Wt=n,n==="clean"&&IA(),n!=="select"&&(To&&(Ze.shut.paint=!0,Co()),To=!1,F_("item")),ie=null,Jt=n==="select"?Jt:null,$e=null,jr=null,Vt(),Oe()}var Xn=(n,...t)=>ot("label",{className:"row"},ot("span",{textContent:n}),...t),Ms=(n,t,e,i,s)=>{let r=!1;return ot("input",{type:"range",min:t,max:e,step:i,value:n,oninput:a=>{r||(ia(),r=!0),s(+a.target.value)},onchange:()=>{r=!1}})},id={texFg:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.500" y="3.500" width="17" height="17" rx="1.500" fill="#fff" stroke="#1f2a33" stroke-width="1.4"/><g style="fill:var(--c)"><circle cx="8" cy="8" r="2.300"/><circle cx="16" cy="8" r="2.300"/><circle cx="12" cy="12" r="2.300"/><circle cx="8" cy="16" r="2.300"/><circle cx="16" cy="16" r="2.300"/></g></svg>',texBg:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect style="fill:var(--c)" stroke="#1f2a33" stroke-width="1.4" x="3.500" y="3.500" width="17" height="17" rx="1.500"/><g fill="#fff" stroke="none"><circle cx="8" cy="8" r="2.300"/><circle cx="16" cy="8" r="2.300"/><circle cx="12" cy="12" r="2.300"/><circle cx="8" cy="16" r="2.300"/><circle cx="16" cy="16" r="2.300"/></g></svg>',edge:'<svg viewBox="0 0 24 24"><path class="o" d="M4 20 20 4"/><path class="c" d="M4 20 20 4"/></svg>',base:'<svg viewBox="0 0 24 24"><path class="f" d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path class="l" d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>',ground:'<svg viewBox="0 0 24 24"><path class="f" d="m12 11 10 5-10 5-10-5z"/><path class="l" d="M8.5 13V6.5L12 5l3.5 1.5V13L12 14.7z" fill="#fff"/></svg>',fill:'<svg viewBox="0 0 24 24"><circle class="f" cx="12" cy="12" r="9"/></svg>',line:'<svg viewBox="0 0 24 24"><circle class="o" cx="12" cy="12" r="8"/><circle class="c" cx="12" cy="12" r="8"/></svg>',noFill:'<svg viewBox="0 0 24 24"><circle class="l" cx="12" cy="12" r="9"/><path class="no" d="M5.600 18.400 18.400 5.600"/></svg>',noLine:'<svg viewBox="0 0 24 24"><circle class="l" cx="12" cy="12" r="9" stroke-dasharray="2.500 3.200"/><path class="no" d="M5.600 18.400 18.400 5.600"/></svg>',text:'<svg viewBox="0 0 24 24"><path class="l" d="M6 5.500V3.500h12v2M12 3.500V14M9.500 14h5"/><path class="f" d="M3.500 17.500h17v4h-17z"/></svg>',tree:'<svg viewBox="0 0 24 24"><path class="l" d="M12 14v7.500"/><circle class="f" cx="12" cy="9" r="6.500"/></svg>',man:'<svg viewBox="0 0 24 24"><circle class="f" cx="12" cy="5" r="2.800"/><path class="f" d="M8 10h8v6h-1.500v6h-5v-6H8z"/></svg>',area:'<svg viewBox="0 0 24 24"><path class="f" d="M4 7 17 4l3.500 11L9 20z"/></svg>',arrow:'<svg viewBox="0 0 24 24"><path class="o" d="M4 19 18 6M10.500 5H19v8.500"/><path class="c" d="M4 19 18 6M10.500 5H19v8.500"/></svg>'},Oi=(n,t,e,i)=>{let s=ot("label",{className:"swatch","data-tip":t,innerHTML:id[n]}),r=a=>s.style.setProperty("--c",a);return s.append(CA(e,a=>{r(a),i(a)},t)),r(e),s},CA=(n,t,e)=>{let i=!1;return ot("input",{type:"color",value:n,"aria-label":e,oninput:s=>{i||(ia(),i=!0),t(s.target.value)},onchange:()=>{i=!1}})},Ws=(n,t,e)=>ot("label",{className:"chk"},ot("input",{type:"checkbox",checked:t,onchange:i=>e(i.target.checked)}),n),eg=(n,t,e,i)=>{let s=ot("select",{"aria-label":i||"",onchange:r=>e(r.target.value)},...Object.entries(n).map(([r,a])=>ot("option",{value:r,textContent:a})));return s.value=t,s},Sr=(n,t,e)=>ot("div",{className:"seg"},...Object.entries(n).map(([i,s])=>ot("button",{textContent:s,"aria-pressed":i===t,onclick:()=>e(i)}))),$m={solid:["\u05D0\u05D8\u05D5\u05DD",'<path d="m12 3.500 7.500 4.200v8.600L12 20.500l-7.500-4.200V7.700z" fill="currentColor"/><path d="m4.500 7.700 7.500 4.200 7.500-4.200M12 11.900v8.600" class="cut"/>'],x:["\u05E9\u05E7\u05D5\u05E3",'<path d="m12 3.500 7.500 4.200v8.600L12 20.500l-7.500-4.200V7.700zM4.500 7.700l7.500 4.200 7.500-4.200M12 11.900v8.600"/><path d="M12 3.500v8.400M4.500 16.300l7.500-4.400 7.500 4.400" stroke-dasharray="1.500 2.200" stroke-width="1.200"/>'],h:["\u05D4\u05E1\u05EA\u05E8\u05D4",'<path d="M3 12s3.300-5.500 9-5.500S21 12 21 12s-3.300 5.500-9 5.500S3 12 3 12z"/><circle cx="12" cy="12" r="2.500"/><path d="m4.500 19.500 15-15"/>'],none:["\u05E0\u05D9\u05E7\u05D5\u05D9",'<path d="m13.500 4.500 6 6-8.500 8.500H7.500L4 15.500a1.200 1.200 0 0 1 0-1.700zM9 9l6 6M11 19h9"/>']},RA=(n,t,e)=>ot("div",{className:"seg looks",role:"group","aria-label":"\u05DE\u05E8\u05D0\u05D4"},...n.map(i=>ot("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${$m[i][1]}</svg>`,"data-tip":$m[i][0],"aria-label":$m[i][0],"data-look":i,"aria-pressed":i===t,onclick:()=>{e(i);let s=Pt(`[data-look=${i}]`);s&&s.focus({preventScroll:!0})}})));function P_(n,t,e,i,s){let r=lt.schemes.some(a=>a.items.some(o=>o.type===t.id)||Object.values(a.paint).some(o=>o.t===t.id));return ot("div",{className:"type"+(e?" on":"")},ot("button",{className:"use",title:"\u05D1\u05D7\u05D9\u05E8\u05D4","aria-label":"\u05D1\u05D7\u05D9\u05E8\u05EA "+t.name,"aria-pressed":e,onclick:i}),Oi(n===lt.arrowTypes?"arrow":"area","\u05E6\u05D1\u05E2 "+t.name,t.color,a=>{t.color=a,nn("all")}),ot("input",{type:"text",value:t.name,"aria-label":"\u05E9\u05DD",onchange:a=>le(()=>{t.name=a.target.value})}),ot("button",{className:"x",textContent:"\xD7",title:r?"\u05D4\u05E1\u05D5\u05D2 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D5\u05DC\u05DB\u05DF \u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05D5\u05EA\u05D5":"\u05DE\u05D7\u05D9\u05E7\u05D4",disabled:r||n.length<2,onclick:()=>{le(()=>{n.splice(n.indexOf(t),1)}),Mr=lt.fillTypes[0].id,xc=lt.arrowTypes[0].id,Vt()}}),...e?s:[])}function u_(n,t){return[...lt.arrowTypes.map(e=>P_(lt.arrowTypes,e,e.id===n,()=>t(e.id),[ot("div",{className:"sub"},eg({solid:"\u05E8\u05E6\u05D9\u05E3",dashed:"\u05DE\u05E7\u05D5\u05D5\u05E7\u05D5",dotted:"\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA"},e.dash,i=>le(()=>{e.dash=i},"marks"),"\u05E1\u05D5\u05D2 \u05E7\u05D5"),eg({1:"\u05E8\u05D0\u05E9 \u05D0\u05D7\u05D3",2:"\u05E9\u05E0\u05D9 \u05E8\u05D0\u05E9\u05D9\u05DD",0:"\u05D1\u05DC\u05D9 \u05E8\u05D0\u05E9"},e.heads,i=>le(()=>{e.heads=+i},"marks"),"\u05E8\u05D0\u05E9\u05D9 \u05D7\u05E5"),Xn("\u05E2\u05D5\u05D1\u05D9",Ms(e.width,.4,5,.1,i=>{e.width=i,nn("marks")})))])),ot("button",{className:"ghost",textContent:"+ \u05E1\u05D5\u05D2 \u05D7\u05E5",onclick:()=>{let e=ri();le(()=>lt.arrowTypes.push({id:e,name:"\u05E1\u05D5\u05D2 \u05D7\u05D3\u05E9",color:"#7a5bb5",width:1.7,dash:"solid",heads:1}),"marks"),t(e)}})]}var wo=null,I_=n=>ra(n)?"plain":Cr(n)?"tex":"type";function ng(n,t,e,i){wo||(wo={p:"dots",fg:"#8d8782",bg:"#f6f3ef",s:Math.max(.3,+(it.unit*1.6).toPrecision(1))});let s=i?i.way:I_(t),r=[...new Set(lt.schemes.flatMap(l=>[...Object.values(l.paint).map(c=>c.t),...l.items.map(c=>c.type)]).filter(ra))].slice(-8),a=i?[...new Set([bo,...r])]:r,o=i?i.now:t;return i&&s==="plain"&&!ra(t)&&(t=bo),[Sr({plain:"\u05E6\u05D1\u05E2 \u05D7\u05D5\u05E4\u05E9\u05D9",type:"\u05DC\u05E4\u05D9 \u05D9\u05D9\u05E2\u05D5\u05D3",tex:"\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4"},s,l=>{l!==s&&(i?i.set(l):e(l==="plain"?bo:l==="tex"?cd(wo):Mr))}),...s==="plain"?[ot("div",{className:"paint wrap"},Oi(n,"\u05D1\u05D7\u05D9\u05E8\u05EA \u05E6\u05D1\u05E2",t,l=>{bo=l,e(l,!0)}),...a.map(l=>{let c=ot("button",{className:"chip",title:"\u05E6\u05D1\u05E2 \u05E9\u05DB\u05D1\u05E8 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9","aria-label":"\u05E6\u05D1\u05E2 \u05E9\u05DB\u05D1\u05E8 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 "+l,"aria-pressed":l===o,onclick:()=>{bo=l,e(l)}});return c.style.background=l,c}))]:s==="tex"?PA(Cr(o)?sa(o):null,e):VA(o,e)]}function PA(n,t){n&&(wo=n);let e={...n||wo},i=Object.keys($s).map(()=>ot("canvas")),s=()=>it.patternPics(e.fg,e.bg,i),r=h=>{wo={...e},t(cd(e),h)};s();let a=Math.log(.1),o=Math.log(30),l=h=>`${h<1?Math.round(h*100)+' \u05E1"\u05DE':+h.toFixed(1)+" \u05DE'"}`,c=Ms((Math.log(e.s)-a)/(o-a),0,1,.01,h=>{e.s=+Math.exp(a+h*(o-a)).toPrecision(2),c.previousElementSibling.textContent=`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 ${l(e.s)}`,r(!0)});return c.setAttribute("aria-label","\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DC \u05D4\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4"),[ot("div",{className:"icons tex"},...Object.entries($s).map(([h,u],f)=>ot("button",{"data-tip":u,"aria-label":u,"data-tex":h,"aria-pressed":!!n&&h===e.p,onclick:()=>{e.p=h,r();let d=Pt(`[data-tex=${h}]`);d&&d.focus({preventScroll:!0})}},i[f]))),ot("div",{className:"paint"},Oi("texFg","\u05E6\u05D1\u05E2 \u05D4\u05D3\u05D5\u05D2\u05DE\u05D4",e.fg,h=>{e.fg=h,s(),r(!0)}),Oi("texBg","\u05E6\u05D1\u05E2 \u05D4\u05E8\u05E7\u05E2 \u05E9\u05DC \u05D4\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4",e.bg,h=>{e.bg=h,s(),r(!0)}),ot("button",{className:"swatch swap",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.500h13M14.500 5 18 8.500 14.500 12M19 15.500H6M9.500 12 6 15.500 9.500 19"/></svg>',"data-tip":"\u05D4\u05D7\u05DC\u05E4\u05D4 \u05D1\u05D9\u05DF \u05D4\u05E6\u05D1\u05E2\u05D9\u05DD","aria-label":"\u05D4\u05D7\u05DC\u05E4\u05D4 \u05D1\u05D9\u05DF \u05D4\u05E6\u05D1\u05E2\u05D9\u05DD",onclick:()=>{[e.fg,e.bg]=[e.bg,e.fg],r()}})),Xn(`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 ${l(e.s)}`,c)]}var di=new Set,We=null,br=null,Ji=!1,cc=40,_r={key:"",on:new Map,t:0},Mc=()=>Ji?it.seenCut:it.seen,uc=n=>n.toLocaleString(),Zm=()=>Object.values(lt.cut||{}).reduce((n,t)=>n+t.length,0);function IA(){Te.lines&&Te.lines.kind||(_s("\u05DE\u05D6\u05D4\u05D4 \u05E7\u05D5\u05D5\u05D9\u05DD\u2026"),setTimeout(()=>{let n=performance.now();Dy(Te),_s(""),Wt==="clean"&&Vt(),Te.lines.ms=Math.round(performance.now()-n)},30))}function vr(n){di=new Set(n),Vt(),Oe()}var h_={free:["\u05E7\u05D5\u05D5\u05D9\u05DD \u05EA\u05DC\u05D5\u05E9\u05D9\u05DD","\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05DC\u05D0 \u05EA\u05D5\u05D7\u05DE\u05D9\u05DD \u05E9\u05D5\u05DD \u05DE\u05E9\u05D8\u05D7",(n,t)=>n.kind[t]===1],flat:["\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05D7\u05D5\u05E6\u05D9\u05DD \u05DE\u05E9\u05D8\u05D7","\u05E7\u05D5\u05D5\u05D9\u05DD \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05D7\u05DC\u05E7\u05D9\u05DD \u05E9\u05DC \u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E9\u05D5\u05E8, \u05D1\u05D0\u05D5\u05EA\u05D5 \u05E6\u05D1\u05E2. \u05DB\u05D5\u05DC\u05DC \u05D7\u05DC\u05D5\u05E7\u05D5\u05EA \u05DE\u05DB\u05D5\u05D5\u05E0\u05D5\u05EA, \u05DC\u05DE\u05E9\u05DC \u05E7\u05D5\u05D5\u05D9 \u05E7\u05D5\u05DE\u05D5\u05EA \u05E2\u05DC \u05D7\u05D6\u05D9\u05EA",(n,t)=>n.kind[t]===2],short:["\u05E7\u05D5\u05D5\u05D9\u05DD \u05E7\u05E6\u05E8\u05D9\u05DD","\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05DB\u05DC \u05D4\u05D0\u05D5\u05E8\u05DA \u05D4\u05E8\u05E6\u05D9\u05E3 \u05E9\u05DC\u05D4\u05DD \u05E7\u05E6\u05E8 \u05DE\u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05E0\u05D1\u05D7\u05E8\u05D4",(n,t)=>n.len[t]<cc/100]};function LA(){let n=Te.lines&&Te.lines.kind?Te.lines:null,t=Mc(),e=di.size,i=Ji?"\u05D4\u05D7\u05D6\u05E8\u05EA":"\u05DE\u05D7\u05D9\u05E7\u05EA",s=Object.entries(h_).map(([r,[a,o,l]])=>[r,a,o,n&&!Ji?t.filter(c=>l(n,c)):[]]);return fi("\u05E0\u05D9\u05E7\u05D5\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD",Sr({cut:"\u05DE\u05D7\u05D9\u05E7\u05D4",back:`\u05E9\u05D7\u05D6\u05D5\u05E8${Zm()?` (${uc(Zm())})`:""}`},Ji?"back":"cut",r=>{Ji=r==="back",br=null,vr([])}),...lt.style.edgeW>0?[]:[ot("p",{className:"warn",textContent:"\u05E2\u05D5\u05D1\u05D9 \u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05D1\u05E1\u05D2\u05E0\u05D5\u05DF \u05D4\u05D5\u05D0 0, \u05D5\u05DC\u05DB\u05DF \u05E7\u05D5\u05D5\u05D9 \u05D4\u05DE\u05D5\u05D3\u05DC \u05DC\u05D0 \u05DE\u05D5\u05E6\u05D2\u05D9\u05DD."})],ot("p",{className:"dim",textContent:Ji?"\u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05E0\u05DE\u05D7\u05E7\u05D5 \u05DE\u05D5\u05E4\u05D9\u05E2\u05D9\u05DD \u05D1\u05DB\u05D7\u05D5\u05DC. \u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05D0\u05EA \u05DE\u05D4 \u05E9\u05E8\u05D5\u05E6\u05D9\u05DD \u05DC\u05D4\u05D7\u05D6\u05D9\u05E8.":"\u05DC\u05D7\u05D9\u05E6\u05D4 \u05DE\u05E1\u05DE\u05E0\u05EA \u05E7\u05D5, \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05D0\u05EA \u05DB\u05DC \u05D4\u05D4\u05DE\u05E9\u05DA \u05E9\u05DC\u05D5. \u05DE\u05E1\u05D2\u05E8\u05EA \u05DC\u05E6\u05D3 \u05D9\u05DE\u05D9\u05DF \u05DE\u05E1\u05DE\u05E0\u05EA \u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05DC\u05DE\u05D9\u05DD \u05E9\u05D1\u05EA\u05D5\u05DB\u05D4, \u05D5\u05DC\u05E6\u05D3 \u05E9\u05DE\u05D0\u05DC \u05D2\u05DD \u05DB\u05DC \u05E7\u05D5 \u05E9\u05D4\u05D9\u05D0 \u05E0\u05D5\u05D2\u05E2\u05EA \u05D1\u05D5. Shift \u05D5\u05DE\u05E1\u05D2\u05E8\u05EA \u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD \u05DE\u05D4\u05E1\u05D9\u05DE\u05D5\u05DF."}),...Ji?[]:[ot("h3",{textContent:"\u05D6\u05D9\u05D4\u05D5\u05D9 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9"}),...s.flatMap(([r,a,o,l])=>{let c=l.length>0&&l.every(h=>di.has(h));return[ot("button",{className:"find","data-find":r,title:o,disabled:!l.length,"aria-pressed":c,onclick:()=>{let h=new Set(di);for(let u of l)c?h.delete(u):h.add(u);vr(h),Pt(`[data-find=${r}]`).focus({preventScroll:!0})}},ot("span",{textContent:a}),ot("b",{textContent:n?uc(l.length):"\u2026"})),...r==="short"?[Xn(`\u05E2\u05D3 ${cc} \u05E1"\u05DE`,ot("input",{type:"range",min:5,max:300,step:5,value:cc,"aria-label":"\u05D0\u05D5\u05E8\u05DA \u05DE\u05E8\u05D1\u05D9 \u05E9\u05DC \u05E7\u05D5 \u05E7\u05E6\u05E8",oninput:h=>{cc=+h.target.value,h.target.previousElementSibling.textContent=`\u05E2\u05D3 ${cc} \u05E1"\u05DE`,Pt("[data-find=short] b").textContent=n?uc(Mc().filter(u=>h_.short[2](n,u)).length):"\u2026"},onchange:()=>Vt()}))]:[]]})],ot("div",{className:"pair"},ot("button",{className:"main",id:"wipe",textContent:e?`${i} ${e===1?"\u05E7\u05D5 \u05D0\u05D7\u05D3":uc(e)+" \u05E7\u05D5\u05D5\u05D9\u05DD"}`:`${i} \u05D4\u05DE\u05E1\u05D5\u05DE\u05E0\u05D9\u05DD`,title:"Delete",disabled:!e,onclick:L_}),ot("button",{textContent:"\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05E1\u05D9\u05DE\u05D5\u05DF",title:"Esc",disabled:!e,onclick:()=>vr([])})),...Ji?[ot("button",{className:"ghost",textContent:"\u05D4\u05D7\u05D6\u05E8\u05EA \u05DB\u05DC \u05DE\u05D4 \u05E9\u05E0\u05DE\u05D7\u05E7",disabled:!Zm(),onclick:()=>{le(()=>{delete lt.cut},"base"),vr([]),Xe("\u05DB\u05DC \u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05D4\u05D5\u05D7\u05D6\u05E8\u05D5")}})]:[],ot("p",{className:"dim",textContent:"\u05D4\u05DE\u05D7\u05D9\u05E7\u05D4 \u05D7\u05DC\u05D4 \u05E2\u05DC \u05DB\u05DC \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD \u05D5\u05E2\u05DC \u05D4\u05D9\u05D9\u05E6\u05D5\u05D0. \u05D4\u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3 \u05D5\u05D4\u05E7\u05D5\u05D1\u05E5 \u05D1\u05E1\u05E7\u05E6'\u05D0\u05E4 \u05DC\u05D0 \u05DE\u05E9\u05EA\u05E0\u05D9\u05DD."}))}function L_(){let n=di.size;if(!n)return;let t=Yi(Te),e=Ny(t,[...di],Mc()),i=!Ji;le(()=>{lt.cut=Py(Te,lt.cut,e,i),Object.keys(lt.cut).length||delete lt.cut},"base"),br=null,vr([]);let s=n===1?"\u05E7\u05D5 \u05D0\u05D7\u05D3":uc(n)+" \u05E7\u05D5\u05D5\u05D9\u05DD";Xe(i?`${n===1?"\u05E0\u05DE\u05D7\u05E7":"\u05E0\u05DE\u05D7\u05E7\u05D5"} ${s}. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D7\u05D6\u05D9\u05E8 \u05E2\u05DD "\u05D1\u05D9\u05D8\u05D5\u05DC \u05E4\u05E2\u05D5\u05DC\u05D4" \u05D0\u05D5 \u05D1\u05DC\u05E9\u05D5\u05E0\u05D9\u05EA \u05D4\u05E9\u05D7\u05D6\u05D5\u05E8`:`${n===1?"\u05D4\u05D5\u05D7\u05D6\u05E8":"\u05D4\u05D5\u05D7\u05D6\u05E8\u05D5"} ${s}`)}function NA(){if(!We)return;let n=We,t=Yi(Te),e=Mc(),i=new Set(di);if(We=null,n.moved){let r=it.linesIn(Math.min(n.x,n.x1),Math.min(n.y,n.y1),Math.max(n.x,n.x1),Math.max(n.y,n.y1),e,n.x1<n.x);for(let a of r)n.off?i.delete(a):i.add(a);return vr(i)}let s=it.lineAt(n.x,n.y,e);if(s===null)return Oe();if(n.twice){let r=new Set(e),a=i.has(s);for(let o of Tm(t,wm(t,s,l=>r.has(l)),e))a?i.add(o):i.delete(o)}else{let r=!i.has(s)&&!n.off;for(let a of Tm(t,[s],e))r?i.add(a):i.delete(a)}vr(i)}function DA(n){let t=it.cam.matrixWorld.elements.join()+it.cam.projectionMatrix.elements.join()+it.W,e=t===_r.key,i=s=>{let r="";for(let a of s){let o=it.ends2(a);o&&(r+=`M${o[0].toFixed(1)} ${o[1].toFixed(1)}L${o[2].toFixed(1)} ${o[3].toFixed(1)}`)}return r};if(!e)clearTimeout(_r.t),_r.t=setTimeout(()=>{_r={key:t,on:new Map,t:0},Wt==="clean"&&Oe()},_r.key?140:0);else{let s=a=>{let o=_r.on.get(a);return o===void 0&&_r.on.set(a,o=it.lineSeen(a)),o},r=a=>a.length>2e4?a:a.filter(s);if(Ji&&n("path",{d:i(r(it.seenCut)),class:"gone"}),di.size){let a=i(r([...di]));n("path",{d:a,class:"marked halo"}),n("path",{d:a,class:"marked"})}}br!==null&&!We&&n("path",{d:i([br]),class:"nearline"}),We&&We.moved&&n("rect",{x:Math.min(We.x,We.x1),y:Math.min(We.y,We.y1),width:Math.abs(We.x1-We.x),height:Math.abs(We.y1-We.y),class:"box"+(We.x1<We.x?" touch":"")})}var ke=[],Ki="",Zf=null,N_=()=>ke.length>1?`\u05E0\u05D1\u05D7\u05E8\u05D5 ${ke.length} \u05E4\u05E8\u05D9\u05D8\u05D9\u05DD \u05DE\u05D4\u05DE\u05D5\u05D3\u05DC`:ke[0].kind==="face"?"\u05E0\u05D1\u05D7\u05E8 \u05DE\u05E9\u05D8\u05D7 \u05D0\u05D7\u05D3":ke[0].kind==="body"?"\u05E0\u05D1\u05D7\u05E8 \u05D2\u05D5\u05E3 \u05D0\u05D7\u05D3":"\u05E0\u05D1\u05D7\u05E8\u05D4 \u05E7\u05D1\u05D5\u05E6\u05D4 \u05D0\u05D5 \u05E7\u05D5\u05DE\u05E4\u05D5\u05E0\u05E0\u05D8";function Eo(){ke=[],Ki="",Zf=null,To&&Wt==="select"&&(Ze.shut.paint=!0,To=!1,Co())}function Sc(n){if(!n.length)return Eo();let t=!ke.length;ke=n,Zf=null,Qr("paint")||(To=!0,F_("paint")),t&&requestAnimationFrame(()=>{let e=Pt("[data-part=paint]");e&&ke.length&&e.scrollIntoView({block:"nearest"})})}function UA(n,t,e){let i=it.hit(n,t);if(!i){e||Eo();return}let s=Te.parts[i.part],r=Ki&&(s.key===Ki||s.key.startsWith(Ki+"/"));!e&&!r&&(Ki="");let a=s.alias&&ke.find(c=>c.kind==="body"&&c.part===i.part),o=a||sc(Te,i,Ki),l=ke.some(c=>c.k===o.k&&c.kind===o.kind);if(!e){l&&ke.length===1||Sc([o]);return}Sc(l?ke.filter(c=>c.k!==o.k||c.kind!==o.kind):[...ke,o])}function FA(n,t,e){let i=it.hit(n,t);if(!i)return;if(Te.parts[i.part].alias){let r=Ff(Te,i.part);Sc([...e?ke.filter(a=>a.part!==i.part):[],r])}else{let r=ke.length===1&&ke[0];if(e||!r||r.kind!=="group"||!r.parts.includes(i.part))return;Ki=r.k,Sc([sc(Te,i,Ki)])}Vt(),Oe()}function OA(){let n=ke.length===1&&Ki;if(!n)return Eo();Ki=n.includes("/")?n.slice(0,n.lastIndexOf("/")):"",Sc([rc(Te,n)])}function BA(){let n=new Set,t=new Set,e=ue().paint;for(let i of ke)for(let s of i.faces){let r=it.look(Te.faces[s].part,s,e);n.add(r.t||""),t.add(r.m||"")}return{t:n.size===1?[...n][0]:void 0,m:t.size===1?[...t][0]:void 0}}function f_(n,t,e){let i=()=>{for(let s of ke)Gy(Te,ue().paint,s,n,t,(...r)=>it.look(...r))};e?(i(),nn("base")):(le(i,"base"),Vt())}function kA(){let n=ke.filter(a=>a.kind!=="face"&&ec(Te,ue().paint,a).built>.3);if(!n.length)return[];let t=n.map(a=>ec(Te,ue().paint,a)),e=Math.max(...t.map(a=>a.built)),i=t[0].now,s=a=>`\u05D2\u05D5\u05D1\u05D4 ${Math.round(a*10)/10} \u05DE'`,r=Xn(s(i),Ms(i,Math.max(.5,Math.round(e*.05)),Math.max(30,Math.ceil(e*3)),.5,a=>{for(let o of n)Cm(Te,ue().paint,o,a);r.firstChild.textContent=s(a),nn("all")}));return r.querySelector("input").setAttribute("aria-label","\u05D2\u05D5\u05D1\u05D4 \u05D4\u05E0\u05E4\u05D7 \u05D1\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4"),r.querySelector("input").addEventListener("change",()=>Vt()),r.title="\u05E8\u05E7 \u05D1\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4. \u05D4\u05DE\u05D5\u05D3\u05DC \u05D1\u05E1\u05E7\u05E6'\u05D0\u05E4 \u05DC\u05D0 \u05DE\u05E9\u05EA\u05E0\u05D4",[r,...t.some(a=>Math.abs(a.now-a.built)>.01)?[ot("button",{className:"ghost",textContent:"\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D2\u05D5\u05D1\u05D4 \u05D4\u05DE\u05E7\u05D5\u05E8\u05D9",onclick:()=>{le(()=>{for(let a of n)Cm(Te,ue().paint,a,ec(Te,ue().paint,a).built)}),Vt()}})]:[]]}function zA(){let{t:n,m:t}=BA(),e=Zf??I_(n||gc||Mr);return fi("\u05E6\u05D1\u05D9\u05E2\u05D4",ot("p",{textContent:N_()}),RA(["solid","x","h","none"],t===void 0?"":t||"solid",i=>f_(i)),...ng("base",n||(e==="plain"?bo:Mr),(i,s)=>{D_(i,!0),f_("type",i,s)},{way:e,set:i=>{Zf=i,Vt()},now:n}),...kA(),ot("button",{className:"ghost",textContent:"\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05D1\u05D7\u05D9\u05E8\u05D4",title:"Esc",onclick:()=>{Eo(),Vt(),Oe()}}))}var D_=(n,t)=>{ra(n)||Cr(n)?gc=n:(gc=null,Mr=n),t||Vt()};function VA(n,t){return[...lt.fillTypes.map(e=>P_(lt.fillTypes,e,e.id===n,()=>t(e.id),[ot("div",{className:"sub"},Ws("\u05D2\u05E8\u05D3\u05D9\u05D0\u05E0\u05D8",e.grad,i=>le(()=>{e.grad=i})),Ws("\u05D1\u05DE\u05E7\u05E8\u05D0",!e.hide,i=>le(()=>{e.hide=!i},"marks")))])),ot("button",{className:"ghost",textContent:"+ \u05D9\u05D9\u05E2\u05D5\u05D3",onclick:()=>{let e=ri();le(()=>lt.fillTypes.push({id:e,name:"\u05D9\u05D9\u05E2\u05D5\u05D3 \u05D7\u05D3\u05E9",color:"#c9a227",grad:!1})),t(e)}})]}var fi=(n,...t)=>({t:n,k:t}),ea={views:"\u05DE\u05D1\u05D8\u05D9\u05DD \u05D5\u05E9\u05DB\u05D1\u05D5\u05EA",item:"\u05D0\u05DC\u05DE\u05E0\u05D8",paint:"\u05E6\u05D1\u05D9\u05E2\u05D4",style:"\u05E1\u05D2\u05E0\u05D5\u05DF"},pc=Object.keys(ea),U_="axo-panel-v1",Ze={order:pc,gone:{},shut:{views:!0,paint:!0}},Gf=!1,To=!1;try{let n=JSON.parse(localStorage.getItem(U_));n&&(Ze={order:[...n.order.filter(t=>ea[t]),...pc.filter(t=>!n.order.includes(t))],gone:n.gone||{},shut:n.shut||{}})}catch{}var Co=()=>{try{localStorage.setItem(U_,JSON.stringify(Ze))}catch{}},Qr=n=>!Ze.gone[n]&&!Ze.shut[n];function F_(n){Qr(n)||(Ze.gone[n]&&Xe(`"${ea[n]}" \u05D4\u05D5\u05D7\u05D6\u05E8 \u05DC\u05E4\u05D0\u05E0\u05DC`),delete Ze.gone[n],delete Ze.shut[n],Co())}function d_(n){n==="paint"&&(To=!1),Ze.shut[n]?delete Ze.shut[n]:Ze.shut[n]=!0,Co(),Vt()}var O_=n=>{Ze.order=n,Co(),Vt()};function HA(n,t){if(n.button)return;n.preventDefault();let e=n.clientY,i=Pt(".choices"),s=f=>i.querySelector(`[data-row="${f}"]`),r=Ze.order.indexOf(t),a=s(Ze.order[1]).offsetTop-s(Ze.order[0]).offsetTop,o=Ze.order,l=!1,c=f=>{if(!l){if(Math.abs(f.clientY-e)<4)return;l=!0,i.classList.add("sorting"),s(t).classList.add("held")}let d=Ze.order.filter(p=>p!==t);d.splice(Math.max(0,Math.min(d.length,r+Math.round((f.clientY-e)/a))),0,t),o=d,o.forEach((p,y)=>{s(p).style.order=y+1})},h=f=>{removeEventListener("pointermove",c),removeEventListener("pointerup",h),removeEventListener("pointercancel",h),removeEventListener("keydown",u,!0),l&&(f.type==="pointerup"?O_(o):Vt())},u=f=>{f.key==="Escape"&&(f.preventDefault(),f.stopPropagation(),h(f))};addEventListener("pointermove",c),addEventListener("pointerup",h),addEventListener("pointercancel",h),addEventListener("keydown",u,!0)}function GA(n,t){let e=[...Ze.order],i=e.indexOf(n),s=i+t;s<0||s>=e.length||(e.splice(i,1),e.splice(s,0,n),O_(e),Pt(`[data-row="${n}"] .grab`).focus())}var B_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',WA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/></svg>',XA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16l-6.200 7.500V19l-3.600-2v-4.500z"/></svg>';function qA(n,{t,k:e}){let i=Qr(n);return ot("section",{"data-part":n},ot("div",{className:"head",onclick:()=>d_(n)},ot("button",{className:"fold",innerHTML:B_,title:i?"\u05E1\u05D2\u05D9\u05E8\u05D4":"\u05E4\u05EA\u05D9\u05D7\u05D4","aria-label":ea[n],"aria-expanded":String(i),onclick:s=>{s.stopPropagation(),d_(n),Pt(`[data-part="${n}"] .fold`).focus()}}),ot("h2",{textContent:t})),...i?[ot("div",{className:"body"},...e)]:[])}function YA(){let n=pc.filter(t=>!Ze.gone[t]).length;return ot("div",{className:"filter"},ot("button",{id:"filter",innerHTML:XA+`<span>\u05E1\u05D9\u05E0\u05D5\u05DF${n<pc.length?` (${n} \u05DE\u05EA\u05D5\u05DA ${pc.length})`:""}</span>`,title:"\u05D0\u05D9\u05DC\u05D5 \u05D7\u05DC\u05E7\u05D9\u05DD \u05D9\u05D5\u05E4\u05D9\u05E2\u05D5 \u05D1\u05E4\u05D0\u05E0\u05DC, \u05D5\u05D1\u05D0\u05D9\u05D6\u05D4 \u05E1\u05D3\u05E8","aria-expanded":String(Gf),onclick:()=>{Gf=!Gf,Vt(),Pt("#filter").focus()}}),...Gf?[ot("div",{className:"choices",role:"group","aria-label":"\u05DE\u05D4 \u05DC\u05D4\u05E6\u05D9\u05D2 \u05D1\u05E4\u05D0\u05E0\u05DC"},...Ze.order.map(t=>ot("div",{className:"choice","data-row":t},Ws(ea[t],!Ze.gone[t],e=>{e?(delete Ze.gone[t],delete Ze.shut[t]):Ze.gone[t]=!0,Co(),Vt()}),ot("button",{className:"grab",innerHTML:WA,title:"\u05D2\u05E8\u05D9\u05E8\u05D4 \u05DC\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05E1\u05D3\u05E8","aria-label":`\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05DE\u05D9\u05E7\u05D5\u05DD \u05E9\u05DC ${ea[t]}, \u05D7\u05E6\u05D9\u05DD \u05DC\u05DE\u05E2\u05DC\u05D4 \u05D5\u05DC\u05DE\u05D8\u05D4`,onpointerdown:e=>HA(e,t),onkeydown:e=>{(e.key==="ArrowUp"||e.key==="ArrowDown")&&(e.preventDefault(),GA(t,e.key==="ArrowUp"?-1:1))}}))))]:[])}function Vt(){document.querySelectorAll("#tools [data-t]").forEach(o=>o.setAttribute("aria-pressed",o.dataset.t===Wt)),Pt("#hint").textContent=R_[Wt][1],ke.length&&(Jt||Wt!=="select")&&Eo();let n=lt.style,t={},e=Jt&&si(Jt),i=ue();if(Qr("views")&&(t.views=eE()),e){let o=(c,h,u="marks")=>{le(()=>{e[c]=h},u),Vt()},l=[];e.kind==="arrow"&&l.push(...u_(e.type,c=>o("type",c)),...g_(e),ot("button",{textContent:"\u05D4\u05D9\u05E4\u05D5\u05DA \u05DB\u05D9\u05D5\u05D5\u05DF",onclick:()=>o("pts",[...e.pts].reverse())})),e.kind==="area"&&l.push(ot("p",{textContent:`\u05E9\u05D8\u05D7: ${Math.round(oE(it.areaLine(e))).toLocaleString()} \u05DE"\u05E8 (\u05D1\u05D4\u05D9\u05D8\u05DC)`}),...ng("area",e.type,(c,h)=>{h?(e.type=c,nn("marks")):o("type",c)}),...g_(e)),e.kind==="pin"&&l.push(T_(e.icon,c=>o("icon",c)),...w_(e.icon,e,!0),...y_(e,c=>{le(c,"marks"),Vt()},()=>nn("marks"))),e.kind==="text"&&l.push(...p_(e,c=>{le(c,"marks"),Vt()},()=>nn("marks"))),e.kind==="shape"&&l.push(...__(e,c=>{le(c,"marks"),Vt()},()=>nn("marks"))),e.kind==="scatter"&&l.push(...m_(e,()=>nn("marks"))),l.push(sE(),ZA(e),...rE(e),ot("button",{className:"danger",textContent:"\u05DE\u05D7\u05D9\u05E7\u05D4",onclick:Tc})),t.item=fi({arrow:"\u05D7\u05E5 \u05E0\u05D1\u05D7\u05E8",area:"\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF \u05E0\u05D1\u05D7\u05E8",pin:"\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05E0\u05D1\u05D7\u05E8",text:"\u05D8\u05E7\u05E1\u05D8 \u05E0\u05D1\u05D7\u05E8",scatter:"\u05E9\u05D5\u05E8\u05D4 \u05E0\u05D1\u05D7\u05E8\u05EA",shape:"\u05E6\u05D5\u05E8\u05D4 \u05E0\u05D1\u05D7\u05E8\u05EA"}[e.kind],...l)}let s=()=>ke.length?zA():fi("\u05E6\u05D1\u05D9\u05E2\u05D4",ot("p",{className:"dim",textContent:"\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05D2\u05D5\u05E3 \u05D0\u05D5 \u05DE\u05E9\u05D8\u05D7 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4, \u05D5\u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D9\u05D5\u05E4\u05D9\u05E2\u05D5 \u05DB\u05D0\u05DF. \u05D0\u05EA \u05E6\u05D1\u05E2 \u05D4\u05E7\u05E8\u05E7\u05E2 \u05DE\u05E9\u05E0\u05D9\u05DD \u05EA\u05D7\u05EA \u05E1\u05D2\u05E0\u05D5\u05DF \u2190 \u05E8\u05E7\u05E2."}),ot("button",{className:"ghost",textContent:"\u05D4\u05D7\u05D6\u05E8\u05EA \u05DB\u05DC \u05D4\u05DE\u05D5\u05E1\u05EA\u05E8\u05D9\u05DD \u05D5\u05D4\u05E9\u05E7\u05D5\u05E4\u05D9\u05DD",disabled:!Object.values(i.paint).some(o=>o.m),onclick:()=>le(()=>{for(let o in i.paint)delete i.paint[o].m,Object.keys(i.paint[o]).length||delete i.paint[o]},"base")}));Qr("paint")&&(t.paint=s()),e||(Wt==="clean"?t.item=LA():Wt==="area"?t.item=fi("\u05E6\u05D1\u05E2 \u05D4\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF",x_(),...ng("area",gc||Mr,D_)):Wt==="arrow"||Wt==="vert"?t.item=fi("\u05E1\u05D5\u05D2 \u05D7\u05E5",...Wt==="arrow"?[x_()]:[],...u_(xc,o=>{xc=o,Vt()})):Wt==="pin"?t.item=fi("\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF",T_(fc,o=>{fc=o,Vt()}),...w_(fc,Km),...y_(Km,o=>{o(),Vt()},()=>{})):Wt==="shape"?(W_(),t.item=fi("\u05E6\u05D5\u05E8\u05D5\u05EA",...__(yc,o=>{o(),Vt()},()=>{}))):Wt==="text"?t.item=fi("\u05D8\u05E7\u05E1\u05D8",...p_(dc,o=>{o(),ie=null,Vt(),Oe()},()=>{})):Wt==="scatter"?t.item=fi("\u05E2\u05E6\u05D9\u05DD \u05D5\u05D0\u05E0\u05E9\u05D9\u05DD",Sr({tree:"\u05E2\u05E6\u05D9\u05DD",man:"\u05D0\u05E0\u05E9\u05D9\u05DD"},Xf.what,o=>{Xf=E_[o],Vt()}),...m_(Xf,()=>{})):t.item=fi("\u05D0\u05DC\u05DE\u05E0\u05D8",ot("p",{className:"dim",textContent:ke.length?`${N_()}. \u05E2\u05D5\u05E8\u05DB\u05D9\u05DD \u05EA\u05D7\u05EA "\u05E6\u05D1\u05D9\u05E2\u05D4". Shift \u05DE\u05D5\u05E1\u05D9\u05E3 \u05D0\u05D5 \u05DE\u05D5\u05E8\u05D9\u05D3, \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05E0\u05DB\u05E0\u05E1\u05EA \u05E4\u05E0\u05D9\u05DE\u05D4, Esc \u05D7\u05D5\u05D6\u05E8.`:"\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D2\u05D5\u05E3 \u05D0\u05D5 \u05E2\u05DC \u05D0\u05DC\u05DE\u05E0\u05D8 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4, \u05D0\u05D5 \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05DB\u05DC\u05D9 \u05DE\u05D4\u05E1\u05E8\u05D2\u05DC."}),...Xs&&Wt==="select"?[ot("button",{textContent:`\u05D4\u05D3\u05D1\u05E7\u05EA "${na(Xs.it)}" \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E7\u05D5\u05DD`,title:"Ctrl+V",onclick:ad})]:[]));let r=(o,l,c,h,u,f="base")=>Xn(o,Ms(n[l],c,h,u,d=>{n[l]=d,nn(f)}));Qr("style")&&(t.style=fi("\u05E1\u05D2\u05E0\u05D5\u05DF",Sr(Object.fromEntries(Object.entries(Rr).map(([o,l])=>[o,l.name])),n.preset,o=>{le(()=>{Object.assign(n,Rr[o],{preset:o})}),Vt()}),r("\u05DB\u05D9\u05D5\u05D5\u05DF \u05D4\u05E6\u05DC","az",0,360,1),r("\u05D2\u05D5\u05D1\u05D4 \u05D4\u05E9\u05DE\u05E9","el",15,80,1),r("\u05E2\u05D5\u05E6\u05DE\u05EA \u05E6\u05DC","shadow",0,1,.02),r("\u05E8\u05DB\u05D5\u05EA \u05E6\u05DC","blur",0,1,.02),r("\u05D4\u05E6\u05DC\u05DC\u05D4 \u05D1\u05D9\u05DF \u05E0\u05E4\u05D7\u05D9\u05DD","ao",0,1,.02),r("\u05D4\u05E6\u05DC\u05DC\u05D4 \u05E2\u05DC \u05D4\u05E4\u05D0\u05D5\u05EA","face",0,1,.02),r("\u05D8\u05D5\u05D5\u05D7 \u05D4\u05D4\u05E6\u05DC\u05DC\u05D4","reach",2,24,.5),r("\u05D7\u05D5\u05DD \u05D4\u05D0\u05D5\u05E8","warm",0,1,.02),ot("div",{className:"swatches",role:"group","aria-labelledby":"sw-title"},ot("span",{id:"sw-title",textContent:"\u05E6\u05D1\u05E2\u05D9\u05DD"}),ot("div",{},...[["\u05E7\u05D5\u05D5\u05D9\u05DD","edge","lines"],["\u05E0\u05E4\u05D7\u05D9\u05DD","base","solids"],["\u05E8\u05E7\u05E2","ground","ground"]].map(([o,l,c])=>{let h=ot("button",{className:"swatch","data-tip":o,"aria-label":o,id:c,"aria-expanded":String(So===l),innerHTML:id[l],onclick:()=>{So=So===l?null:l,Vt(),Pt("#"+h.id).focus()}});return h.style.setProperty("--c",n[l]),h}))),...So==="edge"?[ot("div",{className:"lines",role:"group","aria-label":"\u05E7\u05D5\u05D5\u05D9\u05DD"},ot("div",{className:"paint"},Oi("edge","\u05E6\u05D1\u05E2 \u05D4\u05E7\u05D5",n.edge,o=>{n.edge=o,Pt("#lines").style.setProperty("--c",o),nn("base")})),r("\u05E2\u05D5\u05D1\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD","edgeW",0,3,.1),r("\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8 \u05D7\u05D9\u05E6\u05D5\u05E0\u05D9","sil",0,9,.1),r("\u05E1\u05E7\u05D9\u05E6\u05EA\u05D9","sketch",0,1,.02))]:[],...So==="base"?[ot("div",{className:"lines",role:"group","aria-label":"\u05E0\u05E4\u05D7\u05D9\u05DD"},ot("div",{className:"paint"},Oi("base","\u05E6\u05D1\u05E2 \u05D4\u05E0\u05E4\u05D7\u05D9\u05DD",n.base,o=>{n.base=o,Pt("#solids").style.setProperty("--c",o),nn("base")})),Ws("\u05E6\u05D1\u05E2\u05D9\u05DD \u05DE\u05E7\u05D5\u05E8\u05D9\u05D9\u05DD \u05DE\u05D4\u05DE\u05D5\u05D3\u05DC",n.materials,o=>le(()=>{n.materials=o},"base")))]:[],...So==="ground"?[ot("div",{className:"lines",role:"group","aria-label":"\u05E8\u05E7\u05E2"},ot("div",{className:"paint"},Oi("ground","\u05E6\u05D1\u05E2 \u05D4\u05E8\u05E7\u05E2",n.ground,o=>{n.ground=o,Pt("#ground").style.setProperty("--c",o),nn("base")})),Ws("\u05DE\u05E9\u05D8\u05D7 \u05E7\u05E8\u05E7\u05E2",n.groundOn,o=>le(()=>{n.groundOn=o},"base")),r("\u05D3\u05D4\u05D9\u05D9\u05D4 \u05D1\u05E9\u05D5\u05DC\u05D9\u05D9\u05DD","vignette",0,1,.02,"view"),Ws("\u05DE\u05E7\u05E8\u05D0",n.legend,o=>le(()=>{n.legend=o},"marks")))]:[]));let a=Pt("#panel").scrollTop;Pt("#panel").replaceChildren(YA(),...Ze.order.filter(o=>!Ze.gone[o]).map(o=>qA(o,t[o]||fi(ea[o])))),Pt("#panel").scrollTop=a}var k_=(n,t,e)=>[Sr({lie:"\u05E2\u05DC \u05D4\u05DE\u05E9\u05D8\u05D7",stand:"\u05DE\u05D5\u05DC \u05D4\u05E6\u05D5\u05E4\u05D4"},n.stand?"stand":"lie",i=>{i==="stand"!=!!n.stand&&t(()=>{n.stand=i==="stand",n.id&&e(),delete n.z})}),...n.stand?[Ws("\u05E7\u05D5 \u05E9\u05DE\u05D7\u05D1\u05E8 \u05DC\u05E7\u05E8\u05E7\u05E2",n.stem!==!1,i=>t(()=>{n.stem=i}))]:[]];function p_(n,t,e){let i=()=>{let s=n.pts.map(r=>it.toLocal(r));if(n.stand)n.pts=[it.toWorld(s.length>1?s[0].clone().lerp(s[1],.5):s[0])];else{let r=it.normal(n.n),a=it.facing()[0];a.addScaledVector(r,-a.dot(r)).normalize().multiplyScalar(it.unit*6),n.pts=[s[0].clone().sub(a),s[0].clone().add(a)].map(o=>it.toWorld(o))}$e=null};return[Xn("\u05D8\u05E7\u05E1\u05D8",ot("input",{type:"text",value:n.text,onchange:s=>{n.id&&ia(),n.text=s.target.value,e()}})),...k_(n,t,i),Xn("\u05D2\u05D5\u05D3\u05DC",Ms(n.size,.6,8,.1,s=>{n.size=s,e()})),ot("div",{className:"paint"},Oi("text","\u05E6\u05D1\u05E2 \u05D4\u05D8\u05E7\u05E1\u05D8",n.color,s=>{n.color=s,e()}),ot("i"),Oi("area","\u05E6\u05D1\u05E2 \u05D4\u05E8\u05E7\u05E2",n.bg||"#ffffff",s=>{n.bg=s,n.plate=!0,Pt("[data-none=plate]").setAttribute("aria-pressed","false"),e()}),ot("button",{className:"swatch",innerHTML:id.noFill,"data-tip":"\u05D1\u05DC\u05D9 \u05E8\u05E7\u05E2","aria-label":"\u05D1\u05DC\u05D9 \u05E8\u05E7\u05E2","data-none":"plate","aria-pressed":!n.plate,onclick:()=>{t(()=>{n.plate=!n.plate,n.bg=n.bg||"#ffffff"}),Pt("[data-none=plate]").focus()}}))]}var m_=(n,t)=>[Xn("\u05DE\u05E8\u05D5\u05D5\u05D7",Ms(n.gap,1.5,25,.5,e=>{n.gap=e,t()})),Xn("\u05D2\u05D5\u05D1\u05D4",Ms(n.h,n.what==="tree"?2:1,n.what==="tree"?18:5,.25,e=>{n.h=e,t()})),ot("div",{className:"paint"},Oi(n.what==="tree"?"tree":"man",n.what==="tree"?"\u05E6\u05D1\u05E2 \u05D4\u05E2\u05E6\u05D9\u05DD":"\u05E6\u05D1\u05E2 \u05D4\u05D0\u05E0\u05E9\u05D9\u05DD",n.color,e=>{n.color=e,t()}))],$A={front:["\u05D4\u05D1\u05D0\u05D4 \u05DC\u05E7\u05D3\u05DE\u05D4",'<path class="s" d="M4 4h16v2.200H4z"/><path d="M12 20V9.500M7.500 14 12 9.500l4.500 4.500"/>'],up:["\u05E7\u05D3\u05D9\u05DE\u05D4",'<path d="M12 19V6M7 11l5-5 5 5"/>'],down:["\u05D0\u05D7\u05D5\u05E8\u05D4",'<path d="M12 5v13M7 13l5 5 5-5"/>'],back:["\u05D4\u05E2\u05D1\u05E8\u05D4 \u05DC\u05E8\u05E7\u05E2",'<path class="s" d="M4 17.800h16V20H4z"/><path d="M12 4v10.500M7.500 10l4.500 4.500 4.500-4.500"/>']},z_=(n,t)=>Cy(ue().items,n,t,(e,i)=>it.overlaps(e,i));function V_(n){let t=Jt&&si(Jt);if(!t)return;let e=z_(t,n);if(e===null)return Xe(n==="front"||n==="up"?"\u05D0\u05D9\u05DF \u05DE\u05E2\u05DC\u05D9\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8 \u05D7\u05D5\u05E4\u05E3":"\u05D0\u05D9\u05DF \u05DE\u05EA\u05D7\u05EA\u05D9\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8 \u05D7\u05D5\u05E4\u05E3");le(()=>Ry(ue().items,t,e),"marks"),Vt()}var ZA=n=>ot("div",{className:"order",role:"group","aria-label":"\u05E1\u05D3\u05E8"},ot("span",{textContent:"\u05E1\u05D3\u05E8"}),...Object.entries($A).map(([t,[e,i]])=>ot("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg>`,"data-tip":e,"aria-label":e,"data-order":t,disabled:z_(n,t)===null,onclick:()=>{V_(t);let s=Pt(`[data-order=${t}]`);s&&s.focus()}})));function g_(n){if(n.vertical)return[];let t=o=>n.kind==="area"||o>0&&o<n.pts.length-1,e=n.pts.map((o,l)=>l).filter(t),i=o=>o.every(l=>pr(n,l))?"sharp":o.some(l=>pr(n,l))?"":"round",s=(o,l)=>{le(()=>H_(n,o,l==="sharp"),"marks"),Vt()},r={sharp:"\u05D7\u05D3\u05D5\u05EA",round:"\u05DE\u05E2\u05D5\u05D2\u05DC\u05D5\u05EA"},a=[];return e.length&&a.push(Xn("\u05DB\u05DC \u05D4\u05E4\u05D9\u05E0\u05D5\u05EA",Sr(r,i(e),o=>s(e,o))),Xn("\u05E8\u05D3\u05D9\u05D5\u05E1",Ms(n.round??.7,.05,1,.05,o=>{n.round=o,nn("marks")}))),$e!==null&&t($e)&&a.push(Xn("\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05E9\u05E0\u05D1\u05D7\u05E8\u05D4",Sr({sharp:"\u05D7\u05D3\u05D4",round:"\u05DE\u05E2\u05D5\u05D2\u05DC\u05EA"},i([$e]),o=>s([$e],o)))),$e!==null&&a.push(ot("button",{textContent:"\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4",disabled:n.pts.length<=Jf(n),onclick:()=>rg($e)})),a}function H_(n,t,e){n.straight&&(n.pts.forEach(i=>{i[3]=1}),delete n.straight),t.forEach(i=>{n.pts[i][3]=e?1:2})}var Jf=n=>({area:3,scatter:1,pin:1})[n.kind]||2,sd=n=>["arrow","area","scatter"].includes(n.kind)&&!n.vertical;function rg(n){let t=si(Jt);if(t){if(t.pts.length===1)return Tc();if(!sd(t)||t.pts.length<=Jf(t))return Xe(`\u05E6\u05E8\u05D9\u05DA \u05DC\u05E4\u05D7\u05D5\u05EA ${Jf(t)} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05DC\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05DB\u05D5\u05DC: \u05D1\u05D7\u05D9\u05E8\u05D4 \u05DE\u05D7\u05D3\u05E9 \u05D5\u05BEDelete`,!0);le(()=>t.pts.splice(n,1),"marks"),$e=Math.min(n,t.pts.length-1),Vt(),Oe()}}var x_=()=>Ws("\u05DB\u05DC \u05E0\u05E7\u05D5\u05D3\u05D4 \u05E0\u05E6\u05DE\u05D3\u05EA \u05DC\u05DE\u05E9\u05D8\u05D7 \u05E9\u05DE\u05EA\u05D7\u05EA\u05D9\u05D4",jm,n=>{jm=n});function y_(n,t,e){return G_(Lf(n,lt.style.pin==="solid"),n,t,e)}function G_(n,t,e,i){let s=(r,a,o,l)=>[Oi(a,r,n[a],c=>{t[a]=c,t[o]&&(delete t[o],Pt(`[data-none=${a}]`).setAttribute("aria-pressed","false")),i()}),ot("button",{className:"swatch",innerHTML:id[o],"data-tip":l,"aria-label":l,"data-none":a,"aria-pressed":!!t[o],onclick:()=>{e(()=>{t[o]?delete t[o]:t[o]=!0}),Pt(`[data-none=${a}]`).focus()}})];return[ot("div",{className:"paint"},...s("\u05E6\u05D1\u05E2 \u05D4\u05DE\u05D9\u05DC\u05D5\u05D9","fill","noFill","\u05DE\u05D9\u05DC\u05D5\u05D9 \u05E9\u05E7\u05D5\u05E3"),ot("i"),...s("\u05E6\u05D1\u05E2 \u05E7\u05D5 \u05D4\u05DE\u05EA\u05D0\u05E8","line","noLine","\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8 \u05E9\u05E7\u05D5\u05E3"))]}var W_=()=>{if(!yc.w){let n=Math.max(1,Math.round(it.unit*10));Object.assign(yc,{w:n,d:n})}};function __(n,t,e){let i=Math.max(n.w,n.d,Math.ceil(it.unit*60)),s=(a,o,l=.5,c=i,h=.5)=>Xn(a,Ms(n[o]||0,l,c,h,u=>{n[o]=u,e()})),r=a=>`<svg viewBox="-.62 -.62 1.24 1.24" aria-hidden="true"><path d="M${a.map(([o,l])=>o.toFixed(3)+" "+(-l).toFixed(3)).join("L")}Z"/></svg>`;return[ot("div",{className:"icons shapes"},...Object.entries(Df).map(([a,[o,l]])=>ot("button",{innerHTML:r(l),"data-tip":o,"aria-label":o,"aria-pressed":a===n.shape,onclick:()=>t(()=>{n.shape=a})}))),...k_(n,t,()=>{n.rot=n.stand?0:n.turn||0}),s("\u05E8\u05D5\u05D7\u05D1","w"),s(n.stand?"\u05D2\u05D5\u05D1\u05D4":"\u05D0\u05D5\u05E8\u05DA","d"),...n.id?[s("\u05E1\u05D9\u05D1\u05D5\u05D1","rot",0,360,1)]:[],...G_(n,n,t,e),...n.noLine?[]:[s("\u05E2\u05D5\u05D1\u05D9 \u05D4\u05DE\u05EA\u05D0\u05E8","lw",.5,6,.1)]]}function mc(n){let t=ue(),e=Rf(n),i=Hn(n,t.hide);le(()=>{t.items.push(n),i&&delete t.hide[e]},"marks"),i&&Xe(`\u05D4\u05E9\u05DB\u05D1\u05D4 "${Rm[e.slice(2)]}" \u05D4\u05D9\u05D9\u05EA\u05D4 \u05DE\u05D5\u05E1\u05EA\u05E8\u05EA \u05D1\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4 \u05D5\u05D4\u05D5\u05E6\u05D2\u05D4 \u05DE\u05D7\u05D3\u05E9`),Qr("views")&&Vt()}var JA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle class="s" cx="12" cy="12" r="2.800"/><path class="off" d="M4 20 20 4"/></svg>',yr=new Set,Wf=null,v_=0;function na(n){let t=e=>(e.find(i=>i.id===n.type)||Cr(n.type)&&{name:"\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4: "+$s[sa(n.type).p]}||{name:"\u05E6\u05D1\u05E2 \u05D7\u05D5\u05E4\u05E9\u05D9"}).name;return{pin:()=>n.icon==="letter"?`\u05D0\u05D5\u05EA ${n.letter||"\u05D0"}`:dr[n.icon]?dr[n.icon][0]:(lt.icons.find(e=>e.id===n.icon)||{name:"\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF"}).name,text:()=>n.text,arrow:()=>t(lt.arrowTypes),area:()=>t(lt.fillTypes),shape:()=>Df[n.shape][0],scatter:()=>n.pts.length>1?"\u05E9\u05D5\u05E8\u05D4":"\u05D1\u05D5\u05D3\u05D3"}[n.kind]()}function M_(n,t=null){lt.cur=n,Wt="select",ie=null,$e=null,Jt=t&&si(t)&&!Hn(si(t),ue().hide)?t:null,wc()}var KA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 19.500l1-4.500L16 4.500l3.500 3.500L9 18.500zM13.500 7l3.500 3.500"/></svg>',jA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 7h15M9 7V4.500h6V7M6.500 7l1 13h9l1-13M10 10.500v6M14 10.500v6"/></svg>',hc=null;function S_(n){hc=n,Vt();let t=Pt(".rename");t.focus(),t.select()}async function QA(n){let t=lt.schemes.find(o=>o.id===n),e=t.items.length,i=Object.keys(t.paint).length,s=[...e?[e===1?"\u05D0\u05DC\u05DE\u05E0\u05D8 \u05D0\u05D7\u05D3 \u05E9\u05E1\u05D5\u05DE\u05DF":`${e} \u05D0\u05DC\u05DE\u05E0\u05D8\u05D9\u05DD \u05E9\u05E1\u05D5\u05DE\u05E0\u05D5`]:[],...i?[i===1?"\u05E6\u05D1\u05D9\u05E2\u05D4 \u05D0\u05D7\u05EA":`${i} \u05E6\u05D1\u05D9\u05E2\u05D5\u05EA`]:[]];Pt("#sure h2").textContent=`\u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05EA \u05D4\u05DE\u05D1\u05D8 "${t.name}"?`,Pt("#sure p").textContent=(s.length?`\u05D9\u05D9\u05DE\u05D7\u05E7\u05D5 \u05D2\u05DD ${s.join(" \u05D5\u05BE")}. `:"")+'\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05D7\u05D6\u05E8 \u05E2\u05DD "\u05D1\u05D9\u05D8\u05D5\u05DC \u05E4\u05E2\u05D5\u05DC\u05D4".';let r=Pt("#sure");if(r.returnValue="",r.showModal(),await new Promise(o=>r.addEventListener("close",o,{once:!0})),r.returnValue!=="yes")return;let a=lt.schemes.findIndex(o=>o.id===n);a<0||lt.schemes.length<2||(a===lt.cur&&(Jt=ie=null,$e=null),le(()=>{lt.schemes.splice(a,1),(a<lt.cur||a===lt.cur&&a>0)&&lt.cur--}),Ao(),Vt(),Xe(`\u05D4\u05DE\u05D1\u05D8 "${t.name}" \u05E0\u05DE\u05D7\u05E7`))}var tE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.500h4l1.700-2.500h6.600L17 7.500h4v11.500H3z"/><circle cx="12" cy="13" r="3.600"/></svg>';function eE(){Wf!==ue().id&&(yr.delete(Wf),Wf=ue().id,yr.add(Wf));let n=l=>{Vt();let c=document.querySelector(`[data-k="${CSS.escape(l)}"]`);c&&c.focus({preventScroll:!0})},t=(l,c,h)=>{le(()=>{h();let u=Jt&&si(Jt);u&&Hn(u,ue().hide)&&(Jt=null,$e=null)},c),n(l)},e=(l,c,h,u,f,d="layer")=>ot("button",{className:d,innerHTML:JA,"data-k":l,"aria-pressed":c,"aria-label":h,title:c?"\u05D4\u05E1\u05EA\u05E8\u05D4":"\u05D4\u05E6\u05D2\u05D4",onclick:u},...f?[ot("span",{textContent:f})]:[]),i=(l,c)=>ot("button",{className:"caret",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',"data-k":">"+l,"aria-expanded":yr.has(l),"aria-label":"\u05E4\u05EA\u05D9\u05D7\u05EA "+c,onclick:()=>{yr.has(l)?yr.delete(l):yr.add(l),n(">"+l)}}),s=lt.schemes.map((l,c)=>{let h=l.hide||{},u=l.id,f=(p,y)=>t(`${u}|${p}`,y,()=>{l.hide={...l.hide},l.hide[p]?delete l.hide[p]:l.hide[p]=!0}),d=[];if(yr.has(u)){for(let[p,y]of A_)d.push(ot("div",{className:"leaf"},e(`${u}|${p}`,!h[p],y,()=>f(p,"all"),y)));for(let[p,y]of Object.entries(Rm)){let g="d:"+p,m=l.items.filter(b=>Rf(b)===g),_=`${u}|${g}`,M={},v=m.filter(b=>b.off).length;if(!m.length)continue;let w=e(_,!h[g],y,()=>f(g,"marks"),y);if(w.append(ot("small",{textContent:v&&!h[g]?`${m.length-v} \u05DE\u05EA\u05D5\u05DA ${m.length}`:m.length})),d.push(ot("div",{className:"leaf"},i(_,y),w)),yr.has(_))for(let b of m){let x=na(b),S=m.filter(E=>na(E)===x).length>1,A=S?`${x} ${M[x]=(M[x]||0)+1}`:x,T=u+"|"+b.id;d.push(ot("div",{className:"one"+(h[g]?" dim":"")},e(T,!b.off,"\u05D4\u05E6\u05D2\u05EA "+A,()=>t(T,"marks",()=>{b.off?delete b.off:b.off=!0}),"","eye"),ot("button",{className:"pick",textContent:A,"aria-pressed":b.id===Jt,title:"\u05D1\u05D7\u05D9\u05E8\u05D4 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4",onclick:()=>M_(c,b.id)})))}}}return ot("div",{className:"view"+(c===lt.cur?" on":"")},ot("div",{className:"folder"},i(u,l.name),...hc===u?[ot("input",{type:"text",className:"rename",value:l.name,"aria-label":"\u05E9\u05DD \u05D4\u05DE\u05D1\u05D8",onkeydown:p=>{p.stopPropagation(),p.key==="Enter"?p.target.blur():p.key==="Escape"&&(hc=null,n("="+u))},onblur:p=>{if(hc!==u)return;hc=null;let y=p.target.value.trim();y&&y!==l.name&&le(()=>{l.name=y},"marks"),Ao(),setTimeout(()=>n("="+u))}})]:[ot("button",{className:"name",textContent:l.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD",title:"\u05DE\u05E2\u05D1\u05E8 \u05DC\u05DE\u05D1\u05D8","aria-pressed":c===lt.cur,onclick:()=>M_(c),ondblclick:()=>S_(u)}),ot("button",{className:"act",innerHTML:KA,"data-k":"="+u,"aria-label":"\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05E9\u05DD \u05E9\u05DC "+l.name,title:"\u05E9\u05D9\u05E0\u05D5\u05D9 \u05E9\u05DD",onclick:()=>S_(u)}),ot("button",{className:"act",innerHTML:jA,"aria-label":"\u05DE\u05D7\u05D9\u05E7\u05EA "+l.name,title:lt.schemes.length<2?"\u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05D9\u05E9\u05D0\u05E8 \u05DE\u05D1\u05D8 \u05D0\u05D7\u05D3":"\u05DE\u05D7\u05D9\u05E7\u05D4",disabled:lt.schemes.length<2,onclick:()=>QA(u)})]),...d)}),r=ue(),a=Object.keys(r.hide||{}).length||r.items.some(l=>l.off),o=ot("div",{className:"tree",onscroll:l=>{v_=l.target.scrollTop}},...s);return requestAnimationFrame(()=>{o.scrollTop=v_}),fi("\u05DE\u05D1\u05D8\u05D9\u05DD \u05D5\u05E9\u05DB\u05D1\u05D5\u05EA",ot("div",{className:"pair views"},ot("button",{innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>\u05DE\u05D1\u05D8 \u05D7\u05D3\u05E9</span>',title:"\u05DE\u05D1\u05D8 \u05E8\u05D9\u05E7, \u05D1\u05DC\u05D9 \u05E6\u05D1\u05D9\u05E2\u05D5\u05EA \u05D5\u05D1\u05DC\u05D9 \u05D0\u05DC\u05DE\u05E0\u05D8\u05D9\u05DD",onclick:TA}),ot("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${q_.copy[2]}</svg><span>\u05E9\u05DB\u05E4\u05D5\u05DC \u05DE\u05D1\u05D8</span>`,title:`\u05E2\u05D5\u05EA\u05E7 \u05E9\u05DC "${r.name}", \u05E2\u05DD \u05D4\u05E6\u05D1\u05D9\u05E2\u05D5\u05EA, \u05D4\u05D0\u05DC\u05DE\u05E0\u05D8\u05D9\u05DD \u05D5\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA`,onclick:AA})),o,ot("div",{className:"pair"},ot("button",{textContent:"\u05D4\u05E6\u05D2\u05EA \u05D4\u05DB\u05D5\u05DC",title:"\u05D1\u05DE\u05D1\u05D8 \u05D4\u05E0\u05D5\u05DB\u05D7\u05D9",disabled:!a,onclick:()=>t("","all",()=>{delete r.hide,r.items.forEach(l=>{delete l.off})})}),ot("button",{textContent:"\u05D4\u05D7\u05DC\u05D4 \u05E2\u05DC \u05DB\u05DC \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD",title:"\u05DE\u05E2\u05EA\u05D9\u05E7 \u05D0\u05EA \u05DE\u05E6\u05D1 \u05D4\u05E9\u05DB\u05D1\u05D5\u05EA \u05E9\u05DC \u05D4\u05DE\u05D1\u05D8 \u05D4\u05E0\u05D5\u05DB\u05D7\u05D9",disabled:lt.schemes.length<2,onclick:()=>{le(()=>lt.schemes.forEach(l=>{l.hide={...r.hide}})),Xe(`\u05D0\u05D5\u05EA\u05DF \u05E9\u05DB\u05D1\u05D5\u05EA \u05DE\u05D5\u05E6\u05D2\u05D5\u05EA \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D1\u05DB\u05DC ${lt.schemes.length} \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD`),Vt()}})))}var Xs=null;function rd(){let n=Jt&&si(Jt);return n?(Xs={it:JSON.parse(JSON.stringify(n))},Xe(`\u05D4\u05D5\u05E2\u05EA\u05E7: ${na(n)}. \u05E2\u05D5\u05D1\u05E8\u05D9\u05DD \u05DC\u05DE\u05D1\u05D8 \u05D0\u05D7\u05E8 \u05D5\u05DE\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD \u05E2\u05DD Ctrl+V`),!0):!1}function ad(){if(!Xs)return;let n=JSON.parse(JSON.stringify(Xs.it)),t=ue().items.some(e=>e.kind===n.kind&&JSON.stringify(e.pts)===JSON.stringify(n.pts)&&e.icon===n.icon&&e.text===n.text&&e.shape===n.shape);delete n.z,delete n.off,n.id=ri(),Wt="select",ie=null,$e=null,mc(n),Jt=n.id,Vt(),Oe(),Xe(t?"\u05D4\u05D5\u05D3\u05D1\u05E7 \u05D1\u05D3\u05D9\u05D5\u05E7 \u05DE\u05E2\u05DC \u05D0\u05D5\u05EA\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05D5\u05EA\u05D5 \u05D4\u05E6\u05D9\u05D3\u05D4":`\u05D4\u05D5\u05D3\u05D1\u05E7 \u05D1\u05DE\u05D1\u05D8 "${ue().name}", \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E7\u05D5\u05DD`)}function ag(){if(!rd())return!1;let n=na(Xs.it);return Tc(),Oe(),Xe(`\u05E0\u05D2\u05D6\u05E8: ${n}. \u05D4\u05D4\u05D3\u05D1\u05E7\u05D4 \u05EA\u05D7\u05D6\u05D9\u05E8 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E7\u05D5\u05DD, \u05D1\u05DB\u05DC \u05DE\u05D1\u05D8`),!0}function vs(){let n=Pt("#menu");n&&n.remove()}function b_(n){if(Wt==="clean"||(vs(),!lt||Ri))return;if(ie)return Kf();let[t,e]=Ac(n),i=Jt&&si(Jt),s=i&&og(i,t,e),r=s?Jt:it.markAt(t,e,ue().items.filter(l=>!Hn(l,ue().hide)));r&&(Wt!=="select"&&nd("select"),$e=s&&!s.add?s.i:null,Jt=r,Vt(),Oe());let a=r&&si(r),o=[];if(a&&o.push(["\u05D4\u05E2\u05EA\u05E7\u05D4","Ctrl+C",()=>{rd(),Vt()}],["\u05D2\u05D6\u05D9\u05E8\u05D4","Ctrl+X",ag]),Xs&&o.push(["\u05D4\u05D3\u05D1\u05E7\u05D4","Ctrl+V",ad]),a&&$e!==null&&a.pts.length>Jf(a)&&sd(a)){let l=$e;o.push(["\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4","",()=>rg(l)])}a&&o.push(["\u05DE\u05D7\u05D9\u05E7\u05D4",$e===null?"Delete":"",()=>{Tc(),Oe()}]),o.length&&X_(a?na(a):"\u05D4\u05D3\u05D1\u05E7\u05D4",o,n.clientX,n.clientY)}function X_(n,t,e,i){let s=ot("div",{id:"menu",role:"menu","aria-label":n,onkeydown:r=>{let a=[...s.children],o=a.indexOf(document.activeElement),l={ArrowDown:(o+1)%a.length,ArrowUp:(o-1+a.length)%a.length,Home:0,End:a.length-1}[r.key];l!==void 0?(r.preventDefault(),r.stopPropagation(),a[l].focus()):r.key==="Escape"||r.key==="Tab"?(r.preventDefault(),r.stopPropagation(),vs()):/^(Enter| |Control|Meta|Shift|Alt)$/.test(r.key)||vs()},oncontextmenu:r=>r.preventDefault()},...t.map(([r,a,o])=>ot("button",{role:"menuitem",className:r==="\u05DE\u05D7\u05D9\u05E7\u05D4"?"danger":"",onclick:()=>{vs(),o()}},ot("span",{textContent:r}),ot("kbd",{textContent:a}))));document.body.append(s),s.style.left=Math.max(4,Math.min(e,innerWidth-s.offsetWidth-4))+"px",s.style.top=Math.max(4,Math.min(i,innerHeight-s.offsetHeight-4))+"px",s.firstChild.focus({preventScroll:!0})}function nE(n){let[t,e]=Ac(n),i=Jt&&si(Jt),s=i&&i.kind==="text"&&og(i,t,e)?Jt:it.markAt(t,e,ue().items.filter(d=>!Hn(d,ue().hide))),r=s&&si(s);if(!r||r.kind!=="text")return;mn=null,Jt=s,Vt(),Oe();let a=r.text,o=!1,l=!1,c=d=>{d!==r.text&&(o||(ia(),o=!0),r.text=d,nn("marks"))},h=d=>{if(l)return;l=!0;let p=u.value.trim();u.remove(),d&&p&&p!==a?c(p):(o&&(r.text=a,Fi.pop(),nn("marks")),d&&!p&&Xe("\u05D8\u05E7\u05E1\u05D8 \u05E8\u05D9\u05E7 \u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8. \u05DC\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8: Delete")),Vt()},u=ot("input",{id:"write",type:"text",value:a,dir:"auto","aria-label":"\u05E2\u05E8\u05D9\u05DB\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8",oninput:()=>{f(),u.value.trim()&&c(u.value)},onblur:()=>h(!0),onkeydown:d=>{d.stopPropagation(),(d.key==="Enter"||d.key==="Escape")&&(d.preventDefault(),h(d.key==="Enter"))}}),f=()=>{u.style.width=Math.min(innerWidth-16,Math.max(120,u.value.length*11+36))+"px",u.style.left=Math.max(8,Math.min(n.clientX-u.offsetWidth/2,innerWidth-u.offsetWidth-8))+"px"};document.body.append(u),f(),u.style.top=Math.max(8,n.clientY-u.offsetHeight-14)+"px",u.focus(),u.select()}var Wn=null;function iE(n){n.addEventListener("pointerdown",t=>{Wn=t.button===2?{x:t.clientX,y:t.clientY,down:!0}:null}),n.addEventListener("pointermove",t=>{Wn&&Wn.down&&Math.hypot(t.clientX-Wn.x,t.clientY-Wn.y)>=4&&(Wn.moved=!0)}),n.addEventListener("pointerup",t=>{!Wn||t.button!==2||(Wn.down=!1,Wn.asked&&!Wn.moved&&b_(t))}),n.addEventListener("pointercancel",()=>{Wn=null}),n.addEventListener("contextmenu",t=>{t.preventDefault(),Wn&&Wn.down?Wn.asked=!0:(!Wn||!Wn.moved)&&b_(t)}),addEventListener("pointerdown",t=>{t.target.closest("#menu, #cam-more")||vs()},!0),addEventListener("wheel",vs,!0),addEventListener("resize",vs),addEventListener("blur",vs)}var q_={copy:["\u05D4\u05E2\u05EA\u05E7\u05D4","Ctrl+C",'<rect x="8.500" y="8.500" width="11" height="11.500" rx="1.500"/><path d="M15.500 8.500V5.500A1.500 1.500 0 0 0 14 4H6a1.500 1.500 0 0 0-1.500 1.500V14A1.500 1.500 0 0 0 6 15.500h2.500"/>',()=>{rd(),Vt()}],cut:["\u05D2\u05D6\u05D9\u05E8\u05D4","Ctrl+X",'<circle cx="7" cy="18" r="2.500"/><circle cx="17" cy="18" r="2.500"/><path d="M8.400 15.900 16 4M15.600 15.900 8 4"/>',ag],paste:["\u05D4\u05D3\u05D1\u05E7\u05D4","Ctrl+V",'<path d="M9 5.500H6.500A1.500 1.500 0 0 0 5 7v12a1.500 1.500 0 0 0 1.500 1.500h11A1.500 1.500 0 0 0 19 19V7a1.500 1.500 0 0 0-1.500-1.500H15"/><rect x="9" y="3.500" width="6" height="4" rx="1"/><path d="M12 10.500v6.500m-2.700-2.700L12 17l2.700-2.700"/>',ad]},sE=()=>ot("div",{className:"order",role:"group","aria-label":"\u05E2\u05E8\u05D9\u05DB\u05D4"},ot("span",{textContent:"\u05E2\u05E8\u05D9\u05DB\u05D4"}),...Object.entries(q_).map(([n,[t,e,i,s]])=>ot("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg>`,"data-tip":`${t} ${e}`,"aria-label":t,"data-clip":n,disabled:n==="paste"&&!Xs,onclick:()=>{s();let r=Pt(`[data-clip=${n}]`);r&&r.focus()}}))),rE=n=>lt.schemes.length<2?[]:[Xn("\u05D4\u05E2\u05EA\u05E7\u05D4 \u05DC\u05DE\u05D1\u05D8",eg({"":"\u05D1\u05D7\u05D9\u05E8\u05EA \u05DE\u05D1\u05D8\u2026",...Object.fromEntries(lt.schemes.map((t,e)=>[e,t.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD"]).filter(([t])=>t!==lt.cur).map(([t,e])=>["v"+t,e]))},"",t=>{if(!t)return;let e=lt.schemes[+t.slice(1)];le(()=>{let i=JSON.parse(JSON.stringify(n));i.id=ri(),delete i.z,e.items.push(i)},"marks"),Xe(`\u05D4\u05D5\u05E2\u05EA\u05E7 \u05DC\u05DE\u05D1\u05D8 "${e.name}"${Hn(n,e.hide)?", \u05D0\u05D1\u05DC \u05D4\u05E9\u05DB\u05D1\u05D4 \u05E9\u05DC\u05D5 \u05DE\u05D5\u05E1\u05EA\u05E8\u05EA \u05E9\u05DD":""}`),Vt()},"\u05D4\u05E2\u05EA\u05E7\u05D4 \u05DC\u05DE\u05D1\u05D8"))],w_=(n,t,e)=>{if(n==="letter")return[Xn("\u05D0\u05D5\u05EA",ot("input",{type:"text",maxLength:3,value:t.letter||"\u05D0",onchange:r=>{e&&ia(),t.letter=r.target.value.trim()||"\u05D0",nn("marks")}}))];let i=lt.icons.find(r=>r.id===n);if(!i)return[];let s=lt.schemes.some(r=>r.items.some(a=>a.icon===n&&a.id!==(e&&t.id)));return e?[]:[ot("button",{className:"ghost",textContent:"\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05D4\u05E8\u05E9\u05D9\u05DE\u05D4",disabled:s,title:s?"\u05D4\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D5\u05DC\u05DB\u05DF \u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05D5\u05EA\u05D5":"",onclick:()=>{le(()=>{lt.icons.splice(lt.icons.indexOf(i),1)},"marks"),fc="person",Vt()}})]},aE=n=>ot("label",{className:"add","data-tip":"\u05D4\u05D5\u05E1\u05E4\u05EA \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05E7\u05D5\u05D1\u05E5",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'},ot("input",{type:"file",accept:"image/png,image/svg+xml,image/jpeg,image/webp","aria-label":"\u05D4\u05D5\u05E1\u05E4\u05EA \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05E7\u05D5\u05D1\u05E5",onchange:async t=>{let e=t.target.files[0];if(!e)return;let i;try{i={id:"u"+ri(),...await Vy(e)}}catch{return Xe("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E7\u05E8\u05D5\u05D0 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5. \u05D0\u05E4\u05E9\u05E8 PNG, SVG \u05D0\u05D5 JPG",!0)}await Dm([i]),le(()=>lt.icons.push(i),"marks"),n(i.id)}})),T_=(n,t)=>ot("div",{className:"icons"},...[...Object.keys(dr),...lt.icons.map(e=>e.id)].map(e=>{let i=ot("canvas",{width:80,height:80});Nf(i.getContext("2d"),e,{fill:"#ffffff",line:"#1f2a33",sign:"#1f2a33"});let s=dr[e]?dr[e][0]:lt.icons.find(r=>r.id===e).name;return ot("button",{title:s,"aria-label":s,"aria-pressed":e===n,onclick:()=>t(e)},i)}),aE(t)),oE=n=>Math.abs(n.reduce((t,e,i)=>{let s=n[(i+1)%n.length];return t+e.x*s.z-s.x*e.z},0))/2;function Tc(){if(!Jt)return;let n=Jt;Jt=null,le(()=>{ue().items=ue().items.filter(t=>t.id!==n)},"marks"),Vt()}var Ac=n=>{let t=Pt("#over").getBoundingClientRect();return[n.clientX-t.left,n.clientY-t.top]};function Y_(n,t){if(Wt==="vert"&&ie)return it.onVertical(n,t,ie.pts[0]);if(Wt==="text"&&ie&&ie.n)return it.onSurface(n,t,ie.n,ie.pts[0]);let e=it.hit(n,t,!0),i=e&&Wt!=="text"&&Wt!=="scatter"&&it.snap(e,n,t);if(ie&&(!jm||Wt==="text")){let s=ie.pts[0].y,r=it.onPlane(n,t,s);return i&&r&&Math.abs(i.y-s)<.5?(i.y=s,i):r}return e?i||e.point:it.onPlane(n,t,ie?ie.pts[ie.pts.length-1].y:Te.min[1])}function Kf(){if(!ie)return;let n={area:3,scatter:1}[Wt]||2,t=ie.pts,e=ie.n;if(ie=null,t.length<n)return Oe();let i={id:ri(),kind:Wt==="area"?"area":"arrow",type:Wt==="area"?gc||Mr:xc,pts:t.map(s=>it.toWorld(s))};Wt==="vert"&&(i.vertical=!0),(Wt==="text"||Wt==="scatter")&&(delete i.type,Object.assign(i,{kind:Wt},Wt==="text"?{...dc,n:e}:Xf)),mc(i)}var Vs={};function $_(n){let t=n.pts.map(s=>it.toLocal(s)),e=t.length,i=t.map((s,r)=>({i:r,p:s,at:it.project(s)}));if(sd(n)&&e>1)for(let s=0;s<(n.kind==="area"?e:e-1);s++){let r=t[s].clone().lerp(t[(s+1)%e],.5),a=i[s].at,o=i[(s+1)%e].at;Math.hypot(a[0]-o[0],a[1]-o[1])>34&&i.push({i:s+1,p:r,at:it.project(r),add:!0})}return i}var og=(n,t,e)=>$_(n).map(i=>({...i,d:Math.hypot(i.at[0]-t,i.at[1]-e)})).filter(i=>i.d<11).sort((i,s)=>i.d-s.d)[0];function lE(){if(Pt("#note").classList.contains("bad")&&Xe(""),Wt==="clean"&&(We||di.size)){We=null,vr([]);return}if(Wt!=="select")return nd("select");$e!==null?$e=null:ke.length?OA():Jt=null,Vt(),Oe()}function cE(n){if(!lt||Ri||n.button)return;let[t,e]=Ac(n);if(Wt==="clean"){let s=n.timeStamp-Vs.t<400&&Vs.at&&Math.hypot(Vs.at[0]-t,Vs.at[1]-e)<6;Vs={at:[t,e],t:s?0:n.timeStamp},We={x:t,y:e,x1:t,y1:e,off:n.shiftKey,twice:s},Pt("#over").setPointerCapture(n.pointerId);return}if(Wt==="select"){let s=Jt&&si(Jt),r=s&&og(s,t,e),a=o=>{mn={x:t,y:e,before:JSON.stringify(lt),...o},Pt("#over").setPointerCapture(n.pointerId)};if(r&&r.add)le(()=>s.pts.splice(r.i,0,it.toWorld(r.p)),"marks"),$e=r.i,a({it:s,i:r.i,saved:!0});else if(r){let o=Vs.i===r.i&&Vs.id===Jt&&n.timeStamp-Vs.t<400;Vs={i:r.i,id:Jt,t:o?0:n.timeStamp},$e=r.i,o&&(s.kind==="area"||s.kind==="arrow"&&!s.vertical&&r.i>0&&r.i<s.pts.length-1)?le(()=>H_(s,[r.i],!pr(s,r.i)),"marks"):a({it:s,i:r.i})}else{Jt=n.shiftKey&&ke.length?null:it.markAt(t,e,ue().items.filter(c=>!Hn(c,ue().hide))),$e=null;let o=Jt&&si(Jt),l=o&&(o.kind==="text"&&o.n?it.onSurface(t,e,o.n,it.toLocal(o.pts[0])):it.onPlane(t,e,it.toLocal(o.pts[0]).y));l&&a({it:o,from:l,pts:o.pts.map(c=>[...c])}),Jt||UA(t,e,n.shiftKey)}Vt(),Oe();return}let i=Y_(t,e);if(i){if(Wt==="pin")return mc({id:ri(),kind:"pin",icon:fc,...Km,pts:[it.toWorld(i)]});if(Wt==="shape"){W_();let s=it.surface(t,e),r=s?s.rot:0;return mc({id:ri(),kind:"shape",...yc,n:s?s.n:[0,0,1],turn:r,rot:yc.stand?0:r,pts:[it.toWorld(i)]})}if(Wt==="text"&&!ie){let s=it.surface(t,e),r=s?s.n:[0,0,1];if(dc.stand)return dc.text?mc({id:ri(),kind:"text",...dc,n:r,pts:[it.toWorld(i)]}):Xe("\u05E7\u05D5\u05D3\u05DD \u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8 \u05D1\u05E6\u05D3",!0);ie={pts:[i],n:r}}else ie?i.distanceTo(ie.pts[ie.pts.length-1])>it.unit*.15&&ie.pts.push(i):ie={pts:[i]};if((Wt==="vert"||Wt==="text")&&ie.pts.length===2)return Kf();Oe()}}function uE(n){if(!lt||Ri)return;let[t,e]=Ac(n);if(Wt==="clean")return We?(We.x1=t,We.y1=e,We.moved=We.moved||Math.hypot(t-We.x,e-We.y)>4,br=null):n.buttons||(br=it.lineAt(t,e,Mc())),Oe();if(mn){if(!mn.moved&&Math.hypot(t-mn.x,e-mn.y)<4)return;mn.moved=!0,mn.saved||(Fi.push(mn.before),Fi.length>60&&Fi.shift(),mn.saved=!0);let{it:i,i:s}=mn;if(i.kind==="shape"||i.kind==="text"&&i.stand){let[o,l]=it.project(it.toLocal(mn.start||(mn.start=i.pts[0]))),c=t-mn.x+o,h=e-mn.y+l,u=it.surface(c,h),f=u?u.point:it.onPlane(c,h,it.toLocal(i.pts[0]).y);if(!f)return;let d=u?u.n:[0,0,1],p=!i.n||d.some((y,g)=>Math.abs(y-i.n[g])>.02);i.pts=[it.toWorld(f)],p&&(i.n=d,i.turn=u?u.rot:0,i.kind==="shape"&&!i.stand&&(i.rot=i.turn)),nn("marks");return}if(mn.from){let o=i.kind==="text"&&i.n?it.onSurface(t,e,i.n,mn.from):it.onPlane(t,e,mn.from.y);if(o){let l=it.toWorld(mn.from),c=it.toWorld(o);i.pts=mn.pts.map(h=>[h[0]+c[0]-l[0],h[1]+c[1]-l[1],h[2]+c[2]-l[2],...h.slice(3)]),nn("marks")}return}let r=it.toLocal(i.pts[s]),a;if(i.vertical)a=s?it.onVertical(t,e,it.toLocal(i.pts[0])):it.onPlane(t,e,r.y);else if(i.kind==="pin"){let o=it.hit(t,e);a=o?o.point:it.onPlane(t,e,r.y)}else i.kind==="text"&&i.n?a=it.onSurface(t,e,i.n,r):a=it.onPlane(t,e,r.y);if(a){let o=it.toWorld(a);i.vertical&&!s&&(i.pts[1]=[o[0],o[1],i.pts[1][2]]),i.pts[s]=[...o,...i.pts[s].slice(3)],nn("marks")}return}jr=["area","arrow","vert","text","scatter"].includes(Wt)?Y_(t,e):null,Oe()}function Oe(){let n=Pt("#over");if(!lt||!it.cam)return;n.replaceChildren(),n.dataset.tool=Wt;let t=(i,s)=>{let r=document.createElementNS("http://www.w3.org/2000/svg",i);for(let a in s)r.setAttribute(a,s[a]);return n.append(r),r};if(Wt==="clean")return DA(t);if(ie){let i=[...ie.pts,...jr?[jr]:[]].map(s=>it.project(s));t(Wt==="area"?"polygon":"polyline",{points:i.map(s=>s.join()).join(" "),class:"draft"}),i.forEach(s=>t("circle",{cx:s[0],cy:s[1],r:4,class:"dot"}))}else if(jr&&Wt!=="select"){let i=it.project(jr);t("circle",{cx:i[0],cy:i[1],r:4,class:"dot"})}if(ke.length){let i=t("filter",{id:"ring",x:0,y:0,width:it.W,height:it.H,filterUnits:"userSpaceOnUse","color-interpolation-filters":"sRGB"});i.innerHTML='<feComponentTransfer in="SourceAlpha" result="a"><feFuncA type="linear" slope="8"/></feComponentTransfer><feMorphology in="a" operator="dilate" radius="2.5" result="b"/><feFlood flood-color="#0b84c4"/><feComposite operator="in" in2="b"/><feComposite operator="out" in2="a"/>';for(let s of ke)t("path",{d:it.unitPath(s),class:"unit",filter:"url(#ring)"})}let e=Jt&&si(Jt);if(e){e.pts.length>1&&!e.vertical&&t(e.kind==="area"?"polygon":"polyline",{points:e.pts.map(i=>it.project(it.toLocal(i)).join()).join(" "),class:"guide"});for(let i of $_(e)){let[s,r]=i.at;if(i.add){t("circle",{cx:s,cy:r,r:7,class:"plus"}),t("path",{d:`M${s-3.5} ${r}h7M${s} ${r-3.5}v7`,class:"plussign"});continue}let a=i.i===$e?" on":"";sd(e)&&e.kind!=="scatter"&&pr(e,i.i)?t("rect",{x:s-6,y:r-6,width:12,height:12,class:"grip"+a,"data-i":i.i}):t("circle",{cx:s,cy:r,r:7,class:"grip"+a,"data-i":i.i})}}}function lg(n){let t=ue(),e=new Set(n?[...n.items.map(i=>i.type),...n.used]:[...t.items.filter(i=>!Hn(i,t.hide)).map(i=>i.type),...it.used||[]]);return lt.style.legend?[...lt.fillTypes.filter(i=>e.has(i.id)&&!i.hide).map(i=>({t:i})),...lt.arrowTypes.filter(i=>e.has(i.id)&&!i.hide).map(i=>({t:i,line:!0}))]:[]}function Z_(n,t,e,i){let s=e/700,r=t-22*s,a=e-(i.length*25+8)*s;if(n.direction="rtl",n.textAlign="right",n.textBaseline="middle",n.font=`${15*s}px "Segoe UI",Arial,sans-serif`,i.length){let o=Math.max(...i.map(l=>n.measureText(l.t.name).width))+62*s;n.fillStyle="#ffffffe0",n.fillRect(r-o+11*s,a-19*s,o,(i.length*25+13)*s)}for(let{t:o,line:l}of i){if(n.fillStyle=n.strokeStyle=o.color,!l)n.fillRect(r-30*s,a-7*s,30*s,14*s);else{let c=Math.max(2,Math.min(6,o.width*2))*s;n.lineWidth=c,n.lineCap=o.dash==="dotted"?"round":"butt",n.setLineDash(o.dash==="dashed"?[c*2,c*1.2]:o.dash==="dotted"?[.01,c*1.8]:[]),n.beginPath(),n.moveTo(r-30*s,a),n.lineTo(r,a),n.stroke(),n.setLineDash([])}n.fillStyle="#23292e",n.fillText(o.name,r-40*s,a),a+=25*s}}function od(n=lg()){if(!lt||!it.W)return;let t=Pt("#legend"),e=Math.min(devicePixelRatio||1,2);t.width=it.W*e,t.height=it.H*e,Z_(t.getContext("2d"),t.width,t.height,n)}var jf=null,J_=()=>new Promise(n=>setTimeout(n,0)),Jm=(n,...t)=>new Promise(e=>Hs[n](...t,{onCompleted:e}));async function hE(n){for(it.resize(it.W,it.H,n/it.W),it.max=it.samples;it.step();)it.n%4===0&&await J_();let t=ot("canvas",{width:it.cv.width,height:it.cv.height}),e=t.getContext("2d");return e.drawImage(it.cv,0,0),Z_(e,t.width,t.height,lg()),t.toDataURL("image/png").split(",")[1]}async function ig(n){if(Ri||!lt)return;Ri=!0,ie=null,Oe();let t=lt.cur,e=+Pt("#size").value,i=[],s=it.camData;try{if(!(Hs?await new Promise(a=>{jf=a,Gs("export_begin",ue().name,n)}):!0))return Xe("\u05D4\u05D9\u05D9\u05E6\u05D5\u05D0 \u05D1\u05D5\u05D8\u05DC");for(let a=0;a<lt.schemes.length;a++){if(!n&&a!==t)continue;lt.cur=a,_s(`\u05DE\u05D9\u05D9\u05E6\u05D0: ${ue().name}`),await J_(),n&&td(Yf(ue())),it.buildBase(lt),it.buildMarks(lt);let o=await hE(e),l=`${String(a+1).padStart(2,"0")} ${ue().name}`;if(i.push(o),Hs){await Jm("export_file",l);for(let c=0;c<o.length;c+=1e6)await Jm("export_chunk",o.slice(c,c+1e6));await Jm("export_write")}}Hs&&n&&Gs("export_done"),Ri&&Xe(i.length>1?`\u05D9\u05D5\u05E6\u05D0\u05D5 ${i.length} \u05EA\u05DE\u05D5\u05E0\u05D5\u05EA`:"\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D9\u05D5\u05E6\u05D0\u05D4")}catch(r){Xe("\u05D4\u05D9\u05D9\u05E6\u05D5\u05D0 \u05E0\u05DB\u05E9\u05DC: "+r.message,!0)}finally{jf=null,Ri=!1,lt.cur=t,it.setCamera(s),_s(""),vc(),wc()}return i}function fE(){try{it=new Uf(Pt("#gl"))}catch{_s("\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05D4\u05E4\u05E2\u05D9\u05DC \u05EA\u05E6\u05D5\u05D2\u05EA \u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3 (WebGL). \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E2\u05D3\u05DB\u05DF \u05D0\u05EA \u05DE\u05E0\u05D4\u05DC \u05D4\u05D4\u05EA\u05E7\u05DF \u05E9\u05DC \u05DB\u05E8\u05D8\u05D9\u05E1 \u05D4\u05DE\u05E1\u05DA.");return}Pt("#tools").append(...Object.entries(R_).map(([t,e])=>ot("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${EA[t]}</svg>`,"data-t":t,"data-tip":e[0],"aria-label":e[0],onclick:()=>nd(t)})));let n=Pt("#over");n.addEventListener("pointerdown",cE),n.addEventListener("pointermove",uE),n.addEventListener("pointerup",()=>{mn=null,NA()}),n.addEventListener("pointercancel",()=>{We=null,Oe()}),n.addEventListener("pointerleave",()=>{jr=null,br=null,Oe()}),n.addEventListener("dblclick",t=>{if(Wt!=="clean"){if(Wt!=="select")return Kf();!lt||Ri||(Jt?nE(t):FA(...Ac(t),t.shiftKey))}}),iE(n),addEventListener("keydown",t=>{if(!(!lt||Ri||document.querySelector("dialog[open]"))){if((t.ctrlKey||t.metaKey)&&t.code==="KeyZ"&&t.target.type!=="text")return t.preventDefault(),c_();if(gn.on)return gn.key(t);if(t.key==="Escape")return document.querySelector("dialog[open]")?void 0:(t.preventDefault(),t.target.blur&&t.target.blur(),lE());if(!(/^(INPUT|SELECT)$/.test(t.target.tagName)&&t.target.type==="text")){if((t.ctrlKey||t.metaKey)&&!t.shiftKey&&!t.altKey&&/^Key[CXV]$/.test(t.code)){(t.code==="KeyV"?Xs:!String(getSelection())&&(t.code==="KeyX"?ag():rd()))&&(t.preventDefault(),t.code==="KeyV"?ad():Vt());return}if((t.ctrlKey||t.metaKey)&&/^Bracket/.test(t.code)){t.preventDefault();let e=t.code==="BracketRight";return V_(t.shiftKey?e?"front":"back":e?"up":"down")}t.key==="Enter"&&ie?(t.preventDefault(),Kf()):(t.key==="Delete"||t.key==="Backspace")&&(Wt==="clean"?L_():$e!==null?rg($e):Tc())}}}),Pt("#cam-view").prepend(ot("span",{className:"ic",innerHTML:tE})),Pt("#cam-view").onclick=bA,Pt("#cam-more").innerHTML=B_,Pt("#cam-more").onclick=MA,Pt("#cam-save").onclick=()=>SA(ue(),it.camData),Pt("#undo").onclick=c_,Pt("#view").onclick=()=>Gs("refresh_view"),Pt("#refresh").onclick=()=>{_s("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05DE\u05D5\u05D3\u05DC\u2026"),setTimeout(()=>Gs("refresh"),60)},Pt("#one").onclick=()=>ig(!1),Pt("#many").onclick=()=>ig(!0),gn=r_({itemName:na,model:()=>Te,el:ot,row:Xn,range:Ms,seg:Sr,check:Ws,swatch:Oi,change:le,snap:ia,after:nn,busy:_s,note:Xe,fit:vc,all:wc,state:()=>lt,renderer:()=>it,legend:t=>od(lg(t)),angle:()=>it.setCamera({..._c(lt.cam||bc),...Qf})}),Pt("#still-mode").onclick=()=>tg(!1),Pt("#film-mode").onclick=()=>{lt&&tg(!0)},new ResizeObserver(vc).observe(Pt("#stage")),(function t(e){if(gn.on)gn.tick(e);else if(lt&&!Ri)do it.step();while(it.n%3&&it.n<it.max);requestAnimationFrame(t)})(),_s("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05DE\u05D5\u05D3\u05DC\u2026"),setTimeout(()=>Gs("ready"),60)}window.AXO.debug={get S(){return lt},get R(){return it},exportPng:ig,get model(){return Te},units:()=>ke,marked:()=>[...di],get film(){return gn}};fE();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
