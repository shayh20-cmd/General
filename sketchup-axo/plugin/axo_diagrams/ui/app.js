(()=>{var ku=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer};function Cd(i){let[t,e,n]=i.origin,s=i.defs.map(d=>({...d,p:new Float32Array(ku(d.p)),f:new Uint32Array(ku(d.f)),e:new Float32Array(ku(d.e))})),r=0;for(let d of i.inst)r+=s[d.d].f.length;let o=new Float32Array(r*9),a=new Uint32Array(r),l=[],c=[],h=0;for(let d of i.inst){let p=s[d.d],S=d.t,g=p.o,x=(m,b,A,T)=>{let C=m[b]+g[0],I=m[b+1]+g[1],P=m[b+2]+g[2],N=S[15]||1,F=(S[0]*C+S[4]*I+S[8]*P+S[12])/N-t,k=(S[1]*C+S[5]*I+S[9]*P+S[13])/N-e,z=(S[2]*C+S[6]*I+S[10]*P+S[14])/N-n;A[T]=F*.0254,A[T+1]=z*.0254,A[T+2]=-k*.0254},_=l.length,v=h,y=d.k?null:V0(p),M=c.length,w=m=>c.push({key:m,y0:1/0,y1:-1/0,edges:[],alias:null,layers:d.l||[],edgeLayers:p.el?[]:null});if(y)for(let m=0;m<y.n;m++)w("r"),c[M+m].alias=[];else w(d.k);if(p.fp.forEach((m,b)=>{let A=M+(y?y.face[b]:0);y&&c[A].alias.push("r"+m),l.push({part:A,pid:m,layer:p.fl?p.fl[b]:-1,color:p.fc[b]>=0?p.fc[b]:d.c})}),y)for(let m=M;m<c.length;m++){let b=c[m].alias;c[m].key=b.length?b[0]:"r-edges"}for(let m=0;m<p.f.length;m++,h++){for(let A=0;A<3;A++)x(p.p,(m*3+A)*3,o,h*9+A*3);a[h]=_+p.f[m];let b=c[l[a[h]].part];for(let A=1;A<9;A+=3)b.y0=Math.min(b.y0,o[h*9+A]),b.y1=Math.max(b.y1,o[h*9+A])}for(let m=0;m<p.e.length;m+=6){let b=[0,0,0,0,0,0];x(p.e,m,b,0),x(p.e,m+3,b,3);let A=y?y.at(p.e,m):0,T=c[M+A];T.edges.push(...b),T.edgeLayers&&T.edgeLayers.push(p.el[m/6])}}let f=[1/0,1/0,1/0],u=[-1/0,-1/0,-1/0];for(let d=0;d<o.length;d++){let p=d%3;o[d]<f[p]&&(f[p]=o[d]),o[d]>u[p]&&(u[p]=o[d])}return{layers:i.layers||[],pos:o,triFace:a,faces:l,parts:c,min:f,max:u,tris:r,origin:[t*.0254,e*.0254,n*.0254]}}function V0(i){let t=new Map,e=[],n=(u,d)=>`${Math.round(u[d]*1e3)},${Math.round(u[d+1]*1e3)},${Math.round(u[d+2]*1e3)}`,s=u=>{let d=t.get(u);return d===void 0&&(d=e.length,e.push(d),t.set(u,d)),d},r=u=>{for(;e[u]!==u;)e[u]=e[e[u]],u=e[u];return u},o=(u,d)=>{e[r(u)]=r(d)},a=new Array(i.fp.length).fill(-1);for(let u=0;u<i.f.length;u++){let d=s(n(i.p,u*9)),p=s(n(i.p,u*9+3)),S=s(n(i.p,u*9+6));o(d,p),o(p,S),a[i.f[u]]<0?a[i.f[u]]=d:o(a[i.f[u]],d)}for(let u=0;u<i.e.length;u+=6)o(s(n(i.e,u)),s(n(i.e,u+3)));let l=new Map,c=u=>{let d=r(u);return l.has(d)||l.set(d,l.size),l.get(d)},h=a.map(u=>c(u<0?s("none"):u)),f=(u,d)=>c(s(n(u,d)));for(let u=0;u<i.e.length;u+=6)f(i.e,u);return{face:h,at:f,n:l.size}}var ei=()=>Math.random().toString(36).slice(2,9),bs={model:{name:"\u05DE\u05D0\u05E7\u05D8",edge:"#8d8782",edgeW:.7,sil:0,sketch:0,base:"#f6f3ef",ground:"#eeebe6",shadow:.6,ao:.44,face:.7,reach:9,blur:.2,warm:.35,fade:.2,halo:!0,pin:"solid",vignette:0,el:42},soft:{name:"\u05E8\u05DA \u05D5\u05E0\u05D5\u05E4\u05D9",edge:"#8b8f92",edgeW:.9,sil:0,sketch:0,base:"#ffffff",ground:"#fbfaf7",shadow:.4,ao:.5,face:.5,reach:9,blur:.6,warm:.3,vignette:.5,fade:.6,halo:!1,pin:"solid"},line:{name:"\u05E7\u05D5\u05D5\u05D9",edge:"#141414",edgeW:1.4,sil:4.5,sketch:0,base:"#ffffff",ground:"#ffffff",shadow:.3,ao:0,face:0,reach:9,blur:0,warm:0,vignette:.5,fade:0,halo:!0,pin:"line"},vivid:{name:"\u05E6\u05D1\u05E2 \u05E8\u05D5\u05D5\u05D9",edge:"#4a4d52",edgeW:1,sil:2.6,sketch:0,base:"#f6f7f8",ground:"#ffffff",shadow:.34,ao:.42,face:.45,reach:9,blur:.25,warm:0,vignette:.5,fade:.25,halo:!0,pin:"solid"}},go=i=>typeof i=="string"&&i[0]==="#",Vu=(i,t)=>go(i)?{id:i,color:i,grad:!1}:t[i],Pd={id:"road",name:"\u05DB\u05D1\u05D9\u05E9",color:"#6b6967",grad:!1,hide:!0},G0=()=>({v:2,arrowTypes:[{id:"car",name:"\u05E8\u05DB\u05D1",color:"#e2553d",width:2.4,dash:"solid",heads:1},{id:"ped",name:"\u05D4\u05D5\u05DC\u05DB\u05D9 \u05E8\u05D2\u05DC",color:"#2f7f9e",width:1.7,dash:"dashed",heads:2},{id:"bike",name:"\u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD",color:"#5d9a5b",width:1.1,dash:"dotted",heads:2},{id:"serv",name:"\u05E9\u05D9\u05E8\u05D5\u05EA \u05D5\u05D7\u05D9\u05E8\u05D5\u05DD",color:"#7b8087",width:1.1,dash:"dashed",heads:1}],fillTypes:[{id:"res",name:"\u05DE\u05D2\u05D5\u05E8\u05D9\u05DD",color:"#f2b26b",grad:!1},{id:"com",name:"\u05DE\u05E1\u05D7\u05E8",color:"#d9604c",grad:!1},{id:"pub",name:"\u05E6\u05D9\u05D1\u05D5\u05E8\u05D9",color:"#5b8fc7",grad:!1},{id:"off",name:"\u05EA\u05E2\u05E1\u05D5\u05E7\u05D4",color:"#9a7fb8",grad:!1},{id:"grn",name:"\u05E9\u05D8\u05D7 \u05D9\u05E8\u05D5\u05E7",color:"#7fb069",grad:!0},Pd],style:{az:null,materials:!1,preset:"model",...bs.model,groundOn:!0,legend:!0},schemes:[{id:ei(),name:"\u05DE\u05E6\u05D1 \u05E7\u05D9\u05D9\u05DD",paint:{},items:[]}],icons:[],cur:0});function Id(i,t){let e=G0(),n=a=>{try{return a?JSON.parse(a):null}catch{return null}},s=n(i),r=n(t),o=s||r;if(o)for(let a of["arrowTypes","fillTypes"])Array.isArray(o[a])&&o[a].length&&(e[a]=o[a]);if(o&&o.style){Object.assign(e.style,o.style);let a=bs[e.style.preset]||{};for(let l in a)o.style[l]===void 0&&(e.style[l]=a[l]);if(e.style.vignette=e.style.vignette===!0?.5:+e.style.vignette||0,o.v!==2){let l=bs[e.style.preset]||bs.soft;for(let c of["shadow","ao","blur","warm"])e.style[c]=l[c];e.fillTypes.some(c=>c.id==="road")||e.fillTypes.push(Pd)}}return e.icons=s&&Array.isArray(s.icons)?s.icons:[],s&&Array.isArray(s.schemes)&&s.schemes.length&&(e.schemes=s.schemes,e.cur=Math.min(s.cur||0,s.schemes.length-1)),e}var Ep=0,Rh=1,Rp=2;var Ds=1,Cp=2,Fr=3,li=0,je=1,Ue=2,Ns=0,Br=1,Ch=2,Ph=3,Ih=4,Pp=5;var Us=100,Ip=101,Lp=102,Dp=103,Np=104,Up=200,Fp=201,Bp=202,Op=203,Lh=204,Dh=205,zp=206,kp=207,Vp=208,Gp=209,Hp=210,Wp=211,Xp=212,qp=213,Yp=214,bl=0,wl=1,Tl=2,mr=3,Al=4,El=5,gr=6,Rl=7,nc=0,Zp=1,Jp=2,Si=0,Nh=1,Uh=2,Fh=3,Bh=4,Oh=5,zh=6,kh=7;var Vh=300,Xi=301,ls=302,na=303,ia=304,Cl=1e3,xi=1001,Pl=1002,ge=1003,ic=1004;var Gh=1005;var vn=1006,$p=1007;var Fs=1008;var Cn=1009,Hh=1010,Wh=1011,Or=1012,sc=1013,Pn=1014,un=1015,Bn=1016,rc=1017,oc=1018,Bs=1020,Xh=35902,qh=35899,Yh=1021,Zh=1022,Un=1023,vi=1026,bi=1027,ac=1028,sa=1029,cs=1030,lc=1031;var cc=1033,ra=33776,oa=33777,aa=33778,la=33779,uc=35840,hc=35841,fc=35842,dc=35843,pc=36196,mc=37492,gc=37496,xc=37488,_c=37489,ca=37490,yc=37491,vc=37808,Mc=37809,Sc=37810,bc=37811,wc=37812,Tc=37813,Ac=37814,Ec=37815,Rc=37816,Cc=37817,Pc=37818,Ic=37819,Lc=37820,Dc=37821,Nc=36492,Uc=36494,Fc=36495,Bc=36283,Oc=36284,ua=36285,zc=36286;var Po=2300,Il=2301,Ml=2302,mh=2303,gh=2400,xh=2401,_h=2402;var Kp=3200;var ha=0,jp=1,qi="",_n="srgb",Io="srgb-linear",Lo="linear",de="srgb";var Sl=7680;var Qp=519,tm=512,em=513,nm=514,Jh=515,im=516,sm=517,$h=518,Kh=519,jh=35044;var Qh="300 es",Yn=2e3,xr=2001;function H0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ld(i,t){let e=i.length;for(i.push(t);e>0;){let n=e-1>>1;if(i[n]<=t)break;i[e]=i[n],e=n}i[e]=t}function Dd(i){let t=i[0],e=i.pop(),n=i.length;if(n===0)return t;let s=0,r;for(;(r=2*s+1)<n&&(r+1<n&&i[r+1]<i[r]&&r++,!(i[r]>=e));)i[s]=i[r],s=r;return i[s]=e,t}var W0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(W0.Float16Array=Float16Array);function X0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Do(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rm(){let i=Do("canvas");return i.style.display="block",i}var Nd={},_r=null;function No(...i){let t="THREE."+i.shift();_r?_r("log",t,...i):console.log(t,...i)}function om(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=om(i);let t="THREE."+i.shift();if(_r)_r("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Lt(...i){i=om(i);let t="THREE."+i.shift();if(_r)_r("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _i(...i){let t=i.join(" ");t in Nd||(Nd[t]=!0,Dt(...i))}function am(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var lm={[bl]:bl,[Tl]:gr,[Al]:Al,[mr]:El,[wl]:wl,[gr]:Tl,[Rl]:Rl,[El]:mr},Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ud=1234567,Ro=Math.PI/180,yr=180/Math.PI;function us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Gt(i,t,e){return Math.max(t,Math.min(e,i))}function tf(i,t){return(i%t+t)%t}function q0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Y0(i,t,e){return i!==t?(e-i)/(t-i):0}function Co(i,t,e){return(1-e)*i+e*t}function Z0(i,t,e,n){return Co(i,t,1-Math.exp(-e*n))}function J0(i,t=1){return t-Math.abs(tf(i,t*2)-t)}function $0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function K0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function j0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Q0(i,t){return i+Math.random()*(t-i)}function tx(i){return i*(.5-Math.random())}function ex(i){i!==void 0&&(Ud=i);let t=Ud+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nx(i){return i*Ro}function ix(i){return i*yr}function sx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function rx(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function fa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ox(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:Dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ef(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function nf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zr={DEG2RAD:Ro,RAD2DEG:yr,generateUUID:us,clamp:Gt,euclideanModulo:tf,mapLinear:q0,inverseLerp:Y0,lerp:Co,damp:Z0,pingpong:J0,smoothstep:$0,smootherstep:K0,randInt:j0,randFloat:Q0,randFloatSpread:tx,seededRandom:ex,degToRad:nx,radToDeg:ix,isPowerOfTwo:sx,ceilPowerOfTwo:rx,floorPowerOfTwo:fa,setQuaternionFromProperEuler:ox,normalize:nf,denormalize:ef},lf=class lf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lf.prototype.isVector2=!0;var vt=lf,Zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],S=r[o+3];if(f!==S||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*S;g<0&&(u=-u,d=-d,p=-p,S=-S,g=-g);let x=1-a;if(g<.9995){let _=Math.acos(g),v=Math.sin(_);x=Math.sin(x*_)/v,a=Math.sin(a*_)/v,l=l*x+u*a,c=c*x+d*a,h=h*x+p*a,f=f*x+S*a}else{l=l*x+u*a,c=c*x+d*a,h=h*x+p*a,f=f*x+S*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cf=class cf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gu.copy(this).projectOnVector(t),this.sub(Gu)}reflect(t){return this.sub(Gu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cf.prototype.isVector3=!0;var D=cf,Gu=new D,Fd=new Zn,uf=class uf{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],S=s[0],g=s[3],x=s[6],_=s[1],v=s[4],y=s[7],M=s[2],w=s[5],m=s[8];return r[0]=o*S+a*_+l*M,r[3]=o*g+a*v+l*w,r[6]=o*x+a*y+l*m,r[1]=c*S+h*_+f*M,r[4]=c*g+h*v+f*w,r[7]=c*x+h*y+f*m,r[2]=u*S+d*_+p*M,r[5]=u*g+d*v+p*w,r[8]=u*x+d*y+p*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/p;return t[0]=f*S,t[1]=(s*c-h*n)*S,t[2]=(a*n-s*o)*S,t[3]=u*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-a*e)*S,t[6]=d*S,t[7]=(n*l-c*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hu.makeScale(t,e)),this}rotate(t){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hu.makeRotation(-t)),this}translate(t,e){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uf.prototype.isMatrix3=!0;var Ot=uf,Hu=new Ot,Bd=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Od=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ax(){let i={enabled:!0,workingColorSpace:Io,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Io]:{primaries:t,whitePoint:n,transfer:Lo,toXYZ:Bd,fromXYZ:Od,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:n,transfer:de,toXYZ:Bd,fromXYZ:Od,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var Zt=ax();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,Ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=Do("canvas")),Zs.width=t.width,Zs.height=t.height;let s=Zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Do("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lx=0,vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wu(s[o].image)):r.push(Wu(s[o]))}else r=Wu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var cx=0,Xu=new D,Mn=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=vn,o=Fs,a=Un,l=Cn,c=i.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=us(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xu).x}get height(){return this.source.getSize(Xu).y}get depth(){return this.source.getSize(Xu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cl:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cl:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Vh;Mn.DEFAULT_ANISOTROPY=1;var hf=class hf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Gt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],S=l[2],g=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-S)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+S)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(d+1)/2,M=(x+1)/2,w=(h+u)/4,m=(f+S)/4,b=(p+g)/4;return v>y&&v>M?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=m/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=b/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=m/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(f-S)*(f-S)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(f-S)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hf.prototype.isVector4=!0;var oe=hf,Dl=class extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends Dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Uo=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ec=class ec{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,S,g)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,S,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=d,x[7]=p,x[11]=S,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ec().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),o=1/Js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,S=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-S*c,e[9]=-a*l,e[2]=S-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,S=c*f;e[0]=u+S*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=S+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,S=c*f;e[0]=u-S*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=S-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,S=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+S,e[1]=l*f,e[5]=S*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,S=a*c;e[0]=l*h,e[4]=S-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-S*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,S=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+S,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=S*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ux,t,hx)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Ki.crossVectors(n,Dn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Ki.crossVectors(n,Dn)),Ki.normalize(),Ba.crossVectors(Dn,Ki),s[0]=Ki.x,s[4]=Ba.x,s[8]=Dn.x,s[1]=Ki.y,s[5]=Ba.y,s[9]=Dn.y,s[2]=Ki.z,s[6]=Ba.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],S=n[6],g=n[10],x=n[14],_=n[3],v=n[7],y=n[11],M=n[15],w=s[0],m=s[4],b=s[8],A=s[12],T=s[1],C=s[5],I=s[9],P=s[13],N=s[2],F=s[6],k=s[10],z=s[14],Y=s[3],W=s[7],K=s[11],ot=s[15];return r[0]=o*w+a*T+l*N+c*Y,r[4]=o*m+a*C+l*F+c*W,r[8]=o*b+a*I+l*k+c*K,r[12]=o*A+a*P+l*z+c*ot,r[1]=h*w+f*T+u*N+d*Y,r[5]=h*m+f*C+u*F+d*W,r[9]=h*b+f*I+u*k+d*K,r[13]=h*A+f*P+u*z+d*ot,r[2]=p*w+S*T+g*N+x*Y,r[6]=p*m+S*C+g*F+x*W,r[10]=p*b+S*I+g*k+x*K,r[14]=p*A+S*P+g*z+x*ot,r[3]=_*w+v*T+y*N+M*Y,r[7]=_*m+v*C+y*F+M*W,r[11]=_*b+v*I+y*k+M*K,r[15]=_*A+v*P+y*z+M*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],S=t[7],g=t[11],x=t[15],_=l*d-c*u,v=a*d-c*f,y=a*u-l*f,M=o*d-c*h,w=o*u-l*h,m=o*f-a*h;return e*(S*_-g*v+x*y)-n*(p*_-g*M+x*w)+s*(p*v-S*M+x*m)-r*(p*y-S*w+g*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],S=t[13],g=t[14],x=t[15],_=e*a-n*o,v=e*l-s*o,y=e*c-r*o,M=n*l-s*a,w=n*c-r*a,m=s*c-r*l,b=h*S-f*p,A=h*g-u*p,T=h*x-d*p,C=f*g-u*S,I=f*x-d*S,P=u*x-d*g,N=_*P-v*I+y*C+M*T-w*A+m*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return t[0]=(a*P-l*I+c*C)*F,t[1]=(s*I-n*P-r*C)*F,t[2]=(S*m-g*w+x*M)*F,t[3]=(u*w-f*m-d*M)*F,t[4]=(l*T-o*P-c*A)*F,t[5]=(e*P-s*T+r*A)*F,t[6]=(g*y-p*m-x*v)*F,t[7]=(h*m-u*y+d*v)*F,t[8]=(o*I-a*T+c*b)*F,t[9]=(n*T-e*I-r*b)*F,t[10]=(p*w-S*y+x*_)*F,t[11]=(f*y-h*w-d*_)*F,t[12]=(a*A-o*C-l*b)*F,t[13]=(e*C-n*A+s*b)*F,t[14]=(S*v-p*M-g*_)*F,t[15]=(h*M-f*v+u*_)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,S=o*h,g=o*f,x=a*f,_=l*c,v=l*h,y=l*f,M=n.x,w=n.y,m=n.z;return s[0]=(1-(S+x))*M,s[1]=(d+y)*M,s[2]=(p-v)*M,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(u+x))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(p+v)*m,s[9]=(g-_)*m,s[10]=(1-(u+S))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Js.set(s[0],s[1],s[2]).length(),a=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ni.copy(this);let c=1/o,h=1/a,f=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=f,ni.elements[9]*=f,ni.elements[10]*=f,e.setFromRotationMatrix(ni),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Yn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,S;if(l)p=r/(o-r),S=o*r/(o-r);else if(a===Yn)p=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===xr)p=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,S;if(l)p=1/(o-r),S=o/(o-r);else if(a===Yn)p=-2/(o-r),S=-(o+r)/(o-r);else if(a===xr)p=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ec.prototype.isMatrix4=!0;var Pt=ec,Js=new D,ni=new Pt,ux=new D(0,0,0),hx=new D(1,1,1),Ki=new D,Ba=new D,Dn=new D,zd=new Pt,kd=new Zn,ki=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kd.setFromEuler(this),this.setFromQuaternion(kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fx=0,Vd=new D,$s=new Zn,Ni=new Pt,Oa=new D,xo=new D,dx=new D,px=new Zn,Gd=new D(1,0,0),Hd=new D(0,1,0),Wd=new D(0,0,1),Xd={type:"added"},mx={type:"removed"},Ks={type:"childadded",child:null},qu={type:"childremoved",child:null},Yu=!0,Zu=!0,hn=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new ki,n=new Zn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Ot}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=Yu,this.matrixWorldAutoUpdate=Zu,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(Gd,t)}rotateY(t){return this.rotateOnAxis(Hd,t)}rotateZ(t){return this.rotateOnAxis(Wd,t)}translateOnAxis(t,e){return Vd.copy(t).applyQuaternion(this.quaternion),this.position.add(Vd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gd,t)}translateY(t){return this.translateOnAxis(Hd,t)}translateZ(t){return this.translateOnAxis(Wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oa.copy(t):Oa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(xo,Oa,this.up):Ni.lookAt(Oa,xo,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Ni),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xd),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mx),qu.child=t,this.dispatchEvent(qu),qu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xd),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,dx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,px,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zu=t}};hn.DEFAULT_UP=new D(0,1,0);var yi=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gx={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,n),x=this._getHandJoint(c,S);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new yi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},ws={h:0,s:0,l:0};function Ju(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=tf(t,1),e=Gt(e,0,1),n=Gt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ju(o,r,t+1/3),this.g=Ju(o,r,t),this.b=Ju(o,r,t-1/3)}return Zt.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let n=cm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return Zt.workingToColorSpace(ln.copy(this),t),Math.round(Gt(ln.r*255,0,255))*65536+Math.round(Gt(ln.g*255,0,255))*256+Math.round(Gt(ln.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(ln.copy(this),e);let n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=_n){Zt.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,s=ln.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(ws),ii.s===0&&(ii.h=ws.h),ws.s===0&&(ws.h=ii.h);let n=Co(ii.h,ws.h,e),s=Co(ii.s,ws.s,e),r=Co(ii.l,ws.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Bt;Bt.NAMES=cm;var br=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},si=new D,Ui=new D,$u=new D,Fi=new D,js=new D,Qs=new D,qd=new D,Ku=new D,ju=new D,Qu=new D,th=new oe,eh=new oe,nh=new oe,En=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){si.subVectors(s,e),Ui.subVectors(n,e),$u.subVectors(t,e);let o=si.dot(si),a=si.dot(Ui),l=si.dot($u),c=Ui.dot(Ui),h=Ui.dot($u),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(o,Fi.y),l.addScaledVector(a,Fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return th.setScalar(0),eh.setScalar(0),nh.setScalar(0),th.fromBufferAttribute(t,e),eh.fromBufferAttribute(t,n),nh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(th,r.x),o.addScaledVector(eh,r.y),o.addScaledVector(nh,r.z),o}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),Ui.subVectors(t,e),si.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),si.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;js.subVectors(s,n),Qs.subVectors(r,n),Ku.subVectors(t,n);let l=js.dot(Ku),c=Qs.dot(Ku);if(l<=0&&c<=0)return e.copy(n);ju.subVectors(t,s);let h=js.dot(ju),f=Qs.dot(ju);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(js,o);Qu.subVectors(t,r);let d=js.dot(Qu),p=Qs.dot(Qu);if(p>=0&&d<=p)return e.copy(r);let S=d*c-l*p;if(S<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Qs,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return qd.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(qd,a);let x=1/(g+S+u);return o=S*x,a=u*x,e.copy(n).addScaledVector(js,o).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jt=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),za.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(t.matrixWorld),this.union(za)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_o),ka.subVectors(this.max,_o),tr.subVectors(t.a,_o),er.subVectors(t.b,_o),nr.subVectors(t.c,_o),!ih(xx,tr,er,nr,ka)))return!1;ji.subVectors(er,tr),Qi.subVectors(nr,er),Ts.subVectors(tr,nr);let e=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Ts.z,Ts.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Ts.z,0,-Ts.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Ts.y,Ts.x,0];return ih(e,tr,er,nr,ka)?(Va.crossVectors(ji,Qi),e=[Va.x,Va.y,Va.z],ih(e,tr,er,nr,ka)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bi=[new D,new D,new D,new D,new D,new D,new D,new D],ri=new D,za=new jt,tr=new D,er=new D,nr=new D,ji=new D,Qi=new D,Ts=new D,_o=new D,ka=new D,Va=new D,As=new D,xx=[1,0,0,0,1,0,0,0,1];function ih(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){As.fromArray(i,r);let a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=t.dot(As),c=e.dot(As),h=n.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Oe=new D,Ga=new vt,_x=0,we=class extends Mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_x++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jh,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=t!==void 0?kc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ga.fromBufferAttribute(this,e),Ga.applyMatrix3(t),this.setXY(e,Ga.x,Ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ef(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nf(t,this.array)}};var wr=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Tr=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},yx=new jt,yo=new D,sh=new D,ze=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yo.subVectors(t,this.center);let e=yo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yo.copy(t.center).add(sh)),this.expandByPoint(yo.copy(t.center).sub(sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vx=0,qn=new Pt,rh=new hn,ir=new D,Nn=new jt,vo=new jt,di=new D,Ha=new D,Wa=new D,xe=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(H0(t)?Tr:wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return rh.lookAt(t),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ha.addVectors(this.boundingBox.min,Nn.min),Wa.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Ha),this.boundingBox.expandByPoint(Wa)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ze);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ha.addVectors(Nn.min,vo.min),Wa.addVectors(Nn.max,vo.max),Nn.expandByPoint(Ha),Nn.expandByPoint(Wa)):(Nn.expandByPoint(vo.min),Nn.expandByPoint(vo.max))}Nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(di));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)di.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(t,c),di.add(ir)),s=Math.max(s,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new D,l[A]=new D;let h=new D,f=new D,u=new D,d=new vt,p=new vt,S=new vt,g=new D,x=new D;function _(A,T,C){c[A]=c[T]=c[C]=1,h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,T),S.fromBufferAttribute(r,C),f.sub(h),u.sub(h),p.sub(d),S.sub(d);let I=1/(p.x*S.y-S.x*p.y);isFinite(I)&&(g.copy(f).multiplyScalar(S.y).addScaledVector(u,-p.y).multiplyScalar(I),x.copy(u).multiplyScalar(p.x).addScaledVector(f,-S.x).multiplyScalar(I),a[A].add(g),a[T].add(g),a[C].add(g),l[A].add(x),l[T].add(x),l[C].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,T=v.length;A<T;++A){let C=v[A],I=C.start,P=C.count;for(let N=I,F=Math.min(t.count,I+P);N<F;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new D,M=new D,w=new D,m=new D;function b(A){w.fromBufferAttribute(s,A),m.copy(w);let T=a[A];y.copy(T),y.sub(w.multiplyScalar(w.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(m.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(m,y).normalize()),M.crossVectors(m,T);let I=M.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,I)}for(let A=0,T=n.count;A<T;++A)c[A]&&b(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,f=new D;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),S=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)di.fromBufferAttribute(t,e),di.normalize(),t.setXYZ(e,di.x,di.y,di.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let S=0,g=l.length;S<g;S++){a.isInterleavedBufferAttribute?d=l[S]*a.data.stride+a.offset:d=l[S]*h;for(let x=0;x<h;x++)u[p++]=c[d++]}return new we(u,h,f)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ar=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jh,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=us()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var xn=new D,Rn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?kc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){No("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){No("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ef(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nf(t,this.data.array)}},oh=new D,Mx=new D,Sx=new Ot,Xe=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=oh.subVectors(n,e).cross(Mx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sx.getNormalMatrix(t),s=this.coplanarPoint(oh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bx=0,Jn=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Br,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Dh,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sl,this.stencilZFail=Sl,this.stencilZPass=Sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xe().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Er=class extends Jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sr,Mo=new D,rr=new D,or=new D,ar=new vt,So=new vt,um=new Pt,Xa=new D,bo=new D,qa=new D,Zd=new vt,ah=new vt,Jd=new vt,Fo=class extends hn{constructor(t=new Er){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ar(e,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new Rn(n,3,0,!1)),sr.setAttribute("uv",new Rn(n,2,3,!1))}this.geometry=sr,this.material=t,this.center=new vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),um.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ya(Xa.set(-.5,-.5,0),or,o,rr,s,r),Ya(bo.set(.5,-.5,0),or,o,rr,s,r),Ya(qa.set(.5,.5,0),or,o,rr,s,r),Zd.set(0,0),ah.set(1,0),Jd.set(1,1);let a=t.ray.intersectTriangle(Xa,bo,qa,!1,Mo);if(a===null&&(Ya(bo.set(-.5,.5,0),or,o,rr,s,r),ah.set(0,1),a=t.ray.intersectTriangle(Xa,qa,bo,!1,Mo),a===null))return;let l=t.ray.origin.distanceTo(Mo);l<t.near||l>t.far||e.push({distance:l,point:Mo.clone(),uv:En.getInterpolation(Mo,Xa,bo,qa,Zd,ah,Jd,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ya(i,t,e,n,s,r){ar.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(So.x=r*ar.x-s*ar.y,So.y=s*ar.x+r*ar.y):So.copy(ar),i.copy(t),i.x+=So.x,i.y+=So.y,i.applyMatrix4(um)}var Oi=new D,lh=new D,Za=new D,Ja=new D,Vi=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lh.copy(t).add(e).multiplyScalar(.5),Za.copy(e).sub(t).normalize(),Ja.copy(this.origin).sub(lh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Za),a=Ja.dot(this.direction),l=-Ja.dot(Za),c=Ja.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let S=1/h;f*=S,u*=S,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(lh).addScaledVector(Za,u),d}intersectSphere(t,e){if(t.radius<0)return null;Oi.subVectors(t.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,S=e.y-o.y,g=e.z-o.z,x=n.x-o.x,_=n.y-o.y,v=n.z-o.z,y=Math.abs(l),M=Math.abs(c),w=Math.abs(h),m,b,A,T,C,I,P,N,F,k,z,Y;if(y>=M&&y>=w?(A=l,I=f,F=p,Y=x,l>=0?(m=c,b=h,T=u,C=d,P=S,N=g,k=_,z=v):(m=h,b=c,T=d,C=u,P=g,N=S,k=v,z=_)):M>=w?(A=c,I=u,F=S,Y=_,c>=0?(m=h,b=l,T=d,C=f,P=g,N=p,k=v,z=x):(m=l,b=h,T=f,C=d,P=p,N=g,k=x,z=v)):(A=h,I=d,F=g,Y=v,h>=0?(m=l,b=c,T=f,C=u,P=p,N=S,k=x,z=_):(m=c,b=l,T=u,C=f,P=S,N=p,k=_,z=x)),A===0)return null;let W=m/A,K=b/A,ot=1/A,_t=T-W*I,Vt=C-K*I,Z=P-W*F,it=N-K*F,St=k-W*Y,Ct=z-K*Y,mt=St*it-Ct*Z,zt=_t*Ct-Vt*St,Ie=Z*Vt-it*_t;if(s){if(mt<0||zt<0||Ie<0)return null}else if((mt<0||zt<0||Ie<0)&&(mt>0||zt>0||Ie>0))return null;let It=mt+zt+Ie;if(It===0)return null;let se=ot*(mt*I+zt*F+Ie*Y);return(It>0?se<0:se>0)?null:this.at(se/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ns=class extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$d=new Pt,Es=new Vi,$a=new ze,Kd=new D,Ka=new D,ja=new D,Qa=new D,jd=new D,Qd=new D,tp=new D,tl=new vt,el=new vt,nl=new vt,ch=new oe,il=new oe,ep=new D,sl=new D,Qt=class extends hn{constructor(t=new xe,e=new ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){il.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(ch.fromBufferAttribute(o[c],e),a?il.addScaledVector(ch,f):il.addScaledVector(ch.sub(n),f))}n.add(il)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!($a.containsPoint(Es.origin)===!1&&(Es.intersectSphere($a,Kd)===null||Es.origin.distanceToSquared(Kd)>(t.far-t.near)**2))&&($d.copy(r).invert(),Es.copy(t.ray).applyMatrix4($d),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,S=u.length;p<S;p++){let g=u[p],x=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,M=v;y<M;y+=3){let w=a.getX(y),m=a.getX(y+1),b=a.getX(y+2);s=rl(this,x,t,n,c,h,f,w,m,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),S=Math.min(a.count,d.start+d.count);for(let g=p,x=S;g<x;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=rl(this,o,t,n,c,h,f,_,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,S=u.length;p<S;p++){let g=u[p],x=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,M=v;y<M;y+=3){let w=y,m=y+1,b=y+2;s=rl(this,x,t,n,c,h,f,w,m,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let g=p,x=S;g<x;g+=3){let _=g,v=g+1,y=g+2;s=rl(this,o,t,n,c,h,f,_,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function wx(i,t,e,n,s,r,o,a){let l;if(t.side===je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===li,a),l===null)return null;sl.copy(a),sl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(sl);return c<e.near||c>e.far?null:{distance:c,point:sl.clone(),object:i}}function rl(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ka),i.getVertexAttribute("position",l,ja),i.getVertexAttribute("position",c,Qa);let h=wx(i,t,e,n,Ka,ja,Qa,ep);if(h){let f=new D;En.getBarycoord(ep,Ka,ja,Qa,f),s&&(i.getVertexAttribute("uv",a,tl),i.getVertexAttribute("uv",l,el),i.getVertexAttribute("uv",c,nl),h.uv=new vt().addScaledVector(tl,f.x).addScaledVector(el,f.y).addScaledVector(nl,f.z)),r&&(i.getVertexAttribute("uv1",a,tl),i.getVertexAttribute("uv1",l,el),i.getVertexAttribute("uv1",c,nl),h.uv1=new vt().addScaledVector(tl,f.x).addScaledVector(el,f.y).addScaledVector(nl,f.z)),o&&(i.getVertexAttribute("normal",a,jd),i.getVertexAttribute("normal",l,Qd),i.getVertexAttribute("normal",c,tp),h.normal=new D().addScaledVector(jd,f.x).addScaledVector(Qd,f.y).addScaledVector(tp,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};En.getNormal(Ka,ja,Qa,u.normal),h.face=u,h.barycoord=f}return h}var es=class extends Mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ge,h=ge,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lr=new Pt,np=new Pt,ol=[],ip=new jt,Tx=new Pt,wo=new Qt,To=new ze,Bo=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jt),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),ip.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union(ip)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ze),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),To.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(To)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(n),t.ray.intersectsSphere(To)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),np.multiplyMatrices(n,lr),wo.matrixWorld=np,wo.raycast(t,ol);for(let o=0,a=ol.length;o<a;o++){let l=ol[o];l.instanceId=r,l.object=this,e.push(l)}ol.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(s*this.count),s,this.count,ac,un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Rs=new ze,Ax=new vt(.5,.5),al=new D,Gi=class{constructor(t=new Xe,e=new Xe,n=new Xe,s=new Xe,r=new Xe,o=new Xe){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],S=r[9],g=r[10],x=r[11],_=r[12],v=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-o,d-h,x-p,M-_).normalize(),s[1].setComponents(c+o,d+h,x+p,M+_).normalize(),s[2].setComponents(c+a,d+f,x+S,M+v).normalize(),s[3].setComponents(c-a,d-f,x-S,M-v).normalize(),n)s[4].setComponents(l,u,g,y).normalize(),s[5].setComponents(c-l,d-u,x-g,M-y).normalize();else if(s[4].setComponents(c-l,d-u,x-g,M-y).normalize(),e===Yn)s[5].setComponents(c+l,d+u,x+g,M+y).normalize();else if(e===xr)s[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){Rs.center.set(0,0,0);let e=Ax.distanceTo(t.center);return Rs.radius=.7071067811865476+e,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(al.x=s.normal.x>0?t.max.x:t.min.x,al.y=s.normal.y>0?t.max.y:t.min.y,al.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sp=new Pt,Oo=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];sp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gi),n[s].setFromProjectionMatrix(sp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};function Ex(i,t){return i-t}function Rx(i,t){return i.z-t.z}function Cx(i,t){return t.z-i.z}var yh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=s}reset(){this.list.length=0,this.index=0}},An=new Pt,Px=new Bt(1,1,1),Ix=new Gi,Lx=new Oo,ll=new jt,pi=new ze,uh=new D,rp=new D,op=new D,Dx=new D,hh=new yh,cn=new Qt,cl=[];function Nx(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,i.getComponent(r,o))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function mi(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var zo=class extends Qt{constructor(t,e,n=e*2,s){super(new xe,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new es(e,t,t,sa,Pn)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new es(e,t,t,Un,un);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new es(e,t,t,Un,un);n.colorSpace=Zt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),f=new we(h,l,c);e.setAttribute(r,f)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new we(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=t.getAttribute(n),r=e.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jt);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,An),this.getBoundingBoxAt(r,ll).applyMatrix4(An),t.union(ll)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ze);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,An),this.getBoundingSphereAt(r,pi).applyMatrix4(An),t.union(pi)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(s=Dd(this._availableInstanceIds),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;An.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(Px.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?o.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Dd(this._availableGeometryIds),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(s&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let f=e.getAttribute(h),u=n.getAttribute(h);Nx(f,u,l);let d=f.itemSize;for(let p=f.count,S=c;p<S;p++){let g=l+p;for(let x=0;x<d;x++)u.setComponent(g,x,0)}u.needsUpdate=!0,u.addUpdateRange(l*d,c*d)}if(s){let h=a.indexStart,f=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let u=0;u<o.count;u++)r.setX(h+u,l+o.getX(u));for(let u=o.count,d=f;u<d;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=s?a.indexStart:a.vertexStart,a.count=s?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,Ld(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,Ld(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,s=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=s[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:f,reservedIndexCount:u}=c,d=r.index,p=d.array,S=t-f;for(let g=h;g<h+u;g++)p[g]=p[g]+S;d.array.copyWithin(e,h,h+u),d.addUpdateRange(e,u),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:f}=c,u=r.attributes;for(let d in u){let p=u[d],{array:S,itemSize:g}=p;S.copyWithin(t*g,h*g,(h+f)*g),p.addUpdateRange(t*g,f*g),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new jt,o=n.index,a=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint(uh.fromBufferAttribute(a,h))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new ze;this.getBoundingBoxAt(t,ll),ll.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let f=c;o&&(f=o.getX(f)),uh.fromBufferAttribute(a,f),l=Math.max(l,r.center.distanceToSquared(uh))}r.radius=Math.sqrt(l),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Ex);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);mi(this._multiDrawCounts,s),mi(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let o=new Int32Array(t),a=new Int32Array(t),l=new Int32Array(t);mi(this._mergedDrawCounts,o),mi(this._mergedDrawStarts,a),mi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=o,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,f=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),mi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),mi(h.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),mi(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new xe,this._initializeGeometry(r));let o=this.geometry;r.index&&mi(r.index.array,o.index.array);for(let a in r.attributes)mi(r.attributes[a].array,o.attributes[a].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),pi.copy(this.boundingSphere),pi.applyMatrix4(r),t.ray.intersectsSphere(pi)!==!1){cn.material=this.material,cn.geometry.index=o.index,cn.geometry.attributes=o.attributes,cn.geometry.boundingBox===null&&(cn.geometry.boundingBox=new jt),cn.geometry.boundingSphere===null&&(cn.geometry.boundingSphere=new ze);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=s[c];cn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,cn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,cn.geometry.boundingBox),this.getBoundingSphereAt(c,cn.geometry.boundingSphere),cn.raycast(t,cl);for(let f=0,u=cl.length;f<u;f++){let d=cl[f];d.object=this,d.batchId=a,e.push(d)}cl.length=0}cn.material=null,cn.geometry.index=null,cn.geometry.attributes={},cn.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,s="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=e.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,a=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,f=this._multiDrawCounts,u=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,S=this._geometryInfo,g=this.perObjectFrustumCulled,x=r.image.data,_=t.isArrayCamera?Lx:Ix;g&&(t.isArrayCamera?_.setFromArrayCamera(t):(An.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(An,t.coordinateSystem,t.reversedDepth)));let v=0,y=0;if(this.sortObjects){An.copy(this.matrixWorld).invert(),rp.setFromMatrixPosition(t.matrixWorld).applyMatrix4(An),op.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(An);for(let m=0,b=c.length;m<b;m++)if(c[m].visible&&c[m].active){let A=c[m].geometryIndex;this.getMatrixAt(m,An),this.getBoundingSphereAt(A,pi).applyMatrix4(An);let T=!1;if(g&&(T=!_.intersectsSphere(pi)),!T){let C=S[A],I=Dx.subVectors(pi.center,rp).dot(op);hh.push(C.start,C.count,I,m)}}let M=hh.list,w=this.customSort;w===null?M.sort(n.transparent?Cx:Rx):w.call(this,M,t);for(let m=0,b=M.length;m<b;m++){let A=M[m],T=A.start*a*l,C=A.count*l;s==="merged"?y>0&&u[y-1]===T&&d[y-1]===C?p[y-1]++:(u[y]=T,d[y]=C,p[y]=1,y++):(h[v]=T,f[v]=C),x[v]=A.index,v++}hh.reset()}else for(let M=0,w=c.length;M<w;M++)if(c[M].visible&&c[M].active){let m=c[M].geometryIndex,b=!1;if(g&&(this.getMatrixAt(M,An),this.getBoundingSphereAt(m,pi).applyMatrix4(An),b=!_.intersectsSphere(pi)),!b){let A=S[m],T=A.start*a*l,C=A.count*l;s==="merged"?y>0&&u[y-1]===T&&d[y-1]===C?p[y-1]++:(u[y]=T,d[y]=C,p[y]=1,y++):(h[v]=T,f[v]=C),x[v]=M,v++}}r.needsUpdate=!0,this._multiDrawCount=v,this._mergedDrawCount=y,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(t,e,n,s,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(t,e,n,s,r,o){t.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,o)}},Ul=class extends Jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fl=new D,Bl=new D,ap=new Pt,Ao=new Vi,ul=new ze,fh=new D,lp=new D,is=class extends hn{constructor(t=new xe,e=new Ul){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fl.fromBufferAttribute(e,s-1),Bl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fl.distanceTo(Bl);t.setAttribute("lineDistance",new Xt(n,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(s),ul.radius+=r,t.ray.intersectsSphere(ul)===!1)return;ap.copy(s).invert(),Ao.copy(t.ray).applyMatrix4(ap);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let S=d,g=p-1;S<g;S+=c){let x=h.getX(S),_=h.getX(S+1),v=hl(this,t,Ao,l,x,_,S);v&&e.push(v)}if(this.isLineLoop){let S=h.getX(p-1),g=h.getX(d),x=hl(this,t,Ao,l,S,g,p-1);x&&e.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let S=d,g=p-1;S<g;S+=c){let x=hl(this,t,Ao,l,S,S+1,S);x&&e.push(x)}if(this.isLineLoop){let S=hl(this,t,Ao,l,p-1,d,p-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Fl.fromBufferAttribute(a,s),Bl.fromBufferAttribute(a,r),e.distanceSqToSegment(Fl,Bl,fh,lp)>n)return;fh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fh);if(!(c<t.near||c>t.far))return{distance:c,point:lp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var cp=new D,up=new D,Cr=class extends is{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)cp.fromBufferAttribute(e,s),up.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cp.distanceTo(up);t.setAttribute("lineDistance",new Xt(n,1))}else Dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Pr=class extends is{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ol=class extends Jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hp=new Pt,vh=new Vi,fl=new ze,dl=new D,Ir=class extends hn{constructor(t=new xe,e=new Ol){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(s),fl.radius+=r,t.ray.intersectsSphere(fl)===!1)return;hp.copy(s).invert(),vh.copy(t.ray).applyMatrix4(hp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,S=d;p<S;p++){let g=c.getX(p);dl.fromBufferAttribute(f,g),fp(dl,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,S=d;p<S;p++)dl.fromBufferAttribute(f,p),fp(dl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fp(i,t,e,n,s,r,o){let a=vh.distanceSqToPoint(i);if(a<e){let l=new D;vh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ko=class extends Mn{constructor(t=[],e=Xi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cs=class extends Mn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends Mn{constructor(t,e,n=Pn,s,r,o,a=ge,l=ge,c,h=vi,f=1){if(h!==vi&&h!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vo=class extends oi{constructor(t,e=Pn,n=Xi,s,r,o=ge,a=ge,l,c=vi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Go=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Lr=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(f,2));function p(S,g,x,_,v,y,M,w,m,b,A){let T=y/m,C=M/b,I=y/2,P=M/2,N=w/2,F=m+1,k=b+1,z=0,Y=0,W=new D;for(let K=0;K<k;K++){let ot=K*C-P;for(let _t=0;_t<F;_t++){let Vt=_t*T-I;W[S]=Vt*_,W[g]=ot*v,W[x]=N,c.push(W.x,W.y,W.z),W[S]=0,W[g]=0,W[x]=w>0?1:-1,h.push(W.x,W.y,W.z),f.push(_t/m),f.push(1-K/b),z+=1}}for(let K=0;K<b;K++)for(let ot=0;ot<m;ot++){let _t=u+ot+F*K,Vt=u+ot+F*(K+1),Z=u+(ot+1)+F*(K+1),it=u+(ot+1)+F*K;l.push(_t,Vt,it),l.push(Vt,Z,it),Y+=6}a.addGroup(d,Y,A),d+=Y,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ps=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,S=[],g=n/2,x=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(d,2));function _(){let y=new D,M=new D,w=0,m=(e-t)/n;for(let b=0;b<=r;b++){let A=[],T=b/r,C=T*(e-t)+t;for(let I=0;I<=s;I++){let P=I/s,N=P*l+a,F=Math.sin(N),k=Math.cos(N);M.x=C*F,M.y=-T*n+g,M.z=C*k,f.push(M.x,M.y,M.z),y.set(F,m,k).normalize(),u.push(y.x,y.y,y.z),d.push(P,1-T),A.push(p++)}S.push(A)}for(let b=0;b<s;b++)for(let A=0;A<r;A++){let T=S[A][b],C=S[A+1][b],I=S[A+1][b+1],P=S[A][b+1];(t>0||A!==0)&&(h.push(T,C,P),w+=3),(e>0||A!==r-1)&&(h.push(C,I,P),w+=3)}c.addGroup(x,w,0),x+=w}function v(y){let M=p,w=new vt,m=new D,b=0,A=y===!0?t:e,T=y===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,g*T,0),u.push(0,T,0),d.push(.5,.5),p++;let C=p;for(let I=0;I<=s;I++){let N=I/s*l+a,F=Math.cos(N),k=Math.sin(N);m.x=A*k,m.y=g*T,m.z=A*F,f.push(m.x,m.y,m.z),u.push(0,T,0),w.x=F*.5+.5,w.y=k*.5*T+.5,d.push(w.x,w.y),p++}for(let I=0;I<s;I++){let P=M+I,N=C+I;y===!0?h.push(N,N+1,P):h.push(N+1,N,P),b+=3}c.addGroup(x,b,y===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zl=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new D,y=new D,M=new D;for(let w=0;w<e.length;w+=3)d(e[w+0],v),d(e[w+1],y),d(e[w+2],M),l(v,y,M,_)}function l(_,v,y,M){let w=M+1,m=[];for(let b=0;b<=w;b++){m[b]=[];let A=_.clone().lerp(y,b/w),T=v.clone().lerp(y,b/w),C=w-b;for(let I=0;I<=C;I++)I===0&&b===w?m[b][I]=A:m[b][I]=A.clone().lerp(T,I/C)}for(let b=0;b<w;b++)for(let A=0;A<2*(w-b)-1;A++){let T=Math.floor(A/2);A%2===0?(u(m[b][T+1]),u(m[b+1][T]),u(m[b][T])):(u(m[b][T+1]),u(m[b+1][T+1]),u(m[b+1][T]))}}function c(_){let v=new D;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new D;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=g(_)/2/Math.PI+.5,M=x(_)/Math.PI+.5;o.push(y,1-M)}p(),f()}function f(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],M=o[_+4],w=Math.max(v,y,M),m=Math.min(v,y,M);w>.9&&m<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),M<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function p(){let _=new D,v=new D,y=new D,M=new D,w=new vt,m=new vt,b=new vt;for(let A=0,T=0;A<r.length;A+=9,T+=6){_.set(r[A+0],r[A+1],r[A+2]),v.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),w.set(o[T+0],o[T+1]),m.set(o[T+2],o[T+3]),b.set(o[T+4],o[T+5]),M.copy(_).add(v).add(y).divideScalar(3);let C=g(M);S(w,T+0,_,C),S(m,T+2,v,C),S(b,T+4,y,C)}}function S(_,v,y,M){M<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=M/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};function Ux(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=hm(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=kx(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Ho(r,o,e,a,l,c,0),o}function hm(i,t,e,n,s){let r;if(s===Kx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=dp(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=dp(o/n|0,i[o],i[o+1],r);return r&&Dr(r,r.next)&&(Xo(r),r=r.next),r}function Is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Dr(e,e.next)||Pe(e.prev,e,e.next)===0)){if(Xo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ho(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Xx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Bx(i,n,s,r):Fx(i)){t.push(l.i,i.i,c.i),Xo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ox(Is(i),t),Ho(i,t,e,n,s,r,2)):o===2&&zx(i,t,e,n,s,r):Ho(Is(i),t,e,n,s,r,1);break}}}function Fx(i){let t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Eo(s,a,r,l,o,c,p.x,p.y)&&Pe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Bx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Pe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),S=Math.max(a,l,c),g=Math.max(h,f,u),x=Mh(d,p,t,e,n),_=Mh(S,g,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=x&&y&&y.z<=_;){if(v.x>=d&&v.x<=S&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Eo(a,h,l,f,c,u,v.x,v.y)&&Pe(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=S&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Eo(a,h,l,f,c,u,y.x,y.y)&&Pe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=x;){if(v.x>=d&&v.x<=S&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Eo(a,h,l,f,c,u,v.x,v.y)&&Pe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=S&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Eo(a,h,l,f,c,u,y.x,y.y)&&Pe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ox(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Dr(n,s)&&dm(n,e,e.next,s)&&Wo(n,s)&&Wo(s,n)&&(t.push(n.i,e.i,s.i),Xo(e),Xo(e.next),e=i=s),e=e.next}while(e!==i);return Is(e)}function zx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zx(o,a)){let l=pm(o,a);o=Is(o,o.next),l=Is(l,l.next),Ho(o,t,e,n,s,r,0),Ho(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function kx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=hm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Yx(c))}s.sort(Vx);for(let r=0;r<s.length;r++)e=Gx(s[r],e);return e}function Vx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Gx(i,t){let e=Hx(i,t);if(!e)return t;let n=pm(e,i);return Is(n,n.next),Is(e,e.next)}function Hx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Dr(i,e))return e;do{if(Dr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&fm(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Wo(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Wx(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Wx(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function Xx(i,t,e,n){let s=i;do s.z===0&&(s.z=Mh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qx(s)}function qx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Mh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Yx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fm(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Eo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&fm(i,t,e,n,s,r,o,a)}function Zx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jx(i,t)&&(Wo(i,t)&&Wo(t,i)&&$x(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||Dr(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Dr(i,t){return i.x===t.x&&i.y===t.y}function dm(i,t,e,n){let s=ml(Pe(i,t,e)),r=ml(Pe(i,t,n)),o=ml(Pe(e,n,i)),a=ml(Pe(e,n,t));return!!(s!==r&&o!==a||s===0&&pl(i,e,t)||r===0&&pl(i,n,t)||o===0&&pl(e,i,n)||a===0&&pl(e,t,n))}function pl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ml(i){return i>0?1:i<0?-1:0}function Jx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&dm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Wo(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function $x(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pm(i,t){let e=Sh(i.i,i.x,i.y),n=Sh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function dp(i,t,e,n){let s=Sh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var bh=class{static triangulate(t,e,n=2){return Ux(t,e,n)}},Ls=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];pp(t),mp(n,t);let o=t.length;e.forEach(pp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,mp(n,e[l]);let a=bh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function mp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var qo=class i extends zl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Hi=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],S=[],g=[];for(let x=0;x<h;x++){let _=x*u-o;for(let v=0;v<c;v++){let y=v*f-r;p.push(y,-_,0),S.push(0,0,1),g.push(v/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let v=_+c*x,y=_+c*(x+1),M=_+1+c*(x+1),w=_+1+c*x;d.push(v,y,w),d.push(y,M,w)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(S,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Yo=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new D,u=new D,d=[],p=[],S=[],g=[];for(let x=0;x<=n;x++){let _=[],v=x/n,y=o+v*a,M=t*Math.cos(y),w=Math.sqrt(t*t-M*M),m=0;x===0&&o===0?m=.5/e:x===n&&l===Math.PI&&(m=-.5/e);for(let b=0;b<=e;b++){let A=b/e,T=s+A*r;f.x=-w*Math.cos(T),f.y=M,f.z=w*Math.sin(T),p.push(f.x,f.y,f.z),u.copy(f).normalize(),S.push(u.x,u.y,u.z),g.push(A+m,1-v),_.push(c++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<e;_++){let v=h[x][_+1],y=h[x][_],M=h[x+1][_],w=h[x+1][_+1];(x!==0||o>0)&&d.push(v,y,w),(x!==n-1||l<Math.PI)&&d.push(y,M,w)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(S,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zo=class extends xe{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new D,r=new D;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let f=l[c],u=f.start,d=f.count;for(let p=u,S=Math.min(a.count,u+d);p<S;p+=3)for(let g=0;g<3;g++){let x=a.getX(p+g),_=a.getX(p+(g+1)%3);s.fromBufferAttribute(o,x),r.fromBufferAttribute(o,_),gp(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,f=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,f),gp(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Xt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function gp(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(xp(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(xp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function xp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var da={clone:Os,merge:dn},Qx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qx,this.fragmentShader=t_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=jx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},kl=class extends fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Nr=class extends Jn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},ai=class extends Jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=nc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vl=class extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gl=class extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hl=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xh:r=t,a=2*e-n;break;case _h:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xh:o=t,l=2*n-e;break;case _h:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),S=p*p,g=S*p,x=-u*g+2*u*S-u*p,_=(1+u)*g+(-1.5-2*u)*S+(-.5+u)*p+1,v=(-1-d)*g+(1.5+d)*S+.5*p,y=d*g-d*S;for(let M=0;M!==a;++M)r[M]=x*o[h+M]+_*o[c+M]+v*o[l+M]+y*o[f+M];return r}},Wl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Xl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ql=class extends ss{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),S=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*S+o[l+g]*p;return r}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let S=o[c+p],g=o[l+p],x=d*u+p*2,_=f[x],v=f[x+1],y=t*u+p*2,M=h[y],w=h[y+1],m=n_(n,e,_,M,s);r[p]=mm(m,S,v,w,g)}return r}};function mm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function e_(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function n_(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=mm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=e_(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cr(e,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cr(t.times,Array),values:cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),gl(t.settings)&&(n.settings={inTangents:cr(t.settings.inTangents,Array),outTangents:cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ql(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Po:e=this.InterpolantFactoryMethodDiscrete;break;case Il:e=this.InterpolantFactoryMethodLinear;break;case Ml:e=this.InterpolantFactoryMethodSmooth;break;case mh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return Il;case this.InterpolantFactoryMethodSmooth:return Ml;case this.InterpolantFactoryMethodBezier:return mh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;gl(this.settings)&&(_p(this.settings.inTangents,t),_p(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;gl(this.settings)&&(yp(this.settings.inTangents,t),yp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Lt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Lt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Lt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&X0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Lt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ml,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let S=e[f+p];if(S!==e[u+p]||S!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,gl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _p(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function yp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Il;var rs=class extends Fn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Po;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="color";var Zl=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="number";var Jl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Zn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Jo=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};Jo.prototype.ValueTypeName="quaternion";Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Fn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Po;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};$l.prototype.ValueTypeName="vector";var Kl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gm=new Kl,jl=class{constructor(t){this.manager=t!==void 0?t:gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var $o=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var dh=new Pt,vp=new D,Mp=new D,Ql=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vp.setFromMatrixPosition(t.matrixWorld),e.position.copy(vp),Mp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(dh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===xr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xl=new D,_l=new Zn,gi=new D,Ko=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xl,_l,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,_l,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(xl,_l,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,_l,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new D,Sp=new vt,bp=new vt,yn=class extends Ko{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,Sp,bp),e.subVectors(bp,Sp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wi=class extends Ko{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wh=class extends Ql{constructor(){super(new Wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jo=class extends $o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new wh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Qo=class extends $o{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ta=class extends xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},as=class extends Ar{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var ur=-90,hr=1,Ur=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(ur,hr,t,e);s.layers=this.layers,this.add(s);let r=new yn(ur,hr,t,e);r.layers=this.layers,this.add(r);let o=new yn(ur,hr,t,e);o.layers=this.layers,this.add(o);let a=new yn(ur,hr,t,e);a.layers=this.layers,this.add(a);let l=new yn(ur,hr,t,e);l.layers=this.layers,this.add(l);let c=new yn(ur,hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tc=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var rf="\\[\\]\\.:\\/",i_=new RegExp("["+rf+"]","g"),of="[^"+rf+"]",s_="[^"+rf.replace("\\.","")+"]",r_=/((?:WC+[\/:])*)/.source.replace("WC",of),o_=/(WCOD+)?/.source.replace("WCOD",s_),a_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",of),l_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",of),c_=new RegExp("^"+r_+o_+a_+l_+"$"),u_=["material","materials","bones","map"],yl=["__proto__","constructor","prototype"],Th=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i_,"")}static parseTrackName(t){let e=c_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);u_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(yl.includes(n)||yl.includes(e.objectIndex)||yl.includes(s)||yl.includes(r)){Lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Th;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c1=new Float32Array(1);var wp=new Pt,ea=class{constructor(t,e,n=0,s=1/0){this.ray=new Vi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Lt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wp),this}intersectObject(t,e=!0,n=[]){return Ah(t,this,n,e),n.sort(Tp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ah(t[s],this,n,e);return n.sort(Tp),n}};function Tp(i,t){return i.distance-t.distance}function Ah(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ah(r[o],t,e,!0)}}var ff=class ff{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ff.prototype.isMatrix2=!0;var Eh=ff;var Ap=new D,vl=new D,fr=new D,dr=new D,ph=new D,h_=new D,f_=new D,Ke=class{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Ap.subVectors(t,this.start),vl.subVectors(this.end,this.start);let n=vl.dot(vl);if(n===0)return 0;let r=vl.dot(Ap)/n;return e&&(r=Gt(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=h_,n=f_){let s=10000000000000001e-32,r,o,a=this.start,l=t.start,c=this.end,h=t.end;fr.subVectors(c,a),dr.subVectors(h,l),ph.subVectors(a,l);let f=fr.dot(fr),u=dr.dot(dr),d=dr.dot(ph);if(f<=s&&u<=s)return e.copy(a),n.copy(l),e.distanceToSquared(n);if(f<=s)r=0,o=d/u,o=Gt(o,0,1);else{let p=fr.dot(ph);if(u<=s)o=0,r=Gt(-p/f,0,1);else{let S=fr.dot(dr),g=f*u-S*S;g!==0?r=Gt((S*d-p*u)/g,0,1):r=0,o=(S*r+d)/u,o<0?(o=0,r=Gt(-p/f,0,1)):o>1&&(o=1,r=Gt((S-p)/f,0,1))}}return e.copy(a).addScaledVector(fr,r),n.copy(l).addScaledVector(dr,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function af(i,t,e,n){let s=d_(n);switch(e){case Yh:return i*t;case ac:return i*t/s.components*s.byteLength;case sa:return i*t/s.components*s.byteLength;case cs:return i*t*2/s.components*s.byteLength;case lc:return i*t*2/s.components*s.byteLength;case Zh:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case cc:return i*t*4/s.components*s.byteLength;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case aa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:case dc:return Math.max(i,16)*Math.max(t,8)/4;case uc:case fc:return Math.max(i,8)*Math.max(t,8)/2;case pc:case mc:case xc:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gc:case ca:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nc:case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bc:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ua:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function d_(i){switch(i){case Cn:case Hh:return{byteLength:1,components:1};case Or:case Wh:case Bn:return{byteLength:2,components:1};case rc:case oc:return{byteLength:2,components:4};case Pn:case sc:case un:return{byteLength:4,components:1};case Xh:case qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Om(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function x_(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let S=u[d],g=u[p];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,S=u.length;p<S;p++){let g=u[p];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var __=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y_=`#ifdef USE_ALPHAHASH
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
#endif`,v_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w_=`#ifdef USE_AOMAP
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
#endif`,T_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A_=`#ifdef USE_BATCHING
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
#endif`,E_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I_=`#ifdef USE_IRIDESCENCE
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
#endif`,L_=`#ifdef USE_BUMPMAP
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
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,V_=`#define PI 3.141592653589793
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
} // validated`,G_=`vec3 transformedNormal = objectNormal;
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
#endif`,H_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y_="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J_=`#ifdef USE_ENVMAP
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
#endif`,$_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K_=`#ifdef USE_ENVMAP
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
#endif`,j_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q_=`#ifdef USE_ENVMAP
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
#endif`,ty=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ey=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ny=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sy=`#ifdef USE_GRADIENTMAP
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
}`,ry=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,oy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ly=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cy=`#ifdef USE_ANISOTROPY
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
#endif`,uy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,py=`PhysicalMaterial material;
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
#endif`,my=`uniform sampler2D dfgLUT;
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
}`,gy=`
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
#endif`,xy=`#if defined( RE_IndirectDiffuse )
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
#endif`,_y=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,My=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ty=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ey=`#if defined( USE_POINTS_UV )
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
#endif`,Ry=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Py=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ly=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dy=`#ifdef USE_MORPHTARGETS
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
#endif`,Ny=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,By=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ky=`#ifdef USE_NORMALMAP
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
#endif`,Vy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$y=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ky=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nv=`float getShadowMask() {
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
}`,iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sv=`#ifdef USE_SKINNING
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
#endif`,rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,fv=`#ifdef USE_TRANSMISSION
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_v=`uniform sampler2D t2D;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`uniform float backgroundBlurriness;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`#include <common>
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
}`,wv=`#if DEPTH_PACKING == 3200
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
}`,Tv=`#define DISTANCE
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
}`,Av=`#define DISTANCE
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`uniform float scale;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#define LAMBERT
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
}`,Nv=`#define LAMBERT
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
}`,Uv=`#define MATCAP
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
}`,Fv=`#define MATCAP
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
}`,Bv=`#define NORMAL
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
}`,Ov=`#define NORMAL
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
}`,zv=`#define PHONG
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
}`,kv=`#define PHONG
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
}`,Vv=`#define STANDARD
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
}`,Gv=`#define STANDARD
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
}`,Hv=`#define TOON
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
}`,Wv=`#define TOON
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
}`,Xv=`uniform float size;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Yv=`#include <common>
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
}`,Zv=`uniform vec3 color;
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
}`,Jv=`uniform float rotation;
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
}`,$v=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:__,alphahash_pars_fragment:y_,alphamap_fragment:v_,alphamap_pars_fragment:M_,alphatest_fragment:S_,alphatest_pars_fragment:b_,aomap_fragment:w_,aomap_pars_fragment:T_,batching_pars_vertex:A_,batching_vertex:E_,begin_vertex:R_,beginnormal_vertex:C_,bsdfs:P_,iridescence_fragment:I_,bumpmap_pars_fragment:L_,clipping_planes_fragment:D_,clipping_planes_pars_fragment:N_,clipping_planes_pars_vertex:U_,clipping_planes_vertex:F_,color_fragment:B_,color_pars_fragment:O_,color_pars_vertex:z_,color_vertex:k_,common:V_,defaultnormal_vertex:G_,displacementmap_pars_vertex:H_,displacementmap_vertex:W_,emissivemap_fragment:X_,emissivemap_pars_fragment:q_,colorspace_fragment:Y_,colorspace_pars_fragment:Z_,envmap_fragment:J_,envmap_common_pars_fragment:$_,envmap_pars_fragment:K_,envmap_pars_vertex:j_,envmap_physical_pars_fragment:cy,envmap_vertex:Q_,fog_vertex:ty,fog_pars_vertex:ey,fog_fragment:ny,fog_pars_fragment:iy,gradientmap_pars_fragment:sy,lightmap_pars_fragment:ry,lights_lambert_fragment:oy,lights_lambert_pars_fragment:ay,lights_pars_begin:ly,lights_toon_fragment:uy,lights_toon_pars_fragment:hy,lights_phong_fragment:fy,lights_phong_pars_fragment:dy,lights_physical_fragment:py,lights_physical_pars_fragment:my,lights_fragment_begin:gy,lights_fragment_maps:xy,lights_fragment_end:_y,lightprobes_pars_fragment:yy,logdepthbuf_fragment:vy,logdepthbuf_pars_fragment:My,logdepthbuf_pars_vertex:Sy,logdepthbuf_vertex:by,map_fragment:wy,map_pars_fragment:Ty,map_particle_fragment:Ay,map_particle_pars_fragment:Ey,metalnessmap_fragment:Ry,metalnessmap_pars_fragment:Cy,morphinstance_vertex:Py,morphcolor_vertex:Iy,morphnormal_vertex:Ly,morphtarget_pars_vertex:Dy,morphtarget_vertex:Ny,normal_fragment_begin:Uy,normal_fragment_maps:Fy,normal_pars_fragment:By,normal_pars_vertex:Oy,normal_vertex:zy,normalmap_pars_fragment:ky,clearcoat_normal_fragment_begin:Vy,clearcoat_normal_fragment_maps:Gy,clearcoat_pars_fragment:Hy,iridescence_pars_fragment:Wy,opaque_fragment:Xy,packing:qy,premultiplied_alpha_fragment:Yy,project_vertex:Zy,dithering_fragment:Jy,dithering_pars_fragment:$y,roughnessmap_fragment:Ky,roughnessmap_pars_fragment:jy,shadowmap_pars_fragment:Qy,shadowmap_pars_vertex:tv,shadowmap_vertex:ev,shadowmask_pars_fragment:nv,skinbase_vertex:iv,skinning_pars_vertex:sv,skinning_vertex:rv,skinnormal_vertex:ov,specularmap_fragment:av,specularmap_pars_fragment:lv,tonemapping_fragment:cv,tonemapping_pars_fragment:uv,transmission_fragment:hv,transmission_pars_fragment:fv,uv_pars_fragment:dv,uv_pars_vertex:pv,uv_vertex:mv,worldpos_vertex:gv,background_vert:xv,background_frag:_v,backgroundCube_vert:yv,backgroundCube_frag:vv,cube_vert:Mv,cube_frag:Sv,depth_vert:bv,depth_frag:wv,distance_vert:Tv,distance_frag:Av,equirect_vert:Ev,equirect_frag:Rv,linedashed_vert:Cv,linedashed_frag:Pv,meshbasic_vert:Iv,meshbasic_frag:Lv,meshlambert_vert:Dv,meshlambert_frag:Nv,meshmatcap_vert:Uv,meshmatcap_frag:Fv,meshnormal_vert:Bv,meshnormal_frag:Ov,meshphong_vert:zv,meshphong_frag:kv,meshphysical_vert:Vv,meshphysical_frag:Gv,meshtoon_vert:Hv,meshtoon_frag:Wv,points_vert:Xv,points_frag:qv,shadow_vert:Yv,shadow_frag:Zv,sprite_vert:Jv,sprite_frag:$v},ga=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ko(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lr(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Ns});r.uniforms.tEquirect.value=e;let o=new Qt(s,r),a=e.minFilter;return e.minFilter===Fs&&(e.minFilter=vn),new Ur(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Hc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ur(1,10,null),this._boxMesh=new Qt(new Lr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Xi||t.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=_m(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_m(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wc(i,t,e){return new ga(i,{minFilter:Fs,generateMipmaps:t,type:Bn,colorSpace:Io,depthBuffer:e})}function Gr(i,t,e){return new fn({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:je,blending:Ns,depthTest:!1,depthWrite:!1})}function xm(i){return Gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _m(i){return Gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kv=256,ym=256,jv=512,mf=class{constructor(t){this._cubeMapGenerator=new Hc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(fa(6/r),16),Kv),a=Math.min(2*o,ym),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Wc(o,!1,!1),n.texture.minFilter=vn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Qv());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Xi||t.mapping===ls?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(fa(s),ym),jv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Qv(){return Gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ht={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Sn={basic:{uniforms:dn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:dn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:dn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:dn([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:dn([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:dn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:dn([ht.points,ht.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:dn([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:dn([ht.common,ht.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:dn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:dn([ht.sprite,ht.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:dn([ht.common,ht.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:dn([ht.lights,ht.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Sn.physical={uniforms:dn([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Vc={r:0,b:0,g:0},tM=new Pt,zm=new Ot;zm.set(-1,0,0,0,1,0,0,0,1);function eM(i,t,e,n,s,r){let o=new Bt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function S(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let m=w.mapping;(m===Xi||m===ls||m===na||m===ia)&&M.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(M):w=t.get(w)}return w}function g(M){let w=M.background,m=d.get(M);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(M,m));let b=M.backgroundBlurriness;if(m.texture!==w||m.version!==w.pmremVersion||m.blurriness!==b){let A=w.image;if(!(A&&(w.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new mf(i)),m.renderTarget=p.fromTexture(w,b,m.renderTarget),m.texture!==w&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),w.addEventListener("dispose",m.onTextureDispose),m.texture=w),m.version=w.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function x(M){let w=!1,m=S(M);m===null?v(o,a):m&&m.isColor&&(v(m,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,w){let m=S(w);m&&m.isCubeTexture?(c===void 0&&(c=new Qt(new Lr(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Os(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tM.makeRotationFromEuler(w.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zm),c.material.toneMapped=Zt.getTransfer(m.colorSpace)!==de,(h!==m||f!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Qt(new Hi(2,2),new fn({name:"BackgroundMaterial",uniforms:Os(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(m.colorSpace)!==de,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function v(M,w){M.getRGB(Vc,sf(i)),e.buffers.color.setClear(Vc.r,Vc.g,Vc.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(M,w=1){o.set(M),a=w,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,v(o,a)},render:x,addToRenderList:_,dispose:y}}function nM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(C,I,P,N,F){let k=!1,z=f(C,N,P,I);r!==z&&(r=z,c(r.object)),k=d(C,N,P,F),k&&p(C,N,P,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(C,I,P,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,I,P,N){let F=N.wireframe===!0,k=n[I.id];k===void 0&&(k={},n[I.id]=k);let z=C.isInstancedMesh===!0?C.id:0,Y=k[z];Y===void 0&&(Y={},k[z]=Y);let W=Y[P.id];W===void 0&&(W={},Y[P.id]=W);let K=W[F];return K===void 0&&(K=u(l()),W[F]=K),K}function u(C){let I=[],P=[],N=[];for(let F=0;F<e;F++)I[F]=0,P[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:N,object:C,attributes:{},index:null}}function d(C,I,P,N){let F=r.attributes,k=I.attributes,z=0,Y=P.getAttributes();for(let W in Y)if(Y[W].location>=0){let ot=F[W],_t=k[W];if(_t===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(_t=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(_t=C.instanceColor)),ot===void 0||ot.attribute!==_t||_t&&ot.data!==_t.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function p(C,I,P,N){let F={},k=I.attributes,z=0,Y=P.getAttributes();for(let W in Y)if(Y[W].location>=0){let ot=k[W];ot===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(ot=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(ot=C.instanceColor));let _t={};_t.attribute=ot,ot&&ot.data&&(_t.data=ot.data),F[W]=_t,z++}r.attributes=F,r.attributesNum=z,r.index=N}function S(){let C=r.newAttributes;for(let I=0,P=C.length;I<P;I++)C[I]=0}function g(C){x(C,0)}function x(C,I){let P=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;P[C]=1,N[C]===0&&(i.enableVertexAttribArray(C),N[C]=1),F[C]!==I&&(i.vertexAttribDivisor(C,I),F[C]=I)}function _(){let C=r.newAttributes,I=r.enabledAttributes;for(let P=0,N=I.length;P<N;P++)I[P]!==C[P]&&(i.disableVertexAttribArray(P),I[P]=0)}function v(C,I,P,N,F,k,z){z===!0?i.vertexAttribIPointer(C,I,P,F,k):i.vertexAttribPointer(C,I,P,N,F,k)}function y(C,I,P,N){S();let F=N.attributes,k=P.getAttributes(),z=I.defaultAttributeValues;for(let Y in k){let W=k[Y];if(W.location>=0){let K=F[Y];if(K===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(K=C.instanceColor)),K!==void 0){let ot=K.normalized,_t=K.itemSize,Vt=t.get(K);if(Vt===void 0)continue;let Z=Vt.buffer,it=Vt.type,St=Vt.bytesPerElement,Ct=it===i.INT||it===i.UNSIGNED_INT||K.gpuType===sc;if(K.isInterleavedBufferAttribute){let mt=K.data,zt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Ie=K.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let It=0;It<W.locationSize;It++)x(W.location+It,mt.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let It=0;It<W.locationSize;It++)g(W.location+It);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let It=0;It<W.locationSize;It++)v(W.location+It,_t/W.locationSize,it,ot,zt*St,(Ie+_t/W.locationSize*It)*St,Ct)}else{if(K.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)x(W.location+mt,K.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let mt=0;mt<W.locationSize;mt++)g(W.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let mt=0;mt<W.locationSize;mt++)v(W.location+mt,_t/W.locationSize,it,ot,_t*St,_t/W.locationSize*mt*St,Ct)}}else if(z!==void 0){let ot=z[Y];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(W.location,ot);break;case 3:i.vertexAttrib3fv(W.location,ot);break;case 4:i.vertexAttrib4fv(W.location,ot);break;default:i.vertexAttrib1fv(W.location,ot)}}}}_()}function M(){A();for(let C in n){let I=n[C];for(let P in I){let N=I[P];for(let F in N){let k=N[F];for(let z in k)h(k[z].object),delete k[z];delete N[F]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let I=n[C.id];for(let P in I){let N=I[P];for(let F in N){let k=N[F];for(let z in k)h(k[z].object),delete k[z];delete N[F]}}delete n[C.id]}function m(C){for(let I in n){let P=n[I];for(let N in P){let F=P[N];if(F[C.id]===void 0)continue;let k=F[C.id];for(let z in k)h(k[z].object),delete k[z];delete F[C.id]}}}function b(C){for(let I in n){let P=n[I],N=C.isInstancedMesh===!0?C.id:0,F=P[N];if(F!==void 0){for(let k in F){let z=F[k];for(let Y in z)h(z[Y].object),delete z[Y];delete F[k]}delete P[N],Object.keys(P).length===0&&delete n[I]}}}function A(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:g,disableUnusedAttributes:_}}function iM(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function sM(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Un&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let b=m===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Cn&&m!==un&&!b&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:S,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,maxSamples:M,samples:w}}function rM(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Xe,a=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,S=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,v=_*4,y=x.clippingState||null;l.value=y,y=h(p,u,v,d);for(let M=0;M!==v;++M)y[M]=e[M];x.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let S=f!==null?f.length:0,g=null;if(S!==0){if(g=l.value,p!==!0||g===null){let x=d+S*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let v=0,y=d;v!==S;++v,y+=4)o.copy(f[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var vm=256,oM=3,aM=20,km=256,Vm=16,lM=3,cM=new D,uM=new Bt,Xc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=cM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(uM));let g=new Ur(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vm,fa(t))}_fromTexture(t,e){t.mapping===Xi||t.mapping===ls?this._setSize(t.image.length===0?vm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Wc(t,!1,!1),n=Math.log2(t)-oM;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hM(),this._integrationMaterial=fM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-lM)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(km*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function hM(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${km}u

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
	`)}function fM(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vm}},`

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
	`)}function dM(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${aM}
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
	`)}function pM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===na||d===ia)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let S=new ga(p.height);return S.fromEquirectangularTexture(i,u),t.set(u,S),u.addEventListener("dispose",c),a(S.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===na||d===ia,S=d===Xi||d===ls;if(p||S){let g=e.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Xc(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return p&&_&&_.height>0||S&&_&&l(_)?(n===null&&(n=new Xc(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===na?u.mapping=Xi:d===ia&&(u.mapping=ls),u}function l(u){let d=0,p=6;for(let S=0;S<p;S++)u[S]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function mM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function gM(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let S=r.get(p);S&&(t.remove(S),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,S){return s[S.id]!==void 0||(S.addEventListener("dispose",a),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function h(p){let S=p.attributes;for(let g in S)t.update(S[g],i.ARRAY_BUFFER)}function f(p){let S=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let _=S!==null?S.count:g.count-1,v=g.count>=65535?Tr:wr,y=new v(Math.ceil(_/3)*6,1),M=y.array;if(S!==null){let m=S.array;x=S.version;for(let b=0,A=0;b<_;b+=3){let T=m[b+0],C=m[b+1],I=m[b+2];M[A++]=T,M[A++]=C,M[A++]=C,M[A++]=I,M[A++]=I,M[A++]=T}}else{x=g.version;for(let m=0,b=0;m<_;m+=3){let A=m+0,T=m+1,C=m+2;M[b++]=A,M[b++]=T,M[b++]=T,M[b++]=C,M[b++]=C,M[b++]=A}}y.version=x;let w=r.get(p);w&&t.remove(w),r.set(p,y)}function u(p){let S=r.get(p);if(S){let g=p.index;g!==null&&S.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let S=s[p].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function xM(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let S=0;for(let g=0;g<d;g++)S+=u[g];e.update(S,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _M(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Lt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function yM(i,t,e){let n=new WeakMap,s=new oe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let A=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),S===!0&&(v=3);let y=a.attributes.position.count*v,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*M*4*f),m=new Uo(w,y,M,f);m.type=un,m.needsUpdate=!0;let b=v*4;for(let T=0;T<f;T++){let C=g[T],I=x[T],P=_[T],N=y*M*4*T;for(let F=0;F<C.count;F++){let k=F*b;d===!0&&(s.fromBufferAttribute(C,F),w[N+k+0]=s.x,w[N+k+1]=s.y,w[N+k+2]=s.z,w[N+k+3]=0),p===!0&&(s.fromBufferAttribute(I,F),w[N+k+4]=s.x,w[N+k+5]=s.y,w[N+k+6]=s.z,w[N+k+7]=0),S===!0&&(s.fromBufferAttribute(P,F),w[N+k+8]=s.x,w[N+k+9]=s.y,w[N+k+10]=s.z,w[N+k+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:m,size:new vt(y,M)},n.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function vM(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var MM={[Nh]:"LINEAR_TONE_MAPPING",[Uh]:"REINHARD_TONE_MAPPING",[Fh]:"CINEON_TONE_MAPPING",[Bh]:"ACES_FILMIC_TONE_MAPPING",[zh]:"AGX_TONE_MAPPING",[kh]:"NEUTRAL_TONE_MAPPING",[Oh]:"CUSTOM_TONE_MAPPING"};function SM(i,t,e,n,s,r){let o=new qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new xe;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let f=new kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Qt(h,f),d=new Wi(-1,1,1,-1,0,1),p=null,S=null,g=!1,x,_=null,v=[],y=!1,M=performance.now();this.setSize=function(w,m){o.setSize(w,m),a!==null&&a.setSize(w,m),l!==null&&l.setSize(w,m);for(let b=0;b<v.length;b++){let A=v[b];A.setSize&&A.setSize(w,m)}},this.setEffects=function(w){v=w,y=v.length>0&&v[0].isRenderPass===!0;let m=o.width,b=o.height;v.length>0&&a===null&&(a=new qe(m,b,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new qe(m,b,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&v.some(T=>T.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new oi(m,b),r===!0&&(c.format=bi,c.type=Bs)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let T=0;T<v.length;T++){let C=v[T];C.setSize&&C.setSize(m,b),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,m){if(g||w.toneMapping===Si&&v.length===0)return!1;if(_=m,m!==null){let b=m.width,A=m.height;(o.width!==b||o.height!==A)&&this.setSize(b,A)}return y===!1&&w.setRenderTarget(o),x=w.toneMapping,w.toneMapping=Si,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=x,g=!0;let m=performance.now(),b=(m-M)/1e3;M=m;let A=o,T=a;for(let C=0;C<v.length;C++){let I=v[C];I.enabled!==!1&&(I.render(w,T,A,b),I.needsSwap!==!1&&(A=T,T=T===a?l:a))}if(p!==w.outputColorSpace||S!==w.toneMapping){p=w.outputColorSpace,S=w.toneMapping,f.defines={},Zt.getTransfer(p)===de&&(f.defines.SRGB_TRANSFER="");let C=MM[S];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(_),w.render(u,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Gm=new Mn,Hm=new oi(1,1),Wm=new Vo(1),Xm=new Uo,qm=new Nl,Ym=new ko,Mm=[],Sm=[],bm=new Float32Array(16),wm=new Float32Array(9),Tm=new Float32Array(4);function Hr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Mm[s];if(r===void 0&&(r=new Float32Array(s),Mm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yc(i,t){let e=Sm[t];e===void 0&&(e=new Int32Array(t),Sm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function TM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function AM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function EM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;Tm.set(n),i.uniformMatrix2fv(this.addr,!1,Tm),He(e,n)}}function RM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;wm.set(n),i.uniformMatrix3fv(this.addr,!1,wm),He(e,n)}}function CM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;bm.set(n),i.uniformMatrix4fv(this.addr,!1,bm),He(e,n)}}function PM(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function IM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function LM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function DM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function NM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function UM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function FM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function BM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function Zc(i){return i.version===0&&(i.compareFunction=Kh,i.needsUpdate=!0),i}function OM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zc(Hm):r=Gm,e.setTexture2D(t||r,s)}function zM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qm,s)}function kM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zc(Wm):r=Ym,e.setTextureCube(t||r,s)}function VM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xm,s)}function GM(i){switch(i){case 5126:return bM;case 35664:return wM;case 35665:return TM;case 35666:return AM;case 35674:return EM;case 35675:return RM;case 35676:return CM;case 5124:case 35670:return PM;case 35667:case 35671:return IM;case 35668:case 35672:return LM;case 35669:case 35673:return DM;case 5125:return NM;case 36294:return UM;case 36295:return FM;case 36296:return BM;case 35678:case 36198:case 36298:case 36306:case 35682:return OM;case 35679:case 36299:case 36307:return zM;case 35680:case 36300:case 36308:case 36293:return kM;case 36289:case 36303:case 36311:case 36292:return VM}}function HM(i,t){i.uniform1fv(this.addr,t)}function WM(i,t){let e=Hr(t,this.size,2);i.uniform2fv(this.addr,e)}function XM(i,t){let e=Hr(t,this.size,3);i.uniform3fv(this.addr,e)}function qM(i,t){let e=Hr(t,this.size,4);i.uniform4fv(this.addr,e)}function YM(i,t){let e=Hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ZM(i,t){let e=Hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function JM(i,t){let e=Hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $M(i,t){i.uniform1iv(this.addr,t)}function KM(i,t){i.uniform2iv(this.addr,t)}function jM(i,t){i.uniform3iv(this.addr,t)}function QM(i,t){i.uniform4iv(this.addr,t)}function tS(i,t){i.uniform1uiv(this.addr,t)}function eS(i,t){i.uniform2uiv(this.addr,t)}function nS(i,t){i.uniform3uiv(this.addr,t)}function iS(i,t){i.uniform4uiv(this.addr,t)}function sS(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Zc(Hm):o=Gm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function rS(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||qm,r[o])}function oS(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Zc(Wm):o=Ym;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function aS(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Xm,r[o])}function lS(i){switch(i){case 5126:return HM;case 35664:return WM;case 35665:return XM;case 35666:return qM;case 35674:return YM;case 35675:return ZM;case 35676:return JM;case 5124:case 35670:return $M;case 35667:case 35671:return KM;case 35668:case 35672:return jM;case 35669:case 35673:return QM;case 5125:return tS;case 36294:return eS;case 36295:return nS;case 36296:return iS;case 35678:case 36198:case 36298:case 36306:case 35682:return sS;case 35679:case 36299:case 36307:return rS;case 35680:case 36300:case 36308:case 36293:return oS;case 36289:case 36303:case 36311:case 36292:return aS}}var gf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=GM(e.type)}},xf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lS(e.type)}},_f=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},df=/(\w+)(\])?(\[|\.)?/g;function Am(i,t){i.seq.push(t),i.map[t.id]=t}function cS(i,t,e){let n=i.name,s=n.length;for(df.lastIndex=0;;){let r=df.exec(n),o=df.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Am(e,c===void 0?new gf(a,i,t):new xf(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new _f(a),Am(e,f)),e=f}}}var kr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);cS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Em(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var uS=37297,hS=0;function fS(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Rm=new Ot;function dS(i){Zt._getMatrix(Rm,Zt.workingColorSpace,i);let t=`mat3( ${Rm.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case Lo:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+fS(i.getShaderSource(t),a)}else return r}function pS(i,t){let e=dS(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mS={[Nh]:"Linear",[Uh]:"Reinhard",[Fh]:"Cineon",[Bh]:"ACESFilmic",[zh]:"AgX",[kh]:"Neutral",[Oh]:"Custom"};function gS(i,t){let e=mS[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gc=new D;function xS(){Zt.getLuminanceCoefficients(Gc);let i=Gc.x.toFixed(4),t=Gc.y.toFixed(4),e=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _S(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function yS(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vS(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ma(i){return i!==""}function Pm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Im(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var MS=/^[ \t]*#include +<([\w\d./]+)>/gm;function yf(i){return i.replace(MS,SS)}function SS(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yf(e)}var bS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lm(i){return i.replace(bS,wS)}function wS(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var TS={[Ds]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function AS(i){return TS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ES={[ls]:"ENVMAP_MODE_REFRACTION"};function RS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ES[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var CS={[nc]:"ENVMAP_BLENDING_MULTIPLY",[Zp]:"ENVMAP_BLENDING_MIX",[Jp]:"ENVMAP_BLENDING_ADD"};function PS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":CS[i.combine]||"ENVMAP_BLENDING_NONE"}function IS(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=AS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=RS(e),f=PS(e),u=_S(e),d=yS(r),p=s.createProgram(),S,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ma).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ma).join(`
`),g.length>0&&(g+=`
`)):(S=[Dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),g=[Dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?qt.tonemapping_pars_fragment:"",e.toneMapping!==Si?gS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,pS("linearToOutputTexel",e.outputColorSpace),xS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ma).join(`
`)),o=yf(o),o=Pm(o,e),o=Im(o,e),a=yf(a),a=Pm(a,e),a=Im(a,e),o=Lm(o),a=Lm(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",e.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+S+o,v=x+g+a,y=Em(s,s.VERTEX_SHADER,_),M=Em(s,s.FRAGMENT_SHADER,v);s.attachShader(p,y),s.attachShader(p,M),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(M)||"",N=C.trim(),F=I.trim(),k=P.trim(),z=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,M);else{let W=Cm(s,y,"vertex"),K=Cm(s,M,"fragment");Lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+W+`
`+K)}else N!==""?Dt("WebGLProgram: Program Info Log:",N):(F===""||k==="")&&(Y=!1);Y&&(T.diagnostics={runnable:z,programLog:N,vertexShader:{log:F,prefix:S},fragmentShader:{log:k,prefix:g}})}s.deleteShader(y),s.deleteShader(M),m=new kr(s,p),b=vS(s,p)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,uS)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hS++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}var LS=0,vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mf(t),e.set(t,n)),n}},Mf=class{constructor(t){this.id=LS++,this.code=t,this.usedTimes=0}};function DS(i){return i===cs||i===ca||i===ua}function NS(i,t,e,n,s,r){let o=new Mr,a=new vf,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,b,A,T,C,I){let P=T.fog,N=C.geometry,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,k=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=t.get(m.envMap||F,k),Y=u[m.type],W=n.precision;m.precision!==null&&(W=n.getMaxPrecision(m.precision),W!==m.precision&&Dt("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let K=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ot=K!==void 0?K.length:0,_t=0;N.morphAttributes.position!==void 0&&(_t=1),N.morphAttributes.normal!==void 0&&(_t=2),N.morphAttributes.color!==void 0&&(_t=3);let Vt,Z,it,St;if(Y){let xt=Sn[Y];Vt=xt.vertexShader,Z=xt.fragmentShader}else{Vt=m.vertexShader,Z=m.fragmentShader;let xt=a.getVertexShaderStage(m),Wt=a.getFragmentShaderStage(m);a.update(m,xt,Wt),it=xt.id,St=Wt.id}let Ct=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),zt=C.isInstancedMesh===!0,Ie=C.isBatchedMesh===!0,It=!!m.map,se=!!m.matcap,Ae=!!z,$t=Ae&&z.isPMREMTexture===!0,Je=!!m.aoMap,Le=!!m.lightMap,Gn=!!m.bumpMap&&m.wireframe===!1,Ee=!!m.normalMap,jn=!!m.displacementMap,$e=!!m.emissiveMap,Ln=!!m.metalnessMap,Hn=!!m.roughnessMap,Wn=m.anisotropy>0,O=m.clearcoat>0,Xn=m.diffuseRoughness>0,Re=m.dispersion>0,Ce=m.retroreflectivity>0,at=m.iridescence>0,ke=m.sheen>0,Nt=m.transmission>0,kt=Wn&&!!m.anisotropyMap,L=O&&!!m.clearcoatMap,E=O&&!!m.clearcoatNormalMap,V=O&&!!m.clearcoatRoughnessMap,Q=Xn&&!!m.diffuseRoughnessMap,j=at&&!!m.iridescenceMap,st=at&&!!m.iridescenceThicknessMap,lt=ke&&!!m.sheenColorMap,J=ke&&!!m.sheenRoughnessMap,$=!!m.specularMap,rt=!!m.specularColorMap,bt=!!m.specularIntensityMap,U=Nt&&!!m.transmissionMap,q=Nt&&!!m.thicknessMap,tt=!!m.gradientMap,nt=!!m.alphaMap,dt=m.alphaTest>0,gt=!!m.alphaHash,Ut=!!m.extensions,et=Si;m.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(et=i.toneMapping);let Ht=$t?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Et={shaderID:Y,shaderType:m.type,shaderName:m.name,vertexShader:Vt,fragmentShader:Z,defines:m.defines,customVertexShaderID:it,customFragmentShaderID:St,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:Ie,batchingColor:Ie&&C._colorsTexture!==null,instancing:zt,instancingColor:zt&&C.instanceColor!==null,instancingMorph:zt&&C.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:It,matcap:se,envMap:Ae,envMapMode:Ae&&z.mapping,envMapPMREM:$t,envMapMaxLod:$t?Ht.length-1:null,envMapSize:$t?Ht[0].width:null,aoMap:Je,lightMap:Le,bumpMap:Gn,normalMap:Ee,displacementMap:jn,emissiveMap:$e,normalMapObjectSpace:Ee&&m.normalMapType===jp,normalMapTangentSpace:Ee&&m.normalMapType===ha,packedNormalMap:Ee&&m.normalMapType===ha&&DS(m.normalMap.format),metalnessMap:Ln,roughnessMap:Hn,anisotropy:Wn,anisotropyMap:kt,clearcoat:O,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:Xn,diffuseRoughnessMap:Q,dispersion:Re,retroreflection:Ce,iridescence:at,iridescenceMap:j,iridescenceThicknessMap:st,sheen:ke,sheenColorMap:lt,sheenRoughnessMap:J,specularMap:$,specularColorMap:rt,specularIntensityMap:bt,transmission:Nt,transmissionMap:U,thicknessMap:q,gradientMap:tt,opaque:m.transparent===!1&&m.blending===Br&&m.alphaToCoverage===!1,alphaMap:nt,alphaTest:dt,alphaHash:gt,combine:m.combine,mapUv:It&&d(m.map.channel),aoMapUv:Je&&d(m.aoMap.channel),lightMapUv:Le&&d(m.lightMap.channel),bumpMapUv:Gn&&d(m.bumpMap.channel),normalMapUv:Ee&&d(m.normalMap.channel),displacementMapUv:jn&&d(m.displacementMap.channel),emissiveMapUv:$e&&d(m.emissiveMap.channel),metalnessMapUv:Ln&&d(m.metalnessMap.channel),roughnessMapUv:Hn&&d(m.roughnessMap.channel),anisotropyMapUv:kt&&d(m.anisotropyMap.channel),clearcoatMapUv:L&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:st&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(m.sheenRoughnessMap.channel),specularMapUv:$&&d(m.specularMap.channel),specularColorMapUv:rt&&d(m.specularColorMap.channel),specularIntensityMapUv:bt&&d(m.specularIntensityMap.channel),transmissionMapUv:U&&d(m.transmissionMap.channel),thicknessMapUv:q&&d(m.thicknessMap.channel),alphaMapUv:nt&&d(m.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ee||Wn),vertexNormals:!!N.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(It||nt),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||N.attributes.normal===void 0&&Ee===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:_t,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:It&&m.map.isVideoTexture===!0&&Zt.getTransfer(m.map.colorSpace)===de,decodeVideoTextureEmissive:$e&&m.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(m.emissiveMap.colorSpace)===de,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ue,flipSided:m.side===je,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ut&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&m.extensions.multiDraw===!0||Ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function S(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let A in m.defines)b.push(A),b.push(m.defines[A]);return m.isRawShaderMaterial===!1&&(g(b,m),x(b,m)),b.push(m.customProgramCacheKey),b.join()}function g(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function x(m,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function _(m){let b=u[m.type],A;if(b){let T=Sn[b];A=da.clone(T.uniforms)}else A=m.uniforms;return A}function v(m,b){let A=h.get(b);return A!==void 0?++A.usedTimes:(A=new IS(i,b,m,s),c.push(A),h.set(b,A)),A}function y(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function M(m){a.remove(m)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:S,getUniforms:_,acquireProgram:v,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:w}}function US(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function FS(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Nm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Um(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,S,g,x){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:S,renderOrder:u.renderOrder,z:g,group:x},i[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=o(u),_.groupOrder=S,_.renderOrder=u.renderOrder,_.z=g,_.group=x),t++,_}function l(u,d,p,S,g,x,_){_.reversedDepth===!0&&(g=-g);let v=a(u,d,p,S,g,x);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):e.push(v)}function c(u,d,p,S,g,x){let _=a(u,d,p,S,g,x);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||FS),n.length>1&&n.sort(d||Nm),s.length>1&&s.sort(d||Nm)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function BS(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Um,i.set(n,[o])):s>=r.length?(o=new Um,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function OS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Bt};break;case"SpotLight":e={position:new D,direction:new D,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function zS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var kS=0;function VS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function GS(i){let t=new OS,e=zS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Pt,o=new Pt;function a(c){let h=0,f=0,u=0,d=0,p=0,S=0,g=0,x=0,_=0,v=0,y=0,M=0,w=0,m=0,b=0,A=0;c.sort(VS);for(let C=0,I=c.length;C<I;C++){let P=c[C],N=P.color,F=P.intensity,k=P.distance,z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===cs?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*F,f+=N.g*F,u+=N.b*F;else if(P.isSunLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,K=e.get(P);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=z;let ot=W.getViewportCount();for(let _t=0;_t<ot;_t++)n.sunShadowMatrix[S+_t]=W.getMatrix(_t),n.sunShadowCascade[S+_t]=W._cascadeData[_t];S+=ot,p++}n.sun[d]=Y,d++}else if(P.isDirectionalLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,K=e.get(P);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=P.shadow.matrix,M++}n.directional[g]=Y,g++}else if(P.isSpotLight){let Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(N).multiplyScalar(F),Y.distance=k,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[_]=Y;let W=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,W.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=W.matrix,P.castShadow){let K=e.get(P);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=z,m++}_++}else if(P.isRectAreaLight){let Y=t.get(P);Y.color.copy(N).multiplyScalar(F),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[v]=Y,v++}else if(P.isPointLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let W=P.shadow,K=e.get(P);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,n.pointShadow[x]=K,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=P.shadow.matrix,w++}n.point[x]=Y,x++}else if(P.isHemisphereLight){let Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(F),Y.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[y]=Y,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==x||T.spotLength!==_||T.rectAreaLength!==v||T.hemiLength!==y||T.numSunShadows!==p||T.numDirectionalShadows!==M||T.numPointShadows!==w||T.numSpotShadows!==m||T.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=v,n.point.length=x,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+b-A,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=A,T.sunLength=d,T.directionalLength=g,T.pointLength=x,T.spotLength=_,T.rectAreaLength=v,T.hemiLength=y,T.numSunShadows=p,T.numDirectionalShadows=M,T.numPointShadows=w,T.numSpotShadows=m,T.numSpotMaps=b,n.version=kS++)}function l(c,h){let f=0,u=0,d=0,p=0,S=0,g=0,x=h.matrixWorldInverse;for(let _=0,v=c.length;_<v;_++){let y=c[_];if(y.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(x),f++}else if(y.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),u++}else if(y.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let M=n.rectArea[S];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),S++}else if(y.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),d++}else if(y.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function Fm(i){let t=new GS(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function HS(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Fm(i),t.set(s,[a])):r>=o.length?(a=new Fm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var WS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,XS=`uniform sampler2D shadow_pass;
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
}`,qS=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],YS=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Bm=new Pt,pa=new D,pf=new D;function ZS(i,t,e){let n=new Gi,s=new vt,r=new vt,o=new oe,a=new Vl,l=new Gl,c={},h=e.maxTextureSize,f={[li]:je,[je]:li,[Ue]:Ue},u=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:WS,fragmentShader:XS}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new xe;p.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Qt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let x=this.type;this.render=function(w,m,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Cp&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let A=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ns),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=x!==this.type;P&&m.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=w.length;N<F;N++){let k=w[N],z=k.shadow;if(z===void 0){Dt("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Y=z.getFrameExtents();s.multiply(Y),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||P===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Fr){if(k.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new qe(s.x,s.y,{format:cs,type:Bn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new oi(s.x,s.y,un),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=vi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ge,z.map.depthTexture.magFilter=ge}else k.isPointLight?(z.map=new ga(s.x),z.map.depthTexture=new Vo(s.x,Pn)):(z.map=new qe(s.x,s.y),z.map.depthTexture=new oi(s.x,s.y,Pn)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=vi,this.type===Ds?(z.map.depthTexture.compareFunction=W?$h:Jh,z.map.depthTexture.minFilter=vn,z.map.depthTexture.magFilter=vn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ge,z.map.depthTexture.magFilter=ge);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();k.isPointLight!==!0&&z.updateMatrices(k,b);let ot=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let _t=0;_t<K;_t++){let Vt=z.getCamera(_t);if(k.isPointLight){let Z=z.camera,it=z.matrix,St=k.distance||Z.far;St!==Z.far&&(Z.far=St,Z.updateProjectionMatrix()),pa.setFromMatrixPosition(k.matrixWorld),Z.position.copy(pa),pf.copy(Z.position),pf.add(qS[_t]),Z.up.copy(YS[_t]),Z.lookAt(pf),Z.updateMatrixWorld(),it.makeTranslation(-pa.x,-pa.y,-pa.z),Bm.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Bm,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(z.map),i.clear());let Z=z.getViewport(_t);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),I.viewport(o)}n=z.getFrustum(_t),y(m,b,Vt,k,ot,this.type)}z.isPointLightShadow!==!0&&this.type===Fr&&_(z,b),z.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(A,T,C)};function _(w,m){let b=t.update(S);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new qe(s.x,s.y,{format:cs,type:Bn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(m,null,b,u,S,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(m,null,b,d,S,null)}function v(w,m,b,A){let T=null,C=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)T=C;else if(T=b.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let I=T.uuid,P=m.uuid,N=c[I];N===void 0&&(N={},c[I]=N);let F=N[P];F===void 0&&(F=T.clone(),N[P]=F,m.addEventListener("dispose",M)),T=F}if(T.visible=m.visible,T.wireframe=m.wireframe,A===Fr?T.side=m.shadowSide!==null?m.shadowSide:m.side:T.side=m.shadowSide!==null?m.shadowSide:f[m.side],T.alphaMap=m.alphaMap,T.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,T.map=m.map,T.clipShadows=m.clipShadows,T.clippingPlanes=m.clippingPlanes,T.clipIntersection=m.clipIntersection,T.displacementMap=m.displacementMap,T.displacementScale=m.displacementScale,T.displacementBias=m.displacementBias,T.wireframeLinewidth=m.wireframeLinewidth,T.linewidth=m.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=i.properties.get(T);I.light=b}return T}function y(w,m,b,A,T,C){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Fr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let N=t.update(w),F=w.material;if(Array.isArray(F)){let k=N.groups;for(let z=0,Y=k.length;z<Y;z++){let W=k[z],K=F[W.materialIndex];if(K&&K.visible){let ot=v(w,K,A,C);w.onBeforeShadow(i,w,m,b,N,ot,W),i.renderBufferDirect(b,null,N,ot,w,W),w.onAfterShadow(i,w,m,b,N,ot,W)}}}else if(F.visible){let k=v(w,F,A,C);w.onBeforeShadow(i,w,m,b,N,k,null),i.renderBufferDirect(b,null,N,k,w,null),w.onAfterShadow(i,w,m,b,N,k,null)}}let P=w.children;for(let N=0,F=P.length;N<F;N++)y(P[N],m,b,A,T,C)}function M(w){w.target.removeEventListener("dispose",M);for(let b in c){let A=c[b],T=w.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function JS(i,t){function e(){let U=!1,q=new oe,tt=null,nt=new oe(0,0,0,0);return{setMask:function(dt){tt!==dt&&!U&&(i.colorMask(dt,dt,dt,dt),tt=dt)},setLocked:function(dt){U=dt},setClear:function(dt,gt,Ut,et,Ht){Ht===!0&&(dt*=et,gt*=et,Ut*=et),q.set(dt,gt,Ut,et),nt.equals(q)===!1&&(i.clearColor(dt,gt,Ut,et),nt.copy(q))},reset:function(){U=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let U=!1,q=!1,tt=null,nt=null,dt=null;return{setReversed:function(gt){if(q!==gt){let Ut=t.get("EXT_clip_control");gt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),q=gt;let et=dt;dt=null,this.setClear(et)}},getReversed:function(){return q},setTest:function(gt){gt?mt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(gt){tt!==gt&&!U&&(i.depthMask(gt),tt=gt)},setFunc:function(gt){if(q&&(gt=lm[gt]),nt!==gt){switch(gt){case bl:i.depthFunc(i.NEVER);break;case wl:i.depthFunc(i.ALWAYS);break;case Tl:i.depthFunc(i.LESS);break;case mr:i.depthFunc(i.LEQUAL);break;case Al:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case gr:i.depthFunc(i.GREATER);break;case Rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=gt}},setLocked:function(gt){U=gt},setClear:function(gt){dt!==gt&&(dt=gt,q&&(gt=1-gt),i.clearDepth(gt))},reset:function(){U=!1,tt=null,nt=null,dt=null,q=!1}}}function s(){let U=!1,q=null,tt=null,nt=null,dt=null,gt=null,Ut=null,et=null,Ht=null;return{setTest:function(Et){U||(Et?mt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Et){q!==Et&&!U&&(i.stencilMask(Et),q=Et)},setFunc:function(Et,xt,Wt){(tt!==Et||nt!==xt||dt!==Wt)&&(i.stencilFunc(Et,xt,Wt),tt=Et,nt=xt,dt=Wt)},setOp:function(Et,xt,Wt){(gt!==Et||Ut!==xt||et!==Wt)&&(i.stencilOp(Et,xt,Wt),gt=Et,Ut=xt,et=Wt)},setLocked:function(Et){U=Et},setClear:function(Et){Ht!==Et&&(i.clearStencil(Et),Ht=Et)},reset:function(){U=!1,q=null,tt=null,nt=null,dt=null,gt=null,Ut=null,et=null,Ht=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],S=null,g=!1,x=null,_=null,v=null,y=null,M=null,w=null,m=null,b=new Bt(0,0,0),A=0,T=!1,C=null,I=null,P=null,N=null,F=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=Y>=2);let K=null,ot={},_t=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),Z=new oe().fromArray(_t),it=new oe().fromArray(Vt);function St(U,q,tt,nt){let dt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(U,gt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<tt;Ut++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(q+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return gt}let Ct={};Ct[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(i.DEPTH_TEST),o.setFunc(mr),Ee(!1),jn(Rh),mt(i.CULL_FACE),Le(Ns);function mt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function zt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ie(U,q){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[U]===q?!1:(i.bindFramebuffer(U,q),u[U]=q,!0)}function It(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function se(U,q){let tt=p,nt=!1;if(U){tt=d.get(q),tt===void 0&&(tt=[],d.set(q,tt));let dt=U.textures;if(tt.length!==dt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Ut=dt.length;gt<Ut;gt++)tt[gt]=i.COLOR_ATTACHMENT0+gt;tt.length=dt.length,nt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,nt=!0);nt&&i.drawBuffers(tt)}function Ae(U){return S!==U?(i.useProgram(U),S=U,!0):!1}let $t={[Us]:i.FUNC_ADD,[Ip]:i.FUNC_SUBTRACT,[Lp]:i.FUNC_REVERSE_SUBTRACT};$t[Dp]=i.MIN,$t[Np]=i.MAX;let Je={[Up]:i.ZERO,[Fp]:i.ONE,[Bp]:i.SRC_COLOR,[Lh]:i.SRC_ALPHA,[Hp]:i.SRC_ALPHA_SATURATE,[Vp]:i.DST_COLOR,[zp]:i.DST_ALPHA,[Op]:i.ONE_MINUS_SRC_COLOR,[Dh]:i.ONE_MINUS_SRC_ALPHA,[Gp]:i.ONE_MINUS_DST_COLOR,[kp]:i.ONE_MINUS_DST_ALPHA,[Wp]:i.CONSTANT_COLOR,[Xp]:i.ONE_MINUS_CONSTANT_COLOR,[qp]:i.CONSTANT_ALPHA,[Yp]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(U,q,tt,nt,dt,gt,Ut,et,Ht,Et){if(U===Ns){g===!0&&(zt(i.BLEND),g=!1);return}if(g===!1&&(mt(i.BLEND),g=!0),U!==Pp){if(U!==x||Et!==T){if((_!==Us||M!==Us)&&(i.blendEquation(i.FUNC_ADD),_=Us,M=Us),Et)switch(U){case Br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ch:i.blendFunc(i.ONE,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Lt("WebGLState: Invalid blending: ",U);break}else switch(U){case Br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ch:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ph:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",U);break}v=null,y=null,w=null,m=null,b.set(0,0,0),A=0,x=U,T=Et}return}dt=dt||q,gt=gt||tt,Ut=Ut||nt,(q!==_||dt!==M)&&(i.blendEquationSeparate($t[q],$t[dt]),_=q,M=dt),(tt!==v||nt!==y||gt!==w||Ut!==m)&&(i.blendFuncSeparate(Je[tt],Je[nt],Je[gt],Je[Ut]),v=tt,y=nt,w=gt,m=Ut),(et.equals(b)===!1||Ht!==A)&&(i.blendColor(et.r,et.g,et.b,Ht),b.copy(et),A=Ht),x=U,T=!1}function Gn(U,q){U.side===Ue?zt(i.CULL_FACE):mt(i.CULL_FACE);let tt=U.side===je;q&&(tt=!tt),Ee(tt),U.blending===Br&&U.transparent===!1?Le(Ns):Le(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let nt=U.stencilWrite;a.setTest(nt),nt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ln(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(U){C!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),C=U)}function jn(U){U!==Ep?(mt(i.CULL_FACE),U!==I&&(U===Rh?i.cullFace(i.BACK):U===Rp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),I=U}function $e(U){U!==P&&(z&&i.lineWidth(U),P=U)}function Ln(U,q,tt){U?(mt(i.POLYGON_OFFSET_FILL),(N!==q||F!==tt)&&(N=q,F=tt,o.getReversed()&&(q=-q,tt=-tt),i.polygonOffset(q,tt))):zt(i.POLYGON_OFFSET_FILL)}function Hn(U){U?mt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function Wn(U){U===void 0&&(U=i.TEXTURE0+k-1),K!==U&&(i.activeTexture(U),K=U)}function O(U,q,tt){tt===void 0&&(K===null?tt=i.TEXTURE0+k-1:tt=K);let nt=ot[tt];nt===void 0&&(nt={type:void 0,texture:void 0},ot[tt]=nt),(nt.type!==U||nt.texture!==q)&&(K!==tt&&(i.activeTexture(tt),K=tt),i.bindTexture(U,q||Ct[U]),nt.type=U,nt.texture=q)}function Xn(){let U=ot[K];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function at(){try{i.texSubImage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function ke(){try{i.texSubImage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function L(){try{i.texStorage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function E(){try{i.texStorage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function V(){try{i.texImage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function Q(){try{i.texImage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function j(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function st(U,q){f[U]!==q&&(i.pixelStorei(U,q),f[U]=q)}function lt(U){Z.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function J(U){it.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),it.copy(U))}function $(U,q){let tt=c.get(q);tt===void 0&&(tt=new WeakMap,c.set(q,tt));let nt=tt.get(U);nt===void 0&&(nt=i.getUniformBlockIndex(q,U.name),i.uniformBlockBinding(q,nt,nt),tt.set(U,nt))}function rt(U,q,tt){let dt=c.get(q).get(U);l[dt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,tt),l[dt]=tt)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,ot={},u={},l={},d=new WeakMap,p=[],S=null,g=!1,x=null,_=null,v=null,y=null,M=null,w=null,m=null,b=new Bt(0,0,0),A=0,T=!1,C=null,I=null,P=null,N=null,F=null,Z.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:zt,bindFramebuffer:Ie,getBoundFramebuffer:It,drawBuffers:se,useProgram:Ae,setBlending:Le,setMaterial:Gn,setFlipSided:Ee,setCullFace:jn,setLineWidth:$e,setPolygonOffset:Ln,setScissorTest:Hn,activeTexture:Wn,bindTexture:O,unbindTexture:Xn,compressedTexImage2D:Re,compressedTexImage3D:Ce,texImage2D:V,texImage3D:Q,pixelStorei:st,getParameter:j,updateUBOMapping:$,uniformBlockBinding:rt,texStorage2D:L,texStorage3D:E,texSubImage2D:at,texSubImage3D:ke,compressedTexSubImage2D:Nt,compressedTexSubImage3D:kt,scissor:lt,viewport:J,reset:bt}}function $S(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,S=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,E){return g?new OffscreenCanvas(L,E):Do("canvas")}function _(L,E,V){let Q=1,j=kt(L);if((j.width>V||j.height>V)&&(Q=V/Math.max(j.width,j.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let st=Math.floor(Q*j.width),lt=Math.floor(Q*j.height);u===void 0&&(u=x(st,lt));let J=E?x(st,lt):u;return J.width=st,J.height=lt,J.getContext("2d").drawImage(L,0,0,st,lt),Dt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+st+"x"+lt+")."),J}else return"data"in L&&Dt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),L;return L}function v(L){return L.type===un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function y(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,E,V,Q,j,st=!1){if(L!==null){if(i[L]!==void 0)return i[L];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let lt;Q&&(lt=t.get("EXT_texture_norm16"),lt||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8),V===i.UNSIGNED_SHORT&&lt&&(J=lt.R16_EXT),V===i.SHORT&&lt&&(J=lt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),E===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8),V===i.UNSIGNED_SHORT&&lt&&(J=lt.RG16_EXT),V===i.SHORT&&lt&&(J=lt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),E===i.RGB&&(V===i.UNSIGNED_SHORT&&lt&&(J=lt.RGB16_EXT),V===i.SHORT&&lt&&(J=lt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),E===i.RGBA){let $=st?Lo:Zt.getTransfer(j);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=$===de?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&lt&&(J=lt.RGBA16_EXT),V===i.SHORT&&lt&&(J=lt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function m(L,E){let V;return L?E===null||E===Pn||E===Bs?V=i.DEPTH24_STENCIL8:E===un?V=i.DEPTH32F_STENCIL8:E===Or&&(V=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Pn||E===Bs?V=i.DEPTH_COMPONENT24:E===un?V=i.DEPTH_COMPONENT32F:E===Or&&(V=i.DEPTH_COMPONENT16),V}function b(L,E){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==ge&&L.minFilter!==vn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function A(L){let E=new WeakRef(L);n.get(L).__ref=E,p.add(E),S.register(L,E,E)}function T(L){let E=n.get(L).__ref;E!==void 0&&(p.delete(E),S.unregister(E))}function C(L){P(L.target)}function I(L){N(L.target)}function P(L){L.removeEventListener("dispose",C),T(L),k(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function N(L){L.removeEventListener("dispose",I),T(L),Y(L)}function F(){for(let L of p){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):P(E))}p.clear(),f.clear()}function k(L){let E=n.get(L);if(E.__webglInit===void 0)return;let V=L.source,Q=d.get(V);if(Q){let j=Q[E.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(L),Object.keys(Q).length===0&&d.delete(V)}n.remove(L)}function z(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let V=L.source,Q=d.get(V);delete Q[E.__cacheKey],o.memory.textures--}function Y(L){let E=n.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let V=L.depthTexture;if(V&&V.renderTarget===L&&P(V),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let st=0;st<E.__webglFramebuffer[j].length;st++)i.deleteFramebuffer(E.__webglFramebuffer[j][st]);else i.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)i.deleteFramebuffer(E.__webglFramebuffer[j]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Q=L.textures;for(let j=0,st=Q.length;j<st;j++){let lt=n.get(Q[j]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(Q[j])}n.remove(L)}let W=0;function K(){W=0}function ot(){return W}function _t(L){W=L}function Vt(){let L=W;return L>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,L}function Z(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function it(L,E){let V=n.get(L);if(L.isVideoTexture&&ke(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){let Q=L.image;if(Q===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(V,L,E);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function St(L,E){let V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){Le(V,L,E);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function Ct(L,E){let V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){Le(V,L,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function mt(L,E){let V=n.get(L);if(L.version>0&&V.__version!==L.version){Gn(V,L,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}let zt={[Cl]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Pl]:i.MIRRORED_REPEAT},Ie={[ge]:i.NEAREST,[ic]:i.NEAREST_MIPMAP_NEAREST,[Gh]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[$p]:i.LINEAR_MIPMAP_NEAREST,[Fs]:i.LINEAR_MIPMAP_LINEAR},It={[tm]:i.NEVER,[Kh]:i.ALWAYS,[em]:i.LESS,[Jh]:i.LEQUAL,[nm]:i.EQUAL,[$h]:i.GEQUAL,[im]:i.GREATER,[sm]:i.NOTEQUAL};function se(L,E){let V=E.magFilter,Q=E.minFilter;if(E.type===un&&E.format!==vi&&E.format!==bi&&t.has("OES_texture_float_linear")===!1&&((V!==ge||Q!==ge&&Q!==ic)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=ge,Q=Q!==ge&&Q!==vn&&E.mipmaps.length>0?ic:ge),i.texParameteri(L,i.TEXTURE_WRAP_S,zt[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,zt[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,zt[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Ie[V]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Ie[Q]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,It[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ge||E.minFilter!==Gh&&E.minFilter!==Fs||E.type===un&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ae(L,E){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",C),A(E));let Q=E.source,j=d.get(Q);j===void 0&&(j={},d.set(Q,j));let st=Z(E);if(st!==L.__cacheKey){j[st]===void 0&&(j[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),j[st].usedTimes++;let lt=j[L.__cacheKey];lt!==void 0&&(j[L.__cacheKey].usedTimes--,lt.usedTimes===0&&z(E)),L.__cacheKey=st,L.__webglTexture=j[st].texture}return V}function $t(L,E,V){return Math.floor(Math.floor(L/V)/E)}function Je(L,E,V,Q){let st=L.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,V,Q,E.data);else{st.sort((bt,U)=>bt.start-U.start);let lt=0;for(let bt=1;bt<st.length;bt++){let U=st[lt],q=st[bt],tt=U.start+U.count,nt=$t(q.start,E.width,4),dt=$t(U.start,E.width,4);q.start<=tt+1&&nt===dt&&$t(q.start+q.count-1,E.width,4)===nt?U.count=Math.max(U.count,q.start+q.count-U.start):(++lt,st[lt]=q)}st.length=lt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let bt=0,U=st.length;bt<U;bt++){let q=st[bt],tt=Math.floor(q.start/4),nt=Math.ceil(q.count/4),dt=tt%E.width,gt=Math.floor(tt/E.width),Ut=nt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(i.TEXTURE_2D,0,dt,gt,Ut,et,V,Q,E.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function Le(L,E,V){let Q=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=i.TEXTURE_3D);let j=Ae(L,E),st=E.source;e.bindTexture(Q,L.__webglTexture,i.TEXTURE0+V);let lt=n.get(st);if(st.version!==lt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let et=Zt.getPrimaries(Zt.workingColorSpace),Ht=E.colorSpace===qi?null:Zt.getPrimaries(E.colorSpace),Et=E.colorSpace===qi||et===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let $=_(E.image,!1,s.maxTextureSize);$=Nt(E,$);let rt=r.convert(E.format,E.colorSpace),bt=r.convert(E.type),U=w(E.internalFormat,rt,bt,E.normalized,E.colorSpace,E.isVideoTexture);se(Q,E);let q,tt=E.mipmaps,nt=E.isVideoTexture!==!0,dt=lt.__version===void 0||j===!0,gt=st.dataReady,Ut=b(E,$);if(E.isDepthTexture)U=m(E.format===bi,E.type),dt&&(nt?e.texStorage2D(i.TEXTURE_2D,1,U,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,U,$.width,$.height,0,rt,bt,null));else if(E.isDataTexture)if(tt.length>0){nt&&dt&&e.texStorage2D(i.TEXTURE_2D,Ut,U,tt[0].width,tt[0].height);for(let et=0,Ht=tt.length;et<Ht;et++)q=tt[et],nt?gt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,q.width,q.height,rt,bt,q.data):e.texImage2D(i.TEXTURE_2D,et,U,q.width,q.height,0,rt,bt,q.data);E.generateMipmaps=!1}else nt?(dt&&e.texStorage2D(i.TEXTURE_2D,Ut,U,$.width,$.height),gt&&Je(E,$,rt,bt)):e.texImage2D(i.TEXTURE_2D,0,U,$.width,$.height,0,rt,bt,$.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){nt&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,U,tt[0].width,tt[0].height,$.depth);for(let et=0,Ht=tt.length;et<Ht;et++)if(q=tt[et],E.format!==Un)if(rt!==null)if(nt){if(gt)if(E.layerUpdates.size>0){let Et=af(q.width,q.height,E.format,E.type);for(let xt of E.layerUpdates){let Wt=q.data.subarray(xt*Et/q.data.BYTES_PER_ELEMENT,(xt+1)*Et/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,xt,q.width,q.height,1,rt,Wt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,q.width,q.height,$.depth,rt,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,U,q.width,q.height,$.depth,0,q.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,q.width,q.height,$.depth,rt,bt,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,U,q.width,q.height,$.depth,0,rt,bt,q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{nt&&dt&&e.texStorage2D(i.TEXTURE_2D,Ut,U,tt[0].width,tt[0].height);for(let et=0,Ht=tt.length;et<Ht;et++)q=tt[et],E.format!==Un?rt!==null?nt?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,q.width,q.height,rt,q.data):e.compressedTexImage2D(i.TEXTURE_2D,et,U,q.width,q.height,0,q.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?gt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,q.width,q.height,rt,bt,q.data):e.texImage2D(i.TEXTURE_2D,et,U,q.width,q.height,0,rt,bt,q.data)}else if(E.isDataArrayTexture)if(nt){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,U,$.width,$.height,$.depth),gt)if(E.layerUpdates.size>0){let et=af($.width,$.height,E.format,E.type);for(let Ht of E.layerUpdates){let Et=$.data.subarray(Ht*et/$.data.BYTES_PER_ELEMENT,(Ht+1)*et/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,$.width,$.height,1,rt,bt,Et)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,rt,bt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,$.width,$.height,$.depth,0,rt,bt,$.data);else if(E.isData3DTexture)nt?(dt&&e.texStorage3D(i.TEXTURE_3D,Ut,U,$.width,$.height,$.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,rt,bt,$.data)):e.texImage3D(i.TEXTURE_3D,0,U,$.width,$.height,$.depth,0,rt,bt,$.data);else if(E.isFramebufferTexture){if(dt)if(nt)e.texStorage2D(i.TEXTURE_2D,Ut,U,$.width,$.height);else{let et=$.width,Ht=$.height;for(let Et=0;Et<Ut;Et++)e.texImage2D(i.TEXTURE_2D,Et,U,et,Ht,0,rt,bt,null),et>>=1,Ht>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==et){et.appendChild($),f.add(E),et.onpaint=Wt=>{let Be=Wt.changedElements;for(let Qn of f)Be.includes(Qn.image)&&(Qn.needsUpdate=!0)},et.requestPaint();return}let Ht;try{Ht=et.getElementImageDefaultSize($)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;et.requestPaint();return}let Et=Math.ceil(Ht.width),xt=Math.ceil(Ht.height);if(Et===0||xt===0)return;(dt||L.__width!==Et||L.__height!==xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Et,xt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Et,L.__height=xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Et,height:xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&dt){let et=kt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Ut,U,et.width,et.height)}for(let et=0,Ht=tt.length;et<Ht;et++)q=tt[et],nt?gt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,rt,bt,q):e.texImage2D(i.TEXTURE_2D,et,U,rt,bt,q);E.generateMipmaps=!1}else if(nt){if(dt){let et=kt($);e.texStorage2D(i.TEXTURE_2D,Ut,U,et.width,et.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,bt,$)}else e.texImage2D(i.TEXTURE_2D,0,U,rt,bt,$);v(E)&&E.mipmapsAutoUpdate===!0&&y(Q),lt.__version=st.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Gn(L,E,V){if(E.image.length!==6)return;let Q=Ae(L,E),j=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+V);let st=n.get(j);if(j.version!==st.__version||Q===!0){e.activeTexture(i.TEXTURE0+V);let lt=Zt.getPrimaries(Zt.workingColorSpace),J=E.colorSpace===qi?null:Zt.getPrimaries(E.colorSpace),$=E.colorSpace===qi||lt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let rt=E.isCompressedTexture||E.image[0].isCompressedTexture,bt=E.image[0]&&E.image[0].isDataTexture,U=[];for(let xt=0;xt<6;xt++)!rt&&!bt?U[xt]=_(E.image[xt],!0,s.maxCubemapSize):U[xt]=bt?E.image[xt].image:E.image[xt],U[xt]=Nt(E,U[xt]);let q=U[0],tt=r.convert(E.format,E.colorSpace),nt=r.convert(E.type),dt=w(E.internalFormat,tt,nt,E.normalized,E.colorSpace),gt=E.isVideoTexture!==!0,Ut=st.__version===void 0||Q===!0,et=j.dataReady,Ht=b(E,q);se(i.TEXTURE_CUBE_MAP,E);let Et;if(E.isDepthTexture){if(dt=m(E.format===bi,E.type),Ut)if(gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,q.width,q.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,dt,q.width,q.height,0,tt,nt,null)}else if(rt){gt&&Ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,dt,q.width,q.height);for(let xt=0;xt<6;xt++){Et=U[xt].mipmaps;for(let Wt=0;Wt<Et.length;Wt++){let Be=Et[Wt];E.format!==Un?tt!==null?gt?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt,0,0,Be.width,Be.height,tt,Be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt,dt,Be.width,Be.height,0,Be.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt,0,0,Be.width,Be.height,tt,nt,Be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt,dt,Be.width,Be.height,0,tt,nt,Be.data)}}}else{if(Et=E.mipmaps,gt&&Ut){Et.length>0&&Ht++;let xt=kt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,dt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(bt){gt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,U[xt].width,U[xt].height,tt,nt,U[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,dt,U[xt].width,U[xt].height,0,tt,nt,U[xt].data);for(let Wt=0;Wt<Et.length;Wt++){let Qn=Et[Wt].image[xt].image;gt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt+1,0,0,Qn.width,Qn.height,tt,nt,Qn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt+1,dt,Qn.width,Qn.height,0,tt,nt,Qn.data)}}else{gt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,tt,nt,U[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,dt,tt,nt,U[xt]);for(let Wt=0;Wt<Et.length;Wt++){let Be=Et[Wt];gt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt+1,0,0,tt,nt,Be.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt+1,dt,tt,nt,Be.image[xt])}}}v(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),st.__version=j.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Ee(L,E,V,Q,j,st){let lt=r.convert(V.format,V.colorSpace),J=r.convert(V.type),$=w(V.internalFormat,lt,J,V.normalized,V.colorSpace),rt=n.get(E),bt=n.get(V);if(bt.__renderTarget=E,!rt.__hasExternalTextures){let U=Math.max(1,E.width>>st),q=Math.max(1,E.height>>st);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,st,$,U,q,E.depth,0,lt,J,null):e.texImage2D(j,st,$,U,q,0,lt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),at(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,j,bt.__webglTexture,0,Ce(E)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,j,bt.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jn(L,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let Q=E.depthTexture,j=Q&&Q.isDepthTexture?Q.type:null,st=m(E.stencilBuffer,j),lt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(E),st,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(E),st,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,st,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,L)}else{let Q=E.textures;for(let j=0;j<Q.length;j++){let st=Q[j],lt=r.convert(st.format,st.colorSpace),J=r.convert(st.type),$=w(st.internalFormat,lt,J,st.normalized,st.colorSpace);at(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(E),$,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(E),$,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,$,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(L,E,V){let Q=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(E.depthTexture);j.__renderTarget=E;let st=Q?E.depthTexture.image[0]:E.depthTexture.image;(!j.__webglTexture||st.width!==E.width||st.height!==E.height)&&(st.width=E.width,st.height=E.height,E.depthTexture.needsUpdate=!0),Q?mt(E.depthTexture,0):it(E.depthTexture,0);let lt=j.__webglTexture,J=Ce(E),$=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,rt=E.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===vi)at(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,$,lt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,rt,$,lt,0);else if(E.depthTexture.format===bi)at(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,$,lt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,rt,$,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ln(L){let E=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let Q=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){let j=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",j)};Q.addEventListener("dispose",j),E.__depthDisposeCallback=j}E.__boundDepthTexture=Q}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let Q=0;Q<6;Q++)$e(E.__webglFramebuffer[Q],L,Q);else L.texture.mipmaps.length>0?$e(E.__webglFramebuffer[0],L,0):$e(E.__webglFramebuffer,L,0);else if(V){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=i.createRenderbuffer(),jn(E.__webglDepthbuffer[Q],L,!1);else{let j=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,st)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),jn(E.__webglDepthbuffer,L,!1);else{let j=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Hn(L,E,V){let Q=n.get(L);E!==void 0&&Ee(Q.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ln(L)}function Wn(L){let E=L.texture,V=n.get(L),Q=n.get(E);L.addEventListener("dispose",I),A(L);let j=L.textures,st=L.isWebGLCubeRenderTarget===!0,lt=j.length>1;if(lt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=E.version,o.memory.textures++),st){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let $=0;$<E.mipmaps.length;$++)V.__webglFramebuffer[J][$]=i.createFramebuffer()}else V.__webglFramebuffer[J]=i.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)V.__webglFramebuffer[J]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(lt)for(let J=0,$=j.length;J<$;J++){let rt=n.get(j[J]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&at(L)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let $=j[J];V.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let rt=r.convert($.format,$.colorSpace),bt=r.convert($.type),U=w($.internalFormat,rt,bt,$.normalized,$.colorSpace,L.isXRRenderTarget===!0),q=Ce(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,U,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,V.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),jn(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),se(i.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)Ee(V.__webglFramebuffer[J][$],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else Ee(V.__webglFramebuffer[J],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);v(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let J=0,$=j.length;J<$;J++){let rt=j[J],bt=n.get(rt),U=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,bt.__webglTexture),se(U,rt),Ee(V.__webglFramebuffer,L,rt,i.COLOR_ATTACHMENT0+J,U,0),v(rt)&&y(U)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(J=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,Q.__webglTexture),se(J,E),E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)Ee(V.__webglFramebuffer[$],L,E,i.COLOR_ATTACHMENT0,J,$);else Ee(V.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,J,0);v(E)?y(J):E.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Ln(L)}function O(L){let E=L.textures;for(let V=0,Q=E.length;V<Q;V++){let j=E[V];if(v(j)&&j.mipmapsAutoUpdate===!0){let st=M(L),lt=n.get(j).__webglTexture;e.bindTexture(st,lt),y(st),e.unbindTexture()}}}let Xn=[];function Re(L){if(L.samples>0){if(at(L)===!1){let E=L.textures,V=L.width,Q=L.height,j=i.COLOR_BUFFER_BIT,st=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(L),J=E.length>1;if(J)for(let rt=0;rt<E.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let rt=0;rt<E.length;rt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[rt]);let bt=n.get(E[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,V,Q,0,0,V,Q,j,i.NEAREST),l===!0&&(Xn.length=0,Xn.push(i.COLOR_ATTACHMENT0+rt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Xn.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let rt=0;rt<E.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,lt.__webglColorRenderbuffer[rt]);let bt=n.get(E[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ce(L){return Math.min(s.maxSamples,L.samples)}function at(L){let E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ke(L){let E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Nt(L,E){let V=L.colorSpace,Q=L.format,j=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Io&&V!==qi&&(Zt.getTransfer(V)===de?(Q!==Un||j!==Cn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",V)),E}function kt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=K,this.getTextureUnits=ot,this.setTextureUnits=_t,this.setTexture2D=it,this.setTexture2DArray=St,this.setTexture3D=Ct,this.setTextureCube=mt,this.rebindTextures=Hn,this.setupRenderTarget=Wn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Ln,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=at,this.dispose=F}function KS(i,t){function e(n,s=qi){let r,o=Zt.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hh)return i.BYTE;if(n===Wh)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===sc)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===Yh)return i.ALPHA;if(n===Zh)return i.RGB;if(n===Un)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===ac)return i.RED;if(n===sa)return i.RED_INTEGER;if(n===cs)return i.RG;if(n===lc)return i.RG_INTEGER;if(n===cc)return i.RGBA_INTEGER;if(n===ra||n===oa||n===aa||n===la)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===hc||n===fc||n===dc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pc||n===mc||n===gc||n===xc||n===_c||n===ca||n===yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pc||n===mc)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xc)return r.COMPRESSED_R11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vc||n===Mc||n===Sc||n===bc||n===wc||n===Tc||n===Ac||n===Ec||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ic)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nc||n===Uc||n===Fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nc)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===Oc||n===ua||n===zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QS=`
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

}`,Sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Go(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fn({vertexShader:jS,fragmentShader:QS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bf=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,S=typeof XRWebGLBinding<"u",g=new Sf,x={},_=e.getContextAttributes(),v=null,y=null,M=[],w=[],m=new vt,b=null,A=null,T=new yn;T.viewport=new oe;let C=new yn;C.viewport=new oe;let I=[T,C],P=new tc,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=M[Z];return it===void 0&&(it=new Sr,M[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=M[Z];return it===void 0&&(it=new Sr,M[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=M[Z];return it===void 0&&(it=new Sr,M[Z]=it),it.getHandSpace()};function k(Z){let it=w.indexOf(Z.inputSource);if(it===-1)return;let St=M[it];St!==void 0&&(St.update(Z.inputSource,Z.frame,c||o),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<M.length;Z++){let it=w[Z];it!==null&&(w[Z]=null,M[Z].disconnect(it))}N=null,F=null,g.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(v),d=null,u=null,f=null,s=null,y=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(m.width,m.height,!1),A!==null){let Z=A.camera;Z.fov=A.fov,Z.zoom=A.zoom,Z.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(m),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ct=null,mt=null;_.depth&&(mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?bi:vi,Ct=_.stencil?Bs:Pn);let zt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new qe(u.textureWidth,u.textureHeight,{format:Un,type:Cn,depthTexture:new oi(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new qe(d.framebufferWidth,d.framebufferHeight,{format:Un,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(Z){for(let it=0;it<Z.removed.length;it++){let St=Z.removed[it],Ct=w.indexOf(St);Ct>=0&&(w[Ct]=null,M[Ct].disconnect(St))}for(let it=0;it<Z.added.length;it++){let St=Z.added[it],Ct=w.indexOf(St);if(Ct===-1){for(let zt=0;zt<M.length;zt++)if(zt>=w.length){w.push(St),Ct=zt;break}else if(w[zt]===null){w[zt]=St,Ct=zt;break}if(Ct===-1)break}let mt=M[Ct];mt&&mt.connect(St)}}function W(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let it=Z.near,St=Z.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(St=g.depthFar)),P.near=C.near=T.near=it,P.far=C.far=T.far=St,(N!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,F=P.far),P.layers.mask=Z.layers.mask|6,T.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let Ct=Z.parent,mt=P.cameras;W(P,Ct);for(let zt=0;zt<mt.length;zt++)W(mt[zt],Ct);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&Z.isPerspectiveCamera&&(A={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,P,Ct)};function K(Z,it,St){St===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=yr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Z){return x[Z]};let ot=null;function _t(Z,it){if(h=it.getViewerPose(c||o),p=it,h!==null){let St=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ct=!1;St.length!==P.cameras.length&&(P.cameras.length=0,Ct=!0);for(let It=0;It<St.length;It++){let se=St[It],Ae=null;if(d!==null)Ae=d.getViewport(se);else{let Je=f.getViewSubImage(u,se);Ae=Je.viewport,It===0&&(t.setRenderTargetTextures(y,Je.colorTexture,Je.depthStencilTexture),t.setRenderTarget(y))}let $t=I[It];$t===void 0&&($t=new yn,$t.layers.enable(It),$t.viewport=new oe,I[It]=$t),$t.matrix.fromArray(se.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(se.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),It===0&&(P.matrix.copy($t.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ct===!0&&P.cameras.push($t)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();let It=f.getDepthInformation(St[0]);It&&It.isValid&&It.texture&&g.init(It,s.renderState)}if(mt&&mt.includes("camera-access")&&S){t.state.unbindTexture(),f=n.getBinding();for(let It=0;It<St.length;It++){let se=St[It].camera;if(se){let Ae=x[se];Ae||(Ae=new Go,x[se]=Ae);let $t=f.getCameraImage(se);Ae.sourceTexture=$t}}}}for(let St=0;St<M.length;St++){let Ct=w[St],mt=M[St];Ct!==null&&mt!==void 0&&mt.update(Ct,it,c||o)}ot&&ot(Z,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),p=null}let Vt=new Om;Vt.setAnimationLoop(_t),this.setAnimationLoop=function(Z){ot=Z},this.dispose=function(){}}},tb=new Pt,Zm=new Ot;Zm.set(-1,0,0,0,1,0,0,0,1);function eb(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,sf(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,_,v,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),u(g,x),x.isMeshPhysicalMaterial&&d(g,x,y)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),S(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,_,v):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===je&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===je&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=t.get(x),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(tb.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Zm),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,v){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=v*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===je&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function S(g,x){let _=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nb(i,t,e,n){let s={},r={};function o(_,v){let y=v.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,v){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",g));let M=v.program;n.updateUBOMapping(_,M);let w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let v=i.createBuffer(),y=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(_){let v=s[_.id],y=_.uniforms,M=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,m=y.length;w<m;w++){let b=y[w];if(Array.isArray(b))for(let A=0,T=b.length;A<T;A++)h(b[A],w,A,M);else h(b,w,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,v,y,M){if(u(_,v,y,M)===!0){let w=_.__offset,m=_.value;if(Array.isArray(m)){let b=0;for(let A=0;A<m.length;A++){let T=m[A],C=S(T,!0);f(T,_.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function f(_,v,y){typeof _=="number"||typeof _=="boolean"?v[y]=_:_.isMatrix3?(v[y]=_.elements[0],v[y+1]=_.elements[1],v[y+2]=_.elements[2],v[y+3]=0,v[y+4]=_.elements[3],v[y+5]=_.elements[4],v[y+6]=_.elements[5],v[y+7]=0,v[y+8]=_.elements[6],v[y+9]=_.elements[7],v[y+10]=_.elements[8],v[y+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-y),y):_.toArray(v,y)}function u(_,v,y,M){let w=_.value,m=v+"_"+y;if(Array.isArray(w)){M[m]===void 0&&(M[m]=[]);let b=M[m],A=!1;for(let T=0;T<w.length;T++)d(w[T],b,T)===!0&&(A=!0);return A}return d(w,M,m)}function d(_,v,y){if(v[y]===void 0)return typeof _=="number"||typeof _=="boolean"?v[y]=_:ArrayBuffer.isView(_)?v[y]=_.slice():v[y]=_.clone(),!0;{let M=v[y];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return v[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function p(_){let v=_.uniforms,y=0,M=16;for(let m=0,b=v.length;m<b;m++){let A=Array.isArray(v[m])?v[m]:[v[m]];for(let T=0,C=A.length;T<C;T++){let I=A[T],P=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(v[m])||Array.isArray(I.value),F=y;for(let z=0,Y=P.length;z<Y;z++){let W=P[z],K=S(W,N),ot=y%M,_t=ot%K.boundary,Vt=ot+_t;y+=_t,Vt!==0&&M-Vt<K.storage&&(y+=M-Vt),z===0&&(F=y),y+=K.storage}let k=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new k((y-F)/Float32Array.BYTES_PER_ELEMENT),I.__offset=F}}let w=y%M;return w>0&&(y+=M-w),_.__size=y,_.__cache={},this}function S(_,v){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let v=_.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:x}}var ib=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function sb(){return wi===null&&(wi=new es(ib,16,16,cs,Bn),wi.name="DFG_LUT",wi.minFilter=vn,wi.magFilter=vn,wi.wrapS=xi,wi.wrapT=xi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var qc=class{constructor(t={}){let{canvas:e=rm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Cn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let S=d,g=new Set([cc,lc,sa]),x=new Set([Cn,Pn,Or,Bs,rc,oc]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,w=null,m=[],b=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,I=null,P=null,N=null,F=null;this._outputColorSpace=_n;let k=0,z=0,Y=null,W=-1,K=null,ot=new oe,_t=new oe,Vt=null,Z=new Bt(0),it=0,St=e.width,Ct=e.height,mt=1,zt=null,Ie=null,It=new oe(0,0,St,Ct),se=new oe(0,0,St,Ct),Ae=!1,$t=new Gi,Je=new Oo,Le=!1,Gn=!1,Ee=new Pt,jn=new D,$e=new oe,Ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Hn=!1;function Wn(){return Y===null?mt:1}let O=n;function Xn(R,B){return e.getContext(R,B)}let Re,Ce,at,ke,Nt,kt,L,E,V,Q,j,st,lt,J,$,rt,bt,U,q,tt,nt,dt,gt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",xt,!1),O===null){let B="webgl2";if(O=Xn(B,R),O===null)throw Xn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(R){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Lt("WebGLRenderer: "+R.message),R}function Ut(){Re=new mM(O),Re.init(),nt=new KS(O,Re),Ce=new sM(O,Re,t,nt),at=new JS(O,Re),Ce.reversedDepthBuffer&&u&&at.buffers.depth.setReversed(!0),P=O.createFramebuffer(),N=O.createFramebuffer(),F=O.createFramebuffer(),ke=new _M(O),Nt=new US,kt=new $S(O,Re,at,Nt,Ce,nt,ke),L=new pM(T),E=new x_(O),dt=new nM(O,E),V=new gM(O,E,ke,dt),Q=new vM(O,V,E,dt,ke),U=new yM(O,Ce,kt),$=new rM(Nt),j=new NS(T,L,Re,Ce,dt,$),st=new eb(T,Nt),lt=new BS,J=new HS(Re),bt=new eM(T,L,at,Q,p,l),rt=new ZS(T,Q,Ce),gt=new nb(O,ke,Ce,at),q=new iM(O,Re,ke),tt=new xM(O,Re,ke),ke.programs=j.programs,T.capabilities=Ce,T.extensions=Re,T.properties=Nt,T.renderLists=lt,T.shadowMap=rt,T.state=at,T.info=ke}S!==Cn&&(A=new SM(S,e.width,e.height,a,s,r));let et=new bf(T,O);this.xr=et,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=Re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(R){R===void 0||R===mt||(mt=R,this.setSize(St,Ct,!1))},this.getSize=function(R){return R.set(St,Ct)},this.setSize=function(R,B,X=!0){if(et.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=R,Ct=B,e.width=Math.floor(R*mt),e.height=Math.floor(B*mt),X===!0&&(e.style.width=R+"px",e.style.height=B+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(St*mt,Ct*mt).floor()},this.setDrawingBufferSize=function(R,B,X){St=R,Ct=B,mt=X,e.width=Math.floor(R*X),e.height=Math.floor(B*X),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(S===Cn){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ot)},this.getViewport=function(R){return R.copy(It)},this.setViewport=function(R,B,X,G){R.isVector4?It.set(R.x,R.y,R.z,R.w):It.set(R,B,X,G),at.viewport(ot.copy(It).multiplyScalar(Wn()).round())},this.getScissor=function(R){return R.copy(se)},this.setScissor=function(R,B,X,G){R.isVector4?se.set(R.x,R.y,R.z,R.w):se.set(R,B,X,G),at.scissor(_t.copy(se).multiplyScalar(Wn()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(R){at.setScissorTest(Ae=R)},this.setOpaqueSort=function(R){zt=R},this.setTransparentSort=function(R){Ie=R},this.getClearColor=function(R){return R.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,X=!0){let G=0;if(R){let H=!1;if(Y!==null){let ct=Y.texture.format;H=g.has(ct)}if(H){let ct=Y.texture.type,wt=x.has(ct),ut=bt.getClearColor(),yt=bt.getClearAlpha(),Rt=ut.r,Ft=ut.g,Kt=ut.b;wt?(_[0]=Rt,_[1]=Ft,_[2]=Kt,_[3]=yt,O.clearBufferuiv(O.COLOR,0,_)):(v[0]=Rt,v[1]=Ft,v[2]=Kt,v[3]=yt,O.clearBufferiv(O.COLOR,0,v))}else G|=O.COLOR_BUFFER_BIT}B&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),A!==null&&A.dispose(),bt.dispose(),lt.dispose(),J.dispose(),kt.dispose(),Nt.dispose(),L.dispose(),Q.dispose(),V.dispose(),dt.dispose(),gt.dispose(),j.dispose(),et.dispose(),et.removeEventListener("sessionstart",yd),et.removeEventListener("sessionend",vd),vs.stop()};function Ht(R){R.preventDefault(),No("WebGLRenderer: Context Lost."),C=!0}function Et(){No("WebGLRenderer: Context Restored."),C=!1;let R=ke.autoReset,B=rt.enabled,X=rt.autoUpdate,G=rt.needsUpdate,H=rt.type;Ut(),ke.autoReset=R,rt.enabled=B,rt.autoUpdate=X,rt.needsUpdate=G,rt.type=H}function xt(R){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Wt(R){let B=R.target;B.removeEventListener("dispose",Wt),Be(B)}function Be(R){Qn(R),Nt.remove(R)}function Qn(R){let B=Nt.get(R).programs;B!==void 0&&(B.forEach(function(X){j.releaseProgram(X)}),(R.isShaderMaterial||R.isNodeMaterial)&&j.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,X,G,H,ct){B===null&&(B=Ln);let wt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ut=O0(R,B,X,G,H);at.setMaterial(G,wt);let yt=X.index,Rt=1;if(G.wireframe===!0){if(yt=V.getWireframeAttribute(X),yt===void 0)return;Rt=2}let Ft=X.drawRange,Kt=X.attributes.position,At=Ft.start*Rt,Yt=(Ft.start+Ft.count)*Rt;ct!==null&&(At=Math.max(At,ct.start*Rt),Yt=Math.min(Yt,(ct.start+ct.count)*Rt)),yt!==null?(At=Math.max(At,0),Yt=Math.min(Yt,yt.count)):Kt!=null&&(At=Math.max(At,0),Yt=Math.min(Yt,Kt.count));let De=Yt-At;if(De<0||De===1/0)return;dt.setup(H,G,ut,X,yt);let Me,ye=q;if(yt!==null&&(Me=E.get(yt),ye=tt,ye.setIndex(Me)),H.isMesh)G.wireframe===!0?(at.setLineWidth(G.wireframeLinewidth*Wn()),ye.setMode(O.LINES)):ye.setMode(O.TRIANGLES);else if(H.isLine){let rn=G.linewidth;rn===void 0&&(rn=1),at.setLineWidth(rn*Wn()),H.isLineSegments?ye.setMode(O.LINES):H.isLineLoop?ye.setMode(O.LINE_LOOP):ye.setMode(O.LINE_STRIP)}else H.isPoints?ye.setMode(O.POINTS):H.isSprite&&ye.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))ye.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let rn=H._multiDrawStarts,Tt=H._multiDrawCounts,gn=H._multiDrawCount,ue=yt?E.get(yt).bytesPerElement:1,Ms=Nt.get(G).currentProgram.getUniforms();for(let on=0;on<gn;on++)Ms.setValue(O,"_gl_DrawID",on),ye.render(rn[on]/ue,Tt[on])}else if(H.isInstancedMesh)ye.renderInstances(At,De,H.count);else if(X.isInstancedBufferGeometry){let rn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Tt=Math.min(X.instanceCount,rn);ye.renderInstances(At,De,Tt)}else ye.render(At,De)};function _d(R,B,X,G){I!==null&&R.isNodeMaterial&&I.setObject(G,R),Le===!0&&$.setState(R,X,!1),R.transparent===!0&&R.side===Ue&&R.forceSinglePass===!1?(R.side=je,R.needsUpdate=!0,mo(R,B,G),R.side=li,R.needsUpdate=!0,mo(R,B,G),R.side=Ue):mo(R,B,G)}this.compile=function(R,B,X=null){X===null&&(X=R),I!==null&&I.renderStart(R,B,X),w=J.get(X),w.init(B),b.push(w),X.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),R!==X&&R.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),Gn=this.localClippingEnabled,Le=$.init(this.clippingPlanes,Gn),Le===!0&&$.setGlobalState(this.clippingPlanes,B),I!==null&&rt.render(w.state.shadowsArray,X,B);let G=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ct=H.material;if(ct)if(Array.isArray(ct))for(let wt=0;wt<ct.length;wt++){let ut=ct[wt];_d(ut,X,B,H),G.add(ut)}else _d(ct,X,B,H),G.add(ct)}),w=b.pop(),I!==null&&I.renderEnd(),G},this.compileAsync=function(R,B,X=null){let G=this.compile(R,B,X);return new Promise(H=>{function ct(){if(G.forEach(function(wt){let yt=Nt.get(wt).currentProgram;(yt===void 0||yt.isReady())&&G.delete(wt)}),G.size===0){H(R);return}setTimeout(ct,10)}Re.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Ou=null;function F0(R){Ou&&Ou(R)}function yd(){vs.stop()}function vd(){vs.start()}let vs=new Om;vs.setAnimationLoop(F0),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(R){Ou=R,et.setAnimationLoop(R),R===null?vs.stop():vs.start()},et.addEventListener("sessionstart",yd),et.addEventListener("sessionend",vd),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(R,B);let X=et.enabled===!0&&et.isPresenting===!0,G=A!==null&&(Y===null||X)&&A.begin(T,Y);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(B),B=et.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,B,Y),w=J.get(R,b.length),w.init(B),w.state.textureUnits=kt.getTextureUnits(),b.push(w),Ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Je.setFromArrayCamera(B):$t.setFromProjectionMatrix(Ee,Yn,B.reversedDepth),Gn=this.localClippingEnabled,Le=$.init(this.clippingPlanes,Gn),M=lt.get(R,m.length),M.init(),m.push(M),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let wt=T.xr.getDepthSensingMesh();wt!==null&&zu(wt,B,-1/0,T.sortObjects)}zu(R,B,0,T.sortObjects),M.finish(),I!==null&&I.updateLights(w.state.lightsArray),T.sortObjects===!0&&M.sort(zt,Ie),Hn=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Hn&&bt.addToRenderList(M,R),this.info.autoReset===!0&&this.info.reset(),Le===!0&&$.beginShadows();let H=w.state.shadowsArray;if(rt.render(H,R,B),Le===!0&&$.endShadows(),(G&&A.hasRenderPass())===!1){let wt=M.opaque,ut=M.transmissive;if(w.setupLights(),B.isArrayCamera){let yt=B.cameras;if(ut.length>0)for(let Rt=0,Ft=yt.length;Rt<Ft;Rt++){let Kt=yt[Rt];Sd(wt,ut,R,Kt)}Hn&&bt.render(R);for(let Rt=0,Ft=yt.length;Rt<Ft;Rt++){let Kt=yt[Rt];Md(M,R,Kt,Kt.viewport)}}else ut.length>0&&Sd(wt,ut,R,B),Hn&&bt.render(R),Md(M,R,B)}Y!==null&&z===0&&(kt.updateMultisampleRenderTarget(Y),kt.updateRenderTargetMipmap(Y)),G&&A.end(T),R.isScene===!0&&R.onAfterRender(T,R,B),dt.resetDefaultState(),W=-1,K=null,b.pop(),b.length>0?(w=b[b.length-1],kt.setTextureUnits(w.state.textureUnits),Le===!0&&$.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?M=m[m.length-1]:M=null,I!==null&&I.renderEnd()};function zu(R,B,X,G){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let wt=B.isArrayCamera?Je:$t;if(!R.frustumCulled||R.intersectsFrustum(wt)){G&&$e.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ee);let ut=Q.update(R),yt=R.material;yt.visible&&M.push(R,ut,yt,X,$e.z,null,B)}}else if(R.isMesh||R.isLine||R.isPoints){let wt=B.isArrayCamera?Je:$t;if(!R.frustumCulled||R.intersectsFrustum(wt)){let ut=Q.update(R),yt=R.material;if(G&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),$e.copy(R.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),$e.copy(ut.boundingSphere.center)),$e.applyMatrix4(R.matrixWorld).applyMatrix4(Ee)),Array.isArray(yt)){let Rt=ut.groups;for(let Ft=0,Kt=Rt.length;Ft<Kt;Ft++){let At=Rt[Ft],Yt=yt[At.materialIndex];Yt&&Yt.visible&&M.push(R,ut,Yt,X,$e.z,At,B)}}else yt.visible&&M.push(R,ut,yt,X,$e.z,null,B)}}}let ct=R.children;for(let wt=0,ut=ct.length;wt<ut;wt++)zu(ct[wt],B,X,G)}function Md(R,B,X,G){let{opaque:H,transmissive:ct,transparent:wt}=R;w.setupLightsView(X),Le===!0&&$.setGlobalState(T.clippingPlanes,X),G&&at.viewport(ot.copy(G)),H.length>0&&Ua(H,B,X),ct.length>0&&Ua(ct,B,X),wt.length>0&&Ua(wt,B,X),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Sd(R,B,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let At=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new qe(1,1,{generateMipmaps:!0,type:At?Bn:Cn,minFilter:Fs,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let ct=w.state.transmissionRenderTarget[G.id],wt=G.viewport||ot;ct.setSize(wt.z*T.transmissionResolutionScale,wt.w*T.transmissionResolutionScale);let ut=T.getRenderTarget(),yt=T.getActiveCubeFace(),Rt=T.getActiveMipmapLevel();T.setRenderTarget(ct),T.getClearColor(Z),it=T.getClearAlpha(),it<1&&T.setClearColor(16777215,.5),T.clear(),Hn&&bt.render(X);let Ft=T.toneMapping;T.toneMapping=Si;let Kt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),Le===!0&&$.setGlobalState(T.clippingPlanes,G),Ua(R,X,G),kt.updateMultisampleRenderTarget(ct),kt.updateRenderTargetMipmap(ct),Re.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Yt=0,De=B.length;Yt<De;Yt++){let Me=B[Yt],{object:ye,geometry:rn,material:Tt,group:gn}=Me;if(Tt.side===Ue&&ye.layers.test(G.layers)){let ue=Tt.side;Tt.side=je,Tt.needsUpdate=!0,bd(ye,X,G,rn,Tt,gn),Tt.side=ue,Tt.needsUpdate=!0,At=!0}}At===!0&&(kt.updateMultisampleRenderTarget(ct),kt.updateRenderTargetMipmap(ct))}T.setRenderTarget(ut,yt,Rt),T.setClearColor(Z,it),Kt!==void 0&&(G.viewport=Kt),T.toneMapping=Ft}function Ua(R,B,X){let G=B.isScene===!0?B.overrideMaterial:null;for(let H=0,ct=R.length;H<ct;H++){let wt=R[H],{object:ut,geometry:yt,group:Rt}=wt,Ft=wt.material;Ft.allowOverride===!0&&G!==null&&(Ft=G),ut.layers.test(X.layers)&&bd(ut,B,X,yt,Ft,Rt)}}function bd(R,B,X,G,H,ct){I!==null&&H.isNodeMaterial&&I.setObject(R,H),R.onBeforeRender(T,B,X,G,H,ct),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(T,B,X,G,R,ct),H.transparent===!0&&H.side===Ue&&H.forceSinglePass===!1?(H.side=je,H.needsUpdate=!0,T.renderBufferDirect(X,B,G,H,R,ct),H.side=li,H.needsUpdate=!0,T.renderBufferDirect(X,B,G,H,R,ct),H.side=Ue):T.renderBufferDirect(X,B,G,H,R,ct),R.onAfterRender(T,B,X,G,H,ct)}function wd(R){let B=0;for(let X of R)X.texture!==null&&B++;return B}function mo(R,B,X){B.isScene!==!0&&(B=Ln);let G=Nt.get(R),H=w.state.lights,ct=w.state.shadowsArray,wt=H.state.version,ut=j.getParameters(R,H.state,ct,B,X,w.state.lightProbeGridArray),yt=j.getProgramCacheKey(ut),Rt=G.programs;G.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,G.fog=B.fog;let Ft=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;G.envMap=L.get(R.envMap||G.environment,Ft),G.envMapRotation=G.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Rt===void 0&&(R.addEventListener("dispose",Wt),Rt=new Map,G.programs=Rt,G.programVariants=new Map);let Kt=Rt.get(yt);if(Kt!==void 0){if(G.currentProgram===Kt&&G.lightsStateVersion===wt)return Ad(R,ut),Kt}else ut.uniforms=j.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,X,ut),R.onBeforeCompile(ut,T),Kt=j.acquireProgram(ut,yt),Rt.set(yt,Kt),G.uniforms=ut.uniforms;let At=G.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(At.clippingPlanes=$.uniform),Ad(R,ut),G.needsLights=k0(R),G.lightsStateVersion=wt,G.needsLights&&(At.ambientLightColor.value=H.state.ambient,At.sunLights.value=H.state.sun,At.sunLightShadows.value=H.state.sunShadow,At.directionalLights.value=H.state.directional,At.directionalLightShadows.value=H.state.directionalShadow,At.spotLights.value=H.state.spot,At.spotLightShadows.value=H.state.spotShadow,At.rectAreaLights.value=H.state.rectArea,At.ltc_1.value=H.state.rectAreaLTC1,At.ltc_2.value=H.state.rectAreaLTC2,At.pointLights.value=H.state.point,At.pointLightShadows.value=H.state.pointShadow,At.hemisphereLights.value=H.state.hemi,At.sunShadowMatrix.value=H.state.sunShadowMatrix,At.sunShadowCascade.value=H.state.sunShadowCascade,At.directionalShadowMatrix.value=H.state.directionalShadowMatrix,At.spotLightMatrix.value=H.state.spotLightMatrix,At.spotLightMap.value=H.state.spotLightMap,At.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=wd(w.state.lightProbeGridArray),G.currentProgram=Kt,G.uniformsList=null,Kt}function B0(R,B,X,G,H){let ct=Nt.get(R),wt=ct.currentProgram.id+","+G+","+H,ut=ct.programVariants.get(wt);return ut===void 0?(ut=mo(R,B,X),ct.programVariants.set(wt,ut)):(ct.currentProgram=ut,ct.uniformsList=null,ct.outputColorSpace=G,ct.toneMapping=H),ut}function Td(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=kr.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Ad(R,B){let X=Nt.get(R);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function O0(R,B,X,G,H){B.isScene!==!0&&(B=Ln),kt.resetTextureUnits();let ct=B.fog,wt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?B.environment:null,ut=Y===null?T.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Zt.workingColorSpace,yt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Rt=L.get(G.envMap||wt,yt),Ft=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Kt=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),At=!!X.morphAttributes.position,Yt=!!X.morphAttributes.normal,De=!!X.morphAttributes.color,Me=Si;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Me=T.toneMapping);let ye=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,rn=ye!==void 0?ye.length:0,Tt=Nt.get(G),gn=w.state.lights;if(Le===!0&&(Gn===!0||R!==K)){let Se=R===K&&G.id===W;$.setState(G,R,Se)}let ue=!1,Ms=!1;G.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==gn.state.version||H.isBatchedMesh&&Tt.batching===!1||!H.isBatchedMesh&&Tt.batching===!0||H.isBatchedMesh&&Tt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Tt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Tt.instancing===!1||!H.isInstancedMesh&&Tt.instancing===!0||H.isSkinnedMesh&&Tt.skinning===!1||!H.isSkinnedMesh&&Tt.skinning===!0||H.isInstancedMesh&&Tt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Tt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Tt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Tt.instancingMorph===!1&&H.morphTexture!==null||Tt.envMap!==Rt||G.fog===!0&&Tt.fog!==ct||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==$.numPlanes||Tt.numIntersection!==$.numIntersection)||Tt.vertexAlphas!==Ft||Tt.vertexTangents!==Kt||Tt.morphTargets!==At||Tt.morphNormals!==Yt||Tt.morphColors!==De||Tt.morphTargetsCount!==rn||Tt.numLightProbeGrids!==wd(w.state.lightProbeGridArray)?ue=!0:(Tt.outputColorSpace!==ut||Tt.toneMapping!==Me)&&(Ms=!0):(ue=!0,Tt.__version=G.version);let on=Tt.currentProgram;(ue===!0||Ms===!0)&&(on=Ms===!0?B0(G,B,H,ut,Me):mo(G,B,H),I&&G.isNodeMaterial&&I.onUpdateProgram(G,on,Tt));let Fa=!1,$i=!1,Ss=!1,re=on.getUniforms(),We=Tt.uniforms;if(at.useProgram(on.program)&&(Fa=!0,$i=!0,Ss=!0),G.id!==W&&(W=G.id,$i=!0),Fa||K!==R){at.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),re.setValue(O,"projectionMatrix",R.projectionMatrix),re.setValue(O,"viewMatrix",R.matrixWorldInverse);let Ve=re.map.cameraPosition;Ve!==void 0&&Ve.setValue(O,jn.setFromMatrixPosition(R.matrixWorld)),Ce.logarithmicDepthBuffer&&re.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&re.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,$i=!0,Ss=!0)}if(Tt.needsLights&&(gn.state.sunShadowMap.length>0&&re.setValue(O,"sunShadowMap",gn.state.sunShadowMap,kt),gn.state.directionalShadowMap.length>0&&re.setValue(O,"directionalShadowMap",gn.state.directionalShadowMap,kt),gn.state.spotShadowMap.length>0&&re.setValue(O,"spotShadowMap",gn.state.spotShadowMap,kt),gn.state.pointShadowMap.length>0&&re.setValue(O,"pointShadowMap",gn.state.pointShadowMap,kt)),H.isSkinnedMesh){re.setOptional(O,H,"bindMatrix"),re.setOptional(O,H,"bindMatrixInverse");let Se=H.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),re.setValue(O,"boneTexture",Se.boneTexture,kt))}H.isBatchedMesh&&(re.setOptional(O,H,"batchingTexture"),re.setValue(O,"batchingTexture",H._matricesTexture,kt),re.setOptional(O,H,"batchingIdTexture"),re.setValue(O,"batchingIdTexture",H._indirectTexture,kt),re.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&re.setValue(O,"batchingColorTexture",H._colorsTexture,kt));let ti=X.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&U.update(H,X,on),($i||Tt.receiveShadow!==H.receiveShadow)&&(Tt.receiveShadow=H.receiveShadow,re.setValue(O,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&B.environment!==null&&(We.envMapIntensity.value=B.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=sb()),$i){if(re.setValue(O,"toneMappingExposure",T.toneMappingExposure),Tt.needsLights&&z0(We,Ss),ct&&G.fog===!0&&st.refreshFogUniforms(We,ct),st.refreshMaterialUniforms(We,G,mt,Ct,w.state.transmissionRenderTarget[R.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let Se=y,Ve=0;for(let fi of w.state.lightProbeGridArray)fi.texture!==null&&(Se.textures[Ve]=fi.texture,Se.min[Ve]=fi.boundingBox.min,Se.max[Ve]=fi.boundingBox.max,Se.resolution[Ve]=fi.resolution,Se.intensity[Ve]=fi.intensity,Ve++);for(let fi in Se)Se[fi].length=Ve;We.probesSH.value=Se.textures,We.probesMin.value=Se.min,We.probesMax.value=Se.max,We.probesResolution.value=Se.resolution,We.probesIntensity.value=Se.intensity}kr.upload(O,Td(Tt),We,kt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(kr.upload(O,Td(Tt),We,kt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&re.setValue(O,"center",H.center),re.setValue(O,"modelViewMatrix",H.modelViewMatrix),re.setValue(O,"normalMatrix",H.normalMatrix),re.setValue(O,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let Se=G.uniformsGroups;for(let Ve=0,fi=Se.length;Ve<fi;Ve++){let Rd=Se[Ve];gt.update(Rd,on),gt.bind(Rd,on)}}return on}function z0(R,B){R.ambientLightColor.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function k0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(R,B,X){let G=Nt.get(R);G.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Nt.get(R.texture).__webglTexture=B,Nt.get(R.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let X=Nt.get(R);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,X=0){Y=R,k=B,z=X;let G=null,H=!1,ct=!1;if(R){let ut=Nt.get(R);if(ut.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(O.FRAMEBUFFER,ut.__webglFramebuffer),ot.copy(R.viewport),_t.copy(R.scissor),Vt=R.scissorTest,at.viewport(ot),at.scissor(_t),at.setScissorTest(Vt),W=-1;return}else if(ut.__webglFramebuffer===void 0)kt.setupRenderTarget(R);else if(ut.__hasExternalTextures)kt.rebindTextures(R,Nt.get(R.texture).__webglTexture,Nt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ft=R.depthTexture;if(ut.__boundDepthTexture!==Ft){if(Ft!==null&&Nt.has(Ft)&&(R.width!==Ft.image.width||R.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(R)}}let yt=R.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ct=!0);let Rt=Nt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Rt[B])?G=Rt[B][X]:G=Rt[B],H=!0):R.samples>0&&kt.useMultisampledRTT(R)===!1?G=Nt.get(R).__webglMultisampledFramebuffer:Array.isArray(Rt)?G=Rt[X]:G=Rt,ot.copy(R.viewport),_t.copy(R.scissor),Vt=R.scissorTest}else ot.copy(It).multiplyScalar(mt).round(),_t.copy(se).multiplyScalar(mt).round(),Vt=Ae;if(X!==0&&(G=P),at.bindFramebuffer(O.FRAMEBUFFER,G)&&at.drawBuffers(R,G),at.viewport(ot),at.scissor(_t),at.setScissorTest(Vt),H){let ut=Nt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,ut.__webglTexture,X)}else if(ct){let ut=B;for(let yt=0;yt<R.textures.length;yt++){let Rt=Nt.get(R.textures[yt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+yt,Rt.__webglTexture,X,ut)}}else if(R!==null&&X!==0){let ut=Nt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ut.__webglTexture,X)}W=-1};function Ed(R){let B=Nt.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=Ce.textureFormatReadable(R.format),B.__typeReadable=Ce.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,X,G,H,ct,wt,ut=0){if(!(R&&R.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(yt=yt[wt]),Array.isArray(yt)&&(yt=yt[0]),yt){let Rt=at.getBoundFramebuffer(O.READ_FRAMEBUFFER);at.bindFramebuffer(O.READ_FRAMEBUFFER,yt);try{let Ft=R.textures[ut],Kt=Ft.format,At=Ft.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ut);let Yt=Ed(Ft);if(Yt.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-G&&X>=0&&X<=R.height-H&&O.readPixels(B,X,G,H,nt.convert(Kt),nt.convert(At),ct)}finally{at.bindFramebuffer(O.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(R,B,X,G,H,ct,wt,ut=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(yt=yt[wt]),Array.isArray(yt)&&(yt=yt[0]),yt)if(B>=0&&B<=R.width-G&&X>=0&&X<=R.height-H){let Rt=at.getBoundFramebuffer(O.READ_FRAMEBUFFER);at.bindFramebuffer(O.READ_FRAMEBUFFER,yt);let Ft=R.textures[ut],Kt=Ft.format,At=Ft.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ut);let Yt=Ed(Ft);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,De),O.bufferData(O.PIXEL_PACK_BUFFER,ct.byteLength,O.STREAM_READ),O.readPixels(B,X,G,H,nt.convert(Kt),nt.convert(At),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(O.READ_FRAMEBUFFER,Rt);let Me=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await am(O,Me,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,De),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ct),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(De),O.deleteSync(Me),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,X=0){let G=Math.pow(2,-X),H=Math.floor(R.image.width*G),ct=Math.floor(R.image.height*G),wt=B!==null?B.x:0,ut=B!==null?B.y:0;kt.setTexture2D(R,0),at.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,wt,ut,H,ct),at.unbindTexture()},this.copyTextureToTexture=function(R,B,X=null,G=null,H=0,ct=0){let wt,ut,yt,Rt,Ft,Kt,At,Yt,De,Me=R.isCompressedTexture?R.mipmaps[ct]:R.image;if(X!==null)wt=X.max.x-X.min.x,ut=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,Rt=X.min.x,Ft=X.min.y,Kt=X.isBox3?X.min.z:0;else{let re=Math.pow(2,-H);wt=Math.floor(R.width*re),ut=Math.floor(R.height*re),R.isDataArrayTexture?yt=Me.depth:R.isData3DTexture?yt=Math.floor(Me.depth*re):yt=1,Rt=0,Ft=0,Kt=0}G!==null?(At=G.x,Yt=G.y,De=G.z):(At=0,Yt=0,De=0);let ye=nt.convert(B.format),rn=nt.convert(B.type),Tt;B.isData3DTexture?(kt.setTexture3D(B,0),Tt=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(kt.setTexture2DArray(B,0),Tt=O.TEXTURE_2D_ARRAY):(kt.setTexture2D(B,0),Tt=O.TEXTURE_2D),at.activeTexture(O.TEXTURE0),at.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),at.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),at.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let gn=at.getParameter(O.UNPACK_ROW_LENGTH),ue=at.getParameter(O.UNPACK_IMAGE_HEIGHT),Ms=at.getParameter(O.UNPACK_SKIP_PIXELS),on=at.getParameter(O.UNPACK_SKIP_ROWS),Fa=at.getParameter(O.UNPACK_SKIP_IMAGES);at.pixelStorei(O.UNPACK_ROW_LENGTH,Me.width),at.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Me.height),at.pixelStorei(O.UNPACK_SKIP_PIXELS,Rt),at.pixelStorei(O.UNPACK_SKIP_ROWS,Ft),at.pixelStorei(O.UNPACK_SKIP_IMAGES,Kt);let $i=R.isDataArrayTexture||R.isData3DTexture,Ss=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let re=Nt.get(R),We=Nt.get(B),ti=Nt.get(re.__renderTarget),Se=Nt.get(We.__renderTarget);at.bindFramebuffer(O.READ_FRAMEBUFFER,ti.__webglFramebuffer),at.bindFramebuffer(O.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ve=0;Ve<yt;Ve++)$i&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nt.get(R).__webglTexture,H,Kt+Ve),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nt.get(B).__webglTexture,ct,De+Ve)),O.blitFramebuffer(Rt,Ft,Rt+wt,Ft+ut,At,Yt,At+wt,Yt+ut,O.DEPTH_BUFFER_BIT,O.NEAREST);at.bindFramebuffer(O.READ_FRAMEBUFFER,null),at.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||Nt.has(R)){let re=Nt.get(R),We=Nt.get(B);at.bindFramebuffer(O.READ_FRAMEBUFFER,N),at.bindFramebuffer(O.DRAW_FRAMEBUFFER,F);for(let ti=0;ti<yt;ti++)$i?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,re.__webglTexture,H,Kt+ti):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,re.__webglTexture,H),Ss?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,We.__webglTexture,ct,De+ti):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,We.__webglTexture,ct),H!==0?O.blitFramebuffer(Rt,Ft,Rt+wt,Ft+ut,At,Yt,At+wt,Yt+ut,O.COLOR_BUFFER_BIT,O.NEAREST):Ss?O.copyTexSubImage3D(Tt,ct,At,Yt,De+ti,Rt,Ft,wt,ut):O.copyTexSubImage2D(Tt,ct,At,Yt,Rt,Ft,wt,ut);at.bindFramebuffer(O.READ_FRAMEBUFFER,null),at.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ss?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Tt,ct,At,Yt,De,wt,ut,yt,ye,rn,Me.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Tt,ct,At,Yt,De,Me.width,Me.height,yt,ye,Me.data):O.texSubImage3D(Tt,ct,At,Yt,De,wt,ut,yt,ye,rn,Me):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ct,At,Yt,wt,ut,ye,rn,Me.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ct,At,Yt,Me.width,Me.height,ye,Me.data):O.texSubImage2D(O.TEXTURE_2D,ct,At,Yt,wt,ut,ye,rn,Me);at.pixelStorei(O.UNPACK_ROW_LENGTH,gn),at.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ue),at.pixelStorei(O.UNPACK_SKIP_PIXELS,Ms),at.pixelStorei(O.UNPACK_SKIP_ROWS,on),at.pixelStorei(O.UNPACK_SKIP_IMAGES,Fa),ct===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(Tt),at.unbindTexture()},this.initRenderTarget=function(R){Nt.get(R).__webglFramebuffer===void 0&&kt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?kt.setTextureCube(R,0):R.isData3DTexture?kt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?kt.setTexture2DArray(R,0):kt.setTexture2D(R,0),at.unbindTexture()},this.resetState=function(){k=0,z=0,Y=null,at.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var $m=new jt,Jc=new D,Wr=class extends ta{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Xt(t,3)),this.setAttribute("uv",new Xt(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new as(e,6,1);this.setAttribute("instanceStart",new Rn(s,3,0)),this.setAttribute("instanceEnd",new Rn(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new as(e,6,1);this.setAttribute("instanceColorStart",new Rn(s,3,0)),this.setAttribute("instanceColorEnd",new Rn(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Zo(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jt);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),$m.setFromBufferAttribute(e),this.boundingBox.union($m))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ze),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Jc.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Jc)),Jc.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jc));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};ht.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new vt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Sn.line={uniforms:da.merge([ht.common,ht.fog,ht.line]),vertexShader:`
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
		`};var Xr=class extends fn{constructor(t){super({type:"LineMaterial",uniforms:da.clone(Sn.line.uniforms),vertexShader:Sn.line.vertexShader,fragmentShader:Sn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var wf=new oe,Km=new D,jm=new D,Qe=new oe,tn=new oe,Ti=new oe,Tf=new D,Af=new Pt,en=new Ke,Qm=new D,$c=new jt,Kc=new ze,Ai=new oe,Ei,zs;function tg(i,t,e){return Ai.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),Ai.multiplyScalar(1/Ai.w),Ai.x=zs/e.width,Ai.y=zs/e.height,Ai.applyMatrix4(i.projectionMatrixInverse),Ai.multiplyScalar(1/Ai.w),Math.abs(Math.max(Ai.x,Ai.y))}function rb(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,l=o;a<l;a++){en.start.fromBufferAttribute(s,a),en.end.fromBufferAttribute(r,a),en.applyMatrix4(e);let c=new D,h=new D;Ei.distanceSqToSegment(en.start,en.end,h,c),h.distanceTo(c)<zs*.5&&t.push({point:h,pointOnLine:c,distance:Ei.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function ob(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),f=-t.near;Ei.at(1,Ti),Ti.w=1,Ti.applyMatrix4(t.matrixWorldInverse),Ti.applyMatrix4(n),Ti.multiplyScalar(1/Ti.w),Ti.x*=r.x/2,Ti.y*=r.y/2,Ti.z=0,Tf.copy(Ti),Af.multiplyMatrices(t.matrixWorldInverse,o);for(let u=0,d=h;u<d;u++){if(Qe.fromBufferAttribute(l,u),tn.fromBufferAttribute(c,u),Qe.w=1,tn.w=1,Qe.applyMatrix4(Af),tn.applyMatrix4(Af),Qe.z>f&&tn.z>f)continue;if(Qe.z>f){let v=Qe.z-tn.z,y=(Qe.z-f)/v;Qe.lerp(tn,y)}else if(tn.z>f){let v=tn.z-Qe.z,y=(tn.z-f)/v;tn.lerp(Qe,y)}Qe.applyMatrix4(n),tn.applyMatrix4(n),Qe.multiplyScalar(1/Qe.w),tn.multiplyScalar(1/tn.w),Qe.x*=r.x/2,Qe.y*=r.y/2,tn.x*=r.x/2,tn.y*=r.y/2,en.start.copy(Qe),en.start.z=0,en.end.copy(tn),en.end.z=0;let S=en.closestPointToPointParameter(Tf,!0);en.at(S,Qm);let g=zr.lerp(Qe.z,tn.z,S),x=g>=-1&&g<=1,_=Tf.distanceTo(Qm)<zs*.5;if(x&&_){en.start.fromBufferAttribute(l,u),en.end.fromBufferAttribute(c,u),en.start.applyMatrix4(o),en.end.applyMatrix4(o);let v=new D,y=new D;Ei.distanceSqToSegment(en.start,en.end,y,v),e.push({point:y,pointOnLine:v,distance:Ei.origin.distanceTo(y),object:i,face:null,faceIndex:u,uv:null,uv1:null})}}}var jc=class extends Qt{constructor(t=new Wr,e=new Xr({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)Km.fromBufferAttribute(e,o),jm.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Km.distanceTo(jm);let r=t.attributes.instanceDistanceStart;if(r!==void 0&&r.count===e.count)r.data.array=s,r.data.needsUpdate=!0;else{let o=new as(s,2,1);t.setAttribute("instanceDistanceStart",new Rn(o,1,0)),t.setAttribute("instanceDistanceEnd",new Rn(o,1,1))}return this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Ei=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;zs=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Kc.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=zs*.5;else{let f=Math.max(s.near,Kc.distanceToPoint(Ei.origin));c=tg(s,f,l.resolution)}if(Kc.radius+=c,Ei.intersectsSphere(Kc)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),$c.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=zs*.5;else{let f=Math.max(s.near,$c.distanceToPoint(Ei.origin));h=tg(s,f,l.resolution)}$c.expandByScalar(h),Ei.intersectsBox($c)!==!1&&(n?rb(this,e):ob(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(wf),this.material.uniforms.resolution.value.set(wf.z,wf.w))}};var ab=new Wi(-1,1,1,-1,0,1),Ef=class extends xe{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}},lb=new Ef,Qc=class{constructor(t){this._mesh=new Qt(lb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ab)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var qr=Math.pow(2,-24),xa=Symbol("SKIP_GENERATION"),tu={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[xa]:!1};function ve(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function _a(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function Rf(i,t,e){for(let n=0;n<3;n++){let s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function eu(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}function ne(i,t){return t[i+15]===65535}function pe(i,t){return t[i+6]}function _e(i,t){return t[i+14]}function he(i){return i+8}function fe(i,t){let e=t[i+6];return i+e*8}function Yr(i,t){return t[i+7]}function nu(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0,f=1/0,u=1/0,d=1/0,p=-1/0,S=-1/0,g=-1/0,x=i.offset||0;for(let _=(t-x)*6,v=(t+e-x)*6;_<v;_+=6){let y=i[_+0],M=i[_+1],w=y-M,m=y+M;w<r&&(r=w),m>l&&(l=m),y<f&&(f=y),y>p&&(p=y);let b=i[_+2],A=i[_+3],T=b-A,C=b+A;T<o&&(o=T),C>c&&(c=C),b<u&&(u=b),b>S&&(S=b);let I=i[_+4],P=i[_+5],N=I-P,F=I+P;N<a&&(a=N),F>h&&(h=F),I<d&&(d=I),I>g&&(g=I)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=h,s[0]=f,s[1]=u,s[2]=d,s[3]=p,s[4]=S,s[5]=g}var Ci=8,Pf=8,Cf=new Int32Array(Ci),Ri=new Float32Array(Ci*6),Zr=new Float32Array(Ci*6),ci=new Float32Array(6),iu=new Float32Array(6),hs=new Int32Array(Pf),ng=new Float32Array(Pf*6);function hb(i,t,e,n){for(let s=0;s<3;s++){let r=t[i+2*s],o=t[i+2*s+1],a=r-o,l=r+o;a<e[n+s]&&(e[n+s]=a),l>e[n+s+3]&&(e[n+s+3]=l)}}function ig(i,t){let e=i[t+3]-i[t],n=i[t+4]-i[t+1],s=i[t+5]-i[t+2];return 2*(e*n+n*s+s*e)}function sg(i,t,e,n,s,r){let o=-1,a=0;if(r===0)o=_a(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===1)o=_a(i),o!==-1&&(a=fb(e,n,s,o));else if(r===2){let l=eu(i),c=1.25*s,h=e.offset||0,f=(n-h)*6,u=(n+s-h)*6;for(let d=0;d<3;d++){let p=t[d],x=(t[d+3]-p)/Ci;if(s<Pf){for(let _=0;_<s;_++){let v=f+_*6,y=e[v+2*d],M=_;for(;M>0&&e[hs[M-1]+2*d]>y;)hs[M]=hs[M-1],M--;hs[M]=v}for(let _=0;_<3;_++)ci[_]=1/0,ci[_+3]=-1/0,iu[_]=1/0,iu[_+3]=-1/0;for(let _=s-1;_>=0;_--)Rf(hs[_],e,iu),ng.set(iu,_*6);for(let _=0;_<s-1;_++){Rf(hs[_],e,ci);let v=e[hs[_+1]+2*d];if(e[hs[_]+2*d]===v)continue;let y=_+1,M=s-y,w=eu(ci)/l,m=ig(ng,y*6)/l,b=1+1.25*(w*y+m*M);b<c&&(o=d,c=b,a=v)}}else{for(let y=0;y<Ci;y++){Cf[y]=0;for(let M=0;M<3;M++)Ri[y*6+M]=1/0,Ri[y*6+M+3]=-1/0}for(let y=f;y<u;y+=6){let m=~~((e[y+2*d]-p)/x);m>=Ci&&(m=Ci-1),Cf[m]++,hb(y,e,Ri,m*6)}let _=(Ci-1)*6;for(let y=0;y<6;y++)Zr[_+y]=Ri[_+y];for(let y=Ci-2;y>=0;y--){let M=y*6,w=M+6;for(let m=0;m<3;m++)Zr[M+m]=Math.min(Ri[M+m],Zr[w+m]),Zr[M+m+3]=Math.max(Ri[M+m+3],Zr[w+m+3])}let v=0;for(let y=0;y<Ci-1;y++){let M=y*6,w=Cf[y];if(w!==0)for(let C=0;C<3;C++)v===0?(ci[C]=Ri[M+C],ci[C+3]=Ri[M+C+3]):(ci[C]=Math.min(ci[C],Ri[M+C]),ci[C+3]=Math.max(ci[C+3],Ri[M+C+3]));v+=w;let m=0,b=0;v!==0&&(m=eu(ci)/l);let A=s-v;A!==0&&(b=ig(Zr,M+6)/l);let T=1+1.25*(m*v+b*A);T<c&&(o=d,c=T,a=p+x+y*x)}}}}else typeof r=="function"?{axis:o,pos:a}=r(i,t,e,n,s,e.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function fb(i,t,e,n){let s=0,r=i.offset;for(let o=t,a=t+e;o<a;o++)s+=i[(o-r)*6+n*2];return s/e}function rg(i,t,e,n,s,r){let o=n,a=n+s-1,l=r.pos,c=r.axis*2,h=e.offset||0;for(;;){for(;o<=a&&e[(o-h)*6+c]<l;)o++;for(;o<=a&&e[(a-h)*6+c]>=l;)a--;if(o<a){for(let f=0;f<t;f++){let u=i[o*t+f];i[o*t+f]=i[a*t+f],i[a*t+f]=u}for(let f=0;f<6;f++){let u=o-h,d=a-h,p=e[u*6+f];e[u*6+f]=e[d*6+f],e[d*6+f]=p}o++,a--}else return o}}var db=Math.pow(2,32),Jr=new Float32Array(6),su=new Float32Array(6);function pb(i,t,e,n,s,r){let{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:f,useSharedArrayBuffer:u=!1}=s,d=i.primitiveBuffer,p=i.primitiveBufferStride,S=u?SharedArrayBuffer:ArrayBuffer,g=new S(32*Math.max(1,2*Math.ceil(n)-1)),x=new Float32Array(g),_=new Uint32Array(g),v=new Uint16Array(g),y=0,M=!1;return nu(t,e,n,Jr,su),b(e,n,0),g.slice(0,y*32);function w(A){f&&f((A-r.offset)/r.count)}function m(A,T,C){let I=A*2;_[A+6]=T,v[I+14]=C,v[I+15]=65535,w(T+C)}function b(A,T,C){let I=y++,P=I*8;x.set(Jr,P),!M&&C>=o&&(M=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let N=T>c;if(T<=l&&!N||C>=o){m(P,A,T);return}let F=sg(Jr,su,t,A,T,h),k=F.axis===-1?-1:rg(d,p,t,A,T,F);if(F.axis===-1||k===A||k===A+T){if(!N){m(P,A,T);return}F.axis=Math.max(0,_a(Jr)),k=A+Math.max(1,Math.floor(T/2))}_[P+7]=F.axis;let z=k-A;nu(t,A,z,Jr,su),b(A,z,C+1);let Y=y-I;if(Y>db)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");_[P+6]=Y;let W=T-z;nu(t,k,W,Jr,su),b(k,W,C+1)}}function og(i,t){let e=i.getRootRanges(t.range),n=e[0],s=e[e.length-1],r={offset:n.offset,count:s.offset+s.count-n.offset},o=new Float32Array(6*r.count);o.offset=r.offset,i.computePrimitiveBounds(r.offset,r.count,o),i._roots=e.map(a=>pb(i,o,a.offset,a.count,t,r))}var fs=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var If=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},Jt=new If;var ds,Kr,$r=[],ru=new fs(()=>new jt);function ag(i,t,e,n,s,r){ds=ru.getPrimitive(),Kr=ru.getPrimitive(),$r.push(ds,Kr),Jt.setBuffer(i._roots[t]);let o=Lf(0,i.geometry,e,n,s,r);Jt.clearBuffer(),ru.releasePrimitive(ds),ru.releasePrimitive(Kr),$r.pop(),$r.pop();let a=$r.length;return a>0&&(Kr=$r[a-1],ds=$r[a-2]),o}function Lf(i,t,e,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=Jt,h=i*2;if(ne(h,l)){let u=pe(i,c),d=_e(h,l);return ve(i,a,ds),n(u,d,!1,o,r+i/8,ds)}else{let T=function(I){let{uint16Array:P,uint32Array:N}=Jt,F=I*2;for(;!ne(F,P);)I=he(I),F=I*2;return pe(I,N)},C=function(I){let{uint16Array:P,uint32Array:N}=Jt,F=I*2;for(;!ne(F,P);)I=fe(I,N),F=I*2;return pe(I,N)+_e(F,P)},u=he(i),d=fe(i,c),p=u,S=d,g,x,_,v;if(s&&(_=ds,v=Kr,ve(p,a,_),ve(S,a,v),g=s(_),x=s(v),x<g)){p=d,S=u;let I=g;g=x,x=I,_=v}_||(_=ds,ve(p,a,_));let y=ne(p*2,l),M=e(_,y,g,o+1,r+p/8),w;if(M===2){let I=T(p),N=C(p)-I;w=n(I,N,!0,o+1,r+p/8,_)}else w=M&&Lf(p,t,e,n,s,r,o+1);if(w)return!0;v=Kr,ve(S,a,v);let m=ne(S*2,l),b=e(v,m,x,o+1,r+S/8),A;if(b===2){let I=T(S),N=C(S)-I;A=n(I,N,!0,o+1,r+S/8,v)}else A=b&&Lf(S,t,e,n,s,r,o+1);return!!A}}var ya=new Jt.constructor,ou=new Jt.constructor,ps=new fs(()=>new jt),jr=new jt,Qr=new jt,Nf=new jt,Uf=new jt,Ff=!1;function lg(i,t,e,n){if(Ff)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Ff=!0;let s=i._roots,r=t._roots,o,a=0,l=0,c=new Pt().copy(e).invert();for(let h=0,f=s.length;h<f;h++){ya.setBuffer(s[h]),l=0;let u=ps.getPrimitive();ve(0,ya.float32Array,u),u.applyMatrix4(c);for(let d=0,p=r.length;d<p&&(ou.setBuffer(r[d]),o=ui(0,0,e,c,n,a,l,0,0,u),ou.clearBuffer(),l+=r[d].byteLength/32,!o);d++);if(ps.releasePrimitive(u),ya.clearBuffer(),a+=s[h].byteLength/32,o)break}return Ff=!1,o}function ui(i,t,e,n,s,r=0,o=0,a=0,l=0,c=null,h=!1){let f,u;h?(f=ou,u=ya):(f=ya,u=ou);let d=f.float32Array,p=f.uint32Array,S=f.uint16Array,g=u.float32Array,x=u.uint32Array,_=u.uint16Array,v=i*2,y=t*2,M=ne(v,S),w=ne(y,_),m=!1;if(w&&M)h?m=s(pe(t,x),_e(t*2,_),pe(i,p),_e(i*2,S),l,o+t/8,a,r+i/8):m=s(pe(i,p),_e(i*2,S),pe(t,x),_e(t*2,_),a,r+i/8,l,o+t/8);else if(w){let b=ps.getPrimitive();ve(t,g,b),b.applyMatrix4(e);let A=he(i),T=fe(i,p);ve(A,d,jr),ve(T,d,Qr);let C=b.intersectsBox(jr),I=b.intersectsBox(Qr);m=C&&ui(t,A,n,e,s,o,r,l,a+1,b,!h)||I&&ui(t,T,n,e,s,o,r,l,a+1,b,!h),ps.releasePrimitive(b)}else{let b=he(t),A=fe(t,x);ve(b,g,Nf),ve(A,g,Uf);let T=c.intersectsBox(Nf),C=c.intersectsBox(Uf);if(T&&C)m=ui(i,b,e,n,s,r,o,a,l+1,c,h)||ui(i,A,e,n,s,r,o,a,l+1,c,h);else if(T)if(M)m=ui(i,b,e,n,s,r,o,a,l+1,c,h);else{let I=ps.getPrimitive();I.copy(Nf).applyMatrix4(e);let P=he(i),N=fe(i,p);ve(P,d,jr),ve(N,d,Qr);let F=I.intersectsBox(jr),k=I.intersectsBox(Qr);m=F&&ui(b,P,n,e,s,o,r,l,a+1,I,!h)||k&&ui(b,N,n,e,s,o,r,l,a+1,I,!h),ps.releasePrimitive(I)}else if(C)if(M)m=ui(i,A,e,n,s,r,o,a,l+1,c,h);else{let I=ps.getPrimitive();I.copy(Uf).applyMatrix4(e);let P=he(i),N=fe(i,p);ve(P,d,jr),ve(N,d,Qr);let F=I.intersectsBox(jr),k=I.intersectsBox(Qr);m=F&&ui(A,P,n,e,s,o,r,l,a+1,I,!h)||k&&ui(A,N,n,e,s,o,r,l,a+1,I,!h),ps.releasePrimitive(I)}}return m}var au=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=i=r._roots[o],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let o=r*2;for(;!ne(o,e);)r=he(r),o=r*2;return pe(r,t)},this.getRangeEnd=r=>{let o=r*2;for(;!ne(o,e);)r=fe(r,t),o=r*2;return pe(r,t)+_e(o,e)};let s=(r,o,a)=>{let l=o*2,c=ne(l,e);if(!r(a,c,o)&&!c){let f=he(o),u=fe(o,t);s(r,f,a+1),s(r,u,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{s(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){let c=l*2,h=t[l+6],f=e[c+14];return r(o,a,new Float32Array(i,l*4,6),h,f)}else{let c=Yr(l,t);return r(o,a,new Float32Array(i,l*4,6),c)}})}}};var cg="0.10.1";var ug=new jt,to=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=cg);var lu=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...tu,...t},og(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0;for(let f=t,u=t+e;f<u;f++){this.writePrimitiveBounds(f,to,0);let[d,p,S,g,x,_]=to;d<r&&(r=d),g>l&&(l=g),p<o&&(o=p),x>c&&(c=x),S<a&&(a=S),_>h&&(h=_)}return n[s+0]=r,n[s+1]=o,n[s+2]=a,n[s+3]=l,n[s+4]=c,n[s+5]=h,n}computePrimitiveBounds(t,e,n){let s=n.offset||0;for(let r=t,o=t+e;r<o;r++){this.writePrimitiveBounds(r,to,0);let[a,l,c,h,f,u]=to,d=(a+h)/2,p=(l+f)/2,S=(c+u)/2,g=(h-a)/2,x=(f-l)/2,_=(u-c)/2,v=(r-s)*6;n[v+0]=d,n[v+1]=g+(Math.abs(d)+g)*qr,n[v+2]=p,n[v+3]=x+(Math.abs(p)+x)*qr,n[v+4]=S,n[v+5]=_+(Math.abs(S)+_)*qr}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){let n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,s=e.length;n<s;n++)e[n]+=t}else{let n=this._roots;for(let s=0;s<n.length;s++){let r=n[s],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let h=8*c,f=2*h;ne(f,a)&&(o[h+6]+=t)}}}}traverse(t,e=0){au.setBVH(this,e),au.traverse(t),au.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let s=t[e],r=new Uint32Array(s),o=new Uint16Array(s),a=new Float32Array(s),l=s.byteLength/32;for(let c=l-1;c>=0;c--){let h=c*8,f=h*2;if(ne(f,o)){let d=pe(h,r),p=_e(f,o);this.writePrimitiveRangeBounds(d,p,to,0),a.set(to,h)}else{let d=he(h),p=fe(h,r);for(let S=0;S<3;S++){let g=a[d+S],x=a[d+S+3],_=a[p+S],v=a[p+S+3];a[h+S]=g<_?g:_,a[h+S+3]=x>v?x:v}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{ve(0,new Float32Array(n),ug),t.union(ug)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=t;if(s&&r){let f=s;s=(u,d,p,S,g)=>f(u,d,p,S,g)?!0:a(u,d,this,r,p,S,o)}else s||(r?s=(f,u,d,p)=>a(f,u,this,r,d,p,o):s=(f,u,d)=>d);let l=!1,c=0,h=this._roots;for(let f=0,u=h.length;f<u;f++){let d=h[f];if(l=ag(this,f,n,s,e,c),l)break;c+=d.byteLength/32}return l}bvhcast(t,e,n){let{intersectsRanges:s}=n;return lg(this,t,e,s)}};function hg(){return typeof SharedArrayBuffer<"u"}function Bf(i){return i.index?i.index.count:i.attributes.position.count}function ms(i){return Bf(i)/3}function gb(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function fg(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=gb(e,n);i.setIndex(new we(s,1));for(let r=0;r<e;r++)s[r]=r}}function xb(i,t,e){let n=Bf(i)/e,s=t||i.drawRange,r=s.start/e,o=(s.start+s.count)/e,a=Math.max(0,r),l=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function _b(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Of(i,t,e){let n=xb(i,t,e),s=_b(i,e);if(!s.length)return[n];let r=[],o=n.offset,a=n.offset+n.count,l=Bf(i)/e,c=[];for(let u of s){let{offset:d,count:p}=u,S=d,g=isFinite(p)?p:l-d,x=d+g;S<a&&x>o&&(c.push({pos:Math.max(o,S),isStart:!0}),c.push({pos:Math.min(a,x),isStart:!1}))}c.sort((u,d)=>u.pos!==d.pos?u.pos-d.pos:u.type==="end"?-1:1);let h=0,f=null;for(let u of c){let d=u.pos;h!==0&&d!==f&&r.push({offset:f,count:d-f}),h+=u.isStart?1:-1,f=d}return r}function yb(i,t){let e=i[i.length-1],n=e.offset+e.count>2**16,s=i.reduce((c,h)=>c+h.count,0),r=n?4:2,o=t?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=n?new Uint32Array(o):new Uint16Array(o),l=0;for(let c=0;c<i.length;c++){let{offset:h,count:f}=i[c];for(let u=0;u<f;u++)a[l+u]=h+u;l+=f}return a}var cu=class extends lu{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!hg())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...tu,...e},e[xa]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let s=Of(e,t.range,n),r=yb(s,t.useSharedArrayBuffer);this._indirectBuffer=r}else fg(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new jt))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Of(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var zn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let l=t[r][e];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],l=t.dot(a);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};zn.prototype.setFromBox=(function(){let i=new D;return function(e,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*h+r.z*(1-h);let f=e.dot(i);o=Math.min(f,o),a=Math.max(f,a)}this.min=o,this.max=a}})();var vb=(function(){let i=new D,t=new D,e=new D;return function(s,r,o){let a=s.start,l=i,c=r.start,h=t;e.subVectors(a,c),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let f=e.dot(h),u=h.dot(l),d=h.dot(h),p=e.dot(l),g=l.dot(l)*d-u*u,x,_;g!==0?x=(f*u-p*d)/g:x=0,_=(f+x*u)/d,o.x=x,o.y=_}})(),va=(function(){let i=new vt,t=new D,e=new D;return function(s,r,o,a){vb(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let h;l<0?h=s.start:h=s.end;let f;c<0?f=r.start:f=r.end;let u=t,d=e;if(s.closestPointToPoint(f,!0,t),r.closestPointToPoint(h,!0,e),u.distanceToSquared(f)<=d.distanceToSquared(h)){o.copy(u),a.copy(f);return}else{o.copy(h),a.copy(d);return}}}})(),dg=(function(){let i=new D,t=new D,e=new Xe,n=new Ke;return function(r,o){let{radius:a,center:l}=r,{a:c,b:h,c:f}=o;if(n.start=c,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a||(n.start=c,n.end=f,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a)||(n.start=h,n.end=f,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a))return!0;let S=o.getPlane(e);if(Math.abs(S.distanceToPoint(l))<=a){let x=S.projectPoint(l,t);if(o.containsPoint(x))return!0}return!1}})();var Mb=["x","y","z"],Yi=1e-15,pg=Yi*Yi;function $n(i){return Math.abs(i)<Yi}var nn=class extends En{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new zn),this.points=[this.a,this.b,this.c],this.plane=new Xe,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Ke,this.needsUpdate=!0}intersectsSphere(t){return dg(t,this)}update(){let t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);let c=r[1],h=o[1];c.subVectors(t,e),h.setFromPoints(c,s);let f=r[2],u=o[2];f.subVectors(e,n),u.setFromPoints(f,s);let d=r[3],p=o[3];d.subVectors(n,t),p.setFromPoints(d,s);let S=c.length(),g=f.length(),x=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,S<Yi?g<Yi||x<Yi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):g<Yi?x<Yi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):x<Yi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};nn.prototype.closestPointToSegment=(function(){let i=new D,t=new D,e=new Ke;return function(s,r=null,o=null){this.needsUpdate&&this.update();let{start:a,end:l}=s,c=this.points,h,f=1/0,u=this.plane.distanceToPoint(a),d=this.plane.distanceToPoint(l);if(u*d<0&&this.plane.intersectLine(s,i)!==null&&this.containsPoint(i))return r&&r.copy(i),o&&o.copy(i),0;for(let p=0;p<3;p++){let S=(p+1)%3;e.start.copy(c[p]),e.end.copy(c[S]),va(e,s,i,t),h=i.distanceToSquared(t),h<f&&(f=h,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),h=a.distanceToSquared(i),h<f&&(f=h,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(l,i),h=l.distanceToSquared(i),h<f&&(f=h,r&&r.copy(i),o&&o.copy(l)),Math.sqrt(f)}})();nn.prototype.intersectsTriangle=(function(){let i=new nn,t=new zn,e=new zn,n=new D,s=new D,r=new D,o=new D,a=new Ke,l=new Ke,c=new D,h=new vt,f=new vt;function u(v,y,M,w){let m=n;!v.isDegenerateIntoPoint&&!v.isDegenerateIntoSegment?m.copy(v.plane.normal):m.copy(y.plane.normal);let b=v.satBounds,A=v.satAxes;for(let I=1;I<4;I++){let P=b[I],N=A[I];if(t.setFromPoints(N,y.points),P.isSeparated(t)||(o.copy(m).cross(N),t.setFromPoints(o,v.points),e.setFromPoints(o,y.points),t.isSeparated(e)))return!1}let T=y.satBounds,C=y.satAxes;for(let I=1;I<4;I++){let P=T[I],N=C[I];if(t.setFromPoints(N,v.points),P.isSeparated(t)||(o.crossVectors(m,N),t.setFromPoints(o,v.points),e.setFromPoints(o,y.points),t.isSeparated(e)))return!1}return M&&(w||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function d(v,y,M,w,m,b,A,T,C,I,P){let N=A/(A-T);I.x=w+(m-w)*N,P.start.subVectors(y,v).multiplyScalar(N).add(v),N=A/(A-C),I.y=w+(b-w)*N,P.end.subVectors(M,v).multiplyScalar(N).add(v)}function p(v,y,M,w,m,b,A,T,C,I,P){if(m>0)d(v.c,v.a,v.b,w,y,M,C,A,T,I,P);else if(b>0)d(v.b,v.a,v.c,M,y,w,T,A,C,I,P);else if(T*C>0||A!=0)d(v.a,v.b,v.c,y,M,w,A,T,C,I,P);else if(T!=0)d(v.b,v.a,v.c,M,y,w,T,A,C,I,P);else if(C!=0)d(v.c,v.a,v.b,w,y,M,C,A,T,I,P);else return!0;return!1}function S(v,y,M,w){let m=y.degenerateSegment,b=v.plane.distanceToPoint(m.start),A=v.plane.distanceToPoint(m.end);return $n(b)?$n(A)?u(v,y,M,w):(M&&(M.start.copy(m.start),M.end.copy(m.start)),v.containsPoint(m.start)):$n(A)?(M&&(M.start.copy(m.end),M.end.copy(m.end)),v.containsPoint(m.end)):v.plane.intersectLine(m,n)!=null?(M&&(M.start.copy(n),M.end.copy(n)),v.containsPoint(n)):!1}function g(v,y,M){let w=y.a;return $n(v.plane.distanceToPoint(w))&&v.containsPoint(w)?(M&&(M.start.copy(w),M.end.copy(w)),!0):!1}function x(v,y,M){let w=v.degenerateSegment,m=y.a;return w.closestPointToPoint(m,!0,n),m.distanceToSquared(n)<pg?(M&&(M.start.copy(m),M.end.copy(m)),!0):!1}function _(v,y,M,w){if(v.isDegenerateIntoSegment)if(y.isDegenerateIntoSegment){let m=v.degenerateSegment,b=y.degenerateSegment,A=s,T=r;m.delta(A),b.delta(T);let C=n.subVectors(b.start,m.start),I=A.x*T.y-A.y*T.x;if($n(I))return!1;let P=(C.x*T.y-C.y*T.x)/I,N=-(A.x*C.y-A.y*C.x)/I;if(P<0||P>1||N<0||N>1)return!1;let F=m.start.z+A.z*P,k=b.start.z+T.z*N;return $n(F-k)?(M&&(M.start.copy(m.start).addScaledVector(A,P),M.end.copy(m.start).addScaledVector(A,P)),!0):!1}else return y.isDegenerateIntoPoint?x(v,y,M):S(y,v,M,w);else{if(v.isDegenerateIntoPoint)return y.isDegenerateIntoPoint?y.a.distanceToSquared(v.a)<pg?(M&&(M.start.copy(v.a),M.end.copy(v.a)),!0):!1:y.isDegenerateIntoSegment?x(y,v,M):g(y,v,M);if(y.isDegenerateIntoPoint)return g(v,y,M);if(y.isDegenerateIntoSegment)return S(v,y,M,w)}}return function(y,M=null,w=!1){this.needsUpdate&&this.update(),y.isExtendedTriangle?y.needsUpdate&&y.update():(i.copy(y),i.update(),y=i);let m=_(this,y,M,w);if(m!==void 0)return m;let b=this.plane,A=y.plane,T=A.distanceToPoint(this.a),C=A.distanceToPoint(this.b),I=A.distanceToPoint(this.c);$n(T)&&(T=0),$n(C)&&(C=0),$n(I)&&(I=0);let P=T*C,N=T*I;if(P>0&&N>0)return!1;let F=b.distanceToPoint(y.a),k=b.distanceToPoint(y.b),z=b.distanceToPoint(y.c);$n(F)&&(F=0),$n(k)&&(k=0),$n(z)&&(z=0);let Y=F*k,W=F*z;if(Y>0&&W>0)return!1;s.copy(b.normal),r.copy(A.normal);let K=s.cross(r),ot=0,_t=Math.abs(K.x),Vt=Math.abs(K.y);Vt>_t&&(_t=Vt,ot=1),Math.abs(K.z)>_t&&(ot=2);let it=Mb[ot],St=this.a[it],Ct=this.b[it],mt=this.c[it],zt=y.a[it],Ie=y.b[it],It=y.c[it];if(p(this,St,Ct,mt,P,N,T,C,I,h,a))return u(this,y,M,w);if(p(y,zt,Ie,It,Y,W,F,k,z,f,l))return u(this,y,M,w);if(h.y<h.x){let se=h.y;h.y=h.x,h.x=se,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(f.y<f.x){let se=f.y;f.y=f.x,f.x=se,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<f.x||f.y<h.x?!1:(M&&(f.x>h.x?M.start.copy(l.start):M.start.copy(a.start),f.y<h.y?M.end.copy(l.end):M.end.copy(a.end)),!0)}})();nn.prototype.distanceToPoint=(function(){let i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();nn.prototype.distanceToTriangle=(function(){let i=new D,t=new D,e=["a","b","c"],n=new Ke,s=new Ke;return function(o,a=null,l=null){let c=a||l?n:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let h=1/0;for(let f=0;f<3;f++){let u,d=e[f],p=o[d];this.closestPointToPoint(p,i),u=p.distanceToSquared(i),u<h&&(h=u,a&&a.copy(i),l&&l.copy(p));let S=this[d];o.closestPointToPoint(S,i),u=S.distanceToSquared(i),u<h&&(h=u,a&&a.copy(S),l&&l.copy(i))}for(let f=0;f<3;f++){let u=e[f],d=e[(f+1)%3];n.set(this[u],this[d]);for(let p=0;p<3;p++){let S=e[p],g=e[(p+1)%3];s.set(o[S],o[g]),va(n,s,i,t);let x=i.distanceToSquared(t);x<h&&(h=x,a&&a.copy(i),l&&l.copy(t))}}return Math.sqrt(h)}})();var Ne=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new Pt,this.invMatrix=new Pt,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new zn),this.alignedSatBounds=new Array(3).fill().map(()=>new zn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};Ne.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let f=0;f<=1;f++){let u=1*c|2*h|4*f,d=s[u];d.x=c?n.x:e.x,d.y=h?n.y:e.y,d.z=f?n.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){let h=o[c],f=r[c],u=1<<c,d=s[u];h.subVectors(a,d),f.setFromPoints(h,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Ne.prototype.intersectsBox=(function(){let i=new zn;return function(e){this.needsUpdate&&this.update();let n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){let c=o[l],h=r[l];if(i.setFromBox(c,e),h.isSeparated(i))return!1}return!0}})();Ne.prototype.intersectsTriangle=(function(){let i=new nn,t=new Array(3),e=new zn,n=new zn,s=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,l=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let u=0;u<3;u++){let d=a[u],p=l[u];if(e.setFromPoints(p,t),d.isSeparated(e))return!1}let c=o.satBounds,h=o.satAxes,f=this.points;for(let u=0;u<3;u++){let d=c[u],p=h[u];if(e.setFromPoints(p,f),d.isSeparated(e))return!1}for(let u=0;u<3;u++){let d=l[u];for(let p=0;p<4;p++){let S=h[p];if(s.crossVectors(d,S),e.setFromPoints(s,t),n.setFromPoints(s,f),e.isSeparated(n))return!1}}return!0}})();Ne.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Ne.prototype.distanceToPoint=(function(){let i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Ne.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new Ke),e=new Array(12).fill().map(()=>new Ke),n=new D,s=new D;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.clampPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;let h=a*a,f=o.min,u=o.max,d=this.points,p=1/0;for(let g=0;g<8;g++){let x=d[g];s.copy(x).clamp(f,u);let _=x.distanceToSquared(s);if(_<p&&(p=_,l&&l.copy(x),c&&c.copy(s),_<h))return Math.sqrt(_)}let S=0;for(let g=0;g<3;g++)for(let x=0;x<=1;x++)for(let _=0;_<=1;_++){let v=(g+1)%3,y=(g+2)%3,M=x<<v|_<<y,w=1<<g|x<<v|_<<y,m=d[M],b=d[w];t[S].set(m,b);let T=i[g],C=i[v],I=i[y],P=e[S],N=P.start,F=P.end;N[T]=f[T],N[C]=x?f[C]:u[C],N[I]=_?f[I]:u[I],F[T]=u[T],F[C]=x?f[C]:u[C],F[I]=_?f[I]:u[I],S++}for(let g=0;g<=1;g++)for(let x=0;x<=1;x++)for(let _=0;_<=1;_++){s.x=g?u.x:f.x,s.y=x?u.y:f.y,s.z=_?u.z:f.z,this.closestPointToPoint(s,n);let v=s.distanceToSquared(n);if(v<p&&(p=v,l&&l.copy(n),c&&c.copy(s),v<h))return Math.sqrt(v)}for(let g=0;g<12;g++){let x=t[g];for(let _=0;_<12;_++){let v=e[_];va(x,v,n,s);let y=n.distanceToSquared(s);if(y<p&&(p=y,l&&l.copy(n),c&&c.copy(s),y<h))return Math.sqrt(y)}}return Math.sqrt(p)}})();var zf=class extends fs{constructor(){super(()=>new nn)}},bn=new zf;var Ma=new D,kf=new D;function mg(i,t,e={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,l=null;if(i.shapecast({boundsTraverseOrder:h=>(Ma.copy(t).clamp(h.min,h.max),Ma.distanceToSquared(t)),intersectsBounds:(h,f,u)=>u<a&&u<o,intersectsTriangle:(h,f)=>{h.closestPointToPoint(t,Ma);let u=t.distanceToSquared(Ma);return u<a&&(kf.copy(Ma),a=u,l=f),u<r}}),a===1/0)return null;let c=Math.sqrt(a);return e.point?e.point.copy(kf):e.point=kf.clone(),e.distance=c,e.faceIndex=l,e}var uu=parseInt("188")>=169,Sb=parseInt("188")<=161,ks=new D,Vs=new D,Gs=new D,hu=new vt,fu=new vt,du=new vt,gg=new D,xg=new D,_g=new D,Sa=new D;function bb(i,t,e,n,s,r,o,a){let l;if(r===je?l=i.intersectTriangle(n,e,t,!0,s):l=i.intersectTriangle(t,e,n,r!==Ue,s),l===null)return null;let c=i.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function yg(i,t,e,n,s,r,o,a,l,c,h){ks.fromBufferAttribute(t,r),Vs.fromBufferAttribute(t,o),Gs.fromBufferAttribute(t,a);let f=bb(i,ks,Vs,Gs,Sa,l,c,h);if(f){if(n){hu.fromBufferAttribute(n,r),fu.fromBufferAttribute(n,o),du.fromBufferAttribute(n,a),f.uv=new vt;let d=En.getInterpolation(Sa,ks,Vs,Gs,hu,fu,du,f.uv);uu||(f.uv=d)}if(s){hu.fromBufferAttribute(s,r),fu.fromBufferAttribute(s,o),du.fromBufferAttribute(s,a),f.uv1=new vt;let d=En.getInterpolation(Sa,ks,Vs,Gs,hu,fu,du,f.uv1);uu||(f.uv1=d),Sb&&(f.uv2=f.uv1)}if(e){gg.fromBufferAttribute(e,r),xg.fromBufferAttribute(e,o),_g.fromBufferAttribute(e,a),f.normal=new D;let d=En.getInterpolation(Sa,ks,Vs,Gs,gg,xg,_g,f.normal);f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1),uu||(f.normal=d)}let u={a:r,b:o,c:a,normal:new D,materialIndex:0};if(En.getNormal(ks,Vs,Gs,u.normal),f.face=u,f.faceIndex=r,uu){let d=new D;En.getBarycoord(Sa,ks,Vs,Gs,d),f.barycoord=d}}return f}function vg(i){return i&&i.isMaterial?i.side:i}function eo(i,t,e,n,s,r,o){let a=n*3,l=a+0,c=a+1,h=a+2,{index:f,groups:u}=i;i.index&&(l=f.getX(l),c=f.getX(c),h=f.getX(h));let{position:d,normal:p,uv:S,uv1:g}=i.attributes;if(Array.isArray(t)){let x=n*3;for(let _=0,v=u.length;_<v;_++){let{start:y,count:M,materialIndex:w}=u[_];if(x>=y&&x<y+M){let m=vg(t[w]),b=yg(e,d,p,S,g,l,c,h,m,r,o);if(b)if(b.faceIndex=n,b.face.materialIndex=w,s)s.push(b);else return b}}}else{let x=vg(t),_=yg(e,d,p,S,g,l,c,h,x,r,o);if(_)if(_.faceIndex=n,_.face.materialIndex=0,s)s.push(_);else return _}return null}function Te(i,t,e,n){let s=i.a,r=i.b,o=i.c,a=t,l=t+1,c=t+2;e&&(a=e.getX(a),l=e.getX(l),c=e.getX(c)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function Mg(i,t,e,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let h=n,f=n+s;h<f;h++)eo(l,t,e,h,r,o,a)}function Sg(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,h=null;for(let f=n,u=n+s;f<u;f++){let d;d=eo(a,t,e,f,null,r,o),d&&d.distance<c&&(h=d,c=d.distance)}return h}function bg(i,t,e,n,s,r,o){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=i,f=t+i;h<f;h++){let u;if(u=h,Te(o,u*3,l,c),o.needsUpdate=!0,n(o,u,s,r))return!0}return!1}function wg(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,l,c=0,h=i._roots;for(let u=0,d=h.length;u<d;u++)r=h[u],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),f(0,c),c+=r.byteLength;function f(u,d,p=!1){let S=u*2;if(ne(S,a)){let g=pe(u,o),x=_e(S,a),_=1/0,v=1/0,y=1/0,M=-1/0,w=-1/0,m=-1/0;for(let b=3*g,A=3*(g+x);b<A;b++){let T=n[b],C=s.getX(T),I=s.getY(T),P=s.getZ(T);C<_&&(_=C),C>M&&(M=C),I<v&&(v=I),I>w&&(w=I),P<y&&(y=P),P>m&&(m=P)}return l[u+0]!==_||l[u+1]!==v||l[u+2]!==y||l[u+3]!==M||l[u+4]!==w||l[u+5]!==m?(l[u+0]=_,l[u+1]=v,l[u+2]=y,l[u+3]=M,l[u+4]=w,l[u+5]=m,!0):!1}else{let g=he(u),x=fe(u,o),_=p,v=!1,y=!1;if(t){if(!_){let T=g/8+d/32,C=x/8+d/32;v=t.has(T),y=t.has(C),_=!v&&!y}}else v=!0,y=!0;let M=_||v,w=_||y,m=!1;M&&(m=f(g,d,_));let b=!1;w&&(b=f(x,d,_));let A=m||b;if(A)for(let T=0;T<3;T++){let C=g+T,I=x+T,P=l[C],N=l[C+3],F=l[I],k=l[I+3];l[u+T]=P<F?P:F,l[u+T+3]=N>k?N:k}return A}}}function pn(i,t,e,n,s){let r,o,a,l,c,h,f=1/e.direction.x,u=1/e.direction.y,d=1/e.direction.z,p=e.origin.x,S=e.origin.y,g=e.origin.z,x=t[i],_=t[i+3],v=t[i+1],y=t[i+3+1],M=t[i+2],w=t[i+3+2];return f>=0?(r=(x-p)*f,o=(_-p)*f):(r=(_-p)*f,o=(x-p)*f),u>=0?(a=(v-S)*u,l=(y-S)*u):(a=(y-S)*u,l=(v-S)*u),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),d>=0?(c=(M-g)*d,h=(w-g)*d):(c=(w-g)*d,h=(M-g)*d),r>h||c>o)?!1:((c>r||r!==r)&&(r=c),(h<o||o!==o)&&(o=h),r<=s&&o>=n)}function Tg(i,t,e,n,s,r,o,a){let{geometry:l,_indirectBuffer:c}=i;for(let h=n,f=n+s;h<f;h++){let u=c?c[h]:h;eo(l,t,e,u,r,o,a)}}function Ag(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:l}=i,c=1/0,h=null;for(let f=n,u=n+s;f<u;f++){let d;d=eo(a,t,e,l?l[f]:f,null,r,o),d&&d.distance<c&&(h=d,c=d.distance)}return h}function Eg(i,t,e,n,s,r,o){let{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=i,f=t+i;h<f;h++){let u;if(u=e.resolveTriangleIndex(h),Te(o,u*3,l,c),o.needsUpdate=!0,n(o,u,s,r))return!0}return!1}function Rg(i,t,e,n,s,r,o){Jt.setBuffer(i._roots[t]),pn(0,Jt.float32Array,n,r,o)&&Vf(0,i,e,n,s,r,o),Jt.clearBuffer()}function Vf(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Jt,h=i*2;if(ne(h,l)){let u=pe(i,c),d=_e(h,l);Mg(t,e,n,u,d,s,r,o)}else{let u=he(i);pn(u,a,n,r,o)&&Vf(u,t,e,n,s,r,o);let d=fe(i,c);pn(d,a,n,r,o)&&Vf(d,t,e,n,s,r,o)}}var wb=["x","y","z"];function Cg(i,t,e,n,s,r){Jt.setBuffer(i._roots[t]);let o=null;return pn(0,Jt.float32Array,n,s,r)&&(o=Gf(0,i,e,n,s,r)),Jt.clearBuffer(),o}function Gf(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Jt,c=i*2;if(ne(c,a)){let f=pe(i,l),u=_e(c,a);return Sg(t,e,n,f,u,s,r)}else{let f=Yr(i,l),u=wb[f],p=n.direction[u]>=0,S,g;p?(S=he(i),g=fe(i,l)):(S=fe(i,l),g=he(i));let _=pn(S,o,n,s,r)?Gf(S,t,e,n,s,r):null;if(_){let M=_.point[u];if(p?M<=o[g+f]:M>=o[g+f+3])return _}let y=pn(g,o,n,s,r)?Gf(g,t,e,n,s,r):null;return _&&y?_.distance<=y.distance?_:y:_||y||null}}var pu=new jt,no=new nn,io=new nn,ba=new Pt,Pg=new Ne,mu=new Ne;function Ig(i,t,e,n){Jt.setBuffer(i._roots[t]);let s=Hf(0,i,e,n);return Jt.clearBuffer(),s}function Hf(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Jt,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Pg.set(e.boundingBox.min,e.boundingBox.max,n),s=Pg),ne(l,o)){let h=t.geometry,f=h.index,u=h.attributes.position,d=e.index,p=e.attributes.position,S=pe(i,a),g=_e(l,o);if(ba.copy(n).invert(),e.boundsTree)return ve(i,r,mu),mu.matrix.copy(ba),mu.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:_=>mu.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(n),_.b.applyMatrix4(n),_.c.applyMatrix4(n),_.needsUpdate=!0;for(let v=S*3,y=(g+S)*3;v<y;v+=3)if(Te(io,v,f,u),io.needsUpdate=!0,_.intersectsTriangle(io))return!0;return!1}});{let x=ms(e);for(let _=S*3,v=(g+S)*3;_<v;_+=3){Te(no,_,f,u),no.a.applyMatrix4(ba),no.b.applyMatrix4(ba),no.c.applyMatrix4(ba),no.needsUpdate=!0;for(let y=0,M=x*3;y<M;y+=3)if(Te(io,y,d,p),io.needsUpdate=!0,no.intersectsTriangle(io))return!0}}}else{let h=he(i),f=fe(i,a);return ve(h,r,pu),!!(s.intersectsBox(pu)&&Hf(h,t,e,n,s)||(ve(f,r,pu),s.intersectsBox(pu)&&Hf(f,t,e,n,s)))}}var gu=new Pt,Wf=new Ne,wa=new Ne,Tb=new D,Ab=new D,Eb=new D,Rb=new D;function Lg(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Wf.set(t.boundingBox.min,t.boundingBox.max,e),Wf.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,f=t.index,u=bn.getPrimitive(),d=bn.getPrimitive(),p=Tb,S=Ab,g=null,x=null;s&&(g=Eb,x=Rb);let _=1/0,v=null,y=null;return gu.copy(e).invert(),wa.matrix.copy(gu),i.shapecast({boundsTraverseOrder:M=>Wf.distanceToBox(M),intersectsBounds:(M,w,m)=>m<_&&m<o?(w&&(wa.min.copy(M.min),wa.max.copy(M.max),wa.needsUpdate=!0),!0):!1,intersectsRange:(M,w)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:b=>wa.distanceToBox(b),intersectsBounds:(b,A,T)=>T<_&&T<o,intersectsRange:(b,A)=>{for(let T=b,C=b+A;T<C;T++){Te(d,3*T,f,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let I=M,P=M+w;I<P;I++){Te(u,3*I,c,l),u.needsUpdate=!0;let N=u.distanceToTriangle(d,p,g);if(N<_&&(S.copy(p),x&&x.copy(g),_=N,v=I,y=T),N<r)return!0}}}});{let m=ms(t);for(let b=0,A=m;b<A;b++){Te(d,3*b,f,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let T=M,C=M+w;T<C;T++){Te(u,3*T,c,l),u.needsUpdate=!0;let I=u.distanceToTriangle(d,p,g);if(I<_&&(S.copy(p),x&&x.copy(g),_=I,v=T,y=b),I<r)return!0}}}}}),bn.releasePrimitive(u),bn.releasePrimitive(d),_===1/0?null:(n.point?n.point.copy(S):n.point=S.clone(),n.distance=_,n.faceIndex=v,s&&(s.point?s.point.copy(x):s.point=x.clone(),s.point.applyMatrix4(gu),S.applyMatrix4(gu),s.distance=S.sub(s.point).length(),s.faceIndex=y),n)}function Dg(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,l,c=0,h=i._roots;for(let u=0,d=h.length;u<d;u++)r=h[u],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),f(0,c),c+=r.byteLength;function f(u,d,p=!1){let S=u*2;if(ne(S,a)){let g=pe(u,o),x=_e(S,a),_=1/0,v=1/0,y=1/0,M=-1/0,w=-1/0,m=-1/0;for(let b=g,A=g+x;b<A;b++){let T=3*i.resolveTriangleIndex(b);for(let C=0;C<3;C++){let I=T+C;I=n?n[I]:I;let P=s.getX(I),N=s.getY(I),F=s.getZ(I);P<_&&(_=P),P>M&&(M=P),N<v&&(v=N),N>w&&(w=N),F<y&&(y=F),F>m&&(m=F)}}return l[u+0]!==_||l[u+1]!==v||l[u+2]!==y||l[u+3]!==M||l[u+4]!==w||l[u+5]!==m?(l[u+0]=_,l[u+1]=v,l[u+2]=y,l[u+3]=M,l[u+4]=w,l[u+5]=m,!0):!1}else{let g=he(u),x=fe(u,o),_=p,v=!1,y=!1;if(t){if(!_){let T=g/8+d/32,C=x/8+d/32;v=t.has(T),y=t.has(C),_=!v&&!y}}else v=!0,y=!0;let M=_||v,w=_||y,m=!1;M&&(m=f(g,d,_));let b=!1;w&&(b=f(x,d,_));let A=m||b;if(A)for(let T=0;T<3;T++){let C=g+T,I=x+T,P=l[C],N=l[C+3],F=l[I],k=l[I+3];l[u+T]=P<F?P:F,l[u+T+3]=N>k?N:k}return A}}}function Ng(i,t,e,n,s,r,o){Jt.setBuffer(i._roots[t]),pn(0,Jt.float32Array,n,r,o)&&Xf(0,i,e,n,s,r,o),Jt.clearBuffer()}function Xf(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Jt,h=i*2;if(ne(h,l)){let u=pe(i,c),d=_e(h,l);Tg(t,e,n,u,d,s,r,o)}else{let u=he(i);pn(u,a,n,r,o)&&Xf(u,t,e,n,s,r,o);let d=fe(i,c);pn(d,a,n,r,o)&&Xf(d,t,e,n,s,r,o)}}var Cb=["x","y","z"];function Ug(i,t,e,n,s,r){Jt.setBuffer(i._roots[t]);let o=null;return pn(0,Jt.float32Array,n,s,r)&&(o=qf(0,i,e,n,s,r)),Jt.clearBuffer(),o}function qf(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Jt,c=i*2;if(ne(c,a)){let f=pe(i,l),u=_e(c,a);return Ag(t,e,n,f,u,s,r)}else{let f=Yr(i,l),u=Cb[f],p=n.direction[u]>=0,S,g;p?(S=he(i),g=fe(i,l)):(S=fe(i,l),g=he(i));let _=pn(S,o,n,s,r)?qf(S,t,e,n,s,r):null;if(_){let M=_.point[u];if(p?M<=o[g+f]:M>=o[g+f+3])return _}let y=pn(g,o,n,s,r)?qf(g,t,e,n,s,r):null;return _&&y?_.distance<=y.distance?_:y:_||y||null}}var xu=new jt,so=new nn,ro=new nn,Ta=new Pt,Fg=new Ne,_u=new Ne;function Bg(i,t,e,n){Jt.setBuffer(i._roots[t]);let s=Yf(0,i,e,n);return Jt.clearBuffer(),s}function Yf(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Jt,l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Fg.set(e.boundingBox.min,e.boundingBox.max,n),s=Fg),ne(l,o)){let h=t.geometry,f=h.index,u=h.attributes.position,d=e.index,p=e.attributes.position,S=pe(i,a),g=_e(l,o);if(Ta.copy(n).invert(),e.boundsTree)return ve(i,r,_u),_u.matrix.copy(Ta),_u.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:_=>_u.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(n),_.b.applyMatrix4(n),_.c.applyMatrix4(n),_.needsUpdate=!0;for(let v=S,y=g+S;v<y;v++)if(Te(ro,3*t.resolveTriangleIndex(v),f,u),ro.needsUpdate=!0,_.intersectsTriangle(ro))return!0;return!1}});{let x=ms(e);for(let _=S,v=g+S;_<v;_++){let y=t.resolveTriangleIndex(_);Te(so,3*y,f,u),so.a.applyMatrix4(Ta),so.b.applyMatrix4(Ta),so.c.applyMatrix4(Ta),so.needsUpdate=!0;for(let M=0,w=x*3;M<w;M+=3)if(Te(ro,M,d,p),ro.needsUpdate=!0,so.intersectsTriangle(ro))return!0}}}else{let h=he(i),f=fe(i,a);return ve(h,r,xu),!!(s.intersectsBox(xu)&&Yf(h,t,e,n,s)||(ve(f,r,xu),s.intersectsBox(xu)&&Yf(f,t,e,n,s)))}}var yu=new Pt,Zf=new Ne,Aa=new Ne,Pb=new D,Ib=new D,Lb=new D,Db=new D;function Og(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Zf.set(t.boundingBox.min,t.boundingBox.max,e),Zf.needsUpdate=!0;let a=i.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,f=t.index,u=bn.getPrimitive(),d=bn.getPrimitive(),p=Pb,S=Ib,g=null,x=null;s&&(g=Lb,x=Db);let _=1/0,v=null,y=null;return yu.copy(e).invert(),Aa.matrix.copy(yu),i.shapecast({boundsTraverseOrder:M=>Zf.distanceToBox(M),intersectsBounds:(M,w,m)=>m<_&&m<o?(w&&(Aa.min.copy(M.min),Aa.max.copy(M.max),Aa.needsUpdate=!0),!0):!1,intersectsRange:(M,w)=>{if(t.boundsTree){let m=t.boundsTree;return m.shapecast({boundsTraverseOrder:b=>Aa.distanceToBox(b),intersectsBounds:(b,A,T)=>T<_&&T<o,intersectsRange:(b,A)=>{for(let T=b,C=b+A;T<C;T++){let I=m.resolveTriangleIndex(T);Te(d,3*I,f,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let P=M,N=M+w;P<N;P++){let F=i.resolveTriangleIndex(P);Te(u,3*F,c,l),u.needsUpdate=!0;let k=u.distanceToTriangle(d,p,g);if(k<_&&(S.copy(p),x&&x.copy(g),_=k,v=P,y=T),k<r)return!0}}}})}else{let m=ms(t);for(let b=0,A=m;b<A;b++){Te(d,3*b,f,h),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let T=M,C=M+w;T<C;T++){let I=i.resolveTriangleIndex(T);Te(u,3*I,c,l),u.needsUpdate=!0;let P=u.distanceToTriangle(d,p,g);if(P<_&&(S.copy(p),x&&x.copy(g),_=P,v=T,y=b),P<r)return!0}}}}}),bn.releasePrimitive(u),bn.releasePrimitive(d),_===1/0?null:(n.point?n.point.copy(S):n.point=S.clone(),n.distance=_,n.faceIndex=v,s&&(s.point?s.point.copy(x):s.point=x.clone(),s.point.applyMatrix4(yu),S.applyMatrix4(yu),s.distance=S.sub(s.point).length(),s.faceIndex=y),n)}function Jf(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}var vu=new Ne,Mu=new Vi,zg=new D,kg=new Pt,Vg=new D,$f=["getX","getY","getZ"],Su=class i extends cu{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=s.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let a=new i(e,{...n,[xa]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=e.getIndex();if(c===null){let h=new we(t.index,1,!1);e.setIndex(h)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a;function l(c){for(let h=0;h<c.length;h++){let f=c[h],u=new Uint32Array(f),d=new Uint16Array(f);for(let p=0,S=f.byteLength/32;p<S;p++){let g=8*p,x=2*g;ne(x,d)||(u[g+6]=u[g+6]/8-p)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=(r?r[t]:t)*3,h=c+0,f=c+1,u=c+2;a&&(h=a[h],f=a[f],u=a[u]);for(let d=0;d<3;d++){let p=o[$f[d]](h),S=o[$f[d]](f),g=o[$f[d]](u),x=p;S<x&&(x=S),g<x&&(x=g);let _=p;S>_&&(_=S),g>_&&(_=g),e[n+d]=x,e[n+d+3]=_}return e}computePrimitiveBounds(t,e,n){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,l=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=o.array,h=o.offset||0,f=3;o.isInterleavedBufferAttribute&&(f=o.data.stride);let u=["getX","getY","getZ"],d=n.offset;for(let p=t,S=t+e;p<S;p++){let x=(r?r[p]:p)*3,_=(p-d)*6,v=x+0,y=x+1,M=x+2;a&&(v=a[v],y=a[y],M=a[M]),l||(v=v*f+h,y=y*f+h,M=M*f+h);for(let w=0;w<3;w++){let m,b,A;l?(m=o[u[w]](v),b=o[u[w]](y),A=o[u[w]](M)):(m=c[v+w],b=c[y+w],A=c[M+w]);let T=m;b<T&&(T=b),A<T&&(T=A);let C=m;b>C&&(C=b),A>C&&(C=A);let I=(C-T)/2,P=w*2;n[_+P+0]=T+I,n[_+P+1]=I+(Math.abs(T)+I)*qr}}return n}raycastObject3D(t,e,n=[]){let{material:s}=t;if(s===void 0)return;kg.copy(t.matrixWorld).invert(),Mu.copy(e.ray).applyMatrix4(kg),Vg.setFromMatrixScale(t.matrixWorld),zg.copy(Mu.direction).multiply(Vg);let r=zg.length(),o=e.near/r,a=e.far/r;if(e.firstHitOnly===!0){let l=this.raycastFirst(Mu,s,o,a);l=Jf(l,t,e),l&&n.push(l)}else{let l=this.raycast(Mu,s,o,a);for(let c=0,h=l.length;c<h;c++){let f=Jf(l[c],t,e);f&&n.push(f)}}return n}refit(t=null){return(this.indirect?Dg:wg)(this,t)}raycast(t,e=li,n=0,s=1/0){let r=this._roots,o=[],a=this.indirect?Ng:Rg;for(let l=0,c=r.length;l<c;l++)a(this,l,e,t,o,n,s);return o}raycastFirst(t,e=li,n=0,s=1/0){let r=this._roots,o=null,a=this.indirect?Ug:Cg;for(let l=0,c=r.length;l<c;l++){let h=a(this,l,e,t,n,s);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(t,e){let n=!1,s=this._roots,r=this.indirect?Bg:Ig;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){let e=bn.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?Eg:bg});return bn.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=bn.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=bn.getPrimitive(),h=t.geometry.index,f=t.geometry.attributes.position;if(r){if(!(t instanceof i))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let u=(d,p,S,g,x,_,v,y)=>{for(let M=S,w=S+g;M<w;M++){let m=t.resolveTriangleIndex(M);Te(c,m*3,h,f),c.a.applyMatrix4(e),c.b.applyMatrix4(e),c.c.applyMatrix4(e),c.needsUpdate=!0;for(let b=d,A=d+p;b<A;b++){let T=this.resolveTriangleIndex(b);if(Te(o,T*3,a,l),o.needsUpdate=!0,r(o,c,T,m,x,_,v,y))return!0}}return!1};if(s){let d=s;s=function(p,S,g,x,_,v,y,M){return d(p,S,g,x,_,v,y,M)?!0:u(p,S,g,x,_,v,y,M)}}else s=u}return super.bvhcast(t,e,{intersectsRanges:s})}intersectsBox(t,e){return vu.set(t.min,t.max,e),vu.needsUpdate=!0,this.shapecast({intersectsBounds:n=>vu.intersectsBox(n),intersectsTriangle:n=>vu.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?Og:Lg)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return mg(this,t,e,n,s)}};var TC=parseInt("188")>=166,oo={Mesh:Qt.prototype.raycast,Line:is.prototype.raycast,LineSegments:Cr.prototype.raycast,LineLoop:Pr.prototype.raycast,Points:Ir.prototype.raycast,BatchedMesh:zo.prototype.raycast},sn=new Qt,bu=[];function Gg(i,t){if(this.isBatchedMesh)Nb.call(this,i,t);else{let{geometry:e}=this;if(e.boundsTree)e.boundsTree.raycastObject3D(this,i,t);else{let n;if(this instanceof Qt)n=oo.Mesh;else if(this instanceof Cr)n=oo.LineSegments;else if(this instanceof Pr)n=oo.LineLoop;else if(this instanceof is)n=oo.Line;else if(this instanceof Ir)n=oo.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,i,t)}}}function Nb(i,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,r=this.matrixWorld;sn.material=this.material,sn.geometry=this.geometry;let o=sn.geometry.boundsTree,a=sn.geometry.drawRange;sn.geometry.boundingSphere===null&&(sn.geometry.boundingSphere=new ze);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let h=n[l].geometryIndex;if(sn.geometry.boundsTree=e[h],this.getMatrixAt(l,sn.matrixWorld).premultiply(r),!sn.geometry.boundsTree){this.getBoundingBoxAt(h,sn.geometry.boundingBox),this.getBoundingSphereAt(h,sn.geometry.boundingSphere);let f=s[h];sn.geometry.setDrawRange(f.start,f.count)}sn.raycast(i,bu);for(let f=0,u=bu.length;f<u;f++){let d=bu[f];d.object=this,d.batchId=l,t.push(d)}bu.length=0}sn.geometry.boundsTree=o,sn.geometry.drawRange=a,sn.material=null,sn.geometry=null}else oo.BatchedMesh.call(this,i,t)}var Ub={area:0,text:1,arrow:2,scatter:3,pin:4},Hg=i=>i.kind==="shape"?i.solid?3:0:Ub[i.kind];function wu(i){let t=i.filter(e=>Number.isFinite(e.z)).sort((e,n)=>e.z-n.z);for(let e of i)if(!Number.isFinite(e.z)){let n=t.length;for(;n&&Hg(t[n-1])>Hg(e);)n--;t.splice(n,0,e)}return t.forEach((e,n)=>{e.z=n}),t}function Wg(i,t,e,n){let s=wu(i),r=s.indexOf(t),o=s.length-1;if(e==="front")return r<o?o:null;if(e==="back")return r>0?0:null;let a=e==="up"?1:-1;for(let l=r+a;l>=0&&l<=o;l+=a)if(n(t,s[l]))return l;return null}function Xg(i,t,e){let n=wu(i);n.splice(n.indexOf(t),1),n.splice(e,0,t),n.forEach((s,r)=>{s.z=r})}var Kf={arrow:"\u05D7\u05E6\u05D9\u05DD",area:"\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05E0\u05D9\u05DD",shape:"\u05E6\u05D5\u05E8\u05D5\u05EA",tree:"\u05E2\u05E6\u05D9\u05DD",man:"\u05D0\u05E0\u05E9\u05D9\u05DD",pin:"\u05D0\u05D9\u05D9\u05E7\u05D5\u05E0\u05D9\u05DD",text:"\u05D8\u05E7\u05E1\u05D8\u05D9\u05DD"},qg="m:",Tu=i=>"d:"+(i.kind==="scatter"?i.what:i.kind),Hs=(i,t)=>!!(t&&t[Tu(i)]);function Yg(i,t={}){let e=i.layers.map(s=>!!t["m:"+s]),n=!!t[qg];return(s,r=-1)=>r<0&&!s.layers.length?n:r>=0&&e[r]||s.layers.some(o=>e[o])}function Zg(i){let t=new Set,e=(n,s)=>{s>=0&&t.add(s),n.layers.forEach(r=>t.add(r)),s<0&&!n.layers.length&&t.add(-1)};return i.faces.forEach(n=>e(i.parts[n.part],n.layer)),i.parts.forEach(n=>{n.edgeLayers&&n.edgeLayers.forEach(s=>e(n,s))}),[...i.layers.map((n,s)=>[s,"m:"+n,n]),[-1,qg,"\u05DC\u05DC\u05D0 \u05E9\u05DB\u05D1\u05D4"]].filter(n=>t.has(n[0])).map(n=>n.slice(1))}var Fb=new Float64Array(1),PC=new Int32Array(Fb.buffer);function Jg(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,o;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)o=s.array;else{o=new Float64Array(r*3);for(let M=0;M<r;M++)o[3*M+0]=s.getX(M),o[3*M+1]=s.getY(M),o[3*M+2]=s.getZ(M)}let a=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let M=0;M<c;M++){let w=9*M,m=o[w+0],b=o[w+1],A=o[w+2],T=o[w+3],C=o[w+4],I=o[w+5],P=o[w+6],N=o[w+7],F=o[w+8],k=P-T,z=N-C,Y=F-I,W=m-T,K=b-C,ot=A-I,_t=z*ot-Y*K,Vt=Y*W-k*ot,Z=k*K-z*W,it=1/(Math.sqrt(_t*_t+Vt*Vt+Z*Z)||1);h[3*M+0]=_t*it,h[3*M+1]=Vt*it,h[3*M+2]=Z*it}let f=new Int32Array(r),u=new Float64Array(r*3),d=1;for(;d<r*2;)d<<=1;let p=d-1,S=new Int32Array(d),g=0;for(let M=0;M<r;M++){let w=3*M,m=Math.trunc(o[w+0]*l),b=Math.trunc(o[w+1]*l),A=Math.trunc(o[w+2]*l),T=(Math.imul(m,73856093)^Math.imul(b,19349663)^Math.imul(A,83492791))&p;for(;;){let C=S[T];if(C===0){let P=3*g;u[P+0]=m,u[P+1]=b,u[P+2]=A,S[T]=g+1,f[M]=g++;break}let I=3*(C-1);if(u[I+0]===m&&u[I+1]===b&&u[I+2]===A){f[M]=C-1;break}T=T+1&p}}let x=new Int32Array(g+1);for(let M=0;M<r;M++)x[f[M]+1]++;for(let M=0;M<g;M++)x[M+1]+=x[M];let _=new Int32Array(r),v=x.slice(0,g);for(let M=0;M<c;M++){let w=3*M;_[v[f[w+0]]++]=M,_[v[f[w+1]]++]=M,_[v[f[w+2]]++]=M}let y=new Float32Array(r*3);for(let M=0;M<c;M++){let w=3*M,m=h[w+0],b=h[w+1],A=h[w+2];for(let T=0;T<3;T++){let C=w+T,I=f[C],P=0,N=0,F=0;for(let z=x[I],Y=x[I+1];z<Y;z++){let W=3*_[z],K=h[W+0],ot=h[W+1],_t=h[W+2];m*K+b*ot+A*_t>a&&(P+=K,N+=ot,F+=_t)}let k=1/(Math.sqrt(P*P+N*N+F*F)||1);y[3*C+0]=P*k,y[3*C+1]=N*k,y[3*C+2]=F*k}}return n.setAttribute("normal",new we(y,3,!1)),n}var ao=(i,t,e)=>new D(i,t,e);function jg(i){let t=[0];for(let s=1;s<i.length;s++)t.push(t[s-1]+i[s].distanceTo(i[s-1]));let e=t[t.length-1],n=s=>{let r=1;for(;r<i.length-1&&t[r]<=s*e;)r++;return r};return{getLength:()=>e,getPointAt:s=>{let r=n(s);return i[r-1].clone().lerp(i[r],(s*e-t[r-1])/(t[r]-t[r-1]))},getTangentAt:s=>{let r=n(s);return i[r].clone().sub(i[r-1]).normalize()}}}var gs=(i,t)=>i.straight||(i.pts[t][3]?i.pts[t][3]===1:i.kind==="area");function Qf(i,t,e,n){let s=i.length,r=[];return i.forEach((o,a)=>{if(t[a]||!e||s<3||!n&&(!a||a===s-1))return r.push(o);let l=i[(a+s-1)%s],c=i[(a+1)%s],h=Math.min(o.distanceTo(l),o.distanceTo(c))/2*e;if(h<.001)return r.push(o);let f=o.clone().addScaledVector(l.clone().sub(o).normalize(),h),u=o.clone().addScaledVector(c.clone().sub(o).normalize(),h);for(let d=0;d<=16;d++){let p=d/16;r.push(f.clone().multiplyScalar((1-p)*(1-p)).addScaledVector(o,2*p*(1-p)).addScaledVector(u,p*p))}}),r.filter((o,a)=>!a||o.distanceTo(r[a-1])>.001)}function td({pts:i,w:t,heads:e,from:n,to:s,flat:r,lift:o,grow:a=0}){if(i.length<2)return null;let l=jg(i),c=l.getLength(),h=Math.min(t*1.25,c*.3),f=h*1.75,u=e===2?f:0,d=e?c-f:c,p=t/2+a,S=[],g=[],x=[],_=[],v=new Bt,y=ao(0,1,0),M=P=>{if(r)return r.clone();let N=P.clone().cross(y).setY(0);return N.lengthSq()<1e-8?ao(1,0,0):N.normalize()},w=(P,N,F,k)=>{let z=zr.clamp(P/c,0,1),Y=l.getTangentAt(z),W=l.getPointAt(z).addScaledVector(Y,P-z*c);W.y+=o,k=k||M(Y),v.lerpColors(n,s,Math.min(1,(e===2?Math.abs(z-.5)*2:z)*1.2));for(let K of[-1,1])S.push(W.x+k.x*N*K,W.y+k.y*N*K,W.z+k.z*N*K),g.push(v.r,v.g,v.b),x.push((P-u)/t,K*N/t,F?1:0)},m=P=>{let N=S.length/3;P.forEach(F=>w(...F));for(let F=1;F<P.length;F++){let k=N+F*2;_.push(k-2,k-1,k,k-1,k+1,k)}},b=[],A=[],T=0;for(let P=1;P<i.length-1;P++){if(T+=i[P].distanceTo(i[P-1]),T<=u||T>=d)continue;let N=M(i[P].clone().sub(i[P-1]).normalize()),F=M(i[P+1].clone().sub(i[P]).normalize()),k=N.clone().add(F),z=Math.sqrt(Math.max(0,(1+N.dot(F))/2));if(z<.3){b.push([T-.001,p,!1,N],[T+.001,p,!1,F]),A.push([T,p]);continue}b.push([T,p,!1,k.normalize().multiplyScalar(1/z)]),A.push([T,p*Math.sqrt(1-z*z)/z])}let C=P=>A.every(([N,F])=>Math.abs(P-N)>F+.001);for(let P=0;P<=40;P++){let N=u+(d-u)*P/40;(!P||P===40||C(N))&&b.push([N,p,!1])}a&&(e||b.push([c+a,p,!1]),e!==2&&b.push([-a,p,!1])),m(b.sort((P,N)=>P[0]-N[0])),e&&m([[d-a,h+a*1.9,!0],[c+a*2,.001,!0]]),e===2&&m([[-a*2,.001,!0],[u+a,h+a*1.9,!0]]);let I=new xe;return I.setAttribute("position",new Xt(S,3)),I.setAttribute("color",new Xt(g,3)),I.setAttribute("ds",new Xt(x,3)),I.setIndex(_),I}var Bb=i=>{let t=2166136261;for(let e of i)t=Math.imul(t^e.charCodeAt(0),16777619);return()=>(t=Math.imul(t^t>>>15,2246822507)+2654435769|0,(t>>>0)/4294967296)};function Qg(i,t){let e=Bb(i.id),n=i.what==="tree",s=[],r=t.length>1?jg(t.filter((f,u)=>!u||f.distanceTo(t[u-1])>.001)):null,o=r?r.getLength():0,a=o?Math.min(1500,Math.max(1,Math.round(o/i.gap))):0;for(let f=0;f<=a;f++){let u=a?r.getPointAt(f/a):t[0].clone(),d=a?i.gap:0;n?(u.x+=(e()-.5)*d*.15,u.z+=(e()-.5)*d*.15):(u.x+=(e()-.5)*d*1.6,u.z+=(e()-.5)*d*1.6),s.push(new Pt().compose(u,new Zn().setFromAxisAngle(ao(0,1,0),e()*6.28),ao(1,1,1).multiplyScalar(i.h*(n?.8+e()*.4:.93+e()*.14))))}let l=(f,u,d,p)=>new qo(p,2).translate(f,u,d),c=(f,u,d,p,S,g)=>new Ps(d,p,S,7).rotateX(g*3).translate(f,u,0);return(n?[[new Ps(.022,.026,.5,8).translate(0,.25,0),!1],[new Yo(.29,22,16).translate(0,.71,0),!0]]:[[c(-.055,.24,.032,.024,.48,.05),!0],[c(.055,.24,.032,.024,.48,-.05),!0],[new Ps(.1,.068,.37,10).scale(1,1,.62).translate(0,.645,0),!0],[l(0,.845,0,.082).scale(1,1,.62).translate(0,-.03,0),!0],[l(0,.93,0,.062),!0],[c(-.118,.64,.026,.02,.36,-.06),!0],[c(.118,.64,.026,.02,.36,.06),!0]]).map(([f,u])=>{let d=new Bo(f,new ai({color:u?i.color:"#5d524a"}),s.length);return s.forEach((p,S)=>d.setMatrixAt(S,p)),d.castShadow=d.receiveShadow=!0,d})}function t0(i,t,e,n,s){let r=document.createElement("canvas"),o=r.getContext("2d"),a=160,l=`600 ${a}px "Segoe UI",Arial,sans-serif`;o.font=l,r.width=Math.min(8e3,Math.ceil(o.measureText(i.text).width)+40),r.height=a*1.4,o.font=l,o.textAlign="center",o.textBaseline="middle",o.direction=/[\u0590-\u06ff]/.test(i.text)?"rtl":"ltr",o.fillStyle="#fff",o.fillText(i.text,r.width/2,r.height/2,r.width);let c=e.clone().sub(t).setY(0);if(c.lengthSq()<1e-6)return null;c.normalize(),c.dot(n)<0&&c.negate();let h=ao(0,1,0),f=new Cs(r);f.anisotropy=8;let u=new Qt(new Hi(s*1.4*r.width/r.height,s*1.4),new ai({map:f,color:i.color,transparent:!0,depthWrite:!1}));return u.matrixAutoUpdate=!1,u.matrix.makeBasis(c,h.clone().cross(c),h).setPosition(t.clone().lerp(e,.5)),u.receiveShadow=!0,u}var Pi=(i,t,e,n)=>{i.beginPath(),i.arc(t,e,n,0,7),i.fill()},Ea=(i,t)=>i.fill(new Path2D(t),"evenodd"),Au=(i,t,e)=>{i.lineWidth=e,i.lineJoin="round",i.stroke(new Path2D(t))},$g=(i,t)=>{let e=62,n=()=>(i.font=`700 ${e}px "Segoe UI",Arial,sans-serif`,i.measureText(t)),s=n();s.width>78&&(e*=78/s.width,s=n()),i.textAlign="center",i.textBaseline="alphabetic",i.fillText(t,0,(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2)},Eu={},ed=i=>Promise.all((i||[]).filter(t=>!Eu[t.id]).map(t=>new Promise(e=>{let n=new Image;n.onload=()=>{Eu[t.id]={i:n,tint:t.tint},e()},n.onerror=e,n.src=t.src})));async function e0(i){let t=await new Promise((d,p)=>{let S=new FileReader;S.onload=()=>d(S.result),S.onerror=p,S.readAsDataURL(i)}),e=await new Promise((d,p)=>{let S=new Image;S.onload=()=>d(S),S.onerror=p,S.src=t}),n=160,s=document.createElement("canvas"),r=s.getContext("2d"),o=e.naturalWidth||n,a=e.naturalHeight||n,l=n/Math.max(o,a);s.width=s.height=n,r.drawImage(e,(n-o*l)/2,(n-a*l)/2,o*l,a*l);let c=r.getImageData((n-o*l)/2,(n-a*l)/2,Math.max(1,Math.floor(o*l)),Math.max(1,Math.floor(a*l))).data,h=0,f=[255,255,255],u=[0,0,0];for(let d=0;d<c.length;d+=4)if(c[d+3]<30)h++;else if(c[d+3]>200)for(let p=0;p<3;p++)f[p]=Math.min(f[p],c[d+p]),u[p]=Math.max(u[p],c[d+p]);return{name:i.name.replace(/\.[^.]*$/,"").slice(0,40),src:s.toDataURL("image/png"),tint:h>c.length/4*.05&&u.every((d,p)=>d-f[p]<40)}}function Ob(i,{i:t,tint:e},n){if(!e){i.beginPath(),i.arc(0,0,53,0,7),i.clip(),i.drawImage(t,-53,-53,106,106);return}let s=document.createElement("canvas"),r=s.getContext("2d");s.width=s.height=160,r.drawImage(t,0,0),r.globalCompositeOperation="source-in",r.fillStyle=n,r.fillRect(0,0,160,160),i.drawImage(s,-36,-36,72,72)}var lo={person:["\u05D0\u05D3\u05DD",i=>{Pi(i,0,-24,9),Pi(i,0,-3,10),i.fillRect(-10,-3,20,17),i.fillRect(-8,8,7,26),i.fillRect(1,8,7,26)}],car:["\u05E8\u05DB\u05D1",i=>{i.beginPath(),[[-31,12],[-31,-1],[-20,-4],[-11,-17],[12,-17],[21,-4],[31,0],[31,12]].forEach((t,e)=>e?i.lineTo(...t):i.moveTo(...t)),i.fill(),Pi(i,-17,13,7.5),Pi(i,17,13,7.5)}],tree:["\u05E2\u05E5",i=>{Pi(i,0,-16,14),Pi(i,-12,-3,12),Pi(i,12,-3,12),i.fillRect(-3,2,6,28)}],sun:["\u05E9\u05DE\u05E9",i=>{Pi(i,0,0,13);for(let t=0;t<8;t++){let e=t*Math.PI/4;i.beginPath(),i.moveTo(20*Math.cos(e),20*Math.sin(e)),i.lineTo(29*Math.cos(e),29*Math.sin(e)),i.stroke()}}],wind:["\u05E8\u05D5\u05D7",i=>{for(let[t,e,n]of[[-9,12,9],[3,20,9]])i.beginPath(),i.moveTo(-28,t),i.lineTo(e,t),i.arc(e,t-n,n,Math.PI/2,-Math.PI*.8,!0),i.stroke();i.beginPath(),i.moveTo(-28,15),i.lineTo(8,15),i.arc(8,23,8,-Math.PI/2,Math.PI*.7),i.stroke()}],entry:["\u05DB\u05E0\u05D9\u05E1\u05D4",i=>{i.beginPath(),[[-22,-13],[0,20],[22,-13]].forEach((t,e)=>e?i.lineTo(...t):i.moveTo(...t)),i.closePath(),i.fill()}],bus:["\u05D0\u05D5\u05D8\u05D5\u05D1\u05D5\u05E1",i=>{Ea(i,"M-27-19H27a4 4 0 0 1 4 4V13H-31V-15a4 4 0 0 1 4-4zM-25-13V-1H-11V-13zM-7-13V-1H7V-13zM11-13V-1H25V-13z"),Pi(i,-17,14,6.5),Pi(i,17,14,6.5)}],train:["\u05E8\u05DB\u05D1\u05EA",i=>{Ea(i,"M-11-29H11a9 9 0 0 1 9 9V9a9 9 0 0 1-9 9H-11a9 9 0 0 1-9-9V-20a9 9 0 0 1 9-9zM-13-20V-4H13V-20zM-14 7a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0zM7 7a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0z"),Au(i,"M-9 20L-17 30M9 20L17 30M-13 25H13",4)}],bike:["\u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD",i=>Au(i,"M-30 9a11 11 0 1 0 22 0a11 11 0 1 0-22 0zM8 9a11 11 0 1 0 22 0a11 11 0 1 0-22 0zM-19 9L-9-9H12L0 9H-19M-11-15L0 9M19 9L10-18H18M-16-16H-6",4)],moto:["\u05D0\u05D5\u05E4\u05E0\u05D5\u05E2",i=>{Au(i,"M-29 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0zM11 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0zM20 12L8-19H0",5),Ea(i,"M-30-7H-9L-3-12H11L15 0L5 12H-8L-15 1H-26z")}],leaf:["\u05E2\u05DC\u05D4",i=>{Ea(i,"M-17 19C-32-10-6-27 27-27C28 6 10 28-12 20L9-7z"),Au(i,"M-13 18L-23 29",5)}],building:["\u05D1\u05E0\u05D9\u05D9\u05DF",i=>Ea(i,"M-18-29H18V28H5V15H-5V28H-18zM-11-22V-15H-4V-22zM4-22V-15H11V-22zM-11-10V-3H-4V-10zM4-10V-3H11V-10zM-11 2V9H-4V2zM4 2V9H11V2z")],star:["\u05DB\u05D5\u05DB\u05D1",i=>{i.beginPath();for(let t=0;t<10;t++){let e=t*Math.PI/5-Math.PI/2,n=t%2?13:32;i.lineTo(n*Math.cos(e),2+n*Math.sin(e))}i.closePath(),i.fill()}],money:["\u05DB\u05E1\u05E3",i=>$g(i,"\u20AA")],letter:["\u05D0\u05D5\u05EA",(i,t)=>$g(i,t.letter||"\u05D0")]},jf=i=>{let t=parseInt(i.slice(1),16);return(t>>16)*.3+(t>>8&255)*.59+(t&255)*.11>170};function Ru(i,t){let e=i.fill||(t?i.color:"#ffffff"),n=i.line||(t?"#ffffff":i.color),s=[!i.noFill&&e,!i.noLine&&n,i.color,"#1f2a33"].find(r=>r&&!jf(r));return{fill:e,line:n,sign:i.noFill||jf(e)?!i.noLine&&!jf(n)?n:s:"#ffffff",stem:s}}function Cu(i,t,{fill:e,line:n,sign:s,letter:r}){i.save(),i.translate(i.canvas.width/2,i.canvas.height/2),i.scale(i.canvas.width/128,i.canvas.width/128),i.beginPath(),i.arc(0,0,57,0,7),e&&(i.fillStyle=e,i.fill()),n&&(i.lineWidth=4,i.strokeStyle=n,i.stroke()),i.fillStyle=i.strokeStyle=s,i.lineWidth=5,i.lineCap="round",lo[t]?lo[t][1](i,{letter:r}):Eu[t]&&Ob(i,Eu[t],s),i.restore()}var Kg=(i,t=0)=>Array.from({length:i},(e,n)=>[Math.cos(t+n*2*Math.PI/i)/2,Math.sin(t+n*2*Math.PI/i)/2]),nd={rect:["\u05DE\u05DC\u05D1\u05DF",[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]],circle:["\u05E2\u05D9\u05D2\u05D5\u05DC",Kg(72)],tri:["\u05DE\u05E9\u05D5\u05DC\u05E9",[[-.5,-.433],[.5,-.433],[0,.433]]],hex:["\u05DE\u05E9\u05D5\u05E9\u05D4",Kg(6)],half:["\u05D7\u05E6\u05D9 \u05E2\u05D9\u05D2\u05D5\u05DC",Array.from({length:37},(i,t)=>[Math.cos(t*Math.PI/36)/2,Math.sin(t*Math.PI/36)/2-.2])],cross:["\u05E4\u05DC\u05D5\u05E1",[[-.17,-.5],[.17,-.5],[.17,-.17],[.5,-.17],[.5,.17],[.17,.17],[.17,.5],[-.17,.5],[-.17,.17],[-.5,.17],[-.5,-.17],[-.17,-.17]]]},n0={flat:"\u05D9\u05E9\u05E8",point:"\u05DE\u05D7\u05D5\u05D3\u05D3",dome:"\u05DB\u05D9\u05E4\u05D4"};function i0(i,t,e,n){let s=(i.rot||0)*Math.PI/180,r=Math.cos(s),o=Math.sin(s),a=nd[i.shape][1].map(([_,v])=>(_*=i.w,v*=i.d,[_*r-v*o,_*o+v*r])),l=a.length,c=(_,v,y)=>ao(t.x+a[_%l][0]*v,t.y+y,t.z-a[_%l][1]*v),h=Ls.triangulateShape(a.map(_=>new vt(..._)),[]),f=[],u=[],d=(_,...v)=>v.forEach(y=>_.push(y.x,y.y,y.z)),p=i.solid?i.top==="point"?[[1,0],[0,i.h]]:i.top==="dome"?Array.from({length:13},(_,v)=>[Math.cos(v*Math.PI/24),Math.sin(v*Math.PI/24)*i.h]):[[1,0],[1,i.h]]:[[1,e]],[S,g]=p[p.length-1];if(S>.01)for(let _ of h)d(f,..._.map(v=>c(v,S,g)));for(let _=0;_<l;_++)d(u,c(_,1,p[0][1]),c(_+1,1,p[0][1])),i.solid&&S>.01&&d(u,c(_,S,g),c(_+1,S,g));if(i.solid){let _=[];for(let v=0;v<p.length-1;v++){let[y,M]=p[v],[w,m]=p[v+1];_.push(a.map((b,A)=>{let T=c(A,y,M),C=c(A+1,y,M),I=c(A+1,w,m),P=c(A,w,m);return d(f,T,C,P),w>.01&&d(f,C,I,P),C.clone().sub(T).cross(P.clone().sub(T)).dot(n(T))<0}))}for(let v=0;v<l;v++){let y=a[(v+l-1)%l],M=a[v],w=a[(v+1)%l],m=[M[0]-y[0],M[1]-y[1]],b=[w[0]-M[0],w[1]-M[1]],A=Math.abs(Math.atan2(m[0]*b[1]-m[1]*b[0],m[0]*b[0]+m[1]*b[1]))>.4;_.forEach((T,C)=>{(A||T[v]!==T[(v+l-1)%l])&&d(u,c(v,...p[C]),c(v,...p[C+1])),C&&T[v]!==_[C-1][v]&&d(u,c(v,...p[C]),c(v+1,...p[C]))})}}let x=new xe;return x.setAttribute("position",new Xt(f,3)),{body:Jg(x,.5),lines:u}}var te=(i,t,e)=>new D(i,t,e),Ii=i=>new Bt(i),xs=Ii("#ffffff"),zb=`varying vec2 v;uniform sampler2D dep,nor;uniform mat4 P,Pi;uniform float radius,seed,rows;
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
  gl_FragColor=vec4(o/8.*keep,0.,0.,1.);}`,Pu=(i,t)=>{let e=1,n=0;for(;i;)e/=t,n+=e*(i%t),i=Math.floor(i/t);return n},kb=192,Iu=class{constructor(t){this.cv=t,this.gl=new qc({canvas:t,preserveDrawingBuffer:!0}),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=Ds,this.scene=new br,this.scene.background=xs.clone(),this.sun=new jo(16777215,1),this.sun.castShadow=!0;let e=this.gl.capabilities.maxTextureSize>=8192?4096:2048;this.sun.shadow.mapSize.set(e,e),this.amb=new Qo(16777215,1),this.scene.add(this.sun,this.sun.target,this.amb),this.base=new yi,this.marks=new yi,this.scene.add(this.base,this.marks),this.ray=new ea,this.n=0,this.samples=this.max=+new URLSearchParams(location.search).get("n")||kb;let n="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";this.blend=new fn({depthTest:!1,vertexShader:n,uniforms:{a:{value:null},b:{value:null},k:{value:1}},fragmentShader:"varying vec2 v;uniform sampler2D a,b;uniform float k;void main(){gl_FragColor=mix(texture2D(a,v),texture2D(b,v),k);}"}),this.out=new fn({depthTest:!1,vertexShader:n,uniforms:{a:{value:null},fade:{value:1}},fragmentShader:`varying vec2 v;uniform sampler2D a;uniform float fade;void main(){float s=1.42-1.12*fade,f=fade>0.?smoothstep(s,s+.18+.24*fade,length((v-.5)*2.)):0.;gl_FragColor=vec4(mix(min(texture2D(a,v).rgb,1.),vec3(1.),f),1.);
#include <colorspace_fragment>
}`}),this.solid=new br,this.aoU={aoMap:{value:null},aoRes:{value:new vt(1,1)},aoK:{value:0}},this.solidU={solidMap:{value:null},solidRes:this.aoU.aoRes},this.aoMat=new fn({depthTest:!1,vertexShader:n,fragmentShader:zb,uniforms:{dep:{value:null},nor:{value:null},P:{value:null},Pi:{value:null},radius:{value:1},seed:{value:0},rows:{value:1}}}),this.quad=new Qc(this.blend),this.acc=[]}dispose(t){t.traverse(e=>{e.isInstancedMesh&&e.dispose(),!e.isSprite&&e.geometry&&e.geometry.dispose(),e.material&&(e.material.map&&e.material.map.dispose(),e.material.dispose())}),t.clear()}flat(t){let e=t.onBeforeCompile,n=t.customProgramCacheKey();return Object.assign(t,{transparent:!0,depthTest:!1,depthWrite:!1}),t.onBeforeCompile=s=>{e.call(t,s),Object.assign(s.uniforms,this.solidU),s.fragmentShader=`uniform sampler2D solidMap;uniform vec2 solidRes;
`+s.fragmentShader.replace("void main() {",`void main() {
if(gl_FragCoord.z>texture2D(solidMap,gl_FragCoord.xy/solidRes).r)discard;`)},t.customProgramCacheKey=()=>"flat"+n,t}shaded(t,e){return t.onBeforeCompile=n=>{Object.assign(n.uniforms,this.aoU),n.fragmentShader=`uniform sampler2D aoMap;uniform vec2 aoRes;uniform float aoK;
`+n.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
{float o=aoK*texture2D(aoMap,gl_FragCoord.xy/aoRes).r;gl_FragColor.rgb*=exp(-o*vec3(2.1,2.2,2.25));}`),e&&e(n)},t.customProgramCacheKey=()=>"ao"+!!e,t}setModel(t){this.m=t;let e=new xe;e.setAttribute("position",new we(t.pos,3)),this.pick=null,t.tris&&(e.boundsTree=new Su(e),this.pick=new Qt(e,new ns({side:Ue})),this.pick.raycast=Gg),this.diag=t.tris?Math.hypot(t.max[0]-t.min[0],t.max[1]-t.min[1],t.max[2]-t.min[2]):100}setCamera(t){this.camData=t;let e=.0254,n=this.m.origin,s=f=>te(f[0]*e-n[0],f[2]*e-n[2],-(f[1]*e-n[1])),r=s(t.eye),o=s(t.target),a=te(t.up[0],t.up[2],-t.up[1]),l=t.w/t.h,c=o.clone().sub(r).normalize(),h=this.m.tris?te(...[0,1,2].map(f=>(this.m.min[f]+this.m.max[f])/2)):te(0,0,0);if(t.persp){let f=r.distanceTo(h)+this.diag*2+10;this.cam=new yn(t.fov,l,Math.max(.1,f/2e4),f),this.cam.position.copy(r);let u=this.m.tris?Math.max(1,h.clone().sub(r).dot(c)):r.distanceTo(o);this.unit=2*Math.tan(t.fov*Math.PI/360)*u/100,this.focus=r.clone().addScaledVector(c,u)}else{let f=t.height*e/2,u=this.diag*1.5+10,d=r.clone().addScaledVector(c,h.clone().sub(r).dot(c)-u);this.cam=new Wi(-f*l,f*l,f,-f,.01,u*2),this.cam.position.copy(d),this.unit=2*f/100,this.focus=d.clone().addScaledVector(c,u)}this.cam.up.copy(a),this.cam.lookAt(this.cam.position.clone().add(c)),this.cam.updateMatrixWorld(),this.cam.updateProjectionMatrix(),this.dir=c,this.reset()}resize(t,e,n){this.W=Math.max(2,Math.round(t)),this.H=Math.max(2,Math.round(e)),this.gl.setPixelRatio(n),this.gl.setSize(this.W,this.H,!1);let s=this.gl.getDrawingBufferSize(new vt),r={type:Bn};[this.rt,this.pre,this.ao,...this.acc].forEach(o=>o&&o.dispose()),this.pre=new qe(s.x,s.y,{minFilter:ge,magFilter:ge,depthTexture:new oi(s.x,s.y,Pn)}),this.solidU.solidMap.value=this.pre.depthTexture,this.ao=new qe(s.x,s.y,{minFilter:ge,magFilter:ge,depthBuffer:!1}),this.aoU.aoMap.value=this.ao.texture,this.aoU.aoRes.value.copy(s),this.rt=new qe(s.x,s.y,r),this.acc=[0,1].map(()=>new qe(s.x,s.y,{...r,depthBuffer:!1})),this.reset()}reset(){this.n=0}look(t,e,n){let s=this.m.parts[t],r={},o=a=>{let l=n[a];l&&(r={...r,...l})};return s.alias?s.alias.forEach(o):s.key.split("/").reduce((a,l)=>{let c=a?a+"/"+l:l;return o(c),c},""),e!==null&&o(Ra(s,this.m.faces[e])),r}buildBase(t){let{m:e}=this,n=t.style,s=t.schemes[t.cur].paint,r=Object.fromEntries(t.fillTypes.map(_=>[_.id,_])),o=Yg(e,t.schemes[t.cur].hide);this.used=new Set,this.dispose(this.base),this.solid.children.forEach(_=>_.material.dispose()),this.solid.clear(),this.shift=[];let a=Ii(n.base),l=e.faces.map((_,v)=>{let y=this.look(_.part,v,s),M=Vu(y.t,r),w=o(e.parts[_.part],_.layer)?"h":y.m||"";return w!=="h"&&y.t&&this.used.add(y.t),{mode:w,top:M?Ii(M.color):n.materials&&_.color>=0?new Bt(_.color):a,grad:M&&M.grad}});this.info=l;let c=[0,0];for(let _=0;_<e.tris;_++){let v=l[e.triFace[_]].mode;v!=="h"&&c[v==="x"?1:0]++}let h=c.map(_=>({p:new Float32Array(_*9),c:new Float32Array(_*9),n:new Float32Array(_*9),i:0})),f=te(),u=te(),d=te(),p=a.clone().lerp(xs,.3),S=new Bt;for(let _=0;_<e.tris;_++){let v=e.faces[e.triFace[_]],y=l[e.triFace[_]];if(y.mode==="h")continue;let M=h[y.mode==="x"?1:0],w=e.parts[v.part],m=_*9;f.fromArray(e.pos,m),u.fromArray(e.pos,m+3).sub(f),d.fromArray(e.pos,m+6).sub(f),u.cross(d).normalize();for(let b=0;b<3;b++){for(let A=0;A<3;A++)M.p[M.i+A]=e.pos[m+b*3+A];u.toArray(M.n,M.i),S.copy(y.top),y.grad&&w.y1-w.y0>.3&&S.lerpColors(p,y.top,(e.pos[m+b*3+1]-w.y0)/(w.y1-w.y0)),S.toArray(M.c,M.i),M.i+=3}}h.forEach((_,v)=>{if(!_.i)return;let y=new xe;y.setAttribute("position",new we(_.p,3)),y.setAttribute("color",new we(_.c,3)),y.setAttribute("normal",new we(_.n,3));let M=new Qt(y,new ai({vertexColors:!0,side:Ue,shadowSide:Ue,transparent:!!v,opacity:v?.22:1,depthWrite:!v,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));M.castShadow=!v,M.receiveShadow=!0,M.renderOrder=v?8:0,this.base.add(M),v||(this.shaded(M.material),this.solid.add(new Qt(y,new Nr({side:Ue,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}))))});let g=[[],[]];e.parts.forEach((_,v)=>{let y=this.look(v,null,s).m;if(y==="h")return;let M=g[y==="x"?1:0],w=_.edgeLayers;if(!(!w&&o(_))){for(let m=0;m<_.edges.length;m+=6)if(!w||!o(_,w[m/6]))for(let b=0;b<6;b++)M.push(_.edges[m+b])}});let x=g[0];if(n.sketch>0){n.sil>0&&(x=this.sketch(g[0],n.sketch,0)[0]);let[_,v]=this.sketch(g[0],n.sketch),y=-.35*n.sketch;g[0]=_,g[1]=this.sketch(g[1],n.sketch)[0],n.edgeW>0&&(_.length&&this.shift.push([this.line(this.base,_,n.edge,n.edgeW),y]),v.length&&this.shift.push([this.line(this.base,v,Ii(n.edge).lerp(xs,.3),Math.max(.4,n.edgeW*.6)),y]))}else n.edgeW>0&&g[0].length&&this.line(this.base,g[0],n.edge,n.edgeW);if(n.edgeW>0&&g[1].length&&this.line(this.base,g[1],Ii(n.edge).lerp(xs,.45),Math.max(.6,n.edgeW*.7)),n.sil>0&&g[0].length&&this.shift.push([this.line(this.base,x,n.edge,n.sil),1]),n.groundOn&&e.tris){let _=Math.max(this.diag*3,200),v=new Hi(_*2,_*2);v.rotateX(-Math.PI/2),v.translate(0,e.min[1]-Math.max(.03,this.diag*2e-4),0);let y=Math.max(this.diag*.9,1),M=new ai({color:n.ground,polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:3});this.shaded(M,m=>{m.uniforms.bg={value:Ii(n.ground)},m.uniforms.fadeR={value:new vt(y,y*3)},m.vertexShader=`varying vec2 gP;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
gP=position.xz;`),m.fragmentShader=`varying vec2 gP;uniform vec3 bg;uniform vec2 fadeR;
`+m.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=mix(gl_FragColor.rgb,bg,smoothstep(fadeR.x,fadeR.y,length(gP)));`)});let w=new Qt(v,M);w.receiveShadow=!0,this.base.add(w),this.solid.add(new Qt(v,new Nr({polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:3})))}this.scene.background.set(n.groundOn?n.ground:"#ffffff"),this.style=n,this.reset()}sketch(t,e,n=1){let s=[[],[]],r=this.unit*e,o=te().setFromMatrixColumn(this.cam.matrixWorld,0),a=te().setFromMatrixColumn(this.cam.matrixWorld,1),l=te(),c=te(),h=te(),f=te(),u=te(),d=te(),p=t.length/6>6e4,S=p?1:2,g=1,x=()=>(g=Math.imul(g^g>>>15,2246822507)+2654435769|0,(g>>>0)/4294967296*2-1);for(let _=0;_<t.length;_+=6){l.fromArray(t,_),c.fromArray(t,_+3),h.copy(c).sub(l);let v=h.length(),y=h.dot(o),M=h.dot(a),w=Math.hypot(y,M);if(v<1e-6)continue;if(w<v*.02){for(let T=0;T<S;T++)s[T].push(l.x,l.y,l.z,c.x,c.y,c.z);continue}g=Math.imul(Math.round((l.x+c.x)*50),73856093)^Math.imul(Math.round((l.y+c.y)*50),19349663)^Math.imul(Math.round((l.z+c.z)*50),83492791)||1,x(),f.copy(o).multiplyScalar(-M/w).addScaledVector(a,y/w),h.multiplyScalar(1/v);let m=Math.min(r*.32,v*.05),b=Math.min(r*1.1,v*.1)*n,A=p?2:Math.min(8,Math.max(3,Math.ceil(w/this.unit/2.5)));for(let T=0;T<S;T++){let C=-b*(.5+.5*x()),I=v+b*(.5+.5*x()),P=x()*m,N=x()*m,F=x()*m*.8,k=x()*3,z=2+x();for(let Y=0;Y<=A;Y++){let W=Y/A;d.copy(l).addScaledVector(h,C+(I-C)*W).addScaledVector(f,P+(N-P)*W+F*Math.sin(Math.PI*W)+m*.35*Math.sin(k+W*z*6)),Y&&s[T].push(u.x,u.y,u.z,d.x,d.y,d.z),u.copy(d)}}}return s}line(t,e,n,s){let r=new Wr;r.setPositions(e);let o=new jc(r,new Xr({color:n,linewidth:s}));return o.frustumCulled=!1,t.add(o),o}pageScale(t){let e=this.focus,n=this.cam;return n.isPerspectiveCamera?this.unit*Math.max(.02,t.clone().sub(n.position).dot(this.dir)/e.clone().sub(n.position).dot(this.dir)):this.unit}toLocal(t){let e=this.m.origin;return te(t[0]-e[0],t[2]-e[2],-(t[1]-e[1]))}toWorld(t){let e=this.m.origin;return[t.x+e[0],-t.z+e[1],t.y+e[2]]}buildMarks(t){this.dispose(this.marks),this.front=[];let e=t.style,n=this.unit,s=n*.06,r=t.schemes[t.cur].hide,o=Object.fromEntries(t.arrowTypes.map(h=>[h.id,h])),a=Object.fromEntries(t.fillTypes.map(h=>[h.id,h])),l=wu(t.schemes[t.cur].items),c=l.map(h=>h.kind==="scatter"||!!h.solid).lastIndexOf(!0);l.forEach((h,f)=>{if(Hs(h,r))return;let u=10+f*.1,d=h.pts.map(p=>this.toLocal(p));if(h.kind==="arrow"){let p=o[h.type];if(!p||d.length<2)return;let S=p.width*n,g=h.vertical?0:s*(2+f*.05),x=Ii(p.color).lerp(xs,e.fade*(p.heads===2||p.dash!=="solid"?.5:1)),_={pts:Qf(d,d.map((m,b)=>gs(h,b)),h.round??.7),w:S,heads:p.heads,from:x,to:Ii(p.color),flat:h.vertical?this.dir.clone().cross(te(0,1,0)).normalize():null,lift:g},v=m=>{let b=new ns({vertexColors:!0,side:Ue,...m});return Gb(b,p.dash),b},y=td(_);if(!y)return;if(e.halo&&p.dash==="solid"){let m=new Qt(td({..._,grow:n*.3,from:xs,to:xs}),this.flat(new ns({vertexColors:!0,side:Ue})));m.renderOrder=u-.03,this.marks.add(m)}let M=new Qt(y,this.flat(v({})));M.renderOrder=u,M.userData.id=h.id,this.marks.add(M);let w=new Qt(y,v({transparent:!0,opacity:.3,depthFunc:gr,depthWrite:!1}));w.renderOrder=10+Math.max(f,c)*.1+.03,this.marks.add(w),this.front.push([w,.8])}else if(h.kind==="area"){let p=Vu(h.type,a);if(!p||d.length<3)return;d=this.areaLine(h);let S=Ls.triangulateShape(d.map(T=>new vt(T.x,-T.z)),[]),g=d.reduce((T,C)=>T.add(C),te(0,0,0)).multiplyScalar(1/d.length),x=new xe,_=[],v=[],y=Math.max(...d.map(T=>T.distanceTo(g))),M=Ii(p.color),w=Ii(p.color).lerp(xs,.65),m=new Bt;d.forEach(T=>{_.push(T.x,T.y+s,T.z),(p.grad?m.lerpColors(M,w,T.distanceTo(g)/y):m.copy(M)).toArray(v,v.length)});let b=S.flat();p.grad&&Vb(d,g)&&(_.push(g.x,g.y+s,g.z),v.push(M.r,M.g,M.b),b=d.flatMap((T,C)=>[C,(C+1)%d.length,d.length])),x.setAttribute("position",new Xt(_,3)),x.setAttribute("color",new Xt(v,3)),x.setAttribute("normal",new Xt(_.map((T,C)=>C%3===1?1:0),3)),x.setIndex(b);for(let T=0;T<b.length;T+=3){let[C,I,P]=[0,1,2].map(N=>b[T+N]*3);(_[P]-_[C])*(_[I+2]-_[C+2])-(_[I]-_[C])*(_[P+2]-_[C+2])<0&&([b[T+1],b[T+2]]=[b[T+2],b[T+1]])}x.setIndex(b);let A=new Qt(x,new ai({vertexColors:!0,side:Ue,transparent:!0,opacity:.85,depthWrite:!1}));this.flat(this.shaded(A.material)),A.receiveShadow=!0,A.renderOrder=u,A.userData.id=h.id,this.marks.add(A)}else if(h.kind==="shape"){let p=v=>this.cam.isPerspectiveCamera?v.clone().sub(this.cam.position):this.dir,{body:S,lines:g}=i0(h,d[0],s,p),x=new ai({color:h.fill,side:Ue,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});h.solid||(x.opacity=.9,x=this.flat(this.shaded(x))),x.visible=!h.noFill;let _=new Qt(S,x);if(_.castShadow=!!h.solid,_.receiveShadow=!0,_.renderOrder=u,_.userData.id=h.id,this.marks.add(_),!h.noLine){let v=this.line(this.marks,g,h.line,h.lw);h.solid?(v.material.transparent=!0,v.material.depthWrite=!1):this.flat(v.material),v.renderOrder=u+.02}}else if(h.kind==="scatter")for(let p of Qg(h,d))p.userData.id=h.id,p.material.transparent=!0,p.renderOrder=u,this.marks.add(p);else if(h.kind==="text"){let p=h.text&&t0(h,d[0].add(te(0,s*2,0)),d[1].add(te(0,s*2,0)),te().setFromMatrixColumn(this.cam.matrixWorld,0),h.size*n);p&&(this.flat(p.material),p.userData.id=h.id,p.renderOrder=u,this.marks.add(p))}else if(h.kind==="pin"){let p=Ru(h,e.pin==="solid"),S=this.pageScale(d[0]),g=S*9,x=document.createElement("canvas");x.width=x.height=256,Cu(x.getContext("2d"),h.icon,{...p,fill:!h.noFill&&p.fill,line:!h.noLine&&p.line,letter:h.letter});let _=new Cs(x);_.colorSpace=_n;let v=new Fo(new Er({map:_,depthTest:!1})),y=d[0];v.position.copy(y).add(te(0,g,0)),v.scale.setScalar(S*7.5),v.renderOrder=u,this.marks.add(v);let M=this.line(this.marks,[y.x,y.y,y.z,y.x,y.y+g-(h.noFill?S*3.4:0),y.z],p.stem,1.4);M.material.depthTest=!1,M.material.transparent=!0,M.renderOrder=u-.03}}),this.reset()}sunBearing(){return Math.round((Math.atan2(this.dir.x,-this.dir.z)*180/Math.PI+180+42)%360)}areaLine(t){return Qf(t.pts.map(e=>this.toLocal(e)),t.pts.map((e,n)=>gs(t,n)),t.round??.7,!0)}step(){if(this.n>=this.max||!this.cam||!this.rt)return!1;let t=this.style,e=this.n+1,n=t.shadow*.8,s=t.ao*.8,r=Math.max(1,(n+s)/.93);n/=r,s/=r;let o=!s||e%3===1,a=s?o?(e+2)/3:e-Math.floor((e+2)/3):e,l=Pu(a,2),c=2*Math.PI*Pu(a,3),h=t.el*Math.PI/180,f=t.az*Math.PI/180,u=te(Math.sin(f)*Math.cos(h),Math.sin(h),-Math.cos(f)*Math.cos(h));if(o){let b=u.clone().cross(te(0,1,0)).normalize(),A=b.clone().cross(u),T=t.blur*.16*Math.sqrt(l);u.addScaledVector(b,T*Math.cos(c)).addScaledVector(A,T*Math.sin(c)).normalize()}else{let b=.04+.96*l,A=Math.sqrt(1-b*b);u.set(A*Math.cos(c),b,A*Math.sin(c))}let d=this.sun,p=this.camData.w/this.camData.h,S=Math.min(this.diag/2+1,this.unit*100*Math.max(1,p)),g=this.m.tris?te(...[0,1,2].map(b=>(this.m.min[b]+this.m.max[b])/2)):te(0,0,0),x=S<this.diag/2?this.focus:g,_=this.diag+S+10,v=d.shadow.camera,y=2*S/d.shadow.mapSize.x;d.target.position.copy(x),d.position.copy(x).addScaledVector(u,_),v.left=v.bottom=-S,v.right=v.top=S,v.near=.1,v.far=_*2,v.updateProjectionMatrix(),v.up.set(Math.cos(e*2.4),.01,Math.sin(e*2.4)),d.shadow.normalBias=y*2.6,d.shadow.bias=-y*.6/(_*2);let M=t.warm||0;d.color.setRGB(1,1-.05*M,1-.12*M),o||d.color.setRGB(1-.06*M,1-.06*M,1),d.intensity=Math.PI*(o?n/Math.sin(h)*(s?3:1):s/.52*1.5),this.amb.intensity=Math.PI*(1-n-s);let w=(b,A)=>{if(this.cam.isPerspectiveCamera){let T=1+A*this.unit/this.focus.distanceTo(this.cam.position);b.scale.setScalar(T),b.position.copy(this.cam.position).multiplyScalar(1-T)}else b.position.copy(this.dir).multiplyScalar(A*this.unit)};if(this.shift.forEach(([b,A])=>w(b,A)),this.front.forEach(([b,A])=>w(b,-A)),this.cam.setViewOffset(this.W,this.H,Pu(e,5)-.5,Pu(e,7)-.5,this.W,this.H),this.aoU.aoK.value=t.face||0,(t.face||this.marks.children.length)&&(this.gl.setRenderTarget(this.pre),this.gl.setClearColor(0,0),this.gl.render(this.solid,this.cam)),t.face){let b=this.aoMat.uniforms;b.dep.value=this.pre.depthTexture,b.nor.value=this.pre.texture,b.P.value=this.cam.projectionMatrix,b.Pi.value=this.cam.projectionMatrixInverse,b.radius.value=t.reach*this.unit,b.seed.value=e,b.rows.value=this.ao.height,this.quad.material=this.aoMat,this.gl.setRenderTarget(this.ao),this.quad.render(this.gl)}this.gl.setRenderTarget(this.rt),this.gl.render(this.scene,this.cam),this.cam.clearViewOffset();let m=this.blend.uniforms;return m.a.value=this.acc[0].texture,m.b.value=this.rt.texture,m.k.value=1/e,this.quad.material=this.blend,this.gl.setRenderTarget(this.acc[1]),this.quad.render(this.gl),this.acc.reverse(),this.n=e,this.present(),!0}present(){this.out.uniforms.a.value=this.acc[0].texture,this.out.uniforms.fade.value=+this.style.vignette,this.quad.material=this.out,this.gl.setRenderTarget(null),this.quad.render(this.gl)}aim(t,e){return this.ray.setFromCamera(new vt(t/this.W*2-1,1-e/this.H*2),this.cam),this.ray}hit(t,e,n){if(!this.pick)return null;for(let s of this.aim(t,e).intersectObject(this.pick)){let r=Math.floor(this.pick.geometry.index.getX(s.faceIndex*3)/3),o=this.m.triFace[r],a=this.info[o].mode;if(!(a==="h"||n&&a==="x"))return{point:s.point,face:o,part:this.m.faces[o].part,tri:r}}return null}bearing(t,e){let n=this.hit(t,e);if(!n)return 0;let s=[0,1,2].map(o=>te().fromArray(this.m.pos,n.tri*9+o*3)),r=s.map((o,a)=>s[(a+1)%3].clone().sub(o)).sort((o,a)=>o.length()-a.length())[1];return Math.hypot(r.x,r.z)<.001?0:Math.round((Math.atan2(-r.z,r.x)*180/Math.PI+360)%90*10)/10}markAt(t,e,n){for(let s of[0,4,8])for(let r=0;r<(s?8:1);r++){let o=this.markHit(t+s*Math.cos(r*.785),e+s*Math.sin(r*.785),s?n.filter(a=>a.kind==="arrow"):n);if(o)return o}return null}extent(t){let e=[],n=(s,r=0)=>{let o=this.project(s);e.push([o[0]-r,o[1]-r],[o[0]+r,o[1]+r])};if(t.kind==="pin"){let s=this.toLocal(t.pts[0]);n(s),n(s.clone().add(te(0,this.pageScale(s)*9,0)),this.H*.038)}else{let s=te(),r=new Pt;for(let o of this.marks.children)if(o.userData.id===t.id){let a=o.geometry;if(o.isInstancedMesh){a.computeBoundingBox();let{min:l,max:c}=a.boundingBox;for(let h=0;h<o.count;h++)o.getMatrixAt(h,r),n(s.copy(l).applyMatrix4(r)),n(s.copy(c).applyMatrix4(r))}else{let l=a.attributes.position;for(let c=0;c<l.count;c++)n(s.fromBufferAttribute(l,c).applyMatrix4(o.matrix))}}}return[Math.min(...e.map(s=>s[0])),Math.min(...e.map(s=>s[1])),Math.max(...e.map(s=>s[0])),Math.max(...e.map(s=>s[1]))]}overlaps(t,e){let n=this.extent(t),s=this.extent(e);return n[0]<s[2]&&s[0]<n[2]&&n[1]<s[3]&&s[1]<n[3]}markHit(t,e,n){let s=[];for(let r of n)if(r.kind==="pin"){let o=this.toLocal(r.pts[0]),a=o.clone().add(te(0,this.pageScale(o)*9,0)),l=this.project(a);Math.hypot(l[0]-t,l[1]-e)<this.H*.038&&s.push(r)}for(let r of this.aim(t,e).intersectObjects(this.marks.children.filter(o=>o.userData.id))){let o=n.find(a=>a.id===r.object.userData.id);o&&s.push(o)}return s.length?s.sort((r,o)=>o.z-r.z)[0].id:null}onPlane(t,e,n){return this.aim(t,e).ray.intersectPlane(new Xe(te(0,1,0),-n),te())}onVertical(t,e,n){let s=this.dir.clone().setY(0);if(s.lengthSq()<1e-6)return null;let r=this.aim(t,e).ray.intersectPlane(new Xe().setFromNormalAndCoplanarPoint(s.normalize(),n),te());return r?te(n.x,r.y,n.z):null}snap(t,e,n){let s=null,r=9;for(let o=0;o<3;o++){let a=te().fromArray(this.m.pos,t.tri*9+o*3),l=this.project(a),c=Math.hypot(l[0]-e,l[1]-n);c<r&&(r=c,s=a)}return s}project(t){let e=t.clone().project(this.cam);return[(e.x+1)/2*this.W,(1-e.y)/2*this.H]}},Ra=(i,t)=>`f:${i.alias?"":i.key}:${t.pid}`,Vb=(i,t)=>{let e=0;return i.every((n,s)=>{let r=i[(s+1)%i.length],o=Math.sign((n.x-t.x)*(r.z-t.z)-(r.x-t.x)*(n.z-t.z));return e||(e=o),o===e&&o!==0})};function Gb(i,t){if(t==="solid")return;let e=t==="dashed"?"mod(vD.x,3.2)>2.":"length(vec2(mod(vD.x,1.8)-.9,vD.y))>.5";i.onBeforeCompile=n=>{n.vertexShader=`attribute vec3 ds;varying vec3 vD;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vD=ds;`),n.fragmentShader=`varying vec3 vD;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(vD.z<.5&&${e})discard;`)},i.customProgramCacheKey=()=>t}var ie=i=>document.querySelector(i),Xs=window.sketchup,Mt=(i,t={},...e)=>{let n=document.createElement(i);for(let s in t)s.startsWith("data-")||s.startsWith("aria-")?n.setAttribute(s,t[s]):n[s]=t[s];return n.append(...e),n},uo=(i,...t)=>{Xs&&Xs[i]&&Xs[i](...t)},ft,kn,pt,ee="select",ce=null,me=null,Ws=null,wn=null,Ze=null,co=null,Li=!1,Ji=[],s0,Ca="part",Kn="type",ys=null,fo="#e2553d",id="#e2553d",La=null,Pa="person",Ia=!1,y0=[],od={color:"#2f7f9e",letter:"\u05D0"},Da={shape:"rect",solid:!1,w:0,d:0,h:0,rot:null,top:"flat",fill:"#f2b26b",line:"#1f2a33",lw:1.5},ad=!1,v0={tree:{what:"tree",gap:8,h:7,color:"#5f8f86"},man:{what:"man",gap:5,h:1.75,color:"#737b82"}},M0={text:"\u05E9\u05DD \u05D4\u05E8\u05D7\u05D5\u05D1",size:2.2,color:"#3a3f44"},Nu=v0.tree,mn=()=>pt.schemes[pt.cur],Di=i=>mn().items.find(t=>t.id===i),Lu,r0;window.AXO={begin(i){r0=i,Lu=[]},chunk(i){Lu.push(i)},end(){let i=JSON.parse(Lu.join(""));Lu=null,r0==="scene"?Hb(i):Wb(i)},error(i){Li=!1,qs(""),Tn("\u05E9\u05D2\u05D9\u05D0\u05D4: "+i,!0)},exportReady(i){Fu&&Fu(i)}};function Hb(i){let t=!pt;try{kn=Cd(i)}catch(n){return AXO.error(n.message)}ft.setModel(kn),ft.setCamera(i.cam),("state"in i||t)&&(pt=Id(i.state,i.office),Ji=[],ys=pt.fillTypes[0].id,La=pt.arrowTypes[0].id,pt.style.az===null&&(pt.style.az=ft.sunBearing()),pt.icons.length&&ed(pt.icons).then(()=>{Ye("marks"),ae()})),y0=Zg(kn),me=ce=null,qs(""),Bu(),fd();let e=Xb();kn.tris?e?Tn(`${e} \u05E6\u05D1\u05D9\u05E2\u05D5\u05EA \u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D5 \u05D1\u05DE\u05D5\u05D3\u05DC \u05D4\u05DE\u05E2\u05D5\u05D3\u05DB\u05DF: \u05D4\u05E0\u05E4\u05D7\u05D9\u05DD \u05E0\u05DE\u05D7\u05E7\u05D5 \u05D0\u05D5 \u05E0\u05D1\u05E0\u05D5 \u05DE\u05D7\u05D3\u05E9`,!0):Tn(`\u05E0\u05D8\u05E2\u05E0\u05D5 ${kn.tris.toLocaleString()} \u05DE\u05E9\u05D5\u05DC\u05E9\u05D9\u05DD`):Tn("\u05D4\u05DE\u05D5\u05D3\u05DC \u05E8\u05D9\u05E7, \u05D0\u05D5 \u05E9\u05D4\u05DB\u05D5\u05DC \u05D1\u05D5 \u05DE\u05D5\u05E1\u05EA\u05E8",!0)}var o0=0;function Wb(i){pt.style.sketch&&(clearTimeout(o0),o0=setTimeout(()=>ft.buildBase(pt),200));let t=ft.camData;ft.setCamera(i),ft.buildMarks(pt),me=null,Math.abs(t.w/t.h-i.w/i.h)>1e-4?Bu():In(),Tn("\u05D4\u05DE\u05D1\u05D8 \u05E2\u05D5\u05D3\u05DB\u05DF")}function Xb(){let i=new Set;return kn.parts.forEach(t=>{t.alias?t.alias.forEach(e=>i.add(e)):t.key.split("/").reduce((e,n)=>{let s=e?e+"/"+n:n;return i.add(s),s},"")}),kn.faces.forEach(t=>i.add(Ra(kn.parts[t.part],t))),new Set(pt.schemes.flatMap(t=>Object.keys(t.paint)).filter(t=>!i.has(t))).size}var Na=()=>{Ji.push(JSON.stringify(pt)),Ji.length>60&&Ji.shift()};function le(i,t="all"){Na(),i(),Ye(t)}function Ye(i){i==="view"?ft.n&&ft.present():(i!=="marks"&&ft.buildBase(pt),i!=="base"&&ft.buildMarks(pt)),In(),xd(),clearTimeout(s0),s0=setTimeout(()=>uo("save_state",JSON.stringify(pt)),250)}function a0(){if(me)return me.pts.pop(),me.pts.length||(me=null),In();Ji.length&&(pt=JSON.parse(Ji.pop()),Di(ce)||(ce=null),Ze=null,Ye("all"),ae(),po())}function fd(){ft.buildBase(pt),ft.buildMarks(pt),po(),ae(),In(),xd()}function Bu(){if(!ft.camData||Li)return;let i=ie("#stage").getBoundingClientRect(),t=ft.camData.w/ft.camData.h,e=Math.min(i.width-32,(i.height-32)*t),n=e/t,s=ie("#frame");s.style.width=Math.round(e)+"px",s.style.height=Math.round(n)+"px",ft.resize(e,n,Math.min(devicePixelRatio||1,2)),ie("#over").setAttribute("viewBox",`0 0 ${ft.W} ${ft.H}`),In(),xd()}var Tn=(i,t)=>{let e=ie("#note");e.textContent=i,e.className=t?"bad":""},qs=i=>{ie("#busy").textContent=i,ie("#busy").hidden=!i};function po(){ie("#tabs").replaceChildren(...pt.schemes.map((t,e)=>Mt("button",{textContent:t.name||"\u05DC\u05DC\u05D0 \u05E9\u05DD","aria-pressed":e===pt.cur,onclick:()=>{pt.cur=e,ce=me=null,fd()}})),Mt("button",{textContent:"+ \u05E1\u05DB\u05D9\u05DE\u05D4",className:"ghost",onclick:()=>{le(()=>{pt.schemes.push({id:ei(),name:"\u05E1\u05DB\u05D9\u05DE\u05D4 "+(pt.schemes.length+1),paint:{},items:[]}),pt.cur=pt.schemes.length-1}),ce=null,po(),ae()}}),Mt("button",{textContent:"\u05E9\u05DB\u05E4\u05D5\u05DC",className:"ghost",onclick:()=>{le(()=>{let t=JSON.parse(JSON.stringify(mn()));t.id=ei(),t.name+=" (\u05E2\u05D5\u05EA\u05E7)",t.items.forEach(e=>e.id=ei()),pt.schemes.splice(pt.cur+1,0,t),pt.cur++}),ce=null,po(),ae()}}))}var qb={select:'<path class="s" d="M6 3.5v15l4-3.6 2.6 5.6 2.4-1.1-2.6-5.5H18z"/>',paint:'<path d="m11 3 8 8-7.5 7.5a1.5 1.5 0 0 1-2.1 0L3.9 13a1.5 1.5 0 0 1 0-2.1z"/><path class="s" d="M3.6 12h14.4l-6.8 6.6a1.4 1.4 0 0 1-1.6 0z"/><path class="s" d="M20.5 14.5s1.7 2.6 1.7 3.8a1.7 1.7 0 0 1-3.4 0c0-1.200 1.700-3.800 1.700-3.800z"/>',area:'<path d="M11 18.500 6 20 3.500 7.500 15 3.500l3 5" stroke-dasharray="2.800 2.300"/><g class="s"><circle cx="6" cy="20" r="1.600"/><circle cx="3.500" cy="7.500" r="1.600"/><circle cx="15" cy="3.500" r="1.600"/></g><g transform="translate(9.200 8.800) scale(.64)" stroke-width="2.400"><path d="m11 3 8 8-7.500 7.500a1.500 1.500 0 0 1-2.100 0L3.900 13a1.500 1.500 0 0 1 0-2.100z"/><path class="s" d="M3.600 12h14.400l-6.800 6.600a1.400 1.400 0 0 1-1.600 0z"/><path class="s" d="M20.500 14.500s1.700 2.600 1.700 3.800a1.700 1.700 0 0 1-3.400 0c0-1.200 1.700-3.800 1.700-3.800z"/></g>',shape:'<path d="M3.500 12.500h9v8h-9z"/><circle cx="16.500" cy="15.500" r="4.700"/><path d="M11 3l4.500 7h-9z"/>',arrow:'<path d="M4 19C5 11 10 8 18 7.500"/><path d="m14 3.500 5 4-4.500 4.500"/>',vert:'<path d="M12 17V4M7.500 8.500 12 4l4.500 4.500M5 20.500h14"/>',pin:'<path d="M12 21.500s7-6.300 7-11.500a7 7 0 0 0-14 0c0 5.200 7 11.500 7 11.500z"/><circle class="s" cx="12" cy="10" r="2.300"/>',text:'<path d="M5 7.500V4.500h14v3M12 4.500v15M9 19.500h6"/>',scatter:'<circle cx="8" cy="8.500" r="5"/><path d="M8 9.500v11"/><circle class="s" cx="18" cy="9.500" r="1.800"/><path d="M18 13v4.500M15.800 14h4.400M18 17.500l-1.600 3M18 17.500l1.600 3"/>'},S0={select:["\u05D1\u05D7\u05D9\u05E8\u05D4","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D1\u05D5\u05D7\u05E8\u05EA, \u05D2\u05E8\u05D9\u05E8\u05D4 \u05DE\u05D6\u05D9\u05D6\u05D4 \xB7 \u05D1\u05E0\u05E7\u05D5\u05D3\u05D4: \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05D7\u05D3/\u05DE\u05E2\u05D5\u05D2\u05DC, \u05E7\u05DC\u05D9\u05E7 \u05D9\u05DE\u05E0\u05D9 \u05DE\u05D5\u05D7\u05E7"],paint:["\u05E6\u05D1\u05D9\u05E2\u05EA \u05D2\u05D5\u05E3/\u05DE\u05E9\u05D8\u05D7","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05D2\u05D5\u05E3 \u05D0\u05D5 \u05DE\u05E9\u05D8\u05D7 \u05E6\u05D5\u05D1\u05E2\u05EA \u05D0\u05D5\u05EA\u05D5 \u05D1\u05E6\u05D1\u05E2 \u05E9\u05E0\u05D1\u05D7\u05E8."],area:["\u05E6\u05D1\u05D9\u05E2\u05EA \u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05E4\u05D9\u05E0\u05D5\u05EA \u05D4\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF. Enter \u05D0\u05D5 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05DC\u05E1\u05D9\u05D5\u05DD, Esc \u05DE\u05D1\u05D8\u05DC \u05D5\u05D7\u05D5\u05D6\u05E8 \u05DC\u05D1\u05D7\u05D9\u05E8\u05D4."],shape:["\u05E6\u05D5\u05E8\u05D5\u05EA","\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E6\u05D5\u05E8\u05D4 \u05D1\u05E4\u05D0\u05E0\u05DC \u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D4\u05DE\u05E7\u05D5\u05DD \u05E9\u05D1\u05D5 \u05D4\u05D9\u05D0 \u05EA\u05E2\u05DE\u05D5\u05D3."],arrow:["\u05D7\u05E5","\u05D4\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4 \u05E7\u05D5\u05D1\u05E2\u05EA \u05D0\u05EA \u05D4\u05D2\u05D5\u05D1\u05D4, \u05D5\u05D4\u05E9\u05D0\u05E8 \u05E0\u05E9\u05D0\u05E8\u05D5\u05EA \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05D9\u05E9\u05D5\u05E8. Enter \u05D0\u05D5 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05DC\u05E1\u05D9\u05D5\u05DD."],vert:["\u05D7\u05E5 \u05D0\u05E0\u05DB\u05D9","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC, \u05D5\u05D0\u05D6 \u05DC\u05D7\u05D9\u05E6\u05D4 \u05DE\u05E2\u05DC \u05D0\u05D5 \u05DE\u05EA\u05D7\u05EA \u05DC\u05E7\u05D1\u05D9\u05E2\u05EA \u05D4\u05D0\u05D5\u05E8\u05DA \u05D5\u05D4\u05DB\u05D9\u05D5\u05D5\u05DF."],pin:["\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF","\u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05D4\u05DE\u05D5\u05D3\u05DC \u05DE\u05E6\u05D9\u05D1\u05D4 \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF."],text:["\u05D8\u05E7\u05E1\u05D8","\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05D8\u05E7\u05E1\u05D8 \u05D1\u05E6\u05D3, \u05D5\u05D0\u05D6 \u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E9\u05EA\u05D9 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DC\u05D0\u05D5\u05E8\u05DA \u05D4\u05E8\u05D7\u05D5\u05D1."],scatter:["\u05E2\u05E6\u05D9\u05DD \u05D5\u05D0\u05E0\u05E9\u05D9\u05DD","\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DC\u05D0\u05D5\u05E8\u05DA \u05E7\u05D5 \u05D5\u05BEEnter \u05DE\u05E1\u05D9\u05D9\u05DD. \u05E0\u05E7\u05D5\u05D3\u05D4 \u05D0\u05D7\u05EA \u05D5\u05BEEnter \u05DE\u05E6\u05D9\u05D1\u05D9\u05DD \u05E4\u05E8\u05D9\u05D8 \u05D1\u05D5\u05D3\u05D3."]};function b0(i){ee=i,me=null,ce=i==="select"?ce:null,Ze=null,Ws=null,ae(),In()}var Vn=(i,...t)=>Mt("label",{className:"row"},Mt("span",{textContent:i}),...t),Ys=(i,t,e,n,s)=>{let r=!1;return Mt("input",{type:"range",min:t,max:e,step:n,value:i,oninput:o=>{r||(Na(),r=!0),s(+o.target.value)},onchange:()=>{r=!1}})},dd={edge:'<svg viewBox="0 0 24 24"><path class="o" d="M4 20 20 4"/><path class="c" d="M4 20 20 4"/></svg>',base:'<svg viewBox="0 0 24 24"><path class="f" d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path class="l" d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>',ground:'<svg viewBox="0 0 24 24"><path class="f" d="m12 11 10 5-10 5-10-5z"/><path class="l" d="M8.5 13V6.5L12 5l3.5 1.5V13L12 14.7z" fill="#fff"/></svg>',fill:'<svg viewBox="0 0 24 24"><circle class="f" cx="12" cy="12" r="9"/></svg>',line:'<svg viewBox="0 0 24 24"><circle class="o" cx="12" cy="12" r="8"/><circle class="c" cx="12" cy="12" r="8"/></svg>',noFill:'<svg viewBox="0 0 24 24"><circle class="l" cx="12" cy="12" r="9"/><path class="no" d="M5.600 18.400 18.400 5.600"/></svg>',noLine:'<svg viewBox="0 0 24 24"><circle class="l" cx="12" cy="12" r="9" stroke-dasharray="2.500 3.200"/><path class="no" d="M5.600 18.400 18.400 5.600"/></svg>',text:'<svg viewBox="0 0 24 24"><path class="l" d="M6 5.500V3.500h12v2M12 3.500V14M9.500 14h5"/><path class="f" d="M3.500 17.500h17v4h-17z"/></svg>',tree:'<svg viewBox="0 0 24 24"><path class="l" d="M12 14v7.500"/><circle class="f" cx="12" cy="9" r="6.500"/></svg>',man:'<svg viewBox="0 0 24 24"><circle class="f" cx="12" cy="5" r="2.800"/><path class="f" d="M8 10h8v6h-1.500v6h-5v-6H8z"/></svg>',area:'<svg viewBox="0 0 24 24"><path class="f" d="M4 7 17 4l3.500 11L9 20z"/></svg>',arrow:'<svg viewBox="0 0 24 24"><path class="o" d="M4 19 18 6M10.500 5H19v8.500"/><path class="c" d="M4 19 18 6M10.500 5H19v8.500"/></svg>'},_s=(i,t,e,n)=>{let s=Mt("label",{className:"swatch","data-tip":t,innerHTML:dd[i]}),r=o=>s.style.setProperty("--c",o);return s.append(Yb(e,o=>{r(o),n(o)},t)),r(e),s},Yb=(i,t,e)=>{let n=!1;return Mt("input",{type:"color",value:i,"aria-label":e,oninput:s=>{n||(Na(),n=!0),t(s.target.value)},onchange:()=>{n=!1}})},ho=(i,t,e)=>Mt("label",{className:"chk"},Mt("input",{type:"checkbox",checked:t,onchange:n=>e(n.target.checked)}),i),l0=(i,t,e,n)=>{let s=Mt("select",{"aria-label":n||"",onchange:r=>e(r.target.value)},...Object.entries(i).map(([r,o])=>Mt("option",{value:r,textContent:o})));return s.value=t,s},Zi=(i,t,e)=>Mt("div",{className:"seg"},...Object.entries(i).map(([n,s])=>Mt("button",{textContent:s,"aria-pressed":n===t,onclick:()=>e(n)})));function w0(i,t,e,n,s){let r=pt.schemes.some(o=>o.items.some(a=>a.type===t.id)||Object.values(o.paint).some(a=>a.t===t.id));return Mt("div",{className:"type"+(e?" on":"")},Mt("button",{className:"use",title:"\u05D1\u05D7\u05D9\u05E8\u05D4","aria-label":"\u05D1\u05D7\u05D9\u05E8\u05EA "+t.name,"aria-pressed":e,onclick:n}),_s(i===pt.arrowTypes?"arrow":"area","\u05E6\u05D1\u05E2 "+t.name,t.color,o=>{t.color=o,Ye("all")}),Mt("input",{type:"text",value:t.name,"aria-label":"\u05E9\u05DD",onchange:o=>le(()=>{t.name=o.target.value})}),Mt("button",{className:"x",textContent:"\xD7",title:r?"\u05D4\u05E1\u05D5\u05D2 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D5\u05DC\u05DB\u05DF \u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05D5\u05EA\u05D5":"\u05DE\u05D7\u05D9\u05E7\u05D4",disabled:r||i.length<2,onclick:()=>{le(()=>{i.splice(i.indexOf(t),1)}),ys=pt.fillTypes[0].id,La=pt.arrowTypes[0].id,ae()}}),...e?s:[])}function c0(i,t){return[...pt.arrowTypes.map(e=>w0(pt.arrowTypes,e,e.id===i,()=>t(e.id),[Mt("div",{className:"sub"},l0({solid:"\u05E8\u05E6\u05D9\u05E3",dashed:"\u05DE\u05E7\u05D5\u05D5\u05E7\u05D5",dotted:"\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA"},e.dash,n=>le(()=>{e.dash=n},"marks"),"\u05E1\u05D5\u05D2 \u05E7\u05D5"),l0({1:"\u05E8\u05D0\u05E9 \u05D0\u05D7\u05D3",2:"\u05E9\u05E0\u05D9 \u05E8\u05D0\u05E9\u05D9\u05DD",0:"\u05D1\u05DC\u05D9 \u05E8\u05D0\u05E9"},e.heads,n=>le(()=>{e.heads=+n},"marks"),"\u05E8\u05D0\u05E9\u05D9 \u05D7\u05E5"),Vn("\u05E2\u05D5\u05D1\u05D9",Ys(e.width,.4,5,.1,n=>{e.width=n,Ye("marks")})))])),Mt("button",{className:"ghost",textContent:"+ \u05E1\u05D5\u05D2 \u05D7\u05E5",onclick:()=>{let e=ei();le(()=>pt.arrowTypes.push({id:e,name:"\u05E1\u05D5\u05D2 \u05D7\u05D3\u05E9",color:"#7a5bb5",width:1.7,dash:"solid",heads:1}),"marks"),t(e)}})]}function sd(i,t,e){let n=go(t),s=[...new Set(pt.schemes.flatMap(r=>[...Object.values(r.paint).map(o=>o.t),...r.items.map(o=>o.type)]).filter(go))].slice(-8);return[Zi({plain:"\u05E6\u05D1\u05E2 \u05D7\u05D5\u05E4\u05E9\u05D9",type:"\u05DC\u05E4\u05D9 \u05D9\u05D9\u05E2\u05D5\u05D3"},n?"plain":"type",r=>{r==="plain"!==n&&e(r==="plain"?id:ys)}),...n?[Mt("div",{className:"paint wrap"},_s(i,"\u05D1\u05D7\u05D9\u05E8\u05EA \u05E6\u05D1\u05E2",t,r=>{id=r,e(r,!0)}),...s.map(r=>{let o=Mt("button",{className:"chip",title:"\u05E6\u05D1\u05E2 \u05E9\u05DB\u05D1\u05E8 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9","aria-label":"\u05E6\u05D1\u05E2 \u05E9\u05DB\u05D1\u05E8 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 "+r,"aria-pressed":r===t,onclick:()=>{id=r,e(r)}});return o.style.background=r,o}))]:Zb(t,e)]}var u0=(i,t)=>{go(i)?fo=i:(fo=null,ys=i),t||ae()};function Zb(i,t){return[...pt.fillTypes.map(e=>w0(pt.fillTypes,e,e.id===i,()=>t(e.id),[Mt("div",{className:"sub"},ho("\u05D2\u05E8\u05D3\u05D9\u05D0\u05E0\u05D8",e.grad,n=>le(()=>{e.grad=n})),ho("\u05D1\u05DE\u05E7\u05E8\u05D0",!e.hide,n=>le(()=>{e.hide=!n},"marks")))])),Mt("button",{className:"ghost",textContent:"+ \u05D9\u05D9\u05E2\u05D5\u05D3",onclick:()=>{let e=ei();le(()=>pt.fillTypes.push({id:e,name:"\u05D9\u05D9\u05E2\u05D5\u05D3 \u05D7\u05D3\u05E9",color:"#c9a227",grad:!1})),t(e)}})]}var hi=(i,...t)=>Mt("section",{},Mt("h2",{textContent:i}),...t);function ae(){document.querySelectorAll("#tools [data-t]").forEach(r=>r.setAttribute("aria-pressed",r.dataset.t===ee)),ie("#hint").textContent=S0[ee][1];let i=pt.style,t=[],e=ce&&Di(ce),n=mn();if(Ia&&t.push(jb()),e){let r=(a,l,c="marks")=>{le(()=>{e[a]=l},c),ae()},o=[];e.kind==="arrow"&&o.push(...c0(e.type,a=>r("type",a)),...d0(e),Mt("button",{textContent:"\u05D4\u05D9\u05E4\u05D5\u05DA \u05DB\u05D9\u05D5\u05D5\u05DF",onclick:()=>r("pts",[...e.pts].reverse())})),e.kind==="area"&&o.push(Mt("p",{textContent:`\u05E9\u05D8\u05D7: ${Math.round(t1(ft.areaLine(e))).toLocaleString()} \u05DE"\u05E8 (\u05D1\u05D4\u05D9\u05D8\u05DC)`}),...sd("area",e.type,(a,l)=>{l?(e.type=a,Ye("marks")):r("type",a)}),...d0(e)),e.kind==="pin"&&o.push(_0(e.icon,a=>r("icon",a)),...x0(e.icon,e,!0),...m0(e,a=>{le(a,"marks"),ae()},()=>Ye("marks"))),e.kind==="text"&&o.push(...h0(e,()=>Ye("marks"),!0)),e.kind==="shape"&&o.push(...g0(e,a=>{le(a,"marks"),ae()},()=>Ye("marks"))),e.kind==="scatter"&&o.push(...f0(e,()=>Ye("marks"))),o.unshift($b(e)),o.push(Mt("button",{className:"danger",textContent:"\u05DE\u05D7\u05D9\u05E7\u05D4",onclick:md})),t.push(hi({arrow:"\u05D7\u05E5 \u05E0\u05D1\u05D7\u05E8",area:"\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF \u05E0\u05D1\u05D7\u05E8",pin:"\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05E0\u05D1\u05D7\u05E8",text:"\u05D8\u05E7\u05E1\u05D8 \u05E0\u05D1\u05D7\u05E8",scatter:"\u05E9\u05D5\u05E8\u05D4 \u05E0\u05D1\u05D7\u05E8\u05EA",shape:"\u05E6\u05D5\u05E8\u05D4 \u05E0\u05D1\u05D7\u05E8\u05EA"}[e.kind],...o))}else ee==="paint"?t.push(hi("\u05DE\u05D4 \u05E6\u05D5\u05D1\u05E2\u05D9\u05DD",Zi({top:"\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E9\u05DC\u05DE\u05D4",part:"\u05D2\u05D5\u05E3",face:"\u05DE\u05E9\u05D8\u05D7"},Ca,r=>{Ca=r,ae()}),Zi({type:"\u05E6\u05D1\u05E2",x:"\u05E9\u05E7\u05D5\u05E3",h:"\u05D4\u05E1\u05EA\u05E8\u05D4",none:"\u05E0\u05D9\u05E7\u05D5\u05D9"},Kn,r=>{Kn=r,ae()}),...Kn==="type"?sd("base",fo||ys,u0):[],Mt("button",{className:"ghost",textContent:"\u05D4\u05D7\u05D6\u05E8\u05EA \u05DB\u05DC \u05D4\u05DE\u05D5\u05E1\u05EA\u05E8\u05D9\u05DD \u05D5\u05D4\u05E9\u05E7\u05D5\u05E4\u05D9\u05DD",onclick:()=>le(()=>{for(let r in n.paint)delete n.paint[r].m,n.paint[r].t||delete n.paint[r]},"base")}))):ee==="area"?t.push(hi("\u05E6\u05D1\u05E2 \u05D4\u05E4\u05D5\u05DC\u05D9\u05D2\u05D5\u05DF",p0(),...sd("area",fo||ys,u0))):ee==="arrow"||ee==="vert"?t.push(hi("\u05E1\u05D5\u05D2 \u05D7\u05E5",...ee==="arrow"?[p0()]:[],...c0(La,r=>{La=r,ae()}))):ee==="pin"?t.push(hi("\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF",_0(Pa,r=>{Pa=r,ae()}),...x0(Pa,od),...m0(od,r=>{r(),ae()},()=>{}))):ee==="shape"?(C0(),t.push(hi("\u05E6\u05D5\u05E8\u05D5\u05EA",...g0(Da,r=>{r(),ae()},()=>{})))):ee==="text"?t.push(hi("\u05D8\u05E7\u05E1\u05D8 \u05E2\u05DC \u05D4\u05E7\u05E8\u05E7\u05E2",...h0(M0,()=>{}))):ee==="scatter"?t.push(hi("\u05E2\u05E6\u05D9\u05DD \u05D5\u05D0\u05E0\u05E9\u05D9\u05DD",Zi({tree:"\u05E2\u05E6\u05D9\u05DD",man:"\u05D0\u05E0\u05E9\u05D9\u05DD"},Nu.what,r=>{Nu=v0[r],ae()}),...f0(Nu,()=>{}))):t.push(hi("\u05E1\u05DB\u05D9\u05DE\u05D4",Vn("\u05E9\u05DD",Mt("input",{type:"text",value:n.name,onchange:r=>{le(()=>{n.name=r.target.value},"marks"),po()}})),Mt("button",{className:"ghost",textContent:"\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05E1\u05DB\u05D9\u05DE\u05D4",disabled:pt.schemes.length<2,onclick:()=>{le(()=>{pt.schemes.splice(pt.cur,1),pt.cur=Math.max(0,pt.cur-1)}),po(),ae()}})));let s=(r,o,a,l,c,h="base")=>Vn(r,Ys(i[o],a,l,c,f=>{i[o]=f,Ye(h)}));t.push(hi("\u05E1\u05D2\u05E0\u05D5\u05DF",Zi(Object.fromEntries(Object.entries(bs).map(([r,o])=>[r,o.name])),i.preset,r=>{le(()=>{Object.assign(i,bs[r],{preset:r})}),ae()}),s("\u05DB\u05D9\u05D5\u05D5\u05DF \u05D4\u05E6\u05DC","az",0,360,1),s("\u05D2\u05D5\u05D1\u05D4 \u05D4\u05E9\u05DE\u05E9","el",15,80,1),s("\u05E2\u05D5\u05E6\u05DE\u05EA \u05E6\u05DC","shadow",0,1,.02),s("\u05E8\u05DB\u05D5\u05EA \u05E6\u05DC","blur",0,1,.02),s("\u05D4\u05E6\u05DC\u05DC\u05D4 \u05D1\u05D9\u05DF \u05E0\u05E4\u05D7\u05D9\u05DD","ao",0,1,.02),s("\u05D4\u05E6\u05DC\u05DC\u05D4 \u05E2\u05DC \u05D4\u05E4\u05D0\u05D5\u05EA","face",0,1,.02),s("\u05D8\u05D5\u05D5\u05D7 \u05D4\u05D4\u05E6\u05DC\u05DC\u05D4","reach",2,24,.5),s("\u05D7\u05D5\u05DD \u05D4\u05D0\u05D5\u05E8","warm",0,1,.02),Mt("div",{className:"swatches",role:"group","aria-labelledby":"sw-title"},Mt("span",{id:"sw-title",textContent:"\u05E6\u05D1\u05E2\u05D9\u05DD"}),Mt("div",{},...[["\u05E7\u05D5\u05D5\u05D9\u05DD","edge","lines"],["\u05E0\u05E4\u05D7\u05D9\u05DD","base","solids"],["\u05E8\u05E7\u05E2","ground","ground"]].map(([r,o,a])=>{let l=Mt("button",{className:"swatch","data-tip":r,"aria-label":r,id:a,"aria-expanded":String(co===o),innerHTML:dd[o],onclick:()=>{co=co===o?null:o,ae(),ie("#"+l.id).focus()}});return l.style.setProperty("--c",i[o]),l}))),...co==="edge"?[Mt("div",{className:"lines",role:"group","aria-label":"\u05E7\u05D5\u05D5\u05D9\u05DD"},Mt("div",{className:"paint"},_s("edge","\u05E6\u05D1\u05E2 \u05D4\u05E7\u05D5",i.edge,r=>{i.edge=r,ie("#lines").style.setProperty("--c",r),Ye("base")})),s("\u05E2\u05D5\u05D1\u05D9 \u05E7\u05D5\u05D5\u05D9\u05DD","edgeW",0,3,.1),s("\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8 \u05D7\u05D9\u05E6\u05D5\u05E0\u05D9","sil",0,9,.1),s("\u05E1\u05E7\u05D9\u05E6\u05EA\u05D9","sketch",0,1,.02))]:[],...co==="base"?[Mt("div",{className:"lines",role:"group","aria-label":"\u05E0\u05E4\u05D7\u05D9\u05DD"},Mt("div",{className:"paint"},_s("base","\u05E6\u05D1\u05E2 \u05D4\u05E0\u05E4\u05D7\u05D9\u05DD",i.base,r=>{i.base=r,ie("#solids").style.setProperty("--c",r),Ye("base")})),ho("\u05E6\u05D1\u05E2\u05D9\u05DD \u05DE\u05E7\u05D5\u05E8\u05D9\u05D9\u05DD \u05DE\u05D4\u05DE\u05D5\u05D3\u05DC",i.materials,r=>le(()=>{i.materials=r},"base")))]:[],...co==="ground"?[Mt("div",{className:"lines",role:"group","aria-label":"\u05E8\u05E7\u05E2"},Mt("div",{className:"paint"},_s("ground","\u05E6\u05D1\u05E2 \u05D4\u05E8\u05E7\u05E2",i.ground,r=>{i.ground=r,ie("#ground").style.setProperty("--c",r),Ye("base")})),ho("\u05DE\u05E9\u05D8\u05D7 \u05E7\u05E8\u05E7\u05E2",i.groundOn,r=>le(()=>{i.groundOn=r},"base")),s("\u05D3\u05D4\u05D9\u05D9\u05D4 \u05D1\u05E9\u05D5\u05DC\u05D9\u05D9\u05DD","vignette",0,1,.02,"view"),ho("\u05DE\u05E7\u05E8\u05D0",i.legend,r=>le(()=>{i.legend=r},"marks")))]:[])),ie("#panel").replaceChildren(...t)}var h0=(i,t,e)=>[Vn("\u05D8\u05E7\u05E1\u05D8",Mt("input",{type:"text",value:i.text,onchange:n=>{e&&Na(),i.text=n.target.value,t()}})),Vn("\u05D2\u05D5\u05D3\u05DC",Ys(i.size,.6,8,.1,n=>{i.size=n,t()})),Mt("div",{className:"paint"},_s("text","\u05E6\u05D1\u05E2 \u05D4\u05D8\u05E7\u05E1\u05D8",i.color,n=>{i.color=n,t()}))],f0=(i,t)=>[Vn("\u05DE\u05E8\u05D5\u05D5\u05D7",Ys(i.gap,1.5,25,.5,e=>{i.gap=e,t()})),Vn("\u05D2\u05D5\u05D1\u05D4",Ys(i.h,i.what==="tree"?2:1,i.what==="tree"?18:5,.25,e=>{i.h=e,t()})),Mt("div",{className:"paint"},_s(i.what==="tree"?"tree":"man",i.what==="tree"?"\u05E6\u05D1\u05E2 \u05D4\u05E2\u05E6\u05D9\u05DD":"\u05E6\u05D1\u05E2 \u05D4\u05D0\u05E0\u05E9\u05D9\u05DD",i.color,e=>{i.color=e,t()}))],Jb={front:["\u05D4\u05D1\u05D0\u05D4 \u05DC\u05E7\u05D3\u05DE\u05D4",'<path class="s" d="M4 4h16v2.200H4z"/><path d="M12 20V9.500M7.500 14 12 9.500l4.500 4.500"/>'],up:["\u05E7\u05D3\u05D9\u05DE\u05D4",'<path d="M12 19V6M7 11l5-5 5 5"/>'],down:["\u05D0\u05D7\u05D5\u05E8\u05D4",'<path d="M12 5v13M7 13l5 5 5-5"/>'],back:["\u05D4\u05E2\u05D1\u05E8\u05D4 \u05DC\u05E8\u05E7\u05E2",'<path class="s" d="M4 17.800h16V20H4z"/><path d="M12 4v10.500M7.500 10l4.500 4.500 4.500-4.500"/>']},T0=(i,t)=>Wg(mn().items,i,t,(e,n)=>ft.overlaps(e,n));function A0(i){let t=ce&&Di(ce);if(!t)return;let e=T0(t,i);if(e===null)return Tn(i==="front"||i==="up"?"\u05D0\u05D9\u05DF \u05DE\u05E2\u05DC\u05D9\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8 \u05D7\u05D5\u05E4\u05E3":"\u05D0\u05D9\u05DF \u05DE\u05EA\u05D7\u05EA\u05D9\u05D5 \u05D0\u05DC\u05DE\u05E0\u05D8 \u05D7\u05D5\u05E4\u05E3");le(()=>Xg(mn().items,t,e),"marks"),ae()}var $b=i=>Mt("div",{className:"order",role:"group","aria-label":"\u05E1\u05D3\u05E8"},Mt("span",{textContent:"\u05E1\u05D3\u05E8"}),...Object.entries(Jb).map(([t,[e,n]])=>Mt("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`,"data-tip":e,"aria-label":e,"data-order":t,disabled:T0(i,t)===null,onclick:()=>{A0(t);let s=ie(`[data-order=${t}]`);s&&s.focus()}})));function d0(i){if(i.vertical)return[];let t=a=>i.kind==="area"||a>0&&a<i.pts.length-1,e=i.pts.map((a,l)=>l).filter(t),n=a=>a.every(l=>gs(i,l))?"sharp":a.some(l=>gs(i,l))?"":"round",s=(a,l)=>{le(()=>E0(i,a,l==="sharp"),"marks"),ae()},r={sharp:"\u05D7\u05D3\u05D5\u05EA",round:"\u05DE\u05E2\u05D5\u05D2\u05DC\u05D5\u05EA"},o=[];return e.length&&o.push(Vn("\u05DB\u05DC \u05D4\u05E4\u05D9\u05E0\u05D5\u05EA",Zi(r,n(e),a=>s(e,a))),Vn("\u05E8\u05D3\u05D9\u05D5\u05E1",Ys(i.round??.7,.05,1,.05,a=>{i.round=a,Ye("marks")}))),Ze!==null&&t(Ze)&&o.push(Vn("\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05E9\u05E0\u05D1\u05D7\u05E8\u05D4",Zi({sharp:"\u05D7\u05D3\u05D4",round:"\u05DE\u05E2\u05D5\u05D2\u05DC\u05EA"},n([Ze]),a=>s([Ze],a)))),Ze!==null&&o.push(Mt("button",{textContent:"\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4",disabled:i.pts.length<=ld(i),onclick:()=>cd(Ze)})),o}function E0(i,t,e){i.straight&&(i.pts.forEach(n=>{n[3]=1}),delete i.straight),t.forEach(n=>{i.pts[n][3]=e?1:2})}var ld=i=>({area:3,scatter:1,pin:1})[i.kind]||2,pd=i=>["arrow","area","scatter"].includes(i.kind)&&!i.vertical;function cd(i){let t=Di(ce);if(t){if(t.pts.length===1)return md();if(!pd(t)||t.pts.length<=ld(t))return Tn(`\u05E6\u05E8\u05D9\u05DA \u05DC\u05E4\u05D7\u05D5\u05EA ${ld(t)} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05DC\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05DB\u05D5\u05DC: \u05D1\u05D7\u05D9\u05E8\u05D4 \u05DE\u05D7\u05D3\u05E9 \u05D5\u05BEDelete`,!0);le(()=>t.pts.splice(i,1),"marks"),Ze=Math.min(i,t.pts.length-1),ae(),In()}}var p0=()=>ho("\u05DB\u05DC \u05E0\u05E7\u05D5\u05D3\u05D4 \u05E0\u05E6\u05DE\u05D3\u05EA \u05DC\u05DE\u05E9\u05D8\u05D7 \u05E9\u05DE\u05EA\u05D7\u05EA\u05D9\u05D4",ad,i=>{ad=i});function m0(i,t,e){return R0(Ru(i,pt.style.pin==="solid"),i,t,e)}function R0(i,t,e,n){let s=(r,o,a,l)=>[_s(o,r,i[o],c=>{t[o]=c,t[a]&&(delete t[a],ie(`[data-none=${o}]`).setAttribute("aria-pressed","false")),n()}),Mt("button",{className:"swatch",innerHTML:dd[a],"data-tip":l,"aria-label":l,"data-none":o,"aria-pressed":!!t[a],onclick:()=>{e(()=>{t[a]?delete t[a]:t[a]=!0}),ie(`[data-none=${o}]`).focus()}})];return[Mt("div",{className:"paint"},...s("\u05E6\u05D1\u05E2 \u05D4\u05DE\u05D9\u05DC\u05D5\u05D9","fill","noFill","\u05DE\u05D9\u05DC\u05D5\u05D9 \u05E9\u05E7\u05D5\u05E3"),Mt("i"),...s("\u05E6\u05D1\u05E2 \u05E7\u05D5 \u05D4\u05DE\u05EA\u05D0\u05E8","line","noLine","\u05E7\u05D5 \u05DE\u05EA\u05D0\u05E8 \u05E9\u05E7\u05D5\u05E3"))]}var C0=()=>{if(!Da.w){let i=Math.max(1,Math.round(ft.unit*10));Object.assign(Da,{w:i,d:i,h:Math.max(1,Math.round(i*.7))})}};function g0(i,t,e){let n=Math.max(i.w,i.d,i.h,Math.ceil(ft.unit*60)),s=(o,a,l=.5,c=n,h=.5)=>Vn(o,Ys(i[a]||0,l,c,h,f=>{i[a]=f,e()})),r=o=>`<svg viewBox="-.62 -.62 1.24 1.24" aria-hidden="true"><path d="M${o.map(([a,l])=>a.toFixed(3)+" "+(-l).toFixed(3)).join("L")}Z"/></svg>`;return[Mt("div",{className:"icons shapes"},...Object.entries(nd).map(([o,[a,l]])=>Mt("button",{innerHTML:r(l),"data-tip":a,"aria-label":a,"aria-pressed":o===i.shape,onclick:()=>t(()=>{i.shape=o})}))),Zi({flat:"\u05D3\u05D5\u05BE\u05DE\u05DE\u05D3",solid:"\u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3"},i.solid?"solid":"flat",o=>t(()=>{i.solid=o==="solid",delete i.z})),...i.solid?[Vn("\u05D7\u05DC\u05E7 \u05E2\u05DC\u05D9\u05D5\u05DF",Zi(n0,i.top,o=>t(()=>{i.top=o})))]:[],s("\u05E8\u05D5\u05D7\u05D1","w"),s("\u05D0\u05D5\u05E8\u05DA","d"),...i.solid?[s("\u05D2\u05D5\u05D1\u05D4","h")]:[],s("\u05E1\u05D9\u05D1\u05D5\u05D1","rot",0,360,1),...R0(i,i,t,e),...i.noLine?[]:[s("\u05E2\u05D5\u05D1\u05D9 \u05D4\u05DE\u05EA\u05D0\u05E8","lw",.5,6,.1)]]}function ud(i){let t=mn(),e=Tu(i),n=Hs(i,t.hide);le(()=>{t.items.push(i),n&&delete t.hide[e]},"marks"),n&&Tn(`\u05D4\u05E9\u05DB\u05D1\u05D4 "${Kf[e.slice(2)]}" \u05D4\u05D9\u05D9\u05EA\u05D4 \u05DE\u05D5\u05E1\u05EA\u05E8\u05EA \u05D1\u05E1\u05DB\u05D9\u05DE\u05D4 \u05D4\u05D6\u05D5 \u05D5\u05D4\u05D5\u05E6\u05D2\u05D4 \u05DE\u05D7\u05D3\u05E9`),Ia&&ae()}var Kb='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle class="s" cx="12" cy="12" r="2.800"/><path class="off" d="M4 20 20 4"/></svg>';function jb(){let i=mn(),t=i.hide||{},e=o=>{le(()=>{i.hide={...i.hide},o(i.hide),ce&&Di(ce)&&Hs(Di(ce),i.hide)&&(ce=null,Ze=null)});let a=document.activeElement&&document.activeElement.dataset.layer;ae();let l=a&&document.querySelector(`[data-layer="${CSS.escape(a)}"]`);l&&l.focus()},n=([o,a])=>Mt("button",{className:"layer",innerHTML:Kb,"data-layer":o,"aria-pressed":!t[o],"aria-label":a,title:t[o]?"\u05D4\u05E6\u05D2\u05D4":"\u05D4\u05E1\u05EA\u05E8\u05D4",onclick:()=>e(l=>{l[o]?delete l[o]:l[o]=!0})}),s=(o,a)=>a.length?[Mt("h3",{textContent:o}),...a.map(([l,c,h])=>{let f=n([l,c]);return f.append(Mt("span",{textContent:c}),...h?[Mt("small",{textContent:h})]:[]),f})]:[],r=Object.entries(Kf).map(([o,a])=>["d:"+o,a,i.items.filter(l=>Tu(l)==="d:"+o).length]).filter(o=>o[2]);return hi(`\u05E9\u05DB\u05D1\u05D5\u05EA \u05D1\u05E1\u05DB\u05D9\u05DE\u05D4: ${i.name}`,...s("\u05DE\u05D4\u05DE\u05D5\u05D3\u05DC",y0),...s("\u05DE\u05D4 \u05E9\u05E1\u05D9\u05DE\u05E0\u05EA",r),Mt("div",{className:"pair"},Mt("button",{textContent:"\u05D4\u05E6\u05D2\u05EA \u05D4\u05DB\u05D5\u05DC",disabled:!Object.keys(t).length,onclick:()=>e(o=>{for(let a in o)delete o[a]})}),Mt("button",{textContent:"\u05D4\u05D7\u05DC\u05D4 \u05E2\u05DC \u05DB\u05DC \u05D4\u05E1\u05DB\u05D9\u05DE\u05D5\u05EA",disabled:pt.schemes.length<2,onclick:()=>{le(()=>pt.schemes.forEach(o=>{o.hide={...t}})),Tn(`\u05D0\u05D5\u05EA\u05DF \u05E9\u05DB\u05D1\u05D5\u05EA \u05DE\u05D5\u05E6\u05D2\u05D5\u05EA \u05E2\u05DB\u05E9\u05D9\u05D5 \u05D1\u05DB\u05DC ${pt.schemes.length} \u05D4\u05E1\u05DB\u05D9\u05DE\u05D5\u05EA`),ae()}})))}var x0=(i,t,e)=>{if(i==="letter")return[Vn("\u05D0\u05D5\u05EA",Mt("input",{type:"text",maxLength:3,value:t.letter||"\u05D0",onchange:r=>{e&&Na(),t.letter=r.target.value.trim()||"\u05D0",Ye("marks")}}))];let n=pt.icons.find(r=>r.id===i);if(!n)return[];let s=pt.schemes.some(r=>r.items.some(o=>o.icon===i&&o.id!==(e&&t.id)));return e?[]:[Mt("button",{className:"ghost",textContent:"\u05DE\u05D7\u05D9\u05E7\u05EA \u05D4\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05D4\u05E8\u05E9\u05D9\u05DE\u05D4",disabled:s,title:s?"\u05D4\u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D5\u05DC\u05DB\u05DF \u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05D5\u05EA\u05D5":"",onclick:()=>{le(()=>{pt.icons.splice(pt.icons.indexOf(n),1)},"marks"),Pa="person",ae()}})]},Qb=i=>Mt("label",{className:"add","data-tip":"\u05D4\u05D5\u05E1\u05E4\u05EA \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05E7\u05D5\u05D1\u05E5",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'},Mt("input",{type:"file",accept:"image/png,image/svg+xml,image/jpeg,image/webp","aria-label":"\u05D4\u05D5\u05E1\u05E4\u05EA \u05D0\u05D9\u05D9\u05E7\u05D5\u05DF \u05DE\u05E7\u05D5\u05D1\u05E5",onchange:async t=>{let e=t.target.files[0];if(!e)return;let n;try{n={id:"u"+ei(),...await e0(e)}}catch{return Tn("\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E7\u05E8\u05D5\u05D0 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5. \u05D0\u05E4\u05E9\u05E8 PNG, SVG \u05D0\u05D5 JPG",!0)}await ed([n]),le(()=>pt.icons.push(n),"marks"),i(n.id)}})),_0=(i,t)=>Mt("div",{className:"icons"},...[...Object.keys(lo),...pt.icons.map(e=>e.id)].map(e=>{let n=Mt("canvas",{width:80,height:80});Cu(n.getContext("2d"),e,{fill:"#ffffff",line:"#1f2a33",sign:"#1f2a33"});let s=lo[e]?lo[e][0]:pt.icons.find(r=>r.id===e).name;return Mt("button",{title:s,"aria-label":s,"aria-pressed":e===i,onclick:()=>t(e)},n)}),Qb(t)),t1=i=>Math.abs(i.reduce((t,e,n)=>{let s=i[(n+1)%i.length];return t+e.x*s.z-s.x*e.z},0))/2;function md(){if(!ce)return;let i=ce;ce=null,le(()=>{mn().items=mn().items.filter(t=>t.id!==i)},"marks"),ae()}var gd=i=>{let t=ie("#over").getBoundingClientRect();return[i.clientX-t.left,i.clientY-t.top]};function P0(i,t){if(ee==="vert"&&me)return ft.onVertical(i,t,me.pts[0]);let e=ft.hit(i,t,!0),n=e&&ee!=="text"&&ee!=="scatter"&&ft.snap(e,i,t);if(me&&(!ad||ee==="text")){let s=me.pts[0].y,r=ft.onPlane(i,t,s);return n&&r&&Math.abs(n.y-s)<.5?(n.y=s,n):r}return e?n||e.point:ft.onPlane(i,t,me?me.pts[me.pts.length-1].y:kn.min[1])}function e1(i,t){let e=ft.hit(i,t);if(!e)return pt.style.groundOn?Tn("\u05DB\u05D0\u05DF \u05D0\u05D9\u05DF \u05D2\u05D5\u05E3 \u05DE\u05D4\u05DE\u05D5\u05D3\u05DC, \u05E8\u05E7 \u05DE\u05E9\u05D8\u05D7 \u05D4\u05E7\u05E8\u05E7\u05E2. \u05D0\u05EA \u05D4\u05E6\u05D1\u05E2 \u05E9\u05DC\u05D5 \u05DE\u05E9\u05E0\u05D9\u05DD \u05EA\u05D7\u05EA \u05E1\u05D2\u05E0\u05D5\u05DF \u2190 \u05E8\u05E7\u05E2",!0):void 0;let n=kn.parts[e.part],s=mn().paint,r=n.key;n.alias&&(r=n.alias.find(o=>s[o])||n.key),Ca==="top"&&!n.alias&&(r=n.key.split("/")[0]),Ca==="face"&&(r=Ra(n,kn.faces[e.face])),le(()=>{if(Kn==="none"||Ca!=="face")for(let o of Object.keys(s)){let a=o===r||(n.alias?n.alias.includes(o)||kn.faces.some(c=>c.part===e.part&&Ra(n,c)===o):o.startsWith(r+"/")||o.startsWith(`f:${r}:`)||o.startsWith(`f:${r}/`)),l=Kn==="none"&&!n.alias&&n.key.startsWith(o+"/");(a||l||Kn==="none"&&o===n.key)&&(Kn==="x"||Kn==="h"?delete s[o].m:Kn==="type"?delete s[o].t:delete s[o],s[o]&&!s[o].m&&!s[o].t&&delete s[o])}Kn!=="none"&&(s[r]={...s[r],...Kn==="type"?{t:fo||ys}:{m:Kn}})},"base")}function Uu(){if(!me)return;let i={area:3,scatter:1}[ee]||2,t=me.pts;if(me=null,t.length<i)return In();let e={id:ei(),kind:ee==="area"?"area":"arrow",type:ee==="area"?fo||ys:La,pts:t.map(n=>ft.toWorld(n))};ee==="vert"&&(e.vertical=!0),(ee==="text"||ee==="scatter")&&(delete e.type,Object.assign(e,{kind:ee},ee==="text"?M0:Nu)),ud(e)}var Du={};function I0(i){let t=i.pts.map(s=>ft.toLocal(s)),e=t.length,n=t.map((s,r)=>({i:r,p:s,at:ft.project(s)}));if(pd(i)&&e>1)for(let s=0;s<(i.kind==="area"?e:e-1);s++){let r=t[s].clone().lerp(t[(s+1)%e],.5),o=n[s].at,a=n[(s+1)%e].at;Math.hypot(o[0]-a[0],o[1]-a[1])>34&&n.push({i:s+1,p:r,at:ft.project(r),add:!0})}return n}var L0=(i,t,e)=>I0(i).map(n=>({...n,d:Math.hypot(n.at[0]-t,n.at[1]-e)})).filter(n=>n.d<11).sort((n,s)=>n.d-s.d)[0];function n1(){if(ie("#note").classList.contains("bad")&&Tn(""),ee!=="select")return b0("select");Ze!==null?Ze=null:ce=null,ae(),In()}function i1(i){if(!pt||Li||i.button)return;let[t,e]=gd(i);if(ee==="select"){let s=ce&&Di(ce),r=s&&L0(s,t,e),o=a=>{wn={x:t,y:e,before:JSON.stringify(pt),...a},ie("#over").setPointerCapture(i.pointerId)};if(r&&r.add)le(()=>s.pts.splice(r.i,0,ft.toWorld(r.p)),"marks"),Ze=r.i,o({it:s,i:r.i,saved:!0});else if(r){let a=Du.i===r.i&&Du.id===ce&&i.timeStamp-Du.t<400;Du={i:r.i,id:ce,t:a?0:i.timeStamp},Ze=r.i,a&&(s.kind==="area"||s.kind==="arrow"&&!s.vertical&&r.i>0&&r.i<s.pts.length-1)?le(()=>E0(s,[r.i],!gs(s,r.i)),"marks"):o({it:s,i:r.i})}else{ce=ft.markAt(t,e,mn().items.filter(c=>!Hs(c,mn().hide))),Ze=null;let a=ce&&Di(ce),l=a&&ft.onPlane(t,e,ft.toLocal(a.pts[0]).y);l&&o({it:a,from:l,pts:a.pts.map(c=>[...c])})}ae(),In();return}if(ee==="paint")return e1(t,e);let n=P0(t,e);if(n){if(ee==="pin")return ud({id:ei(),kind:"pin",icon:Pa,...od,pts:[ft.toWorld(n)]});if(ee==="shape")return C0(),ud({id:ei(),kind:"shape",...Da,rot:Da.rot??ft.bearing(t,e),pts:[ft.toWorld(n)]});if(me?n.distanceTo(me.pts[me.pts.length-1])>ft.unit*.15&&me.pts.push(n):me={pts:[n]},(ee==="vert"||ee==="text")&&me.pts.length===2)return Uu();In()}}function s1(i){if(!pt||Li)return;let[t,e]=gd(i);if(wn){if(!wn.moved&&Math.hypot(t-wn.x,e-wn.y)<4)return;wn.moved=!0,wn.saved||(Ji.push(wn.before),Ji.length>60&&Ji.shift(),wn.saved=!0);let{it:n,i:s}=wn;if(wn.from){let a=ft.onPlane(t,e,wn.from.y);if(a){let l=ft.toWorld(wn.from),c=ft.toWorld(a);n.pts=wn.pts.map(h=>[h[0]+c[0]-l[0],h[1]+c[1]-l[1],...h.slice(2)]),Ye("marks")}return}let r=ft.toLocal(n.pts[s]),o;if(n.vertical)o=s?ft.onVertical(t,e,ft.toLocal(n.pts[0])):ft.onPlane(t,e,r.y);else if(n.kind==="pin"){let a=ft.hit(t,e);o=a?a.point:ft.onPlane(t,e,r.y)}else o=ft.onPlane(t,e,r.y);if(o){let a=ft.toWorld(o);n.vertical&&!s&&(n.pts[1]=[a[0],a[1],n.pts[1][2]]),n.pts[s]=[...a,...n.pts[s].slice(3)],Ye("marks")}return}Ws=["area","arrow","vert","text","scatter"].includes(ee)?P0(t,e):null,In()}function In(){let i=ie("#over");if(!pt||!ft.cam)return;i.replaceChildren(),i.dataset.tool=ee;let t=(n,s)=>{let r=document.createElementNS("http://www.w3.org/2000/svg",n);for(let o in s)r.setAttribute(o,s[o]);return i.append(r),r};if(me){let n=[...me.pts,...Ws?[Ws]:[]].map(s=>ft.project(s));t(ee==="area"?"polygon":"polyline",{points:n.map(s=>s.join()).join(" "),class:"draft"}),n.forEach(s=>t("circle",{cx:s[0],cy:s[1],r:4,class:"dot"}))}else if(Ws&&ee!=="select"){let n=ft.project(Ws);t("circle",{cx:n[0],cy:n[1],r:4,class:"dot"})}let e=ce&&Di(ce);if(e){e.pts.length>1&&!e.vertical&&t(e.kind==="area"?"polygon":"polyline",{points:e.pts.map(n=>ft.project(ft.toLocal(n)).join()).join(" "),class:"guide"});for(let n of I0(e)){let[s,r]=n.at;if(n.add){t("circle",{cx:s,cy:r,r:7,class:"plus"}),t("path",{d:`M${s-3.5} ${r}h7M${s} ${r-3.5}v7`,class:"plussign"});continue}let o=n.i===Ze?" on":"";pd(e)&&e.kind!=="scatter"&&gs(e,n.i)?t("rect",{x:s-6,y:r-6,width:12,height:12,class:"grip"+o,"data-i":n.i}):t("circle",{cx:s,cy:r,r:7,class:"grip"+o,"data-i":n.i})}}}function D0(){let i=mn(),t=new Set([...i.items.filter(e=>!Hs(e,i.hide)).map(e=>e.type),...ft.used||[]]);return pt.style.legend?[...pt.fillTypes.filter(e=>t.has(e.id)&&!e.hide).map(e=>({t:e})),...pt.arrowTypes.filter(e=>t.has(e.id)&&!e.hide).map(e=>({t:e,line:!0}))]:[]}function N0(i,t,e,n){let s=e/700,r=t-22*s,o=e-(n.length*25+8)*s;if(i.direction="rtl",i.textAlign="right",i.textBaseline="middle",i.font=`${15*s}px "Segoe UI",Arial,sans-serif`,n.length){let a=Math.max(...n.map(l=>i.measureText(l.t.name).width))+62*s;i.fillStyle="#ffffffe0",i.fillRect(r-a+11*s,o-19*s,a,(n.length*25+13)*s)}for(let{t:a,line:l}of n){if(i.fillStyle=i.strokeStyle=a.color,!l)i.fillRect(r-30*s,o-7*s,30*s,14*s);else{let c=Math.max(2,Math.min(6,a.width*2))*s;i.lineWidth=c,i.lineCap=a.dash==="dotted"?"round":"butt",i.setLineDash(a.dash==="dashed"?[c*2,c*1.2]:a.dash==="dotted"?[.01,c*1.8]:[]),i.beginPath(),i.moveTo(r-30*s,o),i.lineTo(r,o),i.stroke(),i.setLineDash([])}i.fillStyle="#23292e",i.fillText(a.name,r-40*s,o),o+=25*s}}function xd(){if(!pt||!ft.W)return;let i=ie("#legend"),t=Math.min(devicePixelRatio||1,2);i.width=ft.W*t,i.height=ft.H*t,N0(i.getContext("2d"),i.width,i.height,D0())}var Fu=null,U0=()=>new Promise(i=>setTimeout(i,0)),rd=(i,...t)=>new Promise(e=>Xs[i](...t,{onCompleted:e}));async function r1(i){for(ft.resize(ft.W,ft.H,i/ft.W),ft.max=ft.samples;ft.step();)ft.n%4===0&&await U0();let t=Mt("canvas",{width:ft.cv.width,height:ft.cv.height}),e=t.getContext("2d");return e.drawImage(ft.cv,0,0),N0(e,t.width,t.height,D0()),t.toDataURL("image/png").split(",")[1]}async function hd(i){if(Li||!pt)return;Li=!0,me=null,In();let t=pt.cur,e=+ie("#size").value,n=[];try{if(!(Xs?await new Promise(r=>{Fu=r,uo("export_begin",mn().name,i)}):!0))return Tn("\u05D4\u05D9\u05D9\u05E6\u05D5\u05D0 \u05D1\u05D5\u05D8\u05DC");for(let r=0;r<pt.schemes.length;r++){if(!i&&r!==t)continue;pt.cur=r,qs(`\u05DE\u05D9\u05D9\u05E6\u05D0: ${mn().name}`),await U0(),ft.buildBase(pt),ft.buildMarks(pt);let o=await r1(e),a=`${String(r+1).padStart(2,"0")} ${mn().name}`;if(n.push(o),Xs){await rd("export_file",a);for(let l=0;l<o.length;l+=1e6)await rd("export_chunk",o.slice(l,l+1e6));await rd("export_write")}}Xs&&i&&uo("export_done"),Li&&Tn(n.length>1?`\u05D9\u05D5\u05E6\u05D0\u05D5 ${n.length} \u05EA\u05DE\u05D5\u05E0\u05D5\u05EA`:"\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D9\u05D5\u05E6\u05D0\u05D4")}catch(s){Tn("\u05D4\u05D9\u05D9\u05E6\u05D5\u05D0 \u05E0\u05DB\u05E9\u05DC: "+s.message,!0)}finally{Fu=null,Li=!1,pt.cur=t,qs(""),Bu(),fd()}return n}function o1(){try{ft=new Iu(ie("#gl"))}catch{qs("\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05D4\u05E4\u05E2\u05D9\u05DC \u05EA\u05E6\u05D5\u05D2\u05EA \u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3 (WebGL). \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E2\u05D3\u05DB\u05DF \u05D0\u05EA \u05DE\u05E0\u05D4\u05DC \u05D4\u05D4\u05EA\u05E7\u05DF \u05E9\u05DC \u05DB\u05E8\u05D8\u05D9\u05E1 \u05D4\u05DE\u05E1\u05DA.");return}ie("#tools").append(...Object.entries(S0).map(([t,e])=>Mt("button",{innerHTML:`<svg viewBox="0 0 24 24" aria-hidden="true">${qb[t]}</svg>`,"data-t":t,"data-tip":e[0],"aria-label":e[0],onclick:()=>b0(t)}))),ie("#tools").append(Mt("button",{id:"layers",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path class="s" d="m12 3 9 4.700-9 4.700-9-4.700z"/><path d="m3 12.200 9 4.700 9-4.700M3 16.600l9 4.700 9-4.700"/></svg>',"data-tip":"\u05E9\u05DB\u05D1\u05D5\u05EA","aria-label":"\u05E9\u05DB\u05D1\u05D5\u05EA","aria-pressed":"false",onclick:()=>{Ia=!Ia,ie("#layers").setAttribute("aria-pressed",Ia),ae(),ie("#panel").scrollTop=0}}));let i=ie("#over");i.addEventListener("pointerdown",i1),i.addEventListener("pointermove",s1),i.addEventListener("pointerup",()=>{wn=null}),i.addEventListener("pointerleave",()=>{Ws=null,In()}),i.addEventListener("dblclick",()=>Uu()),i.addEventListener("contextmenu",t=>{if(t.preventDefault(),me)return Uu();let e=ce&&Di(ce),n=e&&L0(e,...gd(t));n&&!n.add&&cd(n.i)}),addEventListener("keydown",t=>{if(!(!pt||Li)){if((t.ctrlKey||t.metaKey)&&t.code==="KeyZ"&&t.target.type!=="text")return t.preventDefault(),a0();if(t.key==="Escape")return document.querySelector("dialog[open]")?void 0:(t.preventDefault(),t.target.blur&&t.target.blur(),n1());if(!(/^(INPUT|SELECT)$/.test(t.target.tagName)&&t.target.type==="text")){if((t.ctrlKey||t.metaKey)&&/^Bracket/.test(t.code)){t.preventDefault();let e=t.code==="BracketRight";return A0(t.shiftKey?e?"front":"back":e?"up":"down")}t.key==="Enter"&&me?(t.preventDefault(),Uu()):(t.key==="Delete"||t.key==="Backspace")&&(Ze!==null?cd(Ze):md())}}}),ie("#undo").onclick=a0,ie("#view").onclick=()=>uo("refresh_view"),ie("#refresh").onclick=()=>{qs("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05DE\u05D5\u05D3\u05DC\u2026"),setTimeout(()=>uo("refresh"),60)},ie("#one").onclick=()=>hd(!1),ie("#many").onclick=()=>hd(!0),new ResizeObserver(Bu).observe(ie("#stage")),(function t(){if(pt&&!Li)do ft.step();while(ft.n%3&&ft.n<ft.max);requestAnimationFrame(t)})(),qs("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05DE\u05D5\u05D3\u05DC\u2026"),setTimeout(()=>uo("ready"),60)}window.AXO.debug={get S(){return pt},get R(){return ft},exportPng:hd,get model(){return kn}};o1();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
