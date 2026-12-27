(()=>{var ef=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer};function rm(i){let[t,e,n]=i.origin,s=i.defs.map(d=>({...d,p:new Float32Array(ef(d.p)),f:new Uint32Array(ef(d.f)),e:new Float32Array(ef(d.e))})),r=0;for(let d of i.inst)r+=s[d.d].f.length;let o=new Float32Array(r*9),a=new Uint32Array(r),l=[],c=[],u=0;for(let d of i.inst){let p=s[d.d],_=d.t,m=p.o,g=(x,M,A,b)=>{let P=x[M]+m[0],R=x[M+1]+m[1],I=x[M+2]+m[2],D=_[15]||1,U=(_[0]*P+_[4]*R+_[8]*I+_[12])/D-t,B=(_[1]*P+_[5]*R+_[9]*I+_[13])/D-e,k=(_[2]*P+_[6]*R+_[10]*I+_[14])/D-n;A[b]=U*.0254,A[b+1]=k*.0254,A[b+2]=-B*.0254},y=l.length,S=u,v=d.k?null:H_(p),w=c.length,T=x=>c.push({key:x,y0:1/0,y1:-1/0,edges:[],edgeIds:[],alias:null,layers:d.l||[],edgeLayers:p.el?[]:null});if(v)for(let x=0;x<v.n;x++)T("r"),c[w+x].alias=[];else T(d.k);if(p.fp.forEach((x,M)=>{let A=w+(v?v.face[M]:0);v&&c[A].alias.push("r"+x),l.push({part:A,pid:x,layer:p.fl?p.fl[M]:-1,color:p.fc[M]>=0?p.fc[M]:d.c})}),v)for(let x=w;x<c.length;x++){let M=c[x].alias;c[x].key=M.length?M[0]:"r-edges"}for(let x=0;x<p.f.length;x++,u++){for(let A=0;A<3;A++)g(p.p,(x*3+A)*3,o,u*9+A*3);a[u]=y+p.f[x];let M=c[l[a[u]].part];for(let A=1;A<9;A+=3)M.y0=Math.min(M.y0,o[u*9+A]),M.y1=Math.max(M.y1,o[u*9+A])}for(let x=0;x<p.e.length;x+=6){let M=[0,0,0,0,0,0];g(p.e,x,M,0),g(p.e,x+3,M,3);let A=v?v.at(p.e,x):0,b=c[w+A];b.edges.push(...M),b.edgeIds.push(p.ep?p.ep[x/6]:x/6),b.edgeLayers&&b.edgeLayers.push(p.el[x/6])}}let f=[1/0,1/0,1/0],h=[-1/0,-1/0,-1/0];for(let d=0;d<o.length;d++){let p=d%3;o[d]<f[p]&&(f[p]=o[d]),o[d]>h[p]&&(h[p]=o[d])}return{layers:i.layers||[],pos:o,triFace:a,faces:l,parts:c,min:f,max:h,tris:r,origin:[t*.0254,e*.0254,n*.0254]}}function H_(i){let t=new Map,e=[],n=(h,d)=>`${Math.round(h[d]*1e3)},${Math.round(h[d+1]*1e3)},${Math.round(h[d+2]*1e3)}`,s=h=>{let d=t.get(h);return d===void 0&&(d=e.length,e.push(d),t.set(h,d)),d},r=h=>{for(;e[h]!==h;)e[h]=e[e[h]],h=e[h];return h},o=(h,d)=>{e[r(h)]=r(d)},a=new Array(i.fp.length).fill(-1);for(let h=0;h<i.f.length;h++){let d=s(n(i.p,h*9)),p=s(n(i.p,h*9+3)),_=s(n(i.p,h*9+6));o(d,p),o(p,_),a[i.f[h]]<0?a[i.f[h]]=d:o(a[i.f[h]],d)}for(let h=0;h<i.e.length;h+=6)o(s(n(i.e,h)),s(n(i.e,h+3)));let l=new Map,c=h=>{let d=r(h);return l.has(d)||l.set(d,l.size),l.get(d)},u=a.map(h=>c(h<0?s("none"):h)),f=(h,d)=>c(s(n(h,d)));for(let h=0;h<i.e.length;h+=6)f(i.e,h);return{face:u,at:f,n:l.size}}var xs={dots:"\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA",grid:"\u05DE\u05E9\u05D1\u05E6\u05D5\u05EA",sand:"\u05D7\u05D5\u05DC",check:"\u05E9\u05D7\u05DE\u05D8",hatch:"\u05E7\u05D5\u05D5\u05D9\u05DD \u05D0\u05DC\u05DB\u05E1\u05D5\u05E0\u05D9\u05D9\u05DD",cross:"\u05E9\u05EA\u05D9 \u05D5\u05E2\u05E8\u05D1 \u05D0\u05DC\u05DB\u05E1\u05D5\u05E0\u05D9",planks:"\u05D3\u05E7",brick:"\u05DC\u05D1\u05E0\u05D9\u05DD",hex:"\u05DE\u05E9\u05D5\u05E9\u05D9\u05DD",pebbles:"\u05D7\u05DC\u05D5\u05E7\u05D9\u05DD",grass:"\u05D3\u05E9\u05D0",waves:"\u05DE\u05D9\u05DD"},$s=i=>typeof i=="string"&&i.startsWith("tx:"),yr=i=>{let[,t,e,n,s]=i.split(":");return{p:t in xs?t:"dots",fg:e,bg:n,s:+s||3}},nf=i=>["tx",i.p,i.fg,i.bg,+(+i.s).toPrecision(3)].join(":"),sf=i=>Math.max(0,Object.keys(xs).indexOf(i)),rf=`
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
`;function om(i){if(i.frames)return i.frames;let t=i.pos,e=i.parts.map(()=>({l:0,x:1,z:0,ox:0,oz:0})),n=new Float32Array(i.tris*3);for(let s=0;s<i.tris;s++){let r=s*9,o=t[r+3]-t[r],a=t[r+4]-t[r+1],l=t[r+5]-t[r+2],c=t[r+6]-t[r],u=t[r+7]-t[r+1],f=t[r+8]-t[r+2],h=a*f-l*u,d=l*c-o*f,p=o*u-a*c,_=Math.hypot(h,d,p)||1e-9;n[s*3]=h/_,n[s*3+1]=d/_,n[s*3+2]=p/_}return i.parts.forEach((s,r)=>{let o=e[r];for(let a=0;a<s.edges.length;a+=6){let l=s.edges[a+3]-s.edges[a],c=s.edges[a+4]-s.edges[a+1],u=s.edges[a+5]-s.edges[a+2],f=Math.hypot(l,u);f>o.l+.001&&Math.abs(c)<f*.01&&Object.assign(o,{l:f,x:l/f,z:u/f,ox:s.edges[a],oz:s.edges[a+2]})}}),i.frames={N:n,best:e}}function am(i,t,e,n,s,r,o,a){let l=i.best[t],c=i.N[e*3],u=i.N[e*3+1],f=i.N[e*3+2];if(n-=l.ox,r-=l.oz,Math.abs(u)>.7){a[0]=n*l.x+r*l.z,a[1]=n*l.z-r*l.x;return}let h=Math.hypot(c,f)||1,d=f<0||f===0&&c<0?-1:1,p=Math.sqrt(Math.max(1e-6,1-u*u));a[0]=(n*f-r*c)/h*d,a[1]=(s-o)/p}var Nn=()=>Math.random().toString(36).slice(2,9),Zs={model:{name:"\u05DE\u05D0\u05E7\u05D8",edge:"#8d8782",edgeW:.7,sil:0,sketch:0,base:"#f6f3ef",ground:"#eeebe6",shadow:.6,ao:.44,face:.7,reach:9,blur:.2,warm:.35,fade:.2,halo:!0,pin:"solid",vignette:0,el:42},soft:{name:"\u05E8\u05DA \u05D5\u05E0\u05D5\u05E4\u05D9",edge:"#8b8f92",edgeW:.9,sil:0,sketch:0,base:"#ffffff",ground:"#fbfaf7",shadow:.4,ao:.5,face:.5,reach:9,blur:.6,warm:.3,vignette:.5,fade:.6,halo:!1,pin:"solid"},line:{name:"\u05E7\u05D5\u05D5\u05D9",edge:"#141414",edgeW:1.4,sil:4.5,sketch:0,base:"#ffffff",ground:"#ffffff",shadow:.3,ao:0,face:0,reach:9,blur:0,warm:0,vignette:.5,fade:0,halo:!0,pin:"line"},vivid:{name:"\u05E6\u05D1\u05E2 \u05E8\u05D5\u05D5\u05D9",edge:"#4a4d52",edgeW:1,sil:2.6,sketch:0,base:"#f6f7f8",ground:"#ffffff",shadow:.34,ao:.42,face:.45,reach:9,blur:.25,warm:0,vignette:.5,fade:.25,halo:!0,pin:"solid"}},vr=i=>typeof i=="string"&&i[0]==="#",of=(i,t)=>vr(i)?{id:i,color:i,grad:!1}:$s(i)?{id:i,color:yr(i).bg,grad:!1,tex:yr(i)}:t[i],lm={id:"road",name:"\u05DB\u05D1\u05D9\u05E9",color:"#6b6967",grad:!1,hide:!0},G_=()=>({v:2,arrowTypes:[{id:"car",name:"\u05E8\u05DB\u05D1",color:"#e2553d",width:2.4,dash:"solid",heads:1},{id:"ped",name:"\u05D4\u05D5\u05DC\u05DB\u05D9 \u05E8\u05D2\u05DC",color:"#2f7f9e",width:1.7,dash:"dashed",heads:2},{id:"bike",name:"\u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD",color:"#5d9a5b",width:1.1,dash:"dotted",heads:2},{id:"serv",name:"\u05E9\u05D9\u05E8\u05D5\u05EA \u05D5\u05D7\u05D9\u05E8\u05D5\u05DD",color:"#7b8087",width:1.1,dash:"dashed",heads:1}],fillTypes:[{id:"res",name:"\u05DE\u05D2\u05D5\u05E8\u05D9\u05DD",color:"#f2b26b",grad:!1},{id:"com",name:"\u05DE\u05E1\u05D7\u05E8",color:"#d9604c",grad:!1},{id:"pub",name:"\u05E6\u05D9\u05D1\u05D5\u05E8\u05D9",color:"#5b8fc7",grad:!1},{id:"off",name:"\u05EA\u05E2\u05E1\u05D5\u05E7\u05D4",color:"#9a7fb8",grad:!1},{id:"grn",name:"\u05E9\u05D8\u05D7 \u05D9\u05E8\u05D5\u05E7",color:"#7fb069",grad:!0},lm],style:{az:null,materials:!1,preset:"model",...Zs.model,groundOn:!0,legend:!0},schemes:[{id:Nn(),name:"\u05DE\u05E6\u05D1 \u05E7\u05D9\u05D9\u05DD",paint:{},items:[]}],icons:[],cur:0});function cm(i,t){let e=G_(),n=a=>{try{return a?JSON.parse(a):null}catch{return null}},s=n(i),r=n(t),o=s||r;if(o)for(let a of["arrowTypes","fillTypes"])Array.isArray(o[a])&&o[a].length&&(e[a]=o[a]);if(o&&o.style){Object.assign(e.style,o.style);let a=Zs[e.style.preset]||{};for(let l in a)o.style[l]===void 0&&(e.style[l]=a[l]);if(e.style.vignette=e.style.vignette===!0?.5:+e.style.vignette||0,o.v!==2){let l=Zs[e.style.preset]||Zs.soft;for(let c of["shadow","ao","blur","warm"])e.style[c]=l[c];e.fillTypes.some(c=>c.id==="road")||e.fillTypes.push(lm)}}return s&&s.cam&&Array.isArray(s.cam.eye)&&(e.cam=s.cam),s&&s.cut&&typeof s.cut=="object"&&(e.cut=s.cut),e.icons=s&&Array.isArray(s.icons)?s.icons:[],s&&Array.isArray(s.schemes)&&s.schemes.length&&(e.schemes=s.schemes,e.cur=Math.min(s.cur||0,s.schemes.length-1)),e}var cg=0,Jf=1,ug=2;var rr=1,hg=2,oo=3,xi=0,ln=1,We=2,is=0,ao=1,Kf=2,jf=3,Qf=4,fg=5;var or=100,dg=101,pg=102,mg=103,gg=104,xg=200,_g=201,yg=202,vg=203,td=204,ed=205,Mg=206,Sg=207,bg=208,wg=209,Tg=210,Ag=211,Eg=212,Cg=213,Rg=214,gc=0,xc=1,_c=2,Hr=3,yc=4,vc=5,Gr=6,Mc=7,eu=0,Pg=1,Ig=2,Oi=0,nd=1,id=2,sd=3,rd=4,od=5,ad=6,ld=7;var cd=300,ss=301,Cs=302,za=303,ka=304,Sc=1e3,Ri=1001,bc=1002,ge=1003,nu=1004;var ud=1005;var En=1006,Lg=1007;var ar=1008;var Fn=1009,hd=1010,fd=1011,lo=1012,iu=1013,On=1014,Cn=1015,$n=1016,su=1017,ru=1018,lr=1020,dd=35902,pd=35899,md=1021,gd=1022,Wn=1023,Ni=1026,Bi=1027,ou=1028,Va=1029,Rs=1030,au=1031;var lu=1033,Ha=33776,Ga=33777,Wa=33778,Xa=33779,cu=35840,uu=35841,hu=35842,fu=35843,du=36196,pu=37492,mu=37496,gu=37488,xu=37489,qa=37490,_u=37491,yu=37808,vu=37809,Mu=37810,Su=37811,bu=37812,wu=37813,Tu=37814,Au=37815,Eu=37816,Cu=37817,Ru=37818,Pu=37819,Iu=37820,Lu=37821,Nu=36492,Du=36494,Uu=36495,Fu=36283,Ou=36284,Ya=36285,Bu=36286;var ia=2300,wc=2301,pc=2302,Of=2303,Bf=2400,zf=2401,kf=2402;var Ng=3200;var $a=0,Dg=1,rs="",Tn="srgb",sa="srgb-linear",ra="linear",me="srgb";var mc=7680;var Ug=519,Fg=512,Og=513,Bg=514,xd=515,zg=516,kg=517,_d=518,yd=519,vd=35044;var Md="300 es",ii=2e3,Wr=2001;function W_(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function um(i,t){let e=i.length;for(i.push(t);e>0;){let n=e-1>>1;if(i[n]<=t)break;i[e]=i[n],e=n}i[e]=t}function hm(i){let t=i[0],e=i.pop(),n=i.length;if(n===0)return t;let s=0,r;for(;(r=2*s+1)<n&&(r+1<n&&i[r+1]<i[r]&&r++,!(i[r]>=e));)i[s]=i[r],s=r;return i[s]=e,t}var X_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(X_.Float16Array=Float16Array);function q_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vg(){let i=oa("canvas");return i.style.display="block",i}var fm={},Xr=null;function aa(...i){let t="THREE."+i.shift();Xr?Xr("log",t,...i):console.log(t,...i)}function Hg(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=Hg(i);let t="THREE."+i.shift();if(Xr)Xr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=Hg(i);let t="THREE."+i.shift();if(Xr)Xr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Pi(...i){let t=i.join(" ");t in fm||(fm[t]=!0,Dt(...i))}function Gg(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Wg={[gc]:gc,[_c]:Gr,[yc]:yc,[Hr]:vc,[xc]:xc,[Gr]:_c,[Mc]:Mc,[vc]:Hr},Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dm=1234567,Qo=Math.PI/180,qr=180/Math.PI;function os(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function Sd(i,t){return(i%t+t)%t}function Y_(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function $_(i,t,e){return i!==t?(e-i)/(t-i):0}function ta(i,t,e){return(1-e)*i+e*t}function Z_(i,t,e,n){return ta(i,t,1-Math.exp(-e*n))}function J_(i,t=1){return t-Math.abs(Sd(i,t*2)-t)}function K_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function j_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Q_(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ty(i,t){return i+Math.random()*(t-i)}function ey(i){return i*(.5-Math.random())}function ny(i){i!==void 0&&(dm=i);let t=dm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function iy(i){return i*Qo}function sy(i){return i*qr}function ry(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function oy(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Za(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ay(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),h=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:Dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function wd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ja={DEG2RAD:Qo,RAD2DEG:qr,generateUUID:os,clamp:qt,euclideanModulo:Sd,mapLinear:Y_,inverseLerp:$_,lerp:ta,damp:Z_,pingpong:J_,smoothstep:K_,smootherstep:j_,randInt:Q_,randFloat:ty,randFloatSpread:ey,seededRandom:ny,degToRad:iy,radToDeg:sy,isPowerOfTwo:ry,ceilPowerOfTwo:oy,floorPowerOfTwo:Za,setQuaternionFromProperEuler:ay,normalize:wd,denormalize:bd},Pd=class Pd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pd.prototype.isVector2=!0;var rt=Pd,si=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*_;m<0&&(h=-h,d=-d,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);g=Math.sin(g*y)/S,a=Math.sin(a*y)/S,l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+_*a}else{l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+_*a;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+u*f+l*d-c*h,t[e+1]=l*p+u*h+c*f-a*d,t[e+2]=c*p+u*d+a*h-l*f,t[e+3]=u*p-a*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Id=class Id{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return af.copy(this).projectOnVector(t),this.sub(af)}reflect(t){return this.sub(af.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Id.prototype.isVector3=!0;var L=Id,af=new L,pm=new si,Ld=class Ld{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],y=s[1],S=s[4],v=s[7],w=s[2],T=s[5],x=s[8];return r[0]=o*_+a*y+l*w,r[3]=o*m+a*S+l*T,r[6]=o*g+a*v+l*x,r[1]=c*_+u*y+f*w,r[4]=c*m+u*S+f*T,r[7]=c*g+u*v+f*x,r[2]=h*_+d*y+p*w,r[5]=h*m+d*S+p*T,r[8]=h*g+d*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=e*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=h*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lf.makeScale(t,e)),this}rotate(t){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lf.makeRotation(-t)),this}translate(t,e){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ld.prototype.isMatrix3=!0;var Ht=Ld,lf=new Ht,mm=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gm=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ly(){let i={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sa]:{primaries:t,whitePoint:n,transfer:ra,toXYZ:mm,fromXYZ:gm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:n,transfer:me,toXYZ:mm,fromXYZ:gm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}var ee=ly();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mr,Tc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mr===void 0&&(Mr=oa("canvas")),Mr.width=t.width,Mr.height=t.height;let s=Mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ji(e[n]/255)*255):e[n]=ji(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cy=0,Yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cf(s[o].image)):r.push(cf(s[o]))}else r=cf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function cf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var uy=0,uf=new L,Rn=class i extends Di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=En,o=ar,a=Wn,l=Fn,c=i.DEFAULT_ANISOTROPY,u=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=os(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uf).x}get height(){return this.source.getSize(uf).y}get depth(){return this.source.getSize(uf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sc:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sc:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=cd;Rn.DEFAULT_ANISOTROPY=1;var Nd=class Nd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(d+1)/2,w=(g+1)/2,T=(u+h)/4,x=(f+_)/4,M=(p+m)/4;return S>v&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=x/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-_)/y,this.z=(h-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nd.prototype.isVector4=!0;var ae=Nd,Ac=class extends Di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends Ac{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},la=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ec=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var tu=class tu{constructor(t,e,n,s,r,o,a,l,c,u,f,h,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,h,d,p,_,m)}set(t,e,n,s,r,o,a,l,c,u,f,h,d,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),o=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*u,d=o*f,p=a*u,_=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=h-_*c,e[9]=-a*l,e[2]=_-h*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,p=c*u,_=c*f;e[0]=h+_*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=_+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,p=c*u,_=c*f;e[0]=h-_*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=_-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,d=o*f,p=a*u,_=a*f;e[0]=l*u,e[4]=p*c-d,e[8]=h*c+_,e[1]=l*f,e[5]=_*c+h,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=_-h*f,e[8]=p*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*f+p,e[10]=h-_*f}else if(t.order==="XZY"){let h=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+_,e[5]=o*u,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*u,e[10]=_*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hy,t,fy)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),_s.crossVectors(n,Hn),_s.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),_s.crossVectors(n,Hn)),_s.normalize(),Pl.crossVectors(Hn,_s),s[0]=_s.x,s[4]=Pl.x,s[8]=Hn.x,s[1]=_s.y,s[5]=Pl.y,s[9]=Hn.y,s[2]=_s.z,s[6]=Pl.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],y=n[3],S=n[7],v=n[11],w=n[15],T=s[0],x=s[4],M=s[8],A=s[12],b=s[1],P=s[5],R=s[9],I=s[13],D=s[2],U=s[6],B=s[10],k=s[14],q=s[3],W=s[7],J=s[11],mt=s[15];return r[0]=o*T+a*b+l*D+c*q,r[4]=o*x+a*P+l*U+c*W,r[8]=o*M+a*R+l*B+c*J,r[12]=o*A+a*I+l*k+c*mt,r[1]=u*T+f*b+h*D+d*q,r[5]=u*x+f*P+h*U+d*W,r[9]=u*M+f*R+h*B+d*J,r[13]=u*A+f*I+h*k+d*mt,r[2]=p*T+_*b+m*D+g*q,r[6]=p*x+_*P+m*U+g*W,r[10]=p*M+_*R+m*B+g*J,r[14]=p*A+_*I+m*k+g*mt,r[3]=y*T+S*b+v*D+w*q,r[7]=y*x+S*P+v*U+w*W,r[11]=y*M+S*R+v*B+w*J,r[15]=y*A+S*I+v*k+w*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15],y=l*d-c*h,S=a*d-c*f,v=a*h-l*f,w=o*d-c*u,T=o*h-l*u,x=o*f-a*u;return e*(_*y-m*S+g*v)-n*(p*y-m*w+g*T)+s*(p*S-_*w+g*x)-r*(p*v-_*T+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],y=e*a-n*o,S=e*l-s*o,v=e*c-r*o,w=n*l-s*a,T=n*c-r*a,x=s*c-r*l,M=u*_-f*p,A=u*m-h*p,b=u*g-d*p,P=f*m-h*_,R=f*g-d*_,I=h*g-d*m,D=y*I-S*R+v*P+w*b-T*A+x*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return t[0]=(a*I-l*R+c*P)*U,t[1]=(s*R-n*I-r*P)*U,t[2]=(_*x-m*T+g*w)*U,t[3]=(h*T-f*x-d*w)*U,t[4]=(l*b-o*I-c*A)*U,t[5]=(e*I-s*b+r*A)*U,t[6]=(m*v-p*x-g*S)*U,t[7]=(u*x-h*v+d*S)*U,t[8]=(o*R-a*b+c*M)*U,t[9]=(n*b-e*R-r*M)*U,t[10]=(p*T-_*v+g*y)*U,t[11]=(f*v-u*T-d*y)*U,t[12]=(a*A-o*P-l*M)*U,t[13]=(e*P-n*A+s*M)*U,t[14]=(_*S-p*w-m*y)*U,t[15]=(u*w-f*S+h*y)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,_=o*u,m=o*f,g=a*f,y=l*c,S=l*u,v=l*f,w=n.x,T=n.y,x=n.z;return s[0]=(1-(_+g))*w,s[1]=(d+v)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(h+g))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(p+S)*x,s[9]=(m-y)*x,s[10]=(1-(h+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Sr.set(s[0],s[1],s[2]).length(),a=Sr.set(s[4],s[5],s[6]).length(),l=Sr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hi.copy(this);let c=1/o,u=1/a,f=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=f,hi.elements[9]*=f,hi.elements[10]*=f,e.setFromRotationMatrix(hi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ii,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===ii)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Wr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ii,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===ii)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Wr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};tu.prototype.isMatrix4=!0;var Rt=tu,Sr=new L,hi=new Rt,hy=new L(0,0,0),fy=new L(1,1,1),_s=new L,Pl=new L,Hn=new L,xm=new Rt,_m=new si,Qi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _m.setFromEuler(this),this.setFromQuaternion(_m,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dy=0,ym=new L,br=new si,Yi=new Rt,Il=new L,Ho=new L,py=new L,my=new si,vm=new L(1,0,0),Mm=new L(0,1,0),Sm=new L(0,0,1),bm={type:"added"},gy={type:"removed"},wr={type:"childadded",child:null},hf={type:"childremoved",child:null},ff=!0,df=!0,yn=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Qi,n=new si,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new Ht}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=ff,this.matrixWorldAutoUpdate=df,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(vm,t)}rotateY(t){return this.rotateOnAxis(Mm,t)}rotateZ(t){return this.rotateOnAxis(Sm,t)}translateOnAxis(t,e){return ym.copy(t).applyQuaternion(this.quaternion),this.position.add(ym.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vm,t)}translateY(t){return this.translateOnAxis(Mm,t)}translateZ(t){return this.translateOnAxis(Sm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Il.copy(t):Il.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Ho,Il,this.up):Yi.lookAt(Il,Ho,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Yi),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bm),wr.child=t,this.dispatchEvent(wr),wr.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gy),hf.child=t,this.dispatchEvent(hf),hf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bm),wr.child=t,this.dispatchEvent(wr),wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,t,py),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,my,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ff}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ff=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),df}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),df=t}};yn.DEFAULT_UP=new L(0,1,0);var Ii=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xy={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ii;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Js={h:0,s:0,l:0};function pf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Sd(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=pf(o,r,t+1/3),this.g=pf(o,r,t),this.b=pf(o,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let n=Xg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return ee.workingToColorSpace(xn.copy(this),t),Math.round(qt(xn.r*255,0,255))*65536+Math.round(qt(xn.g*255,0,255))*256+Math.round(qt(xn.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=Tn){ee.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Js),fi.s===0&&(fi.h=Js.h),Js.s===0&&(Js.h=fi.h);let n=ta(fi.h,Js.h,e),s=ta(fi.s,Js.s,e),r=ta(fi.l,Js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new kt;kt.NAMES=Xg;var er=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new L,$i=new L,mf=new L,Zi=new L,Tr=new L,Ar=new L,wm=new L,gf=new L,xf=new L,_f=new L,yf=new ae,vf=new ae,Mf=new ae,Un=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){di.subVectors(s,e),$i.subVectors(n,e),mf.subVectors(t,e);let o=di.dot(di),a=di.dot($i),l=di.dot(mf),c=$i.dot($i),u=$i.dot(mf),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return yf.setScalar(0),vf.setScalar(0),Mf.setScalar(0),yf.fromBufferAttribute(t,e),vf.fromBufferAttribute(t,n),Mf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yf,r.x),o.addScaledVector(vf,r.y),o.addScaledVector(Mf,r.z),o}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),$i.subVectors(t,e),di.cross($i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),di.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Tr.subVectors(s,n),Ar.subVectors(r,n),gf.subVectors(t,n);let l=Tr.dot(gf),c=Ar.dot(gf);if(l<=0&&c<=0)return e.copy(n);xf.subVectors(t,s);let u=Tr.dot(xf),f=Ar.dot(xf);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Tr,o);_f.subVectors(t,r);let d=Tr.dot(_f),p=Ar.dot(_f);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ar,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return wm.subVectors(r,s),a=(f-u)/(f-u+(d-p)),e.copy(s).addScaledVector(wm,a);let g=1/(m+_+h);return o=_*g,a=h*g,e.copy(n).addScaledVector(Tr,o).addScaledVector(Ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oe=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ll.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ll.copy(n.boundingBox)),Ll.applyMatrix4(t.matrixWorld),this.union(Ll)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Go),Nl.subVectors(this.max,Go),Er.subVectors(t.a,Go),Cr.subVectors(t.b,Go),Rr.subVectors(t.c,Go),!Sf(_y,Er,Cr,Rr,Nl)))return!1;ys.subVectors(Cr,Er),vs.subVectors(Rr,Cr),Ks.subVectors(Er,Rr);let e=[0,-ys.z,ys.y,0,-vs.z,vs.y,0,-Ks.z,Ks.y,ys.z,0,-ys.x,vs.z,0,-vs.x,Ks.z,0,-Ks.x,-ys.y,ys.x,0,-vs.y,vs.x,0,-Ks.y,Ks.x,0];return Sf(e,Er,Cr,Rr,Nl)?(Dl.crossVectors(ys,vs),e=[Dl.x,Dl.y,Dl.z],Sf(e,Er,Cr,Rr,Nl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ji=[new L,new L,new L,new L,new L,new L,new L,new L],pi=new L,Ll=new oe,Er=new L,Cr=new L,Rr=new L,ys=new L,vs=new L,Ks=new L,Go=new L,Nl=new L,Dl=new L,js=new L,_y=[1,0,0,0,1,0,0,0,1];function Sf(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){js.fromArray(i,r);let a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=t.dot(js),c=e.dot(js),u=n.dot(js);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var $e=new L,Ul=new rt,yy=0,Re=class extends Di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vd,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?zu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ul.fromBufferAttribute(this,e),Ul.applyMatrix3(t),this.setXY(e,Ul.x,Ul.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wd(t,this.array)}};var ca=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ua=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},vy=new oe,Wo=new L,bf=new L,Ze=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vy.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wo.subVectors(t,this.center);let e=Wo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wo.copy(t.center).add(bf)),this.expandByPoint(Wo.copy(t.center).sub(bf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},My=0,ni=new Rt,wf=new yn,Pr=new L,Gn=new oe,Xo=new oe,Ti=new L,Fl=new L,Ol=new L,ye=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(W_(t)?ua:ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return wf.lookAt(t),wf.updateMatrix(),this.applyMatrix4(wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fl.addVectors(this.boundingBox.min,Gn.min),Ol.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(Fl),this.boundingBox.expandByPoint(Ol)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ze);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Fl.addVectors(Gn.min,Xo.min),Ol.addVectors(Gn.max,Xo.max),Gn.expandByPoint(Fl),Gn.expandByPoint(Ol)):(Gn.expandByPoint(Xo.min),Gn.expandByPoint(Xo.max))}Gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ti.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ti));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ti.fromBufferAttribute(a,c),l&&(Pr.fromBufferAttribute(t,c),Ti.add(Pr)),s=Math.max(s,n.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Re(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new L,l[A]=new L;let u=new L,f=new L,h=new L,d=new rt,p=new rt,_=new rt,m=new L,g=new L;function y(A,b,P){c[A]=c[b]=c[P]=1,u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,b),h.fromBufferAttribute(n,P),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,b),_.fromBufferAttribute(r,P),f.sub(u),h.sub(u),p.sub(d),_.sub(d);let R=1/(p.x*_.y-_.x*p.y);isFinite(R)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(R),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(R),a[A].add(m),a[b].add(m),a[P].add(m),l[A].add(g),l[b].add(g),l[P].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,b=S.length;A<b;++A){let P=S[A],R=P.start,I=P.count;for(let D=R,U=Math.min(t.count,R+I);D<U;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new L,w=new L,T=new L,x=new L;function M(A){T.fromBufferAttribute(s,A),x.copy(T);let b=a[A];v.copy(b),v.sub(T.multiplyScalar(T.dot(b))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),w.crossVectors(x,b);let R=w.dot(l[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,R)}for(let A=0,b=n.count;A<b;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,f=new L;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ti.fromBufferAttribute(t,e),Ti.normalize(),t.setXYZ(e,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new Re(h,u,f)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ha=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vd,this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Tm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Tm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Tm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=os()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var wn=new L,Xn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?zu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wd(t,this.data.array)}},Tf=new L,Sy=new L,by=new Ht,Qe=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Tf.subVectors(n,e).cross(Sy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Tf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||by.getNormalMatrix(t),s=this.coplanarPoint(Tf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wy=0,ri=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=os(),this.name="",this.type="Material",this.blending=ao,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=td,this.blendDst=ed,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ug,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mc,this.stencilZFail=mc,this.stencilZPass=mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Qe().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Jr=class extends ri{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ir,qo=new L,Lr=new L,Nr=new L,Dr=new rt,Yo=new rt,qg=new Rt,Bl=new L,$o=new L,zl=new L,Am=new rt,Af=new rt,Em=new rt,fa=class extends yn{constructor(t=new Jr){if(super(),this.isSprite=!0,this.type="Sprite",Ir===void 0){Ir=new ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ha(e,5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute("position",new Xn(n,3,0,!1)),Ir.setAttribute("uv",new Xn(n,2,3,!1))}this.geometry=Ir,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lr.setFromMatrixScale(this.matrixWorld),qg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lr.multiplyScalar(-Nr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;kl(Bl.set(-.5,-.5,0),Nr,o,Lr,s,r),kl($o.set(.5,-.5,0),Nr,o,Lr,s,r),kl(zl.set(.5,.5,0),Nr,o,Lr,s,r),Am.set(0,0),Af.set(1,0),Em.set(1,1);let a=t.ray.intersectTriangle(Bl,$o,zl,!1,qo);if(a===null&&(kl($o.set(-.5,.5,0),Nr,o,Lr,s,r),Af.set(0,1),a=t.ray.intersectTriangle(Bl,zl,$o,!1,qo),a===null))return;let l=t.ray.origin.distanceTo(qo);l<t.near||l>t.far||e.push({distance:l,point:qo.clone(),uv:Un.getInterpolation(qo,Bl,$o,zl,Am,Af,Em,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function kl(i,t,e,n,s,r){Dr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Yo.x=r*Dr.x-s*Dr.y,Yo.y=s*Dr.x+r*Dr.y):Yo.copy(Dr),i.copy(t),i.x+=Yo.x,i.y+=Yo.y,i.applyMatrix4(qg)}var Ki=new L,Ef=new L,Vl=new L,Hl=new L,ts=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ef.copy(t).add(e).multiplyScalar(.5),Vl.copy(e).sub(t).normalize(),Hl.copy(this.origin).sub(Ef);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Vl),a=Hl.dot(this.direction),l=-Hl.dot(Vl),c=Hl.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let _=1/u;f*=_,h*=_,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ef).addScaledVector(Vl,h),d}intersectSphere(t,e){if(t.radius<0)return null;Ki.subVectors(t.center,this.origin);let n=Ki.dot(this.direction),s=Ki.dot(Ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=t.x-o.x,h=t.y-o.y,d=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,S=n.z-o.z,v=Math.abs(l),w=Math.abs(c),T=Math.abs(u),x,M,A,b,P,R,I,D,U,B,k,q;if(v>=w&&v>=T?(A=l,R=f,U=p,q=g,l>=0?(x=c,M=u,b=h,P=d,I=_,D=m,B=y,k=S):(x=u,M=c,b=d,P=h,I=m,D=_,B=S,k=y)):w>=T?(A=c,R=h,U=_,q=y,c>=0?(x=u,M=l,b=d,P=f,I=m,D=p,B=S,k=g):(x=l,M=u,b=f,P=d,I=p,D=m,B=g,k=S)):(A=u,R=d,U=m,q=S,u>=0?(x=l,M=c,b=f,P=h,I=p,D=_,B=g,k=y):(x=c,M=l,b=h,P=f,I=_,D=p,B=y,k=g)),A===0)return null;let W=x/A,J=M/A,mt=1/A,Mt=b-W*R,Jt=P-J*R,j=I-W*U,ct=D-J*U,St=B-W*q,Lt=k-J*q,xt=St*ct-Lt*j,Wt=Mt*Lt-Jt*St,ze=j*Jt-ct*Mt;if(s){if(xt<0||Wt<0||ze<0)return null}else if((xt<0||Wt<0||ze<0)&&(xt>0||Wt>0||ze>0))return null;let Ut=xt+Wt+ze;if(Ut===0)return null;let ue=mt*(xt*R+Wt*U+ze*q);return(Ut>0?ue<0:ue>0)?null:this.at(ue/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ui=class extends ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Cm=new Rt,Qs=new ts,Gl=new Ze,Rm=new L,Wl=new L,Xl=new L,ql=new L,Pm=new L,Im=new L,Lm=new L,Yl=new rt,$l=new rt,Zl=new rt,Cf=new ae,Jl=new ae,Nm=new L,Kl=new L,re=class extends yn{constructor(t=new ye,e=new Ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Jl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(Cf.fromBufferAttribute(o[c],e),a?Jl.addScaledVector(Cf,f):Jl.addScaledVector(Cf.sub(n),f))}n.add(Jl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gl.copy(n.boundingSphere),Gl.applyMatrix4(r),Qs.copy(t.ray).recast(t.near),!(Gl.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(Gl,Rm)===null||Qs.origin.distanceToSquared(Rm)>(t.far-t.near)**2))&&(Cm.copy(r).invert(),Qs.copy(t.ray).applyMatrix4(Cm),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,w=S;v<w;v+=3){let T=a.getX(v),x=a.getX(v+1),M=a.getX(v+2);s=jl(this,g,t,n,c,u,f,T,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let y=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);s=jl(this,o,t,n,c,u,f,y,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,w=S;v<w;v+=3){let T=v,x=v+1,M=v+2;s=jl(this,g,t,n,c,u,f,T,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let y=m,S=m+1,v=m+2;s=jl(this,o,t,n,c,u,f,y,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ty(i,t,e,n,s,r,o,a){let l;if(t.side===ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===xi,a),l===null)return null;Kl.copy(a),Kl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Kl);return c<e.near||c>e.far?null:{distance:c,point:Kl.clone(),object:i}}function jl(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Wl),i.getVertexAttribute("position",l,Xl),i.getVertexAttribute("position",c,ql);let u=Ty(i,t,e,n,Wl,Xl,ql,Nm);if(u){let f=new L;Un.getBarycoord(Nm,Wl,Xl,ql,f),s&&(i.getVertexAttribute("uv",a,Yl),i.getVertexAttribute("uv",l,$l),i.getVertexAttribute("uv",c,Zl),u.uv=new rt().addScaledVector(Yl,f.x).addScaledVector($l,f.y).addScaledVector(Zl,f.z)),r&&(i.getVertexAttribute("uv1",a,Yl),i.getVertexAttribute("uv1",l,$l),i.getVertexAttribute("uv1",c,Zl),u.uv1=new rt().addScaledVector(Yl,f.x).addScaledVector($l,f.y).addScaledVector(Zl,f.z)),o&&(i.getVertexAttribute("normal",a,Pm),i.getVertexAttribute("normal",l,Im),i.getVertexAttribute("normal",c,Lm),u.normal=new L().addScaledVector(Pm,f.x).addScaledVector(Im,f.y).addScaledVector(Lm,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new L,materialIndex:0};Un.getNormal(Wl,Xl,ql,h.normal),u.face=h,u.barycoord=f}return u}var Ss=class extends Rn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ge,u=ge,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var da=class extends Re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ur=new Rt,Dm=new Rt,Ql=[],Um=new oe,Ay=new Rt,Zo=new re,Jo=new Ze,pa=class extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new da(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ay)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oe),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ur),Um.copy(t.boundingBox).applyMatrix4(Ur),this.boundingBox.union(Um)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ze),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ur),Jo.copy(t.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(Jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(n),t.ray.intersectsSphere(Jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ur),Dm.multiplyMatrices(n,Ur),Zo.matrixWorld=Dm,Zo.raycast(t,Ql);for(let o=0,a=Ql.length;o<a;o++){let l=Ql[o];l.instanceId=r,l.object=this,e.push(l)}Ql.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(s*this.count),s,this.count,ou,Cn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},tr=new Ze,Ey=new rt(.5,.5),tc=new L,es=class{constructor(t=new Qe,e=new Qe,n=new Qe,s=new Qe,r=new Qe,o=new Qe){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],y=r[12],S=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-o,d-u,g-p,w-y).normalize(),s[1].setComponents(c+o,d+u,g+p,w+y).normalize(),s[2].setComponents(c+a,d+f,g+_,w+S).normalize(),s[3].setComponents(c-a,d-f,g-_,w-S).normalize(),n)s[4].setComponents(l,h,m,v).normalize(),s[5].setComponents(c-l,d-h,g-m,w-v).normalize();else if(s[4].setComponents(c-l,d-h,g-m,w-v).normalize(),e===ii)s[5].setComponents(c+l,d+h,g+m,w+v).normalize();else if(e===Wr)s[5].setComponents(l,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){tr.center.set(0,0,0);let e=Ey.distanceTo(t.center);return tr.radius=.7071067811865476+e,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(tc.x=s.normal.x>0?t.max.x:t.min.x,tc.y=s.normal.y>0?t.max.y:t.min.y,tc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fm=new Rt,ma=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Fm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(Fm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new es),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};function Cy(i,t){return i-t}function Ry(i,t){return i.z-t.z}function Py(i,t){return t.z-i.z}var Vf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=s}reset(){this.list.length=0,this.index=0}},Dn=new Rt,Iy=new kt(1,1,1),Ly=new es,Ny=new ma,ec=new oe,Ai=new Ze,Rf=new L,Om=new L,Bm=new L,Dy=new L,Pf=new Vf,_n=new re,nc=[];function Uy(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,i.getComponent(r,o))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function Ei(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var ga=class extends re{constructor(t,e,n=e*2,s){super(new ye,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new Ss(e,t,t,Va,On)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Ss(e,t,t,Wn,Cn);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Ss(e,t,t,Wn,Cn);n.colorSpace=ee.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,u=new a.constructor(n*l),f=new Re(u,l,c);e.setAttribute(r,f)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new Re(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=t.getAttribute(n),r=e.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oe);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Dn),this.getBoundingBoxAt(r,ec).applyMatrix4(Dn),t.union(ec)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ze);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Dn),this.getBoundingSphereAt(r,Ai).applyMatrix4(Dn),t.union(Ai)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(s=hm(this._availableInstanceIds),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Dn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(Iy.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?o.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=hm(this._availableGeometryIds),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(s&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let u in n.attributes){let f=e.getAttribute(u),h=n.getAttribute(u);Uy(f,h,l);let d=f.itemSize;for(let p=f.count,_=c;p<_;p++){let m=l+p;for(let g=0;g<d;g++)h.setComponent(m,g,0)}h.needsUpdate=!0,h.addUpdateRange(l*d,c*d)}if(s){let u=a.indexStart,f=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let h=0;h<o.count;h++)r.setX(u+h,l+o.getX(h));for(let h=o.count,d=f;h<d;h++)r.setX(u+h,l);r.needsUpdate=!0,r.addUpdateRange(u,a.reservedIndexCount)}return a.start=s?a.indexStart:a.vertexStart,a.count=s?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,um(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,um(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,s=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=s[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:u,vertexStart:f,reservedIndexCount:h}=c,d=r.index,p=d.array,_=t-f;for(let m=u;m<u+h;m++)p[m]=p[m]+_;d.array.copyWithin(e,u,u+h),d.addUpdateRange(e,h),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:u,reservedVertexCount:f}=c,h=r.attributes;for(let d in h){let p=h[d],{array:_,itemSize:m}=p;_.copyWithin(t*m,u*m,(u+f)*m),p.addUpdateRange(t*m,f*m),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new oe,o=n.index,a=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let u=l;o&&(u=o.getX(u)),r.expandByPoint(Rf.fromBufferAttribute(a,u))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new Ze;this.getBoundingBoxAt(t,ec),ec.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=s.start,u=s.start+s.count;c<u;c++){let f=c;o&&(f=o.getX(f)),Rf.fromBufferAttribute(a,f),l=Math.max(l,r.center.distanceToSquared(Rf))}r.radius=Math.sqrt(l),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Cy);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);Ei(this._multiDrawCounts,s),Ei(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let o=new Int32Array(t),a=new Int32Array(t),l=new Int32Array(t);Ei(this._mergedDrawCounts,o),Ei(this._mergedDrawStarts,a),Ei(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=o,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,u=this._matricesTexture,f=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Ei(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),u.dispose(),this._initMatricesTexture(),Ei(u.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),Ei(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new ye,this._initializeGeometry(r));let o=this.geometry;r.index&&Ei(r.index.array,o.index.array);for(let a in r.attributes)Ei(r.attributes[a].array,o.attributes[a].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Ai.copy(this.boundingSphere),Ai.applyMatrix4(r),t.ray.intersectsSphere(Ai)!==!1){_n.material=this.material,_n.geometry.index=o.index,_n.geometry.attributes=o.attributes,_n.geometry.boundingBox===null&&(_n.geometry.boundingBox=new oe),_n.geometry.boundingSphere===null&&(_n.geometry.boundingSphere=new Ze);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,u=s[c];_n.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,_n.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,_n.geometry.boundingBox),this.getBoundingSphereAt(c,_n.geometry.boundingSphere),_n.raycast(t,nc);for(let f=0,h=nc.length;f<h;f++){let d=nc[f];d.object=this,d.batchId=a,e.push(d)}nc.length=0}_n.material=null,_n.geometry.index=null,_n.geometry.attributes={},_n.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,s="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=e.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,a=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,u=this._multiDrawStarts,f=this._multiDrawCounts,h=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,_=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,y=t.isArrayCamera?Ny:Ly;m&&(t.isArrayCamera?y.setFromArrayCamera(t):(Dn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),y.setFromProjectionMatrix(Dn,t.coordinateSystem,t.reversedDepth)));let S=0,v=0;if(this.sortObjects){Dn.copy(this.matrixWorld).invert(),Om.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Dn),Bm.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Dn);for(let x=0,M=c.length;x<M;x++)if(c[x].visible&&c[x].active){let A=c[x].geometryIndex;this.getMatrixAt(x,Dn),this.getBoundingSphereAt(A,Ai).applyMatrix4(Dn);let b=!1;if(m&&(b=!y.intersectsSphere(Ai)),!b){let P=_[A],R=Dy.subVectors(Ai.center,Om).dot(Bm);Pf.push(P.start,P.count,R,x)}}let w=Pf.list,T=this.customSort;T===null?w.sort(n.transparent?Py:Ry):T.call(this,w,t);for(let x=0,M=w.length;x<M;x++){let A=w[x],b=A.start*a*l,P=A.count*l;s==="merged"?v>0&&h[v-1]===b&&d[v-1]===P?p[v-1]++:(h[v]=b,d[v]=P,p[v]=1,v++):(u[S]=b,f[S]=P),g[S]=A.index,S++}Pf.reset()}else for(let w=0,T=c.length;w<T;w++)if(c[w].visible&&c[w].active){let x=c[w].geometryIndex,M=!1;if(m&&(this.getMatrixAt(w,Dn),this.getBoundingSphereAt(x,Ai).applyMatrix4(Dn),M=!y.intersectsSphere(Ai)),!M){let A=_[x],b=A.start*a*l,P=A.count*l;s==="merged"?v>0&&h[v-1]===b&&d[v-1]===P?p[v-1]++:(h[v]=b,d[v]=P,p[v]=1,v++):(u[S]=b,f[S]=P),g[S]=w,S++}}r.needsUpdate=!0,this._multiDrawCount=S,this._mergedDrawCount=v,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(t,e,n,s,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(t,e,n,s,r,o){t.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,o)}},Cc=class extends ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Rc=new L,Pc=new L,zm=new Rt,Ko=new ts,ic=new Ze,If=new L,km=new L,bs=class extends yn{constructor(t=new ye,e=new Cc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Rc.fromBufferAttribute(e,s-1),Pc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Rc.distanceTo(Pc);t.setAttribute("lineDistance",new Vt(n,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(s),ic.radius+=r,t.ray.intersectsSphere(ic)===!1)return;zm.copy(s).invert(),Ko.copy(t.ray).applyMatrix4(zm);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){let g=u.getX(_),y=u.getX(_+1),S=sc(this,t,Ko,l,g,y,_);S&&e.push(S)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(d),g=sc(this,t,Ko,l,_,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){let g=sc(this,t,Ko,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=sc(this,t,Ko,l,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sc(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Rc.fromBufferAttribute(a,s),Pc.fromBufferAttribute(a,r),e.distanceSqToSegment(Rc,Pc,If,km)>n)return;If.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(If);if(!(c<t.near||c>t.far))return{distance:c,point:km.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Vm=new L,Hm=new L,Kr=class extends bs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Vm.fromBufferAttribute(e,s),Hm.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vm.distanceTo(Hm);t.setAttribute("lineDistance",new Vt(n,1))}else Dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jr=class extends bs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ic=class extends ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gm=new Rt,Hf=new ts,rc=new Ze,oc=new L,Qr=class extends yn{constructor(t=new ye,e=new Ic){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(s),rc.radius+=r,t.ray.intersectsSphere(rc)===!1)return;Gm.copy(s).invert(),Hf.copy(t.ray).applyMatrix4(Gm);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,_=d;p<_;p++){let m=c.getX(p);oc.fromBufferAttribute(f,m),Wm(oc,m,l,s,t,e,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,_=d;p<_;p++)oc.fromBufferAttribute(f,p),Wm(oc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wm(i,t,e,n,s,r,o){let a=Hf.distanceSqToPoint(i);if(a<e){let l=new L;Hf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var xa=class extends Rn{constructor(t=[],e=ss,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nr=class extends Rn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends Rn{constructor(t,e,n=On,s,r,o,a=ge,l=ge,c,u=Ni,f=1){if(u!==Ni&&u!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_a=class extends mi{constructor(t,e=On,n=ss,s,r,o=ge,a=ge,l,c=Ni){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ya=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},to=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(f,2));function p(_,m,g,y,S,v,w,T,x,M,A){let b=v/x,P=w/M,R=v/2,I=w/2,D=T/2,U=x+1,B=M+1,k=0,q=0,W=new L;for(let J=0;J<B;J++){let mt=J*P-I;for(let Mt=0;Mt<U;Mt++){let Jt=Mt*b-R;W[_]=Jt*y,W[m]=mt*S,W[g]=D,c.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[g]=T>0?1:-1,u.push(W.x,W.y,W.z),f.push(Mt/x),f.push(1-J/M),k+=1}}for(let J=0;J<M;J++)for(let mt=0;mt<x;mt++){let Mt=h+mt+U*J,Jt=h+mt+U*(J+1),j=h+(mt+1)+U*(J+1),ct=h+(mt+1)+U*J;l.push(Mt,Jt,ct),l.push(Jt,j,ct),q+=6}a.addGroup(d,q,A),d+=q,h+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ir=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,_=[],m=n/2,g=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(d,2));function y(){let v=new L,w=new L,T=0,x=(e-t)/n;for(let M=0;M<=r;M++){let A=[],b=M/r,P=b*(e-t)+t;for(let R=0;R<=s;R++){let I=R/s,D=I*l+a,U=Math.sin(D),B=Math.cos(D);w.x=P*U,w.y=-b*n+m,w.z=P*B,f.push(w.x,w.y,w.z),v.set(U,x,B).normalize(),h.push(v.x,v.y,v.z),d.push(I,1-b),A.push(p++)}_.push(A)}for(let M=0;M<s;M++)for(let A=0;A<r;A++){let b=_[A][M],P=_[A+1][M],R=_[A+1][M+1],I=_[A][M+1];(t>0||A!==0)&&(u.push(b,P,I),T+=3),(e>0||A!==r-1)&&(u.push(P,R,I),T+=3)}c.addGroup(g,T,0),g+=T}function S(v){let w=p,T=new rt,x=new L,M=0,A=v===!0?t:e,b=v===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,m*b,0),h.push(0,b,0),d.push(.5,.5),p++;let P=p;for(let R=0;R<=s;R++){let D=R/s*l+a,U=Math.cos(D),B=Math.sin(D);x.x=A*B,x.y=m*b,x.z=A*U,f.push(x.x,x.y,x.z),h.push(0,b,0),T.x=U*.5+.5,T.y=B*.5*b+.5,d.push(T.x,T.y),p++}for(let R=0;R<s;R++){let I=w+R,D=P+R;v===!0?u.push(D,D+1,I):u.push(D+1,D,I),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Lc=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new L,v=new L,w=new L;for(let T=0;T<e.length;T+=3)d(e[T+0],S),d(e[T+1],v),d(e[T+2],w),l(S,v,w,y)}function l(y,S,v,w){let T=w+1,x=[];for(let M=0;M<=T;M++){x[M]=[];let A=y.clone().lerp(v,M/T),b=S.clone().lerp(v,M/T),P=T-M;for(let R=0;R<=P;R++)R===0&&M===T?x[M][R]=A:x[M][R]=A.clone().lerp(b,R/P)}for(let M=0;M<T;M++)for(let A=0;A<2*(T-M)-1;A++){let b=Math.floor(A/2);A%2===0?(h(x[M][b+1]),h(x[M+1][b]),h(x[M][b])):(h(x[M][b+1]),h(x[M+1][b+1]),h(x[M+1][b]))}}function c(y){let S=new L;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(y),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function u(){let y=new L;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let v=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;o.push(v,1-w)}p(),f()}function f(){for(let y=0;y<o.length;y+=6){let S=o[y+0],v=o[y+2],w=o[y+4],T=Math.max(S,v,w),x=Math.min(S,v,w);T>.9&&x<.1&&(S<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,S){let v=y*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function p(){let y=new L,S=new L,v=new L,w=new L,T=new rt,x=new rt,M=new rt;for(let A=0,b=0;A<r.length;A+=9,b+=6){y.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),T.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),M.set(o[b+4],o[b+5]),w.copy(y).add(S).add(v).divideScalar(3);let P=m(w);_(T,b+0,y,P),_(x,b+2,S,P),_(M,b+4,v,P)}}function _(y,S,v,w){w<0&&y.x===1&&(o[S]=y.x-1),v.x===0&&v.z===0&&(o[S]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Dt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new rt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new Rt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(qt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},eo=class extends qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nc=class extends eo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Td(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Xm=new L,qm=new L,Lf=new Td,Nf=new Td,Df=new Td,Dc=class extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(qm.subVectors(s[0],s[1]).add(s[0]),c=qm);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Xm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Xm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Lf.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,_,m),Nf.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,_,m),Df.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(Lf.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Nf.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Df.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Lf.calc(l),Nf.calc(l),Df.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ym(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Fy(i,t){let e=1-i;return e*e*t}function Oy(i,t){return 2*(1-i)*i*t}function By(i,t){return i*i*t}function ea(i,t,e,n){return Fy(i,t)+Oy(i,e)+By(i,n)}function zy(i,t){let e=1-i;return e*e*e*t}function ky(i,t){let e=1-i;return 3*e*e*i*t}function Vy(i,t){return 3*(1-i)*i*i*t}function Hy(i,t){return i*i*i*t}function na(i,t,e,n,s){return zy(i,t)+ky(i,e)+Vy(i,n)+Hy(i,s)}var va=class extends qn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(na(t,s.x,r.x,o.x,a.x),na(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uc=class extends qn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(na(t,s.x,r.x,o.x,a.x),na(t,s.y,r.y,o.y,a.y),na(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ma=class extends qn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fc=class extends qn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends qn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ea(t,s.x,r.x,o.x),ea(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oc=class extends qn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ea(t,s.x,r.x,o.x),ea(t,s.y,r.y,o.y),ea(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Ym(a,l.x,c.x,u.x,f.x),Ym(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},$m=Object.freeze({__proto__:null,ArcCurve:Nc,CatmullRomCurve3:Dc,CubicBezierCurve:va,CubicBezierCurve3:Uc,EllipseCurve:eo,LineCurve:Ma,LineCurve3:Fc,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:Oc,SplineCurve:ba}),Bc=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $m[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new $m[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},wa=class extends Bc{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ma(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Sa(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new va(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ba(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new eo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},no=class extends wa{constructor(t){super(t),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wa().fromJSON(s))}return this}};function Gy(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Yg(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=$y(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,f=l;for(let h=e;h<s;h+=e){let d=i[h],p=i[h+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Ta(r,o,e,a,l,c,0),o}function Yg(i,t,e,n,s){let r;if(s===rv(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Zm(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Zm(o/n|0,i[o],i[o+1],r);return r&&io(r,r.next)&&(Ea(r),r=r.next),r}function sr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(io(e,e.next)||Be(e.prev,e,e.next)===0)){if(Ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ta(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Qy(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Xy(i,n,s,r):Wy(i)){t.push(l.i,i.i,c.i),Ea(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=qy(sr(i),t),Ta(i,t,e,n,s,r,2)):o===2&&Yy(i,t,e,n,s,r):Ta(sr(i),t,e,n,s,r,1);break}}}function Wy(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),h=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&jo(s,a,r,l,o,c,p.x,p.y)&&Be(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Xy(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Be(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,l,c),p=Math.min(u,f,h),_=Math.max(a,l,c),m=Math.max(u,f,h),g=Gf(d,p,t,e,n),y=Gf(_,m,t,e,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=g&&v&&v.z<=y;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&jo(a,u,l,f,c,h,S.x,S.y)&&Be(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&jo(a,u,l,f,c,h,v.x,v.y)&&Be(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&jo(a,u,l,f,c,h,S.x,S.y)&&Be(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&jo(a,u,l,f,c,h,v.x,v.y)&&Be(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function qy(i,t){let e=i;do{let n=e.prev,s=e.next.next;!io(n,s)&&Zg(n,e,e.next,s)&&Aa(n,s)&&Aa(s,n)&&(t.push(n.i,e.i,s.i),Ea(e),Ea(e.next),e=i=s),e=e.next}while(e!==i);return sr(e)}function Yy(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nv(o,a)){let l=Jg(o,a);o=sr(o,o.next),l=sr(l,l.next),Ta(o,t,e,n,s,r,0),Ta(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $y(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Yg(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ev(c))}s.sort(Zy);for(let r=0;r<s.length;r++)e=Jy(s[r],e);return e}function Zy(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Jy(i,t){let e=Ky(i,t);if(!e)return t;let n=Jg(e,i);return sr(n,n.next),sr(e,e.next)}function Ky(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(io(i,e))return e;do{if(io(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&$g(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Aa(e,i)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&jy(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function jy(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function Qy(i,t,e,n){let s=i;do s.z===0&&(s.z=Gf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tv(s)}function tv(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Gf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ev(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $g(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function jo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&$g(i,t,e,n,s,r,o,a)}function nv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!iv(i,t)&&(Aa(i,t)&&Aa(t,i)&&sv(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||io(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function io(i,t){return i.x===t.x&&i.y===t.y}function Zg(i,t,e,n){let s=lc(Be(i,t,e)),r=lc(Be(i,t,n)),o=lc(Be(e,n,i)),a=lc(Be(e,n,t));return!!(s!==r&&o!==a||s===0&&ac(i,e,t)||r===0&&ac(i,n,t)||o===0&&ac(e,i,n)||a===0&&ac(e,t,n))}function ac(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function lc(i){return i>0?1:i<0?-1:0}function iv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Zg(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Aa(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function sv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Jg(i,t){let e=Wf(i.i,i.x,i.y),n=Wf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zm(i,t,e,n){let s=Wf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Xf=class{static triangulate(t,e,n=2){return Gy(t,e,n)}},Li=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Jm(t),Km(n,t);let o=t.length;e.forEach(Jm);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Km(n,e[l]);let a=Xf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Jm(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Km(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ca=class i extends Lc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fi=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,h=e/l,d=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let y=g*h-o;for(let S=0;S<c;S++){let v=S*f-r;p.push(v,-y,0),_.push(0,0,1),m.push(S/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let S=y+c*g,v=y+c*(g+1),w=y+1+c*(g+1),T=y+1+c*g;d.push(S,v,T),d.push(v,w,T)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ra=class i extends ye{constructor(t=new no([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2));function c(u){let f=s.length/3,h=u.extractPoints(e),d=h.shape,p=h.holes;Li.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];Li.isClockWise(y)===!0&&(p[m]=y.reverse())}let _=Li.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];d=d.concat(y)}for(let m=0,g=d.length;m<g;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=_.length;m<g;m++){let y=_[m],S=y[0]+f,v=y[1]+f,w=y[2]+f;n.push(S,v,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ov(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function ov(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Pa=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new L,h=new L,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],S=g/n,v=o+S*a,w=t*Math.cos(v),T=Math.sqrt(t*t-w*w),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let A=M/e,b=s+A*r;f.x=-T*Math.cos(b),f.y=w,f.z=T*Math.sin(b),p.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),m.push(A+x,1-S),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let S=u[g][y+1],v=u[g][y],w=u[g+1][y],T=u[g+1][y+1];(g!==0||o>0)&&d.push(S,v,T),(g!==n-1||l<Math.PI)&&d.push(v,w,T)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ia=class extends ye{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new L,r=new L;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let f=l[c],h=f.start,d=f.count;for(let p=h,_=Math.min(a.count,h+d);p<_;p+=3)for(let m=0;m<3;m++){let g=a.getX(p+m),y=a.getX(p+(m+1)%3);s.fromBufferAttribute(o,g),r.fromBufferAttribute(o,y),jm(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let u=3*a+c,f=3*a+(c+1)%3;s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,f),jm(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Vt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function jm(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qm(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=cr(i[e]);for(let s in n)t[s]=n[s]}return t}function Qm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function av(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ad(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Ka={clone:cr,merge:vn},lv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lv,this.fragmentShader=cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=av(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zc=class extends sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var so=class extends ri{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},gi=class extends ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=eu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kc=class extends ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vc=class extends ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function cc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hc=class extends ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bf,endingEnd:Bf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zf:r=t,a=2*e-n;break;case kf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zf:o=t,l=2*n-e;break;case kf:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-h*m+2*h*_-h*p,y=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,S=(-1-d)*m+(1.5+d)*_+.5*p,v=d*m-d*_;for(let w=0;w!==a;++w)r[w]=g*o[u+w]+y*o[c+w]+S*o[l+w]+v*o[f+w];return r}},Gc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Wc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xc=class extends ws{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let h=a*2,d=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=d*h+p*2,y=f[g],S=f[g+1],v=t*h+p*2,w=u[v],T=u[v+1],x=hv(n,e,y,w,s);r[p]=Kg(x,_,S,T,m)}return r}};function Kg(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function uv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function hv(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Kg(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=uv(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fr(e,this.TimeBufferType),this.values=Fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fr(t.times,Array),values:Fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),cc(t.settings)&&(n.settings={inTangents:Fr(t.settings.inTangents,Array),outTangents:Fr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ia:e=this.InterpolantFactoryMethodDiscrete;break;case wc:e=this.InterpolantFactoryMethodLinear;break;case pc:e=this.InterpolantFactoryMethodSmooth;break;case Of:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return wc;case this.InterpolantFactoryMethodSmooth:return pc;case this.InterpolantFactoryMethodBezier:return Of}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;cc(this.settings)&&(tg(this.settings.inTangents,t),tg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;cc(this.settings)&&(eg(this.settings.inTangents,t),eg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ft("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&q_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[h+p]||_!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,cc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function eg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=wc;var Ts=class extends Yn{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=ia;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};qc.prototype.ValueTypeName="color";var Yc=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Yc.prototype.ValueTypeName="number";var $c=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)si.slerpFlat(r,0,o,c-a,o,c,l);return r}},La=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends Yn{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=ia;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Zc.prototype.ValueTypeName="vector";var Jc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jg=new Jc,Kc=class{constructor(t){this.manager=t!==void 0?t:jg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Na=class extends yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Uf=new Rt,ng=new L,ig=new L,jc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ng.setFromMatrixPosition(t.matrixWorld),e.position.copy(ng),ig.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ig),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Uf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Uf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Wr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Uf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},uc=new L,hc=new si,Ci=new L,Da=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uc,hc,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,hc,Ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(uc,hc,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,hc,Ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ms=new L,sg=new rt,rg=new rt,An=class extends Da{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,sg,rg),e.subVectors(rg,sg)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ns=class extends Da{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qf=class extends jc{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ua=class extends Na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new qf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Fa=class extends Na{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Oa=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Es=class extends ha{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Or=-90,Br=1,ro=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Or,Br,t,e);s.layers=this.layers,this.add(s);let r=new An(Or,Br,t,e);r.layers=this.layers,this.add(r);let o=new An(Or,Br,t,e);o.layers=this.layers,this.add(o);let a=new An(Or,Br,t,e);a.layers=this.layers,this.add(a);let l=new An(Or,Br,t,e);l.layers=this.layers,this.add(l);let c=new An(Or,Br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qc=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ed="\\[\\]\\.:\\/",fv=new RegExp("["+Ed+"]","g"),Cd="[^"+Ed+"]",dv="[^"+Ed.replace("\\.","")+"]",pv=/((?:WC+[\/:])*)/.source.replace("WC",Cd),mv=/(WCOD+)?/.source.replace("WCOD",dv),gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cd),xv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cd),_v=new RegExp("^"+pv+mv+gv+xv+"$"),yv=["material","materials","bones","map"],fc=["__proto__","constructor","prototype"],Yf=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fv,"")}static parseTrackName(t){let e=_v.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(fc.includes(n)||fc.includes(e.objectIndex)||fc.includes(s)||fc.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Yf;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $T=new Float32Array(1);var og=new Rt,Ba=class{constructor(t,e,n=0,s=1/0){this.ray=new ts(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ft("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return og.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(og),this}intersectObject(t,e=!0,n=[]){return $f(t,this,n,e),n.sort(ag),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)$f(t[s],this,n,e);return n.sort(ag),n}};function ag(i,t){return i.distance-t.distance}function $f(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)$f(r[o],t,e,!0)}}var Dd=class Dd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Dd.prototype.isMatrix2=!0;var Zf=Dd;var lg=new L,dc=new L,zr=new L,kr=new L,Ff=new L,vv=new L,Mv=new L,an=class{constructor(t=new L,e=new L){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){lg.subVectors(t,this.start),dc.subVectors(this.end,this.start);let n=dc.dot(dc);if(n===0)return 0;let r=dc.dot(lg)/n;return e&&(r=qt(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=vv,n=Mv){let s=10000000000000001e-32,r,o,a=this.start,l=t.start,c=this.end,u=t.end;zr.subVectors(c,a),kr.subVectors(u,l),Ff.subVectors(a,l);let f=zr.dot(zr),h=kr.dot(kr),d=kr.dot(Ff);if(f<=s&&h<=s)return e.copy(a),n.copy(l),e.distanceToSquared(n);if(f<=s)r=0,o=d/h,o=qt(o,0,1);else{let p=zr.dot(Ff);if(h<=s)o=0,r=qt(-p/f,0,1);else{let _=zr.dot(kr),m=f*h-_*_;m!==0?r=qt((_*d-p*h)/m,0,1):r=0,o=(_*r+d)/h,o<0?(o=0,r=qt(-p/f,0,1)):o>1&&(o=1,r=qt((_-p)/f,0,1))}}return e.copy(a).addScaledVector(zr,r),n.copy(l).addScaledVector(kr,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Rd(i,t,e,n){let s=Sv(n);switch(e){case md:return i*t;case ou:return i*t/s.components*s.byteLength;case Va:return i*t/s.components*s.byteLength;case Rs:return i*t*2/s.components*s.byteLength;case au:return i*t*2/s.components*s.byteLength;case gd:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case lu:return i*t*4/s.components*s.byteLength;case Ha:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uu:case fu:return Math.max(i,16)*Math.max(t,8)/4;case cu:case hu:return Math.max(i,8)*Math.max(t,8)/2;case du:case pu:case gu:case xu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mu:case qa:case _u:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Mu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Su:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Au:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Eu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Cu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ru:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Iu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Lu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nu:case Du:case Uu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fu:case Ou:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ya:case Bu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sv(i){switch(i){case Fn:case hd:return{byteLength:1,components:1};case lo:case fd:case $n:return{byteLength:2,components:1};case su:case ru:return{byteLength:2,components:4};case On:case iu:case Cn:return{byteLength:4,components:1};case dd:case pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function v0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function bv(i){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let _=h[d],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){let m=h[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var wv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tv=`#ifdef USE_ALPHAHASH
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
#endif`,Av=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pv=`#ifdef USE_AOMAP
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
#endif`,Iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lv=`#ifdef USE_BATCHING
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
#endif`,Nv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ov=`#ifdef USE_IRIDESCENCE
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
#endif`,Bv=`#ifdef USE_BUMPMAP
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
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yv=`#define PI 3.141592653589793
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
} // validated`,$v=`vec3 transformedNormal = objectNormal;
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
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qv="gl_FragColor = linearToOutputTexel( gl_FragColor );",tM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eM=`#ifdef USE_ENVMAP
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
#endif`,nM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,iM=`#ifdef USE_ENVMAP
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
#endif`,sM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rM=`#ifdef USE_ENVMAP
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
#endif`,oM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,aM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uM=`#ifdef USE_GRADIENTMAP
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
}`,hM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mM=`#ifdef USE_ANISOTROPY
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
#endif`,gM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_M=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vM=`PhysicalMaterial material;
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
#endif`,MM=`uniform sampler2D dfgLUT;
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
}`,SM=`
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
#endif`,bM=`#if defined( RE_IndirectDiffuse )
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
#endif`,wM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,TM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,AM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,EM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,PM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,IM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,LM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,NM=`#if defined( USE_POINTS_UV )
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
#endif`,DM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,UM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,FM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,OM=`#if defined( USE_MORPHCOLORS )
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
#endif`,BM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zM=`#ifdef USE_MORPHTARGETS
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
#endif`,kM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,HM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,GM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qM=`#ifdef USE_NORMALMAP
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
#endif`,YM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$M=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ZM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,JM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,KM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,QM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lS=`float getShadowMask() {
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
}`,cS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uS=`#ifdef USE_SKINNING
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
#endif`,hS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fS=`#ifdef USE_SKINNING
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
#endif`,dS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xS=`#ifdef USE_TRANSMISSION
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
#endif`,_S=`#ifdef USE_TRANSMISSION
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
#endif`,yS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wS=`uniform sampler2D t2D;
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
}`,TS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AS=`uniform float backgroundBlurriness;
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
}`,ES=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RS=`#include <common>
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
}`,PS=`#if DEPTH_PACKING == 3200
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
}`,IS=`#define DISTANCE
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
}`,LS=`#define DISTANCE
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
}`,NS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,DS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,US=`uniform float scale;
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
}`,FS=`uniform vec3 diffuse;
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
}`,OS=`#include <common>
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
}`,BS=`uniform vec3 diffuse;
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
}`,zS=`#define LAMBERT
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
}`,kS=`#define LAMBERT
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
}`,VS=`#define MATCAP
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
}`,HS=`#define MATCAP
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
}`,GS=`#define NORMAL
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
}`,WS=`#define NORMAL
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
}`,XS=`#define PHONG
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
}`,qS=`#define PHONG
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
}`,YS=`#define STANDARD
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
}`,$S=`#define STANDARD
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
}`,ZS=`#define TOON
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
}`,JS=`#define TOON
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
}`,KS=`uniform float size;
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
}`,jS=`uniform vec3 diffuse;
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
}`,QS=`#include <common>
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
}`,tb=`uniform vec3 color;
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
}`,eb=`uniform float rotation;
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
}`,nb=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:wv,alphahash_pars_fragment:Tv,alphamap_fragment:Av,alphamap_pars_fragment:Ev,alphatest_fragment:Cv,alphatest_pars_fragment:Rv,aomap_fragment:Pv,aomap_pars_fragment:Iv,batching_pars_vertex:Lv,batching_vertex:Nv,begin_vertex:Dv,beginnormal_vertex:Uv,bsdfs:Fv,iridescence_fragment:Ov,bumpmap_pars_fragment:Bv,clipping_planes_fragment:zv,clipping_planes_pars_fragment:kv,clipping_planes_pars_vertex:Vv,clipping_planes_vertex:Hv,color_fragment:Gv,color_pars_fragment:Wv,color_pars_vertex:Xv,color_vertex:qv,common:Yv,defaultnormal_vertex:$v,displacementmap_pars_vertex:Zv,displacementmap_vertex:Jv,emissivemap_fragment:Kv,emissivemap_pars_fragment:jv,colorspace_fragment:Qv,colorspace_pars_fragment:tM,envmap_fragment:eM,envmap_common_pars_fragment:nM,envmap_pars_fragment:iM,envmap_pars_vertex:sM,envmap_physical_pars_fragment:mM,envmap_vertex:rM,fog_vertex:oM,fog_pars_vertex:aM,fog_fragment:lM,fog_pars_fragment:cM,gradientmap_pars_fragment:uM,lightmap_pars_fragment:hM,lights_lambert_fragment:fM,lights_lambert_pars_fragment:dM,lights_pars_begin:pM,lights_toon_fragment:gM,lights_toon_pars_fragment:xM,lights_phong_fragment:_M,lights_phong_pars_fragment:yM,lights_physical_fragment:vM,lights_physical_pars_fragment:MM,lights_fragment_begin:SM,lights_fragment_maps:bM,lights_fragment_end:wM,lightprobes_pars_fragment:TM,logdepthbuf_fragment:AM,logdepthbuf_pars_fragment:EM,logdepthbuf_pars_vertex:CM,logdepthbuf_vertex:RM,map_fragment:PM,map_pars_fragment:IM,map_particle_fragment:LM,map_particle_pars_fragment:NM,metalnessmap_fragment:DM,metalnessmap_pars_fragment:UM,morphinstance_vertex:FM,morphcolor_vertex:OM,morphnormal_vertex:BM,morphtarget_pars_vertex:zM,morphtarget_vertex:kM,normal_fragment_begin:VM,normal_fragment_maps:HM,normal_pars_fragment:GM,normal_pars_vertex:WM,normal_vertex:XM,normalmap_pars_fragment:qM,clearcoat_normal_fragment_begin:YM,clearcoat_normal_fragment_maps:$M,clearcoat_pars_fragment:ZM,iridescence_pars_fragment:JM,opaque_fragment:KM,packing:jM,premultiplied_alpha_fragment:QM,project_vertex:tS,dithering_fragment:eS,dithering_pars_fragment:nS,roughnessmap_fragment:iS,roughnessmap_pars_fragment:sS,shadowmap_pars_fragment:rS,shadowmap_pars_vertex:oS,shadowmap_vertex:aS,shadowmask_pars_fragment:lS,skinbase_vertex:cS,skinning_pars_vertex:uS,skinning_vertex:hS,skinnormal_vertex:fS,specularmap_fragment:dS,specularmap_pars_fragment:pS,tonemapping_fragment:mS,tonemapping_pars_fragment:gS,transmission_fragment:xS,transmission_pars_fragment:_S,uv_pars_fragment:yS,uv_pars_vertex:vS,uv_vertex:MS,worldpos_vertex:SS,background_vert:bS,background_frag:wS,backgroundCube_vert:TS,backgroundCube_frag:AS,cube_vert:ES,cube_frag:CS,depth_vert:RS,depth_frag:PS,distance_vert:IS,distance_frag:LS,equirect_vert:NS,equirect_frag:DS,linedashed_vert:US,linedashed_frag:FS,meshbasic_vert:OS,meshbasic_frag:BS,meshlambert_vert:zS,meshlambert_frag:kS,meshmatcap_vert:VS,meshmatcap_frag:HS,meshnormal_vert:GS,meshnormal_frag:WS,meshphong_vert:XS,meshphong_frag:qS,meshphysical_vert:YS,meshphysical_frag:$S,meshtoon_vert:ZS,meshtoon_frag:JS,points_vert:KS,points_frag:jS,shadow_vert:QS,shadow_frag:tb,sprite_vert:eb,sprite_frag:nb},tl=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new to(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:is});r.uniforms.tEquirect.value=e;let o=new re(s,r),a=e.minFilter;return e.minFilter===ar&&(e.minFilter=En),new ro(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Hu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ro(1,10,null),this._boxMesh=new re(new to(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ss||t.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=t0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=t0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Gu(i,t,e){return new tl(i,{minFilter:ar,generateMipmaps:t,type:$n,colorSpace:sa,depthBuffer:e})}function ho(i,t,e){return new sn({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:ln,blending:is,depthTest:!1,depthWrite:!1})}function Qg(i){return ho(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function t0(i){return ho(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ib=256,e0=256,sb=512,Od=class{constructor(t){this._cubeMapGenerator=new Hu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Za(6/r),16),ib),a=Math.min(2*o,e0),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Gu(o,!1,!1),n.texture.minFilter=En);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=rb());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ss||t.mapping===Cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Za(s),e0),sb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function rb(){return ho("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var pt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Pn={basic:{uniforms:vn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:vn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:vn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:vn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:vn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new kt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:vn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:vn([pt.points,pt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:vn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:vn([pt.common,pt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:vn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:vn([pt.sprite,pt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:vn([pt.common,pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:vn([pt.lights,pt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Pn.physical={uniforms:vn([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var ku={r:0,b:0,g:0},ob=new Rt,M0=new Ht;M0.set(-1,0,0,0,1,0,0,0,1);function ab(i,t,e,n,s,r){let o=new kt(0),a=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function _(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){let x=T.mapping;(x===ss||x===Cs||x===za||x===ka)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(w):T=t.get(T)}return T}function m(w){let T=w.background,x=d.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(w,x));let M=w.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==M){let A=T.image;if(!(A&&(T.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Od(i)),x.renderTarget=p.fromTexture(T,M,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(w){let T=!1,x=_(w);x===null?S(o,a):x&&x.isColor&&(S(x,1),T=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,T){let x=_(T);x&&x.isCubeTexture?(c===void 0&&(c=new re(new to(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:cr(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ob.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(M0),c.material.toneMapped=ee.getTransfer(x.colorSpace)!==me,(u!==x||f!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new re(new Fi(2,2),new sn({name:"BackgroundMaterial",uniforms:cr(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ee.getTransfer(x.colorSpace)!==me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,T){w.getRGB(ku,Ad(i)),e.buffers.color.setClear(ku.r,ku.g,ku.b,T,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,T=1){o.set(w),a=T,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,S(o,a)},render:g,addToRenderList:y,dispose:v}}function lb(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(P,R,I,D,U){let B=!1,k=f(P,D,I,R);r!==k&&(r=k,c(r.object)),B=d(P,D,I,U),B&&p(P,D,I,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(P,R,I,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function f(P,R,I,D){let U=D.wireframe===!0,B=n[R.id];B===void 0&&(B={},n[R.id]=B);let k=P.isInstancedMesh===!0?P.id:0,q=B[k];q===void 0&&(q={},B[k]=q);let W=q[I.id];W===void 0&&(W={},q[I.id]=W);let J=W[U];return J===void 0&&(J=h(l()),W[U]=J),J}function h(P){let R=[],I=[],D=[];for(let U=0;U<e;U++)R[U]=0,I[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:D,object:P,attributes:{},index:null}}function d(P,R,I,D){let U=r.attributes,B=R.attributes,k=0,q=I.getAttributes();for(let W in q)if(q[W].location>=0){let mt=U[W],Mt=B[W];if(Mt===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(Mt=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(Mt=P.instanceColor)),mt===void 0||mt.attribute!==Mt||Mt&&mt.data!==Mt.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function p(P,R,I,D){let U={},B=R.attributes,k=0,q=I.getAttributes();for(let W in q)if(q[W].location>=0){let mt=B[W];mt===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(mt=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(mt=P.instanceColor));let Mt={};Mt.attribute=mt,mt&&mt.data&&(Mt.data=mt.data),U[W]=Mt,k++}r.attributes=U,r.attributesNum=k,r.index=D}function _(){let P=r.newAttributes;for(let R=0,I=P.length;R<I;R++)P[R]=0}function m(P){g(P,0)}function g(P,R){let I=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;I[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),U[P]!==R&&(i.vertexAttribDivisor(P,R),U[P]=R)}function y(){let P=r.newAttributes,R=r.enabledAttributes;for(let I=0,D=R.length;I<D;I++)R[I]!==P[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function S(P,R,I,D,U,B,k){k===!0?i.vertexAttribIPointer(P,R,I,U,B):i.vertexAttribPointer(P,R,I,D,U,B)}function v(P,R,I,D){_();let U=D.attributes,B=I.getAttributes(),k=R.defaultAttributeValues;for(let q in B){let W=B[q];if(W.location>=0){let J=U[q];if(J===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let mt=J.normalized,Mt=J.itemSize,Jt=t.get(J);if(Jt===void 0)continue;let j=Jt.buffer,ct=Jt.type,St=Jt.bytesPerElement,Lt=ct===i.INT||ct===i.UNSIGNED_INT||J.gpuType===iu;if(J.isInterleavedBufferAttribute){let xt=J.data,Wt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,ze=J.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ut=0;Ut<W.locationSize;Ut++)g(W.location+Ut,xt.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ut=0;Ut<W.locationSize;Ut++)m(W.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ut=0;Ut<W.locationSize;Ut++)S(W.location+Ut,Mt/W.locationSize,ct,mt,Wt*St,(ze+Mt/W.locationSize*Ut)*St,Lt)}else{if(J.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)g(W.location+xt,J.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xt=0;xt<W.locationSize;xt++)m(W.location+xt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let xt=0;xt<W.locationSize;xt++)S(W.location+xt,Mt/W.locationSize,ct,mt,Mt*St,Mt/W.locationSize*xt*St,Lt)}}else if(k!==void 0){let mt=k[q];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(W.location,mt);break;case 3:i.vertexAttrib3fv(W.location,mt);break;case 4:i.vertexAttrib4fv(W.location,mt);break;default:i.vertexAttrib1fv(W.location,mt)}}}}y()}function w(){A();for(let P in n){let R=n[P];for(let I in R){let D=R[I];for(let U in D){let B=D[U];for(let k in B)u(B[k].object),delete B[k];delete D[U]}}delete n[P]}}function T(P){if(n[P.id]===void 0)return;let R=n[P.id];for(let I in R){let D=R[I];for(let U in D){let B=D[U];for(let k in B)u(B[k].object),delete B[k];delete D[U]}}delete n[P.id]}function x(P){for(let R in n){let I=n[R];for(let D in I){let U=I[D];if(U[P.id]===void 0)continue;let B=U[P.id];for(let k in B)u(B[k].object),delete B[k];delete U[P.id]}}}function M(P){for(let R in n){let I=n[R],D=P.isInstancedMesh===!0?P.id:0,U=I[D];if(U!==void 0){for(let B in U){let k=U[B];for(let q in k)u(k[q].object),delete k[q];delete U[B]}delete I[D],Object.keys(I).length===0&&delete n[R]}}}function A(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function cb(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ub(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Wn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Fn&&x!==Cn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Dt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,maxSamples:w,samples:T}}function hb(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Qe,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,S=y*4,v=g.clippingState||null;l.value=v,v=u(p,h,S,d);for(let w=0;w!==S;++w)v[w]=e[w];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,v=d;S!==_;++S,v+=4)o.copy(f[S]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var n0=256,fb=3,db=20,S0=256,b0=16,pb=3,mb=new L,gb=new kt,Wu=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=mb}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(gb));let m=new ro(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(n0,Za(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===Cs?this._setSize(t.image.length===0?n0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Gu(t,!1,!1),n=Math.log2(t)-fb;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xb(),this._integrationMaterial=_b());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/b0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-pb)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(S0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=yb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function xb(){return ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${S0}u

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
	`)}function _b(){return ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:b0}},`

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
	`)}function yb(){return ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${db}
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
	`)}function vb(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===za||d===ka)if(t.has(h)){let p=t.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new tl(p.height);return _.fromEquirectangularTexture(i,h),t.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===za||d===ka,_=d===ss||d===Cs;if(p||_){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Wu(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Wu(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===za?h.mapping=ss:d===ka&&(h.mapping=Cs),h}function l(h){let d=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Mb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Pi("WebGLRenderer: "+n+" extension not supported."),s}}}function Sb(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,S=m.count>=65535?ua:ca,v=new S(Math.ceil(y/3)*6,1),w=v.array;if(_!==null){let x=_.array;g=_.version;for(let M=0,A=0;M<y;M+=3){let b=x[M+0],P=x[M+1],R=x[M+2];w[A++]=b,w[A++]=P,w[A++]=P,w[A++]=R,w[A++]=R,w[A++]=b}}else{g=m.version;for(let x=0,M=0;x<y;x+=3){let A=x+0,b=x+1,P=x+2;w[M++]=A,w[M++]=b,w[M++]=b,w[M++]=P,w[M++]=P,w[M++]=A}}v.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,v)}function h(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function bb(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),e.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),e.update(h,n,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=h[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function wb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ft("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Tb(i,t,e){let n=new WeakMap,s=new ae;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let A=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let v=a.attributes.position.count*S,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*w*4*f),x=new la(T,v,w,f);x.type=Cn,x.needsUpdate=!0;let M=S*4;for(let b=0;b<f;b++){let P=m[b],R=g[b],I=y[b],D=v*w*4*b;for(let U=0;U<P.count;U++){let B=U*M;d===!0&&(s.fromBufferAttribute(P,U),T[D+B+0]=s.x,T[D+B+1]=s.y,T[D+B+2]=s.z,T[D+B+3]=0),p===!0&&(s.fromBufferAttribute(R,U),T[D+B+4]=s.x,T[D+B+5]=s.y,T[D+B+6]=s.z,T[D+B+7]=0),_===!0&&(s.fromBufferAttribute(I,U),T[D+B+8]=s.x,T[D+B+9]=s.y,T[D+B+10]=s.z,T[D+B+11]=I.itemSize===4?s.w:1)}}h={count:f,texture:x,size:new rt(v,w)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Ab(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Eb={[nd]:"LINEAR_TONE_MAPPING",[id]:"REINHARD_TONE_MAPPING",[sd]:"CINEON_TONE_MAPPING",[rd]:"ACES_FILMIC_TONE_MAPPING",[ad]:"AGX_TONE_MAPPING",[ld]:"NEUTRAL_TONE_MAPPING",[od]:"CUSTOM_TONE_MAPPING"};function Cb(i,t,e,n,s,r){let o=new Je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new ye;u.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let f=new zc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new re(u,f),d=new ns(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,y=null,S=[],v=!1,w=performance.now();this.setSize=function(T,x){o.setSize(T,x),a!==null&&a.setSize(T,x),l!==null&&l.setSize(T,x);for(let M=0;M<S.length;M++){let A=S[M];A.setSize&&A.setSize(T,x)}},this.setEffects=function(T){S=T,v=S.length>0&&S[0].isRenderPass===!0;let x=o.width,M=o.height;S.length>0&&a===null&&(a=new Je(x,M,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new Je(x,M,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&S.some(b=>b.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new mi(x,M),r===!0&&(c.format=Bi,c.type=lr)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let b=0;b<S.length;b++){let P=S[b];P.setSize&&P.setSize(x,M),A&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(T,x){if(m||T.toneMapping===Oi&&S.length===0)return!1;if(y=x,x!==null){let M=x.width,A=x.height;(o.width!==M||o.height!==A)&&this.setSize(M,A)}return v===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Oi,!0},this.hasRenderPass=function(){return v},this.end=function(T){T.toneMapping=g,m=!0;let x=performance.now(),M=(x-w)/1e3;w=x;let A=o,b=a;for(let P=0;P<S.length;P++){let R=S[P];R.enabled!==!1&&(R.render(T,b,A,M),R.needsSwap!==!1&&(A=b,b=b===a?l:a))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,f.defines={},ee.getTransfer(p)===me&&(f.defines.SRGB_TRANSFER="");let P=Eb[_];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,T.setRenderTarget(y),T.render(h,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var w0=new Rn,T0=new mi(1,1),A0=new _a(1),E0=new la,C0=new Ec,R0=new xa,i0=[],s0=[],r0=new Float32Array(16),o0=new Float32Array(9),a0=new Float32Array(4);function fo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=i0[s];if(r===void 0&&(r=new Float32Array(s),i0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qu(i,t){let e=s0[t];e===void 0&&(e=new Int32Array(t),s0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Rb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Pb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function Ib(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function Lb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function Nb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;a0.set(n),i.uniformMatrix2fv(this.addr,!1,a0),en(e,n)}}function Db(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;o0.set(n),i.uniformMatrix3fv(this.addr,!1,o0),en(e,n)}}function Ub(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;r0.set(n),i.uniformMatrix4fv(this.addr,!1,r0),en(e,n)}}function Fb(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ob(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function Bb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function zb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function kb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function Hb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function Gb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function Yu(i){return i.version===0&&(i.compareFunction=yd,i.needsUpdate=!0),i}function Wb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yu(T0):r=w0,e.setTexture2D(t||r,s)}function Xb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||C0,s)}function qb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yu(A0):r=R0,e.setTextureCube(t||r,s)}function Yb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||E0,s)}function $b(i){switch(i){case 5126:return Rb;case 35664:return Pb;case 35665:return Ib;case 35666:return Lb;case 35674:return Nb;case 35675:return Db;case 35676:return Ub;case 5124:case 35670:return Fb;case 35667:case 35671:return Ob;case 35668:case 35672:return Bb;case 35669:case 35673:return zb;case 5125:return kb;case 36294:return Vb;case 36295:return Hb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Wb;case 35679:case 36299:case 36307:return Xb;case 35680:case 36300:case 36308:case 36293:return qb;case 36289:case 36303:case 36311:case 36292:return Yb}}function Zb(i,t){i.uniform1fv(this.addr,t)}function Jb(i,t){let e=fo(t,this.size,2);i.uniform2fv(this.addr,e)}function Kb(i,t){let e=fo(t,this.size,3);i.uniform3fv(this.addr,e)}function jb(i,t){let e=fo(t,this.size,4);i.uniform4fv(this.addr,e)}function Qb(i,t){let e=fo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function t1(i,t){let e=fo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function e1(i,t){let e=fo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function n1(i,t){i.uniform1iv(this.addr,t)}function i1(i,t){i.uniform2iv(this.addr,t)}function s1(i,t){i.uniform3iv(this.addr,t)}function r1(i,t){i.uniform4iv(this.addr,t)}function o1(i,t){i.uniform1uiv(this.addr,t)}function a1(i,t){i.uniform2uiv(this.addr,t)}function l1(i,t){i.uniform3uiv(this.addr,t)}function c1(i,t){i.uniform4uiv(this.addr,t)}function u1(i,t,e){let n=this.cache,s=t.length,r=qu(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Yu(T0):o=w0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function h1(i,t,e){let n=this.cache,s=t.length,r=qu(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||C0,r[o])}function f1(i,t,e){let n=this.cache,s=t.length,r=qu(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Yu(A0):o=R0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function d1(i,t,e){let n=this.cache,s=t.length,r=qu(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||E0,r[o])}function p1(i){switch(i){case 5126:return Zb;case 35664:return Jb;case 35665:return Kb;case 35666:return jb;case 35674:return Qb;case 35675:return t1;case 35676:return e1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return o1;case 36294:return a1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return d1}}var Bd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$b(e.type)}},zd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=p1(e.type)}},kd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ud=/(\w+)(\])?(\[|\.)?/g;function l0(i,t){i.seq.push(t),i.map[t.id]=t}function m1(i,t,e){let n=i.name,s=n.length;for(Ud.lastIndex=0;;){let r=Ud.exec(n),o=Ud.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){l0(e,c===void 0?new Bd(a,i,t):new zd(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new kd(a),l0(e,f)),e=f}}}var co=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);m1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function c0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var g1=37297,x1=0;function _1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var u0=new Ht;function y1(i){ee._getMatrix(u0,ee.workingColorSpace,i);let t=`mat3( ${u0.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case ra:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function h0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+_1(i.getShaderSource(t),a)}else return r}function v1(i,t){let e=y1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M1={[nd]:"Linear",[id]:"Reinhard",[sd]:"Cineon",[rd]:"ACESFilmic",[ad]:"AgX",[ld]:"Neutral",[od]:"Custom"};function S1(i,t){let e=M1[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vu=new L;function b1(){ee.getLuminanceCoefficients(Vu);let i=Vu.x.toFixed(4),t=Vu.y.toFixed(4),e=Vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function T1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function A1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Qa(i){return i!==""}function f0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function d0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vd(i){return i.replace(E1,C1)}function C1(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vd(e)}var R1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function p0(i){return i.replace(R1,P1)}function P1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function m0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var I1={[rr]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};function L1(i){return I1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var N1={[Cs]:"ENVMAP_MODE_REFRACTION"};function D1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":N1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U1={[eu]:"ENVMAP_BLENDING_MULTIPLY",[Pg]:"ENVMAP_BLENDING_MIX",[Ig]:"ENVMAP_BLENDING_ADD"};function F1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":U1[i.combine]||"ENVMAP_BLENDING_NONE"}function O1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=L1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=D1(e),f=F1(e),h=w1(e),d=T1(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Qa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Qa).join(`
`),m.length>0&&(m+=`
`)):(_=[m0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),m=[m0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?jt.tonemapping_pars_fragment:"",e.toneMapping!==Oi?S1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,v1("linearToOutputTexel",e.outputColorSpace),b1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qa).join(`
`)),o=Vd(o),o=f0(o,e),o=d0(o,e),a=Vd(a),a=f0(a,e),a=d0(a,e),o=p0(o),a=p0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Md?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+o,S=g+m+a,v=c0(s,s.VERTEX_SHADER,y),w=c0(s,s.FRAGMENT_SHADER,S);s.attachShader(p,v),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(b){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(v)||"",I=s.getShaderInfoLog(w)||"",D=P.trim(),U=R.trim(),B=I.trim(),k=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,w);else{let W=h0(s,v,"vertex"),J=h0(s,w,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+W+`
`+J)}else D!==""?Dt("WebGLProgram: Program Info Log:",D):(U===""||B==="")&&(q=!1);q&&(b.diagnostics={runnable:k,programLog:D,vertexShader:{log:U,prefix:_},fragmentShader:{log:B,prefix:m}})}s.deleteShader(v),s.deleteShader(w),x=new co(s,p),M=A1(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,g1)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}var B1=0,Hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gd(t),e.set(t,n)),n}},Gd=class{constructor(t){this.id=B1++,this.code=t,this.usedTimes=0}};function z1(i){return i===Rs||i===qa||i===Ya}function k1(i,t,e,n,s,r){let o=new $r,a=new Hd,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,A,b,P,R){let I=b.fog,D=P.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||U,B),q=h[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Dt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,mt=J!==void 0?J.length:0,Mt=0;D.morphAttributes.position!==void 0&&(Mt=1),D.morphAttributes.normal!==void 0&&(Mt=2),D.morphAttributes.color!==void 0&&(Mt=3);let Jt,j,ct,St;if(q){let yt=Pn[q];Jt=yt.vertexShader,j=yt.fragmentShader}else{Jt=x.vertexShader,j=x.fragmentShader;let yt=a.getVertexShaderStage(x),Kt=a.getFragmentShaderStage(x);a.update(x,yt,Kt),ct=yt.id,St=Kt.id}let Lt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Wt=P.isInstancedMesh===!0,ze=P.isBatchedMesh===!0,Ut=!!x.map,ue=!!x.matcap,De=!!k,ie=De&&k.isPMREMTexture===!0,rn=!!x.aoMap,ke=!!x.lightMap,jn=!!x.bumpMap&&x.wireframe===!1,Ue=!!x.normalMap,li=!!x.displacementMap,on=!!x.emissiveMap,Vn=!!x.metalnessMap,Qn=!!x.roughnessMap,ti=x.anisotropy>0,z=x.clearcoat>0,ei=x.diffuseRoughness>0,Fe=x.dispersion>0,Oe=x.retroreflectivity>0,ut=x.iridescence>0,Ke=x.sheen>0,Ot=x.transmission>0,Xt=ti&&!!x.anisotropyMap,N=z&&!!x.clearcoatMap,E=z&&!!x.clearcoatNormalMap,V=z&&!!x.clearcoatRoughnessMap,nt=ei&&!!x.diffuseRoughnessMap,tt=ut&&!!x.iridescenceMap,at=ut&&!!x.iridescenceThicknessMap,ht=Ke&&!!x.sheenColorMap,Z=Ke&&!!x.sheenRoughnessMap,K=!!x.specularMap,lt=!!x.specularColorMap,bt=!!x.specularIntensityMap,F=Ot&&!!x.transmissionMap,$=Ot&&!!x.thicknessMap,it=!!x.gradientMap,ot=!!x.alphaMap,gt=x.alphaTest>0,_t=!!x.alphaHash,Bt=!!x.extensions,st=Oi;x.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(st=i.toneMapping);let Yt=ie?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ct={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:Jt,fragmentShader:j,defines:x.defines,customVertexShaderID:ct,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:ze,batchingColor:ze&&P._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&P.instanceColor!==null,instancingMorph:Wt&&P.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ut,matcap:ue,envMap:De,envMapMode:De&&k.mapping,envMapPMREM:ie,envMapMaxLod:ie?Yt.length-1:null,envMapSize:ie?Yt[0].width:null,aoMap:rn,lightMap:ke,bumpMap:jn,normalMap:Ue,displacementMap:li,emissiveMap:on,normalMapObjectSpace:Ue&&x.normalMapType===Dg,normalMapTangentSpace:Ue&&x.normalMapType===$a,packedNormalMap:Ue&&x.normalMapType===$a&&z1(x.normalMap.format),metalnessMap:Vn,roughnessMap:Qn,anisotropy:ti,anisotropyMap:Xt,clearcoat:z,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:ei,diffuseRoughnessMap:nt,dispersion:Fe,retroreflection:Oe,iridescence:ut,iridescenceMap:tt,iridescenceThicknessMap:at,sheen:Ke,sheenColorMap:ht,sheenRoughnessMap:Z,specularMap:K,specularColorMap:lt,specularIntensityMap:bt,transmission:Ot,transmissionMap:F,thicknessMap:$,gradientMap:it,opaque:x.transparent===!1&&x.blending===ao&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:gt,alphaHash:_t,combine:x.combine,mapUv:Ut&&d(x.map.channel),aoMapUv:rn&&d(x.aoMap.channel),lightMapUv:ke&&d(x.lightMap.channel),bumpMapUv:jn&&d(x.bumpMap.channel),normalMapUv:Ue&&d(x.normalMap.channel),displacementMapUv:li&&d(x.displacementMap.channel),emissiveMapUv:on&&d(x.emissiveMap.channel),metalnessMapUv:Vn&&d(x.metalnessMap.channel),roughnessMapUv:Qn&&d(x.roughnessMap.channel),anisotropyMapUv:Xt&&d(x.anisotropyMap.channel),clearcoatMapUv:N&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(x.sheenRoughnessMap.channel),specularMapUv:K&&d(x.specularMap.channel),specularColorMapUv:lt&&d(x.specularColorMap.channel),specularIntensityMapUv:bt&&d(x.specularIntensityMap.channel),transmissionMapUv:F&&d(x.transmissionMap.channel),thicknessMapUv:$&&d(x.thicknessMap.channel),alphaMapUv:ot&&d(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ue||ti),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Ut||ot),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&Ue===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Mt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Ut&&x.map.isVideoTexture===!0&&ee.getTransfer(x.map.colorSpace)===me,decodeVideoTextureEmissive:on&&x.emissiveMap.isVideoTexture===!0&&ee.getTransfer(x.emissiveMap.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===We,flipSided:x.side===ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Bt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&x.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)M.push(A),M.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let M=h[x.type],A;if(M){let b=Pn[M];A=Ka.clone(b.uniforms)}else A=x.uniforms;return A}function S(x,M){let A=u.get(M);return A!==void 0?++A.usedTimes:(A=new O1(i,M,x,s),c.push(A),u.set(M,A)),A}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:T}}function V1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function H1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function g0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function x0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,_,m,g){let y=i[t];return y===void 0?(y={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:g},i[t]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=p,y.materialVariant=o(h),y.groupOrder=_,y.renderOrder=h.renderOrder,y.z=m,y.group=g),t++,y}function l(h,d,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);let S=a(h,d,p,_,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(h,d,p,_,m,g){let y=a(h,d,p,_,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function u(h,d){e.length>1&&e.sort(h||H1),n.length>1&&n.sort(d||g0),s.length>1&&s.sort(d||g0)}function f(){for(let h=t,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function G1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new x0,i.set(n,[o])):s>=r.length?(o=new x0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function W1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new kt};break;case"SpotLight":e={position:new L,direction:new L,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function X1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var q1=0;function Y1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $1(i){let t=new W1,e=X1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Rt,o=new Rt;function a(c){let u=0,f=0,h=0,d=0,p=0,_=0,m=0,g=0,y=0,S=0,v=0,w=0,T=0,x=0,M=0,A=0;c.sort(Y1);for(let P=0,R=c.length;P<R;P++){let I=c[P],D=I.color,U=I.intensity,B=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Rs?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=D.r*U,f+=D.g*U,h+=D.b*U;else if(I.isSunLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,J=e.get(I);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=k;let mt=W.getViewportCount();for(let Mt=0;Mt<mt;Mt++)n.sunShadowMatrix[_+Mt]=W.getMatrix(Mt),n.sunShadowCascade[_+Mt]=W._cascadeData[Mt];_+=mt,p++}n.sun[d]=q,d++}else if(I.isDirectionalLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,J=e.get(I);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=q,m++}else if(I.isSpotLight){let q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(D).multiplyScalar(U),q.distance=B,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[y]=q;let W=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,W.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[y]=W.matrix,I.castShadow){let J=e.get(I);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=k,x++}y++}else if(I.isRectAreaLight){let q=t.get(I);q.color.copy(D).multiplyScalar(U),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=q,S++}else if(I.isPointLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let W=I.shadow,J=e.get(I);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=q,g++}else if(I.isHemisphereLight){let q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(U),q.groundColor.copy(I.groundColor).multiplyScalar(U),n.hemi[v]=q,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let b=n.hash;(b.sunLength!==d||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==y||b.rectAreaLength!==S||b.hemiLength!==v||b.numSunShadows!==p||b.numDirectionalShadows!==w||b.numPointShadows!==T||b.numSpotShadows!==x||b.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,b.sunLength=d,b.directionalLength=m,b.pointLength=g,b.spotLength=y,b.rectAreaLength=S,b.hemiLength=v,b.numSunShadows=p,b.numDirectionalShadows=w,b.numPointShadows=T,b.numSpotShadows=x,b.numSpotMaps=M,n.version=q1++)}function l(c,u){let f=0,h=0,d=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let v=c[y];if(v.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),f++}else if(v.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),h++}else if(v.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function _0(i){let t=new $1(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Z1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new _0(i),t.set(s,[a])):r>=o.length?(a=new _0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var J1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K1=`uniform sampler2D shadow_pass;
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
}`,j1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Q1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],y0=new Rt,ja=new L,Fd=new L;function tw(i,t,e){let n=new es,s=new rt,r=new rt,o=new ae,a=new kc,l=new Vc,c={},u=e.maxTextureSize,f={[xi]:ln,[ln]:xi,[We]:We},h=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:J1,fragmentShader:K1}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new ye;p.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new re(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let g=this.type;this.render=function(T,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===hg&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let A=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),R=i.state;R.setBlending(is),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=T.length;D<U;D++){let B=T[D],k=B.shadow;if(k===void 0){Dt("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let q=k.getFrameExtents();s.multiply(q),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,k.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===oo){if(B.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Je(s.x,s.y,{format:Rs,type:$n,minFilter:En,magFilter:En,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new mi(s.x,s.y,Cn),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=Ni,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ge,k.map.depthTexture.magFilter=ge}else B.isPointLight?(k.map=new tl(s.x),k.map.depthTexture=new _a(s.x,On)):(k.map=new Je(s.x,s.y),k.map.depthTexture=new mi(s.x,s.y,On)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=Ni,this.type===rr?(k.map.depthTexture.compareFunction=W?_d:xd,k.map.depthTexture.minFilter=En,k.map.depthTexture.magFilter=En):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ge,k.map.depthTexture.magFilter=ge);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();B.isPointLight!==!0&&k.updateMatrices(B,M);let mt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let Mt=0;Mt<J;Mt++){let Jt=k.getCamera(Mt);if(B.isPointLight){let j=k.camera,ct=k.matrix,St=B.distance||j.far;St!==j.far&&(j.far=St,j.updateProjectionMatrix()),ja.setFromMatrixPosition(B.matrixWorld),j.position.copy(ja),Fd.copy(j.position),Fd.add(j1[Mt]),j.up.copy(Q1[Mt]),j.lookAt(Fd),j.updateMatrixWorld(),ct.makeTranslation(-ja.x,-ja.y,-ja.z),y0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k._frustum.setFromProjectionMatrix(y0,j.coordinateSystem,j.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(k.map),i.clear());let j=k.getViewport(Mt);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),R.viewport(o)}n=k.getFrustum(Mt),v(x,M,Jt,B,mt,this.type)}k.isPointLightShadow!==!0&&this.type===oo&&y(k,M),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,b,P)};function y(T,x){let M=t.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Je(s.x,s.y,{format:Rs,type:$n}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,M,h,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,M,d,_,null)}function S(T,x,M,A){let b=null,P=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)b=P;else if(b=M.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=b.uuid,I=x.uuid,D=c[R];D===void 0&&(D={},c[R]=D);let U=D[I];U===void 0&&(U=b.clone(),D[I]=U,x.addEventListener("dispose",w)),b=U}if(b.visible=x.visible,b.wireframe=x.wireframe,A===oo?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:f[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let R=i.properties.get(b);R.light=M}return b}function v(T,x,M,A,b,P){if(T.visible===!1)return;if(T.layers.test(b)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===oo)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let D=t.update(T),U=T.material;if(Array.isArray(U)){let B=D.groups;for(let k=0,q=B.length;k<q;k++){let W=B[k],J=U[W.materialIndex];if(J&&J.visible){let mt=S(T,J,A,P);T.onBeforeShadow(i,T,x,M,D,mt,W),i.renderBufferDirect(M,null,D,mt,T,W),T.onAfterShadow(i,T,x,M,D,mt,W)}}}else if(U.visible){let B=S(T,U,A,P);T.onBeforeShadow(i,T,x,M,D,B,null),i.renderBufferDirect(M,null,D,B,T,null),T.onAfterShadow(i,T,x,M,D,B,null)}}let I=T.children;for(let D=0,U=I.length;D<U;D++)v(I[D],x,M,A,b,P)}function w(T){T.target.removeEventListener("dispose",w);for(let M in c){let A=c[M],b=T.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}function ew(i,t){function e(){let F=!1,$=new ae,it=null,ot=new ae(0,0,0,0);return{setMask:function(gt){it!==gt&&!F&&(i.colorMask(gt,gt,gt,gt),it=gt)},setLocked:function(gt){F=gt},setClear:function(gt,_t,Bt,st,Yt){Yt===!0&&(gt*=st,_t*=st,Bt*=st),$.set(gt,_t,Bt,st),ot.equals($)===!1&&(i.clearColor(gt,_t,Bt,st),ot.copy($))},reset:function(){F=!1,it=null,ot.set(-1,0,0,0)}}}function n(){let F=!1,$=!1,it=null,ot=null,gt=null;return{setReversed:function(_t){if($!==_t){let Bt=t.get("EXT_clip_control");_t?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),$=_t;let st=gt;gt=null,this.setClear(st)}},getReversed:function(){return $},setTest:function(_t){_t?xt(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(_t){it!==_t&&!F&&(i.depthMask(_t),it=_t)},setFunc:function(_t){if($&&(_t=Wg[_t]),ot!==_t){switch(_t){case gc:i.depthFunc(i.NEVER);break;case xc:i.depthFunc(i.ALWAYS);break;case _c:i.depthFunc(i.LESS);break;case Hr:i.depthFunc(i.LEQUAL);break;case yc:i.depthFunc(i.EQUAL);break;case vc:i.depthFunc(i.GEQUAL);break;case Gr:i.depthFunc(i.GREATER);break;case Mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=_t}},setLocked:function(_t){F=_t},setClear:function(_t){gt!==_t&&(gt=_t,$&&(_t=1-_t),i.clearDepth(_t))},reset:function(){F=!1,it=null,ot=null,gt=null,$=!1}}}function s(){let F=!1,$=null,it=null,ot=null,gt=null,_t=null,Bt=null,st=null,Yt=null;return{setTest:function(Ct){F||(Ct?xt(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(Ct){$!==Ct&&!F&&(i.stencilMask(Ct),$=Ct)},setFunc:function(Ct,yt,Kt){(it!==Ct||ot!==yt||gt!==Kt)&&(i.stencilFunc(Ct,yt,Kt),it=Ct,ot=yt,gt=Kt)},setOp:function(Ct,yt,Kt){(_t!==Ct||Bt!==yt||st!==Kt)&&(i.stencilOp(Ct,yt,Kt),_t=Ct,Bt=yt,st=Kt)},setLocked:function(Ct){F=Ct},setClear:function(Ct){Yt!==Ct&&(i.clearStencil(Ct),Yt=Ct)},reset:function(){F=!1,$=null,it=null,ot=null,gt=null,_t=null,Bt=null,st=null,Yt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],_=null,m=!1,g=null,y=null,S=null,v=null,w=null,T=null,x=null,M=new kt(0,0,0),A=0,b=!1,P=null,R=null,I=null,D=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=q>=2);let J=null,mt={},Mt=i.getParameter(i.SCISSOR_BOX),Jt=i.getParameter(i.VIEWPORT),j=new ae().fromArray(Mt),ct=new ae().fromArray(Jt);function St(F,$,it,ot){let gt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(F,_t),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<it;Bt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D($+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return _t}let Lt={};Lt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),o.setFunc(Hr),Ue(!1),li(Jf),xt(i.CULL_FACE),ke(is);function xt(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Wt(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function ze(F,$){return F===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===$&&h[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),h[i.DRAW_FRAMEBUFFER]=$,h[i.READ_FRAMEBUFFER]=$,!0):h[F]===$?!1:(i.bindFramebuffer(F,$),h[F]=$,!0)}function Ut(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),h[F]||null}function ue(F,$){let it=p,ot=!1;if(F){it=d.get($),it===void 0&&(it=[],d.set($,it));let gt=F.textures;if(it.length!==gt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Bt=gt.length;_t<Bt;_t++)it[_t]=i.COLOR_ATTACHMENT0+_t;it.length=gt.length,ot=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,ot=!0);ot&&i.drawBuffers(it)}function De(F){return _!==F?(i.useProgram(F),_=F,!0):!1}let ie={[or]:i.FUNC_ADD,[dg]:i.FUNC_SUBTRACT,[pg]:i.FUNC_REVERSE_SUBTRACT};ie[mg]=i.MIN,ie[gg]=i.MAX;let rn={[xg]:i.ZERO,[_g]:i.ONE,[yg]:i.SRC_COLOR,[td]:i.SRC_ALPHA,[Tg]:i.SRC_ALPHA_SATURATE,[bg]:i.DST_COLOR,[Mg]:i.DST_ALPHA,[vg]:i.ONE_MINUS_SRC_COLOR,[ed]:i.ONE_MINUS_SRC_ALPHA,[wg]:i.ONE_MINUS_DST_COLOR,[Sg]:i.ONE_MINUS_DST_ALPHA,[Ag]:i.CONSTANT_COLOR,[Eg]:i.ONE_MINUS_CONSTANT_COLOR,[Cg]:i.CONSTANT_ALPHA,[Rg]:i.ONE_MINUS_CONSTANT_ALPHA};function ke(F,$,it,ot,gt,_t,Bt,st,Yt,Ct){if(F===is){m===!0&&(Wt(i.BLEND),m=!1);return}if(m===!1&&(xt(i.BLEND),m=!0),F!==fg){if(F!==g||Ct!==b){if((y!==or||w!==or)&&(i.blendEquation(i.FUNC_ADD),y=or,w=or),Ct)switch(F){case ao:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kf:i.blendFunc(i.ONE,i.ONE);break;case jf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",F);break}else switch(F){case ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jf:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qf:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",F);break}S=null,v=null,T=null,x=null,M.set(0,0,0),A=0,g=F,b=Ct}return}gt=gt||$,_t=_t||it,Bt=Bt||ot,($!==y||gt!==w)&&(i.blendEquationSeparate(ie[$],ie[gt]),y=$,w=gt),(it!==S||ot!==v||_t!==T||Bt!==x)&&(i.blendFuncSeparate(rn[it],rn[ot],rn[_t],rn[Bt]),S=it,v=ot,T=_t,x=Bt),(st.equals(M)===!1||Yt!==A)&&(i.blendColor(st.r,st.g,st.b,Yt),M.copy(st),A=Yt),g=F,b=!1}function jn(F,$){F.side===We?Wt(i.CULL_FACE):xt(i.CULL_FACE);let it=F.side===ln;$&&(it=!it),Ue(it),F.blending===ao&&F.transparent===!1?ke(is):ke(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ot=F.stencilWrite;a.setTest(ot),ot&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Vn(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(F){P!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),P=F)}function li(F){F!==cg?(xt(i.CULL_FACE),F!==R&&(F===Jf?i.cullFace(i.BACK):F===ug?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),R=F}function on(F){F!==I&&(k&&i.lineWidth(F),I=F)}function Vn(F,$,it){F?(xt(i.POLYGON_OFFSET_FILL),(D!==$||U!==it)&&(D=$,U=it,o.getReversed()&&($=-$,it=-it),i.polygonOffset($,it))):Wt(i.POLYGON_OFFSET_FILL)}function Qn(F){F?xt(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function ti(F){F===void 0&&(F=i.TEXTURE0+B-1),J!==F&&(i.activeTexture(F),J=F)}function z(F,$,it){it===void 0&&(J===null?it=i.TEXTURE0+B-1:it=J);let ot=mt[it];ot===void 0&&(ot={type:void 0,texture:void 0},mt[it]=ot),(ot.type!==F||ot.texture!==$)&&(J!==it&&(i.activeTexture(it),J=it),i.bindTexture(F,$||Lt[F]),ot.type=F,ot.texture=$)}function ei(){let F=mt[J];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Fe(){try{i.compressedTexImage2D(...arguments)}catch(F){Ft("WebGLState:",F)}}function Oe(){try{i.compressedTexImage3D(...arguments)}catch(F){Ft("WebGLState:",F)}}function ut(){try{i.texSubImage2D(...arguments)}catch(F){Ft("WebGLState:",F)}}function Ke(){try{i.texSubImage3D(...arguments)}catch(F){Ft("WebGLState:",F)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Ft("WebGLState:",F)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Ft("WebGLState:",F)}}function N(){try{i.texStorage2D(...arguments)}catch(F){Ft("WebGLState:",F)}}function E(){try{i.texStorage3D(...arguments)}catch(F){Ft("WebGLState:",F)}}function V(){try{i.texImage2D(...arguments)}catch(F){Ft("WebGLState:",F)}}function nt(){try{i.texImage3D(...arguments)}catch(F){Ft("WebGLState:",F)}}function tt(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function at(F,$){f[F]!==$&&(i.pixelStorei(F,$),f[F]=$)}function ht(F){j.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),j.copy(F))}function Z(F){ct.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ct.copy(F))}function K(F,$){let it=c.get($);it===void 0&&(it=new WeakMap,c.set($,it));let ot=it.get(F);ot===void 0&&(ot=i.getUniformBlockIndex($,F.name),i.uniformBlockBinding($,ot,ot),it.set(F,ot))}function lt(F,$,it){let gt=c.get($).get(F);l[gt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,it),l[gt]=it)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},J=null,mt={},h={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,y=null,S=null,v=null,w=null,T=null,x=null,M=new kt(0,0,0),A=0,b=!1,P=null,R=null,I=null,D=null,U=null,j.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:Wt,bindFramebuffer:ze,getBoundFramebuffer:Ut,drawBuffers:ue,useProgram:De,setBlending:ke,setMaterial:jn,setFlipSided:Ue,setCullFace:li,setLineWidth:on,setPolygonOffset:Vn,setScissorTest:Qn,activeTexture:ti,bindTexture:z,unbindTexture:ei,compressedTexImage2D:Fe,compressedTexImage3D:Oe,texImage2D:V,texImage3D:nt,pixelStorei:at,getParameter:tt,updateUBOMapping:K,uniformBlockBinding:lt,texStorage2D:N,texStorage3D:E,texSubImage2D:ut,texSubImage3D:Ke,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Xt,scissor:ht,viewport:Z,reset:bt}}function nw(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,_=new FinalizationRegistry(N=>p.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,E){return m?new OffscreenCanvas(N,E):oa("canvas")}function y(N,E,V){let nt=1,tt=Xt(N);if((tt.width>V||tt.height>V)&&(nt=V/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let at=Math.floor(nt*tt.width),ht=Math.floor(nt*tt.height);h===void 0&&(h=g(at,ht));let Z=E?g(at,ht):h;return Z.width=at,Z.height=ht,Z.getContext("2d").drawImage(N,0,0,at,ht),Dt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+at+"x"+ht+")."),Z}else return"data"in N&&Dt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),N;return N}function S(N){return N.type===Cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function v(N){i.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(N,E,V,nt,tt,at=!1){if(N!==null){if(i[N]!==void 0)return i[N];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ht;nt&&(ht=t.get("EXT_texture_norm16"),ht||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=E;if(E===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8),V===i.UNSIGNED_SHORT&&ht&&(Z=ht.R16_EXT),V===i.SHORT&&ht&&(Z=ht.R16_SNORM_EXT)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),E===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8),V===i.UNSIGNED_SHORT&&ht&&(Z=ht.RG16_EXT),V===i.SHORT&&ht&&(Z=ht.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),E===i.RGB&&(V===i.UNSIGNED_SHORT&&ht&&(Z=ht.RGB16_EXT),V===i.SHORT&&ht&&(Z=ht.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),E===i.RGBA){let K=at?ra:ee.getTransfer(tt);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=K===me?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ht&&(Z=ht.RGBA16_EXT),V===i.SHORT&&ht&&(Z=ht.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(N,E){let V;return N?E===null||E===On||E===lr?V=i.DEPTH24_STENCIL8:E===Cn?V=i.DEPTH32F_STENCIL8:E===lo&&(V=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===On||E===lr?V=i.DEPTH_COMPONENT24:E===Cn?V=i.DEPTH_COMPONENT32F:E===lo&&(V=i.DEPTH_COMPONENT16),V}function M(N,E){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==ge&&N.minFilter!==En?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function A(N){let E=new WeakRef(N);n.get(N).__ref=E,p.add(E),_.register(N,E,E)}function b(N){let E=n.get(N).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function P(N){I(N.target)}function R(N){D(N.target)}function I(N){N.removeEventListener("dispose",P),b(N),B(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&f.delete(N)}function D(N){N.removeEventListener("dispose",R),b(N),q(N)}function U(){for(let N of p){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):I(E))}p.clear(),f.clear()}function B(N){let E=n.get(N);if(E.__webglInit===void 0)return;let V=N.source,nt=d.get(V);if(nt){let tt=nt[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&k(N),Object.keys(nt).length===0&&d.delete(V)}n.remove(N)}function k(N){let E=n.get(N);i.deleteTexture(E.__webglTexture);let V=N.source,nt=d.get(V);delete nt[E.__cacheKey],o.memory.textures--}function q(N){let E=n.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let V=N.depthTexture;if(V&&V.renderTarget===N&&I(V),N.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let at=0;at<E.__webglFramebuffer[tt].length;at++)i.deleteFramebuffer(E.__webglFramebuffer[tt][at]);else i.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)i.deleteFramebuffer(E.__webglFramebuffer[tt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let nt=N.textures;for(let tt=0,at=nt.length;tt<at;tt++){let ht=n.get(nt[tt]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(nt[tt])}n.remove(N)}let W=0;function J(){W=0}function mt(){return W}function Mt(N){W=N}function Jt(){let N=W;return N>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,N}function j(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function ct(N,E){let V=n.get(N);if(N.isVideoTexture&&Ke(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&V.__version!==N.version){let nt=N.image;if(nt===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(V,N,E);return}}else N.isExternalTexture&&(V.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function St(N,E){let V=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&V.__version!==N.version){ke(V,N,E);return}else N.isExternalTexture&&(V.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function Lt(N,E){let V=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&V.__version!==N.version){ke(V,N,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function xt(N,E){let V=n.get(N);if(N.version>0&&V.__version!==N.version){jn(V,N,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}let Wt={[Sc]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[bc]:i.MIRRORED_REPEAT},ze={[ge]:i.NEAREST,[nu]:i.NEAREST_MIPMAP_NEAREST,[ud]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Lg]:i.LINEAR_MIPMAP_NEAREST,[ar]:i.LINEAR_MIPMAP_LINEAR},Ut={[Fg]:i.NEVER,[yd]:i.ALWAYS,[Og]:i.LESS,[xd]:i.LEQUAL,[Bg]:i.EQUAL,[_d]:i.GEQUAL,[zg]:i.GREATER,[kg]:i.NOTEQUAL};function ue(N,E){let V=E.magFilter,nt=E.minFilter;if(E.type===Cn&&E.format!==Ni&&E.format!==Bi&&t.has("OES_texture_float_linear")===!1&&((V!==ge||nt!==ge&&nt!==nu)&&Pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=ge,nt=nt!==ge&&nt!==En&&E.mipmaps.length>0?nu:ge),i.texParameteri(N,i.TEXTURE_WRAP_S,Wt[E.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Wt[E.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Wt[E.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ze[V]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ze[nt]),E.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ge||E.minFilter!==ud&&E.minFilter!==ar||E.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function De(N,E){let V=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",P),A(E));let nt=E.source,tt=d.get(nt);tt===void 0&&(tt={},d.set(nt,tt));let at=j(E);if(at!==N.__cacheKey){tt[at]===void 0&&(tt[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),tt[at].usedTimes++;let ht=tt[N.__cacheKey];ht!==void 0&&(tt[N.__cacheKey].usedTimes--,ht.usedTimes===0&&k(E)),N.__cacheKey=at,N.__webglTexture=tt[at].texture}return V}function ie(N,E,V){return Math.floor(Math.floor(N/V)/E)}function rn(N,E,V,nt){let at=N.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,V,nt,E.data);else{at.sort((bt,F)=>bt.start-F.start);let ht=0;for(let bt=1;bt<at.length;bt++){let F=at[ht],$=at[bt],it=F.start+F.count,ot=ie($.start,E.width,4),gt=ie(F.start,E.width,4);$.start<=it+1&&ot===gt&&ie($.start+$.count-1,E.width,4)===ot?F.count=Math.max(F.count,$.start+$.count-F.start):(++ht,at[ht]=$)}at.length=ht+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let bt=0,F=at.length;bt<F;bt++){let $=at[bt],it=Math.floor($.start/4),ot=Math.ceil($.count/4),gt=it%E.width,_t=Math.floor(it/E.width),Bt=ot,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,gt,_t,Bt,st,V,nt,E.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function ke(N,E,V){let nt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(nt=i.TEXTURE_3D);let tt=De(N,E),at=E.source;e.bindTexture(nt,N.__webglTexture,i.TEXTURE0+V);let ht=n.get(at);if(at.version!==ht.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let st=ee.getPrimaries(ee.workingColorSpace),Yt=E.colorSpace===rs?null:ee.getPrimaries(E.colorSpace),Ct=E.colorSpace===rs||st===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let K=y(E.image,!1,s.maxTextureSize);K=Ot(E,K);let lt=r.convert(E.format,E.colorSpace),bt=r.convert(E.type),F=T(E.internalFormat,lt,bt,E.normalized,E.colorSpace,E.isVideoTexture);ue(nt,E);let $,it=E.mipmaps,ot=E.isVideoTexture!==!0,gt=ht.__version===void 0||tt===!0,_t=at.dataReady,Bt=M(E,K);if(E.isDepthTexture)F=x(E.format===Bi,E.type),gt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,F,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,F,K.width,K.height,0,lt,bt,null));else if(E.isDataTexture)if(it.length>0){ot&&gt&&e.texStorage2D(i.TEXTURE_2D,Bt,F,it[0].width,it[0].height);for(let st=0,Yt=it.length;st<Yt;st++)$=it[st],ot?_t&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,lt,bt,$.data):e.texImage2D(i.TEXTURE_2D,st,F,$.width,$.height,0,lt,bt,$.data);E.generateMipmaps=!1}else ot?(gt&&e.texStorage2D(i.TEXTURE_2D,Bt,F,K.width,K.height),_t&&rn(E,K,lt,bt)):e.texImage2D(i.TEXTURE_2D,0,F,K.width,K.height,0,lt,bt,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ot&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,F,it[0].width,it[0].height,K.depth);for(let st=0,Yt=it.length;st<Yt;st++)if($=it[st],E.format!==Wn)if(lt!==null)if(ot){if(_t)if(E.layerUpdates.size>0){let Ct=Rd($.width,$.height,E.format,E.type);for(let yt of E.layerUpdates){let Kt=$.data.subarray(yt*Ct/$.data.BYTES_PER_ELEMENT,(yt+1)*Ct/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,yt,$.width,$.height,1,lt,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,K.depth,lt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,F,$.width,$.height,K.depth,0,$.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,K.depth,lt,bt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,F,$.width,$.height,K.depth,0,lt,bt,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ot&&gt&&e.texStorage2D(i.TEXTURE_2D,Bt,F,it[0].width,it[0].height);for(let st=0,Yt=it.length;st<Yt;st++)$=it[st],E.format!==Wn?lt!==null?ot?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,lt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,st,F,$.width,$.height,0,$.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?_t&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,$.width,$.height,lt,bt,$.data):e.texImage2D(i.TEXTURE_2D,st,F,$.width,$.height,0,lt,bt,$.data)}else if(E.isDataArrayTexture)if(ot){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,F,K.width,K.height,K.depth),_t)if(E.layerUpdates.size>0){let st=Rd(K.width,K.height,E.format,E.type);for(let Yt of E.layerUpdates){let Ct=K.data.subarray(Yt*st/K.data.BYTES_PER_ELEMENT,(Yt+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,K.width,K.height,1,lt,bt,Ct)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,lt,bt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,K.width,K.height,K.depth,0,lt,bt,K.data);else if(E.isData3DTexture)ot?(gt&&e.texStorage3D(i.TEXTURE_3D,Bt,F,K.width,K.height,K.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,lt,bt,K.data)):e.texImage3D(i.TEXTURE_3D,0,F,K.width,K.height,K.depth,0,lt,bt,K.data);else if(E.isFramebufferTexture){if(gt)if(ot)e.texStorage2D(i.TEXTURE_2D,Bt,F,K.width,K.height);else{let st=K.width,Yt=K.height;for(let Ct=0;Ct<Bt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,F,st,Yt,0,lt,bt,null),st>>=1,Yt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==st){st.appendChild(K),f.add(E),st.onpaint=Kt=>{let Ye=Kt.changedElements;for(let ci of f)Ye.includes(ci.image)&&(ci.needsUpdate=!0)},st.requestPaint();return}let Yt;try{Yt=st.getElementImageDefaultSize(K)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;st.requestPaint();return}let Ct=Math.ceil(Yt.width),yt=Math.ceil(Yt.height);if(Ct===0||yt===0)return;(gt||N.__width!==Ct||N.__height!==yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,yt,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Ct,N.__height=yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Ct,height:yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(ot&&gt){let st=Xt(it[0]);e.texStorage2D(i.TEXTURE_2D,Bt,F,st.width,st.height)}for(let st=0,Yt=it.length;st<Yt;st++)$=it[st],ot?_t&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,lt,bt,$):e.texImage2D(i.TEXTURE_2D,st,F,lt,bt,$);E.generateMipmaps=!1}else if(ot){if(gt){let st=Xt(K);e.texStorage2D(i.TEXTURE_2D,Bt,F,st.width,st.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,bt,K)}else e.texImage2D(i.TEXTURE_2D,0,F,lt,bt,K);S(E)&&E.mipmapsAutoUpdate===!0&&v(nt),ht.__version=at.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function jn(N,E,V){if(E.image.length!==6)return;let nt=De(N,E),tt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+V);let at=n.get(tt);if(tt.version!==at.__version||nt===!0){e.activeTexture(i.TEXTURE0+V);let ht=ee.getPrimaries(ee.workingColorSpace),Z=E.colorSpace===rs?null:ee.getPrimaries(E.colorSpace),K=E.colorSpace===rs||ht===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let lt=E.isCompressedTexture||E.image[0].isCompressedTexture,bt=E.image[0]&&E.image[0].isDataTexture,F=[];for(let yt=0;yt<6;yt++)!lt&&!bt?F[yt]=y(E.image[yt],!0,s.maxCubemapSize):F[yt]=bt?E.image[yt].image:E.image[yt],F[yt]=Ot(E,F[yt]);let $=F[0],it=r.convert(E.format,E.colorSpace),ot=r.convert(E.type),gt=T(E.internalFormat,it,ot,E.normalized,E.colorSpace),_t=E.isVideoTexture!==!0,Bt=at.__version===void 0||nt===!0,st=tt.dataReady,Yt=M(E,$);ue(i.TEXTURE_CUBE_MAP,E);let Ct;if(E.isDepthTexture){if(gt=x(E.format===Bi,E.type),Bt)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,$.width,$.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,gt,$.width,$.height,0,it,ot,null)}else if(lt){_t&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,gt,$.width,$.height);for(let yt=0;yt<6;yt++){Ct=F[yt].mipmaps;for(let Kt=0;Kt<Ct.length;Kt++){let Ye=Ct[Kt];E.format!==Wn?it!==null?_t?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt,0,0,Ye.width,Ye.height,it,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt,gt,Ye.width,Ye.height,0,Ye.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt,0,0,Ye.width,Ye.height,it,ot,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt,gt,Ye.width,Ye.height,0,it,ot,Ye.data)}}}else{if(Ct=E.mipmaps,_t&&Bt){Ct.length>0&&Yt++;let yt=Xt(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,gt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(bt){_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,F[yt].width,F[yt].height,it,ot,F[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,gt,F[yt].width,F[yt].height,0,it,ot,F[yt].data);for(let Kt=0;Kt<Ct.length;Kt++){let ci=Ct[Kt].image[yt].image;_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt+1,0,0,ci.width,ci.height,it,ot,ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt+1,gt,ci.width,ci.height,0,it,ot,ci.data)}}else{_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,it,ot,F[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,gt,it,ot,F[yt]);for(let Kt=0;Kt<Ct.length;Kt++){let Ye=Ct[Kt];_t?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt+1,0,0,it,ot,Ye.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt+1,gt,it,ot,Ye.image[yt])}}}S(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),at.__version=tt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Ue(N,E,V,nt,tt,at){let ht=r.convert(V.format,V.colorSpace),Z=r.convert(V.type),K=T(V.internalFormat,ht,Z,V.normalized,V.colorSpace),lt=n.get(E),bt=n.get(V);if(bt.__renderTarget=E,!lt.__hasExternalTextures){let F=Math.max(1,E.width>>at),$=Math.max(1,E.height>>at);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,at,K,F,$,E.depth,0,ht,Z,null):e.texImage2D(tt,at,K,F,$,0,ht,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),ut(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,tt,bt.__webglTexture,0,Oe(E)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,tt,bt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function li(N,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,N),E.depthBuffer){let nt=E.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,at=x(E.stencilBuffer,tt),ht=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(E),at,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(E),at,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,at,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,N)}else{let nt=E.textures;for(let tt=0;tt<nt.length;tt++){let at=nt[tt],ht=r.convert(at.format,at.colorSpace),Z=r.convert(at.type),K=T(at.internalFormat,ht,Z,at.normalized,at.colorSpace);ut(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(E),K,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function on(N,E,V){let nt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(E.depthTexture);tt.__renderTarget=E;let at=nt?E.depthTexture.image[0]:E.depthTexture.image;(!tt.__webglTexture||at.width!==E.width||at.height!==E.height)&&(at.width=E.width,at.height=E.height,E.depthTexture.needsUpdate=!0),nt?xt(E.depthTexture,0):ct(E.depthTexture,0);let ht=tt.__webglTexture,Z=Oe(E),K=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,lt=E.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ni)ut(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,K,ht,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,lt,K,ht,0);else if(E.depthTexture.format===Bi)ut(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,K,ht,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,lt,K,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vn(N){let E=n.get(N),V=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let nt=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),nt){let tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=nt}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let nt=0;nt<6;nt++)on(E.__webglFramebuffer[nt],N,nt);else N.texture.mipmaps.length>0?on(E.__webglFramebuffer[0],N,0):on(E.__webglFramebuffer,N,0);else if(V){E.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[nt]),E.__webglDepthbuffer[nt]===void 0)E.__webglDepthbuffer[nt]=i.createRenderbuffer(),li(E.__webglDepthbuffer[nt],N,!1);else{let tt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,at)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),li(E.__webglDepthbuffer,N,!1);else{let tt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qn(N,E,V){let nt=n.get(N);E!==void 0&&Ue(nt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Vn(N)}function ti(N){let E=N.texture,V=n.get(N),nt=n.get(E);N.addEventListener("dispose",R),A(N);let tt=N.textures,at=N.isWebGLCubeRenderTarget===!0,ht=tt.length>1;if(ht||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=E.version,o.memory.textures++),at){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let K=0;K<E.mipmaps.length;K++)V.__webglFramebuffer[Z][K]=i.createFramebuffer()}else V.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)V.__webglFramebuffer[Z]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ht)for(let Z=0,K=tt.length;Z<K;Z++){let lt=n.get(tt[Z]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&ut(N)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<tt.length;Z++){let K=tt[Z];V.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);let lt=r.convert(K.format,K.colorSpace),bt=r.convert(K.type),F=T(K.internalFormat,lt,bt,K.normalized,K.colorSpace,N.isXRRenderTarget===!0),$=Oe(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,F,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),li(V.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),ue(i.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)Ue(V.__webglFramebuffer[Z][K],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else Ue(V.__webglFramebuffer[Z],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let Z=0,K=tt.length;Z<K;Z++){let lt=tt[Z],bt=n.get(lt),F=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(F=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,bt.__webglTexture),ue(F,lt),Ue(V.__webglFramebuffer,N,lt,i.COLOR_ATTACHMENT0+Z,F,0),S(lt)&&v(F)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Z=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,nt.__webglTexture),ue(Z,E),E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)Ue(V.__webglFramebuffer[K],N,E,i.COLOR_ATTACHMENT0,Z,K);else Ue(V.__webglFramebuffer,N,E,i.COLOR_ATTACHMENT0,Z,0);S(E)?v(Z):E.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Vn(N)}function z(N){let E=N.textures;for(let V=0,nt=E.length;V<nt;V++){let tt=E[V];if(S(tt)&&tt.mipmapsAutoUpdate===!0){let at=w(N),ht=n.get(tt).__webglTexture;e.bindTexture(at,ht),v(at),e.unbindTexture()}}}let ei=[];function Fe(N){if(N.samples>0){if(ut(N)===!1){let E=N.textures,V=N.width,nt=N.height,tt=i.COLOR_BUFFER_BIT,at=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(N),Z=E.length>1;if(Z)for(let lt=0;lt<E.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let lt=0;lt<E.length;lt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let bt=n.get(E[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,V,nt,0,0,V,nt,tt,i.NEAREST),l===!0&&(ei.length=0,ei.push(i.COLOR_ATTACHMENT0+lt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&ei.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ei))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let lt=0;lt<E.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let bt=n.get(E[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let E=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Oe(N){return Math.min(s.maxSamples,N.samples)}function ut(N){let E=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ke(N){let E=o.render.frame;u.get(N)!==E&&(u.set(N,E),N.update())}function Ot(N,E){let V=N.colorSpace,nt=N.format,tt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||V!==sa&&V!==rs&&(ee.getTransfer(V)===me?(nt!==Wn||tt!==Fn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",V)),E}function Xt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Jt,this.resetTextureUnits=J,this.getTextureUnits=mt,this.setTextureUnits=Mt,this.setTexture2D=ct,this.setTexture2DArray=St,this.setTexture3D=Lt,this.setTextureCube=xt,this.rebindTextures=Qn,this.setupRenderTarget=ti,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Vn,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=ut,this.dispose=U}function iw(i,t){function e(n,s=rs){let r,o=ee.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===su)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ru)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hd)return i.BYTE;if(n===fd)return i.SHORT;if(n===lo)return i.UNSIGNED_SHORT;if(n===iu)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===md)return i.ALPHA;if(n===gd)return i.RGB;if(n===Wn)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===ou)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===Rs)return i.RG;if(n===au)return i.RG_INTEGER;if(n===lu)return i.RGBA_INTEGER;if(n===Ha||n===Ga||n===Wa||n===Xa)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cu||n===uu||n===hu||n===fu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===du||n===pu||n===mu||n===gu||n===xu||n===qa||n===_u)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===du||n===pu)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gu)return r.COMPRESSED_R11_EAC;if(n===xu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qa)return r.COMPRESSED_RG11_EAC;if(n===_u)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yu||n===vu||n===Mu||n===Su||n===bu||n===wu||n===Tu||n===Au||n===Eu||n===Cu||n===Ru||n===Pu||n===Iu||n===Lu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Su)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Au)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Eu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ru)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Iu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lu)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nu||n===Du||n===Uu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nu)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Du)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fu||n===Ou||n===Ya||n===Bu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ou)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rw=`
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

}`,Wd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new sn({vertexShader:sw,fragmentShader:rw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xd=class extends Di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new Wd,g={},y=e.getContextAttributes(),S=null,v=null,w=[],T=[],x=new rt,M=null,A=null,b=new An;b.viewport=new ae;let P=new An;P.viewport=new ae;let R=[b,P],I=new Qc,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ct=w[j];return ct===void 0&&(ct=new Zr,w[j]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(j){let ct=w[j];return ct===void 0&&(ct=new Zr,w[j]=ct),ct.getGripSpace()},this.getHand=function(j){let ct=w[j];return ct===void 0&&(ct=new Zr,w[j]=ct),ct.getHandSpace()};function B(j){let ct=T.indexOf(j.inputSource);if(ct===-1)return;let St=w[ct];St!==void 0&&(St.update(j.inputSource,j.frame,c||o),St.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",q);for(let j=0;j<w.length;j++){let ct=T[j];ct!==null&&(T[j]=null,w[j].disconnect(ct))}D=null,U=null,m.reset();for(let j in g)delete g[j];if(t.setRenderTarget(S),d=null,h=null,f=null,s=null,v=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),A!==null){let j=A.camera;j.fov=A.fov,j.zoom=A.zoom,j.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Lt=null,xt=null;y.depth&&(xt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=y.stencil?Bi:Ni,Lt=y.stencil?lr:On);let Wt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Wt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new Je(h.textureWidth,h.textureHeight,{format:Wn,type:Fn,depthTexture:new mi(h.textureWidth,h.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Je(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(j){for(let ct=0;ct<j.removed.length;ct++){let St=j.removed[ct],Lt=T.indexOf(St);Lt>=0&&(T[Lt]=null,w[Lt].disconnect(St))}for(let ct=0;ct<j.added.length;ct++){let St=j.added[ct],Lt=T.indexOf(St);if(Lt===-1){for(let Wt=0;Wt<w.length;Wt++)if(Wt>=T.length){T.push(St),Lt=Wt;break}else if(T[Wt]===null){T[Wt]=St,Lt=Wt;break}if(Lt===-1)break}let xt=w[Lt];xt&&xt.connect(St)}}function W(j,ct){ct===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ct.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ct=j.near,St=j.far;m.texture!==null&&(m.depthNear>0&&(ct=m.depthNear),m.depthFar>0&&(St=m.depthFar)),I.near=P.near=b.near=ct,I.far=P.far=b.far=St,(D!==I.near||U!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,U=I.far),I.layers.mask=j.layers.mask|6,b.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let Lt=j.parent,xt=I.cameras;W(I,Lt);for(let Wt=0;Wt<xt.length;Wt++)W(xt[Wt],Lt);I.projectionMatrix.copy(b.projectionMatrix),I.projectionMatrixInverse.copy(b.projectionMatrixInverse),A===null&&j.isPerspectiveCamera&&(A={camera:j,fov:j.fov,zoom:j.zoom}),J(j,I,Lt)};function J(j,ct,St){St===null?j.matrix.copy(ct.matrixWorld):(j.matrix.copy(St.matrixWorld),j.matrix.invert(),j.matrix.multiply(ct.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ct.projectionMatrix),j.projectionMatrixInverse.copy(ct.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=qr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(j){return g[j]};let mt=null;function Mt(j,ct){if(u=ct.getViewerPose(c||o),p=ct,u!==null){let St=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Lt=!1;St.length!==I.cameras.length&&(I.cameras.length=0,Lt=!0);for(let Ut=0;Ut<St.length;Ut++){let ue=St[Ut],De=null;if(d!==null)De=d.getViewport(ue);else{let rn=f.getViewSubImage(h,ue);De=rn.viewport,Ut===0&&(t.setRenderTargetTextures(v,rn.colorTexture,rn.depthStencilTexture),t.setRenderTarget(v))}let ie=R[Ut];ie===void 0&&(ie=new An,ie.layers.enable(Ut),ie.viewport=new ae,R[Ut]=ie),ie.matrix.fromArray(ue.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(ue.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(De.x,De.y,De.width,De.height),Ut===0&&(I.matrix.copy(ie.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Lt===!0&&I.cameras.push(ie)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Ut=f.getDepthInformation(St[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Ut=0;Ut<St.length;Ut++){let ue=St[Ut].camera;if(ue){let De=g[ue];De||(De=new ya,g[ue]=De);let ie=f.getCameraImage(ue);De.sourceTexture=ie}}}}for(let St=0;St<w.length;St++){let Lt=T[St],xt=w[St];Lt!==null&&xt!==void 0&&xt.update(Lt,ct,c||o)}mt&&mt(j,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),p=null}let Jt=new v0;Jt.setAnimationLoop(Mt),this.setAnimationLoop=function(j){mt=j},this.dispose=function(){}}},ow=new Rt,P0=new Ht;P0.set(-1,0,0,0,1,0,0,0,1);function aw(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ad(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,S,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ln&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ln&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),S=y.envMap,v=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(ow.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(P0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ln&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lw(i,t,e,n){let s={},r={};function o(y,S){let v=S.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,S){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",m));let w=S.program;n.updateUBOMapping(y,w);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let S=i.createBuffer(),v=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],v=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,x=v.length;T<x;T++){let M=v[T];if(Array.isArray(M))for(let A=0,b=M.length;A<b;A++)u(M[A],T,A,w);else u(M,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,S,v,w){if(h(y,S,v,w)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let A=0;A<x.length;A++){let b=x[A],P=_(b,!0);f(b,y.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function f(y,S,v){typeof y=="number"||typeof y=="boolean"?S[v]=y:y.isMatrix3?(S[v]=y.elements[0],S[v+1]=y.elements[1],S[v+2]=y.elements[2],S[v+3]=0,S[v+4]=y.elements[3],S[v+5]=y.elements[4],S[v+6]=y.elements[5],S[v+7]=0,S[v+8]=y.elements[6],S[v+9]=y.elements[7],S[v+10]=y.elements[8],S[v+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-v),v):y.toArray(S,v)}function h(y,S,v,w){let T=y.value,x=S+"_"+v;if(Array.isArray(T)){w[x]===void 0&&(w[x]=[]);let M=w[x],A=!1;for(let b=0;b<T.length;b++)d(T[b],M,b)===!0&&(A=!0);return A}return d(T,w,x)}function d(y,S,v){if(S[v]===void 0)return typeof y=="number"||typeof y=="boolean"?S[v]=y:ArrayBuffer.isView(y)?S[v]=y.slice():S[v]=y.clone(),!0;{let w=S[v];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let S=y.uniforms,v=0,w=16;for(let x=0,M=S.length;x<M;x++){let A=Array.isArray(S[x])?S[x]:[S[x]];for(let b=0,P=A.length;b<P;b++){let R=A[b],I=Array.isArray(R.value)?R.value:[R.value],D=Array.isArray(S[x])||Array.isArray(R.value),U=v;for(let k=0,q=I.length;k<q;k++){let W=I[k],J=_(W,D),mt=v%w,Mt=mt%J.boundary,Jt=mt+Mt;v+=Mt,Jt!==0&&w-Jt<J.storage&&(v+=w-Jt),k===0&&(U=v),v+=J.storage}let B=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new B((v-U)/Float32Array.BYTES_PER_ELEMENT),R.__offset=U}}let T=v%w;return T>0&&(v+=w-T),y.__size=v,y.__cache={},this}function _(y,S){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let S=y.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var cw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function uw(){return zi===null&&(zi=new Ss(cw,16,16,Rs,$n),zi.name="DFG_LUT",zi.minFilter=En,zi.magFilter=En,zi.wrapS=Ri,zi.wrapT=Ri,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Xu=class{constructor(t={}){let{canvas:e=Vg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Fn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([lu,au,Va]),g=new Set([Fn,On,lo,lr,su,ru]),y=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,x=[],M=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,P=!1,R=null,I=null,D=null,U=null;this._outputColorSpace=Tn;let B=0,k=0,q=null,W=-1,J=null,mt=new ae,Mt=new ae,Jt=null,j=new kt(0),ct=0,St=e.width,Lt=e.height,xt=1,Wt=null,ze=null,Ut=new ae(0,0,St,Lt),ue=new ae(0,0,St,Lt),De=!1,ie=new es,rn=new ma,ke=!1,jn=!1,Ue=new Rt,li=new L,on=new ae,Vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qn=!1;function ti(){return q===null?xt:1}let z=n;function ei(C,O){return e.getContext(C,O)}let Fe,Oe,ut,Ke,Ot,Xt,N,E,V,nt,tt,at,ht,Z,K,lt,bt,F,$,it,ot,gt,_t;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",yt,!1),z===null){let O="webgl2";if(z=ei(O,C),z===null)throw ei(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(C){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ft("WebGLRenderer: "+C.message),C}function Bt(){Fe=new Mb(z),Fe.init(),ot=new iw(z,Fe),Oe=new ub(z,Fe,t,ot),ut=new ew(z,Fe),Oe.reversedDepthBuffer&&h&&ut.buffers.depth.setReversed(!0),I=z.createFramebuffer(),D=z.createFramebuffer(),U=z.createFramebuffer(),Ke=new wb(z),Ot=new V1,Xt=new nw(z,Fe,ut,Ot,Oe,ot,Ke),N=new vb(b),E=new bv(z),gt=new lb(z,E),V=new Sb(z,E,Ke,gt),nt=new Ab(z,V,E,gt,Ke),F=new Tb(z,Oe,Xt),K=new hb(Ot),tt=new k1(b,N,Fe,Oe,gt,K),at=new aw(b,Ot),ht=new G1,Z=new Z1(Fe),bt=new ab(b,N,ut,nt,p,l),lt=new tw(b,nt,Oe),_t=new lw(z,Ke,Oe,ut),$=new cb(z,Fe,Ke),it=new bb(z,Fe,Ke),Ke.programs=tt.programs,b.capabilities=Oe,b.extensions=Fe,b.properties=Ot,b.renderLists=ht,b.shadowMap=lt,b.state=ut,b.info=Ke}_!==Fn&&(A=new Cb(_,e.width,e.height,a,s,r));let st=new Xd(b,z);this.xr=st,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=Fe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Fe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(C){C===void 0||C===xt||(xt=C,this.setSize(St,Lt,!1))},this.getSize=function(C){return C.set(St,Lt)},this.setSize=function(C,O,X=!0){if(st.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=C,Lt=O,e.width=Math.floor(C*xt),e.height=Math.floor(O*xt),X===!0&&(e.style.width=C+"px",e.style.height=O+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(St*xt,Lt*xt).floor()},this.setDrawingBufferSize=function(C,O,X){St=C,Lt=O,xt=X,e.width=Math.floor(C*X),e.height=Math.floor(O*X),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,O)},this.setEffects=function(C){if(_===Fn){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let O=0;O<C.length;O++)if(C[O].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(mt)},this.getViewport=function(C){return C.copy(Ut)},this.setViewport=function(C,O,X,H){C.isVector4?Ut.set(C.x,C.y,C.z,C.w):Ut.set(C,O,X,H),ut.viewport(mt.copy(Ut).multiplyScalar(ti()).round())},this.getScissor=function(C){return C.copy(ue)},this.setScissor=function(C,O,X,H){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,O,X,H),ut.scissor(Mt.copy(ue).multiplyScalar(ti()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(C){ut.setScissorTest(De=C)},this.setOpaqueSort=function(C){Wt=C},this.setTransparentSort=function(C){ze=C},this.getClearColor=function(C){return C.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,X=!0){let H=0;if(C){let G=!1;if(q!==null){let ft=q.texture.format;G=m.has(ft)}if(G){let ft=q.texture.type,wt=g.has(ft),dt=bt.getClearColor(),vt=bt.getClearAlpha(),Pt=dt.r,zt=dt.g,se=dt.b;wt?(y[0]=Pt,y[1]=zt,y[2]=se,y[3]=vt,z.clearBufferuiv(z.COLOR,0,y)):(S[0]=Pt,S[1]=zt,S[2]=se,S[3]=vt,z.clearBufferiv(z.COLOR,0,S))}else H|=z.COLOR_BUFFER_BIT}O&&(H|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),R=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),A!==null&&A.dispose(),bt.dispose(),ht.dispose(),Z.dispose(),Xt.dispose(),Ot.dispose(),N.dispose(),nt.dispose(),V.dispose(),gt.dispose(),_t.dispose(),tt.dispose(),st.dispose(),st.removeEventListener("sessionstart",Zp),st.removeEventListener("sessionend",Jp),Xs.stop()};function Yt(C){C.preventDefault(),aa("WebGLRenderer: Context Lost."),P=!0}function Ct(){aa("WebGLRenderer: Context Restored."),P=!1;let C=Ke.autoReset,O=lt.enabled,X=lt.autoUpdate,H=lt.needsUpdate,G=lt.type;Bt(),Ke.autoReset=C,lt.enabled=O,lt.autoUpdate=X,lt.needsUpdate=H,lt.type=G}function yt(C){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Kt(C){let O=C.target;O.removeEventListener("dispose",Kt),Ye(O)}function Ye(C){ci(C),Ot.remove(C)}function ci(C){let O=Ot.get(C).programs;O!==void 0&&(O.forEach(function(X){tt.releaseProgram(X)}),(C.isShaderMaterial||C.isNodeMaterial)&&tt.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,X,H,G,ft){O===null&&(O=Vn);let wt=G.isMesh&&G.matrixWorld.determinantAffine()<0,dt=z_(C,O,X,H,G);ut.setMaterial(H,wt);let vt=X.index,Pt=1;if(H.wireframe===!0){if(vt=V.getWireframeAttribute(X),vt===void 0)return;Pt=2}let zt=X.drawRange,se=X.attributes.position,Et=zt.start*Pt,Qt=(zt.start+zt.count)*Pt;ft!==null&&(Et=Math.max(Et,ft.start*Pt),Qt=Math.min(Qt,(ft.start+ft.count)*Pt)),vt!==null?(Et=Math.max(Et,0),Qt=Math.min(Qt,vt.count)):se!=null&&(Et=Math.max(Et,0),Qt=Math.min(Qt,se.count));let Ve=Qt-Et;if(Ve<0||Ve===1/0)return;gt.setup(G,H,dt,X,vt);let Ce,we=$;if(vt!==null&&(Ce=E.get(vt),we=it,we.setIndex(Ce)),G.isMesh)H.wireframe===!0?(ut.setLineWidth(H.wireframeLinewidth*ti()),we.setMode(z.LINES)):we.setMode(z.TRIANGLES);else if(G.isLine){let pn=H.linewidth;pn===void 0&&(pn=1),ut.setLineWidth(pn*ti()),G.isLineSegments?we.setMode(z.LINES):G.isLineLoop?we.setMode(z.LINE_LOOP):we.setMode(z.LINE_STRIP)}else G.isPoints?we.setMode(z.POINTS):G.isSprite&&we.setMode(z.TRIANGLES);if(G.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))we.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let pn=G._multiDrawStarts,Tt=G._multiDrawCounts,bn=G._multiDrawCount,fe=vt?E.get(vt).bytesPerElement:1,qs=Ot.get(H).currentProgram.getUniforms();for(let mn=0;mn<bn;mn++)qs.setValue(z,"_gl_DrawID",mn),we.render(pn[mn]/fe,Tt[mn])}else if(G.isInstancedMesh)we.renderInstances(Et,Ve,G.count);else if(X.isInstancedBufferGeometry){let pn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Tt=Math.min(X.instanceCount,pn);we.renderInstances(Et,Ve,Tt)}else we.render(Et,Ve)};function $p(C,O,X,H){R!==null&&C.isNodeMaterial&&R.setObject(H,C),ke===!0&&K.setState(C,X,!1),C.transparent===!0&&C.side===We&&C.forceSinglePass===!1?(C.side=ln,C.needsUpdate=!0,Vo(C,O,H),C.side=xi,C.needsUpdate=!0,Vo(C,O,H),C.side=We):Vo(C,O,H)}this.compile=function(C,O,X=null){X===null&&(X=C),R!==null&&R.renderStart(C,O,X),T=Z.get(X),T.init(O),M.push(T),X.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),C!==X&&C.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),R!==null&&R.updateLights(T.state.lightsArray),jn=this.localClippingEnabled,ke=K.init(this.clippingPlanes,jn),ke===!0&&K.setGlobalState(this.clippingPlanes,O),R!==null&&lt.render(T.state.shadowsArray,X,O);let H=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ft=G.material;if(ft)if(Array.isArray(ft))for(let wt=0;wt<ft.length;wt++){let dt=ft[wt];$p(dt,X,O,G),H.add(dt)}else $p(ft,X,O,G),H.add(ft)}),T=M.pop(),R!==null&&R.renderEnd(),H},this.compileAsync=function(C,O,X=null){let H=this.compile(C,O,X);return new Promise(G=>{function ft(){if(H.forEach(function(wt){let vt=Ot.get(wt).currentProgram;(vt===void 0||vt.isReady())&&H.delete(wt)}),H.size===0){G(C);return}setTimeout(ft,10)}Fe.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Qh=null;function O_(C){Qh&&Qh(C)}function Zp(){Xs.stop()}function Jp(){Xs.start()}let Xs=new v0;Xs.setAnimationLoop(O_),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(C){Qh=C,st.setAnimationLoop(C),C===null?Xs.stop():Xs.start()},st.addEventListener("sessionstart",Zp),st.addEventListener("sessionend",Jp),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;R!==null&&R.renderStart(C,O);let X=st.enabled===!0&&st.isPresenting===!0,H=A!==null&&(q===null||X)&&A.begin(b,q);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(O),O=st.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,O,q),T=Z.get(C,M.length),T.init(O),T.state.textureUnits=Xt.getTextureUnits(),M.push(T),Ue.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?rn.setFromArrayCamera(O):ie.setFromProjectionMatrix(Ue,ii,O.reversedDepth),jn=this.localClippingEnabled,ke=K.init(this.clippingPlanes,jn),w=ht.get(C,x.length),w.init(),x.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let wt=b.xr.getDepthSensingMesh();wt!==null&&tf(wt,O,-1/0,b.sortObjects)}tf(C,O,0,b.sortObjects),w.finish(),R!==null&&R.updateLights(T.state.lightsArray),b.sortObjects===!0&&w.sort(Wt,ze),Qn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Qn&&bt.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),ke===!0&&K.beginShadows();let G=T.state.shadowsArray;if(lt.render(G,C,O),ke===!0&&K.endShadows(),(H&&A.hasRenderPass())===!1){let wt=w.opaque,dt=w.transmissive;if(T.setupLights(),O.isArrayCamera){let vt=O.cameras;if(dt.length>0)for(let Pt=0,zt=vt.length;Pt<zt;Pt++){let se=vt[Pt];jp(wt,dt,C,se)}Qn&&bt.render(C);for(let Pt=0,zt=vt.length;Pt<zt;Pt++){let se=vt[Pt];Kp(w,C,se,se.viewport)}}else dt.length>0&&jp(wt,dt,C,O),Qn&&bt.render(C),Kp(w,C,O)}q!==null&&k===0&&(Xt.updateMultisampleRenderTarget(q),Xt.updateRenderTargetMipmap(q)),H&&A.end(b),C.isScene===!0&&C.onAfterRender(b,C,O),gt.resetDefaultState(),W=-1,J=null,M.pop(),M.length>0?(T=M[M.length-1],Xt.setTextureUnits(T.state.textureUnits),ke===!0&&K.setGlobalState(b.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,R!==null&&R.renderEnd()};function tf(C,O,X,H){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){let wt=O.isArrayCamera?rn:ie;if(!C.frustumCulled||C.intersectsFrustum(wt)){H&&on.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ue);let dt=nt.update(C),vt=C.material;vt.visible&&w.push(C,dt,vt,X,on.z,null,O)}}else if(C.isMesh||C.isLine||C.isPoints){let wt=O.isArrayCamera?rn:ie;if(!C.frustumCulled||C.intersectsFrustum(wt)){let dt=nt.update(C),vt=C.material;if(H&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),on.copy(C.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),on.copy(dt.boundingSphere.center)),on.applyMatrix4(C.matrixWorld).applyMatrix4(Ue)),Array.isArray(vt)){let Pt=dt.groups;for(let zt=0,se=Pt.length;zt<se;zt++){let Et=Pt[zt],Qt=vt[Et.materialIndex];Qt&&Qt.visible&&w.push(C,dt,Qt,X,on.z,Et,O)}}else vt.visible&&w.push(C,dt,vt,X,on.z,null,O)}}}let ft=C.children;for(let wt=0,dt=ft.length;wt<dt;wt++)tf(ft[wt],O,X,H)}function Kp(C,O,X,H){let{opaque:G,transmissive:ft,transparent:wt}=C;T.setupLightsView(X),ke===!0&&K.setGlobalState(b.clippingPlanes,X),H&&ut.viewport(mt.copy(H)),G.length>0&&Cl(G,O,X),ft.length>0&&Cl(ft,O,X),wt.length>0&&Cl(wt,O,X),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function jp(C,O,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let Et=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new Je(1,1,{generateMipmaps:!0,type:Et?$n:Fn,minFilter:ar,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let ft=T.state.transmissionRenderTarget[H.id],wt=H.viewport||mt;ft.setSize(wt.z*b.transmissionResolutionScale,wt.w*b.transmissionResolutionScale);let dt=b.getRenderTarget(),vt=b.getActiveCubeFace(),Pt=b.getActiveMipmapLevel();b.setRenderTarget(ft),b.getClearColor(j),ct=b.getClearAlpha(),ct<1&&b.setClearColor(16777215,.5),b.clear(),Qn&&bt.render(X);let zt=b.toneMapping;b.toneMapping=Oi;let se=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),ke===!0&&K.setGlobalState(b.clippingPlanes,H),Cl(C,X,H),Xt.updateMultisampleRenderTarget(ft),Xt.updateRenderTargetMipmap(ft),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Qt=0,Ve=O.length;Qt<Ve;Qt++){let Ce=O[Qt],{object:we,geometry:pn,material:Tt,group:bn}=Ce;if(Tt.side===We&&we.layers.test(H.layers)){let fe=Tt.side;Tt.side=ln,Tt.needsUpdate=!0,Qp(we,X,H,pn,Tt,bn),Tt.side=fe,Tt.needsUpdate=!0,Et=!0}}Et===!0&&(Xt.updateMultisampleRenderTarget(ft),Xt.updateRenderTargetMipmap(ft))}b.setRenderTarget(dt,vt,Pt),b.setClearColor(j,ct),se!==void 0&&(H.viewport=se),b.toneMapping=zt}function Cl(C,O,X){let H=O.isScene===!0?O.overrideMaterial:null;for(let G=0,ft=C.length;G<ft;G++){let wt=C[G],{object:dt,geometry:vt,group:Pt}=wt,zt=wt.material;zt.allowOverride===!0&&H!==null&&(zt=H),dt.layers.test(X.layers)&&Qp(dt,O,X,vt,zt,Pt)}}function Qp(C,O,X,H,G,ft){R!==null&&G.isNodeMaterial&&R.setObject(C,G),C.onBeforeRender(b,O,X,H,G,ft),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(b,O,X,H,C,ft),G.transparent===!0&&G.side===We&&G.forceSinglePass===!1?(G.side=ln,G.needsUpdate=!0,b.renderBufferDirect(X,O,H,G,C,ft),G.side=xi,G.needsUpdate=!0,b.renderBufferDirect(X,O,H,G,C,ft),G.side=We):b.renderBufferDirect(X,O,H,G,C,ft),C.onAfterRender(b,O,X,H,G,ft)}function tm(C){let O=0;for(let X of C)X.texture!==null&&O++;return O}function Vo(C,O,X){O.isScene!==!0&&(O=Vn);let H=Ot.get(C),G=T.state.lights,ft=T.state.shadowsArray,wt=G.state.version,dt=tt.getParameters(C,G.state,ft,O,X,T.state.lightProbeGridArray),vt=tt.getProgramCacheKey(dt),Pt=H.programs;H.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let zt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;H.envMap=N.get(C.envMap||H.environment,zt),H.envMapRotation=H.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Pt===void 0&&(C.addEventListener("dispose",Kt),Pt=new Map,H.programs=Pt,H.programVariants=new Map);let se=Pt.get(vt);if(se!==void 0){if(H.currentProgram===se&&H.lightsStateVersion===wt)return nm(C,dt),se}else dt.uniforms=tt.getUniforms(C),R!==null&&C.isNodeMaterial&&R.build(C,X,dt),C.onBeforeCompile(dt,b),se=tt.acquireProgram(dt,vt),Pt.set(vt,se),H.uniforms=dt.uniforms;let Et=H.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Et.clippingPlanes=K.uniform),nm(C,dt),H.needsLights=V_(C),H.lightsStateVersion=wt,H.needsLights&&(Et.ambientLightColor.value=G.state.ambient,Et.sunLights.value=G.state.sun,Et.sunLightShadows.value=G.state.sunShadow,Et.directionalLights.value=G.state.directional,Et.directionalLightShadows.value=G.state.directionalShadow,Et.spotLights.value=G.state.spot,Et.spotLightShadows.value=G.state.spotShadow,Et.rectAreaLights.value=G.state.rectArea,Et.ltc_1.value=G.state.rectAreaLTC1,Et.ltc_2.value=G.state.rectAreaLTC2,Et.pointLights.value=G.state.point,Et.pointLightShadows.value=G.state.pointShadow,Et.hemisphereLights.value=G.state.hemi,Et.sunShadowMatrix.value=G.state.sunShadowMatrix,Et.sunShadowCascade.value=G.state.sunShadowCascade,Et.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Et.spotLightMatrix.value=G.state.spotLightMatrix,Et.spotLightMap.value=G.state.spotLightMap,Et.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=tm(T.state.lightProbeGridArray),H.currentProgram=se,H.uniformsList=null,se}function B_(C,O,X,H,G){let ft=Ot.get(C),wt=ft.currentProgram.id+","+H+","+G,dt=ft.programVariants.get(wt);return dt===void 0?(dt=Vo(C,O,X),ft.programVariants.set(wt,dt)):(ft.currentProgram=dt,ft.uniformsList=null,ft.outputColorSpace=H,ft.toneMapping=G),dt}function em(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=co.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function nm(C,O){let X=Ot.get(C);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function z_(C,O,X,H,G){O.isScene!==!0&&(O=Vn),Xt.resetTextureUnits();let ft=O.fog,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,dt=q===null?b.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ee.workingColorSpace,vt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Pt=N.get(H.envMap||wt,vt),zt=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,se=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Et=!!X.morphAttributes.position,Qt=!!X.morphAttributes.normal,Ve=!!X.morphAttributes.color,Ce=Oi;H.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ce=b.toneMapping);let we=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,pn=we!==void 0?we.length:0,Tt=Ot.get(H),bn=T.state.lights;if(ke===!0&&(jn===!0||C!==J)){let Ie=C===J&&H.id===W;K.setState(H,C,Ie)}let fe=!1,qs=!1;H.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==bn.state.version||G.isBatchedMesh&&Tt.batching===!1||!G.isBatchedMesh&&Tt.batching===!0||G.isBatchedMesh&&Tt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Tt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Tt.instancing===!1||!G.isInstancedMesh&&Tt.instancing===!0||G.isSkinnedMesh&&Tt.skinning===!1||!G.isSkinnedMesh&&Tt.skinning===!0||G.isInstancedMesh&&Tt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Tt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Tt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Tt.instancingMorph===!1&&G.morphTexture!==null||Tt.envMap!==Pt||H.fog===!0&&Tt.fog!==ft||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==K.numPlanes||Tt.numIntersection!==K.numIntersection)||Tt.vertexAlphas!==zt||Tt.vertexTangents!==se||Tt.morphTargets!==Et||Tt.morphNormals!==Qt||Tt.morphColors!==Ve||Tt.morphTargetsCount!==pn||Tt.numLightProbeGrids!==tm(T.state.lightProbeGridArray)?fe=!0:(Tt.outputColorSpace!==dt||Tt.toneMapping!==Ce)&&(qs=!0):(fe=!0,Tt.__version=H.version);let mn=Tt.currentProgram;(fe===!0||qs===!0)&&(mn=qs===!0?B_(H,O,G,dt,Ce):Vo(H,O,G),R&&H.isNodeMaterial&&R.onUpdateProgram(H,mn,Tt));let Rl=!1,gs=!1,Ys=!1,he=mn.getUniforms(),nn=Tt.uniforms;if(ut.useProgram(mn.program)&&(Rl=!0,gs=!0,Ys=!0),H.id!==W&&(W=H.id,gs=!0),Rl||J!==C){ut.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),he.setValue(z,"projectionMatrix",C.projectionMatrix),he.setValue(z,"viewMatrix",C.matrixWorldInverse);let je=he.map.cameraPosition;je!==void 0&&je.setValue(z,li.setFromMatrixPosition(C.matrixWorld)),Oe.logarithmicDepthBuffer&&he.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&he.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),J!==C&&(J=C,gs=!0,Ys=!0)}if(Tt.needsLights&&(bn.state.sunShadowMap.length>0&&he.setValue(z,"sunShadowMap",bn.state.sunShadowMap,Xt),bn.state.directionalShadowMap.length>0&&he.setValue(z,"directionalShadowMap",bn.state.directionalShadowMap,Xt),bn.state.spotShadowMap.length>0&&he.setValue(z,"spotShadowMap",bn.state.spotShadowMap,Xt),bn.state.pointShadowMap.length>0&&he.setValue(z,"pointShadowMap",bn.state.pointShadowMap,Xt)),G.isSkinnedMesh){he.setOptional(z,G,"bindMatrix"),he.setOptional(z,G,"bindMatrixInverse");let Ie=G.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),he.setValue(z,"boneTexture",Ie.boneTexture,Xt))}G.isBatchedMesh&&(he.setOptional(z,G,"batchingTexture"),he.setValue(z,"batchingTexture",G._matricesTexture,Xt),he.setOptional(z,G,"batchingIdTexture"),he.setValue(z,"batchingIdTexture",G._indirectTexture,Xt),he.setOptional(z,G,"batchingColorTexture"),G._colorsTexture!==null&&he.setValue(z,"batchingColorTexture",G._colorsTexture,Xt));let ui=X.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&F.update(G,X,mn),(gs||Tt.receiveShadow!==G.receiveShadow)&&(Tt.receiveShadow=G.receiveShadow,he.setValue(z,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(nn.envMapIntensity.value=O.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=uw()),gs){if(he.setValue(z,"toneMappingExposure",b.toneMappingExposure),Tt.needsLights&&k_(nn,Ys),ft&&H.fog===!0&&at.refreshFogUniforms(nn,ft),at.refreshMaterialUniforms(nn,H,xt,Lt,T.state.transmissionRenderTarget[C.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let Ie=v,je=0;for(let wi of T.state.lightProbeGridArray)wi.texture!==null&&(Ie.textures[je]=wi.texture,Ie.min[je]=wi.boundingBox.min,Ie.max[je]=wi.boundingBox.max,Ie.resolution[je]=wi.resolution,Ie.intensity[je]=wi.intensity,je++);for(let wi in Ie)Ie[wi].length=je;nn.probesSH.value=Ie.textures,nn.probesMin.value=Ie.min,nn.probesMax.value=Ie.max,nn.probesResolution.value=Ie.resolution,nn.probesIntensity.value=Ie.intensity}co.upload(z,em(Tt),nn,Xt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(co.upload(z,em(Tt),nn,Xt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&he.setValue(z,"center",G.center),he.setValue(z,"modelViewMatrix",G.modelViewMatrix),he.setValue(z,"normalMatrix",G.normalMatrix),he.setValue(z,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let Ie=H.uniformsGroups;for(let je=0,wi=Ie.length;je<wi;je++){let sm=Ie[je];_t.update(sm,mn),_t.bind(sm,mn)}}return mn}function k_(C,O){C.ambientLightColor.needsUpdate=O,C.sunLights.needsUpdate=O,C.sunLightShadows.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function V_(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(C,O,X){let H=Ot.get(C);H.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ot.get(C.texture).__webglTexture=O,Ot.get(C.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){let X=Ot.get(C);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,X=0){q=C,B=O,k=X;let H=null,G=!1,ft=!1;if(C){let dt=Ot.get(C);if(dt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(z.FRAMEBUFFER,dt.__webglFramebuffer),mt.copy(C.viewport),Mt.copy(C.scissor),Jt=C.scissorTest,ut.viewport(mt),ut.scissor(Mt),ut.setScissorTest(Jt),W=-1;return}else if(dt.__webglFramebuffer===void 0)Xt.setupRenderTarget(C);else if(dt.__hasExternalTextures)Xt.rebindTextures(C,Ot.get(C.texture).__webglTexture,Ot.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let zt=C.depthTexture;if(dt.__boundDepthTexture!==zt){if(zt!==null&&Ot.has(zt)&&(C.width!==zt.image.width||C.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(C)}}let vt=C.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(ft=!0);let Pt=Ot.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Pt[O])?H=Pt[O][X]:H=Pt[O],G=!0):C.samples>0&&Xt.useMultisampledRTT(C)===!1?H=Ot.get(C).__webglMultisampledFramebuffer:Array.isArray(Pt)?H=Pt[X]:H=Pt,mt.copy(C.viewport),Mt.copy(C.scissor),Jt=C.scissorTest}else mt.copy(Ut).multiplyScalar(xt).round(),Mt.copy(ue).multiplyScalar(xt).round(),Jt=De;if(X!==0&&(H=I),ut.bindFramebuffer(z.FRAMEBUFFER,H)&&ut.drawBuffers(C,H),ut.viewport(mt),ut.scissor(Mt),ut.setScissorTest(Jt),G){let dt=Ot.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,dt.__webglTexture,X)}else if(ft){let dt=O;for(let vt=0;vt<C.textures.length;vt++){let Pt=Ot.get(C.textures[vt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+vt,Pt.__webglTexture,X,dt)}}else if(C!==null&&X!==0){let dt=Ot.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,dt.__webglTexture,X)}W=-1};function im(C){let O=Ot.get(C);return(O.__readFormat!==C.format||O.__readType!==C.type)&&(O.__readFormat=C.format,O.__readType=C.type,O.__formatReadable=Oe.textureFormatReadable(C.format),O.__typeReadable=Oe.textureTypeReadable(C.type)),O}this.readRenderTargetPixels=function(C,O,X,H,G,ft,wt,dt=0){if(!(C&&C.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(vt=vt[wt]),Array.isArray(vt)&&(vt=vt[0]),vt){let Pt=ut.getBoundFramebuffer(z.READ_FRAMEBUFFER);ut.bindFramebuffer(z.READ_FRAMEBUFFER,vt);try{let zt=C.textures[dt],se=zt.format,Et=zt.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+dt);let Qt=im(zt);if(Qt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-H&&X>=0&&X<=C.height-G&&z.readPixels(O,X,H,G,ot.convert(se),ot.convert(Et),ft)}finally{ut.bindFramebuffer(z.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(C,O,X,H,G,ft,wt,dt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(vt=vt[wt]),Array.isArray(vt)&&(vt=vt[0]),vt)if(O>=0&&O<=C.width-H&&X>=0&&X<=C.height-G){let Pt=ut.getBoundFramebuffer(z.READ_FRAMEBUFFER);ut.bindFramebuffer(z.READ_FRAMEBUFFER,vt);let zt=C.textures[dt],se=zt.format,Et=zt.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+dt);let Qt=im(zt);if(Qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ve),z.bufferData(z.PIXEL_PACK_BUFFER,ft.byteLength,z.STREAM_READ),z.readPixels(O,X,H,G,ot.convert(se),ot.convert(Et),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(z.READ_FRAMEBUFFER,Pt);let Ce=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Gg(z,Ce,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ve),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ft),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ve),z.deleteSync(Ce),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,X=0){let H=Math.pow(2,-X),G=Math.floor(C.image.width*H),ft=Math.floor(C.image.height*H),wt=O!==null?O.x:0,dt=O!==null?O.y:0;Xt.setTexture2D(C,0),ut.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,X,0,0,wt,dt,G,ft),ut.unbindTexture()},this.copyTextureToTexture=function(C,O,X=null,H=null,G=0,ft=0){let wt,dt,vt,Pt,zt,se,Et,Qt,Ve,Ce=C.isCompressedTexture?C.mipmaps[ft]:C.image;if(X!==null)wt=X.max.x-X.min.x,dt=X.max.y-X.min.y,vt=X.isBox3?X.max.z-X.min.z:1,Pt=X.min.x,zt=X.min.y,se=X.isBox3?X.min.z:0;else{let he=Math.pow(2,-G);wt=Math.floor(C.width*he),dt=Math.floor(C.height*he),C.isDataArrayTexture?vt=Ce.depth:C.isData3DTexture?vt=Math.floor(Ce.depth*he):vt=1,Pt=0,zt=0,se=0}H!==null?(Et=H.x,Qt=H.y,Ve=H.z):(Et=0,Qt=0,Ve=0);let we=ot.convert(O.format),pn=ot.convert(O.type),Tt;O.isData3DTexture?(Xt.setTexture3D(O,0),Tt=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Xt.setTexture2DArray(O,0),Tt=z.TEXTURE_2D_ARRAY):(Xt.setTexture2D(O,0),Tt=z.TEXTURE_2D),ut.activeTexture(z.TEXTURE0),ut.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),ut.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ut.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let bn=ut.getParameter(z.UNPACK_ROW_LENGTH),fe=ut.getParameter(z.UNPACK_IMAGE_HEIGHT),qs=ut.getParameter(z.UNPACK_SKIP_PIXELS),mn=ut.getParameter(z.UNPACK_SKIP_ROWS),Rl=ut.getParameter(z.UNPACK_SKIP_IMAGES);ut.pixelStorei(z.UNPACK_ROW_LENGTH,Ce.width),ut.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ce.height),ut.pixelStorei(z.UNPACK_SKIP_PIXELS,Pt),ut.pixelStorei(z.UNPACK_SKIP_ROWS,zt),ut.pixelStorei(z.UNPACK_SKIP_IMAGES,se);let gs=C.isDataArrayTexture||C.isData3DTexture,Ys=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){let he=Ot.get(C),nn=Ot.get(O),ui=Ot.get(he.__renderTarget),Ie=Ot.get(nn.__renderTarget);ut.bindFramebuffer(z.READ_FRAMEBUFFER,ui.__webglFramebuffer),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let je=0;je<vt;je++)gs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ot.get(C).__webglTexture,G,se+je),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ot.get(O).__webglTexture,ft,Ve+je)),z.blitFramebuffer(Pt,zt,Pt+wt,zt+dt,Et,Qt,Et+wt,Qt+dt,z.DEPTH_BUFFER_BIT,z.NEAREST);ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(G!==0||C.isRenderTargetTexture||Ot.has(C)){let he=Ot.get(C),nn=Ot.get(O);ut.bindFramebuffer(z.READ_FRAMEBUFFER,D),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let ui=0;ui<vt;ui++)gs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,he.__webglTexture,G,se+ui):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,he.__webglTexture,G),Ys?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nn.__webglTexture,ft,Ve+ui):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,nn.__webglTexture,ft),G!==0?z.blitFramebuffer(Pt,zt,Pt+wt,zt+dt,Et,Qt,Et+wt,Qt+dt,z.COLOR_BUFFER_BIT,z.NEAREST):Ys?z.copyTexSubImage3D(Tt,ft,Et,Qt,Ve+ui,Pt,zt,wt,dt):z.copyTexSubImage2D(Tt,ft,Et,Qt,Pt,zt,wt,dt);ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ys?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(Tt,ft,Et,Qt,Ve,wt,dt,vt,we,pn,Ce.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Tt,ft,Et,Qt,Ve,Ce.width,Ce.height,vt,we,Ce.data):z.texSubImage3D(Tt,ft,Et,Qt,Ve,wt,dt,vt,we,pn,Ce):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ft,Et,Qt,wt,dt,we,pn,Ce.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ft,Et,Qt,Ce.width,Ce.height,we,Ce.data):z.texSubImage2D(z.TEXTURE_2D,ft,Et,Qt,wt,dt,we,pn,Ce);ut.pixelStorei(z.UNPACK_ROW_LENGTH,bn),ut.pixelStorei(z.UNPACK_IMAGE_HEIGHT,fe),ut.pixelStorei(z.UNPACK_SKIP_PIXELS,qs),ut.pixelStorei(z.UNPACK_SKIP_ROWS,mn),ut.pixelStorei(z.UNPACK_SKIP_IMAGES,Rl),ft===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Tt),ut.unbindTexture()},this.initRenderTarget=function(C){Ot.get(C).__webglFramebuffer===void 0&&Xt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Xt.setTextureCube(C,0):C.isData3DTexture?Xt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Xt.setTexture2DArray(C,0):Xt.setTexture2D(C,0),ut.unbindTexture()},this.resetState=function(){B=0,k=0,q=null,ut.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var L0=new oe,$u=new L,po=class extends Oa{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Vt(t,3)),this.setAttribute("uv",new Vt(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new Es(e,6,1);this.setAttribute("instanceStart",new Xn(s,3,0)),this.setAttribute("instanceEnd",new Xn(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new Es(e,6,1);this.setAttribute("instanceColorStart",new Xn(s,3,0)),this.setAttribute("instanceColorEnd",new Xn(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Ia(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oe);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),L0.setFromBufferAttribute(e),this.boundingBox.union(L0))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ze),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$u.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($u)),$u.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($u));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};pt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new rt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Pn.line={uniforms:Ka.merge([pt.common,pt.fog,pt.line]),vertexShader:`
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
		`};var mo=class extends sn{constructor(t){super({type:"LineMaterial",uniforms:Ka.clone(Pn.line.uniforms),vertexShader:Pn.line.vertexShader,fragmentShader:Pn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var qd=new ae,N0=new L,D0=new L,cn=new ae,un=new ae,ki=new ae,Yd=new L,$d=new Rt,hn=new an,U0=new L,Zu=new oe,Ju=new Ze,Vi=new ae,Hi,ur;function F0(i,t,e){return Vi.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),Vi.multiplyScalar(1/Vi.w),Vi.x=ur/e.width,Vi.y=ur/e.height,Vi.applyMatrix4(i.projectionMatrixInverse),Vi.multiplyScalar(1/Vi.w),Math.abs(Math.max(Vi.x,Vi.y))}function hw(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,l=o;a<l;a++){hn.start.fromBufferAttribute(s,a),hn.end.fromBufferAttribute(r,a),hn.applyMatrix4(e);let c=new L,u=new L;Hi.distanceSqToSegment(hn.start,hn.end,u,c),u.distanceTo(c)<ur*.5&&t.push({point:u,pointOnLine:c,distance:Hi.origin.distanceTo(u),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function fw(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,u=Math.min(a.instanceCount,l.count),f=-t.near;Hi.at(1,ki),ki.w=1,ki.applyMatrix4(t.matrixWorldInverse),ki.applyMatrix4(n),ki.multiplyScalar(1/ki.w),ki.x*=r.x/2,ki.y*=r.y/2,ki.z=0,Yd.copy(ki),$d.multiplyMatrices(t.matrixWorldInverse,o);for(let h=0,d=u;h<d;h++){if(cn.fromBufferAttribute(l,h),un.fromBufferAttribute(c,h),cn.w=1,un.w=1,cn.applyMatrix4($d),un.applyMatrix4($d),cn.z>f&&un.z>f)continue;if(cn.z>f){let S=cn.z-un.z,v=(cn.z-f)/S;cn.lerp(un,v)}else if(un.z>f){let S=un.z-cn.z,v=(un.z-f)/S;un.lerp(cn,v)}cn.applyMatrix4(n),un.applyMatrix4(n),cn.multiplyScalar(1/cn.w),un.multiplyScalar(1/un.w),cn.x*=r.x/2,cn.y*=r.y/2,un.x*=r.x/2,un.y*=r.y/2,hn.start.copy(cn),hn.start.z=0,hn.end.copy(un),hn.end.z=0;let _=hn.closestPointToPointParameter(Yd,!0);hn.at(_,U0);let m=Ja.lerp(cn.z,un.z,_),g=m>=-1&&m<=1,y=Yd.distanceTo(U0)<ur*.5;if(g&&y){hn.start.fromBufferAttribute(l,h),hn.end.fromBufferAttribute(c,h),hn.start.applyMatrix4(o),hn.end.applyMatrix4(o);let S=new L,v=new L;Hi.distanceSqToSegment(hn.start,hn.end,v,S),e.push({point:v,pointOnLine:S,distance:Hi.origin.distanceTo(v),object:i,face:null,faceIndex:h,uv:null,uv1:null})}}}var Ku=class extends re{constructor(t=new po,e=new mo({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)N0.fromBufferAttribute(e,o),D0.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+N0.distanceTo(D0);let r=t.attributes.instanceDistanceStart;if(r!==void 0&&r.count===e.count)r.data.array=s,r.data.needsUpdate=!0;else{let o=new Es(s,2,1);t.setAttribute("instanceDistanceStart",new Xn(o,1,0)),t.setAttribute("instanceDistanceEnd",new Xn(o,1,1))}return this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Hi=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;ur=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Ju.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=ur*.5;else{let f=Math.max(s.near,Ju.distanceToPoint(Hi.origin));c=F0(s,f,l.resolution)}if(Ju.radius+=c,Hi.intersectsSphere(Ju)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Zu.copy(a.boundingBox).applyMatrix4(o);let u;if(n)u=ur*.5;else{let f=Math.max(s.near,Zu.distanceToPoint(Hi.origin));u=F0(s,f,l.resolution)}Zu.expandByScalar(u),Hi.intersectsBox(Zu)!==!1&&(n?hw(this,e):fw(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(qd),this.material.uniforms.resolution.value.set(qd.z,qd.w))}};var dw=new ns(-1,1,1,-1,0,1),Zd=class extends ye{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}},pw=new Zd,ju=class{constructor(t){this._mesh=new re(pw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,dw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var go=Math.pow(2,-24),el=Symbol("SKIP_GENERATION"),Qu={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[el]:!1};function Te(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function nl(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function Jd(i,t,e){for(let n=0;n<3;n++){let s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function th(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}function le(i,t){return t[i+15]===65535}function xe(i,t){return t[i+6]}function ve(i,t){return t[i+14]}function de(i){return i+8}function pe(i,t){let e=t[i+6];return i+e*8}function xo(i,t){return t[i+7]}function eh(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0,f=1/0,h=1/0,d=1/0,p=-1/0,_=-1/0,m=-1/0,g=i.offset||0;for(let y=(t-g)*6,S=(t+e-g)*6;y<S;y+=6){let v=i[y+0],w=i[y+1],T=v-w,x=v+w;T<r&&(r=T),x>l&&(l=x),v<f&&(f=v),v>p&&(p=v);let M=i[y+2],A=i[y+3],b=M-A,P=M+A;b<o&&(o=b),P>c&&(c=P),M<h&&(h=M),M>_&&(_=M);let R=i[y+4],I=i[y+5],D=R-I,U=R+I;D<a&&(a=D),U>u&&(u=U),R<d&&(d=R),R>m&&(m=R)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=u,s[0]=f,s[1]=h,s[2]=d,s[3]=p,s[4]=_,s[5]=m}var Wi=8,jd=8,Kd=new Int32Array(Wi),Gi=new Float32Array(Wi*6),_o=new Float32Array(Wi*6),_i=new Float32Array(6),nh=new Float32Array(6),Ps=new Int32Array(jd),B0=new Float32Array(jd*6);function xw(i,t,e,n){for(let s=0;s<3;s++){let r=t[i+2*s],o=t[i+2*s+1],a=r-o,l=r+o;a<e[n+s]&&(e[n+s]=a),l>e[n+s+3]&&(e[n+s+3]=l)}}function z0(i,t){let e=i[t+3]-i[t],n=i[t+4]-i[t+1],s=i[t+5]-i[t+2];return 2*(e*n+n*s+s*e)}function k0(i,t,e,n,s,r){let o=-1,a=0;if(r===0)o=nl(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===1)o=nl(i),o!==-1&&(a=_w(e,n,s,o));else if(r===2){let l=th(i),c=1.25*s,u=e.offset||0,f=(n-u)*6,h=(n+s-u)*6;for(let d=0;d<3;d++){let p=t[d],g=(t[d+3]-p)/Wi;if(s<jd){for(let y=0;y<s;y++){let S=f+y*6,v=e[S+2*d],w=y;for(;w>0&&e[Ps[w-1]+2*d]>v;)Ps[w]=Ps[w-1],w--;Ps[w]=S}for(let y=0;y<3;y++)_i[y]=1/0,_i[y+3]=-1/0,nh[y]=1/0,nh[y+3]=-1/0;for(let y=s-1;y>=0;y--)Jd(Ps[y],e,nh),B0.set(nh,y*6);for(let y=0;y<s-1;y++){Jd(Ps[y],e,_i);let S=e[Ps[y+1]+2*d];if(e[Ps[y]+2*d]===S)continue;let v=y+1,w=s-v,T=th(_i)/l,x=z0(B0,v*6)/l,M=1+1.25*(T*v+x*w);M<c&&(o=d,c=M,a=S)}}else{for(let v=0;v<Wi;v++){Kd[v]=0;for(let w=0;w<3;w++)Gi[v*6+w]=1/0,Gi[v*6+w+3]=-1/0}for(let v=f;v<h;v+=6){let x=~~((e[v+2*d]-p)/g);x>=Wi&&(x=Wi-1),Kd[x]++,xw(v,e,Gi,x*6)}let y=(Wi-1)*6;for(let v=0;v<6;v++)_o[y+v]=Gi[y+v];for(let v=Wi-2;v>=0;v--){let w=v*6,T=w+6;for(let x=0;x<3;x++)_o[w+x]=Math.min(Gi[w+x],_o[T+x]),_o[w+x+3]=Math.max(Gi[w+x+3],_o[T+x+3])}let S=0;for(let v=0;v<Wi-1;v++){let w=v*6,T=Kd[v];if(T!==0)for(let P=0;P<3;P++)S===0?(_i[P]=Gi[w+P],_i[P+3]=Gi[w+P+3]):(_i[P]=Math.min(_i[P],Gi[w+P]),_i[P+3]=Math.max(_i[P+3],Gi[w+P+3]));S+=T;let x=0,M=0;S!==0&&(x=th(_i)/l);let A=s-S;A!==0&&(M=z0(_o,w+6)/l);let b=1+1.25*(x*S+M*A);b<c&&(o=d,c=b,a=p+g+v*g)}}}}else typeof r=="function"?{axis:o,pos:a}=r(i,t,e,n,s,e.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function _w(i,t,e,n){let s=0,r=i.offset;for(let o=t,a=t+e;o<a;o++)s+=i[(o-r)*6+n*2];return s/e}function V0(i,t,e,n,s,r){let o=n,a=n+s-1,l=r.pos,c=r.axis*2,u=e.offset||0;for(;;){for(;o<=a&&e[(o-u)*6+c]<l;)o++;for(;o<=a&&e[(a-u)*6+c]>=l;)a--;if(o<a){for(let f=0;f<t;f++){let h=i[o*t+f];i[o*t+f]=i[a*t+f],i[a*t+f]=h}for(let f=0;f<6;f++){let h=o-u,d=a-u,p=e[h*6+f];e[h*6+f]=e[d*6+f],e[d*6+f]=p}o++,a--}else return o}}var yw=Math.pow(2,32),yo=new Float32Array(6),ih=new Float32Array(6);function vw(i,t,e,n,s,r){let{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:u,onProgress:f,useSharedArrayBuffer:h=!1}=s,d=i.primitiveBuffer,p=i.primitiveBufferStride,_=h?SharedArrayBuffer:ArrayBuffer,m=new _(32*Math.max(1,2*Math.ceil(n)-1)),g=new Float32Array(m),y=new Uint32Array(m),S=new Uint16Array(m),v=0,w=!1;return eh(t,e,n,yo,ih),M(e,n,0),m.slice(0,v*32);function T(A){f&&f((A-r.offset)/r.count)}function x(A,b,P){let R=A*2;y[A+6]=b,S[R+14]=P,S[R+15]=65535,T(b+P)}function M(A,b,P){let R=v++,I=R*8;g.set(yo,I),!w&&P>=o&&(w=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let D=b>c;if(b<=l&&!D||P>=o){x(I,A,b);return}let U=k0(yo,ih,t,A,b,u),B=U.axis===-1?-1:V0(d,p,t,A,b,U);if(U.axis===-1||B===A||B===A+b){if(!D){x(I,A,b);return}U.axis=Math.max(0,nl(yo)),B=A+Math.max(1,Math.floor(b/2))}y[I+7]=U.axis;let k=B-A;eh(t,A,k,yo,ih),M(A,k,P+1);let q=v-R;if(q>yw)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");y[I+6]=q;let W=b-k;eh(t,B,W,yo,ih),M(B,W,P+1)}}function H0(i,t){let e=i.getRootRanges(t.range),n=e[0],s=e[e.length-1],r={offset:n.offset,count:s.offset+s.count-n.offset},o=new Float32Array(6*r.count);o.offset=r.offset,i.computePrimitiveBounds(r.offset,r.count,o),i._roots=e.map(a=>vw(i,o,a.offset,a.count,t,r))}var Is=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Qd=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},ne=new Qd;var Ls,Mo,vo=[],sh=new Is(()=>new oe);function G0(i,t,e,n,s,r){Ls=sh.getPrimitive(),Mo=sh.getPrimitive(),vo.push(Ls,Mo),ne.setBuffer(i._roots[t]);let o=tp(0,i.geometry,e,n,s,r);ne.clearBuffer(),sh.releasePrimitive(Ls),sh.releasePrimitive(Mo),vo.pop(),vo.pop();let a=vo.length;return a>0&&(Mo=vo[a-1],Ls=vo[a-2]),o}function tp(i,t,e,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=ne,u=i*2;if(le(u,l)){let h=xe(i,c),d=ve(u,l);return Te(i,a,Ls),n(h,d,!1,o,r+i/8,Ls)}else{let b=function(R){let{uint16Array:I,uint32Array:D}=ne,U=R*2;for(;!le(U,I);)R=de(R),U=R*2;return xe(R,D)},P=function(R){let{uint16Array:I,uint32Array:D}=ne,U=R*2;for(;!le(U,I);)R=pe(R,D),U=R*2;return xe(R,D)+ve(U,I)},h=de(i),d=pe(i,c),p=h,_=d,m,g,y,S;if(s&&(y=Ls,S=Mo,Te(p,a,y),Te(_,a,S),m=s(y),g=s(S),g<m)){p=d,_=h;let R=m;m=g,g=R,y=S}y||(y=Ls,Te(p,a,y));let v=le(p*2,l),w=e(y,v,m,o+1,r+p/8),T;if(w===2){let R=b(p),D=P(p)-R;T=n(R,D,!0,o+1,r+p/8,y)}else T=w&&tp(p,t,e,n,s,r,o+1);if(T)return!0;S=Mo,Te(_,a,S);let x=le(_*2,l),M=e(S,x,g,o+1,r+_/8),A;if(M===2){let R=b(_),D=P(_)-R;A=n(R,D,!0,o+1,r+_/8,S)}else A=M&&tp(_,t,e,n,s,r,o+1);return!!A}}var il=new ne.constructor,rh=new ne.constructor,Ns=new Is(()=>new oe),So=new oe,bo=new oe,np=new oe,ip=new oe,sp=!1;function W0(i,t,e,n){if(sp)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");sp=!0;let s=i._roots,r=t._roots,o,a=0,l=0,c=new Rt().copy(e).invert();for(let u=0,f=s.length;u<f;u++){il.setBuffer(s[u]),l=0;let h=Ns.getPrimitive();Te(0,il.float32Array,h),h.applyMatrix4(c);for(let d=0,p=r.length;d<p&&(rh.setBuffer(r[d]),o=yi(0,0,e,c,n,a,l,0,0,h),rh.clearBuffer(),l+=r[d].byteLength/32,!o);d++);if(Ns.releasePrimitive(h),il.clearBuffer(),a+=s[u].byteLength/32,o)break}return sp=!1,o}function yi(i,t,e,n,s,r=0,o=0,a=0,l=0,c=null,u=!1){let f,h;u?(f=rh,h=il):(f=il,h=rh);let d=f.float32Array,p=f.uint32Array,_=f.uint16Array,m=h.float32Array,g=h.uint32Array,y=h.uint16Array,S=i*2,v=t*2,w=le(S,_),T=le(v,y),x=!1;if(T&&w)u?x=s(xe(t,g),ve(t*2,y),xe(i,p),ve(i*2,_),l,o+t/8,a,r+i/8):x=s(xe(i,p),ve(i*2,_),xe(t,g),ve(t*2,y),a,r+i/8,l,o+t/8);else if(T){let M=Ns.getPrimitive();Te(t,m,M),M.applyMatrix4(e);let A=de(i),b=pe(i,p);Te(A,d,So),Te(b,d,bo);let P=M.intersectsBox(So),R=M.intersectsBox(bo);x=P&&yi(t,A,n,e,s,o,r,l,a+1,M,!u)||R&&yi(t,b,n,e,s,o,r,l,a+1,M,!u),Ns.releasePrimitive(M)}else{let M=de(t),A=pe(t,g);Te(M,m,np),Te(A,m,ip);let b=c.intersectsBox(np),P=c.intersectsBox(ip);if(b&&P)x=yi(i,M,e,n,s,r,o,a,l+1,c,u)||yi(i,A,e,n,s,r,o,a,l+1,c,u);else if(b)if(w)x=yi(i,M,e,n,s,r,o,a,l+1,c,u);else{let R=Ns.getPrimitive();R.copy(np).applyMatrix4(e);let I=de(i),D=pe(i,p);Te(I,d,So),Te(D,d,bo);let U=R.intersectsBox(So),B=R.intersectsBox(bo);x=U&&yi(M,I,n,e,s,o,r,l,a+1,R,!u)||B&&yi(M,D,n,e,s,o,r,l,a+1,R,!u),Ns.releasePrimitive(R)}else if(P)if(w)x=yi(i,A,e,n,s,r,o,a,l+1,c,u);else{let R=Ns.getPrimitive();R.copy(ip).applyMatrix4(e);let I=de(i),D=pe(i,p);Te(I,d,So),Te(D,d,bo);let U=R.intersectsBox(So),B=R.intersectsBox(bo);x=U&&yi(A,I,n,e,s,o,r,l,a+1,R,!u)||B&&yi(A,D,n,e,s,o,r,l,a+1,R,!u),Ns.releasePrimitive(R)}}return x}var oh=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=i=r._roots[o],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let o=r*2;for(;!le(o,e);)r=de(r),o=r*2;return xe(r,t)},this.getRangeEnd=r=>{let o=r*2;for(;!le(o,e);)r=pe(r,t),o=r*2;return xe(r,t)+ve(o,e)};let s=(r,o,a)=>{let l=o*2,c=le(l,e);if(!r(a,c,o)&&!c){let f=de(o),h=pe(o,t);s(r,f,a+1),s(r,h,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{s(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){let c=l*2,u=t[l+6],f=e[c+14];return r(o,a,new Float32Array(i,l*4,6),u,f)}else{let c=xo(l,t);return r(o,a,new Float32Array(i,l*4,6),c)}})}}};var X0="0.10.1";var q0=new oe,wo=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=X0);var ah=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...Qu,...t},H0(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0;for(let f=t,h=t+e;f<h;f++){this.writePrimitiveBounds(f,wo,0);let[d,p,_,m,g,y]=wo;d<r&&(r=d),m>l&&(l=m),p<o&&(o=p),g>c&&(c=g),_<a&&(a=_),y>u&&(u=y)}return n[s+0]=r,n[s+1]=o,n[s+2]=a,n[s+3]=l,n[s+4]=c,n[s+5]=u,n}computePrimitiveBounds(t,e,n){let s=n.offset||0;for(let r=t,o=t+e;r<o;r++){this.writePrimitiveBounds(r,wo,0);let[a,l,c,u,f,h]=wo,d=(a+u)/2,p=(l+f)/2,_=(c+h)/2,m=(u-a)/2,g=(f-l)/2,y=(h-c)/2,S=(r-s)*6;n[S+0]=d,n[S+1]=m+(Math.abs(d)+m)*go,n[S+2]=p,n[S+3]=g+(Math.abs(p)+g)*go,n[S+4]=_,n[S+5]=y+(Math.abs(_)+y)*go}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){let n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,s=e.length;n<s;n++)e[n]+=t}else{let n=this._roots;for(let s=0;s<n.length;s++){let r=n[s],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let u=8*c,f=2*u;le(f,a)&&(o[u+6]+=t)}}}}traverse(t,e=0){oh.setBVH(this,e),oh.traverse(t),oh.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let s=t[e],r=new Uint32Array(s),o=new Uint16Array(s),a=new Float32Array(s),l=s.byteLength/32;for(let c=l-1;c>=0;c--){let u=c*8,f=u*2;if(le(f,o)){let d=xe(u,r),p=ve(f,o);this.writePrimitiveRangeBounds(d,p,wo,0),a.set(wo,u)}else{let d=de(u),p=pe(u,r);for(let _=0;_<3;_++){let m=a[d+_],g=a[d+_+3],y=a[p+_],S=a[p+_+3];a[u+_]=m<y?m:y,a[u+_+3]=g>S?g:S}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{Te(0,new Float32Array(n),q0),t.union(q0)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=t;if(s&&r){let f=s;s=(h,d,p,_,m)=>f(h,d,p,_,m)?!0:a(h,d,this,r,p,_,o)}else s||(r?s=(f,h,d,p)=>a(f,h,this,r,d,p,o):s=(f,h,d)=>d);let l=!1,c=0,u=this._roots;for(let f=0,h=u.length;f<h;f++){let d=u[f];if(l=G0(this,f,n,s,e,c),l)break;c+=d.byteLength/32}return l}bvhcast(t,e,n){let{intersectsRanges:s}=n;return W0(this,t,e,s)}};function Y0(){return typeof SharedArrayBuffer<"u"}function rp(i){return i.index?i.index.count:i.attributes.position.count}function Ds(i){return rp(i)/3}function Sw(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function $0(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Sw(e,n);i.setIndex(new Re(s,1));for(let r=0;r<e;r++)s[r]=r}}function bw(i,t,e){let n=rp(i)/e,s=t||i.drawRange,r=s.start/e,o=(s.start+s.count)/e,a=Math.max(0,r),l=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function ww(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function op(i,t,e){let n=bw(i,t,e),s=ww(i,e);if(!s.length)return[n];let r=[],o=n.offset,a=n.offset+n.count,l=rp(i)/e,c=[];for(let h of s){let{offset:d,count:p}=h,_=d,m=isFinite(p)?p:l-d,g=d+m;_<a&&g>o&&(c.push({pos:Math.max(o,_),isStart:!0}),c.push({pos:Math.min(a,g),isStart:!1}))}c.sort((h,d)=>h.pos!==d.pos?h.pos-d.pos:h.type==="end"?-1:1);let u=0,f=null;for(let h of c){let d=h.pos;u!==0&&d!==f&&r.push({offset:f,count:d-f}),u+=h.isStart?1:-1,f=d}return r}function Tw(i,t){let e=i[i.length-1],n=e.offset+e.count>2**16,s=i.reduce((c,u)=>c+u.count,0),r=n?4:2,o=t?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=n?new Uint32Array(o):new Uint16Array(o),l=0;for(let c=0;c<i.length;c++){let{offset:u,count:f}=i[c];for(let h=0;h<f;h++)a[l+h]=u+h;l+=f}return a}var lh=class extends ah{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!Y0())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...Qu,...e},e[el]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let s=op(e,t.range,n),r=Tw(s,t.useSharedArrayBuffer);this._indirectBuffer=r}else $0(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new oe))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:op(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var Jn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let l=t[r][e];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],l=t.dot(a);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};Jn.prototype.setFromBox=(function(){let i=new L;return function(e,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*u+r.z*(1-u);let f=e.dot(i);o=Math.min(f,o),a=Math.max(f,a)}this.min=o,this.max=a}})();var Aw=(function(){let i=new L,t=new L,e=new L;return function(s,r,o){let a=s.start,l=i,c=r.start,u=t;e.subVectors(a,c),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let f=e.dot(u),h=u.dot(l),d=u.dot(u),p=e.dot(l),m=l.dot(l)*d-h*h,g,y;m!==0?g=(f*h-p*d)/m:g=0,y=(f+g*h)/d,o.x=g,o.y=y}})(),sl=(function(){let i=new rt,t=new L,e=new L;return function(s,r,o,a){Aw(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;l<0?u=s.start:u=s.end;let f;c<0?f=r.start:f=r.end;let h=t,d=e;if(s.closestPointToPoint(f,!0,t),r.closestPointToPoint(u,!0,e),h.distanceToSquared(f)<=d.distanceToSquared(u)){o.copy(h),a.copy(f);return}else{o.copy(u),a.copy(d);return}}}})(),Z0=(function(){let i=new L,t=new L,e=new Qe,n=new an;return function(r,o){let{radius:a,center:l}=r,{a:c,b:u,c:f}=o;if(n.start=c,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a||(n.start=c,n.end=f,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a)||(n.start=u,n.end=f,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a))return!0;let _=o.getPlane(e);if(Math.abs(_.distanceToPoint(l))<=a){let g=_.projectPoint(l,t);if(o.containsPoint(g))return!0}return!1}})();var Ew=["x","y","z"],as=1e-15,J0=as*as;function oi(i){return Math.abs(i)<as}var fn=class extends Un{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new L),this.satBounds=new Array(4).fill().map(()=>new Jn),this.points=[this.a,this.b,this.c],this.plane=new Qe,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new an,this.needsUpdate=!0}intersectsSphere(t){return Z0(t,this)}update(){let t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);let c=r[1],u=o[1];c.subVectors(t,e),u.setFromPoints(c,s);let f=r[2],h=o[2];f.subVectors(e,n),h.setFromPoints(f,s);let d=r[3],p=o[3];d.subVectors(n,t),p.setFromPoints(d,s);let _=c.length(),m=f.length(),g=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,_<as?m<as||g<as?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):m<as?g<as?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):g<as&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};fn.prototype.closestPointToSegment=(function(){let i=new L,t=new L,e=new an;return function(s,r=null,o=null){this.needsUpdate&&this.update();let{start:a,end:l}=s,c=this.points,u,f=1/0,h=this.plane.distanceToPoint(a),d=this.plane.distanceToPoint(l);if(h*d<0&&this.plane.intersectLine(s,i)!==null&&this.containsPoint(i))return r&&r.copy(i),o&&o.copy(i),0;for(let p=0;p<3;p++){let _=(p+1)%3;e.start.copy(c[p]),e.end.copy(c[_]),sl(e,s,i,t),u=i.distanceToSquared(t),u<f&&(f=u,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<f&&(f=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(l,i),u=l.distanceToSquared(i),u<f&&(f=u,r&&r.copy(i),o&&o.copy(l)),Math.sqrt(f)}})();fn.prototype.intersectsTriangle=(function(){let i=new fn,t=new Jn,e=new Jn,n=new L,s=new L,r=new L,o=new L,a=new an,l=new an,c=new L,u=new rt,f=new rt;function h(S,v,w,T){let x=n;!S.isDegenerateIntoPoint&&!S.isDegenerateIntoSegment?x.copy(S.plane.normal):x.copy(v.plane.normal);let M=S.satBounds,A=S.satAxes;for(let R=1;R<4;R++){let I=M[R],D=A[R];if(t.setFromPoints(D,v.points),I.isSeparated(t)||(o.copy(x).cross(D),t.setFromPoints(o,S.points),e.setFromPoints(o,v.points),t.isSeparated(e)))return!1}let b=v.satBounds,P=v.satAxes;for(let R=1;R<4;R++){let I=b[R],D=P[R];if(t.setFromPoints(D,S.points),I.isSeparated(t)||(o.crossVectors(x,D),t.setFromPoints(o,S.points),e.setFromPoints(o,v.points),t.isSeparated(e)))return!1}return w&&(T||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),w.start.set(0,0,0),w.end.set(0,0,0)),!0}function d(S,v,w,T,x,M,A,b,P,R,I){let D=A/(A-b);R.x=T+(x-T)*D,I.start.subVectors(v,S).multiplyScalar(D).add(S),D=A/(A-P),R.y=T+(M-T)*D,I.end.subVectors(w,S).multiplyScalar(D).add(S)}function p(S,v,w,T,x,M,A,b,P,R,I){if(x>0)d(S.c,S.a,S.b,T,v,w,P,A,b,R,I);else if(M>0)d(S.b,S.a,S.c,w,v,T,b,A,P,R,I);else if(b*P>0||A!=0)d(S.a,S.b,S.c,v,w,T,A,b,P,R,I);else if(b!=0)d(S.b,S.a,S.c,w,v,T,b,A,P,R,I);else if(P!=0)d(S.c,S.a,S.b,T,v,w,P,A,b,R,I);else return!0;return!1}function _(S,v,w,T){let x=v.degenerateSegment,M=S.plane.distanceToPoint(x.start),A=S.plane.distanceToPoint(x.end);return oi(M)?oi(A)?h(S,v,w,T):(w&&(w.start.copy(x.start),w.end.copy(x.start)),S.containsPoint(x.start)):oi(A)?(w&&(w.start.copy(x.end),w.end.copy(x.end)),S.containsPoint(x.end)):S.plane.intersectLine(x,n)!=null?(w&&(w.start.copy(n),w.end.copy(n)),S.containsPoint(n)):!1}function m(S,v,w){let T=v.a;return oi(S.plane.distanceToPoint(T))&&S.containsPoint(T)?(w&&(w.start.copy(T),w.end.copy(T)),!0):!1}function g(S,v,w){let T=S.degenerateSegment,x=v.a;return T.closestPointToPoint(x,!0,n),x.distanceToSquared(n)<J0?(w&&(w.start.copy(x),w.end.copy(x)),!0):!1}function y(S,v,w,T){if(S.isDegenerateIntoSegment)if(v.isDegenerateIntoSegment){let x=S.degenerateSegment,M=v.degenerateSegment,A=s,b=r;x.delta(A),M.delta(b);let P=n.subVectors(M.start,x.start),R=A.x*b.y-A.y*b.x;if(oi(R))return!1;let I=(P.x*b.y-P.y*b.x)/R,D=-(A.x*P.y-A.y*P.x)/R;if(I<0||I>1||D<0||D>1)return!1;let U=x.start.z+A.z*I,B=M.start.z+b.z*D;return oi(U-B)?(w&&(w.start.copy(x.start).addScaledVector(A,I),w.end.copy(x.start).addScaledVector(A,I)),!0):!1}else return v.isDegenerateIntoPoint?g(S,v,w):_(v,S,w,T);else{if(S.isDegenerateIntoPoint)return v.isDegenerateIntoPoint?v.a.distanceToSquared(S.a)<J0?(w&&(w.start.copy(S.a),w.end.copy(S.a)),!0):!1:v.isDegenerateIntoSegment?g(v,S,w):m(v,S,w);if(v.isDegenerateIntoPoint)return m(S,v,w);if(v.isDegenerateIntoSegment)return _(S,v,w,T)}}return function(v,w=null,T=!1){this.needsUpdate&&this.update(),v.isExtendedTriangle?v.needsUpdate&&v.update():(i.copy(v),i.update(),v=i);let x=y(this,v,w,T);if(x!==void 0)return x;let M=this.plane,A=v.plane,b=A.distanceToPoint(this.a),P=A.distanceToPoint(this.b),R=A.distanceToPoint(this.c);oi(b)&&(b=0),oi(P)&&(P=0),oi(R)&&(R=0);let I=b*P,D=b*R;if(I>0&&D>0)return!1;let U=M.distanceToPoint(v.a),B=M.distanceToPoint(v.b),k=M.distanceToPoint(v.c);oi(U)&&(U=0),oi(B)&&(B=0),oi(k)&&(k=0);let q=U*B,W=U*k;if(q>0&&W>0)return!1;s.copy(M.normal),r.copy(A.normal);let J=s.cross(r),mt=0,Mt=Math.abs(J.x),Jt=Math.abs(J.y);Jt>Mt&&(Mt=Jt,mt=1),Math.abs(J.z)>Mt&&(mt=2);let ct=Ew[mt],St=this.a[ct],Lt=this.b[ct],xt=this.c[ct],Wt=v.a[ct],ze=v.b[ct],Ut=v.c[ct];if(p(this,St,Lt,xt,I,D,b,P,R,u,a))return h(this,v,w,T);if(p(v,Wt,ze,Ut,q,W,U,B,k,f,l))return h(this,v,w,T);if(u.y<u.x){let ue=u.y;u.y=u.x,u.x=ue,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(f.y<f.x){let ue=f.y;f.y=f.x,f.x=ue,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return u.y<f.x||f.y<u.x?!1:(w&&(f.x>u.x?w.start.copy(l.start):w.start.copy(a.start),f.y<u.y?w.end.copy(l.end):w.end.copy(a.end)),!0)}})();fn.prototype.distanceToPoint=(function(){let i=new L;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();fn.prototype.distanceToTriangle=(function(){let i=new L,t=new L,e=["a","b","c"],n=new an,s=new an;return function(o,a=null,l=null){let c=a||l?n:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let u=1/0;for(let f=0;f<3;f++){let h,d=e[f],p=o[d];this.closestPointToPoint(p,i),h=p.distanceToSquared(i),h<u&&(u=h,a&&a.copy(i),l&&l.copy(p));let _=this[d];o.closestPointToPoint(_,i),h=_.distanceToSquared(i),h<u&&(u=h,a&&a.copy(_),l&&l.copy(i))}for(let f=0;f<3;f++){let h=e[f],d=e[(f+1)%3];n.set(this[h],this[d]);for(let p=0;p<3;p++){let _=e[p],m=e[(p+1)%3];s.set(o[_],o[m]),sl(n,s,i,t);let g=i.distanceToSquared(t);g<u&&(u=g,a&&a.copy(i),l&&l.copy(t))}}return Math.sqrt(u)}})();var He=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new L,this.max=new L,this.matrix=new Rt,this.invMatrix=new Rt,this.points=new Array(8).fill().map(()=>new L),this.satAxes=new Array(3).fill().map(()=>new L),this.satBounds=new Array(3).fill().map(()=>new Jn),this.alignedSatBounds=new Array(3).fill().map(()=>new Jn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};He.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let f=0;f<=1;f++){let h=1*c|2*u|4*f,d=s[h];d.x=c?n.x:e.x,d.y=u?n.y:e.y,d.z=f?n.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){let u=o[c],f=r[c],h=1<<c,d=s[h];u.subVectors(a,d),f.setFromPoints(u,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();He.prototype.intersectsBox=(function(){let i=new Jn;return function(e){this.needsUpdate&&this.update();let n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){let c=o[l],u=r[l];if(i.setFromBox(c,e),u.isSeparated(i))return!1}return!0}})();He.prototype.intersectsTriangle=(function(){let i=new fn,t=new Array(3),e=new Jn,n=new Jn,s=new L;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,l=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let h=0;h<3;h++){let d=a[h],p=l[h];if(e.setFromPoints(p,t),d.isSeparated(e))return!1}let c=o.satBounds,u=o.satAxes,f=this.points;for(let h=0;h<3;h++){let d=c[h],p=u[h];if(e.setFromPoints(p,f),d.isSeparated(e))return!1}for(let h=0;h<3;h++){let d=l[h];for(let p=0;p<4;p++){let _=u[p];if(s.crossVectors(d,_),e.setFromPoints(s,t),n.setFromPoints(s,f),e.isSeparated(n))return!1}}return!0}})();He.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();He.prototype.distanceToPoint=(function(){let i=new L;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();He.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new an),e=new Array(12).fill().map(()=>new an),n=new L,s=new L;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.clampPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;let u=a*a,f=o.min,h=o.max,d=this.points,p=1/0;for(let m=0;m<8;m++){let g=d[m];s.copy(g).clamp(f,h);let y=g.distanceToSquared(s);if(y<p&&(p=y,l&&l.copy(g),c&&c.copy(s),y<u))return Math.sqrt(y)}let _=0;for(let m=0;m<3;m++)for(let g=0;g<=1;g++)for(let y=0;y<=1;y++){let S=(m+1)%3,v=(m+2)%3,w=g<<S|y<<v,T=1<<m|g<<S|y<<v,x=d[w],M=d[T];t[_].set(x,M);let b=i[m],P=i[S],R=i[v],I=e[_],D=I.start,U=I.end;D[b]=f[b],D[P]=g?f[P]:h[P],D[R]=y?f[R]:h[R],U[b]=h[b],U[P]=g?f[P]:h[P],U[R]=y?f[R]:h[R],_++}for(let m=0;m<=1;m++)for(let g=0;g<=1;g++)for(let y=0;y<=1;y++){s.x=m?h.x:f.x,s.y=g?h.y:f.y,s.z=y?h.z:f.z,this.closestPointToPoint(s,n);let S=s.distanceToSquared(n);if(S<p&&(p=S,l&&l.copy(n),c&&c.copy(s),S<u))return Math.sqrt(S)}for(let m=0;m<12;m++){let g=t[m];for(let y=0;y<12;y++){let S=e[y];sl(g,S,n,s);let v=n.distanceToSquared(s);if(v<p&&(p=v,l&&l.copy(n),c&&c.copy(s),v<u))return Math.sqrt(v)}}return Math.sqrt(p)}})();var ap=class extends Is{constructor(){super(()=>new fn)}},In=new ap;var rl=new L,lp=new L;function K0(i,t,e={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,l=null;if(i.shapecast({boundsTraverseOrder:u=>(rl.copy(t).clamp(u.min,u.max),rl.distanceToSquared(t)),intersectsBounds:(u,f,h)=>h<a&&h<o,intersectsTriangle:(u,f)=>{u.closestPointToPoint(t,rl);let h=t.distanceToSquared(rl);return h<a&&(lp.copy(rl),a=h,l=f),h<r}}),a===1/0)return null;let c=Math.sqrt(a);return e.point?e.point.copy(lp):e.point=lp.clone(),e.distance=c,e.faceIndex=l,e}var ch=parseInt("188")>=169,Cw=parseInt("188")<=161,hr=new L,fr=new L,dr=new L,uh=new rt,hh=new rt,fh=new rt,j0=new L,Q0=new L,tx=new L,ol=new L;function Rw(i,t,e,n,s,r,o,a){let l;if(r===ln?l=i.intersectTriangle(n,e,t,!0,s):l=i.intersectTriangle(t,e,n,r!==We,s),l===null)return null;let c=i.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function ex(i,t,e,n,s,r,o,a,l,c,u){hr.fromBufferAttribute(t,r),fr.fromBufferAttribute(t,o),dr.fromBufferAttribute(t,a);let f=Rw(i,hr,fr,dr,ol,l,c,u);if(f){if(n){uh.fromBufferAttribute(n,r),hh.fromBufferAttribute(n,o),fh.fromBufferAttribute(n,a),f.uv=new rt;let d=Un.getInterpolation(ol,hr,fr,dr,uh,hh,fh,f.uv);ch||(f.uv=d)}if(s){uh.fromBufferAttribute(s,r),hh.fromBufferAttribute(s,o),fh.fromBufferAttribute(s,a),f.uv1=new rt;let d=Un.getInterpolation(ol,hr,fr,dr,uh,hh,fh,f.uv1);ch||(f.uv1=d),Cw&&(f.uv2=f.uv1)}if(e){j0.fromBufferAttribute(e,r),Q0.fromBufferAttribute(e,o),tx.fromBufferAttribute(e,a),f.normal=new L;let d=Un.getInterpolation(ol,hr,fr,dr,j0,Q0,tx,f.normal);f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1),ch||(f.normal=d)}let h={a:r,b:o,c:a,normal:new L,materialIndex:0};if(Un.getNormal(hr,fr,dr,h.normal),f.face=h,f.faceIndex=r,ch){let d=new L;Un.getBarycoord(ol,hr,fr,dr,d),f.barycoord=d}}return f}function nx(i){return i&&i.isMaterial?i.side:i}function To(i,t,e,n,s,r,o){let a=n*3,l=a+0,c=a+1,u=a+2,{index:f,groups:h}=i;i.index&&(l=f.getX(l),c=f.getX(c),u=f.getX(u));let{position:d,normal:p,uv:_,uv1:m}=i.attributes;if(Array.isArray(t)){let g=n*3;for(let y=0,S=h.length;y<S;y++){let{start:v,count:w,materialIndex:T}=h[y];if(g>=v&&g<v+w){let x=nx(t[T]),M=ex(e,d,p,_,m,l,c,u,x,r,o);if(M)if(M.faceIndex=n,M.face.materialIndex=T,s)s.push(M);else return M}}}else{let g=nx(t),y=ex(e,d,p,_,m,l,c,u,g,r,o);if(y)if(y.faceIndex=n,y.face.materialIndex=0,s)s.push(y);else return y}return null}function Ne(i,t,e,n){let s=i.a,r=i.b,o=i.c,a=t,l=t+1,c=t+2;e&&(a=e.getX(a),l=e.getX(l),c=e.getX(c)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function ix(i,t,e,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let u=n,f=n+s;u<f;u++)To(l,t,e,u,r,o,a)}function sx(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,u=null;for(let f=n,h=n+s;f<h;f++){let d;d=To(a,t,e,f,null,r,o),d&&d.distance<c&&(u=d,c=d.distance)}return u}function rx(i,t,e,n,s,r,o){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let u=i,f=t+i;u<f;u++){let h;if(h=u,Ne(o,h*3,l,c),o.needsUpdate=!0,n(o,h,s,r))return!0}return!1}function ox(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,l,c=0,u=i._roots;for(let h=0,d=u.length;h<d;h++)r=u[h],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),f(0,c),c+=r.byteLength;function f(h,d,p=!1){let _=h*2;if(le(_,a)){let m=xe(h,o),g=ve(_,a),y=1/0,S=1/0,v=1/0,w=-1/0,T=-1/0,x=-1/0;for(let M=3*m,A=3*(m+g);M<A;M++){let b=n[M],P=s.getX(b),R=s.getY(b),I=s.getZ(b);P<y&&(y=P),P>w&&(w=P),R<S&&(S=R),R>T&&(T=R),I<v&&(v=I),I>x&&(x=I)}return l[h+0]!==y||l[h+1]!==S||l[h+2]!==v||l[h+3]!==w||l[h+4]!==T||l[h+5]!==x?(l[h+0]=y,l[h+1]=S,l[h+2]=v,l[h+3]=w,l[h+4]=T,l[h+5]=x,!0):!1}else{let m=de(h),g=pe(h,o),y=p,S=!1,v=!1;if(t){if(!y){let b=m/8+d/32,P=g/8+d/32;S=t.has(b),v=t.has(P),y=!S&&!v}}else S=!0,v=!0;let w=y||S,T=y||v,x=!1;w&&(x=f(m,d,y));let M=!1;T&&(M=f(g,d,y));let A=x||M;if(A)for(let b=0;b<3;b++){let P=m+b,R=g+b,I=l[P],D=l[P+3],U=l[R],B=l[R+3];l[h+b]=I<U?I:U,l[h+b+3]=D>B?D:B}return A}}}function Mn(i,t,e,n,s){let r,o,a,l,c,u,f=1/e.direction.x,h=1/e.direction.y,d=1/e.direction.z,p=e.origin.x,_=e.origin.y,m=e.origin.z,g=t[i],y=t[i+3],S=t[i+1],v=t[i+3+1],w=t[i+2],T=t[i+3+2];return f>=0?(r=(g-p)*f,o=(y-p)*f):(r=(y-p)*f,o=(g-p)*f),h>=0?(a=(S-_)*h,l=(v-_)*h):(a=(v-_)*h,l=(S-_)*h),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),d>=0?(c=(w-m)*d,u=(T-m)*d):(c=(T-m)*d,u=(w-m)*d),r>u||c>o)?!1:((c>r||r!==r)&&(r=c),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}function ax(i,t,e,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let u=n,f=n+s;u<f;u++){let h=c?c[u]:u;To(l,t,e,h,r,o,a)}}function lx(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,u=null;for(let f=n,h=n+s;f<h;f++){let d;d=To(a,t,e,l?l[f]:f,null,r,o),d&&d.distance<c&&(u=d,c=d.distance)}return u}function cx(i,t,e,n,s,r,o){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let u=i,f=t+i;u<f;u++){let h;if(h=e.resolveTriangleIndex(u),Ne(o,h*3,l,c),o.needsUpdate=!0,n(o,h,s,r))return!0}return!1}function ux(i,t,e,n,s,r,o){ne.setBuffer(i._roots[t]),Mn(0,ne.float32Array,n,r,o)&&cp(0,i,e,n,s,r,o),ne.clearBuffer()}function cp(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=ne,u=i*2;if(le(u,l)){let h=xe(i,c),d=ve(u,l);ix(t,e,n,h,d,s,r,o)}else{let h=de(i);Mn(h,a,n,r,o)&&cp(h,t,e,n,s,r,o);let d=pe(i,c);Mn(d,a,n,r,o)&&cp(d,t,e,n,s,r,o)}}var Pw=["x","y","z"];function hx(i,t,e,n,s,r){ne.setBuffer(i._roots[t]);let o=null;return Mn(0,ne.float32Array,n,s,r)&&(o=up(0,i,e,n,s,r)),ne.clearBuffer(),o}function up(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=ne,c=i*2;if(le(c,a)){let f=xe(i,l),h=ve(c,a);return sx(t,e,n,f,h,s,r)}else{let f=xo(i,l),h=Pw[f],p=n.direction[h]>=0,_,m;p?(_=de(i),m=pe(i,l)):(_=pe(i,l),m=de(i));let y=Mn(_,o,n,s,r)?up(_,t,e,n,s,r):null;if(y){let w=y.point[h];if(p?w<=o[m+f]:w>=o[m+f+3])return y}let v=Mn(m,o,n,s,r)?up(m,t,e,n,s,r):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}var dh=new oe,Ao=new fn,Eo=new fn,al=new Rt,fx=new He,ph=new He;function dx(i,t,e,n){ne.setBuffer(i._roots[t]);let s=hp(0,i,e,n);return ne.clearBuffer(),s}function hp(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=ne,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),fx.set(e.boundingBox.min,e.boundingBox.max,n),s=fx),le(l,o)){let u=t.geometry,f=u.index,h=u.attributes.position,d=e.index,p=e.attributes.position,_=xe(i,a),m=ve(l,o);if(al.copy(n).invert(),e.boundsTree)return Te(i,r,ph),ph.matrix.copy(al),ph.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>ph.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let S=_*3,v=(m+_)*3;S<v;S+=3)if(Ne(Eo,S,f,h),Eo.needsUpdate=!0,y.intersectsTriangle(Eo))return!0;return!1}});{let g=Ds(e);for(let y=_*3,S=(m+_)*3;y<S;y+=3){Ne(Ao,y,f,h),Ao.a.applyMatrix4(al),Ao.b.applyMatrix4(al),Ao.c.applyMatrix4(al),Ao.needsUpdate=!0;for(let v=0,w=g*3;v<w;v+=3)if(Ne(Eo,v,d,p),Eo.needsUpdate=!0,Ao.intersectsTriangle(Eo))return!0}}}else{let u=de(i),f=pe(i,a);return Te(u,r,dh),!!(s.intersectsBox(dh)&&hp(u,t,e,n,s)||(Te(f,r,dh),s.intersectsBox(dh)&&hp(f,t,e,n,s)))}}var mh=new Rt,fp=new He,ll=new He,Iw=new L,Lw=new L,Nw=new L,Dw=new L;function px(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),fp.set(t.boundingBox.min,t.boundingBox.max,e),fp.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,u=t.attributes.position,f=t.index,h=In.getPrimitive(),d=In.getPrimitive(),p=Iw,_=Lw,m=null,g=null;s&&(m=Nw,g=Dw);let y=1/0,S=null,v=null;return mh.copy(e).invert(),ll.matrix.copy(mh),i.shapecast({boundsTraverseOrder:w=>fp.distanceToBox(w),intersectsBounds:(w,T,x)=>x<y&&x<o?(T&&(ll.min.copy(w.min),ll.max.copy(w.max),ll.needsUpdate=!0),!0):!1,intersectsRange:(w,T)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:M=>ll.distanceToBox(M),intersectsBounds:(M,A,b)=>b<y&&b<o,intersectsRange:(M,A)=>{for(let b=M,P=M+A;b<P;b++){Ne(d,3*b,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let R=w,I=w+T;R<I;R++){Ne(h,3*R,c,l),h.needsUpdate=!0;let D=h.distanceToTriangle(d,p,m);if(D<y&&(_.copy(p),g&&g.copy(m),y=D,S=R,v=b),D<r)return!0}}}});{let x=Ds(t);for(let M=0,A=x;M<A;M++){Ne(d,3*M,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let b=w,P=w+T;b<P;b++){Ne(h,3*b,c,l),h.needsUpdate=!0;let R=h.distanceToTriangle(d,p,m);if(R<y&&(_.copy(p),g&&g.copy(m),y=R,S=b,v=M),R<r)return!0}}}}}),In.releasePrimitive(h),In.releasePrimitive(d),y===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=y,n.faceIndex=S,s&&(s.point?s.point.copy(g):s.point=g.clone(),s.point.applyMatrix4(mh),_.applyMatrix4(mh),s.distance=_.sub(s.point).length(),s.faceIndex=v),n)}function mx(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,l,c=0,u=i._roots;for(let h=0,d=u.length;h<d;h++)r=u[h],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),f(0,c),c+=r.byteLength;function f(h,d,p=!1){let _=h*2;if(le(_,a)){let m=xe(h,o),g=ve(_,a),y=1/0,S=1/0,v=1/0,w=-1/0,T=-1/0,x=-1/0;for(let M=m,A=m+g;M<A;M++){let b=3*i.resolveTriangleIndex(M);for(let P=0;P<3;P++){let R=b+P;R=n?n[R]:R;let I=s.getX(R),D=s.getY(R),U=s.getZ(R);I<y&&(y=I),I>w&&(w=I),D<S&&(S=D),D>T&&(T=D),U<v&&(v=U),U>x&&(x=U)}}return l[h+0]!==y||l[h+1]!==S||l[h+2]!==v||l[h+3]!==w||l[h+4]!==T||l[h+5]!==x?(l[h+0]=y,l[h+1]=S,l[h+2]=v,l[h+3]=w,l[h+4]=T,l[h+5]=x,!0):!1}else{let m=de(h),g=pe(h,o),y=p,S=!1,v=!1;if(t){if(!y){let b=m/8+d/32,P=g/8+d/32;S=t.has(b),v=t.has(P),y=!S&&!v}}else S=!0,v=!0;let w=y||S,T=y||v,x=!1;w&&(x=f(m,d,y));let M=!1;T&&(M=f(g,d,y));let A=x||M;if(A)for(let b=0;b<3;b++){let P=m+b,R=g+b,I=l[P],D=l[P+3],U=l[R],B=l[R+3];l[h+b]=I<U?I:U,l[h+b+3]=D>B?D:B}return A}}}function gx(i,t,e,n,s,r,o){ne.setBuffer(i._roots[t]),Mn(0,ne.float32Array,n,r,o)&&dp(0,i,e,n,s,r,o),ne.clearBuffer()}function dp(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=ne,u=i*2;if(le(u,l)){let h=xe(i,c),d=ve(u,l);ax(t,e,n,h,d,s,r,o)}else{let h=de(i);Mn(h,a,n,r,o)&&dp(h,t,e,n,s,r,o);let d=pe(i,c);Mn(d,a,n,r,o)&&dp(d,t,e,n,s,r,o)}}var Uw=["x","y","z"];function xx(i,t,e,n,s,r){ne.setBuffer(i._roots[t]);let o=null;return Mn(0,ne.float32Array,n,s,r)&&(o=pp(0,i,e,n,s,r)),ne.clearBuffer(),o}function pp(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=ne,c=i*2;if(le(c,a)){let f=xe(i,l),h=ve(c,a);return lx(t,e,n,f,h,s,r)}else{let f=xo(i,l),h=Uw[f],p=n.direction[h]>=0,_,m;p?(_=de(i),m=pe(i,l)):(_=pe(i,l),m=de(i));let y=Mn(_,o,n,s,r)?pp(_,t,e,n,s,r):null;if(y){let w=y.point[h];if(p?w<=o[m+f]:w>=o[m+f+3])return y}let v=Mn(m,o,n,s,r)?pp(m,t,e,n,s,r):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}var gh=new oe,Co=new fn,Ro=new fn,cl=new Rt,_x=new He,xh=new He;function yx(i,t,e,n){ne.setBuffer(i._roots[t]);let s=mp(0,i,e,n);return ne.clearBuffer(),s}function mp(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=ne,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),_x.set(e.boundingBox.min,e.boundingBox.max,n),s=_x),le(l,o)){let u=t.geometry,f=u.index,h=u.attributes.position,d=e.index,p=e.attributes.position,_=xe(i,a),m=ve(l,o);if(cl.copy(n).invert(),e.boundsTree)return Te(i,r,xh),xh.matrix.copy(cl),xh.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>xh.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let S=_,v=m+_;S<v;S++)if(Ne(Ro,3*t.resolveTriangleIndex(S),f,h),Ro.needsUpdate=!0,y.intersectsTriangle(Ro))return!0;return!1}});{let g=Ds(e);for(let y=_,S=m+_;y<S;y++){let v=t.resolveTriangleIndex(y);Ne(Co,3*v,f,h),Co.a.applyMatrix4(cl),Co.b.applyMatrix4(cl),Co.c.applyMatrix4(cl),Co.needsUpdate=!0;for(let w=0,T=g*3;w<T;w+=3)if(Ne(Ro,w,d,p),Ro.needsUpdate=!0,Co.intersectsTriangle(Ro))return!0}}}else{let u=de(i),f=pe(i,a);return Te(u,r,gh),!!(s.intersectsBox(gh)&&mp(u,t,e,n,s)||(Te(f,r,gh),s.intersectsBox(gh)&&mp(f,t,e,n,s)))}}var _h=new Rt,gp=new He,ul=new He,Fw=new L,Ow=new L,Bw=new L,zw=new L;function vx(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),gp.set(t.boundingBox.min,t.boundingBox.max,e),gp.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,u=t.attributes.position,f=t.index,h=In.getPrimitive(),d=In.getPrimitive(),p=Fw,_=Ow,m=null,g=null;s&&(m=Bw,g=zw);let y=1/0,S=null,v=null;return _h.copy(e).invert(),ul.matrix.copy(_h),i.shapecast({boundsTraverseOrder:w=>gp.distanceToBox(w),intersectsBounds:(w,T,x)=>x<y&&x<o?(T&&(ul.min.copy(w.min),ul.max.copy(w.max),ul.needsUpdate=!0),!0):!1,intersectsRange:(w,T)=>{if(t.boundsTree){let x=t.boundsTree;return x.shapecast({boundsTraverseOrder:M=>ul.distanceToBox(M),intersectsBounds:(M,A,b)=>b<y&&b<o,intersectsRange:(M,A)=>{for(let b=M,P=M+A;b<P;b++){let R=x.resolveTriangleIndex(b);Ne(d,3*R,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let I=w,D=w+T;I<D;I++){let U=i.resolveTriangleIndex(I);Ne(h,3*U,c,l),h.needsUpdate=!0;let B=h.distanceToTriangle(d,p,m);if(B<y&&(_.copy(p),g&&g.copy(m),y=B,S=I,v=b),B<r)return!0}}}})}else{let x=Ds(t);for(let M=0,A=x;M<A;M++){Ne(d,3*M,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let b=w,P=w+T;b<P;b++){let R=i.resolveTriangleIndex(b);Ne(h,3*R,c,l),h.needsUpdate=!0;let I=h.distanceToTriangle(d,p,m);if(I<y&&(_.copy(p),g&&g.copy(m),y=I,S=b,v=M),I<r)return!0}}}}}),In.releasePrimitive(h),In.releasePrimitive(d),y===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=y,n.faceIndex=S,s&&(s.point?s.point.copy(g):s.point=g.clone(),s.point.applyMatrix4(_h),_.applyMatrix4(_h),s.distance=_.sub(s.point).length(),s.faceIndex=v),n)}function xp(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}var yh=new He,vh=new ts,Mx=new L,Sx=new Rt,bx=new L,_p=["getX","getY","getZ"],Mh=class i extends lh{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=s.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let a=new i(e,{...n,[el]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=e.getIndex();if(c===null){let u=new Re(t.index,1,!1);e.setIndex(u)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a;function l(c){for(let u=0;u<c.length;u++){let f=c[u],h=new Uint32Array(f),d=new Uint16Array(f);for(let p=0,_=f.byteLength/32;p<_;p++){let m=8*p,g=2*m;le(g,d)||(h[m+6]=h[m+6]/8-p)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=(r?r[t]:t)*3,u=c+0,f=c+1,h=c+2;a&&(u=a[u],f=a[f],h=a[h]);for(let d=0;d<3;d++){let p=o[_p[d]](u),_=o[_p[d]](f),m=o[_p[d]](h),g=p;_<g&&(g=_),m<g&&(g=m);let y=p;_>y&&(y=_),m>y&&(y=m),e[n+d]=g,e[n+d+3]=y}return e}computePrimitiveBounds(t,e,n){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,l=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=o.array,u=o.offset||0,f=3;o.isInterleavedBufferAttribute&&(f=o.data.stride);let h=["getX","getY","getZ"],d=n.offset;for(let p=t,_=t+e;p<_;p++){let g=(r?r[p]:p)*3,y=(p-d)*6,S=g+0,v=g+1,w=g+2;a&&(S=a[S],v=a[v],w=a[w]),l||(S=S*f+u,v=v*f+u,w=w*f+u);for(let T=0;T<3;T++){let x,M,A;l?(x=o[h[T]](S),M=o[h[T]](v),A=o[h[T]](w)):(x=c[S+T],M=c[v+T],A=c[w+T]);let b=x;M<b&&(b=M),A<b&&(b=A);let P=x;M>P&&(P=M),A>P&&(P=A);let R=(P-b)/2,I=T*2;n[y+I+0]=b+R,n[y+I+1]=R+(Math.abs(b)+R)*go}}return n}raycastObject3D(t,e,n=[]){let{material:s}=t;if(s===void 0)return;Sx.copy(t.matrixWorld).invert(),vh.copy(e.ray).applyMatrix4(Sx),bx.setFromMatrixScale(t.matrixWorld),Mx.copy(vh.direction).multiply(bx);let r=Mx.length(),o=e.near/r,a=e.far/r;if(e.firstHitOnly===!0){let l=this.raycastFirst(vh,s,o,a);l=xp(l,t,e),l&&n.push(l)}else{let l=this.raycast(vh,s,o,a);for(let c=0,u=l.length;c<u;c++){let f=xp(l[c],t,e);f&&n.push(f)}}return n}refit(t=null){return(this.indirect?mx:ox)(this,t)}raycast(t,e=xi,n=0,s=1/0){let r=this._roots,o=[],a=this.indirect?gx:ux;for(let l=0,c=r.length;l<c;l++)a(this,l,e,t,o,n,s);return o}raycastFirst(t,e=xi,n=0,s=1/0){let r=this._roots,o=null,a=this.indirect?xx:hx;for(let l=0,c=r.length;l<c;l++){let u=a(this,l,e,t,n,s);u!=null&&(o==null||u.distance<o.distance)&&(o=u)}return o}intersectsGeometry(t,e){let n=!1,s=this._roots,r=this.indirect?yx:dx;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){let e=In.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?cx:rx});return In.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=In.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=In.getPrimitive(),u=t.geometry.index,f=t.geometry.attributes.position;if(r){if(!(t instanceof i))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let h=(d,p,_,m,g,y,S,v)=>{for(let w=_,T=_+m;w<T;w++){let x=t.resolveTriangleIndex(w);Ne(c,x*3,u,f),c.a.applyMatrix4(e),c.b.applyMatrix4(e),c.c.applyMatrix4(e),c.needsUpdate=!0;for(let M=d,A=d+p;M<A;M++){let b=this.resolveTriangleIndex(M);if(Ne(o,b*3,a,l),o.needsUpdate=!0,r(o,c,b,x,g,y,S,v))return!0}}return!1};if(s){let d=s;s=function(p,_,m,g,y,S,v,w){return d(p,_,m,g,y,S,v,w)?!0:h(p,_,m,g,y,S,v,w)}}else s=h}return super.bvhcast(t,e,{intersectsRanges:s})}intersectsBox(t,e){return yh.set(t.min,t.max,e),yh.needsUpdate=!0,this.shapecast({intersectsBounds:n=>yh.intersectsBox(n),intersectsTriangle:n=>yh.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?vx:px)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return K0(this,t,e,n,s)}};var j3=parseInt("188")>=166,Po={Mesh:re.prototype.raycast,Line:bs.prototype.raycast,LineSegments:Kr.prototype.raycast,LineLoop:jr.prototype.raycast,Points:Qr.prototype.raycast,BatchedMesh:ga.prototype.raycast},dn=new re,Sh=[];function wx(i,t){if(this.isBatchedMesh)kw.call(this,i,t);else{let{geometry:e}=this;if(e.boundsTree)e.boundsTree.raycastObject3D(this,i,t);else{let n;if(this instanceof re)n=Po.Mesh;else if(this instanceof Kr)n=Po.LineSegments;else if(this instanceof jr)n=Po.LineLoop;else if(this instanceof bs)n=Po.Line;else if(this instanceof Qr)n=Po.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,i,t)}}}function kw(i,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,r=this.matrixWorld;dn.material=this.material,dn.geometry=this.geometry;let o=dn.geometry.boundsTree,a=dn.geometry.drawRange;dn.geometry.boundingSphere===null&&(dn.geometry.boundingSphere=new Ze);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let u=n[l].geometryIndex;if(dn.geometry.boundsTree=e[u],this.getMatrixAt(l,dn.matrixWorld).premultiply(r),!dn.geometry.boundsTree){this.getBoundingBoxAt(u,dn.geometry.boundingBox),this.getBoundingSphereAt(u,dn.geometry.boundingSphere);let f=s[u];dn.geometry.setDrawRange(f.start,f.count)}dn.raycast(i,Sh);for(let f=0,h=Sh.length;f<h;f++){let d=Sh[f];d.object=this,d.batchId=l,t.push(d)}Sh.length=0}dn.geometry.boundsTree=o,dn.geometry.drawRange=a,dn.material=null,dn.geometry=null}else Po.BatchedMesh.call(this,i,t)}var Vw={area:0,text:1,arrow:2,scatter:3,pin:4},Tx=i=>i.stand?4:i.kind==="shape"?0:Vw[i.kind];function bh(i){let t=i.filter(e=>Number.isFinite(e.z)).sort((e,n)=>e.z-n.z);for(let e of i)if(!Number.isFinite(e.z)){let n=t.length;for(;n&&Tx(t[n-1])>Tx(e);)n--;t.splice(n,0,e)}return t.forEach((e,n)=>{e.z=n}),t}function Ax(i,t,e,n){let s=bh(i),r=s.indexOf(t),o=s.length-1;if(e==="front")return r<o?o:null;if(e==="back")return r>0?0:null;let a=e==="up"?1:-1;for(let l=r+a;l>=0&&l<=o;l+=a)if(n(t,s[l]))return l;return null}function Ex(i,t,e){let n=bh(i);n.splice(n.indexOf(t),1),n.splice(e,0,t),n.forEach((s,r)=>{s.z=r})}var vp=i=>i.alias?"":i.key,Cx=i=>{let t={};for(let e in i||{})t[e]=new Set(i[e]);return t};function ls(i){if(i.lines)return i.lines;let t=0;for(let s of i.parts)s.e0=t,t+=s.edges.length/6;let e=new Float32Array(t*6),n=new Uint32Array(t);return i.parts.forEach((s,r)=>{let o=s.edges.length;for(let a=0;a<o;a++)e[s.e0*6+a]=s.edges[a];n.fill(r,s.e0,s.e0+o/6)}),i.lines={n:t,pos:e,part:n,id:s=>{let r=i.parts[n[s]];return r.edgeIds[s-r.e0]}}}function Rx(i,t,e,n){let s=ls(i),r={};for(let a of e){let l=vp(i.parts[s.part[a]]);(r[l]=r[l]||[]).push(s.id(a))}let o={...t};for(let a in r){let l=new Set(o[a]);for(let c of r[a])n?l.add(c):l.delete(c);l.size?o[a]=[...l]:delete o[a]}return o}var Io=(i,t)=>(i=Math.imul(i^t,2654435761),i^i>>>15),wh=(i,t,e=0)=>{let n=Math.round(i[t]*1e3),s=Math.round(i[t+1]*1e3),r=Math.round(i[t+2]*1e3);return(Io(Io(Io(e+17,n),s),r)>>>6)*67108864+(Io(Io(Io(e+9176,r),n),s)>>>6)},yp=(i,t,e)=>wh(i,t*6,e)+wh(i,t*6+3,e),Px=(i,t)=>{let e=i[t*6+3]-i[t*6],n=i[t*6+4]-i[t*6+1],s=i[t*6+5]-i[t*6+2],r=Math.hypot(e,n,s)||1e-9;return[e/r,n/r,s/r,r]};function Ix(i){let t=16;for(;t<i*2;)t*=2;let e=new Float64Array(t),n=new Int32Array(t).fill(-1),s=0,r=o=>{let a=o%4294967291&t-1;for(;n[a]>=0&&e[a]!==o;)a=a+1&t-1;return a};return{get:o=>n[r(o)],add:o=>{let a=r(o);return n[a]<0&&(e[a]=o,n[a]=s++),n[a]}}}function Hw(i){if(i.end)return i;let t=i.n*2,e=Ix(t);i.end=new Int32Array(t),i.head=new Int32Array(t).fill(-1),i.next=new Int32Array(t);for(let n=0;n<t;n++){let s=e.add(wh(i.pos,n*3,i.part[n>>1]));i.end[n]=s,i.next[n]=i.head[s],i.head[s]=n}return i}function Mp(i,t,e=()=>!0){let n=Hw(i).pos,s=[t],r=new Set(s);for(let o of[0,1]){let a=t,l=o;for(;;){let c=-1,u=-2,f=0,h=a*6,d=l?1:-1,p=(n[h+3]-n[h])*d,_=(n[h+4]-n[h+1])*d,m=(n[h+5]-n[h+2])*d,g=Math.sqrt(p*p+_*_+m*m)||1e-9;for(let y=i.head[i.end[a*2+l]];y>=0;y=i.next[y]){let S=y>>1;if(S===a||!e(S))continue;f++;let v=S*6,w=y&1?-1:1,T=(n[v+3]-n[v])*w,x=(n[v+4]-n[v+1])*w,M=(n[v+5]-n[v+2])*w,A=(p*T+_*x+m*M)/(g*(Math.sqrt(T*T+x*x+M*M)||1e-9));A>u&&(u=A,c=y)}if(c<0||u<(f===1?.855:.9999)||r.has(c>>1))break;a=c>>1,l=c&1?0:1,r.add(a),s.push(a)}}return s}function Sp(i,t,e){let n=new Set(t);for(let s of t.slice(0,60)){let r=i.pos,o=s*6,a=Px(r,s);for(let l of e){if(n.has(l))continue;let c=!0;for(let u of[l*6,l*6+3]){let f=r[u]-r[o],h=r[u+1]-r[o+1],d=r[u+2]-r[o+2],p=f*a[0]+h*a[1]+d*a[2];if(p<-.002||p>a[3]+.002||Math.hypot(f-p*a[0],h-p*a[1],d-p*a[2])>.002){c=!1;break}}c&&n.add(l)}}return[...n]}function Lx(i,t,e){let n=new Set(t.map(r=>yp(i.pos,r))),s=new Set(t);for(let r of e)n.has(yp(i.pos,r))&&s.add(r);return[...s]}function Nx(i){let t=ls(i);if(t.kind)return t;let e=t.n,n=i.pos,s=Ix(e),r=new Int32Array(e),o=new Int32Array(e).fill(-1),a=new Uint8Array(e),l=new Float32Array(e*3),c=new Uint8Array(e);for(let _=0;_<e;_++)r[_]=s.add(yp(t.pos,_,t.part[_]));let u=new Int32Array(e).fill(-1),f=[0,0,0];for(let _=0;_<i.tris;_++){let m=_*9,g=i.triFace[_],y=i.faces[g],S=!1,v,w,T;for(let x=0;x<3;x++)f[x]=wh(n,m+x*3,y.part);for(let x=0;x<3;x++){let M=s.get(f[x]+f[(x+1)%3]);if(!(M<0||u[M]===g||o[M]===g)){if(u[M]=g,!S){S=!0;let A=n[m+3]-n[m],b=n[m+4]-n[m+1],P=n[m+5]-n[m+2],R=n[m+6]-n[m],I=n[m+7]-n[m+1],D=n[m+8]-n[m+2];v=b*D-P*I,w=P*R-A*D,T=A*I-b*R;let U=Math.sqrt(v*v+w*w+T*T)||1e-9;v/=U,w/=U,T/=U}a[M]?a[M]===1&&(c[M]=+(i.faces[o[M]].color===y.color&&Math.abs(l[M*3]*v+l[M*3+1]*w+l[M*3+2]*T)>.99999)):(o[M]=g,l[M*3]=v,l[M*3+1]=w,l[M*3+2]=T),a[M]<3&&a[M]++}}}let h=new Uint8Array(e),d=new Float32Array(e),p=new Uint8Array(e);for(let _=0;_<e;_++){let m=r[_];h[_]=a[m]?a[m]===2&&c[m]?2:0:1}for(let _=0;_<e;_++)if(!p[_]){let m=Mp(t,_),g=0;for(let y of m)g+=Px(t.pos,y)[3];for(let y of m)p[y]||(p[y]=1,d[y]=g)}return t.kind=h,t.len=d,t}var bp={arrow:"\u05D7\u05E6\u05D9\u05DD",area:"\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05E0\u05D9\u05DD",shape:"\u05E6\u05D5\u05E8\u05D5\u05EA",tree:"\u05E2\u05E6\u05D9\u05DD",man:"\u05D0\u05E0\u05E9\u05D9\u05DD",pin:"\u05D0\u05D9\u05D9\u05E7\u05D5\u05E0\u05D9\u05DD",text:"\u05D8\u05E7\u05E1\u05D8\u05D9\u05DD"},Dx="m:",Th=i=>"d:"+(i.kind==="scatter"?i.what:i.kind),vi=(i,t)=>!!(i.off||t&&t[Th(i)]);function Ux(i,t={}){let e=i.layers.map(s=>!!t["m:"+s]),n=!!t[Dx];return(s,r=-1)=>r<0&&!s.layers.length?n:r>=0&&e[r]||s.layers.some(o=>e[o])}function Fx(i){let t=new Set,e=(n,s)=>{s>=0&&t.add(s),n.layers.forEach(r=>t.add(r)),s<0&&!n.layers.length&&t.add(-1)};return i.faces.forEach(n=>e(i.parts[n.part],n.layer)),i.parts.forEach(n=>{n.edgeLayers&&n.edgeLayers.forEach(s=>e(n,s))}),[...i.layers.map((n,s)=>[s,"m:"+n,n]),[-1,Dx,"\u05DC\u05DC\u05D0 \u05E9\u05DB\u05D1\u05D4"]].filter(n=>t.has(n[0])).map(n=>n.slice(1))}var cs=(i,t,e)=>new L(i,t,e);function zx(i){let t=[0];for(let s=1;s<i.length;s++)t.push(t[s-1]+i[s].distanceTo(i[s-1]));let e=t[t.length-1],n=s=>{let r=1;for(;r<i.length-1&&t[r]<=s*e;)r++;return r};return{getLength:()=>e,getPointAt:s=>{let r=n(s);return i[r-1].clone().lerp(i[r],(s*e-t[r-1])/(t[r]-t[r-1]))},getTangentAt:s=>{let r=n(s);return i[r].clone().sub(i[r-1]).normalize()}}}var Fs=(i,t)=>i.straight||(i.pts[t][3]?i.pts[t][3]===1:i.kind==="area");function Tp(i,t,e,n){let s=i.length,r=[];return i.forEach((o,a)=>{if(t[a]||!e||s<3||!n&&(!a||a===s-1))return r.push(o);let l=i[(a+s-1)%s],c=i[(a+1)%s],u=Math.min(o.distanceTo(l),o.distanceTo(c))/2*e;if(u<.001)return r.push(o);let f=o.clone().addScaledVector(l.clone().sub(o).normalize(),u),h=o.clone().addScaledVector(c.clone().sub(o).normalize(),u);for(let d=0;d<=16;d++){let p=d/16;r.push(f.clone().multiplyScalar((1-p)*(1-p)).addScaledVector(o,2*p*(1-p)).addScaledVector(h,p*p))}}),r.filter((o,a)=>!a||o.distanceTo(r[a-1])>.001)}function Ap({pts:i,w:t,heads:e,from:n,to:s,flat:r,lift:o,grow:a=0}){if(i.length<2)return null;let l=zx(i),c=l.getLength(),u=Math.min(t*1.25,c*.3),f=u*1.75,h=e===2?f:0,d=e?c-f:c,p=t/2+a,_=[],m=[],g=[],y=[],S=new kt,v=cs(0,1,0),w=I=>{if(r)return r.clone();let D=I.clone().cross(v).setY(0);return D.lengthSq()<1e-8?cs(1,0,0):D.normalize()},T=(I,D,U,B)=>{let k=Ja.clamp(I/c,0,1),q=l.getTangentAt(k),W=l.getPointAt(k).addScaledVector(q,I-k*c);W.y+=o,B=B||w(q),S.lerpColors(n,s,Math.min(1,(e===2?Math.abs(k-.5)*2:k)*1.2));for(let J of[-1,1])_.push(W.x+B.x*D*J,W.y+B.y*D*J,W.z+B.z*D*J),m.push(S.r,S.g,S.b),g.push((I-h)/t,J*D/t,U?1:0)},x=I=>{let D=_.length/3;I.forEach(U=>T(...U));for(let U=1;U<I.length;U++){let B=D+U*2;y.push(B-2,B-1,B,B-1,B+1,B)}},M=[],A=[],b=0;for(let I=1;I<i.length-1;I++){if(b+=i[I].distanceTo(i[I-1]),b<=h||b>=d)continue;let D=w(i[I].clone().sub(i[I-1]).normalize()),U=w(i[I+1].clone().sub(i[I]).normalize()),B=D.clone().add(U),k=Math.sqrt(Math.max(0,(1+D.dot(U))/2));if(k<.3){M.push([b-.001,p,!1,D],[b+.001,p,!1,U]),A.push([b,p]);continue}M.push([b,p,!1,B.normalize().multiplyScalar(1/k)]),A.push([b,p*Math.sqrt(1-k*k)/k])}let P=I=>A.every(([D,U])=>Math.abs(I-D)>U+.001);for(let I=0;I<=40;I++){let D=h+(d-h)*I/40;(!I||I===40||P(D))&&M.push([D,p,!1])}a&&(e||M.push([c+a,p,!1]),e!==2&&M.push([-a,p,!1])),x(M.sort((I,D)=>I[0]-D[0])),e&&x([[d-a,u+a*1.9,!0],[c+a*2,.001,!0]]),e===2&&x([[-a*2,.001,!0],[h+a,u+a*1.9,!0]]);let R=new ye;return R.setAttribute("position",new Vt(_,3)),R.setAttribute("color",new Vt(m,3)),R.setAttribute("ds",new Vt(g,3)),R.setIndex(y),R}var Gw=i=>{let t=2166136261;for(let e of i)t=Math.imul(t^e.charCodeAt(0),16777619);return()=>(t=Math.imul(t^t>>>15,2246822507)+2654435769|0,(t>>>0)/4294967296)};function kx(i,t){let e=Gw(i.id),n=i.what==="tree",s=[],r=t.length>1?zx(t.filter((f,h)=>!h||f.distanceTo(t[h-1])>.001)):null,o=r?r.getLength():0,a=o?Math.min(1500,Math.max(1,Math.round(o/i.gap))):0;for(let f=0;f<=a;f++){let h=a?r.getPointAt(f/a):t[0].clone(),d=a?i.gap:0;n?(h.x+=(e()-.5)*d*.15,h.z+=(e()-.5)*d*.15):(h.x+=(e()-.5)*d*1.6,h.z+=(e()-.5)*d*1.6),s.push(new Rt().compose(h,new si().setFromAxisAngle(cs(0,1,0),e()*6.28),cs(1,1,1).multiplyScalar(i.h*(n?.8+e()*.4:.93+e()*.14))))}let l=(f,h,d,p)=>new Ca(p,2).translate(f,h,d),c=(f,h,d,p,_,m)=>new ir(d,p,_,7).rotateX(m*3).translate(f,h,0);return(n?[[new ir(.022,.026,.5,8).translate(0,.25,0),!1],[new Pa(.29,22,16).translate(0,.71,0),!0]]:[[c(-.055,.24,.032,.024,.48,.05),!0],[c(.055,.24,.032,.024,.48,-.05),!0],[new ir(.1,.068,.37,10).scale(1,1,.62).translate(0,.645,0),!0],[l(0,.845,0,.082).scale(1,1,.62).translate(0,-.03,0),!0],[l(0,.93,0,.062),!0],[c(-.118,.64,.026,.02,.36,-.06),!0],[c(.118,.64,.026,.02,.36,.06),!0]]).map(([f,h])=>{let d=new pa(f,new gi({color:h?i.color:"#5d524a"}),s.length);return s.forEach((p,_)=>d.setMatrixAt(_,p)),d.castShadow=d.receiveShadow=!0,d})}function Ep(i,t,[e,n,s],r,o){let a=document.createElement("canvas"),l=a.getContext("2d"),c=160,u=`600 ${c}px "Segoe UI",Arial,sans-serif`;l.font=u,a.width=Math.min(8e3,Math.ceil(l.measureText(i.text).width)+40),a.height=c*1.4,l.font=u,l.textAlign="center",l.textBaseline="middle",l.direction=/[\u0590-\u06ff]/.test(i.text)?"rtl":"ltr",l.fillStyle="#fff",l.fillText(i.text,a.width/2,a.height/2,a.width);let f=new nr(a),h=r*1.4,d=h*a.width/a.height,p=[];f.anisotropy=8;let _=(m,g)=>{let y=new re(m,g);y.matrixAutoUpdate=!1,y.matrix.makeBasis(e,n,s).setPosition(t),y.matrixWorld.copy(y.matrix),y.receiveShadow=!0,p.push(y)};if(i.plate){let m=d/2+h*.1,g=h/2,y=h*.16,S=new no;S.moveTo(y-m,-g),S.lineTo(m-y,-g),S.quadraticCurveTo(m,-g,m,y-g),S.lineTo(m,g-y),S.quadraticCurveTo(m,g,m-y,g),S.lineTo(y-m,g),S.quadraticCurveTo(-m,g,-m,g-y),S.lineTo(-m,y-g),S.quadraticCurveTo(-m,-g,y-m,-g),_(new Ra(S,6),new o({color:i.bg,transparent:!0,depthWrite:!1}))}return _(new Fi(d,h),new o({map:f,color:i.color,transparent:!0,depthWrite:!1})),p}var Xi=(i,t,e,n)=>{i.beginPath(),i.arc(t,e,n,0,7),i.fill()},hl=(i,t)=>i.fill(new Path2D(t),"evenodd"),Ah=(i,t,e)=>{i.lineWidth=e,i.lineJoin="round",i.stroke(new Path2D(t))},Ox=(i,t)=>{let e=62,n=()=>(i.font=`700 ${e}px "Segoe UI",Arial,sans-serif`,i.measureText(t)),s=n();s.width>78&&(e*=78/s.width,s=n()),i.textAlign="center",i.textBaseline="alphabetic",i.fillText(t,0,(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2)},Eh={},Cp=i=>Promise.all((i||[]).filter(t=>!Eh[t.id]).map(t=>new Promise(e=>{let n=new Image;n.onload=()=>{Eh[t.id]={i:n,tint:t.tint},e()},n.onerror=e,n.src=t.src})));async function Vx(i){let t=await new Promise((d,p)=>{let _=new FileReader;_.onload=()=>d(_.result),_.onerror=p,_.readAsDataURL(i)}),e=await new Promise((d,p)=>{let _=new Image;_.onload=()=>d(_),_.onerror=p,_.src=t}),n=160,s=document.createElement("canvas"),r=s.getContext("2d"),o=e.naturalWidth||n,a=e.naturalHeight||n,l=n/Math.max(o,a);s.width=s.height=n,r.drawImage(e,(n-o*l)/2,(n-a*l)/2,o*l,a*l);let c=r.getImageData((n-o*l)/2,(n-a*l)/2,Math.max(1,Math.floor(o*l)),Math.max(1,Math.floor(a*l))).data,u=0,f=[255,255,255],h=[0,0,0];for(let d=0;d<c.length;d+=4)if(c[d+3]<30)u++;else if(c[d+3]>200)for(let p=0;p<3;p++)f[p]=Math.min(f[p],c[d+p]),h[p]=Math.max(h[p],c[d+p]);return{name:i.name.replace(/\.[^.]*$/,"").slice(0,40),src:s.toDataURL("image/png"),tint:u>c.length/4*.05&&h.every((d,p)=>d-f[p]<40)}}function Ww(i,{i:t,tint:e},n){if(!e){i.beginPath(),i.arc(0,0,53,0,7),i.clip(),i.drawImage(t,-53,-53,106,106);return}let s=document.createElement("canvas"),r=s.getContext("2d");s.width=s.height=160,r.drawImage(t,0,0),r.globalCompositeOperation="source-in",r.fillStyle=n,r.fillRect(0,0,160,160),i.drawImage(s,-36,-36,72,72)}var Us={person:["\u05D0\u05D3\u05DD",i=>{Xi(i,0,-24,9),Xi(i,0,-3,10),i.fillRect(-10,-3,20,17),i.fillRect(-8,8,7,26),i.fillRect(1,8,7,26)}],car:["\u05E8\u05DB\u05D1",i=>{i.beginPath(),[[-31,12],[-31,-1],[-20,-4],[-11,-17],[12,-17],[21,-4],[31,0],[31,12]].forEach((t,e)=>e?i.lineTo(...t):i.moveTo(...t)),i.fill(),Xi(i,-17,13,7.5),Xi(i,17,13,7.5)}],tree:["\u05E2\u05E5",i=>{Xi(i,0,-16,14),Xi(i,-12,-3,12),Xi(i,12,-3,12),i.fillRect(-3,2,6,28)}],sun:["\u05E9\u05DE\u05E9",i=>{Xi(i,0,0,13);for(let t=0;t<8;t++){let e=t*Math.PI/4;i.beginPath(),i.moveTo(20*Math.cos(e),20*Math.sin(e)),i.lineTo(29*Math.cos(e),29*Math.sin(e)),i.stroke()}}],wind:["\u05E8\u05D5\u05D7",i=>{for(let[t,e,n]of[[-9,12,9],[3,20,9]])i.beginPath(),i.moveTo(-28,t),i.lineTo(e,t),i.arc(e,t-n,n,Math.PI/2,-Math.PI*.8,!0),i.stroke();i.beginPath(),i.moveTo(-28,15),i.lineTo(8,15),i.arc(8,23,8,-Math.PI/2,Math.PI*.7),i.stroke()}],entry:["\u05DB\u05E0\u05D9\u05E1\u05D4",i=>{i.beginPath(),[[-22,-13],[0,20],[22,-13]].forEach((t,e)=>e?i.lineTo(...t):i.moveTo(...t)),i.closePath(),i.fill()}],bus:["\u05D0\u05D5\u05D8\u05D5\u05D1\u05D5\u05E1",i=>{hl(i,"M-27-19H27a4 4 0 0 1 4 4V13H-31V-15a4 4 0 0 1 4-4zM-25-13V-1H-11V-13zM-7-13V-1H7V-13zM11-13V-1H25V-13z"),Xi(i,-17,14,6.5),Xi(i,17,14,6.5)}],train:["\u05E8\u05DB\u05D1\u05EA",i=>{hl(i,"M-11-29H11a9 9 0 0 1 9 9V9a9 9 0 0 1-9 9H-11a9 9 0 0 1-9-9V-20a9 9 0 0 1 9-9zM-13-20V-4H13V-20zM-14 7a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0zM7 7a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0z"),Ah(i,"M-9 20L-17 30M9 20L17 30M-13 25H13",4)}],bike:["\u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD",i=>Ah(i,"M-30 9a11 11 0 1 0 22 0a11 11 0 1 0-22 0zM8 9a11 11 0 1 0 22 0a11 11 0 1 0-22 0zM-19 9L-9-9H12L0 9H-19M-11-15L0 9M19 9L10-18H18M-16-16H-6",4)],moto:["\u05D0\u05D5\u05E4\u05E0\u05D5\u05E2",i=>{Ah(i,"M-29 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0zM11 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0zM20 12L8-19H0",5),hl(i,"M-30-7H-9L-3-12H11L15 0L5 12H-8L-15 1H-26z")}],leaf:["\u05E2\u05DC\u05D4",i=>{hl(i,"M-17 19C-32-10-6-27 27-27C28 6 10 28-12 20L9-7z"),Ah(i,"M-13 18L-23 29",5)}],building:["\u05D1\u05E0\u05D9\u05D9\u05DF",i=>hl(i,"M-18-29H18V28H5V15H-5V28H-18zM-11-22V-15H-4V-22zM4-22V-15H11V-22zM-11-10V-3H-4V-10zM4-10V-3H11V-10zM-11 2V9H-4V2zM4 2V9H11V2z")],star:["\u05DB\u05D5\u05DB\u05D1",i=>{i.beginPath();for(let t=0;t<10;t++){let e=t*Math.PI/5-Math.PI/2,n=t%2?13:32;i.lineTo(n*Math.cos(e),2+n*Math.sin(e))}i.closePath(),i.fill()}],money:["\u05DB\u05E1\u05E3",i=>Ox(i,"\u20AA")],letter:["\u05D0\u05D5\u05EA",(i,t)=>Ox(i,t.letter||"\u05D0")]},wp=i=>{let t=parseInt(i.slice(1),16);return(t>>16)*.3+(t>>8&255)*.59+(t&255)*.11>170};function Ch(i,t){let e=i.fill||(t?i.color:"#ffffff"),n=i.line||(t?"#ffffff":i.color),s=[!i.noFill&&e,!i.noLine&&n,i.color,"#1f2a33"].find(r=>r&&!wp(r));return{fill:e,line:n,sign:i.noFill||wp(e)?!i.noLine&&!wp(n)?n:s:"#ffffff",stem:s}}function Rh(i,t,{fill:e,line:n,sign:s,letter:r}){i.save(),i.translate(i.canvas.width/2,i.canvas.height/2),i.scale(i.canvas.width/128,i.canvas.width/128),i.beginPath(),i.arc(0,0,57,0,7),e&&(i.fillStyle=e,i.fill()),n&&(i.lineWidth=4,i.strokeStyle=n,i.stroke()),i.fillStyle=i.strokeStyle=s,i.lineWidth=5,i.lineCap="round",Us[t]?Us[t][1](i,{letter:r}):Eh[t]&&Ww(i,Eh[t],s),i.restore()}var Bx=(i,t=0)=>Array.from({length:i},(e,n)=>[Math.cos(t+n*2*Math.PI/i)/2,Math.sin(t+n*2*Math.PI/i)/2]),Ph={rect:["\u05DE\u05DC\u05D1\u05DF",[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]],circle:["\u05E2\u05D9\u05D2\u05D5\u05DC",Bx(72)],tri:["\u05DE\u05E9\u05D5\u05DC\u05E9",[[-.5,-.433],[.5,-.433],[0,.433]]],hex:["\u05DE\u05E9\u05D5\u05E9\u05D4",Bx(6)],half:["\u05D7\u05E6\u05D9 \u05E2\u05D9\u05D2\u05D5\u05DC",Array.from({length:37},(i,t)=>[Math.cos(t*Math.PI/36)/2,Math.sin(t*Math.PI/36)/2-.2])],cross:["\u05E4\u05DC\u05D5\u05E1",[[-.17,-.5],[.17,-.5],[.17,-.17],[.5,-.17],[.5,.17],[.17,.17],[.17,.5],[-.17,.5],[-.17,.17],[-.5,.17],[-.5,-.17],[-.17,-.17]]]};function Hx(i){if(i.y>.98||i.lengthSq()<.5)return[cs(1,0,0),cs(0,0,-1),cs(0,1,0)];let t=Math.abs(i.y)>.98?cs(0,0,1):cs(0,1,0).addScaledVector(i,-i.y).normalize();return[t.clone().cross(i),t,i]}function Rp(i,t,[e,n,s]){let r=(i.rot||0)*Math.PI/180,o=Math.cos(r),a=Math.sin(r),l=Ph[i.shape][1].map(([p,_])=>(p*=i.w,_*=i.d,[p*o-_*a,p*a+_*o])),c=p=>{let _=l[p%l.length];return t.clone().addScaledVector(e,_[0]).addScaledVector(n,_[1])},u=[],f=[],h=[];for(let p of Li.triangulateShape(l.map(_=>new rt(..._)),[]))for(let _ of p)u.push(...c(_).toArray()),f.push(s.x,s.y,s.z);l.forEach((p,_)=>h.push(...c(_).toArray(),...c(_+1).toArray()));let d=new ye;return d.setAttribute("position",new Vt(u,3)),d.setAttribute("normal",new Vt(f,3)),{body:d,lines:h,low:-Math.min(...l.map(p=>p[1]))}}var $t=(i,t,e)=>new L(i,t,e),Kn=i=>new kt(i),Os=Kn("#ffffff"),Xw=`varying vec2 v;uniform sampler2D dep,nor;uniform mat4 P,Pi;uniform float radius,seed,rows;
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
  gl_FragColor=vec4(o/8.*keep,0.,0.,1.);}`,qw=`uniform sampler2D dep,nor,cut;uniform mat4 P,Pi;uniform vec2 res;uniform float r,seed,wob,cell,cuts;uniform vec3 color;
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
}`,fl=(i,t)=>{let e=1,n=0;for(;i;)e/=t,n+=e*(i%t),i=Math.floor(i/t);return n},Yw=192,Ih=class{constructor(t){this.cv=t,this.gl=new Xu({canvas:t,preserveDrawingBuffer:!0}),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=rr,this.scene=new er,this.scene.background=Os.clone(),this.sun=new Ua(16777215,1),this.sun.castShadow=!0;let e=this.gl.capabilities.maxTextureSize>=8192?4096:2048;this.sun.shadow.mapSize.set(e,e),this.amb=new Fa(16777215,1),this.scene.add(this.sun,this.sun.target,this.amb),this.base=new Ii,this.marks=new Ii,this.scene.add(this.base,this.marks),this.ray=new Ba,this.n=0,this.samples=this.max=+new URLSearchParams(location.search).get("n")||Yw;let n="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";this.blend=new sn({depthTest:!1,vertexShader:n,uniforms:{a:{value:null},b:{value:null},k:{value:1}},fragmentShader:"varying vec2 v;uniform sampler2D a,b;uniform float k;void main(){gl_FragColor=mix(texture2D(a,v),texture2D(b,v),k);}"}),this.out=new sn({depthTest:!1,vertexShader:n,uniforms:{a:{value:null},fade:{value:1}},fragmentShader:`varying vec2 v;uniform sampler2D a;uniform float fade;void main(){float s=1.42-1.12*fade,f=fade>0.?smoothstep(s,s+.18+.24*fade,length((v-.5)*2.)):0.;gl_FragColor=vec4(mix(min(texture2D(a,v).rgb,1.),vec3(1.),f),1.);
#include <colorspace_fragment>
}`}),this.solid=new er,this.aoU={aoMap:{value:null},aoRes:{value:new rt(1,1)},aoK:{value:0}},this.solidU={solidMap:{value:null},solidRes:this.aoU.aoRes},this.aoMat=new sn({depthTest:!1,vertexShader:n,fragmentShader:Xw,uniforms:{dep:{value:null},nor:{value:null},P:{value:null},Pi:{value:null},radius:{value:1},seed:{value:0},rows:{value:1}}}),this.quad=new ju(this.blend),this.acc=[]}dispose(t){t.traverse(e=>{e.isInstancedMesh&&e.dispose(),!e.isSprite&&e.geometry&&e.geometry.dispose(),e.material&&(e.material.map&&e.material.map.dispose(),e.material.dispose())}),t.clear()}flat(t){let e=t.onBeforeCompile,n=t.customProgramCacheKey();return Object.assign(t,{transparent:!0,depthTest:!1,depthWrite:!1}),t.onBeforeCompile=s=>{e.call(t,s),Object.assign(s.uniforms,this.solidU),s.fragmentShader=`uniform sampler2D solidMap;uniform vec2 solidRes;
`+s.fragmentShader.replace("void main() {",`void main() {
if(gl_FragCoord.z>texture2D(solidMap,gl_FragCoord.xy/solidRes).r)discard;`)},t.customProgramCacheKey=()=>"flat"+n,t}textured(t){t.vertexShader=`attribute vec2 aU;attribute vec2 aT;attribute vec3 aF;varying vec2 vU;varying vec2 vT;varying vec3 vF;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vU=aU;vT=aT;vF=aF;`),t.fragmentShader=`varying vec2 vU;varying vec2 vT;varying vec3 vF;
`+rf+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(vT.x>-.5)diffuseColor.rgb=mix(diffuseColor.rgb,vF,pattern(floor(vT.x+.5),vU/vT.y));`)}patternPics(t,e,n){let s=n.length,r=48,o=new Je(r*s,r,{depthBuffer:!1}),a=new Uint8Array(r*s*r*4),l=f=>{let h=parseInt(f.slice(1),16);return new L((h>>16)/255,(h>>8&255)/255,(h&255)/255)};this.sampler||(this.sampler=new sn({uniforms:{n:{value:1},fg:{value:null},bg:{value:null}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform float n;uniform vec3 fg,bg;"+rf+"void main(){float id=floor(u.x*n),m=0.;vec2 p=vec2(fract(u.x*n),u.y)*3.2;for(int i=0;i<16;i++)m+=pattern(id,p+vec2(mod(float(i),4.),floor(float(i)/4.))/4.*3.2/48.+.02);gl_FragColor=vec4(mix(bg,fg,m/16.),1.);}"}));let c=this.sampler.uniforms;c.n.value=Object.keys(xs).length,c.fg.value=l(t),c.bg.value=l(e),this.quad.material=this.sampler;let u=this.gl.getRenderTarget();this.gl.setRenderTarget(o),this.quad.render(this.gl),this.gl.readRenderTargetPixels(o,0,0,r*s,r,a),this.gl.setRenderTarget(u),o.dispose(),n.forEach((f,h)=>{f.width=f.height=r;let d=f.getContext("2d"),p=d.createImageData(r,r);for(let _=0;_<r;_++)p.data.set(a.subarray((_*r*s+h*r)*4,(_*r*s+h*r+r)*4),(r-1-_)*r*4);d.putImageData(p,0,0)})}shaded(t,e,n=""){return t.onBeforeCompile=s=>{Object.assign(s.uniforms,this.aoU),s.fragmentShader=`uniform sampler2D aoMap;uniform vec2 aoRes;uniform float aoK;
`+s.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
{float o=aoK*texture2D(aoMap,gl_FragCoord.xy/aoRes).r;gl_FragColor.rgb*=exp(-o*vec3(2.1,2.2,2.25));}`),e&&e(s)},t.customProgramCacheKey=()=>"ao"+(n||!!e),t}setModel(t){this.m=t;let e=new ye;e.setAttribute("position",new Re(t.pos,3)),this.pick=null,t.tris&&(e.boundsTree=new Mh(e),this.pick=new re(e,new Ui({side:We})),this.pick.raycast=wx),this.diag=t.tris?Math.hypot(t.max[0]-t.min[0],t.max[1]-t.min[1],t.max[2]-t.min[2]):100}setCamera(t){this.camData=t;let e=.0254,n=this.m.origin,s=f=>$t(f[0]*e-n[0],f[2]*e-n[2],-(f[1]*e-n[1])),r=s(t.eye),o=s(t.target),a=$t(t.up[0],t.up[2],-t.up[1]),l=t.w/t.h,c=o.clone().sub(r).normalize(),u=this.m.tris?$t(...[0,1,2].map(f=>(this.m.min[f]+this.m.max[f])/2)):$t(0,0,0);if(t.persp){let f=r.distanceTo(u)+this.diag*2+10;this.cam=new An(t.fov,l,Math.max(.1,f/2e4),f),this.cam.position.copy(r);let h=this.m.tris?Math.max(1,u.clone().sub(r).dot(c)):r.distanceTo(o);this.unit=2*Math.tan(t.fov*Math.PI/360)*h/100,this.focus=r.clone().addScaledVector(c,h)}else{let f=t.height*e/2,h=this.diag*1.5+10,d=r.clone().addScaledVector(c,u.clone().sub(r).dot(c)-h);this.cam=new ns(-f*l,f*l,f,-f,.01,h*2),this.cam.position.copy(d),this.unit=2*f/100,this.focus=d.clone().addScaledVector(c,h)}this.cam.up.copy(a),this.cam.lookAt(this.cam.position.clone().add(c)),this.cam.updateMatrixWorld(),this.cam.updateProjectionMatrix(),this.dir=c,this.reset()}resize(t,e,n){this.W=Math.max(2,Math.round(t)),this.H=Math.max(2,Math.round(e)),this.gl.setPixelRatio(n),this.gl.setSize(this.W,this.H,!1);let s=this.gl.getDrawingBufferSize(new rt),r={type:$n};[this.rt,this.pre,this.cutRT,this.ao,...this.acc].forEach(o=>o&&o.dispose()),this.pre=new Je(s.x,s.y,{...r,minFilter:ge,magFilter:ge,depthTexture:new mi(s.x,s.y,On)}),this.solidU.solidMap.value=this.pre.depthTexture,this.cutRT=new Je(s.x,s.y,{minFilter:ge,magFilter:ge,depthTexture:this.pre.depthTexture}),this.ao=new Je(s.x,s.y,{minFilter:ge,magFilter:ge,depthBuffer:!1}),this.aoU.aoMap.value=this.ao.texture,this.aoU.aoRes.value.copy(s),this.rt=new Je(s.x,s.y,r),this.acc=[0,1].map(()=>new Je(s.x,s.y,{...r,depthBuffer:!1})),this.reset()}reset(){this.n=0}look(t,e,n){let s=this.m.parts[t],r={},o=a=>{let l=n[a];l&&(r={...r,...l})};return s.alias?s.alias.forEach(o):s.key.split("/").reduce((a,l)=>{let c=a?a+"/"+l:l;return o(c),c},""),e!==null&&o(Lo(s,this.m.faces[e])),r}buildBase(t){let{m:e}=this,n=t.style,s=t.schemes[t.cur].paint,r=Object.fromEntries(t.fillTypes.map(A=>[A.id,A])),o=Ux(e,t.schemes[t.cur].hide);this.used=new Set,this.dispose(this.base),this.solid.children.forEach(A=>A.material.dispose()),this.solid.clear(),this.shift=[],this.cutScene&&this.dispose(this.cutScene),this.cutScene=null;let a=ls(e),l=Cx(t.cut),c=[];this.seen=[],this.seenCut=[];let u=Kn(n.base),f=e.faces.map((A,b)=>{let P=this.look(A.part,b,s),R=of(P.t,r),I=o(e.parts[A.part],A.layer)?"h":P.m||"";return I!=="h"&&P.t&&this.used.add(P.t),{mode:I,top:R?Kn(R.color):n.materials&&A.color>=0?new kt(A.color):u,grad:R&&R.grad,tex:R&&R.tex}});this.info=f;let h=[0,0];for(let A=0;A<e.tris;A++){let b=f[e.triFace[A]].mode;b!=="h"&&h[b==="x"?1:0]++}let d=f.some(A=>A.tex&&A.mode!=="h"),p=d&&om(e),_=[0,0],m=new Map,g=A=>{let b=m.get(A);return b||m.set(A,b=Kn(A)),b},y=h.map(A=>({p:new Float32Array(A*9),c:new Float32Array(A*9),n:new Float32Array(A*9),i:0,...d?{u:new Float32Array(A*6),t:new Float32Array(A*6).fill(-1),f:new Float32Array(A*9)}:{}})),S=$t(),v=$t(),w=$t(),T=u.clone().lerp(Os,.3),x=new kt;for(let A=0;A<e.tris;A++){let b=e.faces[e.triFace[A]],P=f[e.triFace[A]];if(P.mode==="h")continue;let R=y[P.mode==="x"?1:0],I=e.parts[b.part],D=A*9;S.fromArray(e.pos,D),v.fromArray(e.pos,D+3).sub(S),w.fromArray(e.pos,D+6).sub(S),v.cross(w).normalize();for(let U=0;U<3;U++){for(let B=0;B<3;B++)R.p[R.i+B]=e.pos[D+U*3+B];if(v.toArray(R.n,R.i),P.tex){let B=R.i/3*2;am(p,b.part,A,e.pos[D+U*3],e.pos[D+U*3+1],e.pos[D+U*3+2],I.y0,_),R.u[B]=_[0],R.u[B+1]=_[1],R.t[B]=sf(P.tex.p),R.t[B+1]=P.tex.s,g(P.tex.fg).toArray(R.f,R.i)}x.copy(P.top),P.grad&&I.y1-I.y0>.3&&x.lerpColors(T,P.top,(e.pos[D+U*3+1]-I.y0)/(I.y1-I.y0)),x.toArray(R.c,R.i),R.i+=3}}y.forEach((A,b)=>{if(!A.i)return;let P=new ye;P.setAttribute("position",new Re(A.p,3)),P.setAttribute("color",new Re(A.c,3)),P.setAttribute("normal",new Re(A.n,3)),d&&(P.setAttribute("aU",new Re(A.u,2)),P.setAttribute("aT",new Re(A.t,2)),P.setAttribute("aF",new Re(A.f,3)));let R=new re(P,new gi({vertexColors:!0,side:We,shadowSide:We,transparent:!!b,opacity:b?.22:1,depthWrite:!b,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));R.castShadow=!b,R.receiveShadow=!0,R.renderOrder=b?8:0,this.base.add(R),b&&d&&(R.material.onBeforeCompile=I=>this.textured(I),R.material.customProgramCacheKey=()=>"tex"),b||(this.shaded(R.material,d?I=>this.textured(I):null,d&&"tex"),this.solid.add(new re(P,new so({side:We,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}))))});let M=[[],[]];if(e.parts.forEach((A,b)=>{let P=this.look(b,null,s).m;if(P==="h")return;let R=M[P==="x"?1:0],I=A.edgeLayers;if(!I&&o(A))return;let D=l[vp(A)];for(let U=0;U<A.edges.length;U+=6)if(!I||!o(A,I[U/6])){if(D&&D.has(A.edgeIds[U/6])){this.seenCut.push(A.e0+U/6);continue}this.seen.push(A.e0+U/6);for(let B=0;B<6;B++)R.push(A.edges[U+B])}}),n.sketch>0){let[A,b]=this.sketch(M[0],n.sketch),P=-.35*n.sketch;M[0]=A,M[1]=this.sketch(M[1],n.sketch)[0],n.edgeW>0&&(A.length&&this.shift.push([this.line(this.base,A,n.edge,n.edgeW),P]),b.length&&this.shift.push([this.line(this.base,b,Kn(n.edge).lerp(Os,.3),Math.max(.4,n.edgeW*.6)),P]))}else n.edgeW>0&&M[0].length&&this.shift.push([this.line(this.base,M[0],n.edge,n.edgeW),0,n.edgeW]);if(n.edgeW>0&&M[1].length&&this.line(this.base,M[1],Kn(n.edge).lerp(Os,.45),Math.max(.6,n.edgeW*.7)),this.edgeU=null,n.sil>0&&e.tris){this.edgeU={dep:this.solidU.solidMap,nor:{value:null},P:{value:null},Pi:{value:null},res:this.aoU.aoRes,cut:{value:null},cuts:{value:0},r:{value:1},seed:{value:0},wob:{value:0},cell:{value:1},color:{value:Kn(n.edge)}};let A=new re(new Fi(2,2),new sn({vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:qw,uniforms:this.edgeU,transparent:!0,depthTest:!1,depthWrite:!1}));if(A.frustumCulled=!1,A.renderOrder=5,A.name="outline",this.base.add(A),this.seenCut.length){let b=U=>`${Math.round(a.pos[U]*1e3)},${Math.round(a.pos[U+1]*1e3)},${Math.round(a.pos[U+2]*1e3)}`,P=new Set(this.seenCut.flatMap(U=>[b(U*6),b(U*6+3)])),R=new Set;for(let U of this.seen)for(let B of[b(U*6),b(U*6+3)])P.has(B)&&R.add(B);let I=n.sil+1.5,D=I/2*this.unit*100/this.H;for(let U of this.seenCut){let B=$t().fromArray(a.pos,U*6),k=$t().fromArray(a.pos,U*6+3),q=k.clone().sub(B),W=q.length(),J=R.has(b(U*6))?D:0,mt=R.has(b(U*6+3))?D:0;W<=J+mt||(q.divideScalar(W),B.addScaledVector(q,J),k.addScaledVector(q,-mt),c.push(B.x,B.y,B.z,k.x,k.y,k.z))}if(c.length){this.cutScene=new er;let U=this.line(this.cutScene,c,"#ffffff",I);U.material.depthWrite=!1,this.shift.push([U,0,I])}}}if(n.groundOn&&e.tris){let A=Math.max(this.diag*3,200),b=new Fi(A*2,A*2);b.rotateX(-Math.PI/2),b.translate(0,e.min[1]-Math.max(.03,this.diag*2e-4),0);let P=Math.max(this.diag*.9,1),R=new gi({color:n.ground,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:3});this.shaded(R,D=>{D.uniforms.bg={value:Kn(n.ground)},D.uniforms.fadeR={value:new rt(P,P*3)},D.vertexShader=`varying vec2 gP;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
gP=position.xz;`),D.fragmentShader=`varying vec2 gP;uniform vec3 bg;uniform vec2 fadeR;
`+D.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=mix(gl_FragColor.rgb,bg,smoothstep(fadeR.x,fadeR.y,length(gP)));`)});let I=new re(b,R);I.receiveShadow=!0,this.base.add(I),this.solid.add(new re(b,new so({transparent:!0,opacity:.7,blending:is,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:3})))}this.scene.background.set(n.groundOn?n.ground:"#ffffff"),this.style=n,this.reset()}sketch(t,e,n=1){let s=[[],[]],r=this.unit*e,o=$t().setFromMatrixColumn(this.cam.matrixWorld,0),a=$t().setFromMatrixColumn(this.cam.matrixWorld,1),l=$t(),c=$t(),u=$t(),f=$t(),h=$t(),d=$t(),p=t.length/6>6e4,_=p?1:2,m=1,g=()=>(m=Math.imul(m^m>>>15,2246822507)+2654435769|0,(m>>>0)/4294967296*2-1);for(let y=0;y<t.length;y+=6){l.fromArray(t,y),c.fromArray(t,y+3),u.copy(c).sub(l);let S=u.length(),v=u.dot(o),w=u.dot(a),T=Math.hypot(v,w);if(S<1e-6)continue;if(T<S*.02){for(let b=0;b<_;b++)s[b].push(l.x,l.y,l.z,c.x,c.y,c.z);continue}m=Math.imul(Math.round((l.x+c.x)*50),73856093)^Math.imul(Math.round((l.y+c.y)*50),19349663)^Math.imul(Math.round((l.z+c.z)*50),83492791)||1,g(),f.copy(o).multiplyScalar(-w/T).addScaledVector(a,v/T),u.multiplyScalar(1/S);let x=Math.min(r*.32,S*.05),M=Math.min(r*1.1,S*.1)*n,A=p?2:Math.min(8,Math.max(3,Math.ceil(T/this.unit/2.5)));for(let b=0;b<_;b++){let P=-M*(.5+.5*g()),R=S+M*(.5+.5*g()),I=g()*x,D=g()*x,U=g()*x*.8,B=g()*3,k=2+g();for(let q=0;q<=A;q++){let W=q/A;d.copy(l).addScaledVector(u,P+(R-P)*W).addScaledVector(f,I+(D-I)*W+U*Math.sin(Math.PI*W)+x*.35*Math.sin(B+W*k*6)),q&&s[b].push(h.x,h.y,h.z,d.x,d.y,d.z),h.copy(d)}}}return s}line(t,e,n,s){let r=new po;r.setPositions(e);let o=new Ku(r,new mo({color:n,linewidth:s}));return o.frustumCulled=!1,t.add(o),o}pageScale(t){let e=this.focus,n=this.cam;return n.isPerspectiveCamera?this.unit*Math.max(.02,t.clone().sub(n.position).dot(this.dir)/e.clone().sub(n.position).dot(this.dir)):this.unit}toLocal(t){let e=this.m.origin;return $t(t[0]-e[0],t[2]-e[2],-(t[1]-e[1]))}toWorld(t){let e=this.m.origin;return[t.x+e[0],-t.z+e[1],t.y+e[2]]}buildMarks(t){this.dispose(this.marks),this.front=[];let e=t.style,n=this.unit,s=n*.06,r=t.schemes[t.cur].hide,o=Object.fromEntries(t.arrowTypes.map(u=>[u.id,u])),a=Object.fromEntries(t.fillTypes.map(u=>[u.id,u])),l=bh(t.schemes[t.cur].items),c=l.map(u=>u.kind).lastIndexOf("scatter");l.forEach((u,f)=>{if(vi(u,r))return;let h=10+f*.1,d=u.pts.map(p=>this.toLocal(p));if(u.kind==="arrow"){let p=o[u.type];if(!p||d.length<2)return;let _=p.width*n,m=u.vertical?0:s*(2+f*.05),g=Kn(p.color).lerp(Os,e.fade*(p.heads===2||p.dash!=="solid"?.5:1)),y={pts:Tp(d,d.map((x,M)=>Fs(u,M)),u.round??.7),w:_,heads:p.heads,from:g,to:Kn(p.color),flat:u.vertical?this.dir.clone().cross($t(0,1,0)).normalize():null,lift:m},S=x=>{let M=new Ui({vertexColors:!0,side:We,...x});return Zw(M,p.dash),M},v=Ap(y);if(!v)return;if(e.halo&&p.dash==="solid"){let x=new re(Ap({...y,grow:n*.3,from:Os,to:Os}),this.flat(new Ui({vertexColors:!0,side:We})));x.renderOrder=h-.03,this.marks.add(x)}let w=new re(v,this.flat(S({})));w.renderOrder=h,w.userData.id=u.id,this.marks.add(w);let T=new re(v,S({transparent:!0,opacity:.3,depthFunc:Gr,depthWrite:!1}));T.renderOrder=10+Math.max(f,c)*.1+.03,this.marks.add(T),this.front.push([T,.8])}else if(u.kind==="area"){let p=of(u.type,a);if(!p||d.length<3)return;d=this.areaLine(u);let _=Li.triangulateShape(d.map(b=>new rt(b.x,-b.z)),[]),m=d.reduce((b,P)=>b.add(P),$t(0,0,0)).multiplyScalar(1/d.length),g=new ye,y=[],S=[],v=Math.max(...d.map(b=>b.distanceTo(m))),w=Kn(p.color),T=Kn(p.color).lerp(Os,.65),x=new kt;d.forEach(b=>{y.push(b.x,b.y+s,b.z),(p.grad?x.lerpColors(w,T,b.distanceTo(m)/v):x.copy(w)).toArray(S,S.length)});let M=_.flat();if(p.grad&&$w(d,m)&&(y.push(m.x,m.y+s,m.z),S.push(w.r,w.g,w.b),M=d.flatMap((b,P)=>[P,(P+1)%d.length,d.length])),g.setAttribute("position",new Vt(y,3)),g.setAttribute("color",new Vt(S,3)),g.setAttribute("normal",new Vt(y.map((b,P)=>P%3===1?1:0),3)),g.setIndex(M),p.tex){let b=0,P=0,R=u.pts.map(q=>this.toLocal(q));R.forEach((q,W)=>{let J=q.distanceTo(R[(W+1)%R.length]);J>P&&(P=J,b=W)});let I=R[b],D=R[(b+1)%R.length].clone().sub(I).divideScalar(P||1),U=y.length/3,B=[],k=Kn(p.tex.fg);for(let q=0;q<U;q++){let W=y[q*3]-I.x,J=y[q*3+2]-I.z;B.push(W*D.x+J*D.z,W*D.z-J*D.x)}g.setAttribute("aU",new Vt(B,2)),g.setAttribute("aT",new Vt(Array(U).fill([sf(p.tex.p),p.tex.s]).flat(),2)),g.setAttribute("aF",new Vt(Array(U).fill([k.r,k.g,k.b]).flat(),3))}for(let b=0;b<M.length;b+=3){let[P,R,I]=[0,1,2].map(D=>M[b+D]*3);(y[I]-y[P])*(y[R+2]-y[P+2])-(y[R]-y[P])*(y[I+2]-y[P+2])<0&&([M[b+1],M[b+2]]=[M[b+2],M[b+1]])}g.setIndex(M);let A=new re(g,new gi({vertexColors:!0,side:We,transparent:!0,opacity:.85,depthWrite:!1}));this.flat(this.shaded(A.material,p.tex?b=>this.textured(b):null,p.tex&&"tex")),A.receiveShadow=!0,A.renderOrder=h,A.userData.id=u.id,this.marks.add(A)}else if(u.kind==="shape"){let p=d[0],_={color:u.fill,side:We},m,g,y=0;if(u.stand){g=this.facing(),m=new Ui({..._,transparent:!0,depthTest:!1,depthWrite:!1}),y=Rp(u,p,g).low;let T=u.stem===!1?0:this.pageScale(p)*4;p.copy(this.raise(p,y+T,T,u.noLine?u.fill:u.line,h))}else g=Hx(this.normal(u.n)),p.addScaledVector(g[2],s),m=this.flat(this.shaded(new gi({..._,opacity:.9})));let{body:S,lines:v}=Rp(u,p,g);m.visible=!u.noFill;let w=new re(S,m);if(w.receiveShadow=!u.stand,w.renderOrder=h,w.userData.id=u.id,this.marks.add(w),!u.noLine){let T=this.line(this.marks,v,u.line,u.lw);u.stand?(T.material.transparent=!0,T.material.depthTest=!1):this.flat(T.material),T.renderOrder=h+.02}}else if(u.kind==="scatter")for(let p of kx(u,d))p.userData.id=u.id,p.material.transparent=!0,p.renderOrder=h,this.marks.add(p);else if(u.kind==="text"){if(!u.text)return;let p;if(u.stand){let _=this.pageScale(d[0]),m=u.size*_,g=u.stem===!1?0:_*4,y=this.facing(),S=this.raise(d[0],m*.7+g,g,u.plate?u.bg:u.color,h);p=Ep(u,S,y,m,Ui),p.forEach(v=>{v.material.depthTest=!1})}else{let _=this.normal(u.n),m=d[1].clone().sub(d[0]);if(m.addScaledVector(_,-m.dot(_)),m.lengthSq()<1e-6)return;m.normalize(),m.dot(this.facing()[0])<0&&m.negate(),p=Ep(u,d[0].lerp(d[1],.5).addScaledVector(_,s*2),[m,_.clone().cross(m),_],u.size*n,gi),p.forEach(g=>this.flat(g.material))}p.forEach((_,m)=>{_.userData.id=u.id,_.renderOrder=h+m*.01,this.marks.add(_)})}else if(u.kind==="pin"){let p=Ch(u,e.pin==="solid"),_=this.pageScale(d[0]),m=_*9,g=document.createElement("canvas");g.width=g.height=256,Rh(g.getContext("2d"),u.icon,{...p,fill:!u.noFill&&p.fill,line:!u.noLine&&p.line,letter:u.letter});let y=new nr(g);y.colorSpace=Tn;let S=new fa(new Jr({map:y,depthTest:!1})),v=d[0];S.position.copy(v).add($t(0,m,0)),S.scale.setScalar(_*7.5),S.renderOrder=h,this.marks.add(S);let w=this.line(this.marks,[v.x,v.y,v.z,v.x,v.y+m-(u.noFill?_*3.4:0),v.z],p.stem,1.4);w.material.depthTest=!1,w.material.transparent=!0,w.renderOrder=h-.03}}),this.reset()}sunBearing(){return Math.round((Math.atan2(this.dir.x,-this.dir.z)*180/Math.PI+180+42)%360)}areaLine(t){return Tp(t.pts.map(e=>this.toLocal(e)),t.pts.map((e,n)=>Fs(t,n)),t.round??.7,!0)}step(){if(this.n>=this.max||!this.cam||!this.rt)return!1;let t=this.style,e=this.n+1,n=t.shadow*.8,s=t.ao*.8,r=Math.max(1,(n+s)/.93);n/=r,s/=r;let o=!s||e%3===1,a=s?o?(e+2)/3:e-Math.floor((e+2)/3):e,l=fl(a,2),c=2*Math.PI*fl(a,3),u=t.el*Math.PI/180,f=t.az*Math.PI/180,h=$t(Math.sin(f)*Math.cos(u),Math.sin(u),-Math.cos(f)*Math.cos(u));if(o){let M=h.clone().cross($t(0,1,0)).normalize(),A=M.clone().cross(h),b=t.blur*.16*Math.sqrt(l);h.addScaledVector(M,b*Math.cos(c)).addScaledVector(A,b*Math.sin(c)).normalize()}else{let M=.04+.96*l,A=Math.sqrt(1-M*M);h.set(A*Math.cos(c),M,A*Math.sin(c))}let d=this.sun,p=this.camData.w/this.camData.h,_=Math.min(this.diag/2+1,this.unit*100*Math.max(1,p)),m=this.m.tris?$t(...[0,1,2].map(M=>(this.m.min[M]+this.m.max[M])/2)):$t(0,0,0),g=_<this.diag/2?this.focus:m,y=this.diag+_+10,S=d.shadow.camera,v=2*_/d.shadow.mapSize.x;d.target.position.copy(g),d.position.copy(g).addScaledVector(h,y),S.left=S.bottom=-_,S.right=S.top=_,S.near=.1,S.far=y*2,S.updateProjectionMatrix(),S.up.set(Math.cos(e*2.4),.01,Math.sin(e*2.4)),d.shadow.normalBias=v*2.6,d.shadow.bias=-v*.6/(y*2);let w=t.warm||0;d.color.setRGB(1,1-.05*w,1-.12*w),o||d.color.setRGB(1-.06*w,1-.06*w,1),d.intensity=Math.PI*(o?n/Math.sin(u)*(s?3:1):s/.52*1.5),this.amb.intensity=Math.PI*(1-n-s);let T=(M,A)=>{if(this.cam.isPerspectiveCamera){let b=1+A*this.unit/this.focus.distanceTo(this.cam.position);M.scale.setScalar(b),M.position.copy(this.cam.position).multiplyScalar(1-b)}else M.position.copy(this.dir).multiplyScalar(A*this.unit)};if(this.shift.forEach(([M,A,b])=>T(M,A-(b||0)*75/this.H)),this.front.forEach(([M,A])=>T(M,-A)),this.cam.setViewOffset(this.W,this.H,fl(e,5)-.5,fl(e,7)-.5,this.W,this.H),this.aoU.aoK.value=t.face||0,(t.face||this.edgeU||this.marks.children.length)&&(this.gl.setRenderTarget(this.pre),this.gl.setClearColor(0,0),this.gl.render(this.solid,this.cam)),t.face){let M=this.aoMat.uniforms;M.dep.value=this.pre.depthTexture,M.nor.value=this.pre.texture,M.P.value=this.cam.projectionMatrix,M.Pi.value=this.cam.projectionMatrixInverse,M.radius.value=t.reach*this.unit,M.seed.value=e,M.rows.value=this.ao.height,this.quad.material=this.aoMat,this.gl.setRenderTarget(this.ao),this.quad.render(this.gl)}if(this.edgeU){let M=this.edgeU,A=this.pre.height/this.H;if(M.nor.value=this.pre.texture,M.P.value=this.cam.projectionMatrix,M.Pi.value=this.cam.projectionMatrixInverse,M.cuts.value=this.cutScene?1:0,M.cut.value=this.cutRT.texture,this.cutScene){let b=this.gl;b.autoClear=!1,b.setRenderTarget(this.cutRT),b.setClearColor(0,1),b.clear(!0,!1,!1),b.render(this.cutScene,this.cam),b.autoClear=!0}M.r.value=Math.max(1,t.sil*.25*A),M.seed.value=fl(e,2),M.wob.value=(t.sketch||0)*this.H*.009*A,M.cell.value=this.H*.08*A}this.gl.setRenderTarget(this.rt),this.gl.render(this.scene,this.cam),this.cam.clearViewOffset();let x=this.blend.uniforms;return x.a.value=this.acc[0].texture,x.b.value=this.rt.texture,x.k.value=1/e,this.quad.material=this.blend,this.gl.setRenderTarget(this.acc[1]),this.quad.render(this.gl),this.acc.reverse(),this.n=e,this.present(),!0}present(){this.out.uniforms.a.value=this.acc[0].texture,this.out.uniforms.fade.value=+this.style.vignette,this.quad.material=this.out,this.gl.setRenderTarget(null),this.quad.render(this.gl)}aim(t,e){return this.ray.setFromCamera(new rt(t/this.W*2-1,1-e/this.H*2),this.cam),this.ray}hit(t,e,n){if(!this.pick)return null;for(let s of this.aim(t,e).intersectObject(this.pick)){let r=Math.floor(this.pick.geometry.index.getX(s.faceIndex*3)/3),o=this.m.triFace[r],a=this.info[o].mode;if(!(a==="h"||n&&a==="x"))return{point:s.point,face:o,part:this.m.faces[o].part,tri:r}}return null}ends2(t){let e=ls(this.m).pos,n=t*6,s=this.flatM||(this.flatM=new Rt),r=s.elements,o=[];this.flatN!==this.cam&&(s.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse),this.flatN=this.cam);for(let a of[n,n+3]){let l=e[a],c=e[a+1],u=e[a+2],f=r[3]*l+r[7]*c+r[11]*u+r[15];if(f<=1e-6)return null;o.push(((r[0]*l+r[4]*c+r[8]*u+r[12])/f+1)/2*this.W,(1-(r[1]*l+r[5]*c+r[9]*u+r[13])/f)/2*this.H)}return o}lineSeen(t,e=[.5,.15,.85]){let n=ls(this.m).pos,s=t*6,r=$t();return e.some(o=>{r.set(n[s]+(n[s+3]-n[s])*o,n[s+1]+(n[s+4]-n[s+1])*o,n[s+2]+(n[s+5]-n[s+2])*o);let[a,l]=this.project(r);if(a<0||l<0||a>this.W||l>this.H)return!1;let c=this.hit(a,l,!0);return!c||r.sub(c.point).dot(this.dir)<.05+this.unit*.3})}lineAt(t,e,n,s=9){let r=[];for(let a of n){let l=this.ends2(a);if(!l)continue;let[c,u,f,h]=l;if(Math.max(c,f)<t-s||Math.min(c,f)>t+s||Math.max(u,h)<e-s||Math.min(u,h)>e+s)continue;let d=f-c,p=h-u,_=Math.min(1,Math.max(0,((t-c)*d+(e-u)*p)/(d*d+p*p||1))),m=Math.hypot(c+d*_-t,u+p*_-e);m<s&&r.push([m,a,_])}r.sort((a,l)=>a[0]-l[0]);let o=r.find(([,a,l])=>this.lineSeen(a,[l,Math.min(.98,l+.02),Math.max(.02,l-.02)]));return o?o[1]:null}linesIn(t,e,n,s,r,o){let a=(l,c)=>l>=t&&l<=n&&c>=e&&c<=s;return r.filter(l=>{let c=this.ends2(l);if(!c)return!1;let[u,f,h,d]=c;if(a(u,f)&&a(h,d))return this.lineSeen(l);if(!o)return!1;let p=0,_=1;for(let[m,g]of[[u-h,u-t],[h-u,n-u],[f-d,f-e],[d-f,s-f]])if(m)m<0?p=Math.max(p,g/m):_=Math.min(_,g/m);else if(g<0)return!1;return p<=_&&this.lineSeen(l,[(p+_)/2,p,_])})}unitPath({tris:t}){let e=new Rt().multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse),n=new ae,s=this.m.pos,r=this.W,o=this.H,a=(c,u)=>(n.set(c[u],c[u+1],c[u+2],1).applyMatrix4(e),n.w>1e-6?[Math.round((n.x/n.w+1)*r*5)/10,Math.round((1-n.y/n.w)*o*5)/10]:null),l="";if(t.length>3e4){let c=[];for(let h of t)for(let d=0;d<9;d+=3){let p=a(s,h*9+d);p&&c.push(p)}c.sort((h,d)=>h[0]-d[0]||h[1]-d[1]);let u=h=>{let d=[];for(let p of h){for(;d.length>1;){let[_,m]=d.slice(-2);if((m[0]-_[0])*(p[1]-_[1])-(m[1]-_[1])*(p[0]-_[0])<=0)d.pop();else break}d.push(p)}return d.slice(0,-1)},f=[...u(c),...u(c.reverse())];f.length&&(l="M"+f.join("L")+"Z")}else for(let c of t){let u=a(s,c*9),f=a(s,c*9+3),h=a(s,c*9+6);if(!u||!f||!h)continue;let d=(f[0]-u[0])*(h[1]-u[1])-(f[1]-u[1])*(h[0]-u[0]);Math.abs(d)>.01&&(l+=d>0?`M${u}L${f}L${h}Z`:`M${u}L${h}L${f}Z`)}return l}facing(){return[0,1,2].map(t=>$t().setFromMatrixColumn(this.cam.matrixWorld,t))}raise(t,e,n,s,r){let o=Math.max(.25,this.facing()[1].y);if(n){let a=this.line(this.marks,[t.x,t.y,t.z,t.x,t.y+n/o,t.z],s,1.4);a.material.depthTest=!1,a.material.transparent=!0,a.renderOrder=r-.03}return t.clone().add($t(0,e/o,0))}onSurface(t,e,n,s){return this.aim(t,e).ray.intersectPlane(new Qe().setFromNormalAndCoplanarPoint(this.normal(n),s),$t())}normal(t){return t?$t(t[0],t[2],-t[1]):$t(0,1,0)}surface(t,e){let n=this.hit(t,e);if(!n)return null;let[s,r,o]=[0,1,2].map(l=>$t().fromArray(this.m.pos,n.tri*9+l*3)),a=r.sub(s).cross(o.sub(s)).normalize();return a.dot(this.ray.ray.direction)>0&&a.negate(),{point:n.point,n:[a.x,-a.z,a.y].map(l=>Math.round(l*1e5)/1e5),rot:a.y>.98?this.bearing(n):0}}bearing(t){let e=[0,1,2].map(s=>$t().fromArray(this.m.pos,t.tri*9+s*3)),n=e.map((s,r)=>e[(r+1)%3].clone().sub(s)).sort((s,r)=>s.length()-r.length())[1];return Math.hypot(n.x,n.z)<.001?0:Math.round((Math.atan2(-n.z,n.x)*180/Math.PI+360)%90*10)/10}markAt(t,e,n){for(let s of[0,4,8])for(let r=0;r<(s?8:1);r++){let o=this.markHit(t+s*Math.cos(r*.785),e+s*Math.sin(r*.785),s?n.filter(a=>a.kind==="arrow"):n);if(o)return o}return null}extent(t){let e=[],n=(s,r=0)=>{let o=this.project(s);e.push([o[0]-r,o[1]-r],[o[0]+r,o[1]+r])};if(t.kind==="pin"){let s=this.toLocal(t.pts[0]);n(s),n(s.clone().add($t(0,this.pageScale(s)*9,0)),this.H*.038)}else{let s=$t(),r=new Rt;for(let o of this.marks.children)if(o.userData.id===t.id){let a=o.geometry;if(o.isInstancedMesh){a.computeBoundingBox();let{min:l,max:c}=a.boundingBox;for(let u=0;u<o.count;u++)o.getMatrixAt(u,r),n(s.copy(l).applyMatrix4(r)),n(s.copy(c).applyMatrix4(r))}else{let l=a.attributes.position;for(let c=0;c<l.count;c++)n(s.fromBufferAttribute(l,c).applyMatrix4(o.matrix))}}}return[Math.min(...e.map(s=>s[0])),Math.min(...e.map(s=>s[1])),Math.max(...e.map(s=>s[0])),Math.max(...e.map(s=>s[1]))]}overlaps(t,e){let n=this.extent(t),s=this.extent(e);return n[0]<s[2]&&s[0]<n[2]&&n[1]<s[3]&&s[1]<n[3]}markHit(t,e,n){let s=[];for(let r of n)if(r.kind==="pin"){let o=this.toLocal(r.pts[0]),a=o.clone().add($t(0,this.pageScale(o)*9,0)),l=this.project(a);Math.hypot(l[0]-t,l[1]-e)<this.H*.038&&s.push(r)}for(let r of this.aim(t,e).intersectObjects(this.marks.children.filter(o=>o.userData.id))){let o=n.find(a=>a.id===r.object.userData.id);o&&s.push(o)}return s.length?s.sort((r,o)=>o.z-r.z)[0].id:null}onPlane(t,e,n){return this.aim(t,e).ray.intersectPlane(new Qe($t(0,1,0),-n),$t())}onVertical(t,e,n){let s=this.dir.clone().setY(0);if(s.lengthSq()<1e-6)return null;let r=this.aim(t,e).ray.intersectPlane(new Qe().setFromNormalAndCoplanarPoint(s.normalize(),n),$t());return r?$t(n.x,r.y,n.z):null}snap(t,e,n){let s=null,r=9;for(let o=0;o<3;o++){let a=$t().fromArray(this.m.pos,t.tri*9+o*3),l=this.project(a),c=Math.hypot(l[0]-e,l[1]-n);c<r&&(r=c,s=a)}return s}project(t){let e=t.clone().project(this.cam);return[(e.x+1)/2*this.W,(1-e.y)/2*this.H]}},Lo=(i,t)=>`f:${i.alias?"":i.key}:${t.pid}`,$w=(i,t)=>{let e=0;return i.every((n,s)=>{let r=i[(s+1)%i.length],o=Math.sign((n.x-t.x)*(r.z-t.z)-(r.x-t.x)*(n.z-t.z));return e||(e=o),o===e&&o!==0})};function Zw(i,t){if(t==="solid")return;let e=t==="dashed"?"mod(vD.x,3.2)>2.":"length(vec2(mod(vD.x,1.8)-.9,vD.y))>.5";i.onBeforeCompile=n=>{n.vertexShader=`attribute vec3 ds;varying vec3 vD;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vD=ds;`),n.fragmentShader=`varying vec3 vD;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(vD.z<.5&&${e})discard;`)},i.customProgramCacheKey=()=>t}function Pp(i,t,e=""){let n=i.parts[t.part],s=()=>Lp(i,Lo(n,i.faces[t.face]),"face",[t.face]);if(n.alias)return s();let r=e&&(n.key===e||n.key.startsWith(e+"/"));if(r&&n.key===e)return s();let o=r?e.length+1:0,a=n.key.indexOf("/",o),l=a<0?n.key:n.key.slice(0,a);return Ip(i,l)}var Gx=(i,t)=>Lp(i,i.parts[t].key,"body",i.faces.flatMap((e,n)=>e.part===t?[n]:[]),[t]);function Ip(i,t){let e=i.parts.flatMap((s,r)=>!s.alias&&(s.key===t||s.key.startsWith(t+"/"))?[r]:[]),n=new Set(e);return Lp(i,t,"group",i.faces.flatMap((s,r)=>n.has(s.part)?[r]:[]),e)}function Lp(i,t,e,n,s=[]){let r=new Set(n),o=[];for(let a=0;a<i.tris;a++)r.has(i.triFace[a])&&o.push(a);return{k:t,kind:e,faces:n,parts:s,part:i.faces[n[0]]?i.faces[n[0]].part:s[0],tris:o}}var Jw=(i,t,e)=>{if(t.kind==="face")return e===t.k;if(t.kind==="group")return e===t.k||e.startsWith(t.k+"/")||e.startsWith(`f:${t.k}:`)||e.startsWith(`f:${t.k}/`);let n=i.parts[t.part];return n.alias.includes(e)||t.faces.some(s=>Lo(n,i.faces[s])===e)};function Wx(i,t,e,n,s,r){let o=t,a={type:["t"],x:["m"],h:["m"],solid:["m"],none:["t","m"]}[n];for(let l of Object.keys(o))if(Jw(i,e,l)){o[l]={...o[l]};for(let c of a)delete o[l][c];Object.keys(o[l]).length||delete o[l]}if(n==="type")o[e.k]={...o[e.k],t:s};else if(n==="x"||n==="h")o[e.k]={...o[e.k],m:n};else{let l=r(e.part,e.kind==="face"?e.faces[0]:null,o);for(let c of a)l[c]&&(o[e.k]={...o[e.k],[c]:""})}}var At=i=>document.querySelector(i),fs=window.sketchup,Q=(i,t={},...e)=>{let n=document.createElement(i);for(let s in t)s.startsWith("data-")||s.startsWith("aria-")?n.setAttribute(s,t[s]):n[s]=t[s];return n.append(...e),n},ds=(i,...t)=>{fs&&fs[i]&&fs[i](...t)},Y,Se,et,Nt="select",Gt=null,Zt=null,pr=null,qe=null,Pe=null,No=null,ai=!1,qi=[],Xx,Hs=null,vl="#e2553d",Do="#e2553d",Ml=null,gl="person",h_=[],Fp={color:"#2f7f9e",letter:"\u05D0"},Sl={shape:"rect",stand:!1,stem:!0,w:0,d:0,fill:"#f2b26b",line:"#1f2a33",lw:1.5},Op=!1,f_={tree:{what:"tree",gap:8,h:7,color:"#5f8f86"},man:{what:"man",gap:5,h:1.75,color:"#737b82"}},xl={text:"\u05E9\u05DD \u05D4\u05E8\u05D7\u05D5\u05D1",size:2.2,color:"#3a3f44",bg:"#ffffff",plate:!1,stand:!1,stem:!0},Uh=f_.tree,ce=()=>et.schemes[et.cur],Ln=i=>ce().items.find(t=>t.id===i),Lh,qx;window.AXO={begin(i){qx=i,Lh=[]},chunk(i){Lh.push(i)},end(){let i=JSON.parse(Lh.join(""));Lh=null,qx==="scene"?Kw(i):jw(i)},error(i){ai=!1,ps(""),Ee("\u05E9\u05D2\u05D9\u05D0\u05D4: "+i,!0)},exportReady(i){Gh&&Gh(i)}};function Kw(i){let t=!et;try{Se=rm(i)}catch(r){return AXO.error(r.message)}let e=t||"state"in i,n=Y.camData;Y.setModel(Se),Y.setCamera(i.cam),Vp={w:i.cam.w,h:i.cam.h},e&&(Fh=null),("state"in i||t)&&(et=cm(i.state,i.office),qi=[],Hs=et.fillTypes[0].id,Ml=et.arrowTypes[0].id,et.style.az===null&&(et.style.az=Y.sunBearing()),et.icons.length&&Cp(et.icons).then(()=>{Ge("marks"),It()})),h_=Fx(Se),e?Wh=i.cam:(ce().cam||et.cam)&&Xh(n),Zt=Gt=null,be=[],Si="",kn=new Set,zs.key="",ps(""),qh(),$h(),Yh();let s=nT();Se.tris?s?Ee(`${s} \u05E6\u05D1\u05D9\u05E2\u05D5\u05EA \u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D5 \u05D1\u05DE\u05D5\u05D3\u05DC \u05D4\u05DE\u05E2\u05D5\u05D3\u05DB\u05DF: \u05D4\u05E0\u05E4\u05D7\u05D9\u05DD \u05E0\u05DE\u05D7\u05E7\u05D5 \u05D0\u05D5 \u05E0\u05D1\u05E0\u05D5 \u05DE\u05D7\u05D3\u05E9`,!0):Ee(`\u05E0\u05D8\u05E2\u05E0\u05D5 ${Se.tris.toLocaleString()} \u05DE\u05E9\u05D5\u05DC\u05E9\u05D9\u05DD`):Ee("\u05D4\u05DE\u05D5\u05D3\u05DC \u05E8\u05D9\u05E7, \u05D0\u05D5 \u05E9\u05D4\u05DB\u05D5\u05DC \u05D1\u05D5 \u05DE\u05D5\u05E1\u05EA\u05E8",!0)}var Yx=0;function jw(i){et.style.sketch&&(clearTimeout(Yx),Yx=setTimeout(()=>Y.buildBase(et),200)),At("#write")&&At("#write").blur();let t=Y.camData;Vp={w:i.w,h:i.h},Y.setCamera(i),Y.buildMarks(et),Zt=null,gr(),Math.abs(t.w/t.h-i.w/i.h)>1e-4?$h():_e(),Ee("\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E2\u05D5\u05D3\u05DB\u05E0\u05D4")}var Wh,Vp,Fh=null,Oh=i=>({eye:i.eye,target:i.target,up:i.up,persp:!!i.persp,...i.persp?{fov:i.fov}:{height:i.height}}),Hp=(i,t)=>{let e=r=>[...r.eye,...r.target,...r.up,r.persp?-r.fov:r.height],n=e(i),s=e(t);return!!i.persp==!!t.persp&&n.every((r,o)=>Math.abs(r-s[o])<.001*Math.max(1,Math.abs(r)*.001))},Bh=i=>i.cam||et.cam||Wh,zh=()=>!!Y.camData&&!Hp(Bh(ce()),Y.camData),Xh=i=>Y.setCamera({...Oh(i),...Vp});function qh(){let i=ce(),t=i.id+JSON.stringify(i.cam||et.cam||0);return t===Fh?!1:(Fh=t,Hp(Bh(i),Y.camData)?(gr(),!1):(Xh(Bh(i)),ds("follow_view",JSON.stringify(Y.camData)),gr(),!0))}function gr(){let i=zh();d_(i)}function d_(i){let t=ce(),e=t.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD",n=At("#cam-view");n.lastElementChild.textContent=e,n.title=i?"\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4":"\u05D6\u05D5 \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4",n.setAttribute("aria-label",`${e}, \u05D7\u05D6\u05E8\u05D4 \u05DC\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4`),At("#cam-save").hidden=!i}function Qw(){if(At("#menu"))return hs();let i=ce(),t=(s,r)=>{Xh(s),ds("follow_view",JSON.stringify(Y.camData)),Y.buildBase(et),Y.buildMarks(et),Zt=null,gr(),_e(),Ee(zh()?`\u05DE\u05D5\u05E6\u05D2\u05EA ${r}. "\u05E9\u05DE\u05D9\u05E8\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA" \u05EA\u05E7\u05D1\u05E2 \u05D0\u05D5\u05EA\u05D4 \u05D1\u05DE\u05D1\u05D8 "${i.name}"`:"\u05D6\u05D5 \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DE\u05D5\u05E8\u05D4 \u05E9\u05DC \u05D4\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4")},e=[["\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E9\u05D5\u05EA\u05E4\u05EA",i.cam?"":"\u05E9\u05DE\u05D5\u05E8\u05D4 \u05DB\u05D0\u05DF",()=>t(et.cam||Wh,"\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E9\u05D5\u05EA\u05E4\u05EA")],...et.schemes.filter(s=>s.cam).map(s=>[s.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD",s===i?"\u05E9\u05DE\u05D5\u05E8\u05D4 \u05DB\u05D0\u05DF":"",()=>t(s.cam,`\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05DC "${s.name}"`)])];zh()&&e.push(["\u05E9\u05DE\u05D9\u05E8\u05D4 \u05DB\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E9\u05D5\u05EA\u05E4\u05EA","",()=>{let s=Oh(Y.camData);te(()=>{et.cam=s,delete i.cam}),gr(),It(),Ee("\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E0\u05E9\u05DE\u05E8\u05D4 \u05DC\u05DB\u05DC \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD \u05E9\u05D0\u05D9\u05DF \u05DC\u05D4\u05DD \u05D6\u05D5\u05D5\u05D9\u05EA \u05DE\u05E9\u05DC\u05D4\u05DD")}]),fs&&fs.set_view&&e.push(["\u05E4\u05EA\u05D9\u05D7\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05E1\u05E7\u05E6'\u05D0\u05E4","",()=>ds("set_view",JSON.stringify(Oh(Y.camData)))]);let n=At("#cam").getBoundingClientRect();P_("\u05D1\u05D7\u05D9\u05E8\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA",e,n.left,n.bottom+4)}function tT(i,t){te(()=>{Hp(t,et.cam||Wh)?delete i.cam:i.cam=Oh(t)}),gr(),It(),Ee(`\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E0\u05E9\u05DE\u05E8\u05D4 \u05D1\u05DE\u05D1\u05D8 "${i.name}"`)}function eT(){Fh=null,qh()&&(Y.buildBase(et),Y.buildMarks(et)),gr(),_e()}function nT(){let i=new Set;return Se.parts.forEach(t=>{t.alias?t.alias.forEach(e=>i.add(e)):t.key.split("/").reduce((e,n)=>{let s=e?e+"/"+n:n;return i.add(s),s},"")}),Se.faces.forEach(t=>i.add(Lo(Se.parts[t.part],t))),new Set(et.schemes.flatMap(t=>Object.keys(t.paint)).filter(t=>!i.has(t))).size}var Bo=()=>{qi.push(JSON.stringify(et)),qi.length>60&&qi.shift()};function te(i,t="all"){Bo(),i(),Ge(t)}function Ge(i){i!=="view"&&qh()&&(i="all"),i==="view"?Y.n&&Y.present():(i!=="marks"&&Y.buildBase(et),i!=="base"&&Y.buildMarks(et)),_e(),Yp(),clearTimeout(Xx),Xx=setTimeout(()=>ds("save_state",JSON.stringify(et)),250)}function $x(){if(Zt)return Zt.pts.pop(),Zt.pts.length||(Zt=null),_e();qi.length&&(et=JSON.parse(qi.pop()),Ln(Gt)||(Gt=null),Pe=null,kn=new Set,Ge("all"),It(),zo())}function Yh(){qh(),Y.buildBase(et),Y.buildMarks(et),zo(),It(),_e(),Yp()}function $h(){if(!Y.camData||ai)return;let i=At("#stage").getBoundingClientRect(),t=Y.camData.w/Y.camData.h,e=Math.min(i.width-32,(i.height-32)*t),n=e/t,s=At("#frame");s.style.width=Math.round(e)+"px",s.style.height=Math.round(n)+"px",Y.resize(e,n,Math.min(devicePixelRatio||1,2)),At("#over").setAttribute("viewBox",`0 0 ${Y.W} ${Y.H}`),_e(),Yp()}var Ee=(i,t)=>{let e=At("#note");e.textContent=i,e.className=t?"bad":""},ps=i=>{At("#busy").textContent=i,At("#busy").hidden=!i},iT=()=>{te(()=>{et.schemes.push({id:Nn(),name:"\u05DE\u05D1\u05D8 "+(et.schemes.length+1),paint:{},items:[]}),et.cur=et.schemes.length-1}),Gt=null,zo(),It()},sT=()=>{te(()=>{let i=JSON.parse(JSON.stringify(ce()));i.id=Nn(),i.name+=" (\u05E2\u05D5\u05EA\u05E7)",i.items.forEach(t=>t.id=Nn()),et.schemes.splice(et.cur+1,0,i),et.cur++}),Gt=null,zo(),It()};function zo(){d_(zh()),At("#tabs").replaceChildren(...et.schemes.map((t,e)=>Q("button",{textContent:t.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD","aria-pressed":e===et.cur,onclick:()=>{et.cur=e,Gt=Zt=null,Yh()}})))}var rT={select:'<path class="s" d="M6 3.5v15l4-3.6 2.6 5.6 2.4-1.1-2.6-5.5H18z"/>',area:'<path d="M11 18.500 6 20 3.500 7.500 15 3.500l3 5" stroke-dasharray="2.800 2.300"/><g class="s"><circle cx="6" cy="20" r="1.600"/><circle cx="3.500" cy="7.500" r="1.600"/><circle cx="15" cy="3.500" r="1.600"/></g><g transform="translate(9.200 8.800) scale(.64)" stroke-width="2.400"><path d="m11 3 8 8-7.500 7.500a1.500 1.500 0 0 1-2.100 0L3.900 13a1.500 1.500 0 0 1 0-2.100z"/><path class="s" d="M3.600 12h14.400l-6.800 6.600a1.400 1.400 0 0 1-1.600 0z"/><path class="s" d="M20.500 14.500s1.700 2.600 1.700 3.800a1.700 1.700 0 0 1-3.400 0c0-1.200 1.700-3.800 1.700-3.800z"/></g>',shape:'<path d="M3.500 12.500h9v8h-9z"/><circle cx="16.500" cy="15.500" r="4.700"/><path d="M11 3l4.500 7h-9z"/>',arrow:'<path d="M4 19C5 11 10 8 18 7.500"/><path d="m14 3.500 5 4-4.500 4.500"/>',vert:'<path d="M12 17V4M7.500 8.500 12 4l4.500 4.500M5 20.500h14"/>',pin:'<path d="M12 21.500s7-6.300 7-11.500a7 7 0 0 0-14 0c0 5.200 7 11.500 7 11.500z"/><circle class="s" cx="12" cy="10" r="2.300"/>',text:'<path d="M5 7.500V4.500h14v3M12 4.500v15M9 19.500h6"/>',clean:'<path d="M3 5.500h6M3 9.500h3" stroke-dasharray="2 2"/><path d="m14.500 5 6 6-8 8h-4l-3.500-3.500a1.200 1.200 0 0 1 0-1.700zM10 9.500l6 6M12.500 19h8"/>',scatter:'<circle cx="8" cy="8.500" r="5"/><path d="M8 9.500v11"/><circle class="s" cx="18" cy="9.500" r="1.800"/><path d="M18 13v4.500M15.800 14h4.400M18 17.500l-1.600 3M18 17.500l1.600 3"/>'},p_={select:["\u05D1\u05D7\u05D9\u05E8\u05D4","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D1\u05D5\u05D7\u05E8\u05EA \u05D2\u05D5\u05E3 \u05D0\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8, Shift \u05DE\u05D5\u05E1\u05D9\u05E3 \u05D2\u05D5\u05E4\u05D9\u05DD \xB7 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4: \u05DB\u05E0\u05D9\u05E1\u05D4 \u05DC\u05EA\u05D5\u05DA \u05E7\u05D1\u05D5\u05E6\u05D4, \u05D0\u05D5 \u05E2\u05E8\u05D9\u05DB\u05EA \u05D8\u05E7\u05E1\u05D8 \xB7 \u05E7\u05DC\u05D9\u05E7 \u05D9\u05DE\u05E0\u05D9 \u05E4\u05D5\u05EA\u05D7 \u05EA\u05E4\u05E8\u05D9\u05D8"],area:["\u05E6\u05D1\u05D9\u05E2\u05EA \u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05E4\u05D9\u05E0\u05D5\u05EA \u05D4\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF. Enter \u05D0\u05D5 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05DC\u05E1\u05D9\u05D5\u05DD, Esc \u05DE\u05D1\u05D8\u05DC \u05D5\u05D7\u05D5\u05D6\u05E8 \u05DC\u05D1\u05D7\u05D9\u05E8\u05D4."],shape:["\u05E6\u05D5\u05E8\u05D5\u05EA","\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E6\u05D5\u05E8\u05D4 \u05D1\u05E4\u05D0\u05E0\u05DC \u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D4\u05DE\u05E9\u05D8\u05D7: \u05E7\u05E8\u05E7\u05E2, \u05D2\u05D2 \u05D0\u05D5 \u05E7\u05D9\u05E8."],arrow:["\u05D7\u05E5","\u05D4\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4 \u05E7\u05D5\u05D1\u05E2\u05EA \u05D0\u05EA \u05D4\u05D2\u05D5\u05D1\u05D4, \u05D5\u05D4\u05E9\u05D0\u05E8 \u05E0\u05E9\u05D0\u05E8\u05D5\u05EA \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E9\u05D5\u05E8. Enter \u05D0\u05D5 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05DC\u05E1\u05D9\u05D5\u05DD."],vert:["\u05D7\u05E5 \u05D0\u05E0\u05DB\u05D9","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC, \u05D5\u05D0\u05D6 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DE\u05E2\u05DC \u05D0\u05D5 \u05DE\u05EA\u05D7\u05EA \u05DC\u05E7\u05D1\u05D9\u05E2\u05EA \u05D4\u05D0\u05D5\u05E8\u05DA \u05D5\u05D4\u05DB\u05D9\u05D5\u05D5\u05DF."],pin:["\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC \u05DE\u05E6\u05D9\u05D1\u05D4 \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF."],text:["\u05D8\u05E7\u05E1\u05D8","\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8 \u05D1\u05E6\u05D3. \u05E2\u05DC \u05D4\u05DE\u05E9\u05D8\u05D7: \u05E9\u05EA\u05D9 \u05DC\u05D7\u05D9\u05E6\u05D5\u05EA \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05DB\u05D9\u05D5\u05D5\u05DF. \u05DE\u05D5\u05DC \u05D4\u05E6\u05D5\u05E4\u05D4: \u05DC\u05D7\u05D9\u05E6\u05D4 \u05D0\u05D7\u05EA."],clean:["\u05E0\u05D9\u05E7\u05D5\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD","\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05E7\u05D5\u05D5\u05D9\u05DD \u05DE\u05D9\u05D5\u05EA\u05E8\u05D9\u05DD \u05E9\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC \u05D5\u05DE\u05D5\u05D7\u05E7\u05D9\u05DD. Delete \u05DE\u05D5\u05D7\u05E7, Esc \u05DE\u05D1\u05D8\u05DC \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05D5\u05DF."],scatter:["\u05E2\u05E6\u05D9\u05DD \u05D5\u05D0\u05E0\u05E9\u05D9\u05DD","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DC\u05D0\u05D5\u05E8\u05DA \u05E7\u05D5 \u05D5\u05BEEnter \u05DE\u05E1\u05D9\u05D9\u05DD. \u05E0\u05E7\u05D5\u05D3\u05D4 \u05D0\u05D7\u05EA \u05D5\u05BEEnter \u05DE\u05E6\u05D9\u05D1\u05D9\u05DD \u05E4\u05E8\u05D9\u05D8 \u05D1\u05D5\u05D3\u05D3."]};function Gp(i){i!==Nt&&(kn=new Set,Me=null,Ws=null,Mi=!1),Nt=i,i==="clean"&&cT(),i!=="select"&&(Fo&&(Ae.shut.paint=!0,ko()),Fo=!1,M_("item")),Zt=null,Gt=i==="select"?Gt:null,Pe=null,pr=null,It(),_e()}var zn=(i,...t)=>Q("label",{className:"row"},Q("span",{textContent:i}),...t),Gs=(i,t,e,n,s)=>{let r=!1;return Q("input",{type:"range",min:t,max:e,step:n,value:i,oninput:o=>{r||(Bo(),r=!0),s(+o.target.value)},onchange:()=>{r=!1}})},Zh={texFg:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.500" y="3.500" width="17" height="17" rx="1.500" fill="#fff" stroke="#1f2a33" stroke-width="1.4"/><g style="fill:var(--c)"><circle cx="8" cy="8" r="2.300"/><circle cx="16" cy="8" r="2.300"/><circle cx="12" cy="12" r="2.300"/><circle cx="8" cy="16" r="2.300"/><circle cx="16" cy="16" r="2.300"/></g></svg>',texBg:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect style="fill:var(--c)" stroke="#1f2a33" stroke-width="1.4" x="3.500" y="3.500" width="17" height="17" rx="1.500"/><g fill="#fff" stroke="none"><circle cx="8" cy="8" r="2.300"/><circle cx="16" cy="8" r="2.300"/><circle cx="12" cy="12" r="2.300"/><circle cx="8" cy="16" r="2.300"/><circle cx="16" cy="16" r="2.300"/></g></svg>',edge:'<svg viewBox="0 0 24 24"><path class="o" d="M4 20 20 4"/><path class="c" d="M4 20 20 4"/></svg>',base:'<svg viewBox="0 0 24 24"><path class="f" d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path class="l" d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>',ground:'<svg viewBox="0 0 24 24"><path class="f" d="m12 11 10 5-10 5-10-5z"/><path class="l" d="M8.5 13V6.5L12 5l3.5 1.5V13L12 14.7z" fill="#fff"/></svg>',fill:'<svg viewBox="0 0 24 24"><circle class="f" cx="12" cy="12" r="9"/></svg>',line:'<svg viewBox="0 0 24 24"><circle class="o" cx="12" cy="12" r="8"/><circle class="c" cx="12" cy="12" r="8"/></svg>',noFill:'<svg viewBox="0 0 24 24"><circle class="l" cx="12" cy="12" r="9"/><path class="no" d="M5.600 18.400 18.400 5.600"/></svg>',noLine:'<svg viewBox="0 0 24 24"><circle class="l" cx="12" cy="12" r="9" stroke-dasharray="2.500 3.200"/><path class="no" d="M5.600 18.400 18.400 5.600"/></svg>',text:'<svg viewBox="0 0 24 24"><path class="l" d="M6 5.500V3.500h12v2M12 3.500V14M9.500 14h5"/><path class="f" d="M3.500 17.500h17v4h-17z"/></svg>',tree:'<svg viewBox="0 0 24 24"><path class="l" d="M12 14v7.500"/><circle class="f" cx="12" cy="9" r="6.500"/></svg>',man:'<svg viewBox="0 0 24 24"><circle class="f" cx="12" cy="5" r="2.800"/><path class="f" d="M8 10h8v6h-1.500v6h-5v-6H8z"/></svg>',area:'<svg viewBox="0 0 24 24"><path class="f" d="M4 7 17 4l3.500 11L9 20z"/></svg>',arrow:'<svg viewBox="0 0 24 24"><path class="o" d="M4 19 18 6M10.500 5H19v8.500"/><path class="c" d="M4 19 18 6M10.500 5H19v8.500"/></svg>'},bi=(i,t,e,n)=>{let s=Q("label",{className:"swatch","data-tip":t,innerHTML:Zh[i]}),r=o=>s.style.setProperty("--c",o);return s.append(oT(e,o=>{r(o),n(o)},t)),r(e),s},oT=(i,t,e)=>{let n=!1;return Q("input",{type:"color",value:i,"aria-label":e,oninput:s=>{n||(Bo(),n=!0),t(s.target.value)},onchange:()=>{n=!1}})},Vs=(i,t,e)=>Q("label",{className:"chk"},Q("input",{type:"checkbox",checked:t,onchange:n=>e(n.target.checked)}),i),Bp=(i,t,e,n)=>{let s=Q("select",{"aria-label":n||"",onchange:r=>e(r.target.value)},...Object.entries(i).map(([r,o])=>Q("option",{value:r,textContent:o})));return s.value=t,s},xr=(i,t,e)=>Q("div",{className:"seg"},...Object.entries(i).map(([n,s])=>Q("button",{textContent:s,"aria-pressed":n===t,onclick:()=>e(n)}))),Np={solid:["\u05D0\u05D8\u05D5\u05DD",'<path d="m12 3.500 7.500 4.200v8.600L12 20.500l-7.500-4.200V7.700z" fill="currentColor"/><path d="m4.500 7.700 7.500 4.200 7.500-4.200M12 11.900v8.600" class="cut"/>'],x:["\u05E9\u05E7\u05D5\u05E3",'<path d="m12 3.500 7.500 4.200v8.600L12 20.500l-7.500-4.200V7.700zM4.500 7.700l7.500 4.200 7.500-4.200M12 11.900v8.600"/><path d="M12 3.500v8.400M4.500 16.300l7.500-4.400 7.500 4.400" stroke-dasharray="1.500 2.200" stroke-width="1.200"/>'],h:["\u05D4\u05E1\u05EA\u05E8\u05D4",'<path d="M3 12s3.300-5.500 9-5.500S21 12 21 12s-3.300 5.500-9 5.500S3 12 3 12z"/><circle cx="12" cy="12" r="2.500"/><path d="m4.500 19.500 15-15"/>'],none:["\u05E0\u05D9\u05E7\u05D5\u05D9",'<path d="m13.500 4.500 6 6-8.500 8.500H7.500L4 15.500a1.200 1.200 0 0 1 0-1.700zM9 9l6 6M11 19h9"/>']},aT=(i,t,e)=>Q("div",{className:"seg looks",role:"group","aria-label":"\u05DE\u05E8\u05D0\u05D4"},...i.map(n=>Q("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${Np[n][1]}</svg>`,"data-tip":Np[n][0],"aria-label":Np[n][0],"data-look":n,"aria-pressed":n===t,onclick:()=>{e(n);let s=At(`[data-look=${n}]`);s&&s.focus({preventScroll:!0})}})));function m_(i,t,e,n,s){let r=et.schemes.some(o=>o.items.some(a=>a.type===t.id)||Object.values(o.paint).some(a=>a.t===t.id));return Q("div",{className:"type"+(e?" on":"")},Q("button",{className:"use",title:"\u05D1\u05D7\u05D9\u05E8\u05D4","aria-label":"\u05D1\u05D7\u05D9\u05E8\u05EA "+t.name,"aria-pressed":e,onclick:n}),bi(i===et.arrowTypes?"arrow":"area","\u05E6\u05D1\u05E2 "+t.name,t.color,o=>{t.color=o,Ge("all")}),Q("input",{type:"text",value:t.name,"aria-label":"\u05E9\u05DD",onchange:o=>te(()=>{t.name=o.target.value})}),Q("button",{className:"x",textContent:"\xD7",title:r?"\u05D4\u05E1\u05D5\u05D2 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D5\u05DC\u05DB\u05DF \u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05D5\u05EA\u05D5":"\u05DE\u05D7\u05D9\u05E7\u05D4",disabled:r||i.length<2,onclick:()=>{te(()=>{i.splice(i.indexOf(t),1)}),Hs=et.fillTypes[0].id,Ml=et.arrowTypes[0].id,It()}}),...e?s:[])}function Zx(i,t){return[...et.arrowTypes.map(e=>m_(et.arrowTypes,e,e.id===i,()=>t(e.id),[Q("div",{className:"sub"},Bp({solid:"\u05E8\u05E6\u05D9\u05E3",dashed:"\u05DE\u05E7\u05D5\u05D5\u05E7\u05D5",dotted:"\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA"},e.dash,n=>te(()=>{e.dash=n},"marks"),"\u05E1\u05D5\u05D2 \u05E7\u05D5"),Bp({1:"\u05E8\u05D0\u05E9 \u05D0\u05D7\u05D3",2:"\u05E9\u05E0\u05D9 \u05E8\u05D0\u05E9\u05D9\u05DD",0:"\u05D1\u05DC\u05D9 \u05E8\u05D0\u05E9"},e.heads,n=>te(()=>{e.heads=+n},"marks"),"\u05E8\u05D0\u05E9\u05D9 \u05D7\u05E5"),zn("\u05E2\u05D5\u05D1\u05D9",Gs(e.width,.4,5,.1,n=>{e.width=n,Ge("marks")})))])),Q("button",{className:"ghost",textContent:"+ \u05E1\u05D5\u05D2 \u05D7\u05E5",onclick:()=>{let e=Nn();te(()=>et.arrowTypes.push({id:e,name:"\u05E1\u05D5\u05D2 \u05D7\u05D3\u05E9",color:"#7a5bb5",width:1.7,dash:"solid",heads:1}),"marks"),t(e)}})]}var Uo=null,g_=i=>vr(i)?"plain":$s(i)?"tex":"type";function zp(i,t,e,n){Uo||(Uo={p:"dots",fg:"#8d8782",bg:"#f6f3ef",s:Math.max(.3,+(Y.unit*1.6).toPrecision(1))});let s=n?n.way:g_(t),r=[...new Set(et.schemes.flatMap(l=>[...Object.values(l.paint).map(c=>c.t),...l.items.map(c=>c.type)]).filter(vr))].slice(-8),o=n?[...new Set([Do,...r])]:r,a=n?n.now:t;return n&&s==="plain"&&!vr(t)&&(t=Do),[xr({plain:"\u05E6\u05D1\u05E2 \u05D7\u05D5\u05E4\u05E9\u05D9",type:"\u05DC\u05E4\u05D9 \u05D9\u05D9\u05E2\u05D5\u05D3",tex:"\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4"},s,l=>{l!==s&&(n?n.set(l):e(l==="plain"?Do:l==="tex"?nf(Uo):Hs))}),...s==="plain"?[Q("div",{className:"paint wrap"},bi(i,"\u05D1\u05D7\u05D9\u05E8\u05EA \u05E6\u05D1\u05E2",t,l=>{Do=l,e(l,!0)}),...o.map(l=>{let c=Q("button",{className:"chip",title:"\u05E6\u05D1\u05E2 \u05E9\u05DB\u05D1\u05E8 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9","aria-label":"\u05E6\u05D1\u05E2 \u05E9\u05DB\u05D1\u05E8 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 "+l,"aria-pressed":l===a,onclick:()=>{Do=l,e(l)}});return c.style.background=l,c}))]:s==="tex"?lT($s(a)?yr(a):null,e):_T(a,e)]}function lT(i,t){i&&(Uo=i);let e={...i||Uo},n=Object.keys(xs).map(()=>Q("canvas")),s=()=>Y.patternPics(e.fg,e.bg,n),r=u=>{Uo={...e},t(nf(e),u)};s();let o=Math.log(.1),a=Math.log(30),l=u=>`${u<1?Math.round(u*100)+' \u05E1"\u05DE':+u.toFixed(1)+" \u05DE'"}`,c=Gs((Math.log(e.s)-o)/(a-o),0,1,.01,u=>{e.s=+Math.exp(o+u*(a-o)).toPrecision(2),c.previousElementSibling.textContent=`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 ${l(e.s)}`,r(!0)});return c.setAttribute("aria-label","\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DC \u05D4\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4"),[Q("div",{className:"icons tex"},...Object.entries(xs).map(([u,f],h)=>Q("button",{"data-tip":f,"aria-label":f,"data-tex":u,"aria-pressed":!!i&&u===e.p,onclick:()=>{e.p=u,r();let d=At(`[data-tex=${u}]`);d&&d.focus({preventScroll:!0})}},n[h]))),Q("div",{className:"paint"},bi("texFg","\u05E6\u05D1\u05E2 \u05D4\u05D3\u05D5\u05D2\u05DE\u05D4",e.fg,u=>{e.fg=u,s(),r(!0)}),bi("texBg","\u05E6\u05D1\u05E2 \u05D4\u05E8\u05E7\u05E2 \u05E9\u05DC \u05D4\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4",e.bg,u=>{e.bg=u,s(),r(!0)}),Q("button",{className:"swatch swap",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.500h13M14.500 5 18 8.500 14.500 12M19 15.500H6M9.500 12 6 15.500 9.500 19"/></svg>',"data-tip":"\u05D4\u05D7\u05DC\u05E4\u05D4 \u05D1\u05D9\u05DF \u05D4\u05E6\u05D1\u05E2\u05D9\u05DD","aria-label":"\u05D4\u05D7\u05DC\u05E4\u05D4 \u05D1\u05D9\u05DF \u05D4\u05E6\u05D1\u05E2\u05D9\u05DD",onclick:()=>{[e.fg,e.bg]=[e.bg,e.fg],r()}})),zn(`\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 ${l(e.s)}`,c)]}var kn=new Set,Me=null,Ws=null,Mi=!1,dl=40,zs={key:"",on:new Map,t:0},bl=()=>Mi?Y.seenCut:Y.seen,pl=i=>i.toLocaleString(),Dp=()=>Object.values(et.cut||{}).reduce((i,t)=>i+t.length,0);function cT(){Se.lines&&Se.lines.kind||(ps("\u05DE\u05D6\u05D4\u05D4 \u05E7\u05D5\u05D5\u05D9\u05DD\u2026"),setTimeout(()=>{let i=performance.now();Nx(Se),ps(""),Nt==="clean"&&It(),Se.lines.ms=Math.round(performance.now()-i)},30))}function ks(i){kn=new Set(i),It(),_e()}var Jx={free:["\u05E7\u05D5\u05D5\u05D9\u05DD \u05EA\u05DC\u05D5\u05E9\u05D9\u05DD","\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05DC\u05D0 \u05EA\u05D5\u05D7\u05DE\u05D9\u05DD \u05E9\u05D5\u05DD \u05DE\u05E9\u05D8\u05D7",(i,t)=>i.kind[t]===1],flat:["\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05D7\u05D5\u05E6\u05D9\u05DD \u05DE\u05E9\u05D8\u05D7","\u05E7\u05D5\u05D5\u05D9\u05DD \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05D7\u05DC\u05E7\u05D9\u05DD \u05E9\u05DC \u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E9\u05D5\u05E8, \u05D1\u05D0\u05D5\u05EA\u05D5 \u05E6\u05D1\u05E2. \u05DB\u05D5\u05DC\u05DC \u05D7\u05DC\u05D5\u05E7\u05D5\u05EA \u05DE\u05DB\u05D5\u05D5\u05E0\u05D5\u05EA, \u05DC\u05DE\u05E9\u05DC \u05E7\u05D5\u05D5\u05D9 \u05E7\u05D5\u05DE\u05D5\u05EA \u05E2\u05DC \u05D7\u05D6\u05D9\u05EA",(i,t)=>i.kind[t]===2],short:["\u05E7\u05D5\u05D5\u05D9\u05DD \u05E7\u05E6\u05E8\u05D9\u05DD","\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05DB\u05DC \u05D4\u05D0\u05D5\u05E8\u05DA \u05D4\u05E8\u05E6\u05D9\u05E3 \u05E9\u05DC\u05D4\u05DD \u05E7\u05E6\u05E8 \u05DE\u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05E0\u05D1\u05D7\u05E8\u05D4",(i,t)=>i.len[t]<dl/100]};function uT(){let i=Se.lines&&Se.lines.kind?Se.lines:null,t=bl(),e=kn.size,n=Mi?"\u05D4\u05D7\u05D6\u05E8\u05EA":"\u05DE\u05D7\u05D9\u05E7\u05EA",s=Object.entries(Jx).map(([r,[o,a,l]])=>[r,o,a,i&&!Mi?t.filter(c=>l(i,c)):[]]);return Bn("\u05E0\u05D9\u05E7\u05D5\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD",xr({cut:"\u05DE\u05D7\u05D9\u05E7\u05D4",back:`\u05E9\u05D7\u05D6\u05D5\u05E8${Dp()?` (${pl(Dp())})`:""}`},Mi?"back":"cut",r=>{Mi=r==="back",Ws=null,ks([])}),...et.style.edgeW>0?[]:[Q("p",{className:"warn",textContent:"\u05E2\u05D5\u05D1\u05D9 \u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05D1\u05E1\u05D2\u05E0\u05D5\u05DF \u05D4\u05D5\u05D0 0, \u05D5\u05DC\u05DB\u05DF \u05E7\u05D5\u05D5\u05D9 \u05D4\u05DE\u05D5\u05D3\u05DC \u05DC\u05D0 \u05DE\u05D5\u05E6\u05D2\u05D9\u05DD."})],Q("p",{className:"dim",textContent:Mi?"\u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05E0\u05DE\u05D7\u05E7\u05D5 \u05DE\u05D5\u05E4\u05D9\u05E2\u05D9\u05DD \u05D1\u05DB\u05D7\u05D5\u05DC. \u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05D0\u05EA \u05DE\u05D4 \u05E9\u05E8\u05D5\u05E6\u05D9\u05DD \u05DC\u05D4\u05D7\u05D6\u05D9\u05E8.":"\u05DC\u05D7\u05D9\u05E6\u05D4 \u05DE\u05E1\u05DE\u05E0\u05EA \u05E7\u05D5, \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05D0\u05EA \u05DB\u05DC \u05D4\u05D4\u05DE\u05E9\u05DA \u05E9\u05DC\u05D5. \u05DE\u05E1\u05D2\u05E8\u05EA \u05DC\u05E6\u05D3 \u05D9\u05DE\u05D9\u05DF \u05DE\u05E1\u05DE\u05E0\u05EA \u05E7\u05D5\u05D5\u05D9\u05DD \u05E9\u05DC\u05DE\u05D9\u05DD \u05E9\u05D1\u05EA\u05D5\u05DB\u05D4, \u05D5\u05DC\u05E6\u05D3 \u05E9\u05DE\u05D0\u05DC \u05D2\u05DD \u05DB\u05DC \u05E7\u05D5 \u05E9\u05D4\u05D9\u05D0 \u05E0\u05D5\u05D2\u05E2\u05EA \u05D1\u05D5. Shift \u05D5\u05DE\u05E1\u05D2\u05E8\u05EA \u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD \u05DE\u05D4\u05E1\u05D9\u05DE\u05D5\u05DF."}),...Mi?[]:[Q("h3",{textContent:"\u05D6\u05D9\u05D4\u05D5\u05D9 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9"}),...s.flatMap(([r,o,a,l])=>{let c=l.length>0&&l.every(u=>kn.has(u));return[Q("button",{className:"find","data-find":r,title:a,disabled:!l.length,"aria-pressed":c,onclick:()=>{let u=new Set(kn);for(let f of l)c?u.delete(f):u.add(f);ks(u),At(`[data-find=${r}]`).focus({preventScroll:!0})}},Q("span",{textContent:o}),Q("b",{textContent:i?pl(l.length):"\u2026"})),...r==="short"?[zn(`\u05E2\u05D3 ${dl} \u05E1"\u05DE`,Q("input",{type:"range",min:5,max:300,step:5,value:dl,"aria-label":"\u05D0\u05D5\u05E8\u05DA \u05DE\u05E8\u05D1\u05D9 \u05E9\u05DC \u05E7\u05D5 \u05E7\u05E6\u05E8",oninput:u=>{dl=+u.target.value,u.target.previousElementSibling.textContent=`\u05E2\u05D3 ${dl} \u05E1"\u05DE`,At("[data-find=short] b").textContent=i?pl(bl().filter(f=>Jx.short[2](i,f)).length):"\u2026"},onchange:()=>It()}))]:[]]})],Q("div",{className:"pair"},Q("button",{className:"main",id:"wipe",textContent:e?`${n} ${e===1?"\u05E7\u05D5 \u05D0\u05D7\u05D3":pl(e)+" \u05E7\u05D5\u05D5\u05D9\u05DD"}`:`${n} \u05D4\u05DE\u05E1\u05D5\u05DE\u05E0\u05D9\u05DD`,title:"Delete",disabled:!e,onclick:x_}),Q("button",{textContent:"\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05E1\u05D9\u05DE\u05D5\u05DF",title:"Esc",disabled:!e,onclick:()=>ks([])})),...Mi?[Q("button",{className:"ghost",textContent:"\u05D4\u05D7\u05D6\u05E8\u05EA \u05DB\u05DC \u05DE\u05D4 \u05E9\u05E0\u05DE\u05D7\u05E7",disabled:!Dp(),onclick:()=>{te(()=>{delete et.cut},"base"),ks([]),Ee("\u05DB\u05DC \u05D4\u05E7\u05D5\u05D5\u05D9\u05DD \u05D4\u05D5\u05D7\u05D6\u05E8\u05D5")}})]:[],Q("p",{className:"dim",textContent:"\u05D4\u05DE\u05D7\u05D9\u05E7\u05D4 \u05D7\u05DC\u05D4 \u05E2\u05DC \u05DB\u05DC \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD \u05D5\u05E2\u05DC \u05D4\u05D9\u05D9\u05E6\u05D5\u05D0. \u05D4\u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3 \u05D5\u05D4\u05E7\u05D5\u05D1\u05E5 \u05D1\u05E1\u05E7\u05E6'\u05D0\u05E4 \u05DC\u05D0 \u05DE\u05E9\u05EA\u05E0\u05D9\u05DD."}))}function x_(){let i=kn.size;if(!i)return;let t=ls(Se),e=Lx(t,[...kn],bl()),n=!Mi;te(()=>{et.cut=Rx(Se,et.cut,e,n),Object.keys(et.cut).length||delete et.cut},"base"),Ws=null,ks([]);let s=i===1?"\u05E7\u05D5 \u05D0\u05D7\u05D3":pl(i)+" \u05E7\u05D5\u05D5\u05D9\u05DD";Ee(n?`${i===1?"\u05E0\u05DE\u05D7\u05E7":"\u05E0\u05DE\u05D7\u05E7\u05D5"} ${s}. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D7\u05D6\u05D9\u05E8 \u05E2\u05DD "\u05D1\u05D9\u05D8\u05D5\u05DC \u05E4\u05E2\u05D5\u05DC\u05D4" \u05D0\u05D5 \u05D1\u05DC\u05E9\u05D5\u05E0\u05D9\u05EA \u05D4\u05E9\u05D7\u05D6\u05D5\u05E8`:`${i===1?"\u05D4\u05D5\u05D7\u05D6\u05E8":"\u05D4\u05D5\u05D7\u05D6\u05E8\u05D5"} ${s}`)}function hT(){if(!Me)return;let i=Me,t=ls(Se),e=bl(),n=new Set(kn);if(Me=null,i.moved){let r=Y.linesIn(Math.min(i.x,i.x1),Math.min(i.y,i.y1),Math.max(i.x,i.x1),Math.max(i.y,i.y1),e,i.x1<i.x);for(let o of r)i.off?n.delete(o):n.add(o);return ks(n)}let s=Y.lineAt(i.x,i.y,e);if(s===null)return _e();if(i.twice){let r=new Set(e),o=n.has(s);for(let a of Sp(t,Mp(t,s,l=>r.has(l)),e))o?n.add(a):n.delete(a)}else{let r=!n.has(s)&&!i.off;for(let o of Sp(t,[s],e))r?n.add(o):n.delete(o)}ks(n)}function fT(i){let t=Y.cam.matrixWorld.elements.join()+Y.cam.projectionMatrix.elements.join()+Y.W,e=t===zs.key,n=s=>{let r="";for(let o of s){let a=Y.ends2(o);a&&(r+=`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${a[2].toFixed(1)} ${a[3].toFixed(1)}`)}return r};if(!e)clearTimeout(zs.t),zs.t=setTimeout(()=>{zs={key:t,on:new Map,t:0},Nt==="clean"&&_e()},zs.key?140:0);else{let s=o=>{let a=zs.on.get(o);return a===void 0&&zs.on.set(o,a=Y.lineSeen(o)),a},r=o=>o.length>2e4?o:o.filter(s);if(Mi&&i("path",{d:n(r(Y.seenCut)),class:"gone"}),kn.size){let o=n(r([...kn]));i("path",{d:o,class:"marked halo"}),i("path",{d:o,class:"marked"})}}Ws!==null&&!Me&&i("path",{d:n([Ws]),class:"nearline"}),Me&&Me.moved&&i("rect",{x:Math.min(Me.x,Me.x1),y:Math.min(Me.y,Me.y1),width:Math.abs(Me.x1-Me.x),height:Math.abs(Me.y1-Me.y),class:"box"+(Me.x1<Me.x?" touch":"")})}var be=[],Si="",kh=null,__=()=>be.length>1?`\u05E0\u05D1\u05D7\u05E8\u05D5 ${be.length} \u05E4\u05E8\u05D9\u05D8\u05D9\u05DD \u05DE\u05D4\u05DE\u05D5\u05D3\u05DC`:be[0].kind==="face"?"\u05E0\u05D1\u05D7\u05E8 \u05DE\u05E9\u05D8\u05D7 \u05D0\u05D7\u05D3":be[0].kind==="body"?"\u05E0\u05D1\u05D7\u05E8 \u05D2\u05D5\u05E3 \u05D0\u05D7\u05D3":"\u05E0\u05D1\u05D7\u05E8\u05D4 \u05E7\u05D1\u05D5\u05E6\u05D4 \u05D0\u05D5 \u05E7\u05D5\u05DE\u05E4\u05D5\u05E0\u05E0\u05D8";function Tl(){be=[],Si="",kh=null,Fo&&Nt==="select"&&(Ae.shut.paint=!0,Fo=!1,ko())}function wl(i){if(!i.length)return Tl();let t=!be.length;be=i,kh=null,mr("paint")||(Fo=!0,M_("paint")),t&&requestAnimationFrame(()=>{let e=At("[data-part=paint]");e&&be.length&&e.scrollIntoView({block:"nearest"})})}function dT(i,t,e){let n=Y.hit(i,t);if(!n){e||Tl();return}let s=Se.parts[n.part],r=Si&&(s.key===Si||s.key.startsWith(Si+"/"));!e&&!r&&(Si="");let o=s.alias&&be.find(c=>c.kind==="body"&&c.part===n.part),a=o||Pp(Se,n,Si),l=be.some(c=>c.k===a.k&&c.kind===a.kind);if(!e){l&&be.length===1||wl([a]);return}wl(l?be.filter(c=>c.k!==a.k||c.kind!==a.kind):[...be,a])}function pT(i,t,e){let n=Y.hit(i,t);if(!n)return;if(Se.parts[n.part].alias){let r=Gx(Se,n.part);wl([...e?be.filter(o=>o.part!==n.part):[],r])}else{let r=be.length===1&&be[0];if(e||!r||r.kind!=="group"||!r.parts.includes(n.part))return;Si=r.k,wl([Pp(Se,n,Si)])}It(),_e()}function mT(){let i=be.length===1&&Si;if(!i)return Tl();Si=i.includes("/")?i.slice(0,i.lastIndexOf("/")):"",wl([Ip(Se,i)])}function gT(){let i=new Set,t=new Set,e=ce().paint;for(let n of be)for(let s of n.faces){let r=Y.look(Se.faces[s].part,s,e);i.add(r.t||""),t.add(r.m||"")}return{t:i.size===1?[...i][0]:void 0,m:t.size===1?[...t][0]:void 0}}function Kx(i,t,e){let n=()=>{for(let s of be)Wx(Se,ce().paint,s,i,t,(...r)=>Y.look(...r))};e?(n(),Ge("base")):(te(n,"base"),It())}function xT(){let{t:i,m:t}=gT(),e=kh??g_(i||vl||Hs);return Bn("\u05E6\u05D1\u05D9\u05E2\u05D4",Q("p",{textContent:__()}),aT(["solid","x","h","none"],t===void 0?"":t||"solid",n=>Kx(n)),...zp("base",i||(e==="plain"?Do:Hs),(n,s)=>{y_(n,!0),Kx("type",n,s)},{way:e,set:n=>{kh=n,It()},now:i}),Q("button",{className:"ghost",textContent:"\u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05D1\u05D7\u05D9\u05E8\u05D4",title:"Esc",onclick:()=>{Tl(),It(),_e()}}))}var y_=(i,t)=>{vr(i)||$s(i)?vl=i:(vl=null,Hs=i),t||It()};function _T(i,t){return[...et.fillTypes.map(e=>m_(et.fillTypes,e,e.id===i,()=>t(e.id),[Q("div",{className:"sub"},Vs("\u05D2\u05E8\u05D3\u05D9\u05D0\u05E0\u05D8",e.grad,n=>te(()=>{e.grad=n})),Vs("\u05D1\u05DE\u05E7\u05E8\u05D0",!e.hide,n=>te(()=>{e.hide=!n},"marks")))])),Q("button",{className:"ghost",textContent:"+ \u05D9\u05D9\u05E2\u05D5\u05D3",onclick:()=>{let e=Nn();te(()=>et.fillTypes.push({id:e,name:"\u05D9\u05D9\u05E2\u05D5\u05D3 \u05D7\u05D3\u05E9",color:"#c9a227",grad:!1})),t(e)}})]}var Bn=(i,...t)=>({t:i,k:t}),_r={views:"\u05DE\u05D1\u05D8\u05D9\u05DD \u05D5\u05E9\u05DB\u05D1\u05D5\u05EA",item:"\u05D0\u05DC\u05DE\u05E0\u05D8",paint:"\u05E6\u05D1\u05D9\u05E2\u05D4",style:"\u05E1\u05D2\u05E0\u05D5\u05DF"},_l=Object.keys(_r),v_="axo-panel-v1",Ae={order:_l,gone:{},shut:{views:!0,paint:!0}},Nh=!1,Fo=!1;try{let i=JSON.parse(localStorage.getItem(v_));i&&(Ae={order:[...i.order.filter(t=>_r[t]),..._l.filter(t=>!i.order.includes(t))],gone:i.gone||{},shut:i.shut||{}})}catch{}var ko=()=>{try{localStorage.setItem(v_,JSON.stringify(Ae))}catch{}},mr=i=>!Ae.gone[i]&&!Ae.shut[i];function M_(i){mr(i)||(Ae.gone[i]&&Ee(`"${_r[i]}" \u05D4\u05D5\u05D7\u05D6\u05E8 \u05DC\u05E4\u05D0\u05E0\u05DC`),delete Ae.gone[i],delete Ae.shut[i],ko())}function jx(i){i==="paint"&&(Fo=!1),Ae.shut[i]?delete Ae.shut[i]:Ae.shut[i]=!0,ko(),It()}var S_=i=>{Ae.order=i,ko(),It()};function yT(i,t){if(i.button)return;i.preventDefault();let e=i.clientY,n=At(".choices"),s=h=>n.querySelector(`[data-row="${h}"]`),r=Ae.order.indexOf(t),o=s(Ae.order[1]).offsetTop-s(Ae.order[0]).offsetTop,a=Ae.order,l=!1,c=h=>{if(!l){if(Math.abs(h.clientY-e)<4)return;l=!0,n.classList.add("sorting"),s(t).classList.add("held")}let d=Ae.order.filter(p=>p!==t);d.splice(Math.max(0,Math.min(d.length,r+Math.round((h.clientY-e)/o))),0,t),a=d,a.forEach((p,_)=>{s(p).style.order=_+1})},u=h=>{removeEventListener("pointermove",c),removeEventListener("pointerup",u),removeEventListener("pointercancel",u),removeEventListener("keydown",f,!0),l&&(h.type==="pointerup"?S_(a):It())},f=h=>{h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),u(h))};addEventListener("pointermove",c),addEventListener("pointerup",u),addEventListener("pointercancel",u),addEventListener("keydown",f,!0)}function vT(i,t){let e=[...Ae.order],n=e.indexOf(i),s=n+t;s<0||s>=e.length||(e.splice(n,1),e.splice(s,0,i),S_(e),At(`[data-row="${i}"] .grab`).focus())}var b_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',MT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/></svg>',ST='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16l-6.200 7.500V19l-3.600-2v-4.500z"/></svg>';function bT(i,{t,k:e}){let n=mr(i);return Q("section",{"data-part":i},Q("div",{className:"head",onclick:()=>jx(i)},Q("button",{className:"fold",innerHTML:b_,title:n?"\u05E1\u05D2\u05D9\u05E8\u05D4":"\u05E4\u05EA\u05D9\u05D7\u05D4","aria-label":_r[i],"aria-expanded":String(n),onclick:s=>{s.stopPropagation(),jx(i),At(`[data-part="${i}"] .fold`).focus()}}),Q("h2",{textContent:t})),...n?[Q("div",{className:"body"},...e)]:[])}function wT(){let i=_l.filter(t=>!Ae.gone[t]).length;return Q("div",{className:"filter"},Q("button",{id:"filter",innerHTML:ST+`<span>\u05E1\u05D9\u05E0\u05D5\u05DF${i<_l.length?` (${i} \u05DE\u05EA\u05D5\u05DA ${_l.length})`:""}</span>`,title:"\u05D0\u05D9\u05DC\u05D5 \u05D7\u05DC\u05E7\u05D9\u05DD \u05D9\u05D5\u05E4\u05D9\u05E2\u05D5 \u05D1\u05E4\u05D0\u05E0\u05DC, \u05D5\u05D1\u05D0\u05D9\u05D6\u05D4 \u05E1\u05D3\u05E8","aria-expanded":String(Nh),onclick:()=>{Nh=!Nh,It(),At("#filter").focus()}}),...Nh?[Q("div",{className:"choices",role:"group","aria-label":"\u05DE\u05D4 \u05DC\u05D4\u05E6\u05D9\u05D2 \u05D1\u05E4\u05D0\u05E0\u05DC"},...Ae.order.map(t=>Q("div",{className:"choice","data-row":t},Vs(_r[t],!Ae.gone[t],e=>{e?(delete Ae.gone[t],delete Ae.shut[t]):Ae.gone[t]=!0,ko(),It()}),Q("button",{className:"grab",innerHTML:MT,title:"\u05D2\u05E8\u05D9\u05E8\u05D4 \u05DC\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05E1\u05D3\u05E8","aria-label":`\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05DE\u05D9\u05E7\u05D5\u05DD \u05E9\u05DC ${_r[t]}, \u05D7\u05E6\u05D9\u05DD \u05DC\u05DE\u05E2\u05DC\u05D4 \u05D5\u05DC\u05DE\u05D8\u05D4`,onpointerdown:e=>yT(e,t),onkeydown:e=>{(e.key==="ArrowUp"||e.key==="ArrowDown")&&(e.preventDefault(),vT(t,e.key==="ArrowUp"?-1:1))}}))))]:[])}function It(){document.querySelectorAll("#tools [data-t]").forEach(a=>a.setAttribute("aria-pressed",a.dataset.t===Nt)),At("#hint").textContent=p_[Nt][1],be.length&&(Gt||Nt!=="select")&&Tl();let i=et.style,t={},e=Gt&&Ln(Gt),n=ce();if(mr("views")&&(t.views=LT()),e){let a=(c,u,f="marks")=>{te(()=>{e[c]=u},f),It()},l=[];e.kind==="arrow"&&l.push(...Zx(e.type,c=>a("type",c)),...e_(e),Q("button",{textContent:"\u05D4\u05D9\u05E4\u05D5\u05DA \u05DB\u05D9\u05D5\u05D5\u05DF",onclick:()=>a("pts",[...e.pts].reverse())})),e.kind==="area"&&l.push(Q("p",{textContent:`\u05E9\u05D8\u05D7: ${Math.round(BT(Y.areaLine(e))).toLocaleString()} \u05DE"\u05E8 (\u05D1\u05D4\u05D9\u05D8\u05DC)`}),...zp("area",e.type,(c,u)=>{u?(e.type=c,Ge("marks")):a("type",c)}),...e_(e)),e.kind==="pin"&&l.push(u_(e.icon,c=>a("icon",c)),...c_(e.icon,e,!0),...i_(e,c=>{te(c,"marks"),It()},()=>Ge("marks"))),e.kind==="text"&&l.push(...Qx(e,c=>{te(c,"marks"),It()},()=>Ge("marks"))),e.kind==="shape"&&l.push(...s_(e,c=>{te(c,"marks"),It()},()=>Ge("marks"))),e.kind==="scatter"&&l.push(...t_(e,()=>Ge("marks"))),l.push(UT(),AT(e),...FT(e),Q("button",{className:"danger",textContent:"\u05DE\u05D7\u05D9\u05E7\u05D4",onclick:Al})),t.item=Bn({arrow:"\u05D7\u05E5 \u05E0\u05D1\u05D7\u05E8",area:"\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF \u05E0\u05D1\u05D7\u05E8",pin:"\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05E0\u05D1\u05D7\u05E8",text:"\u05D8\u05E7\u05E1\u05D8 \u05E0\u05D1\u05D7\u05E8",scatter:"\u05E9\u05D5\u05E8\u05D4 \u05E0\u05D1\u05D7\u05E8\u05EA",shape:"\u05E6\u05D5\u05E8\u05D4 \u05E0\u05D1\u05D7\u05E8\u05EA"}[e.kind],...l)}let s=()=>be.length?xT():Bn("\u05E6\u05D1\u05D9\u05E2\u05D4",Q("p",{className:"dim",textContent:"\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05D2\u05D5\u05E3 \u05D0\u05D5 \u05DE\u05E9\u05D8\u05D7 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4, \u05D5\u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D9\u05D5\u05E4\u05D9\u05E2\u05D5 \u05DB\u05D0\u05DF. \u05D0\u05EA \u05E6\u05D1\u05E2 \u05D4\u05E7\u05E8\u05E7\u05E2 \u05DE\u05E9\u05E0\u05D9\u05DD \u05EA\u05D7\u05EA \u05E1\u05D2\u05E0\u05D5\u05DF \u2190 \u05E8\u05E7\u05E2."}),Q("button",{className:"ghost",textContent:"\u05D4\u05D7\u05D6\u05E8\u05EA \u05DB\u05DC \u05D4\u05DE\u05D5\u05E1\u05EA\u05E8\u05D9\u05DD \u05D5\u05D4\u05E9\u05E7\u05D5\u05E4\u05D9\u05DD",disabled:!Object.values(n.paint).some(a=>a.m),onclick:()=>te(()=>{for(let a in n.paint)delete n.paint[a].m,n.paint[a].t||delete n.paint[a]},"base")}));mr("paint")&&(t.paint=s()),e||(Nt==="clean"?t.item=uT():Nt==="area"?t.item=Bn("\u05E6\u05D1\u05E2 \u05D4\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF",n_(),...zp("area",vl||Hs,y_)):Nt==="arrow"||Nt==="vert"?t.item=Bn("\u05E1\u05D5\u05D2 \u05D7\u05E5",...Nt==="arrow"?[n_()]:[],...Zx(Ml,a=>{Ml=a,It()})):Nt==="pin"?t.item=Bn("\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF",u_(gl,a=>{gl=a,It()}),...c_(gl,Fp),...i_(Fp,a=>{a(),It()},()=>{})):Nt==="shape"?(R_(),t.item=Bn("\u05E6\u05D5\u05E8\u05D5\u05EA",...s_(Sl,a=>{a(),It()},()=>{}))):Nt==="text"?t.item=Bn("\u05D8\u05E7\u05E1\u05D8",...Qx(xl,a=>{a(),Zt=null,It(),_e()},()=>{})):Nt==="scatter"?t.item=Bn("\u05E2\u05E6\u05D9\u05DD \u05D5\u05D0\u05E0\u05E9\u05D9\u05DD",xr({tree:"\u05E2\u05E6\u05D9\u05DD",man:"\u05D0\u05E0\u05E9\u05D9\u05DD"},Uh.what,a=>{Uh=f_[a],It()}),...t_(Uh,()=>{})):t.item=Bn("\u05D0\u05DC\u05DE\u05E0\u05D8",Q("p",{className:"dim",textContent:be.length?`${__()}. \u05E2\u05D5\u05E8\u05DB\u05D9\u05DD \u05EA\u05D7\u05EA "\u05E6\u05D1\u05D9\u05E2\u05D4". Shift \u05DE\u05D5\u05E1\u05D9\u05E3 \u05D0\u05D5 \u05DE\u05D5\u05E8\u05D9\u05D3, \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05E0\u05DB\u05E0\u05E1\u05EA \u05E4\u05E0\u05D9\u05DE\u05D4, Esc \u05D7\u05D5\u05D6\u05E8.`:"\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D2\u05D5\u05E3 \u05D0\u05D5 \u05E2\u05DC \u05D0\u05DC\u05DE\u05E0\u05D8 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4, \u05D0\u05D5 \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05DB\u05DC\u05D9 \u05DE\u05D4\u05E1\u05E8\u05D2\u05DC."}),...ms&&Nt==="select"?[Q("button",{textContent:`\u05D4\u05D3\u05D1\u05E7\u05EA "${Oo(ms.it)}" \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E7\u05D5\u05DD`,title:"Ctrl+V",onclick:jh})]:[]));let r=(a,l,c,u,f,h="base")=>zn(a,Gs(i[l],c,u,f,d=>{i[l]=d,Ge(h)}));mr("style")&&(t.style=Bn("\u05E1\u05D2\u05E0\u05D5\u05DF",xr(Object.fromEntries(Object.entries(Zs).map(([a,l])=>[a,l.name])),i.preset,a=>{te(()=>{Object.assign(i,Zs[a],{preset:a})}),It()}),r("\u05DB\u05D9\u05D5\u05D5\u05DF \u05D4\u05E6\u05DC","az",0,360,1),r("\u05D2\u05D5\u05D1\u05D4 \u05D4\u05E9\u05DE\u05E9","el",15,80,1),r("\u05E2\u05D5\u05E6\u05DE\u05EA \u05E6\u05DC","shadow",0,1,.02),r("\u05E8\u05DB\u05D5\u05EA \u05E6\u05DC","blur",0,1,.02),r("\u05D4\u05E6\u05DC\u05DC\u05D4 \u05D1\u05D9\u05DF \u05E0\u05E4\u05D7\u05D9\u05DD","ao",0,1,.02),r("\u05D4\u05E6\u05DC\u05DC\u05D4 \u05E2\u05DC \u05D4\u05E4\u05D0\u05D5\u05EA","face",0,1,.02),r("\u05D8\u05D5\u05D5\u05D7 \u05D4\u05D4\u05E6\u05DC\u05DC\u05D4","reach",2,24,.5),r("\u05D7\u05D5\u05DD \u05D4\u05D0\u05D5\u05E8","warm",0,1,.02),Q("div",{className:"swatches",role:"group","aria-labelledby":"sw-title"},Q("span",{id:"sw-title",textContent:"\u05E6\u05D1\u05E2\u05D9\u05DD"}),Q("div",{},...[["\u05E7\u05D5\u05D5\u05D9\u05DD","edge","lines"],["\u05E0\u05E4\u05D7\u05D9\u05DD","base","solids"],["\u05E8\u05E7\u05E2","ground","ground"]].map(([a,l,c])=>{let u=Q("button",{className:"swatch","data-tip":a,"aria-label":a,id:c,"aria-expanded":String(No===l),innerHTML:Zh[l],onclick:()=>{No=No===l?null:l,It(),At("#"+u.id).focus()}});return u.style.setProperty("--c",i[l]),u}))),...No==="edge"?[Q("div",{className:"lines",role:"group","aria-label":"\u05E7\u05D5\u05D5\u05D9\u05DD"},Q("div",{className:"paint"},bi("edge","\u05E6\u05D1\u05E2 \u05D4\u05E7\u05D5",i.edge,a=>{i.edge=a,At("#lines").style.setProperty("--c",a),Ge("base")})),r("\u05E2\u05D5\u05D1\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD","edgeW",0,3,.1),r("\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8 \u05D7\u05D9\u05E6\u05D5\u05E0\u05D9","sil",0,9,.1),r("\u05E1\u05E7\u05D9\u05E6\u05EA\u05D9","sketch",0,1,.02))]:[],...No==="base"?[Q("div",{className:"lines",role:"group","aria-label":"\u05E0\u05E4\u05D7\u05D9\u05DD"},Q("div",{className:"paint"},bi("base","\u05E6\u05D1\u05E2 \u05D4\u05E0\u05E4\u05D7\u05D9\u05DD",i.base,a=>{i.base=a,At("#solids").style.setProperty("--c",a),Ge("base")})),Vs("\u05E6\u05D1\u05E2\u05D9\u05DD \u05DE\u05E7\u05D5\u05E8\u05D9\u05D9\u05DD \u05DE\u05D4\u05DE\u05D5\u05D3\u05DC",i.materials,a=>te(()=>{i.materials=a},"base")))]:[],...No==="ground"?[Q("div",{className:"lines",role:"group","aria-label":"\u05E8\u05E7\u05E2"},Q("div",{className:"paint"},bi("ground","\u05E6\u05D1\u05E2 \u05D4\u05E8\u05E7\u05E2",i.ground,a=>{i.ground=a,At("#ground").style.setProperty("--c",a),Ge("base")})),Vs("\u05DE\u05E9\u05D8\u05D7 \u05E7\u05E8\u05E7\u05E2",i.groundOn,a=>te(()=>{i.groundOn=a},"base")),r("\u05D3\u05D4\u05D9\u05D9\u05D4 \u05D1\u05E9\u05D5\u05DC\u05D9\u05D9\u05DD","vignette",0,1,.02,"view"),Vs("\u05DE\u05E7\u05E8\u05D0",i.legend,a=>te(()=>{i.legend=a},"marks")))]:[]));let o=At("#panel").scrollTop;At("#panel").replaceChildren(wT(),...Ae.order.filter(a=>!Ae.gone[a]).map(a=>bT(a,t[a]||Bn(_r[a])))),At("#panel").scrollTop=o}var w_=(i,t,e)=>[xr({lie:"\u05E2\u05DC \u05D4\u05DE\u05E9\u05D8\u05D7",stand:"\u05DE\u05D5\u05DC \u05D4\u05E6\u05D5\u05E4\u05D4"},i.stand?"stand":"lie",n=>{n==="stand"!=!!i.stand&&t(()=>{i.stand=n==="stand",i.id&&e(),delete i.z})}),...i.stand?[Vs("\u05E7\u05D5 \u05E9\u05DE\u05D7\u05D1\u05E8 \u05DC\u05E7\u05E8\u05E7\u05E2",i.stem!==!1,n=>t(()=>{i.stem=n}))]:[]];function Qx(i,t,e){let n=()=>{let s=i.pts.map(r=>Y.toLocal(r));if(i.stand)i.pts=[Y.toWorld(s.length>1?s[0].clone().lerp(s[1],.5):s[0])];else{let r=Y.normal(i.n),o=Y.facing()[0];o.addScaledVector(r,-o.dot(r)).normalize().multiplyScalar(Y.unit*6),i.pts=[s[0].clone().sub(o),s[0].clone().add(o)].map(a=>Y.toWorld(a))}Pe=null};return[zn("\u05D8\u05E7\u05E1\u05D8",Q("input",{type:"text",value:i.text,onchange:s=>{i.id&&Bo(),i.text=s.target.value,e()}})),...w_(i,t,n),zn("\u05D2\u05D5\u05D3\u05DC",Gs(i.size,.6,8,.1,s=>{i.size=s,e()})),Q("div",{className:"paint"},bi("text","\u05E6\u05D1\u05E2 \u05D4\u05D8\u05E7\u05E1\u05D8",i.color,s=>{i.color=s,e()}),Q("i"),bi("area","\u05E6\u05D1\u05E2 \u05D4\u05E8\u05E7\u05E2",i.bg||"#ffffff",s=>{i.bg=s,i.plate=!0,At("[data-none=plate]").setAttribute("aria-pressed","false"),e()}),Q("button",{className:"swatch",innerHTML:Zh.noFill,"data-tip":"\u05D1\u05DC\u05D9 \u05E8\u05E7\u05E2","aria-label":"\u05D1\u05DC\u05D9 \u05E8\u05E7\u05E2","data-none":"plate","aria-pressed":!i.plate,onclick:()=>{t(()=>{i.plate=!i.plate,i.bg=i.bg||"#ffffff"}),At("[data-none=plate]").focus()}}))]}var t_=(i,t)=>[zn("\u05DE\u05E8\u05D5\u05D5\u05D7",Gs(i.gap,1.5,25,.5,e=>{i.gap=e,t()})),zn("\u05D2\u05D5\u05D1\u05D4",Gs(i.h,i.what==="tree"?2:1,i.what==="tree"?18:5,.25,e=>{i.h=e,t()})),Q("div",{className:"paint"},bi(i.what==="tree"?"tree":"man",i.what==="tree"?"\u05E6\u05D1\u05E2 \u05D4\u05E2\u05E6\u05D9\u05DD":"\u05E6\u05D1\u05E2 \u05D4\u05D0\u05E0\u05E9\u05D9\u05DD",i.color,e=>{i.color=e,t()}))],TT={front:["\u05D4\u05D1\u05D0\u05D4 \u05DC\u05E7\u05D3\u05DE\u05D4",'<path class="s" d="M4 4h16v2.200H4z"/><path d="M12 20V9.500M7.500 14 12 9.500l4.500 4.500"/>'],up:["\u05E7\u05D3\u05D9\u05DE\u05D4",'<path d="M12 19V6M7 11l5-5 5 5"/>'],down:["\u05D0\u05D7\u05D5\u05E8\u05D4",'<path d="M12 5v13M7 13l5 5 5-5"/>'],back:["\u05D4\u05E2\u05D1\u05E8\u05D4 \u05DC\u05E8\u05E7\u05E2",'<path class="s" d="M4 17.800h16V20H4z"/><path d="M12 4v10.500M7.500 10l4.500 4.500 4.500-4.500"/>']},T_=(i,t)=>Ax(ce().items,i,t,(e,n)=>Y.overlaps(e,n));function A_(i){let t=Gt&&Ln(Gt);if(!t)return;let e=T_(t,i);if(e===null)return Ee(i==="front"||i==="up"?"\u05D0\u05D9\u05DF \u05DE\u05E2\u05DC\u05D9\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8 \u05D7\u05D5\u05E4\u05E3":"\u05D0\u05D9\u05DF \u05DE\u05EA\u05D7\u05EA\u05D9\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8 \u05D7\u05D5\u05E4\u05E3");te(()=>Ex(ce().items,t,e),"marks"),It()}var AT=i=>Q("div",{className:"order",role:"group","aria-label":"\u05E1\u05D3\u05E8"},Q("span",{textContent:"\u05E1\u05D3\u05E8"}),...Object.entries(TT).map(([t,[e,n]])=>Q("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`,"data-tip":e,"aria-label":e,"data-order":t,disabled:T_(i,t)===null,onclick:()=>{A_(t);let s=At(`[data-order=${t}]`);s&&s.focus()}})));function e_(i){if(i.vertical)return[];let t=a=>i.kind==="area"||a>0&&a<i.pts.length-1,e=i.pts.map((a,l)=>l).filter(t),n=a=>a.every(l=>Fs(i,l))?"sharp":a.some(l=>Fs(i,l))?"":"round",s=(a,l)=>{te(()=>E_(i,a,l==="sharp"),"marks"),It()},r={sharp:"\u05D7\u05D3\u05D5\u05EA",round:"\u05DE\u05E2\u05D5\u05D2\u05DC\u05D5\u05EA"},o=[];return e.length&&o.push(zn("\u05DB\u05DC \u05D4\u05E4\u05D9\u05E0\u05D5\u05EA",xr(r,n(e),a=>s(e,a))),zn("\u05E8\u05D3\u05D9\u05D5\u05E1",Gs(i.round??.7,.05,1,.05,a=>{i.round=a,Ge("marks")}))),Pe!==null&&t(Pe)&&o.push(zn("\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05E9\u05E0\u05D1\u05D7\u05E8\u05D4",xr({sharp:"\u05D7\u05D3\u05D4",round:"\u05DE\u05E2\u05D5\u05D2\u05DC\u05EA"},n([Pe]),a=>s([Pe],a)))),Pe!==null&&o.push(Q("button",{textContent:"\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4",disabled:i.pts.length<=Vh(i),onclick:()=>Wp(Pe)})),o}function E_(i,t,e){i.straight&&(i.pts.forEach(n=>{n[3]=1}),delete i.straight),t.forEach(n=>{i.pts[n][3]=e?1:2})}var Vh=i=>({area:3,scatter:1,pin:1})[i.kind]||2,Jh=i=>["arrow","area","scatter"].includes(i.kind)&&!i.vertical;function Wp(i){let t=Ln(Gt);if(t){if(t.pts.length===1)return Al();if(!Jh(t)||t.pts.length<=Vh(t))return Ee(`\u05E6\u05E8\u05D9\u05DA \u05DC\u05E4\u05D7\u05D5\u05EA ${Vh(t)} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05DC\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05DB\u05D5\u05DC: \u05D1\u05D7\u05D9\u05E8\u05D4 \u05DE\u05D7\u05D3\u05E9 \u05D5\u05BEDelete`,!0);te(()=>t.pts.splice(i,1),"marks"),Pe=Math.min(i,t.pts.length-1),It(),_e()}}var n_=()=>Vs("\u05DB\u05DC \u05E0\u05E7\u05D5\u05D3\u05D4 \u05E0\u05E6\u05DE\u05D3\u05EA \u05DC\u05DE\u05E9\u05D8\u05D7 \u05E9\u05DE\u05EA\u05D7\u05EA\u05D9\u05D4",Op,i=>{Op=i});function i_(i,t,e){return C_(Ch(i,et.style.pin==="solid"),i,t,e)}function C_(i,t,e,n){let s=(r,o,a,l)=>[bi(o,r,i[o],c=>{t[o]=c,t[a]&&(delete t[a],At(`[data-none=${o}]`).setAttribute("aria-pressed","false")),n()}),Q("button",{className:"swatch",innerHTML:Zh[a],"data-tip":l,"aria-label":l,"data-none":o,"aria-pressed":!!t[a],onclick:()=>{e(()=>{t[a]?delete t[a]:t[a]=!0}),At(`[data-none=${o}]`).focus()}})];return[Q("div",{className:"paint"},...s("\u05E6\u05D1\u05E2 \u05D4\u05DE\u05D9\u05DC\u05D5\u05D9","fill","noFill","\u05DE\u05D9\u05DC\u05D5\u05D9 \u05E9\u05E7\u05D5\u05E3"),Q("i"),...s("\u05E6\u05D1\u05E2 \u05E7\u05D5 \u05D4\u05DE\u05EA\u05D0\u05E8","line","noLine","\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8 \u05E9\u05E7\u05D5\u05E3"))]}var R_=()=>{if(!Sl.w){let i=Math.max(1,Math.round(Y.unit*10));Object.assign(Sl,{w:i,d:i})}};function s_(i,t,e){let n=Math.max(i.w,i.d,Math.ceil(Y.unit*60)),s=(o,a,l=.5,c=n,u=.5)=>zn(o,Gs(i[a]||0,l,c,u,f=>{i[a]=f,e()})),r=o=>`<svg viewBox="-.62 -.62 1.24 1.24" aria-hidden="true"><path d="M${o.map(([a,l])=>a.toFixed(3)+" "+(-l).toFixed(3)).join("L")}Z"/></svg>`;return[Q("div",{className:"icons shapes"},...Object.entries(Ph).map(([o,[a,l]])=>Q("button",{innerHTML:r(l),"data-tip":a,"aria-label":a,"aria-pressed":o===i.shape,onclick:()=>t(()=>{i.shape=o})}))),...w_(i,t,()=>{i.rot=i.stand?0:i.turn||0}),s("\u05E8\u05D5\u05D7\u05D1","w"),s(i.stand?"\u05D2\u05D5\u05D1\u05D4":"\u05D0\u05D5\u05E8\u05DA","d"),...i.id?[s("\u05E1\u05D9\u05D1\u05D5\u05D1","rot",0,360,1)]:[],...C_(i,i,t,e),...i.noLine?[]:[s("\u05E2\u05D5\u05D1\u05D9 \u05D4\u05DE\u05EA\u05D0\u05E8","lw",.5,6,.1)]]}function yl(i){let t=ce(),e=Th(i),n=vi(i,t.hide);te(()=>{t.items.push(i),n&&delete t.hide[e]},"marks"),n&&Ee(`\u05D4\u05E9\u05DB\u05D1\u05D4 "${bp[e.slice(2)]}" \u05D4\u05D9\u05D9\u05EA\u05D4 \u05DE\u05D5\u05E1\u05EA\u05E8\u05EA \u05D1\u05DE\u05D1\u05D8 \u05D4\u05D6\u05D4 \u05D5\u05D4\u05D5\u05E6\u05D2\u05D4 \u05DE\u05D7\u05D3\u05E9`),mr("views")&&It()}var ET='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle class="s" cx="12" cy="12" r="2.800"/><path class="off" d="M4 20 20 4"/></svg>',Bs=new Set,Dh=null,r_=0;function Oo(i){let t=e=>(e.find(n=>n.id===i.type)||$s(i.type)&&{name:"\u05D8\u05E7\u05E1\u05D8\u05D5\u05E8\u05D4: "+xs[yr(i.type).p]}||{name:"\u05E6\u05D1\u05E2 \u05D7\u05D5\u05E4\u05E9\u05D9"}).name;return{pin:()=>i.icon==="letter"?`\u05D0\u05D5\u05EA ${i.letter||"\u05D0"}`:Us[i.icon]?Us[i.icon][0]:(et.icons.find(e=>e.id===i.icon)||{name:"\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF"}).name,text:()=>i.text,arrow:()=>t(et.arrowTypes),area:()=>t(et.fillTypes),shape:()=>Ph[i.shape][0],scatter:()=>i.pts.length>1?"\u05E9\u05D5\u05E8\u05D4":"\u05D1\u05D5\u05D3\u05D3"}[i.kind]()}function o_(i,t=null){et.cur=i,Nt="select",Zt=null,Pe=null,Gt=t&&Ln(t)&&!vi(Ln(t),ce().hide)?t:null,Yh()}var CT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 19.500l1-4.500L16 4.500l3.500 3.500L9 18.500zM13.500 7l3.500 3.500"/></svg>',RT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 7h15M9 7V4.500h6V7M6.500 7l1 13h9l1-13M10 10.500v6M14 10.500v6"/></svg>',ml=null;function a_(i){ml=i,It();let t=At(".rename");t.focus(),t.select()}async function PT(i){let t=et.schemes.find(a=>a.id===i),e=t.items.length,n=Object.keys(t.paint).length,s=[...e?[e===1?"\u05D0\u05DC\u05DE\u05E0\u05D8 \u05D0\u05D7\u05D3 \u05E9\u05E1\u05D5\u05DE\u05DF":`${e} \u05D0\u05DC\u05DE\u05E0\u05D8\u05D9\u05DD \u05E9\u05E1\u05D5\u05DE\u05E0\u05D5`]:[],...n?[n===1?"\u05E6\u05D1\u05D9\u05E2\u05D4 \u05D0\u05D7\u05EA":`${n} \u05E6\u05D1\u05D9\u05E2\u05D5\u05EA`]:[]];At("#sure h2").textContent=`\u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05EA \u05D4\u05DE\u05D1\u05D8 "${t.name}"?`,At("#sure p").textContent=(s.length?`\u05D9\u05D9\u05DE\u05D7\u05E7\u05D5 \u05D2\u05DD ${s.join(" \u05D5\u05BE")}. `:"")+'\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05D7\u05D6\u05E8 \u05E2\u05DD "\u05D1\u05D9\u05D8\u05D5\u05DC \u05E4\u05E2\u05D5\u05DC\u05D4".';let r=At("#sure");if(r.returnValue="",r.showModal(),await new Promise(a=>r.addEventListener("close",a,{once:!0})),r.returnValue!=="yes")return;let o=et.schemes.findIndex(a=>a.id===i);o<0||et.schemes.length<2||(o===et.cur&&(Gt=Zt=null,Pe=null),te(()=>{et.schemes.splice(o,1),(o<et.cur||o===et.cur&&o>0)&&et.cur--}),zo(),It(),Ee(`\u05D4\u05DE\u05D1\u05D8 "${t.name}" \u05E0\u05DE\u05D7\u05E7`))}var IT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.500h4l1.700-2.500h6.600L17 7.500h4v11.500H3z"/><circle cx="12" cy="13" r="3.600"/></svg>';function LT(){Dh!==ce().id&&(Bs.delete(Dh),Dh=ce().id,Bs.add(Dh));let i=l=>{It();let c=document.querySelector(`[data-k="${CSS.escape(l)}"]`);c&&c.focus({preventScroll:!0})},t=(l,c,u)=>{te(()=>{u();let f=Gt&&Ln(Gt);f&&vi(f,ce().hide)&&(Gt=null,Pe=null)},c),i(l)},e=(l,c,u,f,h,d="layer")=>Q("button",{className:d,innerHTML:ET,"data-k":l,"aria-pressed":c,"aria-label":u,title:c?"\u05D4\u05E1\u05EA\u05E8\u05D4":"\u05D4\u05E6\u05D2\u05D4",onclick:f},...h?[Q("span",{textContent:h})]:[]),n=(l,c)=>Q("button",{className:"caret",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',"data-k":">"+l,"aria-expanded":Bs.has(l),"aria-label":"\u05E4\u05EA\u05D9\u05D7\u05EA "+c,onclick:()=>{Bs.has(l)?Bs.delete(l):Bs.add(l),i(">"+l)}}),s=et.schemes.map((l,c)=>{let u=l.hide||{},f=l.id,h=(p,_)=>t(`${f}|${p}`,_,()=>{l.hide={...l.hide},l.hide[p]?delete l.hide[p]:l.hide[p]=!0}),d=[];if(Bs.has(f)){for(let[p,_]of h_)d.push(Q("div",{className:"leaf"},e(`${f}|${p}`,!u[p],_,()=>h(p,"all"),_)));for(let[p,_]of Object.entries(bp)){let m="d:"+p,g=l.items.filter(T=>Th(T)===m),y=`${f}|${m}`,S={},v=g.filter(T=>T.off).length;if(!g.length)continue;let w=e(y,!u[m],_,()=>h(m,"marks"),_);if(w.append(Q("small",{textContent:v&&!u[m]?`${g.length-v} \u05DE\u05EA\u05D5\u05DA ${g.length}`:g.length})),d.push(Q("div",{className:"leaf"},n(y,_),w)),Bs.has(y))for(let T of g){let x=Oo(T),M=g.filter(P=>Oo(P)===x).length>1,A=M?`${x} ${S[x]=(S[x]||0)+1}`:x,b=f+"|"+T.id;d.push(Q("div",{className:"one"+(u[m]?" dim":"")},e(b,!T.off,"\u05D4\u05E6\u05D2\u05EA "+A,()=>t(b,"marks",()=>{T.off?delete T.off:T.off=!0}),"","eye"),Q("button",{className:"pick",textContent:A,"aria-pressed":T.id===Gt,title:"\u05D1\u05D7\u05D9\u05E8\u05D4 \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4",onclick:()=>o_(c,T.id)})))}}}return Q("div",{className:"view"+(c===et.cur?" on":"")},Q("div",{className:"folder"},n(f,l.name),...ml===f?[Q("input",{type:"text",className:"rename",value:l.name,"aria-label":"\u05E9\u05DD \u05D4\u05DE\u05D1\u05D8",onkeydown:p=>{p.stopPropagation(),p.key==="Enter"?p.target.blur():p.key==="Escape"&&(ml=null,i("="+f))},onblur:p=>{if(ml!==f)return;ml=null;let _=p.target.value.trim();_&&_!==l.name&&te(()=>{l.name=_},"marks"),zo(),setTimeout(()=>i("="+f))}})]:[Q("button",{className:"name",textContent:l.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD",title:"\u05DE\u05E2\u05D1\u05E8 \u05DC\u05DE\u05D1\u05D8","aria-pressed":c===et.cur,onclick:()=>o_(c),ondblclick:()=>a_(f)}),Q("button",{className:"act",innerHTML:CT,"data-k":"="+f,"aria-label":"\u05E9\u05D9\u05E0\u05D5\u05D9 \u05D4\u05E9\u05DD \u05E9\u05DC "+l.name,title:"\u05E9\u05D9\u05E0\u05D5\u05D9 \u05E9\u05DD",onclick:()=>a_(f)}),Q("button",{className:"act",innerHTML:RT,"aria-label":"\u05DE\u05D7\u05D9\u05E7\u05EA "+l.name,title:et.schemes.length<2?"\u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05D9\u05E9\u05D0\u05E8 \u05DE\u05D1\u05D8 \u05D0\u05D7\u05D3":"\u05DE\u05D7\u05D9\u05E7\u05D4",disabled:et.schemes.length<2,onclick:()=>PT(f)})]),...d)}),r=ce(),o=Object.keys(r.hide||{}).length||r.items.some(l=>l.off),a=Q("div",{className:"tree",onscroll:l=>{r_=l.target.scrollTop}},...s);return requestAnimationFrame(()=>{a.scrollTop=r_}),Bn("\u05DE\u05D1\u05D8\u05D9\u05DD \u05D5\u05E9\u05DB\u05D1\u05D5\u05EA",Q("div",{className:"pair views"},Q("button",{innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>\u05DE\u05D1\u05D8 \u05D7\u05D3\u05E9</span>',title:"\u05DE\u05D1\u05D8 \u05E8\u05D9\u05E7, \u05D1\u05DC\u05D9 \u05E6\u05D1\u05D9\u05E2\u05D5\u05EA \u05D5\u05D1\u05DC\u05D9 \u05D0\u05DC\u05DE\u05E0\u05D8\u05D9\u05DD",onclick:iT}),Q("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${I_.copy[2]}</svg><span>\u05E9\u05DB\u05E4\u05D5\u05DC \u05DE\u05D1\u05D8</span>`,title:`\u05E2\u05D5\u05EA\u05E7 \u05E9\u05DC "${r.name}", \u05E2\u05DD \u05D4\u05E6\u05D1\u05D9\u05E2\u05D5\u05EA, \u05D4\u05D0\u05DC\u05DE\u05E0\u05D8\u05D9\u05DD \u05D5\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA`,onclick:sT})),a,Q("div",{className:"pair"},Q("button",{textContent:"\u05D4\u05E6\u05D2\u05EA \u05D4\u05DB\u05D5\u05DC",title:"\u05D1\u05DE\u05D1\u05D8 \u05D4\u05E0\u05D5\u05DB\u05D7\u05D9",disabled:!o,onclick:()=>t("","all",()=>{delete r.hide,r.items.forEach(l=>{delete l.off})})}),Q("button",{textContent:"\u05D4\u05D7\u05DC\u05D4 \u05E2\u05DC \u05DB\u05DC \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD",title:"\u05DE\u05E2\u05EA\u05D9\u05E7 \u05D0\u05EA \u05DE\u05E6\u05D1 \u05D4\u05E9\u05DB\u05D1\u05D5\u05EA \u05E9\u05DC \u05D4\u05DE\u05D1\u05D8 \u05D4\u05E0\u05D5\u05DB\u05D7\u05D9",disabled:et.schemes.length<2,onclick:()=>{te(()=>et.schemes.forEach(l=>{l.hide={...r.hide}})),Ee(`\u05D0\u05D5\u05EA\u05DF \u05E9\u05DB\u05D1\u05D5\u05EA \u05DE\u05D5\u05E6\u05D2\u05D5\u05EA \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D1\u05DB\u05DC ${et.schemes.length} \u05D4\u05DE\u05D1\u05D8\u05D9\u05DD`),It()}})))}var ms=null;function Kh(){let i=Gt&&Ln(Gt);return i?(ms={it:JSON.parse(JSON.stringify(i))},Ee(`\u05D4\u05D5\u05E2\u05EA\u05E7: ${Oo(i)}. \u05E2\u05D5\u05D1\u05E8\u05D9\u05DD \u05DC\u05DE\u05D1\u05D8 \u05D0\u05D7\u05E8 \u05D5\u05DE\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD \u05E2\u05DD Ctrl+V`),!0):!1}function jh(){if(!ms)return;let i=JSON.parse(JSON.stringify(ms.it)),t=ce().items.some(e=>e.kind===i.kind&&JSON.stringify(e.pts)===JSON.stringify(i.pts)&&e.icon===i.icon&&e.text===i.text&&e.shape===i.shape);delete i.z,delete i.off,i.id=Nn(),Nt="select",Zt=null,Pe=null,yl(i),Gt=i.id,It(),_e(),Ee(t?"\u05D4\u05D5\u05D3\u05D1\u05E7 \u05D1\u05D3\u05D9\u05D5\u05E7 \u05DE\u05E2\u05DC \u05D0\u05D5\u05EA\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05D5\u05EA\u05D5 \u05D4\u05E6\u05D9\u05D3\u05D4":`\u05D4\u05D5\u05D3\u05D1\u05E7 \u05D1\u05DE\u05D1\u05D8 "${ce().name}", \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E7\u05D5\u05DD`)}function Xp(){if(!Kh())return!1;let i=Oo(ms.it);return Al(),_e(),Ee(`\u05E0\u05D2\u05D6\u05E8: ${i}. \u05D4\u05D4\u05D3\u05D1\u05E7\u05D4 \u05EA\u05D7\u05D6\u05D9\u05E8 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E7\u05D5\u05DD, \u05D1\u05DB\u05DC \u05DE\u05D1\u05D8`),!0}function hs(){let i=At("#menu");i&&i.remove()}function l_(i){if(Nt==="clean"||(hs(),!et||ai))return;if(Zt)return Hh();let[t,e]=El(i),n=Gt&&Ln(Gt),s=n&&qp(n,t,e),r=s?Gt:Y.markAt(t,e,ce().items.filter(l=>!vi(l,ce().hide)));r&&(Nt!=="select"&&Gp("select"),Pe=s&&!s.add?s.i:null,Gt=r,It(),_e());let o=r&&Ln(r),a=[];if(o&&a.push(["\u05D4\u05E2\u05EA\u05E7\u05D4","Ctrl+C",()=>{Kh(),It()}],["\u05D2\u05D6\u05D9\u05E8\u05D4","Ctrl+X",Xp]),ms&&a.push(["\u05D4\u05D3\u05D1\u05E7\u05D4","Ctrl+V",jh]),o&&Pe!==null&&o.pts.length>Vh(o)&&Jh(o)){let l=Pe;a.push(["\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4","",()=>Wp(l)])}o&&a.push(["\u05DE\u05D7\u05D9\u05E7\u05D4",Pe===null?"Delete":"",()=>{Al(),_e()}]),a.length&&P_(o?Oo(o):"\u05D4\u05D3\u05D1\u05E7\u05D4",a,i.clientX,i.clientY)}function P_(i,t,e,n){let s=Q("div",{id:"menu",role:"menu","aria-label":i,onkeydown:r=>{let o=[...s.children],a=o.indexOf(document.activeElement),l={ArrowDown:(a+1)%o.length,ArrowUp:(a-1+o.length)%o.length,Home:0,End:o.length-1}[r.key];l!==void 0?(r.preventDefault(),r.stopPropagation(),o[l].focus()):r.key==="Escape"||r.key==="Tab"?(r.preventDefault(),r.stopPropagation(),hs()):/^(Enter| |Control|Meta|Shift|Alt)$/.test(r.key)||hs()},oncontextmenu:r=>r.preventDefault()},...t.map(([r,o,a])=>Q("button",{role:"menuitem",className:r==="\u05DE\u05D7\u05D9\u05E7\u05D4"?"danger":"",onclick:()=>{hs(),a()}},Q("span",{textContent:r}),Q("kbd",{textContent:o}))));document.body.append(s),s.style.left=Math.max(4,Math.min(e,innerWidth-s.offsetWidth-4))+"px",s.style.top=Math.max(4,Math.min(n,innerHeight-s.offsetHeight-4))+"px",s.firstChild.focus({preventScroll:!0})}function NT(i){let[t,e]=El(i),n=Gt&&Ln(Gt),s=n&&n.kind==="text"&&qp(n,t,e)?Gt:Y.markAt(t,e,ce().items.filter(d=>!vi(d,ce().hide))),r=s&&Ln(s);if(!r||r.kind!=="text")return;qe=null,Gt=s,It(),_e();let o=r.text,a=!1,l=!1,c=d=>{d!==r.text&&(a||(Bo(),a=!0),r.text=d,Ge("marks"))},u=d=>{if(l)return;l=!0;let p=f.value.trim();f.remove(),d&&p&&p!==o?c(p):(a&&(r.text=o,qi.pop(),Ge("marks")),d&&!p&&Ee("\u05D8\u05E7\u05E1\u05D8 \u05E8\u05D9\u05E7 \u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8. \u05DC\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8: Delete")),It()},f=Q("input",{id:"write",type:"text",value:o,dir:"auto","aria-label":"\u05E2\u05E8\u05D9\u05DB\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8",oninput:()=>{h(),f.value.trim()&&c(f.value)},onblur:()=>u(!0),onkeydown:d=>{d.stopPropagation(),(d.key==="Enter"||d.key==="Escape")&&(d.preventDefault(),u(d.key==="Enter"))}}),h=()=>{f.style.width=Math.min(innerWidth-16,Math.max(120,f.value.length*11+36))+"px",f.style.left=Math.max(8,Math.min(i.clientX-f.offsetWidth/2,innerWidth-f.offsetWidth-8))+"px"};document.body.append(f),h(),f.style.top=Math.max(8,i.clientY-f.offsetHeight-14)+"px",f.focus(),f.select()}var Sn=null;function DT(i){i.addEventListener("pointerdown",t=>{Sn=t.button===2?{x:t.clientX,y:t.clientY,down:!0}:null}),i.addEventListener("pointermove",t=>{Sn&&Sn.down&&Math.hypot(t.clientX-Sn.x,t.clientY-Sn.y)>=4&&(Sn.moved=!0)}),i.addEventListener("pointerup",t=>{!Sn||t.button!==2||(Sn.down=!1,Sn.asked&&!Sn.moved&&l_(t))}),i.addEventListener("pointercancel",()=>{Sn=null}),i.addEventListener("contextmenu",t=>{t.preventDefault(),Sn&&Sn.down?Sn.asked=!0:(!Sn||!Sn.moved)&&l_(t)}),addEventListener("pointerdown",t=>{t.target.closest("#menu, #cam-more")||hs()},!0),addEventListener("wheel",hs,!0),addEventListener("resize",hs),addEventListener("blur",hs)}var I_={copy:["\u05D4\u05E2\u05EA\u05E7\u05D4","Ctrl+C",'<rect x="8.500" y="8.500" width="11" height="11.500" rx="1.500"/><path d="M15.500 8.500V5.500A1.500 1.500 0 0 0 14 4H6a1.500 1.500 0 0 0-1.500 1.500V14A1.500 1.500 0 0 0 6 15.500h2.500"/>',()=>{Kh(),It()}],cut:["\u05D2\u05D6\u05D9\u05E8\u05D4","Ctrl+X",'<circle cx="7" cy="18" r="2.500"/><circle cx="17" cy="18" r="2.500"/><path d="M8.400 15.900 16 4M15.600 15.900 8 4"/>',Xp],paste:["\u05D4\u05D3\u05D1\u05E7\u05D4","Ctrl+V",'<path d="M9 5.500H6.500A1.500 1.500 0 0 0 5 7v12a1.500 1.500 0 0 0 1.500 1.500h11A1.500 1.500 0 0 0 19 19V7a1.500 1.500 0 0 0-1.500-1.500H15"/><rect x="9" y="3.500" width="6" height="4" rx="1"/><path d="M12 10.500v6.500m-2.700-2.700L12 17l2.700-2.700"/>',jh]},UT=()=>Q("div",{className:"order",role:"group","aria-label":"\u05E2\u05E8\u05D9\u05DB\u05D4"},Q("span",{textContent:"\u05E2\u05E8\u05D9\u05DB\u05D4"}),...Object.entries(I_).map(([i,[t,e,n,s]])=>Q("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`,"data-tip":`${t} ${e}`,"aria-label":t,"data-clip":i,disabled:i==="paste"&&!ms,onclick:()=>{s();let r=At(`[data-clip=${i}]`);r&&r.focus()}}))),FT=i=>et.schemes.length<2?[]:[zn("\u05D4\u05E2\u05EA\u05E7\u05D4 \u05DC\u05DE\u05D1\u05D8",Bp({"":"\u05D1\u05D7\u05D9\u05E8\u05EA \u05DE\u05D1\u05D8\u2026",...Object.fromEntries(et.schemes.map((t,e)=>[e,t.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD"]).filter(([t])=>t!==et.cur).map(([t,e])=>["v"+t,e]))},"",t=>{if(!t)return;let e=et.schemes[+t.slice(1)];te(()=>{let n=JSON.parse(JSON.stringify(i));n.id=Nn(),delete n.z,e.items.push(n)},"marks"),Ee(`\u05D4\u05D5\u05E2\u05EA\u05E7 \u05DC\u05DE\u05D1\u05D8 "${e.name}"${vi(i,e.hide)?", \u05D0\u05D1\u05DC \u05D4\u05E9\u05DB\u05D1\u05D4 \u05E9\u05DC\u05D5 \u05DE\u05D5\u05E1\u05EA\u05E8\u05EA \u05E9\u05DD":""}`),It()},"\u05D4\u05E2\u05EA\u05E7\u05D4 \u05DC\u05DE\u05D1\u05D8"))],c_=(i,t,e)=>{if(i==="letter")return[zn("\u05D0\u05D5\u05EA",Q("input",{type:"text",maxLength:3,value:t.letter||"\u05D0",onchange:r=>{e&&Bo(),t.letter=r.target.value.trim()||"\u05D0",Ge("marks")}}))];let n=et.icons.find(r=>r.id===i);if(!n)return[];let s=et.schemes.some(r=>r.items.some(o=>o.icon===i&&o.id!==(e&&t.id)));return e?[]:[Q("button",{className:"ghost",textContent:"\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05D4\u05E8\u05E9\u05D9\u05DE\u05D4",disabled:s,title:s?"\u05D4\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D5\u05DC\u05DB\u05DF \u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05D5\u05EA\u05D5":"",onclick:()=>{te(()=>{et.icons.splice(et.icons.indexOf(n),1)},"marks"),gl="person",It()}})]},OT=i=>Q("label",{className:"add","data-tip":"\u05D4\u05D5\u05E1\u05E4\u05EA \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05E7\u05D5\u05D1\u05E5",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'},Q("input",{type:"file",accept:"image/png,image/svg+xml,image/jpeg,image/webp","aria-label":"\u05D4\u05D5\u05E1\u05E4\u05EA \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05E7\u05D5\u05D1\u05E5",onchange:async t=>{let e=t.target.files[0];if(!e)return;let n;try{n={id:"u"+Nn(),...await Vx(e)}}catch{return Ee("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E7\u05E8\u05D5\u05D0 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5. \u05D0\u05E4\u05E9\u05E8 PNG, SVG \u05D0\u05D5 JPG",!0)}await Cp([n]),te(()=>et.icons.push(n),"marks"),i(n.id)}})),u_=(i,t)=>Q("div",{className:"icons"},...[...Object.keys(Us),...et.icons.map(e=>e.id)].map(e=>{let n=Q("canvas",{width:80,height:80});Rh(n.getContext("2d"),e,{fill:"#ffffff",line:"#1f2a33",sign:"#1f2a33"});let s=Us[e]?Us[e][0]:et.icons.find(r=>r.id===e).name;return Q("button",{title:s,"aria-label":s,"aria-pressed":e===i,onclick:()=>t(e)},n)}),OT(t)),BT=i=>Math.abs(i.reduce((t,e,n)=>{let s=i[(n+1)%i.length];return t+e.x*s.z-s.x*e.z},0))/2;function Al(){if(!Gt)return;let i=Gt;Gt=null,te(()=>{ce().items=ce().items.filter(t=>t.id!==i)},"marks"),It()}var El=i=>{let t=At("#over").getBoundingClientRect();return[i.clientX-t.left,i.clientY-t.top]};function L_(i,t){if(Nt==="vert"&&Zt)return Y.onVertical(i,t,Zt.pts[0]);if(Nt==="text"&&Zt&&Zt.n)return Y.onSurface(i,t,Zt.n,Zt.pts[0]);let e=Y.hit(i,t,!0),n=e&&Nt!=="text"&&Nt!=="scatter"&&Y.snap(e,i,t);if(Zt&&(!Op||Nt==="text")){let s=Zt.pts[0].y,r=Y.onPlane(i,t,s);return n&&r&&Math.abs(n.y-s)<.5?(n.y=s,n):r}return e?n||e.point:Y.onPlane(i,t,Zt?Zt.pts[Zt.pts.length-1].y:Se.min[1])}function Hh(){if(!Zt)return;let i={area:3,scatter:1}[Nt]||2,t=Zt.pts,e=Zt.n;if(Zt=null,t.length<i)return _e();let n={id:Nn(),kind:Nt==="area"?"area":"arrow",type:Nt==="area"?vl||Hs:Ml,pts:t.map(s=>Y.toWorld(s))};Nt==="vert"&&(n.vertical=!0),(Nt==="text"||Nt==="scatter")&&(delete n.type,Object.assign(n,{kind:Nt},Nt==="text"?{...xl,n:e}:Uh)),yl(n)}var us={};function N_(i){let t=i.pts.map(s=>Y.toLocal(s)),e=t.length,n=t.map((s,r)=>({i:r,p:s,at:Y.project(s)}));if(Jh(i)&&e>1)for(let s=0;s<(i.kind==="area"?e:e-1);s++){let r=t[s].clone().lerp(t[(s+1)%e],.5),o=n[s].at,a=n[(s+1)%e].at;Math.hypot(o[0]-a[0],o[1]-a[1])>34&&n.push({i:s+1,p:r,at:Y.project(r),add:!0})}return n}var qp=(i,t,e)=>N_(i).map(n=>({...n,d:Math.hypot(n.at[0]-t,n.at[1]-e)})).filter(n=>n.d<11).sort((n,s)=>n.d-s.d)[0];function zT(){if(At("#note").classList.contains("bad")&&Ee(""),Nt==="clean"&&(Me||kn.size)){Me=null,ks([]);return}if(Nt!=="select")return Gp("select");Pe!==null?Pe=null:be.length?mT():Gt=null,It(),_e()}function kT(i){if(!et||ai||i.button)return;let[t,e]=El(i);if(Nt==="clean"){let s=i.timeStamp-us.t<400&&us.at&&Math.hypot(us.at[0]-t,us.at[1]-e)<6;us={at:[t,e],t:s?0:i.timeStamp},Me={x:t,y:e,x1:t,y1:e,off:i.shiftKey,twice:s},At("#over").setPointerCapture(i.pointerId);return}if(Nt==="select"){let s=Gt&&Ln(Gt),r=s&&qp(s,t,e),o=a=>{qe={x:t,y:e,before:JSON.stringify(et),...a},At("#over").setPointerCapture(i.pointerId)};if(r&&r.add)te(()=>s.pts.splice(r.i,0,Y.toWorld(r.p)),"marks"),Pe=r.i,o({it:s,i:r.i,saved:!0});else if(r){let a=us.i===r.i&&us.id===Gt&&i.timeStamp-us.t<400;us={i:r.i,id:Gt,t:a?0:i.timeStamp},Pe=r.i,a&&(s.kind==="area"||s.kind==="arrow"&&!s.vertical&&r.i>0&&r.i<s.pts.length-1)?te(()=>E_(s,[r.i],!Fs(s,r.i)),"marks"):o({it:s,i:r.i})}else{Gt=i.shiftKey&&be.length?null:Y.markAt(t,e,ce().items.filter(c=>!vi(c,ce().hide))),Pe=null;let a=Gt&&Ln(Gt),l=a&&(a.kind==="text"&&a.n?Y.onSurface(t,e,a.n,Y.toLocal(a.pts[0])):Y.onPlane(t,e,Y.toLocal(a.pts[0]).y));l&&o({it:a,from:l,pts:a.pts.map(c=>[...c])}),Gt||dT(t,e,i.shiftKey)}It(),_e();return}let n=L_(t,e);if(n){if(Nt==="pin")return yl({id:Nn(),kind:"pin",icon:gl,...Fp,pts:[Y.toWorld(n)]});if(Nt==="shape"){R_();let s=Y.surface(t,e),r=s?s.rot:0;return yl({id:Nn(),kind:"shape",...Sl,n:s?s.n:[0,0,1],turn:r,rot:Sl.stand?0:r,pts:[Y.toWorld(n)]})}if(Nt==="text"&&!Zt){let s=Y.surface(t,e),r=s?s.n:[0,0,1];if(xl.stand)return xl.text?yl({id:Nn(),kind:"text",...xl,n:r,pts:[Y.toWorld(n)]}):Ee("\u05E7\u05D5\u05D3\u05DD \u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8 \u05D1\u05E6\u05D3",!0);Zt={pts:[n],n:r}}else Zt?n.distanceTo(Zt.pts[Zt.pts.length-1])>Y.unit*.15&&Zt.pts.push(n):Zt={pts:[n]};if((Nt==="vert"||Nt==="text")&&Zt.pts.length===2)return Hh();_e()}}function VT(i){if(!et||ai)return;let[t,e]=El(i);if(Nt==="clean")return Me?(Me.x1=t,Me.y1=e,Me.moved=Me.moved||Math.hypot(t-Me.x,e-Me.y)>4,Ws=null):i.buttons||(Ws=Y.lineAt(t,e,bl())),_e();if(qe){if(!qe.moved&&Math.hypot(t-qe.x,e-qe.y)<4)return;qe.moved=!0,qe.saved||(qi.push(qe.before),qi.length>60&&qi.shift(),qe.saved=!0);let{it:n,i:s}=qe;if(n.kind==="shape"||n.kind==="text"&&n.stand){let[a,l]=Y.project(Y.toLocal(qe.start||(qe.start=n.pts[0]))),c=t-qe.x+a,u=e-qe.y+l,f=Y.surface(c,u),h=f?f.point:Y.onPlane(c,u,Y.toLocal(n.pts[0]).y);if(!h)return;let d=f?f.n:[0,0,1],p=!n.n||d.some((_,m)=>Math.abs(_-n.n[m])>.02);n.pts=[Y.toWorld(h)],p&&(n.n=d,n.turn=f?f.rot:0,n.kind==="shape"&&!n.stand&&(n.rot=n.turn)),Ge("marks");return}if(qe.from){let a=n.kind==="text"&&n.n?Y.onSurface(t,e,n.n,qe.from):Y.onPlane(t,e,qe.from.y);if(a){let l=Y.toWorld(qe.from),c=Y.toWorld(a);n.pts=qe.pts.map(u=>[u[0]+c[0]-l[0],u[1]+c[1]-l[1],u[2]+c[2]-l[2],...u.slice(3)]),Ge("marks")}return}let r=Y.toLocal(n.pts[s]),o;if(n.vertical)o=s?Y.onVertical(t,e,Y.toLocal(n.pts[0])):Y.onPlane(t,e,r.y);else if(n.kind==="pin"){let a=Y.hit(t,e);o=a?a.point:Y.onPlane(t,e,r.y)}else n.kind==="text"&&n.n?o=Y.onSurface(t,e,n.n,r):o=Y.onPlane(t,e,r.y);if(o){let a=Y.toWorld(o);n.vertical&&!s&&(n.pts[1]=[a[0],a[1],n.pts[1][2]]),n.pts[s]=[...a,...n.pts[s].slice(3)],Ge("marks")}return}pr=["area","arrow","vert","text","scatter"].includes(Nt)?L_(t,e):null,_e()}function _e(){let i=At("#over");if(!et||!Y.cam)return;i.replaceChildren(),i.dataset.tool=Nt;let t=(n,s)=>{let r=document.createElementNS("http://www.w3.org/2000/svg",n);for(let o in s)r.setAttribute(o,s[o]);return i.append(r),r};if(Nt==="clean")return fT(t);if(Zt){let n=[...Zt.pts,...pr?[pr]:[]].map(s=>Y.project(s));t(Nt==="area"?"polygon":"polyline",{points:n.map(s=>s.join()).join(" "),class:"draft"}),n.forEach(s=>t("circle",{cx:s[0],cy:s[1],r:4,class:"dot"}))}else if(pr&&Nt!=="select"){let n=Y.project(pr);t("circle",{cx:n[0],cy:n[1],r:4,class:"dot"})}if(be.length){let n=t("filter",{id:"ring",x:0,y:0,width:Y.W,height:Y.H,filterUnits:"userSpaceOnUse","color-interpolation-filters":"sRGB"});n.innerHTML='<feComponentTransfer in="SourceAlpha" result="a"><feFuncA type="linear" slope="8"/></feComponentTransfer><feMorphology in="a" operator="dilate" radius="2.5" result="b"/><feFlood flood-color="#0b84c4"/><feComposite operator="in" in2="b"/><feComposite operator="out" in2="a"/>';for(let s of be)t("path",{d:Y.unitPath(s),class:"unit",filter:"url(#ring)"})}let e=Gt&&Ln(Gt);if(e){e.pts.length>1&&!e.vertical&&t(e.kind==="area"?"polygon":"polyline",{points:e.pts.map(n=>Y.project(Y.toLocal(n)).join()).join(" "),class:"guide"});for(let n of N_(e)){let[s,r]=n.at;if(n.add){t("circle",{cx:s,cy:r,r:7,class:"plus"}),t("path",{d:`M${s-3.5} ${r}h7M${s} ${r-3.5}v7`,class:"plussign"});continue}let o=n.i===Pe?" on":"";Jh(e)&&e.kind!=="scatter"&&Fs(e,n.i)?t("rect",{x:s-6,y:r-6,width:12,height:12,class:"grip"+o,"data-i":n.i}):t("circle",{cx:s,cy:r,r:7,class:"grip"+o,"data-i":n.i})}}}function D_(){let i=ce(),t=new Set([...i.items.filter(e=>!vi(e,i.hide)).map(e=>e.type),...Y.used||[]]);return et.style.legend?[...et.fillTypes.filter(e=>t.has(e.id)&&!e.hide).map(e=>({t:e})),...et.arrowTypes.filter(e=>t.has(e.id)&&!e.hide).map(e=>({t:e,line:!0}))]:[]}function U_(i,t,e,n){let s=e/700,r=t-22*s,o=e-(n.length*25+8)*s;if(i.direction="rtl",i.textAlign="right",i.textBaseline="middle",i.font=`${15*s}px "Segoe UI",Arial,sans-serif`,n.length){let a=Math.max(...n.map(l=>i.measureText(l.t.name).width))+62*s;i.fillStyle="#ffffffe0",i.fillRect(r-a+11*s,o-19*s,a,(n.length*25+13)*s)}for(let{t:a,line:l}of n){if(i.fillStyle=i.strokeStyle=a.color,!l)i.fillRect(r-30*s,o-7*s,30*s,14*s);else{let c=Math.max(2,Math.min(6,a.width*2))*s;i.lineWidth=c,i.lineCap=a.dash==="dotted"?"round":"butt",i.setLineDash(a.dash==="dashed"?[c*2,c*1.2]:a.dash==="dotted"?[.01,c*1.8]:[]),i.beginPath(),i.moveTo(r-30*s,o),i.lineTo(r,o),i.stroke(),i.setLineDash([])}i.fillStyle="#23292e",i.fillText(a.name,r-40*s,o),o+=25*s}}function Yp(){if(!et||!Y.W)return;let i=At("#legend"),t=Math.min(devicePixelRatio||1,2);i.width=Y.W*t,i.height=Y.H*t,U_(i.getContext("2d"),i.width,i.height,D_())}var Gh=null,F_=()=>new Promise(i=>setTimeout(i,0)),Up=(i,...t)=>new Promise(e=>fs[i](...t,{onCompleted:e}));async function HT(i){for(Y.resize(Y.W,Y.H,i/Y.W),Y.max=Y.samples;Y.step();)Y.n%4===0&&await F_();let t=Q("canvas",{width:Y.cv.width,height:Y.cv.height}),e=t.getContext("2d");return e.drawImage(Y.cv,0,0),U_(e,t.width,t.height,D_()),t.toDataURL("image/png").split(",")[1]}async function kp(i){if(ai||!et)return;ai=!0,Zt=null,_e();let t=et.cur,e=+At("#size").value,n=[],s=Y.camData;try{if(!(fs?await new Promise(o=>{Gh=o,ds("export_begin",ce().name,i)}):!0))return Ee("\u05D4\u05D9\u05D9\u05E6\u05D5\u05D0 \u05D1\u05D5\u05D8\u05DC");for(let o=0;o<et.schemes.length;o++){if(!i&&o!==t)continue;et.cur=o,ps(`\u05DE\u05D9\u05D9\u05E6\u05D0: ${ce().name}`),await F_(),i&&Xh(Bh(ce())),Y.buildBase(et),Y.buildMarks(et);let a=await HT(e),l=`${String(o+1).padStart(2,"0")} ${ce().name}`;if(n.push(a),fs){await Up("export_file",l);for(let c=0;c<a.length;c+=1e6)await Up("export_chunk",a.slice(c,c+1e6));await Up("export_write")}}fs&&i&&ds("export_done"),ai&&Ee(n.length>1?`\u05D9\u05D5\u05E6\u05D0\u05D5 ${n.length} \u05EA\u05DE\u05D5\u05E0\u05D5\u05EA`:"\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D9\u05D5\u05E6\u05D0\u05D4")}catch(r){Ee("\u05D4\u05D9\u05D9\u05E6\u05D5\u05D0 \u05E0\u05DB\u05E9\u05DC: "+r.message,!0)}finally{Gh=null,ai=!1,et.cur=t,Y.setCamera(s),ps(""),$h(),Yh()}return n}function GT(){try{Y=new Ih(At("#gl"))}catch{ps("\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05D4\u05E4\u05E2\u05D9\u05DC \u05EA\u05E6\u05D5\u05D2\u05EA \u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3 (WebGL). \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E2\u05D3\u05DB\u05DF \u05D0\u05EA \u05DE\u05E0\u05D4\u05DC \u05D4\u05D4\u05EA\u05E7\u05DF \u05E9\u05DC \u05DB\u05E8\u05D8\u05D9\u05E1 \u05D4\u05DE\u05E1\u05DA.");return}At("#tools").append(...Object.entries(p_).map(([t,e])=>Q("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${rT[t]}</svg>`,"data-t":t,"data-tip":e[0],"aria-label":e[0],onclick:()=>Gp(t)})));let i=At("#over");i.addEventListener("pointerdown",kT),i.addEventListener("pointermove",VT),i.addEventListener("pointerup",()=>{qe=null,hT()}),i.addEventListener("pointercancel",()=>{Me=null,_e()}),i.addEventListener("pointerleave",()=>{pr=null,Ws=null,_e()}),i.addEventListener("dblclick",t=>{if(Nt!=="clean"){if(Nt!=="select")return Hh();!et||ai||(Gt?NT(t):pT(...El(t),t.shiftKey))}}),DT(i),addEventListener("keydown",t=>{if(!(!et||ai||document.querySelector("dialog[open]"))){if((t.ctrlKey||t.metaKey)&&t.code==="KeyZ"&&t.target.type!=="text")return t.preventDefault(),$x();if(t.key==="Escape")return document.querySelector("dialog[open]")?void 0:(t.preventDefault(),t.target.blur&&t.target.blur(),zT());if(!(/^(INPUT|SELECT)$/.test(t.target.tagName)&&t.target.type==="text")){if((t.ctrlKey||t.metaKey)&&!t.shiftKey&&!t.altKey&&/^Key[CXV]$/.test(t.code)){(t.code==="KeyV"?ms:!String(getSelection())&&(t.code==="KeyX"?Xp():Kh()))&&(t.preventDefault(),t.code==="KeyV"?jh():It());return}if((t.ctrlKey||t.metaKey)&&/^Bracket/.test(t.code)){t.preventDefault();let e=t.code==="BracketRight";return A_(t.shiftKey?e?"front":"back":e?"up":"down")}t.key==="Enter"&&Zt?(t.preventDefault(),Hh()):(t.key==="Delete"||t.key==="Backspace")&&(Nt==="clean"?x_():Pe!==null?Wp(Pe):Al())}}}),At("#cam-view").prepend(Q("span",{className:"ic",innerHTML:IT})),At("#cam-view").onclick=eT,At("#cam-more").innerHTML=b_,At("#cam-more").onclick=Qw,At("#cam-save").onclick=()=>tT(ce(),Y.camData),At("#undo").onclick=$x,At("#view").onclick=()=>ds("refresh_view"),At("#refresh").onclick=()=>{ps("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05DE\u05D5\u05D3\u05DC\u2026"),setTimeout(()=>ds("refresh"),60)},At("#one").onclick=()=>kp(!1),At("#many").onclick=()=>kp(!0),new ResizeObserver($h).observe(At("#stage")),(function t(){if(et&&!ai)do Y.step();while(Y.n%3&&Y.n<Y.max);requestAnimationFrame(t)})(),ps("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05DE\u05D5\u05D3\u05DC\u2026"),setTimeout(()=>ds("ready"),60)}window.AXO.debug={get S(){return et},get R(){return Y},exportPng:kp,get model(){return Se},units:()=>be,marked:()=>[...kn]};GT();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
